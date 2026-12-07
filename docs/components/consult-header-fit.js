// Consult header fit: on phones the Cards/Outline switch sits beside the title. When the title would need
// more than ~3 lines in that space, mark the header "long" so CSS drops the switch under the title.
// No top-level DOM access: importable under plain node (see scripts/consult-header-fit.test.ts).
const LONG_CLASS = 'consult-flow-header--long-title';
const FALLBACK_LINE_HEIGHT = 26;
export function titleNeedsOwnRow(titleHeight, lineHeight) {
    const lh = Number.isFinite(lineHeight) && lineHeight > 0 ? lineHeight : FALLBACK_LINE_HEIGHT;
    return titleHeight > lh * 3.2;
}
let queued = false;
let installed = false;
function measure() {
    queued = false;
    // no :has() in script (throws on iOS Safari before 15.4): find the header, then test for its Exit child
    const header = document.querySelector('.consult-flow-header');
    if (!header || !header.querySelector(':scope > .consult-flow-header__exit'))
        return;
    const title = header.querySelector(':scope > .consult-flow-header__title');
    if (!title)
        return;
    header.classList.remove(LONG_CLASS);
    const lh = parseFloat(getComputedStyle(title).lineHeight);
    if (titleNeedsOwnRow(title.getBoundingClientRect().height, lh))
        header.classList.add(LONG_CLASS);
}
export function scheduleConsultHeaderFit() {
    if (!installed) {
        installed = true;
        window.addEventListener('resize', scheduleConsultHeaderFit);
        document.fonts?.ready.then(scheduleConsultHeaderFit);
    }
    if (queued)
        return;
    queued = true;
    requestAnimationFrame(measure);
}
