'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Header({ user, role, lang = 'ru', t }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const { nav, auth } = t;

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push(`/${lang}`);
    router.refresh();
  }

  const sectionLinks = [
    { href: `/${lang}#team`, label: nav.team },
    { href: `/${lang}#project`, label: nav.project },
    { href: `/${lang}#gallery`, label: nav.gallery },
    { href: `/${lang}/news`, label: nav.news },
    { href: `/${lang}#contacts`, label: nav.contacts },
  ];
  const segmentLinks = [
    { href: `/${lang}/families`, label: nav.families },
    { href: `/${lang}/caregivers`, label: nav.caregivers },
  ];

  const authLinks = (
    <>
      {!user && (
        <>
          <Link
            href="/login?role=specialist"
            className="px-4 py-2 rounded-full border border-[#1f7a6d] text-[#1f7a6d] font-medium hover:bg-[#e1efec] transition text-center"
          >
            {auth.specialist}
          </Link>
          <Link
            href="/login?role=family"
            className="px-4 py-2 rounded-full bg-[#1f7a6d] text-white font-medium hover:bg-[#16594f] transition text-center"
          >
            {auth.login}
          </Link>
        </>
      )}

      {user && role === 'specialist' && (
        <Link
          href="/dashboard/specialist"
          className="px-4 py-2 rounded-full bg-[#e1efec] text-[#16594f] font-medium text-center"
        >
          {auth.specialistCabinet}
        </Link>
      )}

      {user && role === 'family' && (
        <Link
          href="/dashboard/family"
          className="px-4 py-2 rounded-full bg-[#e1efec] text-[#16594f] font-medium text-center"
        >
          {auth.myRequests}
        </Link>
      )}

      {user && role === 'admin' && (
        <Link
          href="/admin"
          className="px-4 py-2 rounded-full bg-[#12313a] text-white font-medium text-center"
        >
          {auth.admin}
        </Link>
      )}

      {user && (
        <button
          onClick={handleSignOut}
          className="px-3 py-2 text-[#58727a] hover:text-[#12313a] cursor-pointer"
        >
          {auth.signOut}
        </button>
      )}
    </>
  );

  return (
    <header className="border-b border-[#d3e2df] bg-white/90 backdrop-blur sticky top-0 z-30">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-[#12313a] focus:px-4 focus:py-2 focus:text-white"
      >
        {nav.skip}
      </a>
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
        <Link href={`/${lang}`} className="font-bold text-xl flex items-center gap-2 text-[#12313a] shrink-0">
          <span aria-hidden="true" className="w-7 h-7 rounded-full bg-[#1f7a6d] text-white grid place-items-center text-sm">
            ♥
          </span>
          Amanat.care
        </Link>

        <nav aria-label={nav.label} className="hidden lg:block">
          <ul className="flex items-center gap-5 text-sm font-medium text-[#12313a]">
            {sectionLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-[#1f7a6d] transition">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 text-sm">
          <LanguageSwitcher lang={lang} label={nav.language} />
          <div className="hidden md:flex items-center gap-2">{authLinks}</div>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="lg:hidden w-10 h-10 grid place-items-center rounded-full border border-[#d3e2df] text-[#12313a] cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            <span className="sr-only">{menuOpen ? nav.closeMenu : nav.menu}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="lg:hidden border-t border-[#d3e2df] bg-white">
          <nav aria-label={nav.label} className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-4">
            <ul className="flex flex-col text-base font-medium text-[#12313a]">
              {[...sectionLinks, ...segmentLinks].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-2.5 hover:text-[#1f7a6d]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2 text-sm md:hidden">{authLinks}</div>
          </nav>
        </div>
      )}
    </header>
  );
}
