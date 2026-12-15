'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { locales, localizedPath } from '@/lib/i18n';

export default function Header({ user, role, locale, dictionary }) {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();
  const text = dictionary.common;

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push(`/${locale}`);
    router.refresh();
  }

  return (
    <header className="border-b border-[#d3e2df] bg-white/90 backdrop-blur sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3 flex-wrap">
        <Link href={`/${locale}`} className="font-bold text-xl flex items-center gap-2 text-[#12313a]">
          <span className="w-7 h-7 rounded-full bg-[#1f7a6d] text-white grid place-items-center text-sm">
            ♥
          </span>
          Amanat.care
        </Link>

        <nav className="flex items-center gap-2 flex-wrap text-sm">
          <Link href={`/${locale}#about`} className="px-2 py-2 text-[#58727a] hover:text-[#1f7a6d]">
            {text.about}
          </Link>
          <Link href={`/${locale}#project`} className="px-2 py-2 text-[#58727a] hover:text-[#1f7a6d]">
            {text.project}
          </Link>
          <Link href={`/${locale}#gallery`} className="px-2 py-2 text-[#58727a] hover:text-[#1f7a6d]">
            {text.gallery}
          </Link>
          <Link href={`/${locale}#contacts`} className="px-2 py-2 text-[#58727a] hover:text-[#1f7a6d]">
            {text.contacts}
          </Link>
          <Link href={`/${locale}/news`} className="px-2 py-2 text-[#58727a] hover:text-[#1f7a6d]">
            {text.news}
          </Link>
          <label className="sr-only" htmlFor="language-select">{dictionary.common.language}</label>
          <select
            id="language-select"
            value={locale}
            onChange={(event) => {
              const nextPath = localizedPath(pathname, event.target.value);
              router.push(`${nextPath}${window.location.search}`);
            }}
            className="border border-[#d3e2df] bg-white rounded-full px-3 py-2 text-sm text-[#12313a]"
          >
            {locales.map((language) => (
              <option key={language} value={language}>{language.toUpperCase()}</option>
            ))}
          </select>

          {!user && (
            <>
              <Link
                href={`/${locale}/login?role=specialist`}
                className="px-4 py-2 rounded-full border border-[#1f7a6d] text-[#1f7a6d] font-medium hover:bg-[#e1efec] transition"
              >
                {text.specialist}
              </Link>
              <Link
                href={`/${locale}/login?role=family`}
                className="px-4 py-2 rounded-full bg-[#1f7a6d] text-white font-medium hover:bg-[#16594f] transition"
              >
                {text.loginRequest}
              </Link>
            </>
          )}

          {user && role === 'specialist' && (
            <Link
              href={`/${locale}/dashboard/specialist`}
              className="px-4 py-2 rounded-full bg-[#e1efec] text-[#16594f] font-medium"
            >
              {text.specialistDashboard}
            </Link>
          )}

          {user && role === 'family' && (
            <Link
              href={`/${locale}/dashboard/family`}
              className="px-4 py-2 rounded-full bg-[#e1efec] text-[#16594f] font-medium"
            >
              {text.myRequests}
            </Link>
          )}

          {user && role === 'admin' && (
            <Link
              href={`/${locale}/admin`}
              className="px-4 py-2 rounded-full bg-[#12313a] text-white font-medium"
            >
              {text.admin}
            </Link>
          )}

          {user && (
            <button
              onClick={handleSignOut}
              className="px-3 py-2 text-[#58727a] hover:text-[#12313a] cursor-pointer"
            >
              {text.signOut}
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
