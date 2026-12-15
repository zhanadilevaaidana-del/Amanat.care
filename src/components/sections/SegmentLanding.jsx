import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { format } from '@/lib/locales';
import SectionHeading from '@/components/sections/SectionHeading';

export default function SegmentLanding({ lang, segment, t, stepLabel }) {
  const ctaHref = `/${lang}?segment=${segment}#request`;

  return (
    <>
      <section className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4 flex flex-col gap-6">
          <p className="text-sm font-medium text-[#1f7a6d]">{t.eyebrow}</p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight max-w-3xl text-balance">{t.title}</h1>
          <p className="text-[#58727a] text-lg leading-relaxed max-w-2xl text-pretty">{t.subtitle}</p>
          <div className="flex flex-wrap gap-3">
            <Link href={ctaHref} className="px-6 py-3 rounded-full bg-[#1f7a6d] hover:bg-[#16594f] text-white font-medium transition">
              {t.cta}
            </Link>
            {t.secondaryCta && (
              <Link href="/login?role=specialist" className="px-6 py-3 rounded-full border border-[#1f7a6d] text-[#1f7a6d] hover:bg-[#e1efec] font-medium transition">
                {t.secondaryCta}
              </Link>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="benefits-title" className="py-14 bg-white border-y border-[#d3e2df]">
        <div className="max-w-6xl mx-auto px-4 flex flex-col gap-8">
          <SectionHeading id="benefits-title" title={t.benefitsTitle} />
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.benefits.map((item) => (
              <li key={item.title} className="rounded-2xl bg-[#f3f7f6] border border-[#d3e2df] p-6 flex flex-col gap-2">
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-[#58727a] leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="py-14">
        <div className="max-w-6xl mx-auto px-4 flex flex-col gap-8">
          <SectionHeading id="steps-title" title={t.stepsTitle} />
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.steps.map((item, index) => (
              <li key={item.title} className="rounded-2xl bg-white border border-[#d3e2df] p-6 flex flex-col gap-2">
                <span className="text-sm font-medium text-[#1f7a6d]">{format(stepLabel, { n: index + 1 })}</span>
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-[#58727a] leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="trust-title" className="py-14 bg-[#12313a] text-white">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="flex flex-col gap-3">
            <h2 id="trust-title" className="text-2xl md:text-4xl font-bold tracking-tight text-balance">{t.trustTitle}</h2>
            <p className="text-[#e1efec] leading-relaxed">{t.trustNote}</p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {t.trustItems.map((item) => (
              <li key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                <ShieldCheck className="w-5 h-5 shrink-0 text-[#9fd8cd]" aria-hidden="true" />
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="cta-title" className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="rounded-3xl bg-[#e1efec] border border-[#d3e2df] p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex flex-col gap-2">
              <h2 id="cta-title" className="text-2xl md:text-3xl font-bold text-balance">{t.ctaTitle}</h2>
              <p className="text-[#16594f] leading-relaxed">{t.ctaText}</p>
            </div>
            <Link href={ctaHref} className="self-start md:self-auto px-6 py-3 rounded-full bg-[#1f7a6d] hover:bg-[#16594f] text-white font-medium transition">
              {t.cta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
