// Arrow chains drawn as a sequence (j03): a clause typed "A → B → C" (2+ arrows, every piece <= 45 characters, no bracket
// open across an arrow) is drawn as one flat run: a quiet inset track when it fits one row (rsi-chain--h), otherwise a
// vertical run on a left rail with the typed arrow turned to point down between steps (rsi-chain--v).
// Presentation only: existing text nodes, dose plates, dose buttons and links are MOVED into spans, never cloned or
// rewritten. Every draw is rehearsed on a clone first; if textContent would differ by one character the block is left
// exactly as it was. analyzeText is the pure rule (also used to count over the whole data set).
// Call drawArrowChains(card) once the card is fully built (after typeset and cut scales). Idempotent.
const ARROW_RE = /→|->/;
export const MAX_SEG = 45;
const SENT = '\u0001'; // stands for an atom that ends a clause (br, block element, anything holding its own arrow)
/** Clause boundaries inside S: ; sentence-end periods, spaced dashes, barrier atoms. Returns [start,end) ranges of clause text. */
function clausesOf(S) {
    const cuts = [];
    const re = /\u0001|;|\.(?=\s+[^a-z\s]|\s*$)|\s[—–]\s/g;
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
const trimRange = (S, a, b) => {
    while (a < b && /\s/.test(S[a]))
        a++;
    while (b > a && /\s/.test(S[b - 1]))
        b--;
    return [a, b];
};
/** The rule. S = block text; plates = [start,end) ranges of lone dose plates inside S. */
export function analyzeText(S, plates = []) {
    const chains = [];
    const declined = [];
    let withArrows = 0;
    for (const [cs, ce] of clausesOf(S)) {
        const C = S.slice(cs, ce);
        const arrows = [];
        const are = /→|->/g;
        let m;
        while ((m = are.exec(C)))
            arrows.push([cs + m.index, cs + m.index + m[0].length]);
        if (arrows.length < 2)
            continue;
        withArrows++;
        // brackets: none open at any arrow, and balanced at the end of the clause
        let depth = 0;
        const depthAt = [];
        for (let i = 0; i < C.length; i++) {
            depthAt[i] = depth;
            const c = C[i];
            if (c === '(' || c === '[' || c === '{')
                depth++;
            else if (c === ')' || c === ']' || c === '}')
                depth = Math.max(0, depth - 1);
        }
        if (depth !== 0 || arrows.some(([x]) => depthAt[x - cs] !== 0)) {
            declined.push('bracket');
            continue;
        }
        // segments
        const segs = [];
        let prev = cs;
        for (const [x, y] of arrows) {
            segs.push(trimRange(S, prev, x));
            prev = y;
        }
        segs.push(trimRange(S, prev, ce));
        if (segs.some(([a, b]) => b <= a)) {
            declined.push('empty');
            continue;
        }
        // words before the chain stay as text: a leading bullet / number, and everything up to the last "label: " in the first piece
        let [a0] = segs[0];
        const b0 = segs[0][1];
        const lead = /^(?:[•·▪◦]|[-–—]|\d{1,2}[.)])\s+/.exec(S.slice(a0, b0));
        if (lead)
            [a0] = trimRange(S, a0 + lead[0].length, b0);
        const first = S.slice(a0, b0);
        const ci = first.lastIndexOf(': ');
        if (ci > 0 && depthAt[a0 - cs + ci] === 0) {
            const [na] = trimRange(S, a0 + ci + 2, b0);
            if (na < b0 && ci > 0)
                a0 = na;
        }
        // "synchronized cardioversion [100J] → [200J] → [360J]": when every later piece is one lone plate and the first ends in one,
        // the words in front of that plate stay as text and the plates are the chain
        const isPlate = ([a, b]) => plates.some(([pa, pb]) => pa === a && pb === b);
        if (segs.slice(1).every(isPlate)) {
            const lp = plates.find(([pa, pb]) => pb === b0 && pa > a0);
            if (lp)
                a0 = lp[0];
        }
        // a list of "if X → do Y, if Z → do W" is not one run: a comma or " · " / " or " inside a middle piece means several runs side by side
        const CUT = /,\s|\s·\s/;
        if (segs.slice(1, -1).some(([a, b]) => CUT.test(S.slice(a, b)) || /\s(?:OR|or)\s/.test(S.slice(a, b)))) {
            declined.push('list');
            continue;
        }
        // words before the chain: the first piece starts after its last top-level ", " ...
        {
            const t = S.slice(a0, b0);
            let ix = -1;
            for (let i = t.length - 2; i > 0; i--)
                if (t[i] === ',' && t[i + 1] === ' ' && depthAt[a0 - cs + i] === 0) {
                    ix = i;
                    break;
                }
            if (ix > 0) {
                const [na] = trimRange(S, a0 + ix + 1, b0);
                if (na < b0)
                    a0 = na;
            }
        }
        // ... and the last piece ends at its first top-level ", " (the rest is the sentence going on)
        const [la] = segs[segs.length - 1];
        let lb = segs[segs.length - 1][1];
        let tailAt = /[;.]/.test(S[ce] || '') ? ce + 1 : 0;
        {
            const t = S.slice(la, lb);
            for (let i = 1; i < t.length - 1; i++)
                if (t[i] === ',' && t[i + 1] === ' ' && depthAt[la - cs + i] === 0) {
                    lb = la + i;
                    tailAt = lb + 1;
                    break;
                }
        }
        segs[segs.length - 1] = [la, lb];
        segs[0] = [a0, b0];
        if (segs.some(([a, b]) => b - a > MAX_SEG)) {
            declined.push('long');
            continue;
        }
        // backstop: a sentence end inside a step means two rules, not one run
        if (segs.some(([a, b]) => /\.\s/.test(S.slice(a, b)))) {
            declined.push('sentence');
            continue;
        }
        chains.push({ segs, arrows, tail: tailAt, prefix: a0 > cs ? S.slice(cs, a0).trim().length > 0 : false });
    }
    return { chains, declined, clausesWithArrows: withArrows };
}
// ------------------------------------------------------------------ DOM part
const MARK = 'data-rsi-j03';
const INLINE = new Set(['A', 'SPAN', 'STRONG', 'EM', 'B', 'I', 'SUP', 'SUB', 'CODE', 'BUTTON', 'ABBR', 'SMALL', 'MARK', 'U']);
const EMPHASIS = new Set(['STRONG', 'EM', 'B', 'I']);
const BLOCK_OK = new Set(['P', 'LI', 'TD', 'DIV', 'SPAN', 'STRONG', 'EM', 'B', 'I', 'BLOCKQUOTE', 'DD', 'FIGCAPTION']);
const SKIP = 'button, a, h1, h2, h3, h4, h5, h6, summary, th, input, textarea, select, label, .btn-3d, .decision-card__options, .contextual-toolbar, .consult-flow-header, nav, [role="tab"], [role="button"], .rsi-chain, .rsi-scale, .rsi-has-scale, [data-rsi-j02], .answer-plate, .cite-link, .body-inline-link, sup, sub, script, style';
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
            const barrier = !INLINE.has(el.tagName) || ARROW_RE.test(el.textContent || '') || !!el.querySelector('p, div, ul, ol, table, br, li');
            if (barrier) {
                atoms.push({ node, kind: 'b', start: S.length, end: S.length + 1 });
                S += SENT;
            }
            else {
                const t = el.textContent || '';
                atoms.push({ node, kind: 'o', start: S.length, end: S.length + t.length });
                S += t;
            }
        }
    }
    return { atoms, S };
}
const plateRanges = (atoms) => atoms.filter((q) => q.kind === 'o' && q.node.classList.contains('answer-plate')).map((q) => [q.start, q.end]);
function apply(atoms, chains) {
    // every cut must fall on an atom edge or inside a text atom
    const cuts = new Set();
    for (const c of chains) {
        c.segs.forEach(([a, b]) => { cuts.add(a); cuts.add(b); });
        c.arrows.forEach(([x, y]) => { cuts.add(x); cuts.add(y); });
        if (c.tail)
            cuts.add(c.tail);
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
    const made = [];
    for (const c of chains.slice().reverse()) {
        const lo = c.segs[0][0];
        const last = c.segs[c.segs.length - 1][1];
        const hi = c.tail || last;
        const nodes = atoms.filter((q) => q.start >= lo && q.end <= hi);
        if (!nodes.length)
            return false;
        const wrap = document.createElement('span');
        wrap.className = 'rsi-chain rsi-chain--h' + (c.prefix ? ' rsi-chain--lead' : '');
        wrap.dataset.rsiSteps = String(c.segs.length);
        nodes[0].node.parentNode.insertBefore(wrap, nodes[0].node);
        made.push(wrap);
        let group = null;
        let chip = null;
        let gi = -1;
        for (const q of nodes) {
            const si = c.segs.findIndex(([a, b]) => q.start >= a && q.end <= b);
            if (si >= 0) {
                if (si !== gi) {
                    gi = si;
                    group = document.createElement('span');
                    group.className = 'rsi-ch__step';
                    chip = document.createElement('span');
                    chip.className = 'rsi-ch__chip';
                    group.append(chip);
                    wrap.append(group);
                }
                chip.append(q.node);
                continue;
            }
            const ai = c.arrows.findIndex(([x, y]) => q.start >= x && q.end <= y);
            if (ai >= 0) {
                if (!group)
                    return false;
                const arr = document.createElement('span');
                arr.className = 'rsi-ch__arrow';
                arr.append(q.node);
                group.append(arr);
                continue;
            }
            // the ; or . that ends the clause stays glued to the last chip so it never starts a row
            if (c.tail && q.start >= last && q.end <= c.tail && group) {
                group.append(q.node);
                continue;
            }
            // whitespace: before an arrow it stays in the step, after an arrow it sits between steps
            const before = gi >= 0 && q.start >= c.segs[gi][1] && q.end <= c.arrows[gi][0];
            (before && group ? group : wrap).append(q.node);
        }
    }
    for (const wrap of made) {
        wrap.querySelectorAll('.rsi-ch__chip').forEach((chip) => {
            const only = chip.children.length === 1 ? chip.children[0] : null;
            if (only && only.classList.contains('answer-plate') && (chip.textContent || '').trim() === (only.textContent || '').trim())
                chip.classList.add('rsi-ch__chip--plate');
        });
    }
    return true;
}
/** true when the block was drawn; false when nothing changed (declined by the rule, or the rehearsal differed). */
function processBlock(block, stats) {
    if (block.hasAttribute(MARK))
        return false;
    const { atoms, S } = buildAtoms(block);
    if (!ARROW_RE.test(S))
        return false;
    // an emphasis run inside a longer sentence is part of that sentence, not a list of steps (span hosts stay allowed)
    if (EMPHASIS.has(block.tagName)) {
        const host = block.parentElement;
        if (!host || (host.textContent || '').trim() !== (block.textContent || '').trim()) {
            stats.declined++;
            return false;
        }
    }
    const res = analyzeText(S, plateRanges(atoms));
    if (!res.clausesWithArrows)
        return false;
    if (!res.chains.length) {
        stats.declined++;
        return false;
    }
    // dry run on a copy: the visible text must stay identical or nothing changes
    const copy = block.cloneNode(true);
    const ca = buildAtoms(copy);
    let ok = false;
    try {
        ok = ca.S === S && apply(ca.atoms, res.chains) && copy.textContent === block.textContent;
    }
    catch {
        ok = false;
    }
    if (ok) {
        const kids = Array.from(block.childNodes); // the original nodes, put back as they were if the real apply fails
        const vals = kids.map((k) => (k.nodeType === Node.TEXT_NODE ? k.nodeValue || '' : null));
        const before = block.textContent;
        try {
            ok = apply(atoms, res.chains) && block.textContent === before;
        }
        catch {
            ok = false;
        }
        if (!ok)
            block.replaceChildren(...kids.map((k, i) => (vals[i] === null ? k : document.createTextNode(vals[i])))); // elements by identity: handlers survive
    }
    if (!ok) {
        stats.error++;
        return false;
    }
    stats.fired++;
    block.setAttribute(MARK, '1');
    return true;
}
// A run that would not fit one row is drawn as a vertical run on a rail instead: one step per row, the typed arrow turned
// to point down between them. Measured, so it follows the screen width; needs the card attached.
function layout(wrap) {
    wrap.classList.remove('rsi-chain--v');
    wrap.classList.add('rsi-chain--h');
    if (!wrap.getClientRects().length)
        return;
    if (wrap.scrollWidth > wrap.clientWidth + 1) {
        wrap.classList.remove('rsi-chain--h');
        wrap.classList.add('rsi-chain--v');
    }
}
const relayoutAll = () => { document.querySelectorAll('.rsi-chain').forEach(layout); };
let installed = false;
function install() {
    if (installed || typeof window === 'undefined')
        return;
    installed = true;
    let t = 0;
    window.addEventListener('resize', () => { clearTimeout(t); t = window.setTimeout(relayoutAll, 120); });
    // a chain inside a closed More Details has no box until it opens
    document.addEventListener('toggle', (e) => {
        const el = e.target;
        if (el && el.querySelector && el.querySelector('.rsi-chain'))
            relayoutAll();
    }, true);
    if (document.fonts && document.fonts.ready)
        document.fonts.ready.then(relayoutAll).catch(() => { });
}
/** measure on the next frame; try again a few frames later if the card is not attached yet or has no box */
function measureLater(wraps, tries = 0) {
    requestAnimationFrame(() => {
        const pending = [];
        for (const w of wraps) {
            if (!w.isConnected || !w.getClientRects().length) {
                pending.push(w);
                continue;
            }
            layout(w);
        }
        if (pending.length && tries < 60)
            measureLater(pending, tries + 1);
    });
}
/** Draw every arrow chain inside card. Idempotent. Returns counts (for tests and the corpus check). */
export function drawArrowChains(card) {
    const stats = { fired: 0, declined: 0, error: 0 };
    if (!card.textContent || !ARROW_RE.test(card.textContent))
        return stats;
    install();
    const blocks = new Set();
    const w = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
        const n = w.currentNode;
        if (!ARROW_RE.test(n.nodeValue || ''))
            continue;
        const p = n.parentElement;
        if (!p || !BLOCK_OK.has(p.tagName) || p.closest(SKIP))
            continue;
        blocks.add(p);
    }
    for (const b of blocks)
        processBlock(b, stats);
    const wraps = Array.from(card.querySelectorAll('.rsi-chain'));
    if (wraps.length && stats.fired)
        measureLater(wraps);
    return stats;
}
