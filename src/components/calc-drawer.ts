/** Pure logic for the Med-Calc "drawer of instruments" list (#/calculators). */

/** Drawer letter for a title: first character uppercased if A-Z, otherwise "#". */
export function drawerLetter(title: string): string {
  const c = (title || '').trim().charAt(0).toUpperCase();
  return /^[A-Z]$/.test(c) ? c : '#';
}

export interface DrawerGroup<T> {
  name: string;
  items: T[];
}

/**
 * No query: group by first letter in the given order (groups ordered by first appearance).
 * Query: one "Matches" group in the given order. Empty list: no groups.
 */
export function groupForDrawer<T extends { title: string }>(calcs: T[], query: string): DrawerGroup<T>[] {
  if (calcs.length === 0) return [];
  if (query.trim()) return [{ name: 'Matches', items: calcs }];
  const groups: DrawerGroup<T>[] = [];
  const byLetter = new Map<string, DrawerGroup<T>>();
  for (const calc of calcs) {
    const letter = drawerLetter(calc.title);
    let g = byLetter.get(letter);
    if (!g) {
      g = { name: letter, items: [] };
      byLetter.set(letter, g);
      groups.push(g);
    }
    g.items.push(calc);
  }
  return groups;
}

/** "<n> calculators" without a query, "<n> matches" with one; singular for 1. */
export function drawerCountText(n: number, hasQuery: boolean): string {
  if (hasQuery) return n === 1 ? '1 match' : `${n} matches`;
  return n === 1 ? '1 calculator' : `${n} calculators`;
}
