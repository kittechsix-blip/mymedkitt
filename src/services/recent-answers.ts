// myMedKitt — Recent answers (Home). The cards a clinician most recently landed on from Home search,
// so a card looked up earlier in the shift is one tap away. Pure module: no DOM, storage only through
// storage.ts, and every clock reading comes in through a `now` argument so tests control time.
//
// PRIVACY: this stores ids and titles taken from the app's own data plus a timestamp. It never receives,
// reads or stores what the clinician typed: callers pass a search RESULT, not the query.

import { storageGet, storageSet, storageRemove } from './storage.js';

export const RECENT_ANSWERS_KEY = 'mymedkitt_recent_answers';
export const MAX_RECENT = 5;
/** A shift. Older entries are dropped on read. */
export const RECENT_TTL_MS = 12 * 60 * 60 * 1000;

export type RecentKind = 'tree' | 'node' | 'drug' | 'calc';

/** Exactly what is stored per entry; nothing else is ever written. */
export interface RecentAnswer {
  k: RecentKind;
  /** tree id (tree, node), drug id (drug) or calculator id (calc) */
  id: string;
  /** node id, k === 'node' only */
  node?: string;
  /** the card's own title, as the app printed it */
  title: string;
  /** the dosing indication the drug modal opens on, k === 'drug' only (the app's own text) */
  ind?: string;
  /** when it was reached (ms) */
  at: number;
}

/** The fields of a Home search result this module may look at (never the query, never a preview). */
export interface RecentSource {
  type: string;
  label: string;
  route: string;
  drugId?: string;
  indication?: string;
  zone?: unknown;
}

/**
 * Virtual drug-consult card ids (oncology, transplant drugs) are not tree nodes, so no list of real node
 * ids can vouch for them. They are not remembered. Keep equal to DRUG_CONSULT_VIRTUAL_ID in app.ts.
 */
const VIRTUAL_DRUG_NODE = /^(odse|tdse)-(drug|reg|class|organ|cancer|ctype|cx)-/;

const TREE_ROUTE = /^\/tree\/([A-Za-z0-9_-]+)$/;
const NODE_ROUTE = /^\/tree\/([A-Za-z0-9_-]+)\/node\/([A-Za-z0-9_.:-]+)$/;
const CALC_ROUTE = /^\/calculator\/([A-Za-z0-9_-]+)$/;
const ID = /^[A-Za-z0-9_.:-]{1,120}$/;

const MAX_TEXT = 200;

/** Stable identity of an entry: the same card reached twice is one row. */
export function entryKey(e: Pick<RecentAnswer, 'k' | 'id' | 'node'>): string {
  return e.k === 'node' ? `node:${e.id}:${e.node}` : `${e.k}:${e.id}`;
}

function cleanText(s: unknown): string {
  return typeof s === 'string' ? s.trim().slice(0, MAX_TEXT) : '';
}

/**
 * The entry for a search result the clinician opened, or null when it is not a kind this list holds
 * (categories, tricks, info pages, a pediatric answer card built from the typed numbers).
 */
export function entryFromResult(r: RecentSource, now: number): RecentAnswer | null {
  if (!r || typeof r.route !== 'string' || r.zone) return null;
  const title = cleanText(r.label);
  if (!title) return null;
  if (r.type === 'drug') {
    if (typeof r.drugId !== 'string' || !ID.test(r.drugId)) return null;
    const ind = cleanText(r.indication);
    return { k: 'drug', id: r.drugId, title, ...(ind ? { ind } : {}), at: now };
  }
  let m = NODE_ROUTE.exec(r.route);
  if (m) {
    if (VIRTUAL_DRUG_NODE.test(m[2])) return null;
    return { k: 'node', id: m[1], node: m[2], title, at: now };
  }
  m = TREE_ROUTE.exec(r.route);
  if (m) return { k: 'tree', id: m[1], title, at: now };
  m = CALC_ROUTE.exec(r.route);
  if (m) return { k: 'calc', id: m[1], title, at: now };
  return null;
}

/** One stored entry, or null when it does not have exactly the current shape. */
function cleanEntry(raw: unknown): RecentAnswer | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const o = raw as Record<string, unknown>;
  const k = o['k'];
  if (k !== 'tree' && k !== 'node' && k !== 'drug' && k !== 'calc') return null;
  if (typeof o['id'] !== 'string' || !ID.test(o['id'])) return null;
  if (typeof o['at'] !== 'number' || !Number.isFinite(o['at'])) return null;
  const title = cleanText(o['title']);
  if (!title) return null;
  const out: RecentAnswer = { k, id: o['id'], title, at: o['at'] };
  if (k === 'node') {
    if (typeof o['node'] !== 'string' || !ID.test(o['node'])) return null;
    out.node = o['node'];
  }
  if (k === 'drug') {
    const ind = cleanText(o['ind']);
    if (ind) out.ind = ind;
  }
  return out;
}

/**
 * Entries kept from an unknown stored value: current shape only, unexpired, newest first, one per card, at most
 * MAX_RECENT. Anything else (corrupt, old shape, wrong type) gives an empty list.
 */
export function normalizeRecent(raw: unknown, now: number): RecentAnswer[] {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return [];
  const o = raw as Record<string, unknown>;
  if (o['v'] !== 1 || !Array.isArray(o['items'])) return [];
  const seen = new Set<string>();
  const out: RecentAnswer[] = [];
  const items = (o['items'] as unknown[]).map(cleanEntry).filter((e): e is RecentAnswer => e !== null);
  items.sort((a, b) => b.at - a.at);
  for (const e of items) {
    if (now - e.at > RECENT_TTL_MS || e.at > now + 60_000) continue;
    const key = entryKey(e);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(e);
    if (out.length >= MAX_RECENT) break;
  }
  return out;
}

/** The list with `entry` first; the same card earlier in the list is replaced, not repeated. */
export function addRecent(list: RecentAnswer[], entry: RecentAnswer, now: number): RecentAnswer[] {
  const key = entryKey(entry);
  return normalizeRecent({ v: 1, items: [entry, ...list.filter(e => entryKey(e) !== key)] }, now);
}

// ---------------------------------------------------------------------------
// Storage
// ---------------------------------------------------------------------------

/**
 * Unexpired entries, newest first. Storage is cleaned on read: corrupt or old-shape storage is removed, and
 * expired or junk items are pruned from a list that is otherwise kept.
 */
export function getRecent(now: number): RecentAnswer[] {
  let text: string | null = null;
  try { text = localStorage.getItem(RECENT_ANSWERS_KEY); } catch { return []; }
  if (text === null) return [];
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { raw = undefined; }
  const list = normalizeRecent(raw, now);
  if (list.length === 0) storageRemove(RECENT_ANSWERS_KEY);
  else if (!raw || (raw as { items?: unknown[] }).items?.length !== list.length) storageSet(RECENT_ANSWERS_KEY, { v: 1, items: list });
  return list;
}

/** Remembers a search result the clinician opened. Returns the new list. */
export function recordRecent(r: RecentSource, now: number): RecentAnswer[] {
  const entry = entryFromResult(r, now);
  const list = getRecent(now);
  if (!entry) return list;
  const next = addRecent(list, entry, now);
  storageSet(RECENT_ANSWERS_KEY, { v: 1, items: next });
  return next;
}

/** Writes a list back after rows were found to point at something that no longer exists. */
export function saveRecent(list: RecentAnswer[], now: number): void {
  const next = normalizeRecent({ v: 1, items: list }, now);
  if (next.length === 0) storageRemove(RECENT_ANSWERS_KEY);
  else storageSet(RECENT_ANSWERS_KEY, { v: 1, items: next });
}

export function clearRecent(): void {
  storageRemove(RECENT_ANSWERS_KEY);
}

/** The route a row opens: the app's own search-landing route for a card, the consult, or the calculator. Drugs open a modal (no route). */
export function routeFor(e: RecentAnswer): string | null {
  switch (e.k) {
    case 'node': return `/tree/${e.id}/node/${e.node}`;
    case 'tree': return `/tree/${e.id}`;
    case 'calc': return `/calculator/${e.id}`;
    default: return null;
  }
}
