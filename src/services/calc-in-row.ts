// The calculator answers in the Home search row. Pure: the row draws what this returns. Spec: the t06 prototype (mymedkitt-rsi batch-18).
// A calculator listed in CALC_FACT_MAP shows one chip per input; with every input typed (in the calculator's own unit) the calculator's
// own computeResult is called ONCE with exactly the typed values. Dose calculators show chips and never a number.
import type { Fact } from './typed-facts.js';

/** {calculatorId: [[fieldName, factKey, factUnit], ...]} */
export const CALC_FACT_MAP: Record<string, [string, string, string][]> = {
  'aortic-anti-impulse': [['hr', 'hr', '/min'], ['sbp', 'sbp', 'mmHg']],
  'bicarb-dose': [['weight', 'weight', 'kg']],
  'corrected-na': [['measured-na', 'na', 'mEq/L'], ['glucose', 'glucose', 'mg/dL']],
  'dnb-last-lipid': [['weight', 'weight', 'kg']],
  'fnb-last-lipid': [['weight', 'weight', 'kg']],
  'half-dose-alteplase': [['weight', 'weight', 'kg']],
  'hypo-key-temps': [['temp', 'temp', '°C']],
  'kawasaki-doses': [['weight', 'weight', 'kg']],
  'map-calculator': [['sbp', 'sbp', 'mmHg'], ['dbp', 'dbp', 'mmHg']],
  'methb-blue-dosing': [['weight', 'weight', 'kg']],
  'nac-dosing': [['weight', 'weight', 'kg']],
  'pen-la-max': [['weight', 'weight', 'kg']],
  'shock-index': [['hr', 'hr', '/min'], ['sbp', 'sbp', 'mmHg']],
  'vkdb-doses': [['weight', 'weight', 'kg']],
  'vpa-l-carnitine': [['weight', 'weight', 'kg']],
};

// The reader writes heart rate as /min; the calculators label it bpm. Anything else is the same spelling on both sides.
const FIELD_UNIT: Record<string, string> = { '/min': 'bpm' };

// A calculator whose id or title names a dose, or whose result value carries an amount unit (mEq/L and mmol/L are concentrations,
// not amounts), shows its carried inputs and NO number: a headline amount beside a typed weight misleads at arm's length.
const DOSE_NAME = /dose|dosing|bolus|infusion|max/i;
const AMOUNT = /(?<![A-Za-z])(?:mg|mcg|µg|g|mL|ml|units?|mEq(?!\/L)|mmol(?!\/L))(?![A-Za-z])/;

export interface CalcFieldLike { name: string; label: string; type: string; unit?: string; valueIsPoints?: boolean; }
export interface CalcDefLike {
  id?: string;
  title?: string;
  fields: CalcFieldLike[];
  computeResult?: (values: Record<string, number>) => { value: string | number; label?: string } | null | undefined;
}
export interface CalcChip { label: string; value?: string; unit: string; }
export interface CalcPlate {
  state: 'result' | 'chips' | 'partial';
  chips: CalcChip[];
  answer?: { value: string; label: string };
}

export function calcPlate(calcId: string, def: CalcDefLike | undefined, facts: Fact[]): CalcPlate | null {
  const spec = CALC_FACT_MAP[calcId];
  if (!spec || !def || !Array.isArray(def.fields) || typeof def.computeResult !== 'function') return null;
  // the table must still describe the calculator: same fields in order, each a valueIsPoints number field
  if (def.fields.length !== spec.length) return null;
  if (!spec.every(([name, , factUnit], i) => def.fields[i].name === name && def.fields[i].type === 'number' && def.fields[i].valueIsPoints === true
    && def.fields[i].unit === (FIELD_UNIT[factUnit] ?? factUnit))) return null;

  const supplied: Record<string, number> = {};
  const chips: CalcChip[] = [];
  let missing = 0;
  for (const [name, key, unit] of spec) {
    const field = def.fields.find((f) => f.name === name)!;
    const fact = facts.find((x) => x.key === key);
    const u = field.unit || '';
    if (fact && fact.unit !== unit) return null; // typed in a unit that is not the calculator's own
    if (fact && typeof fact.value === 'number') {
      supplied[name] = fact.value;
      chips.push({ label: field.label, value: (fact.shown ?? String(fact.value)) + (u ? ' ' + u : ''), unit: u });
    } else {
      chips.push({ label: field.label, unit: u });
      missing++;
    }
  }
  if (missing === spec.length) return null; // nothing typed for this calculator
  if (missing > 0) return { state: 'partial', chips };

  // The calculator's own function, called ONCE; a recording proxy proves it was handed exactly the typed facts and read nothing else.
  const reads: Record<string, number> = {};
  const values = new Proxy({ ...supplied }, { get(t, k) { if (typeof k !== 'string') return undefined; reads[k] = t[k]; return t[k]; } });
  let res: ReturnType<NonNullable<CalcDefLike['computeResult']>>;
  try { res = def.computeResult(values); } catch { return null; }
  const names = spec.map((s) => s[0]);
  const equal = names.every((n) => reads[n] === supplied[n]) && Object.keys(reads).every((k) => names.includes(k));
  if (!equal) return null;
  if (!res || (typeof res.value !== 'string' && typeof res.value !== 'number')) return null;
  const num = String(res.value);
  if (!/\d/.test(num)) return null;
  if (DOSE_NAME.test(calcId + ' ' + (def.title || '')) || AMOUNT.test(num)) return { state: 'chips', chips };
  return { state: 'result', chips, answer: { value: num, label: res.label ? String(res.label) : '' } };
}
