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
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Users,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CASE_STUDIES, COMPANY_INFO, IT_SOLUTIONS } from '../data/solutions';
import { AppLink } from '../lib/router';
import { PartnerLogos } from '../components/PartnerLogos';
import { ResilientImage } from '../components/ResilientImage';
import { SolutionCard } from '../components/SolutionCard';
import { CountUp, EASE, Marquee, Reveal, RevealSection, Stagger, StaggerItem } from '../components/motion';

// ERP modules (mirrors the modules in the TechnoBangla ERP backend)
const PLATFORM_MODULES = [
  { icon: Landmark, name: 'Finance & Accounts', detail: 'Ledger, banks, cost centers, loans' },
  { icon: Boxes, name: 'Inventory & Warehouse', detail: 'Batches, serials, transfers, costing' },
  { icon: ReceiptText, name: 'Sales & Distribution', detail: 'Quotes, orders, delivery, invoices' },
  { icon: ShoppingCart, name: 'Procurement', detail: 'Suppliers, purchases, receiving' },
  { icon: Factory, name: 'Production', detail: 'BOM, routing, work orders, QC' },
  { icon: Users, name: 'HR & Payroll', detail: 'Attendance, leave, payroll, PF' },
  { icon: Headset, name: 'CRM & Service', detail: 'Leads, loyalty, after-sales desk' },
  { icon: HandCoins, name: 'Retail & Restaurant POS', detail: 'Barcode checkout, tables, KOT' },
  { icon: Building2, name: 'Fixed Assets', detail: 'Register, transfer, depreciation' },
  { icon: GitBranch, name: 'Approval Workflows', detail: 'Multi-step rules & task inbox' },
  { icon: LineChart, name: 'Reports & Analytics', detail: 'Report engine, Excel & PDF export' },
  { icon: Smartphone, name: 'Dealer Mobile App', detail: 'Orders, stock & ledger on the go' },
];

const TECH_STACK = [
  'Java 21',
  'Spring Boot',
  'React',
  'Next.js',
  'React Native',
  'Expo',
  'Node.js',
  'Express',
  'PostgreSQL',
  'MySQL',
  'Redis',
  'Tailwind CSS',
  'Material UI',
  'Docker',
  'Kubernetes',
  'AWS',
];

const PROCESS_STEPS = [
  {
    icon: ClipboardCheck,
    title: 'Discover',
    detail: 'We map your workflows, data and pain points with your team.',
  },
  {
    icon: GitBranch,
    title: 'Design',
    detail: 'Clickable blueprint, database design and a fixed-scope proposal.',
  },
  { icon: Boxes, title: 'Build', detail: 'Two-week sprints with live staging demos you can test.' },
  {
    icon: ShieldCheck,
    title: 'Launch & Support',
    detail: 'Data migration, training, go-live and ongoing SLA support.',
  },
];

const HERO_WORDS = ['We', 'design', 'IT', 'solutions'];

export function HomePage({ scale, currency, selectedIds, onToggleSelect, onOpenQuote }) {
  const featuredSolutions = IT_SOLUTIONS.filter((s) => s.featured);
  const heroImageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroImageRef,
    offset: ['start end', 'end start'],
  });
  // Gentle parallax: the photo drifts slower than the page
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <>
      {/* Hero Section — Sleek editorial layout matching homepage reference */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 sm:mb-14">
          <div className="lg:col-span-7">
            <h1 className="font-display font-bold tracking-tight text-[#111111] leading-[1.08] text-[clamp(2.35rem,4.4vw,3.75rem)] text-balance">
              <span className="sr-only">We design IT solutions that drive business.</span>
              <span aria-hidden="true">
                {HERO_WORDS.map((word, i) => (
                  <motion.span
                    key={word}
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
                    that drive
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
                    business.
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
              At TechnoBangla, we build ERP, HR &amp; payroll, POS, e-commerce and mobile apps — and
              the cloud and security infrastructure they run on — for businesses that need systems
              that actually perform.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <AppLink
                to="/solutions"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] border-b border-[#111111] pb-1 hover:text-[#0F4CE8] hover:border-[#0F4CE8] transition-colors whitespace-nowrap"
              >
                <span>Browse our solutions</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </AppLink>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-[#0F4CE8] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#0F4CE8]" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Wide 16:9 Architectural Studio Photograph */}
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
                src="/images/hero_technobangla_team_1795811112837.jpg"
                alt="TechnoBangla software architects and infrastructure engineers collaborating in studio"
                fallbackTitle="TechnoBangla Systems Engineering Studio"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Vision & Quantitative Proof Section */}
      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-6 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wide text-neutral-500">Our Vision</p>
          </div>

          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4">
              <h2 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(1.75rem,3.2vw,2.65rem)] leading-[1.14] text-balance max-w-2xl">
                Whether it&apos;s cloud migration, an ERP platform, or a zero-trust security
                architecture — we create systems that work.
              </h2>
              <p className="text-[15px] text-neutral-600 leading-relaxed max-w-lg">
                Good engineering isn&apos;t just about writing code. It&apos;s about solving
                operational bottlenecks and delivering measurable reliability. Here is ours.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-2">
              <div>
                <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0F4CE8] tabular-nums">
                  <CountUp value="120+" />
                </p>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1.5">Enterprise deployments</p>
              </div>
              <div>
                <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0F4CE8] tabular-nums">
                  <CountUp value="$4.8M+" />
                </p>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1.5">
                  Client operational savings
                </p>
              </div>
              <div>
                <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0F4CE8] tabular-nums">
                  <CountUp value="99.98%" />
                </p>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1.5">Managed SLA uptime</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-neutral-200/90">
          <PartnerLogos />
        </div>
      </RevealSection>

      {/* Platform modules — one system for every department */}
      <section className="relative overflow-hidden bg-[#0B0F1A] text-white py-16 sm:py-24">
        {/* Soft animated glow + grid texture */}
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
                TechnoBangla ERP Platform
              </p>
              <h2 className="font-display font-bold tracking-tight text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] text-balance max-w-xl">
                One platform. Every department. Real-time numbers.
              </h2>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Start with the modules you need today and switch on more as you grow — all sharing one
              database, one login and one audit trail.
            </p>
          </Reveal>

          <Stagger
            className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-lg overflow-hidden"
            stagger={0.05}
          >
            {PLATFORM_MODULES.map(({ icon: Icon, name, detail }) => (
              <StaggerItem
                key={name}
                className="group relative bg-[#0B0F1A] p-4 sm:p-6 transition-colors duration-300 hover:bg-[#111a33]"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-white/5 text-[#8FB0FF] mb-4 transition-all duration-300 group-hover:bg-[#0F4CE8] group-hover:text-white group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-sm sm:text-[15px] font-semibold tracking-tight">{name}</h3>
                <p className="text-xs text-neutral-400 mt-1 leading-relaxed">{detail}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-12 pt-8 border-t border-white/10" delay={0.1}>
            <p className="text-xs font-medium tracking-wide text-neutral-500 mb-5">Built with</p>
            <Marquee speed={38}>
              {TECH_STACK.map((tech) => (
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

      {/* Core Solutions Preview */}
      <section className="bg-white border-y border-neutral-200/90 py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-wide text-neutral-500">
                Core Capabilities
              </p>
              <h2 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] text-balance max-w-xl">
                This is how we help ambitious companies succeed.
              </h2>
            </div>

            <AppLink
              to="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] border-b border-[#111111] pb-1 hover:text-[#0F4CE8] hover:border-[#0F4CE8] transition-colors whitespace-nowrap w-fit"
            >
              <span>Explore all {IT_SOLUTIONS.length} IT solutions</span>
              <ArrowUpRight className="w-4 h-4" />
            </AppLink>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredSolutions.map((solution) => (
              <StaggerItem key={solution.id}>
                <SolutionCard
                  key={solution.id}
                  solution={solution}
                  scale={scale}
                  currency={currency}
                  isSelected={selectedIds.includes(solution.id)}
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
                {selectedIds.length} {selectedIds.length === 1 ? 'solution' : 'solutions'} selected
                in your proposal basket.
              </p>
              <button
                type="button"
                onClick={onOpenQuote}
                className="px-5 py-2.5 text-sm font-semibold bg-[#0F4CE8] hover:bg-[#2563EB] text-white rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Review &amp; Request Quote
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-wide text-neutral-500">Proof of Impact</p>
            <h2 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] text-balance max-w-xl">
              Verified operational outcomes across Bangladesh&apos;s growing enterprises.
            </h2>
          </div>

          <AppLink
            to="/case-studies"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] border-b border-[#111111] pb-1 hover:text-[#0F4CE8] hover:border-[#0F4CE8] transition-colors whitespace-nowrap w-fit"
          >
            <span>Read all case studies</span>
            <ArrowUpRight className="w-4 h-4" />
          </AppLink>
        </Reveal>

        <Stagger className="grid grid-cols-1 lg:grid-cols-2 gap-8" stagger={0.15}>
          {CASE_STUDIES.map((study) => (
            <StaggerItem
              as="article"
              key={study.id}
              className="bg-white border border-neutral-200 rounded-lg overflow-hidden flex flex-col transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-24px_rgba(17,17,17,0.35)]"
            >
              <AppLink
                to={`/case-studies/${study.slug}`}
                className="block aspect-[4/3] w-full overflow-hidden bg-neutral-200 border-b border-neutral-200 group"
              >
                <ResilientImage
                  src={study.imageSrc}
                  alt={study.imageAlt}
                  fallbackTitle={study.client}
                  className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
                />
              </AppLink>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                    <span>{study.client}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.sector}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.timeframe}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111111] leading-snug">
                    <AppLink
                      to={`/case-studies/${study.slug}`}
                      className="hover:text-[#0F4CE8] transition-colors"
                    >
                      {study.headline}
                    </AppLink>
                  </h3>

                  <p className="text-sm text-neutral-600 leading-relaxed">{study.summary}</p>
                </div>

                <div className="pt-5 border-t border-neutral-200 flex items-center justify-between gap-4">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-3xl font-bold text-[#0F4CE8] tabular-nums">
                      {study.metricValue}
                    </span>
                    <span className="text-xs font-medium text-neutral-600">
                      {study.metricLabel}
                    </span>
                  </div>

                  <AppLink
                    to={`/case-studies/${study.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] hover:text-[#0F4CE8] transition-colors whitespace-nowrap"
                  >
                    <span>Read study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </AppLink>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* How we work */}
      <section className="bg-white border-t border-neutral-200 py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <Reveal className="space-y-3 mb-12">
            <p className="text-xs font-medium tracking-wide text-neutral-500">How We Work</p>
            <h2 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] text-balance max-w-xl">
              From first call to go&#8209;live in four clear steps.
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
              {PROCESS_STEPS.map(({ icon: Icon, title, detail }, i) => (
                <StaggerItem key={title} className="relative group">
                  <span className="relative z-10 inline-flex items-center justify-center w-12 h-12 rounded-full bg-white border border-neutral-200 text-[#0F4CE8] mb-5 transition-all duration-300 group-hover:bg-[#0F4CE8] group-hover:text-white group-hover:border-[#0F4CE8] group-hover:scale-110">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <p className="font-mono text-xs text-neutral-400 mb-1">0{i + 1}</p>
                  <h3 className="font-display text-lg font-bold tracking-tight text-[#111111]">
                    {title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mt-1.5 max-w-[16rem]">
                    {detail}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Conversion Band */}
      <RevealSection className="bg-[#F6F6F7] border-t border-neutral-200 py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-medium tracking-wide text-neutral-500">Start a Project</p>
            <h2 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] text-balance">
              Ready to modernize your infrastructure or software stack?
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Speak directly with a TechnoBangla solutions architect or request a tailored technical
              proposal.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#111111] border border-neutral-300 hover:border-[#111111] rounded-md transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#0F4CE8]" />
              <span>Call {COMPANY_INFO.phoneDisplay}</span>
            </a>

            <AppLink
              to="/contact"
              className="group inline-flex items-center gap-2 px-6 py-3 hover:shadow-[0_10px_30px_-10px_rgba(15,76,232,0.7)] hover:-translate-y-0.5 transition-[transform,box-shadow,background-color] text-sm font-semibold text-white bg-[#0F4CE8] hover:bg-[#0B3AB8] rounded-md duration-200 whitespace-nowrap"
            >
              <span>Schedule Discovery Call</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </AppLink>
          </div>
        </div>
      </RevealSection>
    </>
  );
}
