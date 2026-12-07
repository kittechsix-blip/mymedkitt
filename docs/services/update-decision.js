// Pure decision for "an update signal just arrived: reload now, or show the chip?".
// Kept free of DOM/imports so it is unit-testable under node --test.
/** A new SW that activates this soon after a fresh start (page load, or resume after a long
 *  background), before any touch, is a fresh launch. */
export const FRESH_LAUNCH_MS = 20000;
/** Hidden at least this long counts as a resume: the iOS PWA was suspended and reopened. */
export const RESUME_AFTER_HIDDEN_MS = 30000;
/** Does a show after this much hidden time open a new fresh window? */
export function isResume(hiddenMs) {
    return hiddenMs >= RESUME_AFTER_HIDDEN_MS;
}
/** Reload immediately on the signal? Never while the clinician is working. */
export function shouldReloadOnSignal(s) {
    if (s.msSinceFreshStart <= FRESH_LAUNCH_MS && !s.interacted)
        return true; // fresh launch, nothing to lose
    return !s.caseContext;
}
