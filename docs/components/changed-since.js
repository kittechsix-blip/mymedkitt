import { getTreeConfig } from '../services/tree-service.js';
import { getConsultTitle } from './consult-flow.js';
import { changedConsults, hashText, isUnseen, markStepSeen, nodeText } from '../services/changed-steps.js';
const TEXT = 'Changed since you last opened';
const CAP = 3;
const SEEN_MS = 1200;
const onHome = () => /^#?\/?$/.test(window.location.hash);
/** Home plate: inserted right after the hero search, only when a recorded consult has changed steps. */
export function mountChangedSince(hero) {
    void (async () => {
        try {
            const rows = await changedConsults(async (id) => { const t = await getTreeConfig(id); return t && Array.isArray(t.nodes) ? t.nodes : null; }, (id) => getConsultTitle(id));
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
/** Marks changed step cards inside `root`; a mark that has been on screen ~1.2 s is recorded as seen. */
export function paintChangedMarks(root, treeId, nodes) {
    try {
        const byId = new Map();
        for (const n of nodes)
            if (n && n.id)
                byId.set(n.id, n);
        for (const card of Array.from(root.querySelectorAll('.decision-card[data-node-id]'))) {
            const id = card.getAttribute('data-node-id') || '';
            const node = byId.get(id);
            if (!node)
                continue;
            const hash = hashText(nodeText(node));
            if (!isUnseen(treeId, id, hash))
                continue;
            if (!card.querySelector(':scope > .changed-since-mark')) {
                const m = document.createElement('p');
                m.className = 'changed-since-mark';
                m.textContent = TEXT;
                card.prepend(m);
            }
            setTimeout(() => {
                if (card.isConnected && card.getClientRects().length > 0)
                    markStepSeen(treeId, id, hash);
            }, SEEN_MS);
        }
    }
    catch { /* no marks */ }
}
