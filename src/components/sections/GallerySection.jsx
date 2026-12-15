'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY } from '@/lib/config';
import { format } from '@/lib/locales';
import SectionHeading from '@/components/sections/SectionHeading';

export default function GallerySection({ lang, t }) {
  const [active, setActive] = useState(null);
  const dialogRef = useRef(null);
  const triggerRefs = useRef([]);
  const total = GALLERY.length;

  const close = useCallback(() => setActive(null), []);
  const step = useCallback((delta) => setActive((i) => (i === null ? i : (i + delta + total) % total)), [total]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active !== null && !dialog.open) dialog.showModal();
    if (active === null && dialog.open) dialog.close();
  }, [active]);

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  }

  const lastActive = useRef(null);
  if (active !== null) lastActive.current = active;

  const current = active !== null ? GALLERY[active] : null;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="scroll-mt-24 py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4 flex flex-col gap-8">
        <SectionHeading id="gallery-title" eyebrow={t.eyebrow} title={t.title} />
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {GALLERY.map((photo, index) => {
            const alt = photo.alt[lang] || photo.alt.ru;
            return (
              <li key={photo.src}>
                <button
                  type="button"
                  ref={(el) => { triggerRefs.current[index] = el; }}
                  onClick={() => setActive(index)}
                  className="relative block w-full aspect-[4/3] overflow-hidden rounded-2xl border border-[#d3e2df] bg-[#e1efec] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f7a6d]"
                >
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="object-cover hover:scale-105 transition duration-300"
                    unoptimized={photo.src.endsWith('.svg')}
                  />
                  <span className="sr-only">{format(t.open, { alt })}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => {
          const index = lastActive.current;
          setActive(null);
          if (index !== null) triggerRefs.current[index]?.focus();
        }}
        onKeyDown={handleKeyDown}
        onClick={(e) => { if (e.target === dialogRef.current) close(); }}
        aria-label={current ? current.alt[lang] || current.alt.ru : t.title}
        className="m-auto w-full max-w-5xl bg-transparent p-4 backdrop:bg-[#12313a]/85"
      >
        {current && (
          <figure className="flex flex-col gap-3">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#e1efec]">
              <Image
                src={current.src}
                alt={current.alt[lang] || current.alt.ru}
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-contain"
                unoptimized={current.src.endsWith('.svg')}
              />
            </div>
            <figcaption className="flex items-center justify-between gap-3 text-white text-sm">
              <span aria-live="polite">{format(t.counter, { current: active + 1, total })}</span>
              <span className="hidden sm:block text-[#e1efec]">{t.hint}</span>
              <span className="flex items-center gap-2">
                <button type="button" onClick={() => step(-1)} className="w-10 h-10 grid place-items-center rounded-full bg-white text-[#12313a] cursor-pointer" aria-label={t.prev}>
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} className="w-10 h-10 grid place-items-center rounded-full bg-white text-[#12313a] cursor-pointer" aria-label={t.next}>
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={close} className="w-10 h-10 grid place-items-center rounded-full bg-[#1f7a6d] text-white cursor-pointer" aria-label={t.close}>
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  );
}
