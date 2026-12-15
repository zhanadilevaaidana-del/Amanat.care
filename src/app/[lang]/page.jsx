import { Suspense } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { getDictionary, DATE_LOCALE } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';
import SpecialistCatalog from '@/components/SpecialistCatalog';
import RequestSection from '@/components/sections/RequestSection';
import ProjectSection from '@/components/sections/ProjectSection';
import TeamSection from '@/components/sections/TeamSection';
import GallerySection from '@/components/sections/GallerySection';
import ContactsSection from '@/components/sections/ContactsSection';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return buildMetadata({ lang, ...dict.meta.home });
}

export default async function LocalizedHomePage({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  let user = null;
  let specialists = [];
  try {
    const supabase = await createClient();
    const [userResult, specialistsResult] = await Promise.all([
      supabase.auth.getUser(),
      supabase
        .from('specialists')
        .select('*, profiles(full_name)')
        .eq('verification_status', 'approved')
        .order('rating_avg', { ascending: false }),
    ]);
    user = userResult.data?.user ?? null;
    specialists = specialistsResult.data ?? [];
  } catch (error) {
    console.error('Supabase unavailable on home page:', error.message);
  }

  const formT = { form: dict.form, specialties: dict.specialties, cities: dict.cities };
  const segments = [
    { href: `/${lang}/families`, label: dict.nav.families, text: dict.families.title },
    { href: `/${lang}/caregivers`, label: dict.nav.caregivers, text: dict.caregivers.title },
  ];

  return (
    <>
      <SpecialistCatalog
        initialSpecialists={specialists || []}
        currentUser={user}
        t={{ catalog: dict.catalog, ...formT }}
        numberLocale={DATE_LOCALE[lang]}
      />

      <div className="max-w-6xl mx-auto px-4 pb-4">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {segments.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="h-full rounded-2xl bg-[#e1efec] border border-[#d3e2df] p-6 flex flex-col gap-1 hover:border-[#1f7a6d] transition"
              >
                <span className="text-sm font-medium text-[#1f7a6d]">{item.label} →</span>
                <span className="font-bold text-lg text-balance">{item.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <Suspense fallback={null}>
        <RequestSection t={dict.request} formT={formT} currentUser={user} />
      </Suspense>
      <ProjectSection t={dict.project} />
      <TeamSection lang={lang} t={dict.team} />
      <GallerySection lang={lang} t={dict.gallery} />
      <ContactsSection t={dict.contacts} />
    </>
  );
}
