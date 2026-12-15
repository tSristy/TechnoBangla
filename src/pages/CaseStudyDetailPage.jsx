import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '../content/caseStudies';
import { useLang } from '../lib/i18n';
import { AppLink } from '../lib/router';
import { getSolution } from '../lib/solutions';
import { ResilientImage } from '../components/ResilientImage';
import { Seo } from '../components/Seo';
import { RevealSection, Stagger, StaggerItem } from '../components/motion';
import { NotFoundPage } from './NotFoundPage';

export function CaseStudyDetailPage({ slug }) {
  const { t, L } = useLang();
  const study = CASE_STUDIES.find((s) => s.slug === slug);

  if (!study) {
    return <NotFoundPage title={t('caseStudies.notFound')} backTo="/" />;
  }
  const solution = study.solutionSlug ? getSolution(study.solutionSlug) : null;

  return (
    <div className="pb-20">
      <Seo title={L(study.headline)} description={L(study.summary)} />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12">
        <AppLink
          to="/case-studies"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-[#111111] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t('caseStudies.back')}</span>
        </AppLink>

        <div className="max-w-3xl space-y-4 mb-10">
          <p className="text-xs text-neutral-500">
            {study.client} · {L(study.sector)} · {L(study.timeframe)}
          </p>
          <h1 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-balance">
            {L(study.headline)}
          </h1>
          <p className="text-base text-neutral-600 leading-relaxed">{L(study.summary)}</p>
        </div>

        <div className="w-full aspect-[16/9] max-h-[520px] overflow-hidden rounded-sm bg-neutral-200 border border-neutral-200">
          <ResilientImage
            src={study.image}
            alt={study.client}
            fallbackTitle={study.client}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {study.results?.length > 0 && (
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-12">
          <Stagger className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {study.results.map((r) => (
              <StaggerItem
                key={r.value}
                className="p-5 bg-white border border-neutral-200 rounded-lg"
              >
                <p className="font-display text-3xl font-bold text-[#0F4CE8] tabular-nums">
                  {r.value}
                </p>
                <p className="text-xs text-neutral-600 mt-1">{L(r.label)}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-3">
          <h2 className="font-display text-lg font-bold text-[#111111]">
            {t('caseStudies.challenge')}
          </h2>
          <p className="text-[15px] text-neutral-600 leading-relaxed">{L(study.challenge)}</p>
        </div>
        <div className="space-y-3">
          <h2 className="font-display text-lg font-bold text-[#111111]">
            {t('caseStudies.solution')}
          </h2>
          <p className="text-[15px] text-neutral-600 leading-relaxed">{L(study.solution)}</p>
          {study.stack?.length > 0 && (
            <p className="text-xs text-neutral-500 pt-2">
              {t('common.technologies')}:{' '}
              <span className="text-neutral-900 font-medium">{study.stack.join(' · ')}</span>
            </p>
          )}
        </div>
      </RevealSection>

      {study.quote && L(study.quote) && (
        <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-14">
          <blockquote className="p-8 sm:p-10 bg-white border-l-4 border-[#0F4CE8] rounded-r-lg">
            <p className="font-display text-xl sm:text-2xl font-semibold text-[#111111] leading-snug">
              “{L(study.quote)}”
            </p>
            {study.quoteAuthor && (
              <footer className="text-sm text-neutral-500 mt-4">— {study.quoteAuthor}</footer>
            )}
          </blockquote>
        </RevealSection>
      )}

      {solution && (
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10">
          <AppLink
            to={`/solutions/${solution.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4CE8] hover:underline"
          >
            <span>{L(solution.title)}</span>
            <ArrowUpRight className="w-4 h-4" />
          </AppLink>
        </div>
      )}
    </div>
  );
}
