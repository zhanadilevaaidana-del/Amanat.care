import { VIDEO_URL, PITCH_URL, SALES_URL, PITCH_EMBED_URL } from '@/lib/config';
import { GOALS } from '@/lib/analytics';
import SectionHeading from '@/components/sections/SectionHeading';
import VideoEmbed from '@/components/sections/VideoEmbed';
import TrackedLink from '@/components/TrackedLink';

export default function ProjectSection({ t }) {
  return (
    <section id="project" aria-labelledby="project-title" className="scroll-mt-24 py-14 md:py-20 bg-white border-y border-[#d3e2df]">
      <div className="max-w-6xl mx-auto px-4 flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <SectionHeading id="project-title" eyebrow={t.eyebrow} title={t.title} />
          <p className="text-lg leading-relaxed max-w-3xl text-pretty">{t.idea}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-[#f3f7f6] border border-[#d3e2df] p-6 flex flex-col gap-2">
            <h3 className="font-bold text-lg">{t.problemTitle}</h3>
            <p className="text-[#58727a] leading-relaxed">{t.problem}</p>
          </div>
          <div className="rounded-2xl bg-[#e1efec] border border-[#d3e2df] p-6 flex flex-col gap-2">
            <h3 className="font-bold text-lg text-[#16594f]">{t.solutionTitle}</h3>
            <p className="text-[#12313a] leading-relaxed">{t.solution}</p>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <h3 className="text-xl font-bold">{t.verifyTitle}</h3>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.verifySteps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-[#d3e2df] p-5 flex flex-col gap-2">
                <span className="w-8 h-8 rounded-full bg-[#1f7a6d] text-white grid place-items-center text-sm font-bold" aria-hidden="true">
                  {index + 1}
                </span>
                <h4 className="font-bold">{step.title}</h4>
                <p className="text-sm text-[#58727a] leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="flex flex-col gap-3">
            <h3 className="text-xl font-bold">{t.videoTitle}</h3>
            <VideoEmbed url={VIDEO_URL} title={t.videoTitle} playLabel={t.playVideo} soonLabel={t.videoSoon} />
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-xl font-bold">{t.pitchTitle}</h3>
            {PITCH_EMBED_URL ? (
              <iframe
                src={PITCH_EMBED_URL}
                title={t.pitchTitle}
                loading="lazy"
                className="aspect-video w-full rounded-2xl border border-[#d3e2df]"
                allowFullScreen
              />
            ) : (
              <div className="aspect-video rounded-2xl bg-[#12313a] text-white p-6 flex flex-col justify-end gap-2">
                <p className="text-2xl font-bold">Amanat.care</p>
                <p className="text-sm text-[#e1efec] leading-relaxed">{t.pitchText}</p>
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              {PITCH_URL ? (
                <TrackedLink
                  href={PITCH_URL}
                  goal={GOALS.pitchOpen}
                  goalParams={{ deck: 'pitch' }}
                  className="px-5 py-2.5 rounded-full bg-[#1f7a6d] hover:bg-[#16594f] text-white text-sm font-medium transition"
                >
                  {t.openPitch}
                </TrackedLink>
              ) : (
                <span className="px-5 py-2.5 rounded-full bg-[#e1efec] text-[#16594f] text-sm font-medium" aria-disabled="true">
                  {`${t.openPitch} · ${t.soon}`}
                </span>
              )}
              {SALES_URL && (
                <TrackedLink
                  href={SALES_URL}
                  goal={GOALS.pitchOpen}
                  goalParams={{ deck: 'sales' }}
                  className="px-5 py-2.5 rounded-full border border-[#1f7a6d] text-[#1f7a6d] hover:bg-[#e1efec] text-sm font-medium transition"
                >
                  {t.openSales}
                </TrackedLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
