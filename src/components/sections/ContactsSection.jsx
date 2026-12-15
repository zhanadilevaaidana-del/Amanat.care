import { Mail, Send, Instagram, MapPin } from 'lucide-react';
import { CONTACTS, MAP_EMBED_URL } from '@/lib/config';
import { GOALS } from '@/lib/analytics';
import SectionHeading from '@/components/sections/SectionHeading';
import TrackedLink from '@/components/TrackedLink';

const linkClass = 'font-medium text-[#1f7a6d] hover:text-[#16594f] underline underline-offset-4 break-all';

function Row({ icon: Icon, label, children }) {
  return (
    <li className="flex items-start gap-3">
      <span className="w-10 h-10 shrink-0 rounded-full bg-[#e1efec] text-[#16594f] grid place-items-center">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </span>
      <div className="flex flex-col">
        <span className="text-sm text-[#58727a]">{label}</span>
        {children}
      </div>
    </li>
  );
}

export default function ContactsSection({ t }) {
  const soon = <span className="text-[#58727a]">{t.soon}</span>;

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="scroll-mt-24 py-14 md:py-20 bg-white border-t border-[#d3e2df]">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="flex flex-col gap-6">
          <SectionHeading id="contacts-title" eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />
          <ul className="flex flex-col gap-4">
            <Row icon={Mail} label={t.email}>
              {CONTACTS.email ? <a href={`mailto:${CONTACTS.email}`} className={linkClass}>{CONTACTS.email}</a> : soon}
            </Row>
            <Row icon={Send} label={t.telegram}>
              {CONTACTS.telegram ? (
                <TrackedLink href={CONTACTS.telegram} goal={GOALS.telegramClick} goalParams={{ place: 'contacts' }} className={linkClass}>
                  {CONTACTS.telegram.replace(/^https?:\/\//, '')}
                </TrackedLink>
              ) : soon}
            </Row>
            <Row icon={Instagram} label={t.instagram}>
              {CONTACTS.instagram ? (
                <a href={CONTACTS.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {CONTACTS.instagram.replace(/^https?:\/\//, '')}
                </a>
              ) : soon}
            </Row>
            <Row icon={MapPin} label={t.mapTitle.split(':')[0]}>
              <span className="font-medium">{t.city}</span>
            </Row>
          </ul>
        </div>
        <iframe
          src={MAP_EMBED_URL}
          title={t.mapTitle}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full aspect-[4/3] rounded-2xl border border-[#d3e2df]"
        />
      </div>
    </section>
  );
}
