import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/solutions';
import { AppLink } from '../lib/router';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/motion';

export function CaseStudiesPage() {
  return (
    <div className="pb-20">
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-medium tracking-wide text-neutral-500">Case Studies</p>
            <h1 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.08] text-balance">
              Measurable outcomes built for{' '}
              <span className="inline-block bg-[#0F4CE8] text-white px-3 py-0.5 leading-[1.05]">
                production.
              </span>
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] text-neutral-600 leading-relaxed">
              Explore how TechnoBangla engineering teams cut cloud spend, automate multi-branch ERP
              operations, and harden mission-critical platforms across Bangladesh.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
        {CASE_STUDIES.map((study) => (
          <Reveal
            as="article"
            key={study.id}
            className="bg-white border border-neutral-200 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <AppLink
              to={`/case-studies/${study.slug}`}
              className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-neutral-200 overflow-hidden block"
            >
              <ResilientImage
                src={study.imageSrc}
                alt={study.imageAlt}
                fallbackTitle={study.client}
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </AppLink>

            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                  <span>{study.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.sector}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.timeframe}</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] leading-snug">
                  <AppLink
                    to={`/case-studies/${study.slug}`}
                    className="hover:text-[#0F4CE8] transition-colors"
                  >
                    {study.headline}
                  </AppLink>
                </h2>

                <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
                  {study.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-neutral-200">
                {study.secondaryMetrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-2xl font-bold text-[#0F4CE8] tabular-nums">
                      {m.value}
                    </p>
                    <p className="text-xs text-neutral-600 mt-1">{m.label}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <AppLink
                  to={`/case-studies/${study.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#0F4CE8] transition-colors"
                >
                  <span>Read full technical breakdown</span>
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
