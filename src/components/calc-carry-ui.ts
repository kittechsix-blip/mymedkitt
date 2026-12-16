// "Calculators arrive filled": the boxes, captions and plate for a calculator opened from a consult.
// The rules are pure and live in services/calc-carry.ts; this file only draws them and wires Clear and typing.
import { carryPlan, carryCaptionText, carryPlateHead, consultFactSource, typedFact, type CarryField, type CarryFill, type CarryPlan, type FactSource } from '../services/calc-carry.js';
import { watchEntry, isUnsaved } from '../services/open-entry.js';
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

interface Entry { field: CarryField; input: HTMLInputElement; row: HTMLElement; cap: HTMLElement | null; /** The box holds the consult's number (carried, or typed here and saved). */ linked: boolean; }
export interface CalcCarry {
  plan: CarryPlan;
  /** Register a rendered number box (every number field, in order). */
  attach(field: CarryField, input: HTMLInputElement, fieldEl: HTMLElement): void;
  /** Put the consult's numbers in the boxes, with their captions and the plate. Boxes hold the value as if typed (`values`). */
  fill(): void;
  /** The consult's numbers changed elsewhere (a drug window over this calculator): every box that holds a consult number follows, and so does the answer. */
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
  const drop = (e: Entry): void => { e.cap?.remove(); e.cap = null; e.linked = false; };
  /** Put a consult number in the box, with its caption. */
  const show = (e: Entry, f: CarryFill): void => {
    plan.fills[e.field.name] = f;
    e.input.value = String(f.value);
    values[e.field.name] = f.value;
    e.linked = true;
    e.cap = consultCaption(f.fact, Date.now(), `Clear ${e.field.label} from this consult`, () => { empty(e); renderPlate(); onChange(); });
    e.row.after(e.cap);
  };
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
      const entry: Entry = { field, input, row: (fieldEl.querySelector('.calculator-number-row') as HTMLElement) || input, cap: null, linked: false };
      entries.set(field.name, entry);
      input.addEventListener('input', () => {
        // typed over: no longer "from this consult"
        const f = plan.fills[field.name];
        if (entry.cap && (!f || input.value !== String(f.value))) { drop(entry); renderPlate(); }
        entry.linked = false; // until it is saved
      });
      // The consult's number changes only when the entry is finished (services/open-entry.ts), never per keystroke: "8" on the way to "80" is not a weight.
      watchEntry(input, () => {
        if (input.value.trim() === '') { drop(entry); renderPlate(); source.clear(m.key); return; }
        const fact = typedFact(m, input.value, Date.now());
        if (!fact) return; // invalid or out of range: the stored fact stays as it was
        // the same number typed again does not renew its time; a number that could not be stored stays the clinician's own
        entry.linked = source.facts()[m.key]?.value === fact.value || source.set(m.key, fact);
      });
    },
    refresh() {
      if (!source.alive()) return; // the consult is gone: that says nothing about the numbers in these boxes
      const nowMs = Date.now();
      const facts = source.facts();
      const fresh = carryPlan(calcId, fields, facts, nowMs).fills;
      let changed = false;
      for (const e of entries.values()) {
        const name = e.field.name;
        // being edited, unreadable, or a number the consult never took: the box is the clinician's
        if (isUnsaved(e.input) || e.input.validity.badInput || (e.input.value !== '' && !e.linked)) continue;
        const held = facts[plan.mapped[name].key];
        const next = fresh[name];
        if (held && (next ? parseFloat(e.input.value) === next.value : e.input.value === '')) continue;
        if (!held && !e.linked) continue;
        drop(e);
        if (next) show(e, next);
        else { e.input.value = ''; values[name] = 0; } // removed from the consult, or not one that may fill this box
        changed = true;
      }
      if (!changed) return;
      renderPlate();
      if (plan.allCarried || display.dataset.touched) onChange(); // an answer on screen never stays behind its number
    },
    fill() {
      for (const [name, f] of Object.entries(plan.fills)) {
        const e = entries.get(name);
        if (!e || e.cap) continue;
        show(e, f);
      }
      renderPlate();
    },
  };
}
