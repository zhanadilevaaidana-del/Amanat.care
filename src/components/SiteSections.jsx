'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useI18n } from './I18nProvider';
import {
  CONTACTS,
  GALLERY_IMAGES,
  PITCH_URL,
  SALES_URL,
  TEAM_PHOTOS,
  VIDEO_URL,
} from '@/lib/config';

function youtubeEmbedUrl(url) {
  let videoId = '';
  try {
    const parsed = new URL(url);
    videoId = parsed.hostname === 'youtu.be'
      ? parsed.pathname.slice(1)
      : parsed.searchParams.get('v') || '';
  } catch {
    videoId = '';
  }
  return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : '';
}

export default function SiteSections() {
  const { dictionary, locale } = useI18n();
  const text = dictionary.sections;
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    if (lightboxIndex === null) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowLeft') {
        setLightboxIndex((current) => (current - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
      }
      if (event.key === 'ArrowRight') {
        setLightboxIndex((current) => (current + 1) % GALLERY_IMAGES.length);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(CONTACTS.address)}&output=embed`;

  return (
    <>
      <section id="about" className="py-12 border-t border-[#d3e2df] scroll-mt-24">
        <h2 className="text-2xl font-bold mb-6">{text.teamTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {text.teamMembers.map((member, index) => (
            <article key={member.name} className="bg-white border border-[#d3e2df] rounded-2xl p-5 text-center">
              <div className="relative w-full aspect-[4/3] rounded-xl mb-4 overflow-hidden bg-[#e1efec]">
                <Image
                  src={TEAM_PHOTOS[index]}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <h3 className="font-bold">{member.name}</h3>
              <p className="text-sm text-[#1f7a6d] font-medium mt-1">{member.role}</p>
              <p className="text-sm text-[#58727a] mt-3 leading-relaxed">{member.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="project" className="py-12 border-t border-[#d3e2df] scroll-mt-24">
        <h2 className="text-2xl font-bold mb-6">{text.projectTitle}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          <article className="bg-white border border-[#d3e2df] rounded-2xl p-5">
            <h3 className="font-bold mb-2">{text.ideaTitle}</h3>
            <p className="text-sm text-[#58727a] leading-relaxed">{text.idea}</p>
          </article>
          <article className="bg-white border border-[#d3e2df] rounded-2xl p-5">
            <h3 className="font-bold mb-2">{text.problemTitle}</h3>
            <p className="text-sm text-[#58727a] leading-relaxed">{text.problem}</p>
          </article>
          <article className="bg-white border border-[#d3e2df] rounded-2xl p-5">
            <h3 className="font-bold mb-2">{text.solutionTitle}</h3>
            <p className="text-sm text-[#58727a] leading-relaxed">{text.solution}</p>
          </article>
        </div>

        {youtubeEmbedUrl(VIDEO_URL) && (
          <div className="mb-6">
            <h3 className="font-bold mb-3">{text.videoTitle}</h3>
            <div className="aspect-video rounded-2xl overflow-hidden border border-[#d3e2df] bg-white">
              <iframe
                src={youtubeEmbedUrl(VIDEO_URL)}
                title={text.videoTitle}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        )}

        <div className="bg-white border border-[#d3e2df] rounded-2xl p-5 flex flex-wrap items-center gap-3">
          <h3 className="font-bold mr-auto">{text.presentationTitle}</h3>
          {PITCH_URL && (
            <a
              href={PITCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#1f7a6d] text-white text-sm font-medium"
            >
              {text.openPresentation}
            </a>
          )}
          {SALES_URL && (
            <a
              href={SALES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full border border-[#1f7a6d] text-[#1f7a6d] text-sm font-medium"
            >
              {text.openSales}
            </a>
          )}
        </div>
      </section>

      <section id="gallery" className="py-12 border-t border-[#d3e2df] scroll-mt-24">
        <h2 className="text-2xl font-bold mb-6">{text.galleryTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {GALLERY_IMAGES.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="block w-full rounded-xl overflow-hidden border border-[#d3e2df] bg-white cursor-pointer"
              aria-label={`${text.galleryTitle} ${index + 1}`}
            >
              <span className="relative block w-full aspect-[4/3]">
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </span>
            </button>
          ))}
        </div>
      </section>

      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightboxIndex(null);
          }}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label={text.galleryClose}
            className="absolute right-4 top-4 w-10 h-10 rounded-full bg-white text-[#12313a] text-xl cursor-pointer"
          >
            ×
          </button>
          <button
            type="button"
            onClick={() => setLightboxIndex((lightboxIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)}
            aria-label={text.galleryPrevious}
            className="absolute left-3 md:left-8 w-11 h-11 rounded-full bg-white text-[#12313a] text-2xl cursor-pointer"
          >
            ‹
          </button>
          <div className="relative w-[calc(100%-7rem)] h-[85vh]">
            <Image
              src={GALLERY_IMAGES[lightboxIndex]}
              alt=""
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <button
            type="button"
            onClick={() => setLightboxIndex((lightboxIndex + 1) % GALLERY_IMAGES.length)}
            aria-label={text.galleryNext}
            className="absolute right-3 md:right-8 w-11 h-11 rounded-full bg-white text-[#12313a] text-2xl cursor-pointer"
          >
            ›
          </button>
        </div>
      )}

      <section id="contacts" className="py-12 border-t border-[#d3e2df] scroll-mt-24">
        <h2 className="text-2xl font-bold mb-6">{text.contactsTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white border border-[#d3e2df] rounded-2xl p-5 space-y-3 text-sm">
            <p><b>{text.email}:</b> <a className="text-[#1f7a6d] hover:underline" href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a></p>
            <p><b>{text.telegram}:</b> <a className="text-[#1f7a6d] hover:underline" href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer">{CONTACTS.telegram}</a></p>
            <p><b>{text.instagram}:</b> <a className="text-[#1f7a6d] hover:underline" href={CONTACTS.instagram} target="_blank" rel="noopener noreferrer">{CONTACTS.instagram}</a></p>
            <p><b>{text.address}:</b> {CONTACTS.address}</p>
          </div>
          <iframe
            src={mapUrl}
            title={text.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-64 rounded-2xl border border-[#d3e2df]"
          />
        </div>
      </section>
    </>
  );
}
