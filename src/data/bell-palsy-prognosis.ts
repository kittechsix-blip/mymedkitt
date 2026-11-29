import type { CalculatorDefinition } from '../components/calculator.js';

export interface BellPalsyPrognosisInput {
  /** 0 incomplete, 1 complete, 2 uncertain */
  severity: number;
  /** 0 first 3 weeks, 1 beyond 3 weeks but less than 3 months, 2 at least 3 months */
  time: number;
  /** 0 early/stable, 1 improving, 2 worsening */
  trajectory: number;
  /** 0 complete closure, 1 incomplete closure without ocular symptoms, 2 ocular symptoms */
  eye: number;
  /** New neurologic findings, bilateral palsy or another atypical feature. */
  atypical?: number;
}

/** Counseling aid, not a validated individual prognostic score. No values are persisted. */
export function computeBellPalsyPrognosis(input: BellPalsyPrognosisInput) {
  const { severity, time, trajectory, eye } = input;
  const result = (value: string, label: string, description: string, colorVar = '--color-warning') => ({ value, label, description, colorVar });
  const eyeAlert = eye === 2 ? '**Urgent eye assessment:** pain, photophobia or visual change may indicate corneal injury. Continue protection while obtaining ophthalmic assessment. [1,3]\n\n' : '';
  if (input.atypical) {
    return result('Reassess', 'Typical Bell palsy prognosis does not apply', eyeAlert + 'New neurologic signs, bilateral facial weakness or other atypical features require cause-specific evaluation. Acute focal deficits warrant emergency stroke assessment; forehead involvement does not exclude a pontine lesion. Do not use recovery counseling to defer investigation. [1,4]\n\n[Review mimics](#/info/bell-palsy-mimics)', '--color-danger');
  }
  if (eye === 2) return result('Eye urgent', 'Assess the cornea before routine counseling', eyeAlert + '[Eye protection and referral](#/info/bell-palsy-eye-care)', '--color-danger');
  if (trajectory === 2) return result('Reassess', 'Worsening requires clinical review', 'Reassess progression and diagnosis promptly. New or worsening neurologic findings require urgent evaluation; a new stroke pattern requires emergency care. Do not simply repeat steroids or assume delayed Bell palsy recovery. [1]\n\n[Referral guidance](#/info/bell-palsy-referral)' + (eye === 1 ? '\n\nMaintain daytime lubrication and effective overnight eyelid closure. [3]' : ''), '--color-danger');
  if ([severity, time, trajectory, eye].some(v => !Number.isInteger(v) || v < 0 || v > 2)) {
    return result('Incomplete', 'Complete the assessment', 'Select facial severity, duration, recovery trajectory and eye status before generating counseling.');
  }
  if (severity === 2) return result('Uncertain', 'Establish severity and diagnosis', 'Examine upper and lower facial movement and eye closure. This tool cannot estimate recovery when the diagnosis or severity is uncertain. Consider early specialist assessment. [1]\n\n[Clinical assessment](#/info/bell-palsy-steps)' + (eye === 1 ? '\n\nIncomplete eye closure needs lubrication and effective overnight closure now. [3]' : ''));

  const counseling = severity === 1
    ? '**Patient counseling:** Complete weakness usually has a less favorable recovery outlook than partial weakness. Recovery can continue over months, but some people have lasting weakness, tightness or unwanted linked movements. Early facial-nerve specialist review can help plan follow-up. [1,3]'
    : '**Patient counseling:** Partial weakness generally has a more favorable outlook than complete paralysis. Many people recover over the coming weeks to months; recovery is not guaranteed. Report worsening or new symptoms rather than waiting for the next visit. [1,3]';
  const recovery = trajectory === 1 ? '\n\nImprovement is encouraging, but continue eye care until closure and corneal protection are adequate.' : '\n\nAn early stable examination does not establish the eventual recovery outcome.';
  const followup = time === 2
    ? '\n\n**Facial-nerve specialist referral:** incomplete recovery at 3 months warrants reassessment, even when some improvement has occurred. Evaluate persistent weakness, synkinesis and an alternative diagnosis. [1]'
    : time === 1 && trajectory !== 1
      ? '\n\n**Reassess absent improvement:** review the diagnosis and arrange specialist assessment now rather than waiting indefinitely or automatically repeating medication. [1,3]'
      : '\n\nArrange follow-up; reassess sooner for ocular symptoms, new neurologic findings or deterioration. Incomplete recovery at 3 months requires specialist review. [1]';
  const eyeCare = eye === 1
    ? '\n\n**Eye care continues:** regular lubrication and effective overnight eyelid closure. Eye pain, light sensitivity or blurred vision requires urgent assessment. [3]'
    : '\n\nRecheck eye closure during recovery and seek care promptly for new eye symptoms.';
  return result(time === 2 ? 'Refer' : 'Counsel', time === 2 ? 'Persistent weakness needs specialist review' : 'Recovery counseling and follow-up', counseling + recovery + followup + eyeCare + '\n\nThis is not an individual recovery percentage. In the BELLS trial of patients treated within 72 hours, complete recovery at 9 months occurred in 94.4% receiving [prednisolone](#/drug/prednisolone/bell palsy) versus 81.6% without it; these group results do not predict this patient’s outcome. [2]\n\n[Referral and surgery](#/info/bell-palsy-referral)');
}

const select = (name: string, label: string, options: string[]) => ({ name, label, type: 'select' as const, points: 0, hideOptionPoints: true, selectOptions: [{ label: 'Select an answer', points: -1 }, ...options.map((label, points) => ({ label, points }))] });

export const BELL_PALSY_PROGNOSIS_CALCULATOR: CalculatorDefinition = {
  id: 'bell-palsy-prognosis',
  title: 'Bell Palsy Recovery Counseling',
  subtitle: 'Patient counseling and referral priorities',
  description: 'For clinically assessed Bell palsy. This tool organizes counseling by severity, duration, recovery and eye protection. It does not calculate an individual recovery probability. Use Steps to review the clinical assessment.',
  fields: [
    select('severity', 'Facial weakness', ['Incomplete: some facial movement remains', 'Complete paralysis', 'Uncertain severity or diagnosis']),
    select('time', 'Time since onset', ['First 3 weeks', 'Beyond 3 weeks but less than 3 months', '3 months or longer with residual weakness']),
    select('trajectory', 'Recovery trajectory', ['Early or stable; no improvement yet', 'Improving', 'Worsening']),
    select('eye', 'Eye status', ['Closes completely; no ocular symptoms', 'Incomplete closure; no ocular symptoms', 'Eye pain, photophobia or visual change']),
    { name: 'atypical', label: 'New neurologic signs, bilateral palsy or another atypical feature', type: 'toggle', points: 1, description: 'Overrides routine prognosis counseling; use the appropriate urgent diagnostic pathway.' },
  ],
  results: [],
  thresholdNote: 'No validated prognostic score is calculated. Clinical reassessment and eye protection take precedence over counseling. Atypical findings may require urgent evaluation.',
  citations: [
    'AAO-HNSF. Clinical Practice Guideline: Bell’s Palsy. 2013. https://www.entnet.org/wp-content/uploads/files/Bulletin_BellsExecSummary_Final_102313.pdf',
    'Sullivan FM et al. BELLS randomized trial report. Health Technol Assess. 2009. https://pubmed.ncbi.nlm.nih.gov/19833052/',
    'de Almeida JR et al. Management of Bell palsy: clinical practice guideline. CMAJ. 2014. https://pmc.ncbi.nlm.nih.gov/articles/PMC4150706/',
    'Min YG, Jung KH. Patterns of pontine strokes mimicking Bell’s palsy. BMC Neurol. 2019. https://link.springer.com/article/10.1186/s12883-019-1440-1',
  ],
  computeResult: values => computeBellPalsyPrognosis({ severity: values.severity ?? -1, time: values.time ?? -1, trajectory: values.trajectory ?? -1, eye: values.eye ?? -1, atypical: values.atypical }),
};
