// myMedKitt — "You asked" memory for a Home search landing (pure: no DOM, no storage, no imports of the app).
//
// When Home search opens a consult card, the consult screen shows a slim strip above that card: the question
// as the clinician asked it, and the other results of the same search, one tap from their own cards.
//
// PRIVACY: the typed question may carry patient details. It lives in this module's variables for the current
// page session only. It is never written to localStorage, sessionStorage, IndexedDB, the address, history
// state, analytics, the console or the network, and it is dropped the moment the landing is over. Reload
// forgets it. Nothing in this file reaches for any of those places.
//
// The results are the ones Home search already produced (search() ran once, on Home). Nothing here searches,
// ranks or filters: other matches are those results in the engine's own order, minus the landed card.
/** A landing must happen soon after the tap; a stale note never attaches to a later, unrelated landing. */
export const ASKED_TTL_MS = 15000;
const NODE_ROUTE = /^\/tree\/([A-Za-z0-9_-]+)\/node\/([A-Za-z0-9_.:-]+)$/;
/** The route a consult card opens at. */
export const nodeRoute = (treeId, nodeId) => `/tree/${treeId}/node/${nodeId}`;
let pending = null;
/** Keep only the fields the strip uses (a result object may carry more). */
function slim(r) {
    const out = { type: r.type, label: r.label, sublabel: r.sublabel ?? '', route: r.route };
    if (r.drugId)
        out.drugId = r.drugId;
    if (r.indication)
        out.indication = r.indication;
    if (r.preview)
        out.preview = r.preview;
    if (r.zone)
        out.zone = r.zone;
    return out;
}
/**
 * Home search opened `picked` from `results` for the text `asked`. Only an in-consult card (route
 * /tree/<id>/node/<node>) gets a strip; a drug window, calculator, info page or whole consult does not,
 * so for those nothing is kept at all.
 */
export function noteSearchLanding(asked, results, picked, now) {
    pending = null;
    if (!NODE_ROUTE.test(picked.route) || !asked.trim() || results.length === 0)
        return;
    pending = { asked: asked.trim(), results: results.map(slim), route: picked.route, at: now };
}
/**
 * The context for a consult card that has just opened by a jump, or null. Consumes the note: a second
 * landing on the same card (a reload, a Recent answers row) never shows a question it was not asked for.
 */
export function takeSearchLanding(treeId, nodeId, now) {
    const p = pending;
    pending = null;
    if (!p || now - p.at > ASKED_TTL_MS || now < p.at)
        return null;
    if (p.route !== nodeRoute(treeId, nodeId))
        return null;
    return { asked: p.asked, results: p.results, route: p.route };
}
/** Forget everything (Home drawn again, the landing over). */
export function clearSearchAsked() {
    pending = null;
}
/**
 * The other matches for a landing: the same search's results in the engine's own order, without the card
 * that opened. Drug windows stay (they open their own window); a result that is the landed card by route is dropped.
 */
export function otherMatches(ctx) {
    const seen = new Set();
    const out = [];
    for (const r of ctx.results) {
        if (r.route === ctx.route && r.type !== 'drug')
            continue;
        const key = r.type === 'drug' ? `drug:${r.drugId ?? r.route}:${r.indication ?? ''}` : `${r.type}:${r.route}`;
        if (seen.has(key))
            continue;
        seen.add(key);
        out.push(r);
    }
    return out;
}
