// myMedKitt — "your patient" marks: the number typed for THIS consult, drawn on the decision it belongs to.
// Ported from batch-18 idea t03 (patch.js, scales.js). Mark, never answer: a flat plate says where the typed number falls;
// no option is selected, tinted, reordered or pressed, and the option buttons are never modified. It fires only on the
// approved steps and scale (MARK_STEPS, MARK_SCALES), and there only when value-bands.ts can read them exactly (every option one plain numeric band of the same lab); every
// other card is left exactly as built. Facts come from the open consult's slot (fact-adoption); nothing is stored here.

import { slotFacts } from '../services/fact-adoption.js';
import { usableForMark, typedAgo, type StoredFact } from '../services/consult-facts.js';
import { formatFact, type FactKey } from '../services/typed-facts.js';
import { readOptionSet, readScaleText, bandFor, unitEquals, MARK_STEPS, MARK_SCALES } from '../services/value-bands.js';

const PLATE = '[data-rsi-t03]';
const LIT = 'rsi-t03-lit';

const norm = (s: string | null | undefined): string => (s || '').replace(/\s+/g, ' ').trim();
const text = (el: Element | null): string => (el ? el.textContent : '') || '';
const mk = (tag: string, cls: string, t?: string): HTMLElement => { const e = document.createElement(tag); e.className = cls; if (t != null) e.textContent = t; return e; };

interface ScaleSeg { cut: string; label: string; cutEl: Element; labEl: Element; }
interface DrawnScale { el: Element; kind: 'strip' | 'ladder' | 'run'; lead: string; segs: ScaleSeg[]; tail: string; }

/** Every drawn cut scale (cut-scale.ts .rsi-scale) under root, read as plain text. DOM in, text out; touches nothing. */
function readScales(root: ParentNode): DrawnScale[] {
  const out: DrawnScale[] = [];
  for (const sc of Array.from(root.querySelectorAll('.rsi-scale'))) {
    if (sc.closest('.rsi-scale') !== sc) continue;
    const run = sc.classList.contains('rsi-scale--run');
    const segs: ScaleSeg[] = [];
    if (run) {
      for (const r of Array.from(sc.querySelectorAll(':scope > .rsi-rung'))) {
        const c = r.querySelector(':scope > .rsi-cut'), l = r.querySelector(':scope > .rsi-lab');
        if (!c || !l) return out; // a shape we do not know: nothing more from this root
        segs.push({ cut: text(c).trim(), label: text(l).trim(), cutEl: c, labEl: l });
      }
      const prev = sc.previousElementSibling;
      const lead = prev && !prev.matches('.rsi-scale, .decision-card__options, table, ul, ol') ? text(prev).trim() : '';
      out.push({ el: sc, kind: 'run', lead: lead.length <= 140 ? lead : '', segs, tail: '' });
    } else {
      for (const s of Array.from(sc.querySelectorAll(':scope > .rsi-seg'))) {
        const c = s.querySelector(':scope > .rsi-cut'), l = s.querySelector(':scope > .rsi-lab');
        if (!c || !l) return out;
        segs.push({ cut: text(c).trim(), label: text(l).trim(), cutEl: c, labEl: l });
      }
      const unit = sc.parentElement;
      const lead = unit ? Array.from(unit.querySelectorAll(':scope > .rsi-lead')).map(text).join(' ').trim() : '';
      const tail = unit ? Array.from(unit.querySelectorAll(':scope > .rsi-tail')).map(text).join(' ').trim() : '';
      out.push({ el: sc, kind: sc.classList.contains('rsi-scale--ladder') ? 'ladder' : 'strip', lead, segs, tail });
    }
  }
  return out;
}

const labelOf = (key: FactKey, f: StoredFact): string => {
  const base = formatFact({ key, value: f.value, unit: f.unit, ...(f.shown !== undefined ? { shown: f.shown } : {}) });
  return f.unit && !base.includes(f.unit) && !/%|°/.test(base) ? base + ' ' + f.unit : base;
};

function plate(key: FactKey, f: StoredFact, now: number): HTMLElement {
  const p = mk('div', 'rsi-t03');
  p.setAttribute('data-rsi-t03', 'mark');
  p.setAttribute('role', 'note');
  p.append(mk('span', 'rsi-t03__who', 'your patient:'), document.createTextNode(' '), mk('span', 'rsi-t03__val', labelOf(key, f)));
  const ago = typedAgo(f, now);
  if (ago) p.append(document.createTextNode(' '), mk('span', 'rsi-t03__ago', ago));
  return p;
}

/** The fact for this analyte if it may be used: a number, at most 6 h old, in the unit the text states. */
function usable(facts: ReturnType<typeof slotFacts>, key: string, unit: string, now: number): StoredFact | null {
  const f = facts[key as FactKey];
  if (!f || typeof f.value !== 'number' || f.source !== 'typed') return null; // only a number the clinician typed
  if (!usableForMark(f, now)) return null;
  if (!unitEquals(key, unit, f.unit)) return null;
  return f;
}

function markCard(card: Element, facts: ReturnType<typeof slotFacts>, now: number): void {
  const nodeId = card.getAttribute('data-node-id') || '';
  const stepKey = MARK_STEPS.get(nodeId), scaleKey = MARK_SCALES.get(nodeId);
  if (!stepKey && !scaleKey) return; // not an approved place
  const before = norm(card.textContent);
  const done: Element[] = [];
  const box = card.querySelector(':scope > .decision-card__options');
  if (box && stepKey) {
    const btns = Array.from(box.querySelectorAll(':scope > .btn-3d'));
    const opts = btns.map((b) => ({ label: text(b.querySelector('.option-label')), description: text(b.querySelector('.decision-card__option-desc')) }));
    const r = readOptionSet(opts, text(card.querySelector(':scope > .decision-card__title')));
    if (r.ok && r.key === stepKey) {
      const f = usable(facts, r.key, r.unit, now);
      const i = f ? bandFor(r.bands, f.value as number) : -1;
      if (f && i >= 0) { const p = plate(r.key as FactKey, f, now); btns[i].before(p); done.push(p); }
    }
  }
  for (const s of scaleKey ? readScales(card) : []) {
    const r = readScaleText(s);
    if (!r.ok || r.key !== scaleKey) continue;
    const f = usable(facts, r.key, r.unit, now);
    if (!f) continue;
    const i = bandFor(r.bands, f.value as number);
    if (i < 0) continue;
    s.segs[i].cutEl.classList.add(LIT); s.segs[i].labEl.classList.add(LIT);
    const p = plate(r.key as FactKey, f, now); p.classList.add('rsi-t03--scale');
    (s.kind === 'run' ? s.el : (s.el.closest('p, li, .answer-line') || s.el)).after(p);
    done.push(p);
  }
  // text-unchanged proof: everything except the plates reads exactly as before; otherwise undo and draw nothing
  const clone = card.cloneNode(true) as Element;
  clone.querySelectorAll(PLATE).forEach((n) => n.remove());
  if (norm(clone.textContent) !== before) {
    done.forEach((n) => n.remove());
    card.querySelectorAll('.' + LIT).forEach((n) => n.classList.remove(LIT));
  }
}

/**
 * Redraw every "your patient" mark under root for this consult slot: removes the plates and lit bands drawn before, then marks
 * each active decision card whose options (or drawn scale) are plain numeric bands of a lab the slot holds a usable number for.
 * Safe to call as often as needed; never throws; never changes an option button.
 */
export function drawValueMarks(root: ParentNode, slotId: string | null | undefined, now: number = Date.now()): void {
  try {
    root.querySelectorAll(PLATE).forEach((n) => n.remove());
    root.querySelectorAll('.' + LIT).forEach((n) => n.classList.remove(LIT));
    if (!slotId) return;
    const facts = slotFacts(slotId);
    if (Object.keys(facts).length === 0) return;
    for (const card of Array.from(root.querySelectorAll('.decision-card--active[data-node-id]'))) {
      try { markCard(card, facts, now); } catch { /* leave the card as built */ }
    }
  } catch { /* never break the consult for a mark */ }
}
