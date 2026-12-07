// myMedKitt — Home "Three ways in": a Specialty / Complaint / A to Z switch above the Home specialty sheet.
// Specialty = today's sheet (default, untouched). Complaint = every chief-complaint hub on one paper sheet.
// A to Z = every consult on one paper sheet with Playfair letter heads and a letter rail (tap or drag).
// Pure list helpers are exported for unit tests. Nothing here is clinical text: titles are the registry's own strings.
// Never logs or persists typed text; the only stored value is the view name.
import { getAllCategories } from '../services/category-service.js';
import { router } from '../services/router.js';
import { FLAGS } from '../data/feature-flags.js';
import { letterOf } from './specialty-rail-letters.js';
export const BROWSE_KEY = 'medkitt-home-browse';
const MODES = [['specialty', 'Specialty'], ['complaint', 'Complaint'], ['az', 'A to Z']];
// ---- pure helpers (no DOM) ----
export function parseBrowseMode(v) {
    return v === 'complaint' || v === 'az' ? v : 'specialty';
}
/** Same list, filter and order as hubs-home.ts listVisibleHubs(). */
export function listHubItems(cats) {
    const seen = new Set();
    const out = [];
    for (const cat of cats) {
        for (const t of cat.decisionTrees) {
            if (t.type !== 'hub')
                continue;
            if (seen.has(t.id))
                continue;
            seen.add(t.id);
            if (FLAGS.hiddenTreeIds.includes(t.id))
                continue;
            if (FLAGS.hiddenHubs.includes(t.id))
                continue;
            out.push({ id: t.id, title: t.title, entry: t.entryNodeId });
        }
    }
    return out.sort((a, b) => a.title.localeCompare(b.title));
}
/** Every consult (tool categories skipped), de-duplicated by id, hidden skipped, sorted by title. */
export function listConsultItems(cats, isTool) {
    const seen = new Set();
    const out = [];
    for (const cat of cats) {
        if (isTool(cat.id))
            continue;
        for (const t of cat.decisionTrees) {
            if (seen.has(t.id))
                continue;
            seen.add(t.id);
            if (FLAGS.hiddenTreeIds.includes(t.id))
                continue;
            if (t.type === 'hub' && FLAGS.hiddenHubs.includes(t.id))
                continue;
            out.push({ id: t.id, title: t.title, entry: t.entryNodeId });
        }
    }
    return out.sort((a, b) => a.title.localeCompare(b.title));
}
/** Letter -> items, in list order (the list is already sorted, so heads come out A..Z). */
export function groupByLetter(items) {
    const groups = [];
    for (const it of items) {
        const L = letterOf(it.title);
        const last = groups[groups.length - 1];
        if (last && last.letter === L)
            last.items.push(it);
        else
            groups.push({ letter: L, items: [it] });
    }
    return groups;
}
// ---- remembered choice (memory-only when storage throws) ----
let memoryMode = null;
function readMode() {
    try {
        return parseBrowseMode(localStorage.getItem(BROWSE_KEY));
    }
    catch {
        return memoryMode ?? 'specialty';
    }
}
function writeMode(m) {
    memoryMode = m;
    try {
        localStorage.setItem(BROWSE_KEY, m);
    }
    catch { /* memory only */ }
}
// ---- opening items: the app's own navigation ----
function openItem(item, hub) {
    if (!hub) {
        if (item.entry)
            sessionStorage.setItem('medkitt-tree-entry', item.entry);
        // Home is not a specialty: leave no stale source, so Exit goes to the consult's own specialty.
        sessionStorage.removeItem('medkitt-source-category');
    }
    router.navigate(`/tree/${item.id}`);
}
function rowFor(item, hub) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'home-browse-row';
    b.textContent = item.title;
    b.addEventListener('click', () => openItem(item, hub));
    return b;
}
// ---- scroll helpers ----
function scrollerOf(el) {
    let s = el.parentElement;
    while (s && !(s.scrollHeight > s.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(s).overflowY)))
        s = s.parentElement;
    return s || document.scrollingElement;
}
function scrollTopOf(s) {
    return s === document.scrollingElement ? 0 : s.getBoundingClientRect().top;
}
function jumpTo(el, gap) {
    const s = scrollerOf(el);
    s.scrollTo({ top: s.scrollTop + el.getBoundingClientRect().top - scrollTopOf(s) - gap, behavior: 'instant' });
}
let dragging = false;
// Aborts the previous render's listeners (rail, scroll, resize, timers) before a new render.
let mountAbort = null;
/** The rail fits the part of the sheet on screen; never tighter than 17px a letter, the rest appears as the page scrolls. */
function sizeRail(sheet) {
    const rail = sheet.querySelector('.home-browse-rail');
    if (!rail || !sheet.isConnected)
        return;
    const s = scrollerOf(sheet);
    const sc = s === document.scrollingElement
        ? { top: 0, bottom: window.innerHeight, height: window.innerHeight }
        : s.getBoundingClientRect();
    const top = Math.max(sheet.getBoundingClientRect().top + 5, sc.top + 8);
    const visible = sc.bottom - top - 8;
    const n = rail.querySelectorAll('.home-browse-rail__key').length;
    const clip = visible < n * 17;
    const h = clip ? Math.max(5, Math.floor(visible / 17)) * 17 + 4 : Math.round(Math.min(sc.height - 16, visible));
    rail.toggleAttribute('data-clip', clip);
    sheet.style.setProperty('--home-browse-rail-h', `${h}px`);
}
function buildRail(sheet, groups, signal) {
    const rail = document.createElement('div');
    rail.className = 'home-browse-rail';
    rail.setAttribute('role', 'group');
    rail.setAttribute('aria-label', 'Index');
    const bubble = document.createElement('div');
    bubble.className = 'home-browse-bubble';
    bubble.hidden = true;
    bubble.setAttribute('aria-hidden', 'true');
    const headOf = new Map(groups.map(g => [g.letter, g.head]));
    const letters = groups.map(g => g.letter);
    const keys = letters.map(L => {
        const k = document.createElement('button');
        k.type = 'button';
        k.className = 'home-browse-rail__key';
        k.textContent = L;
        k.dataset.letter = L;
        k.setAttribute('aria-label', `Jump to ${L}`);
        return k;
    });
    rail.append(...keys);
    sheet.append(rail, bubble); // bubble lives on the sheet so the rail's own clipping never cuts it
    let last = null;
    let down = false;
    const go = (y) => {
        const r = rail.getBoundingClientRect();
        const kh = keys[0].getBoundingClientRect().height || 17;
        const i = Math.max(0, Math.min(letters.length - 1, Math.floor((y - r.top - 2) / kh)));
        const L = letters[i];
        if (L === last)
            return;
        last = L;
        keys.forEach((k, n) => k.classList.toggle('home-browse-rail__key--on', n === i));
        jumpTo(headOf.get(L), 0); // scroll first, then place the bubble (the sheet has moved)
        bubble.textContent = L;
        bubble.hidden = false;
        bubble.style.top = `${Math.max(0, y - sheet.getBoundingClientRect().top - 33)}px`;
    };
    const end = () => {
        down = false;
        dragging = false;
        last = null;
        bubble.hidden = true;
        keys.forEach(k => k.classList.remove('home-browse-rail__key--on'));
        requestAnimationFrame(() => sizeRail(sheet));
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
        const k = e.target.closest?.('.home-browse-rail__key');
        if (k && e.detail === 0)
            jumpTo(headOf.get(k.dataset.letter), 0);
    }, { signal });
}
// ---- sheets ----
function buildSheet(kind, items, signal) {
    const sheet = document.createElement('div');
    sheet.className = 'home-browse-sheet';
    sheet.dataset.kind = kind;
    const body = document.createElement('div');
    body.className = 'home-browse-body';
    const frag = document.createDocumentFragment();
    if (kind === 'complaint') {
        for (const it of items)
            frag.appendChild(rowFor(it, true));
        body.appendChild(frag);
        sheet.appendChild(body);
        return sheet;
    }
    const heads = [];
    for (const g of groupByLetter(items)) {
        const h = document.createElement('h2');
        h.className = 'home-browse-head';
        h.textContent = g.letter;
        heads.push({ letter: g.letter, head: h });
        frag.appendChild(h);
        for (const it of g.items)
            frag.appendChild(rowFor(it, false));
    }
    body.appendChild(frag);
    sheet.appendChild(body);
    buildRail(sheet, heads, signal);
    return sheet;
}
/**
 * Mount the switch directly above `categoriesSection` (a child of `dashboard`) and the active list sheet directly after it.
 * Call once per renderDashboard, after categoriesSection is appended. Not for shared mode.
 */
export function mountHomeBrowse(dashboard, categoriesSection, isToolCategory) {
    if (mountAbort)
        mountAbort.abort();
    const abort = new AbortController();
    mountAbort = abort;
    const { signal } = abort;
    let mode = readMode();
    let sheet = null;
    let sig = '';
    let watching = false;
    const sw = document.createElement('div');
    sw.className = 'layout-switch home-browse-switch';
    sw.setAttribute('role', 'group');
    sw.setAttribute('aria-label', 'Layout');
    const keyEls = MODES.map(([m, label]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'layout-switch__key';
        b.dataset.mode = m;
        b.textContent = label;
        b.addEventListener('click', () => {
            mode = m;
            writeMode(m);
            paint();
            if (m !== 'specialty') { // bring the list up under the top edge so the whole rail is on screen
                jumpTo(sw, 6);
                if (sheet)
                    sizeRail(sheet);
            }
        }, { signal });
        return b;
    });
    sw.append(...keyEls);
    dashboard.insertBefore(sw, categoriesSection);
    const watchScroll = () => {
        if (watching || !sheet || !sheet.isConnected)
            return;
        watching = true;
        const s = scrollerOf(sheet);
        let queued = false;
        const onScroll = () => {
            if (!dashboard.isConnected) {
                abort.abort();
                return;
            }
            if (queued || dragging)
                return;
            queued = true;
            requestAnimationFrame(() => { queued = false; if (sheet)
                sizeRail(sheet); });
        };
        (s === document.scrollingElement ? window : s).addEventListener('scroll', onScroll, { passive: true, signal });
        window.addEventListener('resize', onScroll, { signal });
    };
    function paint() {
        let next = null;
        if (mode !== 'specialty') {
            const cats = getAllCategories();
            const items = mode === 'complaint' ? listHubItems(cats) : listConsultItems(cats, isToolCategory);
            if (items.length) {
                const nextSig = `${mode}:${items.map(i => i.id).join('|')}`;
                if (sheet && nextSig === sig)
                    next = sheet; // unchanged registry: keep the node
                else {
                    next = buildSheet(mode, items, signal);
                    sig = nextSig;
                }
            }
        }
        if (sheet && sheet !== next)
            sheet.remove();
        sheet = next;
        if (!next)
            sig = '';
        dashboard.dataset.browse = next ? mode : 'specialty';
        if (next && next.parentNode !== dashboard)
            categoriesSection.after(next);
        const shown = next ? mode : 'specialty';
        keyEls.forEach(b => {
            const on = b.dataset.mode === shown;
            b.classList.toggle('layout-switch__key--on', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        if (next) {
            watchScroll();
            sizeRail(next);
        }
    }
    paint();
    // renderDashboard has not attached the dashboard yet: size and watch the scroller on the next frame.
    requestAnimationFrame(() => { if (!signal.aborted && sheet) {
        watchScroll();
        sizeRail(sheet);
    } });
    // The registry can gain a few consults / the hub `type` just after first paint (background refresh): re-read a few times,
    // swapping the sheet only if the id signature changed.
    for (const ms of [500, 1500, 4000]) {
        setTimeout(() => { if (!signal.aborted && dashboard.isConnected && mode !== 'specialty')
            paint(); }, ms);
    }
}
