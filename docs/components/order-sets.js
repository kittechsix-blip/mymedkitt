// Order sets drawn as an order list (r02): a main point written "Lead-in: order, order, order, order ..." (4+ items) is drawn as a bold
// sans head line over one flat, sunken tile per order, same words, same order. Presentation only: the card's own nodes are MOVED into the
// pieces (never cloned, so dose-calc buttons keep their listeners); the separator text (the gap after the colon and each ", ") stays in
// the DOM inside visually hidden .r02-sep spans so textContent is byte-identical. If it ever differs the original children are restored
// and the slab is left exactly as the app drew it. Shipped passes win: a slab another renderer (answer lines, scales, chains, stages,
// lanes r03, ladders r01) already drew is declined. splitOrders is the pure rule (no DOM). Call drawOrderSets(card) at the end of the
// card render, after drawClassLadders. Idempotent.
const words = (s) => (s.trim().match(/\S+/g) || []).length;
export const MIN_ITEMS = 4;
export const MAX_ITEM_WORDS = 12;
// the lead-in must name orders or actions to take; criteria lists ("Red flags:", "Admit:", "Mimics:", differentials) are not order sets
export const ORDER_LEAD = /\b(?:labs?|workup|work-up|orders?|obtain|stabili[sz]ation|resus|resuscitation|set-?up|sequence|sequential|parallel|checklist|protocol|bundle|steps|actions?|treatment|first-line|management|rescue|immediate|post-(?:rosc|intubation|tpa|irrigation)|pre-cannulation|discharge|icu|hour-1)\b/i;
export const NOT_ORDERS = /\b(?:if|criteria|guides|pages|follows|covers|etiology|exhaustion|intensity|summary|irrigation|focus)\b/i;
export function splitOrders(text) {
    const T = text ?? '';
    if (!T.includes(':'))
        return { ok: false, reason: 'no-lead-in' };
    if (/\n/.test(T))
        return { ok: false, reason: 'multi-line' };
    const m = /^([^:]+?):\s+(.+)$/s.exec(T);
    if (!m)
        return { ok: false, reason: 'no-lead-in' };
    const lead = m[1], rest = m[2];
    if (/,/.test(lead) || words(lead) > 9 || /[.;!?]/.test(lead))
        return { ok: false, reason: 'lead-in-not-a-head' };
    if (!ORDER_LEAD.test(lead) || NOT_ORDERS.test(lead) || words(lead) > 6)
        return { ok: false, reason: 'not-an-order-lead-in' };
    if (/\s[—–-]\s|=|->/.test(rest))
        return { ok: false, reason: 'dash-or-equals' };
    if (/[()[\]{}]/.test(rest))
        return { ok: false, reason: 'brackets' };
    if (/\d\s*,\s*\d/.test(rest))
        return { ok: false, reason: 'digit-comma' };
    if (/\b(?:or|and\/or)\b/i.test(rest))
        return { ok: false, reason: 'or' };
    if (/:/.test(rest))
        return { ok: false, reason: 'second-colon' };
    if (/;/.test(rest) || /[.!?]\s+\S/.test(rest))
        return { ok: false, reason: 'several-sentences' };
    if (/\b(?:if|unless|except|then|but|only|when|until|after)\b/i.test(rest))
        return { ok: false, reason: 'logic-word' };
    const items = rest.split(/,\s+/);
    if (items.length < MIN_ITEMS)
        return { ok: false, reason: 'under-4-items' };
    if (items.some((i) => !i.trim()))
        return { ok: false, reason: 'empty-item' };
    if (items.some((i) => words(i) > MAX_ITEM_WORDS))
        return { ok: false, reason: 'long-item' };
    if (items.some((i) => /\b(?:avoid|do not|don't|no|not|hold|withhold|stop|discontinue|never|without|contraindicated)\b|\bd\/c\b/i.test(i)))
        return { ok: false, reason: 'prohibition-item' };
    if (items.some((i) => /^(?:and|with|plus)\s/i.test(i)))
        return { ok: false, reason: 'and-item' };
    return { ok: true, lead, items };
}
// ---------------------------------------------------------------- DOM
const OK_CHILD = '.answer-plate, button.dose-calc-link, a, .cite-link, .body-inline-link';
const SHORT = 8, MEDIUM = 12; // characters: span 2 of 6, span 3 of 6, else the whole row
const PRIOR = '.r01, .r01-row, .r01-plate, .r03, .r03-lane, .r02-orders, .r02-grid, .answer-line, .rsi-chain, .rsi-scale, .rsi-seg, .rsi-ch__chip, .k2-run, .k2-cell, .pipe-table';
const SEL = '.decision-card--answer-first > .card-summary.card-answer';
function pieces(T, items) {
    const segs = [];
    const colon = T.indexOf(':') + 1;
    segs.push({ k: 'head', a: 0, b: colon });
    let p = colon;
    while (/\s/.test(T[p]))
        p++;
    segs.push({ k: 'sep', a: colon, b: p });
    items.forEach((it, i) => {
        segs.push({ k: 'item', a: p, b: p + it.length });
        p += it.length;
        if (i < items.length - 1) {
            segs.push({ k: 'sep', a: p, b: p + 2 });
            p += 2;
        }
    });
    return { segs, end: p };
}
function build(el, T, items) {
    const kids = Array.from(el.childNodes);
    const { segs, end } = pieces(T, items);
    if (end !== T.length)
        return null;
    const nodes = segs.map((s) => {
        const n = document.createElement('span');
        n.className = s.k === 'head' ? 'r02-head' : s.k === 'sep' ? 'r02-sep' : 'r02-item';
        return n;
    });
    let pos = 0;
    for (const k of kids) {
        const len = (k.textContent ?? '').length;
        const ks = pos, ke = pos + len;
        pos = ke;
        if (!len) {
            if (k.nodeType === 1)
                return null;
            continue;
        }
        if (k.nodeType === 3) {
            segs.forEach((s, si) => {
                const a = Math.max(s.a, ks), b = Math.min(s.b, ke);
                if (b > a)
                    nodes[si].append((k.nodeValue ?? '').slice(a - ks, b - ks));
            });
        }
        else {
            const si = segs.findIndex((s) => ks >= s.a && ks < s.b);
            if (si < 0 || ke > segs[si].b || segs[si].k === 'sep')
                return null; // an element may not straddle a cut or sit in a separator
            nodes[si].append(k);
        }
    }
    return { nodes, segs };
}
// row packing in source order; an unfilled row of 2+ tiles stretches its last tile
function spans(items, hasEl, bump = []) {
    const base = items.map((t, i) => (hasEl[i] ? 6 : t.length <= SHORT ? 2 : t.length <= MEDIUM ? 3 : 6));
    const w = base.map((s, i) => Math.max(s, bump[i] || 0));
    const out = [];
    let row = [];
    const close = () => { if (!row.length)
        return; const sum = row.reduce((x, y) => x + y.s, 0); if (sum < 6 && row.length > 1)
        row[row.length - 1].s += 6 - sum; row = []; };
    w.forEach((s, i) => { const sum = row.reduce((x, y) => x + y.s, 0); if (sum + s > 6)
        close(); const o = { i, s }; row.push(o); out.push(o); });
    close();
    return out.map((o) => o.s);
}
function decline(el, why) { el.dataset.r02 = 'declined:' + why; }
function draw(el) {
    if (el.dataset.r02 !== undefined)
        return;
    const parent = el.parentElement;
    if (!parent)
        return;
    const paper = !!parent.querySelector(':scope > .safety-banner');
    // a shipped pass (r01 sets a number when it drew, 'no' when it declined; r03 'fired') or its markup already drew this slab
    if ((el.dataset.r01 !== undefined && el.dataset.r01 !== 'no') || el.dataset.r03 === 'fired' || el.classList.contains('r03-on'))
        return decline(el, 'drawn-by-other-pass');
    if (el.matches(PRIOR) || el.querySelector(PRIOR))
        return decline(el, 'drawn-by-other-pass');
    if (el.classList.contains('card-answer--lines'))
        return decline(el, 'one-action-per-line');
    if (el.querySelector('.rsi-chain, .rsi-scale, .k2-run, .rsi-ch__chip, table, ol, ul, img, br, [data-step]'))
        return decline(el, 'shipped-renderer');
    if (Array.from(el.children).some((c) => !c.matches(OK_CHILD)))
        return decline(el, 'other-element');
    const T = el.textContent ?? '';
    const r = splitOrders(T);
    if (!r.ok)
        return decline(el, r.reason);
    const kids = Array.from(el.childNodes);
    try {
        const built = build(el, T, r.items);
        if (!built) {
            el.replaceChildren(...kids);
            return decline(el, 'cut-inside-element');
        }
        const { nodes, segs } = built;
        const itemIdx = segs.map((s, i) => (s.k === 'item' ? i : -1)).filter((i) => i >= 0);
        const box = document.createElement('span');
        box.className = 'r02-grid';
        el.replaceChildren(nodes[0], nodes[1]);
        nodes.slice(2).forEach((n) => box.append(n));
        el.append(box);
        if (faultInjection.mode === 'throw')
            throw new Error('fault');
        if (faultInjection.mode === 'mismatch')
            el.append('x');
        if ((el.textContent ?? '') !== T) {
            el.replaceChildren(...kids);
            return decline(el, 'text-changed');
        }
        const hasEl = itemIdx.map((si) => !!nodes[si].firstElementChild);
        const lay = (bump) => { spans(r.items, hasEl, bump).forEach((s, j) => { nodes[itemIdx[j]].style.gridColumn = `span ${s}`; }); };
        lay([]);
        // a word must never be cut: if a tile is narrower than its widest word, widen it (2 -> 3 -> 6) and repack.
        // Starts from the base spans each time so tiles shrink back when the slab gets wider.
        let ro = null;
        const fit = () => {
            if (!el.isConnected) {
                ro?.disconnect();
                return;
            }
            try {
                const bump = [];
                lay(bump);
                itemIdx.forEach((si) => nodes[si].classList.remove('r02-break'));
                for (let pass = 0; pass < 3; pass++) {
                    let again = false;
                    itemIdx.forEach((si, j) => { const n = nodes[si]; if (n.scrollWidth > n.clientWidth + 1) {
                        const cur = spans(r.items, hasEl, bump)[j];
                        bump[j] = cur < 3 ? 3 : 6;
                        again = true;
                    } });
                    if (!again)
                        break;
                    lay(bump);
                }
                itemIdx.forEach((si) => { const n = nodes[si]; if (n.scrollWidth > n.clientWidth + 1)
                    n.classList.add('r02-break'); });
            }
            catch { /* leave the tiles as packed */ }
        };
        if (typeof requestAnimationFrame === 'function')
            requestAnimationFrame(fit);
        document.fonts?.ready.then(fit, () => undefined);
        if (typeof ResizeObserver === 'function') {
            let w = -1;
            ro = new ResizeObserver(() => { const cw = el.clientWidth; if (cw !== w) {
                w = cw;
                fit();
            } });
            ro.observe(el);
        }
        el.classList.add('r02-orders');
        if (paper)
            el.classList.add('r02-paper');
        el.dataset.r02 = 'fired';
    }
    catch {
        try {
            el.replaceChildren(...kids);
            el.classList.remove('r02-orders', 'r02-paper');
        }
        catch { /* nothing more to try */ }
        decline(el, 'error');
    }
}
// Test hook only: lets a test force a failure inside the live draw. Never set in production.
export const faultInjection = { mode: null };
export function drawOrderSets(card) {
    const targets = card.matches(SEL) ? [card] : Array.from(card.querySelectorAll(`:scope > .card-summary.card-answer`)).filter((e) => e.parentElement?.classList.contains('decision-card--answer-first'));
    targets.forEach((el) => { try {
        draw(el);
    }
    catch { /* leave the slab as built */ } });
}
