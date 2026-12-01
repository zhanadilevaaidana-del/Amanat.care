import { createClient } from '@/lib/supabase/server';
import SpecialistCatalog from '@/components/SpecialistCatalog';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const supabase = await createClient();

  const [{ data: { user } }, { data: specialists }] = await Promise.all([
    supabase.auth.getUser(),
    supabase
      .from('specialists')
      .select('*, profiles(full_name)')
      .eq('verification_status', 'approved')
      .order('rating_avg', { ascending: false }),
  ]);

  return (
    <SpecialistCatalog
      initialSpecialists={specialists || []}
      currentUser={user}
    />
  );
}
