import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDictionary, formatDate, LOCALES } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';
import { NEWS, getNewsItem } from '@/lib/news';

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => NEWS.map((item) => ({ lang, slug: item.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const item = getNewsItem(slug, lang);
  if (!item) return {};
  return buildMetadata({
    lang,
    path: `/news/${slug}`,
    title: `${item.title} — Amanat.care`,
    description: item.excerpt,
    type: 'article',
    publishedTime: item.date,
  });
}

export default async function NewsArticlePage({ params }) {
  const { lang, slug } = await params;
  const item = getNewsItem(slug, lang);
  if (!item) notFound();
  const dict = await getDictionary(lang);

  return (
    <article className="max-w-3xl mx-auto px-4 py-14 md:py-20 flex flex-col gap-6">
      <nav aria-label="Breadcrumb" className="text-sm text-[#58727a]">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href={`/${lang}`} className="hover:text-[#12313a]">{dict.news.home}</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={`/${lang}/news`} className="hover:text-[#12313a]">{dict.news.eyebrow}</Link></li>
        </ol>
      </nav>
      <header className="flex flex-col gap-3">
        <time dateTime={item.date} className="text-sm text-[#58727a]">{formatDate(item.date, lang)}</time>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-balance">{item.title}</h1>
        <p className="text-lg text-[#58727a] leading-relaxed">{item.excerpt}</p>
      </header>
      <div className="flex flex-col gap-4 text-lg leading-relaxed">
        {item.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <Link
        href={`/${lang}/news`}
        className="self-start px-5 py-2.5 rounded-full border border-[#1f7a6d] text-[#1f7a6d] hover:bg-[#e1efec] text-sm font-medium transition"
      >
        {`← ${dict.news.back}`}
      </Link>
    </article>
  );
}
