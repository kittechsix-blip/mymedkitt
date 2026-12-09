// myMedKitt: head trauma tools. New Orleans Criteria and adult Glasgow Coma Scale.
// Pure functions plus structural calculator definitions (no imports, so no registry cycle).
// New Orleans: Haydel 2000, abstract only. The seven findings and the 100% sensitivity figure are verbatim from the abstract.
// GCS: Teasdale and Jennett 1974 (citation checked in Europe PMC). Severity bands follow CRASH-3 (3-8 severe, 9-15 mild to moderate)
// and the Canadian CT Head Rule population (13-15 minor).

export const NEW_ORLEANS_FINDINGS = [
  { name: 'headache', label: 'Headache' },
  { name: 'vomiting', label: 'Vomiting' },
  { name: 'age', label: 'Age over 60 years' },
  { name: 'intox', label: 'Drug or alcohol intoxication' },
  { name: 'memory', label: 'Deficit in short-term memory', description: 'Persistent anterograde amnesia' },
  { name: 'trauma', label: 'Physical evidence of trauma above the clavicles' },
  { name: 'seizure', label: 'Seizure' },
] as const;

export interface NewOrleansInput {
  /** GCS below 15 or abnormal neurologic exam: outside the population the rule was built on. */
  outsidePopulation?: boolean;
  headache?: boolean;
  vomiting?: boolean;
  age?: boolean;
  intox?: boolean;
  memory?: boolean;
  trauma?: boolean;
  seizure?: boolean;
}

export interface NewOrleansResult {
  verdict: 'notApplicable' | 'ct' | 'noFinding';
  present: string[];
}

export function evaluateNewOrleans(input: NewOrleansInput): NewOrleansResult {
  if (input.outsidePopulation) return { verdict: 'notApplicable', present: [] };
  const present = NEW_ORLEANS_FINDINGS.filter((f) => input[f.name]).map((f) => f.label);
  return { verdict: present.length ? 'ct' : 'noFinding', present };
}

const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');
const NOC_FOOTER = '\n\nA decision rule supports the decision to image. It does not replace judgment. Anticoagulated patients and bleeding disorders: obtain a CT (see the Special situations module).';

export const NEW_ORLEANS_CALCULATOR = {
  id: 'ht-new-orleans',
  title: 'New Orleans Criteria',
  subtitle: 'Adult minor head injury: who needs a CT?',
  description: 'Built on adults with minor head injury, a normal Glasgow Coma Scale score and a normal brief neurologic exam. Turn on every finding that is present. Any one finding means CT. The rule is more sensitive and less specific than the Canadian CT Head Rule: it sends more patients to CT.',
  fields: [
    { name: 'outsidePopulation', label: 'GCS below 15 or abnormal neurologic exam', type: 'toggle' as const, points: 1,
      description: 'Outside the population the rule was built on. The rule does not apply.' },
    ...NEW_ORLEANS_FINDINGS.map((f) => ({
      name: f.name, label: f.label, type: 'toggle' as const, points: 1,
      ...('description' in f ? { description: f.description } : {}),
    })),
  ],
  results: [],
  thresholdNote: 'Seven findings: headache, vomiting, age over 60, drug or alcohol intoxication, short-term memory deficit, physical evidence of trauma above the clavicles, seizure. In the second (validation) phase, 909 patients, the seven findings together were 100% sensitive (95% CI 95 to 100%) for a positive CT (Haydel 2000, abstract only).',
  citations: [
    'Haydel MJ, Preston CA, Mills TJ, Luber S, Blaudeau E, DeBlieux PM. Indications for computed tomography in patients with minor head injury. N Engl J Med. 2000;343(2):100-105. PMID 10891517. Abstract only.',
    'Ebell MH. Computed tomography after minor head injury. Am Fam Physician. 2006;73(12):2205-2208. Secondary source for the population (GCS 15 with loss of consciousness, amnesia or witnessed disorientation).',
  ],
  computeResult(values: Record<string, number>) {
    const input: NewOrleansInput = {};
    input.outsidePopulation = !!values.outsidePopulation;
    for (const f of NEW_ORLEANS_FINDINGS) input[f.name] = !!values[f.name];
    const r = evaluateNewOrleans(input);
    if (r.verdict === 'notApplicable') {
      return { value: 'Rule does not apply', label: 'GCS below 15 or abnormal neurologic exam', colorVar: '--color-warning',
        description: 'The New Orleans Criteria were built on patients with a normal GCS and a normal brief neurologic exam. Do not use a negative result here. Use the Canadian CT Head Rule (GCS 13 to 15) or clinical judgment, and see the severity bands in the Glasgow Coma Scale tool.' };
    }
    if (r.verdict === 'ct') {
      return { value: 'CT indicated', label: `${r.present.length} finding${r.present.length > 1 ? 's' : ''} present`, colorVar: '--color-danger',
        description: `FINDINGS PRESENT:\n${list(r.present)}\n\nAny one finding means a head CT by this rule.${NOC_FOOTER}` };
    }
    return { value: 'No finding', label: 'CT not required by this rule', colorVar: '--color-success',
      description: `None of the seven findings is present, in a patient who fits the population (GCS 15, normal brief neurologic exam).\n\nIn the validation phase of the study no patient with a positive CT lacked all seven findings.${NOC_FOOTER}` };
  },
};

// ---------------------------------------------------------------------------
// Adult Glasgow Coma Scale
// ---------------------------------------------------------------------------

export type GcsBand = 'mild' | 'moderate' | 'severe';

export interface GcsInput {
  /** 1 to 4. 0 or undefined = not selected. */
  eye?: number;
  /** 1 to 5, or 6 = cannot be tested (intubated, aphasia, and so on). */
  verbal?: number;
  /** 1 to 6. */
  motor?: number;
}

export interface GcsResult {
  status: 'incomplete' | 'verbalUntestable' | 'scored';
  total: number | null;
  band: GcsBand | null;
  text: string;
}

export function gcsBand(total: number): GcsBand {
  if (total >= 13) return 'mild';
  if (total >= 9) return 'moderate';
  return 'severe';
}

const inRange = (v: number | undefined, lo: number, hi: number): v is number => typeof v === 'number' && Number.isInteger(v) && v >= lo && v <= hi;

export function computeGcs(input: GcsInput): GcsResult {
  const eyeOk = inRange(input.eye, 1, 4);
  const motorOk = inRange(input.motor, 1, 6);
  const verbalOk = inRange(input.verbal, 1, 5);
  const verbalT = input.verbal === 6;
  if (!eyeOk || !motorOk || !(verbalOk || verbalT)) return { status: 'incomplete', total: null, band: null, text: '' };
  if (verbalT) return { status: 'verbalUntestable', total: null, band: null, text: `E${input.eye} VT M${input.motor}` };
  const total = (input.eye as number) + (input.verbal as number) + (input.motor as number);
  return { status: 'scored', total, band: gcsBand(total), text: `E${input.eye} V${input.verbal} M${input.motor}` };
}

const BAND_TEXT: Record<GcsBand, { label: string; color: string; next: string }> = {
  mild: { label: 'Mild (13 to 15)', color: '--color-success',
    next: 'Next: Who needs CT. Use the Canadian CT Head Rule or the New Orleans Criteria. Recheck the GCS: a score that has not reached 15 two hours after injury is a high-risk item in the Canadian rule.' },
  moderate: { label: 'Moderate (9 to 12)', color: '--color-warning',
    next: 'Next: this is outside the minor-head-injury rules. Open Moderate and severe TBI. Reassess often, and look for herniation signs.' },
  severe: { label: 'Severe (3 to 8)', color: '--color-danger',
    next: 'Next: open Moderate and severe TBI. Look for herniation signs now: a blown pupil, posturing, Cushing response or a falling GCS.' },
};

const BANDS_FOOTER = '\n\nBands: mild 13 to 15, moderate 9 to 12, severe 3 to 8. The 3 to 8 and 9 to 15 split is the one CRASH-3 used; the Canadian CT Head Rule covers 13 to 15.';

export const GCS_CALCULATOR = {
  id: 'ht-gcs',
  title: 'Glasgow Coma Scale (adult)',
  subtitle: 'Eye, verbal and motor: score and severity band',
  description: 'Pick the best response in each row. Score the best motor response of any limb. Report the three components, not only the total.',
  fields: [
    { name: 'eye', label: 'Eye opening', type: 'select' as const, points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Not selected', points: 0 },
        { label: '4: Spontaneous', points: 4 },
        { label: '3: To voice', points: 3 },
        { label: '2: To pain', points: 2 },
        { label: '1: None', points: 1 },
      ] },
    { name: 'verbal', label: 'Verbal response', type: 'select' as const, points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Not selected', points: 0 },
        { label: '5: Oriented', points: 5 },
        { label: '4: Confused', points: 4 },
        { label: '3: Inappropriate words', points: 3 },
        { label: '2: Incomprehensible sounds', points: 2 },
        { label: '1: None', points: 1 },
        { label: 'T: Cannot be tested (intubated, aphasia)', points: 6 },
      ] },
    { name: 'motor', label: 'Motor response', type: 'select' as const, points: 0, hideOptionPoints: true,
      selectOptions: [
        { label: 'Not selected', points: 0 },
        { label: '6: Obeys commands', points: 6 },
        { label: '5: Localizes pain', points: 5 },
        { label: '4: Withdraws from pain', points: 4 },
        { label: '3: Abnormal flexion (decorticate)', points: 3 },
        { label: '2: Extension (decerebrate)', points: 2 },
        { label: '1: None', points: 1 },
      ] },
  ],
  results: [],
  thresholdNote: 'Mild 13 to 15, moderate 9 to 12, severe 3 to 8. Total range 3 to 15. When the verbal response cannot be tested the total is not calculated: report E, VT and M.',
  citations: [
    'Teasdale G, Jennett B. Assessment of coma and impaired consciousness. A practical scale. Lancet. 1974;2(7872):81-84. PMID 4136544. Citation checked in Europe PMC; the scale itself is not reproduced from the paper.',
    'CRASH-3 trial collaborators. Lancet. 2019;394(10210):1713-1723. PMC6853170. Mild to moderate defined as GCS 9 to 15, severe as 3 to 8.',
    'Stiell IG, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357(9266):1391-1396. PMID 11356436. Population GCS 13 to 15.',
  ],
  computeResult(values: Record<string, number>) {
    const r = computeGcs({ eye: values.eye, verbal: values.verbal, motor: values.motor });
    if (r.status === 'incomplete') {
      return { value: 'Select E, V and M', label: 'Glasgow Coma Scale', colorVar: '--color-warning',
        description: 'NO SCORE YET\n\nPick a response in all three rows. Nothing is scored from a partly filled form.' };
    }
    if (r.status === 'verbalUntestable') {
      return { value: r.text, label: 'Total not calculated', colorVar: '--color-warning',
        description: `The verbal response cannot be tested, so no total or severity band is calculated.\n\nReport it as ${r.text}, and decide from the full exam: motor response, pupils and the course over time.${BANDS_FOOTER}` };
    }
    const b = BAND_TEXT[r.band as GcsBand];
    return { value: `${r.total}`, label: `${r.text}: ${b.label}`, colorVar: b.color,
      description: `GCS ${r.total} (${r.text}). Severity: ${b.label}.\n\n${b.next}${BANDS_FOOTER}` };
  },
};
