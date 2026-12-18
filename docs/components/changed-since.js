import { getBundledNodes } from '../services/tree-service.js';
import { beginVisit, markStepSeen, seenRecord } from '../services/changed-steps.js';
const TEXT = 'Changed since you last opened';
const SEEN_MS = 1200;
// Current bundle hashes per consult, filled once the bundled module has loaded for this open.
const ready = new Map();
/** Once per consult open: hash the bundled nodes (not the live config), update the record, then call onReady. Never blocks the open. */
export function beginChangedVisit(treeId, onReady) {
    ready.delete(treeId);
    void (async () => {
        try {
            const nodes = await getBundledNodes(treeId);
            if (!nodes)
                return;
            ready.set(treeId, beginVisit(treeId, nodes));
            onReady();
        }
        catch { /* no marks */ }
    })();
}
/** Marks the active step card when its text differs from the record; recorded as seen after ~1.2 s on screen. */
export function paintChangedMarks(root, treeId) {
    try {
        const cur = ready.get(treeId);
        if (!cur)
            return;
        const rec = seenRecord(treeId);
        if (!rec)
            return;
        for (const card of Array.from(root.querySelectorAll('.decision-card--active[data-node-id]'))) {
            const id = card.getAttribute('data-node-id') || '';
            const hash = cur[id];
            if (!hash || rec[id] === hash)
                continue;
            if (!card.querySelector(':scope > .changed-since-mark')) {
                const m = document.createElement('p');
                m.className = 'changed-since-mark';
                m.textContent = TEXT;
                card.prepend(m);
            }
            if (card.dataset.changedTimer)
                continue;
            card.dataset.changedTimer = '1';
            setTimeout(() => {
                if (!card.isConnected)
                    return;
                const r = card.getBoundingClientRect();
                if (r.top < window.innerHeight && r.bottom > 0)
                    markStepSeen(treeId, id, hash);
            }, SEEN_MS);
        }
    }
    catch { /* no marks */ }
}
