// myMedKitt — Consult history glue.
// Wires the pure HistoryStepTracker (history-steps.ts) to window.history / popstate so the
// OS back gesture steps back one card inside a consult. Bookkeeping lives in history-steps.ts.

import { HistoryStepTracker } from './history-steps.js';
import type { HistoryOp } from './history-steps.js';

const tracker = new HistoryStepTracker(() => Math.random().toString(36).slice(2, 10));

/** Marker on the synthetic hashchange that closes overlays; the router ignores it. */
export const OVERLAY_CLOSE_FLAG = 'mkOverlayClose';

/** Roots of the body-level overlays. All of them dismiss on `hashchange`. */
export const OVERLAY_SELECTOR = [
  '.modal-overlay',
  '.overlay-panel',
  '.image-lightbox-overlay',
  '.share-modal-overlay',
  '.critical-actions-overlay',
  '.infographic-overlay',
  '.toolbar-tools-overlay',
  '.decision-map-overlay',
  '.rapid-overlay',
  '.asked-sheet-overlay',
  '.pathway-outline',
].join(',');

/** The open-consult slot the current consult screen holds. Stamped into every history entry as `mkSlot`. */
let slotId: string | null = null;

/** The slot id the current history entry names, if any (the entry for a consult carries its slot id). */
export function historySlotId(): string | null {
  const st = window.history.state as { mkSlot?: unknown } | null;
  return st && typeof st.mkSlot === 'string' ? st.mkSlot : null;
}

/** Make this consult screen hold `id` and stamp it into the current entry (kept alongside the step-tracking fields). */
export function setConsultSlot(id: string | null): void {
  slotId = id;
  if (!id || historySlotId() === id) return;
  try {
    const base = (window.history.state && typeof window.history.state === 'object') ? window.history.state : {};
    window.history.replaceState({ ...base, mkSlot: id }, '');
  } catch {
    // Browser refused: this entry falls back to a fresh slot when returned to.
  }
}

/** The consult the calculator in this history entry was opened from, if any. Back to a calculator must find that consult again, not whatever was left last. */
export function historyCalcConsult(): { slotId: string; treeId: string } | null {
  const c = (window.history.state as { mkCalcConsult?: { slotId?: unknown; treeId?: unknown } } | null)?.mkCalcConsult;
  return c && typeof c.slotId === 'string' && typeof c.treeId === 'string' ? { slotId: c.slotId, treeId: c.treeId } : null;
}
export function stampCalcConsult(c: { slotId: string; treeId: string }): void {
  try {
    const base = (window.history.state && typeof window.history.state === 'object') ? window.history.state : {};
    window.history.replaceState({ ...base, mkCalcConsult: { slotId: c.slotId, treeId: c.treeId } }, '');
  } catch {
    // Browser refused: a return to this entry is then a calculator with no consult.
  }
}

/** Where a consult opened from another consult's link goes back to. `prev` is that consult's own way back, so chained jumps unwind one at a time. */
export interface ConsultReturn {
  treeId: string;
  slotId: string;
  nodeId: string | null;
  title: string;
  nodeTitle: string | null;
  prev: ConsultReturn | null;
}

const RETURN_DEPTH = 5;

function parseReturn(v: unknown, depth: number): ConsultReturn | null {
  if (!v || typeof v !== 'object' || depth >= RETURN_DEPTH) return null;
  const r = v as Record<string, unknown>;
  if (typeof r.treeId !== 'string' || !r.treeId || typeof r.slotId !== 'string' || typeof r.title !== 'string') return null;
  return {
    treeId: r.treeId,
    slotId: r.slotId,
    nodeId: typeof r.nodeId === 'string' ? r.nodeId : null,
    title: r.title,
    nodeTitle: typeof r.nodeTitle === 'string' ? r.nodeTitle : null,
    prev: parseReturn(r.prev, depth + 1),
  };
}

/** A return record read from untrusted storage (history.state, sessionStorage): validated, chain capped. */
export function readConsultReturn(v: unknown): ConsultReturn | null {
  return parseReturn(v, 0);
}

/** The return record of the consult screen now showing. Stamped into every history entry as `mkReturn`. */
let returnTo: ConsultReturn | null = null;

/** The return record the current history entry names, if any (reload, browser Back / Forward into the consult). */
export function historyConsultReturn(): ConsultReturn | null {
  const st = window.history.state as { mkReturn?: unknown } | null;
  return st ? readConsultReturn(st.mkReturn) : null;
}

/** Set (or clear) the way back for this consult screen and stamp it into the current entry. */
export function setConsultReturn(r: ConsultReturn | null): void {
  returnTo = r;
  try {
    const base: Record<string, unknown> = (window.history.state && typeof window.history.state === 'object') ? { ...window.history.state } : {};
    if (r) base.mkReturn = r; else delete base.mkReturn;
    window.history.replaceState(base, '');
  } catch {
    // Browser refused: the chip still works for this visit, it just does not survive a reload.
  }
}

let consultHash = '';
let swallow = 0;
let swallowTimer: number | undefined;
let stepBackHandler: ((steps: number) => void) | null = null;
let listening = false;

function applyOps(ops: HistoryOp[]): void {
  try {
    for (const op of ops) {
      const state: Record<string, unknown> = { ...op.state };
      if (slotId) state.mkSlot = slotId;
      if (returnTo) state.mkReturn = returnTo;
      if (op.type === 'replace') window.history.replaceState(state, '');
      else window.history.pushState(state, '');
    }
  } catch {
    // Browser refused (throttling / sandbox): fall back to the plain Back button.
    tracker.disable();
  }
}

function goBy(delta: number): void {
  if (delta === 0) return;
  swallow += 1;
  if (swallowTimer !== undefined) window.clearTimeout(swallowTimer);
  swallowTimer = window.setTimeout(() => { swallow = 0; }, 800);
  window.history.go(delta);
}

function overlayOpen(): boolean {
  return document.querySelector(OVERLAY_SELECTOR) !== null;
}

/** Every overlay listens for `hashchange` to dismiss; the router skips this synthetic one. */
function closeOverlays(): void {
  const ev = new Event('hashchange');
  (ev as unknown as Record<string, boolean>)[OVERLAY_CLOSE_FLAG] = true;
  window.dispatchEvent(ev);
}

function onPopState(ev: PopStateEvent): void {
  if (swallow > 0) {
    swallow -= 1;
    return;
  }
  // Back gesture while an overlay owns the top history entry: close the overlay and stop.
  // History is already on the entry underneath, which matches what is on screen.
  if (overlayEntry) {
    overlayEntry = false;
    if (window.location.hash === overlayHash) {
      if (overlayOpen()) closeOverlays();
      return;
    }
    // The hash changed: a link inside the overlay navigated away. Not a back gesture.
  }
  if (!tracker.active) return;
  if (window.location.hash !== consultHash) {
    // Real navigation away from the consult (the router handles the route change).
    tracker.leave();
    return;
  }

  const action = tracker.onPop(ev.state);
  switch (action.type) {
    case 'back':
      stepBackHandler?.(action.steps);
      break;
    case 'resync':
      goBy(action.delta);
      break;
    case 'skip':
      // Stale entry (after Reset / jump). Keep walking back WITHOUT swallowing, so the next
      // popstate is re-evaluated: one gesture skips every stale entry and leaves the consult.
      window.history.go(-1);
      break;
    default:
      break;
  }
}

// ---------------------------------------------------------------------------
// Overlay history: every body-level overlay (drug modal, infographic, tools sheet,
// lightbox...) gets one history entry while it is open, so the OS back gesture closes
// the overlay instead of leaving the screen underneath. Works on every route.
// ---------------------------------------------------------------------------

let overlayEntry = false;
let overlayHash = '';
let lastHashChange = 0;

function onOverlayMutation(): void {
  const open = overlayOpen();
  if (open && !overlayEntry) {
    // Overlays opened BY a route change (#/info/<id>) already have their own entry.
    if (Date.now() - lastHashChange < 500) return;
    try {
      const base = (window.history.state && typeof window.history.state === 'object') ? window.history.state : {};
      window.history.pushState({ ...base, mkOverlay: true }, '');
      overlayEntry = true;
      overlayHash = window.location.hash;
    } catch {
      // Browser refused the entry: the overlay still closes with its own controls.
    }
  } else if (!open && overlayEntry) {
    // Closed with its own control (X, backdrop, Escape): drop the entry we added, unless
    // something else already replaced or left it (a jump, a route change).
    overlayEntry = false;
    const st = window.history.state as { mkOverlay?: boolean } | null;
    if (st && st.mkOverlay) goBy(-1);
  }
}

/** A route-opened overlay (#/tree/<id>/rapid) still needs its own history entry: call before attaching it. */
export function claimOverlayEntry(): void {
  lastHashChange = 0;
}

/** Call once at startup. */
export function initOverlayHistory(): void {
  window.addEventListener('hashchange', (ev) => {
    if (!(ev as unknown as Record<string, unknown>)[OVERLAY_CLOSE_FLAG]) lastHashChange = Date.now();
  });
  if (!listening) {
    listening = true;
    window.addEventListener('popstate', onPopState);
  }
  new MutationObserver(onOverlayMutation).observe(document.body, { childList: true, subtree: true });
}

/** Start tracking a consult. `onStepBack(n)` must goBack n cards and re-render. */
export function beginConsultHistory(treeId: string, onStepBack: (steps: number) => void): void {
  stepBackHandler = onStepBack;
  consultHash = window.location.hash;
  applyOps(tracker.begin(treeId, window.history.state));
  if (!listening) {
    listening = true;
    window.addEventListener('popstate', onPopState);
  }
}

/** Call after every render with the number of answered cards on screen. */
export function syncConsultHistory(cards: number): void {
  applyOps(tracker.sync(cards));
}

/** True when on-screen Back should defer to history.back(). */
export function canStepBackViaHistory(): boolean {
  return tracker.canStepBack();
}

export function stepBackViaHistory(): void {
  window.history.back();
}

export function leaveConsultHistory(): void {
  tracker.leave();
}
