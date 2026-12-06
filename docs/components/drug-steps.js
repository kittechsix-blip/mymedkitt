// Drug window dose steps (k01). A dose card whose text is a sequence (load then maintenance, bolus then infusion, a
// titration) is drawn as numbered dose steps, each step the card's own words. Nothing is rewritten: the text is cut at the
// app's own separators ("," before "then", the space after a full stop, a line break); the cut characters stay in the DOM
// inside a zero-size span, so textContent is byte-identical. Dose keys (buttons) are MOVED, never copied. Anything
// doubtful leaves the card exactly as the app drew it (data-k01="declined"). Fields j05 already typeset are skipped.
// Also: a pipe table typed as text ("| a | b |" with a "|---|---|" line) is drawn as a real table, same proof.
const KEY = '\uE000'; // stands for one dose key (button) while the text is read
const QTY = new RegExp(`${KEY}|\\d[\\d.,\\u2013-]*\\s*(?:mg|mcg|\\u00B5g|g|units?|U|IU|mEq|mmol|mL|L|drops?|drop|tablets?|tabs?|puffs?|capsules?)\\b|\\b(?:double|halve)\\b`, 'i');
const FIRST = new RegExp(`^(?:[${KEY}\\d]|(?:Load(?:ing)?(?: dose)?|Initial(?: dose| bolus| rate)?|Bolus|Start(?:ing)?(?: dose)?|Infusion|Day \\d+|Week \\d+)\\b)`, 'i');
// a later sentence must announce itself as the next step; a bare number may only open the card (two bare doses are usually alternatives)
const LATER = /^(?:Infusion|Maintenance|Usual(?: maintenance)?|Titrate(?: by| up| to)?|Double|Then|Continuous infusion|Day \d+|Week \d+)\b/i;
const LATER_LABELLED = /^(?:Load(?:ing)?(?: dose)?|Initial(?: dose| bolus| rate)?|Bolus|Start(?:ing)?(?: dose)?)\b/i;
const CAP = /^(?:Then\s+)?(?:Max(?:imum)?|Label maximum|Target)\b/i; // a ceiling or goal after the steps, not a step itself
const OPTIONAL = /\boptional\b/i; // a card that calls a step optional must not number it as a required step
const DOUBT = /\b(options?|alternativ\w*|either|protocol|versus|vs\.?)\b|\sOR\s/i;
const ABBR = /(?:\bvs|\be\.g|\bi\.e|\bapprox|\betc|\bno|\bFig)$/i;
const MAXSTEPS = 7;
const MAXSTEP = 260;
function atomsOf(field) {
    const atoms = [];
    let S = '';
    for (const n of Array.from(field.childNodes)) {
        if (n.nodeType === 3) {
            const v = n.nodeValue ?? '';
            atoms.push({ at: S.length, len: v.length, text: v });
            S += v;
        }
        else if (n.nodeType === 1 && n.tagName === 'BUTTON' && n.classList.contains('dose-calc-link')) {
            atoms.push({ at: S.length, len: 1, node: n });
            S += KEY;
        }
        else
            return null; // anything else: not ours
    }
    return { atoms, S };
}
/** The pieces of S in [a,b) as DOM: text cut to size, dose keys moved in. */
function slice(atoms, a, b) {
    const f = document.createDocumentFragment();
    for (const x of atoms) {
        const s = Math.max(a, x.at);
        const e = Math.min(b, x.at + x.len);
        if (s >= e)
            continue;
        if (x.node)
            f.appendChild(x.node);
        else
            f.appendChild(document.createTextNode((x.text ?? '').slice(s - x.at, e - x.at)));
    }
    return f;
}
const hid = (atoms, a, b) => {
    const s = document.createElement('span');
    s.className = 'k01-hid';
    s.appendChild(slice(atoms, a, b));
    return s;
};
/** Sentences of the first block (up to a blank line): S[a,b) is the sentence and S[b,sep) the gap after it. */
function sentences(S) {
    const stop = S.search(/\n[ \t]*\n/);
    const end = stop === -1 ? S.length : stop;
    const out = [];
    let depth = 0;
    let a = 0;
    const push = (b, sep) => {
        if (S.slice(a, b).trim())
            out.push({ a, b, sep });
        a = sep;
    };
    for (let i = 0; i < end; i++) {
        const c = S[i];
        if (c === '(' || c === '[')
            depth++;
        else if (c === ')' || c === ']')
            depth = Math.max(0, depth - 1);
        else if (c === '\n' && depth === 0) {
            let j = i;
            while (j < end && /\s/.test(S[j]))
                j++;
            push(i, j);
            i = j - 1;
        }
        else if (c === '.' && depth === 0 && /\s/.test(S[i + 1] || '')) {
            let j = i + 1;
            while (j < end && /[ \t]/.test(S[j]))
                j++;
            if (/[A-Z0-9]/.test(S[j] || '') && !ABBR.test(S.slice(Math.max(0, i - 6), i))) {
                push(i + 1, j);
                i = j - 1;
            }
        }
    }
    if (a < end && S.slice(a, end).trim())
        out.push({ a, b: end, sep: end });
    return out;
}
/** Pieces of one sentence: cut at a depth-0 ", then " / "; then " / " then ". */
function pieces(S, s) {
    const cuts = [];
    let depth = 0;
    for (let i = s.a; i < s.b; i++) {
        const c = S[i];
        if (c === '(' || c === '[')
            depth++;
        else if (c === ')' || c === ']')
            depth = Math.max(0, depth - 1);
        else if (depth === 0 && i > s.a && /^then\b/i.test(S.slice(i, i + 5)) && /\s/.test(S[i - 1])) {
            let k = i - 1;
            while (k > s.a && /\s/.test(S[k]))
                k--;
            const sepStart = /[,;]/.test(S[k]) ? k : k + 1;
            cuts.push({ sepStart, then: i });
        }
    }
    const out = [];
    let a = s.a;
    for (const c of cuts) {
        out.push({ a, b: c.sepStart, sep: c.then });
        a = c.then;
    }
    out.push({ a, b: s.b, sep: s.sep });
    return out;
}
function planSteps(S) {
    if (OPTIONAL.test(S))
        return null;
    const list = sentences(S);
    const steps = [];
    let used = 0; // index of the first sentence not in the run
    for (let k = 0; k < list.length; k++) {
        const s = list[k];
        const txt = S.slice(s.a, s.b);
        const t0 = txt.trim();
        if (CAP.test(t0))
            break;
        if (k === 0 ? !FIRST.test(t0) : !(LATER.test(t0) || (!/^[\uE000\d]/.test(S.slice(list[0].a, list[0].b).trim()) && LATER_LABELLED.test(t0))))
            break;
        const ps = pieces(S, s);
        if (ps.some((p) => CAP.test(S.slice(p.a, p.b).trim())))
            break;
        if (!ps.every((p) => QTY.test(S.slice(p.a, p.b))))
            break;
        if (DOUBT.test(txt))
            return null;
        steps.push(...ps);
        used = k + 1;
    }
    if (steps.length < 2 || steps.length > MAXSTEPS)
        return null;
    if (steps.some((p) => p.b - p.a > MAXSTEP))
        return null;
    if (list[used] && /^(alternativ|option|protocol|or\b)/i.test(S.slice(list[used].a, list[used].b).trim()))
        return null;
    return steps;
}
function drawSteps(field, atoms, S, steps) {
    const box = document.createElement('div');
    box.className = 'k01-steps';
    box.setAttribute('role', 'list');
    for (const p of steps) {
        const d = document.createElement('div');
        d.className = 'k01-step';
        d.setAttribute('role', 'listitem');
        const body = document.createElement('span');
        body.className = 'k01-body';
        body.appendChild(slice(atoms, p.a, p.b));
        const first = body.firstChild;
        const m = first && first.nodeType === 3 ? /^([A-Z][A-Za-z ]{1,24}:)(?=\s)/.exec(first.nodeValue ?? '') : null;
        if (m && first) {
            const st = document.createElement('strong');
            st.textContent = m[1];
            first.nodeValue = (first.nodeValue ?? '').slice(m[1].length);
            body.insertBefore(st, first);
        }
        d.append(body, hid(atoms, p.b, p.sep));
        box.appendChild(d);
    }
    const last = steps[steps.length - 1].sep;
    const out = [box];
    if (last < S.length) {
        // blank lines between the steps and the rationale are separators; the rest is prose, line breaks as the app draws them
        let j = last;
        while (j < S.length && /\s/.test(S[j]))
            j++;
        const tail = document.createElement('div');
        tail.className = 'k01-tail';
        if (j > last)
            tail.appendChild(hid(atoms, last, j));
        tail.appendChild(slice(atoms, j, S.length));
        out.push(tail);
    }
    field.replaceChildren(...out);
    field.classList.add('k01-field');
}
// ---------- pipe table ----------
function planTable(S) {
    if (!/^\s*\|/m.test(S))
        return null;
    const lines = S.split('\n');
    let off = 0;
    const rows = [];
    for (const ln of lines) {
        rows.push({ ln, at: off });
        off += ln.length + 1;
    }
    const isRow = (t) => /^\|.*\|\s*$/.test(t);
    for (let i = 0; i + 2 < rows.length; i++) {
        if (!isRow(rows[i].ln) || !/^\|[\s:-]+(\|[\s:-]+)+\|?\s*$/.test(rows[i + 1].ln))
            continue;
        let j = i;
        while (j < rows.length && isRow(rows[j].ln))
            j++;
        const run = rows.slice(i, j);
        if (run.length < 3)
            continue;
        const cells = (t) => t.trim().replace(/^\||\|$/g, '').split('|');
        const n = cells(run[0].ln).length;
        if (n < 2 || n > 4 || run.some((r, k) => k !== 1 && cells(r.ln).length !== n))
            continue;
        return { run, n, from: run[0].at, to: run[run.length - 1].at + run[run.length - 1].ln.length };
    }
    return null;
}
/** A table's typed bars and dashes: kept in the DOM for the text proof, not read aloud. */
const barHid = (atoms, a, b) => {
    const s = hid(atoms, a, b);
    s.setAttribute('aria-hidden', 'true');
    return s;
};
function drawTable(field, atoms, S, t) {
    const tbl = document.createElement('div');
    tbl.className = 'k01-tbl';
    tbl.style.setProperty('--k01-cols', String(t.n));
    tbl.setAttribute('role', 'table');
    t.run.forEach((r, k) => {
        const row = document.createElement('div');
        row.className = 'k01-trow' + (k === 0 ? ' k01-thead' : k === 1 ? ' k01-tsep' : '');
        row.setAttribute('role', k === 1 ? 'presentation' : 'row');
        const text = r.ln;
        if (k === 1) {
            row.appendChild(barHid(atoms, r.at, r.at + text.length + 1));
            tbl.appendChild(row);
            return;
        }
        // split on the bars; each bar (with its spaces) goes in a hidden span, each cell is a visible span
        const re = /\s*\|\s*/g;
        let m;
        const bars = [];
        while ((m = re.exec(text)))
            bars.push([m.index, m.index + m[0].length]);
        let pos = 0;
        const seg = [];
        for (const bar of bars) {
            seg.push({ cell: [pos, bar[0]] }, { bar });
            pos = bar[1];
        }
        seg.push({ cell: [pos, text.length] });
        for (const s of seg) {
            if (s.bar) {
                row.appendChild(barHid(atoms, r.at + s.bar[0], r.at + s.bar[1]));
                continue;
            }
            const cell = s.cell;
            if (cell[1] <= cell[0])
                continue; // the empty piece before the first bar and after the last
            const c = document.createElement('span');
            c.className = 'k01-cell';
            c.setAttribute('role', k === 0 ? 'columnheader' : 'cell');
            c.appendChild(slice(atoms, r.at + cell[0], r.at + cell[1]));
            row.appendChild(c);
        }
        if (k < t.run.length - 1)
            row.appendChild(barHid(atoms, r.at + text.length, r.at + text.length + 1)); // the line break between rows; none after the last
        tbl.appendChild(row);
    });
    const prose = (x, y) => {
        let i = x;
        let j = y;
        while (i < j && /\s/.test(S[i]))
            i++;
        while (j > i && /\s/.test(S[j - 1]))
            j--;
        const d = document.createElement('div');
        d.className = 'k01-prose';
        if (i > x)
            d.appendChild(hid(atoms, x, i));
        d.appendChild(slice(atoms, i, j));
        if (y > j)
            d.appendChild(hid(atoms, j, y));
        return d;
    };
    const kids = [];
    if (t.from > 0)
        kids.push(prose(0, t.from));
    kids.push(tbl);
    if (t.to < S.length)
        kids.push(prose(t.to, S.length));
    field.replaceChildren(...kids);
    field.classList.add('k01-field');
}
function apply(field) {
    if (field.dataset.k01)
        return;
    const j = field.dataset.j05;
    if (j && j !== 'none') {
        field.dataset.k01 = 'skip'; // j05 drew this one
        return;
    }
    const r = atomsOf(field);
    if (!r) {
        field.dataset.k01 = 'declined';
        return;
    }
    const { atoms, S } = r;
    const before = field.textContent;
    const keys = field.querySelectorAll('button').length;
    const orig = Array.from(field.childNodes);
    const t = planTable(S);
    if (t && !atoms.some((a) => a.node))
        drawTable(field, atoms, S, t);
    else {
        const steps = planSteps(S);
        if (!steps) {
            field.dataset.k01 = 'declined';
            return;
        }
        drawSteps(field, atoms, S, steps);
    }
    field.dataset.k01 = field.textContent === before && field.querySelectorAll('button').length === keys ? 'fired' : 'LOST';
    if (field.dataset.k01 === 'LOST') { // put the card back exactly as the app drew it (keys move back with it)
        field.replaceChildren(...orig);
        field.classList.remove('k01-field');
        console.warn('k01: text changed, stood down');
    }
}
/** Draw every dose card (.info-page-drug-regimen) in the drug window as numbered steps where its text is a sequence. */
export function drawDoseSteps(overlay) {
    overlay.querySelectorAll('.info-page-drug-regimen').forEach(apply);
}
