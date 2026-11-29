import type { CalculatorDefinition } from '../components/calculator.js';

export interface RenalColicDispositionInput {
  /** -1 unknown; 0 stable/no concern, 1 infection concern, 2 unstable */
  infection?: number;
  /** -1 unknown; 0 present/suspected, 1 excluded */
  obstruction?: number;
  /** -1 unknown; 0 baseline, 1 AKI, 2 anuria */
  renal?: number;
  /** -1 unknown; 0 none, 1 solitary/transplant, 2 bilateral obstruction, 3 pregnancy, 4 child */
  risk?: number;
  /** -1 unknown; 0 controlled on oral plan, 1 persistent */
  symptoms?: number;
  /** -1 unknown; 0 diagnosis/oral intake/follow-up ready, 1 not feasible */
  support?: number;
}

/** Clinical checklist, not a validated prediction score or discharge clearance. */
export function computeRenalColicDisposition(input: RenalColicDispositionInput) {
  const checked = (value: number | undefined, max: number) =>
    value !== undefined && Number.isInteger(value) && value >= 0 && value <= max ? value : -1;
  const infection = checked(input.infection, 2);
  const obstruction = checked(input.obstruction, 1);
  const renal = checked(input.renal, 2);
  const risk = checked(input.risk, 4);
  const symptoms = checked(input.symptoms, 1);
  const support = checked(input.support, 1);
  const renalNote = renal > 0 ? '\n\n**Avoid routine NSAIDs** while renal injury or anuria is evaluated.' : '';
  const result = (value: string, label: string, description: string, colorVar = '--color-warning') => ({
    value, label, description: description + renalNote + ' [1,2]', colorVar,
  });

  // Known red flags take precedence even when other answers are missing.
  if (infection === 2) {
    return result('Emergency', 'Admit: resuscitate and identify the cause',
      '**Resuscitate and evaluate shock or instability immediately.** Do not assume a urinary source; assess sepsis and other emergencies.' +
      (obstruction === 1
        ? '\n\nA nonobstructing stone does not explain away instability. Treat infection when suspected; reassess imaging if the clinical picture disagrees.'
        : '\n\n**If infected obstruction is suspected or confirmed:** urgent urology, drainage plus IV antibiotics. Obtain cultures when feasible without delaying treatment. Establish obstruction urgently if unknown.') +
      '\n\nAdmit, with critical care when indicated.', '--color-danger');
  }
  if (infection === 1 && obstruction !== 1) {
    return result('Emergency', 'Admit: antibiotics and urgent source control',
      '**Suspected or confirmed infected obstruction requires urgent drainage plus IV antibiotics.** Obtain cultures when feasible without delaying treatment; involve urology immediately. Admit, with critical care when indicated.' +
      (obstruction === -1 ? '\n\nEstablish obstruction urgently. Unknown imaging does not justify discharge.' : ''), '--color-danger');
  }
  if (renal > 0 || risk === 2) {
    return result('Urgent', 'Urgent urology and hospital assessment',
      'AKI, anuria or bilateral obstruction threatens renal function. Evaluate urgently for decompression; do not use routine outpatient passage management.' +
      (infection === 1 ? '\n\nAlso assess and treat infection. Revisit reportedly excluded obstruction if clinical concern persists.' : ''), '--color-danger');
  }
  if (infection === 1) {
    return result('Infection', 'Evaluate infection before disposition',
      'Obstruction is reported excluded. Assess pyelonephritis severity and treat infection; revisit imaging if clinical concern and imaging disagree. This result does not establish outpatient safety.');
  }
  if (symptoms === 1 || support === 1) {
    return result('Observe / admit', 'Hospital reassessment and escalation',
      'Uncontrolled pain/vomiting or an unworkable oral/follow-up plan requires observation or admission. Consult urology for refractory colic; drainage or definitive treatment may be needed.');
  }
  if (risk === 1 || risk === 3 || risk === 4) {
    return result('Specialist', 'Specialist-directed disposition', risk === 1
      ? 'Solitary functioning or transplant kidney: urgent imaging and urology discussion. Obstruction or renal deterioration may require admission/drainage. An incidental nonobstructing stone alone is not automatic admission.'
      : 'Use the pregnancy or pediatric pathway with specialist input. Do not automatically apply the adult medication and discharge plan.');
  }
  if ([infection, obstruction, renal, risk, symptoms, support].includes(-1)) {
    return result('Incomplete', 'Complete assessment before disposition',
      'Important findings remain unknown. Unknown answers are not reassuring and cannot support routine discharge.');
  }
  return result('Consider outpatient', 'Outpatient management may be reasonable',
    '**Only if** the clinician confirms uncomplicated disease and no urgent procedural indication. Review stone size, location, obstruction and expected passage.\n\nDocument oral treatment, adequate intake, reliable early follow-up and passage confirmation. Return for fever/rigors, worsening pain, persistent vomiting or reduced urine. Symptom relief alone does not prove passage.');
}

const select = (name: string, label: string, options: string[]) => ({
  name, label, type: 'select' as const, points: 0, hideOptionPoints: true,
  selectOptions: [{ label: 'Unknown / not assessed', points: -1 }, ...options.map((label, points) => ({ label, points }))],
});

export const RENAL_COLIC_DISPOSITION_CALCULATOR: CalculatorDefinition = {
  id: 'renal-colic-disposition',
  title: 'Renal Colic Disposition',
  subtitle: 'Act on the highest-risk finding',
  description: 'Clinical checklist, not a validated prediction rule. Clinically concerning infection overrides an afebrile presentation, a small stone or pain relief. Unknown findings never count as reassuring.',
  fields: [
    select('infection', 'Infection / clinical stability', ['No infection concern; clinically stable', 'Fever, rigors or clinically suspected urinary infection', 'Sepsis / shock / unstable']),
    select('obstruction', 'Obstruction', ['Present or suspected', 'Excluded / nonobstructing stone']),
    select('renal', 'Kidney function / urine output', ['At baseline; urine output maintained', 'AKI / worsening renal function', 'Anuria']),
    select('risk', 'Special circumstances (highest-risk finding)', ['None of these', 'Solitary functioning or transplant kidney', 'Bilateral obstruction', 'Pregnancy', 'Child or adolescent']),
    select('symptoms', 'Response to treatment', ['Pain and vomiting controlled on oral plan', 'Uncontrolled pain / persistent vomiting']),
    select('support', 'Diagnostic and follow-up plan', ['Diagnosis established; oral intake and timely follow-up feasible', 'Oral plan / follow-up not feasible']),
  ],
  results: [],
  thresholdNote: 'Not a discharge clearance. Review all concurrent risks. Infection, instability and renal threat take priority over missing answers or symptom relief.',
  citations: [
    'EAU. Guidelines on Urolithiasis. 2026. https://uroweb.org/guidelines/urolithiasis/chapter/guidelines',
    'CUA. Guideline: Management of ureteral calculi. 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC8631842/',
  ],
  computeResult: values => computeRenalColicDisposition(values),
};
