import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { formatSolutionPrice } from '../data/solutions';
import { AppLink } from '../lib/router';

export function SolutionCard({ solution, scale, currency, isSelected, onToggleSelect }) {
  const priceDisplay = formatSolutionPrice(solution, scale, currency);

  return (
    <article
      className={`group relative overflow-hidden flex flex-col justify-between h-full p-6 sm:p-8 rounded-lg border transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_22px_45px_-24px_rgba(15,76,232,0.45)] ${
        isSelected
          ? 'border-[#0F4CE8] bg-[#F8FAFF]'
          : 'border-neutral-200 bg-white hover:border-neutral-300'
      }`}
    >
      {/* Accent line that sweeps in on hover */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] bg-[#0F4CE8] origin-left transition-transform duration-500 ease-out ${
          isSelected ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        }`}
      />
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 mb-3">
          <span>{solution.category}</span>
          <span aria-hidden="true">·</span>
          <span>{solution.deliveryWindow}</span>
          <span aria-hidden="true">·</span>
          <span>{solution.slaGuarantee}</span>
        </div>

        <h3 className="font-display text-xl font-bold tracking-tight text-[#111111] mb-3">
          <AppLink
            to={`/solutions/${solution.slug}`}
            className="hover:text-[#0F4CE8] transition-colors"
          >
            {solution.index}. {solution.title}
          </AppLink>
        </h3>

        <p className="text-sm text-neutral-600 leading-relaxed mb-6">{solution.summary}</p>

        <ul className="space-y-2 mb-8">
          {solution.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-700">
              <Check className="w-4 h-4 text-[#0F4CE8] mt-0.5 shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-5 border-t border-neutral-200/80 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="block text-[11px] text-neutral-500">Starting at ({scale})</span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-bold text-[#111111] tabular-nums">
              {priceDisplay}
            </span>
            <span className="font-mono text-xs text-neutral-500">/ {solution.billingLabel}</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <AppLink
            to={`/solutions/${solution.slug}`}
            className="group/details inline-flex items-center gap-1 px-3.5 py-2 text-xs sm:text-sm font-medium text-neutral-700 hover:text-[#111111] border border-neutral-200 hover:border-neutral-400 rounded-md transition-colors whitespace-nowrap min-h-[40px]"
          >
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/details:translate-x-0.5 group-hover/details:-translate-y-0.5" />
          </AppLink>
          <button
            type="button"
            onClick={() => onToggleSelect(solution.id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-[background-color,transform] active:scale-95 cursor-pointer whitespace-nowrap min-h-[40px] ${
              isSelected
                ? 'bg-[#111111] text-white hover:bg-neutral-800'
                : 'bg-[#0F4CE8] text-white hover:bg-[#0B3AB8]'
            }`}
          >
            {isSelected ? (
              <>
                <Check className="w-4 h-4" />
                <span>Selected</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>Add to Quote</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
