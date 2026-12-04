/** Pure logic for the Med-Calc "drawer of instruments" list (#/calculators). */
/** Drawer letter for a title: first character uppercased if A-Z, otherwise "#". */
export function drawerLetter(title) {
    const c = (title || '').trim().charAt(0).toUpperCase();
    return /^[A-Z]$/.test(c) ? c : '#';
}
/**
 * No query: group by first letter in the given order (groups ordered by first appearance).
 * Query: one "Matches" group in the given order. Empty list: no groups.
 */
export function groupForDrawer(calcs, query) {
    if (calcs.length === 0)
        return [];
    if (query.trim())
        return [{ name: 'Matches', items: calcs }];
    const groups = [];
    const byLetter = new Map();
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
export function drawerCountText(n, hasQuery) {
    if (hasQuery)
        return n === 1 ? '1 match' : `${n} matches`;
    return n === 1 ? '1 calculator' : `${n} calculators`;
}
