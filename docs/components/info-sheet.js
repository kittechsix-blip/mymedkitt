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
