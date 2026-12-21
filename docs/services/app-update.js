// App update + cache-warm coordination with the service worker.
//
// Update policy: a new service worker must never yank a clinician out of a case.
//  - The SW no longer navigates windows. It posts {type:'sw-activated'} after an upgrade,
//    and the browser fires `controllerchange`; either one lands in onUpdateSignal().
//  - Non-case route (home, lists, hubs...) -> reload now.
//  - Case route (/tree, /calculator, /info, /reference, open modal) -> show an
//    "Update ready - Refresh" chip and reload at the next safe moment: the route leaves the
//    case. Time in the background never implies the case has ended.
//  - Fresh launch: a signal within 20 s of page load, before any touch or key, reloads on any
//    route (an iOS PWA reopens on the last calculator, which would otherwise hold the update forever).
//  - A suppressed reload always leaves the chip up, so no tab is stranded on old code.
import { showToast } from '../components/toast.js';
import { shouldReloadOnSignal, isResume } from './update-decision.js';
const RELOAD_GUARD_KEY = 'medkitt-update-reload-ts';
const RELOAD_GUARD_MS = 30000;
/** Routes where the user is working a case. Everything else is safe to reload on. */
const CASE_ROUTE = /^\/(tree|consult|node|share|calculator|info|reference)(\/|$)/;
const OPEN_MODAL = '.modal-overlay, .infographic-overlay, .decision-map-overlay, .asked-sheet-overlay, .toolbar-tools-overlay, .image-lightbox-overlay, [role="dialog"]';
let hadController = false;
let updatePending = false;
/** True once the user has touched or typed since the fresh window began (load, or a resume
 *  after 30 s+ hidden). performance.now() at load is 0-based, so freshStart = 0 means "load". */
let interacted = false;
let freshStart = 0;
let hiddenSince = 0;
function markInteracted() { interacted = true; }
/** Track hide/show: a resume after 30 s+ hidden opens a new fresh window with interacted reset. */
function trackResume() {
    if (document.visibilityState === 'hidden') {
        hiddenSince = hiddenSince || Date.now();
        return;
    }
    if (hiddenSince && isResume(Date.now() - hiddenSince)) {
        freshStart = performance.now();
        interacted = false;
    }
    hiddenSince = 0;
}
function currentRoute() {
    return window.location.hash.slice(1).split('?')[0] || '/';
}
/** True while the user is inside a consult, calculator, info page, reference, or a modal. */
export function isCaseContext() {
    if (CASE_ROUTE.test(currentRoute()))
        return true;
    return document.querySelector(OPEN_MODAL) !== null;
}
/** Reload now. Returns false when the loop guard suppressed it (caller must keep a way to retry). */
function reloadGuarded(force) {
    try {
        const last = Number(sessionStorage.getItem(RELOAD_GUARD_KEY) || 0);
        if (!force && Date.now() - last < RELOAD_GUARD_MS) {
            console.warn('[update] reload suppressed (loop guard)');
            return false;
        }
        sessionStorage.setItem(RELOAD_GUARD_KEY, String(Date.now()));
    }
    catch {
        // sessionStorage unavailable: reload anyway, the SW only upgrades once per deploy
    }
    window.location.reload();
    return true;
}
let chipShown = false;
function ensureChip() {
    if (chipShown)
        return;
    chipShown = true;
    showToast('Update ready', {
        actionLabel: 'Refresh',
        onAction: () => { reloadGuarded(true); },
        durationMs: 0,
    });
}
/** Reload if it is safe; otherwise make sure the chip is up. Never leaves a tab with neither. */
function evaluate() {
    if (!updatePending)
        return;
    if (document.querySelector('#legal-splash:not(.legal-splash-hidden)'))
        return;
    if (!isCaseContext() && reloadGuarded(false))
        return;
    ensureChip();
}
/** A page still running old code can fail to lazy-load a new module while the chip is up
 *  (the SW serves new files network-first). Reloading is the fix, and it is what the chip does. */
const MODULE_LOAD_ERROR = /dynamically imported module|Importing a module script failed|does not provide an export named/i;
function onRuntimeError(message) {
    if (updatePending && typeof message === 'string' && MODULE_LOAD_ERROR.test(message))
        evaluate();
}
function onUpdateSignal() {
    if (updatePending)
        return; // dedupe: controllerchange + sw-activated both arrive
    updatePending = true;
    const legal = document.querySelector('#legal-splash:not(.legal-splash-hidden)');
    if (legal) {
        const observer = new MutationObserver(() => {
            if (!legal.classList.contains('legal-splash-hidden'))
                return;
            observer.disconnect();
            evaluate();
        });
        observer.observe(legal, { attributes: true, attributeFilter: ['class'] });
    }
    if (!legal && (!freshStart || !isCaseContext()) && shouldReloadOnSignal({ msSinceFreshStart: performance.now() - freshStart, interacted, caseContext: isCaseContext() }) && reloadGuarded(false))
        return;
    window.addEventListener('hashchange', evaluate);
    document.addEventListener('visibilitychange', evaluate);
    window.addEventListener('error', (ev) => onRuntimeError(ev.message));
    window.addEventListener('unhandledrejection', (ev) => onRuntimeError(String((ev.reason && ev.reason.message) || ev.reason)));
    evaluate();
}
const RESUME_CHECK_MS = 60000;
let lastUpdateCheck = 0;
/** Ask the browser to re-fetch sw.js (at most once a minute) so a resumed iOS PWA finds a new deploy. */
function checkForUpdate() {
    const now = Date.now();
    if (now - lastUpdateCheck < RESUME_CHECK_MS)
        return;
    lastUpdateCheck = now;
    navigator.serviceWorker.getRegistration().then((reg) => reg?.update()).catch(() => { });
}
export function initAppUpdates() {
    if (!('serviceWorker' in navigator))
        return;
    for (const ev of ['pointerdown', 'keydown', 'input']) {
        window.addEventListener(ev, markInteracted, { capture: true, passive: true });
    }
    checkForUpdate();
    window.addEventListener('online', () => {
        lastUpdateCheck = 0; // A failed offline check must not delay reconnection.
        checkForUpdate();
    });
    document.addEventListener('visibilitychange', () => {
        trackResume();
        if (document.visibilityState === 'visible')
            checkForUpdate();
    });
    hadController = navigator.serviceWorker.controller !== null;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
        // First install: the SW claims a page that had no controller. Nothing to update.
        if (!hadController) {
            hadController = true;
            return;
        }
        onUpdateSignal();
    });
    navigator.serviceWorker.addEventListener('message', (event) => {
        if (event.data && event.data.type === 'sw-activated')
            onUpdateSignal();
    });
}
/** Ask the SW to warm its lazy assets once the app is idle. Skipped on Data Saver / offline. */
export function scheduleCacheWarm(reg) {
    const conn = navigator.connection;
    if (conn?.saveData)
        return;
    const run = () => {
        if (!navigator.onLine)
            return;
        const sw = reg.active ?? navigator.serviceWorker.controller;
        sw?.postMessage({ type: 'warm-cache' });
    };
    const arm = () => {
        window.setTimeout(() => {
            if ('requestIdleCallback' in window) {
                window
                    .requestIdleCallback(run, { timeout: 15000 });
            }
            else {
                run();
            }
        }, 4000);
    };
    if (document.readyState === 'complete')
        arm();
    else
        window.addEventListener('load', arm, { once: true });
}
