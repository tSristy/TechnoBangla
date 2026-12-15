import { useRef } from 'react';
import {
  ArrowUpRight,
  Boxes,
  Building2,
  ClipboardCheck,
  Factory,
  GitBranch,
  HandCoins,
  Headset,
  Landmark,
  LineChart,
  Phone,
  ReceiptText,
  Rocket,
  ShoppingCart,
  Smartphone,
  Users,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { COMPANY, ERP_MODULES, HOME } from '../content/site';
import { SOLUTIONS } from '../content/solutions';
import { PORTFOLIO, PORTFOLIO_TYPES } from '../content/portfolio';
import { CASE_STUDIES } from '../content/caseStudies';
import { useLang } from '../lib/i18n';
import { phoneHref } from '../lib/contact';
import { AppLink } from '../lib/router';
import { solutionIndex } from '../lib/solutions';
import { ResilientImage } from '../components/ResilientImage';
import { ProjectMedia } from '../components/Video';
import { SolutionCard } from '../components/SolutionCard';
import { ClientStrip } from '../components/ClientStrip';
import { Seo } from '../components/Seo';
import {
  CountUp,
  EASE,
  Marquee,
  Reveal,
  RevealSection,
  Stagger,
  StaggerItem,
} from '../components/motion';

const MODULE_ICONS = {
  finance: Landmark,
  inventory: Boxes,
  sales: ReceiptText,
  procurement: ShoppingCart,
  production: Factory,
  hr: Users,
  crm: Headset,
  pos: HandCoins,
  assets: Building2,
  workflow: GitBranch,
  reports: LineChart,
  mobile: Smartphone,
};

const PROCESS_ICONS = [ClipboardCheck, GitBranch, Boxes, Rocket];

const linkUnderline =
  'group inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] border-b border-[#111111] pb-1 hover:text-[#0F4CE8] hover:border-[#0F4CE8] transition-colors whitespace-nowrap w-fit';
const arrowNudge =
  'w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5';

export function HomePage({ size, currency, selectedIds, onToggleSelect, onOpenQuote }) {
  const { t, L, num } = useLang();
  const homeSolutions = SOLUTIONS.filter((s) => s.showOnHome);
  const recentWork = PORTFOLIO.slice(0, 3);

  const heroImageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroImageRef,
    offset: ['start end', 'end start'],
  });
  // Gentle parallax: the photo drifts slower than the page
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const heroWords = L(HOME.hero.lineOne).split(' ');
  const fullHeadline = `${L(HOME.hero.lineOne)} ${L(HOME.hero.lineTwo)} ${L(HOME.hero.highlight)}`;

  return (
    <>
      <Seo />

      {/* Hero */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-14 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <h1 className="font-display font-bold tracking-tight text-[#111111] leading-[1.08] text-[clamp(2.35rem,4.4vw,3.75rem)] text-balance">
              <span className="sr-only">{fullHeadline}</span>
              <span aria-hidden="true">
                {heroWords.map((word, i) => (
                  <motion.span
                    key={`${word}-${i}`}
                    className="inline-block"
                    initial={{ opacity: 0, y: '0.6em', filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.08 * i }}
                  >
                    {word}&nbsp;
                  </motion.span>
                ))}
                <span className="inline-flex items-center align-middle gap-2.5 sm:gap-3 mt-1 sm:mt-0">
                  <motion.span
                    className="inline-flex items-center justify-center w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#0F4CE8] text-white shrink-0"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.35 }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 sm:w-6 sm:h-6 animate-[float-slow_4s_ease-in-out_infinite]"
                      fill="currentColor"
                    >
                      <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
                    </svg>
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: '0.6em', filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.42 }}
                  >
                    {L(HOME.hero.lineTwo)}
                  </motion.span>
                </span>{' '}
                {/* Blue box wipes in from the left, then the word fades up inside it */}
                <span className="relative inline-block px-3 sm:px-3.5 py-0.5 sm:py-1 leading-[1.05] mt-1 text-white">
                  <motion.span
                    className="absolute inset-0 bg-[#0F4CE8] origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.75, ease: EASE, delay: 0.6 }}
                  />
                  <motion.span
                    className="relative"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 1.0 }}
                  >
                    {L(HOME.hero.highlight)}
                  </motion.span>
                </span>
              </span>
            </h1>
          </div>

          <motion.div
            className="lg:col-span-5 lg:pb-1 space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
          >
            <p className="text-[15px] sm:text-base text-neutral-600 leading-relaxed max-w-md">
              {L(HOME.hero.intro)}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <AppLink to="/solutions" className={linkUnderline}>
                <span>{t('home.browseSolutions')}</span>
                <ArrowUpRight className={arrowNudge} />
              </AppLink>
              <a
                href={phoneHref()}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-[#0F4CE8] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#0F4CE8]" />
                <span>{num(COMPANY.phone)}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Wide 16:9 photo: clip reveal + parallax */}
        <motion.div
          ref={heroImageRef}
          className="w-full aspect-[16/9] overflow-hidden rounded-sm bg-neutral-200 border border-neutral-200"
          initial={{ clipPath: 'inset(12% 8% 12% 8% round 4px)', opacity: 0 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0% round 2px)', opacity: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
        >
          <motion.div className="w-full h-[112%] -mt-[6%]" style={{ y: heroImageY }}>
            <motion.div
              className="w-full h-full"
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.8, ease: EASE, delay: 0.5 }}
            >
              <ResilientImage
                src={HOME.hero.image}
                alt={L(HOME.hero.imageAlt)}
                fallbackTitle={COMPANY.name}
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Vision, stats & clients */}
      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-6 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wide text-neutral-500">{t('home.vision')}</p>
          </div>
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4">
              <h2 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(1.75rem,3.2vw,2.65rem)] leading-[1.14] text-balance max-w-2xl">
                {L(HOME.vision.heading)}
              </h2>
              <p className="text-[15px] text-neutral-600 leading-relaxed max-w-lg">
                {L(HOME.vision.text)}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-2">
              {HOME.stats.map((stat) => (
                <div key={stat.label.en}>
                  <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0F4CE8] tabular-nums">
                    <CountUp value={stat.value} />
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1.5">{L(stat.label)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {HOME.clients.length > 0 && (
          <div className="mt-16 pt-10 border-t border-neutral-200/90 space-y-5">
            <p className="text-xs font-medium tracking-wide text-neutral-500">
              {t('home.clients')}
            </p>
            <ClientStrip />
          </div>
        )}
      </RevealSection>

      {/* ERP platform modules */}
      <section className="relative overflow-hidden bg-[#0B0F1A] text-white py-16 sm:py-24">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#0F4CE8]/35 blur-[120px]"
          animate={{ x: [0, -60, 0], y: [0, 40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:48px_48px]"
        />
        <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#8FB0FF]">
                {t('home.platformEyebrow')}
              </p>
              <h2 className="font-display font-bold tracking-tight text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] text-balance max-w-xl">
                {t('home.platformTitle')}
              </h2>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              {t('home.platformText')}
            </p>
          </Reveal>

          <Stagger
            className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-lg overflow-hidden"
            stagger={0.05}
          >
            {ERP_MODULES.map((mod) => {
              const Icon = MODULE_ICONS[mod.icon] || Boxes;
              return (
                <StaggerItem
                  key={mod.name.en}
                  className="group relative bg-[#0B0F1A] p-4 sm:p-6 transition-colors duration-300 hover:bg-[#111a33]"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-white/5 text-[#8FB0FF] mb-4 transition-all duration-300 group-hover:bg-[#0F4CE8] group-hover:text-white group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-sm sm:text-[15px] font-semibold tracking-tight">
                    {L(mod.name)}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1 leading-relaxed">{L(mod.detail)}</p>
                </StaggerItem>
              );
            })}
          </Stagger>

          <Reveal className="mt-12 pt-8 border-t border-white/10" delay={0.1}>
            <p className="text-xs font-medium tracking-wide text-neutral-500 mb-5">
              {t('home.builtWith')}
            </p>
            <Marquee speed={38}>
              {HOME.techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-sm text-neutral-400 whitespace-nowrap hover:text-white transition-colors"
                >
                  {tech}
                </span>
              ))}
            </Marquee>
          </Reveal>
        </div>
      </section>

      {/* Core solutions (only those with showOdnHome: true) */}
      <section className="bg-white border-y border-neutral-200/90 py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-wide text-neutral-500">
                {t('home.capabilitiesEyebrow')}
              </p>
              <h2 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] text-balance max-w-xl">
                {t('home.capabilitiesTitle')}
              </h2>
            </div>
            <AppLink to="/solutions" className={linkUnderline}>
              <span>{t('home.exploreAll', { count: SOLUTIONS.length })}</span>
              <ArrowUpRight className={arrowNudge} />
            </AppLink>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {homeSolutions.map((solution) => (
              <StaggerItem key={solution.slug}>
                <SolutionCard
                  solution={solution}
                  index={solutionIndex(solution.slug)}
                  size={size}
                  currency={currency}
                  isSelected={selectedIds.includes(solution.slug)}
                  onToggleSelect={onToggleSelect}
                />
              </StaggerItem>
            ))}
          </Stagger>

          {selectedIds.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mt-8 p-5 sm:p-6 bg-[#111111] text-white rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <p className="font-display font-semibold text-base tabular-nums">
                {t('common.solutionsSelected', { count: selectedIds.length })}
              </p>
              <button
                type="button"
                onClick={onOpenQuote}
                className="px-5 py-2.5 text-sm font-semibold bg-[#0F4CE8] hover:bg-[#2563EB] text-white rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {t('common.reviewQuote')}
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Recent work (portfolio preview) */}
      {recentWork.length > 0 && (
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-wide text-neutral-500">
                {t('home.portfolioEyebrow')}
              </p>
              <h2 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] text-balance max-w-xl">
                {t('home.portfolioTitle')}
              </h2>
            </div>
            <AppLink to="/portfolio" className={linkUnderline}>
              <span>{t('home.portfolioAll')}</span>
              <ArrowUpRight className={arrowNudge} />
            </AppLink>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-6" stagger={0.12}>
            {recentWork.map((project, i) => (
              <StaggerItem key={project.slug}>
                <AppLink
                  to={`/portfolio/${project.slug}`}
                  className="group block h-full bg-white border border-neutral-200 rounded-lg overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-24px_rgba(17,17,17,0.35)]"
                >
                  <div className="p-4 pb-0 bg-[#F6F6F7] border-b border-neutral-200 overflow-hidden">
                    <ProjectMedia
                      project={project}
                      seed={i}
                      phoneClassName="max-w-[150px] mx-auto"
                      className={
                        project.video
                          ? 'pb-4'
                          : 'translate-y-2 transition-transform duration-500 group-hover:translate-y-0'
                      }
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <p className="text-xs text-neutral-500">
                      {L(PORTFOLIO_TYPES[project.type])} · {L(project.industry)}
                    </p>
                    <h3 className="font-display text-lg font-bold tracking-tight text-[#111111] group-hover:text-[#0F4CE8] transition-colors">
                      {project.client}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed line-clamp-2">
                      {L(project.title)}
                    </p>
                  </div>
                </AppLink>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      {/* Case studies — hidden until content/caseStudies.js has entries */}
      {CASE_STUDIES.length > 0 && (
        <section className="bg-white border-t border-neutral-200 py-16 sm:py-24">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-3">
                <p className="text-xs font-medium tracking-wide text-neutral-500">
                  {t('home.caseEyebrow')}
                </p>
                <h2 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] text-balance max-w-xl">
                  {t('home.caseTitle')}
                </h2>
              </div>
              <AppLink to="/case-studies" className={linkUnderline}>
                <span>{t('home.caseAll')}</span>
                <ArrowUpRight className={arrowNudge} />
              </AppLink>
            </Reveal>
            <Stagger className="grid grid-cols-1 lg:grid-cols-2 gap-8" stagger={0.15}>
              {CASE_STUDIES.slice(0, 2).map((study) => (
                <StaggerItem
                  as="article"
                  key={study.slug}
                  className="bg-[#F6F6F7] border border-neutral-200 rounded-lg overflow-hidden flex flex-col transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-24px_rgba(17,17,17,0.35)]"
                >
                  <AppLink
                    to={`/case-studies/${study.slug}`}
                    className="block aspect-[4/3] w-full overflow-hidden bg-neutral-200 border-b border-neutral-200 group"
                  >
                    <ResilientImage
                      src={study.image}
                      alt={study.client}
                      fallbackTitle={study.client}
                      className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
                    />
                  </AppLink>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <p className="text-xs text-neutral-500">
                        {study.client} · {L(study.sector)} · {L(study.timeframe)}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111111] leading-snug">
                        <AppLink
                          to={`/case-studies/${study.slug}`}
                          className="hover:text-[#0F4CE8] transition-colors"
                        >
                          {L(study.headline)}
                        </AppLink>
                      </h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">{L(study.summary)}</p>
                    </div>
                    <div className="pt-5 border-t border-neutral-200 flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-3xl font-bold text-[#0F4CE8] tabular-nums">
                          {study.metricValue}
                        </span>
                        <span className="text-xs font-medium text-neutral-600">
                          {L(study.metricLabel)}
                        </span>
                      </div>
                      <AppLink
                        to={`/case-studies/${study.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] hover:text-[#0F4CE8] transition-colors whitespace-nowrap"
                      >
                        <span>{t('home.readStudy')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </AppLink>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* How we work */}
      <section className="bg-white border-t border-neutral-200 py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="space-y-3 mb-12">
            <p className="text-xs font-medium tracking-wide text-neutral-500">
              {t('home.processEyebrow')}
            </p>
            <h2 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] text-balance max-w-xl">
              {t('home.processTitle')}
            </h2>
          </Reveal>

          <div className="relative">
            {/* Connector line draws itself on scroll (desktop) */}
            <motion.div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-6 right-[calc((100%-6rem)/4-1.5rem)] h-px bg-[#0F4CE8] origin-left"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.4, ease: EASE }}
            />
            <Stagger
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
              stagger={0.18}
            >
              {HOME.process.map((step, i) => {
                const Icon = PROCESS_ICONS[i % PROCESS_ICONS.length];
                return (
                  <StaggerItem key={step.title.en} className="relative group">
                    <span className="relative z-10 inline-flex items-center justify-center w-12 h-12 rounded-full bg-white border border-neutral-200 text-[#0F4CE8] mb-5 transition-all duration-300 group-hover:bg-[#0F4CE8] group-hover:text-white group-hover:border-[#0F4CE8] group-hover:scale-110">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <p className="font-mono text-xs text-neutral-400 mb-1">{num(`0${i + 1}`)}</p>
                    <h3 className="font-display text-lg font-bold tracking-tight text-[#111111]">
                      {L(step.title)}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed mt-1.5 max-w-[16rem]">
                      {L(step.detail)}
                    </p>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Conversion band */}
      <RevealSection className="bg-[#F6F6F7] border-t border-neutral-200 py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-medium tracking-wide text-neutral-500">
              {t('home.ctaEyebrow')}
            </p>
            <h2 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] text-balance">
              {t('home.ctaTitle')}
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">{t('home.ctaText')}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={phoneHref()}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#111111] border border-neutral-300 hover:border-[#111111] rounded-md transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#0F4CE8]" />
              <span>{t('common.call', { phone: num(COMPANY.phone) })}</span>
            </a>
            <AppLink
              to="/contact"
              className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F4CE8] hover:bg-[#0B3AB8] rounded-md whitespace-nowrap hover:shadow-[0_10px_30px_-10px_rgba(15,76,232,0.7)] hover:-translate-y-0.5 transition-[transform,box-shadow,background-color] duration-200"
            >
              <span>{t('home.ctaButton')}</span>
              <ArrowUpRight className={arrowNudge} />
            </AppLink>
          </div>
        </div>
      </RevealSection>
    </>
  );
}
