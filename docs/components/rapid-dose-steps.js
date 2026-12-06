// RAPID drug tile dose steps (k03). A Dosing paragraph that gives a first dose and then a second ("Loading: ...
// Maintenance: ...", a sentence followed by "Then ...", or one sentence with exactly one ", then ") is drawn as numbered
// steps on a thin rail. Read-only. Nothing is rewritten: nodes are moved or split, never edited, and textContent is
// proved equal afterwards (else the app's own nodes are put back). Anything doubtful stays exactly as drawn.
const DOSE = /\d(?:[\d.,]*)\s*(?:[–-]\s*\d[\d.,]*\s*)?(?:mg|g|grams?|mcg|µg|units?|U|mEq|mL|L|mmol)\b/;
const OPTIONAL = /\boptional\b/i; // numbering an optional dose would make it look required
function sentences(t) {
    const out = [];
    const re = /\S[\s\S]*?(?:[.!?](?=\s|$)|$)/g;
    let m;
    while ((m = re.exec(t)) && m[0])
        out.push({ a: m.index, b: m.index + m[0].length, s: m[0] });
    return out;
}
const ok = (t, st) => (st.every(([a, b]) => DOSE.test(t.slice(a, b))) ? st : null);
function plan(t) {
    const S = sentences(t);
    for (let i = 0; i < S.length; i++) {
        const x = S[i].s;
        if (/^Loading(?: dose)?:/.test(x) && S[i + 1] && /^Maintenance:/.test(S[i + 1].s)) {
            return ok(t, [[S[i].a, S[i].b], [S[i + 1].a, S[i + 1].b]]);
        }
        if (S[i + 1] && /^Then\s/.test(S[i + 1].s)) {
            return ok(t, [[S[i].a, S[i].b], [S[i + 1].a, S[i + 1].b]]);
        }
        const parts = x.split(', then ');
        if (parts.length === 2) {
            const cut = S[i].a + parts[0].length + 1; // after the comma
            let a = S[i].a;
            const colon = parts[0].lastIndexOf(': '); // a lead-in sentence stays prose above the steps
            if (colon > -1 && !/\d/.test(parts[0].slice(0, colon)))
                a = S[i].a + colon + 2;
            return ok(t, [[a, cut], [cut + 1, S[i].b]]);
        }
    }
    return null;
}
function span(cls, nodes) {
    const s = document.createElement('span');
    s.className = cls;
    nodes.forEach((n) => s.appendChild(n));
    return s;
}
export function typesetRapidRegimen(p) {
    p.dataset.k03 = 'none';
    const t = p.textContent || '';
    if (/[\n•→]/.test(t) || t.length < 20 || OPTIONAL.test(t))
        return 'none';
    const pl0 = plan(t);
    if (!pl0)
        return 'none';
    // gap whitespace rides with the step before
    const pl = pl0.map(([a], i) => [a, i + 1 < pl0.length ? pl0[i + 1][0] : pl0[i][1]]);
    const kids = Array.from(p.childNodes);
    const declined = () => { p.dataset.k03 = 'declined'; return 'declined'; };
    if (kids.some((n) => !(n.nodeType === 3 || (n.nodeType === 1 && n.matches('span.rapid-num')))))
        return declined();
    const cuts = Array.from(new Set(pl.flat())).sort((a, b) => a - b);
    let pos = 0;
    for (const n of kids) {
        const l = (n.textContent || '').length;
        for (const c of cuts)
            if (c > pos && c < pos + l && n.nodeType === 1)
                return declined();
        pos += l;
    }
    const bucket = (off) => {
        for (let i = 0; i < pl.length; i++)
            if (off >= pl[i][0] && off < pl[i][1])
                return i + 1;
        return off < pl[0][0] ? 0 : pl.length + 1;
    };
    const groups = Array.from({ length: pl.length + 2 }, () => []);
    pos = 0;
    for (const n of kids) {
        if (n.nodeType === 1) {
            groups[bucket(pos)].push(n);
            pos += (n.textContent || '').length;
            continue;
        }
        const v = n.nodeValue || '';
        let from = 0;
        for (const c of cuts) {
            if (c > pos && c < pos + v.length) {
                groups[bucket(pos + from)].push(document.createTextNode(v.slice(from, c - pos)));
                from = c - pos;
            }
        }
        groups[bucket(pos + from)].push(document.createTextNode(v.slice(from)));
        pos += v.length;
    }
    const before = t.replace(/\s+/g, ' ').trim();
    const frag = document.createDocumentFragment();
    const lead = groups[0];
    const suffix = groups[groups.length - 1];
    const stepGroups = groups.slice(1, -1);
    if (lead.some((n) => (n.textContent || '').trim()))
        frag.appendChild(span('k03-lead', lead));
    const list = document.createElement('span');
    list.className = 'k03-steps';
    list.setAttribute('role', 'list');
    for (const g of stepGroups) {
        // the comma that ends a step before ", then" is drawn quietly (still in the text)
        const last = g[g.length - 1];
        if (last && last.nodeType === 3 && /,\s*$/.test(last.nodeValue || '')) {
            const m = /^([\s\S]*?)(,\s*)$/.exec(last.nodeValue || '');
            if (m) {
                last.nodeValue = m[1];
                const q = document.createElement('span');
                q.className = 'k03-comma';
                q.textContent = m[2];
                g.push(q);
            }
        }
        const step = span('k03-step', g);
        step.setAttribute('role', 'listitem');
        list.appendChild(step);
    }
    frag.appendChild(list);
    if (suffix.some((n) => (n.textContent || '').trim()))
        frag.appendChild(span('k03-after', suffix));
    p.textContent = '';
    p.appendChild(frag);
    const after = (p.textContent || '').replace(/\s+/g, ' ').trim();
    if (after !== before) { // proof failed: put the app's own nodes back
        p.textContent = '';
        kids.forEach((n) => p.appendChild(n));
        return declined();
    }
    p.dataset.k03 = 'steps';
    p.classList.add('k03-p');
    return 'steps';
}
