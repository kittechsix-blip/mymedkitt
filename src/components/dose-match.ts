// Which dosing card a drug-window hint lands on, and whether the hint names that indication exactly.
// Pure so it can be tested. Selection is the app's own (whole-word first, loose as fallback); `exact` is true only when the
// raw hint equals the card's indication (case-insensitive, no dash-to-space rewrite), which is what Home search passes.

export interface IndicationPick { index: number; exact: boolean }

export function pickIndicationCard(indications: string[], rawHint: string): IndicationPick | null {
  const hint = rawHint.toLowerCase().replace(/-/g, ' ');
  // Whole-word matches win ("stemi" must not land on "acs / nstemi"); substring matching is the fallback.
  const esc = (w: string) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const words = hint.split(' ').filter(Boolean);
  const whole = (ind: string) => words.length > 0 && words.every(w => new RegExp(`(^|[^a-z0-9])${esc(w)}([^a-z0-9]|$)`).test(ind));
  const loose = (ind: string) => ind.includes(hint) || words.every(w => ind.includes(w));
  let index = indications.findIndex(whole);
  if (index < 0) index = indications.findIndex(loose);
  if (index < 0) return null;
  return { index, exact: indications[index] === rawHint.toLowerCase() };
}
