// myMedKitt — Search readiness (pure, no DOM, no imports).
//
// Home search ranks from three things: the app's own data (loaded before Home draws), and two lazy
// files (search-node-index.json, search-answer-index.json) plus the question index built from them.
// Ranking before those land is PARTIAL (a drug row can win over the right card), so a search must
// wait for the real end of that load. Readiness is keyed to the data, never to a timer:
//   both files settled (loaded, or failed for good) AND the question index built from them.
export function createSearchReadiness() {
    const settled = { node: false, answer: false };
    let isBuilt = false;
    const waiting = new Set();
    const ready = () => settled.node && settled.answer && isBuilt;
    const fire = () => {
        if (!ready())
            return;
        const run = [...waiting];
        waiting.clear();
        for (const cb of run)
            cb();
    };
    return {
        settle(part) { settled[part] = true; },
        built() { isBuilt = true; fire(); },
        invalidate() { isBuilt = false; },
        isReady: ready,
        filesSettled: () => settled.node && settled.answer,
        onReady(cb) {
            if (ready()) {
                cb();
                return () => { };
            }
            waiting.add(cb);
            return () => { waiting.delete(cb); };
        },
    };
}
export function createPendingEnter() {
    let text = null;
    return {
        remember(t) { text = t; },
        drop() { text = null; },
        isPending: () => text !== null,
        take(currentText, stillOnHome) {
            const ok = text !== null && stillOnHome && currentText === text;
            text = null;
            return ok;
        },
    };
}
