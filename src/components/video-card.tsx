"use client";

import { useState } from "react";

type Props = {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  playLabel: string;
  youtubeLabel: string;
};

/**
 * A YouTube Short shown as a vertical phone-style card. Only the thumbnail loads at first;
 * the YouTube player is loaded when the visitor presses play, so the page stays fast.
 */
export function VideoCard({ id, title, subtitle, tag, playLabel, youtubeLabel }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="flex flex-col">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.75rem] border-4 border-night bg-night shadow-xl shadow-night/20">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`${playLabel}: ${title}`}
            className="group absolute inset-0 size-full cursor-pointer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- remote YouTube thumbnail */}
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full scale-[1.35] object-cover transition-transform duration-500 group-hover:scale-[1.42]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/10 to-night/30" aria-hidden />
            <span className="absolute start-4 top-4 rounded-full bg-night/70 px-3 py-1 text-xs font-semibold text-cream backdrop-blur">
              {tag}
            </span>
            <span
              className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-night shadow-lg transition-transform group-hover:scale-110"
              aria-hidden
            >
              <svg viewBox="0 0 24 24" className="ms-1 size-7" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="absolute inset-x-0 bottom-0 p-5 text-start text-cream">
              <span className="block text-xl leading-snug font-bold text-balance">{title}</span>
              <span className="mt-1 block text-sm text-cream/75">{subtitle}</span>
            </span>
          </button>
        )}
      </div>
      <a
        href={`https://www.youtube.com/shorts/${id}`}
        target="_blank"
        rel="noreferrer"
        className="mt-3 self-center text-sm font-medium text-muted transition-colors hover:text-accent-fg"
      >
        {youtubeLabel} ↗
      </a>
    </article>
  );
}
