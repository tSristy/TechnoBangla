import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { Screenshot } from './Screenshot';

/**
 * Promo video player. Plays muted on loop while it is on screen and pauses
 * when scrolled away (saves battery and data). Visitors who prefer reduced
 * motion get a poster with a play button instead of autoplay.
 */
export function VideoPlayer({ src, poster, title = '', className = '' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [started, setStarted] = useState(!reduce);

  useEffect(() => {
    const video = ref.current;
    if (!video || !started) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [started]);

  return (
    <div
      className={`relative w-full aspect-video overflow-hidden rounded-lg bg-[#0B0F1A] shadow-[0_30px_60px_-30px_rgba(17,17,17,0.6)] ${className}`}
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        controls={started}
        preload="metadata"
        aria-label={title}
        className="w-full h-full object-cover"
      />
      {!started && (
        <button
          type="button"
          onClick={() => {
            setStarted(true);
            ref.current?.play().catch(() => {});
          }}
          aria-label={title ? `Play: ${title}` : 'Play video'}
          className="group absolute inset-0 flex items-center justify-center bg-black/20 cursor-pointer"
        >
          <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white text-[#111111] shadow-lg transition-transform group-hover:scale-110">
            <Play className="w-7 h-7 ml-1" fill="currentColor" />
          </span>
        </button>
      )}
    </div>
  );
}

/** Cover image that previews the video on hover (desktop). Touch screens just show the image. */
function HoverVideo({ src, poster, alt }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const play = () => {
    if (reduce || !ref.current) return;
    ref.current.play().catch(() => {});
  };
  const stop = () => {
    if (!ref.current) return;
    ref.current.pause();
    ref.current.currentTime = 0;
  };

  return (
    <div
      className="relative w-full aspect-video overflow-hidden rounded-lg bg-[#0B0F1A] shadow-[0_24px_50px_-30px_rgba(17,17,17,0.55)]"
      onMouseEnter={play}
      onMouseLeave={stop}
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt}
        className="w-full h-full object-cover"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 text-white text-[11px] font-medium backdrop-blur-sm"
      >
        <Play className="w-3 h-3" fill="currentColor" />
        Video
      </span>
    </div>
  );
}

/**
 * The picture for a portfolio project in cards: hover-to-play video when the
 * project has one, otherwise its screenshot in a phone or browser frame.
 */
export function ProjectMedia({ project, seed = 0, phoneClassName = '', className = '' }) {
  if (project.video) {
    return (
      <div className={className}>
        <HoverVideo src={project.video} poster={project.cover} alt={project.client} />
      </div>
    );
  }
  if (project.type === 'mobile') {
    return (
      <Screenshot
        device="phone"
        src={project.cover}
        label={project.client}
        alt={project.client}
        seed={seed}
        className={`${phoneClassName} ${className}`}
      />
    );
  }
  return (
    <Screenshot
      src={project.cover}
      label={project.client}
      alt={project.client}
      seed={seed}
      className={className}
    />
  );
}
