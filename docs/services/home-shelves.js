// myMedKitt — Home shelf model (no DOM). Recent and Most used / Pinned as two shelves of keys.
export const MAX_RECENT_KEYS = 6;
/** Sanitise whatever storage held: an array of entries with string id and title, newest first, max 6. */
export function parseRecents(raw) {
    if (!Array.isArray(raw))
        return [];
    return raw
        .filter((e) => !!e && typeof e.id === 'string' && typeof e.title === 'string')
        .slice(0, MAX_RECENT_KEYS);
}
export function opensPlate(n) {
    return `${n} ${n === 1 ? 'open' : 'opens'}`;
}
export function buildShelves(recents, pins, mostUsed, specialtyName) {
    const pinned = new Set(pins.map(p => p.id));
    const shelves = [];
    if (recents.length > 0) {
        shelves.push({
            kind: 'recent',
            label: 'Recent',
            keys: recents.map(r => ({
                id: r.id,
                title: r.title,
                plate: r.categoryId ? specialtyName(r.categoryId) || '' : '',
                pinned: pinned.has(r.id),
            })),
        });
    }
    const ranked = mostUsed.map(u => ({ id: u.id, title: u.title, plate: opensPlate(u.n), pinned: pinned.has(u.id) }));
    const rankedIds = new Set(mostUsed.map(u => u.id));
    const tail = pins.filter(p => !rankedIds.has(p.id)).map(p => ({ id: p.id, title: p.title, plate: '', pinned: true }));
    if (mostUsed.length > 0)
        shelves.push({ kind: 'used', label: 'Most used', keys: ranked.concat(tail) });
    else if (tail.length > 0)
        shelves.push({ kind: 'used', label: 'Pinned', keys: tail });
    return shelves;
}
