import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  LOCALE_HEADER,
  isLocale,
  matchAcceptLanguage,
} from '@/lib/locales';

const ONE_YEAR = 60 * 60 * 24 * 365;

function detectLocale(request) {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(saved)) return saved;
  return matchAcceptLanguage(request.headers.get('accept-language')) || DEFAULT_LOCALE;
}

async function protectPrivateRoutes(request) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  const pathname = request.nextUrl.pathname;

  if ((pathname.startsWith('/dashboard') || pathname.startsWith('/admin')) && !user) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (pathname.startsWith('/admin') && user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'admin') {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return response;
}

export async function middleware(request) {
  const { pathname, search } = request.nextUrl;

  if (pathname === '/') {
    const url = new URL(`/${detectLocale(request)}${search}`, request.url);
    return NextResponse.redirect(url);
  }

  const firstSegment = pathname.split('/')[1];
  if (isLocale(firstSegment)) {
    const headers = new Headers(request.headers);
    headers.set(LOCALE_HEADER, firstSegment);
    const response = NextResponse.next({ request: { headers } });
    if (request.cookies.get(LOCALE_COOKIE)?.value !== firstSegment) {
      response.cookies.set(LOCALE_COOKIE, firstSegment, { path: '/', maxAge: ONE_YEAR, sameSite: 'lax' });
    }
    return response;
  }

  if (pathname.startsWith('/dashboard') || pathname.startsWith('/admin')) {
    return protectPrivateRoutes(request);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|api|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)'],
};
