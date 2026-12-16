// "Calculators arrive filled": the boxes, captions and plate for a calculator opened from a consult.
// The rules are pure and live in services/calc-carry.ts; this file only draws them and wires Clear and typing.
import { carryPlan, carryCaptionText, carryPlateHead, consultFactSource, typedFact, type CarryField, type CarryPlan, type FactSource } from '../services/calc-carry.js';
import { watchEntry } from '../services/open-entry.js';
import type { ConsultOrigin } from '../services/consult-origin.js';
import type { StoredFact } from '../services/consult-facts.js';

const el = (tag: string, cls?: string, text?: string): HTMLElement => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};

/** The caption under a box (calculator boxes and the drug window's weight box): same look as "From earlier entry". */
export function consultCaption(fact: StoredFact, now: number, ariaLabel: string, onClear: () => void): HTMLElement {
  const cap = el('div', 'carry-caption carry-caption--consult');
  cap.appendChild(el('span', undefined, carryCaptionText(fact, now)));
  const clear = el('button', 'carry-caption__clear', 'Clear') as HTMLButtonElement;
  clear.type = 'button';
  clear.setAttribute('aria-label', ariaLabel);
  clear.addEventListener('click', onClear);
  cap.appendChild(clear);
  return cap;
}

interface Entry { field: CarryField; input: HTMLInputElement; row: HTMLElement; cap: HTMLElement | null; }
export interface CalcCarry {
  plan: CarryPlan;
  /** Register a rendered number box (every number field, in order). */
  attach(field: CarryField, input: HTMLInputElement, fieldEl: HTMLElement): void;
  /** Put the consult's numbers in the boxes, with their captions and the plate. Boxes hold the value as if typed (`values`). */
  fill(): void;
  /** The consult's numbers changed elsewhere (a drug window over this calculator): a box whose number is no longer the consult's loses its caption. */
  refresh(): void;
}

export function createCalcCarry(args: {
  calcId: string; fields: CarryField[]; origin: ConsultOrigin; values: Record<string, number>; display: HTMLElement; onChange: () => void;
}): CalcCarry {
  const { calcId, fields, origin, values, display, onChange } = args;
  const now = Date.now();
  const source: FactSource = consultFactSource(origin, now);
  const plan = carryPlan(calcId, fields, source.facts(), now);
  const entries = new Map<string, Entry>();
  let plate: HTMLElement | null = null;

  const carried = (): Entry[] => [...entries.values()].filter((e) => e.cap);
  const drop = (e: Entry): void => { e.cap?.remove(); e.cap = null; };
  const empty = (e: Entry): void => {
    const m = plan.mapped[e.field.name];
    e.input.value = '';
    values[e.field.name] = 0;
    drop(e);
    if (m) source.clear(m.key);
  };

  const renderPlate = (): void => {
    const live = carried();
    if (!live.length) { plate?.remove(); plate = null; return; }
    if (!plate) {
      plate = el('div', 'calc-carry-plate');
      plate.setAttribute('role', 'group');
      plate.setAttribute('aria-label', 'Numbers carried from this consult');
      const top = el('div', 'calc-carry-plate__top');
      top.appendChild(el('div', 'calc-carry-plate__head'));
      const clear = el('button', 'carry-caption__clear calc-carry-plate__clear', 'Clear') as HTMLButtonElement;
      clear.type = 'button';
      clear.setAttribute('aria-label', 'Clear every number carried from this consult');
      clear.addEventListener('click', () => {
        const all = carried();
        for (const e of all) empty(e);
        renderPlate();
        if (all.length) onChange();
      });
      top.appendChild(clear);
      plate.append(top, el('div', 'calc-carry-plate__cells'));
      display.before(plate);
    }
    plate.querySelector('.calc-carry-plate__head')!.textContent = carryPlateHead(live.map((e) => plan.fills[e.field.name].fact), Date.now());
    const cells = plate.querySelector('.calc-carry-plate__cells')!;
    cells.replaceChildren();
    for (const e of live) {
      const cell = el('div', 'calc-carry-plate__cell');
      cell.append(el('span', 'calc-carry-plate__k', e.field.label), el('span', 'calc-carry-plate__v', String(plan.fills[e.field.name].value) + (e.field.unit ? ' ' + e.field.unit : '')));
      cells.appendChild(cell);
    }
  };

  return {
    plan,
    attach(field, input, fieldEl) {
      const m = plan.mapped[field.name];
      if (!m) return;
      const entry: Entry = { field, input, row: (fieldEl.querySelector('.calculator-number-row') as HTMLElement) || input, cap: null };
      entries.set(field.name, entry);
      input.addEventListener('input', () => {
        // typed over: no longer "from this consult"
        const f = plan.fills[field.name];
        if (entry.cap && (!f || input.value !== String(f.value))) { drop(entry); renderPlate(); }
      });
      // The consult's number changes only when the entry is finished (services/open-entry.ts), never per keystroke: "8" on the way to "80" is not a weight.
      watchEntry(input, () => {
        if (input.value.trim() === '') { source.clear(m.key); if (entry.cap) { drop(entry); renderPlate(); } return; }
        const fact = typedFact(m, input.value, Date.now());
        if (!fact) return; // invalid or out of range: the stored fact stays as it was
        if (source.facts()[m.key]?.value !== fact.value) source.set(m.key, fact); // the same number typed again does not renew its time
      });
    },
    refresh() {
      let gone = false;
      for (const e of carried()) {
        const held = source.facts()[plan.mapped[e.field.name].key];
        if (held?.value !== plan.fills[e.field.name].value) { drop(e); gone = true; }
      }
      if (gone) renderPlate();
    },
    fill() {
      for (const [name, f] of Object.entries(plan.fills)) {
        const e = entries.get(name);
        if (!e || e.cap) continue;
        e.input.value = String(f.value);
        values[name] = f.value;
        e.cap = consultCaption(f.fact, now, `Clear ${e.field.label} from this consult`, () => { empty(e); renderPlate(); onChange(); });
        e.row.after(e.cap);
      }
      renderPlate();
    },
  };
}
