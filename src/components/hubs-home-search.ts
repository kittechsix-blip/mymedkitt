// Pure helpers for the Chief Complaint Hubs home: search ranking, A-Z grouping, rail state.
// No DOM and no imports, so scripts/hubs-home-search.test.ts can run them under node --test.

export interface HubSearchEntry {
  id: string;
  title: string;
  subtitle: string;
  /** Extra match terms the app already has for this hub (search synonyms / title aliases). */
  keywords: string[];
}

export interface HubLetterGroup<T> {
  letter: string;
  items: T[];
}

export const RAIL_LETTERS: readonly string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

/** Lowercase, accents stripped, punctuation collapsed to single spaces. */
export function normalizeText(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** First letter of a title (accents stripped, uppercase); '#' for anything that is not A-Z. */
export function letterOf(title: string): string {
  const c = title.trim().normalize('NFD').charAt(0).toUpperCase();
  return /[A-Z]/.test(c) ? c : '#';
}

// Tiers: lower is better.
//   0 title word starts with the token (includes "title starts with")
//   1 title contains the token
//   2 subtitle or keyword word starts with the token
//   3 subtitle or keyword contains the token
//   -1 no match
function tokenTier(token: string, title: string, other: string): number {
  if (title.split(' ').some(w => w.startsWith(token))) return 0;
  if (title.includes(token)) return 1;
  if (other.split(' ').some(w => w.startsWith(token))) return 2;
  if (other.includes(token)) return 3;
  return -1;
}

/** Rank of an entry for a query, or -1 when any query word fails to match. Lower is better. */
export function scoreHub(entry: HubSearchEntry, query: string): number {
  const tokens = normalizeText(query).split(' ').filter(Boolean);
  if (tokens.length === 0) return 0;
  const title = normalizeText(entry.title);
  const other = normalizeText([entry.subtitle, ...entry.keywords].join(' '));
  let worst = 0;
  let sum = 0;
  for (const t of tokens) {
    const tier = tokenTier(t, title, other);
    if (tier < 0) return -1;
    worst = Math.max(worst, tier);
    sum += tier;
  }
  // worst tier dominates; the sum breaks ties between multi-word queries
  return worst * 100 + sum;
}

/** Matching entries, best first, ties alphabetical. An empty query returns every entry in title order. */
export function filterHubs<T extends HubSearchEntry>(entries: T[], query: string): T[] {
  const scored: { e: T; s: number }[] = [];
  for (const e of entries) {
    const s = scoreHub(e, query);
    if (s >= 0) scored.push({ e, s });
  }
  scored.sort((a, b) => a.s - b.s || a.e.title.localeCompare(b.e.title));
  return scored.map(x => x.e);
}

/** Groups a list under letter headers, in first-appearance order of the (already sorted) list. */
export function groupByLetter<T extends { title: string }>(items: T[]): HubLetterGroup<T>[] {
  const groups: HubLetterGroup<T>[] = [];
  const byLetter = new Map<string, HubLetterGroup<T>>();
  for (const item of items) {
    const letter = letterOf(item.title);
    let g = byLetter.get(letter);
    if (!g) {
      g = { letter, items: [] };
      byLetter.set(letter, g);
      groups.push(g);
    }
    g.items.push(item);
  }
  return groups;
}

/** One entry per rail letter A-Z; a letter with no hub is disabled (dimmed, does nothing). */
export function railState(groups: { letter: string }[]): { letter: string; enabled: boolean }[] {
  const have = new Set(groups.map(g => g.letter));
  return RAIL_LETTERS.map(letter => ({ letter, enabled: have.has(letter) }));
}

export function letterAnchorId(letter: string): string {
  return `hubs-letter-${letter === '#' ? 'other' : letter}`;
}
