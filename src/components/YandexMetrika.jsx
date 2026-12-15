'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { YM_ID, trackHit } from '@/lib/analytics';

export default function YandexMetrika() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const previousUrl = useRef(null);

  useEffect(() => {
    if (!YM_ID) return;
    const url = window.location.href;
    // Первый просмотр отправляет сам init; дальше фиксируем каждый SPA-переход.
    if (previousUrl.current && previousUrl.current !== url) {
      trackHit(url, previousUrl.current);
    }
    previousUrl.current = url;
  }, [pathname, searchParams]);

  if (!YM_ID) return null;

  return (
    <>
      <Script id="yandex-metrika" strategy="afterInteractive">
        {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js?id=${YM_ID}","ym");
ym(${YM_ID},"init",{webvisor:true,clickmap:true,trackLinks:true,accurateTrackBounce:true});`}
      </Script>
      <noscript>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://mc.yandex.ru/watch/${YM_ID}`} style={{ position: 'absolute', left: '-9999px' }} alt="" />
        </div>
      </noscript>
    </>
  );
}
