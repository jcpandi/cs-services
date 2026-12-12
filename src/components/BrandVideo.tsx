"use client";

import { useEffect, useRef, useState } from "react";

/** 1 = original speed. Lower is slower: 0.7 turns the 20s video into about 29s. */
const PLAYBACK_RATE = 0.7;
/** How long the closing logo card stays up before the video starts over. */
const END_HOLD_MS = 5000;

/**
 * Vertical (9:16) brand video. Desktop only: it plays while on screen at lg+ and, because
 * preload is "none", it's never downloaded on smaller screens where it's hidden.
 */
export default function BrandVideo({ className = "" }: { className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const restartTimer = useRef<number | undefined>(undefined);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    // Loading the file resets playbackRate to defaultPlaybackRate, so set both
    v.defaultPlaybackRate = PLAYBACK_RATE;
    v.playbackRate = PLAYBACK_RATE;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    // A hidden (display: none) video never intersects, so this also covers small screens
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          window.clearTimeout(restartTimer.current);
          v.pause();
        } else if (!reduced.matches && !pausedByUser.current) v.play().catch(() => {});
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => {
      io.disconnect();
      window.clearTimeout(restartTimer.current);
    };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    window.clearTimeout(restartTimer.current);
    pausedByUser.current = playing;
    if (playing) {
      v.pause();
      setPlaying(false); // no pause event fires if we're holding on the last frame
    } else v.play().catch(() => {});
  };

  // Not using the loop attribute: hold on the last frame, then play() starts from the top
  const holdThenRestart = () => {
    window.clearTimeout(restartTimer.current);
    restartTimer.current = window.setTimeout(() => video.current?.play().catch(() => {}), END_HOLD_MS);
  };

  return (
    <div className={`relative aspect-[9/16] overflow-hidden rounded-[28px] bg-forest-2 ${className}`}>
      <video
        ref={video}
        src="/videos/cs-septic.mp4"
        poster="/videos/cs-septic-poster.webp"
        width={720}
        height={1280}
        muted
        playsInline
        preload="none"
        aria-label="CS Septic & Services: septic repairs, installs and upkeep for South Carolina homes"
        className="h-full w-full object-cover"
        onPlay={() => setPlaying(true)}
        onPause={(e) => {
          // Reaching the end also fires "pause"; keep showing the pause button during the hold
          if (!e.currentTarget.ended) setPlaying(false);
        }}
        onEnded={holdThenRestart}
      />
      {/* Keeps the card's edge visible on the video's near-white scenes */}
      <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-ink/15" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute bottom-4 left-4 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-forest-2/70 text-white ring-1 ring-white/25 backdrop-blur transition-colors hover:bg-forest-2"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
          <path d={playing ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5v14l11-7z"} />
        </svg>
      </button>
    </div>
  );
}
