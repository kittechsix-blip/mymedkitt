// Pure decision for "an update signal just arrived: reload now, or show the chip?".
// Kept free of DOM/imports so it is unit-testable under node --test.

/** A new SW that activates this soon after a fresh start (page load, or resume after a long
 *  background), before any touch, is a fresh launch. */
export const FRESH_LAUNCH_MS = 20_000;

/** Hidden at least this long counts as a resume: the iOS PWA was suspended and reopened. */
export const RESUME_AFTER_HIDDEN_MS = 30_000;

/** Does a show after this much hidden time open a new fresh window? */
export function isResume(hiddenMs: number): boolean {
  return hiddenMs >= RESUME_AFTER_HIDDEN_MS;
}

export interface UpdateSignalState {
  /** Ms since the fresh window began: page load, or the last resume after 30 s+ hidden. */
  msSinceFreshStart: number;
  /** True once a pointerdown, keydown or input has happened since the fresh window began. */
  interacted: boolean;
  /** True on a case route or with a modal open. */
  caseContext: boolean;
}

/** Reload immediately on the signal? Never while the clinician is working. */
export function shouldReloadOnSignal(s: UpdateSignalState): boolean {
  if (s.msSinceFreshStart <= FRESH_LAUNCH_MS && !s.interacted) return true; // fresh launch, nothing to lose
  return !s.caseContext;
}
