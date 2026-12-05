// The whole score scale, with the patient's band lit.
// Pure module: draws one row per risk band of a sum-scored calculator inside its result card. Nothing is classified here:
// the lit band is the one containing the result the app's own updateScore already picked (by index). Band text is rendered verbatim from the data.
import type { CalculatorDefinition } from './calculator.js';

type Result = CalculatorDefinition['results'][number];
type Field = CalculatorDefinition['fields'][number];

export interface ScaleGroup extends Result {
  /** indices into the calculator's own `results` array */
  idx: number[];
}
export type ScaleMode = 'strip' | 'ladder';
export interface ScaleModel {
  groups: ScaleGroup[];
  integer: boolean;
  /** lowest reachable score (integer calculators only; null when not provable) */
  floor: number | null;
  mode: ScaleMode;
}
export type ToneFn = (colorVar: string | undefined) => string;

/** Sum-scored with three or more bands. */
export function qualifiesForScale(calc: CalculatorDefinition): boolean {
  // A band with min >= max can never be picked (the app's rule is min <= score < max) and has no printable range: no scale.
  return !calc.computeResult && !calc.customRender && Array.isArray(calc.results) && Array.isArray(calc.fields) && calc.results.length >= 3
    && calc.results.every((r) => !(r.min >= r.max));
}

/**
 * The app's rule is min <= score < max; a null/non-finite bound or a 999 sentinel (three calculators use it) means open-ended.
 * Integer calculators print inclusive integer ranges: "6", "66–85", "≤65", "≥126". Others keep the exact form "66 to <86" / "126 and up" / "<66".
 */
export function rangeText(min: number | null | undefined, max: number | null | undefined, integer: { floor: number | null } | null): string {
  const lo0 = min == null || !Number.isFinite(min) ? null : min;
  const hi0 = max == null || !Number.isFinite(max) || max >= 999 ? null : max;
  if (lo0 == null && hi0 == null) return '';
  if (integer) {
    // a bottom bound below the lowest reachable score (e.g. a -100 sentinel) is open in practice
    const lo = lo0 == null || (integer.floor != null && lo0 < integer.floor) ? null : Math.ceil(lo0);
    const hi = hi0 == null ? null : Math.ceil(hi0) - 1;
    if (lo == null) return integer.floor === hi ? String(hi) : `≤${hi}`;
    if (hi == null) return `≥${lo}`;
    if (hi >= lo) return lo === hi ? String(lo) : `${lo}–${hi}`;
  }
  return lo0 == null ? `<${hi0}` : hi0 == null ? `${lo0} and up` : `${lo0} to <${hi0}`;
}

/** Merge only byte-identical rows whose ranges touch (TIMI has two "Score 6-7" rows). Data order. */
export function mergeGroups(results: readonly Result[]): ScaleGroup[] {
  const out: ScaleGroup[] = [];
  results.forEach((b, i) => {
    const prev = out[out.length - 1];
    if (prev && prev.label === b.label && prev.risk === b.risk && prev.mortality === b.mortality && prev.colorVar === b.colorVar
      && Number.isFinite(prev.max) && prev.max === b.min) {
      prev.max = b.max;
      prev.idx.push(i);
    } else {
      out.push({ min: b.min, max: b.max, label: b.label, risk: b.risk, mortality: b.mortality, colorVar: b.colorVar, idx: [i] });
    }
  });
  return out;
}

/** Points a field can contribute: toggles/selects their own points; a number box [0] only if it is provably integer, else [NaN]. */
function fieldPoints(f: Field, ageSafe: boolean): number[] {
  if (f.type === 'select') return (f.selectOptions || []).map((o) => o.points);
  if (f.type === 'number') return !f.valueIsPoints && f.name !== 'weight' && (f.name !== 'age' || ageSafe) ? [0] : [NaN];
  return [f.points];
}

/**
 * Integer scores are provable only when every input is a toggle or select with integer points, or a number box the app parses with parseInt.
 * A number box named age is integer-safe only when no calculator in the registry has an age box with valueIsPoints (ageSafe).
 */
export function buildScaleModel(calc: CalculatorDefinition, ageSafe: boolean): ScaleModel | null {
  if (!qualifiesForScale(calc)) return null;
  const integer = calc.fields.every((f) => { const p = fieldPoints(f, ageSafe); return p.length > 0 && p.every(Number.isInteger); });
  let floor: number | null = null;
  if (integer) {
    let lo = 0;
    for (const f of calc.fields) {
      if (f.type === 'number') {
        if (f.allowNegative) { lo = NaN; break; }
      } else {
        lo += Math.min(0, ...(f.type === 'select' ? (f.selectOptions || []).map((o) => o.points) : [f.points]));
      }
    }
    floor = Number.isNaN(lo) ? null : lo;
  }
  return { groups: mergeGroups(calc.results), integer, floor, mode: calc.results.length >= 7 ? 'strip' : 'ladder' };
}

// Tap state survives the card being rebuilt on every input, as long as the lit band is the same one.
interface TapState { lit: number; open: Set<number>; sel: number | null }
const TAP_STATE = new WeakMap<HTMLElement, TapState>();

function el(tag: string, cls?: string, text?: string): HTMLElement {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function buildScale(model: ScaleModel, mode: ScaleMode, litIdx: number, state: TapState, tone: ToneFn): HTMLElement {
  const { groups } = model;
  const integer = model.integer ? { floor: model.floor } : null;
  const root = el('div', 'score-scale');
  root.dataset.mode = mode;
  root.setAttribute('role', 'group');
  root.setAttribute('aria-label', 'All risk bands');
  root.style.setProperty('--cols', String(mode === 'strip' ? Math.ceil(groups.length / 2) : 1));
  const rows = groups.map((g, i) => {
    const b = el('button', 'score-scale__row') as HTMLButtonElement;
    b.type = 'button';
    b.dataset.tone = tone(g.colorVar);
    if (i === litIdx) { b.dataset.lit = ''; b.setAttribute('aria-current', 'true'); }
    return { g, i, b };
  });
  if (mode === 'ladder') {
    for (const { g, i, b } of rows) {
      const txt = el('span', 'score-scale__txt');
      txt.append(el('span', 'score-scale__lab', g.label), ' ', el('span', 'score-scale__risk', g.risk));
      b.append(el('span', 'score-scale__rng', rangeText(g.min, g.max, integer)), txt, el('span', 'score-scale__mort', g.mortality));
      if (i === litIdx) {
        b.dataset.open = '';
      } else {
        const open = state.open.has(i);
        b.toggleAttribute('data-open', open);
        b.setAttribute('aria-expanded', String(open));
        b.addEventListener('click', () => {
          const o = !b.hasAttribute('data-open');
          b.toggleAttribute('data-open', o);
          b.setAttribute('aria-expanded', String(o));
          if (o) state.open.add(i); else state.open.delete(i);
        });
      }
      root.append(b);
    }
  } else {
    const strip = el('div', 'score-scale__strip');
    const pane = el('div', 'score-scale__pane');
    pane.setAttribute('aria-live', 'polite');
    const show = (g: ScaleGroup, gi: number): void => {
      const rt = rangeText(g.min, g.max, integer);
      const esc = rt.replace(/[.*+?^${}()|[\]\\<>]/g, '\\$&').replace(/–/g, '[-–]');
      const dup = !!rt && new RegExp(`(^|[^\\d.])${esc}($|[^\\d.])`).test(g.label); // the chip already says it
      pane.toggleAttribute('data-norange', !rt || dup);
      pane.replaceChildren(...(rt && !dup ? [el('span', 'score-scale__rng', rt)] : []), el('span', 'score-scale__risk', g.risk));
      if (gi !== litIdx) pane.append(el('span', 'score-scale__mort', g.mortality)); // the lit band's mortality line is the app's own, directly below
      for (const r of rows) {
        r.b.setAttribute('aria-pressed', r.i === gi ? 'true' : 'false');
        r.b.toggleAttribute('data-sel', r.i === gi);
      }
      state.sel = gi;
    };
    for (const { g, i, b } of rows) {
      const hid = el('span', 'score-scale__hid'); // every band's full text stays in the DOM
      hid.append(el('span', 'score-scale__risk', g.risk), el('span', 'score-scale__mort', g.mortality));
      b.append(el('span', 'score-scale__lab', g.label), hid);
      b.addEventListener('click', () => show(g, i));
      strip.append(b);
    }
    root.append(strip, pane);
    const start = state.sel != null && groups[state.sel] ? state.sel : litIdx;
    if (start >= 0) show(groups[start], start); else pane.dataset.empty = '';
  }
  return root;
}

/**
 * Append the scale to a freshly rebuilt result card. `resultIndex` is the index (in the calculator's own `results`) of the result
 * the app's own loop picked, or -1 for none. The app's own nodes are never edited.
 */
export function appendScoreScale(display: HTMLElement, model: ScaleModel, resultIndex: number, tone: ToneFn): void {
  const { groups } = model;
  const litIdx = resultIndex < 0 ? -1 : groups.findIndex((g) => g.idx.includes(resultIndex));
  const prev = TAP_STATE.get(display);
  const state: TapState = prev && prev.lit === litIdx ? prev : { lit: litIdx, open: new Set(), sel: null };
  TAP_STATE.set(display, state);
  display.classList.add('calculator-score-display--scale');
  let mode = model.mode;
  let root = buildScale(model, mode, litIdx, state, tone);
  display.append(root);
  if (mode === 'strip') { // a label that cannot wrap into its cell: use the ladder instead
    const bad = Array.from(root.querySelectorAll<HTMLElement>('.score-scale__strip .score-scale__row')).some((c) => c.scrollWidth > c.clientWidth + 1);
    if (bad) {
      root.remove();
      mode = 'ladder';
      root = buildScale(model, mode, litIdx, state, tone);
      display.append(root);
    }
  }
  const lit = litIdx >= 0 ? groups[litIdx] : null;
  const mort = display.querySelector(':scope > .calculator-mortality');
  display.toggleAttribute('data-scale-dup', !!(lit && mort && mode === 'ladder' && lit.mortality === mort.textContent));
}
