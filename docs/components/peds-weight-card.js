// Pediatric weight card: the DOM side. A weight typed into the Pediatric Dose Calculator gives condition keys and the
// card for that condition and weight, between the weight field and the medication picker. DOM APIs only (no innerHTML).
// Every clinical string comes from peds-weight-card-data.ts, which reads the app's two existing sources.
import { buildCardModel, CARD_KEYS, leftOutText, parseCardHash } from './peds-weight-card-data.js';
const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls)
        e.className = cls;
    if (text !== undefined)
        e.textContent = text;
    return e;
};
/** Condition keys: raised paper keys, the lit one is raised umber (where you are). */
function keyRow(model, sel, onPick) {
    const row = el('div', 'pwc__keys');
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', 'Clinical condition');
    for (const k of CARD_KEYS) {
        const b = el('button', 'pwc__key' + (k === sel ? ' pwc__key--lit' : ''), model.labels[k]);
        b.type = 'button';
        b.dataset.c = k;
        b.setAttribute('aria-pressed', k === sel ? 'true' : 'false');
        b.addEventListener('click', () => onPick(k));
        row.appendChild(b);
    }
    return row;
}
/** Equipment sizes as plates in a 2-column grid. A long value, or an odd last plate, spans the row. */
function plateGrid(plates) {
    const grid = el('div', 'pwc__plates');
    const normal = [];
    for (const pl of plates) {
        const wide = pl.value.length > 9;
        const p = el('div', 'pwc__plate' + (wide ? ' pwc__plate--wide' : ''));
        p.dataset.id = pl.id;
        p.append(el('span', 'pwc__pname', pl.name), el('span', 'pwc__pval', pl.value), el('span', 'pwc__pbasis', pl.basis));
        grid.appendChild(p);
        if (!wide)
            normal.push(p);
    }
    if (normal.length % 2 === 1)
        normal[normal.length - 1].classList.add('pwc__plate--wide');
    return grid;
}
function noteCell(r) {
    const parts = [];
    if (r.capLine)
        parts.push(el('span', 'pwc__capline', r.capLine));
    if (r.concLine)
        parts.push(el('span', 'pwc__conc', r.concLine));
    if (r.note) {
        const n = el('span', 'pwc__noteline');
        if (r.notePrefix)
            n.append(el('strong', undefined, r.notePrefix), document.createTextNode(' ' + r.note));
        else
            n.textContent = r.note;
        parts.push(n);
    }
    return parts;
}
function drugTable(rows, w, withCondition) {
    const t = el('table', 'pwc__table');
    const cg = el('colgroup');
    for (const c of ['name', 'dose', 'basis'])
        cg.appendChild(el('col', 'pwc__col-' + c));
    t.appendChild(cg);
    const tr = el('tr');
    for (const h of ['Item', `At ${w} kg`, 'Per kg and max']) {
        const th = el('th', undefined, h);
        th.scope = 'col';
        tr.appendChild(th);
    }
    const thead = el('thead');
    thead.appendChild(tr);
    t.appendChild(thead);
    const tb = el('tbody');
    rows.forEach((r, i) => {
        const alt = i % 2 ? ' pwc__alt' : '';
        const row = el('tr', 'pwc__row' + alt);
        row.dataset.id = r.id;
        const c1 = el('td', 'pwc__name');
        c1.appendChild(el('span', 'pwc__drug', r.name));
        const sub = (withCondition ? [r.condition, r.indication] : [r.indication]).filter(Boolean).join(' · ');
        if (sub)
            c1.appendChild(el('span', 'pwc__sub', sub));
        const c2 = el('td', 'pwc__dosecell');
        for (const l of r.lines) {
            const ln = el('span', 'pwc__line');
            if (l.label)
                ln.appendChild(el('span', 'pwc__lab', l.label));
            ln.appendChild(el('span', 'pwc__dose', l.dose));
            if (l.ml)
                ln.appendChild(el('span', 'pwc__ml', l.ml));
            c2.appendChild(ln);
        }
        if (r.route)
            c2.appendChild(el('span', 'pwc__route', r.route));
        const c3 = el('td', 'pwc__basis');
        c3.appendChild(el('span', 'pwc__rule', r.rule));
        if (r.max)
            c3.appendChild(el('span', 'pwc__max', 'max ' + r.max));
        row.append(c1, c2, c3);
        tb.appendChild(row);
        const parts = noteCell(r);
        if (parts.length) {
            row.classList.add('pwc__row--hasnote');
            const nr = el('tr', 'pwc__noterow' + alt);
            const nc = el('td');
            nc.colSpan = 3;
            nc.append(...parts);
            nr.appendChild(nc);
            tb.appendChild(nr);
        }
    });
    t.appendChild(tb);
    return t;
}
function alertGlyph() {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    for (const [k, v] of Object.entries({ viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }))
        svg.setAttribute(k, v);
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3');
    svg.appendChild(path);
    for (const [y1, y2] of [['9', '13'], ['17', '17.01']]) {
        const ln = document.createElementNS(NS, 'line');
        ln.setAttribute('x1', '12');
        ln.setAttribute('x2', '12');
        ln.setAttribute('y1', y1);
        ln.setAttribute('y2', y2);
        svg.appendChild(ln);
    }
    return svg;
}
function drawCard(m, key) {
    const S = m.sections[key];
    const card = el('div', 'pwc__card');
    card.dataset.key = key;
    const band = el('div', 'pwc__band');
    if (m.zone) {
        const dot = el('span', 'pwc__dot');
        dot.style.background = m.zone.bgHex; // the engine's own zone colour
        band.appendChild(dot);
    }
    band.appendChild(el('span', 'pwc__head', m.header));
    card.appendChild(band);
    if (!m.inZone)
        for (const f of m.flags)
            card.appendChild(el('p', 'pwc__flag', f));
    if (S.plates.length) {
        if (S.plateTitle)
            card.appendChild(el('h3', 'pwc__h', S.plateTitle));
        card.appendChild(plateGrid(S.plates));
    }
    if (S.rows.length) {
        if (S.rowTitle)
            card.appendChild(el('h3', 'pwc__h', S.rowTitle));
        card.appendChild(drugTable(S.rows, m.weightKg, key === 'az'));
    }
    if (S.notes.length) {
        const notes = el('div', 'pwc__notes');
        for (const n of S.notes)
            notes.appendChild(el('p', undefined, n));
        card.appendChild(notes);
    }
    const left = leftOutText(m.leftOut);
    if (left) {
        // Danger tier 2 ("verify first"): wash, red edge, dark-red text, with an alert glyph.
        const p = el('p', 'pwc__left');
        p.append(alertGlyph(), document.createTextNode(left));
        card.appendChild(p);
    }
    return card;
}
/**
 * Mount on the standard (non-custom) render path of the Pediatric Dose Calculator. With no weight the DOM is exactly
 * today's; with a weight the card appears after the weight field and the picker and result move below it.
 */
export function mountPedsWeightCard(refs) {
    const { container, header, desc, sentinel, scoreDisplay, form, citations, def } = refs;
    const weightField = form.querySelector('.calculator-field');
    const input = weightField?.querySelector('input.calculator-number-input');
    if (!weightField || !input)
        return;
    const maxKg = parseFloat(input.max) || 9999;
    const arrival = parseCardHash(window.location.hash, maxKg);
    let sel = arrival.key;
    let host = null;
    let scrollToCard = arrival.weightKg !== null; // only when the link brought a weight, and only after the first draw
    let frame = 0;
    const remove = () => {
        if (!host)
            return;
        host.remove();
        host = null;
        form.classList.remove('pwc-on');
        header.after(desc, sentinel, scoreDisplay); // exactly today's order
    };
    const draw = (focusKey) => {
        frame = 0;
        if (!container.isConnected)
            return;
        const w = parseFloat(input.value);
        if (!(w > 0)) {
            remove();
            return;
        }
        const model = buildCardModel(w, def);
        if (!model) {
            remove();
            return;
        }
        const first = host === null;
        if (!host) {
            host = el('div', 'pwc');
            form.classList.add('pwc-on');
            weightField.after(host);
            form.after(sentinel, scoreDisplay);
            citations.after(desc);
        }
        host.replaceChildren(keyRow(model, sel, (k) => { sel = k; schedule(k); }), drawCard(model, sel));
        if (focusKey)
            host.querySelector(`[data-c="${focusKey}"]`)?.focus();
        if (first && scrollToCard) {
            scrollToCard = false;
            const card = host.querySelector('.pwc__card');
            if (card) {
                card.style.scrollMarginTop = '36px';
                card.scrollIntoView({ block: 'start' });
            }
        }
    };
    const schedule = (focusKey) => {
        if (frame)
            cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => draw(focusKey));
    };
    // Key taps never write the hash and never push history. A weight typed (or prefilled) takes the normal input path.
    input.addEventListener('input', () => schedule());
    if (arrival.weightKg !== null) {
        input.value = String(arrival.weightKg);
        input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    else if (parseFloat(input.value) > 0) {
        schedule(); // a weight carried from an earlier entry
    }
}
