import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { CATEGORIES, PRICING } from '../content/solutions';
import { useLang } from '../lib/i18n';
import { formatMoney, monthlyAmount, priceHidden, setupAmount } from '../lib/pricing';
import { AppLink } from '../lib/router';
import { solutionNumber } from '../lib/solutions';

/** Setup + monthly price block, shared by cards and the detail page. */
export function PriceBlock({ solution, size, currency, large = false }) {
  const { t, L, lang } = useLang();
  const sizeName = L(PRICING.sizes[size].name);

  if (priceHidden(solution)) {
    return (
      <span className={`font-display font-bold text-[#111111] ${large ? 'text-2xl' : 'text-lg'}`}>
        {t('common.contactForPricing')}
      </span>
    );
  }

  const setup = setupAmount(solution, size, currency);
  const monthly = monthlyAmount(solution, size, currency);

  return (
    <div>
      <span className="block text-[11px] text-neutral-500">
        {setup != null ? t('common.setupFrom', { size: sizeName }) : t('common.monthlyFrom', { size: sizeName })}
      </span>
      <div className="flex items-baseline gap-1.5 flex-wrap">
        <span
          className={`font-display font-bold tabular-nums ${
            large ? 'text-4xl text-[#0F4CE8]' : 'text-2xl text-[#111111]'
          }`}
        >
          {formatMoney(setup ?? monthly, currency, lang)}
        </span>
        <span className="font-mono text-xs text-neutral-500">
          {setup != null ? `/ ${t('common.oneTime')}` : t('common.perMonth')}
        </span>
      </div>
      {setup != null && monthly != null && (
        <span className="block text-xs text-neutral-600 mt-0.5 tabular-nums">
          + {formatMoney(monthly, currency, lang)}
          {t('common.perMonth')} {t('common.monthlySupport')}
        </span>
      )}
    </div>
  );
}

export function SolutionCard({ solution, index, size, currency, isSelected, onToggleSelect }) {
  const { t, L, num } = useLang();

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
          <span>{L(CATEGORIES[solution.category])}</span>
          <span aria-hidden="true">·</span>
          <span>{L(solution.deliveryWindow)}</span>
          <span aria-hidden="true">·</span>
          <span>{L(solution.guarantee)}</span>
        </div>

        <h3 className="font-display text-xl font-bold tracking-tight text-[#111111] mb-3">
          <AppLink
            to={`/solutions/${solution.slug}`}
            className="hover:text-[#0F4CE8] transition-colors"
          >
            {solutionNumber(index, num)}. {L(solution.title)}
          </AppLink>
        </h3>

        <p className="text-sm text-neutral-600 leading-relaxed mb-6">{L(solution.summary)}</p>

        <ul className="space-y-2 mb-8">
          {solution.deliverables.map((item) => (
            <li key={item.en} className="flex items-start gap-2.5 text-sm text-neutral-700">
              <Check className="w-4 h-4 text-[#0F4CE8] mt-0.5 shrink-0" aria-hidden="true" />
              <span>{L(item)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-5 border-t border-neutral-200/80 flex flex-wrap items-end justify-between gap-4">
        <PriceBlock solution={solution} size={size} currency={currency} />

        <div className="flex items-center gap-2.5">
          <AppLink
            to={`/solutions/${solution.slug}`}
            className="group/details inline-flex items-center gap-1 px-3.5 py-2 text-xs sm:text-sm font-medium text-neutral-700 hover:text-[#111111] border border-neutral-200 hover:border-neutral-400 rounded-md transition-colors whitespace-nowrap min-h-[40px]"
          >
            <span>{t('common.details')}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/details:translate-x-0.5 group-hover/details:-translate-y-0.5" />
          </AppLink>
          <button
            type="button"
            onClick={() => onToggleSelect(solution.slug)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-[background-color,transform] active:scale-95 cursor-pointer whitespace-nowrap min-h-[40px] ${
              isSelected
                ? 'bg-[#111111] text-white hover:bg-neutral-800'
                : 'bg-[#0F4CE8] text-white hover:bg-[#0B3AB8]'
            }`}
          >
            {isSelected ? (
              <>
                <Check className="w-4 h-4" />
                <span>{t('common.selected')}</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>{t('common.addToQuote')}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
