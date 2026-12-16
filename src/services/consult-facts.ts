// consult-facts: the per-consult store for typed facts. One implementation, a storage ADAPTER underneath.
// Gallery adapter: localStorage key `rsi-b18-facts`. Production adapter: a `facts` field on the open-consults slot.
// Dependency-free, erasable TypeScript only. Never writes query text; a stored fact is value, unit, time, source.
import type { Fact, FactKey } from './typed-facts.ts';

export interface StoredFact { value: number | 'male' | 'female'; unit: string; at: number; source: 'typed' | 'field'; shown?: string; }
export type FactMap = Partial<Record<FactKey, StoredFact>>;
export interface Pending { facts: FactMap; at: number; treeId?: string; }
export interface State { slots: Record<string, FactMap>; pending: Pending | null; }
export interface FactsAdapter {
  read(): State;
  write(s: State): void;
  /** Optional: the app's own "is this slot empty" (open-consults isEmptySlot). Facts never make a slot non-empty. */
  slotIsEmpty?(slotId: string): boolean;
}

export const GALLERY_KEY = 'rsi-b18-facts';
export const PENDING_MS = 10 * 60 * 1000;      // typed on Home, waiting for a result to open
export const TYPED_AGO_MS = 60 * 60 * 1000;    // past 1 h the chip says "typed N ago"
export const MARK_MAX_MS = 6 * 60 * 60 * 1000; // past 6 h a fact is never used for a mark

export const KNOWN_KEYS: string[] = ['age', 'sex', 'weight', 'k', 'na', 'cr', 'glucose', 'hgb', 'inr', 'lactate', 'ph', 'hr', 'sbp', 'dbp', 'spo2', 'temp'];
const emptyState = (): State => ({ slots: {}, pending: null });
const isValue = (v: unknown): boolean => (typeof v === 'number' && Number.isFinite(v)) || v === 'male' || v === 'female';

/** Keeps only known keys and the four stored properties. Anything else (text, spans, strings) is dropped. */
function sanitizeMap(m: unknown): FactMap {
  const out: FactMap = {};
  if (!m || typeof m !== 'object') return out;
  for (const k of KNOWN_KEYS) {
    const f = (m as Record<string, any>)[k];
    if (f && isValue(f.value) && typeof f.at === 'number' && Number.isFinite(f.at)) {
      out[k as FactKey] = { value: f.value, unit: typeof f.unit === 'string' ? f.unit.slice(0, 12) : '', at: f.at, source: f.source === 'field' ? 'field' : 'typed', ...(typeof f.shown === 'string' && /^\d{1,6}(?:\.\d{1,6})?$/.test(f.shown) ? { shown: f.shown } : {}) };
    }
  }
  return out;
}
const isEmptyMap = (m: FactMap | undefined): boolean => !m || Object.keys(m).length === 0;
const cloneMap = (m: FactMap): FactMap => sanitizeMap(JSON.parse(JSON.stringify(m)));

function sanitizeState(s: any): State {
  const out = emptyState();
  if (!s || typeof s !== 'object') return out;
  if (s.slots && typeof s.slots === 'object') {
    for (const id of Object.keys(s.slots)) { const m = sanitizeMap(s.slots[id]); if (!isEmptyMap(m)) out.slots[id] = m; }
  }
  const p = s.pending;
  if (p && typeof p === 'object' && typeof p.at === 'number') {
    const facts = sanitizeMap(p.facts);
    if (!isEmptyMap(facts)) out.pending = { facts, at: p.at, ...(typeof p.treeId === 'string' ? { treeId: p.treeId } : {}) };
  }
  return out;
}

/** Gallery backend: one localStorage key holding { slots, pending }. */
export function localStorageAdapter(key: string = GALLERY_KEY, storage?: { getItem(k: string): string | null; setItem(k: string, v: string): void }): FactsAdapter {
  const st = () => storage ?? (globalThis as any).localStorage;
  return {
    read() { try { const raw = st().getItem(key); return raw ? sanitizeState(JSON.parse(raw)) : emptyState(); } catch { return emptyState(); } },
    write(s) { try { st().setItem(key, JSON.stringify(sanitizeState(s))); } catch { /* storage refused: facts are simply not kept */ } },
  };
}

/** Production backend: facts live in a `facts` field on each open-consults slot, so close and 24 h expiry clear them. */
export interface SlotDoc { slots: Array<{ id: string; facts?: FactMap; [k: string]: unknown }>; }
export interface SlotFieldIO { load(): SlotDoc; save(d: SlotDoc): void; loadPending(): Pending | null; savePending(p: Pending | null): void; isEmpty?(slotId: string): boolean; }
export function slotFieldAdapter(io: SlotFieldIO): FactsAdapter {
  return {
    read() {
      const out = emptyState();
      try {
        for (const sl of io.load().slots) { const m = sanitizeMap(sl.facts); if (!isEmptyMap(m)) out.slots[sl.id] = m; }
        const p = io.loadPending();
        if (p) out.pending = sanitizeState({ pending: p }).pending;
      } catch { /* unreadable: no facts */ }
      return out;
    },
    write(s) {
      try {
        const doc = io.load(); // re-read: never clobber another field written since our read
        for (const sl of doc.slots) { const m = s.slots[sl.id]; if (m && !isEmptyMap(m)) sl.facts = sanitizeMap(m); else delete sl.facts; }
        io.save(doc);
        io.savePending(s.pending);
      } catch { /* refused: facts are simply not kept */ }
    },
    ...(io.isEmpty ? { slotIsEmpty: (id: string) => io.isEmpty!(id) } : {}),
  };
}

const toStored = (facts: Fact[], now: number): FactMap => {
  const m: FactMap = {};
  for (const f of facts) if (KNOWN_KEYS.includes(f.key) && isValue(f.value)) m[f.key] = { value: f.value, unit: f.unit, at: now, source: 'typed', ...(f.shown !== undefined ? { shown: f.shown } : {}) };
  return sanitizeMap(m);
};

export interface AdoptOptions {
  /** The caller created this slot in this navigation and it is still empty. A resumed slot is never adopted into. */
  createdHere: boolean;
  treeId?: string;
}

export function createConsultFacts(adapter: FactsAdapter) {
  const rd = () => sanitizeState(adapter.read());
  return {
    getFacts(slotId: string): FactMap { return cloneMap(rd().slots[slotId] ?? {}); },

    /** Merge: for each key the newer `at` wins; a tie goes to the incoming value. */
    setFacts(slotId: string, facts: Fact[] | FactMap, now: number): FactMap {
      const st = rd();
      const incoming = Array.isArray(facts) ? toStored(facts, now) : sanitizeMap(facts);
      const cur = st.slots[slotId] ?? {};
      for (const k of Object.keys(incoming) as FactKey[]) {
        const n = incoming[k]!, o = cur[k];
        if (!o || n.at >= o.at) cur[k] = n;
      }
      if (!isEmptyMap(cur)) st.slots[slotId] = cur;
      adapter.write(st);
      return cloneMap(cur);
    },

    clearFact(slotId: string, key: FactKey): void {
      const st = rd(); const m = st.slots[slotId];
      if (!m || !m[key]) return;
      delete m[key];
      if (isEmptyMap(m)) delete st.slots[slotId];
      adapter.write(st);
    },
    /** Called on Close. */
    clearFacts(slotId: string): void {
      const st = rd();
      if (!(slotId in st.slots)) return;
      delete st.slots[slotId];
      adapter.write(st);
    },

    /** Facts typed on Home with no slot yet. Empty once 10 minutes old. */
    pendingFacts(now: number = Date.now()): FactMap {
      const p = rd().pending;
      return p && now - p.at <= PENDING_MS && now >= p.at - 60000 ? cloneMap(p.facts) : {};
    },
    pendingTree(now: number = Date.now()): string | null {
      const p = rd().pending;
      return p && now - p.at <= PENDING_MS ? (p.treeId ?? null) : null;
    },
    /** Replaced by each new Home query, so an empty read clears it. */
    setPending(facts: Fact[], now: number, treeId?: string): void {
      const st = rd();
      const m = toStored(facts, now);
      st.pending = isEmptyMap(m) ? null : { facts: m, at: now, ...(typeof treeId === 'string' && treeId ? { treeId } : {}) };
      adapter.write(st);
    },
    clearPending(): void { const st = rd(); if (st.pending) { st.pending = null; adapter.write(st); } },
    /** Set (fact) or remove (null) ONE key of the pending map, e.g. a calculator opened from a consult whose empty slot was released.
     *  Never renews its time (`at`); pending becomes null when its last key is removed. With `base` (the released slot this edit belongs to,
     *  still waiting for Back) a number typed after that makes it again, with the original time; without it none is ever created. */
    editPending(key: FactKey, fact: StoredFact | null, base?: { treeId: string; at: number }): void {
      const st = rd(); const p = st.pending ?? (base && fact ? { facts: {}, at: base.at, treeId: base.treeId } : null);
      if (!p) return;
      const next: FactMap = { ...p.facts };
      if (fact) next[key] = fact; else delete next[key];
      const facts = sanitizeMap(next);
      st.pending = isEmptyMap(facts) ? null : { ...p, facts };
      adapter.write(st);
    },

    /**
     * Called when a search result opens a consult. Adopts ONLY into a slot created in this navigation and still empty.
     * A resumed slot is never touched: pending stays pending and the chips stay on Home. Returns the slot's facts.
     */
    adoptPending(slotId: string, now: number, opts: AdoptOptions): FactMap {
      const st = rd();
      const cur = st.slots[slotId] ?? {};
      const p = st.pending;
      if (!p) return cloneMap(cur);
      if (now - p.at > PENDING_MS) { st.pending = null; adapter.write(st); return cloneMap(cur); }
      if (!opts || opts.createdHere !== true) return cloneMap(cur);
      if (adapter.slotIsEmpty && adapter.slotIsEmpty(slotId) === false) return cloneMap(cur);
      if (!isEmptyMap(cur)) return cloneMap(cur);
      if (p.treeId && p.treeId !== opts.treeId) return cloneMap(cur);
      st.slots[slotId] = cloneMap(p.facts);
      st.pending = null;
      adapter.write(st);
      return cloneMap(st.slots[slotId]!);
    },

    /** An empty slot was released: its facts go back to pending, tagged with the tree, for the same tree within 10 minutes. */
    releaseSlot(slotId: string, now: number, treeId: string): void {
      const st = rd();
      const m = st.slots[slotId];
      if (!m) return;
      delete st.slots[slotId];
      st.pending = { facts: m, at: now, treeId };
      adapter.write(st);
    },

    /** Gallery: drop entries whose slot id no longer exists. */
    gc(existingSlotIds: string[]): void {
      const st = rd(); let changed = false;
      for (const id of Object.keys(st.slots)) if (!existingSlotIds.includes(id)) { delete st.slots[id]; changed = true; }
      if (changed) adapter.write(st);
    },

    /** The facts as a list a formatter can use. */
    list(map: FactMap): Array<{ key: FactKey; value: number | 'male' | 'female'; unit: string; shown?: string }> {
      return (Object.keys(map) as FactKey[]).map((key) => ({ key, value: map[key]!.value, unit: map[key]!.unit, ...(map[key]!.shown !== undefined ? { shown: map[key]!.shown } : {}) }));
    },
  };
}

/** "typed 2 h ago" once a fact is older than 1 h; null before that. */
export function typedAgo(f: StoredFact, now: number): string | null {
  const ms = now - f.at;
  if (ms <= TYPED_AGO_MS) return null;
  const mins = Math.floor(ms / 60000);
  const h = Math.floor(mins / 60), r = mins % 60;
  return 'typed ' + (r === 0 ? h + ' h' : h + ' h ' + r + ' min') + ' ago';
}
/** Facts older than 6 h are never used for a mark. */
export function usableForMark(f: StoredFact, now: number): boolean { return now - f.at <= MARK_MAX_MS && now >= f.at - 60000; }

// Default store on the gallery key, created on first use (never at import: no storage is touched until a call is made).
let _default: ReturnType<typeof createConsultFacts> | null = null;
const d = () => (_default ??= createConsultFacts(localStorageAdapter()));
export const getFacts = (slotId: string) => d().getFacts(slotId);
export const setFacts = (slotId: string, facts: Fact[] | FactMap, now: number) => d().setFacts(slotId, facts, now);
export const clearFact = (slotId: string, key: FactKey) => d().clearFact(slotId, key);
export const clearFacts = (slotId: string) => d().clearFacts(slotId);
export const pendingFacts = (now?: number) => d().pendingFacts(now);
export const setPending = (facts: Fact[], now: number, treeId?: string) => d().setPending(facts, now, treeId);
export const clearPending = () => d().clearPending();
export const adoptPending = (slotId: string, now: number, opts: AdoptOptions) => d().adoptPending(slotId, now, opts);
export const releaseSlot = (slotId: string, now: number, treeId: string) => d().releaseSlot(slotId, now, treeId);
export const gc = (ids: string[]) => d().gc(ids);
