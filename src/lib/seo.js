import { SITE_NAME } from '@/lib/config';
import { LOCALES, HTML_LANG, OG_LOCALE } from '@/lib/i18n';

export function languageAlternates(path = '') {
  const languages = Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], `/${l}${path}`]));
  return { ...languages, 'x-default': `/ru${path}` };
}

export function buildMetadata({ lang, path = '', title, description, type = 'website', publishedTime }) {
  const url = `/${lang}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: OG_LOCALE[lang],
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}
