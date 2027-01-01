import { paintConsult } from '../services/pop-art.js';
import { mountBoxerTool } from './boxers-fracture.js';
import { mountEpsTools } from './eps.js';
import { mountPegTool, resetPegTool } from './peg-tube.js';
import { obPanel } from './ob-patient.js';
// myMedKitt — Consult Flow (replaces tree-wizard.ts)
// Renders stacked decision cards on pearl white background.
// Uses ConsultFlowController for state management.
import { consultOpened, consultLeft, routeChanged } from '../services/fact-adoption.js';
import { setConsultOnScreen, setConsultJustLeft, watchConsultFacts, unwatchConsultFacts } from '../services/consult-origin.js';
import { finishEntries } from '../services/open-entry.js';
import { ConsultFlowController } from '../services/consult-flow-controller.js';
import { getTreeConfig } from '../services/tree-service.js';
import { createDecisionCard } from './decision-card.js';
import { handleInlineLinkClick } from './text-renderer.js';
import { renderContextualToolbar, removeContextualToolbar } from './contextual-toolbar.js';
import { createPlateIcon } from './button-3d.js';
import { createIcon } from './tool-icons.js';
import { nodeKindPlate } from './search-kind.js';
import { isOutlineOpen, renderLayoutSwitch, openOutline, closeOutline, reattachOutline, forget as forgetOutline } from './pathway-outline.js';
import { createCriticalActionsButton } from './critical-actions.js';
import { createRapidKey, openRapidCard } from './rapid-card.js';
import { rapidLive } from '../services/rapid-service.js';
import { router } from '../services/router.js';
import { getAllCategories } from '../services/category-service.js';
import { addRecentConsult } from './dashboard.js';
import { trackConsultOpen, trackNodeVisit, sinkTrack } from '../services/kittmd-analytics.js';
import { isPinned, togglePin } from '../services/pins.js';
import { recordConsultOpen } from '../services/consult-usage.js';
import { beginChangedVisit, paintChangedMarks } from './changed-since.js';
import { showToast } from './toast.js';
import { buildAskedStrip } from './search-landing-ui.js';
import { takeSearchLanding } from '../services/search-asked.js';
import { buildSectionRail } from '../services/section-rail.js';
import { openRowsForLanding } from './ddx-rows.js';
import { LANDING_GAP_PX, LANDING_OPEN_SELECTOR, landingScrollTop } from '../services/search-landing.js';
import { getSlot, createSlot, closeSlot, releaseSlot, findOtherFor, findLegacy, clearLegacy, listOpen, isEmptySlot, isClosed, rebaseStart, colourName, colourHex, slotInk, formatAge, positionSig, OPEN_FROM_HOME_KEY, OPEN_CAP_MESSAGE_KEY, } from '../services/open-consults.js';
import { beginConsultHistory, historySlotId, setConsultSlot, syncConsultHistory, canStepBackViaHistory, stepBackViaHistory, leaveConsultHistory, OVERLAY_SELECTOR, historyConsultReturn, setConsultReturn, readConsultReturn, } from '../services/consult-history.js';
import { scheduleConsultHeaderFit } from './consult-header-fit.js';
import { renderEverywhereGroup, renderUsageGroups, watchSearchState, unwatchSearchState } from './consult-search-everywhere.js';
import { recordRecent } from '../services/recent-answers.js';
import { showDrugModal } from './drug-store.js';
import { buildPatientStrip, patientFactsFor, dropPatientUndo } from './patient-strip.js';
import { drawValueMarks } from './value-mark.js';
import { getToolbarConfig } from '../data/toolbar-configs.js';
import { buildCardNav, showCardNavHint, attachCardSwipe } from './card-nav.js';
import { cardKeyAction } from '../services/swipe-gesture.js';
let controller = null;
let currentConfig = null;
/**
 * Replace the header's "Section N of M" text with a rail of one slot per section.
 * Leaves the text line untouched when there is no text, no config, or the current section has no slot.
 */
function renderSectionRail(progress, ctl) {
    const orig = progress.textContent ?? '';
    const node = ctl.getCurrentNode();
    if (!orig || !currentConfig || !node)
        return;
    const rail = buildSectionRail(ctl.getEngine().getAllNodes(), currentConfig.moduleLabels ?? [], node.id, ctl.getCardStack().filter(c => !c.autoAdvanced).map(c => c.nodeId));
    if (!rail)
        return;
    const sr = document.createElement('span');
    sr.className = 'section-rail__sr';
    sr.textContent = orig;
    const ol = document.createElement('ol');
    ol.className = 'section-rail';
    ol.dataset.count = String(rail.slots.length);
    let nowLabel = null;
    for (const slot of rail.slots) {
        const li = document.createElement('li');
        li.className = `section-rail__seg section-rail__seg--${slot.state}`;
        li.dataset.mod = String(slot.mod);
        // Every pill opens its section's first card, before or after the one on screen.
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'section-rail__btn';
        btn.setAttribute('aria-label', `Go to section ${slot.mod}${slot.label ? `, ${slot.label}` : ''}`);
        if (slot.state === 'now')
            btn.setAttribute('aria-current', 'step');
        btn.addEventListener('click', () => goToSection(slot.mod));
        const num = document.createElement('span');
        num.className = 'section-rail__n';
        num.textContent = String(slot.mod);
        btn.appendChild(num);
        if (slot.state === 'now' && slot.label) {
            nowLabel = document.createElement('span');
            nowLabel.className = 'section-rail__label';
            nowLabel.textContent = slot.label;
            btn.appendChild(nowLabel);
        }
        li.appendChild(btn);
        ol.appendChild(li);
    }
    progress.replaceChildren(sr, ol);
    progress.removeAttribute('aria-label'); // the hidden span carries the same words; one announcement, not two
    progress.dataset.rail = '';
    if (nowLabel) {
        const label = nowLabel;
        requestAnimationFrame(() => fitSectionRail(ol, label));
    }
}
/** A section pill: open that section's first card. Answers and history are kept (see TreeEngine.landOnNode), so Back returns here. */
function goToSection(mod) {
    if (!controller || !currentConfig || !delegatedContainer)
        return;
    const id = controller.sectionFirstId(mod, currentConfig.entryNodeId);
    if (!id)
        return;
    if (id === controller.getCurrentNode()?.id) { // already on it: just bring the card into view
        const active = delegatedContainer.querySelector('.decision-card--active');
        if (active)
            scrollCardBelowHeader(active);
        return;
    }
    advance(delegatedContainer, () => controller.landOnNode(id));
}
// Make the section's own name fit whole: shrink the other slots, then the type (never below 11px), then title it.
const SECTION_RAIL_FIT_STEPS = [[0, 12.5], [4, 12.5], [4, 11.5], [8, 11.5], [8, 11]];
function fitSectionRail(ol, label) {
    for (const [dw, fs] of SECTION_RAIL_FIT_STEPS) {
        ol.style.setProperty('--rail-dw', `${dw}px`);
        label.style.fontSize = `${fs}px`;
        if (label.scrollWidth <= label.clientWidth + 0.5)
            return;
    }
    if (label.parentElement)
        label.parentElement.title = label.textContent ?? '';
}
let currentEntryNodeId = null;
let currentTreeId = null;
let delegatedContainer = null;
let jumpNodeListenerRegistered = false;
let cardKeyListenerRegistered = false;
/** A history step-back is in flight (popstate has not landed): a second Back must wait, not exit the consult. */
let backPending = false;
let backPendingTimer = null;
/** Arrow to refocus once the step-back render lands. */
let pendingFocus = null;
function setBackPending(on) {
    backPending = on;
    if (backPendingTimer !== null) {
        window.clearTimeout(backPendingTimer);
        backPendingTimer = null;
    }
    if (on)
        backPendingTimer = window.setTimeout(() => { backPending = false; backPendingTimer = null; pendingFocus = null; }, 1000);
}
let searchOpen = false;
let resetUndoToast = null;
/** Where the header back button returns on a deep-linked page, set only by components/onc-drug-consult.ts. */
let returnRoute = null;
export const RETURN_ROUTE_KEY = 'medkitt-return-route';
/** Pages left by in-page jumps, kept only while a return route is set (arrived from an oncology card), so Back retraces them one at a time. */
let jumpBack = [];
function trackedJump(nodeId) {
    if (!controller)
        return;
    if (returnRoute) {
        const cur = controller.getCurrentNode()?.id;
        if (cur && cur !== nodeId)
            jumpBack.push(cur);
    }
    controller.jumpToNode(nodeId);
}
/** "You were here" note, shown above the active card until the position changes. */
let resumeNote = null;
let closeConfirming = false;
let leftConsult = null;
/** Set when this consult was opened by a link inside another consult: the chip above the card and Back on the first card both go there. */
let crossReturn = null;
/** A result picked from the Search field's "Everywhere" group that opens another consult: lets that consult's Exit return here, once. */
let searchDetour = null;
const DETOUR_MAX_MS = 5000;
/** This consult was opened from the Search field's second group: Exit returns to crossReturn instead of leaving. */
let exitReturns = false;
let exitReturnsAt = 0;
const EXIT_RETURN_MAX_MS = 60 * 60 * 1000;
/** Exit returns to the consult the search was made from: once, within the hour, while the way back still exists. */
function exitReturnsNow() {
    return exitReturns && !!crossReturn && Date.now() - exitReturnsAt < EXIT_RETURN_MAX_MS;
}
/** One-shot (sessionStorage): the return record being followed, so the consult it lands on resumes its slot and gets its own way back, not a chip pointing at the consult just left. */
export const RETURN_HOP_KEY = 'medkitt-return-hop';
/** Consult-picking screens (Home, category list, hubs, tricks): a pick there starts a NEW slot, so forget the one just left. */
export function forgetLeftConsult() {
    leftConsult = null;
}
function sessionSigNow() {
    const s = controller?.getEngine().getSession();
    return s ? positionSig(s) : '';
}
/** The consult screen is being left (any route change): dismiss its Undo toast, and let go of its slot (an empty one is discarded). */
export function leaveConsultScreen() {
    // First, while the numbers are still where the box read them: an edited box on the screen being left (this consult's, or a calculator's
    // opened from one) is saved now. Back can come with the keyboard still up, and then no change event is promised.
    finishEntries();
    unwatchConsultFacts();
    setBackPending(false);
    pendingFocus = null;
    resetUndoToast?.dismiss();
    resetUndoToast = null;
    dropPatientUndo();
    stopStripClock();
    const id = controller?.getEngine().getSlotId();
    // Remembered (this tab, in memory) so a link into the same consult from anywhere but a consult-picking screen
    // resumes this slot even when the navigation lost history.state.
    const leftNode = controller?.getCurrentNode() ?? null;
    leftConsult = id && currentTreeId
        ? { treeId: currentTreeId, slotId: id, nodeId: leftNode?.id ?? null, title: getConsultTitle(currentTreeId), nodeTitle: leftNode?.title ?? null, ret: crossReturn }
        : null;
    // The same condition says which consult a calculator opened by this very route change comes from (null after any other screen).
    setConsultJustLeft(id && currentTreeId ? { slotId: id, treeId: currentTreeId } : null);
    setConsultOnScreen(null);
    crossReturn = null;
    exitReturns = false; // searchDetour is NOT cleared here: this runs before openConsultFlow during the navigation it belongs to
    unwatchSearchState();
    if (id && currentTreeId)
        consultLeft(id, currentTreeId); // an empty slot's typed numbers wait for Back to this consult
    if (id)
        releaseSlot(id, Date.now());
    controller?.getEngine().bindSlot(null);
    closeConfirming = false;
    resumeNote = null;
    landing = null; // the typed question must not outlive the screen it was shown on
}
/** The consult's disclaimer line (shared with components/onc-drug-consult.ts). */
export const CONSULT_DISCLAIMER = 'This tool is for educational and clinical decision support purposes only. It does not replace clinical judgment. All treatment decisions should be verified against current guidelines and institutional protocols.';
const CONSULT_TITLE_OVERRIDES = {
    'acute-agitation': 'Acute Agitation',
    'acute-psychosis': 'Acute Psychosis / First Break',
    'capacity-assessment': 'Capacity Assessment',
    catatonia: 'Catatonia',
    'medical-clearance-psych': 'Psych Medical Stability',
    'psych-assessment': 'Psychiatric Evaluation',
    'psychiatry-assessment': 'MSE Dictation Guide',
    'psych-triage': 'Psych Triage',
};
/**
 * Scroll the active card into view so its top sits just below the sticky
 * consult header. scrollIntoView({block:'center'}) was clipping the question
 * title behind .consult-flow-header (position:sticky, z-index:50) — bedside
 * decisions could land on answer buttons before the user saw the question.
 */
function scrollCardBelowHeader(cardEl) {
    const card = cardEl.closest('.active-card-wrap') ?? cardEl;
    const main = document.getElementById('main-content');
    if (!main) {
        card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
    }
    const header = main.querySelector('.consult-flow-header');
    const headerH = header ? header.getBoundingClientRect().height : 0;
    const cardRect = card.getBoundingClientRect();
    const mainRect = main.getBoundingClientRect();
    const target = main.scrollTop + (cardRect.top - mainRect.top) - headerH - 12;
    main.scrollTo({ top: Math.max(0, target), behavior: 'smooth' });
}
/**
 * A card reached from Home search: open its "More Details" (once, nothing stored) and put the card's
 * title just under the header so the answer is on screen with no further tap. Instant, not smooth:
 * the details have just changed the card's height, and a smooth scroll would aim at the old layout.
 * Only the search landing calls this; walking the consult goes through scrollCardBelowHeader.
 */
function landSearchResult(card) {
    const wrap = card.closest('.active-card-wrap') ?? card;
    card.querySelectorAll(LANDING_OPEN_SELECTOR).forEach(d => { d.open = true; });
    // differential rows hide their text until tapped: open the ones that hold what the search matched (nothing stored)
    let heldRow = null;
    try {
        const a = landing && landing.nodeId === card.getAttribute('data-node-id') ? landing.asked : null;
        heldRow = a ? openRowsForLanding(card, a.asked, a.results.find(r => r.route === a.route)?.preview) : null;
    }
    catch { /* rows stay as they were */ }
    const main = document.getElementById('main-content');
    if (!main) {
        card.scrollIntoView({ block: 'start' });
        return;
    }
    const header = main.querySelector('.consult-flow-header');
    // The card's own entrance (card-appear, translateY 12px to 0) is still running on the first frame, and
    // getBoundingClientRect includes it: aiming at that reading parks the card 12px too high once it ends.
    card.getAnimations?.().forEach(a => { if (a.animationName === 'card-appear')
        a.finish(); });
    // The header is sticky, so where its bottom edge sits depends on the scroll position: measure again
    // after each jump (two passes settle it; a third is a guard) instead of trusting the first reading.
    // With a "You asked" strip above the card, the strip sits just under the header and the card follows it.
    const anchor = wrap.previousElementSibling?.classList.contains('asked-strip') ? wrap.previousElementSibling : wrap;
    for (let pass = 0; pass < 3; pass++) {
        const headerBottom = header ? header.getBoundingClientRect().bottom : main.getBoundingClientRect().top;
        const cardTop = anchor.getBoundingClientRect().top;
        if (Math.abs(cardTop - headerBottom - LANDING_GAP_PX) < 1)
            break;
        main.scrollTo({ top: landingScrollTop(main.scrollTop, cardTop, headerBottom), behavior: 'instant' });
    }
    // a matched row below the fold: bring it just under the header so the match is on screen
    if (heldRow) {
        const headerBottom = header ? header.getBoundingClientRect().bottom : main.getBoundingClientRect().top;
        const r = heldRow.getBoundingClientRect();
        if (r.bottom > window.innerHeight - 80 || r.top < headerBottom)
            main.scrollTo({ top: landingScrollTop(main.scrollTop, r.top, headerBottom), behavior: 'instant' });
    }
}
/**
 * The card Home search just landed on, while it is still the card on screen. Holds the question asked
 * (memory only: see services/search-asked.ts). Dropped the moment any other card is shown, the consult screen is left, or the consult is opened again.
 */
let landing = null;
/** Which step of opening a consult was running, so a failure report says where it broke. */
let flowStage = 'start';
/**
 * Opens a consult. Any failure inside (content load, saved session, first render) ends on a
 * "did not load" screen with Try again, never on the blank page the router left behind.
 * The error event carries the stage and error class only (ids and enums, no message text).
 */
export async function renderConsultFlow(container, treeId, options) {
    const requestedRoute = window.location.hash;
    flowStage = 'start';
    try {
        await openConsultFlow(container, treeId, options);
    }
    catch (err) {
        const name = String(err?.name || 'unknown').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24) || 'unknown';
        sinkTrack('error', { screen_id: requestedRoute.replace(/^#\/?/, ''), props: { kind: `cf-${flowStage}-${name}` } });
        console.error(`[consult-flow] ${treeId} failed at ${flowStage}`, err);
        if (window.location.hash !== requestedRoute && window.location.hash !== `#/tree/${treeId}`)
            return;
        renderLoadFailed(container, () => { void renderConsultFlow(container, treeId, options); });
    }
}
async function openConsultFlow(container, treeId, options) {
    const requestedRoute = window.location.hash;
    // One-shot: consumed here, whatever happens next; timed now, before the config load, so a slow load cannot expire it.
    const detour = searchDetour && Date.now() - searchDetour.at < DETOUR_MAX_MS ? searchDetour : null;
    searchDetour = null;
    exitReturns = false;
    searchOpen = false; // a newly opened consult starts with its Search field closed
    forgetOutline(); // a newly opened consult always starts in Cards
    setBackPending(false);
    pendingFocus = null;
    // One-shot: consumed here so a stale value can never redirect a later visit or another consult.
    returnRoute = null;
    jumpBack = [];
    const pendingReturn = sessionStorage.getItem(RETURN_ROUTE_KEY);
    sessionStorage.removeItem(RETURN_ROUTE_KEY);
    // One-shot, consumed before the config await so a failed load cannot leave it behind.
    const fromHomeSlotId = sessionStorage.getItem(OPEN_FROM_HOME_KEY);
    sessionStorage.removeItem(OPEN_FROM_HOME_KEY);
    // One-shot: the return record being followed here (see returnToOrigin).
    let hop = null;
    try {
        hop = readConsultReturn(JSON.parse(sessionStorage.getItem(RETURN_HOP_KEY) || 'null'));
    }
    catch {
        hop = null;
    }
    sessionStorage.removeItem(RETURN_HOP_KEY);
    if (hop && hop.treeId !== treeId)
        hop = null;
    // A fresh navigation has no history state yet; an entry returned to (reload, browser Back / Forward) names its slot and its way back.
    const freshEntry = historySlotId() === null;
    const stampedReturn = historyConsultReturn();
    const cameFrom = leftConsult && leftConsult.treeId !== treeId ? leftConsult : null;
    flowStage = 'config';
    const config = await getTreeConfig(treeId);
    // A slow reference fetch must not overwrite the procedure screen after Back.
    if (window.location.hash !== requestedRoute)
        return;
    if (!config) {
        renderUnavailable(container, treeId);
        return;
    }
    // Which open-consult slot this screen holds. The history entry names it (reload, browser Back/Forward,
    // return from a calculator); a Home row names it through a one-shot flag. Anything else is a fresh
    // navigation: the migrated legacy session first, else a new slot. At six open, a consult that already
    // has a slot resumes its newest one; only a consult with none is refused.
    flowStage = 'slot';
    const slotNow = Date.now();
    let slot = null;
    const leftSlot = leftConsult && leftConsult.treeId === treeId ? leftConsult.slotId : null;
    leftConsult = null;
    for (const named of [hop?.slotId ?? null, fromHomeSlotId, historySlotId(), leftSlot]) {
        const found = named ? getSlot(named, slotNow) : null;
        if (found && found.session.treeId === treeId) {
            slot = found;
            break;
        }
    }
    if (!slot)
        slot = findLegacy(treeId, slotNow);
    if (!slot)
        slot = createSlot(treeId, slotNow);
    if (!slot)
        slot = findOtherFor(treeId, null, slotNow);
    if (!slot) {
        sessionStorage.removeItem('medkitt-tree-entry');
        sessionStorage.setItem(OPEN_CAP_MESSAGE_KEY, '1');
        routeChanged('/', false); // a replace fires no hashchange: drop typed facts waiting for this consult
        router.navigate('/', { replace: true });
        return;
    }
    if (slot.legacy)
        clearLegacy(slot.id, slotNow);
    const slotId = slot.id;
    const slotWasEmpty = isEmptySlot(slot);
    flowStage = 'setup';
    currentConfig = config;
    currentTreeId = treeId;
    landing = null;
    closeConfirming = false;
    resumeNote = null;
    const consultTitle = getConsultTitle(treeId);
    paintConsult(treeId, config.categoryId, consultTitle);
    controller = new ConsultFlowController(config.nodes, consultTitle);
    controller.getEngine().bindSlot(slotId);
    // Track this consult for recents on dashboard
    if (consultTitle) {
        addRecentConsult(treeId, consultTitle, config.categoryId);
        recordConsultOpen(treeId, consultTitle, config.categoryId || 'emergency-medicine');
    }
    // changed-since record from the bundled tree module (async, never blocks the open); repaint the live stack when ready
    beginChangedVisit(treeId, () => {
        const stack = delegatedContainer?.querySelector('.card-stack-container');
        if (currentTreeId === treeId && stack)
            paintChangedMarks(stack, treeId);
    });
    resetUndoToast?.dismiss();
    resetUndoToast = null;
    // Track consult open for KittMD analytics
    trackConsultOpen(treeId);
    // Set up delegated click handler for inline links
    if (delegatedContainer !== container) {
        if (delegatedContainer) {
            delegatedContainer.removeEventListener('click', onInlineLinkClick);
        }
        container.addEventListener('click', onInlineLinkClick);
        delegatedContainer = container;
    }
    // Listen for node-jump events from info page modals
    if (!jumpNodeListenerRegistered) {
        jumpNodeListenerRegistered = true;
        window.addEventListener('medkitt-jump-node', ((e) => {
            if (controller && delegatedContainer) {
                forgetOutline();
                trackedJump(e.detail);
                renderFlow(delegatedContainer);
                // Scroll to the active card after jump
                requestAnimationFrame(() => {
                    if (!delegatedContainer)
                        return;
                    const activeCard = delegatedContainer.querySelector('.decision-card--active');
                    if (activeCard) {
                        scrollCardBelowHeader(activeCard);
                    }
                });
            }
        }));
    }
    // ArrowLeft / ArrowRight step the active card (one listener for the life of the page)
    if (!cardKeyListenerRegistered) {
        cardKeyListenerRegistered = true;
        document.addEventListener('keydown', onCardKey);
    }
    // Check for category-specific entry point override
    const entryOverride = sessionStorage.getItem('medkitt-tree-entry');
    sessionStorage.removeItem('medkitt-tree-entry');
    const entryNodeId = entryOverride || config.entryNodeId;
    currentEntryNodeId = entryNodeId;
    // Restore or start fresh
    flowStage = 'session';
    // The override only starts a consult in a slot that holds nothing yet; it never overwrites answers.
    if (entryOverride && entryOverride !== config.entryNodeId && isEmptySlot(slot)) {
        controller.startConsult(treeId, entryNodeId);
    }
    else {
        const restored = controller.restoreSession(treeId);
        if (!restored) {
            // A saved position that no longer exists drops its slot and takes a new one through the capped path: none free, none started.
            if (!controller.getEngine().getSlotId()) {
                sessionStorage.removeItem('medkitt-tree-entry');
                sessionStorage.setItem(OPEN_CAP_MESSAGE_KEY, '1');
                routeChanged('/', false); // a replace fires no hashchange: drop typed facts waiting for this consult
                router.navigate('/', { replace: true });
                return;
            }
            controller.startConsult(treeId, entryNodeId);
        }
    }
    const heldId = controller.getEngine().getSlotId() ?? slotId;
    setConsultSlot(heldId); // the id the engine actually holds (a dropped slot was replaced)
    setConsultOnScreen({ slotId: heldId, treeId });
    watchConsultFacts(() => refreshOpenBar(container)); // a number changed in a dose panel: the strip and the marks follow at once
    const factsReady = consultOpened(heldId, treeId); // typed facts from a Home search are adopted into a new empty slot (services/fact-adoption.ts)
    // The way back to the consult whose link opened this one. Home, lists and search never set it (forgetLeftConsult).
    if (hop)
        crossReturn = hop.prev;
    else if (!freshEntry)
        crossReturn = stampedReturn;
    else if (cameFrom)
        crossReturn = readConsultReturn({ treeId: cameFrom.treeId, slotId: cameFrom.slotId, nodeId: cameFrom.nodeId, title: cameFrom.title, nodeTitle: cameFrom.nodeTitle, prev: cameFrom.ret });
    else
        crossReturn = null;
    setConsultReturn(crossReturn);
    exitReturns = !!(detour && cameFrom && hop === null && freshEntry && crossReturn
        && cameFrom.slotId === detour.fromSlotId && treeId === detour.toTreeId);
    exitReturnsAt = Date.now();
    // Opened from an Open consults row: say where the clinician was, until something changes.
    const opened = getSlot(heldId, Date.now());
    if (fromHomeSlotId && opened && opened.id === fromHomeSlotId && controller.getCardStack().length > 0) {
        resumeNote = { sig: sessionSigNow(), lastQuestion: opened.lastQuestion, lastAnswer: opened.lastAnswer, touchedAt: opened.touchedAt };
    }
    // Deep-link to a specific node if requested (from search results).
    // Silently falls back to entry node if nodeId is not valid in this tree.
    flowStage = 'jump';
    const jumpId = options?.jumpToNodeId;
    const jumpValid = !!jumpId && config.nodes.some(n => n.id === jumpId);
    if (jumpValid && jumpId) {
        // A landing never erases the session: it keeps answers and history (jumpToNode is for the Steps Summary jump).
        controller.landOnNode(jumpId);
        const asked = takeSearchLanding(treeId, jumpId, Date.now());
        if (asked)
            landing = { nodeId: jumpId, asked };
        // A lookup that landed on a node and is read without answering stays empty (and is discarded on leaving).
        if (slotWasEmpty)
            rebaseStart(heldId, Date.now());
        returnRoute = pendingReturn;
        // The jump is done: swap the hash for the plain consult hash (keeping history.state), as /rapid does,
        // so a reload or a return from a calculator resumes instead of jumping again and wiping answers.
        window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search + '#/tree/' + treeId);
    }
    // Back gesture = Back button: one history entry per card (see services/consult-history.ts)
    flowStage = 'history';
    beginConsultHistory(treeId, (steps) => {
        setBackPending(false);
        if (!controller || !delegatedContainer)
            return;
        for (let i = 0; i < steps && controller.canGoBack(); i++)
            controller.goBack();
        renderFlow(delegatedContainer);
        if (pendingFocus) {
            focusNav(pendingFocus);
            pendingFocus = null;
        }
    });
    // The numbers typed on Home for this consult are in its slot before the first draw.
    flowStage = 'facts';
    await factsReady;
    flowStage = 'render';
    renderFlow(container);
    flowStage = 'rapid';
    // #/tree/<id>/rapid: the consult loads exactly as /tree/<id> does, then the card opens on top.
    if (options?.openRapid && rapidLive(treeId, config))
        openRapid(container);
    // Scroll deep-linked card into view below the sticky header
    if (jumpValid) {
        requestAnimationFrame(() => {
            const activeCard = container.querySelector('.decision-card--active');
            if (activeCard) {
                landSearchResult(activeCard);
                // Briefly mark where a search result landed so the eye finds the answer
                activeCard.classList.add('search-landing-flash');
                setTimeout(() => activeCard.classList.remove('search-landing-flash'), 2200);
            }
        });
    }
}
/** Fold of the three forward handlers (option, continue, input): same side effects, same order. */
function advance(container, step) {
    if (!controller)
        return;
    forgetOutline();
    const nextNode = step();
    // Track node visit for KittMD analytics
    if (nextNode && currentTreeId) {
        trackNodeVisit(currentTreeId, nextNode.id, nextNode);
    }
    renderFlow(container);
    // Auto-scroll to new card
    requestAnimationFrame(() => {
        const cards = container.querySelectorAll('.decision-card--active');
        const last = cards[cards.length - 1];
        if (last) {
            scrollCardBelowHeader(last);
        }
    });
}
/** What Back can do right now (the same moves goBackOneCard makes). */
function canNavBack() {
    return !!controller && (controller.canGoBack() || jumpBack.length > 0 || !!crossReturn || naturalBackId() !== null);
}
/** The card before this one in the consult's own order, for a card with no history behind it (landed on from search or a link). */
function naturalBackId() {
    if (!controller || !currentConfig)
        return null;
    return controller.naturalBackId(currentConfig.entryNodeId, currentEntryNodeId);
}
/** Step one card back. False when there is nothing to step to (the first card). */
function goBackOneCard(container) {
    if (backPending)
        return true; // a step is already on its way
    if (controller?.canGoBack() && canStepBackViaHistory()) {
        // We own the entry below: let popstate do the step so gesture and button stay in sync.
        setBackPending(true);
        stepBackViaHistory();
        return true;
    }
    if (controller?.canGoBack()) {
        controller.goBack();
        renderFlow(container);
        return true;
    }
    if (controller && jumpBack.length) {
        // a page reached by an in-page link: Back goes to the page it was opened from, then on to the card
        controller.jumpToNode(jumpBack.pop());
        if (delegatedContainer)
            renderFlow(delegatedContainer);
        return true;
    }
    if (controller && crossReturn) {
        // first card of a consult opened from another consult's link: Back returns to that consult
        returnToOrigin();
        return true;
    }
    if (controller && currentConfig && naturalBackId() !== null) {
        // a card landed on from search or a link: no history, so step to the card before it in the consult's own order
        forgetOutline();
        controller.goBackNatural(currentConfig.entryNodeId, currentEntryNodeId);
        renderFlow(container);
        return true;
    }
    return false;
}
/** Go back to the consult (and card) whose link opened this one. Its slot resumes with its answers; a slot that held none was discarded, so the card is reopened by id. */
function returnToOrigin() {
    const r = crossReturn;
    if (!r)
        return;
    const slot = getSlot(r.slotId, Date.now());
    const alive = !!slot && slot.session.treeId === r.treeId;
    try {
        sessionStorage.setItem(RETURN_HOP_KEY, JSON.stringify(r));
    }
    catch { /* the consult still opens; it only loses its own way back */ }
    removeContextualToolbar();
    router.navigate(alive || !r.nodeId ? `/tree/${r.treeId}` : `/tree/${r.treeId}/node/${r.nodeId}`);
}
/** "Back to <consult>" above the active card, with a dismiss key. */
function buildReturnChip(container, r) {
    const el = document.createElement('div');
    el.className = 'return-chip';
    const go = document.createElement('button');
    go.type = 'button';
    go.className = 'return-chip__go';
    const arrow = document.createElement('span');
    arrow.className = 'return-chip__arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '\u2190';
    const text = document.createElement('span');
    text.className = 'return-chip__text';
    const where = r.title || 'previous consult';
    const lead = document.createElement('span');
    lead.className = 'return-chip__lead';
    lead.textContent = `Back to ${where}`;
    text.appendChild(lead);
    if (r.nodeTitle && r.nodeTitle !== r.title) {
        const sub = document.createElement('span');
        sub.className = 'return-chip__sub';
        sub.textContent = r.nodeTitle;
        text.appendChild(sub);
    }
    go.append(arrow, text);
    go.addEventListener('click', returnToOrigin);
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'return-chip__close';
    close.setAttribute('aria-label', `Dismiss the way back to ${where}`);
    close.textContent = '\u00D7';
    close.addEventListener('click', () => {
        crossReturn = null;
        setConsultReturn(null);
        renderFlow(container);
    });
    el.append(go, close);
    return el;
}
function showNavHint(text) {
    const nav = delegatedContainer?.querySelector('.card-nav');
    if (nav)
        showCardNavHint(nav, text);
}
function blockedHint(dir) {
    if (dir === 'back') {
        showNavHint('First card. Use Exit to leave.');
        return;
    }
    const st = controller?.forwardState();
    if (st?.kind !== 'blocked')
        return;
    showNavHint(st.reason === 'choose' ? 'Choose an answer to continue'
        : st.reason === 'confirm-input' ? 'Tap Continue to confirm'
            : st.reason === 'acknowledge' ? 'Tap Continue to acknowledge'
                : 'End of pathway');
}
/** Next: re-apply the remembered answer, or Continue on an info card; otherwise say why not. */
function goForward(container) {
    if (!controller)
        return;
    const st = controller.forwardState();
    if (st.kind === 'continue')
        advance(container, () => controller.continueToNext());
    else if (st.kind === 'redo')
        advance(container, () => controller.redo());
    else
        blockedHint('forward');
}
/** After an arrow-button or key move, keep focus on the same-direction arrow in the new render. */
function focusNav(dir) {
    delegatedContainer?.querySelector(`.card-nav__btn[data-dir="${dir}"]`)?.focus({ preventScroll: true });
}
/** Focus the arrow after a move: now when the card changed at once, or from the step-back handler when a history step is pending. */
function refocusAfterMove(dir) {
    if (backPending)
        pendingFocus = dir;
    else
        focusNav(dir);
}
function navHandlers(container) {
    const fromNav = () => !!document.activeElement?.closest('.card-nav');
    return {
        canBack: canNavBack,
        forward: () => controller ? controller.forwardState() : { kind: 'blocked', reason: 'end' },
        onBack: () => {
            const focus = fromNav();
            if (!goBackOneCard(container))
                blockedHint('back');
            else if (focus)
                refocusAfterMove('back');
        },
        onForward: () => {
            const focus = fromNav();
            goForward(container);
            if (focus)
                focusNav('forward');
        },
        onBlocked: blockedHint,
        suspended: () => isOutlineOpen(),
    };
}
function onCardKey(ev) {
    const container = delegatedContainer;
    if (!controller || !container)
        return;
    const target = ev.target instanceof Element ? ev.target : null;
    const dir = cardKeyAction(ev, {
        editableTarget: !!target?.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role=slider],[role=listbox],[role=tablist],.pipe-table__scroll'),
        overlayOpen: !!document.querySelector(OVERLAY_SELECTOR),
        onConsultCard: window.location.hash.startsWith('#/tree/') && !isOutlineOpen() && !!container.querySelector('.active-card-wrap'),
    });
    if (!dir)
        return;
    ev.preventDefault();
    if (dir === 'back') {
        if (!goBackOneCard(container)) {
            blockedHint('back');
            return;
        }
        refocusAfterMove('back');
    }
    else {
        if (controller.forwardState().kind === 'blocked') {
            blockedHint('forward');
            return;
        }
        goForward(container);
        focusNav('forward');
    }
}
/** Render the full card stack + active card + header + toolbar */
function renderFlow(container) {
    if (!controller || !currentConfig)
        return;
    container.innerHTML = '';
    // Specialty-colored header
    const categoryId = currentConfig.categoryId || findCategoryId(currentTreeId ?? '');
    renderFlowHeader(container, categoryId);
    if (categoryId === 'ob-gyn' || getAllCategories().some(c => c.id === 'ob-gyn' && c.decisionTrees.some(tree => tree.id === currentTreeId))) {
        container.appendChild(obPanel());
    }
    // Open-consult bar (colour, age, close) and the same-consult note
    renderOpenBar(container);
    // Consult search bar
    renderConsultSearch(container);
    // Card stack container
    const stackContainer = document.createElement('div');
    stackContainer.className = 'card-stack-container';
    // Disclaimer on first render (no answered cards)
    const cardStack = controller.getCardStack();
    if (cardStack.length === 0) {
        const disclaimer = document.createElement('div');
        disclaimer.className = 'wizard-disclaimer';
        disclaimer.textContent = CONSULT_DISCLAIMER;
        stackContainer.appendChild(disclaimer);
    }
    // Render answered cards as pills
    if (resumeNote && resumeNote.sig !== sessionSigNow())
        resumeNote = null;
    for (const entry of cardStack) {
        const card = createDecisionCard(entry.node, {
            state: 'answered',
            selectedOptionIndex: entry.selectedOptionIndex,
            selectedLabel: entry.selectedLabel,
            config: currentConfig,
            treeId: currentTreeId ?? undefined,
            autoAdvanced: entry.autoAdvanced,
        });
        stackContainer.appendChild(card);
    }
    // Render active card
    const currentNode = controller.getCurrentNode();
    if (crossReturn)
        stackContainer.appendChild(buildReturnChip(container, crossReturn));
    if (currentNode) {
        if (resumeNote)
            stackContainer.appendChild(buildResumeNote(resumeNote));
        const sessionAnswers = controller.getEngine().getSession()?.answers;
        const fwd = controller.forwardState();
        const activeCard = createDecisionCard(currentNode, {
            state: 'active',
            config: currentConfig,
            treeId: currentTreeId ?? undefined,
            entryNodeId: currentEntryNodeId ?? undefined,
            answers: sessionAnswers,
            rememberedOptionIndex: fwd.kind === 'redo' ? fwd.optionIndex : undefined,
            onOptionSelect: (i) => advance(container, () => controller.selectOption(i)),
            onContinue: () => advance(container, () => controller.continueToNext()),
            onInputContinue: (values) => advance(container, () => controller.continueWithInput(values)),
            onStartOver: () => {
                if (!controller || !currentEntryNodeId)
                    return;
                resetPegTool(controller);
                controller.reset(currentEntryNodeId);
                renderFlow(container);
            },
            onHome: () => {
                removeContextualToolbar();
                router.navigate('/');
            },
        });
        if (currentTreeId === 'boxers-fracture')
            mountBoxerTool(activeCard, currentNode.id);
        if (currentTreeId === 'extrapyramidal-symptoms' && currentConfig) {
            mountEpsTools(activeCard, currentNode, currentConfig.nodes);
        }
        if (currentTreeId === 'peg-g-tube') {
            mountPegTool(activeCard, currentNode.id, controller, target => {
                trackedJump(target);
                renderFlow(container);
                requestAnimationFrame(() => {
                    const card = container.querySelector('.decision-card--active');
                    if (card)
                        scrollCardBelowHeader(card);
                });
            });
        }
        // "You asked" strip: only above the card Home search landed on; any other card drops it
        if (landing && landing.nodeId === currentNode.id)
            stackContainer.appendChild(buildAskedStrip(landing.asked));
        else
            landing = null;
        const handlers = navHandlers(container);
        const wrap = document.createElement('div');
        wrap.className = 'active-card-wrap';
        const prog = container.querySelector('.consult-flow-header__progress');
        const place = ((prog?.querySelector('.section-rail__sr') ?? prog)?.textContent ?? '').replace(/\s+/g, ' ').trim();
        wrap.append(buildCardNav(handlers, place), activeCard);
        attachCardSwipe(wrap, activeCard, handlers);
        stackContainer.appendChild(wrap);
    }
    else {
        landing = null;
    }
    container.appendChild(stackContainer);
    if (currentTreeId)
        paintChangedMarks(stackContainer, currentTreeId);
    reattachOutline(container, currentConfig, currentNode?.id ?? null);
    // Keep browser history in step with the cards on screen (back gesture support)
    syncConsultHistory(cardStack.length);
    // Contextual toolbar
    renderContextualToolbar(currentTreeId ?? '', controller, currentEntryNodeId ?? '', currentConfig?.moduleLabels);
    // "Your patient" marks on number-band steps (only when this consult holds a typed number that fits)
    drawValueMarks(container, controller.getEngine().getSlotId());
    // Auto-scroll to active card on session restore
    if (cardStack.length > 0) {
        requestAnimationFrame(() => {
            const note = container.querySelector('.open-consult-note--resume');
            const activeCards = container.querySelectorAll('.decision-card--active');
            const last = note ?? activeCards[activeCards.length - 1];
            if (last) {
                scrollCardBelowHeader(last);
            }
        });
    }
}
function buildResumeNote(n) {
    const el = document.createElement('div');
    el.className = 'open-consult-note open-consult-note--resume';
    el.setAttribute('role', 'status');
    const age = formatAge(Date.now() - n.touchedAt);
    el.textContent = n.lastQuestion && n.lastAnswer
        ? `You were here. Last answer: ${n.lastQuestion}: ${n.lastAnswer}, ${age} ago`
        : `You were here. No answers yet, ${age} ago`;
    return el;
}
/** The slot this screen shows was closed on another screen: say so, and offer a new consult from the first card (the closed one is never revived). */
function renderClosedBar(container, mount = container) {
    const bar = document.createElement('div');
    bar.className = 'open-consult-bar open-consult-bar--closed';
    bar.setAttribute('role', 'status');
    const text = document.createElement('span');
    text.className = 'open-consult-bar__text';
    text.textContent = 'This consult was closed on another screen.';
    const actions = document.createElement('span');
    actions.className = 'open-consult-bar__actions';
    const again = document.createElement('button');
    again.type = 'button';
    again.className = 'open-consult-btn open-consult-btn--confirm';
    again.textContent = 'Start it again';
    again.addEventListener('click', () => {
        if (!controller || !currentTreeId || !currentEntryNodeId)
            return;
        const fresh = createSlot(currentTreeId, Date.now());
        if (!fresh) {
            sessionStorage.setItem(OPEN_CAP_MESSAGE_KEY, '1');
            removeContextualToolbar();
            router.navigate('/');
            return;
        }
        controller.getEngine().bindSlot(fresh.id);
        setConsultSlot(fresh.id);
        setConsultOnScreen({ slotId: fresh.id, treeId: currentTreeId });
        forgetOutline();
        controller.startConsult(currentTreeId, currentEntryNodeId);
        renderFlow(container);
    });
    actions.appendChild(again);
    bar.append(text, actions);
    mount.appendChild(bar);
}
/** Slim bar under the header: colour chip, "<Colour>, started <age> ago", Close this consult (one inline confirmation). */
function renderOpenBar(container, mount = container) {
    if (!currentTreeId)
        return;
    const now = Date.now();
    const heldId = controller?.getEngine().getSlotId();
    const slot = heldId ? getSlot(heldId, now) : null;
    if (!slot) {
        stopStripClock(); // no numbers left to age: a status line redrawn every 30 s would be read out again
        if (heldId && isClosed(heldId, now))
            renderClosedBar(container, mount);
        return;
    }
    const others = listOpen(now, slot.id).filter(s => s.id !== slot.id);
    const slotEmpty = isEmptySlot(slot);
    // Numbers typed for this consult's patient (null when none, then the bar is exactly as it always was).
    const facts = patientFactsFor(slot.id);
    if (slotEmpty && others.length === 0 && !facts) {
        stopStripClock();
        return;
    }
    const bar = document.createElement('div');
    bar.className = 'open-consult-bar';
    bar.style.setProperty('--slot-tag', colourHex(slot));
    bar.style.setProperty('--slot-ink', slotInk(colourHex(slot)));
    const text = document.createElement('span');
    text.className = 'open-consult-bar__text';
    const actions = document.createElement('span');
    actions.className = 'open-consult-bar__actions';
    if (slotEmpty && facts) {
        // A consult just opened has no answer to close yet: the tag and the "started" sentence give the numbers a place.
        text.textContent = `${colourName(slot)}, started ${formatAge(now - slot.session.startedAt)} ago`;
    }
    else if (!closeConfirming) {
        text.textContent = `${colourName(slot)}, started ${formatAge(now - slot.session.startedAt)} ago`;
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'open-consult-btn';
        closeBtn.textContent = 'Close this consult';
        closeBtn.addEventListener('click', () => { closeConfirming = true; renderFlow(container); });
        actions.appendChild(closeBtn);
    }
    else {
        text.textContent = 'Close this consult for good?';
        const yes = document.createElement('button');
        yes.type = 'button';
        yes.className = 'open-consult-btn open-consult-btn--confirm';
        yes.textContent = 'Yes, close it';
        yes.addEventListener('click', () => {
            closeConfirming = false;
            dropPatientUndo(); // its numbers go with the slot
            closeSlot(slot.id, Date.now());
            removeContextualToolbar();
            router.navigate('/');
        });
        const keep = document.createElement('button');
        keep.type = 'button';
        keep.className = 'open-consult-btn';
        keep.textContent = 'Keep it open';
        keep.addEventListener('click', () => { closeConfirming = false; renderFlow(container); });
        actions.append(yes, keep);
    }
    bar.append(text);
    if (actions.childElementCount > 0 || !facts)
        bar.append(actions);
    if (facts) {
        bar.classList.add('open-consult-bar--strip');
        bar.append(buildPatientStrip(slot.id, facts, now, () => refreshOpenBar(container)));
        startStripClock(container);
    }
    else
        stopStripClock();
    mount.appendChild(bar);
    // Same consult already open elsewhere, and this one has no answer yet: offer the way back to it.
    const other = slotEmpty ? findOtherFor(currentTreeId, slot.id, now) : null;
    if (other) {
        const note = document.createElement('div');
        note.className = 'open-consult-note open-consult-note--other';
        const swatch = document.createElement('span');
        swatch.className = 'open-consult-swatch';
        swatch.setAttribute('aria-hidden', 'true');
        swatch.style.background = colourHex(other);
        const msg = document.createElement('span');
        msg.textContent = `Another ${getConsultTitle(currentTreeId) || other.title} consult is open: ${colourName(other)}` +
            (other.waitingOn ? `, waiting on: ${other.waitingOn}.` : '.');
        const go = document.createElement('button');
        go.type = 'button';
        go.className = 'open-consult-btn';
        go.textContent = 'Go to it';
        go.addEventListener('click', () => {
            if (!controller || !currentTreeId)
                return;
            // Hold the other slot instead; the empty new one is discarded.
            const emptyId = controller.getEngine().getSlotId();
            controller.getEngine().bindSlot(other.id);
            if (controller.restoreSession(currentTreeId)) {
                if (emptyId)
                    releaseSlot(emptyId, Date.now());
                setConsultSlot(other.id);
                setConsultOnScreen({ slotId: other.id, treeId: currentTreeId });
                renderFlow(container);
            }
            else if (emptyId) {
                controller.getEngine().bindSlot(emptyId);
            }
        });
        note.append(swatch, msg, go);
        mount.appendChild(note);
    }
}
/** "typed N ago" ages with the clock: while a strip is mounted the bar redraws every 30 s and when the page becomes visible again. */
let stripClock = null;
let stripClockContainer = null;
const onStripVisible = () => { if (document.visibilityState === 'visible' && stripClockContainer)
    refreshOpenBar(stripClockContainer); };
function startStripClock(container) {
    stripClockContainer = container;
    if (stripClock !== null)
        return;
    stripClock = window.setInterval(() => { if (stripClockContainer)
        refreshOpenBar(stripClockContainer); }, 30000);
    document.addEventListener('visibilitychange', onStripVisible);
}
function stopStripClock() {
    if (stripClock !== null) {
        window.clearInterval(stripClock);
        stripClock = null;
        document.removeEventListener('visibilitychange', onStripVisible);
    }
    stripClockContainer = null;
}
/** Redraws only the open-consult bar (and its same-consult note) in place: a number removed or put back must not rebuild the cards or move the scroll. */
function refreshOpenBar(container) {
    if (!controller || !currentConfig || !container.isConnected) {
        stopStripClock();
        return;
    }
    // Focus on any button of the bar, its keys or the note goes back to the same button after the redraw. If that button is
    // gone: the first number key when it was in the strip, otherwise the first button of the bar. A key is known by its number,
    // not its label, because the label can carry "typed N ago".
    const PARTS = ':scope > .open-consult-bar, :scope > .open-consult-note--other';
    const buttonKey = (b) => b.querySelector('.patient-strip__val')?.textContent ?? b.getAttribute('aria-label') ?? b.textContent ?? '';
    const active = document.activeElement;
    const held = active?.closest('button') ?? null;
    const hadFocus = !!held && Array.from(container.querySelectorAll(PARTS)).some(n => n.contains(held));
    const inStrip = hadFocus && !!held.closest('.patient-strip');
    const focusKey = hadFocus ? buttonKey(held) : null;
    const old = Array.from(container.querySelectorAll(PARTS));
    const fresh = document.createElement('div');
    renderOpenBar(container, fresh);
    const before = old.length ? old[0].nextSibling : container.querySelector(':scope > .consult-search');
    old.forEach(n => n.remove());
    const anchor = before && before.parentNode === container ? before : container.querySelector(':scope > .consult-search');
    while (fresh.firstChild)
        container.insertBefore(fresh.firstChild, anchor);
    if (hadFocus) {
        const buttons = Array.from(container.querySelectorAll(PARTS)).flatMap(n => Array.from(n.querySelectorAll('button')));
        const same = buttons.find(b => buttonKey(b) === focusKey);
        const firstKey = inStrip ? buttons.find(b => b.closest('.patient-strip')) : undefined;
        (same ?? firstKey ?? buttons[0])?.focus({ preventScroll: true });
    }
    drawValueMarks(container, controller.getEngine().getSlotId()); // a number removed or put back: the marks follow
}
/** Render the consult search bar below the header */
function renderConsultSearch(container) {
    if (!controller)
        return;
    const wrapper = document.createElement('div');
    wrapper.className = 'consult-search';
    if (searchOpen)
        wrapper.classList.add('consult-search--open');
    // Toggle button (magnifying glass)
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'consult-search__toggle';
    toggleBtn.setAttribute('aria-pressed', String(searchOpen));
    toggleBtn.append(createIcon('search', 'plate-icon'), keyLabel('Search'));
    toggleBtn.setAttribute('aria-label', 'Search this consult');
    toggleBtn.addEventListener('click', () => {
        searchOpen = !searchOpen;
        wrapper.classList.toggle('consult-search--open', searchOpen);
        toggleBtn.setAttribute('aria-pressed', String(searchOpen));
        if (searchOpen) {
            // The key lives on the sticky plate but the field is in the bar below it: go to the top first so the
            // field and its first results never open behind the plate (#main-content is the scroll container).
            document.getElementById('main-content')?.scrollTo({ top: 0 });
            const input = wrapper.querySelector('.consult-search__input');
            if (input) {
                input.value = '';
                input.focus();
            }
            clearResults();
            showUsage();
        }
        else {
            clearResults();
        }
    });
    // Input
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'consult-search__input';
    input.placeholder = 'Search this consult\u2026';
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('autocorrect', 'off');
    input.setAttribute('spellcheck', 'false');
    // Results dropdown
    const results = document.createElement('div');
    results.className = 'consult-search__results';
    function clearResults() {
        results.innerHTML = '';
        results.style.display = 'none';
    }
    const onPick = (r) => pickEverywhere(r, container);
    const showUsage = () => renderUsageGroups(results, [currentTreeId, crossReturn?.treeId ?? null], onPick);
    // Search logic
    let debounceTimer = null;
    input.addEventListener('input', () => {
        if (debounceTimer)
            clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            const query = input.value.trim().toLowerCase();
            if (query.length < 2) {
                clearResults();
                showUsage();
                return;
            }
            const matches = searchNodes(query);
            renderResults(matches, results, container);
            renderEverywhereGroup(results, query, onPick);
        }, 150);
    });
    // Close on escape: in the field, or on a result row (focus then goes back to the Search key)
    const closeOnEscape = (e) => {
        if (e.key === 'Escape') {
            const onRow = e.currentTarget === results;
            searchOpen = false;
            wrapper.classList.remove('consult-search--open');
            toggleBtn.setAttribute('aria-pressed', 'false');
            clearResults();
            if (onRow)
                toggleBtn.focus();
            else
                input.blur();
        }
    };
    input.addEventListener('keydown', closeOnEscape);
    results.addEventListener('keydown', closeOnEscape);
    watchSearchState(results, () => searchOpen, () => input.value, onPick);
    if (searchOpen)
        showUsage(); // a re-render with the field still open (e.g. a drug window closed over it)
    let rapidKey = null;
    let criticalBtn = null;
    // RAPID key takes the Critical button's slot for approved strips; every other consult keeps Critical.
    if (currentTreeId && currentConfig && controller && rapidLive(currentTreeId, currentConfig)) {
        rapidKey = createRapidKey(rapidOpts(container));
    }
    else if (currentConfig?.criticalActions && currentConfig.criticalActions.length > 0 && controller) {
        const consultTitle = getConsultTitle(currentTreeId ?? '') ?? '';
        criticalBtn = createCriticalActionsButton({
            actions: currentConfig.criticalActions,
            consultTitle,
            onJumpToNode: (nodeId) => {
                if (!controller)
                    return;
                forgetOutline();
                trackedJump(nodeId);
                renderFlow(container);
                requestAnimationFrame(() => {
                    const active = container.querySelector('.decision-card--active');
                    if (active)
                        scrollCardBelowHeader(active);
                });
            },
        });
        // Drawn warning triangle in place of the glyph (onc-drug-consult keeps its own)
        criticalBtn.querySelector('.critical-actions-btn__icon')?.replaceChildren(createPlateIcon('warning'));
    }
    // The search key and Critical sit on the header plate, before the home key. No header or home key: keep the old bar.
    const header = container.querySelector('.consult-flow-header');
    const home = header?.querySelector(':scope > .consult-flow-header__home') ?? null;
    if (header && home) {
        header.insertBefore(toggleBtn, home);
        if (criticalBtn)
            header.insertBefore(criticalBtn, home);
        // The bar under the plate only shows while the field is open, or while a RAPID key still lives in it.
        if (!rapidKey)
            wrapper.classList.add('consult-search--lifted');
    }
    else {
        wrapper.appendChild(toggleBtn);
        if (criticalBtn)
            wrapper.appendChild(criticalBtn);
    }
    if (rapidKey)
        wrapper.appendChild(rapidKey);
    wrapper.appendChild(input);
    wrapper.appendChild(results);
    container.appendChild(wrapper);
}
function rapidOpts(container) {
    return {
        treeId: currentTreeId ?? '',
        consultTitle: getConsultTitle(currentTreeId ?? '') ?? '',
        config: currentConfig,
        disclaimer: CONSULT_DISCLAIMER,
        onJumpToNode: (nodeId) => {
            if (!controller)
                return;
            forgetOutline();
            controller.jumpToNode(nodeId);
            renderFlow(container);
            requestAnimationFrame(() => {
                const active = container.querySelector('.decision-card--active');
                if (active)
                    scrollCardBelowHeader(active);
            });
        },
    };
}
function openRapid(container) {
    if (!currentTreeId || !currentConfig)
        return;
    openRapidCard(rapidOpts(container));
}
/** A row picked from the Search field's second group (or the Recent / Most used lists). */
function pickEverywhere(r, container) {
    try {
        recordRecent(r, Date.now());
    }
    catch { /* ids and titles only; a failed write must not block the open */ }
    if (r.type === 'drug' && r.drugId) {
        showDrugModal(r.drugId, r.indication);
        return;
    } // a window over the consult; search stays open under it
    if (!r.route)
        return;
    const m = /^\/tree\/([A-Za-z0-9_-]+)(\/node\/([^/?#]+))?\/?$/.exec(r.route);
    const sameTree = !!m && m[1] === currentTreeId;
    if (sameTree && controller) {
        const nodeId = m[3];
        searchOpen = false;
        if (nodeId) {
            forgetOutline();
            trackedJump(decodeURIComponent(nodeId));
        }
        renderFlow(container);
        if (nodeId) {
            requestAnimationFrame(() => {
                const active = container.querySelector('.decision-card--active');
                if (active)
                    scrollCardBelowHeader(active);
            });
        }
        return;
    }
    const other = /^\/tree\/([A-Za-z0-9_-]+)/.exec(r.route)?.[1] ?? null;
    const slotId = controller?.getEngine().getSlotId() ?? null;
    searchDetour = other && other !== currentTreeId && slotId ? { fromSlotId: slotId, toTreeId: other, at: Date.now() } : null;
    searchOpen = false;
    router.navigate(r.route);
}
/** Search all nodes in the current tree for a query */
function searchNodes(query) {
    if (!controller)
        return [];
    const engine = controller.getEngine();
    const allNodes = engine.getAllNodes();
    const results = [];
    const terms = query.split(/\s+/).filter(t => t.length > 0);
    for (const node of allNodes) {
        // Build searchable text from all node fields
        const fields = [
            node.title,
            node.body,
            node.recommendation || '',
            (node.options || []).map(o => `${o.label} ${o.description || ''}`).join(' '),
        ];
        const fullText = fields.join(' ').toLowerCase();
        // All terms must match somewhere in the node
        if (terms.every(t => fullText.includes(t))) {
            // Find the best matching context snippet
            const matchContext = getMatchContext(fullText, terms);
            results.push({ node, matchContext });
        }
    }
    return results;
}
/** Extract a short context snippet around the first match */
function getMatchContext(text, terms) {
    // Find position of first term match
    let earliest = text.length;
    for (const t of terms) {
        const idx = text.indexOf(t);
        if (idx >= 0 && idx < earliest)
            earliest = idx;
    }
    // Extract ~80 chars around the match
    const start = Math.max(0, earliest - 20);
    const end = Math.min(text.length, earliest + 60);
    let snippet = text.slice(start, end).replace(/\s+/g, ' ').trim();
    if (start > 0)
        snippet = '\u2026' + snippet;
    if (end < text.length)
        snippet = snippet + '\u2026';
    return snippet;
}
/** Render search results dropdown */
function renderResults(matches, resultsEl, container) {
    resultsEl.innerHTML = '';
    if (matches.length === 0) {
        resultsEl.style.display = 'block';
        const empty = document.createElement('div');
        empty.className = 'consult-search__empty';
        empty.textContent = 'No matching nodes';
        resultsEl.appendChild(empty);
        return;
    }
    resultsEl.style.display = 'block';
    // Limit to 10 results
    const shown = matches.slice(0, 10);
    for (const { node, matchContext } of shown) {
        const item = document.createElement('button');
        item.className = 'consult-search__result-item';
        const title = document.createElement('div');
        title.className = 'consult-search__result-title';
        title.textContent = node.title;
        const context = document.createElement('div');
        context.className = 'consult-search__result-context';
        context.textContent = matchContext;
        // Kind plate: drawn icon + one plain word, first child of the row (not inside the title)
        const plate = nodeKindPlate(node.type);
        const badge = document.createElement('span');
        badge.className = 'consult-search__result-badge';
        badge.appendChild(createIcon(plate.icon, 'plate-icon consult-search__kind-icon'));
        if (plate.word) {
            const word = document.createElement('span');
            word.className = 'consult-search__kind-word';
            word.textContent = plate.word;
            badge.appendChild(word);
        }
        item.appendChild(badge);
        item.appendChild(title);
        item.appendChild(context);
        // The card on screen: lit row + "You are here" tag
        if (node.id === controller?.getCurrentNode()?.id) {
            item.classList.add('consult-search__result-item--here');
            const here = document.createElement('span');
            here.className = 'consult-search__here';
            here.appendChild(createIcon('pin', 'plate-icon consult-search__here-icon'));
            const hereText = document.createElement('span');
            hereText.textContent = 'You are here';
            here.appendChild(hereText);
            item.appendChild(here);
        }
        item.addEventListener('click', () => {
            if (!controller)
                return;
            forgetOutline();
            trackedJump(node.id);
            searchOpen = false;
            renderFlow(container);
            // Scroll active card into view
            requestAnimationFrame(() => {
                const active = container.querySelector('.decision-card--active');
                if (active)
                    scrollCardBelowHeader(active);
            });
        });
        resultsEl.appendChild(item);
    }
    if (matches.length > 10) {
        const more = document.createElement('div');
        more.className = 'consult-search__empty';
        more.textContent = `+ ${matches.length - 10} more results`;
        resultsEl.appendChild(more);
    }
}
/** Short visible name under a header key's icon. The button's aria-label stays its accessible name. */
function keyLabel(text) {
    const label = document.createElement('span');
    label.className = 'consult-flow-header__key-label';
    label.setAttribute('aria-hidden', 'true');
    label.textContent = text;
    return label;
}
/** Render specialty-colored header bar */
function renderFlowHeader(container, categoryId) {
    const header = document.createElement('div');
    header.className = 'consult-flow-header';
    // Exit button — leaves the consult (never steps back a card; Back/Next live on the card)
    const sourceCategoryId = sessionStorage.getItem('medkitt-source-category') || categoryId;
    const exitCat = sourceCategoryId ? getAllCategories().find(c => c.id === sourceCategoryId) : undefined;
    const exitBtn = document.createElement('button');
    exitBtn.type = 'button';
    exitBtn.className = 'consult-flow-header__exit';
    exitBtn.appendChild(createIcon('exit', 'plate-icon'));
    const exitLabel = document.createElement('span');
    exitLabel.className = 'consult-flow-header__btn-label';
    exitLabel.textContent = 'Exit';
    exitBtn.appendChild(exitLabel);
    exitBtn.setAttribute('aria-label', exitReturnsNow() && crossReturn
        ? `Exit, return to ${crossReturn.title || 'your consult'} where you were`
        : returnRoute
            ? 'Exit consult, return to previous page'
            : sourceCategoryId ? `Exit consult to ${exitCat?.name ?? sourceCategoryId}` : 'Exit consult to Home');
    exitBtn.addEventListener('click', () => {
        if (backPending)
            return; // a step-back is still landing; leaving now would be undone by it
        if (exitReturnsNow()) {
            exitReturns = false;
            returnToOrigin();
            return;
        } // once; then Exit works as today
        removeContextualToolbar();
        if (returnRoute) {
            const back = returnRoute;
            returnRoute = null;
            router.navigate(back);
        }
        else {
            const sourceCategory = sessionStorage.getItem('medkitt-source-category') || categoryId;
            router.navigate(sourceCategory ? `/category/${sourceCategory}` : '/');
        }
    });
    // Start over button — one tap; offers a short Undo when there was progress to lose
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'consult-flow-header__reset';
    resetBtn.append(createPlateIcon('reset'), keyLabel('Start over'));
    resetBtn.setAttribute('aria-label', 'Start over from the first card');
    resetBtn.disabled = !controller || (controller.getCardStack().length === 0 && controller.getCurrentNode()?.id === currentEntryNodeId);
    resetBtn.addEventListener('click', () => {
        if (!controller || !currentEntryNodeId)
            return;
        const hadProgress = controller.getCardStack().length > 0;
        const snapshot = hadProgress ? controller.snapshotSession() : null;
        forgetOutline();
        resetPegTool(controller);
        controller.reset(currentEntryNodeId);
        renderFlow(container);
        if (snapshot && currentTreeId)
            offerResetUndo(container, currentTreeId, snapshot);
    });
    // Pin toggle (star) — pins this consult to Home
    const pinTreeId = currentTreeId ?? '';
    const pinTitle = getConsultTitle(pinTreeId) || pinTreeId;
    const pinBtn = document.createElement('button');
    pinBtn.type = 'button';
    pinBtn.className = 'consult-flow-header__pin';
    const svgNs = 'http://www.w3.org/2000/svg';
    const star = document.createElementNS(svgNs, 'svg');
    star.setAttribute('viewBox', '0 0 24 24');
    star.setAttribute('aria-hidden', 'true');
    const starPath = document.createElementNS(svgNs, 'path');
    starPath.setAttribute('d', 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9L3.5 9.7l5.9-.8L12 3.5z');
    star.appendChild(starPath);
    pinBtn.appendChild(star);
    const pinLabel = keyLabel('Pin');
    pinBtn.appendChild(pinLabel);
    const paintPin = () => {
        const on = isPinned(pinTreeId);
        pinBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        pinBtn.setAttribute('aria-label', on ? 'Unpin consult' : 'Pin consult');
        pinLabel.textContent = on ? 'Unpin' : 'Pin';
    };
    paintPin();
    pinBtn.addEventListener('click', () => {
        if (!pinTreeId)
            return;
        const nowPinned = togglePin(pinTreeId, pinTitle, categoryId || 'emergency-medicine');
        paintPin();
        showToast(nowPinned ? 'Pinned to Home' : 'Removed from Home');
    });
    // Title: always the full consult name, wrapped on its own row (no truncation, so no tap-to-expand)
    const fullTitle = getConsultTitle(currentTreeId ?? '');
    const title = document.createElement('div');
    title.className = 'consult-flow-header__title';
    title.setAttribute('role', 'heading');
    title.setAttribute('aria-level', '1');
    title.textContent = fullTitle;
    // Module progress indicator
    const progress = document.createElement('div');
    progress.className = 'consult-flow-header__progress';
    if (controller) {
        const engine = controller.getEngine();
        // Path-aware counter: rank within distinct modules visited on THIS path.
        // Guarantees: always starts at §1/1, never decreases, never overstates
        // progress with a misleading "max-possible" denominator. Falls back to
        // the legacy module/total rendering only if no session is active.
        // For hub-pattern consults (≥3 declared modules), prefer the ABSOLUTE
        // current-module / total-modules chip — users want to see "where in the
        // 5-module hub am I", not "rank of distinct modules visited so far".
        // FlowRider 2026-05-28: §1/1 on every node of acute-jaundice-hub because
        // path-rank starts at 1 in every fresh-tree session. Hubs need the
        // absolute denominator. Linear procedural trees keep the path-aware chip.
        const currentModule = engine.getCurrentModule();
        const totalModules = engine.getTotalModules();
        const isHubLike = totalModules >= 3;
        const pos = engine.getPathPosition();
        if (isHubLike && currentModule !== null && totalModules > 0) {
            progress.textContent = `Section ${currentModule} of ${totalModules}`;
            progress.setAttribute('aria-label', `Section ${currentModule} of ${totalModules}`);
            progress.setAttribute('title', `Section ${currentModule} of ${totalModules}`);
        }
        else if (pos) {
            // Worded 'Section N of M' so it is not read as a step/screen counter.
            progress.textContent = `Section ${pos.rank} of ${pos.total}`;
            progress.setAttribute('aria-label', `Section ${pos.rank} of ${pos.total}`);
            progress.setAttribute('title', `Section ${pos.rank} of ${pos.total}`);
        }
        else if (currentModule !== null && totalModules > 0) {
            progress.textContent = `Section ${currentModule} of ${totalModules}`;
            progress.setAttribute('aria-label', `Section ${currentModule} of ${totalModules}`);
            progress.setAttribute('title', `Section ${currentModule} of ${totalModules}`);
        }
        // The rail draws absolute sections; the path-rank line (consults under 3 sections) would contradict it, so it stays text.
        if (progress.textContent === `Section ${currentModule} of ${totalModules}`)
            renderSectionRail(progress, controller);
    }
    // Facts line (phones): counts of what this consult holds, from its own rail and toolbar config
    const facts = document.createElement('div');
    facts.className = 'consult-flow-header__facts';
    const addFact = (n, noun) => {
        if (n <= 0)
            return;
        const item = document.createElement('span');
        const num = document.createElement('span');
        num.className = 'consult-flow-header__facts-n';
        num.textContent = String(n);
        item.append(num, document.createTextNode(`\u00a0${noun}${n === 1 ? '' : 's'}`));
        if (facts.childNodes.length)
            facts.append(' '); // spoken as "5 sections 12 tools"; flex collapses the space
        facts.appendChild(item);
    };
    addFact(progress.querySelectorAll('.section-rail__seg').length, 'section');
    addFact(currentTreeId ? getToolbarConfig(currentTreeId).tools.length : 0, 'tool');
    // Home button
    const homeBtn = document.createElement('button');
    homeBtn.className = 'consult-flow-header__home';
    homeBtn.append(createPlateIcon('home'), keyLabel('Home'));
    homeBtn.setAttribute('aria-label', 'Home');
    homeBtn.addEventListener('click', () => {
        removeContextualToolbar();
        router.navigate('/');
    });
    // Row 1: exit, start over, pin ... home. Row 2: full title. Row 3: "Section N of M".
    header.appendChild(exitBtn);
    header.appendChild(resetBtn);
    header.appendChild(pinBtn);
    header.appendChild(homeBtn);
    header.appendChild(title);
    if (facts.childNodes.length)
        header.appendChild(facts);
    header.appendChild(progress);
    // Row 4: Layout switch (Cards | Outline)
    renderLayoutSwitch(header, {
        onCards: () => { if (isOutlineOpen())
            closeOutline(container); },
        onOutline: () => {
            if (!controller || !currentConfig || isOutlineOpen())
                return;
            openOutline(container, currentConfig, controller.getCurrentNode()?.id ?? null);
        },
    });
    container.appendChild(header);
    scheduleConsultHeaderFit();
}
/** Toast with Undo after Reset. Undo only applies while the stack is still empty. */
function offerResetUndo(container, treeId, snapshot) {
    resetUndoToast?.dismiss();
    const hashAtReset = window.location.hash;
    resetUndoToast = showToast('Consult reset', {
        actionLabel: 'Undo',
        durationMs: 6000,
        onAction: () => {
            resetUndoToast = null;
            // The container (#main-content) outlives the consult, so check the route instead.
            if (!controller || currentTreeId !== treeId || window.location.hash !== hashAtReset)
                return;
            if (controller.getCardStack().length > 0)
                return; // clinician already moved on
            if (controller.restoreSnapshot(treeId, snapshot)) {
                forgetOutline();
                renderFlow(container);
            }
        },
    });
}
/** Find category ID for a tree */
function findCategoryId(treeId) {
    const categories = getAllCategories();
    for (const cat of categories) {
        if (cat.decisionTrees.some(t => t.id === treeId)) {
            return cat.id;
        }
    }
    return '';
}
/** Get consult title from category metadata */
export function getConsultTitle(treeId) {
    if (CONSULT_TITLE_OVERRIDES[treeId]) {
        return CONSULT_TITLE_OVERRIDES[treeId];
    }
    const categories = getAllCategories();
    for (const cat of categories) {
        const tree = cat.decisionTrees.find(t => t.id === treeId);
        if (tree)
            return tree.title;
    }
    return '';
}
/** Handle inline link clicks with node jump support */
function onInlineLinkClick(e) {
    handleInlineLinkClick(e, (nodeId) => {
        if (controller && delegatedContainer) {
            forgetOutline();
            trackedJump(nodeId);
            renderFlow(delegatedContainer);
        }
    });
}
/** Render unavailable state */
/** Opening a consult page failed: say so, and offer Try again (a second read usually succeeds). Also used by app.ts. */
export function renderLoadFailed(container, retry) {
    try {
        leaveConsultHistory();
    }
    catch { /* still show the message */ }
    removeContextualToolbar();
    container.innerHTML = '';
    const backBtn = document.createElement('button');
    backBtn.className = 'btn-text';
    backBtn.textContent = '\u2190 Categories';
    backBtn.addEventListener('click', () => router.navigate('/'));
    container.appendChild(backBtn);
    const empty = document.createElement('div');
    empty.className = 'empty-state consult-load-failed';
    const title = document.createElement('h3');
    title.textContent = 'This page did not load';
    const body = document.createElement('p');
    body.textContent = 'Something went wrong opening this consult. Try again, or go back.';
    const retryBtn = document.createElement('button');
    retryBtn.className = 'btn-primary';
    retryBtn.textContent = 'Try again';
    retryBtn.addEventListener('click', () => { container.innerHTML = ''; retry(); });
    empty.append(title, body, retryBtn);
    container.appendChild(empty);
}
function renderUnavailable(container, treeId) {
    leaveConsultHistory();
    removeContextualToolbar(); // Clear any lingering toolbar from previous consult
    container.innerHTML = '';
    const backBtn = document.createElement('button');
    backBtn.className = 'btn-text';
    backBtn.textContent = '\u2190 Categories';
    backBtn.addEventListener('click', () => router.navigate('/'));
    container.appendChild(backBtn);
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    const icon = document.createElement('div');
    icon.className = 'empty-state-icon';
    icon.textContent = '\uD83D\uDEA7';
    const title = document.createElement('h3');
    title.textContent = 'Coming Soon';
    const body = document.createElement('p');
    body.textContent = `Decision tree "${treeId}" is not yet available.`;
    empty.appendChild(icon);
    empty.appendChild(title);
    empty.appendChild(body);
    container.appendChild(empty);
}
