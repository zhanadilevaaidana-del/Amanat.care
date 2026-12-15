import Image from 'next/image';
import { UserRound } from 'lucide-react';
import { TEAM } from '@/lib/config';
import SectionHeading from '@/components/sections/SectionHeading';

export default function TeamSection({ lang, t }) {
  return (
    <section id="team" aria-labelledby="team-title" className="scroll-mt-24 py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4 flex flex-col gap-8">
        <SectionHeading id="team-title" eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TEAM.map((member) => {
            const name = member.name[lang] || member.name.ru;
            return (
              <li key={member.id} className="bg-white border border-[#d3e2df] rounded-2xl overflow-hidden flex flex-col">
                <div className="relative aspect-[4/3] bg-[#e1efec]">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={name}
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[#16594f]">
                      <UserRound className="w-12 h-12" aria-hidden="true" />
                      <span className="text-xs">{t.photoSoon}</span>
                    </div>
                  )}
                </div>
                <div className="p-5 flex flex-col gap-1">
                  <h3 className="font-bold text-lg">{name}</h3>
                  <p className="text-sm font-medium text-[#1f7a6d]">{t.roles[member.role]}</p>
                  <p className="text-sm text-[#58727a] leading-relaxed mt-1">{member.bio[lang] || member.bio.ru}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
