import { DEFAULT_LOCALE, isLocale } from '@/lib/locales';

export * from '@/lib/locales';

const dictionaries = {
  ru: () => import('@/dictionaries/ru.json').then((m) => m.default),
  en: () => import('@/dictionaries/en.json').then((m) => m.default),
  kz: () => import('@/dictionaries/kz.json').then((m) => m.default),
};

export async function getDictionary(lang) {
  return dictionaries[isLocale(lang) ? lang : DEFAULT_LOCALE]();
}
