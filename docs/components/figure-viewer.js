// Every figure opens full size. A card, info-page or drug-window figure that the app cannot enlarge otherwise
// gets role=button and opens one viewer: the same file, larger, pinch / double-tap zoom, its own caption verbatim.
// The overlay carries the shipped class image-lightbox-overlay so consult-history gives it a history entry.
import { OVERLAY_CLOSE_FLAG, OVERLAY_SELECTOR } from '../services/consult-history.js';
import { fillImageCaption } from './image-credit.js';
let current = null;
// Body-level overlays that can sit beneath the viewer (same list as consult-history, minus the lightbox).
const UNDER = OVERLAY_SELECTOR.split(',').filter((s) => s !== '.image-lightbox-overlay').join(',');
// Back with the viewer over another overlay (drug window, info sheet): the overlay history answers Back with a flagged
// hashchange that closes EVERY overlay. Registered once at module load, in the capture phase, so it runs before any
// overlay's own listener: it closes only the viewer and stops the event.
if (typeof window !== 'undefined')
    window.addEventListener('hashchange', (e) => {
        if (!e[OVERLAY_CLOSE_FLAG] || !current || !current.under)
            return;
        e.stopImmediatePropagation();
        current.dismiss();
    }, true);
/** Make a figure's img open the full-size viewer on tap, Enter or Space. `caption` is shown verbatim under the picture. */
export function makeFigureFullSize(img, caption, link, credit) {
    if (link) {
        link.addEventListener('click', e => {
            if (link instanceof HTMLAnchorElement && e instanceof MouseEvent && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey))
                return;
            e.preventDefault();
            openViewer(img, caption, link, credit);
        });
        return;
    }
    img.setAttribute('role', 'button');
    img.setAttribute('tabindex', '0');
    img.setAttribute('aria-label', 'Open full size image: ' + img.alt);
    img.setAttribute('data-full-size', '');
    img.addEventListener('click', (e) => { e.preventDefault(); openViewer(img, caption, img, credit); });
    img.addEventListener('keydown', (e) => {
        if ((e.key !== 'Enter' && e.key !== ' ') || e.repeat)
            return;
        e.preventDefault();
        openViewer(img, caption, img, credit);
    });
}
function openViewer(img, caption, opener = img, credit) {
    if (current || document.querySelector('.image-lightbox-overlay'))
        return;
    const under = document.querySelector(UNDER) !== null;
    const overlay = document.createElement('div');
    overlay.className = 'image-lightbox-overlay figure-viewer';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Figure, full size');
    const bar = document.createElement('div');
    bar.className = 'figure-viewer-bar';
    const hint = document.createElement('span');
    hint.className = 'figure-viewer-hint';
    hint.textContent = 'Pinch or double-tap to zoom';
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'figure-viewer-close';
    close.textContent = 'Close';
    close.setAttribute('aria-label', 'Close full size image');
    bar.append(hint, close);
    const stage = document.createElement('div');
    stage.className = 'figure-viewer-stage';
    const box = document.createElement('div');
    box.className = 'figure-viewer-box';
    const big = document.createElement('img');
    big.className = 'figure-viewer-img';
    big.src = img.currentSrc || img.src;
    big.alt = img.alt || '';
    big.draggable = false;
    box.appendChild(big);
    stage.appendChild(box);
    const plate = document.createElement(credit ? 'div' : 'p');
    plate.className = 'figure-viewer-caption';
    if (credit)
        fillImageCaption(plate, caption, credit, img.alt);
    else
        plate.textContent = caption;
    overlay.append(bar, stage, plate);
    document.body.appendChild(overlay);
    // ---- zoom / pan (pointer events; touch-action none on the stage so the page behind never scrolls) ----
    const MAX = 8;
    let s = 1, tx = 0, ty = 0;
    const W = () => stage.clientWidth, H = () => stage.clientHeight;
    const clamp = () => {
        s = Math.min(MAX, Math.max(1, s));
        tx = Math.min(0, Math.max(W() - W() * s, tx));
        ty = Math.min(0, Math.max(H() - H() * s, ty));
    };
    const apply = () => { clamp(); box.style.transform = `translate(${tx}px,${ty}px) scale(${s})`; overlay.dataset.zoom = s.toFixed(2); };
    const zoomAt = (ns, px, py) => {
        const k = Math.min(MAX, Math.max(1, ns)) / s;
        tx = px - (px - tx) * k;
        ty = py - (py - ty) * k;
        s *= k;
        apply();
    };
    const rel = (e) => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const ptrs = new Map();
    let pinch = null;
    let lastTap = null;
    let moved = 0;
    stage.addEventListener('pointerdown', (e) => {
        try {
            stage.setPointerCapture(e.pointerId);
        }
        catch { /* not capturable */ }
        ptrs.set(e.pointerId, rel(e));
        moved = 0;
        if (ptrs.size === 2) {
            const [a, b] = [...ptrs.values()];
            pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, s };
        }
    });
    stage.addEventListener('pointermove', (e) => {
        const prev = ptrs.get(e.pointerId);
        if (!prev)
            return;
        const [px, py] = rel(e), [ox, oy] = prev;
        if (ptrs.size === 2 && pinch) {
            ptrs.set(e.pointerId, [px, py]);
            const [a, b] = [...ptrs.values()];
            const d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
            zoomAt(pinch.s * d / pinch.d, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
        }
        else if (ptrs.size === 1) {
            moved += Math.abs(px - ox) + Math.abs(py - oy);
            ptrs.set(e.pointerId, [px, py]);
            if (s > 1) {
                tx += px - ox;
                ty += py - oy;
                apply();
            }
        }
    });
    const up = (e) => {
        const pos = ptrs.get(e.pointerId);
        if (!pos)
            return;
        const [px, py] = pos;
        const wasOne = ptrs.size === 1;
        ptrs.delete(e.pointerId);
        if (ptrs.size < 2)
            pinch = null;
        if (wasOne && moved < 10 && e.type === 'pointerup') {
            const now = Date.now();
            if (lastTap && now - lastTap.t < 320 && Math.hypot(px - lastTap.x, py - lastTap.y) < 40) {
                lastTap = null;
                if (s > 1.05) {
                    s = 1;
                    tx = 0;
                    ty = 0;
                    apply();
                }
                else
                    zoomAt(3, px, py);
            }
            else
                lastTap = { t: now, x: px, y: py };
        }
    };
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', up);
    stage.addEventListener('wheel', (e) => { e.preventDefault(); const [px, py] = rel(e); zoomAt(s * Math.exp(-e.deltaY * 0.0025), px, py); }, { passive: false });
    overlay.addEventListener('touchmove', (e) => { if (!plate.contains(e.target))
        e.preventDefault(); }, { passive: false });
    const onKey = (e) => {
        if (!overlay.isConnected) {
            document.removeEventListener('keydown', onKey, true);
            return;
        }
        if (e.key === 'Escape') {
            e.preventDefault();
            e.stopImmediatePropagation();
            dismiss();
        }
        else if (e.key === '+' || e.key === '=')
            zoomAt(s * 1.5, W() / 2, H() / 2);
        else if (e.key === '-')
            zoomAt(s / 1.5, W() / 2, H() / 2);
        else if (e.key === '0') {
            s = 1;
            tx = 0;
            ty = 0;
            apply();
        }
        else if (s > 1 && e.key.startsWith('Arrow')) {
            e.preventDefault();
            const d = 60;
            if (e.key === 'ArrowLeft')
                tx += d;
            if (e.key === 'ArrowRight')
                tx -= d;
            if (e.key === 'ArrowUp')
                ty += d;
            if (e.key === 'ArrowDown')
                ty -= d;
            apply();
        }
        else if (e.key === 'Tab') {
            e.preventDefault(); // focus stays inside the viewer: Close, then any caption links
            const stops = [close, ...plate.querySelectorAll('a')];
            const at = stops.indexOf(document.activeElement);
            stops[(at + (e.shiftKey ? stops.length - 1 : 1)) % stops.length].focus();
        }
    };
    const dismiss = () => {
        window.removeEventListener('hashchange', dismiss);
        document.removeEventListener('keydown', onKey, true);
        overlay.remove();
        current = null;
        try {
            if (opener.isConnected)
                opener.focus({ preventScroll: true });
        }
        catch { /* not focusable */ }
    };
    close.addEventListener('click', dismiss);
    window.addEventListener('hashchange', dismiss); // a route change, or the overlay-history Back when nothing is beneath
    document.addEventListener('keydown', onKey, true);
    current = { overlay, opener, under, dismiss };
    apply();
    close.focus({ preventScroll: true });
}
