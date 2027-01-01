// MedKitt — A-Fib RVR (Atrial Fibrillation with Rapid Ventricular Response) Consult
// Initial assessment → hemodynamic stability → rate/rhythm control → anticoagulation → disposition.
// 6 modules: Initial Assessment → Unstable Pathway → Rate Control → Refractory → Anticoagulation → Disposition
// 27 nodes total.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const AFIB_RVR_CRITICAL_ACTIONS = [
  { text: 'Cardioversion if unstable (shock, ischemia, severe CHF, severe dyspnea with RVR)', nodeId: 'afib-unstable-wpw' },
  { text: 'Diltiazem 0.25 mg/kg IV (15-25mg) over 2 min first-line for rate control', nodeId: 'afib-stable-drugs' },
  { text: 'Check TSH + troponin in ALL patients - thyrotoxicosis and ACS are critical reversible causes', nodeId: 'afib-start' },
  { text: 'CHA2DS2-VASc ≥2 → anticoagulation regardless of rhythm strategy', nodeId: 'afib-cha2ds2vasc' },
  { text: 'New AFib <48h → may cardiovert if no thrombus on TEE, or rate control + anticoagulation + cardiology', nodeId: 'afib-onset-assessment' },
  { text: 'Do NOT cardiovert AFib >48h without TEE or 3 weeks anticoagulation (stroke risk)', nodeId: 'afib-cha2ds2vasc' },
  { text: 'HFrEF (EF ≤40%): CCBs contraindicated (Class 3 Harm) - metoprolol first-line, amiodarone or digoxin if hypotensive', nodeId: 'afib-hfref-drugs' },
  { text: 'Digoxin onset ~3 hours - inadequate for acute RVR, use as adjunct for CHF patients', nodeId: 'afib-refractory-dig' },
  { text: 'Rate controlled on IV drugs: give the first oral dose within 30 minutes; check EF before any diltiazem', nodeId: 'afib-oral-ef' },
];

export const AFIB_RVR_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: INITIAL ASSESSMENT
  // =====================================================================

  {
    id: 'afib-start',
    type: 'info',
    module: 1,
    title: 'A-Fib RVR: Initial Assessment',
    body: '[A-Fib RVR Management Steps](#/info/afib-summary) \u2014 quick-reference for rate control, cardioversion, and anticoagulation.\n\nAtrial fibrillation with rapid ventricular response (RVR) is characterized by an irregularly irregular rhythm with a ventricular rate typically 120\u2013180 bpm. Confirm with 12-lead ECG.\n\nCOMMON PRECIPITANTS\n\u2022 Electrolyte abnormalities (K\u207a, Mg\u00b2\u207a)\n\u2022 Sepsis / infection\n\u2022 Pulmonary embolism\n\u2022 Thyrotoxicosis\n\u2022 Alcohol use / withdrawal\n\u2022 Pain / agitation\n\u2022 Respiratory failure / hypoxia\n\u2022 Underlying cardiac disease (valvular, ischemic, HF)\n\nINITIAL WORKUP (all patients)\n\u2022 12-lead ECG\n\u2022 Electrolytes (K\u207a, Mg\u00b2\u207a)\n\u2022 TSH \u2014 thyrotoxicosis is a critical reversible precipitant\n\u2022 Troponin \u2014 screen for ACS as precipitant\n\u2022 Consider PE workup if clinical suspicion\n\nAlways treat underlying causes alongside rate control. A-Fib RVR is often a symptom of another process \u2014 rate control alone may be insufficient if the precipitant is not addressed.',
    images: [{ src: 'images/afib-rvr/afib-ecg.jpg', alt: 'Atrial fibrillation ECG — two lead rhythm strip', caption: 'AFib: irregularly irregular rhythm, absent P waves, fibrillatory baseline (Wikimedia Commons, CC BY-SA 4.0)' }],
    citation: [1, 3],
    next: 'afib-stability',

    summary: 'Irregularly irregular rhythm 120-180bpm — always treat underlying precipitants alongside rate control',
    skippable: true,
  },

  {
    id: 'afib-stability',
    type: 'question',
    module: 1,
    title: 'Hemodynamic Stability',
    body: 'Is the patient hemodynamically stable?',
    options: [
      {
        label: 'Hemodynamically stable',
        description: 'Adequate BP, perfusion, no acute HF or ischemia. STOP if pre-excitation is suspected (irregular wide-complex rhythm, delta waves, rate >200): do NOT give diltiazem, verapamil, beta-blockers, digoxin, adenosine or amiodarone (risk of VF). If stable, use IV procainamide or IV ibutilide, or elective cardioversion',
        next: 'afib-ef-screen',
      },
      {
        label: 'Hemodynamically unstable',
        description: 'Hypotension, acute HF, ongoing ischemia, altered mental status, or shock',
        next: 'afib-unstable-wpw',
        urgency: 'critical',
      },
    ],

    summary: 'Stable vs unstable determines rate control agents vs immediate cardioversion pathway',
  },

  {
    id: 'afib-ef-screen',
    type: 'question',
    module: 1,
    title: 'Ejection Fraction Assessment',
    body: 'Does the patient have reduced ejection fraction (EF ≤40%)?\n\nThis is critical for rate control agent selection. Calcium channel blockers (diltiazem, verapamil) are **contraindicated** in HFrEF (Class 3: Harm).\n\nCheck:\n• Prior echocardiogram\n• Known history of HFrEF or systolic heart failure\n• Bedside echo if available and EF unknown',
    citation: [1],
    options: [
      {
        label: 'EF ≤40% or HFrEF',
        description: 'Known reduced EF, systolic HF, or dilated cardiomyopathy',
        next: 'afib-hfref-drugs',
        urgency: 'urgent',
      },
      {
        label: 'EF >40% or preserved',
        description: 'Normal EF, HFpEF, or no known cardiomyopathy',
        next: 'afib-stable-drugs',
      },
      {
        label: 'EF unknown',
        description: 'No recent echo available - will proceed cautiously',
        next: 'afib-ef-unknown',
      },
    ],

    summary: 'EF ≤40% = CCBs CONTRAINDICATED (Class 3: Harm) — must know EF before giving diltiazem/verapamil',
    safetyLevel: 'critical',
  },

  {
    id: 'afib-ef-unknown',
    type: 'info',
    module: 1,
    title: 'Unknown EF — Proceed with Caution',
    body: 'EF IS UNKNOWN — SAFE APPROACH\n\nWhen EF is unknown, avoid calcium channel blockers (diltiazem, verapamil) until EF is confirmed >40%.\n\n**Safe first-line options regardless of EF:**\n• [Metoprolol](#/drug/metoprolol) 2.5–5 mg IV q5min (use lower doses if concerned for HF)\n• [Esmolol](#/drug/esmolol) — ultra-short-acting, can rapidly titrate off if hemodynamics worsen\n• IV [Magnesium Sulfate](#/drug/magnesium-sulfate) 2–4g — excellent safety profile\n\n**If possible, obtain bedside echo:**\n• Eyeball EF (normal >55%, mildly reduced 40-55%, reduced ≤40%)\n• [EPSS measurement](#/info/epss-measurement) correlates with EF\n• Look for dilated LV, global hypokinesis\n\nOnce EF is clarified, you can safely add CCBs if EF >40%.',
    citation: [1, 2],
    treatment: {
      firstLine: {
        drug: 'Metoprolol',
        dose: '2.5-5 mg',
        route: 'IV',
        frequency: 'q5min',
        duration: 'Up to 15 mg total',
        notes: 'Use lower doses if concerned for HF',
      },
      alternative: {
        drug: 'Esmolol',
        dose: '500 mcg/kg bolus, then 50-200 mcg/kg/min',
        route: 'IV',
        frequency: 'Continuous infusion',
        duration: 'Until rate controlled',
        notes: 'Ultra-short-acting, can rapidly titrate off if hemodynamics worsen',
      },
      monitoring: 'Heart rate, blood pressure, signs of decompensation. Obtain bedside echo to clarify EF when possible.',
    },
    next: 'afib-rate-controlled',

    summary: 'EF unknown — use metoprolol or esmolol safely; avoid CCBs until EF confirmed >40%; bedside echo to clarify',
    safetyLevel: 'warning',
  },

  {
    id: 'afib-hfref-drugs',
    type: 'info',
    module: 3,
    title: 'First-Line Rate Control in HFrEF (EF ≤40%)',
    body: 'RATE CONTROL IN HEART FAILURE WITH REDUCED EJECTION FRACTION\n\n⚠️ **CONTRAINDICATED in HFrEF:**\n• Diltiazem — Class 3: Harm\n• Verapamil — Class 3: Harm\n• Non-dihydropyridine CCBs worsen HF outcomes and increase mortality\n\n🫁 **DECOMPENSATED HF (pulmonary edema, hypotension, or low-output signs) — use digoxin or amiodarone, not an IV beta-blocker:**\n• IV beta-blockers are negative inotropes and can worsen pulmonary edema and hypotension; the guideline notes decompensated HF and hypotension may limit otherwise effective agents\n• [Digoxin](#/drug/digoxin/a-fib rate control) 0.25–0.5 mg IV — Class 2a when beta-blockers are ineffective or contraindicated\n• [Amiodarone](#/drug/amiodarone/a-fib rate control) 150 mg IV over 10 min, then 1 mg/min — Class 2b in decompensated HF or critical illness; weigh the risk of chemical cardioversion and stroke if not anticoagulated\n• Shock or ongoing ischemia: synchronized cardioversion\n\n**FIRST-LINE (compensated HFrEF) — Beta-Blockers:**\n• [Metoprolol](#/drug/metoprolol) 2.5–5 mg IV q5min, up to 15 mg total\n• Not in decompensated HF (see above)\n• [Esmolol](#/drug/esmolol) if rapid titration needed or hemodynamic uncertainty\n• Beta-blockers are guideline-directed therapy for HFrEF — safe when carefully dosed\n\n**SECOND-LINE — Digoxin:**\n• [Digoxin](#/drug/digoxin/a-fib rate control) 0.25–0.5 mg IV\n• Particularly useful in HFrEF — positive inotropic effect may be beneficial\n• Slow onset (~3 hours) — use as adjunct, not sole agent\n• Use low doses to avoid toxicity\n\n**ALTERNATIVE — Amiodarone:**\n• [Amiodarone](#/drug/amiodarone/a-fib rate control) 150 mg IV bolus, then 1 mg/min\n• Hemodynamically stable, safe in HFrEF\n• May achieve chemical cardioversion\n• Consider if beta-blocker contraindicated or insufficient\n\n**ADJUNCTIVE:**\n• IV [Magnesium Sulfate](#/drug/magnesium-sulfate) 2–4g — safe in all patients',
    citation: [1, 2, 3],
    treatment: {
      firstLine: {
        drug: 'Metoprolol',
        dose: '2.5-5 mg',
        route: 'IV',
        frequency: 'q5min',
        duration: 'Up to 15 mg total',
        notes: 'Compensated HFrEF only. In decompensated HF use digoxin or IV amiodarone instead. Guideline-directed therapy for HFrEF.',
      },
      alternative: {
        drug: 'Amiodarone',
        dose: '150 mg bolus, then 1 mg/min infusion',
        route: 'IV',
        frequency: 'Bolus over 10 min, then continuous',
        duration: 'Until rate controlled or cardioversion achieved',
        notes: 'Hemodynamically stable, safe in HFrEF. May achieve chemical cardioversion.',
      },
      monitoring: 'Heart rate, blood pressure, signs of HF decompensation. Avoid CCBs (Class 3: Harm).',
    },
    next: 'afib-hfref-controlled',

    summary: 'CCBs CONTRAINDICATED in HFrEF — metoprolol if compensated; decompensated heart failure: digoxin (2a) or IV amiodarone (2b), not a beta-blocker; IV Mg as adjunct',
    safetyLevel: 'critical',
  },

  {
    id: 'afib-hfref-controlled',
    type: 'question',
    module: 3,
    title: 'HFrEF Rate Control Assessment',
    body: 'Is the ventricular rate now controlled?\n\nTarget heart rate in HFrEF:\n• <110 bpm is reasonable initial target\n• Titrate to symptom control — some patients tolerate higher rates\n• Avoid aggressive rate control that worsens cardiac output\n• If hypotensive, prioritize digoxin + amiodarone over beta-blockers',
    options: [
      {
        label: 'Yes — Rate controlled',
        description: 'Heart rate at target, symptoms improved',
        next: 'afib-oral-hfref',
      },
      {
        label: 'No — Rate still uncontrolled',
        description: 'Heart rate remains above target despite first-line agent',
        next: 'afib-hfref-refractory',
        urgency: 'urgent',
      },
    ],

    summary: 'Target HR<110 in HFrEF — avoid aggressive rate control that worsens cardiac output',
  },

  {
    id: 'afib-hfref-refractory',
    type: 'question',
    module: 4,
    title: 'HFrEF — Refractory Rate Control',
    body: 'Select second-line intervention for refractory rate control in HFrEF.\n\n⚠️ Remember: Calcium channel blockers remain **contraindicated**.\n\nRe-evaluate for underlying causes (volume overload, ischemia, infection). Ensure adequate trial of first-line agent.',
    options: [
      {
        label: 'Add Digoxin',
        description: 'Positive inotropy may help in HFrEF. Use if beta-blocker causing hypotension.',
        next: 'afib-refractory-dig',
      },
      {
        label: 'Add IV Magnesium',
        description: 'Safe adjunct. Blocks slow Ca channels at AV node.',
        next: 'afib-refractory-mg',
      },
      {
        label: 'Switch to Amiodarone',
        description: 'Hemodynamically stable. May achieve cardioversion.',
        next: 'afib-refractory-amio',
      },
      {
        label: 'Consider Cardioversion',
        description: 'When rate control strategy has failed in decompensated HF.',
        next: 'afib-hfref-cardioversion',
      },
    ],

    summary: 'CCBs still contraindicated — escalate with digoxin, IV Mg, amiodarone, or cardioversion for decompensated HF',
  },

  {
    id: 'afib-hfref-cardioversion',
    type: 'info',
    module: 4,
    title: 'Cardioversion in HFrEF',
    body: 'RHYTHM CONTROL IN HFrEF\n\nCardioversion may be particularly beneficial in HFrEF:\n• Loss of atrial kick worsens cardiac output\n• Tachycardia-induced cardiomyopathy may be reversible\n• Rhythm control may improve HF symptoms\n\n**Procedure:**\n1. Sedation with [Midazolam](#/drug/midazolam) or ketamine/midazolam\n2. Synchronized cardioversion at 200J biphasic\n3. [Amiodarone](#/drug/amiodarone/a-fib rate control) infusion post-cardioversion to maintain sinus\n\n**Anticoagulation consideration:**\n• If AF duration >48 hours and not anticoagulated, consider TEE first\n• Or anticoagulate for ≥3 weeks before elective cardioversion\n• Emergent cardioversion if hemodynamically compromised regardless of duration',
    citation: [1, 2, 3],
    treatment: {
      firstLine: {
        drug: 'Midazolam',
        dose: '3-5 mg',
        route: 'IV',
        frequency: 'Bolus, additional 2 mg q2min PRN',
        duration: 'Until adequate sedation for cardioversion',
        notes: 'For procedural sedation. Flumazenil 0.5-1 mg IV available for reversal.',
      },
      alternative: {
        drug: 'Amiodarone',
        dose: '150 mg bolus, then 1 mg/min infusion',
        route: 'IV',
        frequency: 'Bolus over 10 min, then continuous',
        duration: 'Continue until critical illness resolves',
        notes: 'Post-cardioversion to maintain sinus rhythm.',
      },
      monitoring: 'Rhythm, blood pressure, respiratory status during sedation. Monitor for AF recurrence post-cardioversion.',
    },
    next: 'afib-refractory-reassess',

    summary: 'Cardioversion beneficial in HFrEF — loss of atrial kick worsens CO; amiodarone post-cardioversion to maintain sinus',
  },

  // =====================================================================
  // MODULE 2: UNSTABLE PATHWAY
  // =====================================================================

  {
    id: 'afib-unstable-wpw',
    type: 'question',
    module: 2,
    title: 'WPW / Pre-Excitation Screen',
    body: 'Is there evidence of WPW / pre-excitation syndrome?\n\nLook for: irregular wide-complex tachycardia, rate >200, variable QRS morphology, delta waves on prior ECG. WPW + A-Fib is a life-threatening emergency.',
    options: [
      {
        label: 'Yes \u2014 WPW / pre-excitation suspected',
        description: 'Irregular wide-complex tachycardia, delta waves, rate >200',
        next: 'afib-wpw-result',
        urgency: 'critical',
      },
      {
        label: 'No \u2014 No pre-excitation',
        description: 'Standard A-Fib RVR without accessory pathway',
        next: 'afib-cardioversion-protocol',
      },
    ],

    summary: 'WPW+AFib = life-threatening — AV nodal blockers ABSOLUTELY CONTRAINDICATED (may cause VF)',
    safetyLevel: 'critical',
  },

  {
    id: 'afib-wpw-result',
    type: 'result',
    module: 2,
    title: 'WPW + A-Fib Management',
    body: 'WPW with atrial fibrillation is a life-threatening emergency.\n\nAV nodal blocking agents are ABSOLUTELY CONTRAINDICATED \u2014 including beta-blockers, calcium channel blockers, digoxin, and IV amiodarone. These agents may paradoxically accelerate ventricular response through the accessory pathway and precipitate ventricular fibrillation.',
    recommendation: 'Immediate [synchronized cardioversion](#/info/cardioversion-afib) (200J biphasic). If cardioversion is not immediately available, [Procainamide](#/drug/procainamide/wpw) may be used as a temporizing measure.',
    confidence: 'definitive',
    citation: [2, 3],
    treatment: {
      firstLine: {
        drug: 'Synchronized Cardioversion',
        dose: '200J biphasic',
        route: 'External defibrillator',
        frequency: 'Once, escalate energy if unsuccessful',
        duration: 'Immediate',
        notes: 'First-line treatment for WPW + A-Fib. AV nodal blockers are contraindicated.',
      },
      alternative: {
        drug: 'Procainamide',
        dose: '20-50 mg/min',
        route: 'IV',
        frequency: 'Continuous infusion',
        duration: 'Until arrhythmia resolves, max 17 mg/kg',
        notes: 'Use only if cardioversion not immediately available. Hold if QRS widens >50% or hypotension.',
      },
      monitoring: 'Continuous cardiac monitoring. Watch for conversion to VF. Have defibrillator ready.',
    },
  },

  {
    id: 'afib-cardioversion-protocol',
    type: 'info',
    module: 2,
    title: 'Synchronized Cardioversion Protocol',
    body: 'SYNCHRONIZED CARDIOVERSION PROTOCOL\n\n1. PREPARATION\n\u2022 Confirm synchronization is enabled on defibrillator\n\u2022 Apply pads: anterior/lateral placement preferred (EPIC trial)\n\u2022 Hyperinflation may impair conduction \u2014 cardiovert at end-expiration if possible\n\n2. SEDATION\n\u2022 Midazolam 3\u20135 mg IV bolus, additional 2 mg q2min PRN to adequate sedation\n\u2022 Alternative: MidaKet for patients resistant to midazolam\n\u2022 Flumazenil available for reversal: 0.2 mg IV over 15 s, repeat 0.2 mg every 60 s as needed, max 1 mg total\n\n3. CARDIOVERSION\n\u2022 Start at 200J biphasic (use maximal energy available)\n\u2022 Escalate energy if initial attempt unsuccessful\n\n4. POST-CARDIOVERSION\n\u2022 Consider [Amiodarone](#/drug/amiodarone/a-fib rate control) to maintain sinus rhythm (150mg IV bolus, then 1 mg/min infusion)\n\u2022 Consider IV [Magnesium Sulfate](#/drug/magnesium-sulfate) 2\u20134g to enhance cardioversion success\n\u2022 If cardioversion not immediately feasible, IV [Amiodarone](#/drug/amiodarone/a-fib rate control) may be used as temporizing measure',
    citation: [1, 2, 5],
    treatment: {
      firstLine: {
        drug: 'Midazolam',
        dose: '3-5 mg',
        route: 'IV',
        frequency: 'Bolus, additional 2 mg q2min PRN',
        duration: 'Until adequate sedation',
        notes: 'For procedural sedation. Flumazenil 0.5-1 mg IV available for reversal.',
      },
      alternative: {
        drug: 'Amiodarone',
        dose: '150 mg bolus, then 1 mg/min infusion',
        route: 'IV',
        frequency: 'Bolus over 10 min, then continuous',
        duration: 'Continue post-cardioversion to maintain sinus',
        notes: 'IV Magnesium 2-4g may enhance cardioversion success.',
      },
      monitoring: 'Respiratory status during sedation. Cardiac rhythm post-cardioversion. Watch for AF recurrence.',
    },
    next: 'afib-cardioversion-result',

    summary: 'Synchronized 200J biphasic, sedate with midazolam, amiodarone post-conversion to maintain sinus rhythm',
  },

  {
    id: 'afib-cardioversion-result',
    type: 'result',
    module: 2,
    title: 'Post-Cardioversion Management',
    body: 'Patient has undergone or is undergoing cardioversion for hemodynamically unstable A-Fib RVR.',
    recommendation: 'Continue [Amiodarone](#/drug/amiodarone/a-fib rate control) infusion to prevent recurrence. Monitor for reversion to A-Fib. Treat underlying precipitants (sepsis, PE, electrolyte abnormalities). Consider anticoagulation assessment once stabilized.',
    confidence: 'recommended',
    citation: [1],
    treatment: {
      firstLine: {
        drug: 'Amiodarone',
        dose: '150 mg bolus, then 1 mg/min infusion',
        route: 'IV',
        frequency: 'Continuous infusion',
        duration: '1 mg/min for 6 h, then reduce to 0.5 mg/min; continue until critical illness resolves or oral amiodarone is started',
        notes: 'Continue infusion to prevent AF recurrence. May re-bolus 150 mg PRN.',
      },
      monitoring: 'Continuous cardiac monitoring for AF recurrence. Treat underlying precipitants (sepsis, PE, electrolyte abnormalities).',
    },
  },

  // =====================================================================
  // MODULE 3: STABLE \u2014 RATE CONTROL
  // =====================================================================

  {
    id: 'afib-stable-drugs',
    type: 'info',
    module: 3,
    title: 'First-Line Rate Control Agents',
    body: 'FIRST-LINE AGENTS FOR RATE CONTROL\n\nBeta-Blockers (Class 1 recommendation):\n\u2022 [Metoprolol](#/drug/metoprolol) \u2014 2.5\u20135 mg IV q5min, up to 15 mg total\n\u2022 [Esmolol](#/drug/esmolol) \u2014 Ultra-short-acting, ideal when rapid titration needed\n\u2022 COPD: cardioselective agents (metoprolol, esmolol) are usually tolerated, but selectivity is not absolute. Use the lowest effective dose, avoid in active bronchospasm or asthma, and have a bronchodilator available\n\u2022 Preferred in CAD or compensated HFrEF\n\u2022 Use cautiously in decompensated heart failure\n\nCalcium Channel Blockers:\n\u2022 [Diltiazem](#/drug/diltiazem) \u2014 0.25 mg/kg IV bolus, onset within minutes\n\u2022 [Verapamil](#/drug/verapamil) \u2014 Alternative CCB, less commonly used\n\u2022 90% rate control vs 74% with amiodarone or digoxin\n\u2022 \u26a0\ufe0f CONTRAINDICATED if EF \u226440% or decompensated HF (Class 3: Harm)\n\u2022 Obtain echo or check history for EF if unknown\n\nAdjunctive:\n\u2022 IV [Magnesium Sulfate](#/drug/magnesium-sulfate) \u2014 Reasonable to add (Class 2a). Blocks slow Ca channels at AV node with minimal toxicity.\n\n\u26a0\ufe0f Do NOT combine beta-blockers with calcium channel blockers \u2014 risk of synergistic hypotension.',
    citation: [1, 2, 4],
    treatment: {
      firstLine: {
        drug: 'Diltiazem',
        dose: '0.25 mg/kg',
        route: 'IV',
        frequency: 'Bolus over 2 min; if response inadequate after 15 min, second bolus 0.35 mg/kg over 2 min',
        duration: 'Until rate controlled',
        notes: 'Onset within minutes. 90% rate control. Contraindicated if EF ≤40% or decompensated HF.',
      },
      alternative: {
        drug: 'Metoprolol',
        dose: '2.5-5 mg',
        route: 'IV',
        frequency: 'q5min',
        duration: 'Up to 15 mg total',
        notes: 'Safe in COPD. Preferred in CAD or compensated HFrEF. Use cautiously in decompensated HF.',
      },
      monitoring: 'Heart rate, blood pressure. Do NOT combine beta-blockers with CCBs (synergistic hypotension). IV Magnesium 2-4g may be added as adjunct.',
    },
    next: 'afib-rate-controlled',

    summary: 'Diltiazem 0.25mg/kg IV (90% rate control) or metoprolol 2.5-5mg IV — do NOT combine BB with CCB',
    safetyLevel: 'warning',
  },

  {
    id: 'afib-rate-controlled',
    type: 'question',
    module: 3,
    title: 'Rate Control Assessment',
    body: 'Is the ventricular rate now controlled?\n\nTarget heart rate:\n\u2022 ICU / critically ill: <130 bpm may be reasonable\n\u2022 Outpatient / stable: <100\u2013110 bpm (RACE II trial)\n\u2022 Titrate primarily to control symptoms rather than strict targets\n\u2022 Some patients may benefit from mild compensatory tachycardia \u2014 do not aggressively normalize if rate is due to underlying process',
    options: [
      {
        label: 'Yes \u2014 Rate controlled',
        description: 'Heart rate at target, symptoms improved',
        next: 'afib-oral-ef',
      },
      {
        label: 'No \u2014 Rate still uncontrolled',
        description: 'Heart rate remains above target despite first-line agent',
        next: 'afib-refractory',
        urgency: 'urgent',
      },
    ],

    summary: 'Target HR<110 for stable outpatients (RACE II); ICU may tolerate <130; titrate to symptoms not strict targets',
  },

  {
    id: 'afib-oral-ef',
    type: 'question',
    module: 3,
    title: 'Oral Dose After IV Rate Control',
    body: 'Diltiazem is contraindicated with an EF of 40% or lower or decompensated heart failure. [1]',
    citation: [1, 11],
    options: [
      {
        label: 'EF above 40%',
        description: 'Confirmed by echo or records, and no decompensated heart failure',
        next: 'afib-oral-preserved',
      },
      {
        label: 'EF 40% or lower, or not known',
        description: 'Also use this for decompensated heart failure',
        next: 'afib-oral-hfref',
        urgency: 'urgent',
      },
    ],

    summary: 'Confirm the EF before any oral diltiazem',
    safetyLevel: 'critical',
  },

  {
    id: 'afib-oral-preserved',
    type: 'question',
    module: 3,
    title: 'Oral Dose After IV Rate Control: EF Above 40%',
    body: '**Give the first oral dose within 30 minutes of rate control, using the class of the IV drug that worked.** [11]\n\nThis is the first oral maintenance dose, not a load. [1]\n\n| IV drug that worked | First oral dose | Then |\n|---|---|---|\n| Diltiazem bolus | Diltiazem immediate-release 30-60 mg PO | 30-60 mg four times daily, or extended-release 120-240 mg daily |\n| Metoprolol | Metoprolol tartrate 25-50 mg PO | 25-50 mg twice daily |\n\nBolus and metoprolol doses: [11]\n\n**Before the dose**\n• Pre-excitation (WPW): no AV node blocker, oral or IV. [1]\n• Resting heart rate controlled and blood pressure adequate. [11]\n• No oral diltiazem if systolic BP is below 90, or with sick sinus syndrome or 2nd or 3rd degree AV block without a pacemaker. [13]\n• No oral metoprolol if systolic BP is below 100, or with severe bradycardia, 2nd or 3rd degree heart block or decompensated heart failure. [14]\n\n**Already on a rate-control drug**\n• Stay with the same class. [11]\n• The guidelines do not say how much to add to the home dose.\n• Do not combine a beta-blocker with diltiazem or verapamil. [13]\n\n**Diltiazem infusion**\nTotal oral diltiazem per day, as tablets or extended-release capsules: [12]\n\n| Infusion rate | Oral diltiazem per day |\n|---|---|\n| 3 mg/h | 120 mg |\n| 5 mg/h | 180 mg |\n| 7 mg/h | 240 mg |\n| 11 mg/h | 360 mg |\n\n• The label gives no equivalent for other rates, including any rate above 11 mg/h. [12]\n• Stopping the infusion (practice advice from a pharmacy article, not a guideline): give the first oral dose about 1 hour before you plan to stop. After that hour, lower the rate slowly in 2.5 mg/h steps until off. [18]\n\n**Esmolol infusion**\nFor the oral drug, use the metoprolol row above. [11]\n\n1. 30 minutes after the first oral dose, cut the esmolol rate by half. [16]\n2. After the second oral dose, watch the response. [16]\n3. If control holds for the first hour, stop esmolol. [16]\n\n**Digoxin**\n• Check creatinine and potassium before any digoxin dose. The label sets the daily dose by creatinine clearance and weight, and low potassium raises toxicity. [17]\n• Oral maintenance 0.0625-0.25 mg once daily. [1]\n• Use a smaller dose with kidney impairment and choose carefully in older patients. [17]\n• No source gives the timing of the first oral dose after an IV load.\n\n**Amiodarone**\n• Amiodarone: no source supports oral amiodarone for rate control in the ED. Continue the IV infusion and decide with cardiology. [1]',
    citation: [1, 11, 12, 13, 14, 16, 17, 18],
    options: [
      {
        label: 'Next: AF onset',
        description: 'New-onset or known AF, then anticoagulation',
        next: 'afib-onset-assessment',
      },
      {
        label: 'Known AF or over 48 hours',
        description: 'Go straight to CHA\u2082DS\u2082-VASc',
        next: 'afib-cha2ds2vasc',
      },
    ],
  },

  {
    id: 'afib-oral-hfref',
    type: 'question',
    module: 3,
    title: 'Oral Dose After IV Rate Control: EF 40% or Lower or Not Known',
    body: '**Known EF of 40% or lower: no diltiazem or verapamil, including a home dose.** [1]\n\n**EF not known: hold home diltiazem or verapamil until the echo.**\n\nGive the first oral dose within 30 minutes of rate control. [11]\nThis is the first oral maintenance dose, not a load. [1]\n\nIf the EF is not yet known, use this card until an echo shows it is above 40%.\n\n| Patient | Oral drug | Dose |\n|---|---|---|\n| EF not known, or compensated heart failure, controlled on IV metoprolol or esmolol | Metoprolol tartrate | 25-50 mg PO within 30 min, then 25-50 mg twice daily [11] |\n| Decompensated | Digoxin, no beta-blocker | 0.0625-0.25 mg once daily |\n\nDigoxin dose: [1]\n\n**Beta-blocker (compensated only)**\n• Succinate 12.5-25 mg once daily is the heart failure starting dose, for the admitting team once other heart failure drugs are stable. It is not an ED rate-control dose. [15]\n• Already on a beta-blocker: stay with it. [11] The guidelines do not say how much to add to the home dose.\n• No oral metoprolol if systolic BP is below 100, or with severe bradycardia, 2nd or 3rd degree heart block or decompensated heart failure. [14]\n\n**Digoxin**\n• Check creatinine and potassium before any digoxin dose. The label sets the daily dose by creatinine clearance and weight, and low potassium raises toxicity. [17]\n• Use a smaller dose with kidney impairment and choose carefully in older patients. [17]\n• No source gives the timing of the first oral dose after an IV load.\n\n**Esmolol infusion (compensated only)**\n1. 30 minutes after the first oral beta-blocker dose, cut the esmolol rate by half. [16]\n2. After the second oral dose, watch the response. [16]\n3. If control holds for the first hour, stop esmolol. [16]\n\n**Amiodarone**\n• Amiodarone: no source supports oral amiodarone for rate control in the ED. Continue the IV infusion and decide with cardiology. [1]',
    citation: [1, 11, 14, 15, 16, 17],
    options: [
      {
        label: 'Next: AF onset',
        description: 'New-onset or known AF, then anticoagulation',
        next: 'afib-onset-assessment',
      },
      {
        label: 'Known AF or over 48 hours',
        description: 'Go straight to CHA\u2082DS\u2082-VASc',
        next: 'afib-cha2ds2vasc',
      },
    ],
    safetyLevel: 'critical',
  },

  // =====================================================================
  // MODULE 4: REFRACTORY RATE CONTROL
  // =====================================================================

  {
    id: 'afib-refractory',
    type: 'question',
    module: 4,
    title: 'Refractory Rate Control',
    body: 'Select second-line intervention for refractory rate control.\n\nFirst-line agent was insufficient. Re-evaluate for underlying causes (sepsis, hypovolemia, pain, PE). Ensure adequate trial of first-line agent before escalating.\n\n\u26a0\ufe0f Avoid combining beta-blockers with calcium channel blockers.',
    options: [
      {
        label: 'Add IV Magnesium',
        description: 'Blocks slow Ca channels at AV node. Excellent safety profile.',
        next: 'afib-refractory-mg',
      },
      {
        label: 'Add Digoxin',
        description: 'Adjunctive when hypotension limits beta-blocker/CCB titration.',
        next: 'afib-refractory-dig',
      },
      {
        label: 'Switch to Amiodarone',
        description: 'More hemodynamically stable. May achieve cardioversion.',
        next: 'afib-refractory-amio',
      },
      {
        label: 'Consider Rhythm Control',
        description: 'When rate control strategy has failed.',
        next: 'afib-rhythm-control',
      },
    ],

    summary: 'Re-evaluate underlying causes; add IV Mg, digoxin, amiodarone, or consider cardioversion — avoid BB+CCB combo',
  },

  {
    id: 'afib-refractory-mg',
    type: 'info',
    module: 4,
    title: 'Add IV Magnesium',
    body: 'IV [Magnesium Sulfate](#/drug/magnesium-sulfate)\n\n\u2022 2\u20134 grams IV bolus, may follow with continuous infusion\n\u2022 Blocks slow calcium channels in SA and AV nodes\n\u2022 Minimal toxicity \u2014 one meta-analysis detected no adverse events\n\u2022 Even if cardioversion doesn\u2019t occur, magnesium reduces heart rate and augments efficacy of other antiarrhythmics\n\u2022 GFR <30 mL/min or oliguria: risk of magnesium intoxication. Avoid continuous infusion. If a bolus is judged necessary, use caution: monitor serum magnesium, check knee reflexes and urine output (at least 100 mL over the prior 4 h) before each dose, and have IV calcium ready. Label maximum in severe renal insufficiency: 20 g/48 h\n\u2022 Target serum level ~3\u20134 mg/dL for optimal antiarrhythmic effect',
    citation: [1, 6],
    treatment: {
      firstLine: {
        drug: 'Magnesium Sulfate',
        dose: '2-4 grams',
        route: 'IV',
        frequency: 'Bolus, may follow with continuous infusion',
        duration: 'Target serum level 3-4 mg/dL',
        notes: 'Blocks slow Ca channels at SA/AV nodes. Minimal toxicity. Augments efficacy of other antiarrhythmics.',
      },
      monitoring: 'Serum magnesium level (target 3-4 mg/dL). GFR <30 mL/min or oliguria: no continuous infusion; a bolus only with these precautions: check level, knee reflexes and urine output first, and have IV calcium ready.',
    },
    next: 'afib-refractory-reassess',

    summary: 'IV Mg 2-4g — blocks slow Ca channels with minimal toxicity; augments other antiarrhythmics; no infusion if GFR <30',
  },

  {
    id: 'afib-refractory-dig',
    type: 'info',
    module: 4,
    title: 'Add Digoxin',
    body: '[Digoxin](#/drug/digoxin/a-fib rate control)\n\n\u2022 Useful when hypotension limits further titration of beta-blockers or CCBs\n\u2022 Slow onset: ~3 hours to achieve rate control (vs 5 min for diltiazem)\n\u2022 Limited efficacy during exertion \u2014 slows primarily resting heart rate\n\u2022 \u26a0\ufe0f Post hoc analyses associate digoxin with increased mortality in A-Fib\n\u2022 Use at low doses, typically in combination with other AV nodal agents\n\u2022 May be particularly useful in patients with concurrent heart failure',
    citation: [1, 2, 3],
    treatment: {
      firstLine: {
        drug: 'Digoxin',
        dose: '0.25-0.5 mg',
        route: 'IV',
        frequency: 'Once',
        duration: 'Onset ~3 hours',
        notes: 'Useful when hypotension limits BB/CCB titration. Use low doses. Slows primarily resting HR.',
      },
      monitoring: 'Heart rate, digoxin level (if continued). Caution: post hoc analyses associate with increased mortality in A-Fib. Use in combination with other AV nodal agents.',
    },
    next: 'afib-refractory-reassess',

    summary: 'Digoxin 0.25-0.5mg IV — slow onset ~3h, use as adjunct; useful when hypotension limits BB/CCB titration',
  },

  {
    id: 'afib-refractory-amio',
    type: 'info',
    module: 4,
    title: 'Switch to Amiodarone',
    body: '[Amiodarone](#/drug/amiodarone/a-fib rate control)\n\n\u2022 Load with 150 mg IV bolus over 10 min, then 1 mg/min infusion\n\u2022 May need to re-bolus 150 mg x2\u20133 (total 150\u2013450 mg in boluses)\n\u2022 More hemodynamically stable than beta-blockers or CCBs\n\u2022 May cause chemical cardioversion, with a risk of stroke if not anticoagulated. If AF has lasted ≥48 h or duration is unknown, weigh this risk before using it for rate control; do not use it for elective conversion without 3 weeks of uninterrupted therapeutic anticoagulation or imaging to exclude intracardiac thrombus\n\u2022 74% rate control achieved in clinical trials\n\u2022 \u26a0\ufe0f Do not conclude amiodarone has failed without adequate re-bolusing\n\u2022 If cardioversion occurs, continue infusion until critical illness resolves',
    citation: [1, 2, 5],
    treatment: {
      firstLine: {
        drug: 'Amiodarone',
        dose: '150 mg bolus, then 1 mg/min infusion',
        route: 'IV',
        frequency: 'Bolus over 10 min, then continuous',
        duration: 'Continue until rate controlled or critical illness resolves',
        notes: 'May need to re-bolus 150 mg x2-3 (total 150-450 mg in boluses). Do not conclude failure without adequate re-bolusing.',
      },
      monitoring: '74% rate control in trials. More hemodynamically stable than BBs or CCBs. May achieve chemical cardioversion.',
    },
    next: 'afib-refractory-reassess',

    summary: 'Amiodarone 150mg IV bolus then 1mg/min — hemodynamically stable, may achieve cardioversion; re-bolus if needed',
  },

  {
    id: 'afib-rhythm-control',
    type: 'info',
    module: 4,
    title: 'Consider Rhythm Control',
    body: 'RHYTHM CONTROL STRATEGY\n\nConsider when rate control strategy has failed or in new-onset AF where conversion is desirable.\n\nStepwise approach:\n1. IV [Magnesium Sulfate](#/drug/magnesium-sulfate) infusion (front-line, excellent safety)\n2. [Amiodarone](#/drug/amiodarone/a-fib rate control) if magnesium alone insufficient\n3. DC cardioversion (especially in intubated patients)\n\nFactors favoring rhythm control:\n\u2022 New-onset AF (NOAF) \u2014 likely to revert\n\u2022 Pulmonary hypertension, mitral stenosis, diastolic dysfunction\n\u2022 Heart failure with reduced EF\n\u2022 Failure of rate control\n\nFactors favoring rate control:\n\u2022 Chronic/longstanding AF\n\u2022 Onset >48 hours without anticoagulation\n\u2022 Ongoing severe physiological stress',
    citation: [1, 3, 7],
    treatment: {
      firstLine: {
        drug: 'Magnesium Sulfate',
        dose: '2-4 grams',
        route: 'IV',
        frequency: 'Bolus, then continuous infusion',
        duration: 'Target serum 3-4 mg/dL',
        notes: 'Front-line for rhythm control. Excellent safety profile.',
      },
      alternative: {
        drug: 'Amiodarone',
        dose: '150 mg bolus, then 1 mg/min infusion',
        route: 'IV',
        frequency: 'Continuous',
        duration: 'Until cardioversion or rate control',
        notes: 'Add if magnesium alone insufficient. DC cardioversion if both fail (especially in intubated patients).',
      },
      monitoring: 'Rhythm for conversion. Factors favoring rhythm control: NOAF, pulmonary HTN, mitral stenosis, HFrEF, rate control failure.',
    },
    next: 'afib-refractory-reassess',

    summary: 'Rhythm control stepwise: IV Mg → amiodarone → DC cardioversion; favored for NOAF, pulm HTN, HFrEF',
  },

  {
    id: 'afib-refractory-reassess',
    type: 'question',
    module: 4,
    title: 'Post-Intervention Reassessment',
    body: 'Is the rate now controlled after second-line intervention?',
    options: [
      {
        label: 'Yes \u2014 Rate controlled',
        description: 'Heart rate at target, symptoms improved',
        next: 'afib-oral-ef',
      },
      {
        label: 'No \u2014 Still refractory',
        description: 'Consider combining agents or rhythm control if not yet attempted',
        next: 'afib-refractory',
        urgency: 'urgent',
      },
      {
        label: 'No, and EF 40% or lower',
        description: 'Low-EF options, including cardioversion. No diltiazem or verapamil.',
        next: 'afib-hfref-refractory',
        urgency: 'urgent',
      },
    ],

    summary: 'Reassess after second-line agent — if still refractory, combine agents or try rhythm control',
  },

  // =====================================================================
  // MODULE 5: AF ONSET & ANTICOAGULATION
  // =====================================================================

  {
    id: 'afib-onset-assessment',
    type: 'question',
    module: 5,
    title: 'AF Onset Assessment',
    body: 'Is this new-onset AF or known/chronic AF?\n\nDistinguishing onset is important for anticoagulation decisions and rhythm control candidacy.\n\nNew-onset AF (NOAF): First episode, occurring during current hospitalization or acute illness. Often reverts spontaneously as underlying cause resolves.\n\nKnown/Chronic AF: Pre-existing AF documented prior to current presentation, or AF duration >48 hours.',
    options: [
      {
        label: 'New-onset AF (NOAF)',
        description: 'First episode during current illness/hospitalization',
        next: 'afib-noaf-anticoag',
      },
      {
        label: 'Known/Chronic AF or onset >48 hours',
        description: 'Pre-existing AF or duration exceeds 48 hours',
        next: 'afib-cha2ds2vasc',
      },
    ],

    summary: 'New-onset AF often reverts with illness resolution; chronic AF needs CHA2DS2-VASc anticoagulation assessment',
  },

  {
    id: 'afib-noaf-anticoag',
    type: 'info',
    module: 5,
    title: 'NOAF \u2014 Anticoagulation Considerations',
    body: 'NEW-ONSET AF IN CRITICAL ILLNESS\n\nAnticoagulation is generally NOT recommended for NOAF:\n\u2022 Retrospective studies show anticoagulation increases bleeding risk without reducing stroke incidence\n\u2022 Most patients with NOAF will revert to sinus rhythm as critical illness resolves\n\u2022 Survey of UK intensivists: 64% do not routinely anticoagulate NOAF\n\nExceptions \u2014 consider anticoagulation if:\n\u2022 AF persists >48 hours\n\u2022 High stroke risk with low bleeding risk\n\u2022 AF continues beyond resolution of acute illness\n\nIf AF persists for weeks, reassess with [CHA\u2082DS\u2082-VASc scoring](#/calculator/cha2ds2vasc) as chronic AF management becomes appropriate.',
    citation: [3, 8, 9],
    next: 'afib-disposition',

    summary: 'NOAF: anticoagulation generally NOT recommended — increases bleeding without reducing stroke; most revert to sinus',
  },

  {
    id: 'afib-cha2ds2vasc',
    type: 'info',
    module: 5,
    title: 'CHA\u2082DS\u2082-VASc Assessment',
    body: 'ANTICOAGULATION FOR KNOWN/CHRONIC AF\n\nAssess stroke risk using [CHA\u2082DS\u2082-VASc score](#/calculator/cha2ds2vasc):\n\nAnticoagulation Recommendations:\n\u2022 Score \u22652 (men) or \u22653 (women) \u2192 Anticoagulate (strong recommendation)\n\u2022 Score 1 (men) or 2 (women) \u2192 Consider anticoagulation\n\u2022 Score 0 (men) or 1 (women) \u2192 May omit anticoagulation\n\nPreferred agents: [Apixaban](#/drug/apixaban/atrial fibrillation), [Rivaroxaban](#/drug/rivaroxaban/atrial fibrillation) (DOACs preferred over warfarin)\n\n\u26a0\ufe0f If AF duration >48 hours and patient is NOT anticoagulated:\n\u2022 Consider TEE to exclude left atrial appendage thrombus before cardioversion\n\u2022 Or initiate anticoagulation for \u22653 weeks before elective cardioversion',
    calculatorLinks: [
      { id: 'cha2ds2vasc', label: 'Calculate CHA\u2082DS\u2082-VASc' },
    ],
    citation: [1, 3, 10],
    treatment: {
      firstLine: {
        drug: 'Apixaban',
        dose: '5 mg (2.5 mg if ≥2 of: age ≥80, weight ≤60 kg, Cr ≥1.5)',
        route: 'PO',
        frequency: 'BID',
        duration: 'Long-term',
        notes: 'Preferred DOAC for AF anticoagulation. Consider CHA₂DS₂-VASc score for indication.',
      },
      alternative: {
        drug: 'Rivaroxaban',
        dose: '20 mg (15 mg if CrCl 15-50)',
        route: 'PO',
        frequency: 'Daily with evening meal',
        duration: 'Long-term',
        notes: 'Alternative DOAC. Take with food for optimal absorption.',
      },
      monitoring: 'Renal function, bleeding signs. If AF >48h and not anticoagulated, consider TEE before cardioversion or anticoagulate ≥3 weeks before elective cardioversion.',
    },
    next: 'afib-disposition',

    summary: 'Score ≥2 (men) or ≥3 (women) = anticoagulate; AF>48h without anticoagulation needs TEE or 3 weeks AC before cardioversion',
    safetyLevel: 'warning',
  },

  // =====================================================================
  // MODULE 6: DISPOSITION
  // =====================================================================

  {
    id: 'afib-disposition',
    type: 'result',
    module: 6,
    title: 'A-Fib RVR \u2014 Disposition & Follow-Up',
    body: 'DISPOSITION CONSIDERATIONS\n\n\u2022 Continue rate control agent that achieved control\n\u2022 Target resting HR <100\u2013110 bpm for outpatient management\n\u2022 Assess heart rate response during exertion (ambulatory monitoring or brisk walk)\n\u2022 Ensure electrolytes are corrected (K\u207a, Mg\u00b2\u207a)\n\u2022 Address underlying precipitants\n\u2022 Cardiology follow-up for: new-onset AF, rhythm control consideration, AV node ablation candidacy\n\u2022 For patients with refractory symptoms despite optimal medical therapy, AV node ablation with permanent pacemaker may be considered\n\u2022 Rate controlled with IV drugs and no oral dose yet: [Oral Dose After IV Rate Control](#/node/afib-oral-ef)',
    recommendation: 'Disposition based on clinical stability and rate control achieved. Ensure anticoagulation addressed per [CHA\u2082DS\u2082-VASc](#/calculator/cha2ds2vasc). Arrange cardiology follow-up. Review [Discharge Instructions](#/info/afib-discharge) with patient before discharge.',
    confidence: 'recommended',
    citation: [1, 2, 3],
  },

];

export const AFIB_RVR_NODE_COUNT = AFIB_RVR_NODES.length;

// -------------------------------------------------------------------
// Module Labels (for flowchart progress bar)
// -------------------------------------------------------------------

export const AFIB_RVR_MODULE_LABELS = [
  'Initial Assessment',
  'Unstable Pathway',
  'Rate Control',
  'Refractory',
  'Anticoagulation',
  'Disposition',
];

// -------------------------------------------------------------------
// Evidence Citations
// -------------------------------------------------------------------

export const AFIB_RVR_CITATIONS: Citation[] = [
  { num: 1, text: 'Joglar JA, Chung MK, et al. 2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation. J Am Coll Cardiol. 2024;83(1):109-279.' },
  { num: 2, text: 'Wigginton JG, Agarwal S, et al. Part 9: Adult Advanced Life Support: 2025 AHA Guidelines for CPR and ECC. Circulation. 2025;152(16_suppl_2):S538-S577.' },
  { num: 3, text: 'Ko D, Chung MK, et al. Atrial Fibrillation: A Review. JAMA. 2025;333(4):329-342.' },
  { num: 4, text: 'Prystowsky EN, Padanilam BJ, Fogel RI. Treatment of Atrial Fibrillation. JAMA. 2015;314(3):278-88.' },
  { num: 5, text: 'Panchal AR, Bartos JA, et al. Part 3: Adult Basic and Advanced Life Support: 2020 AHA Guidelines for CPR and ECC. Circulation. 2020;142(16_suppl_2):S366-S468.' },
  { num: 6, text: 'Michaud GF, Stevenson WG. Atrial Fibrillation. N Engl J Med. 2021;384(4):353-361.' },
  { num: 7, text: 'Bosch NA, Cimini J, Walkey AJ. Atrial Fibrillation in the ICU. Chest. 2018;154(6):1424-1434.' },
  { num: 8, text: 'Chyou JY, Barkoudah E, et al. Atrial Fibrillation Occurring During Acute Hospitalization: AHA Scientific Statement. Circulation. 2023;147(15):e676-e698.' },
  { num: 9, text: 'Long B, Brady WJ, Gottlieb M. Emergency Medicine Updates: Atrial Fibrillation with Rapid Ventricular Response. Am J Emerg Med. 2023;74:57-64.' },
  { num: 10, text: 'Wolfes J, Ellermann C, et al. Comparison of Latest ESC, ACC/AHA/ACCP/HRS, and CCS Guidelines on AF Management. JACC Clin Electrophysiol. 2025;11(4):836-849.' },
  { num: 11, text: 'Stiell IG, de Wit K, Scheuermeyer FX, et al. 2021 CAEP Acute Atrial Fibrillation/Flutter Best Practices Checklist. CJEM. https://pmc.ncbi.nlm.nih.gov/articles/PMC8423652/' },
  { num: 12, text: 'Diltiazem hydrochloride injection label (Hikma). DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=734beeef-3968-4137-af2c-276e8a9317df' },
  { num: 13, text: 'Diltiazem immediate-release tablet label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=14869f9e-6a66-4f75-b0fc-4d808b1ee85e' },
  { num: 14, text: 'Metoprolol tartrate tablet label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3ced6d8c-8a88-47dc-9f11-dddbd4c31609' },
  { num: 15, text: 'Metoprolol succinate extended-release label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=26d22b60-4414-40e3-9157-5e67340a0106' },
  { num: 16, text: 'Esmolol premixed injection label (WG Critical Care). DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=59ba978b-a393-421c-9a67-77e690249d88' },
  { num: 17, text: 'Digoxin tablet label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dba3b3f7-3ff2-4996-8653-b0e54a398bf9' },
  { num: 18, text: 'Pharmacy Times. Diltiazem IV to Oral Dose Conversion Formula Remains a Medical Mystery. https://www.pharmacytimes.com/view/diltiazem-iv-to-oral-dose-conversion-formula-remains-a-medical-mystery' },
];
