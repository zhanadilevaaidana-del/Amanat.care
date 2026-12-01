'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function Header({ user, role }) {
  const router = useRouter();
  const supabase = createClient();

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  }

  return (
    <header className="border-b border-[#d3e2df] bg-white/90 backdrop-blur sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3 flex-wrap">
        <Link href="/" className="font-bold text-xl flex items-center gap-2 text-[#12313a]">
          <span className="w-7 h-7 rounded-full bg-[#1f7a6d] text-white grid place-items-center text-sm">
            ♥
          </span>
          Amanat.care
        </Link>

        <nav className="flex items-center gap-2 flex-wrap text-sm">
          {!user && (
            <>
              <Link
                href="/login?role=specialist"
                className="px-4 py-2 rounded-full border border-[#1f7a6d] text-[#1f7a6d] font-medium hover:bg-[#e1efec] transition"
              >
                Я специалист
              </Link>
              <Link
                href="/login?role=family"
                className="px-4 py-2 rounded-full bg-[#1f7a6d] text-white font-medium hover:bg-[#16594f] transition"
              >
                Войти / Заявка
              </Link>
            </>
          )}

          {user && role === 'specialist' && (
            <Link
              href="/dashboard/specialist"
              className="px-4 py-2 rounded-full bg-[#e1efec] text-[#16594f] font-medium"
            >
              Кабинет специалиста
            </Link>
          )}

          {user && role === 'family' && (
            <Link
              href="/dashboard/family"
              className="px-4 py-2 rounded-full bg-[#e1efec] text-[#16594f] font-medium"
            >
              Мои заявки
            </Link>
          )}

          {user && role === 'admin' && (
            <Link
              href="/admin"
              className="px-4 py-2 rounded-full bg-[#12313a] text-white font-medium"
            >
              Админ-панель
            </Link>
          )}

          {user && (
            <button
              onClick={handleSignOut}
              className="px-3 py-2 text-[#58727a] hover:text-[#12313a] cursor-pointer"
            >
              Выйти
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
