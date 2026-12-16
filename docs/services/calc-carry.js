// "Calculators and the drug window arrive filled": the pure rules for carrying a consult's typed numbers into a calculator's number boxes.
// Nothing here picks, ranks or rounds: a box is filled with the fact itself, in the calculator's own unit, or it is not filled.
// The facts of a consult come from the facts store (fact-adoption.ts): the open-consult slot while it exists, else the pending map
// of the empty slot the app released when the calculator opened (only for the same consult, only while pending is fresh).
import { CALC_FACT_MAP } from './calc-in-row.js';
import { RANGES } from './typed-facts.js';
import { typedAgo, usableForMark } from './consult-facts.js';
import { factStore, waitingSlot, currentSlotId } from './fact-adoption.js';
import { getSlot } from './open-consults.js';
import { consultFactsChanged } from './consult-origin.js';
// A weight box that is not the patient's actual weight is never filled with it.
export const OTHER_WEIGHT = /\b(ideal|adjusted|lean|dry|predicted|ibw|pbw)\b/i;
// The app's own rule for a box named weight (kg) or age (years): same two names, now answered from the consult.
const NAMED = {
    weight: { field: 'kg', key: 'weight', unit: 'kg' },
    age: { field: 'years', key: 'age', unit: 'y' },
};
// Calculators that are never filled: the Pediatric Dose card would list doses on arrival.
const NEVER = new Set(['peds-dose']);
/** The RANGES key a fact is bounded by (typed-facts.ts): age in years and temperature in °C have their own keys. */
const rangeKey = (key, unit) => (key === 'age' ? (unit === 'y' ? 'ageY' : 'ageMo') : key === 'temp' ? (unit === '°F' ? 'tempF' : 'tempC') : key);
export const inRange = (key, unit, v) => {
    const r = RANGES[rangeKey(key, unit)];
    return Number.isFinite(v) && !!r && v >= r[0] && v <= r[1];
};
/** What a field of this calculator takes from a consult, or null. */
export function mappedField(calcId, f) {
    if (NEVER.has(calcId) || f.type !== 'number' || f.valueIsPoints !== true)
        return null;
    let m = null;
    const row = (CALC_FACT_MAP[calcId] || []).find(([name]) => name === f.name);
    if (row)
        m = { key: row[1], unit: row[2] };
    else {
        const n = NAMED[f.name];
        if (n && f.unit === n.field)
            m = { key: n.key, unit: n.unit };
    }
    if (!m)
        return null;
    if (m.key === 'weight' && OTHER_WEIGHT.test(f.label + ' ' + (f.description || '')))
        return null;
    return m;
}
/** Which boxes arrive filled from these facts, and whether every field of the calculator did. */
export function carryPlan(calcId, fields, facts, now) {
    const mapped = {};
    const fills = {};
    for (const f of fields) {
        const m = mappedField(calcId, f);
        if (!m)
            continue;
        mapped[f.name] = m;
        const fact = facts[m.key];
        if (!fact || typeof fact.value !== 'number' || fact.unit !== m.unit)
            continue;
        if (!usableForMark(fact, now) || !(fact.value > 0) || !inRange(m.key, m.unit, fact.value))
            continue;
        fills[f.name] = { key: m.key, value: fact.value, fact };
    }
    const allCarried = fields.length > 0 && fields.every((f) => !!fills[f.name]);
    return { mapped, fills, allCarried };
}
/** The fact a typed box value makes (source 'field'), or null when it is not a valid in-range number. */
export function typedFact(m, text, now) {
    const v = parseFloat(text);
    if (!Number.isFinite(v) || !(v > 0) || !inRange(m.key, m.unit, v))
        return null;
    return { value: v, unit: m.unit, at: now, source: 'field' };
}
/** "From this consult", plus " · typed 2 h ago" once the fact is more than an hour old. */
export function carryCaptionText(fact, now) {
    const ago = typedAgo(fact, now);
    return 'From this consult' + (ago ? ' · ' + ago : '');
}
/** The plate head: the same wording, from the OLDEST carried fact. */
export function carryPlateHead(facts, now) {
    if (!facts.length)
        return '';
    return carryCaptionText(facts.reduce((a, f) => (f.at < a.at ? f : a), facts[0]), now);
}
const realDeps = { slotExists: (id) => !!getSlot(id, Date.now()), waiting: waitingSlot, currentSlot: currentSlotId, store: factStore };
/** The consult's facts: its open slot when it still exists, else the store's pending map while that waits for this very slot. */
export function consultFactSource(origin, now, deps = realDeps) {
    const { store } = deps;
    const slotId = deps.currentSlot ? deps.currentSlot(origin.slotId) : origin.slotId;
    const make = (kind, alive, facts, write) => ({
        kind, alive, facts,
        set(key, fact) {
            if (!alive())
                return false;
            write(key, fact);
            if (facts()[key]?.value !== fact.value)
                return false;
            consultFactsChanged();
            return true;
        },
        clear(key) { if (!alive())
            return; write(key, null); consultFactsChanged(); },
    });
    if (deps.slotExists(slotId)) {
        return make('slot', () => deps.slotExists(slotId), () => store.getFacts(slotId), (key, fact) => { if (fact)
            store.setFacts(slotId, { [key]: fact }, fact.at);
        else
            store.clearFact(slotId, key); });
    }
    const mine = (at) => { const w = deps.waiting(at); return w && w.slotId === slotId && w.treeId === origin.treeId ? w : null; };
    if (mine(now)) {
        // `now` at creation is the clock of this screen; later reads use the real one
        const clock = () => Math.max(now, deps === realDeps ? Date.now() : now);
        return make('pending', () => !!mine(clock()), () => store.pendingFacts(clock()), (key, fact) => { const w = mine(clock()); if (w)
            store.editPending(key, fact, w); });
    }
    return { kind: 'none', alive: () => false, facts: () => ({}), set: () => false, clear: () => { } };
}
