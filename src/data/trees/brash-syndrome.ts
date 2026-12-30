// MedKitt — BRASH Syndrome (bradycardia, renal failure, AV-nodal blocker, shock, hyperkalemia)
// 4 modules: Act Now → Confirm → Treat → Disposition
// Potassium drug doses belong to potassium; overdose antidotes to beta-blocker-od and ccb-od.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const BRASH_SYNDROME_CRITICAL_ACTIONS = [
  { text: 'Treat potassium, heart rate, volume and kidneys at the same time', nodeId: 'brash-start' },
  { text: 'A potassium under 6.5 does not exclude BRASH', nodeId: 'brash-recognize' },
  { text: 'Hold the beta blocker, diltiazem, verapamil and potassium-raising drugs', nodeId: 'brash-potassium' },
  { text: 'Call nephrology early if urine output or potassium does not respond', nodeId: 'brash-dialysis' },
];

export const BRASH_SYNDROME_NODES: DecisionNode[] = [
  {
    id: 'brash-start',
    type: 'info',
    module: 1,
    title: 'BRASH Syndrome',
    body: '[BRASH Syndrome Steps Summary](#/info/brash-syndrome-steps)\n\n**BRASH** is bradycardia, renal failure, AV-nodal blocker, shock and hyperkalemia. The drug and the potassium slow the heart together; low output then injures the kidneys, which raises potassium and drug levels further. [1]\n\n**Now** [1][5]\n\n• Cardiac monitor, pacer pads, 12-lead ECG, IV access\n• Potassium, creatinine, glucose and venous gas at once\n• ECG signs of high potassium or peri-arrest: [IV calcium](#/node/brash-potassium)\n• No pulse: [Bradycardic Arrest](#/tree/bradycardic-arrest)\n\nThe evidence is case reports, case series, reviews and one retrospective cohort. There are no trials. [2][3][4]',
    citation: [1, 2, 3, 4, 5],
    next: 'brash-recognize',
    summary: 'Slow and hypotensive on a nodal blocker with kidney injury: treat all of it',
    safetyLevel: 'critical',
  },
  {
    id: 'brash-recognize',
    type: 'info',
    module: 2,
    title: 'Is This BRASH?',
    body: '**Think of it in any slow, hypotensive patient on a beta blocker, diltiazem or verapamil with kidney injury.** [1]\n\n• Common triggers: dehydration, drugs that raise potassium or injure the kidney, infection, a new or higher dose of a nodal blocker [1][4]\n• Potassium is often only mildly or moderately high: more than half of reported cases were under 6.5 [3]\n• Peaked T waves and a wide QRS are often absent: peaked T waves in 8 of 51 patients in one cohort [4]\n\n| Picture | Points to |\n|---|---|\n| Modest potassium, profound bradycardia, nodal blocker, kidney injury | BRASH |\n| Very high potassium with wide QRS, no nodal blocker | [Hyperkalemia](#/tree/potassium) alone |\n| Large ingestion, normal kidneys and potassium | Overdose: [Beta-Blocker](#/tree/beta-blocker-od) or [Calcium Channel Blocker](#/tree/ccb-od) |\n| Block without these features | [Heart Block](#/tree/heart-block) |\n\nAlso check a digoxin level if the patient takes it: [Digoxin Toxicity](#/tree/digoxin-toxicity). Look for sepsis and acute coronary syndrome.\n\nNone of these fit: [Bradycardia Hub](#/tree/bradycardia-hub)',
    citation: [1, 3, 4],
    next: 'brash-potassium',
    summary: 'Bradycardia out of proportion to the potassium on a nodal blocker',
  },
  {
    id: 'brash-potassium',
    type: 'info',
    module: 3,
    title: 'Potassium First',
    body: '**Give the hyperkalemia treatment now, even if the potassium is only moderately high.** [1]\n\n1. IV calcium for bradycardia or ECG change from potassium. Chloride in arrest or peri-arrest, gluconate otherwise. It can raise the heart rate in hyperkalemic bradycardia. [5] [Calcium gluconate](#/drug/calcium-gluconate/hyperkalemia), [calcium chloride](#/drug/calcium-chloride/hyperkalemia)\n2. Insulin with glucose, and check glucose repeatedly. [1][5] [Insulin](#/drug/regular-insulin/hyperkalemia)\n3. Nebulized beta-agonist. [1][5] [Albuterol](#/drug/albuterol-neb/hyperkalemia)\n4. Remove potassium: diuresis if making urine, a binder, or dialysis. [1][5]\n\nDoses and sequence: [Potassium](#/tree/potassium/node/k-hyper-calcium)\n\n**Stop** the beta blocker, diltiazem, verapamil, digoxin and drugs that raise potassium. [5]',
    citation: [1, 5],
    next: 'brash-drips',
    summary: 'Calcium, insulin with glucose, beta-agonist, removal; hold the drugs',
    safetyLevel: 'critical',
  },
  {
    id: 'brash-drips',
    type: 'info',
    module: 3,
    title: 'Rate and Blood Pressure',
    body: '**Atropine often fails.** [2][5]\n\n• [Atropine](#/drug/atropine/bradycardia) may be tried once while the infusion is prepared\n• Persistent bradycardia and shock: [Epinephrine](#/drug/epinephrine/bradycardia) infusion, which supports rate and pressure [1]\n• Pacing: external pacing may help while potassium is treated, but it can fail to capture. [5] [Pacing settings](#/calculator/pm-tcp-settings), [transvenous pacing](#/tree/pacemaker/node/pm-tvp)\n\n**Not responding**\n\nGlucagon, high-dose insulin and lipid emulsion are advanced options when drug effect dominates. [1] Call poison control at 1-800-222-1222 and use [Beta-Blocker](#/tree/beta-blocker-od) or [Calcium Channel Blocker](#/tree/ccb-od) dosing.',
    citation: [1, 2, 5],
    next: 'brash-kidneys',
    summary: 'Do not rely on atropine; start epinephrine and keep pads on',
    safetyLevel: 'critical',
  },
  {
    id: 'brash-kidneys',
    type: 'info',
    module: 3,
    title: 'Volume and Kidneys',
    body: '**Match fluid to volume status.** [1]\n\n• Dry: isotonic fluid. Fluid choice: [Potassium](#/tree/potassium/node/k-hyper-step2)\n• Overloaded: no fluid; diuresis if making urine [1]\n• Urine output hourly; repeat potassium and creatinine\n• Treat the trigger: infection, obstruction, vomiting or diarrhea, heart failure\n• Kidney workup: [Acute Kidney Injury](#/tree/acute-kidney-injury)\n• Stage it: [KDIGO](#/calculator/aki-kdigo)\n\n**Repeat potassium** at 1, 2, 4, 6 and 24 hours when moderate or severe, and watch glucose after insulin. [5]',
    citation: [1, 5],
    next: 'brash-dialysis',
    summary: 'Fluid only if dry, diuresis if overloaded, serial potassium',
  },
  {
    id: 'brash-dialysis',
    type: 'info',
    module: 3,
    title: 'When to Dialyze',
    body: '**Call nephrology or critical care urgently** for life-threatening hyperkalemia or hyperkalemia that does not respond to medical treatment. [5]\n\n• Dialysis patient with potassium 6.5 or higher: urgent dialysis [5]\n• Oliguria, anuria or advanced kidney failure: plan dialysis early [5]\n• About 1 in 5 reported cases needed kidney replacement and about 1 in 3 needed pacing [3]\n• No renal service on site: critical care, then transfer [5]',
    citation: [3, 5],
    next: 'brash-dispo',
    summary: 'Call early for oliguria or potassium that does not fall',
    safetyLevel: 'warning',
  },
  {
    id: 'brash-dispo',
    type: 'question',
    module: 4,
    title: 'Where does this patient go?',
    body: 'Every patient with BRASH is admitted on a monitor. Choose the level of care.',
    citation: [1, 5],
    options: [
      { label: 'Shock, infusion, pacing, dialysis, or potassium 6.5 or higher not falling', next: 'brash-icu', urgency: 'critical' },
      { label: 'Heart rate and pressure restored, potassium falling, making urine', next: 'brash-monitored' },
    ],
    summary: 'ICU for drips, pacing or dialysis; otherwise a monitored bed',
  },
  {
    id: 'brash-icu',
    type: 'result',
    module: 4,
    title: 'Admit to ICU',
    body: '• Continuous ECG and blood pressure monitoring\n• Potassium and glucose on schedule [5]\n• Nephrology involved\n• Watch for recurrence as temporary potassium shifts wear off [5]',
    recommendation: 'Admit to the ICU for shock, a rate-supporting infusion, pacing, dialysis or potassium that is not falling.',
    citation: [5],
    confidence: 'recommended',
    safetyLevel: 'critical',
  },
  {
    id: 'brash-monitored',
    type: 'result',
    module: 4,
    title: 'Monitored Bed',
    body: '**On the ward** [5]\n\n• Continuous cardiac monitoring\n• Repeat potassium and creatinine\n• Keep nodal blockers and potassium-raising drugs on hold\n\n**Before discharge** [5]\n\n• Review every drug that contributed, and weigh the risk of recurrence before restarting\n• Arrange outpatient potassium and creatinine checks\n• Return for fainting, weakness, confusion, very slow pulse or little urine',
    recommendation: 'Admit to a monitored bed; restart nodal blockers only after the kidneys and potassium recover and the need is reviewed.',
    citation: [5],
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
];

export const BRASH_SYNDROME_NODE_COUNT = BRASH_SYNDROME_NODES.length;

export const BRASH_SYNDROME_MODULE_LABELS = ['Act Now', 'Confirm', 'Treat', 'Disposition'];

export const BRASH_SYNDROME_CITATIONS: Citation[] = [
  { num: 1, text: 'Farkas JD, Long B, Koyfman A, Menson K. BRASH Syndrome: Bradycardia, Renal Failure, AV Blockade, Shock, and Hyperkalemia. J Emerg Med. 2020;59(2):216-223. https://doi.org/10.1016/j.jemermed.2020.05.001' },
  { num: 2, text: 'Shah P, Gozun M, Keitoku K, et al. Clinical characteristics of BRASH syndrome: Systematic scoping review. Eur J Intern Med. 2022;103:57-61. https://doi.org/10.1016/j.ejim.2022.06.002' },
  { num: 3, text: 'Majeed H, Khan U, Khan AM, et al. BRASH Syndrome: A Systematic Review of Reported Cases. Curr Probl Cardiol. 2023;48:101663. https://doi.org/10.1016/j.cpcardiol.2023.101663' },
  { num: 4, text: 'Esteves M, Bragança R, Morais S. Bradycardia, Renal Dysfunction, Atrioventricular Node Blockade, Shock, and Hyperkalemia (BRASH) Syndrome: Clinical Features, Outcomes, and Therapeutic Implications. Cureus. 2026;18(1):e101875. https://pmc.ncbi.nlm.nih.gov/articles/PMC12916453/' },
  { num: 5, text: 'UK Kidney Association. Clinical Practice Guidelines: Treatment of Acute Hyperkalaemia in Adults. Updated July 2026. https://www.ukkidney.org/sites/default/files/documents/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20UPDATED%20JULY%202026_0.pdf' },
];
