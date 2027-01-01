// myMedKitt — Dashboard V2 (Command Center)
// Hero search bar, recents row, clean category cards, quick actions
import { paintSpecialty } from '../services/pop-art.js';
import { getAllCategories, getSpecialtyCategories } from '../services/category-service.js';
import { createIcon } from './tool-icons.js';
import { kindPlate } from './search-kind.js';
import { router } from '../services/router.js';
import { isSharedMode, getSharedTreeIds, grantFullAccess } from '../services/shared-mode.js';
import { getAllDrugs } from '../services/drug-service.js';
import { getAllCalculators, calculatorDefinition } from './calculator.js';
import { buildSearchIndex, getNodeCards, getSearchState, onSearchStateChange, retrySearchIndexes, search } from '../services/search-service.js';
import { clearSearchAsked, noteSearchLanding } from '../services/search-asked.js';
import { createPendingEnter, decideEnter } from '../services/search-ready.js';
import { chooserKey, findTie, openChooser, warmTie } from '../services/search-tie.js';
import { getConsultTitle } from './consult-flow.js';
import { OVERLAY_SELECTOR } from '../services/consult-history.js';
import { showDrugModal } from './drug-store.js';
import { sinkTrack } from '../services/kittmd-analytics.js';
import { rankBucket, resultBucket } from '../services/telemetry.js';
import { parseRecents } from '../services/home-shelves.js';
import { createRapidSearchKey } from './rapid-card.js';
import { getRapidStrip, primeRapid, rapidShown } from '../services/rapid-service.js';
import { listOpen, closeSlot, isStale, formatAge, colourName, colourHex, OPEN_FROM_HOME_KEY, OPEN_CAP_MESSAGE_KEY, OPEN_CAP_MESSAGE, STALE_MS, } from '../services/open-consults.js';
import { recordRecent } from '../services/recent-answers.js';
import { mountHomeBrowse } from './home-browse.js';
import { formatChips } from '../services/typed-facts.js';
import { calcPlate } from '../services/calc-in-row.js';
import { homeSend, visibleFacts, dismissChip, whenNamesReady, routeChanged } from '../services/fact-adoption.js';
/** Tool categories route to special pages instead of category view */
const TOOL_ROUTES = {
    'pharmacy': { route: '/drugs', getCount: () => getAllDrugs().length, unit: 'drug' },
    'med-calc': { route: '/calculators', getCount: () => getAllCalculators().length, unit: 'tool' },
};
/** Recent consults storage key */
const RECENTS_KEY = 'mymedkitt_recents';
const MAX_RECENTS = 6;
function getRecents() {
    try {
        const stored = localStorage.getItem(RECENTS_KEY);
        if (!stored)
            return [];
        return parseRecents(JSON.parse(stored));
    }
    catch {
        return [];
    }
}
export function addRecentConsult(id, title, categoryId = 'emergency-medicine') {
    const recents = getRecents().filter(r => r.id !== id);
    recents.unshift({ id, title, categoryId, timestamp: Date.now() });
    if (recents.length > MAX_RECENTS)
        recents.length = MAX_RECENTS;
    localStorage.setItem(RECENTS_KEY, JSON.stringify(recents));
}
// ===================================================================
// Open consults (several kept at once; see services/open-consults.ts)
// ===================================================================
let openConsultsTimer = null;
/** Called when Home is left (app.ts clearMain) so the age refresh stops. */
export function stopOpenConsultsTimer() {
    if (openConsultsTimer !== null) {
        clearInterval(openConsultsTimer);
        openConsultsTimer = null;
    }
}
/** Consult title for a row: the saved snapshot, else the catalogue title (a migrated slot has none yet), else the id. */
function openRowTitle(slot) {
    if (slot.title)
        return slot.title;
    for (const cat of getAllCategories()) {
        const tree = cat.decisionTrees.find(t => t.id === slot.session.treeId);
        if (tree)
            return tree.title;
    }
    return slot.session.treeId;
}
function openRowLines(slot, now) {
    return {
        waiting: slot.waitingOn ? `${colourName(slot)}. Waiting on: ${slot.waitingOn}` : colourName(slot),
        // Never claim "No answers yet" when the session holds history or answers (a migrated slot has no display strings yet).
        last: slot.lastQuestion && slot.lastAnswer
            ? `${slot.lastQuestion}: ${slot.lastAnswer}`
            : (slot.session.history.length > 0 || Object.keys(slot.session.answers).length > 0 ? 'In progress' : 'No answers yet'),
        started: `started ${formatAge(now - slot.session.startedAt)} ago`,
        touched: `last touched ${formatAge(now - slot.touchedAt)} ago`,
        stale: isStale(slot, now) ? `older than ${STALE_MS / 3600000} h` : '',
    };
}
/** The Open consults section, or null when nothing is open. Each row opens its slot at the consult. */
function buildOpenConsults(now) {
    const slots = listOpen(now);
    if (slots.length === 0)
        return null;
    const section = document.createElement('section');
    section.className = 'dashboard-open-consults';
    const heading = document.createElement('h2');
    heading.className = 'dashboard-section-title dashboard-open-consults__title';
    heading.textContent = 'Open consults';
    section.appendChild(heading);
    const list = document.createElement('div');
    list.className = 'dashboard-open-consults__list';
    for (const slot of slots) {
        const stale = isStale(slot, now);
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'open-consult-row' + (stale ? ' open-consult-row--stale' : '');
        row.dataset['slotId'] = slot.id;
        const item = document.createElement('div');
        item.className = 'open-consult-item';
        item.dataset['slotId'] = slot.id;
        const chip = document.createElement('span');
        chip.className = 'open-consult-chip open-consult-chip--row';
        chip.style.background = colourHex(slot);
        chip.setAttribute('aria-hidden', 'true');
        const body = document.createElement('span');
        body.className = 'open-consult-row__body';
        const mk = (cls) => {
            const el = document.createElement('span');
            el.className = 'open-consult-row__line ' + cls;
            body.appendChild(el);
            return el;
        };
        mk('open-consult-row__title').textContent = openRowTitle(slot);
        mk('open-consult-row__waiting');
        mk('open-consult-row__last');
        mk('open-consult-row__times');
        row.append(chip, body);
        fillOpenRow(row, slot, now);
        row.addEventListener('click', () => {
            try {
                sessionStorage.setItem(OPEN_FROM_HOME_KEY, slot.id);
            }
            catch { /* flag is a nicety */ }
            router.navigate(`/tree/${slot.session.treeId}`);
        });
        // Close from Home: one tap asks, a second confirms (the answers cannot be brought back).
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'open-consult-close';
        closeBtn.textContent = '\u00D7';
        closeBtn.setAttribute('aria-label', `Close ${openRowTitle(slot)}, ${colourName(slot)}`);
        const confirmBar = document.createElement('div');
        confirmBar.className = 'open-consult-confirm';
        confirmBar.hidden = true;
        const ask = document.createElement('span');
        ask.className = 'open-consult-bar__text';
        ask.textContent = 'Close this consult for good?';
        const yes = document.createElement('button');
        yes.type = 'button';
        yes.className = 'open-consult-btn open-consult-btn--confirm';
        yes.textContent = 'Close it';
        const keep = document.createElement('button');
        keep.type = 'button';
        keep.className = 'open-consult-btn';
        keep.textContent = 'Keep it open';
        confirmBar.append(ask, yes, keep);
        closeBtn.addEventListener('click', () => { confirmBar.hidden = false; closeBtn.hidden = true; yes.focus(); });
        keep.addEventListener('click', () => { confirmBar.hidden = true; closeBtn.hidden = false; closeBtn.focus(); });
        yes.addEventListener('click', () => {
            closeSlot(slot.id, Date.now());
            item.remove();
            if (!list.children.length) {
                stopOpenConsultsTimer();
                section.remove();
            }
        });
        const top = document.createElement('div');
        top.className = 'open-consult-item__top';
        top.append(row, closeBtn);
        item.append(top, confirmBar);
        list.appendChild(item);
    }
    section.appendChild(list);
    // Ages refresh in place every 30 s: only this section's text changes, the search field is untouched.
    stopOpenConsultsTimer();
    openConsultsTimer = setInterval(() => {
        if (!section.isConnected) {
            stopOpenConsultsTimer();
            return;
        }
        const t = Date.now();
        const fresh = new Map(listOpen(t).map(s => [s.id, s]));
        section.querySelectorAll('.open-consult-item').forEach(item => {
            const s = fresh.get(item.dataset['slotId'] ?? '');
            const r = item.querySelector('.open-consult-row');
            if (s && r)
                fillOpenRow(r, s, t);
            else
                item.remove(); // expired, or closed on another screen, since Home was drawn
        });
        if (!list.children.length) {
            stopOpenConsultsTimer();
            section.remove();
        }
    }, 30000);
    return section;
}
function fillOpenRow(row, slot, now) {
    const l = openRowLines(slot, now);
    const set = (sel, text) => {
        const el = row.querySelector(sel);
        if (el)
            el.textContent = text;
    };
    set('.open-consult-row__waiting', l.waiting);
    set('.open-consult-row__last', l.last);
    set('.open-consult-row__times', [l.started, l.touched, l.stale].filter(Boolean).join(' \u00B7 '));
    row.classList.toggle('open-consult-row--stale', isStale(slot, now));
}
// ===================================================================
// Dashboard Render
// ===================================================================
/** The single document-level click-outside listener for the home search (see renderDashboard). */
let dashboardOutsideClick = null;
/** Tears down the previous Home's search-state listener and Enter hold when Home is drawn again. */
let disposeDashboardSearch = null;
// The ONE status line above the results (a live region created once; only its text changes).
const STATUS_LOADING = 'Search is still loading. These results are partial.';
const STATUS_HOLD = 'Search is still loading. The best match will open when search is ready.';
const STATUS_EXPIRED = 'Search is still loading, so nothing was opened. Tap a result to open it.';
const STATUS_LIMITED = 'Search is limited: the full index could not be loaded. Tap a result to open it.';
const CHOOSER_LEAD = 'Two consults have a card with this title. Choose one, or press Enter for the first.';
const CHOOSER_LEAD_TAP = 'Two consults have a card with this title. Choose one.';
/** The drawn Return key: marks the result row, or the chooser key, that Enter opens. */
function returnKeySvg() {
    const ret = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    ret.setAttribute('viewBox', '0 0 24 24');
    ret.setAttribute('aria-hidden', 'true');
    ret.setAttribute('focusable', 'false');
    ret.setAttribute('class', 'dashboard-hero-search__return');
    for (const d of ['M18 6v5a2 2 0 0 1-2 2H6', 'M9.5 9.5L6 13l3.5 3.5']) {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', d);
        ret.appendChild(path);
    }
    return ret;
}
const CHOOSER_LABEL = 'Choose a consult';
export function renderDashboard(container) {
    container.innerHTML = '';
    clearSearchAsked(); // Home is on screen: a question asked earlier is over
    routeChanged('/', false); // and so are numbers left waiting by an empty consult or a failed open: none wait on Home
    const dashboard = document.createElement('div');
    dashboard.className = 'dashboard';
    // ---- Logo Header ----
    const logoHeader = document.createElement('div');
    logoHeader.className = 'dashboard-header';
    logoHeader.style.cursor = 'pointer';
    logoHeader.setAttribute('role', 'button');
    logoHeader.setAttribute('aria-label', 'Open search');
    const logoImg = document.createElement('img');
    logoImg.className = 'dashboard-header__logo';
    logoImg.src = 'assets/mymedkitt-bag-transparent.png';
    logoImg.alt = 'myMedKitt';
    const logoText = document.createElement('span');
    logoText.className = 'dashboard-header__title';
    logoText.textContent = 'myMedKitt';
    logoHeader.appendChild(logoImg);
    logoHeader.appendChild(logoText);
    dashboard.appendChild(logoHeader);
    // ---- Hero Search Bar ----
    const heroSearch = document.createElement('div');
    heroSearch.className = 'dashboard-hero-search';
    const searchPrompt = document.createElement('label');
    searchPrompt.className = 'dashboard-hero-search__prompt';
    searchPrompt.htmlFor = 'dashboard-search-input';
    searchPrompt.textContent = 'What do you need to know?';
    const searchField = document.createElement('div');
    searchField.className = 'dashboard-hero-search__field';
    const searchIcon = document.createElement('span');
    searchIcon.className = 'dashboard-hero-search__icon';
    searchIcon.appendChild(createIcon('search', 'plate-icon'));
    searchIcon.setAttribute('aria-hidden', 'true');
    const searchInput = document.createElement('input');
    searchInput.className = 'dashboard-hero-search__input';
    searchInput.type = 'search';
    searchInput.id = 'dashboard-search-input';
    searchInput.placeholder = 'Search or ask: risks for ectopic pregnancy…';
    searchInput.setAttribute('aria-label', 'What do you need to know? Search consults, drugs, and calculators, or ask a clinical question');
    searchInput.autocomplete = 'off';
    searchInput.autocapitalize = 'off';
    searchInput.spellcheck = false;
    searchInput.enterKeyHint = 'search';
    searchField.appendChild(searchIcon);
    searchField.appendChild(searchInput);
    // One removable chip per number the shared reader read from the field (services/typed-facts.ts). Read-only on the field and the results.
    const searchFacts = document.createElement('div');
    searchFacts.className = 'dashboard-hero-search__facts';
    searchFacts.setAttribute('role', 'group');
    searchFacts.setAttribute('aria-label', 'Numbers read from your question');
    searchFacts.hidden = true;
    const searchStatus = document.createElement('p');
    searchStatus.className = 'dashboard-hero-search__status';
    searchStatus.setAttribute('role', 'status');
    searchStatus.setAttribute('aria-live', 'polite');
    const resultsList = document.createElement('ul');
    resultsList.className = 'dashboard-hero-search__results';
    resultsList.setAttribute('role', 'listbox');
    resultsList.hidden = true;
    heroSearch.appendChild(searchPrompt);
    heroSearch.appendChild(searchField);
    heroSearch.appendChild(searchFacts);
    heroSearch.appendChild(searchStatus);
    heroSearch.appendChild(resultsList);
    dashboard.appendChild(heroSearch);
    // ---- Open consults (directly under the search) ----
    // The live region exists (empty, hidden) before its text is set, so screen readers announce the message.
    const cap = document.createElement('p');
    cap.className = 'open-consult-cap-message';
    cap.setAttribute('role', 'status');
    cap.setAttribute('aria-live', 'polite');
    dashboard.appendChild(cap);
    if (sessionStorage.getItem(OPEN_CAP_MESSAGE_KEY)) {
        sessionStorage.removeItem(OPEN_CAP_MESSAGE_KEY);
        setTimeout(() => { cap.textContent = OPEN_CAP_MESSAGE; }, 100);
    }
    const openSection = buildOpenConsults(Date.now());
    if (openSection)
        dashboard.appendChild(openSection);
    // Data Dog: result-count bucket after typing settles, and the rank picked. Never the query.
    let lastResults = [];
    let searchTimer;
    // Results always show, from whatever index exists. Nothing AUTO-opens on a ranking that is not final:
    // an Enter pressed meanwhile is remembered and carried out once on the final ranking, and dropped by
    // anything else (see startHold). A row the user taps opens at once.
    if (disposeDashboardSearch)
        disposeDashboardSearch();
    const pendingEnter = createPendingEnter();
    let stopHoldWatch = null;
    let holdExpired = false;
    let chooser = null;
    let stopChooserWatch = null;
    function updateStatus() {
        let t = '';
        if (searchInput.value.trim()) {
            const st = getSearchState();
            if (st === 'loading')
                t = pendingEnter.isPending() ? STATUS_HOLD : holdExpired ? STATUS_EXPIRED : STATUS_LOADING;
            else if (st === 'limited')
                t = STATUS_LIMITED;
        }
        if (chooser)
            t = chooser.byTap ? CHOOSER_LEAD_TAP : CHOOSER_LEAD; // announced by the status live region
        if (searchStatus.textContent !== t)
            searchStatus.textContent = t;
        refreshFacts(); // every place that clears or changes the field in code ends here
    }
    /** The flat read-only plate a calculator row carries: its inputs as chips, and its own answer when all are typed. */
    function calcPlateEl(p) {
        const mk = (cls, text) => {
            const e = document.createElement('span');
            e.className = cls;
            if (text != null)
                e.textContent = text;
            return e;
        };
        const root = mk('calc-in-row');
        root.dataset.state = p.state;
        const strip = mk('calc-in-row__chips');
        for (const c of p.chips) {
            const chip = mk('calc-in-row__chip' + (c.value == null ? ' calc-in-row__chip--empty' : ''));
            chip.append(mk('calc-in-row__chip-name', c.label));
            if (c.value != null)
                chip.append(mk('calc-in-row__chip-val', c.value));
            else {
                if (c.unit)
                    chip.append(mk('calc-in-row__chip-unit', c.unit));
                chip.append(mk('calc-in-row__sr', ', not supplied'));
            }
            strip.append(chip);
        }
        root.append(strip);
        if (p.answer) {
            const ans = mk('calc-in-row__ans');
            ans.append(mk('calc-in-row__num', p.answer.value));
            if (p.answer.label)
                ans.append(mk('calc-in-row__lab', p.answer.label));
            root.append(ans);
        }
        return root;
    }
    /** Add, refresh or drop the plate on every calculator row from the facts the field shows as chips. */
    function syncCalcPlates() {
        const rows = resultsList.querySelectorAll('li[data-calc-id]');
        if (!rows.length)
            return;
        const facts = visibleFacts(searchInput.value);
        for (const li of rows) {
            li.querySelector('.calc-in-row')?.remove();
            const id = li.dataset.calcId;
            const plate = calcPlate(id, calculatorDefinition(id), facts);
            if (plate)
                (li.querySelector('.dashboard-hero-search__label-wrap') ?? li).append(calcPlateEl(plate));
        }
    }
    /** Redraw the chip row from the field text; hidden when nothing is read. */
    function refreshFacts() {
        const facts = visibleFacts(searchInput.value);
        const chips = formatChips(facts);
        const sig = chips.map((c) => c.label).join('|');
        if (searchFacts.dataset.sig === sig)
            return;
        searchFacts.dataset.sig = sig;
        syncCalcPlates(); // a removed chip, or the known names arriving, changes what the calculator rows may show
        searchFacts.replaceChildren();
        searchFacts.hidden = chips.length === 0;
        for (const c of chips) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'dashboard-hero-search__fact';
            b.setAttribute('aria-label', 'Remove ' + c.label);
            const label = document.createElement('span');
            label.className = 'dashboard-hero-search__fact-label';
            label.textContent = c.label;
            const x = document.createElement('span');
            x.className = 'dashboard-hero-search__fact-x';
            x.setAttribute('aria-hidden', 'true');
            b.append(label, x);
            b.addEventListener('click', (ev) => {
                ev.stopPropagation(); // the chip is redrawn here; a detached target would read as a tap outside and close the results
                dismissChip(c.keys, facts);
                refreshFacts();
                const next = searchFacts.querySelector('.dashboard-hero-search__fact');
                (next ?? searchInput).focus({ preventScroll: true }); // the last chip gone: back to the field
            });
            searchFacts.appendChild(b);
        }
    }
    void whenNamesReady().then(() => { if (heroSearch.isConnected)
        refreshFacts(); });
    function stopHold() {
        if (stopHoldWatch)
            stopHoldWatch();
        stopHoldWatch = null;
    }
    function dropHold() {
        pendingEnter.drop();
        stopHold();
        updateStatus();
    }
    function startHold(text) {
        stopHold();
        holdExpired = false;
        pendingEnter.remember(text, () => { stopHold(); holdExpired = true; updateStatus(); });
        // Any of these means the user is doing something else: drop the remembered Enter.
        const onPointer = (ev) => {
            if (ev.target instanceof Node && searchInput.contains(ev.target))
                return;
            dropHold();
        };
        const onAway = () => dropHold();
        const overlays = new MutationObserver(() => {
            if (document.querySelector(OVERLAY_SELECTOR) || document.querySelector('.info-modal-overlay.active, #legal-modal.active'))
                dropHold();
        });
        document.addEventListener('pointerdown', onPointer, true);
        searchInput.addEventListener('blur', onAway);
        window.addEventListener('hashchange', onAway);
        overlays.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
        stopHoldWatch = () => {
            document.removeEventListener('pointerdown', onPointer, true);
            searchInput.removeEventListener('blur', onAway);
            window.removeEventListener('hashchange', onAway);
            overlays.disconnect();
        };
    }
    /** Build the tie rule's lookup in idle time once search is ready (nothing before ready); Enter builds it on demand if it comes first. */
    function warmTieSoon() {
        const run = () => { if (getSearchState() === 'ready')
            warmTie(getNodeCards()); };
        const idle = window.requestIdleCallback;
        if (idle)
            idle.call(window, run, { timeout: 1500 });
        else
            setTimeout(run, 50);
    }
    if (getSearchState() === 'ready')
        warmTieSoon();
    // ---- "Which consult?" chooser: shown instead of opening when Enter meets a tie (services/search-tie.ts) ----
    // It floats over the top of the results list (the list and the status line stay where they are; the covered
    // rows are inert) and is dismissed by Escape, the close control, a tap outside it, editing the text, or leaving
    // Home. The status line carries its sentence so it is announced. Nothing typed is stored.
    function closeChooser() {
        if (stopChooserWatch)
            stopChooserWatch();
        stopChooserWatch = null;
        if (!chooser)
            return;
        chooser.el.remove();
        chooser = null;
        resultsList.inert = false;
        updateStatus();
    }
    function showSelection(focus) {
        if (!chooser)
            return;
        const sel = chooser.state.sel;
        chooser.buttons.forEach((b, k) => {
            const on = k === sel;
            b.classList.toggle('dashboard-hero-search__choice--on', on);
            b.setAttribute('aria-checked', on ? 'true' : 'false');
            b.tabIndex = on ? 0 : -1;
        });
        if (focus)
            chooser.buttons[sel].focus();
    }
    function pickChoice(c) {
        closeChooser();
        if (getSearchState() !== 'ready')
            return; // a choice only ever opens a card on a final ranking
        navigateToResult(c.result); // the same landing as a direct Enter or a tap on the row
    }
    /** Keys while the chooser shows. fromField: focus is in the search field (Enter picks); else on the chooser (Enter is the button's own click). */
    function onChooserKey(ev, fromField) {
        if (!chooser)
            return false;
        const r = chooserKey(chooser.state, ev.key);
        if (!r.handled || (!fromField && r.action.kind === 'pick'))
            return false;
        ev.preventDefault();
        chooser.state = r.state;
        if (r.action.kind === 'pick')
            pickChoice(r.action.choice);
        else if (r.action.kind === 'close') {
            closeChooser();
            if (!fromField)
                searchInput.focus();
        }
        else
            showSelection(!fromField);
        return true;
    }
    /**
     * True when the top two results are a tie and the chooser is now showing (so the caller does not open anything).
     * tapped: the row the user tapped. A tap asks only when that row is one of the two tied cards, and that card
     * starts selected; a tap on any other row opens it as before.
     */
    function offerChoice(tapped) {
        const tie = findTie(lastResults, { cards: getNodeCards(), titleOf: getConsultTitle });
        if (!tie || resultsList.hidden)
            return false;
        const tappedAt = tapped ? tie.findIndex((c) => c.result === tapped) : 0;
        if (tappedAt < 0)
            return false;
        closeChooser();
        const el = document.createElement('div');
        el.className = 'dashboard-hero-search__chooser';
        el.setAttribute('role', 'radiogroup');
        el.setAttribute('aria-label', CHOOSER_LABEL);
        el.style.top = resultsList.offsetTop + 'px';
        const choices = [...tie];
        const plate = document.createElement('div');
        plate.className = 'dashboard-hero-search__chooser-plate';
        plate.setAttribute('aria-hidden', 'true'); // the radiogroup's aria-label already announces it
        plate.textContent = CHOOSER_LABEL;
        el.appendChild(plate);
        const buttons = choices.map((c) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'dashboard-hero-search__choice';
            b.setAttribute('role', 'radio');
            const where = document.createElement('span');
            where.className = 'dashboard-hero-search__choice-where';
            where.textContent = 'In ' + c.consult;
            const title = document.createElement('span');
            title.className = 'dashboard-hero-search__choice-title';
            title.textContent = c.result.label;
            const ret = returnKeySvg();
            ret.classList.add('dashboard-hero-search__choice-return'); // shown only on the selected choice
            b.append(where, title, ret);
            b.addEventListener('click', () => pickChoice(c));
            el.appendChild(b);
            return b;
        });
        const close = document.createElement('button');
        close.type = 'button';
        close.className = 'dashboard-hero-search__chooser-close';
        close.setAttribute('aria-label', 'Close');
        close.addEventListener('click', (ev) => { ev.stopPropagation(); closeChooser(); searchInput.focus(); }); // stopPropagation: the document's outside-click handler must not see this detached target and hide the list
        el.appendChild(close);
        el.addEventListener('keydown', (ev) => { onChooserKey(ev, false); });
        heroSearch.appendChild(el);
        resultsList.inert = true; // the rows it covers cannot be reached by Tab or tap while it is open
        chooser = { el, buttons, state: { ...openChooser(choices), sel: tappedAt }, byTap: !!tapped };
        showSelection(!!tapped); // after a tap, focus moves from the covered row to the selected choice
        updateStatus();
        const onPointer = (ev) => {
            if (ev.target instanceof Node && (el.contains(ev.target) || searchInput.contains(ev.target)))
                return;
            closeChooser();
        };
        const onAway = () => closeChooser();
        document.addEventListener('pointerdown', onPointer, true);
        window.addEventListener('hashchange', onAway);
        stopChooserWatch = () => {
            document.removeEventListener('pointerdown', onPointer, true);
            window.removeEventListener('hashchange', onAway);
        };
        return true;
    }
    const unsubscribeState = onSearchStateChange((state) => {
        if (!heroSearch.isConnected) {
            if (disposeDashboardSearch)
                disposeDashboardSearch();
            return;
        } // Home was replaced
        closeChooser(); // a ranking is changing underneath it
        const text = searchInput.value;
        if (state === 'ready') {
            holdExpired = false;
            const carryOut = pendingEnter.take(text, true);
            stopHold();
            if (text.trim())
                renderResults(text); // the final ranking, once
            updateStatus();
            warmTieSoon();
            if (carryOut && !offerChoice())
                resultsList.querySelector('.dashboard-hero-search__result')?.click();
        }
        else if (state === 'limited') {
            holdExpired = false;
            dropHold(); // a degraded ranking never auto-opens
        }
        else {
            updateStatus();
        }
    });
    disposeDashboardSearch = () => {
        unsubscribeState();
        closeChooser();
        pendingEnter.drop();
        stopHold();
        disposeDashboardSearch = null;
    };
    function navigateToResult(r) {
        dropHold();
        const rank = lastResults.indexOf(r) + 1;
        if (rank > 0)
            sinkTrack('search_select', { screen_id: 'home', props: { surface: 'hero', rank_bucket: rankBucket(rank) } });
        noteSearchLanding(searchInput.value, lastResults, r, Date.now()); // memory only, for the "You asked" strip; see services/search-asked.ts
        homeSend(searchInput.value, r, Date.now()); // the one moment typed numbers become pending, before the field is cleared; a drug or calculator row clears them
        searchInput.value = '';
        resultsList.hidden = true;
        resultsList.innerHTML = '';
        updateStatus();
        recordRecent(r, Date.now()); // the result's own ids and titles only, never the typed text
        if (r.type === 'drug' && r.drugId) {
            showDrugModal(r.drugId, r.indication);
            return;
        }
        router.navigate(r.route);
    }
    function renderResults(query) {
        updateStatus();
        if (!query.trim()) {
            clearTimeout(searchTimer);
            resultsList.hidden = true;
            resultsList.innerHTML = '';
            return;
        }
        const results = search(query).slice(0, 12);
        lastResults = results;
        clearTimeout(searchTimer);
        if (query.trim().length >= 2) {
            searchTimer = setTimeout(() => sinkTrack('search', { screen_id: 'home', props: { surface: 'hero', result_bucket: resultBucket(results.length) } }), 800);
        }
        resultsList.innerHTML = '';
        if (results.length === 0) {
            const empty = document.createElement('li');
            empty.className = 'dashboard-hero-search__empty';
            empty.textContent = 'No matches';
            resultsList.appendChild(empty);
            resultsList.hidden = false;
            return;
        }
        for (const [idx, r] of results.entries()) {
            const li = document.createElement('li');
            li.className = idx === 0 ? 'dashboard-hero-search__result dashboard-hero-search__result--lead' : 'dashboard-hero-search__result';
            li.setAttribute('role', 'option');
            li.tabIndex = 0;
            const badge = document.createElement('span');
            badge.className = `dashboard-hero-search__badge dashboard-hero-search__badge--${r.type}`;
            const plate = kindPlate(r.type);
            badge.appendChild(createIcon(plate.icon, 'plate-icon dashboard-hero-search__kind-icon'));
            if (plate.word) {
                const word = document.createElement('span');
                word.className = 'dashboard-hero-search__kind-word';
                word.textContent = plate.word;
                badge.appendChild(word);
            }
            const labelWrap = document.createElement('span');
            labelWrap.className = 'dashboard-hero-search__label-wrap';
            const label = document.createElement('span');
            label.className = 'dashboard-hero-search__label';
            label.textContent = r.label;
            labelWrap.appendChild(label);
            if (r.sublabel) {
                const sub = document.createElement('span');
                sub.className = 'dashboard-hero-search__sublabel';
                sub.textContent = r.sublabel;
                labelWrap.appendChild(sub);
            }
            // Question answers: the app's own words that answer it (verbatim, from the card itself)
            if (r.preview) {
                const preview = document.createElement('span');
                preview.className = 'dashboard-hero-search__preview';
                preview.textContent = r.preview;
                labelWrap.appendChild(preview);
            }
            const calcId = r.type === 'calculator' ? /^\/calculator\/([^/?#]+)/.exec(r.route)?.[1] : undefined;
            if (calcId)
                li.dataset.calcId = calcId;
            li.appendChild(badge);
            li.appendChild(labelWrap);
            // The first row is the one Enter opens: a drawn Return key says so
            if (idx === 0)
                li.appendChild(returnKeySvg());
            // RAPID key: only after the SAME full check as the card passes (approved + holds on live data, or local preview)
            const rapidMatch = r.type === 'consult' ? /^\/tree\/([^/]+)$/.exec(r.route) : null;
            if (rapidMatch && getRapidStrip(rapidMatch[1])) {
                const rid = rapidMatch[1];
                const addKey = () => {
                    if (li.querySelector('.rapid-search-key'))
                        return;
                    li.appendChild(createRapidSearchKey(rid, () => {
                        searchInput.value = '';
                        resultsList.hidden = true;
                        resultsList.replaceChildren();
                        updateStatus();
                        router.navigate('/tree/' + rid + '/rapid');
                    }, r.label));
                };
                if (rapidShown(rid))
                    addKey();
                else
                    void primeRapid(rid).then((ok) => { if (ok && li.isConnected)
                        addKey(); });
            }
            // Pediatric numbers card: colored by the Broselow-equivalent zone (dark or light text per zone)
            if (r.zone) {
                li.style.background = r.zone.bgHex;
                li.style.color = r.zone.textHex;
                li.style.borderLeft = '8px solid rgba(0,0,0,0.45)';
                // Let the answer wrap so the tube depth is never cut off.
                labelWrap.querySelectorAll('span').forEach(sp => {
                    sp.style.color = r.zone.textHex;
                    sp.style.whiteSpace = 'normal';
                    sp.style.overflow = 'visible';
                    sp.style.textOverflow = 'clip';
                    sp.style.webkitLineClamp = 'unset';
                });
                label.style.fontWeight = '800';
            }
            li.addEventListener('click', () => {
                // A tap on either of two tied cards asks which consult, exactly as Enter does (final ranking only).
                if (getSearchState() === 'ready' && offerChoice(r))
                    return;
                navigateToResult(r);
            });
            li.addEventListener('keydown', (ev) => {
                if (ev.key === 'Enter' || ev.key === ' ') {
                    ev.preventDefault();
                    navigateToResult(r);
                }
            });
            resultsList.appendChild(li);
        }
        resultsList.hidden = false;
        syncCalcPlates();
    }
    // Debounce keystrokes (~120 ms); Enter and clear/Escape act immediately.
    let debounceTimer;
    searchInput.addEventListener('input', () => {
        refreshFacts(); // typing only reads: nothing is stored until a result is opened
        holdExpired = false;
        closeChooser(); // editing the text dismisses it
        dropHold(); // the text changed: an earlier Enter no longer applies
        if (debounceTimer !== undefined)
            window.clearTimeout(debounceTimer);
        if (searchInput.value === '') {
            renderResults('');
            return;
        }
        debounceTimer = window.setTimeout(() => renderResults(searchInput.value), 120);
    });
    searchInput.addEventListener('keydown', (ev) => {
        if (chooser && onChooserKey(ev, true))
            return;
        if (ev.key === 'Enter') {
            if (debounceTimer !== undefined)
                window.clearTimeout(debounceTimer);
            const action = decideEnter(getSearchState(), searchInput.value);
            renderResults(searchInput.value);
            if (action === 'open-now') {
                const first = resultsList.querySelector('.dashboard-hero-search__result');
                if (!offerChoice() && first)
                    first.click();
            }
            else if (action === 'hold') {
                startHold(searchInput.value);
                updateStatus();
            }
            else if (action === 'retry') {
                retrySearchIndexes();
            }
        }
        else if (ev.key === 'Escape') {
            dropHold();
            searchInput.value = '';
            resultsList.hidden = true;
            resultsList.innerHTML = '';
            updateStatus();
            searchInput.blur();
        }
    });
    // Click-outside closes results. One listener at a time: replaced on every renderDashboard.
    if (dashboardOutsideClick)
        document.removeEventListener('click', dashboardOutsideClick);
    dashboardOutsideClick = (ev) => {
        if (!heroSearch.isConnected) {
            // Dashboard was replaced by another view: self-remove.
            if (dashboardOutsideClick)
                document.removeEventListener('click', dashboardOutsideClick);
            dashboardOutsideClick = null;
            return;
        }
        if (!heroSearch.contains(ev.target)) {
            resultsList.hidden = true;
        }
    };
    document.addEventListener('click', dashboardOutsideClick);
    // ---- Categories ----
    const categoriesSection = document.createElement('div');
    categoriesSection.className = 'dashboard-categories';
    // Specialties as an index page (Andy, 2026-12-07): one sheet with a head row, the Hubs and Tricks keys, then the
    // two-column index. Each entry keeps its tap target, order and accessible name; only the layout changed.
    const head = document.createElement('div');
    head.className = 'dashboard-categories__head';
    const headTitle = document.createElement('h2');
    headTitle.className = 'dashboard-categories__title';
    headTitle.textContent = 'Specialties';
    const headNote = document.createElement('span');
    headNote.className = 'dashboard-categories__note';
    headNote.textContent = 'Consults in each';
    head.append(headTitle, headNote);
    categoriesSection.appendChild(head);
    const allCategories = getSpecialtyCategories();
    const sharedMode = isSharedMode();
    const sharedIds = sharedMode ? new Set(getSharedTreeIds()) : null;
    // Filter: remove tool categories, apply shared mode filter
    let categories;
    if (sharedMode) {
        categories = allCategories
            .map(cat => {
            if (TOOL_ROUTES[cat.id])
                return null;
            const filtered = cat.decisionTrees.filter(t => sharedIds.has(t.id));
            if (filtered.length === 0)
                return null;
            return { ...cat, decisionTrees: filtered };
        })
            .filter((c) => c !== null);
    }
    else {
        categories = allCategories.filter(cat => !TOOL_ROUTES[cat.id]);
    }
    // Sort alphabetically
    categories.sort((a, b) => a.name.localeCompare(b.name));
    // ---- Chief Complaint Hubs + Tricks of the Trade: two slim keys in the head of the sheet ----
    // Hub list filtering happens inside renderHubsHome — we always show the key so future hubs auto-appear
    // without a dashboard change. In shared mode neither key is created, so there is no front row.
    if (!sharedMode) {
        const front = document.createElement('div');
        front.className = 'dashboard-categories__front';
        const hubsCard = document.createElement('button');
        hubsCard.className = 'dashboard-hubs-card';
        hubsCard.type = 'button';
        hubsCard.setAttribute('aria-label', 'Open Chief Complaint Hubs — triage by chief complaint: sick check, exclusions, rescue, imaging, disposition');
        const hubsIcon = document.createElement('span');
        hubsIcon.className = 'dashboard-key-icon';
        hubsIcon.setAttribute('aria-hidden', 'true');
        hubsIcon.appendChild(createIcon('compass', 'dashboard-key-icon__svg'));
        hubsCard.appendChild(hubsIcon);
        const hubsText = document.createElement('span');
        hubsText.className = 'dashboard-hubs-card__text';
        const hubsTitle = document.createElement('div');
        hubsTitle.className = 'dashboard-hubs-card__title';
        hubsTitle.textContent = 'Chief Complaint Hubs';
        const hubsSub = document.createElement('div');
        hubsSub.className = 'dashboard-hubs-card__sub';
        hubsSub.textContent = 'Start from the complaint, land on the consult';
        hubsText.append(hubsTitle, hubsSub);
        hubsCard.appendChild(hubsText);
        hubsCard.addEventListener('click', () => router.navigate('/hubs'));
        front.appendChild(hubsCard);
        const tricksCard = document.createElement('button');
        tricksCard.className = 'dashboard-tricks-card';
        tricksCard.type = 'button';
        tricksCard.setAttribute('aria-label', 'Open Tricks of the Trade — clever bedside techniques by specialty: what it does, how to do it, what you need');
        const tricksIcon = document.createElement('span');
        tricksIcon.className = 'dashboard-key-icon';
        tricksIcon.setAttribute('aria-hidden', 'true');
        tricksIcon.appendChild(createIcon('toolbox', 'dashboard-key-icon__svg'));
        tricksCard.appendChild(tricksIcon);
        const tricksTitle = document.createElement('div');
        tricksTitle.className = 'dashboard-tricks-card__title';
        tricksTitle.textContent = 'Tricks of the Trade';
        tricksCard.appendChild(tricksTitle);
        tricksCard.addEventListener('click', () => router.navigate('/tricks'));
        front.appendChild(tricksCard);
        categoriesSection.appendChild(front);
    }
    const index = document.createElement('div');
    index.className = 'dashboard-categories__index';
    for (const cat of categories) {
        const card = document.createElement('button');
        card.className = 'category-card-v2';
        card.type = 'button';
        card.setAttribute('aria-label', `${cat.name} - ${cat.decisionTrees.length} consults`);
        paintSpecialty(card, cat.id);
        // Content - just name and count, vertically stacked
        const content = document.createElement('div');
        content.className = 'category-card-v2__content';
        const name = document.createElement('div');
        name.className = 'category-card-v2__name';
        // break hints after each slash so "Neurology/Neurosurgery" wraps at the slash, not inside a word; textContent is unchanged
        cat.name.split('/').forEach((part, i, parts) => {
            name.append(part);
            if (i < parts.length - 1)
                name.append('/', document.createElement('wbr'));
        });
        const count = document.createElement('div');
        count.className = 'category-card-v2__count';
        const n = cat.decisionTrees.length;
        // the figure is shown, the word is visually hidden: textContent still reads "26 consults"
        const figure = document.createElement('span');
        figure.textContent = String(n);
        const word = document.createElement('span');
        word.className = 'dashboard-categories__word';
        word.textContent = ` consult${n !== 1 ? 's' : ''}`;
        count.append(figure, word);
        content.appendChild(name);
        content.appendChild(count);
        card.appendChild(content);
        card.addEventListener('click', () => {
            router.navigate(`/category/${cat.id}`);
        });
        index.appendChild(card);
    }
    index.style.setProperty('--index-rows', String(Math.ceil(categories.length / 2)));
    categoriesSection.appendChild(index);
    dashboard.appendChild(categoriesSection);
    // Specialty / Complaint / A to Z switch above the sheet (never in shared mode, where Home stays exactly as it is)
    if (!sharedMode)
        mountHomeBrowse(dashboard, categoriesSection, id => !!TOOL_ROUTES[id]);
    // ---- Unlock All (shared mode only) ----
    if (sharedMode) {
        const unlockBtn = document.createElement('button');
        unlockBtn.className = 'btn-primary dashboard-unlock';
        unlockBtn.textContent = 'Unlock All Consults';
        unlockBtn.addEventListener('click', () => {
            grantFullAccess();
            renderDashboard(container);
        });
        dashboard.appendChild(unlockBtn);
    }
    // ---- Disclaimer ----
    const disclaimer = document.createElement('p');
    disclaimer.className = 'dashboard-disclaimer';
    disclaimer.textContent = 'This tool is for educational and clinical decision support purposes only. It does not replace clinical judgment.';
    dashboard.appendChild(disclaimer);
    container.appendChild(dashboard);
    // ---- Build search index eagerly so first keystroke always has results ----
    buildSearchIndex();
    // ---- Hide global app header (dashboard has its own logo) ----
    const appHeader = document.querySelector('.app-header');
    if (appHeader)
        appHeader.style.display = 'none';
    // ---- Show global tab bar ----
    const globalTabBar = document.getElementById('bottom-tab-bar');
    if (globalTabBar)
        globalTabBar.style.display = '';
}
