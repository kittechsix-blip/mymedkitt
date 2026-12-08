// Class ladders as labelled rows (r01): a classification typed as one run-on line ("Type I: ...; Type II: ...; Type III: ...") is
// drawn as one row per class, the label in a small flat plate at the left and its own words at the right, same order, same words.
// Presentation only: the card's own nodes (text, dose plates, links) are MOVED into row wrappers, never cloned into the live tree,
// never retyped. Every draw is rehearsed on a clone first; if textContent would differ by one character, or a cut would land
// inside an element (a link, a dose plate), the line is left exactly as the app drew it. Shipped renderers win: a line another
// renderer already drew (answer lines, scales, chains, stage blocks, lanes, tables, lists, steps) is declined.
// splitLadder is the pure rule (no DOM). Call drawClassLadders(card) once the card is fully built (after drawDispositionLanes). Idempotent.
export const WORDS = 'Category|Grade|Stage|Type|Class|Phase|Zone|Level|Tier|Group';
const ID = '(?:[IVX]{1,4}|[A-E]|\\d{1,2}[a-c]?)';
// the label: word + id (or a range of ids) glued to its colon or equals sign, then a space and the first word of its own text.
// An optional short parenthesis between the id and its colon ("Type A (ascending) =").
const LABEL = new RegExp(`^(${WORDS})s?\\s+(${ID}(?:\\s?[-–]\\s?${ID})?)(\\s*\\([^()\\[\\]]{1,40}\\))?\\s*([:=])(?=\\s+\\S)`);
// a bare roman numeral as the whole label ("I = urgent; IIa = ...; III = ..."): only with 3+ rows
const BARE = /^([IVX]{1,4}[a-c]?)\s*([:=])(?=\s+\S)/;
const LEAD = /^([^:=;.()[\]]{3,40}:)\s+(?=(?:(?:Category|Grade|Stage|Type|Class|Phase|Zone|Level|Tier|Group)s?\s|[IVX]{1,4}[a-c]?\s*[:=]))/;
export const MAX_TAILS = 2;
export const MAX_PLATE_Q = 14;
// where a new segment may start: after ';' + space, or after '.' + space when a label follows; never inside ( ) [ ] { }
function bounds(T) {
    const cut = [];
    let depth = 0;
    for (let i = 0; i < T.length; i++) {
        const c = T[i];
        if ('([{'.includes(c))
            depth++;
        else if (')]}'.includes(c))
            depth = Math.max(0, depth - 1);
        if (depth)
            continue;
        if ((c === ';' || c === '.') && T[i + 1] === ' ') {
            let j = i + 1;
            while (T[j] === ' ')
                j++;
            if (j >= T.length)
                continue;
            if (c === '.' && !(LABEL.test(T.slice(j))))
                continue;
            if (c === '.' && /\d/.test(T[i - 1] || '') && /\d/.test(T[i + 1] || ''))
                continue;
            cut.push(j);
        }
    }
    return cut;
}
export function splitLadder(text) {
    const T = text ?? '';
    if (!T || /\n/.test(T))
        return { ok: false, reason: 'multi-line' };
    if (/→|->/.test(T))
        return { ok: false, reason: 'arrow' };
    const starts = [0, ...bounds(T)];
    const seg = starts.map((s, i) => [s, i + 1 < starts.length ? starts[i + 1] : T.length]);
    let lead = null;
    const m0 = LEAD.exec(T);
    if (m0)
        lead = { a: 0, b: m0[0].length };
    const rows = [], tails = [];
    let sawTail = false, word = null;
    const ids = new Set();
    for (let k = 0; k < seg.length; k++) {
        let [a, b] = seg[k];
        if (k === 0 && lead)
            a = lead.b;
        if (lead && k === 0 && a >= b)
            continue;
        const sl = T.slice(a, b);
        let mm = LABEL.exec(sl);
        let bare = false;
        if (!mm) {
            const bm = BARE.exec(sl);
            if (bm) {
                mm = [bm[0], '', bm[1], undefined, bm[2]];
                bare = true;
            }
        }
        if (mm) {
            if (sawTail)
                return { ok: false, reason: 'label-after-tail' };
            const fam = bare ? '(bare)' : mm[1];
            if (word && fam !== word)
                return { ok: false, reason: 'mixed-label-words' };
            word = fam;
            const id = mm[2], whole = mm[0];
            const key = id.replace(/\s/g, '');
            if (ids.has(key))
                return { ok: false, reason: 'repeated-id' };
            ids.add(key);
            // plate = word + id, plus its colon/equals when that follows the id directly. A short parenthesis ("(ascending)") rides in the plate
            // on a second line with the colon; a long one ("(pH <7.2, loculated, positive culture)") opens the words instead.
            const idEnd = whole.indexOf(id, mm[1].length) + id.length;
            const shortQ = !!mm[3] && mm[3].trim().length <= MAX_PLATE_Q;
            rows.push({ a, b, la: a, lb: a + (mm[3] && !shortQ ? idEnd : whole.length), qa: shortQ ? a + idEnd : -1 });
        }
        else {
            if (!rows.length)
                return { ok: false, reason: 'no-leading-label' };
            sawTail = true;
            tails.push({ a, b });
        }
    }
    if (rows.length < 2)
        return { ok: false, reason: 'under-2-labels' };
    if (word === '(bare)' && rows.length < 3)
        return { ok: false, reason: 'bare-under-3' };
    if (tails.length > MAX_TAILS)
        return { ok: false, reason: 'too-many-tails' };
    if (lead)
        lead = { a: 0, b: lead.b };
    return { ok: true, lead, rows, tails };
}
// ---------------------------------------------------------------- DOM
// Class names the shipped renderers emit (answer-lines, cut-scale, arrow-chains, then-stages, disposition-lanes, card-typeset, pipe tables).
const DRAWN = [
    '.answer-line', '.rsi-scale', '.rsi-seg', '.rsi-has-scale', '.rsi-rung', '.rsi-chain', '.rsi-ch__step', '.rsi-ch__chip', '.rsi-ch__arrow',
    '.k2-run', '.k2-cell', '.k2-note', '.k2-or', '.r03', '.r03-lane', '.pipe-table',
    'table', 'ol', 'ul', '[data-step]', '.chap-kv', '.chap-h', '.chap-h2', '.chap-li', '.r01',
].join(', ');
const BLOCK = 'input, textarea, select';
const TARGETS = '.card-answer, .result-recommendation > p';
// map the element's child nodes to [start,end) offsets of its textContent
const spans = (el) => { let o = 0; return [...el.childNodes].map((n) => { const s = o; o += (n.textContent ?? '').length; return { n, s, e: o }; }); };
// make `off` a boundary between two child nodes; false when it falls inside an element
function cutAt(el, off) {
    for (const { n, s, e } of spans(el)) {
        if (off <= s || off >= e)
            continue;
        if (n.nodeType !== 3)
            return false;
        n.splitText(off - s);
        return true;
    }
    return true;
}
const mk = (cls, tag = 'span') => { const x = document.createElement(tag); x.className = cls; return x; };
function draw(el, res, T) {
    const cuts = new Set();
    if (res.lead)
        cuts.add(res.lead.b);
    for (const r of res.rows) {
        cuts.add(r.a);
        cuts.add(r.b);
        cuts.add(r.lb);
        if (r.qa >= 0)
            cuts.add(r.qa);
        if (/[:=]/.test(T[r.lb - 1]))
            cuts.add(r.lb - 1);
        const t = T.slice(r.a, r.b).trimEnd();
        if (t.endsWith(';')) {
            cuts.add(r.a + t.length - 1);
            cuts.add(r.a + t.length);
        }
    }
    for (const t of res.tails) {
        cuts.add(t.a);
        cuts.add(t.b);
    }
    for (const c of [...cuts].filter((x) => x > 0 && x < T.length).sort((x, y) => y - x))
        if (!cutAt(el, c))
            return false;
    const S = spans(el); // offsets fixed once, before anything moves
    if (S.some((x) => x.e === x.s && x.n.nodeType !== 3))
        return false;
    const root = mk('r01');
    const put = (box, a, b) => { for (const x of S)
        if (x.e > x.s && x.s >= a && x.e <= b)
            box.append(x.n); return box; };
    const pieces = [];
    if (res.lead)
        pieces.push(put(mk('r01-lead'), 0, res.lead.b));
    for (const r of res.rows) {
        const row = mk('r01-row'), plate = mk('r01-plate'), words = mk('r01-words');
        const dOff = /[:=]/.test(T[r.lb - 1]) ? r.lb - 1 : -1;
        if (r.qa >= 0) { // "Type A" over "(ascending) =" in one plate
            put(plate.appendChild(mk('r01-id')), r.la, r.qa);
            const q = plate.appendChild(mk('r01-q'));
            put(q, r.qa, dOff);
            put(q.appendChild(mk('r01-d')), dOff, r.lb);
        }
        else {
            put(plate, r.la, dOff >= 0 ? dOff : r.lb);
            if (dOff >= 0)
                put(plate.appendChild(mk('r01-d')), dOff, r.lb);
        }
        const t = T.slice(r.a, r.b).trimEnd();
        const semi = t.endsWith(';') ? r.a + t.length - 1 : -1;
        put(words, r.lb, semi >= 0 ? semi : r.b);
        if (semi >= 0) {
            put(words.appendChild(mk('r01-sep')), semi, semi + 1);
            put(words, semi + 1, r.b);
        }
        row.append(plate, words);
        pieces.push(row);
    }
    for (const t of res.tails) {
        const row = mk('r01-row r01-row--tail');
        row.append(put(mk('r01-words'), t.a, t.b));
        pieces.push(row);
    }
    for (const n of [...el.childNodes]) {
        if (n.nodeType === 3 && !n.textContent)
            n.remove();
    }
    if (el.childNodes.length)
        return false; // something was left outside every piece: never drop it
    root.append(...pieces);
    // a number range never breaks across lines at its hyphen ("75-" / "100%"): wrap it, text unchanged
    for (const w of root.querySelectorAll('.r01-words'))
        for (const n of [...w.childNodes]) {
            if (n.nodeType !== 3)
                continue;
            const re = /\d+(?:\.\d+)?[-–]\d+(?:\.\d+)?%?/g;
            let m, at = n, base = 0;
            const whole = n.textContent ?? '';
            while ((m = re.exec(whole))) {
                const mid = at.splitText(m.index - base);
                const rest = mid.splitText(m[0].length);
                const nb = mk('r01-nb');
                mid.replaceWith(nb);
                nb.append(mid);
                at = rest;
                base = m.index + m[0].length;
            }
        }
    el.append(root);
    el.dataset.r01 = String(res.rows.length);
    return true;
}
// Two layouts, same size text: label column + words, or the plate inline at the start of its row. Keep whichever makes the slab
// shorter. Needs the card in the DOM to measure; if it never gets there, the column layout stays.
function fit(el) {
    const root = el.querySelector(':scope > .r01');
    if (!root)
        return;
    root.classList.remove('r01--inline');
    const h1 = el.getBoundingClientRect().height;
    if (!h1)
        return;
    root.classList.add('r01--inline');
    if (el.getBoundingClientRect().height >= h1)
        root.classList.remove('r01--inline');
}
function fitWhenAttached(el, tries = 30) {
    if (typeof requestAnimationFrame !== 'function')
        return;
    requestAnimationFrame(() => {
        try {
            if (el.isConnected)
                fit(el);
            else if (tries > 0)
                fitWhenAttached(el, tries - 1);
        }
        catch { /* column layout stays */ }
    });
}
// Test hook only: lets a test force a failure inside the live draw. Never set in production.
export const faultInjection = { mode: null };
function consider(el) {
    if (el.dataset.r01 !== undefined)
        return;
    el.dataset.r01 = 'no'; // decided
    if (el.matches(DRAWN) || el.querySelector(DRAWN) || el.querySelector(BLOCK))
        return;
    const T = el.textContent ?? '';
    const res = splitLadder(T);
    if (!res.ok)
        return;
    let snapshot = null;
    try {
        const clone = el.cloneNode(true);
        delete clone.dataset.r01;
        if (!draw(clone, res, T) || clone.textContent !== T)
            return; // rehearsal
        snapshot = el.cloneNode(true); // taken before the live draw: the only thing a failure restores from
        delete el.dataset.r01;
        const f = faultInjection.mode;
        if (f === 'throw') {
            el.firstChild?.remove();
            throw new Error('fault');
        }
        let ok = draw(el, res, T);
        if (f === 'false')
            ok = false;
        if (f === 'mismatch') {
            el.append('x');
        }
        if (ok && el.textContent === T) {
            fitWhenAttached(el);
            return;
        }
        throw new Error('restore');
    }
    catch {
        // Restore from the snapshot, never from the nodes the draw moved or split.
        try {
            if (snapshot) {
                el.replaceChildren(...[...snapshot.childNodes]);
            }
        }
        catch { /* nothing more to try */ }
        el.dataset.r01 = 'no';
    }
}
export function drawClassLadders(card) {
    card.querySelectorAll(TARGETS).forEach(consider);
}
