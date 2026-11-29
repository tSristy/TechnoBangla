import { ArrowLeft, ArrowUpRight, Check, Phone } from 'lucide-react';
import { CASE_STUDIES, COMPANY_INFO } from '../data/solutions';
import { AppLink } from '../lib/router';
import { ResilientImage } from '../components/ResilientImage';

export function CaseStudyDetailPage({ slug }) {
  const study = CASE_STUDIES.find((item) => item.slug === slug);

  if (!study) {
    return (
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-[#111111]">Case study not found</h1>
        <AppLink
          to="/case-studies"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#111111] rounded-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Case Studies</span>
        </AppLink>
      </section>
    );
  }

  return (
    <div className="pb-20">
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12">
        <AppLink
          to="/case-studies"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-[#111111] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Case Studies</span>
        </AppLink>

        <div className="max-w-3xl space-y-4 mb-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
            <span>{study.client}</span>
            <span aria-hidden="true">·</span>
            <span>{study.sector}</span>
            <span aria-hidden="true">·</span>
            <span>{study.timeframe}</span>
          </div>

          <h1 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] text-balance">
            {study.headline}
          </h1>

          <p className="text-base text-neutral-600 leading-relaxed">{study.summary}</p>
        </div>

        <div className="w-full aspect-[16/9] max-h-[520px] overflow-hidden rounded-lg bg-neutral-200 border border-neutral-200 mb-12">
          <ResilientImage
            src={study.imageSrc}
            alt={study.imageAlt}
            fallbackTitle={study.client}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Verified Outcome Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 sm:p-8 bg-white border border-neutral-200 rounded-lg mb-12">
          {study.secondaryMetrics.map((m) => (
            <div key={m.label}>
              <p className="font-display text-3xl sm:text-4xl font-bold text-[#0F4CE8] tabular-nums">
                {m.value}
              </p>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Challenge & Solution */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-[#111111]">
                The Operational Challenge
              </h2>
              <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
                {study.challenge}
              </p>
            </div>

            <div className="pt-8 border-t border-neutral-200 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#111111]">
                Architecture Delivered by TechnoBangla
              </h2>
              <ul className="space-y-3">
                {study.solutionDelivered.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-neutral-700 leading-relaxed"
                  >
                    <Check className="w-4 h-4 text-[#0F4CE8] mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6">
              <p className="text-xs text-neutral-500">
                Technologies Deployed:{' '}
                <span className="text-neutral-900 font-medium">{study.techUsed.join(' · ')}</span>
              </p>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <blockquote className="p-6 sm:p-8 bg-white border border-neutral-200 rounded-lg space-y-4">
              <p className="text-base text-[#111111] leading-relaxed font-medium">
                &ldquo;{study.quote}&rdquo;
              </p>
              <footer className="text-xs text-neutral-500 pt-2 border-t border-neutral-200">
                <span className="font-semibold text-[#111111] block">{study.quoteAuthor}</span>
                <span>{study.quoteRole}</span>
              </footer>
            </blockquote>

            <div className="p-6 sm:p-8 bg-[#111111] text-white rounded-lg space-y-4">
              <h3 className="font-display text-lg font-bold">Planning a similar transformation?</h3>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Talk directly with our lead architects on {COMPANY_INFO.phoneDisplay} or scope a
                custom proposal.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <AppLink
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold bg-[#0F4CE8] hover:bg-[#2563EB] text-white rounded-md transition-colors"
                >
                  <span>Request Similar Scope</span>
                  <ArrowUpRight className="w-4 h-4" />
                </AppLink>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium border border-neutral-600 hover:border-white text-white rounded-md transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
