import { CATEGORIES, SOLUTIONS } from '../content/solutions';

export function getSolution(slug) {
  return SOLUTIONS.find((s) => s.slug === slug);
}

/** Position in content/solutions.js (0-based), used for "01.", "02." numbering. */
export function solutionIndex(slug) {
  return SOLUTIONS.findIndex((s) => s.slug === slug);
}

/** "01", "02"… — `num` converts digits for Bangla. */
export function solutionNumber(index, num = String) {
  return num(String(index + 1).padStart(2, '0'));
}

/** Only categories that are actually used by at least one solution. */
export function usedCategories() {
  return Object.keys(CATEGORIES).filter((key) => SOLUTIONS.some((s) => s.category === key));
}
