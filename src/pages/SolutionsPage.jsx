import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { CATEGORIES, PRICING, SOLUTIONS } from '../content/solutions';
import { useLang } from '../lib/i18n';
import { SIZE_KEYS } from '../lib/pricing';
import { solutionIndex, usedCategories } from '../lib/solutions';
import { SolutionCard } from '../components/SolutionCard';
import { CurrencyToggle, SizeToggle } from '../components/PriceControls';
import { PageHeader } from '../components/PageHeader';
import { Seo } from '../components/Seo';
import { RevealSection, Stagger, StaggerItem } from '../components/motion';

export function SolutionsPage({
  size,
  onChangeSize,
  currency,
  onChangeCurrency,
  selectedIds,
  onToggleSelect,
  onOpenQuote,
}) {
  const { t, L } = useLang();
  const [activeCategory, setActiveCategory] = useState('all');
  const categories = ['all', ...usedCategories()];

  const filtered = useMemo(
    () =>
      activeCategory === 'all' ? SOLUTIONS : SOLUTIONS.filter((s) => s.category === activeCategory),
    [activeCategory],
  );

  return (
    <div className="pb-20">
      <Seo title={t('seo.solutions')} description={t('solutions.intro')} />

      <PageHeader
        eyebrow={t('solutions.eyebrow')}
        titleStart={t('solutions.titleStart')}
        titleHighlight={t('solutions.titleHighlight')}
        intro={t('solutions.intro')}
      />

      {/* Catalog */}
      <RevealSection className="bg-white border-y border-neutral-200 py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col gap-4 mb-10">
            {/* Category tabs with sliding pill */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F6F6F7] border border-neutral-200 rounded-lg w-fit max-w-full">
              {categories.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveCategory(key)}
                  className={`relative px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    activeCategory === key
                      ? 'text-[#111111]'
                      : 'text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  {activeCategory === key && (
                    <motion.span
                      layoutId="category-pill"
                      className="absolute inset-0 bg-white rounded-md shadow-xs"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {key === 'all' ? t('solutions.all') : L(CATEGORIES[key])}
                  </span>
                </button>
              ))}
            </div>

            {/* Size & currency */}
            <div className="flex flex-wrap items-center gap-3">
              <SizeToggle size={size} onChange={onChangeSize} className="p-1" />
              <CurrencyToggle currency={currency} onChange={onChangeCurrency} className="p-1" />
            </div>
          </div>

          <Stagger
            key={activeCategory}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            stagger={0.07}
          >
            {filtered.map((solution) => (
              <StaggerItem key={solution.slug}>
                <SolutionCard
                  solution={solution}
                  index={solutionIndex(solution.slug)}
                  size={size}
                  currency={currency}
                  isSelected={selectedIds.includes(solution.slug)}
                  onToggleSelect={onToggleSelect}
                />
              </StaggerItem>
            ))}
          </Stagger>

          <p className="mt-6 text-xs text-neutral-500">{t('solutions.pricingNote')}</p>

          {selectedIds.length > 0 && (
            <div className="mt-8 p-5 sm:p-6 bg-[#111111] text-white rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="font-display font-semibold text-base tabular-nums">
                {t('solutions.selectedFor', {
                  count: selectedIds.length,
                  size: L(PRICING.sizes[size].name),
                })}
              </p>
              <button
                type="button"
                onClick={onOpenQuote}
                className="px-5 py-2.5 text-sm font-semibold bg-[#0F4CE8] hover:bg-[#2563EB] text-white rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {t('common.reviewQuote')}
              </button>
            </div>
          )}
        </div>
      </RevealSection>

      {/* Plan comparison (content/solutions.js → PRICING.comparison) */}
      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16">
        <div className="space-y-3 mb-8">
          <p className="text-xs font-medium tracking-wide text-neutral-500">
            {t('solutions.tiersEyebrow')}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
            {t('solutions.tiersTitle')}
          </h2>
        </div>
        <p className="sm:hidden -mt-4 mb-3 text-xs text-neutral-500">{t('solutions.swipe')}</p>
        <div className="overflow-x-auto bg-white border border-neutral-200 rounded-lg">
          <table className="w-full min-w-[640px] text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 bg-[#F6F6F7]">
                <th className="py-4 px-5 text-xs font-semibold text-neutral-600">
                  {t('solutions.capability')}
                </th>
                {SIZE_KEYS.map((key) => (
                  <th key={key} className="py-4 px-5 text-xs font-semibold text-[#111111]">
                    {L(PRICING.sizes[key].label)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-sm">
              {PRICING.comparison.map((row) => (
                <tr key={row.label.en}>
                  <td className="py-4 px-5 font-medium text-neutral-800">{L(row.label)}</td>
                  {row.values.map((value, i) => (
                    <td
                      key={i}
                      className={`py-4 px-5 ${
                        row.highlightLast && i === row.values.length - 1
                          ? 'text-[#0F4CE8] font-medium'
                          : 'text-neutral-600'
                      }`}
                    >
                      {L(value)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </RevealSection>
    </div>
  );
}
