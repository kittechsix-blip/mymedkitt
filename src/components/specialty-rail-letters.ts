// Pure helper for the specialty letter rail (no DOM, unit-tested in scripts/specialty-page-head.test.ts).

/** First letter of a title (accents stripped, uppercase); '#' for anything that is not A-Z. */
export function letterOf(title: string): string {
  const c = title.trim().normalize('NFD').charAt(0).toUpperCase();
  return /[A-Z]/.test(c) ? c : '#';
}

/**
 * The rail shows only for 20+ rows that really are in ascending localeCompare order.
 * Returns letter -> index of its first row, or null when there is no rail.
 */
export function railLetters(titles: string[]): Map<string, number> | null {
  if (titles.length < 20) return null;
  for (let i = 1; i < titles.length; i++) {
    if (titles[i - 1].localeCompare(titles[i]) > 0) return null;
  }
  const heads = new Map<string, number>();
  titles.forEach((t, i) => {
    const L = letterOf(t);
    if (!heads.has(L)) heads.set(L, i);
  });
  return heads;
}
