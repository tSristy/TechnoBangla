import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { COMPANY } from '../content/site';
import { CASE_STUDIES } from '../content/caseStudies';
import { useLang } from '../lib/i18n';
import { AppLink } from '../lib/router';
import { EASE, ScrollProgress, useScrolled } from './motion';

export function Navbar({ quoteCount, onOpenQuote }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname: path } = useLocation();
  const scrolled = useScrolled();
  const { t, num } = useLang();

  const navItems = [
    { label: t('nav.solutions'), to: '/solutions' },
    { label: t('nav.portfolio'), to: '/portfolio' },
    // Case Studies appears automatically once content/caseStudies.js has entries
    ...(CASE_STUDIES.length ? [{ label: t('nav.caseStudies'), to: '/case-studies' }] : []),
    { label: t('nav.about'), to: '/about' },
    { label: t('nav.contact'), to: '/contact' },
  ];

  function isActive(to) {
    return path === to || path.startsWith(`${to}/`);
  }

  return (
    <header
      className={`sticky top-0 z-40 bg-[#F6F6F7]/95 backdrop-blur-sm border-b transition-[box-shadow,border-color] duration-300 ${
        scrolled
          ? 'border-neutral-200 shadow-[0_6px_24px_-12px_rgba(17,17,17,0.18)]'
          : 'border-neutral-200/80'
      }`}
    >
      <ScrollProgress />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Brand Logo + Single-line Wordmark */}
        <AppLink
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4CE8] rounded-sm"
        >
          <img
            src={COMPANY.logo}
            alt={`${COMPANY.name} logo`}
            referrerPolicy="no-referrer"
            className="w-6 h-6 object-contain shrink-0 transition-transform duration-500 ease-out group-hover:rotate-[-12deg] group-hover:scale-110"
          />
          <span className="font-display text-base min-[360px]:text-lg font-extrabold tracking-tight text-[#111111]">
            {COMPANY.name}
          </span>
        </AppLink>

        {/* Zone 2: Navigation links with a sliding active indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-neutral-600"
        >
          {navItems.map((item) => {
            const active = isActive(item.to);
            return (
              <AppLink
                key={item.to}
                to={item.to}
                className={`group relative transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4CE8] rounded-sm ${
                  active ? 'text-[#111111]' : 'hover:text-[#111111]'
                }`}
              >
                {item.label}
                {active ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-px h-px bg-[#0F4CE8]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                ) : (
                  <span className="absolute left-0 right-0 -bottom-px h-px bg-[#111111] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                )}
              </AppLink>
            );
          })}
        </nav>

        {/* Zone 3: Primary action (+ mobile menu trigger) */}
        <div className="flex items-center gap-2 min-[360px]:gap-3 shrink-0">
          <motion.button
            type="button"
            onClick={onOpenQuote}
            whileTap={{ scale: 0.96 }}
            className="relative px-3 min-[360px]:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#111111] hover:bg-[#0F4CE8] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4CE8] focus-visible:ring-offset-2 tabular-nums min-h-[40px]"
          >
            {/* "Request" is hidden only on very narrow phones (<360px) so the header never overflows */}
            <span className="hidden min-[360px]:inline">{t('nav.requestQuote')}</span>
            <span className="min-[360px]:hidden">{t('nav.quote')}</span>
            {quoteCount > 0 && (
              <motion.span
                key={quoteCount}
                initial={{ scale: 1.6, opacity: 0.4 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                className="inline-block"
              >
                &nbsp;({num(quoteCount)})
              </motion.span>
            )}
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#111111] hover:bg-neutral-200/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4CE8]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="inline-flex"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="md:hidden overflow-hidden bg-white border-b border-neutral-200"
          >
            <motion.div
              className="px-5 py-4 flex flex-col gap-1"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
              }}
            >
              {[{ label: t('nav.home'), to: '/' }, ...navItems].map((item) => {
                const active = item.to === '/' ? path === '/' : isActive(item.to);
                return (
                  <motion.div
                    key={item.to}
                    variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}
                  >
                    <AppLink
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-2.5 text-sm font-medium transition-colors ${
                        active ? 'text-[#0F4CE8]' : 'text-neutral-800 hover:text-[#0F4CE8]'
                      }`}
                    >
                      {item.label}
                    </AppLink>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
