import ru from './dictionaries/ru.json';
import en from './dictionaries/en.json';
import kz from './dictionaries/kz.json';

export const locales = ['ru', 'en', 'kz'];
export const defaultLocale = 'ru';
export const localeTags = { ru: 'ru', en: 'en', kz: 'kk-KZ' };

const dictionaries = { ru, en, kz };

export function isLocale(value) {
  return locales.includes(value);
}

export function getDictionary(locale) {
  return dictionaries[isLocale(locale) ? locale : defaultLocale];
}

export function localizedPath(pathname, locale) {
  const path = pathname.replace(/^\/(ru|en|kz)(?=\/|$)/, '') || '/';
  return `/${locale}${path === '/' ? '' : path}`;
}
