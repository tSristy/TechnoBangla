import { useMemo, useState } from 'react';
import { CATEGORIES, IT_SOLUTIONS, SCALE_MULTIPLIERS } from '../data/solutions';
import { SolutionCard } from '../components/SolutionCard';
import { motion } from 'motion/react';
import { RevealSection, Stagger, StaggerItem } from '../components/motion';

export function SolutionsPage({
  scale,
  onChangeScale,
  currency,
  onChangeCurrency,
  selectedIds,
  onToggleSelect,
  onOpenQuote,
}) {
  const [activeCategory, setActiveCategory] = useState('All Solutions');

  const filteredSolutions = useMemo(() => {
    if (activeCategory === 'All Solutions') return IT_SOLUTIONS;
    return IT_SOLUTIONS.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="pb-20">
      {/* Editorial Page Header */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-medium tracking-wide text-neutral-500">
              IT Solutions Catalog
            </p>
            <h1 className="font-display font-bold tracking-tight text-[#111111] text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.08] text-balance">
              Engineered packages built for{' '}
              <span className="inline-block bg-[#0F4CE8] text-white px-3 py-0.5 leading-[1.05]">
                scale.
              </span>
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] text-neutral-600 leading-relaxed">
              Every TechnoBangla engagement ships with transparent scope, defined deployment
              milestones, and measurable uptime guarantees. Choose your organization size below to
              preview pricing.
            </p>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <RevealSection className="bg-white border-y border-neutral-200 py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col gap-4 mb-10">
            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F6F6F7] border border-neutral-200 rounded-lg w-fit max-w-full">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    activeCategory === category
                      ? 'text-[#111111]'
                      : 'text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  {activeCategory === category && (
                    <motion.span
                      layoutId="category-pill"
                      className="absolute inset-0 bg-white rounded-md shadow-xs"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{category}</span>
                </button>
              ))}
            </div>

            {/* Scale & Currency Toolbar */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="inline-flex p-1 bg-[#F6F6F7] border border-neutral-200 rounded-md"
                role="group"
                aria-label="Organization scale"
              >
                {['Startup', 'Growth', 'Enterprise'].map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => onChangeScale(tier)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      scale === tier
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-neutral-600 hover:text-[#111111]'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>

              <div
                className="inline-flex p-1 bg-[#F6F6F7] border border-neutral-200 rounded-md"
                role="group"
                aria-label="Currency selector"
              >
                {['BDT', 'USD'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeCurrency(code)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      currency === code
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-neutral-600 hover:text-[#111111]'
                    }`}
                  >
                    {code === 'BDT' ? 'BDT ৳' : 'USD $'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Stagger
            key={activeCategory}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            stagger={0.07}
          >
            {filteredSolutions.map((solution) => (
              <StaggerItem key={solution.id}>
                <SolutionCard
                  key={solution.id}
                  solution={solution}
                  scale={scale}
                  currency={currency}
                  isSelected={selectedIds.includes(solution.id)}
                  onToggleSelect={onToggleSelect}
                />
              </StaggerItem>
            ))}
          </Stagger>

          {selectedIds.length > 0 && (
            <div className="mt-8 p-5 sm:p-6 bg-[#111111] text-white rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="font-display font-semibold text-base tabular-nums">
                {selectedIds.length} {selectedIds.length === 1 ? 'IT solution' : 'IT solutions'}{' '}
                selected for your {scale} proposal
              </p>
              <button
                type="button"
                onClick={onOpenQuote}
                className="px-5 py-2.5 text-sm font-semibold bg-[#0F4CE8] hover:bg-[#2563EB] text-white rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Review &amp; Request Quote
              </button>
            </div>
          )}
        </div>
      </RevealSection>

      {/* Tier Comparison Matrix */}
      <RevealSection className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16">
        <div className="space-y-3 mb-8">
          <p className="text-xs font-medium tracking-wide text-neutral-500">Engagement Tiers</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
            Compare Startup, Growth, and Enterprise coverage
          </h2>
        </div>

        <p className="sm:hidden -mt-4 mb-3 text-xs text-neutral-500">
          Swipe to compare all tiers →
        </p>
        <div className="overflow-x-auto bg-white border border-neutral-200 rounded-lg">
          <table className="w-full min-w-[640px] text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 bg-[#F6F6F7]">
                <th className="py-4 px-5 text-xs font-semibold text-neutral-600">Capability</th>
                {['Startup', 'Growth', 'Enterprise'].map((tier) => (
                  <th key={tier} className="py-4 px-5 text-xs font-semibold text-[#111111]">
                    {SCALE_MULTIPLIERS[tier].label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-sm">
              <tr>
                <td className="py-4 px-5 font-medium text-neutral-800">Architecture Pattern</td>
                <td className="py-4 px-5 text-neutral-600">Single-region production</td>
                <td className="py-4 px-5 text-neutral-600">High-availability cluster + staging</td>
                <td className="py-4 px-5 text-neutral-600">Multi-region failover &amp; DR</td>
              </tr>
              <tr>
                <td className="py-4 px-5 font-medium text-neutral-800">SLA Response Target</td>
                <td className="py-4 px-5 font-mono text-xs text-neutral-700 tabular-nums">
                  4 Hours (Business hours)
                </td>
                <td className="py-4 px-5 font-mono text-xs text-neutral-700 tabular-nums">
                  30 Minutes (Priority)
                </td>
                <td className="py-4 px-5 font-mono text-xs text-[#0F4CE8] font-medium tabular-nums">
                  15 Minutes (24/7 Hotline)
                </td>
              </tr>
              <tr>
                <td className="py-4 px-5 font-medium text-neutral-800">
                  Security &amp; Compliance
                </td>
                <td className="py-4 px-5 text-neutral-600">SSL/TLS &amp; automated backups</td>
                <td className="py-4 px-5 text-neutral-600">WAF, SSO &amp; quarterly scans</td>
                <td className="py-4 px-5 text-neutral-600">ISO 27001 / audit-ready controls</td>
              </tr>
              <tr>
                <td className="py-4 px-5 font-medium text-neutral-800">Dedicated Account Lead</td>
                <td className="py-4 px-5 text-neutral-600">Shared project desk</td>
                <td className="py-4 px-5 text-neutral-600">Assigned solutions architect</td>
                <td className="py-4 px-5 text-neutral-600">Embedded engineering pod</td>
              </tr>
            </tbody>
          </table>
        </div>
      </RevealSection>
    </div>
  );
}
