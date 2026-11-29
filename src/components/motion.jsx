/* eslint-disable react-refresh/only-export-components */
import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

/** Shared easing — a soft "expo out" curve used across the site. */
export const EASE = [0.22, 1, 0.36, 1];

const revealVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Fades + slides its content up the first time it scrolls into view. */
export function Reveal({ as = 'div', delay = 0, y = 28, className = '', children, ...rest }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** A <section> that reveals itself on scroll. Drop-in replacement for <section>. */
export function RevealSection(props) {
  return <Reveal as="section" y={36} {...props} />;
}

/** Parent that staggers the reveal of its <StaggerItem> children. */
export function Stagger({ as = 'div', className = '', stagger = 0.09, children, ...rest }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({ as = 'div', className = '', children, ...rest }) {
  const Comp = motion[as];
  return (
    <Comp className={className} variants={revealVariants} {...rest}>
      {children}
    </Comp>
  );
}

/**
 * Counts up to the number inside `value` when it scrolls into view.
 * Keeps any prefix/suffix and decimals, e.g. "$4.8M+", "99.98%", "120+".
 */
export function CountUp({ value, duration = 1.6, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const match = String(value).match(/^(\D*)([\d.,]+)(.*)$/);
  const [display, setDisplay] = useState(match && !reduce ? `${match[1]}0${match[3]}` : value);

  useEffect(() => {
    if (!match || !inView || reduce) return;
    const [, prefix, num, suffix] = match;
    const target = parseFloat(num.replace(/,/g, ''));
    const decimals = (num.split('.')[1] || '').length;
    const controls = animate(0, target, {
      duration,
      ease: EASE,
      onUpdate: (v) => setDisplay(`${prefix}${v.toFixed(decimals)}${suffix}`),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {match ? display : value}
    </span>
  );
}

/** Infinite horizontal ticker. Pauses on hover; static for reduced-motion users. */
export function Marquee({ children, speed = 40, className = '' }) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={`flex flex-wrap gap-x-10 gap-y-6 ${className}`}>{children}</div>;
  }
  return (
    <div
      className={`group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${className}`}
    >
      <div
        className="flex w-max gap-12 animate-[marquee_var(--marquee-duration)_linear_infinite] group-hover:[animation-play-state:paused]"
        style={{ '--marquee-duration': `${speed}s` }}
      >
        <div className="flex shrink-0 items-center gap-12">{children}</div>
        <div className="flex shrink-0 items-center gap-12" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

/** Thin blue reading-progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#0F4CE8] origin-left z-[60]"
      style={{ scaleX }}
    />
  );
}

/** Returns true once the page has been scrolled past `offset` px. */
export function useScrolled(offset = 8) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > offset));
  return scrolled;
}

/** Fade-in wrapper used for route changes. */
export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
