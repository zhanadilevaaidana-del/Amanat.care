'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { reachGoal, GOALS } from '@/lib/analytics';

function getYouTubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return match ? match[1] : null;
}

// Фасад: до клика грузится только превью, iframe YouTube подключается по нажатию.
export default function VideoEmbed({ url, title, playLabel, soonLabel }) {
  const [playing, setPlaying] = useState(false);
  const id = getYouTubeId(url);

  if (!id) {
    return (
      <div className="aspect-video rounded-2xl border border-dashed border-[#d3e2df] bg-white grid place-items-center text-sm text-[#58727a]">
        {soonLabel}
      </div>
    );
  }

  if (playing) {
    return (
      <iframe
        className="aspect-video w-full rounded-2xl"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        reachGoal(GOALS.videoPlay, { video: id });
        setPlaying(true);
      }}
      className="group relative block w-full aspect-video rounded-2xl overflow-hidden bg-[#12313a] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f7a6d]"
    >
      <Image
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        fill
        sizes="(min-width: 1024px) 560px, 100vw"
        className="object-cover opacity-80 group-hover:opacity-90 transition"
      />
      <span className="absolute inset-0 grid place-items-center">
        <span className="w-16 h-16 rounded-full bg-[#1f7a6d] text-white grid place-items-center shadow-lg">
          <Play className="w-7 h-7 translate-x-0.5" aria-hidden="true" />
        </span>
      </span>
      <span className="sr-only">{`${playLabel}: ${title}`}</span>
    </button>
  );
}
