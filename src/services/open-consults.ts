// myMedKitt — Open consults
// Several consult positions kept at once (one "slot" each), so an interrupted clinician can
// return to exactly where they were. Pure module: no DOM, storage only through storage.ts,
// and every clock reading comes in through a `now` argument so tests control time.
// Holds navigation state and verbatim display snapshots only: no patient identifiers, no labels.

import type { TreeSession } from '../models/types.js';
import type { FactMap } from './consult-facts.js';
import { storageGet, storageSet, storageRemove } from './storage.js';

export const OPEN_CONSULTS_KEY = 'mymedkitt_open_consults';
/** The pre-slots single saved position. Read once, for migration, then removed. */
const LEGACY_SESSION_KEY = 'em-tree-session';

/** One-shot sessionStorage flags (consumed when read), passed the way medkitt-tree-entry is. */
export const OPEN_FROM_HOME_KEY = 'medkitt-open-from-home'; // value: the slot id tapped on Home
export const OPEN_CAP_MESSAGE_KEY = 'medkitt-open-cap-message';
export const OPEN_CAP_MESSAGE = 'Six consults are open. Close one first.';

export const MAX_OPEN = 6;
export const STALE_MS = 12 * 60 * 60 * 1000;
export const EXPIRE_MS = 24 * 60 * 60 * 1000;

/** Fixed order; the first unused one is assigned. None is red or green (the app reserves those). */
export const SLOT_COLOURS: ReadonlyArray<{ name: string; hex: string }> = [
  { name: 'Blue', hex: '#2563EB' },
  { name: 'Purple', hex: '#7C3AED' },
  { name: 'Gold', hex: '#CA8A04' },
  { name: 'Cyan', hex: '#0891B2' },
  { name: 'Slate', hex: '#475569' },
  { name: 'Magenta', hex: '#C026D3' },
];

/** Display snapshots, copied verbatim from the tree data by the caller at save time. */
export interface OpenConsultDisplay {
  title: string;
  /** Title of the current node. */
  waitingOn: string;
  /** Title of the most recent answered question, and the option label / entered value chosen. */
  lastQuestion: string | null;
  lastAnswer: string | null;
}

export interface OpenConsult extends OpenConsultDisplay {
  id: string;
  /** Index into SLOT_COLOURS. */
  colour: number;
  touchedAt: number;
  /** session.startedAt is the start time. */
  session: TreeSession;
  /** The node the consult started at. A slot is empty only while it still sits here with no history or answers. '' until the first save. */
  startNodeId: string;
  /** Set on a slot migrated from the legacy single session; the first screen to open that consult without a named slot takes it. */
  legacy?: boolean;
  /** Numbers typed on Home and carried into this consult (services/consult-facts.ts reads and sanitizes it). Absent when none. Close and expiry drop it with the slot. */
  facts?: FactMap;
}

interface OpenState {
  v: 1;
  slots: OpenConsult[];
  /** Ids closed on purpose, so a late save from another tab cannot bring one back. Newest last, capped. */
  closed: string[];
}

const MAX_CLOSED = 50;

export function colourName(slot: Pick<OpenConsult, 'colour'>): string {
  return (SLOT_COLOURS[slot.colour] ?? SLOT_COLOURS[0]).name;
}

export function colourHex(slot: Pick<OpenConsult, 'colour'>): string {
  return (SLOT_COLOURS[slot.colour] ?? SLOT_COLOURS[0]).hex;
}

const SLOT_INK_DARK = '#1E0803';

/** UI only: the ink for text on a slot colour, white or near-black, whichever has more WCAG contrast. A bad hex gets white. */
export function slotInk(hex: string): string {
  const lum = (h: string): number | null => {
    const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h || '');
    if (!m) return null;
    const lin = (c: string): number => { const v = parseInt(c, 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * lin(m[1]) + 0.7152 * lin(m[2]) + 0.0722 * lin(m[3]);
  };
  const L = lum(hex);
  if (L === null) return '#FFFFFF';
  const dark = lum(SLOT_INK_DARK) as number;
  return 1.05 / (L + 0.05) >= (L + 0.05) / (dark + 0.05) ? '#FFFFFF' : SLOT_INK_DARK;
}

/** A slot is empty when it has no history, no answers and is still on the node it started at (a jump makes it non-empty). */
export function isEmptySlot(slot: OpenConsult): boolean {
  return (
    slot.session.history.length === 0 &&
    Object.keys(slot.session.answers).length === 0 &&
    slot.session.currentNodeId === slot.startNodeId
  );
}

export function isStale(slot: OpenConsult, now: number): boolean {
  return now - slot.touchedAt > STALE_MS;
}

/** `less than 1 min`, `N min`, `N h`, `N h M min`. */
export function formatAge(ms: number): string {
  const mins = Math.floor(Math.max(0, ms) / 60000);
  if (mins < 1) return 'less than 1 min';
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}

// ---------------------------------------------------------------------------
// Storage
// ---------------------------------------------------------------------------

function validSession(s: unknown): s is TreeSession {
  if (!s || typeof s !== 'object') return false;
  const o = s as Record<string, unknown>;
  return (
    typeof o['treeId'] === 'string' && o['treeId'] !== '' &&
    typeof o['currentNodeId'] === 'string' &&
    Array.isArray(o['history']) &&
    !!o['answers'] && typeof o['answers'] === 'object' && !Array.isArray(o['answers']) &&
    typeof o['startedAt'] === 'number'
  );
}

function cleanSlot(raw: unknown): OpenConsult | null {
  if (!raw || typeof raw !== 'object') return null;
  const o = raw as Record<string, unknown>;
  if (typeof o['id'] !== 'string' || o['id'] === '') return null;
  if (typeof o['colour'] !== 'number' || !Number.isInteger(o['colour']) || o['colour'] < 0 || o['colour'] >= SLOT_COLOURS.length) return null;
  if (typeof o['touchedAt'] !== 'number') return null;
  if (!validSession(o['session'])) return null;
  const str = (v: unknown): string => (typeof v === 'string' ? v : '');
  const strOrNull = (v: unknown): string | null => (typeof v === 'string' ? v : null);
  return {
    id: o['id'],
    colour: o['colour'],
    touchedAt: o['touchedAt'],
    session: o['session'],
    startNodeId: str(o['startNodeId']),
    ...(o['legacy'] === true ? { legacy: true } : {}),
    ...(o['facts'] && typeof o['facts'] === 'object' && !Array.isArray(o['facts']) ? { facts: o['facts'] as FactMap } : {}),
    title: str(o['title']),
    waitingOn: str(o['waitingOn']),
    lastQuestion: strOrNull(o['lastQuestion']),
    lastAnswer: strOrNull(o['lastAnswer']),
  };
}

function write(state: OpenState): void {
  storageSet(OPEN_CONSULTS_KEY, state);
}

function startNodeOf(session: TreeSession): string {
  return session.history[0] ?? session.currentNodeId;
}

/** Loads state, migrating the legacy key once. Expired slots are dropped only when `expire` is set (listing); a slot a screen holds is never expired by a save. */
function read(now: number, expire = false): OpenState {
  const raw = storageGet<unknown>(OPEN_CONSULTS_KEY, undefined);
  let state: OpenState = { v: 1, slots: [], closed: [] };
  let dirty = false;

  if (raw === undefined || raw === null) {
    // Absent (or unreadable): one-time migration of the legacy single session.
    const legacy = storageGet<unknown>(LEGACY_SESSION_KEY, null);
    if (legacy !== null) {
      if (validSession(legacy)) {
        state.slots.push({
          id: `m${now.toString(36)}`,
          colour: 0,
          touchedAt: now,
          session: legacy,
          startNodeId: startNodeOf(legacy),
          legacy: true,
          title: '',
          waitingOn: '',
          lastQuestion: null,
          lastAnswer: null,
        });
        dirty = true;
      }
      storageRemove(LEGACY_SESSION_KEY);
    }
  } else if (typeof raw === 'object' && (raw as Record<string, unknown>)['v'] === 1 && Array.isArray((raw as Record<string, unknown>)['slots'])) {
    const r = raw as Record<string, unknown>;
    const seen = new Set<string>();
    for (const s of r['slots'] as unknown[]) {
      const c = cleanSlot(s);
      if (c && !seen.has(c.id)) { seen.add(c.id); state.slots.push(c); }
    }
    if (Array.isArray(r['closed'])) state.closed = (r['closed'] as unknown[]).filter((x): x is string => typeof x === 'string');
    if (state.slots.length !== (r['slots'] as unknown[]).length) dirty = true;
  }

  if (expire) {
    const kept = state.slots.filter(s => now - s.touchedAt <= EXPIRE_MS);
    if (kept.length !== state.slots.length) { state.slots = kept; dirty = true; }
  }
  if (dirty) write(state);
  return state;
}

function positionSigOf(s: TreeSession): string {
  return JSON.stringify([s.currentNodeId, s.history, s.answers]);
}

/** Signature of where a session is and what it holds; changes whenever the position or an answer changes. */
export function positionSig(s: TreeSession): string {
  return positionSigOf(s);
}

/** A colour no slot uses; failing that, one no answered consult uses (unanswered ones left by a killed app may hold the rest). */
function firstUnusedColour(state: OpenState): number {
  for (const slots of [state.slots, state.slots.filter(s => !isEmptySlot(s))]) {
    const used = new Set(slots.map(s => s.colour));
    for (let i = 0; i < SLOT_COLOURS.length; i++) if (!used.has(i)) return i;
  }
  return state.slots.length % SLOT_COLOURS.length;
}

export function newSlotId(now: number): string {
  return `c${now.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

/** Colour for a slot created by a save (the two-tabs race can make a seventh): one no non-empty slot uses, else the oldest slot's. */
function upsertColour(state: OpenState): number {
  const live = state.slots.filter(s => !isEmptySlot(s));
  const used = new Set(live.map(s => s.colour));
  for (let i = 0; i < SLOT_COLOURS.length; i++) if (!used.has(i)) return i;
  const oldest = [...live].sort((a, b) => a.touchedAt - b.touchedAt)[0];
  return oldest ? oldest.colour : 0;
}

function blankSlot(id: string, treeId: string, colour: number, now: number): OpenConsult {
  return {
    id,
    colour,
    touchedAt: now,
    session: { treeId, currentNodeId: '', history: [], answers: {}, startedAt: now },
    startNodeId: '',
    title: '',
    waitingOn: '',
    lastQuestion: null,
    lastAnswer: null,
  };
}

// ---------------------------------------------------------------------------
// API. A consult screen holds its own slot id; nothing here is "the active slot".
// ---------------------------------------------------------------------------

/**
 * Non-empty, unexpired slots: fresh first by touchedAt (newest first), then stale ones. Expired and empty slots are
 * removed from storage, except `keepId`: the slot the calling screen holds (it is empty until the first answer), and an empty
 * slot with typed numbers: another tab may be showing it. That one is never listed or counted, and goes when its screen is left or at 24 h.
 */
export function listOpen(now: number, keepId: string | null = null): OpenConsult[] {
  const state = read(now, true);
  const keep = state.slots.filter(s => !isEmptySlot(s) || s.id === keepId || (!!s.facts && Object.keys(s.facts).length > 0));
  const live = keep.filter(s => !isEmptySlot(s));
  if (keep.length !== state.slots.length) { state.slots = keep; write(state); }
  const byNewest = (a: OpenConsult, b: OpenConsult): number => b.touchedAt - a.touchedAt;
  const fresh = live.filter(s => !isStale(s, now)).sort(byNewest);
  const stale = live.filter(s => isStale(s, now)).sort(byNewest);
  return [...fresh, ...stale];
}

export function getSlot(id: string, now: number): OpenConsult | null {
  return read(now).slots.find(s => s.id === id) ?? null;
}

/** A new empty slot for a consult, or null when MAX_OPEN non-empty slots already exist. */
export function createSlot(treeId: string, now: number): OpenConsult | null {
  const state = read(now);
  if (state.slots.filter(s => !isEmptySlot(s)).length >= MAX_OPEN) return null;
  const slot = blankSlot(newSlotId(now), treeId, firstUnusedColour(state), now);
  state.slots.push(slot);
  write(state);
  return slot;
}

/**
 * Writes the session + display snapshot into slot `id`. Refuses (false) when the stored slot is for a different
 * consult, or when the slot was closed on purpose. A slot that is simply missing (expired, discarded) is re-created
 * under the same id so answers are never dropped. touchedAt moves only if position or answers changed.
 */
export function saveSlot(id: string, session: TreeSession, display: OpenConsultDisplay, now: number): boolean {
  const state = read(now);
  let slot = state.slots.find(s => s.id === id);
  if (!slot) {
    if (state.closed.includes(id)) return false;
    slot = blankSlot(id, session.treeId, upsertColour(state), now);
    state.slots.push(slot);
  } else if (slot.session.treeId !== session.treeId) {
    return false;
  }
  const changed = positionSigOf(session) !== positionSigOf(slot.session);
  if (slot.startNodeId === '') slot.startNodeId = startNodeOf(session);
  slot.session = JSON.parse(JSON.stringify(session)) as TreeSession;
  slot.title = display.title;
  slot.waitingOn = display.waitingOn;
  slot.lastQuestion = display.lastQuestion;
  slot.lastAnswer = display.lastAnswer;
  if (changed) slot.touchedAt = now;
  write(state);
  return true;
}

/** True when the slot was closed on purpose (on any screen), so a screen still showing it can say so. */
export function isClosed(id: string, now: number): boolean {
  return read(now).closed.includes(id);
}

/** A consult opened at a landing node (search result, deep link) and not yet answered starts there: read-and-leave stays empty. */
export function rebaseStart(id: string, now: number): void {
  const state = read(now);
  const slot = state.slots.find(s => s.id === id);
  if (!slot || slot.session.history.length > 0 || Object.keys(slot.session.answers).length > 0) return;
  if (slot.startNodeId === slot.session.currentNodeId) return;
  slot.startNodeId = slot.session.currentNodeId;
  write(state);
}

/** Closes a slot on purpose; its id cannot be revived by a late save from another tab. */
export function closeSlot(id: string, now: number): void {
  const state = read(now);
  state.slots = state.slots.filter(s => s.id !== id);
  if (!state.closed.includes(id)) state.closed.push(id);
  if (state.closed.length > MAX_CLOSED) state.closed = state.closed.slice(-MAX_CLOSED);
  write(state);
}

/** A screen stops holding a slot: an empty one is discarded (not "closed": a late save may re-create it). */
export function releaseSlot(id: string, now: number): void {
  const state = read(now);
  const slot = state.slots.find(s => s.id === id);
  if (slot && isEmptySlot(slot)) {
    state.slots = state.slots.filter(s => s.id !== id);
    write(state);
  }
}

/** Another non-empty slot for the same consult, newest first. `exceptId` may be null. */
export function findOtherFor(treeId: string, exceptId: string | null, now: number): OpenConsult | null {
  const others = read(now).slots
    .filter(s => s.id !== exceptId && s.session.treeId === treeId && !isEmptySlot(s))
    .sort((a, b) => b.touchedAt - a.touchedAt);
  return others[0] ?? null;
}

/** The migrated legacy slot for this consult, if it has not been taken yet. */
export function findLegacy(treeId: string, now: number): OpenConsult | null {
  return read(now).slots.find(s => s.legacy === true && s.session.treeId === treeId) ?? null;
}

export function clearLegacy(id: string, now: number): void {
  const state = read(now);
  const slot = state.slots.find(s => s.id === id);
  if (slot && slot.legacy) { delete slot.legacy; write(state); }
}

// ---------------------------------------------------------------------------
// Typed facts (services/fact-adoption.ts). The facts field rides on the slot, so close and expiry clear it.
// ---------------------------------------------------------------------------

/** Every slot id in storage, empty ones included, with its raw facts. Read-only: nothing is pruned (listOpen would drop empty slots). */
export function readSlotFacts(now: number): Array<{ id: string; facts?: FactMap }> {
  return read(now).slots.map(s => (s.facts ? { id: s.id, facts: s.facts } : { id: s.id }));
}

/** Writes the facts field of the listed slots (absent or empty = remove it) and nothing else; a slot that is gone is skipped. */
export function saveSlotFacts(slots: Array<{ id: string; facts?: FactMap }>, now: number): void {
  const state = read(now);
  let dirty = false;
  for (const given of slots) {
    const slot = state.slots.find(s => s.id === given.id);
    if (!slot) continue;
    const has = !!given.facts && Object.keys(given.facts).length > 0;
    if (has) { slot.facts = given.facts; dirty = true; }
    else if (slot.facts) { delete slot.facts; dirty = true; }
  }
  if (dirty) write(state);
}
