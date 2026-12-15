export const LOCALES = ['ru', 'en', 'kz'];
export const DEFAULT_LOCALE = 'ru';
export const LOCALE_COOKIE = 'NEXT_LOCALE';
export const LOCALE_HEADER = 'x-amanat-lang';

// URL-сегмент /kz, но по стандарту BCP 47 казахский язык обозначается «kk».
export const HTML_LANG = { ru: 'ru', en: 'en', kz: 'kk' };
export const OG_LOCALE = { ru: 'ru_RU', en: 'en_US', kz: 'kk_KZ' };
export const DATE_LOCALE = { ru: 'ru-RU', en: 'en-GB', kz: 'kk-KZ' };

export const LANG_NAMES = { ru: 'Русский', en: 'English', kz: 'Қазақша' };
export const LANG_SHORT = { ru: 'RU', en: 'EN', kz: 'KZ' };

export function isLocale(value) {
  return LOCALES.includes(value);
}

export function format(template, values = {}) {
  return String(template).replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');
}

export function formatDate(iso, lang) {
  return new Intl.DateTimeFormat(DATE_LOCALE[lang] || DATE_LOCALE.ru, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Almaty',
  }).format(new Date(iso));
}

// Разбирает Accept-Language и возвращает поддерживаемый язык с наибольшим весом.
export function matchAcceptLanguage(header) {
  if (!header) return null;
  const ranked = header
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(';');
      const q = params.find((p) => p.trim().startsWith('q='));
      return { base: tag.split('-')[0], q: q ? Number(q.split('=')[1]) || 0 : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { base } of ranked) {
    if (base === 'kk' || base === 'kz') return 'kz';
    if (base === 'ru') return 'ru';
    if (base === 'en') return 'en';
  }
  return null;
}
