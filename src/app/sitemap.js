import { SITE_URL } from '@/lib/config';
import { LOCALES, HTML_LANG } from '@/lib/locales';
import { NEWS } from '@/lib/news';

function entry(path, extra = {}) {
  return LOCALES.map((lang) => ({
    url: `${SITE_URL}/${lang}${path}`,
    alternates: {
      languages: Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], `${SITE_URL}/${l}${path}`])),
    },
    ...extra,
  }));
}

export default function sitemap() {
  return [
    ...entry('', { changeFrequency: 'weekly', priority: 1 }),
    ...entry('/families', { changeFrequency: 'monthly', priority: 0.9 }),
    ...entry('/caregivers', { changeFrequency: 'monthly', priority: 0.9 }),
    ...entry('/news', { changeFrequency: 'weekly', priority: 0.7 }),
    ...NEWS.flatMap((item) => entry(`/news/${item.slug}`, { lastModified: item.date, priority: 0.5 })),
  ];
}
