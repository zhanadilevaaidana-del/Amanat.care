'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LOCALES, LOCALE_COOKIE, LANG_NAMES, LANG_SHORT, HTML_LANG, isLocale } from '@/lib/locales';
import { reachGoal, GOALS } from '@/lib/analytics';

function rememberLocale(lang) {
  document.cookie = `${LOCALE_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

export default function LanguageSwitcher({ lang, label, className = '' }) {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const segments = pathname.split('/');
  const isLocalized = isLocale(segments[1]);

  function hrefFor(target) {
    if (!isLocalized) return pathname;
    const next = [...segments];
    next[1] = target;
    return next.join('/') || '/';
  }

  function handleSelect(event, target) {
    if (target === lang) return;
    rememberLocale(target);
    reachGoal(GOALS.langSwitch, { from: lang, to: target });
    if (!isLocalized) {
      event.preventDefault();
      router.refresh();
    }
  }

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center rounded-full border border-[#d3e2df] bg-white p-0.5 text-xs font-medium">
        {LOCALES.map((l) => {
          const active = l === lang;
          return (
            <li key={l}>
              <Link
                href={hrefFor(l)}
                hrefLang={HTML_LANG[l]}
                lang={HTML_LANG[l]}
                aria-current={active ? 'true' : undefined}
                onClick={(e) => handleSelect(e, l)}
                className={`block px-2.5 py-1.5 rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f7a6d] ${
                  active ? 'bg-[#1f7a6d] text-white' : 'text-[#12313a] hover:bg-[#e1efec]'
                }`}
              >
                <span aria-hidden="true">{LANG_SHORT[l]}</span>
                <span className="sr-only">{LANG_NAMES[l]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
