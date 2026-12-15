// "Changed since you last opened": per-consult record of a hash of each step's clinician-readable text.
// Storage: localStorage "mymedkitt_seen_steps" = { [treeId]: { [nodeId]: hash } }. Nothing else is stored.
// Hashed: title, body, summary, summaryHook, recommendation, pearls; options label/description; treatment leaves
// (keys sorted, `next` and `id` skipped); calculatorLinks label; inputs label + option leaves. Whitespace collapsed.
// Not hashed: routing (next), ids, images, citation numbers, flags.
export const SEEN_STEPS_KEY = 'mymedkitt_seen_steps';
const norm = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
function leaves(v, out) {
    if (v == null)
        return;
    if (typeof v === 'string' || typeof v === 'number') {
        out.push(norm(v));
        return;
    }
    if (Array.isArray(v)) {
        for (const x of v)
            leaves(x, out);
        return;
    }
    if (typeof v === 'object') {
        for (const k of Object.keys(v).sort()) {
            if (k === 'next' || k === 'id')
                continue;
            leaves(v[k], out);
        }
    }
}
export function nodeText(n) {
    const out = [];
    for (const f of ['title', 'body', 'summary', 'summaryHook', 'recommendation', 'pearls'])
        out.push(f + '=' + norm(n[f]));
    for (const o of n.options || [])
        out.push('opt=' + norm(o.label) + '|' + norm(o.description));
    if (n.treatment) {
        const t = [];
        leaves(n.treatment, t);
        out.push('tx=' + t.join('|'));
    }
    for (const c of n.calculatorLinks || [])
        out.push('calc=' + norm(c.label));
    for (const i of n.inputs || []) {
        const t = [];
        leaves(i.options, t);
        out.push('in=' + norm(i.label) + '|' + t.join('|'));
    }
    return out.join('␟');
}
/** cyrb53: synchronous change detection (not security). */
export function hashText(s) {
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i);
        h1 = Math.imul(h1 ^ c, 2654435761);
        h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}
export function hashNodes(nodes) {
    const m = {};
    for (const n of nodes)
        if (n && n.id)
            m[n.id] = hashText(nodeText(n));
    return m;
}
export function diffSteps(nodes, rec) {
    const cur = hashNodes(nodes), changed = [], removed = [];
    for (const n of nodes)
        if (n && n.id && rec[n.id] !== cur[n.id])
            changed.push(n.id);
    for (const id of Object.keys(rec))
        if (!(id in cur))
            removed.push(id);
    return { cur, changed, removed };
}
const isObj = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
function readAll() {
    try {
        const o = JSON.parse(localStorage.getItem(SEEN_STEPS_KEY) || '{}');
        return isObj(o) ? o : {};
    }
    catch {
        return {};
    }
}
function writeAll(o) {
    try {
        localStorage.setItem(SEEN_STEPS_KEY, JSON.stringify(o));
        return true;
    }
    catch {
        return false;
    }
}
/** Call once per consult open. First open writes the record; later opens drop removed steps. Returns current hashes. */
export function beginVisit(treeId, nodes) {
    const cur = hashNodes(nodes);
    try {
        const all = readAll();
        const rec = all[treeId];
        if (!isObj(rec)) {
            all[treeId] = { ...cur };
            writeAll(all);
            return cur;
        }
        for (const id of Object.keys(rec))
            if (!(id in cur))
                delete rec[id];
        if (!writeAll(all)) {
            delete all[treeId];
            writeAll(all);
        } // storage full: drop this consult's record rather than keep a line that cannot clear
    }
    catch { /* no record kept */ }
    return cur;
}
/** The consult's stored record, or null when there is none (read once per paint). */
export function seenRecord(treeId) {
    const rec = readAll()[treeId];
    return isObj(rec) ? rec : null;
}
/** Record a step as seen. If the write fails, drop this consult's record and write again, so a full store cannot leave a plate that never clears. */
export function markStepSeen(treeId, nodeId, hash) {
    const all = readAll();
    if (!isObj(all[treeId]))
        return;
    all[treeId][nodeId] = hash;
    if (writeAll(all))
        return;
    delete all[treeId];
    writeAll(all);
}
function lastOpen(id) {
    try {
        const c = JSON.parse(localStorage.getItem('mymedkitt_open_counts') || '{}')[id];
        if (c && c.last)
            return Number(c.last) || 0;
        const r = JSON.parse(localStorage.getItem('mymedkitt_recents') || '[]').find((x) => x && x.id === id);
        return r ? Number(r.timestamp) || 0 : 0;
    }
    catch {
        return 0;
    }
}
export const MAX_LOADS = 4;
/** Map with at most `limit` calls in flight, results in input order. */
export async function mapLimit(items, limit, fn) {
    const out = new Array(items.length);
    let next = 0;
    const worker = async () => {
        while (next < items.length) {
            const i = next++;
            out[i] = await fn(items[i]);
        }
    };
    await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
    return out;
}
/** One row per recorded consult with changed/new/removed steps, sorted count desc then most recently opened. */
export async function changedConsults(loadNodes, titleOf) {
    const all = readAll();
    const ids = Object.keys(all).filter((id) => isObj(all[id]));
    const loaded = await mapLimit(ids, MAX_LOADS, (id) => loadNodes(id).catch(() => null));
    const rows = [];
    ids.forEach((treeId, i) => {
        const nodes = loaded[i];
        if (!Array.isArray(nodes))
            return;
        const d = diffSteps(nodes, all[treeId]);
        const count = d.changed.length + d.removed.length;
        if (!count)
            return;
        const title = titleOf(treeId);
        if (!title)
            return;
        rows.push({ treeId, title, count, first: d.changed[0] || null });
    });
    rows.sort((x, y) => y.count - x.count || lastOpen(y.treeId) - lastOpen(x.treeId));
    return rows;
}
