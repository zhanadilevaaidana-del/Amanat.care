import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale, localeTags, locales } from '@/lib/i18n';
import { formatNewsDate, NEWS, NEWS_UI } from '@/lib/news';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const ui = NEWS_UI[lang];
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://amanat.care').replace(/\/+$/, '');
  return {
    title: ui.title,
    description: ui.title,
    alternates: {
      canonical: `${baseUrl}/${lang}/news`,
      languages: Object.fromEntries(
        locales.map((locale) => [localeTags[locale], `${baseUrl}/${locale}/news`])
      ),
    },
  };
}

export default async function NewsPage({ params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const ui = NEWS_UI[lang];
  const posts = [...NEWS].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 md:py-14">
      <h1 className="text-3xl md:text-4xl font-bold mb-6">{ui.title}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="bg-white border border-[#d3e2df] rounded-2xl p-5 flex flex-col"
          >
            <time dateTime={post.date} className="text-xs text-[#58727a]">
              {formatNewsDate(post.date, lang)}
            </time>
            <h2 className="text-xl font-bold mt-2 mb-3">{post.title[lang]}</h2>
            <p className="text-sm text-[#58727a] leading-relaxed flex-1">{post.description[lang]}</p>
            <Link
              href={`/${lang}/news/${post.slug}`}
              className="mt-5 text-sm font-medium text-[#1f7a6d] hover:underline"
            >
              {ui.readMore} →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
