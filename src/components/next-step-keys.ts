// Next-step keys: a calculator result that names a step existing in the app gets a raised key under the result card.
// Reads only the result text on screen, through a hand-checked phrase map. No fuzzy matching. The result text is never touched.
// No imports on purpose: node unit tests import this file directly.

export type NextStepKind = 'calculator' | 'tree';
export interface MapEntry { phrase: RegExp; calcs: string[]; targets: Array<[NextStepKind, string]>; expectBlocked?: boolean }
export interface NextStepKey { kind: NextStepKind; id: string; sentence: string; phrase: string }
export interface BlockedKey { sentence: string; phrase: string; targets: Array<[NextStepKind, string]>; why: 'label' | 'sentence' }
export type NextStepTarget = { title: string; subtitle: string } | null;

// Every entry: the phrase as the result text writes it, the calculators whose result it was read in (a phrase only counts
// there), and the target id in the app's own calculator registry ('calculator') or consult registry ('tree').
export const MAP: MapEntry[] = [
  // PE work-up: the D-dimer step is the age-adjusted D-dimer calculator ("PE rule-out cutoff for age >50")
  { phrase: /Proceed to D-dimer/i, calcs: ['wells-pe', 'perc-rule', 'revised-geneva'], targets: [['calculator', 'age-adjusted-ddimer']] },
  { phrase: /PERC first/i, calcs: ['wells-pe'], targets: [['calculator', 'perc-rule']] },
  { phrase: /Crashing PE Resus Checklist/i, calcs: ['alteplase-pe-dosing'], targets: [['calculator', 'pe-resus-checklist']] },
  // hypothermia
  { phrase: /Calculate HOPE score/i, calcs: ['hypo-resus-criteria', 'hypo-swiss-stage'], targets: [['calculator', 'hypo-hope-score']] },
  // headache
  { phrase: /run Migraine Criteria/i, calcs: ['cluster-criteria', 'tension-criteria'], targets: [['calculator', 'migraine-criteria']] },
  { phrase: /run Tension Criteria/i, calcs: ['cluster-criteria'], targets: [['calculator', 'tension-criteria']], expectBlocked: true },
  { phrase: /run Cluster Criteria/i, calcs: ['tension-criteria'], targets: [['calculator', 'cluster-criteria']], expectBlocked: true },
  { phrase: /Run Migraine Criteria \+ Cluster Criteria/i, calcs: ['tension-criteria'], targets: [['calculator', 'migraine-criteria'], ['calculator', 'cluster-criteria']] },
  { phrase: /Run Cluster vs Migraine vs Tension Differentiator/i, calcs: ['cluster-criteria', 'tension-criteria'], targets: [['calculator', 'cluster-migraine-tension-differentiator']] },
  { phrase: /Run ICHD-3 Migraine Criteria/i, calcs: ['cluster-migraine-tension-differentiator'], targets: [['calculator', 'migraine-criteria']] },
  { phrase: /Ottawa SAH Rule \+ workup/i, calcs: ['cluster-migraine-tension-differentiator'], targets: [['calculator', 'ottawa-sah']], expectBlocked: true },
  // read in real result text but guarded ("Triptan only if no CV CI (see Triptan Eligibility)"): must stay without a key
  { phrase: /see Triptan Eligibility/i, calcs: ['cluster-migraine-tension-differentiator'], targets: [['calculator', 'triptan-eligibility']], expectBlocked: true },
  // others, each phrase read in the one calculator named
  { phrase: /Colchicine Dosing calculator/i, calcs: ['pericarditis-nsaid-dose'], targets: [['calculator', 'colchicine-dosing']] },
  { phrase: /Proceed to PCL-5/i, calcs: ['pc-ptsd-5'], targets: [['calculator', 'pcl-5']] },
  { phrase: /calculate SCORTEN/i, calcs: ['sjs-ten-classifier'], targets: [['calculator', 'scorten']] },
  { phrase: /(Calculate|Consider) PLASMIC score/i, calcs: ['ttp-tma-ddx'], targets: [['calculator', 'ttp-plasmic']] },
  { phrase: /Use ABCD2 or Canadian TIA Score/i, calcs: ['tia-dot-score'], targets: [['calculator', 'tia-abcd2'], ['calculator', 'tia-canadian-score']] },
  { phrase: /(Proceed with full|Complete) TIA workup/i, calcs: ['tia-dot-score'], targets: [['tree', 'tia-workup']] },
  { phrase: /mixing study next/i, calcs: ['coag-pattern-decoder'], targets: [['calculator', 'coag-mixing-study']] },
  { phrase: /See CBZ Titration calculator/i, calcs: ['tn-rx-ladder'], targets: [['calculator', 'cbz-tn-titration']] },
  { phrase: /incomplete Kawasaki algorithm/i, calcs: ['kawasaki-criteria'], targets: [['calculator', 'kawasaki-incomplete']] },
  { phrase: /Use IBW calculator/i, calcs: ['asthma-vent'], targets: [['calculator', 'asthma-ibw']] },
  { phrase: /Use the tPA vs Iloprost calculator/i, calcs: ['frostbite-cauchy'], targets: [['calculator', 'frostbite-reperfusion']] },
];

// A sentence that carries any of these is never a step to take: no key.
// (not, no, never, avoid, do not, without, unless, skip, "no further", "not needed", and "consider ... if")
export const GUARD = /\b(not|no|never|avoid|don't|without|unless|skip|none|nor)\b|\bconsider\b[^.;\n]*\bif\b/i;

/** Text as the clinician reads it, for matching only: markdown marks and bullets gone, one sentence per entry (split at line ends and . ! ? only, never at a semicolon, so a negation cannot hide behind one). */
export function sentencesOf(text: string): string[] {
  return String(text)
    .replace(/\*\*|__|`/g, '')
    .split(/\n+|(?<=[.!?])\s+/)
    .map((s) => s.replace(/^[\s•\-–*☐✓❌]+/, '').replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

// The result's own band label or heading carrying a negation also silences the keys read under it.
export const LABEL_GUARD = /\b(not|no|never|contraindicated|not indicated)\b/i;

/** Keys that the result text names. Only the sentence that holds the phrase is judged; a guarded sentence yields no key. */
export function keysFor(calcId: string, text: string, label = ''): { keys: NextStepKey[]; blocked: BlockedKey[] } {
  const keys: NextStepKey[] = [], blocked: BlockedKey[] = [], seen = new Set<string>();
  const labelBlocked = LABEL_GUARD.test(String(label));
  for (const sentence of sentencesOf(text)) {
    for (const e of MAP) {
      if (!e.calcs.includes(calcId)) continue;
      const m = sentence.match(e.phrase);
      if (!m) continue;
      // a conditional lead-in (an "if" before the phrase, within its own clause) is not an instruction either
      if (labelBlocked || GUARD.test(sentence) || /\bif\b/i.test(sentence.slice(0, m.index).split(';').pop() as string)) { blocked.push({ sentence, phrase: m[0], targets: e.targets, why: labelBlocked ? 'label' : 'sentence' }); continue; }
      for (const [kind, id] of e.targets) {
        const k = kind + ':' + id;
        if (seen.has(k)) continue;
        seen.add(k);
        keys.push({ kind, id, sentence, phrase: m[0] });
      }
    }
  }
  return { keys, blocked };
}

const BLOCK = new Set(['P', 'DIV', 'LI', 'UL', 'OL', 'BR', 'H1', 'H2', 'H3', 'H4', 'TR']);
/** Text of an element with a newline after each block child, so sentences do not run together. */
export function textOf(el: Element): string {
  const c = el.cloneNode(true) as Element;
  for (const n of Array.from(c.querySelectorAll('*'))) if (BLOCK.has(n.tagName)) n.after(document.createTextNode('\n'));
  return c.textContent ?? '';
}

function build(items: Array<{ kind: NextStepKind; id: string; t: { title: string; subtitle: string } }>): HTMLElement {
  const nav = document.createElement('nav');
  nav.className = 'calculator-next-steps';
  nav.setAttribute('aria-label', 'Next step named in this result');
  if (items.length > 1) {
    nav.classList.add('calculator-next-steps--row');
    const h = document.createElement('span'); h.className = 'calculator-next-steps__head'; h.textContent = 'Next'; nav.append(h);
  }
  for (const it of items) {
    const a = document.createElement('a');
    a.className = 'calculator-next-key';
    a.href = (it.kind === 'calculator' ? '#/calculator/' : '#/tree/') + it.id;
    const label = document.createElement('span');
    label.className = 'calculator-next-key__label';
    const pre = document.createElement('span');
    pre.className = 'calculator-next-key__next';
    pre.textContent = 'Next:';
    label.append(pre, ' ');
    it.t.title.split(/(\s+)/).forEach((w) => {
      if (/\S/.test(w)) { const s = document.createElement('span'); s.className = 'calculator-next-key__word'; s.textContent = w; label.append(s); }
      else label.append(document.createTextNode(w));
    });
    a.append(label);
    if (it.t.subtitle) { const s = document.createElement('span'); s.className = 'calculator-next-key__sub'; s.textContent = it.t.subtitle; a.append(s); }
    nav.append(a);
  }
  return nav;
}

/** Keep the next-step nav under the result card in step with the result text on screen. Synchronous. */
export function syncNextStepKeys(display: HTMLElement, calcId: string, resolve: (kind: NextStepKind, id: string) => NextStepTarget): void {
  const sib = display.nextElementSibling;
  const existing = sib && sib.classList.contains('calculator-next-steps') ? (sib as HTMLElement) : null;
  if (display.dataset.touched !== '1') { existing?.remove(); return; }
  const text = Array.from(display.querySelectorAll('.calculator-mortality, .calculator-result-risk')).map(textOf).join('\n');
  const label = display.querySelector('.calculator-risk-class, .calculator-result-label')?.textContent ?? '';
  const items: Array<{ kind: NextStepKind; id: string; t: { title: string; subtitle: string } }> = [];
  for (const k of keysFor(calcId, text, label).keys) {
    const t = resolve(k.kind, k.id);
    if (t) items.push({ kind: k.kind, id: k.id, t });
  }
  const sig = items.map((i) => i.kind + ':' + i.id).join(',');
  if (existing && sig && existing.dataset.sig === sig) return;
  existing?.remove();
  if (!sig) return;
  const nav = build(items);
  nav.dataset.sig = sig;
  display.after(nav);
}
