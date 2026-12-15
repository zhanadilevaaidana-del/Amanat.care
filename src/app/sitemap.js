import { localeTags, locales } from '@/lib/i18n';
import { NEWS } from '@/lib/news';

const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://amanat.care').replace(/\/+$/, '');

export default function sitemap() {
  const pages = [];

  for (const locale of locales) {
    pages.push({
      url: `${baseUrl}/${locale}`,
      alternates: {
        languages: Object.fromEntries(
          locales.map((language) => [localeTags[language], `${baseUrl}/${language}`])
        ),
      },
    });
    pages.push({
      url: `${baseUrl}/${locale}/news`,
      alternates: {
        languages: Object.fromEntries(
          locales.map((language) => [localeTags[language], `${baseUrl}/${language}/news`])
        ),
      },
    });
    for (const post of NEWS) {
      pages.push({
        url: `${baseUrl}/${locale}/news/${post.slug}`,
        alternates: {
          languages: Object.fromEntries(
            locales.map((language) => [
              localeTags[language],
              `${baseUrl}/${language}/news/${post.slug}`,
            ])
          ),
        },
      });
    }
  }

  return pages;
}
