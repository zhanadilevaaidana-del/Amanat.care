import Link from 'next/link';
import { getDictionary, formatDate } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';
import { getNewsList } from '@/lib/news';
import SectionHeading from '@/components/sections/SectionHeading';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return buildMetadata({ lang, path: '/news', ...dict.meta.news });
}

export default async function NewsPage({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const items = getNewsList(lang);

  return (
    <div className="max-w-6xl mx-auto px-4 py-14 md:py-20 flex flex-col gap-10">
      <SectionHeading as="h1" eyebrow={dict.news.eyebrow} title={dict.news.title} subtitle={dict.news.subtitle} />
      <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <li key={item.slug}>
            <article className="h-full bg-white border border-[#d3e2df] rounded-2xl p-6 flex flex-col gap-3">
              <time dateTime={item.date} className="text-sm text-[#58727a]">{formatDate(item.date, lang)}</time>
              <h2 className="text-lg font-bold leading-snug text-balance">
                <Link href={`/${lang}/news/${item.slug}`} className="hover:text-[#1f7a6d]">{item.title}</Link>
              </h2>
              <p className="text-[#58727a] leading-relaxed">{item.excerpt}</p>
              <Link
                href={`/${lang}/news/${item.slug}`}
                className="mt-auto self-start text-sm font-medium text-[#1f7a6d] underline underline-offset-4 hover:text-[#16594f]"
                aria-label={`${dict.news.readMore}: ${item.title}`}
              >
                {dict.news.readMore}
              </Link>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
