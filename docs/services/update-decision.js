// Pure decision for "an update signal just arrived: reload now, or show the chip?".
// Kept free of DOM/imports so it is unit-testable under node --test.
/** A new SW that activates this soon after page load, before any touch, is a fresh launch. */
export const FRESH_LAUNCH_MS = 20000;
/** Reload immediately on the signal? Never while the clinician is working. */
export function shouldReloadOnSignal(s) {
    if (s.msSinceLoad <= FRESH_LAUNCH_MS && !s.interacted)
        return true; // fresh launch, nothing to lose
    return !s.caseContext;
}
