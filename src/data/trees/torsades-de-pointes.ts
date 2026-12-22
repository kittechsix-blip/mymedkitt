// MedKitt — Torsades de Pointes Management
// Recognition & stability → Acquired vs Congenital → Acute Mg Protocol → Drug/Electrolyte Correction → Disposition.
// 5 modules: Recognition → Etiology → Acute Management → Drug Correction → Disposition
// 25 nodes total.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const TORSADES_DE_POINTES_CRITICAL_ACTIONS = [
  { text: 'Pulseless TdP: unsynchronized defibrillation', nodeId: 'tdp-pulseless' },
  { text: 'Do NOT give amiodarone - it prolongs QT', nodeId: 'tdp-pulseless' },
  { text: 'Magnesium 2 g IV, repeat at 5-15 min, then infusion (first-line)', nodeId: 'tdp-mg-protocol' },
  { text: 'Stop ALL QT-prolonging drugs immediately', nodeId: 'tdp-stop-drugs' },
  { text: 'Correct hypokalemia to >4.5, target serum Mg 3.5-5.0 mg/dL', nodeId: 'tdp-electrolytes' },
  { text: 'Overdrive pacing at 100-120 bpm if refractory', nodeId: 'tdp-overdrive' },
  { text: 'Isoproterenol infusion if no pacing available', nodeId: 'tdp-overdrive' },
];

export const TORSADES_DE_POINTES_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: RECOGNITION & STABILITY
  // =====================================================================

  {
    id: 'tdp-start',
    type: 'info',
    module: 1,
    title: 'Torsades de Pointes (TdP)',
    body: '[TdP Management Steps Summary](#/info/tdp-steps-summary)\n\n**Torsades de Pointes** — a specific form of **polymorphic ventricular tachycardia** occurring in the setting of **prolonged QT interval**.\n\n**ECG Features:**\n• Polymorphic QRS complexes with sinusoidal waxing/waning amplitude\n• "Twisting of the points" around the isoelectric line\n• Rate 150–300 bpm, often self-terminating\n• Classic **short-long-short** initiation sequence\n• **QTc >500 ms** = 2–3× increased TdP risk\n\n**Critical Distinction:** TdP (prolonged QT) requires **opposite treatment** from polymorphic VT without QT prolongation. Always check baseline QTc.\n\n[TdP ECG Recognition](#/info/tdp-ecg-recognition)\n\n**Tools:** Use the QTc Calculator and QT Drug Checker in the toolbar below.',
    images: [{ src: 'images/torsades/torsades-ecg.png', alt: 'Torsades de Pointes ECG strip showing characteristic sinusoidal waxing and waning QRS amplitude', caption: 'Torsades de Pointes — "twisting of the points" morphology' }],
    citation: [1, 2, 3],
    next: 'tdp-stability',

    summary: 'Polymorphic VT with prolonged QT — sinusoidal waxing/waning, short-long-short initiation, QTc >500ms doubles risk',
    skippable: true,
  },

  {
    id: 'tdp-stability',
    type: 'question',
    module: 1,
    title: 'Hemodynamic Status',
    body: 'What is the patient\'s hemodynamic status?',
    options: [
      { label: 'Pulseless', description: 'No pulse — cardiac arrest', next: 'tdp-pulseless', urgency: 'critical' },
      { label: 'Unstable', description: 'Hypotension, altered mental status, chest pain', next: 'tdp-unstable', urgency: 'urgent' },
      { label: 'Stable', description: 'Awake, alert, adequate perfusion', next: 'tdp-stable' },
    ],

    summary: 'Determine pulseless vs unstable vs stable to guide immediate intervention',
  },

  {
    id: 'tdp-pulseless',
    type: 'info',
    module: 1,
    title: 'Pulseless TdP — Defibrillation',
    body: '**Unsynchronized defibrillation** per standard ACLS energy dosing.\n\n**⚠️ Do NOT give amiodarone** — it prolongs QT and will worsen TdP.\n\n**During resuscitation:**\n• [Magnesium Sulfate](#/drug/magnesium-sulfate/torsades de pointes) 2 g IV push (can give rapidly in arrest), repeat 2 g at 5–15 min if TdP persists, then start an infusion\n• Standard ACLS otherwise (epinephrine, CPR)\n• Repeat defibrillation as needed\n\n**After ROSC** → proceed to acute management protocol, then [Post-Cardiac Arrest Care](#/tree/post-rosc).\n\n← [Return to Cardiac Arrest Hub](#/tree/cardiac-arrest)',
    citation: [1, 4],
    next: 'tdp-pulseless-rosc',

    summary: 'Unsynchronized defib, Mg 2g IV push (repeat at 5-15 min) then infusion, standard ACLS — do NOT give amiodarone',
    safetyLevel: 'critical',
  },

  {
    id: 'tdp-pulseless-rosc',
    type: 'question',
    module: 1,
    title: 'Return of Spontaneous Circulation?',
    body: 'Did the patient achieve ROSC?',
    options: [
      { label: 'Yes — ROSC achieved', description: 'Pulse restored', next: 'tdp-mg-protocol' },
      { label: 'No — Continue ACLS', description: 'Ongoing arrest', next: 'tdp-pulseless' },
    ],

    summary: 'Assess for return of spontaneous circulation after defibrillation',
  },

  {
    id: 'tdp-unstable',
    type: 'info',
    module: 1,
    title: 'Unstable TdP — Cardioversion + Magnesium',
    body: '**Synchronized cardioversion** at standard energy dosing.\n\n**Simultaneously:**\n• [Magnesium Sulfate](#/drug/magnesium-sulfate/torsades de pointes) **2 g IV over 5–15 min** (push over 1–2 min if actively deteriorating), repeat 2 g at 5–15 min if it persists, then start an infusion\n• Stop all QT-prolonging medications\n• Obtain baseline electrolytes STAT (K+, Mg, Ca, iCa)\n\n**⚠️ Do NOT give amiodarone or procainamide.**\n\nAfter initial stabilization → proceed to full magnesium protocol.',
    citation: [1, 2],
    next: 'tdp-mg-protocol',

    summary: 'Synchronized cardioversion + Mg 2g IV over 5-15min then infusion — stop all QT-prolonging meds, no amiodarone',
    safetyLevel: 'critical',
  },

  {
    id: 'tdp-stable',
    type: 'info',
    module: 1,
    title: 'Stable TdP — Proceed to Etiology Assessment',
    body: 'Patient is perfusing with recurrent, self-terminating runs of TdP on monitor.\n\n**Place defibrillator pads now.** If TdP becomes sustained, deliver an immediate unsynchronized shock - do not wait for magnesium (2025 AHA: all polymorphic VT is treated as unstable).\n\n**Immediate actions while assessing etiology:**\n• [Magnesium Sulfate](#/drug/magnesium-sulfate/torsades de pointes) **2 g IV over 5–15 min** — start immediately regardless of serum Mg level; repeat 2 g at 5–15 min if it persists, then start an infusion\n• Stop all potentially QT-prolonging medications\n• STAT electrolytes: K+, Mg, Ca, iCa, phosphate\n• Continuous cardiac monitoring\n• 12-lead ECG for baseline QTc measurement\n\nNow determine the underlying cause — **acquired vs congenital** — as treatment differs significantly.',
    citation: [1, 3],
    next: 'tdp-etiology',

    summary: 'Start Mg 2g IV then infusion regardless of serum level, stop QT drugs, STAT electrolytes, determine acquired vs congenital',
  },

  // =====================================================================
  // MODULE 2: ACQUIRED VS CONGENITAL
  // =====================================================================

  {
    id: 'tdp-etiology',
    type: 'question',
    module: 2,
    title: 'Etiology Assessment',
    body: 'What is the most likely etiology of the prolonged QT?\n\n**Acquired causes (>95% in ED):** medications, electrolyte abnormalities, structural heart disease, bradycardia.\n\n**Congenital LQTS clues:** young patient, family history of sudden death, prior syncopal events, no QT-prolonging drugs, baseline ECG with QTc >480 ms without medications.',
    options: [
      { label: 'Acquired (most common)', description: 'Drug-induced, electrolytes, structural heart', next: 'tdp-acquired' },
      { label: 'Congenital LQTS', description: 'Known or strongly suspected hereditary LQTS', next: 'tdp-congenital' },
      { label: 'Unknown / Uncertain', description: 'Cannot determine etiology acutely', next: 'tdp-unknown' },
    ],

    summary: 'Acquired (>95% ED) vs congenital LQTS — treatment is fundamentally different',
  },

  {
    id: 'tdp-acquired',
    type: 'info',
    module: 2,
    title: 'Acquired QT Prolongation',
    body: '**Most common cause of TdP in the ED (>95%).**\n\n**Common triggers:**\n• **Medications** — antiarrhythmics (sotalol, dofetilide), antibiotics (fluoroquinolones, macrolides), antipsychotics (haloperidol, ziprasidone), antiemetics (ondansetron IV), methadone, SSRIs (citalopram)\n• **Electrolytes** — hypokalemia (most important), hypomagnesemia, hypocalcemia\n• **Bradycardia** — any cause (pause-dependent TdP)\n• **Structural heart disease** — CHF with reduced EF\n• **Drug interactions** — CYP3A4/2D6 inhibitors + QT substrate\n\n**Multiple risk factors are additive** — one drug alone may not prolong QT enough, but add hypokalemia + another drug → TdP.\n\nProceed to acute magnesium protocol.',
    citation: [1, 5, 6],
    next: 'tdp-mg-protocol',

    summary: 'Drugs, electrolytes, bradycardia — multiple risk factors are additive, common ED culprits listed',
    skippable: true,
  },

  {
    id: 'tdp-congenital',
    type: 'info',
    module: 2,
    title: '⚠️ Congenital LQTS — OPPOSITE Treatment',
    body: '**CRITICAL: Treatment of congenital LQTS is fundamentally different from acquired.**\n\n**In congenital LQTS:**\n• **Beta-blockers are FIRST-LINE** (nadolol, propranolol) — reduce adrenergic triggers\n• **Isoproterenol is CONTRAINDICATED** — paradoxically prolongs QT and increases TdP risk\n• Triggered by exercise, emotional stress, auditory stimuli (varies by LQTS type)\n\n**Acute management:**\n• IV Magnesium (same dosing as acquired)\n• IV beta-blocker (esmolol or propranolol)\n• Transvenous pacing if bradycardic\n• Avoid ALL sympathomimetics\n\n**Prognosis:** Untreated mortality >50%; with beta-blockers + ICD <10%.',
    citation: [3, 7],
    next: 'tdp-congenital-mgmt',

    summary: 'Beta-blockers first-line, isoproterenol CONTRAINDICATED — opposite of acquired TdP treatment',
    safetyLevel: 'critical',
  },

  {
    id: 'tdp-congenital-mgmt',
    type: 'result',
    module: 2,
    title: 'Congenital LQTS — Management & Disposition',
    body: '**Acute stabilization:**\n• [Magnesium Sulfate](#/drug/magnesium-sulfate/torsades de pointes) 2 g IV bolus (repeat 2 g at 5–15 min if it persists) → infusion per the magnesium protocol\n• IV beta-blocker (esmolol drip or propranolol)\n• Transvenous pacing if bradycardic or refractory\n• **Avoid:** isoproterenol, all sympathomimetics, QT-prolonging drugs\n\n**Disposition:**\n• ICU admission with continuous telemetry\n• Emergent Cardiology/Electrophysiology consult\n• Genetics referral for LQTS typing\n• ICD evaluation\n• Screen first-degree family members',
    citation: [3, 7],
    recommendation: 'ICU + EP consult + genetics referral + ICD evaluation.',
    confidence: 'recommended',
  },

  {
    id: 'tdp-unknown',
    type: 'info',
    module: 2,
    title: 'Unknown Etiology — Treat as Acquired',
    body: '**When uncertain, treat as acquired (safer default).**\n\n**Reasoning:**\n• Acquired TdP is >95% of cases in the ED\n• Magnesium is beneficial in both acquired and congenital\n• Overdrive pacing is safe in both\n• Isoproterenol is safe in acquired but harmful in congenital. The next screens offer it as a bridge before pacing, so do not give isoproterenol while congenital LQTS is still possible (young patient, family history of sudden death or syncope, adrenergic trigger, long QT on a prior ECG). Use magnesium and pacing instead\n\n**Gather history while treating:**\n• Family history of sudden cardiac death or syncope\n• Prior ECGs (was QT prolonged at baseline?)\n• Current medication list — use QT Drug Checker\n• Recent electrolyte panels\n• Age of onset of symptoms',
    citation: [1, 3],
    next: 'tdp-mg-protocol',

    summary: 'When uncertain treat as acquired — Mg safe in both, gather history while treating',
    skippable: true,
  },

  // =====================================================================
  // MODULE 3: ACUTE MANAGEMENT
  // =====================================================================

  {
    id: 'tdp-mg-protocol',
    type: 'info',
    module: 3,
    title: 'Magnesium Protocol (EMCrit/Farkas)',
    body: '**The cornerstone of TdP management — give to ALL patients regardless of serum Mg level.**\n\n[Magnesium Sulfate](#/drug/magnesium-sulfate/torsades de pointes)\n\n**Guideline dose (ACLS / Tzivoni 1988):**\n• **Bolus:** 2 g IV — over 1–2 min if pulseless/unstable, over 5–15 min if perfusing\n• **Repeat:** a second 2 g bolus at 5–15 min if TdP persists or recurs\n• **Infusion — REQUIRED:** 1–4 g/hr titrated to serum Mg 3.5–5.0 mg/dL, continued ~24 h or until QTc <500 ms. A bolus alone wears off over hours and TdP recurs.\n\n**Alternative front-load (EMCrit/Farkas — expert protocol, NOT the guideline dose):**\n• **Bolus:** 4 g IV over 20 min (or faster if pulseless/unstable)\n• **Infusion:** 1 g/hr × 4 hours, then 0.5 g/hr × 20 hours\n• **Target serum Mg:** 3.5–5.0 mg/dL (much higher than standard repletion of >2)\n\n**Why give even if Mg is "normal"?**\n• Serum Mg does not reflect intracellular stores\n• Intracellular Mg depletion suppresses early afterdepolarizations (EADs)\n• Covers drug washout period (dofetilide t½ = 10h, amiodarone much longer)\n\n**Monitor for Mg toxicity:** loss of DTRs (first sign), respiratory depression\n**Antidote:** [Calcium Gluconate](#/drug/calcium-gluconate/hypermagnesemia) 1 g IV\n\n**Renal failure:** use intermittent boluses instead of continuous infusion.',
    citation: [1, 2, 8],
    next: 'tdp-mg-response',

    summary: 'Mg 2g IV bolus (repeat at 5-15 min) then infusion 1-4 g/hr — target serum Mg 3.5-5.0, give even if "normal"; EMCrit alternative front-loads 4g',
    safetyLevel: 'warning',
  },

  {
    id: 'tdp-mg-response',
    type: 'question',
    module: 3,
    title: 'Response to Magnesium',
    body: 'After initial magnesium bolus, what is the rhythm status?',
    options: [
      { label: 'Converting / Stable', description: 'TdP terminated, maintaining sinus rhythm', next: 'tdp-mg-success' },
      { label: 'Recurrent Episodes', description: 'TdP episodes recurring despite Mg', next: 'tdp-overdrive', urgency: 'urgent' },
      { label: 'Refractory', description: 'Ongoing TdP despite Mg bolus', next: 'tdp-overdrive', urgency: 'critical' },
    ],

    summary: 'Assess rhythm status after Mg bolus — converting, recurrent, or refractory',
  },

  {
    id: 'tdp-mg-success',
    type: 'info',
    module: 3,
    title: 'Magnesium Effective — Continue Protocol',
    body: '**TdP has terminated. Continue magnesium infusion per protocol.**\n\n• Continue Mg infusion: 3–20 mg/min (≈0.2–1.2 g/hr; Tzivoni 1988) until QTc <500 ms; do not exceed 30–40 g in 24 h (EMCrit taper: 1 g/hr × 4h → 0.5 g/hr × 20h)\n• Target serum Mg 3.5–5.0 mg/dL\n• Monitor serum Mg q2–4h\n\n**Now address the underlying cause:**\n• Stop all QT-prolonging drugs\n• Correct electrolytes aggressively\n• Identify and treat precipitating factors\n\nProceed to drug review and electrolyte correction.',
    citation: [1],
    next: 'tdp-stop-drugs',

    summary: 'TdP terminated — continue Mg infusion protocol, address underlying cause',
  },

  {
    id: 'tdp-overdrive',
    type: 'info',
    module: 3,
    title: 'Overdrive Pacing & Isoproterenol',
    body: '**For TdP refractory to or recurrent despite magnesium.**\n\n**Overdrive Pacing (preferred):**\n• **Transvenous pacing** at 90–110 bpm (up to 140 bpm if needed)\n• Eliminates the short-long-short sequences that trigger TdP\n• Preferred over pharmacologic approach when available\n\n**Pharmacologic Overdrive (bridge to pacing):**\n• [Isoproterenol](#/drug/isoproterenol/torsades de pointes) **1–10 mcg/min IV**, titrate to HR 90–110 bpm\n• Start at 2 mcg/min, increase every 3–5 min\n• **⚠️ ACQUIRED LQTS ONLY** — contraindicated in congenital LQTS\n• May cause hypotension (beta-2 vasodilation) — use norepinephrine if needed\n• Monitor K+ (beta-agonist shifts K+ intracellularly)\n\n**Mechanism:** Increasing heart rate → shortens QT interval → suppresses EADs that trigger TdP.',
    citation: [1, 2, 3],
    next: 'tdp-lidocaine',

    summary: 'Transvenous pacing 90-110bpm preferred; isoproterenol 1-10mcg/min as bridge — acquired LQTS only',
    safetyLevel: 'warning',
  },

  {
    id: 'tdp-lidocaine',
    type: 'info',
    module: 3,
    title: 'Lidocaine — Antiarrhythmic of Choice',
    body: '**Lidocaine is one of the few antiarrhythmics SAFE in TdP.**\n\n[Lidocaine](#/drug/lidocaine/torsades de pointes)\n\n• **Loading:** 1–1.5 mg/kg IV push over 2 min\n• **Infusion:** 1–4 mg/min continuous\n• May repeat bolus 0.5–0.75 mg/kg q5–10 min (max 3 mg/kg total)\n\n**Why lidocaine works:**\n• Class IB antiarrhythmic — **shortens** QT interval (unlike Class IA/III which prolong QT)\n• Suppresses triggered activity and early afterdepolarizations\n• Competes for sodium channels without prolonging repolarization\n\n**Use when TdP is refractory to magnesium + overdrive pacing.**',
    citation: [1, 2, 9],
    next: 'tdp-avoid',

    summary: 'Lidocaine 1-1.5mg/kg IV — Class IB shortens QT, safe in TdP, use if refractory to Mg + pacing',
  },

  {
    id: 'tdp-avoid',
    type: 'info',
    module: 3,
    title: '🚫 Drugs to AVOID in TdP',
    body: '**These drugs prolong QT and WILL worsen TdP:**\n\n• [Amiodarone](#/drug/amiodarone/cardiac arrest) — Class III, prolongs QT significantly. The most common error in TdP management.\n• [Procainamide](#/drug/procainamide/wide-complex tachycardia) — Class IA, prolongs QT\n• **Sotalol** — Class III, prolongs QT\n• **Beta-blockers** — in acquired TdP, can worsen pause-dependent mechanism (appropriate in congenital LQTS)\n• **Any Class IA or Class III antiarrhythmic**\n• **Ibutilide, dofetilide, dronedarone, flecainide**\n\n**Safe antiarrhythmics in TdP:**\n• Lidocaine (Class IB — shortens QT)\n• Magnesium (electrolyte/membrane stabilizer)\n\n**If the standard ACLS "VT" protocol is followed with amiodarone, the patient may worsen or die.**',
    citation: [1, 2, 4],
    next: 'tdp-refractory',

    summary: 'Amiodarone prolongs QT and WILL worsen TdP — most common lethal error in TdP management',
    safetyLevel: 'critical',
  },

  {
    id: 'tdp-refractory',
    type: 'question',
    module: 3,
    title: 'Response to Full Treatment',
    body: 'After magnesium + overdrive pacing/isoproterenol + lidocaine, what is the rhythm status?',
    options: [
      { label: 'Resolved', description: 'Sinus rhythm maintained', next: 'tdp-stop-drugs' },
      { label: 'Still Refractory', description: 'TdP persists despite all measures', next: 'tdp-dispo-refractory', urgency: 'critical' },
    ],

    summary: 'Assess rhythm after full protocol — Mg + overdrive pacing/isoproterenol + lidocaine',
  },

  // =====================================================================
  // MODULE 4: DRUG & ELECTROLYTE CORRECTION
  // =====================================================================

  {
    id: 'tdp-stop-drugs',
    type: 'info',
    module: 4,
    title: 'Stop All QT-Prolonging Drugs',
    body: '**Review and discontinue ALL medications that prolong QT.**\n\nUse the **QT Drug Checker** tool in the toolbar to search specific medications.\n\n**Most common ED culprits:**\n• **Antiarrhythmics:** amiodarone, sotalol, dofetilide, procainamide\n• **Antibiotics:** fluoroquinolones (moxifloxacin > levofloxacin), macrolides (azithromycin, erythromycin), fluconazole\n• **Antipsychotics:** haloperidol (IV >> oral), droperidol, ziprasidone\n• **Antiemetics:** ondansetron (IV high-dose), droperidol\n• **Antidepressants:** citalopram, escitalopram\n• **Opioids:** methadone (dose-dependent)\n\n**Drug interactions amplify risk:**\n• CYP3A4 inhibitors (azoles, macrolides) + QT substrate\n• Multiple QT drugs concurrently\n• QT drug + hypokalemia/hypomagnesemia',
    citation: [5, 6],
    next: 'tdp-electrolytes',

    summary: 'Review and stop ALL QT-prolonging meds — antiarrhythmics, FQs, macrolides, antipsychotics, methadone',
    safetyLevel: 'warning',
  },

  {
    id: 'tdp-electrolytes',
    type: 'info',
    module: 4,
    title: 'Aggressive Electrolyte Correction',
    body: '**Target electrolyte levels for TdP management:**\n\n**Potassium: >4.5 mEq/L**\n• [KCl IV](#/drug/potassium-chloride-iv/hypokalemia) — most important modifiable risk factor\n• Hypokalemia prolongs QT and is refractory until Mg is corrected\n• Central line preferred for rapid repletion (20 mEq/hr via central, 10 mEq/hr peripheral)\n\n**Magnesium: 3.5–5.0 mg/dL**\n• [Magnesium Sulfate](#/drug/magnesium-sulfate/torsades de pointes) — continue infusion per EMCrit protocol\n• Must correct Mg before K+ repletion will be effective\n\n**Calcium: Normalize**\n• [Calcium Gluconate](#/drug/calcium-gluconate/hypocalcemia) if ionized calcium low\n• Hypocalcemia prolongs QT\n\n**Recheck electrolytes every 2 hours** during active management.',
    citation: [1, 8],
    next: 'tdp-risk-factors',

    summary: 'Target K >4.5, Mg 3.5-5.0, normalize Ca — correct Mg before K repletion will be effective',
    safetyLevel: 'warning',
  },

  {
    id: 'tdp-risk-factors',
    type: 'info',
    module: 4,
    title: 'TdP Risk Factor Review',
    body: '**Non-Modifiable Risk Factors:**\n• Female sex (longer baseline QTc)\n• Age >65 years\n• Congenital LQTS (any type)\n• Structural heart disease (LVH, CHF)\n\n**Modifiable/Treatable Risk Factors:**\n• Hypokalemia (most important)\n• Hypomagnesemia\n• Hypocalcemia\n• Bradycardia (any cause)\n• QT-prolonging medications (especially multiple concurrent)\n• CYP3A4/2D6 inhibitors with QT substrate\n• Heart failure with reduced EF\n• Hepatic/renal insufficiency (impaired drug clearance)\n• IV administration of QT drugs (vs oral — higher peak levels)\n• Rapid infusion rates\n• Diuretic-induced electrolyte losses\n• Hypothermia\n\n**Risk is multiplicative** — a single risk factor rarely causes TdP alone. The combination of drug + electrolyte abnormality + structural heart is the classic scenario.',
    citation: [5, 6, 10],
    next: 'tdp-disposition',

    summary: 'Risk is multiplicative — drug + electrolyte + structural heart is classic scenario',
    skippable: true,
  },

  // =====================================================================
  // MODULE 5: DISPOSITION
  // =====================================================================

  {
    id: 'tdp-disposition',
    type: 'question',
    module: 5,
    title: 'Disposition Decision',
    body: '**All TdP patients require ICU admission.** The question is the level of intervention needed.\n\nWhat is the current clinical status?',
    options: [
      { label: 'Resolved', description: 'Single episode, now in sinus, cause identified', next: 'tdp-dispo-stable' },
      { label: 'Recurrent', description: 'Multiple episodes despite Mg, requiring pacing/isoproterenol', next: 'tdp-dispo-recurrent', urgency: 'urgent' },
      { label: 'Refractory', description: 'Persistent TdP despite all measures', next: 'tdp-dispo-refractory', urgency: 'critical' },
    ],

    summary: 'All TdP patients require ICU — determine level of intervention needed',
  },

  {
    id: 'tdp-dispo-stable',
    type: 'result',
    module: 5,
    title: 'Disposition — Resolved TdP',
    body: '**ICU admission with:**\n• Continuous telemetry monitoring (minimum 48–72 hours)\n• Continue Mg infusion per EMCrit protocol (24h total)\n• Electrolyte monitoring q2–4h → q6h once stable\n• **Cardiology consult** for QTc monitoring and medication review\n• Complete medication reconciliation — identify and permanently discontinue QT-prolonging drugs\n• Evaluate need for alternative medications (e.g., non-QT antibiotic, alternative antipsychotic)\n\n**Before downgrade from ICU:**\n• QTc <480 ms for 24+ hours\n• Electrolytes normalized and stable\n• Offending agent cleared (consider drug half-life)\n• Cardiology cleared for floor transfer',
    citation: [1, 5],
    recommendation: 'ICU + telemetry + continue Mg infusion + cardiology consult + full medication review.',
    confidence: 'recommended',
  },

  {
    id: 'tdp-dispo-recurrent',
    type: 'result',
    module: 5,
    title: 'Disposition — Recurrent TdP',
    body: '**ICU admission with escalated care:**\n• Overdrive pacing at 90–110 bpm (maintain until QT normalizes)\n• Continue isoproterenol if pacing not yet placed\n• Lidocaine infusion if contributing to rhythm control\n• **Electrophysiology (EP) consult** — may need long-term pacing or ICD\n• Continue aggressive Mg and electrolyte repletion\n• Serial QTc measurements q4–6h\n\n**Consider:**\n• Temporary transvenous pacemaker if not yet placed\n• Extended ICU stay (likely >72 hours)\n• Evaluate for congenital LQTS if no clear acquired cause identified\n• Genetics referral if congenital suspected',
    citation: [1, 3],
    recommendation: 'ICU + overdrive pacing + EP consult. Extended monitoring until QT normalizes and trigger eliminated.',
    confidence: 'recommended',
  },

  {
    id: 'tdp-dispo-refractory',
    type: 'result',
    module: 5,
    title: 'Disposition — Refractory TdP',
    body: '**Maximal escalation of care:**\n• **ECMO consideration** — for hemodynamically unstable refractory TdP\n• **Emergent EP consult** — for catheter ablation or ICD placement\n• Continue all anti-TdP measures: Mg infusion, pacing, lidocaine\n• Evaluate for congenital LQTS — may benefit from IV beta-blocker trial\n• Consider stellate ganglion block (reduces sympathetic drive)\n\n**Transfer considerations:**\n• If no EP/ECMO capability → transfer to tertiary center with cardiac electrophysiology\n• Maintain overdrive pacing during transport\n• Continue Mg and lidocaine infusions',
    citation: [1, 3, 7],
    recommendation: 'ECMO consideration + emergent EP + ICD evaluation. Transfer to tertiary center if needed.',
    confidence: 'consider',
  },
];

export const TORSADES_DE_POINTES_MODULE_LABELS: string[] = [
  'Recognition',
  'Etiology',
  'Acute Management',
  'Drug Correction',
  'Disposition',
];

export const TORSADES_DE_POINTES_CITATIONS: Citation[] = [
  { num: 1, text: 'Farkas J. Ventricular arrhythmias (torsade de pointes section). EMCrit Internet Book of Critical Care. https://emcrit.org/ibcc/tdp/' },
  { num: 2, text: 'Nickson C. Torsades de Pointes — An Evidence-Based Approach. First10EM. https://first10em.com/torsades/' },
  { num: 3, text: 'Kalus JS. Torsades de Pointes. StatPearls [Internet]. Updated 2024. https://www.ncbi.nlm.nih.gov/books/NBK459388/' },
  { num: 4, text: 'Wigginton JG, et al. Part 9: Adult Advanced Life Support: 2025 American Heart Association Guidelines for CPR and ECC. Circulation. 2025;152(suppl 2):S538-S577. doi: 10.1161/CIR.0000000000001376' },
  { num: 5, text: 'Drew BJ, et al. Prevention of Torsade de Pointes in Hospital Settings: AHA/ACCF Scientific Statement. Circulation. 2010;121(8):1047-1060.' },
  { num: 6, text: 'Woosley RL, Heise CW, Romero KA. www.CredibleMeds.org, QTdrugs List. AZCERT, Inc. Oro Valley, AZ.' },
  { num: 7, text: 'Priori SG, et al. 2015 ESC Guidelines for the Management of Patients with Ventricular Arrhythmias and the Prevention of Sudden Cardiac Death. Eur Heart J. 2015;36(41):2793-2867.' },
  { num: 8, text: 'Tzivoni D, et al. Treatment of Torsade de Pointes with Magnesium Sulfate. Circulation. 1988;77(2):392-397. PMID 3338130' },
  { num: 9, text: 'Yates C, Manini AF. Utility of the Electrocardiogram in Drug Overdose and Poisoning: ACEP Toxicology Section Clinical Policy. 2012.' },
  { num: 10, text: 'Roden DM. Drug-Induced Prolongation of the QT Interval. NEJM. 2004;350(10):1013-1022.' },
];
