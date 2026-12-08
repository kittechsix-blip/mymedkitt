// "Used in" block for the drug window: one raised key per consult whose cards name the drug.
// The index is generated at build time (scripts/build-drug-usage.mjs); titles come from the app's own category list.
import { DRUG_USAGE } from '../services/drug-usage-index.js';
import { getAllCategories } from '../services/category-service.js';
const FIRST = 4;
export function buildUsedIn(drugId, onOpen) {
    const entries = DRUG_USAGE[drugId];
    if (!entries || entries.length === 0)
        return null;
    const titles = new Map();
    for (const c of getAllCategories())
        for (const t of c.decisionTrees)
            if (!titles.has(t.id))
                titles.set(t.id, t.title);
    const rows = entries
        .filter(([treeId]) => titles.has(treeId))
        .map(([treeId, nodeId, count]) => ({ treeId, nodeId, count, title: titles.get(treeId) }))
        .sort((a, b) => b.count - a.count || a.title.localeCompare(b.title));
    if (rows.length === 0)
        return null;
    const sec = document.createElement('div');
    sec.className = 'info-page-section drug-used-in';
    const h = document.createElement('h2');
    h.className = 'info-page-section-heading';
    h.textContent = 'Used in';
    const list = document.createElement('div');
    list.className = 'drug-used-in__list';
    list.id = `drug-used-in-${drugId}`;
    const keys = rows.map((r, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'drug-used-in__key';
        b.textContent = r.title;
        if (i >= FIRST)
            b.hidden = true;
        b.addEventListener('click', () => onOpen(r.treeId, r.nodeId));
        list.appendChild(b);
        return b;
    });
    sec.append(h, list);
    if (rows.length > FIRST) {
        const more = document.createElement('button');
        more.type = 'button';
        more.className = 'drug-used-in__more';
        more.setAttribute('aria-expanded', 'false');
        more.setAttribute('aria-controls', list.id);
        const label = () => (more.getAttribute('aria-expanded') === 'true' ? 'Show fewer' : `Show all ${rows.length}`);
        more.textContent = label();
        more.addEventListener('click', () => {
            const open = more.getAttribute('aria-expanded') !== 'true';
            more.setAttribute('aria-expanded', String(open));
            keys.forEach((k, i) => { if (i >= FIRST)
                k.hidden = !open; });
            more.textContent = label();
            if (!open) {
                const panel = sec.closest('.info-modal-panel');
                const hd = panel?.querySelector('.modal-header');
                if (panel && hd) {
                    const d = sec.getBoundingClientRect().top - (hd.getBoundingClientRect().bottom + 8);
                    if (d < 0)
                        panel.scrollBy({ top: d, behavior: 'auto' });
                }
            }
        });
        list.appendChild(more);
    }
    return sec;
}
/** Insert under Indications; move after Dosing if that would push the first dose card off the first screen. */
export function placeUsedIn(sec, body, panel) {
    const named = (name) => [...body.querySelectorAll(':scope > .info-page-section')].find((s) => s.querySelector(':scope > .info-page-section-heading')?.textContent?.trim() === name);
    const indic = named('Indications');
    const dosing = named('Dosing');
    const card = body.querySelector('.info-page-drug-card');
    const bottom = Math.min(window.innerHeight, panel.getBoundingClientRect().bottom);
    const before = card ? card.getBoundingClientRect().top : null;
    if (indic) {
        indic.after(sec);
        sec.dataset.where = 'under-indications';
        if (card && dosing && before !== null && before < bottom - 40 && card.getBoundingClientRect().top > bottom - 100) {
            dosing.after(sec);
            sec.dataset.where = 'after-dosing';
        }
        return;
    }
    sec.dataset.where = 'after-dosing';
    if (dosing) {
        dosing.after(sec);
        return;
    }
    const all = body.querySelectorAll(':scope > .info-page-section');
    const last = all[all.length - 1];
    if (last)
        last.after(sec);
    else
        body.appendChild(sec);
}
