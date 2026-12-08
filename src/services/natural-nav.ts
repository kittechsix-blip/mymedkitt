// myMedKitt — Natural order of a consult (pure, no DOM).
// A card reached from Home search or a pasted link has no history behind it. These rules say where "Back"
// goes from such a card, and which card a section pill opens, using only the consult's own node graph.

import type { DecisionNode } from '../models/types.js';

/** Steps from the consult's first card to each reachable node (first card = 0). Unreachable nodes are absent. */
export function stepsFromEntry(nodes: readonly DecisionNode[], entryId: string): Map<string, number> {
  const byId = new Map(nodes.map(n => [n.id, n] as const));
  const depth = new Map<string, number>();
  if (!byId.has(entryId)) return depth;
  depth.set(entryId, 0);
  const queue = [entryId];
  for (let i = 0; i < queue.length; i++) {
    const id = queue[i];
    const n = byId.get(id)!;
    const next = [...(n.options ?? []).map(o => o.next), n.next].filter((x): x is string => !!x);
    for (const t of next) {
      if (byId.has(t) && !depth.has(t)) { depth.set(t, depth.get(id)! + 1); queue.push(t); }
    }
  }
  return depth;
}

function leadsTo(n: DecisionNode, id: string): boolean {
  return n.next === id || (n.options ?? []).some(o => o.next === id);
}

/**
 * The card before `nodeId` in the consult's natural order, or null for the first card.
 *   1. The card that leads here on the shortest path from the first card (ties: config order).
 *   2. A card nothing reachable leads to (an orphan or a loop-only card): any card that leads here.
 *   3. Otherwise the first card of the nearest earlier section.
 * `startIds` are first cards (the consult's own and the one this run started at): there is nothing before them.
 */
export function naturalPreviousId(nodes: readonly DecisionNode[], nodeId: string, entryId: string, startIds: readonly string[] = []): string | null {
  const node = nodes.find(n => n.id === nodeId);
  if (!node || nodeId === entryId || startIds.includes(nodeId)) return null;
  const depth = stepsFromEntry(nodes, entryId);
  const parents = nodes.filter(n => n.id !== nodeId && leadsTo(n, nodeId));
  const mine = depth.get(nodeId);
  if (mine !== undefined) {
    const p = parents.find(n => depth.get(n.id) === mine - 1);
    if (p) return p.id;
  }
  if (parents.length) return parents[0].id;
  const mod = typeof node.module === 'number' ? node.module : 0;
  const earlier = [...new Set(nodes.map(n => n.module).filter((m): m is number => typeof m === 'number' && m >= 1 && m < mod))].sort((a, b) => b - a);
  for (const m of earlier) {
    const id = sectionFirstId(nodes, m, entryId);
    if (id && id !== nodeId) return id;
  }
  return null;
}

/**
 * The first card of section `mod`: among its cards that no other card of the same section leads to (its doors),
 * the one nearest the consult's first card; config order breaks ties. Null when the section has no cards.
 */
export function sectionFirstId(nodes: readonly DecisionNode[], mod: number, entryId: string): string | null {
  const depth = stepsFromEntry(nodes, entryId);
  const all = nodes.filter(n => n.module === mod);
  if (!all.length) return null;
  // Cards the first card can reach decide the section's door; an orphan card never hides it.
  const inMod = all.some(n => depth.has(n.id)) ? all.filter(n => depth.has(n.id)) : all;
  const doors = inMod.filter(n => !inMod.some(o => o.id !== n.id && leadsTo(o, n.id)));
  const pool = doors.length ? doors : inMod;
  let best = pool[0];
  for (const n of pool) {
    const d = depth.get(n.id) ?? Infinity;
    if (d < (depth.get(best.id) ?? Infinity)) best = n;
  }
  return best.id;
}
