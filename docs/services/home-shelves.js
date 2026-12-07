// myMedKitt — Home shelf model (no DOM): Recent, then Most used / Pinned, as ordered lists of keys.
export const MAX_RECENT_KEYS = 6;
/** Sanitise whatever storage held: an array of entries with string id and title, newest first, max 6. */
export function parseRecents(raw) {
    if (!Array.isArray(raw))
        return [];
    return raw
        .filter((e) => !!e && typeof e.id === 'string' && typeof e.title === 'string')
        .slice(0, MAX_RECENT_KEYS);
}
export function buildShelves(recents, pins, mostUsed) {
    const pinned = new Set(pins.map(p => p.id));
    const shelves = [];
    if (recents.length > 0) {
        shelves.push({ keys: recents.map(r => ({ id: r.id, title: r.title, pinned: pinned.has(r.id) })) });
    }
    const ranked = mostUsed.map(u => ({ id: u.id, title: u.title, pinned: pinned.has(u.id) }));
    const rankedIds = new Set(mostUsed.map(u => u.id));
    const tail = pins.filter(p => !rankedIds.has(p.id)).map(p => ({ id: p.id, title: p.title, pinned: true }));
    if (ranked.length + tail.length > 0)
        shelves.push({ keys: ranked.concat(tail) });
    return shelves;
}
export const CONSULT_KEYS_SHOWN = 6;
/** Flatten the shelves in order, fold duplicates by consult id (pinned if any copy is), then pinned first, the rest in shelf order. */
export function consultKeys(shelves) {
    const seen = new Map();
    for (const shelf of shelves) {
        for (const k of shelf.keys) {
            if (typeof k.title !== 'string' || !k.title.trim())
                continue;
            const prev = seen.get(k.id);
            if (prev)
                prev.pinned = prev.pinned || k.pinned;
            else
                seen.set(k.id, { id: k.id, title: k.title, pinned: k.pinned });
        }
    }
    const all = [...seen.values()];
    return all.filter(k => k.pinned).concat(all.filter(k => !k.pinned));
}
