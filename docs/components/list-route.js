// Consult list subtitles ("A → B → C") drawn as numbered stops joined by a short rail.
// Text is never rewritten: pieces and typed arrows stay in the DOM; numbers are aria-hidden markup.
export const MAX_PIECE = 42;
const SPLIT = /(\s*(?:→|⇒|->)\s*)/;
export function splitRoute(text) {
    if (!text)
        return null;
    const parts = text.split(SPLIT);
    const pieces = parts.filter((_, i) => i % 2 === 0);
    const seps = parts.filter((_, i) => i % 2 === 1);
    if (pieces.length < 3)
        return null;
    if (pieces.some((p) => !p.trim() || p.length > MAX_PIECE))
        return null;
    return { pieces, seps };
}
let observer = null;
let fontsHooked = false;
function markRoute(route) {
    const segs = Array.from(route.children);
    segs.forEach((s) => s.classList.remove('list-route__seg--eol'));
    for (let i = 0; i < segs.length - 1; i++) {
        if (segs[i + 1].offsetTop > segs[i].offsetTop + 2)
            segs[i].classList.add('list-route__seg--eol');
    }
}
function registerRoute(route) {
    if (!observer && typeof ResizeObserver !== 'undefined') {
        observer = new ResizeObserver((entries) => {
            for (const entry of entries) {
                const target = entry.target;
                if (!target.isConnected)
                    observer?.unobserve(target);
                else
                    markRoute(target);
            }
        });
    }
    observer?.observe(route);
    if (!fontsHooked && typeof document !== 'undefined' && document.fonts?.ready) {
        fontsHooked = true;
        const markAll = () => {
            document.querySelectorAll('.list-route').forEach((r) => markRoute(r));
        };
        document.fonts.ready.then(markAll);
        document.fonts.addEventListener?.('loadingdone', markAll);
    }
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
    let rebuilt = '';
    pieces.forEach((piece, i) => {
        const seg = document.createElement('span');
        seg.className = 'list-route__seg';
        const stop = document.createElement('span');
        stop.className = 'list-route__stop';
        const n = document.createElement('span');
        n.className = 'list-route__n';
        n.setAttribute('aria-hidden', 'true');
        n.textContent = String(i + 1);
        stop.appendChild(n);
        stop.appendChild(document.createTextNode(piece));
        seg.appendChild(stop);
        rebuilt += piece;
        if (i < pieces.length - 1) {
            const link = document.createElement('span');
            link.className = 'list-route__link';
            link.textContent = seps[i];
            seg.appendChild(link);
            rebuilt += seps[i];
        }
        route.appendChild(seg);
    });
    // Rehearsal: text without the numbers must equal the original exactly.
    const probe = route.cloneNode(true);
    probe.querySelectorAll('.list-route__n').forEach((x) => x.remove());
    if (probe.textContent !== raw || rebuilt !== raw)
        return false;
    el.textContent = '';
    el.appendChild(route);
    el.classList.add('list-route-host');
    registerRoute(route);
    return true;
}
