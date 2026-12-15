import { motion } from 'motion/react';
import { EASE } from './motion';

/** Editorial page header: small eyebrow, big title with a blue highlight box, intro text. */
export function PageHeader({ eyebrow, titleStart, titleHighlight, intro, children }) {
  return (
    <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7 space-y-3">
          {eyebrow && <p className="text-xs font-medium tracking-wide text-neutral-500">{eyebrow}</p>}
          <h1 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.08] text-balance">
            {titleStart}{' '}
            <span className="relative inline-block px-3 py-0.5 leading-[1.05] text-white">
              <motion.span
                className="absolute inset-0 bg-[#0F4CE8] origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.25 }}
              />
              <span className="relative">{titleHighlight}</span>
            </span>
          </h1>
        </div>
        <div className="lg:col-span-5 space-y-4">
          {intro && <p className="text-[15px] text-neutral-600 leading-relaxed">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
