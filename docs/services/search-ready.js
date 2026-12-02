// myMedKitt — Search readiness (pure, no DOM, no imports).
//
// Home search ranks from the app's own data (loaded before Home draws) plus two lazy files
// (search-node-index.json, search-answer-index.json) and the question index built from them.
// Until those are final a ranking is PARTIAL. The rule: results always show from whatever exists,
// but nothing AUTO-NAVIGATES on a ranking that is not final.
//
//   loading  a file is still being fetched, or the question index is not built yet
//   ready    both files loaded and the question index built from them (the final ranking)
//   limited  a file failed or timed out: results show, but Enter never auto-opens
export function createSearchReadiness() {
    const parts = { node: 'pending', answer: 'pending' };
    let isBuilt = false;
    const listeners = new Set();
    const compute = () => {
        if (parts.node === 'pending' || parts.answer === 'pending' || !isBuilt)
            return 'loading';
        return parts.node === 'failed' || parts.answer === 'failed' ? 'limited' : 'ready';
    };
    let last = compute();
    const notify = () => {
        const now = compute();
        if (now === last)
            return;
        last = now;
        for (const cb of [...listeners])
            cb(now);
    };
    return {
        start(part) { parts[part] = 'pending'; isBuilt = false; notify(); },
        settle(part, ok) { parts[part] = ok ? 'ok' : 'failed'; notify(); },
        built() { isBuilt = true; notify(); },
        invalidate() { isBuilt = false; notify(); },
        state: compute,
        filesSettled: () => parts.node !== 'pending' && parts.answer !== 'pending',
        onChange(cb) {
            listeners.add(cb);
            return () => { listeners.delete(cb); };
        },
    };
}
/**
 * What Enter does in each state. The ONLY place that decides whether Enter may navigate:
 * dashboard.ts must call it (scripts/search-ready.test.ts fails if that call is removed).
 */
export function decideEnter(state, text) {
    if (!text.trim())
        return 'ignore';
    if (state === 'ready')
        return 'open-now';
    if (state === 'loading')
        return 'hold';
    return 'retry'; // limited: never auto-open; try to load the full index again
}
/** How long an Enter pressed before the ranking is final is remembered. */
export const PENDING_ENTER_LIMIT_MS = 6000;
export function createPendingEnter(limitMs = PENDING_ENTER_LIMIT_MS, schedule = (fn, ms) => setTimeout(fn, ms), cancel = (h) => clearTimeout(h)) {
    let text = null;
    let timer = null;
    const clear = () => {
        if (timer !== null)
            cancel(timer);
        timer = null;
    };
    return {
        remember(t, onExpire) {
            clear();
            text = t;
            timer = schedule(() => {
                timer = null;
                if (text === null)
                    return;
                text = null;
                onExpire();
            }, limitMs);
        },
        drop() { text = null; clear(); },
        isPending: () => text !== null,
        take(currentText, stillOnHome) {
            const ok = text !== null && stillOnHome && currentText === text;
            text = null;
            clear();
            return ok;
        },
    };
}
