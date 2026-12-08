// Drug window kinetics strip (r08): a dose card whose text states two or more ADJACENT of Onset / Peak (effect) / Duration in strict
// "Label value unit" form is drawn as one flat plate of 2 or 3 labelled cells, in place, built from the SAME text node cut into spans.
// Every character stays in the DOM in source order (separators in zero-size spans), so the field's textContent is byte-identical.
// Nothing is computed or added. findRun is the pure rule (no DOM). Call drawKinetics(overlay) after j05, k01 and mix have run.
const LABEL = '(onset|peak(?: effect)?|duration)';
const Q = '(?:(?:~|\\u2248|\\u2264|\\u2265|<|>)\\s?|(?:within(?: about)?|approximately|about|up to)\\s+)';
const NUM = '\\d+(?:\\.\\d+)?(?:\\s?[-\\u2013]\\s?\\d+(?:\\.\\d+)?)?';
const UNIT = '(?:seconds?|secs?|minutes?|mins?|hours?|hrs?|h|days?|weeks?)';
export const CELL = new RegExp(`${LABEL}(\\s*:\\s*|\\s+)(${Q})?(${NUM})(\\s?)(${UNIT})\\b(?=\\.(?:\\s|$)|;|$)`, 'iyd');
const START = /(^|[.;]\s+|\n\s*)(?=(?:onset|peak|duration)\b)/gi;
/** s: one text node's text. first: true when it is the first child of the field (so index 0 is a sentence start). */
export function findRun(s, first = true) {
    const cells = [];
    START.lastIndex = 0;
    let m;
    const seen = new Set();
    while ((m = START.exec(s)) !== null) {
        const at = m.index + m[1].length;
        if (seen.has(at)) {
            START.lastIndex++;
            continue;
        }
        seen.add(at);
        if (at === 0 && !first)
            continue;
        CELL.lastIndex = at;
        const c = CELL.exec(s);
        if (!c)
            continue;
        const d = c.indices;
        let end = d[0][1];
        // the sentence's own full stop belongs to the cell
        if (s[end] === '.' || s[end] === ';')
            end++;
        cells.push({
            start: at, end,
            label: d[1], sep: d[2], q: d[3] || null, num: d[4], gap: d[5], unit: d[6],
            key: c[1].toLowerCase().startsWith('peak') ? 'peak' : c[1].toLowerCase(),
        });
    }
    // longest run of adjacent cells with distinct keys; adjacent = only ". " "; " or whitespace between them
    let best = null;
    for (let i = 0; i < cells.length; i++) {
        const run = [cells[i]];
        const keys = new Set([cells[i].key]);
        for (let j = i + 1; j < cells.length; j++) {
            const between = s.slice(run[run.length - 1].end, cells[j].start);
            if (!/^\s*$/.test(between) || keys.has(cells[j].key))
                break;
            run.push(cells[j]);
            keys.add(cells[j].key);
        }
        if (run.length >= 2 && (!best || run.length > best.length))
            best = run;
    }
    return best;
}
const sp = (cls, text) => { const e = document.createElement('span'); e.className = cls; e.textContent = text; return e; };
function build(s, run) {
    const strip = document.createElement('span');
    strip.className = 'r08-strip';
    strip.dataset.n = String(run.length);
    run.forEach((c, i) => {
        const cell = document.createElement('span');
        cell.className = 'r08-cell';
        cell.dataset.k = c.key;
        cell.append(sp('r08-lbl', s.slice(...c.label)));
        cell.append(sp('r08-hid', s.slice(c.label[1], (c.q || c.num)[0])));
        const val = document.createElement('span');
        val.className = 'r08-val';
        if (c.q) {
            const q = c.q[1] - c.q[0];
            const qt = s.slice(...c.q);
            const trimmed = qt.replace(/\s+$/, '');
            val.append(sp(trimmed.length <= 2 ? 'r08-q r08-qs' : 'r08-q', trimmed));
            if (trimmed.length !== q)
                val.append(sp('r08-hid', qt.slice(trimmed.length)));
        }
        val.append(sp('r08-n', s.slice(...c.num)));
        if (c.gap[1] > c.gap[0])
            val.append(sp('r08-hid', s.slice(...c.gap)));
        val.append(sp('r08-u', s.slice(...c.unit)));
        cell.append(val);
        const next = run[i + 1];
        const tail = s.slice(c.unit[1], next ? next.start : c.end);
        if (tail)
            cell.append(sp('r08-hid', tail));
        strip.append(cell);
    });
    return strip;
}
function process(field) {
    if (field.dataset.r08)
        return;
    const k01 = field.dataset.k01, j05 = field.dataset.j05;
    if (k01 === 'fired' || k01 === 'skip' || (j05 !== undefined && j05 !== 'none' && j05 !== 'declined') || field.dataset.mix === 'fired') {
        field.dataset.r08 = 'declined';
        return;
    }
    const kids = Array.from(field.childNodes);
    if (!kids.every((n) => n.nodeType === 3 || (n instanceof HTMLElement && n.tagName === 'BUTTON' && n.classList.contains('dose-calc-link')))) {
        field.dataset.r08 = 'declined';
        return;
    }
    const before = field.textContent;
    for (let i = 0; i < kids.length; i++) {
        const n = kids[i];
        if (n.nodeType !== 3)
            continue;
        const s = n.nodeValue || '';
        const run = findRun(s, i === 0);
        if (!run)
            continue;
        const f = document.createDocumentFragment();
        if (run[0].start > 0)
            f.append(document.createTextNode(s.slice(0, run[0].start)));
        f.append(build(s, run));
        const end = run[run.length - 1].end;
        if (end < s.length)
            f.append(document.createTextNode(s.slice(end)));
        n.replaceWith(f);
        if (field.textContent !== before) { // never leave a card whose text moved
            field.replaceChildren(...kids);
            field.dataset.r08 = 'declined';
            return;
        }
        field.dataset.r08 = 'fired';
        return;
    }
    field.dataset.r08 = 'declined';
}
export function drawKinetics(overlay) {
    overlay.querySelectorAll('.info-page-drug-regimen:not([data-r08])').forEach(process);
}
