'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import CareRequestModal from '@/components/CareRequestModal';

export default function RequestSection({ t, formT, currentUser }) {
  const segment = useSearchParams().get('segment');
  const forCaregivers = segment === 'caregivers';

  return (
    <section id="request" aria-labelledby="request-title" className="scroll-mt-24 py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="flex flex-col gap-3 max-w-md">
          <p className="text-sm font-medium text-[#1f7a6d]">{t.eyebrow}</p>
          <h2 id="request-title" className="text-2xl md:text-4xl font-bold tracking-tight leading-tight text-balance">
            {forCaregivers ? t.caregiversTitle : t.title}
          </h2>
          <p className="text-[#58727a] text-lg leading-relaxed">{forCaregivers ? t.caregiversText : t.text}</p>
          {forCaregivers && (
            <Link href="/login?role=specialist" className="self-start font-medium text-[#1f7a6d] underline underline-offset-4 hover:text-[#16594f]">
              {t.caregiversRegister}
            </Link>
          )}
        </div>
        <div className="bg-white border border-[#d3e2df] rounded-2xl p-6">
          <CareRequestModal variant="inline" currentUser={currentUser} t={formT} segment={segment} />
        </div>
      </div>
    </section>
  );
}
