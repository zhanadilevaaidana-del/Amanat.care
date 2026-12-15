import '../../globals.css';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import Header from '@/components/Header';
import AiChat from '@/components/AiChat';
import { getDictionary, isLocale, localeTags, locales } from '@/lib/i18n';
import { I18nProvider } from '@/components/I18nProvider';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const dictionary = getDictionary(lang);
  return {
    title: dictionary.metadata.title,
    description: dictionary.metadata.description,
  };
}

export default async function LocaleLayout({ children, params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const requestHeaders = await headers();
  const requestPath = requestHeaders.get('x-amanat-path') || `/${lang}`;
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://amanat.care').replace(/\/+$/, '');
  const localizedPath = requestPath.replace(/^\/(ru|en|kz)(?=\/|$)/, '') || '';
  const dictionary = getDictionary(lang);
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let role = null;
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();
    role = profile?.role || 'family';
  }

  return (
    <html lang={localeTags[lang]}>
      <head>
        <link rel="canonical" href={`${baseUrl}/${lang}${localizedPath}`} />
        {locales.map((language) => (
          <link
            key={language}
            rel="alternate"
            hrefLang={localeTags[language]}
            href={`${baseUrl}/${language}${localizedPath}`}
          />
        ))}
        <link rel="alternate" hrefLang="x-default" href={`${baseUrl}/ru${localizedPath}`} />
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
        <I18nProvider dictionary={dictionary} locale={lang}>
          <Header user={user} role={role} locale={lang} dictionary={dictionary} />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-[#d3e2df] py-6 px-4 text-center text-xs text-[#58727a]">
            <div className="flex justify-center mb-2">
              <Link href={`/${lang}/news`} className="text-[#1f7a6d] hover:underline">
                {dictionary.common.news}
              </Link>
            </div>
            © Amanat.care. {dictionary.common.footer}
          </footer>
          <AiChat locale={lang} dictionary={dictionary} />
        </I18nProvider>
      </body>
    </html>
  );
}
