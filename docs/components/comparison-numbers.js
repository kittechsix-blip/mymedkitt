// MedKitt — numbers in comparison tables are set in the data face.
// Pure splitter plus a DOM walker; visible text is never changed.
const NUMERIC_RUN = /(?<![A-Za-z\d.])\d+(?:[.,]\d+)?(?:\s?[–—-]\s?\d+(?:[.,]\d+)?)?(?![A-Za-z]*\d)/g;
export function splitNumericRuns(text) {
    const pieces = [];
    let last = 0;
    for (const m of text.matchAll(NUMERIC_RUN)) {
        const index = m.index ?? 0;
        if (index > last)
            pieces.push({ text: text.slice(last, index), num: false });
        pieces.push({ text: m[0], num: true });
        last = index + m[0].length;
    }
    if (last < text.length)
        pieces.push({ text: text.slice(last), num: false });
    return pieces;
}
export function wrapNumericRuns(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode())
        nodes.push(walker.currentNode);
    for (const node of nodes) {
        const pieces = splitNumericRuns(node.nodeValue ?? '');
        if (!pieces.some((p) => p.num))
            continue;
        const frag = document.createDocumentFragment();
        for (const p of pieces) {
            if (p.num) {
                const span = document.createElement('span');
                span.className = 'info-page-comparison-num';
                span.textContent = p.text;
                frag.appendChild(span);
            }
            else {
                frag.appendChild(document.createTextNode(p.text));
            }
        }
        node.parentNode?.replaceChild(frag, node);
    }
}
