// myMedKitt — the consult Search field's second group.
// Typed query (2+ chars): the app's own search rows ("Everywhere in myMedKitt", same call and cut as Home) go below
// this consult's own rows. Field open and empty: Recent and Most used consults. Builder only; consult-flow.ts owns state.
// PRIVACY: the query is read from the field when painting and is never stored or logged here.

import { search, getSearchState, onSearchStateChange } from '../services/search-service.js';
import type { SearchResult } from '../services/search-service.js';
import { kindPlate } from './search-kind.js';
import { createIcon } from './tool-icons.js';

const RECENTS_KEY = 'mymedkitt_recents';
const COUNTS_KEY = 'mymedkitt_open_counts';
const LIST_MAX = 5;
const HERE_HEAD = 'consult-search__group--here';
const BLOCK = 'consult-search__everywhere';

const STATUS_LOADING = 'Search is still loading. These results are partial.';
const STATUS_LIMITED = 'Search is limited: the full index could not be loaded. Tap a result to open it.';

export type PickHandler = (r: SearchResult) => void;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/** One Home-look row. Enter or Space = click. */
function buildRow(r: SearchResult, onPick: PickHandler): HTMLElement {
  const li = el('li', 'dashboard-hero-search__result');
  li.setAttribute('role', 'option');
  li.tabIndex = 0;

  const badge = el('span', `dashboard-hero-search__badge dashboard-hero-search__badge--${r.type}`);
  const plate = kindPlate(r.type);
  badge.appendChild(createIcon(plate.icon, 'plate-icon dashboard-hero-search__kind-icon'));
  if (plate.word) badge.appendChild(el('span', 'dashboard-hero-search__kind-word', plate.word));

  const wrap = el('span', 'dashboard-hero-search__label-wrap');
  const label = el('span', 'dashboard-hero-search__label', r.label);
  wrap.appendChild(label);
  if (r.sublabel) wrap.appendChild(el('span', 'dashboard-hero-search__sublabel', r.sublabel));
  if (r.preview) wrap.appendChild(el('span', 'dashboard-hero-search__preview', r.preview));
  li.append(badge, wrap);

  if (r.zone) { // pediatric numbers card: the app's own zone colours; let the answer wrap
    const z = r.zone;
    li.style.background = z.bgHex;
    li.style.color = z.textHex;
    li.style.borderLeft = '8px solid rgba(0,0,0,0.45)';
    wrap.querySelectorAll<HTMLElement>('span').forEach(sp => {
      sp.style.color = z.textHex;
      sp.style.whiteSpace = 'normal';
      sp.style.overflow = 'visible';
      sp.style.textOverflow = 'clip';
      sp.style.webkitLineClamp = 'unset';
    });
    label.style.fontWeight = '800';
  }

  li.addEventListener('click', () => onPick(r));
  li.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); onPick(r); }
  });
  return li;
}

function buildList(rows: SearchResult[], onPick: PickHandler, name: string): HTMLElement {
  const ul = el('ul', 'consult-search__everywhere-list');
  ul.setAttribute('role', 'listbox');
  ul.setAttribute('aria-label', name);
  for (const r of rows) ul.appendChild(buildRow(r, onPick));
  return ul;
}

/** Remove everything this module added to the results box. */
function clearOurs(results: HTMLElement): void {
  results.querySelectorAll(`:scope > .${BLOCK}, :scope > .${HERE_HEAD}`).forEach(n => n.remove());
}

/**
 * Paint "Everywhere in myMedKitt" under today's own rows (already drawn). Safe to call again: it repaints.
 * Nothing is added when the app-wide search finds nothing.
 */
export function renderEverywhereGroup(results: HTMLElement, query: string, onPick: PickHandler): void {
  clearOurs(results);
  const q = query.trim();
  if (q.length < 2) return;
  const rows = search(q).slice(0, 12); // the same call and the same cut as the Home search
  if (!rows.length) return;
  const hasOwn = results.children.length > 0;
  if (hasOwn) results.insertBefore(el('p', `consult-search__group ${HERE_HEAD}`, 'In this consult'), results.firstChild);

  const block = el('div', BLOCK);
  block.appendChild(el('p', 'consult-search__group', 'Everywhere in myMedKitt'));
  const st = getSearchState();
  if (st === 'loading' || st === 'limited') {
    block.appendChild(el('p', 'consult-search__status', st === 'loading' ? STATUS_LOADING : STATUS_LIMITED));
  }
  block.appendChild(buildList(rows, onPick, 'Everywhere in myMedKitt'));
  block.appendChild(el('p', 'consult-search__foot', 'Exit or Back brings you back to this step.'));
  results.style.display = 'block';
  results.appendChild(block);
}

interface Used { id: string; title: string; n: number }

function readJson(key: string): unknown {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; }
}

/** Recent and Most used consults for this device. Read-only, tolerant of bad JSON. */
export function readUsage(exclude: readonly (string | null)[]): { recent: { id: string; title: string }[]; used: Used[] } {
  let recent: { id: string; title: string; t: number }[] = [];
  const rec = readJson(RECENTS_KEY);
  if (Array.isArray(rec)) {
    recent = rec
      .filter((e): e is { id: string; title: string; timestamp?: number } => !!e && typeof e.id === 'string' && typeof e.title === 'string')
      .map(e => ({ id: e.id, title: e.title, t: typeof e.timestamp === 'number' ? e.timestamp : 0 }))
      .sort((a, b) => b.t - a.t);
  }
  const used: (Used & { last: number })[] = [];
  const cnt = readJson(COUNTS_KEY);
  if (cnt && typeof cnt === 'object' && !Array.isArray(cnt)) {
    for (const [id, c] of Object.entries(cnt as Record<string, { n?: unknown; title?: unknown; last?: unknown }>)) {
      if (c && typeof c.n === 'number' && c.n >= 1 && typeof c.title === 'string') {
        used.push({ id, title: c.title, n: c.n, last: typeof c.last === 'number' ? c.last : 0 });
      }
    }
    used.sort((a, b) => b.n - a.n || b.last - a.last);
  }
  const recentShown = recent.filter(e => !exclude.includes(e.id)).slice(0, LIST_MAX);
  const seen = new Set(recentShown.map(e => e.id));
  const usedShown = used.filter(e => !exclude.includes(e.id) && !seen.has(e.id)).slice(0, LIST_MAX);
  return { recent: recentShown.map(({ id, title }) => ({ id, title })), used: usedShown.map(({ id, title, n }) => ({ id, title, n })) };
}

/** Field open with fewer than 2 characters: Recent and Most used. Nothing to list: the box stays hidden. */
/** `exclude`: the consult on screen, and the one its way back goes to (reached by Exit or the Back chip, never a second copy). */
export function renderUsageGroups(results: HTMLElement, exclude: readonly (string | null)[], onPick: PickHandler): void {
  clearOurs(results);
  const { recent, used } = readUsage(exclude);
  if (!recent.length && !used.length) return;
  const block = el('div', BLOCK);
  const section = (title: string, rows: SearchResult[]): void => {
    if (!rows.length) return;
    block.appendChild(el('p', 'consult-search__group', title));
    block.appendChild(buildList(rows, onPick, title));
  };
  const asRow = (id: string, title: string, sublabel: string): SearchResult => ({ type: 'consult', label: title, sublabel, route: `/tree/${id}` });
  section('Recent', recent.map(e => asRow(e.id, e.title, '')));
  section('Most used', used.map(e => asRow(e.id, e.title, `Opened ${e.n} ${e.n === 1 ? 'time' : 'times'}`)));
  results.style.display = 'block';
  results.appendChild(block);
}

// One subscription at a time: replaced when the consult screen re-renders, dropped when it is left.
let stopWatching: (() => void) | null = null;

export function unwatchSearchState(): void {
  stopWatching?.();
  stopWatching = null;
}

/** Repaint the second group when the search index changes state while the field is open. */
export function watchSearchState(results: HTMLElement, isOpen: () => boolean, getQuery: () => string, onPick: PickHandler): void {
  unwatchSearchState();
  const off = onSearchStateChange(() => {
    if (!results.isConnected) { unwatchSearchState(); return; }
    if (!isOpen() || getQuery().trim().length < 2) return;
    const own = Array.from(results.children).some(n => !n.matches(`.${BLOCK}, .${HERE_HEAD}`));
    if (own) renderEverywhereGroup(results, getQuery(), onPick); // before today's rows land, the next typed repaint draws it
  });
  stopWatching = off;
}
