// myMedKitt — Pathway outline model (pure, no DOM).
// Every node of a consult in config order, grouped by the consult's own module labels.

import type { DecisionNode } from '../models/types.js';

export interface OutlineItem {
  id: string;
  kind: 'question' | 'result' | 'info';
  title: string;
  summary: string | null;
  safety: 'critical' | 'warning' | null;
}

export interface OutlineSection {
  module: number;
  label: string | null;
  items: OutlineItem[];
}

export function buildOutline(nodes: readonly DecisionNode[], moduleLabels: readonly string[]): OutlineSection[] {
  const sections: OutlineSection[] = [];
  let current: OutlineSection | null = null;
  for (const node of nodes) {
    const module = node.module ?? 0;
    if (!current || current.module !== module) {
      current = { module, label: moduleLabels[module - 1] ?? null, items: [] };
      sections.push(current);
    }
    current.items.push({
      id: node.id,
      kind: node.type === 'question' ? 'question' : node.type === 'result' ? 'result' : 'info',
      title: node.title || node.id,
      summary: node.summary || null,
      safety: node.safetyLevel === 'critical' || node.safetyLevel === 'warning' ? node.safetyLevel : null,
    });
  }
  return sections;
}
