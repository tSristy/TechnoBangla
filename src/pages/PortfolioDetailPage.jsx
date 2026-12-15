import { ArrowLeft, ArrowUpRight, Check, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO } from '../content/portfolio';
import { useLang } from '../lib/i18n';
import { AppLink } from '../lib/router';
import { getSolution } from '../lib/solutions';
import { Screenshot } from '../components/Screenshot';
import { VideoPlayer } from '../components/Video';
import { Seo } from '../components/Seo';
import { EASE, Reveal, RevealSection, Stagger, StaggerItem } from '../components/motion';
import { NotFoundPage } from './NotFoundPage';
import { PortfolioCta, ProjectCard } from './PortfolioPage';

export function PortfolioDetailPage({ slug }) {
  const { t, L, num } = useLang();
  const index = PORTFOLIO.findIndex((p) => p.slug === slug);
  const project = PORTFOLIO[index];

  if (!project) {
    return (
      <NotFoundPage
        title={t('portfolio.notFound')}
        backTo="/portfolio"
        backLabel={t('portfolio.backToPortfolio')}
      />
    );
  }

  const isMobile = project.type === 'mobile';
  const solution = project.solution ? getSolution(project.solution) : null;
  const gallery = project.screenshots ?? [];
  const more = PORTFOLIO.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div className="pb-20">
      <Seo title={project.client} description={L(project.summary)} />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14">
        <AppLink
          to="/portfolio"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-[#111111] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t('portfolio.backToPortfolio')}</span>
        </AppLink>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs text-neutral-500">
              {L(project.industry)}
              {project.year && <> · {num(project.year)}</>}
            </p>
            <h1 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.08]">
              {project.client}
            </h1>
            <p className="font-display text-xl sm:text-2xl font-semibold text-neutral-700 leading-snug text-balance">
              {L(project.title)}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F4CE8] hover:bg-[#0B3AB8] rounded-md transition-colors"
              >
                <span>{t('common.viewLive')}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {solution && (
              <AppLink
                to={`/solutions/${solution.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#111111] border border-neutral-300 hover:border-[#111111] rounded-md transition-colors"
              >
                <span>{t('portfolio.seeSolution')}</span>
                <ArrowUpRight className="w-4 h-4" />
              </AppLink>
            )}
          </div>
        </div>

        {/* Hero visual: the promo video when there is one, otherwise screenshots */}
        {project.video ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          >
            <VideoPlayer src={project.video} poster={project.cover} title={project.client} />
          </motion.div>
        ) : (
          <motion.div
            className="relative rounded-lg bg-[#0B0F1A] overflow-hidden px-6 sm:px-16 pt-10 sm:pt-16"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-[#0F4CE8]/40 blur-[120px]"
            />
            <div className="relative">
              {isMobile ? (
                <div className="flex justify-center items-end gap-4 sm:gap-8">
                  {[project.cover, gallery[0], gallery[1]].map((src, i) => (
                    <Screenshot
                      key={i}
                      device="phone"
                      src={src}
                      label={project.client}
                      alt={`${project.client} ${i + 1}`}
                      seed={index + i}
                      className={`max-w-[220px] ${i === 1 ? 'mb-0' : 'mb-[-3rem] hidden sm:block'} ${
                        i === 1 ? 'sm:mb-[-1rem]' : ''
                      }`}
                    />
                  ))}
                </div>
              ) : (
                <Screenshot
                  src={project.cover}
                  label={project.client}
                  alt={project.client}
                  seed={index}
                  className="max-w-4xl mx-auto -mb-1 rounded-b-none"
                />
              )}
            </div>
          </motion.div>
        )}
      </section>

      {/* Overview & highlights */}
      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#111111]">
              {t('detail.overview')}
            </h2>
            <p className="text-[15px] sm:text-base text-neutral-600 leading-relaxed">
              {L(project.summary)}
            </p>
            <p className="pt-2 text-xs text-neutral-500">
              {t('common.technologies')}:{' '}
              <span className="text-neutral-900 font-medium">{project.stack.join(' · ')}</span>
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-white border border-neutral-200 rounded-lg p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#111111]">
                {t('portfolio.highlights')}
              </h2>
              <ul className="space-y-3">
                {project.highlights.map((item) => (
                  <li key={item.en} className="flex items-start gap-3 text-sm text-neutral-700">
                    <Check className="w-4 h-4 text-[#0F4CE8] mt-0.5 shrink-0" />
                    <span>{L(item)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-14">
          <Reveal>
            <h2 className="font-display text-lg font-bold text-[#111111] mb-5">
              {t('detail.screenshots')}
            </h2>
          </Reveal>
          <Stagger
            className={`grid gap-6 ${isMobile ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'}`}
          >
            {gallery.map((src, i) => (
              <StaggerItem key={src}>
                <Screenshot
                  device={isMobile ? 'phone' : 'browser'}
                  src={src}
                  label={project.client}
                  alt={`${project.client} ${i + 1}`}
                  seed={i}
                />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      {/* More work */}
      {more.length > 0 && (
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 border-t border-neutral-200 mt-16">
          <Reveal className="flex items-center justify-between gap-4 mb-6">
            <h2 className="font-display text-xl font-bold text-[#111111]">
              {t('portfolio.moreWork')}
            </h2>
            <AppLink
              to="/portfolio"
              className="text-xs font-medium text-neutral-600 hover:text-[#0F4CE8] inline-flex items-center gap-1"
            >
              <span>{t('home.portfolioAll')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </AppLink>
          </Reveal>
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {more.map((p) => (
              <StaggerItem key={p.slug}>
                <ProjectCard project={p} index={PORTFOLIO.indexOf(p)} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      <PortfolioCta />
    </div>
  );
}
