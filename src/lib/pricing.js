import { PRICING } from '../content/solutions';
import { toBanglaDigits } from './i18n';

const SYMBOL = { BDT: '৳', USD: '$' };

function scaled(amounts, size, currency, applyFactor = true) {
  if (!amounts || amounts[currency] == null) return null;
  const factor = applyFactor ? (PRICING.sizes[size]?.factor ?? 1) : 1;
  const step = PRICING.roundTo[currency] || 1;
  return Math.round((amounts[currency] * factor) / step) * step;
}

/** One-time setup amount (number) or null if none / hidden. */
export function setupAmount(solution, size, currency) {
  if (!PRICING.showPrices || solution.pricing?.onRequest) return null;
  return scaled(solution.pricing?.setup, size, currency);
}

/** Monthly support amount (number) or null if none / hidden. */
export function monthlyAmount(solution, size, currency) {
  if (!PRICING.showPrices || solution.pricing?.onRequest) return null;
  return scaled(solution.pricing?.monthly, size, currency, PRICING.monthlyScalesWithSize);
}

/** True when the solution should show "Contact for pricing". */
export function priceHidden(solution) {
  return !PRICING.showPrices || Boolean(solution.pricing?.onRequest);
}

/**
 * Formats money for display. Bangla uses Bangla digits and lakh grouping
 * (৳৭,৮৮,০০০); English uses ৳788,000 / $3,800.
 */
export function formatMoney(amount, currency, lang = 'en') {
  if (amount == null) return '';
  if (lang === 'bn') {
    const grouped = amount.toLocaleString('en-IN');
    return `${SYMBOL[currency]}${toBanglaDigits(grouped)}`;
  }
  return `${SYMBOL[currency]}${amount.toLocaleString('en-US')}`;
}

export const SIZE_KEYS = Object.keys(PRICING.sizes);

/** Setup + monthly totals for a list of solutions. */
export function quoteTotals(solutions, size, currency) {
  return solutions.reduce(
    (acc, s) => ({
      setup: acc.setup + (setupAmount(s, size, currency) || 0),
      monthly: acc.monthly + (monthlyAmount(s, size, currency) || 0),
    }),
    { setup: 0, monthly: 0 },
  );
}
