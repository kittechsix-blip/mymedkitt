// Staged courses drawn as stage blocks (k02): a clause typed "A then B", "A, followed by B" or "A -> B" (one arrow), where BOTH
// sides of the joint hold a quantity (a dose, a rate, an interval, a duration), is drawn as flat stage blocks in order. The typed
// joint word stays in the DOM as the visible label between blocks, a written trailing duration ("x7d", "for 5 days", "over 10 min")
// becomes a small tag after its own dose. "then reassess" (no quantity) stays prose. Lines with two or more arrows are j03's.
// Presentation only: existing text nodes, dose plates, dose buttons and links are MOVED, never cloned or rewritten. Every draw is
// rehearsed on a clone first; if textContent would differ by one character the block is left exactly as it was.
// analyzeStages is the pure rule (also used to count over the whole data set).
// Call drawThenStages(card) once the card is fully built (after drawArrowChains). Idempotent.
export const MAX_PIECE = 64;
const SENT = '\u0001'; // stands for an atom that ends a clause (br, block element, anything holding its own joint)
const QTY = /\d+(?:\.\d+)?(?:\s?[-–]\s?\d+(?:\.\d+)?)?\s?(?:mg|mcg|µg|ug|g|gm|units?|U|IU|mL|ml|L|mEq|mmol|mOsm|J|%|mmHg|ng|kg|cc|puffs?|tabs?|mins?|minutes?|h|hr|hrs|hours?|d|days?|wks?|weeks?|months?)\b|\b(?:hourly|daily|nightly|BID|TID|QID|qd|qhs|qAM|once|twice)\b|[x×]\s?\d/i;
const QTY_Q = /\bq\s?\d/; // interval: lowercase q only (Q2/Q6 are scale labels)
const hasQty = (t) => QTY.test(t) || QTY_Q.test(t);
// a dose, rate or interval (a bare duration or a bare weight does not count)
const DOSEQ = /\d+(?:\.\d+)?(?:\s?[-–]\s?\d+(?:\.\d+)?)?\s?(?:mg|mcg|µg|ug|g|gm|units?|U|IU|mL|ml|L|mEq|mmol|mOsm|J|%|mmHg|ng|cc|puffs?|tabs?)\b|\b(?:hourly|daily|nightly|BID|TID|QID|qd|qhs|qAM|once|twice)\b|\/\s?(?:h|hr|min|d|day|dose)\b/i;
const CONC = /\d+(?:\.\d+)?(?:\s?[-–]\s?\d+(?:\.\d+)?)?\s?(?:[µμu]g|ng|mg|mEq|mmol|mOsm|g|U|units?)\s?\/\s?(?:mL|L|dL)\b/gi; // a level, not a dose
const BARE_KG = /\d+(?:\.\d+)?\s?kg\b(?!\s*\/)/gi;
const TIMING = /\bq\s?\d|[x×]\s?\d|\b\d+(?:\.\d+)?(?:\s?[-–]\s?\d+)?\s?(?:mins?|minutes?|h|hr|hrs|hours?|d|days?|wks?|weeks?|months?)\b|\b(?:hourly|daily|nightly|weekly|BID|TID|QID|once|twice)\b/i;
const DUR = /\s+(?:[x×]\s?\d+(?:\s?[-–]\s?\d+)?\s?(?:min|minutes?|h|hr|hrs|hours?|d|days?|wks?|weeks?|doses?)|for\s+\d+(?:\s?[-–]\s?\d+)?\s?(?:min|minutes?|h|hr|hrs|hours?|d|days?|wks?|weeks?)|over\s+\d+(?:\s?[-–]\s?\d+)?\s?(?:min|minutes?|h|hr|hrs|hours?))$/i;
const SEP_SRC = /(?:,\s*)?(?:\band\s+)?\b(then|followed by)\b,?\s*|\s*(→|->)\s*/gi;
const TERM = /,\s+(?:or|OR|and)\s+|,\s+|\s\(/g; // where a stage ends (last piece) / a new run may begin
const LEAD = /(?:,\s+(?:or|OR|and)\s+|,\s+|:\s+|;\s+|\s[—–]\s)/g; // the first piece starts after the last of these
const BULLET = /^(?:[•·▪◦*]|[-–—]|\d{1,2}[.)])\s+/;
const TRIG = /\bthen\b|followed by|→|->/i;
function clausesOf(S) {
    const cuts = [];
    const re = /\u0001|;|\.(?=\s+[A-Z(\[]|\s*$)|\s[—–]\s/g;
    let m;
    while ((m = re.exec(S)))
        cuts.push([m.index, m.index + m[0].length]);
    const out = [];
    let at = 0;
    for (const [a, b] of cuts) {
        out.push([at, a]);
        at = b;
    }
    out.push([at, S.length]);
    return out.filter(([a, b]) => b > a);
}
const trim = (S, a, b) => {
    while (a < b && /\s/.test(S[a]))
        a++;
    while (b > a && /\s/.test(S[b - 1]))
        b--;
    return [a, b];
};
/** The rule. S = block text. */
export function analyzeStages(S) {
    const runs = [];
    const declined = [];
    let clauses = 0;
    const ranges = [];
    const dashPre = new Map(); // clause start -> the text before a spaced dash that began it
    let pe = -1, ps = 0;
    for (const [cs, ce] of clausesOf(S)) {
        if (pe >= 0 && /^\s[—–]\s$/.test(S.slice(pe, cs)))
            dashPre.set(cs, S.slice(ps, pe));
        pe = ce;
        ps = cs;
        ranges.push([cs, ce]);
        // a staged course inside one pair of brackets "(4-6 g load, then 1-2 g/h)" is its own range; its depth restarts at 0
        let d = 0, st = -1;
        for (let i = cs; i < ce; i++) {
            const c = S[i];
            if (c === '(') {
                if (d === 0)
                    st = i + 1;
                d++;
            }
            else if (c === ')' && d > 0) {
                d--;
                if (d === 0 && st >= 0 && /\bthen\b|followed by|→|->/i.test(S.slice(st, i)))
                    ranges.push([st, i]);
            }
        }
    }
    for (const [cs, ce] of ranges) {
        const C = S.slice(cs, ce);
        if (!/\bthen\b|followed by|→|->/i.test(C))
            continue;
        if ((C.match(/→|->/g) || []).length >= 2)
            continue; // j03's
        clauses++;
        const dp = dashPre.get(cs);
        const depthAt = [];
        let depth = 0;
        for (let i = 0; i < C.length; i++) {
            depthAt[i] = depth;
            const c = C[i];
            if ('([{'.includes(c))
                depth++;
            else if (')]}'.includes(c))
                depth = Math.max(0, depth - 1);
        }
        const seps = [];
        const SEP = new RegExp(SEP_SRC.source, SEP_SRC.flags);
        let m;
        while ((m = SEP.exec(C))) {
            const tok = m[1] || m[2];
            const ti = m.index + m[0].toLowerCase().indexOf(tok.toLowerCase());
            if (depthAt[m.index] !== 0 || depthAt[ti] !== 0)
                continue;
            if (!C.slice(0, m.index).trim())
                continue;
            seps.push({ a: cs + m.index, b: cs + m.index + m[0].length, ta: cs + ti, tb: cs + ti + tok.length, arrow: !!m[2] });
        }
        if (!seps.length) {
            if (!ranges.some(([a, b]) => a > cs && b < ce))
                declined.push('joint-in-brackets');
            continue;
        }
        const pieces = [];
        let prev = cs;
        for (const s of seps) {
            pieces.push([prev, s.a]);
            prev = s.b;
        }
        pieces.push([prev, ce]);
        const dAt = (i) => depthAt[i - cs] || 0;
        const termsIn = (re, a, b) => {
            const o = [];
            const t = S.slice(a, b);
            const r = new RegExp(re.source, re.flags);
            let q;
            while ((q = r.exec(t)))
                if (dAt(a + q.index) === 0)
                    o.push([a + q.index, a + q.index + q[0].length]);
            return o;
        };
        let cur = null;
        const close = () => {
            if (!cur)
                return;
            const r = cur;
            cur = null;
            if (r.pieces.length < 2) {
                declined.push('single');
                return;
            }
            if (r.pieces.some(([a, b]) => b - a > MAX_PIECE || b <= a)) {
                declined.push('long');
                return;
            }
            if (r.bad) {
                declined.push(r.bad);
                return;
            }
            if (r.pieces.some(([a, b]) => /\.\s/.test(S.slice(a, b)))) {
                declined.push('sentence');
                return;
            }
            if (!r.pieces.every(([a, b]) => hasQty(S.slice(a, b)))) {
                declined.push('no-quantity');
                return;
            }
            if (r.seps.some((sp) => sp.arrow)) {
                // an arrow is also a mapping / rule / condition ("if X -> do Y"): only a plain staged dose draws
                const tx = r.pieces.map(([a, b]) => S.slice(a, b));
                if (r.leadRule) {
                    declined.push('arrow-rule');
                    return;
                }
                if (tx.slice(1).some((t) => /^(?:titrate|target|becomes?|goal|aim)\b/i.test(t))) {
                    declined.push('arrow-rule');
                    return;
                }
                if (tx.some((t) => /^(?:If|When|Example|e\.g\.)\b/i.test(t) || /[><≥≤=]/.test(t))) {
                    declined.push('arrow-rule');
                    return;
                }
                if (!hasQty(tx[0].replace(BARE_KG, ' '))) {
                    declined.push('arrow-weight');
                    return;
                }
                if (!tx.slice(1).every((t) => { const u = t.replace(CONC, ' '); return DOSEQ.test(u) || QTY_Q.test(u); })) {
                    declined.push('arrow-no-dose');
                    return;
                }
            }
            r.seps = r.seps.map((sp, i) => ({ ...sp, a: r.pieces[i][1], b: r.pieces[i + 1][0] }));
            r.dur = r.pieces.map(([a, b]) => { const pt = S.slice(a, b); if (/\s(?:or|OR)\s/.test(pt))
                return null; const mm = DUR.exec(pt); return mm && mm.index > 0 ? [a + mm.index, b] : null; });
            runs.push(r);
        };
        let leadQty = !!dp && hasQty(dp), leadRule = false;
        const startPiece = (a, b, atFresh) => {
            let [x, y] = trim(S, a, b);
            const bu = atFresh ? BULLET.exec(S.slice(x, y)) : null;
            if (bu)
                x = trim(S, x + bu[0].length, y)[0];
            const ts = termsIn(LEAD, x, y);
            leadQty = atFresh && !!dp && hasQty(dp);
            leadRule = false;
            if (ts.length) {
                // "A, B, then C" must not draw as "B then C": a stage cut off into the lead text means the line stays as written
                const pre = S.slice(x, ts[ts.length - 1][0]);
                if (hasQty(pre))
                    leadQty = true;
                // "A, 2h after X, then C": a stage list cut at a comma is not one pair
                if (/[,;]\s+$/.test(S.slice(ts[ts.length - 1][0], ts[ts.length - 1][1])) && /^\d/.test(S.slice(ts[ts.length - 1][1], y)))
                    leadQty = true;
                if (/^(?:If|When|Example|e\.g\.)\b/i.test(pre.trim()) || /[><≥≤=]/.test(pre))
                    leadRule = true;
                x = trim(S, ts[ts.length - 1][1], y)[0];
            }
            return [x, y];
        };
        for (let k = 0; k < pieces.length; k++) {
            let [a, b] = pieces[k];
            if (!cur) {
                const p = startPiece(a, b, k === 0);
                if (p[1] <= p[0])
                    continue;
                cur = { pieces: [p], seps: [], dur: [], bad: leadQty ? 'lead-quantity' : undefined, leadRule };
                continue;
            }
            // continuing a run: this piece holds the end of the run if it carries a terminator
            cur.seps.push(seps[k - 1]);
            [a, b] = trim(S, a, b);
            const t = termsIn(TERM, a, b)[0];
            if (t) {
                cur.pieces.push(trim(S, a, t[0]));
                const orTerm = /^,\s+(?:or|OR|and)\s+$/.test(S.slice(t[0], t[1]));
                // the last stage was cut short while its timing, or a further stage, carries on after the cut: leave the line as written
                if (!orTerm) {
                    const tail = S.slice(t[1], ce);
                    if (k < seps.length || /^\d/.test(tail.trim()) || TIMING.test(tail))
                        cur.bad = cur.bad || 'tail';
                }
                close();
                if (orTerm && k < seps.length) {
                    const p = startPiece(t[1], b, false);
                    if (p[1] > p[0])
                        cur = { pieces: [p], seps: [], dur: [], bad: leadQty ? 'lead-quantity' : undefined, leadRule };
                }
            }
            else
                cur.pieces.push([a, b]);
        }
        close();
    }
    // a block holding two arrow runs is a list of rules, not one course
    if (runs.filter((r) => r.seps.some((sp) => sp.arrow)).length >= 2) {
        for (let i = runs.length - 1; i >= 0; i--)
            if (runs[i].seps.some((sp) => sp.arrow)) {
                runs.splice(i, 1);
                declined.push('multi-arrow');
            }
    }
    return { runs, declined, clauses };
}
// ------------------------------------------------------------------ DOM part
const MARK = 'data-k2';
const INLINE = new Set(['A', 'SPAN', 'STRONG', 'EM', 'B', 'I', 'SUP', 'SUB', 'CODE', 'BUTTON', 'ABBR', 'SMALL', 'MARK', 'U']);
const BLOCK_OK = new Set(['P', 'LI', 'TD', 'DIV', 'SPAN', 'STRONG', 'EM', 'B', 'I', 'BLOCKQUOTE', 'DD', 'FIGCAPTION']);
const SKIP = 'button, a, h1, h2, h3, h4, h5, h6, summary, th, input, textarea, select, label, .btn-3d, .decision-card__options, .contextual-toolbar, .consult-flow-header, nav, [role="tab"], [role="button"], .k2-run, .k2-note, .k2-or, .rsi-chain, .answer-plate, .cite-link, .body-inline-link, .dose-calc-link, sup, sub, script, style';
function buildAtoms(block) {
    const atoms = [];
    let S = '';
    for (const node of Array.from(block.childNodes)) {
        if (node.nodeType === Node.TEXT_NODE) {
            const t = node.nodeValue || '';
            atoms.push({ node, kind: 't', start: S.length, end: S.length + t.length });
            S += t;
        }
        else if (node.nodeType === Node.ELEMENT_NODE) {
            const el = node;
            const tc = el.textContent || '';
            const barrier = !INLINE.has(el.tagName) || TRIG.test(tc) || el.matches('.k2-run, .rsi-chain') || !!el.querySelector('p, div, ul, ol, table, br, li');
            if (barrier) {
                atoms.push({ node, kind: 'b', start: S.length, end: S.length + 1 });
                S += SENT;
            }
            else {
                atoms.push({ node, kind: 'o', start: S.length, end: S.length + tc.length });
                S += tc;
            }
        }
    }
    return { atoms, S };
}
const mk = (cls) => { const e = document.createElement('span'); e.className = cls; return e; };
const mkq = (cls, text) => { const e = mk(cls); e.textContent = text; return e; };
function apply(atoms, runs) {
    const cuts = new Set();
    for (const r of runs) {
        r.pieces.forEach(([a, b]) => { cuts.add(a); cuts.add(b); });
        r.seps.forEach((s) => { cuts.add(s.a); cuts.add(s.b); cuts.add(s.ta); cuts.add(s.tb); });
        r.dur.forEach((d) => { if (d)
            cuts.add(d[0]); });
    }
    for (const off of cuts) {
        const a = atoms.find((q) => q.start < off && off < q.end);
        if (a && a.kind !== 't')
            return false;
    }
    for (const off of Array.from(cuts).sort((p, q) => q - p)) {
        const i = atoms.findIndex((q) => q.start < off && off < q.end);
        if (i < 0)
            continue;
        const a = atoms[i];
        const right = a.node.splitText(off - a.start);
        atoms.splice(i, 1, { node: a.node, kind: 't', start: a.start, end: off }, { node: right, kind: 't', start: off, end: a.end });
    }
    for (const r of runs.slice().reverse()) {
        const lo = r.pieces[0][0], hi = r.pieces[r.pieces.length - 1][1];
        const nodes = atoms.filter((q) => q.start >= lo && q.end <= hi && q.end > q.start);
        if (!nodes.length || nodes[0].start !== lo || nodes[nodes.length - 1].end !== hi)
            return false;
        const wrap = mk('k2-run k2-run--h');
        wrap.dataset.k2Stages = String(r.pieces.length);
        nodes[0].node.parentNode.insertBefore(wrap, nodes[0].node);
        const cells = r.pieces.map((_, i) => { const c = mk('k2-cell'); c.dataset.k2I = String(Math.min(i + 1, 4)); const b = mk('k2-body'); c._b = b; c.append(b); return c; });
        const seps = r.seps.map(() => mk('k2-sep'));
        cells.forEach((c, i) => { wrap.append(c); if (seps[i])
            wrap.append(seps[i]); });
        const durEls = new Array(cells.length).fill(null);
        for (const q of nodes) {
            const pi = r.pieces.findIndex(([a, b]) => q.start >= a && q.end <= b);
            if (pi >= 0) {
                const d = r.dur[pi];
                if (d && q.start >= d[0]) {
                    if (!durEls[pi]) {
                        durEls[pi] = mk('k2-dur');
                        cells[pi].append(durEls[pi]);
                    }
                    durEls[pi].append(q.node);
                }
                else
                    cells[pi]._b.append(q.node);
                continue;
            }
            const si = r.seps.findIndex((s) => q.start >= s.a && q.end <= s.b);
            if (si < 0)
                return false;
            const s = r.seps[si], el = seps[si];
            const isTok = q.start >= s.ta && q.end <= s.tb;
            const last = el.lastElementChild;
            const want = isTok ? 'k2-join' : 'k2-sr';
            let tgt = last && last.className === want ? last : null;
            if (!tgt) {
                tgt = mk(want);
                el.append(tgt);
            }
            tgt.append(q.node);
        }
        // joiner punctuation is hidden from screen readers; whitespace-only spacers keep the spaces around the joint word
        wrap.querySelectorAll('.k2-sr').forEach((e) => { if ((e.textContent || '').trim())
            e.setAttribute('aria-hidden', 'true'); });
        if ((wrap.textContent || '').length !== hi - lo)
            return false;
    }
    return true;
}
// Leftovers around the runs. Everything stays in the DOM in source order; only presentation changes: text between two runs
// ", or" becomes a quiet centred divider, any other leftover a note line; text after the last run a note line with a leading
// ; or , hidden visually. A lead that ends in a word or an open bracket cannot be drawn cleanly: the block is left as today.
function noteFrom(nodes, parent, before) {
    const note = mk('k2-note');
    parent.insertBefore(note, before);
    nodes.forEach((n) => note.append(n));
    const f = note.firstChild;
    if (f && f.nodeType === 3) {
        const m = /^\s*[;,]\s*/.exec(f.nodeValue || '');
        if (m && (f.nodeValue || '').length > m[0].length) {
            const q = mkq('k2-q', m[0]);
            q.setAttribute('aria-hidden', 'true');
            f.nodeValue = (f.nodeValue || '').slice(m[0].length);
            note.insertBefore(q, f);
        }
    }
}
function tidy(block) {
    const runs = Array.from(block.children).filter((c) => c.classList.contains('k2-run'));
    if (!runs.length)
        return false;
    const kids = Array.from(block.childNodes);
    const lead = kids.slice(0, kids.indexOf(runs[0])).filter((n) => !(n.nodeType === 1 && n.classList.contains('chap-mk')));
    const leadText = lead.map((n) => n.textContent).join('').replace(/^\s*(?:[•·▪◦*]|[-–—]|\d{1,2}[.)])\s+/, '').trim();
    if (leadText && !/[:,.;—–-]$/.test(leadText))
        return false;
    if ((leadText.match(/\(/g) || []).length > (leadText.match(/\)/g) || []).length)
        return false;
    for (let i = 0; i + 1 < runs.length; i++) {
        const between = [];
        for (let n = runs[i].nextSibling; n && n !== runs[i + 1]; n = n.nextSibling)
            between.push(n);
        if (!between.length)
            continue;
        const t = between.map((n) => n.textContent).join('');
        const m = /^(\s*[,;.]?\s*)(or|OR|and|AND)?(\s*[,;.]?\s*)$/.exec(t);
        if (m && between.every((n) => n.nodeType === 3)) {
            const d = mk('k2-or');
            runs[i].parentNode.insertBefore(d, between[0]);
            if (m[1]) {
                const q = mkq('k2-q', m[1]);
                q.setAttribute('aria-hidden', 'true');
                d.append(q);
            }
            if (m[2])
                d.append(mkq('k2-ow', m[2]));
            if (m[3]) {
                const q = mkq('k2-q', m[3]);
                q.setAttribute('aria-hidden', 'true');
                d.append(q);
            }
            between.forEach((n) => n.remove());
        }
        else
            noteFrom(between, runs[i].parentNode, runs[i + 1]);
    }
    const last = runs[runs.length - 1];
    const tail = [];
    for (let n = last.nextSibling; n; n = n.nextSibling)
        tail.push(n);
    if (tail.length && tail.map((n) => n.textContent).join('').trim())
        noteFrom(tail, last.parentNode, null);
    return true;
}
/** true when the block was drawn; false when nothing changed. */
function processBlock(block, stats) {
    if (block.hasAttribute(MARK))
        return false;
    const { atoms, S } = buildAtoms(block);
    if (!TRIG.test(S))
        return false;
    const res = analyzeStages(S);
    if (!res.clauses)
        return false;
    if (!res.runs.length) {
        stats.declined++;
        return false;
    }
    // dry run on a copy: the visible text must stay identical or nothing changes
    const copy = block.cloneNode(true);
    const ca = buildAtoms(copy);
    let ok = false;
    try {
        ok = ca.S === S && apply(ca.atoms, res.runs) && tidy(copy) && copy.textContent === block.textContent;
    }
    catch {
        ok = false;
    }
    if (!ok) {
        stats.declined++;
        return false;
    }
    const kids = Array.from(block.childNodes); // the original nodes, put back as they were if the real apply fails
    const vals = kids.map((k) => (k.nodeType === Node.TEXT_NODE ? k.nodeValue || '' : null));
    const before = block.textContent;
    try {
        ok = apply(atoms, res.runs) && tidy(block) && block.textContent === before;
    }
    catch {
        ok = false;
    }
    if (!ok) {
        // elements by identity (handlers survive), text nodes recreated from their saved values
        block.replaceChildren(...kids.map((k, i) => (vals[i] === null ? k : document.createTextNode(vals[i]))));
        stats.error++;
        return false;
    }
    stats.fired++;
    stats.runs += res.runs.length;
    block.setAttribute(MARK, 'fired');
    return true;
}
// One row if every block fits on one line at this width (measured), then one row with a duration dropped under its own dose,
// otherwise the stages stack. Text is never clamped. Runs in one line of text share a layout.
function layout(run) {
    run.classList.remove('k2-run--v', 'k2-run--d');
    run.classList.add('k2-run--h');
    if (!run.getClientRects().length)
        return;
    if (run.scrollWidth <= run.clientWidth + 1)
        return;
    run.classList.add('k2-run--d');
    if (run.scrollWidth <= run.clientWidth + 1)
        return;
    run.classList.remove('k2-run--h', 'k2-run--d');
    run.classList.add('k2-run--v');
}
function layoutGroup(runs) {
    runs.forEach(layout);
    if (runs.some((r) => r.classList.contains('k2-run--v')))
        runs.forEach((r) => { r.classList.remove('k2-run--h', 'k2-run--d'); r.classList.add('k2-run--v'); });
}
function groupsIn(root) {
    const m = new Map();
    root.querySelectorAll('.k2-run').forEach((r) => { const k = r.parentElement; m.set(k, (m.get(k) || []).concat(r)); });
    return Array.from(m.values());
}
const relayoutAll = () => { groupsIn(document).forEach(layoutGroup); };
let installed = false;
function install() {
    if (installed || typeof window === 'undefined')
        return;
    installed = true;
    let t = 0;
    window.addEventListener('resize', () => { clearTimeout(t); t = window.setTimeout(relayoutAll, 120); });
    // a run inside a closed More Details has no box until it opens
    document.addEventListener('toggle', (e) => {
        const el = e.target;
        if (el && el.querySelector && el.querySelector('.k2-run'))
            relayoutAll();
    }, true);
    if (document.fonts && document.fonts.ready)
        document.fonts.ready.then(relayoutAll).catch(() => { });
}
// measure on the next frame; try again a few frames later if the card is not attached yet (hidden runs wait for the toggle handler)
function measureLater(card, tries = 0) {
    requestAnimationFrame(() => {
        if (!card.isConnected) {
            if (tries < 60)
                measureLater(card, tries + 1);
            return;
        }
        groupsIn(card).forEach(layoutGroup);
    });
}
/** Draw every staged course inside card. Idempotent. Returns counts (for tests and the corpus check). */
export function drawThenStages(card) {
    const stats = { fired: 0, declined: 0, error: 0, runs: 0 };
    if (!card.textContent || !TRIG.test(card.textContent))
        return stats;
    install();
    const blocks = new Set();
    const w = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
        const n = w.currentNode;
        if (!TRIG.test(n.nodeValue || ''))
            continue;
        const p = n.parentElement;
        if (!p || !BLOCK_OK.has(p.tagName) || p.closest(SKIP))
            continue;
        blocks.add(p);
    }
    for (const b of blocks)
        processBlock(b, stats);
    if (stats.fired) {
        groupsIn(card).forEach(layoutGroup);
        measureLater(card);
    }
    return stats;
}
