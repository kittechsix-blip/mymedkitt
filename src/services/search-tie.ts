// myMedKitt — "Which consult?" rule for Home search (pure, no DOM).
//
// Enter opens the top result. When the top two results are the SAME card title answered in two
// different consults, that pick is arbitrary, so Home shows a two-choice chooser instead of silently
// choosing. This module only decides WHETHER and WHAT to offer, from the list search() already
// returns. It never reorders, rescoring or filters results.
//
// A tie needs all of:
//   1. result 1 and result 2 are both in-consult cards (type node, route /tree/<id>/node/...)
//   2. from DIFFERENT consults (tree id differs)
//   3. the same key terms in their titles (text in brackets removed, lower-cased, stop words
//      removed, compared as a sorted set), so "Dabigatran Reversal" ties "Dabigatran (Pradaxa) Reversal"
//   4. the search's own scores within MAX_SCORE_GAP of each other (lower is better); a missing
//      score leaves rules 1 to 3 to decide
//   5. each consult has a name in the app's own data (the "In: <consult>" sublabel) and the two
//      names differ. No name, no honest label: no chooser, Enter opens the top hit as before.

import type { SearchResult } from './search-service.js';

/** Largest score difference that still counts as a tie (the search's own scale, lower is better). */
export const MAX_SCORE_GAP = 0.1;

const STOP = new Set(['a', 'an', 'and', 'the', 'of', 'in', 'on', 'for', 'to', 'with', 'or', 'by', 'at', 'is', 'vs', 'after', 'during']);

/** One choice in the chooser. `result` is the engine's own result, untouched. */
export interface TieChoice {
  result: SearchResult;
  /** The consult it lives in, from the result's own "In: <consult>" sublabel. */
  consult: string;
}

function treeOf(route: string | undefined): string | null {
  const m = /^\/tree\/([^/?#]+)\/node\//.exec(route ?? '');
  return m ? m[1] : null;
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

function consultOf(r: SearchResult): string {
  const m = /^In:\s*(\S.*)$/.exec(r.sublabel ?? '');
  return m ? m[1].trim() : '';
}

/** The two choices to offer, or null when Enter should open the top result as usual. */
export function findTie(results: readonly SearchResult[]): [TieChoice, TieChoice] | null {
  const a = results[0];
  const b = results[1];
  if (!a || !b || a.type !== 'node' || b.type !== 'node') return null;
  const ta = treeOf(a.route);
  const tb = treeOf(b.route);
  if (!ta || !tb || ta === tb) return null;
  const k = keyTerms(a.label);
  if (!k || k !== keyTerms(b.label)) return null;
  if (typeof a.score === 'number' && typeof b.score === 'number' && Math.abs(a.score - b.score) > MAX_SCORE_GAP) return null;
  const ca = consultOf(a);
  const cb = consultOf(b);
  if (!ca || !cb || ca.toLowerCase() === cb.toLowerCase()) return null;
  return [{ result: a, consult: ca }, { result: b, consult: cb }];
}
