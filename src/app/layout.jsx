import { Onest } from 'next/font/google';
import './globals.css';
import { createClient } from '@/lib/supabase/server';
import Header from '@/components/Header';

const onest = Onest({ subsets: ['cyrillic', 'latin'], weight: ['400', '500', '700'] });

export const metadata = {
  title: 'Amanat.care — проверенные сиделки и медсёстры',
  description: 'Платформа подбора проверенных специалистов по уходу за пожилыми и тяжелобольными близкими.',
};

export default async function RootLayout({ children }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let role = null;
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();
    role = profile?.role || 'family';
  }

  return (
    <html lang="ru">
      <body className={`${onest.className} min-h-screen flex flex-col`}>
        <Header user={user} role={role} />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[#d3e2df] py-6 px-4 text-center text-xs text-[#58727a]">
          © Amanat.care. Платформа проверки и подбора специалистов по уходу. Не заменяет экстренную медицинскую помощь.
        </footer>
      </body>
    </html>
  );
}
