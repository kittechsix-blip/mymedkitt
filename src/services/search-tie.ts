// myMedKitt — "Which consult?" rule for Home search (pure, no DOM).
//
// Enter opens the top result. When the top two results are the SAME card title in exactly two
// different consults, that pick is arbitrary, so Home shows a two-choice chooser instead of silently
// choosing. This module only decides WHETHER and WHAT to offer; it never reorders, rescores or
// filters the results search() returns.
//
// A tie needs all of:
//   1. result 1 and result 2 are both in-consult cards (type node, route /tree/<id>/node/<node>)
//   2. from DIFFERENT consults (tree id differs)
//   3. the same key terms in their titles (text in brackets removed, lower-cased, stop words
//      removed, compared as a sorted set), so "Dabigatran Reversal" ties "Dabigatran (Pradaxa) Reversal"
//   4. the search's own scores within MAX_SCORE_GAP of each other (a missing score leaves the rest to decide)
//   5. both consults have a real title in the app's own consult list (the one the consult header uses),
//      and the two titles differ
//   6. EXACTLY two distinct consults carry a card with those key terms anywhere in the node index
//      (not just in the capped result list). Three or more: "two consults" would be untrue
//   7. the two cards are not the same content: summary, body and recommendation (whitespace-normalised)
//      are not all equal. A card that cannot be found in the index fails this rule
//   8. the title is about something specific, not a section heading every consult has: at least one of its key
//      terms appears in the card titles of no consult but the two in the tie (MAX_TERM_CONSULTS = 2; "dabigatran": 2 consults, "contraindications": 14)
// Anything else: no chooser, Enter opens the top hit as before.

import type { SearchResult } from './search-service.js';

/** Largest score difference that still counts as a tie (the search's own scale). */
export const MAX_SCORE_GAP = 0.1;

/** A key term is specific when card titles of at most this many consults (the two in the tie) contain it. */
export const MAX_TERM_CONSULTS = 2;

const STOP = new Set(['a', 'an', 'and', 'the', 'of', 'in', 'on', 'for', 'to', 'with', 'or', 'by', 'at', 'is', 'vs', 'after', 'during']);

/** One card of the node index (the fields search already holds for every consult card). */
export interface NodeCard {
  treeId: string;
  id: string;
  title: string;
  summary?: string;
  body?: string;
  recommendation?: string;
}

/** What the rule needs from the app: the node index and the consult titles. */
export interface TieCatalog {
  cards: readonly NodeCard[];
  /** The consult's real title by tree id ('' or undefined when unknown). */
  titleOf(treeId: string): string | undefined;
}

/** One choice in the chooser. `result` is the engine's own result, untouched. */
export interface TieChoice {
  result: SearchResult;
  /** The consult's real title. */
  consult: string;
}

function routeParts(route: string | undefined): { tree: string; node: string } | null {
  const m = /^\/tree\/([^/?#]+)\/node\/([^/?#]+)/.exec(route ?? '');
  return m ? { tree: m[1], node: m[2] } : null;
}

/** Key terms of a title, as one comparable string. */
export function keyTerms(title: string | undefined): string {
  const words = String(title ?? '')
    .replace(/\([^)]*\)/g, ' ')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOP.has(w));
  return [...new Set(words)].sort().join(' ');
}

const norm = (s: string | undefined): string => String(s ?? '').replace(/\s+/g, ' ').trim();
const sameContent = (a: NodeCard, b: NodeCard): boolean =>
  norm(a.summary) === norm(b.summary) && norm(a.body) === norm(b.body) && norm(a.recommendation) === norm(b.recommendation);

interface Lookup { byKey: Map<string, Set<string>>; byTerm: Map<string, Set<string>>; byId: Map<string, NodeCard> }
const lookups = new WeakMap<readonly NodeCard[], Lookup>();
function lookupFor(cards: readonly NodeCard[]): Lookup {
  let l = lookups.get(cards);
  if (!l) {
    l = { byKey: new Map(), byTerm: new Map(), byId: new Map() };
    for (const c of cards) {
      const k = keyTerms(c.title);
      if (k) {
        (l.byKey.get(k) ?? l.byKey.set(k, new Set()).get(k)!).add(c.treeId);
        for (const w of k.split(' ')) (l.byTerm.get(w) ?? l.byTerm.set(w, new Set()).get(w)!).add(c.treeId);
      }
      l.byId.set(c.treeId + '/' + c.id, c);
    }
    lookups.set(cards, l);
  }
  return l;
}

/** The consult's real title, or '' when unknown or when it is just the tree id (or its lower-case spaced form). */
function realTitle(catalog: TieCatalog, tree: string): string {
  const t = (catalog.titleOf(tree) ?? '').trim();
  const low = t.toLowerCase();
  // a raw id: "hand-infections", or lower-case with spaces. A real title ("Bradycardic Arrest") is Title Case and stays.
  return low === tree.toLowerCase() || t === tree.toLowerCase().replace(/-/g, ' ') ? '' : t;
}

/** Build the lookup now (called in idle time once search is ready), so the first tie Enter does not pay for it. */
export function warmTie(cards: readonly NodeCard[]): void {
  lookupFor(cards);
}

/** The two choices to offer, or null when Enter should open the top result as usual. */
export function findTie(results: readonly SearchResult[], catalog: TieCatalog): [TieChoice, TieChoice] | null {
  const a = results[0];
  const b = results[1];
  if (!a || !b || a.type !== 'node' || b.type !== 'node') return null;
  const ra = routeParts(a.route);
  const rb = routeParts(b.route);
  if (!ra || !rb || ra.tree === rb.tree) return null;
  const k = keyTerms(a.label);
  if (!k || k !== keyTerms(b.label)) return null;
  if (typeof a.score === 'number' && typeof b.score === 'number' && Math.abs(a.score - b.score) > MAX_SCORE_GAP) return null;
  const ca = realTitle(catalog, ra.tree);
  const cb = realTitle(catalog, rb.tree);
  if (!ca || !cb || ca.toLowerCase() === cb.toLowerCase()) return null;
  const l = lookupFor(catalog.cards);
  const owners = l.byKey.get(k);
  if (!owners || owners.size !== 2 || !owners.has(ra.tree) || !owners.has(rb.tree)) return null;
  if (!k.split(' ').some((w) => (l.byTerm.get(w)?.size ?? Infinity) <= MAX_TERM_CONSULTS)) return null;
  const xa = l.byId.get(ra.tree + '/' + ra.node);
  const xb = l.byId.get(rb.tree + '/' + rb.node);
  if (!xa || !xb || sameContent(xa, xb)) return null;
  return [{ result: a, consult: ca }, { result: b, consult: cb }];
}

// ---- chooser state (pure): which choice is highlighted and what a key does ----

export interface ChooserState { choices: readonly TieChoice[]; sel: number }
export type ChooserAction = { kind: 'none' } | { kind: 'close' } | { kind: 'pick'; choice: TieChoice };

/** A fresh chooser: the engine's own top hit (index 0) is highlighted. */
export function openChooser(choices: readonly TieChoice[]): ChooserState {
  return { choices, sel: 0 };
}
export function moveChooser(s: ChooserState, delta: number): ChooserState {
  const n = s.choices.length;
  return { choices: s.choices, sel: (((s.sel + delta) % n) + n) % n };
}
/** What a key does. Enter picks the highlighted choice; arrows move; Escape closes; any other key is not handled. */
export function chooserKey(s: ChooserState, key: string): { state: ChooserState; action: ChooserAction; handled: boolean } {
  if (key === 'Enter') return { state: s, action: { kind: 'pick', choice: s.choices[s.sel] }, handled: true };
  if (key === 'Escape') return { state: s, action: { kind: 'close' }, handled: true };
  if (key === 'ArrowDown') return { state: moveChooser(s, 1), action: { kind: 'none' }, handled: true };
  if (key === 'ArrowUp') return { state: moveChooser(s, -1), action: { kind: 'none' }, handled: true };
  return { state: s, action: { kind: 'none' }, handled: false };
}
