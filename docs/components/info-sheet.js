/**
 * Info pages as framed reference sheets: DOM helpers only (no app imports, so node can import this in tests).
 * Chrome only: wraps a leading list marker in a span (visible text unchanged) and builds the
 * "On this page" strip from the page's own section headings.
 */
const MARK = /^(\s*)([-•–]|\d{1,2}[.)])(\s+)/;
/** The leading list marker (with surrounding whitespace) of a line, or null. */
export function listMarkerLead(text) {
    const m = MARK.exec(text);
    return m ? m[0] : null;
}
/**
 * Wrap a paragraph's leading list marker in .info-sheet-mk. The characters stay in the DOM
 * (not aria-hidden, selectable), so textContent is byte-identical before and after.
 */
export function markListLine(p) {
    const t = p.firstChild;
    if (!t || t.nodeType !== 3)
        return;
    const text = t;
    const m = MARK.exec(text.data);
    if (!m)
        return;
    const lead = m[0];
    const span = document.createElement('span');
    span.className = /\d/.test(m[2]) ? 'info-sheet-mk info-sheet-mk--n' : 'info-sheet-mk';
    span.textContent = lead;
    text.data = text.data.slice(lead.length);
    p.insertBefore(span, text);
    p.classList.add('info-sheet-li');
}
/**
 * Route map: marks a run of sections whose headings are numbered 1, 2, 3... as stations.
 * Adds classes only (info-route-station, --first, --last); text is never touched. Idempotent.
 */
export function markRouteStations(sections) {
    let run = [];
    let marked = false;
    const finish = () => {
        if (run.length > 1) {
            run.forEach((s) => s.classList.add('info-route-station'));
            run[0].classList.add('info-route-station--first');
            run[run.length - 1].classList.add('info-route-station--last');
            marked = true;
        }
        run = [];
    };
    for (const section of sections) {
        const title = section.querySelector(':scope > .info-page-section-heading');
        const m = /^(\d{1,2})\s*[.·)]\s+/.exec(title?.textContent?.trim() ?? '');
        // a section holding a framed table sits on the mat, not on the rail: it ends the run
        const n = m && !section.querySelector('.info-page-comparison-wrap') ? Number(m[1]) : 0;
        if (n !== run.length + 1)
            finish();
        if (n === run.length + 1)
            run.push(section);
    }
    finish();
    return marked;
}
/** "On this page" chip strip; null when fewer than 3 headed sections. */
export function buildSheetStrip(sections, header) {
    if (sections.length < 3)
        return null;
    const nav = document.createElement('nav');
    nav.className = 'info-sheet-toc';
    nav.setAttribute('aria-label', 'On this page');
    const row = document.createElement('div');
    row.className = 'info-sheet-toc__row';
    const label = document.createElement('span');
    label.className = 'info-sheet-toc__label';
    label.textContent = 'On this page';
    row.appendChild(label);
    for (const s of sections) {
        const heading = s.querySelector(':scope > .info-page-section-heading');
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'info-sheet-toc__chip';
        b.textContent = heading ? heading.textContent : '';
        b.addEventListener('click', () => {
            s.style.scrollMarginTop = `${header.getBoundingClientRect().height + 10}px`;
            s.scrollIntoView({ behavior: 'auto', block: 'start' });
            s.classList.add('cite-highlight');
            setTimeout(() => s.classList.remove('cite-highlight'), 1200);
        });
        row.appendChild(b);
    }
    nav.appendChild(row);
    return nav;
}
const SVG_NS = 'http://www.w3.org/2000/svg';
const TRICK_LABEL = { 'Accomplishes:': 'lead', 'How to:': 'how', 'Do NOT use if:': 'avoid', 'Equipment:': 'equip' };
/** Drawn book mark for the Source line (no words, decorative). */
function trickBook() {
    const s = document.createElementNS(SVG_NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('class', 'workshop-card__book');
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('fill', 'none');
    s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', '1.8');
    s.setAttribute('stroke-linecap', 'round');
    s.setAttribute('stroke-linejoin', 'round');
    for (const d of ['M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5v13c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z', 'M12 6v13.5']) {
        const p = document.createElementNS(SVG_NS, 'path');
        p.setAttribute('d', d);
        s.appendChild(p);
    }
    return s;
}
/**
 * Dress a Tricks of the Trade section as a workshop card. Classes and one decorative svg only:
 * no text is changed, moved or removed. Classifies direct `p.info-page-text` children by the labels the
 * data already carries ("Accomplishes:", "How to:", "Equipment:", "_Source:"). Idempotent.
 */
export function dressTrickCard(sec) {
    if (sec.classList.contains('workshop-card'))
        return;
    sec.classList.add('workshop-card');
    let inHow = false;
    let last = null;
    const flush = () => {
        if (last)
            last.setAttribute('data-last', '');
        last = null;
        inHow = false;
    };
    for (const el of Array.from(sec.children)) {
        if (el.tagName !== 'P' || !el.classList.contains('info-page-text'))
            continue;
        const first = el.firstElementChild;
        const label = first && first.tagName === 'STRONG' ? (first.textContent ?? '').trim() : '';
        const kind = TRICK_LABEL[label];
        if (kind) {
            flush();
            el.classList.add('workshop-card__' + kind);
            inHow = kind === 'how';
            continue;
        }
        if (/^_Source:/.test((el.textContent ?? '').trim())) {
            flush();
            el.classList.add('workshop-card__source');
            el.insertBefore(trickBook(), el.firstChild);
            continue;
        }
        const mk = el.querySelector(':scope > .info-sheet-mk--n');
        if (inHow && mk) {
            const n = parseInt(mk.textContent ?? '', 10);
            if (n > 0) {
                el.classList.add('workshop-card__step');
                mk.setAttribute('data-n', String(n));
                last = el;
                continue;
            }
        }
        flush();
    }
    flush();
}
