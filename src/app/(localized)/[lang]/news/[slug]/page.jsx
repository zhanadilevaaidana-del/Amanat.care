import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale, localeTags, locales } from '@/lib/i18n';
import { VIDEO_URL } from '@/lib/config';
import { formatNewsDate, getNewsPost, NEWS, NEWS_UI } from '@/lib/news';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    NEWS.map((post) => ({ lang, slug: post.slug }))
  );
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};

  const post = getNewsPost(slug);
  if (!post) return {};

  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://amanat.care').replace(/\/+$/, '');
  const url = `${baseUrl}/${lang}/news/${post.slug}`;
  return {
    title: post.openGraphTitle[lang],
    description: post.openGraphDescription[lang],
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        locales.map((locale) => [localeTags[locale], `${baseUrl}/${locale}/news/${post.slug}`])
      ),
    },
    openGraph: {
      title: post.openGraphTitle[lang],
      description: post.openGraphDescription[lang],
      url,
      type: 'article',
      locale: localeTags[lang],
      alternateLocale: locales
        .filter((locale) => locale !== lang)
        .map((locale) => localeTags[locale]),
    },
  };
}

export default async function NewsDetailPage({ params }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();

  const post = getNewsPost(slug);
  if (!post) notFound();

  const ui = NEWS_UI[lang];
  return (
    <article className="max-w-3xl mx-auto px-4 py-10 md:py-14">
      <Link
        href={`/${lang}/news`}
        className="inline-block mb-6 text-sm font-medium text-[#1f7a6d] hover:underline"
      >
        ← {ui.back}
      </Link>
      <time dateTime={post.date} className="block text-sm text-[#58727a] mb-3">
        {formatNewsDate(post.date, lang)}
      </time>
      <h1 className="text-3xl md:text-4xl font-bold mb-5">{post.title[lang]}</h1>
      <div className="space-y-4 text-base text-[#58727a] leading-relaxed">
        {post.content[lang].map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {post.slug === 'project-team-video' && (
          <a
            href={VIDEO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-medium text-[#1f7a6d] hover:underline"
          >
            YouTube →
          </a>
        )}
      </div>
    </article>
  );
}
