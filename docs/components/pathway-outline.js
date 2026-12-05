// myMedKitt — Pathway outline: the whole consult on one page, behind a Cards | Outline layout switch.
// Cards is the normal view. Outline lists every node (title + its summary) under the consult's section labels.
import { buildOutline } from '../services/pathway-outline.js';
import { renderBodyText } from './text-renderer.js';
import { buildKindMark, DECISION_MAP_MARKS } from './contextual-toolbar.js';
import { OVERLAY_CLOSE_FLAG } from '../services/consult-history.js';
let open = false;
let anchorId = null;
let listening = false;
export function isOutlineOpen() {
    return open;
}
function paintSwitch(root = document) {
    root.querySelectorAll('.layout-switch__key').forEach((b) => {
        const on = (b.dataset.mode === 'outline') === open;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.classList.toggle('layout-switch__key--on', on);
    });
}
/** Append the Cards | Outline switch as the last row of the consult header plate. */
export function renderLayoutSwitch(header, handlers) {
    const row = document.createElement('div');
    row.className = 'layout-switch';
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', 'Layout');
    const keys = [
        ['cards', 'Cards', handlers.onCards],
        ['outline', 'Outline', handlers.onOutline],
    ];
    for (const [mode, label, handler] of keys) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'layout-switch__key';
        b.dataset.mode = mode;
        b.textContent = label;
        b.addEventListener('click', handler);
        row.appendChild(b);
    }
    header.appendChild(row);
    paintSwitch(row);
}
function scrollToCurrent(container) {
    const el = container.querySelector('.pathway-outline__item--current');
    if (!el)
        return;
    const header = container.querySelector('.consult-flow-header');
    const hh = header ? header.getBoundingClientRect().height : 0;
    const mRect = container.getBoundingClientRect();
    const at = (node, gap) => container.scrollTop + (node.getBoundingClientRect().top - mRect.top) - hh - gap;
    const sec = el.closest('.pathway-outline__section');
    let top = sec ? at(sec, 10) : at(el, 70);
    const elBottom = el.getBoundingClientRect().bottom - mRect.top - (top - container.scrollTop);
    if (elBottom > container.clientHeight - 130)
        top = at(el, 90);
    container.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
}
/** Scroll the active card just below the sticky header, instantly. */
function scrollActiveCard(container) {
    const active = container.querySelector('.decision-card--active');
    if (!active)
        return;
    const card = active.closest('.active-card-wrap') ?? active;
    const header = container.querySelector('.consult-flow-header');
    const hh = header ? header.getBoundingClientRect().height : 0;
    const top = container.scrollTop + (card.getBoundingClientRect().top - container.getBoundingClientRect().top) - hh - 12;
    container.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
}
function build(config, activeId, onPick) {
    const root = document.createElement('section');
    root.className = 'pathway-outline';
    root.setAttribute('aria-label', 'Pathway outline');
    for (const s of buildOutline(config.nodes, config.moduleLabels ?? [])) {
        const sec = document.createElement('div');
        sec.className = 'pathway-outline__section';
        if (s.label) {
            const h = document.createElement('h3');
            h.className = 'pathway-outline__heading';
            const num = document.createElement('span');
            num.className = 'pathway-outline__num';
            num.textContent = `§${s.module}`;
            h.append(num, document.createTextNode(s.label));
            sec.appendChild(h);
        }
        const list = document.createElement('div');
        list.className = 'pathway-outline__list';
        for (const it of s.items) {
            const item = document.createElement('article');
            item.className = 'pathway-outline__item';
            item.dataset.nodeId = it.id;
            item.tabIndex = 0;
            item.setAttribute('role', 'button');
            const stn = document.createElement('i');
            stn.className = `pathway-outline__stn pathway-outline__stn--${it.kind}`;
            stn.setAttribute('aria-hidden', 'true');
            if (it.kind !== 'info')
                stn.appendChild(buildKindMark(it.kind, DECISION_MAP_MARKS[it.kind]));
            item.appendChild(stn);
            const title = document.createElement('h4');
            title.className = 'pathway-outline__title';
            title.textContent = it.title;
            if (it.id === activeId) {
                item.classList.add('pathway-outline__item--current');
                item.setAttribute('aria-current', 'step');
                const here = document.createElement('span');
                here.className = 'pathway-outline__here';
                here.textContent = '· You are here';
                title.append(' ', here);
            }
            item.appendChild(title);
            if (it.safety) {
                const safety = document.createElement('div');
                safety.className = 'pathway-outline__safety';
                safety.textContent = it.safety === 'critical' ? 'Critical Safety Point' : 'Safety Consideration';
                item.appendChild(safety);
            }
            if (it.summary) {
                const answer = document.createElement('div');
                answer.className = 'pathway-outline__answer';
                renderBodyText(answer, it.summary);
                item.appendChild(answer);
            }
            item.addEventListener('click', (e) => {
                if (e.target.closest('a, button, .body-inline-link, .cite-link'))
                    return;
                onPick(it.id);
            });
            item.addEventListener('keydown', (e) => {
                if (e.target !== item)
                    return;
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onPick(it.id);
                }
            });
            list.appendChild(item);
        }
        sec.appendChild(list);
        root.appendChild(sec);
    }
    return root;
}
function insert(container, config, activeId) {
    const stack = container.querySelector('.card-stack-container');
    if (!stack)
        return false;
    container.querySelector('.pathway-outline')?.remove();
    const root = build(config, activeId, (id) => {
        closeOutline(container);
        if (id === activeId)
            scrollActiveCard(container);
        else
            window.dispatchEvent(new CustomEvent('medkitt-jump-node', { detail: id }));
    });
    stack.insertAdjacentElement('beforebegin', root);
    stack.setAttribute('data-layout', 'outline');
    return true;
}
function ensureListener() {
    if (listening)
        return;
    listening = true;
    // Back (system gesture or browser button) dispatches a hashchange to dismiss overlays.
    window.addEventListener('hashchange', (ev) => {
        if (!open)
            return;
        const c = document.getElementById('main-content');
        // Back gesture: consult-history marks its synthetic hashchange. Close and return to the card.
        if (c && ev[OVERLAY_CLOSE_FLAG]) {
            closeOutline(c);
            return;
        }
        // A real route change: drop the outline without scrolling whatever page the router rendered.
        forget();
        document.querySelector('.pathway-outline')?.remove();
        document.querySelector('.card-stack-container[data-layout]')?.removeAttribute('data-layout');
        paintSwitch();
    });
}
/** Forget the open state without touching the DOM (a different consult or a hard re-render). */
export function forget() {
    open = false;
    anchorId = null;
}
export function openOutline(container, config, activeNodeId) {
    ensureListener();
    open = true;
    anchorId = activeNodeId;
    if (!insert(container, config, activeNodeId)) {
        forget();
        return;
    }
    paintSwitch();
    scrollToCurrent(container);
}
export function closeOutline(container) {
    const wasOpen = open;
    forget();
    container.querySelector('.pathway-outline')?.remove();
    container.querySelector('.card-stack-container')?.removeAttribute('data-layout');
    paintSwitch();
    if (wasOpen)
        scrollActiveCard(container);
}
/** After renderFlow rebuilt the page: keep the outline if the active card is still the one it was opened on. */
export function reattachOutline(container, config, activeNodeId) {
    if (!open)
        return;
    if (activeNodeId !== anchorId || !insert(container, config, activeNodeId))
        forget();
    // renderFlow painted the header while the outline was still open: repaint for the state we ended in.
    paintSwitch();
}
