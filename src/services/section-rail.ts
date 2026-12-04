// myMedKitt — Section rail model (pure, no DOM).
// One slot per distinct section (module >= 1) of a consult, sorted by number.
// A slot is 'done' only if an answered card of that section is on the path; never derived from the number alone.

import type { DecisionNode } from '../models/types.js';

export type SectionRailState = 'now' | 'done' | 'todo';

export interface SectionRailSlot {
  mod: number;
  label: string;
  state: SectionRailState;
}

export interface SectionRail {
  slots: SectionRailSlot[];
}

/** answeredNodeIds: cards the clinician moved through on this path (not ones the app skipped on its own).
 *  Returns null when the current node's section has no slot (module 0 / missing / unknown node). */
export function buildSectionRail(
  nodes: readonly DecisionNode[],
  moduleLabels: readonly string[],
  currentNodeId: string,
  answeredNodeIds: readonly string[],
): SectionRail | null {
  const modOf = new Map<string, number>();
  const mods = new Set<number>();
  for (const node of nodes) {
    if (typeof node.module === 'number') {
      modOf.set(node.id, node.module);
      if (node.module >= 1) mods.add(node.module);
    }
  }
  const nowMod = modOf.get(currentNodeId);
  if (nowMod === undefined || !mods.has(nowMod)) return null;
  const done = new Set<number>();
  for (const id of answeredNodeIds) {
    const m = modOf.get(id);
    if (m !== undefined && m >= 1) done.add(m);
  }
  const sorted = [...mods].sort((a, b) => a - b);
  // Names only when the label list is numbered like the sections (label i = section i+1). A list with a leading
  // module-0 or blank entry would put each section's neighbour's name on it, so those rails show numbers only.
  const aligned = moduleLabels.length === sorted[sorted.length - 1];
  const slots = sorted.map((mod): SectionRailSlot => ({
    mod,
    label: aligned ? (moduleLabels[mod - 1] ?? '') : '',
    state: mod === nowMod ? 'now' : done.has(mod) ? 'done' : 'todo',
  }));
  return { slots };
}
