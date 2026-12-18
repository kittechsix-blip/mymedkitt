// myMedKitt: ATLS shock class tool. Places each entered reading in the ACS blood-loss table and in Mutschler's base deficit classes, side by side.
// It marks where a number falls and decides nothing: it never names the patient's class. Only numbers stated in the sources are used:
//   ACS table (Rossaint 2023, Table 2): base deficit 0 to -2, -2 to -6, -6 to -10, -10 or worse; heart rate, blood pressure and GCS are directions only.
//   StatPearls Hemorrhagic Shock: class II heart rate 100 to 120, class III and IV over 120, class IV pulse pressure under 25 mmHg.
//   Mutschler 2013: base deficit classes up to 2, over 2 to 6, over 6 to 10, over 10 (mmol/L).
// Zero or blank means "not entered". A base deficit of 0 is class I in both tables, so leaving it blank loses nothing.
import type { CalculatorDefinition } from '../components/calculator.js';
import { ATLS_CITATIONS } from './trees/atls.js';

export type ShockClass = 'I' | 'II' | 'III' | 'IV';

export interface ShockClassInput { bd?: number; hr?: number; sbp?: number; pp?: number; gcs?: number }

/** Mutschler 2013 base deficit classes: I up to 2, II over 2 to 6, III over 6 to 10, IV over 10. */
export function mutschlerClass(baseDeficit: number): ShockClass {
  if (baseDeficit <= 2) return 'I';
  if (baseDeficit <= 6) return 'II';
  if (baseDeficit <= 10) return 'III';
  return 'IV';
}

export interface AtlsBdColumn { columns: ShockClass[]; border: boolean }

/** ACS table base deficit columns (0 to -2, -2 to -6, -6 to -10, -10 or worse). The printed ranges share their end values, so 2, 6 and 10 sit on a border. */
export function atlsBaseDeficitColumn(baseDeficit: number): AtlsBdColumn {
  if (baseDeficit < 2) return { columns: ['I'], border: false };
  if (baseDeficit === 2) return { columns: ['I', 'II'], border: true };
  if (baseDeficit < 6) return { columns: ['II'], border: false };
  if (baseDeficit === 6) return { columns: ['II', 'III'], border: true };
  if (baseDeficit < 10) return { columns: ['III'], border: false };
  if (baseDeficit === 10) return { columns: ['III', 'IV'], border: true };
  return { columns: ['IV'], border: false };
}

const ATLS_BD_RANGE: Record<ShockClass, string> = { I: '0 to -2', II: '-2 to -6', III: '-6 to -10', IV: '-10 or worse' };
const MUTSCHLER_RANGE: Record<ShockClass, string> = { I: 'up to 2', II: 'over 2 to 6', III: 'over 6 to 10', IV: 'over 10' };
const BLOOD_LOSS: Record<ShockClass, string> = { I: 'under 15%', II: '15 to 30%', III: '31 to 40%', IV: 'over 40%' };
const PRODUCTS: Record<ShockClass, string> = { I: 'monitor', II: 'possible', III: 'yes', IV: 'massive transfusion protocol' };
const ORDER: ShockClass[] = ['I', 'II', 'III', 'IV'];

export interface ShockClassReport {
  entered: boolean;
  /** Mutschler class from the base deficit, when one was entered. */
  mutschler?: ShockClass;
  /** Highest class any entered reading points to, for the colour only. */
  highest?: ShockClass;
  shockIndex?: number;
  lines: { heading: string; bullets: string[] }[];
}

const pos = (n?: number): n is number => typeof n === 'number' && Number.isFinite(n) && n > 0;

export function shockClassReport(input: ShockClassInput): ShockClassReport {
  const lines: ShockClassReport['lines'] = [];
  let highest = -1;
  const mark = (c: ShockClass) => { highest = Math.max(highest, ORDER.indexOf(c)); };
  let mutschler: ShockClass | undefined;

  if (pos(input.bd)) {
    const atls = atlsBaseDeficitColumn(input.bd);
    mutschler = mutschlerClass(input.bd);
    atls.columns.forEach(mark);
    mark(mutschler);
    const cols = atls.columns.map(c => `class ${c}`).join(' and ');
    const bullets = [
      atls.border
        ? `ACS table: on the border of the ${cols} columns. The printed ranges (${atls.columns.map(c => ATLS_BD_RANGE[c]).join(' and ')}) share the value ${input.bd}.`
        : `ACS table: class ${atls.columns[0]} column (base deficit ${ATLS_BD_RANGE[atls.columns[0]]} mEq/L).`,
      `Mutschler: class ${mutschler} (base deficit ${MUTSCHLER_RANGE[mutschler]} mmol/L).`,
    ];
    for (const c of atls.columns) bullets.push(`ACS class ${c} column: blood loss ${BLOOD_LOSS[c]}; blood products ${PRODUCTS[c]}.`);
    lines.push({ heading: 'Base deficit', bullets });
  }

  if (pos(input.hr)) {
    if (input.hr > 120) { mark('III'); lines.push({ heading: 'Heart rate', bullets: ['StatPearls: over 120 matches the class III and class IV columns.'] }); }
    else if (input.hr >= 100) { mark('II'); lines.push({ heading: 'Heart rate', bullets: ['StatPearls: 100 to 120 matches the class II column.'] }); }
    else lines.push({ heading: 'Heart rate', bullets: ['Below the lowest numeric band (class II, 100 to 120). The ACS table shows no change in class I and no change or up in class II.'] });
  }

  if (pos(input.pp)) {
    if (input.pp < 25) { mark('IV'); lines.push({ heading: 'Pulse pressure', bullets: ['StatPearls: under 25 mmHg is listed for class IV.'] }); }
    else lines.push({ heading: 'Pulse pressure', bullets: ['25 mmHg or more. StatPearls gives a number only for class IV (under 25). The ACS table lists pulse pressure as down from class II on, with no number.'] });
  }

  let shockIndex: number | undefined;
  if (pos(input.sbp)) {
    const bullets = ['The ACS table gives no number for systolic pressure: no change in class I and II, no change or down in class III, down in class IV.'];
    if (pos(input.hr)) {
      shockIndex = Math.round((input.hr / input.sbp) * 100) / 100;
      bullets.push(`Shock index (heart rate divided by systolic pressure): ${shockIndex.toFixed(2)}. Sources: 0.5 to 0.7 in healthy adults; 0.9 to 1.0 or more was tied to more transfusion.`);
    }
    lines.push({ heading: 'Systolic pressure', bullets });
  }

  if (pos(input.gcs)) {
    lines.push({ heading: 'GCS', bullets: [input.gcs >= 15
      ? 'GCS 15: no change in any class.'
      : 'Below 15. The ACS table lists the GCS as down in class III and class IV, and no change in class I and II.'] });
  }

  const entered = lines.length > 0;
  return { entered, mutschler, highest: highest >= 0 ? ORDER[highest] : undefined, shockIndex, lines };
}

const cite = (n: number) => ATLS_CITATIONS.find(c => c.num === n)!.text;

export const ATLS_SHOCK_CLASS: CalculatorDefinition = {
  id: 'atls-shock-class',
  title: 'Shock class: ATLS table and base deficit classes',
  subtitle: 'Where each reading falls in the ACS table and in Mutschler\'s classes',
  description: 'Enter what you have; leave the rest at 0. The tool marks where each number sits in the ACS blood-loss table and shows the Mutschler base deficit class next to the ATLS columns. It supports your judgment and never picks a single answer for the patient: registry data fit the table poorly.',
  fields: [
    { name: 'bd', label: 'Base deficit', type: 'number', points: 0, unit: 'mEq/L', description: 'Enter a positive number: 6 for a base excess of -6. Leave 0 if unknown.' },
    { name: 'hr', label: 'Heart rate', type: 'number', points: 0, unit: 'per min' },
    { name: 'sbp', label: 'Systolic blood pressure', type: 'number', points: 0, unit: 'mmHg' },
    { name: 'pp', label: 'Pulse pressure', type: 'number', points: 0, unit: 'mmHg', description: 'Systolic minus diastolic.' },
    { name: 'gcs', label: 'GCS total', type: 'number', points: 0, description: '3 to 15. Leave 0 if unknown.' },
  ],
  results: [],
  thresholdNote: 'ACS table base deficit: 0 to -2, -2 to -6, -6 to -10, -10 or worse. Mutschler: up to 2, over 2 to 6, over 6 to 10, over 10. Only 9.3% of trauma patients could be assigned an ATLS class using heart rate, systolic pressure and GCS together.',
  citations: [cite(2), cite(3), cite(4), cite(5), cite(6)],
  computeResult(values: Record<string, number>) {
    const r = shockClassReport({ bd: values.bd, hr: values.hr, sbp: values.sbp, pp: values.pp, gcs: values.gcs });
    if (!r.entered) {
      return { value: 'Enter readings', label: 'ACS table and Mutschler classes', colorVar: '--color-warning',
        description: '**NO READINGS YET:**\n\n• Enter at least one reading. Zero means not entered.' };
    }
    const sections = r.lines.map(l => `**${l.heading.toUpperCase()}:**\n${l.bullets.map(b => `• ${b}`).join('\n')}`).join('\n\n');
    const footer = '\n\n**READ THIS WITH CARE:**\n• This marks where numbers fall. It does not say which class the patient is in.\n• Only 9.3% of trauma patients could be assigned an ATLS class using heart rate, systolic pressure and GCS together.\n• Beta-blockers blunt tachycardia, and a chronically hypertensive patient may be functionally hypotensive at a systolic pressure of 110.';
    const colorVar = r.highest === 'IV' || r.highest === 'III' ? '--color-danger' : r.highest === 'II' ? '--color-warning' : '--color-warning';
    return {
      value: r.mutschler ? `Base deficit class ${r.mutschler}` : 'Readings placed',
      label: r.mutschler ? 'Mutschler class, with the ACS column beside it' : 'No base deficit entered',
      colorVar,
      description: sections + footer,
    };
  },
};
