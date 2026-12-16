export const GALLERY_KEY = 'rsi-b18-facts';
export const PENDING_MS = 10 * 60 * 1000; // typed on Home, waiting for a result to open
export const TYPED_AGO_MS = 60 * 60 * 1000; // past 1 h the chip says "typed N ago"
export const MARK_MAX_MS = 6 * 60 * 60 * 1000; // past 6 h a fact is never used for a mark
export const KNOWN_KEYS = ['age', 'sex', 'weight', 'k', 'na', 'cr', 'glucose', 'hgb', 'inr', 'lactate', 'ph', 'hr', 'sbp', 'dbp', 'spo2', 'temp'];
const emptyState = () => ({ slots: {}, pending: null });
const isValue = (v) => (typeof v === 'number' && Number.isFinite(v)) || v === 'male' || v === 'female';
/** Keeps only known keys and the four stored properties. Anything else (text, spans, strings) is dropped. */
function sanitizeMap(m) {
    const out = {};
    if (!m || typeof m !== 'object')
        return out;
    for (const k of KNOWN_KEYS) {
        const f = m[k];
        if (f && isValue(f.value) && typeof f.at === 'number' && Number.isFinite(f.at)) {
            out[k] = { value: f.value, unit: typeof f.unit === 'string' ? f.unit.slice(0, 12) : '', at: f.at, source: f.source === 'field' ? 'field' : 'typed', ...(typeof f.shown === 'string' && /^\d{1,6}(?:\.\d{1,6})?$/.test(f.shown) ? { shown: f.shown } : {}) };
        }
    }
    return out;
}
const isEmptyMap = (m) => !m || Object.keys(m).length === 0;
const cloneMap = (m) => sanitizeMap(JSON.parse(JSON.stringify(m)));
function sanitizeState(s) {
    const out = emptyState();
    if (!s || typeof s !== 'object')
        return out;
    if (s.slots && typeof s.slots === 'object') {
        for (const id of Object.keys(s.slots)) {
            const m = sanitizeMap(s.slots[id]);
            if (!isEmptyMap(m))
                out.slots[id] = m;
        }
    }
    const p = s.pending;
    if (p && typeof p === 'object' && typeof p.at === 'number') {
        const facts = sanitizeMap(p.facts);
        if (!isEmptyMap(facts))
            out.pending = { facts, at: p.at, ...(typeof p.treeId === 'string' ? { treeId: p.treeId } : {}) };
    }
    return out;
}
/** Gallery backend: one localStorage key holding { slots, pending }. */
export function localStorageAdapter(key = GALLERY_KEY, storage) {
    const st = () => storage ?? globalThis.localStorage;
    return {
        read() { try {
            const raw = st().getItem(key);
            return raw ? sanitizeState(JSON.parse(raw)) : emptyState();
        }
        catch {
            return emptyState();
        } },
        write(s) { try {
            st().setItem(key, JSON.stringify(sanitizeState(s)));
        }
        catch { /* storage refused: facts are simply not kept */ } },
    };
}
export function slotFieldAdapter(io) {
    return {
        read() {
            const out = emptyState();
            try {
                for (const sl of io.load().slots) {
                    const m = sanitizeMap(sl.facts);
                    if (!isEmptyMap(m))
                        out.slots[sl.id] = m;
                }
                const p = io.loadPending();
                if (p)
                    out.pending = sanitizeState({ pending: p }).pending;
            }
            catch { /* unreadable: no facts */ }
            return out;
        },
        write(s) {
            try {
                const doc = io.load(); // re-read: never clobber another field written since our read
                for (const sl of doc.slots) {
                    const m = s.slots[sl.id];
                    if (m && !isEmptyMap(m))
                        sl.facts = sanitizeMap(m);
                    else
                        delete sl.facts;
                }
                io.save(doc);
                io.savePending(s.pending);
            }
            catch { /* refused: facts are simply not kept */ }
        },
        ...(io.isEmpty ? { slotIsEmpty: (id) => io.isEmpty(id) } : {}),
    };
}
const toStored = (facts, now) => {
    const m = {};
    for (const f of facts)
        if (KNOWN_KEYS.includes(f.key) && isValue(f.value))
            m[f.key] = { value: f.value, unit: f.unit, at: now, source: 'typed', ...(f.shown !== undefined ? { shown: f.shown } : {}) };
    return sanitizeMap(m);
};
export function createConsultFacts(adapter) {
    const rd = () => sanitizeState(adapter.read());
    return {
        getFacts(slotId) { return cloneMap(rd().slots[slotId] ?? {}); },
        /** Merge: for each key the newer `at` wins; a tie goes to the incoming value. */
        setFacts(slotId, facts, now) {
            const st = rd();
            const incoming = Array.isArray(facts) ? toStored(facts, now) : sanitizeMap(facts);
            const cur = st.slots[slotId] ?? {};
            for (const k of Object.keys(incoming)) {
                const n = incoming[k], o = cur[k];
                if (!o || n.at >= o.at)
                    cur[k] = n;
            }
            if (!isEmptyMap(cur))
                st.slots[slotId] = cur;
            adapter.write(st);
            return cloneMap(cur);
        },
        clearFact(slotId, key) {
            const st = rd();
            const m = st.slots[slotId];
            if (!m || !m[key])
                return;
            delete m[key];
            if (isEmptyMap(m))
                delete st.slots[slotId];
            adapter.write(st);
        },
        /** Called on Close. */
        clearFacts(slotId) {
            const st = rd();
            if (!(slotId in st.slots))
                return;
            delete st.slots[slotId];
            adapter.write(st);
        },
        /** Facts typed on Home with no slot yet. Empty once 10 minutes old. */
        pendingFacts(now = Date.now()) {
            const p = rd().pending;
            return p && now - p.at <= PENDING_MS && now >= p.at - 60000 ? cloneMap(p.facts) : {};
        },
        pendingTree(now = Date.now()) {
            const p = rd().pending;
            return p && now - p.at <= PENDING_MS ? (p.treeId ?? null) : null;
        },
        /** Replaced by each new Home query, so an empty read clears it. */
        setPending(facts, now, treeId) {
            const st = rd();
            const m = toStored(facts, now);
            st.pending = isEmptyMap(m) ? null : { facts: m, at: now, ...(typeof treeId === 'string' && treeId ? { treeId } : {}) };
            adapter.write(st);
        },
        clearPending() { const st = rd(); if (st.pending) {
            st.pending = null;
            adapter.write(st);
        } },
        /** Set (fact) or remove (null) ONE key of the pending map, e.g. a calculator opened from a consult whose empty slot was released.
         *  Never renews its time (`at`); pending becomes null when its last key is removed. With `base` (the released slot this edit belongs to,
         *  still waiting for Back) a number typed after that makes it again, with the original time; without it none is ever created. */
        editPending(key, fact, base) {
            const st = rd();
            const p = st.pending ?? (base && fact ? { facts: {}, at: base.at, treeId: base.treeId } : null);
            if (!p)
                return;
            const next = { ...p.facts };
            if (fact)
                next[key] = fact;
            else
                delete next[key];
            const facts = sanitizeMap(next);
            st.pending = isEmptyMap(facts) ? null : { ...p, facts };
            adapter.write(st);
        },
        /**
         * Called when a search result opens a consult. Adopts ONLY into a slot created in this navigation and still empty.
         * A resumed slot is never touched: pending stays pending and the chips stay on Home. Returns the slot's facts.
         */
        adoptPending(slotId, now, opts) {
            const st = rd();
            const cur = st.slots[slotId] ?? {};
            const p = st.pending;
            if (!p)
                return cloneMap(cur);
            if (now - p.at > PENDING_MS) {
                st.pending = null;
                adapter.write(st);
                return cloneMap(cur);
            }
            if (!opts || opts.createdHere !== true)
                return cloneMap(cur);
            if (adapter.slotIsEmpty && adapter.slotIsEmpty(slotId) === false)
                return cloneMap(cur);
            if (!isEmptyMap(cur))
                return cloneMap(cur);
            if (p.treeId && p.treeId !== opts.treeId)
                return cloneMap(cur);
            st.slots[slotId] = cloneMap(p.facts);
            st.pending = null;
            adapter.write(st);
            return cloneMap(st.slots[slotId]);
        },
        /** An empty slot was released: its facts go back to pending, tagged with the tree, for the same tree within 10 minutes. */
        releaseSlot(slotId, now, treeId) {
            const st = rd();
            const m = st.slots[slotId];
            if (!m)
                return;
            delete st.slots[slotId];
            st.pending = { facts: m, at: now, treeId };
            adapter.write(st);
        },
        /** Gallery: drop entries whose slot id no longer exists. */
        gc(existingSlotIds) {
            const st = rd();
            let changed = false;
            for (const id of Object.keys(st.slots))
                if (!existingSlotIds.includes(id)) {
                    delete st.slots[id];
                    changed = true;
                }
            if (changed)
                adapter.write(st);
        },
        /** The facts as a list a formatter can use. */
        list(map) {
            return Object.keys(map).map((key) => ({ key, value: map[key].value, unit: map[key].unit, ...(map[key].shown !== undefined ? { shown: map[key].shown } : {}) }));
        },
    };
}
/** "typed 2 h ago" once a fact is older than 1 h; null before that. */
export function typedAgo(f, now) {
    const ms = now - f.at;
    if (ms <= TYPED_AGO_MS)
        return null;
    const mins = Math.floor(ms / 60000);
    const h = Math.floor(mins / 60), r = mins % 60;
    return 'typed ' + (r === 0 ? h + ' h' : h + ' h ' + r + ' min') + ' ago';
}
/** Facts older than 6 h are never used for a mark. */
export function usableForMark(f, now) { return now - f.at <= MARK_MAX_MS && now >= f.at - 60000; }
// Default store on the gallery key, created on first use (never at import: no storage is touched until a call is made).
let _default = null;
const d = () => (_default ?? (_default = createConsultFacts(localStorageAdapter())));
export const getFacts = (slotId) => d().getFacts(slotId);
export const setFacts = (slotId, facts, now) => d().setFacts(slotId, facts, now);
export const clearFact = (slotId, key) => d().clearFact(slotId, key);
export const clearFacts = (slotId) => d().clearFacts(slotId);
export const pendingFacts = (now) => d().pendingFacts(now);
export const setPending = (facts, now, treeId) => d().setPending(facts, now, treeId);
export const clearPending = () => d().clearPending();
export const adoptPending = (slotId, now, opts) => d().adoptPending(slotId, now, opts);
export const releaseSlot = (slotId, now, treeId) => d().releaseSlot(slotId, now, treeId);
export const gc = (ids) => d().gc(ids);
