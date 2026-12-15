import { getDictionary } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';
import SegmentLanding from '@/components/sections/SegmentLanding';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return buildMetadata({ lang, path: '/caregivers', ...dict.meta.caregivers });
}

export default async function CaregiversPage({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return <SegmentLanding lang={lang} segment="caregivers" t={dict.caregivers} stepLabel={dict.landing.stepLabel} />;
}
