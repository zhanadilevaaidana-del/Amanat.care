import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import { defaultLocale, isLocale } from '@/lib/i18n';

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith('/src/app/api/')) return NextResponse.next();

  const segments = pathname.split('/').filter(Boolean);
  const firstSegment = segments[0];

  if (pathname === '/') {
    return NextResponse.redirect(new URL(`/${defaultLocale}`, request.url));
  }

  if (!isLocale(firstSegment)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname}`;
    return NextResponse.redirect(url);
  }

  const locale = firstSegment;
  const localizedPathname = `/${segments.slice(1).join('/')}`;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-amanat-locale', locale);
  requestHeaders.set('x-amanat-path', pathname);

  if (
    !localizedPathname.startsWith('/dashboard') &&
    !localizedPathname.startsWith('/admin')
  ) {
    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  }

  let response = NextResponse.next({
    request: { headers: requestHeaders },
  });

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
  if (!user) {
    return NextResponse.redirect(new URL(`/${locale}/login`, request.url));
  }

  if (localizedPathname.startsWith('/admin')) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'admin') {
      return NextResponse.redirect(new URL(`/${locale}`, request.url));
    }
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!api/|src/api/|src/app/api/|_next/|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:png|jpe?g|gif|webp|avif|svg)$).*)',
  ],
};
