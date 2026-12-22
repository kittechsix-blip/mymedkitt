// Differential rows that open on tap (ddx). A card body that lists diagnoses in ONE exact shape
//   - **Name** — Clue: ... · Rule out: ... [· First steps: ... | · No consult yet — first steps: ...] [· [Link](#/...)]...
// is drawn as native <details> rows, one per diagnosis, with the same words in the same order. Presentation only:
//   - under a "## Group" heading (the differential): the closed row shows the name only; open shows clue, rule-out, steps, links
//   - under a bold "DO NOT MISS" / "can't miss" heading (the can't-miss list): the closed row shows the name AND the clue;
//     open shows the rest
// A row is judged on its rendered DOM, so the shape is the shape the clinician would have read. Anything that does not match
// every test below is left exactly as the app drew it today. The row's own nodes are MOVED into the pieces (never cloned, so
// citation, link and dose-calc buttons keep their listeners); the separators (" — ", " · ") stay in the DOM inside visually
// hidden .ts-sr spans, so textContent is byte-identical. If it ever differs, the original children are put back.
// Nothing is stored: the open state of a row lives in the <details> element and nothing else.
// Name link: when a row, or a line "**Name** — Clue: ... · Rule out: ..." that is not drawn as a row, links to exactly ONE
// consult, the diagnosis name itself becomes a link to it. It only clicks the line's own consult link, so routing, Back and
// tracking are the same. No words change. A native <a> inside <summary> (not a button, not a copy of the name outside the row):
// the text stays in place, a long name wraps like text, Enter opens it, and the "Consult" link in the row is still there.
// Call drawDiffRows(body) at the very end of typesetBlock (after the bullet / heading / inline passes). Idempotent.
const SEP = ' · ';
const DASH_CLUE = ' — Clue: ';
const STEPS = /^(?:First steps: |No consult yet — first steps: )\S/;
const MAX_NAME = 120;
/** Elements a row may carry besides plain text; anything else (images, tables, step rails, answer plates) declines the row. */
const OK_CHILD = '.cite-link, .body-inline-link, .dose-calc-link, .ts-sr, em[data-ts-kind], del[data-ts-kind], a';
const CANT_MISS = /\b(?:do not miss|can['’]?t[- ]?miss)\b/i;
/** Test hook only: lets a test run the app with the pass off (to prove nothing else changes) or force a failure. Never set in production. */
export const ddxRowsConfig = { enabled: true, fault: null };
/**
 * The pure shape test on the row's text after the "- " marker. `rest` is everything after the name; `linkTexts` lists the labels of
 * the link elements in order (a link segment must be exactly one of them). Returns null when the row is not in the exact shape.
 */
export function planRow(name, rest, linkTexts) {
    if (!name || name.length > MAX_NAME || name !== name.trim() || /\n/.test(name))
        return null;
    if (!rest.startsWith(DASH_CLUE))
        return null;
    const parts = rest.slice(' — '.length).split(SEP);
    if (parts.length < 2)
        return null;
    if (!/^Clue: \S/.test(parts[0]))
        return null;
    if (!/^Rule out: \S/.test(parts[1]))
        return null;
    let steps = 0, links = 0;
    const tail = parts.slice(2);
    for (const t of tail) {
        if (STEPS.test(t)) {
            steps++;
            if (links > 0)
                return null; // steps come before the links, as in the source text
        }
        else if (linkTexts.includes(t) && t.trim() === t)
            links++;
        else
            return null;
    }
    if (steps > 1)
        return null;
    if (parts.some((p) => !p.trim() || p !== p.trim()))
        return null;
    return { name, segs: parts };
}
// ---------------------------------------------------------------- DOM
function sr(text) {
    const s = document.createElement('span');
    s.className = 'ts-sr ddx-sep';
    s.setAttribute('aria-hidden', 'true');
    s.textContent = text;
    return s;
}
const div = (cls) => { const d = document.createElement('div'); d.className = cls; return d; };
/** A bullet line the app drew ("- " marker in .chap-mk), by either path: the card typeset pass or the More Details chapter pass. */
const isRowP = (e) => {
    if (!e || e.tagName !== 'P' || !e.classList.contains('chap-li'))
        return false;
    const mk = e.firstElementChild;
    return !!mk && mk.classList.contains('chap-mk') && mk.textContent === '- ';
};
/** The kind of list a run of rows sits in, from the heading directly above the run; null when it has no recognised heading. */
function kindAbove(first) {
    let h = first.previousElementSibling;
    while (h && (isRowP(h) || h.classList.contains('ddx-row')))
        h = h.previousElementSibling;
    if (!h || h.tagName !== 'P')
        return null;
    const head = h;
    const isHead = h.classList.contains('chap-h') || h.classList.contains('chap-h2');
    if (!isHead)
        return null;
    const text = (h.textContent ?? '').replace(/^#{1,6}\s+/, '');
    if (CANT_MISS.test(text))
        return 'clue';
    if (head.dataset.tsKind === 'head')
        return 'name'; // a "## Group" heading
    return null;
}
function drawOne(p, kind) {
    // the More Details chapter pass leaves an empty text node after its marker
    const kids = Array.from(p.childNodes).filter((n) => !(n.nodeType === 3 && !n.nodeValue));
    const mk = kids[0];
    if (!(mk instanceof HTMLElement) || !mk.classList.contains('chap-mk') || mk.textContent !== '- ')
        return null;
    const strong = kids[1];
    if (!(strong instanceof HTMLElement) || strong.tagName !== 'STRONG' || strong.children.length)
        return null;
    const restNodes = kids.slice(2);
    if (restNodes.some((n) => n.nodeType === 1 && !n.matches(OK_CHILD)))
        return null;
    if (restNodes.some((n) => n.nodeType === 1 && n.querySelector(':scope > *:not(.ts-sr)') && !n.matches('a')))
        return null;
    const name = strong.textContent ?? '';
    const units = [];
    let pos = 0;
    for (const n of restNodes) {
        const len = (n.textContent ?? '').length;
        units.push({ node: n, a: pos, b: pos + len });
        pos += len;
    }
    const rest = restNodes.map((n) => n.textContent ?? '').join('');
    const links = restNodes.filter((n) => n instanceof HTMLElement && n.matches('.body-inline-link, a'));
    const plan = planRow(name, rest, links.map((l) => l.textContent ?? ''));
    if (!plan)
        return null;
    // character range of each segment inside `rest` (the leading " — " belongs to the first)
    const cut = [];
    let at = 0;
    const lead = ' — '.length;
    plan.segs.forEach((s, i) => {
        const a = at;
        const b = a + (i === 0 ? lead : 0) + s.length;
        cut.push([a, b]);
        at = b + SEP.length;
    });
    // pieces by segment: text sliced at the cuts; an element must lie wholly inside one segment (a separator is never inside an element)
    const pieces = plan.segs.map(() => []);
    const segOf = (x) => cut.findIndex(([a, b]) => x >= a && x < b);
    for (const u of units) {
        if (u.b === u.a) {
            if (u.node.nodeType === 1)
                return null;
            continue;
        }
        if (u.node.nodeType === 3) {
            const v = u.node.nodeValue ?? '';
            cut.forEach(([a, b], si) => {
                const s = Math.max(a, u.a), e = Math.min(b, u.b);
                if (e > s)
                    pieces[si].push(document.createTextNode(v.slice(s - u.a, e - u.a)));
            });
            // text inside a separator is consumed by the separator spans built below
        }
        else {
            const si = segOf(u.a);
            if (si < 0 || u.b > cut[si][1])
                return null;
            pieces[si].push(u.node);
        }
    }
    const details = document.createElement('details');
    details.className = `ddx-row ddx-row--${kind}`;
    details.dataset.ddx = kind;
    const summary = document.createElement('summary');
    summary.className = 'ddx-row__head';
    mk.setAttribute('aria-hidden', 'true');
    summary.append(mk, strong);
    const body = div('ddx-row__body');
    details.append(summary, body);
    // segment 0 is " — Clue: ..." : its dash is a hidden separator, the clue is the visible text
    const firstPieces = pieces[0];
    const dash = firstPieces[0];
    if (!dash || dash.nodeType !== 3 || (dash.nodeValue ?? '').slice(0, lead) !== ' — ') {
        // the dash may sit in a text node together with the label; split it off
        return null;
    }
    const dashText = dash.nodeValue ?? '';
    firstPieces[0] = document.createTextNode(dashText.slice(lead));
    const clue = document.createElement('span');
    clue.className = 'ddx-clue';
    clue.append(...firstPieces);
    if (kind === 'clue')
        summary.append(sr(' — '), clue);
    else {
        body.append(sr(' — '));
        const c = div('ddx-part ddx-part--clue');
        c.append(clue);
        body.append(c);
    }
    let group = null;
    for (let i = 1; i < plan.segs.length; i++) {
        const isLink = pieces[i].length === 1 && pieces[i][0] instanceof HTMLElement && pieces[i][0].matches('.body-inline-link, a') && links.includes(pieces[i][0]);
        if (isLink) {
            if (!group) {
                group = div('ddx-part ddx-links');
                body.append(group);
                group.append(sr(SEP));
            }
            else
                group.append(sr(SEP));
            group.append(pieces[i][0]);
        }
        else {
            group = null;
            const part = div(i === 1 ? 'ddx-part ddx-part--rule' : 'ddx-part ddx-part--steps');
            part.append(sr(SEP), ...pieces[i]);
            body.append(part);
        }
    }
    return details;
}
// ---------------------------------------------------------------- the name as a link
/** Which of a line's consult links its name opens: only when they all point to one consult. Ids read "tree" or "tree/node/x". */
export function consultForName(linkIds) {
    if (new Set(linkIds.map((id) => id.split('/')[0])).size !== 1)
        return -1;
    const bare = linkIds.findIndex((id) => !id.includes('/'));
    return bare < 0 ? 0 : bare;
}
/** The bold name of a "**Name** — Clue: ... · Rule out: ..." line (after its "- " or "1." marker), else null. */
function clueLineName(p) {
    const strong = p.querySelector(':scope > strong');
    if (!strong || strong.children.length)
        return null;
    let lead = '';
    for (let n = p.firstChild; n && n !== strong; n = n.nextSibling)
        lead += n.textContent ?? '';
    if (!/^\s*(?:-|\d{1,2}\.)?\s*$/.test(lead))
        return null;
    const rest = (p.textContent ?? '').slice(lead.length + (strong.textContent ?? '').length);
    return rest.startsWith(DASH_CLUE) && rest.includes(SEP + 'Rule out: ') ? strong : null;
}
/** Makes the name a link that clicks the line's own consult link. Leaves it alone when there is not exactly one consult. */
function linkName(line, strong) {
    const links = Array.from(line.querySelectorAll('[data-link-type="tree"][data-link-id]'));
    const at = consultForName(links.map((l) => l.dataset.linkId ?? ''));
    if (at < 0)
        return false;
    const own = links[at];
    const a = document.createElement('a');
    a.className = 'body-inline-link ddx-go';
    a.href = '#/tree/' + own.dataset.linkId;
    a.append(...Array.from(strong.childNodes));
    a.addEventListener('click', (e) => {
        e.preventDefault(); // no row toggle, no second route from the href
        e.stopPropagation();
        own.click();
    });
    strong.append(a);
    return true;
}
/** Draw every row of this body that has the exact shape and a recognised heading. Never throws; a row that cannot be drawn stays as it was. */
export function drawDiffRows(body) {
    if (!ddxRowsConfig.enabled)
        return;
    for (const p of Array.from(body.children)) {
        try {
            if (!isRowP(p) || p.dataset.ddx !== undefined)
                continue;
            const kind = kindAbove(p);
            if (!kind)
                continue;
            const before = p.textContent ?? '';
            const kids = Array.from(p.childNodes);
            let made = null;
            try {
                made = drawOne(p, kind);
                if (made && ddxRowsConfig.fault === 'throw')
                    throw new Error('fault');
                if (made && ddxRowsConfig.fault === 'mismatch')
                    made.append('x');
            }
            catch {
                made = null;
            }
            if (!made) {
                p.replaceChildren(...kids);
                continue;
            }
            if ((made.textContent ?? '') !== before) {
                p.replaceChildren(...kids);
                continue;
            }
            made.querySelector('summary > strong')?.classList.add('ddx-row__name');
            p.replaceWith(made);
        }
        catch { /* leave the row as built */ }
    }
    for (const line of Array.from(body.children)) {
        try {
            if (line.classList.contains('ddx-row')) {
                const strong = line.querySelector(':scope > summary > strong');
                if (strong && !strong.children.length && linkName(line, strong))
                    line.classList.add('ddx-row--go');
            }
            else if (line.tagName === 'P') {
                const strong = clueLineName(line);
                if (strong)
                    linkName(line, strong);
            }
        }
        catch { /* the name stays plain */ }
    }
}
// ---------------------------------------------------------------- search landing and print (no stored state)
const norm = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim();
/**
 * Which rows a Home-search landing opens. `texts` are the rows' full texts in order, `asked` the typed question, `preview` the
 * card's own words the engine matched (when it gave any). A landing opens the rows that hold the match so it is not left hidden:
 * the rows holding the preview; else the rows holding every word asked; else the rows holding the most of them (at least one).
 * No match words at all (the card matched on its title) opens nothing.
 */
export function rowsToOpenForLanding(texts, asked, preview) {
    const rows = texts.map(norm);
    const none = rows.map(() => false);
    const pv = preview ? norm(preview) : '';
    if (pv.length >= 4) {
        const hit = rows.map((t) => t.includes(pv));
        if (hit.some(Boolean))
            return hit;
    }
    const words = Array.from(new Set(norm(asked).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 3)));
    if (!words.length)
        return none;
    const score = rows.map((t) => words.filter((w) => t.includes(w)).length);
    const best = Math.max(...score);
    if (best === 0)
        return none;
    const all = score.map((s) => s === words.length);
    if (all.some(Boolean))
        return all;
    return score.map((s) => s === best);
}
/** Opens the rows of this card that hold a search landing's match. Returns the first opened row, if any. */
export function openRowsForLanding(card, asked, preview) {
    const rows = Array.from(card.querySelectorAll('details.ddx-row'));
    if (!rows.length)
        return null;
    const open = rowsToOpenForLanding(rows.map((r) => r.textContent ?? ''), asked, preview);
    let first = null;
    rows.forEach((r, i) => { if (open[i]) {
        r.open = true;
        first = first ?? r;
    } });
    return first;
}
/** Print: every row prints open, then goes back to how it was. The browser prints a closed <details> closed. */
let printHooked = false;
export function hookDiffRowPrint() {
    if (printHooked || typeof window === 'undefined')
        return;
    printHooked = true;
    window.addEventListener('beforeprint', () => {
        document.querySelectorAll('details.ddx-row:not([open])').forEach((d) => { d.open = true; d.dataset.ddxPrint = ''; });
    });
    window.addEventListener('afterprint', () => {
        document.querySelectorAll('details.ddx-row[data-ddx-print]').forEach((d) => { d.open = false; delete d.dataset.ddxPrint; });
    });
}
