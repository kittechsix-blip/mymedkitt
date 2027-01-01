// myMedKitt — Chief Complaint Hubs home
//
// Lists every tree with `type: 'hub'` from the categories registry,
// rendered as separate white paper cards (name + arrow description, umber chevron;
// no per-specialty colour — hue carries clinical meaning elsewhere in the app).
//
// HIDDEN GATE: hubs in `FLAGS.hiddenTreeIds` are filtered out of the list,
// matching the rest of the app's hidden-gate behavior (PLAN.md R16).
// Hubs in `FLAGS.hiddenHubs` are also filtered (R14).
import { paintTopic } from '../services/pop-art.js';
import { getAllCategories } from '../services/category-service.js';
import { router } from '../services/router.js';
import { isSharedMode } from '../services/shared-mode.js';
import { drawListRoute } from './list-route.js';
import { FLAGS } from '../data/feature-flags.js';
import { CLINICAL_SYNONYMS, CONSULT_TITLE_ALIASES } from '../services/search-synonyms.js';
import { filterHubs, groupByLetter, letterAnchorId, railState, } from './hubs-home-search.js';
function listVisibleHubs() {
    const seen = new Set();
    const hubs = [];
    for (const cat of getAllCategories()) {
        for (const tree of cat.decisionTrees) {
            if (tree.type !== 'hub')
                continue;
            if (seen.has(tree.id))
                continue;
            seen.add(tree.id);
            if (FLAGS.hiddenTreeIds.includes(tree.id))
                continue;
            if (FLAGS.hiddenHubs.includes(tree.id))
                continue;
            hubs.push({ tree });
        }
    }
    // Alphabetical by title — same convention as consults / categories
    hubs.sort((a, b) => a.tree.title.localeCompare(b.tree.title));
    return hubs;
}
export function renderHubsHome(container) {
    container.innerHTML = '';
    const page = document.createElement('div');
    page.className = 'hubs-home';
    // ---- Header ----
    const header = document.createElement('div');
    header.className = 'hubs-home__header';
    const back = document.createElement('button');
    back.className = 'hubs-home__back';
    back.type = 'button';
    back.setAttribute('aria-label', 'Back to home');
    back.textContent = '← Home';
    back.addEventListener('click', () => router.navigate('/'));
    header.appendChild(back);
    const title = document.createElement('h1');
    title.className = 'hubs-home__title';
    title.textContent = 'MedKitt Chief Complaint Hubs';
    header.appendChild(title);
    const subtitle = document.createElement('p');
    subtitle.className = 'hubs-home__subtitle';
    subtitle.textContent = 'Triage by chief complaint: sick check, time-critical exclusions, rescue, imaging, disposition.';
    page.appendChild(header);
    page.appendChild(subtitle);
    // ---- Search bar (sticky) ----
    const searchWrap = document.createElement('div');
    searchWrap.className = 'hubs-home__search';
    const input = document.createElement('input');
    input.type = 'search';
    input.className = 'hubs-home__search-input';
    input.placeholder = 'Search chief complaints';
    input.setAttribute('aria-label', 'Search chief complaints');
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.enterKeyHint = 'search';
    searchWrap.appendChild(input);
    page.appendChild(searchWrap);
    // ---- Hub grid ----
    const grid = document.createElement('div');
    grid.className = 'hubs-home__grid';
    page.appendChild(grid);
    const hubs = listVisibleHubs();
    container.appendChild(page);
    if (hubs.length === 0) {
        searchWrap.hidden = true;
        const empty = document.createElement('div');
        empty.className = 'hubs-home__empty';
        empty.textContent = isSharedMode()
            ? 'No Chief Complaint Hubs have been shared with you yet.'
            : 'No Chief Complaint Hubs are available yet. More are on the way.';
        grid.appendChild(empty);
        return;
    }
    const entries = hubs.map(({ tree }) => ({
        tree,
        id: tree.id,
        title: tree.title,
        subtitle: tree.subtitle,
        keywords: [...(CONSULT_TITLE_ALIASES[tree.id] || []), ...(CLINICAL_SYNONYMS[tree.id] || [])],
    }));
    const groupsAll = groupByLetter(entries);
    const rail = buildRail(groupsAll.map(g => ({ letter: g.letter })), searchWrap);
    page.appendChild(rail.el);
    keepRailBelow(rail.el, searchWrap);
    const drawList = (list, grouped) => {
        grid.textContent = '';
        if (list.length === 0) {
            const none = document.createElement('div');
            none.className = 'hubs-home__empty';
            none.setAttribute('role', 'status');
            none.textContent = 'No chief complaint matches';
            grid.appendChild(none);
            return;
        }
        const groups = grouped ? groupByLetter(list) : [{ letter: '', items: list }];
        for (const g of groups) {
            if (g.letter) {
                const h = document.createElement('h2');
                h.className = 'hubs-home__letter';
                h.id = letterAnchorId(g.letter);
                h.textContent = g.letter;
                grid.appendChild(h);
            }
            for (const e of g.items)
                grid.appendChild(buildCard(e.tree));
        }
    };
    const refresh = () => {
        const q = input.value.trim();
        const searching = q !== '';
        drawList(searching ? filterHubs(entries, q) : entries, !searching);
        rail.el.hidden = searching;
        page.toggleAttribute('data-searching', searching);
    };
    input.addEventListener('input', refresh);
    input.addEventListener('search', refresh);
    refresh();
}
function buildCard(tree) {
    const card = document.createElement('button');
    card.className = 'hub-card';
    paintTopic(card, tree.title);
    card.type = 'button';
    card.setAttribute('aria-label', `Open ${tree.title}`);
    const cardTitle = document.createElement('div');
    cardTitle.className = 'hub-card__title';
    cardTitle.textContent = tree.title;
    card.appendChild(cardTitle);
    const cardSub = document.createElement('div');
    cardSub.className = 'hub-card__sub';
    cardSub.textContent = tree.subtitle;
    drawListRoute(cardSub);
    card.appendChild(cardSub);
    card.addEventListener('click', () => router.navigate(`/tree/${tree.id}`));
    return card;
}
/** The element that actually scrolls the page (main.main-content in this app), else the window. */
function scrollerOf(el) {
    let s = el.parentElement;
    while (s && !(s.scrollHeight > s.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(s).overflowY)))
        s = s.parentElement;
    return s || document.scrollingElement;
}
/** Scroll so the letter header sits just below the sticky search bar. */
function scrollToLetter(letter, bar) {
    const h = document.getElementById(letterAnchorId(letter));
    if (!h)
        return;
    const s = scrollerOf(h);
    const base = s === document.scrollingElement ? 0 : s.getBoundingClientRect().top;
    const top = s.scrollTop + h.getBoundingClientRect().top - base - bar.offsetHeight - 4;
    s.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
}
/** The letter strip starts under the search bar, never over it; the bar sticks to the top as the list scrolls. */
function keepRailBelow(rail, bar) {
    const place = () => {
        if (!rail.isConnected) {
            window.removeEventListener('scroll', place, true);
            window.removeEventListener('resize', place);
            return;
        }
        rail.style.top = `${Math.round(Math.max(bar.getBoundingClientRect().bottom, 0)) + 4}px`;
    };
    window.addEventListener('scroll', place, { capture: true, passive: true });
    window.addEventListener('resize', place);
    requestAnimationFrame(() => { place(); void document.fonts.ready.then(place); });
}
function buildRail(groups, bar) {
    const state = railState(groups);
    const el = document.createElement('div');
    el.className = 'hubs-rail';
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', 'Jump to letter');
    const bubble = document.createElement('div');
    bubble.className = 'hubs-rail__bubble';
    bubble.hidden = true;
    bubble.setAttribute('aria-hidden', 'true');
    const keys = state.map(({ letter, enabled }) => {
        const k = document.createElement('button');
        k.type = 'button';
        k.className = 'hubs-rail__key';
        k.textContent = letter;
        k.dataset.letter = letter;
        k.setAttribute('aria-label', `Jump to ${letter}`);
        if (!enabled) {
            k.setAttribute('aria-disabled', 'true');
            k.tabIndex = -1;
        }
        return k;
    });
    el.append(...keys, bubble);
    let last = '';
    const hit = (x, y) => {
        const under = document.elementFromPoint(x, y);
        const k = under?.closest?.('.hubs-rail__key');
        if (!k || k.getAttribute('aria-disabled') === 'true')
            return;
        const letter = k.dataset.letter;
        if (letter === last)
            return;
        last = letter;
        scrollToLetter(letter, bar);
        bubble.textContent = letter;
        bubble.hidden = false;
        const kr = k.getBoundingClientRect();
        const er = el.getBoundingClientRect();
        bubble.style.top = `${kr.top - er.top + kr.height / 2 - 28}px`;
    };
    const end = () => { last = ''; bubble.hidden = true; };
    el.addEventListener('pointerdown', (e) => {
        try {
            el.setPointerCapture(e.pointerId);
        }
        catch { /* not fatal */ }
        hit(e.clientX, e.clientY);
        e.preventDefault();
    });
    el.addEventListener('pointermove', (e) => {
        if (el.hasPointerCapture?.(e.pointerId)) {
            hit(e.clientX, e.clientY);
            e.preventDefault();
        }
    });
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    // Keyboard activation only (a pointer tap was already handled on pointerdown)
    el.addEventListener('click', (e) => {
        const k = e.target.closest?.('.hubs-rail__key');
        if (k && e.detail === 0 && k.getAttribute('aria-disabled') !== 'true')
            scrollToLetter(k.dataset.letter, bar);
    });
    return { el };
}
