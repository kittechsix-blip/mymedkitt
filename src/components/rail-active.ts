// Which rail tool is "the one for the card you are on": a jump tool whose target is the open node.
// Pure, no DOM. Other actions (overlay, calculator, ...) are never marked.
import type { ToolbarItem } from '../data/toolbar-configs.js';

export function isToolForCard(item: Pick<ToolbarItem, 'action' | 'target'>, nodeId: string | null | undefined): boolean {
  return item.action === 'jump' && !!nodeId && item.target === nodeId;
}

/** What a tool page is, as one comparable string: 'info:<page>', 'calculator:<id>', 'infographic:<id>'. */
export function toolPageKey(item: Pick<ToolbarItem, 'action' | 'target'>): string | null {
  if (item.action === 'overlay' && item.target) return `info:${item.target}`;
  if (item.action === 'calculator' && item.target) return `calculator:${item.target}`;
  if (item.action === 'infographic' && item.target) return `infographic:${item.target}`;
  return null;
}

/** The calculator id in a location hash ('#/calculator/<id>?q=..'), or null. */
export function calculatorIdFromHash(hash: string): string | null {
  const m = /^#\/calculator\/([^?]+)/.exec(hash);
  return m ? decodeURIComponent(m[1]) : null;
}

/** The page that is open over the consult now. The topmost wins: reference page, then infographic, then calculator. */
export function currentToolPage(infoId: string | null, infographicTarget: string | null, hash: string): string | null {
  if (infoId) return `info:${infoId}`;
  if (infographicTarget) return `infographic:${infographicTarget}`;
  const calc = calculatorIdFromHash(hash);
  return calc ? `calculator:${calc}` : null;
}
