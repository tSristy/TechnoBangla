import { useState } from 'react';
import { useLang } from '../lib/i18n';

const PALETTES = [
  ['#0F4CE8', '#5B8CFF'],
  ['#111827', '#3B4A6B'],
  ['#0B3AB8', '#22D3EE'],
  ['#1E1B4B', '#6366F1'],
  ['#0F172A', '#0F4CE8'],
  ['#14532D', '#22C55E'],
];

function initials(name = '') {
  return name
    .split(/\s+/)
    .filter((w) => /[A-Za-z]/.test(w[0] || ''))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

/**
 * Shows a screenshot inside a device frame. Without `src` (or if the image
 * fails to load) it renders a styled placeholder so the layout can be
 * reviewed before real screenshots are added.
 */
export function Screenshot({
  src,
  alt = '',
  label = '',
  device = 'browser', // 'browser' | 'phone'
  seed = 0,
  className = '',
  imgClassName = '',
}) {
  const { t } = useLang();
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;
  const [from, to] = PALETTES[seed % PALETTES.length];

  const placeholder = (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center text-white overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      role="img"
      aria-label={alt || label}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:28px_28px]"
      />
      {/* Faux UI blocks */}
      <div aria-hidden="true" className="absolute inset-x-[8%] top-[12%] flex gap-2 opacity-25">
        <span className="h-2 w-1/4 rounded-full bg-white" />
        <span className="h-2 w-1/6 rounded-full bg-white" />
        <span className="h-2 w-1/5 rounded-full bg-white ml-auto" />
      </div>
      <div aria-hidden="true" className="absolute inset-x-[8%] bottom-[12%] grid grid-cols-3 gap-2 opacity-20">
        <span className="h-8 rounded bg-white" />
        <span className="h-8 rounded bg-white" />
        <span className="h-8 rounded bg-white" />
      </div>
      <span className="relative font-display font-extrabold tracking-tight text-[clamp(1.75rem,5vw,3.25rem)] drop-shadow-sm">
        {initials(label) || 'TB'}
      </span>
      <span className="relative mt-1 text-[11px] font-medium tracking-wide text-white/80">
        {t('common.screenshotSoon')}
      </span>
    </div>
  );

  const content = showImage ? (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover object-top ${imgClassName}`}
    />
  ) : (
    placeholder
  );

  if (device === 'phone') {
    return (
      <div
        className={`relative mx-auto aspect-[9/19] w-full max-w-[260px] rounded-[2.2rem] border-[7px] border-[#111111] bg-[#111111] shadow-[0_30px_60px_-30px_rgba(17,17,17,0.6)] overflow-hidden ${className}`}
      >
        <span
          aria-hidden="true"
          className="absolute top-2 left-1/2 -translate-x-1/2 z-10 h-4 w-20 rounded-full bg-[#111111]"
        />
        <div className="w-full h-full rounded-[1.6rem] overflow-hidden">{content}</div>
      </div>
    );
  }

  return (
    <div
      className={`w-full rounded-lg border border-neutral-200 bg-white overflow-hidden shadow-[0_24px_50px_-30px_rgba(17,17,17,0.45)] ${className}`}
    >
      <div className="flex items-center gap-1.5 px-3 h-7 border-b border-neutral-200 bg-[#F6F6F7]">
        <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
        <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
        <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
      </div>
      <div className="aspect-[16/10] w-full overflow-hidden">{content}</div>
    </div>
  );
}
