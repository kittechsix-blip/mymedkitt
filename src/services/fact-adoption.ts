// myMedKitt — fact adoption: the ONE rule that turns a Home search into consult facts.
// Ported from the batch-18 foundation (createAdoption, treeIdOf, knownNames). Typing alone never stores anything:
// facts become pending only when a Home row is opened (homeSend), and are adopted only into a consult slot created in
// that same navigation and still empty. Facts live in a `facts` field on the open-consults slot, so Close and the 24 h
// expiry clear them. The typed text is never stored; a stored fact is value, unit, time, source.

import { readFacts as readAll, type Fact, type ReadResult } from './typed-facts.js';
import { createConsultFacts, slotFieldAdapter, PENDING_MS, type FactMap, type Pending, type SlotDoc } from './consult-facts.js';
import { getSlot, isEmptySlot, readSlotFacts, saveSlotFacts } from './open-consults.js';
import { historySlotId } from './consult-history.js';
import { consultFactsChanged } from './consult-origin.js';

type KnownNames = ReadonlySet<string>;
type Reader = (query: string, opts?: { knownNames?: KnownNames }) => ReadResult;
type Store = Pick<ReturnType<typeof createConsultFacts>, 'getFacts' | 'setPending' | 'clearPending' | 'adoptPending' | 'releaseSlot'>;

/** The consult id a result row or route opens, or null. Accepts a search result ({route}) or a route string like "/tree/dka" or "#/tree/dka/node/x". */
export function treeIdOf(x: unknown): string | null {
  const route = typeof x === 'string' ? x : x && typeof (x as { route?: unknown }).route === 'string' ? (x as { route: string }).route : '';
  const m = route.replace(/^#/, '').match(/^\/?tree\/([^/?#]+)/);
  return m ? m[1] : null;
}

// ---- known names: the prefixes a typed run may follow ("shock index hr 120", "dka ph 7.1") ----
const normName = (x: string): string => x.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').replace(/^[\s,;:.-]+|[\s,;:.-]+$/g, '');
let namesPromise: Promise<Set<string>> | null = null;
let namesNow: Set<string> | null = null;

/** Words that, anywhere in a name, remove that name from the set. */
export const NAME_BAD_WORDS: string[] = ['csf', 'synovial', 'bursal', 'pleural', 'peritoneal', 'ascitic', 'fluid', 'urine', 'urinary', 'stool', 'cord', 'fetal', 'fetus', 'maternal', 'target', 'targets', 'goal', 'goals', 'threshold', 'thresholds', 'cutoff', 'criteria', 'ideal', 'predicted', 'adjusted', 'caregiver', 'family', 'donor', 'age', 'normal', 'reference', 'range', 'co-hgb', 'carboxyhemoglobin', 'methemoglobin'];

/**
 * The Set of lowercase names a query may START with before its numbers, built once from the app's own registries:
 * category names, every consult title and its id as words, every drug name and generic name, every calculator title,
 * the consult title aliases, the drug synonyms (brand names), and the clinical synonym keys and values of at most three words.
 * Waits until the search data has settled; a failed or timed-out build is never cached, so the next call tries again.
 */
export function knownNames(): Promise<Set<string>> {
  if (namesNow) return Promise.resolve(namesNow);
  return (namesPromise ??= (async () => {
    // Never build from partial data: wait until the search has settled (its lazy files are in and its index is built).
    const ss = await import('./search-service.js');
    const settled = (): boolean => ss.getSearchState() !== 'loading';
    if (!settled()) {
      await new Promise<void>((resolve, reject) => {
        let off: () => void = () => {};
        const t = setTimeout(() => { off(); reject(new Error('the app data was not ready in 60 s')); }, 60000);
        off = ss.onSearchStateChange(() => { if (settled()) { clearTimeout(t); off(); resolve(); } }) || (() => {});
        if (settled()) { clearTimeout(t); resolve(); }
      });
    }
    const set = new Set<string>();
    const add = (x: unknown): void => { if (typeof x === 'string') { const n = normName(x); if (n.length >= 2 && n.length <= 60) set.add(n); } };
    const [cat, drug, calc, syn] = await Promise.all([import('./category-service.js'), import('./drug-service.js'), import('../components/calculator.js'), import('./search-synonyms.js')]);
    for (const c of cat.getAllCategories()) { add(c.name); for (const t of c.decisionTrees || []) { add(t.title); add(String(t.id).replace(/-/g, ' ')); } }
    for (const d of drug.getAllDrugs()) { add(d.name); add(d.genericName); }
    for (const c of calc.getAllCalculators()) add(c.title);
    for (const arr of Object.values(syn.CONSULT_TITLE_ALIASES || {})) if (Array.isArray(arr)) arr.forEach(add);
    for (const [k, arr] of Object.entries(syn.DRUG_SYNONYMS || {})) { add(k); if (Array.isArray(arr)) arr.forEach(add); }
    const short = (x: unknown): void => { if (typeof x === 'string' && x.trim().split(/\s+/).length <= 3) add(x); }; // clinical synonyms: keys and values of at most three words
    for (const [k, arr] of Object.entries(syn.CLINICAL_SYNONYMS || {})) { short(String(k).replace(/-/g, ' ')); if (Array.isArray(arr)) arr.forEach(short); }
    // a bare specimen or context word is a qualifier of the number after it, never a name ("csf glucose 45")
    for (const w of ['csf', 'urine', 'serum', 'plasma', 'pleural', 'peritoneal', 'synovial', 'cord', 'venous', 'arterial', 'capillary', 'fasting', 'random', 'normal', 'baby', 'donor', 'mom', 'mother', 'father', 'dad', 'wife', 'husband', 'sister', 'brother', 'family', 'keep', 'last', 'initial', 'threshold', 'lab', 'labs', 'lactate level']) set.delete(w);
    // a name that CONTAINS a specimen, target or other-person word would let another analyte read as the patient's
    // ("csf tap correction glucose 45", "anti-impulse targets hr 60"): drop it
    const BAD = new RegExp('(?<![a-z0-9-])(?:' + NAME_BAD_WORDS.join('|') + ')(?![a-z0-9-])');
    for (const n of [...set]) if (BAD.test(n)) set.delete(n);
    namesNow = set;
    return set;
  })().catch((e) => { namesPromise = null; throw e; })); // a failed or timed-out build is not cached: the next call tries again
}
/** The set once it has been built, else undefined (then only a run at the start of the query is read). */
export const knownNamesNow = (): Set<string> | undefined => namesNow || undefined;

/** "Created in this navigation and still empty": not in `idsBefore` and the app's own isEmptySlot says empty. A resumed slot is never adopted into. */
export async function isNewEmptySlot(slotId: string, idsBefore: string[]): Promise<boolean> {
  if (!slotId || idsBefore.includes(slotId)) return false;
  const s = getSlot(slotId, Date.now()); // evaluated synchronously, before any later step of the consult screen can fill the slot
  return !!s && isEmptySlot(s);
}

// ---- the adoption rule ----
export interface AdoptionDeps {
  store: Store;
  readFacts: Reader;
  isNewEmptySlot?: (slotId: string, idsBefore: string[]) => Promise<boolean>;
  names?: KnownNames;
}
export function createAdoption({ store, readFacts, isNewEmptySlot: isNew = isNewEmptySlot, names }: AdoptionDeps) {
  if (!names && typeof document !== 'undefined') {
    // build the set once the app is ready; until then only a run at the start of the query is read. A failed build is retried.
    const build = (tries: number): void => { knownNames().catch(() => { if (tries > 0) setTimeout(() => build(tries - 1), 5000); }); };
    build(6);
  }
  const opts = (): { knownNames: KnownNames } | undefined => { const k = names || knownNamesNow(); return k ? { knownNames: k } : undefined; };
  let expect: string | null = null; // consult id a send is waiting for
  let released: string | null = null; // consult id whose empty slot was released, waiting for Back
  const drop = (): void => { expect = null; released = null; store.clearPending(); };
  return {
    /** Read only: the facts to draw as chips while typing. Stores nothing. */
    preview(query: string): Fact[] { return readFacts(query, opts()).facts; },
    /** A Home row was tapped or Enter was pressed. result = the search result row (type, route). Returns the tagged consult id or null. */
    homeSend(query: string, result: unknown, now: number): string | null {
      const treeId = treeIdOf(result);
      released = null;
      if (!treeId) { drop(); return null; }
      const facts = readFacts(query, opts()).facts;
      store.setPending(facts, now, treeId);
      expect = facts.length ? treeId : null;
      return expect;
    },
    /** The route changed. route like "/", "/tree/dka", "/calculator/x". back = it came from the Back button (popstate). */
    routeChanged(route: string, o: { back?: boolean } | undefined, _now: number): void {
      const treeId = treeIdOf(route);
      if (released) {
        if (treeId && treeId === released && o && o.back) return; // Back to the same consult: wait for consultOpened
        if (treeId || /^\/?$/.test(route)) drop(); // fresh open, another consult, or Home
        return; // a calculator or drug page on the way: keep waiting
      }
      if (expect && treeId === expect) return;
      drop();
    },
    /** The consult whose empty slot was let go and waits for Back, or null. */
    waitingTree(): string | null { return released; },
    /** The app discarded an empty slot that held facts: they return to pending for Back to the same consult. */
    slotReleased(slotId: string, treeId: string, now: number): void {
      if (!treeId || !Object.keys(store.getFacts(slotId)).length) return;
      store.releaseSlot(slotId, now, treeId);
      expect = null; released = treeId;
    },
    /** A consult screen opened. Returns the slot's facts (empty when nothing was adopted). */
    async consultOpened({ slotId, treeId, idsBefore, back }: { slotId: string; treeId: string; idsBefore?: string[]; back?: boolean }, now: number) {
      const mine = released ? (back === true && released === treeId) : (expect === treeId);
      if (!mine) { drop(); return store.getFacts(slotId); }
      const createdHere = await isNew(slotId, idsBefore || []);
      const facts = store.adoptPending(slotId, now, { createdHere, treeId });
      drop(); // pending serves this one opening only
      return facts;
    },
  };
}

// ---- the app's own store and wiring ----
export const PENDING_KEY = 'mymedkitt_facts_pending';

const slotDocIO = {
  load: (): SlotDoc => ({ slots: readSlotFacts(Date.now()) }),
  save: (d: SlotDoc): void => saveSlotFacts(d.slots, Date.now()),
  loadPending: (): Pending | null => {
    try { const raw = sessionStorage.getItem(PENDING_KEY); return raw ? (JSON.parse(raw) as Pending) : null; } catch { return null; }
  },
  savePending: (p: Pending | null): void => {
    try { if (p) sessionStorage.setItem(PENDING_KEY, JSON.stringify(p)); else sessionStorage.removeItem(PENDING_KEY); } catch { /* refused: nothing is kept */ }
  },
};
export const factStore = createConsultFacts(slotFieldAdapter(slotDocIO));

/** Ids of every open-consults slot right now, empty ones included, without pruning anything. */
export const rawSlotIds = (): string[] => readSlotFacts(Date.now()).map((s) => s.id);

// Chips the clinician removed: fact key -> String(value). Stays hidden while the same value is read, returns if a different value is typed.
const dismissed = new Map<string, string>();
const known = (): { knownNames: KnownNames } | undefined => { const k = knownNamesNow(); return k ? { knownNames: k } : undefined; };

/** The facts read from the text in the field, minus the ones the clinician removed. Forgets a dismissal that no longer applies; clears all when nothing is read. */
export function visibleFacts(query: string): Fact[] {
  let facts: Fact[] = [];
  try { facts = readAll(query, known()).facts; } catch { facts = []; }
  if (!facts.length) { dismissed.clear(); return []; }
  for (const [k, v] of [...dismissed]) if (!facts.some((f) => f.key === k && String(f.value) === v)) dismissed.delete(k);
  return facts.filter((f) => dismissed.get(f.key) !== String(f.value));
}
/** Remove one chip: record each of its keys with the value currently read. */
export function dismissChip(keys: string[], facts: Fact[]): void {
  for (const k of keys) { const f = facts.find((q) => q.key === k); if (f) dismissed.set(k, String(f.value)); }
}
// The reader the adoption rule sees: the same read minus what the clinician removed, so chips and what is carried agree.
const dismissedReader: Reader = (query, o) => {
  const r = readAll(query, o);
  return { ...r, facts: r.facts.filter((f) => dismissed.get(f.key) !== String(f.value)) };
};

/** Resolves once the known names are built (retrying a failed build), so Home can redraw its chips; never rejects. */
export function whenNamesReady(): Promise<void> {
  return new Promise<void>((resolve) => {
    const build = (tries: number): void => { knownNames().then(() => resolve(), () => { if (tries > 0) setTimeout(() => build(tries - 1), 5000); else resolve(); }); };
    build(6);
  });
}

let adoption: ReturnType<typeof createAdoption> | null = null;
const rule = () => (adoption ??= createAdoption({ store: factStore, readFacts: dismissedReader }));
let idsBefore: string[] = [];
let lastBack = false;
let releasedAt = 0;
let releasedSlotId: string | null = null; // the empty slot last let go; only its own history entry may bring its facts back

/** A Home row was tapped or Enter was pressed: call BEFORE the field is cleared. `result` is the real SearchResult. */
export function homeSend(query: string, result: unknown, now: number = Date.now()): void {
  try { idsBefore = rawSlotIds(); rule().homeSend(query, result, now); } catch { /* facts are simply not carried */ }
}
/** A consult screen holds its slot: one call per opening, after the slot exists. Resolves (never rejects) once its facts are in place, so the first draw can show them. */
export async function consultOpened(slotId: string, treeId: string, now: number = Date.now()): Promise<void> {
  const back = lastBack;
  lastBack = false; // serves this one opening
  // only a slot this very Back made: with every slot taken the app may resume one that was already open, and that is another patient
  if (back && releasedSlotId && releasedSlotId !== slotId && !idsBefore.includes(slotId) && rule().waitingTree() === treeId) renamedSlots.set(releasedSlotId, slotId);
  try { await rule().consultOpened({ slotId, treeId, idsBefore, back }, now); } catch { /* facts are simply not carried */ }
}
/** The consult screen lets go of its slot: call BEFORE the slot is released. An empty slot is discarded by the app, so its facts wait for Back to the same consult. */
export function consultLeft(slotId: string, treeId: string, now: number = Date.now()): void {
  try {
    const s = getSlot(slotId, now);
    if (s && isEmptySlot(s)) { rule().slotReleased(slotId, treeId, now); releasedSlotId = slotId; releasedAt = now; }
  } catch { /* facts are simply not kept */ }
}

// The patient strip reads and edits the facts of one slot; a removed fact is put back exactly as it was (value and original time).
export const slotFacts = (slotId: string): FactMap => factStore.getFacts(slotId);
export const slotFactsList = (map: FactMap) => factStore.list(map);
export const removeSlotFact = (slotId: string, key: Parameters<typeof factStore.clearFact>[1]): void => { factStore.clearFact(slotId, key); consultFactsChanged(); };
export const restoreSlotFacts = (slotId: string, map: FactMap): void => { factStore.setFacts(slotId, map, Date.now()); consultFactsChanged(); };
/** The empty slot that was let go and still waits for Back: what is pending belongs to it and to no other visit of the same consult.
 *  Null once its numbers were adopted or dropped (Home, another consult) and after the 10 minutes they are kept. */
export function waitingSlot(now: number): { slotId: string; treeId: string; at: number } | null {
  const treeId = rule().waitingTree();
  return treeId && releasedSlotId && now - releasedAt <= PENDING_MS ? { slotId: releasedSlotId, treeId, at: releasedAt } : null;
}
// Back to a consult whose empty slot was let go gives it a new slot: the same patient's visit under a new id.
const renamedSlots = new Map<string, string>();
/** The id this visit's slot has now. */
export function currentSlotId(slotId: string): string {
  let id = slotId;
  for (let i = 0; i < 50 && renamedSlots.has(id); i++) id = renamedSlots.get(id)!;
  return id;
}

/** Every route change goes through here. */
export function routeChanged(route: string, back: boolean, now: number = Date.now()): void {
  lastBack = back;
  try {
    if (back) idsBefore = rawSlotIds();
    rule().routeChanged(route, { back }, now);
  } catch { /* nothing to do */ }
}

let wired = false;
/** Listen for route changes. Back = the history entry now on screen names the very slot that was let go (consult-history.ts historySlotId).
 *  "Some slot" is not enough: a jump of several entries can land on another patient's visit to the same consult. Read here, at
 *  hashchange, because the consult screen stamps the entry with its new slot. A link or a row makes a new entry that names none. */
export function initFactAdoption(): void {
  if (wired || typeof window === 'undefined') return;
  wired = true;
  window.addEventListener('hashchange', (ev) => {
    if ((ev as unknown as Record<string, unknown>)['mkOverlayClose']) return; // the route itself did not change
    routeChanged(window.location.hash.replace(/^#/, '') || '/', releasedSlotId !== null && historySlotId() === releasedSlotId);
  });
}
