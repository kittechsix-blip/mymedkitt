// myMedKitt — answer-line emphasis.
// Picks doses and thresholds out of a card's answer line by WEIGHT only (a <span class="card-dose">).
// The text is never changed: the pieces always concatenate back to the exact input, so every digit,
// unit and < > >= <= sign survives. A miss is harmless (no emphasis); a false hit only makes a number
// heavier. Absence of weight must never be read as "not a dose".
//
//   1. a number, or a range of two numbers, directly followed by a unit (mg, mcg, g, kg, mL, L, dL,
//      units, U, IU, mEq, mmol, mmHg, %, min, h, hr, sec, s, dose(s)) with optional per-unit tails
//      (/kg /min /hr /day ...). An interval prefix "q" is included (q5min is one piece).
//   2. a comparison sign (< > <= >= ≤ ≥) then a number, with an optional unit.
const UNIT = '(?:mg|mcg|ug|\\u00B5g|g|kg|mL|ml|L|dL|[Uu]nits?|U|IU|mEq|mmol|mmHg|%|min|hrs?|h|sec|s|doses?)';
const TAIL = '(?:\\/(?:kg|min|hr|h|day|dL|L|dose|mL|m2|m\\u00B2))*';
const NUM = '\\d+(?:[.,]\\d+)?';
const RANGE = NUM + '(?:\\s?[\\u2013\\u2014-]\\s?' + NUM + ')?';
const DOSE = '(?<![\\d.A-Za-z])q?' + RANGE + '\\s?' + UNIT + TAIL + '(?![A-Za-z])';
const CMP = '(?:[<>]=?|\\u2264|\\u2265)\\s?' + NUM + '(?:\\s?' + UNIT + TAIL + '(?![A-Za-z]))?';
const RX = new RegExp('(' + CMP + '|' + DOSE + ')', 'g');
/** Text inside these is already styled or interactive: leave it alone. */
const SKIP_SELECTOR = 'button, a, strong, b, .card-dose, .dose-calc-link, .body-inline-link, .cite-link';
/** An answer over this many characters is set one step smaller so it stays a few lines. */
export const LONG_ANSWER_CHARS = 140;
/** Split text into plain and dose pieces. Joining the pieces gives back `text` exactly. */
export function splitDoses(text) {
    const pieces = [];
    const rx = new RegExp(RX.source, 'g');
    let last = 0;
    let m;
    while ((m = rx.exec(text)) !== null) {
        if (m[0] === '') {
            rx.lastIndex++;
            continue;
        }
        if (m.index > last)
            pieces.push({ text: text.slice(last, m.index), dose: false });
        pieces.push({ text: m[0], dose: true });
        last = m.index + m[0].length;
    }
    if (last < text.length)
        pieces.push({ text: text.slice(last), dose: false });
    return pieces;
}
/** Wrap the doses inside `root`'s text nodes (skipping links, buttons and bold) in span.card-dose. */
export function emphasizeDoses(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => (n.parentElement && n.parentElement.closest(SKIP_SELECTOR))
            ? NodeFilter.FILTER_REJECT
            : NodeFilter.FILTER_ACCEPT,
    });
    const nodes = [];
    while (walker.nextNode())
        nodes.push(walker.currentNode);
    for (const tn of nodes) {
        const pieces = splitDoses(tn.nodeValue ?? '');
        if (!pieces.some((p) => p.dose))
            continue;
        const frag = document.createDocumentFragment();
        for (const p of pieces) {
            if (p.dose) {
                const span = document.createElement('span');
                span.className = 'card-dose';
                span.textContent = p.text;
                frag.appendChild(span);
            }
            else {
                frag.appendChild(document.createTextNode(p.text));
            }
        }
        tn.parentNode?.replaceChild(frag, tn);
    }
}
/** Mark `answerEl` as the card's answer line: hero class, long flag, dose weight. */
export function markAnswerLine(answerEl) {
    answerEl.classList.add('card-answer');
    if ((answerEl.textContent ?? '').length > LONG_ANSWER_CHARS)
        answerEl.classList.add('card-answer--long');
    emphasizeDoses(answerEl);
}
