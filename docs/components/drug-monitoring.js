// Drug window Monitoring (r07): the paragraph drawn as a framed, ruled what / when sheet. One row per sentence (or semicolon
// clause). When a row is plainly "what, then when/target" the interval or target moves into a right-hand column set in Plex Mono;
// otherwise intervals and targets are set in mono where they stand. Presentation only: the body rows' textContent must equal the
// source exactly, in source order, or the paragraph is restored and marked declined. The header words are real markup.
// splitRows / parseRow / planMonitoring are the pure rule (no DOM). Call drawMonitoring(overlay) after the drug window is built.
const UNIT = '(?:min(?:ute)?s?|h(?:ou)?rs?|h|d(?:ay)?s?|wk|weeks?|months?|mo)';
const NUM = '\\d+(?:\\.\\d+)?(?:\\s?[–-]\\s?\\d+(?:\\.\\d+)?)?';
const INTERVAL_SRC = '(?:\\b(?:every|q)\\s?' + NUM + '\\s?' + UNIT + '\\b|\\bevery\\s(?:hour|day|week|month|shift)\\b|\\b(?:daily|hourly|weekly|monthly)\\b)';
const ABBR = /(?:e\.g|i\.e|vs|approx|Dr|cf)$/i;
const DANGLE = /(?:[+&]\s*$)|\b(?:twice|once|thrice|at least|at most|up to|no more than|not more than|about|approximately|each|per|every other|and|or|then|at|with|to|by|for|from|in|of|during|until|if|plus|but|than|after|before|within)[\s,]*$/i;
const MAXVAL = 56;
const intervalRe = () => new RegExp(INTERVAL_SRC, 'gi');
function depthMap(s) {
    const d = new Array(s.length);
    let k = 0;
    for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (c === '(' || c === '[')
            k++;
        d[i] = k;
        if ((c === ')' || c === ']') && k)
            k--;
    }
    return d;
}
/** Rows are exact slices of the source: splitRows(t).join('') === t. */
export function splitRows(text) {
    const d = depthMap(text);
    const rows = [];
    let start = 0;
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (d[i] !== 0 || (c !== '.' && c !== ';'))
            continue;
        let j = i + 1;
        if (j >= text.length)
            continue;
        if (!/\s/.test(text[j]))
            continue;
        while (j < text.length && /\s/.test(text[j]))
            j++;
        if (j >= text.length)
            continue;
        if (c === '.') {
            if (!/[A-Z]/.test(text[j]))
                continue;
            if (ABBR.test(text.slice(start, i)))
                continue;
        }
        rows.push(text.slice(start, j));
        start = j;
        i = j - 1;
    }
    if (start < text.length)
        rows.push(text.slice(start));
    return rows;
}
/** One row -> what / val / end punctuation / trailing space / marks. val moves right only when the row is plainly what, then when/target. */
export function parseRow(row) {
    const m = /^([\s\S]*?)([.;]?)(\s*)$/.exec(row);
    const core = m[1], endp = m[2], ws = m[3];
    const d = depthMap(core);
    const re = intervalRe();
    let hit = null;
    let r;
    while ((r = re.exec(core))) {
        if (d[r.index] === 0) {
            hit = r;
            break;
        }
    }
    let valStart = -1;
    if (hit) {
        const what = core.slice(0, hit.index), val = core.slice(hit.index);
        const okWhat = what.replace(/\s+$/, '').length >= 3 && !DANGLE.test(what) && !/[,;:]\s*$/.test(what) && !/(?:^|\s)[–-]\s*$/.test(what);
        const rest = val.slice(hit[0].length);
        const okRest = rest === '' || /^\s+(?:during|in|if|until|then|after|before|while|for|initially|on|when|at|from)\b/i.test(rest) || /^,\s+then\s/i.test(rest);
        const okVal = okRest && val.length <= MAXVAL && !/,\s(?!then\s)/i.test(val) && !/[()]/.test(val);
        if (okWhat && okVal)
            valStart = hit.index;
    }
    else {
        const t = /^([\s\S]*?\b(?:target|goal)s?)(\s+)((?:[≥≤<>~]\s?)?\d[\d.,–-]*\s?[^\s,;()]*(?:\s[^\s,;()]+)?)$/i.exec(core);
        if (t && t[3].length <= 26 && d[t[1].length] === 0 && !/[.;]/.test(t[3].replace(/\d\.\d/g, '')))
            valStart = t[1].length + t[2].length;
    }
    if (valStart < 0) {
        // style intervals / targets where they stand, at any depth
        const marks = [];
        const ri = intervalRe();
        while ((r = ri.exec(core))) {
            const lead = /\b(?:twice|once|thrice)\s+$/i.exec(core.slice(0, r.index));
            marks.push([lead ? lead.index : r.index, r.index + r[0].length]);
        } // 'twice weekly' is one mark
        const g = /\b(?:target|goal)s?\s+(?:[≥≤<>~]\s?)?\d[\d.,–-]*(?:\s?(?:[A-Za-zµ]+(?:\/[A-Za-zµ]+)+|mmHg|%|bpm|seconds|sec|mg|mcg|mL|units?|mEq|mmol|ng|IU|s(?![A-Za-z])))?/gi;
        while ((r = g.exec(core)))
            marks.push([r.index + r[0].search(/\s/) + 1, r.index + r[0].length]);
        marks.sort((a, b) => a[0] - b[0]);
        const clean = [];
        for (const k of marks)
            if (!clean.length || k[0] >= clean[clean.length - 1][1])
                clean.push(k);
        return { what: core, val: null, endp, ws, marks: clean };
    }
    return { what: core.slice(0, valStart), val: core.slice(valStart), endp, ws, marks: [] };
}
export function planMonitoring(text) {
    return splitRows(text).map(parseRow);
}
/* ---------- DOM ---------- */
function el(tag, cls, txt) {
    const e = document.createElement(tag);
    e.className = cls;
    if (txt != null)
        e.textContent = txt;
    return e;
}
function textWithMarks(parent, s, marks) {
    let p = 0;
    for (const [a, b] of marks) {
        if (a > p)
            parent.append(document.createTextNode(s.slice(p, a)));
        parent.append(el('span', 'mon-n', s.slice(a, b)));
        p = b;
    }
    if (p < s.length)
        parent.append(document.createTextNode(s.slice(p)));
}
function draw(p) {
    if (p.dataset.mon)
        return;
    const kids = p.childNodes;
    if (!(kids.length === 1 && kids[0].nodeType === 3)) {
        p.dataset.mon = 'declined';
        return;
    }
    const src = p.textContent ?? '';
    const rows = planMonitoring(src);
    const nv = rows.filter((r) => r.val !== null).length;
    if (rows.length < 2 && !nv) {
        p.dataset.mon = 'declined';
        return;
    }
    const frag = document.createDocumentFragment();
    const head = el('div', 'mon-head');
    head.setAttribute('role', 'row');
    for (const label of nv ? ['What to check', 'When or target'] : ['What to check']) {
        const h = el('div', 'mon-hc', label);
        h.setAttribute('role', 'columnheader');
        head.append(h);
    }
    frag.append(head);
    for (const r of rows) {
        const row = el('div', 'mon-row');
        row.setAttribute('role', 'row');
        const what = el('div', 'mon-what');
        what.setAttribute('role', 'cell');
        textWithMarks(what, r.what, r.marks);
        if (r.val !== null) {
            const val = el('div', 'mon-when');
            val.setAttribute('role', 'cell');
            const im = [];
            const re = intervalRe();
            let q;
            while ((q = re.exec(r.val)))
                im.push([q.index, q.index + q[0].length]);
            if (im.length) {
                textWithMarks(val, r.val, im);
                if (im[0][0] === 0 && val.firstElementChild)
                    val.firstElementChild.classList.add('mon-lead');
            }
            else
                val.append(el('span', 'mon-lead mon-lead--solo', r.val));
            if (r.endp)
                val.append(el('span', 'mon-x', r.endp));
            row.append(what, val);
        }
        else {
            what.classList.add('mon-what--wide');
            if (nv)
                what.setAttribute('aria-colspan', '2');
            if (r.endp)
                what.append(el('span', 'mon-x', r.endp));
            row.append(what);
        }
        if (r.ws)
            row.append(document.createTextNode(r.ws));
        frag.append(row);
    }
    p.replaceChildren(frag);
    const body = Array.from(p.children).filter((c) => c !== head).map((c) => c.textContent ?? '').join('');
    if (body !== src) {
        p.textContent = src;
        p.dataset.mon = 'declined';
        return;
    } // never ship changed text
    p.classList.add('mon-sheet');
    if (nv)
        p.classList.add('mon-sheet--two');
    p.setAttribute('role', 'table');
    p.dataset.mon = 'fired';
}
export function drawMonitoring(overlay) {
    overlay.querySelectorAll('.info-page-section').forEach((s) => {
        const h = s.querySelector(':scope > h2.info-page-section-heading');
        if (!h || h.textContent !== 'Monitoring')
            return;
        const p = s.querySelector(':scope > p.info-page-text');
        if (p)
            draw(p);
    });
}
