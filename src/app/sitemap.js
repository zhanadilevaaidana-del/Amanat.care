import { localeTags, locales } from '@/lib/i18n';

const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://amanat.care').replace(/\/+$/, '');

export default function sitemap() {
  return locales.map((locale) => ({
    url: `${baseUrl}/${locale}`,
    alternates: {
      languages: Object.fromEntries(
        locales.map((language) => [localeTags[language], `${baseUrl}/${language}`])
      ),
    },
  }));
}
