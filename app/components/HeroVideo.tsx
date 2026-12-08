"use client";

import { useEffect, useRef, useState } from "react";

const MOBILE_QUERY = "(max-width: 767px)";

/**
 * Full-bleed background video for the hero.
 * - Vertical cut on phones, horizontal cut on larger screens (picked once by <source media>).
 * - A <picture> poster paints immediately; the video fades in once it is actually playing.
 * - Respects prefers-reduced-motion: the video is never started, only the poster shows.
 */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // React does not reliably render the `muted` attribute, which iOS needs for autoplay.
    video.muted = true;
    video.defaultMuted = true;
    video.load();
    video.play().catch(() => {
      /* autoplay blocked (e.g. low-power mode): keep the poster */
    });
  }, []);

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-ink">
      <picture>
        <source media={MOBILE_QUERY} srcSet="/video/hero-mobile-poster.webp" />
        <img
          src="/video/hero-desktop-poster.webp"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        onPlaying={() => setPlaying(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          playing ? "opacity-100" : "opacity-0"
        }`}
      >
        <source src="/video/hero-mobile.mp4" type="video/mp4" media={MOBILE_QUERY} />
        <source src="/video/hero-desktop.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
