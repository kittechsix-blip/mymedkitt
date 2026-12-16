// "Calculators and the drug window arrive filled": the pure rules for carrying a consult's typed numbers into a calculator's number boxes.
// Nothing here picks, ranks or rounds: a box is filled with the fact itself, in the calculator's own unit, or it is not filled.
// The facts of a consult come from the facts store (fact-adoption.ts): the open-consult slot while it exists, else the pending map
// of the empty slot the app released when the calculator opened (only for the same consult, only while pending is fresh).
import { CALC_FACT_MAP } from './calc-in-row.js';
import { RANGES, type FactKey } from './typed-facts.js';
import { typedAgo, usableForMark, type FactMap, type StoredFact } from './consult-facts.js';
import { factStore, lastReleasedSlot } from './fact-adoption.js';
import { getSlot } from './open-consults.js';
import { consultFactsChanged, type ConsultOrigin } from './consult-origin.js';

export interface CarryField { name: string; label: string; type: string; unit?: string; description?: string; valueIsPoints?: boolean; }
export interface MappedField { key: FactKey; unit: string; }
export interface CarryFill { key: FactKey; value: number; fact: StoredFact; }
export interface CarryPlan {
  /** Number boxes that take a consult number (filled or not): typing a valid value into one writes the consult's fact. */
  mapped: Record<string, MappedField>;
  /** Boxes filled on arrival. */
  fills: Record<string, CarryFill>;
  /** Every field of the calculator is filled: only then does a result show on arrival. */
  allCarried: boolean;
}

// A weight box that is not the patient's actual weight is never filled with it.
export const OTHER_WEIGHT = /\b(ideal|adjusted|lean|dry|predicted|ibw|pbw)\b/i;
// The app's own rule for a box named weight (kg) or age (years): same two names, now answered from the consult.
const NAMED: Record<string, { field: string; key: FactKey; unit: string }> = {
  weight: { field: 'kg', key: 'weight', unit: 'kg' },
  age: { field: 'years', key: 'age', unit: 'y' },
};
// Calculators that are never filled: the Pediatric Dose card would list doses on arrival.
const NEVER = new Set(['peds-dose']);

/** The RANGES key a fact is bounded by (typed-facts.ts): age in years and temperature in °C have their own keys. */
const rangeKey = (key: FactKey, unit: string): string => (key === 'age' ? (unit === 'y' ? 'ageY' : 'ageMo') : key === 'temp' ? (unit === '°F' ? 'tempF' : 'tempC') : key);
export const inRange = (key: FactKey, unit: string, v: number): boolean => {
  const r = RANGES[rangeKey(key, unit)];
  return Number.isFinite(v) && !!r && v >= r[0] && v <= r[1];
};

/** What a field of this calculator takes from a consult, or null. */
export function mappedField(calcId: string, f: CarryField): MappedField | null {
  if (NEVER.has(calcId) || f.type !== 'number' || f.valueIsPoints !== true) return null;
  let m: MappedField | null = null;
  const row = (CALC_FACT_MAP[calcId] || []).find(([name]) => name === f.name);
  if (row) m = { key: row[1] as FactKey, unit: row[2] };
  else {
    const n = NAMED[f.name];
    if (n && f.unit === n.field) m = { key: n.key, unit: n.unit };
  }
  if (!m) return null;
  if (m.key === 'weight' && OTHER_WEIGHT.test(f.label + ' ' + (f.description || ''))) return null;
  return m;
}

/** Which boxes arrive filled from these facts, and whether every field of the calculator did. */
export function carryPlan(calcId: string, fields: CarryField[], facts: FactMap, now: number): CarryPlan {
  const mapped: Record<string, MappedField> = {};
  const fills: Record<string, CarryFill> = {};
  for (const f of fields) {
    const m = mappedField(calcId, f);
    if (!m) continue;
    mapped[f.name] = m;
    const fact = facts[m.key];
    if (!fact || typeof fact.value !== 'number' || fact.unit !== m.unit) continue;
    if (!usableForMark(fact, now) || !(fact.value > 0) || !inRange(m.key, m.unit, fact.value)) continue;
    fills[f.name] = { key: m.key, value: fact.value, fact };
  }
  const allCarried = fields.length > 0 && fields.every((f) => !!fills[f.name]);
  return { mapped, fills, allCarried };
}

/** The fact a typed box value makes (source 'field'), or null when it is not a valid in-range number. */
export function typedFact(m: MappedField, text: string, now: number): StoredFact | null {
  const v = parseFloat(text);
  if (!Number.isFinite(v) || !(v > 0) || !inRange(m.key, m.unit, v)) return null;
  return { value: v, unit: m.unit, at: now, source: 'field' };
}

/** "From this consult", plus " · typed 2 h ago" once the fact is more than an hour old. */
export function carryCaptionText(fact: StoredFact, now: number): string {
  const ago = typedAgo(fact, now);
  return 'From this consult' + (ago ? ' · ' + ago : '');
}
/** The plate head: the same wording, from the OLDEST carried fact. */
export function carryPlateHead(facts: StoredFact[], now: number): string {
  if (!facts.length) return '';
  return carryCaptionText(facts.reduce((a, f) => (f.at < a.at ? f : a), facts[0]), now);
}

// ---- where a consult's facts live ----
export interface FactSource {
  /** 'slot' (the consult is still open), 'pending' (its empty slot was released), 'none' (nothing to read or write). */
  kind: 'slot' | 'pending' | 'none';
  facts(): FactMap;
  set(key: FactKey, fact: StoredFact): void;
  clear(key: FactKey): void;
}
export interface FactSourceDeps {
  slotExists(slotId: string): boolean;
  /** The slot whose facts are pending. Two patients can have the same consult: the consult id alone is not enough. */
  releasedSlot?(): string | null;
  store: Pick<typeof factStore, 'getFacts' | 'setFacts' | 'clearFact' | 'pendingFacts' | 'pendingTree' | 'editPending'>;
}
const realDeps: FactSourceDeps = { slotExists: (id) => !!getSlot(id, Date.now()), releasedSlot: lastReleasedSlot, store: factStore };

/** The consult's facts: its open slot when it still exists, else the store's pending map when that is for the same consult. */
export function consultFactSource(origin: ConsultOrigin, now: number, deps: FactSourceDeps = realDeps): FactSource {
  const { store } = deps;
  if (deps.slotExists(origin.slotId)) {
    return {
      kind: 'slot',
      facts: () => store.getFacts(origin.slotId),
      set: (key, fact) => { store.setFacts(origin.slotId, { [key]: fact }, fact.at); consultFactsChanged(); },
      clear: (key) => { store.clearFact(origin.slotId, key); consultFactsChanged(); },
    };
  }
  if ((!deps.releasedSlot || deps.releasedSlot() === origin.slotId) && store.pendingTree(now) === origin.treeId && Object.keys(store.pendingFacts(now)).length > 0) {
    return {
      kind: 'pending',
      facts: () => store.pendingFacts(now),
      set: (key, fact) => { store.editPending(key, fact); consultFactsChanged(); },
      clear: (key) => { store.editPending(key, null); consultFactsChanged(); },
    };
  }
  return { kind: 'none', facts: () => ({}), set: () => {}, clear: () => {} };
}
