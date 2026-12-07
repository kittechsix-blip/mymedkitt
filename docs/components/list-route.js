// Consult list subtitles ("A → B → C") drawn as plain text where each piece plus its following arrow is one
// atomic inline-block segment, so a wrapped line breaks only AFTER an arrow, never before one. Arrows are umber.
// Text is never rewritten: pieces and typed arrows stay in the DOM byte for byte.
const SPLIT = /(\s*(?:→|⇒|->)\s*)/;
export function splitRoute(text) {
    if (!text)
        return null;
    const parts = text.split(SPLIT);
    const pieces = parts.filter((_, i) => i % 2 === 0);
    const seps = parts.filter((_, i) => i % 2 === 1);
    if (pieces.length < 2)
        return null;
    if (pieces.some((p) => !p.trim()))
        return null;
    return { pieces, seps };
}
export function drawListRoute(el) {
    if (el.children.length)
        return false;
    const raw = el.textContent ?? '';
    const split = splitRoute(raw);
    if (!split)
        return false;
    const { pieces, seps } = split;
    const route = document.createElement('span');
    route.className = 'list-route';
    pieces.forEach((piece, i) => {
        const seg = document.createElement('span');
        seg.className = 'list-route__seg';
        seg.appendChild(document.createTextNode(piece));
        if (i < pieces.length - 1) {
            const arrow = document.createElement('span');
            arrow.className = 'list-route__arrow';
            arrow.textContent = seps[i];
            seg.appendChild(arrow);
        }
        route.appendChild(seg);
    });
    // Rehearsal: the drawn text must equal the original exactly.
    if (route.textContent !== raw)
        return false;
    el.textContent = '';
    el.appendChild(route);
    el.classList.add('list-route-host');
    return true;
}
