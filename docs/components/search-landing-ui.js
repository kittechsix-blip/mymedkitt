// myMedKitt — the "You asked" strip drawn above a card that Home search landed on: the question as asked, and Other matches.
// DOM APIs only (textContent). The question is shown here and kept nowhere else (see services/search-asked.ts).
import { createIcon } from './tool-icons.js';
import { showDrugModal } from './drug-store.js';
import { router } from '../services/router.js';
import { recordRecent } from '../services/recent-answers.js';
import { noteSearchLanding, otherMatches } from '../services/search-asked.js';
/** Past this many characters the question takes the full width of the strip and the control moves up beside the label. */
const LONG_QUESTION = 44;
const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls)
        e.className = cls;
    if (text !== undefined)
        e.textContent = text;
    return e;
};
// ---------------------------------------------------------------------------
// Other matches: a bottom sheet (same family as the Tools drawer), closed by its control, Escape, the backdrop,
// Back (consult-history.ts gives every overlay in OVERLAY_SELECTOR a history entry) or any navigation.
// ---------------------------------------------------------------------------
let sheet = null;
export function closeOtherMatches() {
    sheet?.close();
}
function openMatch(ctx, r) {
    closeOtherMatches();
    recordRecent(r, Date.now()); // the result's own ids and titles only, never the question
    if (r.type === 'drug' && r.drugId) {
        showDrugModal(r.drugId, r.indication);
        return;
    }
    // The card this opens is a landing of the same search: it gets the strip too, so a second wrong guess is one tap as well.
    noteSearchLanding(ctx.asked, ctx.results, r, Date.now());
    router.navigate(r.route);
}
function openOtherMatches(ctx, matches, trigger) {
    if (sheet)
        return;
    const overlay = el('div', 'asked-sheet-overlay');
    const box = el('div', 'asked-sheet');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-labelledby', 'asked-sheet-title');
    const head = el('div', 'asked-sheet__head');
    const titles = el('div', 'asked-sheet__titles');
    const title = el('h2', 'asked-sheet__title', 'Other matches');
    title.id = 'asked-sheet-title';
    titles.append(title, el('p', 'asked-sheet__asked', ctx.asked));
    const closeBtn = el('button', 'asked-sheet__close');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.appendChild(closeIcon());
    head.append(titles, closeBtn);
    const list = el('ul', 'asked-sheet__list');
    for (const r of matches) {
        const li = el('li');
        const b = el('button', 'asked-sheet__item');
        b.type = 'button';
        b.appendChild(el('span', 'asked-sheet__item-title', r.label));
        if (r.sublabel)
            b.appendChild(el('span', 'asked-sheet__item-sub', r.sublabel));
        if (r.preview)
            b.appendChild(el('span', 'asked-sheet__item-preview', r.preview));
        b.addEventListener('click', () => openMatch(ctx, r));
        li.appendChild(b);
        list.appendChild(li);
    }
    box.append(head, list);
    overlay.appendChild(box);
    const focusables = () => Array.from(box.querySelectorAll('button'));
    const onKey = (ev) => {
        if (ev.key === 'Escape') {
            ev.preventDefault();
            ev.stopPropagation();
            close();
            return;
        }
        if (ev.key !== 'Tab')
            return;
        const f = focusables();
        if (!f.length)
            return;
        const first = f[0];
        const last = f[f.length - 1];
        const active = document.activeElement;
        if (ev.shiftKey && (active === first || !box.contains(active))) {
            ev.preventDefault();
            last.focus();
        }
        else if (!ev.shiftKey && (active === last || !box.contains(active))) {
            ev.preventDefault();
            first.focus();
        }
    };
    function close() {
        if (!sheet)
            return;
        sheet = null;
        document.removeEventListener('keydown', onKey, true);
        window.removeEventListener('hashchange', close);
        overlay.remove();
        trigger.setAttribute('aria-expanded', 'false');
        if (trigger.isConnected)
            trigger.focus(); // focus returns to the control that opened the sheet
    }
    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', (ev) => { if (ev.target === overlay)
        close(); });
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('hashchange', close);
    document.body.appendChild(overlay);
    trigger.setAttribute('aria-expanded', 'true');
    sheet = { overlay, close };
    closeBtn.focus();
}
function closeIcon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('class', 'plate-icon');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M6 6l12 12M18 6L6 18');
    svg.appendChild(path);
    return svg;
}
// ---------------------------------------------------------------------------
// The strip
// ---------------------------------------------------------------------------
/** The strip for a landed card. Always shows the question; shows Other matches only when the search had other results. */
export function buildAskedStrip(ctx) {
    const matches = otherMatches(ctx);
    const strip = el('div', 'asked-strip' + (ctx.asked.length > LONG_QUESTION ? ' asked-strip--long' : ''));
    strip.setAttribute('role', 'region');
    strip.setAttribute('aria-label', 'You asked');
    const icon = el('span', 'asked-strip__icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.appendChild(createIcon('search', 'plate-icon'));
    const text = el('div', 'asked-strip__text');
    text.append(el('span', 'asked-strip__label', 'You asked'), el('span', 'asked-strip__q', ctx.asked));
    strip.append(icon, text);
    if (matches.length) {
        const btn = el('button', 'asked-strip__btn');
        btn.type = 'button';
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.setAttribute('aria-expanded', 'false');
        btn.append(el('span', 'asked-strip__btn-text', 'Other matches'), el('span', 'asked-strip__count', String(matches.length)));
        btn.addEventListener('click', () => openOtherMatches(ctx, matches, btn));
        strip.appendChild(btn);
    }
    return strip;
}
