// Disposition drawn as two lanes (r03): a main point that is exactly "Discharge if ...; admit if ..." (or the card's own
// equivalent words: "Discharge:", "Admit for", "D/C when") is drawn as two lanes. A go-home lane with a thin green edge, a stay lane
// with a thin red edge, each headed by the card's own words, the criteria beneath as rows. Edge colour only: no fill, no tick.
// Presentation only: every piece is an exact substring of the existing text. If textContent would differ by one character the
// paragraph is restored exactly as it was. Shipped renderers win: a paragraph holding plates, links, scales, chains or stages declines.
// parseLanesWhy / parseLanes / flatten are the pure rule (no DOM).
// Call drawDispositionLanes(card) once the card is fully built (after drawThenStages). Idempotent.
const LANE = /^(Discharge|D\/C|Admit|Admission)(\s+(?:if|when|for|once|after)\b|:)(\s*)/i;
const START = /^(?:Discharge|D\/C|Admit|Admission)\b/i;
const DECLINE_WORDS = /\b(only|unless|all|every|each|except|but|however|otherwise|observe|observation|observed|ICU|transfer|consider|per|then|either|vs|and\/or|escalate|convert|monitored|psych)\b/i;
export function flatten(p) {
    return p.lead + p.lanes.map((l) => l.head + l.headWs + l.rows.map((r) => r.gap + r.op + r.opWs + r.text).join('') + l.tail).join(p.gap) + p.trail;
}
export function parseLanesWhy(T) {
    const lead = /^\s*/.exec(T)[0], trail = /\s*$/.exec(T)[0];
    const core = T.slice(lead.length, T.length - trail.length);
    if (!core)
        return { why: 'empty' };
    if (/[\[\]()]/.test(core))
        return { why: 'brackets' };
    const dw = DECLINE_WORDS.exec(core);
    if (dw)
        return { why: 'decline-word:' + dw[0].toLowerCase() };
    // cut points: a ". " or "; " that is followed by a lane word
    const re = /[.;]\s+(?=(?:Discharge|D\/C|Admit|Admission)\b)/gi;
    const cuts = [];
    let m;
    while ((m = re.exec(core)))
        cuts.push({ at: m.index + 1, ws: m[0].slice(1) });
    if (!START.test(core))
        return { why: 'does-not-start-with-lane-word' };
    if (cuts.length !== 1)
        return { why: cuts.length === 0 ? 'one-lane-only' : 'more-than-two-lanes' };
    const units = [core.slice(0, cuts[0].at), core.slice(cuts[0].at + cuts[0].ws.length)];
    const lanes = [];
    for (const u of units) {
        if (/[.;]\s+\S/.test(u))
            return { why: 'extra-sentence' };
        const hm = LANE.exec(u);
        if (!hm)
            return { why: 'no-connector' };
        const kind = /^(discharge|d\/c)/i.test(hm[1]) ? 'go' : 'stay';
        const other = kind === 'go' ? /\badmit/i : /\b(discharge|d\/c)\b/i;
        let crit = u.slice(hm[0].length);
        if (other.test(crit))
            return { why: 'crosses-lanes' };
        let tail = '';
        const tm = /[.;]$/.exec(crit);
        if (tm) {
            tail = tm[0];
            crit = crit.slice(0, -1);
        }
        if (!crit.trim())
            return { why: 'empty-criteria' };
        if (/[:→=]|->|\s-\s/.test(crit))
            return { why: 'markup-in-criteria' };
        // one separator kind per lane
        const hasPlus = / \+ /.test(crit), hasComma = /,\s/.test(crit);
        if (hasPlus && hasComma)
            return { why: 'mixed-separators' };
        if (/\+/.test(crit.replace(/ \+ /g, '')))
            return { why: 'stray-plus' };
        const rows = [];
        if (hasPlus) {
            const parts = crit.split(/(\s)\+(\s)/); // [seg, ws, ws, seg, ws, ws, seg ...]
            for (let i = 0, r = 0; i < parts.length; i += 3, r++)
                rows.push(r === 0 ? { gap: '', op: '', opWs: '', text: parts[i] } : { gap: parts[i - 2], op: '+', opWs: parts[i - 1], text: parts[i] });
        }
        else if (hasComma) {
            const parts = crit.split(/(?<=,)(\s)/); // [seg, ws, seg, ws, seg]
            for (let i = 0; i < parts.length; i += 2)
                rows.push({ gap: i ? parts[i - 1] : '', op: '', opWs: '', text: parts[i] });
        }
        else
            rows.push({ gap: '', op: '', opWs: '', text: crit });
        if (rows.some((r) => !r.text.trim()))
            return { why: 'empty-row' };
        lanes.push({ kind, head: hm[1] + hm[2], headWs: hm[3], rows, sepKind: hasPlus ? 'plus' : hasComma ? 'comma' : 'none', tail });
    }
    if (lanes[0].kind === lanes[1].kind)
        return { why: 'same-lane-twice' };
    const base = { lanes, lead, trail, gap: cuts[0].ws };
    if (flatten(base) !== T)
        return { why: 'rebuild-mismatch' };
    const maxRow = Math.max(...lanes.flatMap((l) => l.rows.map((r) => (r.op ? 2 : 0) + r.text.length)));
    const layout = lanes.every((l) => l.rows.length <= 5) && maxRow <= 26 && lanes.every((l) => l.rows.every((r) => !/\S{19,}/.test(r.text))) ? 'side' : 'stack';
    return { ...base, layout, maxRow };
}
export function parseLanes(T) {
    const r = parseLanesWhy(T);
    return 'why' in r ? null : r;
}
const TARGETS = ':scope > p.card-summary.card-answer';
const mk = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls)
        e.className = cls;
    if (text != null)
        e.textContent = text;
    return e;
};
function rowText(row, isLast, tail) {
    // wrap the trailing "," or ";" and the closing "." in a quiet span; the characters stay in the text
    const t = mk('span', 'r03-t');
    let body = row.text, end = '';
    const m = /[,;]$/.exec(body);
    if (m) {
        end = m[0];
        body = body.slice(0, -1);
    }
    t.append(document.createTextNode(body));
    if (end)
        t.append(mk('span', 'r03-sep', end));
    // the ';' that ends the first lane is the divider between lanes: kept in the text, drawn at font-size 0
    if (isLast && tail)
        t.append(mk('span', tail === ';' ? 'r03-sep r03-sep--gap' : 'r03-sep', tail));
    return t;
}
let headSeq = 0;
function build(parsed) {
    const root = mk('div', 'r03');
    root.dataset.layout = parsed.layout;
    if (parsed.lead)
        root.append(document.createTextNode(parsed.lead));
    parsed.lanes.forEach((lane, li) => {
        if (li)
            root.append(document.createTextNode(parsed.gap));
        const el = mk('div', `r03-lane r03-lane--${lane.kind}`);
        // named by its own visible head (aria-labelledby, not aria-label, so the head is not announced twice)
        const head = mk('span', 'r03-head', lane.head);
        head.id = `r03-h${++headSeq}`;
        el.setAttribute('role', 'group');
        el.setAttribute('aria-labelledby', head.id);
        if (lane.sepKind === 'plus')
            el.classList.add('r03-lane--ops');
        el.append(head);
        if (lane.headWs)
            el.append(document.createTextNode(lane.headWs));
        const rows = mk('div', 'r03-rows');
        lane.rows.forEach((r, i) => {
            if (r.gap)
                rows.append(document.createTextNode(r.gap));
            const row = mk('div', 'r03-row');
            if (r.op) {
                row.append(mk('span', 'r03-op', r.op));
                row.append(document.createTextNode(r.opWs));
            }
            row.append(rowText(r, i === lane.rows.length - 1, lane.tail));
            rows.append(row);
        });
        el.append(rows);
        root.append(el);
    });
    if (parsed.trail)
        root.append(document.createTextNode(parsed.trail));
    return root;
}
// shipped renderers win: anything other than the answer-line spans (plates, links, scales, chains, tables) means decline
function plain(p) {
    return ![...p.querySelectorAll('*')].some((e) => !(e.tagName === 'SPAN' && e.classList.contains('answer-line')));
}
function process(p) {
    if (p.dataset.r03)
        return;
    const T = p.textContent ?? '';
    if (!/\b(discharge|d\/c)\b/i.test(T) || !/\badmit/i.test(T)) {
        p.dataset.r03 = 'skip';
        return;
    }
    if (!plain(p)) {
        p.dataset.r03 = 'declined';
        p.dataset.r03Why = 'shipped-markup';
        return;
    }
    const parsed = parseLanesWhy(T);
    if ('why' in parsed) {
        p.dataset.r03 = 'declined';
        p.dataset.r03Why = parsed.why;
        return;
    }
    const before = [...p.childNodes];
    // bigger type (no lines, not long: 22px): only the shortest rows sit side by side
    if (!p.classList.contains('card-answer--lines') && !p.classList.contains('card-answer--long') && parsed.maxRow > 22)
        parsed.layout = 'stack';
    p.replaceChildren(build(parsed));
    if (p.textContent !== T) {
        p.replaceChildren(...before);
        p.dataset.r03 = 'declined';
        p.dataset.r03Why = 'text-mismatch';
        return;
    }
    p.dataset.r03 = 'fired';
    p.classList.add('r03-on');
    p.closest('.decision-card')?.classList.add('r03-card');
}
export function drawDispositionLanes(card) {
    card.querySelectorAll(TARGETS).forEach(process);
}
