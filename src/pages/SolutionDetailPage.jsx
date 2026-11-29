import { ArrowLeft, ArrowUpRight, Check, Phone, Plus } from 'lucide-react';
import { COMPANY_INFO, IT_SOLUTIONS, formatSolutionPrice } from '../data/solutions';
import { AppLink } from '../lib/router';
import { RevealSection } from '../components/motion';

export function SolutionDetailPage({
  slug,
  scale,
  onChangeScale,
  currency,
  onChangeCurrency,
  selectedIds,
  onToggleSelect,
  onOpenQuote,
}) {
  const solution = IT_SOLUTIONS.find((item) => item.slug === slug);

  if (!solution) {
    return (
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-[#111111]">Solution not found</h1>
        <p className="text-sm text-neutral-600">The requested IT package could not be located.</p>
        <AppLink
          to="/solutions"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#111111] rounded-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Solutions</span>
        </AppLink>
      </section>
    );
  }

  const isSelected = selectedIds.includes(solution.id);
  const formattedPrice = formatSolutionPrice(solution, scale, currency);
  // Prefer solutions from the same category, then fill with others
  const related = IT_SOLUTIONS.filter((s) => s.id !== solution.id)
    .sort((x, y) => (y.category === solution.category) - (x.category === solution.category))
    .slice(0, 2);

  return (
    <div className="pb-20">
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12">
        <AppLink
          to="/solutions"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-[#111111] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All IT Solutions</span>
        </AppLink>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Main Technical Specification */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                <span>{solution.category}</span>
                <span aria-hidden="true">·</span>
                <span>{solution.deliveryWindow}</span>
                <span aria-hidden="true">·</span>
                <span>{solution.slaGuarantee}</span>
              </div>

              <h1 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-balance">
                {solution.index}. {solution.title}
              </h1>

              <p className="text-base text-neutral-600 leading-relaxed">{solution.summary}</p>
            </div>

            <div className="pt-8 border-t border-neutral-200 space-y-3">
              <h2 className="font-display text-lg font-bold text-[#111111]">
                Architecture Overview
              </h2>
              <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
                {solution.architectureOverview}
              </p>
            </div>

            <div className="pt-8 border-t border-neutral-200 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#111111]">
                Included Deliverables
              </h2>
              <ul className="space-y-3">
                {solution.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-neutral-700"
                  >
                    <Check className="w-4 h-4 text-[#0F4CE8] mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-neutral-200 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#111111]">Ideal Organizations</h2>
              <ul className="space-y-2.5">
                {solution.idealFor.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-neutral-600 leading-relaxed flex items-start gap-2.5"
                  >
                    <span className="text-[#0F4CE8] font-bold">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-neutral-200 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#111111]">Delivery Milestones</h2>
              <div className="bg-white border border-neutral-200 rounded-lg divide-y divide-neutral-200">
                {solution.milestones.map((m) => (
                  <div
                    key={m.phase}
                    className="px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-8 text-sm"
                  >
                    <span className="font-mono text-xs font-semibold text-[#0F4CE8] w-24 shrink-0">
                      {m.phase}
                    </span>
                    <span className="text-neutral-700">{m.detail}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <p className="text-xs text-neutral-500">
                Core Technologies:{' '}
                <span className="text-neutral-900 font-medium">{solution.stack.join(' · ')}</span>
              </p>
            </div>
          </div>

          {/* Sticky Proposal Configuration Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-neutral-200 rounded-lg p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-neutral-500">Configure Investment</span>
              <div className="inline-flex p-0.5 bg-[#F6F6F7] border border-neutral-200 rounded-md">
                {['BDT', 'USD'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeCurrency(code)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                      currency === code
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-neutral-600 hover:text-[#111111]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F6F6F7] border border-neutral-200 rounded-md">
              {['Startup', 'Growth', 'Enterprise'].map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => onChangeScale(tier)}
                  className={`py-2 px-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                    scale === tier
                      ? 'bg-white text-[#111111] shadow-xs'
                      : 'text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>

            <div className="pt-2 pb-4 border-b border-neutral-200">
              <p className="text-xs text-neutral-500">Estimated investment ({scale})</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-display text-4xl font-bold text-[#0F4CE8] tabular-nums">
                  {formattedPrice}
                </span>
                <span className="font-mono text-xs text-neutral-500">
                  / {solution.billingLabel}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  if (!isSelected) {
                    onToggleSelect(solution.id);
                  }
                  onOpenQuote();
                }}
                className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0F4CE8] hover:bg-[#0B3AB8] rounded-md transition-colors cursor-pointer"
              >
                {isSelected ? 'Proceed to Proposal Drawer' : 'Add to Proposal & Request Quote'}
              </button>

              <button
                type="button"
                onClick={() => onToggleSelect(solution.id)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-[#111111] border border-neutral-300 hover:border-[#111111] rounded-md transition-colors cursor-pointer"
              >
                {isSelected ? (
                  <>
                    <Check className="w-4 h-4 text-[#0F4CE8]" />
                    <span>Selected in Quote (Click to remove)</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Add to Quote Basket</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-4 border-t border-neutral-200 space-y-2">
              <p className="text-xs text-neutral-500">
                Prefer to discuss custom requirements first?
              </p>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#0F4CE8] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0F4CE8]" />
                <span>Call {COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Solutions */}
      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 border-t border-neutral-200">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="font-display text-xl font-bold text-[#111111]">
            Complementary IT Solutions
          </h2>
          <AppLink
            to="/solutions"
            className="text-xs font-medium text-neutral-600 hover:text-[#0F4CE8] inline-flex items-center gap-1"
          >
            <span>All solutions</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </AppLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {related.map((item) => (
            <AppLink
              key={item.id}
              to={`/solutions/${item.slug}`}
              className="p-6 bg-white border border-neutral-200 hover:border-neutral-400 rounded-lg transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-xs text-neutral-500 mb-2">
                  {item.category} · {item.deliveryWindow}
                </p>
                <h3 className="font-display text-lg font-bold text-[#111111]">
                  {item.index}. {item.title}
                </h3>
                <p className="text-sm text-neutral-600 mt-2">{item.summary}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F4CE8]">
                <span>Inspect solution</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </AppLink>
          ))}
        </div>
      </RevealSection>
    </div>
  );
}
