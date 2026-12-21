// myMedKitt — App Entry Point
// Registers service worker, sets up routes, renders views.
// Pearl white theme — no dark/light toggle needed.
import { DATA_VERSION } from './services/cache-db.js';
import { initFactAdoption } from './services/fact-adoption.js';
import { renderProcedureApp } from './components/procedure-app.js';
import { router } from './services/router.js';
import { renderDashboard, stopOpenConsultsTimer } from './components/dashboard.js';
import { renderSpecialtyView } from './components/specialty-view.js';
import { consultJustLeft } from './services/consult-origin.js';
import { historyCalcConsult, stampCalcConsult } from './services/consult-history.js';
import { renderConsultFlow, renderLoadFailed, leaveConsultScreen, forgetLeftConsult } from './components/consult-flow.js';
import { renderHubsHome } from './components/hubs-home.js';
import { renderTricksHome, renderTricksSpecialty } from './components/tricks-home.js';
import { renderReferencePanel } from './components/reference-table.js';
import { renderCalculator, renderCalculatorList } from './components/calculator.js';
import { renderDrugList } from './components/drug-store.js';
import { initDrugs } from './services/drug-service.js';
import { initCategories } from './services/category-service.js';
import { initInfoPages } from './services/info-service.js';
import { addSharedConsult, markOrganicVisit, hasFullAccess } from './services/shared-mode.js';
import { showSplashScreen } from './components/splash-screen.js';
import { removeContextualToolbar, hasContextualToolbar } from './components/contextual-toolbar.js';
import { showInfoModal } from './components/info-page.js';
import { resolveNodeTreeId, setCurrentTreeId } from './services/node-resolver.js';
import { initAppUpdates, scheduleCacheWarm } from './services/app-update.js';
import { initOfflineBadge } from './components/offline-badge.js';
import { initOverlayHistory, OVERLAY_SELECTOR } from './services/consult-history.js';
import { initRapidPreview } from './services/rapid-service.js';
// -------------------------------------------------------------------
// Service Worker Registration
// -------------------------------------------------------------------
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
            console.log('Service worker registered:', reg.scope);
            reg.update();
            scheduleCacheWarm(reg);
        }).catch((err) => {
            console.error('Service worker registration failed:', err);
        });
        // Reload on upgrade only at a safe moment (never mid-case); see services/app-update.ts
        initAppUpdates();
    }
}
// -------------------------------------------------------------------
// View Rendering Helpers
// -------------------------------------------------------------------
function getMain() {
    const el = document.getElementById('main-content');
    if (!el)
        throw new Error('Missing #main-content element');
    return el;
}
let homeScrollTop = 0;
function clearMain() {
    const main = getMain();
    if (main.querySelector('.dashboard') || main.querySelector('.rolodex')) {
        homeScrollTop = main.scrollTop;
    }
    stopOpenConsultsTimer();
    // Whatever route replaces this screen, a consult screen stops holding its open-consult slot (empty ones are discarded).
    leaveConsultScreen();
    main.innerHTML = '';
    // Reset scroll on every route change so Pharmacy/Med-Calc/specialty views
    // don't open mid-list (hiding back button + title) after exiting a consult.
    // handleHome restores homeScrollTop after rendering the dashboard.
    main.scrollTop = 0;
    // Restore app header (dashboard hides it)
    const appHeader = document.querySelector('.app-header');
    if (appHeader)
        appHeader.style.display = '';
    return main;
}
function renderPlaceholder(title, subtitle, icon) {
    const main = clearMain();
    const container = document.createElement('div');
    container.className = 'empty-state';
    const iconEl = document.createElement('div');
    iconEl.className = 'empty-state-icon';
    iconEl.textContent = icon;
    const titleEl = document.createElement('h3');
    titleEl.textContent = title;
    const subtitleEl = document.createElement('p');
    subtitleEl.textContent = subtitle;
    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'empty-state-back';
    backBtn.textContent = '\u2190 Back to Home';
    backBtn.addEventListener('click', () => {
        router.navigate('/');
    });
    container.appendChild(iconEl);
    container.appendChild(titleEl);
    container.appendChild(subtitleEl);
    container.appendChild(backBtn);
    main.appendChild(container);
}
// -------------------------------------------------------------------
// Tab Bar Management
// -------------------------------------------------------------------
/** Show/hide the global tab bar and set active state */
function showGlobalTabBar(activeTab) {
    const tabBar = document.getElementById('bottom-tab-bar');
    if (!tabBar)
        return;
    tabBar.style.display = '';
    const tabs = tabBar.querySelectorAll('.tab-item');
    tabs.forEach(tab => {
        const tabId = tab.getAttribute('data-tab');
        if (tabId === activeTab) {
            tab.classList.add('active');
        }
        else {
            tab.classList.remove('active');
        }
    });
}
function hideGlobalTabBar() {
    const tabBar = document.getElementById('bottom-tab-bar');
    if (tabBar)
        tabBar.style.display = 'none';
}
// -------------------------------------------------------------------
// Route Handlers
// -------------------------------------------------------------------
// -------------------------------------------------------------------
// Open on the search bar
// -------------------------------------------------------------------
const HOME_SEARCH_INPUT = '.dashboard-hero-search__input';
/** True while Home has not yet been shown as this page load's first screen. */
let initialSearchFocusPending = false;
function legalAckShowing() {
    const el = document.getElementById('legal-splash');
    return !!el && !el.classList.contains('legal-splash-hidden');
}
/**
 * RULE: the search field takes focus once per page load, and only when Home is the app's first screen.
 * Coming back to Home later (from a consult, list or calculator) never focuses it, so the restored scroll
 * position and the "Open consults" section stay exactly as they were and no keyboard pops up over them.
 * It never focuses behind the legal acknowledgement: on a first visit it waits until that is acknowledged.
 */
function focusSearchOnOpen() {
    if (!initialSearchFocusPending)
        return;
    initialSearchFocusPending = false;
    const legal = document.getElementById('legal-splash');
    const focusNow = () => {
        const input = document.querySelector(HOME_SEARCH_INPUT);
        // Still on Home and nothing else has taken focus meanwhile.
        if (!input || !input.isConnected || legalAckShowing())
            return;
        // (the Acknowledge button that was just tapped may still hold focus: that does not count)
        const active = document.activeElement;
        if (active && active !== document.body && active !== input && !legal?.contains(active))
            return;
        input.focus({ preventScroll: true });
    };
    if (!legalAckShowing() || !legal) {
        focusNow();
        return;
    }
    // Legal acknowledgement is up: focus once it is acknowledged (legal-banner.js adds legal-splash-hidden).
    const mo = new MutationObserver(() => {
        if (legalAckShowing())
            return;
        mo.disconnect();
        focusNow();
    });
    mo.observe(legal, { attributes: true, attributeFilter: ['class'] });
}
/** "/" on Home focuses the search field, unless focus is already in a field or something covers Home. */
function initSearchShortcut() {
    document.addEventListener('keydown', (e) => {
        if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || e.isComposing || e.defaultPrevented)
            return;
        const t = e.target;
        if (t instanceof Element && t.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))
            return;
        if (legalAckShowing())
            return;
        const main = document.getElementById('main-content');
        const input = main?.querySelector(HOME_SEARCH_INPUT);
        if (!main || !input || !main.querySelector('.dashboard'))
            return; // not on Home
        if (document.querySelector(OVERLAY_SELECTOR) || document.querySelector('.info-modal-overlay.active, #legal-modal.active'))
            return;
        e.preventDefault();
        input.focus({ preventScroll: true });
        input.select();
    });
}
function handleHome(_params) {
    if (!hasFullAccess()) {
        markOrganicVisit();
    }
    removeContextualToolbar();
    showGlobalTabBar('home');
    const main = clearMain();
    forgetLeftConsult(); // Home picks consults: a pick here starts a NEW slot
    renderDashboard(main);
    // Restore scroll after render
    requestAnimationFrame(() => {
        main.scrollTop = homeScrollTop;
    });
    focusSearchOnOpen();
}
function handleCategory(params) {
    removeContextualToolbar();
    hideGlobalTabBar();
    const id = params['id'] ?? 'unknown';
    const main = clearMain();
    forgetLeftConsult(); // a consult-picking screen: a pick here starts a NEW slot
    renderSpecialtyView(main, id);
}
// Drug-card consults (src/data/drug-consults.ts). The data is not imported here so Home stays light: treeId -> frozen virtual-id scheme,
// kept equal to each consult's config by scripts/transplant-drugs.test.ts.
const DRUG_CONSULT_VIRTUAL_ID = {
    'onc-drug-side-effects': /^odse-(drug|reg|class|cancer|ctype|cx)-/, // see data/onc-drugs/index.ts
    'transplant-drug-side-effects': /^tdse-(drug|reg|class|organ|cx)-/, // see data/transplant-drugs/index.ts
};
function handleTree(params) {
    hideGlobalTabBar();
    const id = params['id'] ?? 'unknown';
    setCurrentTreeId(id);
    const main = clearMain();
    removeContextualToolbar();
    if (renderProcedureApp(main, id))
        return;
    if (DRUG_CONSULT_VIRTUAL_ID[id]) {
        openDrugConsult(main, undefined, id);
        return;
    }
    void renderConsultFlow(main, id);
}
/** #/tree/<id>/rapid: load the consult as /tree/<id> does (restoring any saved session), card on top. */
function handleTreeRapid(params) {
    const id = params['id'] ?? 'unknown';
    // Swap the hash for the plain consult hash without a hashchange, so Back from the card lands on the consult.
    window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search + '#/tree/' + id);
    hideGlobalTabBar();
    setCurrentTreeId(id);
    const main = clearMain();
    removeContextualToolbar();
    if (renderProcedureApp(main, id))
        return;
    void renderConsultFlow(main, id, { openRapid: true });
}
/** Drug-consult pages load lazily; a failed load ends on Try again, never a blank screen. */
function openDrugConsult(main, nodeId, treeId) {
    const requested = window.location.hash;
    import('./components/onc-drug-consult.js')
        .then((m) => m.renderOncConsult(main, nodeId, treeId))
        .catch((err) => {
        console.error('[drug-consult] failed to open', treeId, err);
        if (window.location.hash === requested)
            renderLoadFailed(main, () => openDrugConsult(main, nodeId, treeId));
    });
}
function handleTreeNode(params) {
    hideGlobalTabBar();
    const treeId = params['id'] ?? 'unknown';
    const nodeId = params['nodeId'] ?? 'unknown';
    setCurrentTreeId(treeId);
    const main = clearMain();
    // Virtual drug / regimen / class / cancer / organ / complaint ids are not tree nodes: the drug-consult component renders them.
    // Real odse-tox-* nodes fall through to the normal consult flow.
    if (DRUG_CONSULT_VIRTUAL_ID[treeId]?.test(nodeId)) {
        removeContextualToolbar();
        openDrugConsult(main, nodeId, treeId);
        return;
    }
    void renderConsultFlow(main, treeId, { jumpToNodeId: nodeId });
}
/**
 * Bare node deep-link: `#/node/<nodeId>` with no consult in the path.
 *
 * ~3,200 in-body markdown links across consults, stop pages and info pages are
 * authored this way. No route ever matched them, so they all fell through to the
 * not-found handler and left the clinician on a blank screen mid-consult (verified
 * live in production 2026-08-23). We resolve the owning consult and redirect to the
 * canonical /tree/:id/node/:nodeId so there is still exactly one real node route.
 */
function handleBareNode(params) {
    const nodeId = params['nodeId'] ?? '';
    void resolveNodeTreeId(nodeId).then((treeId) => {
        // The user may have navigated away while the map was fetching. Only act if
        // the hash still points at the link we were asked to resolve.
        if (!window.location.hash.includes(`/node/${nodeId}`))
            return;
        if (treeId) {
            router.navigate(`/tree/${treeId}/node/${nodeId}`, { replace: true });
        }
        else {
            handleNotFound();
        }
    });
}
function handleReference(params) {
    removeContextualToolbar();
    showGlobalTabBar('');
    const main = clearMain();
    const treeId = params['treeId'];
    void renderReferencePanel(main, treeId);
}
function handleDrugList(_params) {
    removeContextualToolbar();
    showGlobalTabBar('pharmacy');
    const main = clearMain();
    renderDrugList(main);
}
function handleCalculatorList(_params) {
    removeContextualToolbar();
    showGlobalTabBar('med-calc');
    const main = clearMain();
    renderCalculatorList(main);
}
function handleCalculator(params) {
    // '#/calculator/<id>?q=2y&tab=airway': the query part prefills the tool (read by the tool itself)
    const id = (params['id'] ?? 'unknown').split('?')[0];
    // If opened from a consult toolbar, keep consult context (no global tab bar)
    const fromConsult = hasContextualToolbar();
    if (fromConsult) {
        // Keep contextual toolbar visible, hide global tab bar
        hideGlobalTabBar();
    }
    else {
        removeContextualToolbar();
        showGlobalTabBar('med-calc');
    }
    const main = clearMain();
    // Opened by the route change that left a consult screen: its numbers fill the boxes (null from Med-Calc, a link, anything else).
    // An entry that was opened from a consult before (Back, Forward, reload) keeps that consult, whatever was on screen last.
    const consult = historyCalcConsult() ?? consultJustLeft();
    if (consult)
        stampCalcConsult(consult);
    renderCalculator(main, id, { consult });
}
function handleShare(params) {
    const treeId = params['treeId'] ?? '';
    if (treeId) {
        addSharedConsult(treeId);
    }
    window.location.replace('#/tree/' + treeId);
}
function handleHubsHome(_params) {
    removeContextualToolbar();
    hideGlobalTabBar();
    const main = clearMain();
    forgetLeftConsult(); // a consult-picking screen: a pick here starts a NEW slot
    renderHubsHome(main);
}
function handleTricksHome(_params) {
    removeContextualToolbar();
    hideGlobalTabBar();
    const main = clearMain();
    forgetLeftConsult(); // a consult-picking screen: a pick here starts a NEW slot
    renderTricksHome(main);
}
function handleTricksSpecialty(params) {
    removeContextualToolbar();
    hideGlobalTabBar();
    const main = clearMain();
    forgetLeftConsult(); // a consult-picking screen: a pick here starts a NEW slot
    renderTricksSpecialty(main, params['specialtyId'] ?? '', params['anchorId']);
}
/** True until a first screen is drawn: app.html's own "Loading..." placeholder does not count as one. */
function nothingOpenYet() {
    const main = document.getElementById('main-content');
    return !main || main.children.length === 0 || !!main.querySelector('#boot-loading');
}
function handleNotFound() {
    removeContextualToolbar();
    showGlobalTabBar('');
    renderPlaceholder('Page Not Found', 'This route doesn\u2019t exist. Tap back or go home.', '\u2753');
    const main = getMain();
    const homeBtn = document.createElement('button');
    homeBtn.className = 'btn-primary';
    homeBtn.textContent = 'Go Home';
    homeBtn.style.marginTop = '16px';
    homeBtn.addEventListener('click', () => router.navigate('/'));
    main.querySelector('.empty-state')?.appendChild(homeBtn);
}
// -------------------------------------------------------------------
// Initialize
// -------------------------------------------------------------------
async function init() {
    document.querySelector('.legal-footer p:last-child')?.append(' · Build ' + DATA_VERSION);
    registerServiceWorker();
    initOfflineBadge();
    initOverlayHistory();
    initRapidPreview();
    // Initialize data services; the splash covers exactly this wait (300 ms minimum), then fades
    const dataReady = Promise.all([initDrugs(), initCategories(), initInfoPages()]);
    const splashPromise = showSplashScreen(dataReady);
    await dataReady;
    await splashPromise;
    // Tab bar click delegation
    const tabBar = document.getElementById('bottom-tab-bar');
    if (tabBar) {
        tabBar.addEventListener('click', (e) => {
            const target = e.target.closest('.tab-item');
            if (!target)
                return;
            e.preventDefault();
            const href = target.getAttribute('href');
            if (href) {
                const path = href.replace('#', '');
                router.navigate(path);
            }
        });
    }
    // Register routes
    router.on('/', handleHome);
    router.on('/share/:treeId', handleShare);
    router.on('/category/:id', handleCategory);
    router.on('/tree/:id', handleTree);
    router.on('/tree/:id/node/:nodeId', handleTreeNode);
    router.on('/tree/:id/rapid', handleTreeRapid);
    // Bare node deep-link used by ~3,200 in-body markdown links across consults,
    // stop pages and info pages. Resolves the owning consult, then redirects to the
    // canonical /tree/:id/node/:nodeId above. See handleBareNode.
    router.on('/node/:nodeId', handleBareNode);
    // Legacy URL compatibility: /consult/:id used by old QR codes/links → redirect to /tree/:id
    router.on('/consult/:id', (params) => {
        router.navigate('/tree/' + params.id);
    });
    router.on('/consult/:id/node/:nodeId', (params) => {
        router.navigate('/tree/' + params.id + '/node/' + params.nodeId);
    });
    router.on('/reference/:treeId', handleReference);
    router.on('/reference', handleReference);
    router.on('/drugs', handleDrugList);
    router.on('/calculators', handleCalculatorList);
    router.on('/calculator/:id', handleCalculator);
    // Info-page overlay route — matches inline #/info/<id> body links used by hub
    // consults' "Open first" cross-links (e.g., aj-steps, aj-stop). Opens the
    // existing info modal over whatever's currently rendered. If the underlying
    // view is the splash / nothing (direct URL hit or share-link), render the
    // dashboard first so the close-x has somewhere meaningful to dismiss back to.
    router.on('/info/:id', (params) => {
        if (nothingOpenYet())
            handleHome({});
        const ok = showInfoModal(params.id);
        if (!ok) {
            handleNotFound();
        }
    });
    // Search-result deep link: same overlay, scrolled to and flashed on one section of the page.
    router.on('/info/:id/at/:anchor', (params) => {
        if (nothingOpenYet())
            handleHome({});
        if (!showInfoModal(params.id, params.anchor))
            handleNotFound();
    });
    router.on('/hubs', handleHubsHome);
    router.on('/tricks', handleTricksHome);
    router.on('/tricks/:specialtyId', handleTricksSpecialty);
    router.on('/tricks/:specialtyId/trick/:anchorId', handleTricksSpecialty);
    router.onNotFound(handleNotFound);
    // Open on the search bar: only when the app's first screen is Home (see focusSearchOnOpen).
    initialSearchFocusPending = ['', '#', '#/'].includes(window.location.hash);
    initSearchShortcut();
    // Typed facts follow every route change (services/fact-adoption.ts); listen before the router starts.
    initFactAdoption();
    // Start routing
    router.start();
    window.dispatchEvent(new Event('medkitt-booted'));
}
/** A startup file that fails to download must never leave "Loading..." up: docs/boot-guard.js retries, then says so. */
function boot() {
    init().catch((err) => {
        console.error('[boot] startup failed', err);
        window.dispatchEvent(new Event('medkitt-boot-failed'));
    });
}
// Boot when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
}
else {
    boot();
}
