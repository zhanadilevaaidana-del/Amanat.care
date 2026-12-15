'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';

const LANGUAGE_CODES = new Set(['ru', 'en', 'kz']);

export function reachGoal(goal) {
  const counterId = process.env.NEXT_PUBLIC_YM_ID;
  if (typeof window !== 'undefined' && counterId && typeof window.ym === 'function') {
    window.ym(Number(counterId), 'reachGoal', goal);
  }
}

function getLanguage(pathname) {
  const language = pathname.split('/')[1];
  return LANGUAGE_CODES.has(language) ? language : 'ru';
}

export default function YandexMetrika({ counterId }) {
  const pathname = usePathname();
  const [initialized, setInitialized] = useState(false);
  const previousPathname = useRef(null);

  useEffect(() => {
    if (!initialized) return;

    if (previousPathname.current !== null && previousPathname.current !== pathname) {
      window.ym(Number(counterId), 'hit', window.location.href);
      if (getLanguage(previousPathname.current) !== getLanguage(pathname)) {
        reachGoal('language_switch');
      }
    }
    previousPathname.current = pathname;
  }, [counterId, initialized, pathname]);

  useEffect(() => {
    if (!initialized) return;

    function handleClick(event) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a, button, [role="link"], [role="button"]');
      if (!link) return;

      const linkText = `${link.textContent || ''} ${link.getAttribute('aria-label') || ''}`
        .trim()
        .toLocaleLowerCase();
      if (
        linkText.includes('открыть презентацию') ||
        linkText.includes('open presentation') ||
        linkText.includes('презентацияны ашу')
      ) {
        reachGoal('presentation_open');
      }

      const href = link.getAttribute('href');
      if (!href) return;

      let destination;
      try {
        destination = new URL(href, window.location.href);
      } catch {
        return;
      }

      if (
        destination.hostname.toLocaleLowerCase() === 't.me' ||
        destination.hostname.toLocaleLowerCase().includes('telegram') ||
        destination.protocol === 'tg:'
      ) {
        reachGoal('telegram_click');
      }
    }

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [initialized]);

  return (
    <>
      <Script
        id="yandex-metrika"
        strategy="afterInteractive"
        onReady={() => setInitialized(true)}
        dangerouslySetInnerHTML={{
          __html: `
            (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
            m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,
            k.src=r,a.parentNode.insertBefore(k,a)})
            (window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");
            window.ym(${Number(counterId)}, "init", {
              ssr: true,
              webvisor: true,
              clickmap: true,
              trackLinks: true,
              accurateTrackBounce: true
            });
          `,
        }}
      />
      <noscript>
        <div>
          <img
            src={`https://mc.yandex.ru/watch/${counterId}`}
            alt=""
            width="1"
            height="1"
            style={{ position: 'absolute', left: '-9999px' }}
          />
        </div>
      </noscript>
    </>
  );
}
