// Psychiatry calculators. The registry (CALCULATORS) stays in ../calculator.ts.
import type { CalculatorDefinition } from '../calculator-types.js';

// -------------------------------------------------------------------
// PAWSS (Prediction of Alcohol Withdrawal Severity Scale)
// -------------------------------------------------------------------

export const PAWSS_CALCULATOR: CalculatorDefinition = {
  id: 'pawss',
  title: 'PAWSS',
  subtitle: 'Prediction of Alcohol Withdrawal Severity Scale',
  description: 'The PAWSS is a 10-item screening tool validated to predict clinically significant alcohol withdrawal in hospitalized patients. A score ≥4 has high sensitivity and specificity for predicting complicated withdrawal (seizures, DT, ICU admission).',
  fields: [
    { name: 'bac-pos', label: 'Blood alcohol level >200 mg/dL OR positive breathalyzer on admission', type: 'toggle', points: 1 },
    { name: 'alcohol-smell', label: 'Evidence of increased autonomic activity (HR >120, tremor, agitation, diaphoresis, nausea)', type: 'toggle', points: 1 },
    { name: 'heavy-use', label: 'Patient reports heavy alcohol use (daily or near-daily use)', type: 'toggle', points: 1 },
    { name: 'prior-withdrawal', label: 'History of prior alcohol withdrawal symptoms', type: 'toggle', points: 1 },
    { name: 'prior-seizure', label: 'History of alcohol withdrawal seizures', type: 'toggle', points: 1 },
    { name: 'prior-dt', label: 'History of delirium tremens', type: 'toggle', points: 1 },
    { name: 'prior-detox', label: 'History of prior alcohol detoxification or rehab', type: 'toggle', points: 1 },
    { name: 'concurrent-drug', label: 'Concurrent use of benzodiazepines, barbiturates, or other sedatives', type: 'toggle', points: 1 },
    { name: 'recent-binge', label: 'Recent binge drinking (≥5 drinks/day for men, ≥4 for women)', type: 'toggle', points: 1 },
    { name: 'last-drink', label: 'Last drink within 24 hours of assessment', type: 'toggle', points: 1 },
  ],
  results: [
    { min: -Infinity, max: 4, label: 'Score 0-3', risk: 'Low Risk', mortality: 'Low probability of clinically significant alcohol withdrawal. Standard monitoring may be sufficient.', colorVar: '--color-primary' },
    { min: 4, max: 7, label: 'Score 4-6', risk: 'Moderate Risk', mortality: 'Moderate probability of clinically significant withdrawal. Prophylactic treatment and close monitoring recommended.', colorVar: '--color-warning' },
    { min: 7, max: Infinity, label: 'Score 7-10', risk: 'High Risk', mortality: 'High probability of severe withdrawal (seizures, DT). Aggressive prophylaxis and monitoring. Consider ICU-level care.', colorVar: '--color-danger' },
  ],
  thresholdNote: 'PAWSS ≥4 is the validated threshold for predicting clinically significant alcohol withdrawal (sensitivity 93%, specificity 99%). Use to guide prophylactic treatment decisions in at-risk hospitalized patients.',
  citations: [
    'Maldonado JR, Sher Y, Das S, et al. Prospective Validation Study of the Prediction of Alcohol Withdrawal Severity Scale (PAWSS) in Medically Ill Inpatients. Alcohol Alcohol. 2015;50(5):509-518.',
    'Wood E, Albarqouni L, Tkachuk S, et al. Will This Hospitalized Patient Develop Severe Alcohol Withdrawal Syndrome? The Rational Clinical Examination Systematic Review. JAMA. 2018;320(8):825-833.',
  ],
};
