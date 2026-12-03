// Which rail tool is "the one for the card you are on": a jump tool whose target is the open node.
// Pure, no DOM. Other actions (overlay, calculator, ...) are never marked.
import type { ToolbarItem } from '../data/toolbar-configs.js';

export function isToolForCard(item: Pick<ToolbarItem, 'action' | 'target'>, nodeId: string | null | undefined): boolean {
  return item.action === 'jump' && !!nodeId && item.target === nodeId;
}
