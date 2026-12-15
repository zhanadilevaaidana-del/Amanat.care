// Единый файл констант сайта. Всё, что помечено «ЗАГЛУШКА», нужно заменить реальными данными.
// Пустая строка означает «данных пока нет»: на сайте вместо ссылки покажется аккуратная пометка «Скоро».

// ЗАГЛУШКА: основной домен сайта (используется в canonical, hreflang, sitemap, Open Graph).
// Можно задать через переменную окружения NEXT_PUBLIC_SITE_URL без правки кода.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://amanat.care').replace(/\/$/, '');

export const SITE_NAME = 'Amanat.care';

// ЗАГЛУШКА: ссылка на видео YouTube (обычная ссылка вида https://www.youtube.com/watch?v=XXXX или https://youtu.be/XXXX).
export const VIDEO_URL = '';

// ЗАГЛУШКА: ссылка на питч-презентацию (Google Slides, Canva, PDF и т.п.).
export const PITCH_URL = '';

// ЗАГЛУШКА: ссылка на продающую презентацию для партнёров.
export const SALES_URL = '';

// ЗАГЛУШКА: ссылка для встраивания презентации (например, Google Slides → «Опубликовать в интернете» → «Встроить»).
// Если оставить пустой, на сайте будут только кнопки «Открыть презентацию».
export const PITCH_EMBED_URL = '';

export const CONTACTS = {
  // ЗАГЛУШКА: email для связи.
  email: '',
  // ЗАГЛУШКА: ссылка на Telegram, например https://t.me/amanat_care
  telegram: '',
  // ЗАГЛУШКА: ссылка на Instagram, например https://instagram.com/amanat.care
  instagram: '',
};

// Карта Google Maps с отметкой Алматы (без API-ключа).
export const MAP_EMBED_URL = 'https://maps.google.com/maps?q=Almaty%2C%20Kazakhstan&z=11&output=embed';

// Команда. photo: путь к файлу в /public (например, '/team/aigerim.jpg') или null — тогда показывается место под фото.
export const TEAM = [
  {
    id: 'aigerim',
    role: 'ceo',
    photo: null, // ЗАГЛУШКА: фото
    name: {
      ru: 'Жаркымбекова Айгерим',
      en: 'Aigerim Zharkymbekova',
      kz: 'Жаркымбекова Айгерим',
    },
    // ЗАГЛУШКА: строка о себе на трёх языках. Проверьте также написание имён в en (латиница) и kz (казахская орфография).
    bio: {
      ru: '[Строка о себе: заполните в lib/config.js]',
      en: '[One line about yourself: edit in lib/config.js]',
      kz: '[Өзіңіз туралы бір жол: lib/config.js файлында толтырыңыз]',
    },
  },
  {
    id: 'aidana',
    role: 'cofounder',
    photo: null, // ЗАГЛУШКА: фото
    name: {
      ru: 'Жанадилкызы Айдана',
      en: 'Aidana Zhanadilkyzy',
      kz: 'Жанадилкызы Айдана',
    },
    bio: {
      ru: '[Строка о себе: заполните в lib/config.js]',
      en: '[One line about yourself: edit in lib/config.js]',
      kz: '[Өзіңіз туралы бір жол: lib/config.js файлында толтырыңыз]',
    },
  },
  {
    id: 'alina',
    role: 'designer',
    photo: null, // ЗАГЛУШКА: фото
    name: {
      ru: 'Абдуллина Алина',
      en: 'Alina Abdullina',
      kz: 'Абдуллина Алина',
    },
    bio: {
      ru: '[Строка о себе: заполните в lib/config.js]',
      en: '[One line about yourself: edit in lib/config.js]',
      kz: '[Өзіңіз туралы бір жол: lib/config.js файлында толтырыңыз]',
    },
  },
];

// ЗАГЛУШКА: 6 фото галереи. Положите свои файлы в /public/gallery и поменяйте src и подписи.
export const GALLERY = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `/gallery/placeholder-${n}.svg`,
  width: 1200,
  height: 900,
  alt: {
    ru: `Фото ${n} из жизни проекта (заглушка)`,
    en: `Project photo ${n} (placeholder)`,
    kz: `Жоба өмірінен ${n}-фото (уақытша сурет)`,
  },
}));
