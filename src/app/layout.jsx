import './globals.css';
import { createClient } from '@/lib/supabase/server';
import Header from '@/components/Header';
import AiChat from '@/components/AiChat';
import YandexMetrika from '@/components/YandexMetrika';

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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="min-h-screen flex flex-col"
        style={{ fontFamily: "'Onest', system-ui, sans-serif" }}
      >
        {process.env.NEXT_PUBLIC_YM_ID && /^\d+$/.test(process.env.NEXT_PUBLIC_YM_ID) && (
          <YandexMetrika counterId={process.env.NEXT_PUBLIC_YM_ID} />
        )}
        <Header user={user} role={role} />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[#d3e2df] py-6 px-4 text-center text-xs text-[#58727a]">
          © Amanat.care. Платформа проверки и подбора специалистов по уходу. Не заменяет экстренную медицинскую помощь.
        </footer>
        <AiChat />
      </body>
    </html>
  );
}
