import { getBundledNodes } from '../services/tree-service.js';
import { getConsultTitle } from './consult-flow.js';
import { beginVisit, changedConsults, markStepSeen, seenRecord } from '../services/changed-steps.js';
const TEXT = 'Changed since you last opened';
const CAP = 3;
const SEEN_MS = 1200;
const onHome = () => /^#?\/?$/.test(window.location.hash);
/** Home plate: inserted right after the hero search, only when a recorded consult has changed steps. */
export function mountChangedSince(hero) {
    void (async () => {
        try {
            const rows = await changedConsults((id) => getBundledNodes(id), (id) => getConsultTitle(id));
            if (!rows.length || !hero.isConnected || !onHome())
                return;
            const parent = hero.parentElement;
            if (!parent || parent.querySelector(':scope > .changed-since'))
                return;
            const box = document.createElement('aside');
            box.className = 'changed-since';
            box.setAttribute('aria-label', TEXT);
            const head = document.createElement('div');
            head.className = 'changed-since__head';
            const lab = document.createElement('p');
            lab.className = 'changed-since__label';
            lab.textContent = TEXT;
            head.append(lab);
            const ul = document.createElement('ul');
            ul.className = 'changed-since__list';
            const more = document.createElement('button');
            more.type = 'button';
            more.className = 'changed-since__more';
            let open = false;
            const draw = () => {
                ul.replaceChildren();
                for (const r of open ? rows : rows.slice(0, CAP)) {
                    const li = document.createElement('li');
                    const a = document.createElement('a');
                    a.className = 'changed-since__link';
                    a.href = '#/tree/' + encodeURIComponent(r.treeId) + (r.first ? '/node/' + encodeURIComponent(r.first) : '');
                    const name = document.createElement('span');
                    name.className = 'changed-since__name';
                    name.textContent = r.title;
                    const n = document.createElement('span');
                    n.className = 'changed-since__n';
                    n.textContent = r.count + (r.count === 1 ? ' step' : ' steps');
                    a.append(name, n);
                    li.append(a);
                    ul.append(li);
                }
                more.textContent = open ? 'show fewer' : 'and ' + (rows.length - CAP) + ' more';
                more.setAttribute('aria-expanded', String(open));
            };
            more.addEventListener('click', () => { open = !open; draw(); });
            if (rows.length > CAP)
                head.append(more);
            draw();
            box.append(head, ul);
            hero.after(box);
        }
        catch { /* no plate */ }
    })();
}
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
