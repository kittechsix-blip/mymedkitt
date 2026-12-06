// Sectioned result sheet (k10): on obsidian formula calculators built only from select/toggle fields,
// a result description made of "<strong>Label:</strong> value" paragraphs is drawn as a labelled sheet.
// Presentation only: adds classes, never text, nodes or reordering.

const MIN_LABELED = 2;

function labelOf(p: Element): HTMLElement | null {
  const first = p.firstChild;
  if (!first || first.nodeType !== 1) return null;
  const el = first as HTMLElement;
  return el.tagName === 'STRONG' && (el.textContent ?? '').trimEnd().endsWith(':') ? el : null;
}

/** Marks `risk` as a result sheet when the form has no number field and >=2 paragraphs start with a "Label:" strong. Returns whether it did. */
export function markResultSheet(risk: HTMLElement, fields: ReadonlyArray<{ type: string }>): boolean {
  risk.classList.remove('result-sheet');
  if (!fields.length || !fields.every(f => f.type === 'select' || f.type === 'toggle')) return false;
  const kids = Array.from(risk.children);
  if (!kids.length || !kids.every(k => k.tagName === 'P')) return false;
  const labeled = kids.filter(k => labelOf(k));
  if (labeled.length < MIN_LABELED) return false;
  risk.classList.add('result-sheet');
  for (const p of labeled) {
    p.classList.add('result-sheet__field');
    if (p.childNodes.length === 1) p.classList.add('result-sheet__heading');
  }
  return true;
}
