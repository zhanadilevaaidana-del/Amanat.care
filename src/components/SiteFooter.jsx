import Link from 'next/link';
import { Send, Instagram, Mail } from 'lucide-react';
import { CONTACTS } from '@/lib/config';
import { GOALS } from '@/lib/analytics';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import TrackedLink from '@/components/TrackedLink';

const socialClass =
  'w-10 h-10 grid place-items-center rounded-full border border-[#d3e2df] bg-white text-[#16594f] hover:bg-[#e1efec] transition';

export default function SiteFooter({ lang, dict }) {
  const { footer, nav } = dict;
  const sections = [
    { href: `/${lang}#team`, label: nav.team },
    { href: `/${lang}#project`, label: nav.project },
    { href: `/${lang}#gallery`, label: nav.gallery },
    { href: `/${lang}/news`, label: nav.news },
    { href: `/${lang}#contacts`, label: nav.contacts },
    { href: `/${lang}/families`, label: nav.families },
    { href: `/${lang}/caregivers`, label: nav.caregivers },
  ];

  return (
    <footer className="border-t border-[#d3e2df] bg-white">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-4 max-w-xs">
          <Link href={`/${lang}`} className="font-bold text-lg flex items-center gap-2 text-[#12313a]">
            <span aria-hidden="true" className="w-7 h-7 rounded-full bg-[#1f7a6d] text-white grid place-items-center text-sm">
              ♥
            </span>
            Amanat.care
          </Link>
          <Link
            href={`/${lang}#request`}
            className="self-start px-5 py-2.5 rounded-full bg-[#1f7a6d] hover:bg-[#16594f] text-white text-sm font-medium transition"
          >
            {footer.request}
          </Link>
        </div>

        <nav aria-label={footer.sections}>
          <h2 className="text-sm font-bold mb-3">{footer.sections}</h2>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-[#58727a]">
            {sections.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-[#12313a] transition">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-5">
          <div>
            <h2 className="text-sm font-bold mb-3">{footer.socials}</h2>
            <ul className="flex items-center gap-2">
              {CONTACTS.telegram && (
                <li>
                  <TrackedLink href={CONTACTS.telegram} goal={GOALS.telegramClick} goalParams={{ place: 'footer' }} className={socialClass}>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span className="sr-only">Telegram</span>
                  </TrackedLink>
                </li>
              )}
              {CONTACTS.instagram && (
                <li>
                  <a href={CONTACTS.instagram} target="_blank" rel="noopener noreferrer" className={socialClass}>
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                    <span className="sr-only">Instagram</span>
                  </a>
                </li>
              )}
              {CONTACTS.email && (
                <li>
                  <a href={`mailto:${CONTACTS.email}`} className={socialClass}>
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span className="sr-only">Email</span>
                  </a>
                </li>
              )}
              {!CONTACTS.telegram && !CONTACTS.instagram && !CONTACTS.email && (
                <li className="text-sm text-[#58727a]">{dict.contacts.soon}</li>
              )}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold mb-3">{footer.language}</h2>
            <LanguageSwitcher lang={lang} label={footer.language} />
          </div>
        </div>
      </div>

      <div className="border-t border-[#d3e2df] py-6 px-4 text-center text-xs text-[#58727a]">
        {footer.disclaimer}
      </div>
    </footer>
  );
}
