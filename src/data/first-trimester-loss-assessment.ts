import type { CalculatorDefinition } from '../components/calculator.js';

export interface FirstTrimesterLossAssessmentInput {
  /** -1 unknown; 0 stable, 1 unstable or significant ongoing hemorrhage */
  stability?: number;
  /** -1 unknown; 0 no concern, 1 infection concern */
  infection?: number;
  /** -1 unknown; 0 pregnancy of unknown location, 1 confirmed IUP (current or prior), 2 ectopic */
  location?: number;
  /** -1 unknown; 0 uncertain viability, 1 definitive loss independently reviewed, 2 viable IUP */
  scan?: number;
  /** -1 unknown; 0 no passage with retained pregnancy, 1 partial passage with retained tissue, 2 completion confirmed */
  tissue?: number;
}

/** Clinician-entered assessment checklist, not a validated diagnostic or disposition rule. */
export function computeFirstTrimesterLossAssessment(input: FirstTrimesterLossAssessmentInput) {
  const checked = (value: number | undefined, max: number) =>
    value !== undefined && Number.isInteger(value) && value >= 0 && value <= max ? value : -1;
  const stability = checked(input.stability, 1);
  const infection = checked(input.infection, 1);
  const location = checked(input.location, 2);
  const scan = checked(input.scan, 2);
  const tissue = checked(input.tissue, 2);
  const result = (value: string, label: string, description: string, danger = false) => ({
    value, label, description, colorVar: danger ? '--color-danger' : '--color-warning',
  });

  // Known emergencies must not be hidden by missing or contradictory answers.
  if (stability === 1) return result('Emergency', 'Resuscitation and urgent obstetric assessment',
    'Instability or significant ongoing hemorrhage requires immediate resuscitation and obstetric assessment. Consider ruptured ectopic pregnancy; uterine evacuation is not its treatment. Confirmed uterine loss with hemorrhage may require urgent evacuation. [1,2]', true);
  if (infection === 1) return result('Urgent infection assessment', 'Evaluate for septic pregnancy loss',
    'Obtain urgent obstetric assessment and treat suspected sepsis. Septic uterine loss requires antibiotics and prompt evacuation/source control. Do not use a routine outpatient miscarriage regimen. [1]', true);
  if (location === 2) return result('Ectopic pathway', 'Urgent specialist-directed ectopic management',
    'Use the ectopic pathway. Miscarriage medication does not treat ectopic pregnancy. Stability does not exclude later rupture. [2]', true);
  if (location === 0 || location === -1) return result('Location unresolved', 'Do not label an empty uterus a completed miscarriage',
    'Without a previously confirmed IUP, apparent passage or an empty uterus may represent a pregnancy of unknown location. Arrange symptom-led reassessment, serial quantitative hCG and repeat ultrasound until the outcome is established. Do not select miscarriage treatment from this checklist. [2]');
  if (stability === -1 || infection === -1) return result('Incomplete', 'Establish immediate clinical safety',
    'Assess hemodynamics, bleeding and infection before discussing routine treatment. Missing findings are not reassuring.');
  if (scan === 2) return result('Viable IUP reported', 'No loss treatment based on these answers',
    'A viable IUP is not early pregnancy loss. If passage or completion was also selected, reconcile the conflicting findings with qualified review. Concerning pain or adnexal findings still warrant assessment, including for heterotopic pregnancy. [1,2]');
  if (tissue === 2) return result('Complete loss reported', 'Confirm resolution and arrange follow-up',
    'This category requires a previously confirmed IUP and clinician-confirmed completion. Routine evacuation or medication is generally unnecessary. Persistent bleeding, pain, fever or a positive follow-up pregnancy test requires reassessment. [1,2]');
  if (scan === 0 || scan === -1) return result('Diagnosis not confirmed', 'Repeat imaging or obtain qualified review',
    'Do not initiate treatment for presumed loss while viability remains uncertain. Use the appropriate repeat-scan interval; hCG trends alone do not confirm nonviability or exclude ectopic pregnancy. [Diagnostic criteria](#/info/ft-loss-diagnosis). [1,2]');
  if (tissue === -1) return result('Classification incomplete', 'Confirm whether tissue remains',
    'Loss is reported confirmed, but passage/completion is unknown. Review the clinical course and ultrasound before assigning missed, incomplete or complete loss. [1,2]');
  return result(tissue === 0 ? 'Missed loss' : 'Incomplete loss',
    tissue === 0 ? 'Confirmed nonviable pregnancy remains in the uterus' : 'Partial passage with remaining pregnancy tissue',
    'Discuss expectant, medication and suction-aspiration options using patient preference, bleeding/anemia, infection risk, comorbidity and follow-up access. This checklist does not establish eligibility or clearance for outpatient care. [Compare management options](#/info/ft-loss-options). [1,2]');
}

const select = (name: string, label: string, options: string[]) => ({
  name, label, type: 'select' as const, points: 0, hideOptionPoints: true,
  selectOptions: [{ label: 'Unknown / not assessed', points: -1 }, ...options.map((label, points) => ({ label, points }))],
});

export const FIRST_TRIMESTER_LOSS_ASSESSMENT_CALCULATOR: CalculatorDefinition = {
  id: 'ft-loss-assessment',
  title: 'Early Pregnancy Loss: Assessment',
  subtitle: 'Safety, location, diagnostic certainty, then classification',
  description: 'Clinician checklist, not a validated diagnostic tool. Enter findings already established through qualified assessment. A single hCG value, abnormal rise or uncertain scan is not confirmation of miscarriage.',
  fields: [
    select('stability', 'Clinical stability / bleeding', ['Stable; no significant ongoing hemorrhage', 'Unstable or significant ongoing hemorrhage']),
    select('infection', 'Infection', ['No clinical concern for infection', 'Infection / septic loss suspected']),
    select('location', 'Pregnancy location', ['Pregnancy of unknown location', 'Intrauterine pregnancy confirmed on current or prior ultrasound', 'Ectopic pregnancy identified']),
    select('scan', 'Diagnostic review', ['Intrauterine pregnancy of uncertain viability', 'Definitive loss criteria met and confirmed by qualified review', 'Viable intrauterine pregnancy']),
    select('tissue', 'Passage / completion', ['No passage; nonviable pregnancy remains', 'Some passage; pregnancy tissue remains', 'Complete loss confirmed after a previously documented IUP']),
  ],
  results: [],
  thresholdNote: 'Known emergency findings override missing answers. Definitive diagnostic criteria and scan timing must be independently verified. This checklist cannot replace ultrasound interpretation or exclude heterotopic pregnancy.',
  citations: [
    'ACOG. Practice Bulletin No. 200: Early Pregnancy Loss. 2018. https://doi.org/10.1097/AOG.0000000000002899',
    'NICE. NG126: Ectopic pregnancy and miscarriage: diagnosis and initial management. https://www.nice.org.uk/guidance/ng126',
  ],
  computeResult: values => computeFirstTrimesterLossAssessment(values),
};
