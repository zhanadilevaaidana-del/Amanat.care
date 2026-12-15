import './globals.css';
import { Suspense } from 'react';
import { headers, cookies } from 'next/headers';
import { createClient } from '@/lib/supabase/server';
import Header from '@/components/Header';
import AiChat from '@/components/AiChat';
import SiteFooter from '@/components/SiteFooter';
import YandexMetrika from '@/components/YandexMetrika';
import { SITE_URL } from '@/lib/config';
import {
  DEFAULT_LOCALE,
  HTML_LANG,
  LOCALE_COOKIE,
  LOCALE_HEADER,
  getDictionary,
  isLocale,
} from '@/lib/i18n';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Amanat.care — проверенные сиделки и медсёстры',
  description: 'Платформа подбора проверенных специалистов по уходу за пожилыми и тяжелобольными близкими.',
};

export const viewport = {
  themeColor: '#1f7a6d',
  width: 'device-width',
  initialScale: 1,
};

async function resolveLang() {
  const fromPath = (await headers()).get(LOCALE_HEADER);
  if (isLocale(fromPath)) return fromPath;
  const fromCookie = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(fromCookie) ? fromCookie : DEFAULT_LOCALE;
}

async function getCurrentUser() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { user: null, role: null };

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();
    return { user, role: profile?.role || 'family' };
  } catch (error) {
    console.error('[amanat] Supabase недоступен:', error.message);
    return { user: null, role: null };
  }
}

export default async function RootLayout({ children }) {
  const lang = await resolveLang();
  const [dict, { user, role }] = await Promise.all([getDictionary(lang), getCurrentUser()]);

  return (
    <html lang={HTML_LANG[lang]} className="bg-[#f3f7f6]">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="min-h-screen flex flex-col"
        style={{ fontFamily: "'Onest', system-ui, sans-serif" }}
      >
        <Header user={user} role={role} lang={lang} t={{ nav: dict.nav, auth: dict.auth }} />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter lang={lang} dict={dict} />
        <AiChat />
        <Suspense fallback={null}>
          <YandexMetrika />
        </Suspense>
      </body>
    </html>
  );
}
