// Stroke Intervention Calculator result: three blocks of "status heading, reason, two small lines".
// Presentation only: adds classes and a data-status attribute to the paragraphs the app already drew, never text or nodes.
// The small lines start with the labels in RX_META_LABELS (src/data/stroke-reperfusion.ts).
const META = ['Guideline strength:', 'Imaging needed:'];
const STATUS_WORDS = ['NOT ELIGIBLE', 'DISCUSS WITH NEURO-IR', 'ELIGIBLE', 'CONSIDER', 'INCOMPLETE'];
export function markRxResult(risk) {
    let afterHead = false;
    for (const p of Array.from(risk.children)) {
        if (p.tagName !== 'P')
            continue;
        const text = (p.textContent ?? '').trim();
        const head = p.firstElementChild?.tagName === 'STRONG' && p.childNodes.length === 1;
        p.classList.remove('rx-head', 'rx-reason', 'rx-meta', 'rx-terms', 'rx-foot');
        p.removeAttribute('data-status');
        if (text.startsWith('THIS SUPPORTS')) {
            p.classList.add('rx-foot');
            afterHead = false;
            continue;
        }
        if (head) {
            p.classList.add('rx-head');
            const status = STATUS_WORDS.find((s) => text.endsWith(': ' + s));
            if (status)
                p.setAttribute('data-status', status);
            afterHead = true;
            continue;
        }
        if (META.some((m) => text.startsWith(m))) {
            p.classList.add('rx-meta');
            continue;
        }
        if (text.startsWith('Terms:')) {
            p.classList.add('rx-terms');
            continue;
        }
        if (afterHead) {
            p.classList.add('rx-reason');
            afterHead = false;
        }
    }
}
