// MedKitt — Alcohol Withdrawal Management
// Diagnosis → Severity → Treatment (Phenobarbital vs Benzodiazepine pathways) → Disposition → AUD Medications
// 4 modules: Assessment → Severity → Treatment → Disposition & AUD
// 32 nodes total.

import type { DecisionNode } from '../../models/types.js';
import type { CriticalAction } from '../../services/tree-service.js';
import type { Citation } from './neurosyphilis.js';

export const ALCOHOL_WITHDRAWAL_CRITICAL_ACTIONS: CriticalAction[] = [
  { text: 'Give thiamine 100-500mg IV before or with glucose; never delay dextrose for hypoglycemia', nodeId: 'aw-start' },
  { text: 'Check fingerstick glucose, electrolytes (Ca/Mg/Phos), CBC, LFTs', nodeId: 'aw-start' },
  { text: 'Screen for hepatic encephalopathy (contraindication to phenobarbital)', nodeId: 'aw-he-warning' },
  { text: 'Give phenobarbital 15-20mg/kg IV for withdrawal seizure', nodeId: 'aw-seizure' },
  { text: 'Phenobarbital loading 10mg/kg, then titrate 130mg IV q30min to RASS 0 to -1', nodeId: 'aw-pb-protocol' },
  { text: 'Re-evaluate diagnosis if >20mg/kg phenobarbital without improvement (NARD)', nodeId: 'aw-nard' },
  { text: 'Use symptom-triggered benzodiazepines with CIWA-Ar monitoring', nodeId: 'aw-bz-dosing' },
  { text: 'Replete magnesium aggressively (often severely depleted)', nodeId: 'aw-controlled' },
  { text: 'Initiate naltrexone or acamprosate for AUD before discharge', nodeId: 'aw-aud-select' },
];

export const ALCOHOL_WITHDRAWAL_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: ASSESSMENT & DIAGNOSIS
  // =====================================================================

  {
    id: 'aw-start',
    type: 'info',
    module: 1,
    title: 'Alcohol Withdrawal',
    body: '[Alcohol Withdrawal Steps Summary](#/info/aw-summary) — quick reference.\n\nAlcohol withdrawal occurs when chronic alcohol use is abruptly reduced or stopped. Symptoms range from mild tremor to life-threatening delirium tremens (DT).\n\n**Pathophysiology:**\n• Chronic alcohol ↑ inhibitory GABA activity and ↓ excitatory glutamate activity\n• Brain adapts: **down-regulates** GABA receptors, **up-regulates** glutamate receptors\n• Cessation unmasks these adaptations → CNS hyperexcitability\n\n**Immediate actions:**\n• Fingerstick glucose (exclude hypoglycemia)\n• Electrolytes including Ca/Mg/Phos\n• CBC, INR, liver function tests\n• Chest X-ray\n• Consider CT head (exclude subdural hematoma)\n• [Thiamine](#/drug/thiamine/wernicke) 100-500 mg IV (prevent Wernicke encephalopathy)',
    images: [{ src: 'images/alcohol-withdrawal/wernicke-mri.jpg', alt: 'MRI FLAIR sequence showing hyperintense signal in mammillary bodies and periventricular regions in Wernicke Encephalopathy', caption: "Wernicke Encephalopathy MRI — hyperintense FLAIR signal in mammillary bodies and periaqueductal grey. Give thiamine before or with dextrose in any alcohol patient; never delay dextrose for hypoglycemia. (CC BY-SA 3.0)" }],
    citation: [1, 2, 3],
    next: 'aw-history',

    summary: 'Thiamine IV before or with glucose (never delay dextrose for low glucose), check glucose/electrolytes/LFTs — withdrawal from GABA downregulation + glutamate upregulation',
    safetyLevel: 'warning',
  },

  {
    id: 'aw-history',
    type: 'info',
    module: 1,
    title: 'Alcohol History & Timing',
    body: '**Key history elements:**\n• How much does the patient drink? Pattern (daily vs binge)?\n• Does the patient withdraw when they stop drinking?\n• History of withdrawal seizures, DT, or intubation?\n• Verify EMR documentation — "alcoholism" may be years outdated [2]\n• Obtain collateral from family/friends if needed\n\n**Admission blood alcohol level:**\n• BAL >200 mg/dL = high risk for withdrawal [3]\n• Withdrawal can begin while BAL is still elevated\n\n[Timing of Withdrawal Syndromes](#/info/aw-withdrawal-timing)\n\n• **6+ hours:** Minor symptoms (tremor, anxiety, insomnia, diaphoresis)\n• **8-12 hours:** Alcoholic hallucinosis (visual > auditory, clear sensorium)\n• **12-48 hours:** Withdrawal seizures (usually generalized tonic-clonic)\n• **48-96 hours:** Delirium tremens (hallucinations + disorientation + autonomic instability)',
    citation: [2, 3, 4],
    next: 'aw-diagnosis',

    summary: 'Timeline: minor 6h, hallucinosis 8-12h, seizures 12-48h, DT 48-96h — BAL>200 = high risk',
    skippable: true,
  },

  {
    id: 'aw-diagnosis',
    type: 'question',
    module: 1,
    title: 'Diagnostic Confidence',
    body: 'Alcohol withdrawal is a **diagnosis of exclusion.** Consider alternative diagnoses: infection (meningitis), trauma (intracranial hemorrhage), metabolic derangements, drug overdose, hepatic failure.\n\n**Clues the patient does NOT have withdrawal:**\n• Becomes somnolent after moderate-low doses of benzodiazepine [2]\n• Remains agitated despite >15 mg/kg phenobarbital [1]\n• Delirium without other withdrawal features (no hypertension, no tremor)',
    citation: [1, 2],
    options: [
      {
        label: 'Confident — Alcohol withdrawal',
        description: 'History, timing, and clinical features consistent',
        next: 'aw-severity',
      },
      {
        label: 'Concern for hepatic encephalopathy',
        description: 'Cirrhosis, asterixis, elevated ammonia',
        next: 'aw-he-warning',
        urgency: 'urgent',
      },
      {
        label: 'Diagnostic uncertainty',
        description: 'Unclear history or atypical presentation',
        next: 'aw-test-dose',
      },
    ],

    summary: 'Diagnosis of exclusion — exclude infection, trauma, metabolic; somnolence after low-dose benzo argues against withdrawal',
  },

  // =====================================================================
  // MODULE 2: SEVERITY & TRIAGE
  // =====================================================================

  {
    id: 'aw-test-dose',
    type: 'info',
    module: 2,
    title: 'Diagnostic Uncertainty — Test Dose',
    body: '**IV midazolam test dose** can help clarify the diagnosis [2].\n\n[Midazolam](#/drug/midazolam/acute agitation) 2-5 mg IV:\n\n• **If patient becomes sedated** → withdrawal is LESS likely (patients with true withdrawal exhibit benzodiazepine tolerance)\n• **If favorable response** (symptom improvement without oversedation) → withdrawal is likely, proceed with definitive treatment\n\nMidazolam has rapid onset and short duration — ideal for diagnostic assessment.\n\nIf withdrawal is confirmed, proceed to severity assessment.',
    citation: [2],
    next: 'aw-severity',

    summary: 'Midazolam 2-5mg IV test — if sedated, NOT true withdrawal (tolerance absent); if improved without oversedation, likely withdrawal',
  },

  {
    id: 'aw-he-warning',
    type: 'result',
    module: 2,
    title: 'Hepatic Encephalopathy — Caution',
    body: '⚠️ **Hepatic encephalopathy and alcohol withdrawal are nearly opposite pathologies** [1]:\n\n• **Alcohol withdrawal:** Inadequate GABA → hyperexcitability\n• **Hepatic encephalopathy:** Excess GABA → obtundation\n\n**Giving GABAergic medications (benzodiazepines or barbiturates) to a patient with hepatic encephalopathy risks prolonged coma.**\n\n**Clues favoring hepatic encephalopathy over withdrawal:**\n• Advanced cirrhosis (ascites, jaundice, coagulopathy)\n• Asterixis\n• No tremor, no autonomic hyperactivity\n• Elevated ammonia\n• History of prior hepatic encephalopathy episodes\n\n**If hepatic encephalopathy is suspected:**\n• Treat the encephalopathy (lactulose, rifaximin)\n• Do NOT give phenobarbital\n• If benzodiazepines are necessary, use only small titrated doses of [Lorazepam](#/drug/lorazepam/alcohol withdrawal) (short-acting, no active metabolites)',
    recommendation: 'Hepatic encephalopathy is a strong contraindication to phenobarbital. Use extreme caution with any GABAergic medication. Treat underlying liver disease.',
    confidence: 'definitive',
    citation: [1, 2],
  },

  {
    id: 'aw-severity',
    type: 'question',
    module: 2,
    title: 'Severity Assessment',
    body: 'Assess current clinical severity.\n\n[PAWSS Calculator](#/calculator/pawss) — Prediction of Alcohol Withdrawal Severity Scale. Score ≥4 predicts clinically significant withdrawal [5].\n\n[CIWA-Ar Calculator](#/calculator/ciwa-ar) — Clinical Institute Withdrawal Assessment for monitoring.\n\n**Minor symptoms:** tremor, anxiety, insomnia, GI upset, headache, diaphoresis\n**Moderate-severe:** marked autonomic instability (hypertension, tachycardia, fever), hallucinosis, or agitated delirium\n**Delirium tremens:** hallucinations + disorientation + tachycardia + hypertension + hyperthermia + diaphoresis',
    citation: [2, 3, 5],
    calculatorLinks: [
      { id: 'pawss', label: 'PAWSS Calculator' },
      { id: 'ciwa-ar', label: 'CIWA-Ar Calculator' },
    ],
    options: [
      {
        label: 'Asymptomatic — At-risk patient',
        description: 'History of heavy use but no current symptoms',
        next: 'aw-prophylaxis',
      },
      {
        label: 'Minor symptoms',
        description: 'Tremor, anxiety, insomnia, GI upset — CIWA-Ar <15',
        next: 'aw-mild',
      },
      {
        label: 'Moderate-severe withdrawal or DT',
        description: 'Autonomic instability, hallucinosis, delirium — CIWA-Ar ≥15',
        next: 'aw-treatment-choice',
        urgency: 'urgent',
      },
      {
        label: 'Withdrawal seizure',
        description: 'Active or recent generalized tonic-clonic seizure',
        next: 'aw-seizure',
        urgency: 'critical',
      },
    ],

    summary: 'PAWSS ≥4 predicts significant withdrawal; CIWA-Ar for monitoring severity; DT = hallucinations + disorientation + autonomic instability',
  },

  {
    id: 'aw-mild',
    type: 'result',
    module: 2,
    title: 'Minor Withdrawal — Outpatient Management',
    body: 'Minor withdrawal symptoms typically resolve within 24-48 hours if they do not progress [3].\n\n**Outpatient options:**\n• [Chlordiazepoxide](#/drug/chlordiazepoxide/alcohol withdrawal) 25-50 mg PO q6-8h with taper over 3-5 days\n• [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal prophylaxis) 130 mg PO q8h × 1-2 days (if preferred)\n\n**Monitoring:**\n• Close follow-up within 24-48 hours\n• Return precautions: seizure, hallucinations, worsening tremor, confusion\n• Avoid alcohol — discuss AUD treatment at follow-up\n\n**Escalation criteria — return to ED if:**\n• Symptoms worsen despite medication\n• New seizure activity\n• Hallucinations or confusion\n• Unable to take oral medications\n\n[Supportive Care Info](#/info/aw-supportive-care) — thiamine, electrolytes, nutrition',
    recommendation: 'Outpatient management with oral benzodiazepine or phenobarbital taper. Close follow-up within 24-48 hours. Return precautions for seizure, hallucinations, or worsening symptoms.',
    confidence: 'recommended',
    citation: [2, 3],
    treatment: {
      firstLine: {
        drug: 'Chlordiazepoxide',
        dose: '25-50 mg PO',
        route: 'PO',
        frequency: 'q6-8h',
        duration: 'Taper over 3-5 days',
        notes: 'Day 1-2: 25-50 mg q6-8h, Day 3-4: 25 mg q8h, Day 5: 25 mg once then stop.',
      },
      alternative: {
        drug: 'Phenobarbital',
        dose: '130 mg PO',
        route: 'PO',
        frequency: 'q8h',
        duration: '1-2 days',
        notes: 'Long half-life provides auto-taper. Preferred in patients with benzodiazepine history.',
      },
      monitoring: 'Follow-up within 24-48 hours. Return precautions: seizure, hallucinations, worsening tremor, confusion.',
    },
  },

  {
    id: 'aw-prophylaxis',
    type: 'result',
    module: 2,
    title: 'Prophylaxis — At-Risk Patient',
    body: '**Criteria for prophylactic phenobarbital** [1]:\n• Definite history of heavy, steady alcohol intake until admission\n• Significant risk from withdrawal (history of seizures, DT, or comorbid medical conditions)\n• Normal mental status, no active neurologic problems\n• Not on benzodiazepines, high-dose opioids, or multiple respiratory depressants\n• No hepatic encephalopathy\n\n**Phenobarbital prophylaxis protocol:**\n• [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal prophylaxis) 10-15 mg/kg total in divided doses (e.g., 5-7.5 mg/kg × 2 doses)\n• IV or PO administration\n• 10 mg/kg achieves serum level ~15 μg/mL — minimal sedation, excellent seizure prophylaxis\n\n**Alternative: Oral benzodiazepine prophylaxis** [2]:\n• [Chlordiazepoxide](#/drug/chlordiazepoxide/alcohol withdrawal) 25-100 mg q6h × 1 day, then 25-50 mg q6h × 2 days\n\n**Monitor:** Reassess frequently. If CIWA-Ar ≥8, prophylaxis has failed — treat for active withdrawal.',
    recommendation: 'Prophylactic phenobarbital 10-15 mg/kg (divided doses) for at-risk asymptomatic patients. Alternative: oral chlordiazepoxide taper. Monitor closely for breakthrough symptoms.',
    confidence: 'recommended',
    citation: [1, 2, 5],
    treatment: {
      firstLine: {
        drug: 'Phenobarbital',
        dose: '10-15 mg/kg total (use ideal body weight)',
        route: 'IV or PO',
        frequency: 'Divided into 2 doses (5-7.5 mg/kg each)',
        duration: 'Single day loading, auto-taper over 3-4 days',
        notes: '10 mg/kg achieves level ~15 mcg/mL. Give second dose 2-4 hours after first.',
      },
      alternative: {
        drug: 'Chlordiazepoxide',
        dose: '25-100 mg PO',
        route: 'PO',
        frequency: 'q6h',
        duration: '3-day taper',
        notes: 'Day 1: 25-100 mg q6h, Day 2-3: 25-50 mg q6h, then stop.',
      },
      monitoring: 'CIWA-Ar q4-6h. If CIWA-Ar >= 8, prophylaxis has failed. Escalate to active treatment.',
    },
  },

  // =====================================================================
  // MODULE 3: TREATMENT
  // =====================================================================

  {
    id: 'aw-seizure',
    type: 'info',
    module: 3,
    title: 'Withdrawal Seizure Management',
    body: '⚠️ **Withdrawal seizures tend to recur** — up to one-third progress to DT if untreated [3].\n\n**Characteristics:**\n• Usually generalized tonic-clonic, brief, self-limiting\n• Peak risk 12-48 hours after last drink\n• Tend to cluster (2-6 seizures)\n• Recurrent or prolonged seizures → investigate structural/infectious causes\n\n**Treatment:**\n• [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal seizure) **15-20 mg/kg IV** at no faster than 60 mg/min — excellent choice for withdrawal seizures [1][6]\n• Provides both anti-seizure activity AND treats underlying withdrawal\n• Consider [Pyridoxine](#/drug/pyridoxine/seizure) 100 mg IV/PO — pyridoxine deficiency in alcoholics may contribute to seizures [7][8]\n\n**Phenytoin is NOT effective** for alcohol withdrawal seizures — do not use [2][3].\n\n**First-line per ASAM 2020: a fast-acting IV benzodiazepine. Phenobarbital is an option but less preferred, and IV phenobarbital needs a highly supervised setting:**\n• [Lorazepam](#/drug/lorazepam/status epilepticus) 4 mg IV or [Diazepam](#/drug/diazepam/status epilepticus) 10 mg IV\n• Benzodiazepines have lower anti-seizure efficacy in alcohol withdrawal due to tolerance [3]',
    citation: [1, 2, 3, 6, 7, 8],
    treatment: {
      firstLine: {
        drug: 'Phenobarbital',
        dose: '15-20 mg/kg IV (use ideal body weight)',
        route: 'IV infusion',
        frequency: 'Single loading dose',
        duration: 'Max rate 50-100 mg/min',
        notes: 'Both treats seizure AND underlying withdrawal. Long half-life provides ongoing prophylaxis.',
      },
      alternative: {
        drug: 'Lorazepam',
        dose: '4 mg IV',
        route: 'IV push',
        frequency: 'May repeat once in 5-10 min',
        duration: 'Total max 8 mg',
        notes: 'Use if phenobarbital unavailable. Lower efficacy due to tolerance. Alternative: diazepam 10 mg IV.',
      },
      monitoring: 'Continuous pulse oximetry, respiratory monitoring. Have airway equipment ready. Monitor for recurrent seizures.',
    },
    next: 'aw-post-seizure',

    summary: 'Phenobarbital 15-20mg/kg IV for seizure — treats both seizure AND underlying withdrawal; phenytoin is NOT effective',
    safetyLevel: 'critical',
  },

  {
    id: 'aw-post-seizure',
    type: 'question',
    module: 3,
    title: 'Post-Seizure Assessment',
    body: 'After seizure is controlled and phenobarbital loaded (15-20 mg/kg), assess for ongoing withdrawal symptoms.\n\nPatients who have had a withdrawal seizure are at high risk for DT and should generally be admitted.',
    citation: [1, 3],
    options: [
      {
        label: 'Ongoing withdrawal symptoms',
        description: 'Continued tremor, autonomic instability, agitation',
        next: 'aw-treatment-choice',
        urgency: 'urgent',
      },
      {
        label: 'Seizure resolved, patient stable',
        description: 'Calm, oriented, stable vitals after phenobarbital loading',
        next: 'aw-seizure-done',
      },
    ],

    summary: 'Post-seizure: assess for ongoing withdrawal symptoms — high risk for DT, generally requires admission',
  },

  {
    id: 'aw-seizure-done',
    type: 'result',
    module: 3,
    title: 'Post-Seizure — Stable',
    body: 'Seizure controlled with phenobarbital loading (15-20 mg/kg).\n\n**The long half-life (~3-4 days) of phenobarbital provides ongoing seizure prophylaxis** — gradual auto-taper protects against recurrence [1].\n\n**Disposition:** Admit for observation (minimum 24 hours)\n• Monitor for recurrent seizures or progression to DT\n• Do NOT add benzodiazepines on top of large phenobarbital load — synergistic sedation risk\n• [Supportive Care](#/info/aw-supportive-care) — thiamine, electrolytes, nutrition\n\n**Communicate phenobarbital dose to receiving team** — patients may be sensitive to any additional GABAergic medications [1].',
    recommendation: 'Admit for observation after seizure controlled with phenobarbital. Long half-life provides ongoing prophylaxis. Avoid benzodiazepines on top of phenobarbital load.',
    confidence: 'definitive',
    citation: [1, 3],
  },

  {
    id: 'aw-treatment-choice',
    type: 'question',
    module: 3,
    title: 'Treatment Strategy',
    body: 'Two evidence-based approaches exist. Select based on institutional practice, patient factors, and clinical comfort.\n\n[Phenobarbital Dosing Guide](#/info/aw-phenobarb-guide) — pharmacology and dosing reference.\n\n**Phenobarbital monotherapy** [1]:\n• Dual mechanism: ↑ GABA + ↓ glutamate (AMPA/kainate receptors)\n• No paradoxical agitation (unlike benzodiazepines)\n• Predictable pharmacokinetics — measurable levels\n• Long half-life provides auto-taper and seizure prophylaxis\n• Cannot fail — no patient is truly phenobarbital-refractory\n\n**Benzodiazepine-first** [2]:\n• Traditional approach, most widely studied\n• Preferred for diagnostic uncertainty or advanced cirrhosis\n• ~5-10% of patients will be benzodiazepine-refractory → require phenobarbital rescue',
    citation: [1, 2, 9, 10],
    options: [
      {
        label: 'Phenobarbital monotherapy',
        description: 'IBCC/EMCrit approach — growing evidence base',
        next: 'aw-pb-screen',
      },
      {
        label: 'Benzodiazepine-first',
        description: 'UpToDate/traditional approach — add phenobarbital if refractory',
        next: 'aw-bz-select',
      },
    ],

    summary: 'Phenobarbital: dual GABA+glutamate mechanism, predictable levels, auto-taper; BZD: traditional, 5-10% refractory',
  },

  // --- PHENOBARBITAL PATHWAY ---

  {
    id: 'aw-pb-screen',
    type: 'question',
    module: 3,
    title: 'Phenobarbital — Contraindication Screen',
    body: '[Phenobarbital Contraindications](#/info/aw-pb-contraindications)\n\n**Contraindications to phenobarbital:**\n• Hepatic encephalopathy (strong contraindication)\n• Severe respiratory depression without ventilatory support\n• Porphyria\n• Already received large dose of benzodiazepines (synergistic sedation risk)\n\n**Use caution in:**\n• Older adults (>65)\n• Cardiovascular disease, COPD\n• Volume depletion\n• Advanced cirrhosis without encephalopathy',
    citation: [1, 2],
    options: [
      {
        label: 'No contraindications',
        description: 'Safe to proceed with phenobarbital',
        next: 'aw-pb-protocol',
      },
      {
        label: 'Contraindication present',
        description: 'Switch to benzodiazepine pathway',
        next: 'aw-bz-select',
      },
    ],

    summary: 'Screen for hepatic encephalopathy (strong contraindication), respiratory depression, porphyria, prior large BZD doses',
    safetyLevel: 'warning',
  },

  {
    id: 'aw-pb-protocol',
    type: 'info',
    module: 3,
    title: 'Phenobarbital Protocol',
    body: '**Step 1 — Loading dose (most patients):**\n• [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal loading) **10 mg/kg IV** over 30 min\n• Achieves serum level ~15 μg/mL — well below toxic range\n• Use **ideal body weight** (phenobarbital is water-soluble) [11]\n• Omit loading if patient has received significant benzodiazepines\n\n**Step 2 — Titration:**\n• [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal titration) **130 mg IV q30 min** PRN\n• Target: **RASS 0 to -1** (calm, cooperative) [10]\n• Each dose provides predictable, incremental improvement\n• Be patient — may take several hours to reach therapeutic level\n\n**Step 3 — Dose limits:**\n• **20 mg/kg = SOFT STOP** — vast majority controlled by this dose [9]\n• Before exceeding 20 mg/kg: carefully re-evaluate diagnosis\n• **30 mg/kg = HARD STOP** — serum level ~40 μg/mL (top of therapeutic range)\n• Symptoms persisting beyond 30 mg/kg are unlikely due to alcohol withdrawal [1]\n\n**Once controlled:** Phenobarbital auto-tapers over days due to long half-life (~3-4 days). Little additional therapy typically needed.',
    citation: [1, 9, 10, 11],
    treatment: {
      firstLine: {
        drug: 'Phenobarbital',
        dose: '10 mg/kg IV loading (use ideal body weight)',
        route: 'IV infusion',
        frequency: 'Then 130 mg IV q30 min PRN',
        duration: 'Until RASS 0 to -1 achieved',
        notes: 'Max rate 50-100 mg/min. 20 mg/kg = soft stop, 30 mg/kg = hard stop. Auto-tapers over 3-4 days.',
      },
      monitoring: 'RASS q15-30 min during titration. Target RASS 0 to -1. Check phenobarbital level if uncertain of total dose or if approaching 20 mg/kg.',
    },
    next: 'aw-pb-response',

    summary: 'Load 10mg/kg IV, then 130mg q30min to RASS 0 to -1; 20mg/kg=soft stop, 30mg/kg=hard stop; use ideal body weight',
  },

  {
    id: 'aw-pb-response',
    type: 'question',
    module: 3,
    title: 'Phenobarbital — Response Assessment',
    body: 'Assess response to cumulative phenobarbital dose.\n\n**Expected response:** Gradual, incremental improvement with each dose. Patient becomes calm, cooperative, awake (RASS 0 to -1).\n\n**Pharmacokinetic reference:**\n• 10 mg/kg → ~15 μg/mL (low therapeutic)\n• 20 mg/kg → ~30 μg/mL (mid-high therapeutic)\n• 30 mg/kg → ~40 μg/mL (upper therapeutic limit)\n• Toxic range: >50 μg/mL (ataxia, nystagmus)\n• Stupor/coma: >65 μg/mL [1]\n\nIf uncertain about total dose, **check a phenobarbital level** — one of the major advantages of this approach.',
    citation: [1, 9, 10],
    options: [
      {
        label: 'Controlled at ≤20 mg/kg',
        description: 'Symptoms resolved, RASS 0 to -1',
        next: 'aw-pb-success',
      },
      {
        label: 'Persistent symptoms at 20 mg/kg',
        description: 'Soft stop — re-evaluate diagnosis',
        next: 'aw-nard',
        urgency: 'urgent',
      },
      {
        label: 'Approaching 30 mg/kg — hard stop',
        description: 'Maximum dose reached — likely NOT withdrawal',
        next: 'aw-nard',
        urgency: 'critical',
      },
    ],

    summary: 'Check level if uncertain; >20mg/kg without improvement = re-evaluate diagnosis; 30mg/kg = upper therapeutic limit',
  },

  {
    id: 'aw-pb-success',
    type: 'info',
    module: 3,
    title: 'Phenobarbital — Controlled',
    body: '**Symptoms controlled with phenobarbital monotherapy.**\n\n**Key points for ongoing management:**\n• Phenobarbital will **auto-taper** over ~3-4 days due to long half-life\n• Little additional GABAergic therapy should be needed\n• **Do NOT add benzodiazepines** — synergistic sedation risk, especially after large cumulative phenobarbital doses [1]\n• Communicate total phenobarbital dose to ALL providers caring for the patient\n\n**If breakthrough symptoms occur:**\n• Additional [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal titration) 130 mg IV/PO/IM PRN\n• Oral or IM phenobarbital is acceptable for mild-moderate breakthrough on the ward [12]\n\n[Supportive Care](#/info/aw-supportive-care) — thiamine, electrolytes, refeeding risk',
    citation: [1, 9, 12],
    treatment: {
      firstLine: {
        drug: 'Phenobarbital',
        dose: '130 mg IV/PO/IM',
        route: 'IV, PO, or IM',
        frequency: 'PRN for breakthrough symptoms',
        duration: 'Auto-taper over 3-4 days due to long half-life',
        notes: 'Oral or IM acceptable on ward for mild-moderate breakthrough. Avoid benzodiazepines on top of phenobarbital load.',
      },
      monitoring: 'Monitor for oversedation. Communicate total phenobarbital dose to all providers. Check level if uncertain.',
    },
    next: 'aw-disposition',

    summary: 'Auto-tapers over 3-4 days — do NOT add benzodiazepines; communicate total dose to all providers',
  },

  {
    id: 'aw-nard',
    type: 'result',
    module: 3,
    title: 'NARD — Non-Alcohol-Related Delirium',
    body: '[NARD Recognition Guide](#/info/aw-nard-guide)\n\n⚠️ **If symptoms persist despite adequate phenobarbital (>20 mg/kg), the diagnosis may NOT be alcohol withdrawal.**\n\n**Clues to NARD:**\n• Agitation without other withdrawal signs (no tremor, normal BP, no tachycardia)\n• Symptoms persist >2-3 days into treatment\n• Cumulative phenobarbital >20 mg/kg without improvement\n\n**This is a critical recognition point** — continuing GABAergic medications for NARD creates a vicious cycle of over-medication → stupor → coma [1].\n\n**Management of NARD:**\n• **STOP** escalating GABAergic medications\n• Evaluate for other causes of delirium (infection, metabolic, medication-induced)\n• [Haloperidol](#/drug/haloperidol/acute agitation) 2-5 mg IV PRN for agitation\n• Consider dexmedetomidine for overnight sedation — stop in morning and reassess\n• Flumazenil may reverse benzodiazepine-induced delirium in patients who received benzos [13]',
    recommendation: 'Stop escalating GABAergic medications. Evaluate for alternative causes of delirium. Use antipsychotics (haloperidol) for symptom control. Dexmedetomidine for overnight sedation if needed.',
    confidence: 'recommended',
    citation: [1, 2, 13],
  },

  // --- BENZODIAZEPINE PATHWAY ---

  {
    id: 'aw-bz-select',
    type: 'question',
    module: 3,
    title: 'Benzodiazepine Selection',
    body: '**Long-acting benzodiazepines are preferred** — smoother clinical course, less chance of recurrent withdrawal or seizures [2].\n\n**Avoid intramuscular diazepam** — variable absorption [2].',
    citation: [2, 3],
    options: [
      {
        label: 'Diazepam (preferred — most patients)',
        description: 'Rapid onset (2-5 min IV), long-acting with active metabolites',
        next: 'aw-bz-dosing',
      },
      {
        label: 'Lorazepam (severe cirrhosis)',
        description: 'No active metabolites, shorter half-life — safer in liver disease',
        next: 'aw-bz-dosing',
      },
    ],

    summary: 'Diazepam preferred (rapid onset, long-acting); lorazepam for cirrhosis (no active metabolites); avoid IM diazepam',
  },

  {
    id: 'aw-bz-dosing',
    type: 'info',
    module: 3,
    title: 'Benzodiazepine Dosing Strategy',
    body: '**Symptom-triggered therapy (recommended for most)** [2][14]:\n• Assess with [CIWA-Ar](#/calculator/ciwa-ar) every 1-4 hours (severe: q10-15 min)\n• Medicate when CIWA-Ar ≥8\n• [Diazepam](#/drug/diazepam/alcohol withdrawal) 5-10 mg IV q5-10 min, OR\n• [Lorazepam](#/drug/lorazepam/alcohol withdrawal) 2-4 mg IV q15-20 min (cirrhosis)\n• Reduces total medication and length of stay vs fixed-dose [14]\n\n**Front-loading (high-risk patients):**\n• Appropriate for patients at risk of dangerous complications (older, cardiac disease, prior DT)\n• [Diazepam](#/drug/diazepam/alcohol withdrawal) 5-10 mg IV q5-10 min until calm\n• Some patients may require massive doses (>500 mg diazepam) [2]\n\n**Oral alternative (less severe):**\n• [Chlordiazepoxide](#/drug/chlordiazepoxide/alcohol withdrawal) 25-100 mg PO q1h PRN\n\n**Convert to oral** as soon as clinical response allows.\n\n**RASS target:** 0 to -1 (calm, alert to drowsy) [10]',
    citation: [2, 10, 14],
    treatment: {
      firstLine: {
        drug: 'Diazepam',
        dose: '5-10 mg IV',
        route: 'IV push',
        frequency: 'q5-10 min PRN',
        duration: 'Until RASS 0 to -1 achieved',
        notes: 'Preferred for most patients. Rapid onset, long-acting. Some patients may need >500 mg total.',
      },
      alternative: {
        drug: 'Lorazepam',
        dose: '2-4 mg IV',
        route: 'IV push',
        frequency: 'q15-20 min PRN',
        duration: 'Until RASS 0 to -1 achieved',
        notes: 'Use in severe cirrhosis (no active metabolites, shorter half-life). Slower onset than diazepam.',
      },
      monitoring: 'CIWA-Ar q1-4h (severe: q10-15 min). Target RASS 0 to -1. Continuous pulse oximetry. Monitor for respiratory depression.',
    },
    next: 'aw-bz-response',

    summary: 'Symptom-triggered with CIWA-Ar q1-4h; diazepam 5-10mg IV q5-10min to RASS 0 to -1; some need >500mg total',
  },

  {
    id: 'aw-bz-response',
    type: 'question',
    module: 3,
    title: 'Benzodiazepine — Response Assessment',
    body: '**Refractory DT** is not clearly defined, but consider if [2]:\n• Symptoms not controlled after >50 mg diazepam (or 10 mg lorazepam) in the first hour\n• >200 mg diazepam (or 40 mg lorazepam) in the first 3-4 hours\n\n~5-10% of patients will be benzodiazepine-refractory — they will subsequently respond to phenobarbital [1][9].',
    citation: [1, 2, 9],
    options: [
      {
        label: 'Controlled — symptoms improving',
        description: 'CIWA-Ar decreasing, RASS 0 to -1, stable vitals',
        next: 'aw-controlled',
      },
      {
        label: 'Refractory — not responding to benzos',
        description: 'Persistent agitation despite escalating doses',
        next: 'aw-refractory',
        urgency: 'critical',
      },
    ],

    summary: 'Refractory if >50mg diazepam in 1h or >200mg in 3-4h — 5-10% will need phenobarbital rescue',
  },

  {
    id: 'aw-refractory',
    type: 'info',
    module: 3,
    title: 'Refractory DT — Escalation',
    body: '**Add phenobarbital to benzodiazepine regimen** [1][2]:\n\n• [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal refractory) **130-260 mg IV q15-20 min** until symptoms controlled\n• Do NOT exceed cumulative 15 mg/kg in 24 hours when given WITH benzodiazepines [2]\n• **Intubation is frequently necessary** due to synergistic respiratory depression\n\n⚠️ **Phenobarbital + benzodiazepines are synergistic** — the combination is more dangerous than either alone. Use smaller incremental doses and monitor closely.\n\n**If still refractory:**\n• [Propofol](#/drug/propofol/refractory se) infusion — opens chloride channels independently of GABA, also antagonizes excitatory amino acids [2]\n• Requires intubation and ICU\n\n**Consider dissociative [Ketamine](#/drug/ketamine/acute agitation)** for immediate behavioral control while phenobarbital takes effect [1]:\n• 1.5-2 mg/kg IV — achieves control for ~30 minutes\n• Start phenobarbital during dissociation period',
    citation: [1, 2],
    treatment: {
      firstLine: {
        drug: 'Phenobarbital',
        dose: '130-260 mg IV',
        route: 'IV infusion',
        frequency: 'q15-20 min',
        duration: 'Until symptoms controlled (max 15 mg/kg/24h with benzos)',
        notes: 'Use smaller incremental doses due to synergy with benzodiazepines. Intubation frequently required.',
      },
      alternative: {
        drug: 'Ketamine',
        dose: '1.5-2 mg/kg IV',
        route: 'IV push',
        frequency: 'Single dose for immediate control',
        duration: '~30 min dissociation',
        notes: 'Bridges while phenobarbital takes effect. Useful for immediate behavioral control in severely agitated patient.',
      },
      monitoring: 'Prepare for intubation. Synergistic respiratory depression with phenobarbital + benzodiazepines. ICU admission required.',
    },
    next: 'aw-refractory-result',

    summary: 'Phenobarbital 130-260mg IV q15-20min + BZD is synergistic — intubation often needed; ketamine bridges while PB takes effect',
    safetyLevel: 'critical',
  },

  {
    id: 'aw-refractory-result',
    type: 'result',
    module: 3,
    title: 'Refractory DT — ICU Management',
    body: '**ICU admission required.** Intubation likely if using phenobarbital + benzodiazepine combination or propofol.\n\n**Ongoing management:**\n• Continue phenobarbital titration in ICU (avoid further benzodiazepines if possible)\n• Once controlled, **do NOT simultaneously titrate both** phenobarbital and benzodiazepines [1]\n• Maintenance: [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal titration) 130-260 mg IV total per day ÷ 2-3 doses × 3-5 days [2]\n\n**Consult medical toxicology or poison center** (1-800-222-1222) for refractory cases [2].\n\n[Supportive Care](#/info/aw-supportive-care) — thiamine, electrolytes, refeeding risk\n\n**Prolonged phenobarbital use induces hepatic enzymes** — anticipate altered drug metabolism. Monitor methadone levels if applicable [2].',
    recommendation: 'ICU admission with likely intubation. Phenobarbital + benzodiazepine or propofol. Consult toxicology. Transition to phenobarbital monotherapy when possible.',
    confidence: 'recommended',
    citation: [1, 2],
  },

  {
    id: 'aw-controlled',
    type: 'info',
    module: 3,
    title: 'Withdrawal Controlled — Supportive Care',
    body: 'Acute withdrawal symptoms are controlled. Address supportive care and plan disposition.\n\n[Supportive Care Reference](#/info/aw-supportive-care)\n\n**Thiamine (Wernicke prophylaxis):**\n• If altered mental status: [Thiamine](#/drug/thiamine/wernicke) **500 mg IV q8h** × 2-3 days [2][3]\n• If normal mental status: [Thiamine](#/drug/thiamine/wernicke) **100 mg IV daily** [2]\n• Always give thiamine BEFORE or WITH glucose [2]\n• Never delay dextrose for hypoglycemia\n\n**Electrolyte repletion:**\n• [Magnesium Sulfate](#/drug/magnesium-sulfate/hypomagnesemia) — alcoholics often severely depleted, may require multiple IV doses\n• Potassium — hypokalemia common from renal/extrarenal losses\n• Phosphate — monitor for refeeding syndrome in malnourished patients\n\n**Fluids:** Isotonic IV fluid until clinically euvolemic\n**Glucose:** Monitor fingerstick — risk of hypoglycemia with depleted glycogen stores\n**Nutrition:** Most patients are malnourished with high metabolic needs',
    citation: [1, 2, 3],
    treatment: {
      firstLine: {
        drug: 'Thiamine',
        dose: '500 mg IV (if AMS) or 100 mg IV (normal mental status)',
        route: 'IV',
        frequency: 'q8h (if AMS) or daily (normal mental status)',
        duration: '2-3 days IV, then oral',
        notes: 'Always give BEFORE or WITH glucose. Prevents Wernicke encephalopathy.',
      },
      alternative: {
        drug: 'Magnesium Sulfate',
        dose: '2-4 g IV',
        route: 'IV infusion',
        frequency: 'May repeat based on levels',
        duration: 'Until magnesium repleted',
        notes: 'Alcoholics often severely depleted. Also replace potassium and phosphate as needed.',
      },
      monitoring: 'Electrolytes daily (Mg, K, Phos). Fingerstick glucose q4-6h. Monitor for refeeding syndrome in malnourished patients.',
    },
    next: 'aw-disposition',

    summary: 'Thiamine 500mg IV q8h if AMS, 100mg daily if normal — aggressively replete Mg, K, phosphate; monitor for refeeding',
  },

  // =====================================================================
  // MODULE 4: DISPOSITION & AUD MEDICATIONS
  // =====================================================================

  {
    id: 'aw-disposition',
    type: 'question',
    module: 4,
    title: 'Disposition',
    body: '[ICU Admission Criteria](#/info/aw-icu-criteria)\n\n**ICU indications:**\n• Delirium tremens\n• Refractory withdrawal requiring phenobarbital + benzodiazepine\n• Intubation/mechanical ventilation\n• Significant comorbidities (cardiovascular disease, sepsis)\n• Recurrent seizures\n• Cumulative phenobarbital >15 mg/kg with benzodiazepines\n\n**Floor admission:**\n• Controlled withdrawal requiring ongoing monitoring\n• Transition to oral phenobarbital or benzodiazepine taper\n\n**Discharge (after adequate observation):**\n• Mild withdrawal fully resolved\n• Tolerating oral medications\n• Safe social situation and follow-up arranged\n• Consider initiating medication for AUD before discharge [15]',
    citation: [1, 2, 15],
    options: [
      {
        label: 'ICU admission',
        description: 'DT, refractory withdrawal, intubated, or significant comorbidities',
        next: 'aw-icu-admit',
        urgency: 'critical',
      },
      {
        label: 'Floor admission',
        description: 'Controlled withdrawal, needs continued monitoring/taper',
        next: 'aw-floor',
      },
      {
        label: 'Discharge',
        description: 'Resolved, tolerating PO, safe disposition',
        next: 'aw-aud-screen',
      },
    ],

    summary: 'ICU for DT/refractory/intubated; floor for controlled withdrawal needing taper; discharge if mild and resolved',
  },

  {
    id: 'aw-icu-admit',
    type: 'result',
    module: 4,
    title: 'ICU Admission',
    body: '**ICU management priorities:**\n• Continuous monitoring: vitals, SpO2, neurologic status\n• Continue treatment pathway (phenobarbital or benzodiazepine)\n• Frequent reassessment using RASS (preferred over CIWA-Ar for intubated patients) [2][10]\n• Aggressive electrolyte repletion\n• [Thiamine](#/drug/thiamine/wernicke) 500 mg IV q8h until alert\n\n**Monitor for complications:**\n• Aspiration pneumonia\n• Rhabdomyolysis (from prolonged agitation/restraints)\n• Cardiac dysrhythmias (correct Mg/K first)\n• Hyperthermia (temperature >40°C associated with increased mortality) [2]\n\n**After stabilization:**\n• Transfer to floor when RASS 0 to -1 on stable medication regimen\n• Continue oral phenobarbital or benzodiazepine taper\n• Initiate AUD medication before discharge if appropriate [15]',
    recommendation: 'ICU with continuous monitoring. Target RASS 0 to -1. Aggressive supportive care. Plan early transition to floor when stable.',
    confidence: 'definitive',
    citation: [1, 2, 10, 15],
    treatment: {
      firstLine: {
        drug: 'Thiamine',
        dose: '500 mg IV',
        route: 'IV',
        frequency: 'q8h',
        duration: 'Until alert and tolerating PO',
        notes: 'Higher dose for ICU patients with AMS. Continue aggressive supplementation.',
      },
      monitoring: 'Continuous vitals, SpO2, neuro checks. RASS q2-4h (preferred over CIWA-Ar if intubated). Electrolytes daily. Monitor for aspiration, rhabdo, dysrhythmias, hyperthermia.',
    },
  },

  {
    id: 'aw-floor',
    type: 'result',
    module: 4,
    title: 'Floor Admission',
    body: '**Floor management:**\n• Transition to oral medications:\n  — [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal titration) 130 mg PO/IM PRN for breakthrough symptoms [1][12]\n  — OR [Chlordiazepoxide](#/drug/chlordiazepoxide/alcohol withdrawal) 25-50 mg PO q6h with taper\n• CIWA-Ar monitoring q4-6h [2]\n• Continue thiamine, electrolyte repletion\n\n**Communicate to floor team** [1]:\n• Total cumulative phenobarbital dose given\n• Avoid benzodiazepines if patient received large phenobarbital load\n• Phenobarbital auto-tapers — additional doses may not be needed\n\n**Discharge planning:**\n• Screen for AUD and offer medication therapy\n• Arrange outpatient follow-up (addiction medicine, primary care)\n• Consider social work consult for substance use resources',
    recommendation: 'Floor admission with oral medication transition. Monitor with CIWA-Ar q4-6h. Communicate total phenobarbital dose to receiving team. Plan AUD medication initiation before discharge.',
    confidence: 'recommended',
    citation: [1, 2, 12],
    treatment: {
      firstLine: {
        drug: 'Phenobarbital',
        dose: '130 mg PO/IM',
        route: 'PO or IM',
        frequency: 'PRN for breakthrough symptoms',
        duration: 'As needed during admission (auto-tapers)',
        notes: 'Phenobarbital auto-tapers due to long half-life. Additional doses may not be needed.',
      },
      alternative: {
        drug: 'Chlordiazepoxide',
        dose: '25-50 mg PO',
        route: 'PO',
        frequency: 'q6h',
        duration: 'Taper over 3-5 days',
        notes: 'Use if patient did NOT receive phenobarbital loading. Do not combine with large phenobarbital load.',
      },
      monitoring: 'CIWA-Ar q4-6h. Continue thiamine and electrolyte repletion. Communicate total phenobarbital dose to floor team.',
    },
  },

  {
    id: 'aw-aud-screen',
    type: 'question',
    module: 4,
    title: 'AUD Medication Screening',
    body: '[AUD Medication Comparison](#/info/aw-aud-comparison)\n\n**Medication for Alcohol Use Disorder (MAUD)** should be offered to patients with moderate-severe AUD or those who request medical therapy [15][16].\n\n**Benefits of in-hospital initiation:**\n• Patients are sober and receptive\n• Can manage initial side effects (nausea, diarrhea)\n• Associated with reduced ED visits and readmissions [15]\n• Combination with psychosocial interventions is ideal\n\n**Contraindications to in-hospital initiation:**\n• Patient actively refusing treatment\n• Unstable medical condition requiring full focus\n• Unable to arrange follow-up',
    citation: [15, 16, 17],
    options: [
      {
        label: 'Initiate MAUD',
        description: 'Patient willing, appropriate candidate',
        next: 'aw-aud-select',
      },
      {
        label: 'Defer — discharge with referral',
        description: 'Not appropriate now or patient declines',
        next: 'aw-discharge',
      },
    ],

    summary: 'In-hospital MAUD initiation reduces ED visits and readmissions — patients are sober and receptive',
  },

  {
    id: 'aw-aud-select',
    type: 'question',
    module: 4,
    title: 'AUD Medication Selection',
    body: '[AUD Medication Comparison](#/info/aw-aud-comparison) — detailed selection guide.\n\n**First-line: Naltrexone** [15][16][17]\n• NNT 12 (prevent return to heavy drinking)\n• Once daily dosing, reduces cravings\n• Supports both abstinence and reduced-consumption goals\n\n**Second-line: Acamprosate** [15][16]\n• NNT 9-12 (prevent return to any drinking)\n• Safe in cirrhosis (not hepatically metabolized)\n• Best for abstinence-focused patients\n\n**If one agent fails, stop and try another** — combination therapy has not been shown to be more effective [17].\n\nOptimal duration: at least 6 months [16].',
    citation: [15, 16, 17],
    options: [
      {
        label: 'Naltrexone (first-line)',
        description: 'No cirrhosis, no current opioid use, LFTs <5× normal',
        next: 'aw-naltrexone',
      },
      {
        label: 'Acamprosate (cirrhosis-safe)',
        description: 'Advanced cirrhosis or LFTs >5× normal, abstinence goal',
        next: 'aw-acamprosate',
      },
      {
        label: 'Other options',
        description: 'Gabapentin, topiramate, or disulfiram',
        next: 'aw-aud-other',
      },
    ],

    summary: 'Naltrexone first-line (NNT 12, once daily); acamprosate if cirrhosis (safe, NNT 9-12); minimum 6 months duration',
  },

  {
    id: 'aw-naltrexone',
    type: 'result',
    module: 4,
    title: 'Naltrexone — First-Line AUD Treatment',
    body: '[Naltrexone](#/drug/naltrexone/alcohol use disorder)\n\n**Dosing:**\n• Start 25 mg PO daily × 3-7 days (reduces side effects)\n• Maintenance: **50 mg PO daily**\n• Take with food to reduce nausea\n• For persistent symptoms: may increase to 100 mg daily\n\n**Contraindications:**\n• Current opioid use (precipitates withdrawal)\n• Need for opioids in near term (stop 48-72h before surgery)\n• LFTs >5× normal or Child-Pugh C cirrhosis\n• GFR <45 mL/min\n\n**Monitoring:**\n• LFTs at baseline, then q6 months [15]\n• Monitor for depression/suicidality\n\n**Common side effects (FDA label, alcoholism study):** Nausea (10%), headache (7%), dizziness (4%), nervousness (4%), fatigue (4%), insomnia (3%), somnolence (2%). Usually improve over time.\n\n**Mechanism:** Mu-opioid receptor antagonist — blocks alcohol-related reward signaling. Reduces cravings and heavy drinking.',
    recommendation: 'Naltrexone 25 mg daily × 3-7 days, then 50 mg daily. Monitor LFTs q6 months. Arrange outpatient follow-up for ongoing management.',
    confidence: 'recommended',
    citation: [15, 16, 17],
    treatment: {
      firstLine: {
        drug: 'Naltrexone',
        dose: '25 mg PO daily (start), then 50 mg PO daily (maintenance)',
        route: 'PO',
        frequency: 'Once daily',
        duration: 'Minimum 6 months, continue indefinitely if beneficial',
        notes: 'Take with food to reduce nausea. Start low to minimize GI side effects. May increase to 100 mg daily if needed.',
      },
      monitoring: 'LFTs at baseline, then q6 months. Monitor for depression/suicidality. NNT 12 for preventing return to heavy drinking.',
    },
  },

  {
    id: 'aw-acamprosate',
    type: 'result',
    module: 4,
    title: 'Acamprosate — Cirrhosis-Safe Option',
    body: '[Acamprosate](#/drug/acamprosate/alcohol use disorder)\n\n**Dosing:**\n• Start 333 mg PO TID (to minimize GI side effects)\n• Maintenance: **666 mg PO TID** (1998 mg/day)\n• For weight <60 kg: consider lower starting dose\n• Take on empty stomach (food reduces absorption)\n\n**Renal dosing:**\n• GFR 30-50 mL/min: 333 mg TID\n• GFR <30 mL/min: **Contraindicated**\n\n**Key advantage:** Not metabolized by the liver. No dose adjustment in mild to moderate hepatic impairment (Child-Pugh A-B). Not evaluated in severe impairment (Child-Pugh C)\n\n**Side effects:** Diarrhea (~25%, usually resolves in days), anxiety, fatigue. Very well tolerated overall.\n\n**Monitoring:** No routine labs required. Monitor adherence (TID dosing is challenging).\n\n**Mechanism:** Modulates glutamatergic neurotransmission (NMDA receptors). Best for patients pursuing abstinence strategy.\n\nMay help improve sleep architecture and reduce sleep deprivation-induced cravings [17].',
    recommendation: 'Acamprosate 333 mg TID initially, titrate to 666 mg TID. No hepatic monitoring needed. Best for abstinence goal in patients with liver disease.',
    confidence: 'recommended',
    citation: [15, 16, 17],
    treatment: {
      firstLine: {
        drug: 'Acamprosate',
        dose: '333 mg PO TID (start), then 666 mg PO TID (maintenance)',
        route: 'PO',
        frequency: 'TID (three times daily)',
        duration: 'Minimum 6 months, continue indefinitely if beneficial',
        notes: 'Take on empty stomach. Safe in cirrhosis (not hepatically metabolized). GFR 30-50: 333 mg TID. Contraindicated if GFR <30.',
      },
      monitoring: 'No routine labs required. Monitor adherence (TID dosing is challenging). NNT 9-12 for preventing return to drinking.',
    },
  },

  {
    id: 'aw-aud-other',
    type: 'result',
    module: 4,
    title: 'Other AUD Medications',
    body: '[AUD Medication Comparison](#/info/aw-aud-comparison)\n\n[Gabapentin](#/drug/gabapentin/alcohol use disorder) [16][17]:\n• Least evidence among AUD medications\n• May help with residual withdrawal symptoms and neuropathy\n• Risk of misuse/abuse (~1% general population)\n• Renally cleared — contraindicated in renal failure\n• Avoid with concurrent opioid use\n\n**Topiramate** [16]:\n• Increased odds of maintaining abstinence (OR 1.88)\n• Requires slow dose titration to minimize side effects\n• Side effects: metabolic acidosis, somnolence, paresthesia\n• Mostly cleared by the kidneys (about 70% unchanged in urine): use half the usual dose if CrCl is below 70 mL/min/1.73 m²\n• Moderate to severe hepatic impairment lowers clearance by about 26%: use with caution (not a labeled contraindication)\n• May help comorbid seizure disorder\n\n**Disulfiram** [16][17]:\n• Aversion therapy — causes severe reaction with alcohol exposure\n• Most toxic agent: hepatotoxicity, disulfiram reactions\n• Requires close LFT monitoring (baseline + 2 weeks + monthly)\n• Multiple contraindications: cirrhosis, renal dysfunction, seizure disorder, coronary disease, psychosis\n• Only effective with supervised administration\n\n**For most patients, naltrexone or acamprosate should be tried first.**',
    recommendation: 'Third-line options for AUD when naltrexone and acamprosate have failed or are contraindicated. Arrange outpatient follow-up for titration and monitoring.',
    confidence: 'consider',
    citation: [16, 17],
  },

  {
    id: 'aw-discharge',
    type: 'result',
    module: 4,
    title: 'Discharge Planning',
    body: '**Before discharge:**\n• Ensure withdrawal symptoms have resolved\n• Patient tolerating oral medications\n• Electrolytes corrected\n• [Thiamine](#/drug/thiamine/wernicke) — transition to PO (100 mg daily)\n• If on phenobarbital: auto-taper provides ongoing coverage for days [1]\n\n**Discharge medications:**\n• Thiamine 100 mg PO daily × 5 days\n• Folate 1 mg PO daily\n• Multivitamin daily\n• AUD medication if initiated (naltrexone, acamprosate)\n\n**Follow-up:**\n• Primary care within 1 week\n• Addiction medicine referral\n• AA or other peer support programs\n• Social work resources (housing, employment, counseling)\n\n**Counsel patient:**\n• Risk of future withdrawal episodes increases with each successive episode ("kindling")\n• Importance of medication adherence for AUD\n• Return precautions: seizure, confusion, hallucinations',
    recommendation: 'Discharge with thiamine, folate, multivitamin. AUD medication if appropriate. Follow-up within 1 week. Addiction medicine and psychosocial referrals.',
    confidence: 'recommended',
    citation: [1, 2, 15],
    treatment: {
      firstLine: {
        drug: 'Thiamine',
        dose: '100 mg PO daily',
        route: 'PO',
        frequency: 'Once daily',
        duration: '5 days minimum',
        notes: 'Replenish depleted stores. Continue indefinitely if continued alcohol use expected.',
      },
      alternative: {
        drug: 'Folic Acid',
        dose: '1 mg PO daily',
        route: 'PO',
        frequency: 'Once daily',
        duration: 'Ongoing',
        notes: 'Addresses folate deficiency common in alcoholism. Also prescribe daily multivitamin.',
      },
      monitoring: 'Follow-up within 1 week. Return precautions: seizure, confusion, hallucinations. Kindling increases risk of future withdrawal episodes.',
    },
  },

];

export const ALCOHOL_WITHDRAWAL_NODE_COUNT = ALCOHOL_WITHDRAWAL_NODES.length;

export const ALCOHOL_WITHDRAWAL_MODULE_LABELS = [
  'Assessment',
  'Severity',
  'Treatment',
  'Disposition & AUD',
];

export const ALCOHOL_WITHDRAWAL_CITATIONS: Citation[] = [
  { num: 1, text: 'Farkas J. Alcohol withdrawal & alcohol use disorder. Internet Book of Critical Care (IBCC). EMCrit. Updated March 2023. https://emcrit.org/ibcc/etoh/' },
  { num: 2, text: 'Hoffman RS, Weinhouse GL. Management of moderate and severe alcohol withdrawal syndromes. UpToDate. Updated March 2026.' },
  { num: 3, text: 'Wolf C, Curry A, Nacht J, Simpson SA. Management of Alcohol Withdrawal in the Emergency Department: Current Perspectives. Open Access Emerg Med. 2020;12:53-65. doi:10.2147/OAEM.S235288' },
  { num: 4, text: 'Farrokh S, Roels C, Owusu KA, Nelson SE, Cook AM. Alcohol Withdrawal Syndrome in Neurocritical Care Unit: Assessment and Treatment Challenges. Neurocrit Care. 2021;34(2):593-607. doi:10.1007/s12028-020-01061-8' },
  { num: 5, text: 'Maldonado JR, Sher Y, Das S, et al. Prospective Validation Study of the Prediction of Alcohol Withdrawal Severity Scale (PAWSS) in Medically Ill Inpatients. Alcohol Alcohol. 2015;50(5):509-518. doi:10.1093/alcalc/agv043' },
  { num: 6, text: 'Rosenson J, Clements C, Simon B, et al. Phenobarbital for acute alcohol withdrawal: a prospective randomized double-blind placebo-controlled study. J Emerg Med. 2013;44(3):592-598. doi:10.1016/j.jemermed.2012.07.056' },
  { num: 7, text: 'Tong Y. Seizures caused by pyridoxine (vitamin B6) deficiency in adults: A case report and literature review. Intractable Rare Dis Res. 2014;3(2):52-56. doi:10.5582/irdr.2014.01005' },
  { num: 8, text: 'Lee DG, Lee Y, Shin H, Kang K, Park JM, Kim BK, Kwon O, Lee JJ. Seizures Related to Vitamin B6 Deficiency in Adults. J Epilepsy Res. 2015;5(1):23-24. doi:10.14581/jer.15006' },
  { num: 9, text: 'Nisavic M, Nejad SH, Isenberg BM, et al. Use of Phenobarbital in Alcohol Withdrawal Management — A Retrospective Comparison Study. Psychosomatics. 2019;60(5):458-467. doi:10.1016/j.psym.2019.02.002' },
  { num: 10, text: 'Oks M, Cleven KL, Healy L, et al. The Safety and Utility of Phenobarbital Use for the Treatment of Severe Alcohol Withdrawal Syndrome in the Medical Intensive Care Unit. J Intensive Care Med. 2020;35(9):844-850. doi:10.1177/0885066618783947' },
  { num: 11, text: 'Ives TJ, Mooney AJ 3rd, Gwyther RE. Pharmacokinetic dosing of phenobarbital in the treatment of alcohol withdrawal syndrome. South Med J. 1991;84(1):18-21. doi:10.1097/00007611-199101000-00006' },
  { num: 12, text: 'Tangmose K, Nielsen MK, Allerup P, Ulrichsen J. Linear correlation between phenobarbital dose and concentration in alcohol withdrawal patients. Dan Med Bull. 2010;57(8):A4141.' },
  { num: 13, text: 'Moore PW, Donovan JW, Burkhart KK, et al. Safety and efficacy of flumazenil for reversal of iatrogenic benzodiazepine-associated delirium toxicity during treatment of alcohol withdrawal. J Med Toxicol. 2014;10(2):126-132. doi:10.1007/s13181-014-0391-6' },
  { num: 14, text: 'Saitz R, Mayo-Smith MF, Roberts MS, et al. Individualized treatment for alcohol withdrawal: A randomized double-blind controlled trial. JAMA. 1994;272(7):519-523. doi:10.1001/jama.1994.03520070039035' },
  { num: 15, text: 'Borgundvaag B, Bellolio F, Miles I, et al. Guidelines for Reasonable and Appropriate Care in the Emergency Department (GRACE-4): Alcohol use disorder and cannabinoid hyperemesis syndrome management in the emergency department. Acad Emerg Med. 2024;31(5):425-455. doi:10.1111/acem.14911' },
  { num: 16, text: 'Wood E, Bright J, Hsu K, et al. Canadian guideline for the clinical management of high-risk drinking and alcohol use disorder. CMAJ. 2023;195(40):E1364-E1379. doi:10.1503/cmaj.230715' },
  { num: 17, text: 'Fairbanks J, Umbreit A, Kolla BP, et al. Evidence-Based Pharmacotherapies for Alcohol Use Disorder: Clinical Pearls. Mayo Clin Proc. 2020;95(9):1964-1977. doi:10.1016/j.mayocp.2020.01.030' },
];
