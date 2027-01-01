import { paintSpecialty } from '../services/pop-art.js';
import { diagnosisButton } from './rheum-diagnosis.js';
import { obPanel } from './ob-patient.js';
// myMedKitt — Specialty View (replaces category-view.ts)
// Header in specialty color, 3D consult buttons, specialty-aware order.
import { getSpecialtyCategories } from '../services/category-service.js';
import { isSharedMode, getSharedTreeIds } from '../services/shared-mode.js';
import { create3DButton, createPlateIcon } from './button-3d.js';
import { drawListRoute } from './list-route.js';
import { router } from '../services/router.js';
import { railLetters } from './specialty-rail-letters.js';
// Aborts the previous render's rail listeners (scroll/resize/input) before a new render.
let railAbort = null;
let dragging = false;
const PINNED_TREE_ORDER = {
    rheumatology: ['rheumatoid-arthritis', 'giant-cell-arteritis-pmr', 'systemic-lupus-erythematosus', 'systemic-vasculitis', 'systemic-sclerosis', 'inflammatory-myopathies', 'antiphospholipid-syndrome', 'acute-monoarthritis-hub', 'septic-arthritis'],
    psychiatry: [
        'psych-triage',
        'medical-clearance-psych',
        'acute-agitation',
        'acute-psychosis',
        'capacity-assessment',
        'catatonia',
        'psych-assessment',
        'psychiatry-assessment',
    ],
};
/** Render the specialty view into the given container */
export function renderSpecialtyView(container, categoryId) {
    if (railAbort) {
        railAbort.abort();
        railAbort = null;
    }
    dragging = false;
    container.innerHTML = '';
    const categories = getSpecialtyCategories();
    const category = categories.find(c => c.id === categoryId);
    if (!category) {
        renderNotFound(container, categoryId);
        return;
    }
    const wrapper = document.createElement('div');
    wrapper.className = 'specialty-view';
    paintSpecialty(wrapper, categoryId);
    // Header: the umber plate (v4 Framed; colour is position, not category)
    const header = document.createElement('div');
    header.className = 'specialty-view__header';
    const backBtn = document.createElement('button');
    backBtn.className = 'specialty-view__back specialty-view__key';
    const SVG_NS = 'http://www.w3.org/2000/svg';
    const arrow = document.createElementNS(SVG_NS, 'svg');
    arrow.setAttribute('viewBox', '0 0 24 24');
    arrow.setAttribute('aria-hidden', 'true');
    const arrowPath = document.createElementNS(SVG_NS, 'path');
    arrowPath.setAttribute('d', 'M19 12H5M11 6l-6 6 6 6');
    arrow.appendChild(arrowPath);
    const backWord = document.createElement('span');
    backWord.textContent = 'Back';
    backBtn.append(arrow, backWord);
    backBtn.setAttribute('aria-label', 'Back to dashboard');
    backBtn.addEventListener('click', () => router.navigate('/'));
    const title = document.createElement('div');
    title.className = 'specialty-view__title';
    // break hint after each slash so "Neurology/Neurosurgery" wraps there, not inside a word; textContent is unchanged
    category.name.split('/').forEach((part, i, parts) => {
        title.append(part);
        if (i < parts.length - 1)
            title.append('/', document.createElement('wbr'));
    });
    const homeBtn = document.createElement('button');
    homeBtn.className = 'specialty-view__home specialty-view__key';
    homeBtn.appendChild(createPlateIcon('home'));
    const homeWord = document.createElement('span');
    homeWord.textContent = 'Home';
    homeBtn.appendChild(homeWord);
    homeBtn.setAttribute('aria-label', 'Home');
    homeBtn.addEventListener('click', () => router.navigate('/'));
    header.appendChild(backBtn);
    header.appendChild(title);
    const countEl = document.createElement('div');
    countEl.className = 'specialty-view__count';
    header.appendChild(countEl);
    header.appendChild(homeBtn);
    wrapper.appendChild(header);
    if (categoryId === 'ob-gyn')
        wrapper.appendChild(obPanel());
    if (categoryId === 'rheumatology') {
        const guide = diagnosisButton(categoryId, '');
        if (guide)
            wrapper.appendChild(guide);
    }
    // Filter shared mode
    let trees = category.decisionTrees;
    if (isSharedMode()) {
        const sharedIds = new Set(getSharedTreeIds());
        trees = trees.filter(t => sharedIds.has(t.id));
    }
    if (trees.length === 0) {
        renderEmptyState(wrapper);
        container.appendChild(wrapper);
        return;
    }
    // Keep high-frequency psychiatry consults in clinical workflow order, then sort the rest alphabetically.
    const pinned = new Map((PINNED_TREE_ORDER[categoryId] ?? []).map((id, index) => [id, index]));
    const sorted = [...trees].sort((a, b) => {
        const aPinned = pinned.get(a.id);
        const bPinned = pinned.get(b.id);
        if (aPinned !== undefined || bPinned !== undefined) {
            if (aPinned === undefined)
                return 1;
            if (bPinned === undefined)
                return -1;
            return aPinned - bPinned;
        }
        return a.title.localeCompare(b.title);
    });
    countEl.textContent = `${sorted.length} consult${sorted.length !== 1 ? 's' : ''}`;
    // Search filter (3+ consults)
    let searchInputEl = null;
    if (sorted.length >= 3) {
        const searchWrap = document.createElement('div');
        searchWrap.className = 'specialty-view__search';
        const searchInput = document.createElement('input');
        searchInput.type = 'search';
        searchInput.placeholder = 'Filter consults\u2026';
        searchInput.setAttribute('aria-label', 'Filter consults');
        searchInput.addEventListener('input', () => {
            const q = searchInput.value.trim().toLowerCase();
            const buttons = list.querySelectorAll('.btn-3d');
            if (!q) {
                // Reset to default specialty order
                buttons.forEach((btn, i) => { btn.style.display = ''; btn.style.order = String(i); });
                return;
            }
            // Strict prefix match on title only, alphabetical order
            buttons.forEach((btn, i) => {
                const t = sorted[i].title.toLowerCase();
                const matches = t.startsWith(q);
                btn.style.display = matches ? '' : 'none';
                // Keep default specialty order (sorted array index)
                btn.style.order = matches ? String(i) : '';
            });
        });
        searchInputEl = searchInput;
        searchWrap.appendChild(searchInput);
        header.appendChild(searchWrap);
    }
    // Consult list
    const list = document.createElement('div');
    list.className = 'specialty-view__list';
    for (const tree of sorted) {
        const btn = create3DButton(tree.title, {
            variant: 'specialty',
            specialtyId: categoryId,
            description: tree.subtitle,
            onClick: () => {
                if (tree.entryNodeId) {
                    sessionStorage.setItem('medkitt-tree-entry', tree.entryNodeId);
                }
                sessionStorage.setItem('medkitt-source-category', categoryId);
                router.navigate(`/tree/${tree.id}`);
            },
        });
        const desc = btn.querySelector('.decision-card__option-desc');
        if (desc)
            drawListRoute(desc);
        list.appendChild(btn);
    }
    wrapper.appendChild(list);
    container.appendChild(wrapper);
    // One controller per render for every window/scroller listener; aborted on the next render or once the view is gone.
    const abort = new AbortController();
    railAbort = abort;
    fitTitle(title);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => { if (title.isConnected)
            fitTitle(title); });
    }
    window.addEventListener('resize', () => {
        if (!title.isConnected) {
            abort.abort();
            return;
        }
        fitTitle(title);
    }, { signal: abort.signal });
    const heads = railLetters(sorted.map(t => t.title));
    if (heads && heads.size > 1) {
        const rows = Array.from(list.querySelectorAll(':scope > .btn-3d'));
        buildRail(list, rows, heads, searchInputEl, abort);
    }
}
/** Fit the title on one line: 28px down to 16px, then let it wrap. */
function fitTitle(title) {
    title.style.fontSize = '';
    title.style.whiteSpace = '';
    title.style.overflowWrap = '';
    let px = 28;
    while (title.scrollWidth > title.clientWidth + 1 && px > 16) {
        px -= 1;
        title.style.fontSize = `${px}px`;
    }
    if (title.scrollWidth > title.clientWidth + 1) {
        title.style.whiteSpace = 'normal';
        title.style.overflowWrap = 'anywhere';
    }
}
function scrollerOf(el) {
    let s = el.parentElement;
    while (s && !(s.scrollHeight > s.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(s).overflowY)))
        s = s.parentElement;
    return s || document.scrollingElement;
}
function jump(row) {
    const s = scrollerOf(row);
    const base = s === document.scrollingElement ? 0 : s.getBoundingClientRect().top;
    s.scrollTo({ top: s.scrollTop + row.getBoundingClientRect().top - base - 8, behavior: 'instant' });
}
function sizeRail(wrap) {
    const rail = wrap.firstElementChild;
    if (!rail)
        return;
    const s = scrollerOf(wrap);
    const sc = s === document.scrollingElement
        ? { top: 0, bottom: window.innerHeight, height: window.innerHeight }
        : s.getBoundingClientRect();
    const top = Math.max(wrap.getBoundingClientRect().top, sc.top + 8);
    const visible = sc.bottom - top - 8;
    const n = rail.querySelectorAll('.specialty-rail__key').length;
    const clip = visible < n * 14;
    const h = clip ? Math.max(5, Math.floor(visible / 14)) * 14 + 4 : Math.round(Math.min(sc.height - 16, visible));
    rail.toggleAttribute('data-clip', clip);
    wrap.style.setProperty('--specialty-rail-h', `${h}px`);
}
function buildRail(list, rows, heads, input, abort) {
    const { signal } = abort;
    const wrap = document.createElement('div');
    wrap.className = 'specialty-rail__wrap';
    const rail = document.createElement('div');
    rail.className = 'specialty-rail';
    rail.setAttribute('role', 'group');
    rail.setAttribute('aria-label', 'Index');
    const bubble = document.createElement('div');
    bubble.className = 'specialty-rail__bubble';
    bubble.hidden = true;
    bubble.setAttribute('aria-hidden', 'true');
    const letters = [...heads.keys()];
    const keys = letters.map(L => {
        const k = document.createElement('button');
        k.type = 'button';
        k.className = 'specialty-rail__key';
        k.textContent = L;
        k.dataset.letter = L;
        k.setAttribute('aria-label', `Jump to ${L}`);
        return k;
    });
    rail.append(...keys);
    wrap.append(rail, bubble);
    const rowFor = (L) => rows[heads.get(L)];
    let last = null;
    let down = false;
    const at = (y) => {
        const r = rail.getBoundingClientRect();
        const kh = keys[0].getBoundingClientRect().height || 17;
        const i = Math.max(0, Math.min(letters.length - 1, Math.floor((y - r.top - 2) / kh)));
        return { L: letters[i], i };
    };
    const go = (y) => {
        const { L, i } = at(y);
        if (L === last)
            return;
        last = L;
        keys.forEach((k, n) => k.classList.toggle('specialty-rail__key--on', n === i));
        jump(rowFor(L));
        bubble.textContent = L;
        bubble.hidden = false;
        bubble.style.top = `${Math.max(0, y - wrap.getBoundingClientRect().top - 33)}px`;
    };
    const end = () => {
        down = false;
        dragging = false;
        last = null;
        bubble.hidden = true;
        keys.forEach(k => k.classList.remove('specialty-rail__key--on'));
        requestAnimationFrame(() => { if (wrap.isConnected)
            sizeRail(wrap); });
    };
    rail.addEventListener('pointerdown', (e) => {
        down = true;
        dragging = true;
        try {
            rail.setPointerCapture(e.pointerId);
        }
        catch { /* ok */ }
        go(e.clientY);
        e.preventDefault();
    }, { signal });
    rail.addEventListener('pointermove', (e) => { if (down) {
        go(e.clientY);
        e.preventDefault();
    } }, { signal });
    rail.addEventListener('pointerup', end, { signal });
    rail.addEventListener('pointercancel', end, { signal });
    rail.addEventListener('click', (e) => {
        const k = e.target.closest?.('.specialty-rail__key');
        if (k && e.detail === 0)
            jump(rowFor(k.dataset.letter));
    }, { signal });
    list.setAttribute('data-rail', '');
    list.appendChild(wrap);
    const s = scrollerOf(wrap);
    let scrolling = false;
    const onScroll = () => {
        if (!wrap.isConnected) {
            abort.abort();
            return;
        }
        if (scrolling || dragging)
            return;
        scrolling = true;
        requestAnimationFrame(() => { scrolling = false; if (wrap.isConnected)
            sizeRail(wrap); });
    };
    (s === document.scrollingElement ? window : s).addEventListener('scroll', onScroll, { passive: true, signal });
    window.addEventListener('resize', onScroll, { signal });
    if (input) {
        const sync = () => {
            const on = input.value.trim() === '';
            wrap.hidden = !on;
            list.toggleAttribute('data-rail', on);
            if (on)
                requestAnimationFrame(() => { if (wrap.isConnected)
                    sizeRail(wrap); });
        };
        input.addEventListener('input', sync, { signal });
        input.addEventListener('search', sync, { signal });
    }
    sizeRail(wrap);
}
function renderEmptyState(container) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    const icon = document.createElement('div');
    icon.className = 'empty-state-icon';
    icon.textContent = '\uD83D\uDEA7';
    const title = document.createElement('h3');
    title.textContent = 'Coming Soon';
    const body = document.createElement('p');
    body.textContent = 'No decision trees available in this category yet.';
    empty.appendChild(icon);
    empty.appendChild(title);
    empty.appendChild(body);
    container.appendChild(empty);
}
function renderNotFound(container, categoryId) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    const icon = document.createElement('div');
    icon.className = 'empty-state-icon';
    icon.textContent = '\u2753';
    const title = document.createElement('h3');
    title.textContent = 'Category Not Found';
    const body = document.createElement('p');
    body.textContent = `No category with ID "${categoryId}".`;
    const homeBtn = document.createElement('button');
    homeBtn.className = 'btn-primary';
    homeBtn.textContent = 'Go Home';
    homeBtn.style.marginTop = '16px';
    homeBtn.addEventListener('click', () => router.navigate('/'));
    empty.appendChild(icon);
    empty.appendChild(title);
    empty.appendChild(body);
    empty.appendChild(homeBtn);
    container.appendChild(empty);
}
