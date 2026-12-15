import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '../content/caseStudies';
import { useLang } from '../lib/i18n';
import { AppLink } from '../lib/router';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { Seo } from '../components/Seo';
import { Reveal } from '../components/motion';
import { NotFoundPage } from './NotFoundPage';

/** Lists content/caseStudies.js. Hidden from the menu while that list is empty. */
export function CaseStudiesPage() {
  const { t, L } = useLang();
  if (!CASE_STUDIES.length) return <NotFoundPage />;

  return (
    <div className="pb-20">
      <Seo title={t('seo.caseStudies')} description={t('caseStudies.intro')} />
      <PageHeader
        eyebrow={t('caseStudies.eyebrow')}
        titleStart={t('caseStudies.titleStart')}
        titleHighlight={t('caseStudies.titleHighlight')}
        intro={t('caseStudies.intro')}
      />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-8">
        {CASE_STUDIES.map((study) => (
          <Reveal
            as="article"
            key={study.slug}
            className="grid grid-cols-1 lg:grid-cols-2 bg-white border border-neutral-200 rounded-lg overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-24px_rgba(17,17,17,0.35)]"
          >
            <AppLink
              to={`/case-studies/${study.slug}`}
              className="group block aspect-[4/3] lg:aspect-auto overflow-hidden bg-neutral-200"
            >
              <ResilientImage
                src={study.image}
                alt={study.client}
                fallbackTitle={study.client}
                className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
              />
            </AppLink>
            <div className="p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs text-neutral-500">
                  {study.client} · {L(study.sector)} · {L(study.timeframe)}
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#111111] leading-snug">
                  <AppLink
                    to={`/case-studies/${study.slug}`}
                    className="hover:text-[#0F4CE8] transition-colors"
                  >
                    {L(study.headline)}
                  </AppLink>
                </h2>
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
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#0F4CE8] transition-colors"
                >
                  <span>{t('home.readStudy')}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </AppLink>
              </div>
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
