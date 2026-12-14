// myMedKitt: compartment syndrome tools. Delta-P calculator.
// Pure function plus a structural calculator definition (type-only imports avoid a registry cycle).
// Delta-P = diastolic blood pressure minus compartment pressure. It supports a decision, it does not make one.

/** Delta-P of this value or lower meets the threshold (McMillan 2019, patient.info, the teaching line). BOAST words it as "less than 30". */
export const CS_DELTA_P_THRESHOLD = 30;
/** Older absolute-pressure threshold (MSD Manual, Cone and Inaba). */
export const CS_ABSOLUTE_OLD = 30;
/** BOAST 2025: urgent decompression should be considered above this absolute pressure. */
export const CS_ABSOLUTE_BOAST = 40;

export type CsExam = 'consistent' | 'equivocal' | 'cannot' | 'reassuring';
export type CsAge = 'adult' | 'child';

export interface DeltaPInput {
  /** Diastolic blood pressure, mm Hg. 0 or undefined = not entered. */
  dbp?: number;
  /** Compartment pressure, mm Hg. 0 or undefined = not entered. */
  icp?: number;
  exam?: CsExam;
  age?: CsAge;
}

export interface DeltaPResult {
  verdict: 'none' | 'incomplete' | 'act' | 'senior' | 'caution' | 'above';
  deltaP: number | null;
  meetsThreshold: boolean;
  absoluteNotes: string[];
  notes: string[];
}

const pos = (v: number | undefined): v is number => typeof v === 'number' && Number.isFinite(v) && v > 0;
const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 1 });

export function deltaP(dbp: number, icp: number): number {
  return dbp - icp;
}

export function interpretDeltaP(input: DeltaPInput): DeltaPResult {
  const absoluteNotes: string[] = [];
  const notes: string[] = [];
  if (!pos(input.dbp) && !pos(input.icp)) {
    return { verdict: 'none', deltaP: null, meetsThreshold: false, absoluteNotes, notes };
  }
  if (!pos(input.dbp) || !pos(input.icp)) {
    return { verdict: 'incomplete', deltaP: null, meetsThreshold: false, absoluteNotes, notes: ['Both the diastolic blood pressure and the compartment pressure are needed. Enter the blood pressure taken at the same time as the reading.'] };
  }
  const dp = deltaP(input.dbp, input.icp);
  const meets = dp <= CS_DELTA_P_THRESHOLD;
  if (input.icp > CS_ABSOLUTE_BOAST) absoluteNotes.push(`Absolute pressure ${fmt(input.icp)} mm Hg is above ${CS_ABSOLUTE_BOAST}: BOAST says urgent decompression should be considered.`);
  else if (input.icp > CS_ABSOLUTE_OLD) absoluteNotes.push(`Absolute pressure ${fmt(input.icp)} mm Hg is above the older ${CS_ABSOLUTE_OLD} mm Hg threshold (MSD Manual, Cone and Inaba). The AAOS 2025 guideline finds the evidence inadequate for a single absolute cutoff.`);
  else absoluteNotes.push(`Absolute pressure ${fmt(input.icp)} mm Hg is not above ${CS_ABSOLUTE_OLD}. A normal absolute value does not rule out compartment syndrome.`);
  if (input.age === 'child') notes.push('Child: adult cutoffs are unreliable. Resting pressures are higher in children, some stay asymptomatic until delta-P is under 20, and under 40 is used with vascular injury (Candusso 2026). Use the exam and a pediatric surgeon.');
  if (dp < 0) notes.push('Delta-P is negative: the compartment pressure is above the diastolic pressure. Check the blood pressure and the zeroing of the device.');
  if (dp === CS_DELTA_P_THRESHOLD) notes.push('Delta-P is exactly 30. BOAST words the threshold as a difference of less than 30; the photo teaching line, McMillan 2019 and patient.info use 30 or less. This tool flags 30 or less.');

  let verdict: DeltaPResult['verdict'];
  if (!meets) verdict = 'above';
  else if (input.exam === 'consistent') verdict = 'act';
  else if (input.exam === 'reassuring') verdict = 'caution';
  else verdict = 'senior';
  return { verdict, deltaP: dp, meetsThreshold: meets, absoluteNotes, notes };
}

const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');
const noteBlock = (r: DeltaPResult) => {
  const all = [...r.absoluteNotes, ...r.notes];
  return all.length ? `\n\n**NOTES:**\n${list(all)}` : '';
};
const footer = '\n\n**THIS SUPPORTS A DECISION, IT DOES NOT MAKE ONE.** Palpable pulses do not exclude compartment syndrome. Measure within 5 cm of the injury, measure every compartment, repeat the reading, and let a surgeon decide (BOAST 2025; Garner 2014; McMillan 2019). A low diastolic pressure lowers delta-P: record the blood pressure at the time of the reading and correct hypotension (BOAST 2025; MSD Manual). A single reading under anaesthesia was a false positive in 35% (Raza 2015; McMillan 2019).';

export const CS_DELTA_P_CALCULATOR = {
  id: 'cs-delta-p',
  title: 'Delta Pressure (Delta-P)',
  subtitle: 'Diastolic BP minus compartment pressure',
  description: 'Enter the diastolic blood pressure taken at the same time as the compartment reading, the compartment pressure, and how the exam looks. Delta-P is the difference. A value of 30 mm Hg or less with a consistent exam means the patient needs fasciotomy. It is a decision aid, not a diagnosis.',
  fields: [
    { name: 'dbp', label: 'Diastolic blood pressure', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'mm Hg',
      description: 'Taken at the time of the measurement.' },
    { name: 'icp', label: 'Compartment pressure', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'mm Hg',
      description: 'From the Stryker-type device or arterial-line set-up, zeroed at the needle.' },
    { name: 'exam', label: 'Clinical exam', type: 'select' as const, points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Consistent: pain out of proportion plus stretch pain or tense compartment', points: 1 },
        { label: 'Equivocal or incomplete', points: 2 },
        { label: 'Cannot be examined (obtunded, block, young child)', points: 3 },
        { label: 'Reassuring: no pain out of proportion, soft compartment', points: 4 },
      ] },
    { name: 'age', label: 'Patient', type: 'select' as const, points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Adult or adolescent', points: 1 },
        { label: 'Young child', points: 2 },
      ] },
  ],
  results: [],
  thresholdNote: 'Threshold: delta-P of 30 mm Hg or less (diastolic minus compartment pressure) with a consistent exam. BOAST 2025 words it as a difference of less than 30 and says the decision to decompress or keep monitoring belongs to a consultant orthopedic surgeon; urgent decompression should be considered when the absolute pressure is above 40. Older absolute threshold: above 30 mm Hg. AAOS 2025: a delta-P above 30 on repeated or continuous monitoring helps rule out compartment syndrome, and the evidence for a single absolute cutoff is inadequate. A low delta-P without symptoms is common and can lead to unneeded fasciotomy, so use pressure to confirm suspicion, not to screen.',
  citations: [
    'British Orthopaedic Association / BAPRAS. BOAST: Diagnosis and Management of Compartment Syndrome of the Extremities. Revised July 2025. Difference under 30 mm Hg; absolute above 40 mm Hg.',
    'American Academy of Orthopaedic Surgeons. Management of Acute Compartment Syndrome Clinical Practice Guideline. 18 November 2025. Delta-P above 30 rules out on repeated or continuous monitoring; no single absolute cutoff.',
    'McMillan TE, Gardner WT, Schmidt AH, Johnstone AJ. Diagnosing acute compartment syndrome: where have we got to? Int Orthop. 2019;43(11):2429-2435. PMID 31468110. Delta-P 30 mm Hg or less; confirm suspicion, do not screen.',
    'Garner MR, Taylor SA, Gausden E, Lyden JP. Compartment syndrome: diagnosis, management, and unique concerns in the twenty-first century. HSS J. 2014;10(2):143-152. PMID 25050098. Delta-P below 30; Janzing sensitivity 89% and specificity 65%.',
    'Cone J, Inaba K. Lower extremity compartment syndrome. Trauma Surg Acute Care Open. 2017;2(1):e000094. PMID 29766095. Absolute above 30; perfusion pressure below 30 (McQueen).',
  ],
  computeResult(values: Record<string, number>) {
    const exam = ([undefined, 'consistent', 'equivocal', 'cannot', 'reassuring'] as const)[values.exam] as CsExam | undefined;
    const age = ([undefined, 'adult', 'child'] as const)[values.age] as CsAge | undefined;
    const r = interpretDeltaP({ dbp: values.dbp, icp: values.icp, exam, age });
    if (r.verdict === 'none') {
      return { value: 'Enter pressures', label: 'Delta-P', colorVar: '--color-warning',
        description: '**NO INPUT YET**\n\nEnter the diastolic blood pressure and the compartment pressure. Nothing is calculated from an empty form.' };
    }
    if (r.verdict === 'incomplete') {
      return { value: 'Need both pressures', label: 'Delta-P', colorVar: '--color-warning',
        description: `**INCOMPLETE**\n\n${r.notes.join(' ')}` };
    }
    const dp = r.deltaP as number;
    const calc = `**DELTA-P = ${fmt(values.dbp)} - ${fmt(values.icp)} = ${fmt(dp)} mm Hg**`;
    if (r.verdict === 'act') {
      return { value: `${fmt(dp)} mm Hg`, label: 'At or under the 30 threshold with a consistent exam: fasciotomy', colorVar: '--color-danger',
        description: `${calc}\n\n**NEXT:** emergency fasciotomy. Call the surgeon now, release every circumferential dressing, keep the limb at heart level and the patient normotensive.${noteBlock(r)}${footer}` };
    }
    if (r.verdict === 'senior') {
      return { value: `${fmt(dp)} mm Hg`, label: 'At or under the 30 threshold: surgeon decides now', colorVar: '--color-danger',
        description: `${calc}\n\n**NEXT:** the exam is not clearly consistent, so a senior surgeon decides now whether to decompress or keep monitoring (BOAST). Repeat or continue the measurement and examine hourly. If the patient cannot be examined, a low delta-P is the finding you have.${noteBlock(r)}${footer}` };
    }
    if (r.verdict === 'caution') {
      return { value: `${fmt(dp)} mm Hg`, label: 'At or under 30 but the exam is reassuring: do not act on the number alone', colorVar: '--color-warning',
        description: `${calc}\n\n**NEXT:** low delta-P without symptoms is common and would have led to unneeded fasciotomy in published series (Garner 2014). Check the blood pressure, the needle site and the zeroing, repeat the reading or monitor continuously, and ask a senior surgeon to review.${noteBlock(r)}${footer}` };
    }
    return { value: `${fmt(dp)} mm Hg`, label: 'Above 30: threshold not met', colorVar: '--color-success',
      description: `${calc}\n\n**NEXT:** a delta-P above 30 supports ruling out compartment syndrome only on repeated or continuous monitoring. One reading does not clear the limb. Keep examining.${noteBlock(r)}${footer}` };
  },
};
