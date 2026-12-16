// myMedKitt — the patient strip: the numbers typed for THIS consult, one removable key each, inside the open-consult bar.
// Numbers only: no input exists here. A tap removes a number at once; Undo (about 6 s) puts it back as it was, with its
// original time. The strip shows only what was typed and never marks, checks or acts on it.
import { formatChips } from '../services/typed-facts.js';
import { typedAgo, MARK_MAX_MS } from '../services/consult-facts.js';
import { slotFacts, slotFactsList, removeSlotFact, restoreSlotFacts } from '../services/fact-adoption.js';
export const UNDO_MS = 6000;
const SAME_TIME_MS = 5 * 60000;
/** The last remove still undoable: the original stored facts, so Undo restores value and time exactly. */
let undo = null;
function clearUndo() {
    if (undo) {
        window.clearTimeout(undo.timer);
        undo = null;
    }
}
const hasUndo = (slotId) => !!undo && undo.slotId === slotId;
/** Drop any Undo (the consult was closed or left). */
export function dropPatientUndo() { clearUndo(); }
/** The numbers held for this slot, or null when there are none and no Undo is showing (the bar is then exactly as it was). */
export function patientFactsFor(slotId) {
    const map = slotFacts(slotId);
    return Object.keys(map).length > 0 || hasUndo(slotId) ? map : null;
}
const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    e.className = cls;
    if (text !== undefined)
        e.textContent = text;
    return e;
};
const focusIn = (sel) => { document.querySelector(sel)?.focus({ preventScroll: true }); };
/** `rerender` redraws the consult screen (the bar is rebuilt each time). */
export function buildPatientStrip(slotId, map, now, rerender) {
    const chips = formatChips(slotFactsList(map));
    const strip = el('div', 'patient-strip');
    strip.setAttribute('role', 'group');
    strip.setAttribute('aria-label', 'Numbers typed for this consult');
    // age of each key (its oldest number past 1 h), then ONE shared line for the largest group typed within 5 minutes of each other
    const info = chips.map((c) => {
        let at = null;
        let tooOld = false;
        for (const k of c.keys) {
            const f = map[k];
            if (typedAgo(f, now) && (at === null || f.at < at))
                at = f.at;
            if (now - f.at > MARK_MAX_MS)
                tooOld = true;
        }
        return { c, at, tooOld };
    });
    const aged = info.filter((x) => x.at !== null).sort((p, q) => p.at - q.at);
    let best = [];
    for (let i = 0; i < aged.length; i++) {
        const grp = aged.filter((x) => x.at >= aged[i].at && x.at - aged[i].at <= SAME_TIME_MS);
        if (grp.length > best.length)
            best = grp;
    }
    if (best.length < 2)
        best = []; // a lone old number keeps its own caption
    const line = (at, old) => (old ? 'old, ' : '') + typedAgo({ at }, now);
    for (const x of info) {
        const { c, at, tooOld } = x;
        const own = at !== null && !best.includes(x) ? line(at, tooOld) : null;
        const b = el('button', 'patient-strip__fact');
        b.type = 'button';
        b.setAttribute('aria-label', 'Remove ' + c.label + (own ? ', ' + own : ''));
        b.append(el('span', 'patient-strip__val', c.label));
        if (own) {
            b.append(el('span', 'patient-strip__ago', own));
            b.classList.add('patient-strip__fact--aged');
        }
        const mark = el('span', 'patient-strip__x');
        mark.setAttribute('aria-hidden', 'true');
        b.append(mark);
        if (tooOld)
            b.classList.add('patient-strip__fact--stale');
        b.addEventListener('click', () => {
            // What is stored at this moment, not what was drawn: Undo must never bring back a number that was corrected since.
            const held = slotFacts(slotId);
            const taken = {};
            for (const k of c.keys)
                if (held[k])
                    taken[k] = held[k];
            if (!Object.keys(taken).length) {
                rerender();
                return;
            }
            const label = formatChips(slotFactsList(taken))[0]?.label ?? c.label;
            if (undo && undo.slotId === slotId) {
                window.clearTimeout(undo.timer);
                Object.assign(undo.map, taken);
                undo.labels.push(label);
            }
            else {
                clearUndo();
                undo = { slotId, map: taken, labels: [label], timer: 0 };
            }
            for (const k of c.keys)
                removeSlotFact(slotId, k);
            undo.timer = window.setTimeout(() => { undo = null; rerender(); }, UNDO_MS);
            rerender();
            focusIn('.patient-strip__undo'); // its label announces what was removed
        });
        strip.append(b);
    }
    if (best.length)
        strip.append(el('div', 'patient-strip__agoline', line(best[0].at, now - best[0].at > MARK_MAX_MS)));
    if (undo && undo.slotId === slotId) {
        const u = el('button', 'patient-strip__undo', 'Undo');
        u.type = 'button';
        u.setAttribute('aria-label', 'Undo remove ' + undo.labels.join(', '));
        u.addEventListener('click', () => {
            const u0 = undo;
            clearUndo();
            if (u0)
                restoreSlotFacts(slotId, u0.map);
            rerender();
            const first = u0?.labels[0];
            const back = first ? Array.from(document.querySelectorAll('.patient-strip__fact')).find(k => k.getAttribute('aria-label')?.startsWith('Remove ' + first)) : null;
            (back ?? document.querySelector('.patient-strip__fact'))?.focus({ preventScroll: true });
        });
        strip.append(u);
    }
    return strip;
}
