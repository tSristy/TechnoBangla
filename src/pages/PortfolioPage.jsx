import { useMemo, useState } from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY } from '../content/site';
import { PORTFOLIO, PORTFOLIO_TYPES } from '../content/portfolio';
import { useLang } from '../lib/i18n';
import { phoneHref, whatsappUrl } from '../lib/contact';
import { AppLink } from '../lib/router';
import { PageHeader } from '../components/PageHeader';
import { Screenshot } from '../components/Screenshot';
import { ProjectMedia } from '../components/Video';
import { WhatsAppIcon } from '../components/WhatsAppButton';
import { Seo } from '../components/Seo';
import { RevealSection, Stagger, StaggerItem } from '../components/motion';

function ProjectMeta({ project }) {
  const { L, num } = useLang();
  return (
    <p className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
      <span>{L(PORTFOLIO_TYPES[project.type])}</span>
      <span aria-hidden="true">·</span>
      <span>{L(project.industry)}</span>
      {project.year && (
        <>
          <span aria-hidden="true">·</span>
          <span>{num(project.year)}</span>
        </>
      )}
    </p>
  );
}

/** Large side-by-side card for `featured: true` projects. */
function FeaturedProject({ project, index }) {
  const { t, L } = useLang();
  const isMobile = project.type === 'mobile';
  const reversed = index % 2 === 1;

  return (
    <AppLink
      to={`/portfolio/${project.slug}`}
      className="group grid grid-cols-1 lg:grid-cols-2 bg-white border border-neutral-200 rounded-lg overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(17,17,17,0.35)]"
    >
      <div
        className={`relative p-6 sm:p-10 bg-[#F6F6F7] flex items-center justify-center overflow-hidden ${
          reversed ? 'lg:order-2' : ''
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.5] [background-image:radial-gradient(#d4d4d8_1px,transparent_1px)] [background-size:18px_18px]"
        />
        <div className="relative w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          {isMobile && !project.video ? (
            <div className="flex justify-center gap-4">
              <ProjectMedia project={project} seed={index} phoneClassName="max-w-[190px]" />
              <Screenshot
                device="phone"
                src={project.screenshots?.[0]}
                label={project.client}
                alt={project.client}
                seed={index + 2}
                className="max-w-[190px] hidden sm:block translate-y-8"
              />
            </div>
          ) : (
            <ProjectMedia project={project} seed={index} />
          )}
        </div>
      </div>

      <div className="p-6 sm:p-10 flex flex-col justify-center gap-5">
        <ProjectMeta project={project} />
        <div className="space-y-3">
          <h3 className="font-display text-sm font-semibold text-[#0F4CE8]">{project.client}</h3>
          <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] leading-snug text-balance">
            {L(project.title)}
          </p>
          <p className="text-sm text-neutral-600 leading-relaxed">{L(project.summary)}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-[11px] font-mono text-neutral-600 bg-[#F6F6F7] border border-neutral-200 rounded"
            >
              {tech}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] group-hover:text-[#0F4CE8] transition-colors">
          {t('portfolio.viewProject')}
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </AppLink>
  );
}

/** Compact card for the rest of the projects. */
export function ProjectCard({ project, index }) {
  const { t, L } = useLang();
  return (
    <AppLink
      to={`/portfolio/${project.slug}`}
      className="group flex flex-col h-full bg-white border border-neutral-200 rounded-lg overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-24px_rgba(17,17,17,0.35)]"
    >
      <div
        className={`relative bg-[#F6F6F7] border-b border-neutral-200 overflow-hidden flex items-start justify-center ${
          project.video ? 'p-4' : 'px-5 pt-5 h-56'
        }`}
      >
        <ProjectMedia
          project={project}
          seed={index}
          phoneClassName="max-w-[150px]"
          className={
            project.video
              ? 'w-full'
              : 'w-full translate-y-3 transition-transform duration-500 group-hover:translate-y-0'
          }
        />
      </div>
      <div className="p-5 sm:p-6 flex-1 flex flex-col gap-3">
        <ProjectMeta project={project} />
        <h3 className="font-display text-lg font-bold tracking-tight text-[#111111] group-hover:text-[#0F4CE8] transition-colors">
          {project.client}
        </h3>
        <p className="text-sm text-neutral-600 leading-relaxed flex-1">{L(project.title)}</p>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] group-hover:text-[#0F4CE8] transition-colors">
          {t('portfolio.viewProject')}
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </AppLink>
  );
}

export function PortfolioCta() {
  const { t, num } = useLang();
  return (
    <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16">
      <div className="relative overflow-hidden bg-[#0B0F1A] text-white rounded-lg px-6 sm:px-12 py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-[#0F4CE8]/40 blur-[100px]"
          animate={{ x: [0, 50, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="relative space-y-2 max-w-xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            {t('portfolio.ctaTitle')}
          </h2>
          <p className="text-sm text-neutral-400 leading-relaxed">{t('portfolio.ctaText')}</p>
        </div>
        <div className="relative flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={phoneHref()}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/25 hover:border-white rounded-md transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4" />
            <span>{num(COMPANY.phone)}</span>
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#111111] bg-white hover:bg-[#25D366] hover:text-white rounded-md transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>{t('common.whatsappUs')}</span>
          </a>
        </div>
      </div>
    </RevealSection>
  );
}

export function PortfolioPage() {
  const { t, L } = useLang();
  const [activeType, setActiveType] = useState('all');
  const types = [
    'all',
    ...Object.keys(PORTFOLIO_TYPES).filter((k) => PORTFOLIO.some((p) => p.type === k)),
  ];

  const filtered = useMemo(
    () => (activeType === 'all' ? PORTFOLIO : PORTFOLIO.filter((p) => p.type === activeType)),
    [activeType],
  );
  // Featured projects get the big layout only in the "All" view
  const featured = activeType === 'all' ? filtered.filter((p) => p.featured) : [];
  const rest = activeType === 'all' ? filtered.filter((p) => !p.featured) : filtered;

  return (
    <div className="pb-20">
      <Seo title={t('seo.portfolio')} description={t('portfolio.intro')} />

      <PageHeader
        eyebrow={t('portfolio.eyebrow')}
        titleStart={t('portfolio.titleStart')}
        titleHighlight={t('portfolio.titleHighlight')}
        intro={t('portfolio.intro')}
      />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Filter tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 mb-10 bg-white border border-neutral-200 rounded-lg w-fit max-w-full">
          {types.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveType(key)}
              className={`relative px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeType === key ? 'text-white' : 'text-neutral-600 hover:text-[#111111]'
              }`}
            >
              {activeType === key && (
                <motion.span
                  layoutId="portfolio-pill"
                  className="absolute inset-0 bg-[#111111] rounded-md"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">
                {key === 'all' ? t('portfolio.all') : L(PORTFOLIO_TYPES[key])}
              </span>
            </button>
          ))}
        </div>

        {featured.length > 0 && (
          <Stagger className="space-y-6 mb-6" stagger={0.15}>
            {featured.map((project, i) => (
              <StaggerItem key={project.slug}>
                <FeaturedProject project={project} index={i} />
              </StaggerItem>
            ))}
          </Stagger>
        )}

        <Stagger
          key={activeType}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          stagger={0.08}
        >
          {rest.map((project, i) => (
            <StaggerItem key={project.slug}>
              <ProjectCard project={project} index={i + featured.length} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <PortfolioCta />
    </div>
  );
}
