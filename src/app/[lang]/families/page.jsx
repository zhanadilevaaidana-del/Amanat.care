import { getDictionary } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';
import SegmentLanding from '@/components/sections/SegmentLanding';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return buildMetadata({ lang, path: '/families', ...dict.meta.families });
}

export default async function FamiliesPage({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return <SegmentLanding lang={lang} segment="families" t={dict.families} stepLabel={dict.landing.stepLabel} />;
}
