/**
 * Indication keys (drug window): pure, DOM-free matching of an Indications entry to the ONE dose card
 * it names. A key exists only when the match is unique in both directions; anything unsure is -1.
 */
const STOP = new Set(['a', 'an', 'the', 'of']);
/** Words, numbers (decimals kept) and comparison signs, so "age <5" never equals "age >5". */
export function indicationTokens(s) {
    return (s.toLowerCase().match(/[a-z0-9]+(?:\.[0-9]+)?|[<>≥≤=+%]/g) || []).filter((t) => !STOP.has(t));
}
/** 3 = same word set, 2 = one is a strict subset of the other, 0 = no relation. */
function tier(a, b) {
    if (!a.length || !b.length)
        return 0;
    const A = new Set(a);
    const B = new Set(b);
    const aInB = a.every((t) => B.has(t));
    const bInA = b.every((t) => A.has(t));
    if (aInB && bInA)
        return 3;
    if (aInB || bInA)
        return 2;
    return 0;
}
/** For each x: the index of its single best relation in `other`, -1 for none, -2 for a tie. */
function bestOf(arr, other) {
    return arr.map((x) => {
        const ts = other.map((y) => tier(x, y));
        const m = Math.max(0, ...ts);
        if (m === 0)
            return -1;
        const hit = ts.map((t, k) => (t === m ? k : -1)).filter((k) => k >= 0);
        return hit.length === 1 ? hit[0] : -2;
    });
}
/** indications[i] -> dose card index, or -1 when there is no confident, unique, two-way match. */
export function matchIndicationKeys(indications, headings) {
    const I = indications.map(indicationTokens);
    const H = headings.map(indicationTokens);
    const iBest = bestOf(I, H);
    const hBest = bestOf(H, I);
    return iBest.map((c, i) => (c >= 0 && hBest[c] === i ? c : -1));
}
/** A long indication takes the full row of the two-column panel. */
export function isWideIndication(text) {
    return text.length > 40;
}
/** Full-row flags: long items; also a lone short item in front of a long one, or at the end (no holes). */
export function wideFlags(texts) {
    const flags = texts.map(() => false);
    let col = 0;
    let pending = -1;
    texts.forEach((t, i) => {
        if (isWideIndication(t)) {
            if (col === 1 && pending >= 0)
                flags[pending] = true;
            flags[i] = true;
            col = 0;
            pending = -1;
        }
        else if (col === 0) {
            col = 1;
            pending = i;
        }
        else {
            col = 0;
            pending = -1;
        }
    });
    if (col === 1 && pending >= 0)
        flags[pending] = true;
    return flags;
}
