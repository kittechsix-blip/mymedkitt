// myMedKitt: Resuscitative thoracotomy, EAST 2015 and WTA 2012 side by side. It never gives one verdict.
// EAST 2015 (Seamon, J Trauma Acute Care Surg 2015;79(1):159-173, PMID 26091330, abstract read): 72 studies, 10,238 patients; survival tables and recommendations by mechanism and signs of life.
// WTA 2012 (Burlew, J Trauma Acute Care Surg 2012;73(6):1359-1363, PMID 23188227, abstract read): prehospital CPR limits of blunt under 10 min, penetrating torso under 15 min, penetrating neck or extremity under 5 min.
// ERC 15 minutes from loss of signs of life: as the myMedKitt Thoracotomy Procedure consult cites it (Chesters 2026, PMID 42637522).
// EAST splits penetrating injury into thoracic and extrathoracic. Its abstract does not say which group an abdominal wound, a neck wound or an extremity wound belongs to, so those are shown as extrathoracic with that caveat.
import type { CalculatorDefinition } from '../components/calculator.js';
import { ATLS_CITATIONS } from './trees/atls.js';

export type Mechanism = 'blunt' | 'chest' | 'abdomen' | 'neckExtremity';
export type SignsOfLife = 'present' | 'absent';

export interface EastRow { group: string; survival: string; neuroIntact: string; recommendation: string }

export const EAST_ROWS = {
  bluntPresent: { group: 'Blunt, signs of life', survival: '4.6% (21/454)', neuroIntact: '2.4% (7/298)', recommendation: 'Conditional for thoracotomy' },
  bluntAbsent: { group: 'Blunt, no signs of life', survival: '0.7% (7/995)', neuroIntact: '0.1% (1/825)', recommendation: 'Conditional against thoracotomy' },
  thoracicPresent: { group: 'Penetrating thoracic, signs of life', survival: '21.3% (182/853)', neuroIntact: '11.7% (53/454)', recommendation: 'Strong for thoracotomy' },
  thoracicAbsent: { group: 'Penetrating thoracic, no signs of life', survival: '8.3% (76/920)', neuroIntact: '3.9% (25/641)', recommendation: 'Conditional for thoracotomy' },
  extraPresent: { group: 'Penetrating extrathoracic, signs of life', survival: '15.6% (25/160)', neuroIntact: '16.5% (14/85)', recommendation: 'Conditional for thoracotomy' },
  extraAbsent: { group: 'Penetrating extrathoracic, no signs of life', survival: '2.9% (4/139)', neuroIntact: '5.0% (3/60)', recommendation: 'Conditional for thoracotomy' },
} as const satisfies Record<string, EastRow>;

/** WTA prehospital CPR limit in minutes: the patient is inside the limit when the CPR time is strictly under it. */
export const WTA_LIMIT_MINUTES: Record<Mechanism, number> = { blunt: 10, chest: 15, abdomen: 15, neckExtremity: 5 };
const WTA_WORDS: Record<Mechanism, string> = {
  blunt: 'blunt trauma',
  chest: 'penetrating torso injury',
  abdomen: 'penetrating torso injury',
  neckExtremity: 'penetrating neck or extremity injury',
};

export interface ThoracotomyInput { mechanism?: Mechanism; signs?: SignsOfLife; minutes?: number }
export interface ThoracotomyReport { entered: boolean; sections: { heading: string; bullets: string[] }[] }

const eastLine = (r: EastRow) => `${r.group}: survival ${r.survival}, neurologically intact ${r.neuroIntact}. EAST: ${r.recommendation}.`;

function eastRows(mechanism: Mechanism, signs?: SignsOfLife): { rows: EastRow[]; note?: string } {
  const pick = (present: EastRow, absent: EastRow) => (signs === 'present' ? [present] : signs === 'absent' ? [absent] : [present, absent]);
  if (mechanism === 'blunt') return { rows: pick(EAST_ROWS.bluntPresent, EAST_ROWS.bluntAbsent) };
  if (mechanism === 'chest') return { rows: pick(EAST_ROWS.thoracicPresent, EAST_ROWS.thoracicAbsent) };
  if (mechanism === 'abdomen') {
    return {
      rows: [...pick(EAST_ROWS.thoracicPresent, EAST_ROWS.thoracicAbsent), ...pick(EAST_ROWS.extraPresent, EAST_ROWS.extraAbsent)],
      note: 'EAST splits penetrating injury into thoracic and extrathoracic. Its abstract does not say which group an abdominal wound belongs to, so both are shown.',
    };
  }
  return { rows: pick(EAST_ROWS.extraPresent, EAST_ROWS.extraAbsent), note: 'EAST reports "extrathoracic" injury. Its abstract does not list the neck or the extremities separately.' };
}

export function thoracotomyReport(input: ThoracotomyInput): ThoracotomyReport {
  const sections: ThoracotomyReport['sections'] = [];
  const { mechanism, signs, minutes } = input;
  if (!mechanism) return { entered: false, sections };

  const east = eastRows(mechanism, signs);
  const eastBullets = east.rows.map(eastLine);
  if (!signs) eastBullets.push('Signs of life not selected: both rows are shown.');
  if (east.note) eastBullets.push(east.note);
  sections.push({ heading: 'EAST 2015', bullets: eastBullets });

  const limit = WTA_LIMIT_MINUTES[mechanism];
  const wta = [`WTA 2012: prehospital CPR under ${limit} minutes for ${WTA_WORDS[mechanism]}.`];
  if (typeof minutes === 'number' && Number.isFinite(minutes) && minutes > 0) {
    wta.push(minutes < limit
      ? `Entered ${minutes} minutes of prehospital CPR: under the ${limit}-minute limit.`
      : `Entered ${minutes} minutes of prehospital CPR: not under the ${limit}-minute limit.`);
  } else {
    wta.push('CPR minutes not entered.');
  }
  wta.push('WTA also lists profound refractory shock. After thoracotomy, asystole without tamponade means declare death; the patient is salvageable if able to generate a systolic pressure above 70 mmHg, with an aortic cross-clamp if necessary.');
  sections.push({ heading: 'WTA 2012', bullets: wta });

  sections.push({
    heading: 'ERC window',
    bullets: [
      'Within 15 minutes of loss of signs of life, as the Thoracotomy Procedure consult cites the ERC. This clock starts at loss of signs of life, not at the start of CPR, so it is not compared with the minutes above.',
      mechanism === 'blunt' ? 'The consult says not to apply the 15-minute window to blunt arrest.' : 'The consult says it mainly applies to tamponade.',
    ],
  });
  return { entered: true, sections };
}

const cite = (n: number) => ATLS_CITATIONS.find(c => c.num === n)!.text;

export const ATLS_THORACOTOMY: CalculatorDefinition = {
  id: 'atls-thoracotomy',
  title: 'Thoracotomy indications: EAST and WTA',
  subtitle: 'Mechanism, signs of life and CPR minutes, read against both guidelines',
  description: 'Pick the mechanism and whether there are signs of life, and enter the minutes of prehospital CPR if known. The tool lays EAST 2015 and WTA 2012 side by side. It never gives one verdict: the guidelines differ, and the decision is made with the trauma surgeon.',
  fields: [
    { name: 'mechanism', label: 'Mechanism', type: 'select', points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Not selected', points: 0 },
        { label: 'Blunt', points: 1 },
        { label: 'Penetrating chest', points: 2 },
        { label: 'Penetrating abdomen or other torso', points: 3 },
        { label: 'Penetrating neck or extremity', points: 4 },
      ] },
    { name: 'signs', label: 'Signs of life on arrival', type: 'select', points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Not selected', points: 0 },
        { label: 'Present', points: 1 },
        { label: 'Absent', points: 2 },
      ] },
    { name: 'minutes', label: 'Prehospital CPR', type: 'number', points: 0, unit: 'minutes', description: 'Leave 0 if unknown.' },
  ],
  results: [],
  thresholdNote: 'WTA 2012 prehospital CPR limits: blunt under 10 minutes, penetrating torso under 15, penetrating neck or extremity under 5. EAST 2015 sets no CPR limit. The ERC window is 15 minutes from loss of signs of life.',
  citations: [cite(31), cite(32), cite(82)],
  computeResult(values: Record<string, number>) {
    const mechanism = ([undefined, 'blunt', 'chest', 'abdomen', 'neckExtremity'] as const)[values.mechanism] as Mechanism | undefined;
    const signs = ([undefined, 'present', 'absent'] as const)[values.signs] as SignsOfLife | undefined;
    const r = thoracotomyReport({ mechanism, signs, minutes: values.minutes });
    if (!r.entered) {
      return { value: 'Pick a mechanism', label: 'EAST and WTA', colorVar: '--color-warning',
        description: '**NO MECHANISM YET:**\n\n• Pick the mechanism. Nothing is shown from a blank form.' };
    }
    const sections = r.sections.map(s => `**${s.heading.toUpperCase()}:**\n${s.bullets.map(b => `• ${b}`).join('\n')}`).join('\n\n');
    const footer = '\n\n**READ THIS WITH CARE:**\n• The two guidelines use different inputs, so they can disagree. This tool does not pick one.\n• Decide with the trauma surgeon, local skill and surgical backup.';
    return { value: 'EAST and WTA, side by side', label: 'Not one verdict', colorVar: '--color-warning', description: sections + footer };
  },
};
