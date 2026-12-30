// MedKitt — Hypertension in Pregnancy
// Covers the full spectrum: chronic HTN, gestational HTN, preeclampsia (± severe features),
// HELLP, superimposed preeclampsia, severe-range BP emergency, postpartum HTN.
// Eclampsia (active seizures) is handled in the dedicated Eclampsia consult — link only.
// Based on ACOG PB 222 (2020), ACOG CO 767 (2019), ACOG PB 203 (2019 — Chronic HTN),
// SMFM 2022, CHAP trial (NEJM 2022), and the USPSTF 2021 aspirin prophylaxis guidance.
// 6 modules. 30 nodes total.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const HTN_PREGNANCY_CRITICAL_ACTIONS = [
  { text: 'Severe-range BP (≥160 SBP OR ≥110 DBP) sustained ≥15 min → treat within 30–60 min', nodeId: 'htnp-severe-acute' },
  { text: 'First-line severe-range options: IV labetalol, IV hydralazine, or PO nifedipine IR', nodeId: 'htnp-severe-choose' },
  { text: 'Magnesium sulfate for seizure prophylaxis in preeclampsia w/ severe features — 4–6 g IV load, 1–2 g/hr', nodeId: 'htnp-mag-prophylaxis' },
  { text: 'If active seizure → Eclampsia pathway (separate consult)', nodeId: 'htnp-seizure-redirect' },
  { text: 'Labs at presentation: CBC + smear, Cr, AST/ALT, LDH, uric acid, UA + spot protein/Cr', nodeId: 'htnp-workup' },
  { text: 'Fetal assessment: continuous EFM, growth/AFI US when indicated', nodeId: 'htnp-fetal' },
  { text: 'Delivery is definitive treatment — timing by disease severity + gestational age', nodeId: 'htnp-delivery-timing' },
  { text: 'Postpartum BP check at 3–7 days — eclampsia/stroke risk persists up to 6 weeks', nodeId: 'htnp-postpartum' },
  { text: 'Aspirin 81 mg daily 12–28 wk for high-risk patients in future pregnancies', nodeId: 'htnp-asa-prophylaxis' },
];

export const HTN_PREGNANCY_MODULE_LABELS = [
  'Recognition',
  'Workup',
  'Severe-Range BP',
  'Preeclampsia Spectrum',
  'HELLP & Complications',
  'Postpartum & Prevention',
];

export const HTN_PREGNANCY_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: RECOGNITION & CLASSIFICATION
  // =====================================================================
  {
    id: 'htnp-start',
    type: 'info',
    module: 1,
    title: 'Hypertension in Pregnancy',
    body: '[HTN in Pregnancy Steps Summary](#/info/htnp-steps-summary)\n\n**Hypertensive disorders complicate ~10% of pregnancies** and are a leading cause of maternal morbidity and mortality in the US. [1,2]\n\n**This consult covers the full spectrum:**\n• **Chronic hypertension** (pre-pregnancy or <20 weeks)\n• **Gestational hypertension** (new HTN ≥20 weeks, no proteinuria/end-organ)\n• **Preeclampsia** — without and with severe features\n• **Superimposed preeclampsia** on chronic HTN\n• **HELLP syndrome**\n• **Severe-range BP emergency** (≥160/110)\n• **Postpartum hypertension** (up to 6 weeks)\n\n**Active eclamptic seizure?** → Go directly to the [Eclampsia consult](#/tree/eclampsia). This tree does not repeat active-seizure management.\n\n**Key principle:** Severe-range BP is a bona-fide emergency. Stroke — not seizure — is the leading cause of maternal death from preeclampsia. Treat within 30–60 min of confirmation. [3]\n\nRelated: [Autonomic Dysreflexia](#/tree/autonomic-dysreflexia)',
    citation: [1, 2, 3],
    calculatorLinks: [
      { id: 'map-calculator', label: 'MAP Calculator' },
    ],
    next: 'htnp-definitions',
    summary: '10% of pregnancies. Stroke (not seizure) is #1 preeclampsia death cause — treat severe BP <30–60 min. Active seizure → Eclampsia consult.',
    skippable: true,
  },

  {
    id: 'htnp-definitions',
    type: 'info',
    module: 1,
    title: 'Definitions — ACOG 2020',
    body: '**Hypertension thresholds:** [1]\n\n| Category | BP / Timing |\n|----------|-------------|\n| **Non-severe** | SBP 140–159 OR DBP 90–109 on ≥2 occasions ≥4 h apart |\n| **Severe-range** | SBP ≥160 OR DBP ≥110 — confirm within minutes (not hours) if sustained |\n\n**Chronic HTN:** HTN diagnosed **before pregnancy** OR **<20 weeks** OR persists >12 weeks postpartum.\n\n**Gestational HTN:** New HTN **≥20 weeks**, **no proteinuria**, **no end-organ dysfunction**.\n• 15–25% progress to preeclampsia — follow closely.\n• Resolves by 12 weeks postpartum (otherwise reclassify as chronic HTN).\n\n**Preeclampsia:** HTN ≥20 weeks PLUS one of: [1]\n• Proteinuria ≥300 mg/24 h OR urine protein/Cr ≥0.3 OR dipstick ≥2+ (if no quantitative test)\n• OR end-organ dysfunction (see next node)\n\n**Superimposed preeclampsia:** Chronic HTN PLUS new proteinuria/end-organ dysfunction OR sudden BP worsening. Highest-risk subgroup.\n\n**Postpartum preeclampsia:** New-onset up to **6 weeks postpartum**. 55% occur in women without antepartum preeclampsia. [4]',
    citation: [1, 4],
    next: 'htnp-severe-features',
    summary: 'Severe-range = SBP≥160 or DBP≥110. Preeclampsia = HTN + proteinuria or end-organ. Superimposed = highest risk.',
  },

  {
    id: 'htnp-severe-features',
    type: 'info',
    module: 1,
    title: 'Severe Features of Preeclampsia',
    body: '**ANY one feature = preeclampsia with severe features** → magnesium + expedited delivery planning. [1]\n\n**Severe-range BP**\n• SBP ≥160 OR DBP ≥110 on 2 readings ≥4 h apart (or sooner if antihypertensives started)\n\n**Thrombocytopenia**\n• Platelets **<100,000/µL**\n\n**Hepatic**\n• AST or ALT **>2× upper limit of normal**\n• Severe persistent RUQ/epigastric pain unresponsive to meds, not explained by other diagnosis\n\n**Renal**\n• Serum Cr **>1.1 mg/dL** OR **doubling of baseline** Cr\n\n**Pulmonary edema**\n\n**New-onset CNS symptoms**\n• Severe headache unresponsive to meds, not explained by other diagnosis\n• New visual disturbances (scotomata, blurring, photopsia, cortical blindness)\n\n**IUGR** alone is **no longer** a severe feature (removed in 2013). Proteinuria amount is also **no longer** used for severity grading. [1]\n\n**Remember:** ~25% of severe preeclampsia presents **without proteinuria**. Do not require proteinuria to diagnose. [5]',
    citation: [1, 5],
    next: 'htnp-presentation-branch',
    summary: 'Severe = SBP≥160/DBP≥110, plt<100K, LFTs >2×, Cr>1.1 or doubled, pulm edema, new HA/visual. IUGR/proteinuria no longer severity markers.',
    safetyLevel: 'warning',
  },

  {
    id: 'htnp-presentation-branch',
    type: 'question',
    module: 1,
    title: 'Clinical Scenario',
    body: 'What is the presenting scenario? [1,3]',
    citation: [1, 3],
    options: [
      {
        label: 'Active seizure / Eclampsia',
        description: 'Generalized tonic-clonic seizure in HTN patient',
        next: 'htnp-seizure-redirect',
        urgency: 'critical',
      },
      {
        label: 'Severe-range BP ≥160/110',
        description: 'Confirmed or persistent severe-range BP — treat now',
        next: 'htnp-severe-acute',
        urgency: 'critical',
      },
      {
        label: 'Non-severe HTN, workup needed',
        description: 'BP 140–159 / 90–109 — classify and assess',
        next: 'htnp-workup',
      },
      {
        label: 'Postpartum HTN / readmission',
        description: 'New or persistent HTN after delivery',
        next: 'htnp-postpartum',
      },
      {
        label: 'Future-pregnancy prophylaxis question',
        description: 'Prior preeclampsia or high-risk — aspirin guidance',
        next: 'htnp-asa-prophylaxis',
        urgency: 'urgent',
      },
    ],
    summary: 'Triage: active seizure → Eclampsia tree, severe BP → treat now, non-severe → workup, postpartum, or ASA prophylaxis.',
  },

  {
    id: 'htnp-seizure-redirect',
    type: 'result',
    module: 1,
    title: 'Active Seizure — Go to Eclampsia Consult',
    body: '**Active eclamptic seizure management is covered in the dedicated Eclampsia consult.** [6]\n\n**Open:** [Eclampsia consult](#/tree/eclampsia)\n\n**Immediate actions while you navigate there:** [6]\n• Left lateral decubitus position, protect airway — do NOT put anything in the mouth\n• High-flow O₂ by NRB, pulse ox, continuous monitoring\n• 2 large-bore IVs, labs including CBC, CMP, LFTs, uric acid, coags, type and screen, Mg level\n• Start [magnesium sulfate](#/drug/magnesium-sulfate/eclampsia) 4–6 g IV over 20–30 min loading dose\n• Treat severe-range BP concurrently (labetalol, hydralazine, or nifedipine — see Severe-Range BP module)\n• OB STAT consult, fetal monitoring, prepare for delivery\n\n**This tree covers:** chronic HTN, gestational HTN, preeclampsia (± severe features), HELLP, and postpartum HTN — everything **except** active seizure management.',
    recommendation: 'Navigate to the Eclampsia consult for full seizure management. Start magnesium load and treat severe BP in parallel.',
    confidence: 'definitive',
    citation: [6],
    summary: 'Eclampsia is in its own tree — navigate there. Start mag load and treat severe BP in parallel while en route.',
  },

  // =====================================================================
  // MODULE 2: DIAGNOSTIC WORKUP
  // =====================================================================
  {
    id: 'htnp-workup',
    type: 'info',
    module: 2,
    title: 'Workup — Labs & Assessment',
    body: '**Baseline preeclampsia labs (draw on every patient with new or worsening HTN ≥20 wk):** [1]\n\n| Test | Why |\n|------|-----|\n| **CBC with smear** | Platelets <100K = severe feature. Schistocytes = HELLP/MAHA. Hemoconcentration = 3rd-spacing. |\n| **Serum creatinine** | >1.1 mg/dL or doubling = severe feature. Oliguria — AKI. |\n| **AST, ALT, LDH** | >2× ULN = severe feature. LDH >600 = HELLP hemolysis marker. |\n| **Uric acid** | Elevated uric acid supports preeclampsia (not diagnostic alone). |\n| **UA with spot protein/Cr OR 24-h urine** | ≥0.3 or ≥300 mg/24 h = proteinuria. |\n| **Type & screen** | HELLP, abruption, delivery preparation. |\n| **PT/PTT, fibrinogen** | If HELLP or abruption suspected (DIC risk). |\n\n**History:**\n• Headache, visual changes, epigastric/RUQ pain, dyspnea, decreased fetal movement\n• Prior preeclampsia, chronic HTN, renal disease, diabetes, SLE/APS, multiple gestation\n\n**Exam:**\n• Confirm BP with properly sized cuff, seated, arm at heart level\n• Reflexes (hyperreflexia/clonus), lung exam (pulmonary edema), abdominal tenderness (HELLP, abruption)\n• Fundoscopy if visual symptoms\n\n**Do NOT send:** routine sFlt-1/PlGF ratio — not standard of care in US ED as of 2026. [1]',
    citation: [1],
    next: 'htnp-fetal',
    summary: 'CBC, Cr, LFTs, LDH, uric acid, UA + spot protein/Cr, T&S. Do NOT require proteinuria to diagnose severe preeclampsia.',
  },

  {
    id: 'htnp-fetal',
    type: 'info',
    module: 2,
    title: 'Fetal Assessment',
    body: '**Every HTN-in-pregnancy evaluation includes fetal assessment.** [1,7]\n\n**Continuous electronic fetal monitoring (EFM)** when viable (≥23–24 weeks):\n• Baseline 20–30 min tracing\n• Watch for late decels, minimal variability, bradycardia\n\n**Obstetric US** — order when BP changes or clinical worsening:\n• **Fetal growth** (EFW, AC, HC) — IUGR/SGA raises preeclampsia suspicion\n• **AFI / deepest vertical pocket** — oligohydramnios = placental insufficiency\n• **Umbilical artery Doppler** — absent/reversed end-diastolic flow = uteroplacental dysfunction\n• **Placental assessment** — abruption (retroplacental hematoma), previa\n\n**Growth restriction is no longer a severe feature** of preeclampsia (removed 2013) but still informs delivery timing. [1]\n\n**Antenatal corticosteroids** — [betamethasone](#/drug/dexamethasone/antenatal corticosteroids) 12 mg IM q24h × 2 doses (or [dexamethasone](#/drug/dexamethasone/antenatal corticosteroids) 6 mg IM q12h × 4 doses) if:\n• 23 0/7 – 33 6/7 weeks AND delivery expected within 7 days\n• Consider 34 0/7 – 36 6/7 weeks if no prior steroid course\n• **Do NOT delay delivery** for a completed steroid course if maternal/fetal status is deteriorating.',
    citation: [1, 7],
    next: 'htnp-classify',
    summary: 'Continuous EFM, growth + AFI + UA Doppler US. Betamethasone 23–34 wk if delivery within 7 d — do not delay delivery for steroids if deteriorating.',
  },

  {
    id: 'htnp-classify',
    type: 'question',
    module: 2,
    title: 'Classify the Disorder',
    body: 'Based on history + workup, which category fits best? [1]\n\n**Tip:** Severe features override everything — if any present, go to severe-features management regardless of subtype.\n\nPreeclampsia before 20 weeks: look for a mole, [Molar Pregnancy](#/tree/molar-pregnancy). [18]',
    citation: [1, 18],
    options: [
      {
        label: 'Chronic HTN',
        description: 'HTN before pregnancy or <20 wk, no severe features',
        next: 'htnp-chronic',
      },
      {
        label: 'Gestational HTN',
        description: 'New HTN ≥20 wk, no proteinuria, no end-organ',
        next: 'htnp-gestational',
      },
      {
        label: 'Preeclampsia — no severe features',
        description: 'HTN + proteinuria and NO severe feature: BP <160/110, platelets ≥100K, LFTs <2× ULN, Cr ≤1.1 (not doubled), no pulmonary edema, no new headache or visual symptoms. Any end-organ finding = severe features.',
        next: 'htnp-pe-no-severe',
      },
      {
        label: 'Preeclampsia with severe features',
        description: 'Any severe feature (BP ≥160/110, plt <100K, LFTs >2×, Cr >1.1, pulm edema, CNS sx)',
        next: 'htnp-pe-severe',
        urgency: 'critical',
      },
      {
        label: 'Superimposed preeclampsia',
        description: 'Chronic HTN + new proteinuria, end-organ, or sudden BP worsening',
        next: 'htnp-superimposed',
        urgency: 'urgent',
      },
      {
        label: 'Suspected HELLP',
        description: 'Hemolysis, elevated LFTs, low platelets — RUQ pain, N/V',
        next: 'htnp-hellp',
        urgency: 'critical',
      },
    ],
    summary: 'Classify: chronic, gestational, preeclampsia ± severe, superimposed, or HELLP. Severe features override everything.',
  },

  // =====================================================================
  // MODULE 3: SEVERE-RANGE BP EMERGENCY
  // =====================================================================
  {
    id: 'htnp-severe-acute',
    type: 'info',
    module: 3,
    title: 'Severe-Range BP — Act Now',
    body: '**Severe-range BP = SBP ≥160 OR DBP ≥110.** Persistent for ≥15 min = **hypertensive emergency**. [3,8]\n\n**Why this is a true emergency:**\n• **Hemorrhagic stroke** is the leading cause of maternal death from preeclampsia (SBP is the better predictor than DBP). [8]\n• Placental abruption, pulmonary edema, and cardiac failure risk climb sharply.\n\n**Goals:**\n• **Target BP: 140–150 / 90–100 mmHg** — do NOT chase "normal" BP. [3]\n• Treat within **30–60 minutes** of confirmation.\n• Do NOT drop MAP >25% in the first hour — placental hypoperfusion risk.\n\n**Confirm the reading:** 2 severe-range readings ≥15 min apart is the threshold. If clearly elevated and persistent, start treatment on the first confirmed reading — do not delay waiting for the formal 4-hour repeat. [8]\n\n**Parallel actions:**\n• IV access ×2, continuous BP monitoring (q5 min during titration), pulse ox\n• Labs (see Workup module)\n• Continuous fetal monitoring\n• OB consult, notify anesthesia and neonatology if delivery likely\n• **Start magnesium sulfate seizure prophylaxis now, in parallel with BP treatment, do not wait for BP control:** 4–6 g IV load, then 1–2 g/hr (gestational HTN or preeclampsia with severe features, or eclampsia; not for chronic HTN alone without severe features). Magnesium is not an antihypertensive. [3]',
    citation: [3, 8],
    calculatorLinks: [
      { id: 'map-calculator', label: 'MAP Calculator' },
    ],
    next: 'htnp-severe-choose',
    summary: 'Severe-range = ≥160/110. Treat within 30–60 min. Target 140–150/90–100. Stroke > seizure as cause of death. Don\'t drop MAP >25% in 1 h.',
    safetyLevel: 'critical',
  },

  {
    id: 'htnp-severe-choose',
    type: 'question',
    module: 3,
    title: 'Choose First-Line Agent',
    body: '**All three are acceptable ACOG-endorsed first-line options.** [3] Choose based on access, contraindications, and prior response.',
    citation: [3],
    options: [
      {
        label: 'IV Labetalol',
        description: 'Fastest onset (2–5 min), most predictable. Avoid in asthma, bradycardia, HF.',
        next: 'htnp-severe-labetalol',
      },
      {
        label: 'IV Hydralazine',
        description: 'Good option if labetalol contraindicated. Slower onset (10–20 min), may cause reflex tachycardia.',
        next: 'htnp-severe-hydralazine',
      },
      {
        label: 'PO Nifedipine IR',
        description: 'Use when IV access is delayed or unavailable. Fast (10–20 min), safe with magnesium.',
        next: 'htnp-severe-nifedipine',
      },
    ],
    summary: 'IV labetalol, IV hydralazine, or PO nifedipine IR — all first-line. Pick by access, contraindications, prior response.',
  },

  {
    id: 'htnp-severe-labetalol',
    type: 'info',
    module: 3,
    title: 'Labetalol Protocol',
    body: '**[Labetalol](#/drug/labetalol/severe hypertension pregnancy) IV — combined α₁ + β blocker (β:α ≈ 7:1).** [3]\n\n**Escalating ACOG protocol:**\n\n| Step | Dose | Wait | If still ≥160/110 |\n|------|------|------|--------------------|\n| 1 | **20 mg IV** over 2 min | 10 min | Step 2 |\n| 2 | **40 mg IV** | 10 min | Step 3 |\n| 3 | **80 mg IV** | 10 min | Step 4 |\n| 4 | **80 mg IV** | 10 min | Switch to hydralazine |\n\n**Maximum cumulative: 300 mg.** If BP uncontrolled after protocol → switch agent or start continuous infusion.\n\n**Continuous infusion** (if repeated boluses needed): 1–2 mg/min IV, titrate to target BP.\n\n**Contraindications/cautions:**\n• Asthma, severe reactive airway disease (β blockade)\n• Heart block >1st degree, sinus bradycardia <60\n• Decompensated heart failure\n• Pheochromocytoma without prior α blockade\n\n**Monitoring:** BP q5–10 min during titration, HR (watch for bradycardia), continuous fetal monitoring.',
    citation: [3],
    treatment: {
      firstLine: {
        drug: 'Labetalol',
        dose: '20 → 40 → 80 → 80 mg IV',
        route: 'IV',
        frequency: 'Every 10 min, doubling (capped at 80 mg) until BP controlled',
        duration: 'Max 300 mg cumulative; switch if uncontrolled',
        notes: 'Do not exceed 80 mg per single dose. If asthma, HF, or bradycardia → use hydralazine or nifedipine instead.',
      },
      monitoring: 'BP q5–10 min during titration. HR (hold if <55). Continuous fetal monitoring. Repeat reading 15 min after target achieved.',
    },
    next: 'htnp-severe-reassess',
    summary: 'Labetalol 20/40/80/80 mg IV q10min, max 300 mg. Avoid in asthma, bradycardia, HF.',
    safetyLevel: 'critical',
  },

  {
    id: 'htnp-severe-hydralazine',
    type: 'info',
    module: 3,
    title: 'Hydralazine Protocol',
    body: '**[Hydralazine](#/drug/hydralazine/severe hypertension pregnancy) IV — direct arteriolar vasodilator.** [3]\n\n**ACOG protocol:**\n\n| Step | Dose | Wait | If still ≥160/110 |\n|------|------|------|--------------------|\n| 1 | **5–10 mg IV** over 2 min | 20 min | Step 2 |\n| 2 | **10 mg IV** | 20 min | Step 3 |\n| 3 | Switch to labetalol 20 mg IV | 10 min | Continue labetalol protocol |\n\n**Maximum cumulative: 20 mg** before switching agents. Higher or more frequent dosing is associated with maternal hypotension, headache, and abnormal fetal heart rate tracings. [1]\n\n**Onset** 10–20 min (slower than labetalol). **Duration** 4–6 h.\n\n**Pre-load with 500 mL NS** if volume-depleted — prevents abrupt hypotension.\n\n**Cautions:**\n• Reflex tachycardia (common) — unpredictable dose-response\n• Less predictable than labetalol → some providers prefer labetalol first\n• Avoid in coronary artery disease (reflex tachycardia worsens ischemia)\n• Drug-induced lupus with chronic high-dose use (not an acute issue)\n\n**Monitoring:** BP q10–15 min during titration, HR (may tachycardize), continuous fetal monitoring.',
    citation: [3],
    treatment: {
      firstLine: {
        drug: 'Hydralazine',
        dose: '5–10 mg IV',
        route: 'IV',
        frequency: 'Every 20 min until BP controlled',
        duration: 'Max 20 mg cumulative; switch to labetalol if uncontrolled',
        notes: 'Slower onset than labetalol. Pre-load 500 mL NS if volume-depleted. May cause reflex tachycardia.',
      },
      monitoring: 'BP q10–15 min during titration. HR. Continuous fetal monitoring. Evaluate response at 20 min, not sooner.',
    },
    next: 'htnp-severe-reassess',
    summary: 'Hydralazine 5–10 mg IV q20min, max 20 mg. Slower, reflex tachycardia — pre-load NS if volume-down.',
  },

  {
    id: 'htnp-severe-nifedipine',
    type: 'info',
    module: 3,
    title: 'Nifedipine IR Protocol',
    body: '**[Nifedipine IR](#/drug/nifedipine-ir/severe hypertension pregnancy) PO — oral dihydropyridine CCB.** [3]\n\n**Use when:**\n• IV access is delayed or unavailable\n• Patient tolerates PO, no active seizing, not NPO for delivery\n• Patient preference\n\n**ACOG protocol:**\n\n| Step | Dose | Wait | If still ≥160/110 |\n|------|------|------|--------------------|\n| 1 | **10 mg PO** | 20 min | Step 2 |\n| 2 | **20 mg PO** | 20 min | Step 3 |\n| 3 | **20 mg PO** | 20 min | Switch to labetalol IV |\n\n**Maximum: 50 mg** short-term before escalating.\n\n**Onset** 10–20 min. **Duration** 3–6 h.\n\n**Myth-busting:**\n• Old teaching avoided nifedipine with magnesium (neuromuscular blockade) — **current evidence shows it is safe.** [9]\n• **Do NOT give sublingual nifedipine** — unpredictable absorption, severe hypotension risk.\n\n**Cautions:**\n• Headache, flushing, reflex tachycardia\n• Avoid in severe aortic stenosis\n• Can be given even with magnesium running — safe combination. [9]\n\n**Monitoring:** BP q10–15 min, HR, continuous fetal monitoring.',
    citation: [3, 9],
    treatment: {
      firstLine: {
        drug: 'Nifedipine IR',
        dose: '10–20 mg PO',
        route: 'PO',
        frequency: 'Every 20 min until BP controlled',
        duration: 'Max 50 mg short-term; switch to IV agent if uncontrolled',
        notes: 'Safe with magnesium. NEVER give sublingual — use oral capsule swallowed whole.',
      },
      monitoring: 'BP q10–15 min during titration. HR. Continuous fetal monitoring.',
    },
    next: 'htnp-severe-reassess',
    summary: 'Nifedipine IR 10 → 20 → 20 mg PO q20min. Safe with mag. NEVER sublingual.',
  },

  {
    id: 'htnp-severe-reassess',
    type: 'question',
    module: 3,
    title: 'BP Response',
    body: 'After escalating doses of first-line agent, what is the status?',
    citation: [3],
    options: [
      {
        label: 'BP controlled (<160/110)',
        description: 'Severe range resolved',
        next: 'htnp-severe-maintenance',
      },
      {
        label: 'BP still severe — switch agent',
        description: 'Max dose reached, switch to alternate first-line',
        next: 'htnp-severe-switch',
        urgency: 'urgent',
      },
      {
        label: 'Refractory — needs continuous infusion',
        description: 'Multiple agents failed or requires infusion for sustained control',
        next: 'htnp-severe-refractory',
        urgency: 'critical',
      },
    ],
    summary: 'Controlled → maintenance, uncontrolled → switch agent, refractory → infusion + delivery planning.',
  },

  {
    id: 'htnp-severe-maintenance',
    type: 'info',
    module: 3,
    title: 'After BP Controlled — Maintain',
    body: '**BP controlled in the acute setting. Now consolidate.** [3]\n\n**Continue IV agent PRN for breakthrough severe-range BP** — have next dose ready.\n\n**Transition to scheduled oral agent for ongoing control:**\n• [Labetalol](#/drug/labetalol/chronic hypertension pregnancy) 200 mg PO q8–12 h (max 2400 mg/day)\n• [Nifedipine XL](#/drug/nifedipine-ir/chronic hypertension pregnancy) 30–60 mg PO daily (extended release)\n• [Methyldopa](#/drug/methyldopa/chronic hypertension pregnancy) 250 mg PO q8 h (less commonly used acutely due to slow onset)\n\n**Goal maintenance BP:** <140/90 (per CHAP trial). [10]\n\n**Avoid:**\n• ACE inhibitors, ARBs, direct renin inhibitors — teratogenic (all trimesters)\n• Atenolol — associated with IUGR\n• Thiazides — generally avoided due to volume depletion concerns\n\n**BP-check frequency after acute control:**\n• Q10 min × 1 h, then q15 min × 1 h, then q30 min × 1 h, then q1 h × 4 h, then per unit protocol\n• Recheck within 15 min if any severe-range reading; if still ≥160/110, treat as a hypertensive emergency (give the next dose as soon as possible, within 30–60 min)\n\n**Move the patient to the right bed:** L&D for stable severe preeclampsia, ICU for refractory or multi-organ dysfunction.',
    citation: [3, 10],
    next: 'htnp-pe-severe',
    summary: 'Transition to PO: labetalol 200 mg q8–12h, nifedipine XL 30–60 mg daily. Avoid ACE-i/ARB/atenolol. Target <140/90 (CHAP).',
  },

  {
    id: 'htnp-severe-switch',
    type: 'info',
    module: 3,
    title: 'Switch First-Line Agent',
    body: '**If one first-line agent at max dose fails, switch to another before jumping to an infusion.** [3]\n\n**From labetalol → hydralazine 10 mg IV** (wait 20 min, then escalate).\n\n**From hydralazine → labetalol 20 mg IV** (wait 10 min, then escalate as before).\n\n**From nifedipine → labetalol 20 mg IV** (best-characterized IV data if PO failed).\n\n**Do not stack full doses of two agents in parallel** — risk of abrupt hypotension and placental hypoperfusion.\n\n**If BP drops suddenly below goal (140/90):**\n• Stop active infusion / hold next dose\n• Place patient left lateral, IV fluid bolus 250–500 mL NS cautiously\n• Continuous fetal monitoring — watch for Cat II/III tracing from hypoperfusion\n• Do NOT give calcium gluconate unless magnesium toxicity suspected (see HELLP/Complications module)',
    citation: [3],
    next: 'htnp-severe-reassess',
    summary: 'Labetalol ↔ hydralazine ↔ nifedipine in sequence. Don\'t stack. If BP drops: stop infusion, left lateral, 250–500 mL NS.',
  },

  {
    id: 'htnp-severe-refractory',
    type: 'info',
    module: 3,
    title: 'Refractory Severe HTN',
    body: '**Refractory = severe-range BP despite ≥2 first-line agents at max doses.** [3]\n\n**Continuous IV infusion options (ICU-level monitoring, arterial line preferred):**\n\n**[Labetalol](#/drug/labetalol/severe hypertension pregnancy) infusion**\n• Start 1–2 mg/min IV, titrate to target\n• Typical: 20 mg bolus → 1–2 mg/min infusion\n\n**[Nicardipine](#/drug/nicardipine/hypertensive emergency) infusion**\n• Start 5 mg/hr IV, titrate by 2.5 mg/hr every 5–15 min\n• Max 15 mg/hr\n• Preferred if β-blocker contraindicated\n\n**[Clevidipine](#/drug/clevidipine/hypertensive emergency) infusion**\n• Ultra-short half-life (~1 min)\n• Start 1–2 mg/hr, double every 90 sec to target\n• Max 21 mg/hr — preferred for precise titration\n• Contraindicated in egg/soy allergy, defective lipid metabolism (pathologic hyperlipemia, lipoid nephrosis, acute pancreatitis with hyperlipidemia), severe aortic stenosis\n\n**AVOID sodium nitroprusside** when possible — fetal cyanide toxicity risk with >4 h use.\n\n**Key point:** Refractory severe HTN in preeclampsia = **strong indication for delivery.** BP control is a bridge to delivery, not definitive treatment. Involve MFM/anesthesia immediately. [1,3]',
    citation: [1, 3],
    next: 'htnp-pe-severe',
    summary: 'Labetalol, nicardipine, or clevidipine infusion in ICU. Refractory BP = indication for delivery. Avoid nitroprusside >4 h.',
    safetyLevel: 'critical',
  },

  // =====================================================================
  // MODULE 4: PREECLAMPSIA SPECTRUM MANAGEMENT
  // =====================================================================
  {
    id: 'htnp-chronic',
    type: 'info',
    module: 4,
    title: 'Chronic Hypertension — Pregnancy',
    body: '**Chronic HTN in pregnancy = known HTN before pregnancy OR new HTN <20 wk OR persists >12 wk postpartum.** [11]\n\n**Risks (vs normotensive pregnancy):**\n• 17–25% develop superimposed preeclampsia\n• 2–3× higher rates of placental abruption, preterm birth, IUGR, cesarean\n\n**BP Treatment Threshold — updated by CHAP trial (NEJM 2022):** [10]\n• **Treat to <140/90** for ALL chronic HTN in pregnancy (not just severe)\n• CHAP showed composite adverse perinatal outcome ↓ (37.0% → 30.2%; adjusted RR 0.82, NNT about 15) without increased SGA\n• Superseded the older >160/110 threshold for non-severe chronic HTN\n\n**First-line oral agents:**\n• [Labetalol](#/drug/labetalol/chronic hypertension pregnancy) 200 mg PO q8–12 h (max 2400 mg/day)\n• [Nifedipine XL](#/drug/nifedipine-ir/chronic hypertension pregnancy) 30–60 mg PO daily\n• [Methyldopa](#/drug/methyldopa/chronic hypertension pregnancy) 250 mg PO q8 h — safe, long track record, but slower onset and less potent\n\n**Avoid:** ACE-i, ARB, direct renin inhibitors, mineralocorticoid receptor antagonists (fetotoxic; switch to a pregnancy-compatible agent) and atenolol (fetal growth restriction, low birth weight). **Thiazides are not contraindicated:** hydrochlorothiazide 12.5–50 mg daily is a second- or third-line agent per ACOG. [11]\n\n**Aspirin:** Start [aspirin 81 mg](#/drug/aspirin/preeclampsia prophylaxis) daily at 12–28 wk (ideally <16 wk) — chronic HTN is a high-risk indication. [12]\n\n**Surveillance:**\n• Monthly BP + UA + fetal growth scans after 28 wk\n• Watch for superimposed preeclampsia (new proteinuria, end-organ)',
    citation: [10, 11, 12],
    next: 'htnp-superimposed',
    summary: 'Chronic HTN: treat to <140/90 (CHAP). Labetalol/nifedipine/methyldopa. ASA 81 mg 12–28 wk. Avoid ACE-i/ARB/atenolol/thiazides.',
  },

  {
    id: 'htnp-gestational',
    type: 'info',
    module: 4,
    title: 'Gestational Hypertension',
    body: '**Gestational HTN = new HTN ≥20 wk, no proteinuria, no end-organ dysfunction.** [1]\n\n**Natural history:**\n• **15–25% progress to preeclampsia** — follow closely with serial BPs + UA\n• Higher progression rate if diagnosed <32 wk\n• Should resolve by 12 weeks postpartum — otherwise reclassify as chronic HTN\n\n**Outpatient management (if eligible):**\n• BP check 2×/week (home cuff + office)\n• Weekly labs (CBC, CMP, LFTs, UA) at 34–37 wk\n• Twice-weekly fetal NSTs, AFI\n• Serial growth US q3–4 wk\n• Patient self-monitoring: BP, symptoms (HA, visual, RUQ pain, decreased FM)\n\n**Admit if:**\n• BP ≥160/110\n• Signs/symptoms of severe features\n• Non-reassuring fetal testing\n• Unable to comply with outpatient surveillance\n\n**Antihypertensive therapy:** [1,10]\n• Same oral agents as chronic HTN — labetalol, nifedipine XL, methyldopa\n• Goal <140/90 per CHAP trial extrapolation\n\n**Delivery timing:**\n• Gestational HTN without severe features: **deliver at 37 0/7 weeks**\n• Earlier if severe features develop or fetal compromise',
    citation: [1, 10],
    next: 'htnp-delivery-timing',
    summary: 'Gestational HTN: 15–25% progress to preeclampsia. Treat to <140/90. Deliver at 37 wk if stable.',
  },

  {
    id: 'htnp-pe-no-severe',
    type: 'info',
    module: 4,
    title: 'Preeclampsia — No Severe Features',
    body: '**Preeclampsia without severe features = new HTN ≥20 wk (≥140/90, below 160/110) + proteinuria (≥300 mg/24 h, protein/Cr ≥0.3, or dipstick 2+ if no quantitative test), with no severe feature. Without proteinuria, any qualifying end-organ finding is itself a severe feature.** [1]\n\n**Confirm NO severe features present:** Re-scan the list — BP <160/110, plt ≥100K, LFTs <2× ULN, Cr ≤1.1, no pulmonary edema, no new CNS symptoms.\n\n**Management:**\n• Admission for initial evaluation is usually prudent; select stable patients may be managed outpatient with close follow-up\n• Serial labs q48–72 h or weekly (CBC, CMP, LFTs)\n• Fetal surveillance: NST 1–2×/week, AFI, growth US q3–4 wk\n• Patient education: return for severe features (HA, visual, RUQ, dyspnea, ↓FM, BP ≥160/110)\n\n**Antihypertensive:**\n• Not automatically required — only if BP persistently ≥140/90 (or ≥130/85 per some protocols)\n• Same first-line oral agents (labetalol, nifedipine XL, methyldopa)\n\n**Seizure prophylaxis with magnesium:**\n• **NOT routinely indicated** for preeclampsia without severe features. [1]\n• Start magnesium if severe features develop or during active labor at provider discretion.\n\n**Delivery timing:** **37 0/7 weeks.** [1]\n• Earlier if severe features develop, non-reassuring fetal status, or superimposed conditions.',
    citation: [1],
    next: 'htnp-delivery-timing',
    summary: 'PE w/o severe features: monitor, deliver at 37 wk. Mag NOT routine. BP meds only if persistently ≥140/90.',
  },

  {
    id: 'htnp-pe-severe',
    type: 'info',
    module: 4,
    title: 'Preeclampsia with Severe Features',
    body: '**Any severe feature → preeclampsia with severe features → admit, magnesium, expedite delivery planning.** [1]\n\n**Immediate priorities:**\n1. **Control severe-range BP** (see Severe-Range BP module) — target 140–150/90–100\n2. **Start [magnesium sulfate](#/drug/magnesium-sulfate/eclampsia) for seizure prophylaxis** (next node)\n3. **Labs q6–12 h** — CBC, CMP, LFTs, LDH, uric acid\n4. **Continuous fetal monitoring**\n5. **Antenatal steroids** if 23–34 wk and delivery expected within 7 d (betamethasone 12 mg IM q24h × 2)\n6. **MFM/anesthesia/neonatology consults**\n\n**Delivery timing:** [1,13]\n• **≥34 0/7 weeks** → deliver after stabilization\n• **<34 0/7 weeks (expectant management):** may delay delivery for steroids IF:\n  - BP controllable on PO/IV agents\n  - Labs stable (no worsening HELLP)\n  - Reassuring fetal status\n  - Inpatient, close monitoring\n• **Deliver immediately regardless of GA if:**\n  - Uncontrollable severe hypertension\n  - Eclampsia\n  - Pulmonary edema\n  - Placental abruption\n  - DIC\n  - Non-reassuring fetal testing (persistent Cat III)\n  - Fetal demise\n  - HELLP with worsening labs or hepatic hematoma\n\n**Route of delivery:** Vaginal is acceptable if cervix favorable, fetal status reassuring, and maternal condition stable. Cesarean for usual obstetric indications (not mandatory for preeclampsia itself). [1]',
    citation: [1, 13],
    next: 'htnp-mag-prophylaxis',
    summary: 'Severe PE: control BP + mag + labs q6–12h + fetal monitoring + steroids (if <34 wk) + MFM. Deliver at 34 wk unless instability.',
    safetyLevel: 'critical',
  },

  {
    id: 'htnp-mag-prophylaxis',
    type: 'info',
    module: 4,
    title: 'Magnesium for Seizure Prophylaxis',
    body: '**[Magnesium sulfate](#/drug/magnesium-sulfate/eclampsia) — seizure prophylaxis in preeclampsia with severe features.** [14]\n\n**MAGPIE trial (Lancet 2002):** 50% reduction in eclampsia risk (NNT ~100 severe preeclampsia, ~50 with features).\n\n**Standard protocol:**\n• **Loading: 4–6 g IV over 15–20 min** (typical: 4 g in 100 mL NS over 20 min)\n• **Maintenance: 1–2 g/hr IV continuous infusion** × **24 h after delivery OR after last seizure**\n• IM alternative (limited IV access): 10 g IM load (5 g in each buttock) then 5 g IM q4h\n\n**Monitoring (q1–2 h):**\n• **Deep tendon reflexes** — loss = first sign of toxicity (~9–12 mg/dL)\n• **Respiratory rate** — hold if RR <12/min\n• **Urine output** — target >25–30 mL/h\n• **Serum Mg level** q6h or if toxicity suspected; therapeutic 4.8–8.4 mg/dL\n\n**Renal dose adjustment:**\n• CrCl 30–90: maintenance 1 g/hr\n• CrCl <30 or oliguria: load only, check levels, very cautious maintenance\n\n**Toxicity ladder:**\n| Mg level | Finding |\n|----------|---------|\n| 4.8–8.4 | Therapeutic |\n| 9–12 | Loss of DTRs |\n| 12–15 | Respiratory depression |\n| >15 | Respiratory arrest |\n| >20 | Cardiac arrest |\n\n**Antidote for toxicity:** [Calcium gluconate](#/drug/calcium-gluconate/magnesium toxicity) **1 g (10 mL of 10%) IV over 3–5 min**. Stop Mg infusion. Support ventilation. [6,14]\n\n**Indication reminder:** Preeclampsia **without severe features** does NOT routinely receive magnesium. Preeclampsia **with severe features** should receive magnesium from diagnosis through 24 h postpartum. [1]',
    citation: [1, 6, 14],
    treatment: {
      firstLine: {
        drug: 'Magnesium Sulfate',
        dose: '4–6 g IV load, then 1–2 g/hr infusion',
        route: 'IV',
        frequency: 'Load over 15–20 min; infusion continuous',
        duration: '24 h postpartum (or after last seizure)',
        notes: 'Check DTRs q1–2h, RR hourly, UOP, Mg level q6h. Antidote: calcium gluconate 1 g IV.',
      },
      monitoring: 'DTRs q1–2 h, RR, urine output, serum Mg q6h. Target 4.8–8.4 mg/dL.',
    },
    next: 'htnp-delivery-timing',
    summary: 'Mag 4–6 g IV load, 1–2 g/hr ×24h postpartum. Monitor DTRs, RR, UOP, Mg q6h. Antidote: calcium gluconate 1 g IV.',
    safetyLevel: 'critical',
  },

  {
    id: 'htnp-superimposed',
    type: 'info',
    module: 4,
    title: 'Superimposed Preeclampsia',
    body: '**Superimposed preeclampsia = chronic HTN PLUS any of:** [1,11]\n• New-onset proteinuria (≥300 mg/24 h or protein/Cr ≥0.3) after 20 weeks\n• Sudden worsening of BP requiring higher antihypertensive doses\n• Thrombocytopenia, elevated LFTs, renal insufficiency, pulmonary edema, new CNS symptoms (i.e., any severe feature)\n\n**Highest-risk subgroup** — higher rates of preterm delivery, abruption, IUGR, and severe maternal morbidity vs either chronic HTN or de novo preeclampsia alone.\n\n**Diagnostic challenge:**\n• Baseline proteinuria from chronic HTN or CKD can mask the diagnosis — trends matter (e.g., doubling of protein/Cr)\n• Watch for **new severe features** and **inability to control previously stable BP** — both strongly suggest superimposition\n\n**Management:**\n• If **severe features present** → treat as preeclampsia with severe features (mag, BP control, expedite delivery per GA)\n• If **no severe features** → outpatient surveillance still possible in select stable patients; most are admitted\n• Continue/adjust chronic antihypertensive to goal <140/90\n• Increased surveillance: labs 1–2×/week, weekly fetal NST/AFI, growth US q3 wk\n\n**Delivery timing:**\n• Superimposed preeclampsia **without severe features**: **37 0/7 wk**\n• **With severe features**: 34 0/7 wk (earlier if instability)',
    citation: [1, 11],
    next: 'htnp-delivery-timing',
    summary: 'Chronic HTN + new proteinuria/severe feature/uncontrolled BP. Highest-risk. Same severe-features management; deliver 34–37 wk.',
    skippable: true,
  },

  {
    id: 'htnp-delivery-timing',
    type: 'info',
    module: 4,
    title: 'Delivery Timing Summary',
    body: '**Delivery is the definitive treatment for all HTN-in-pregnancy spectrum disorders.** [1,13]\n\n| Diagnosis | Target GA for Delivery |\n|-----------|------------------------|\n| **Chronic HTN, well-controlled, no complications** | 38 0/7 – 39 6/7 weeks |\n| **Chronic HTN on meds** | 37 0/7 – 39 0/7 weeks |\n| **Gestational HTN** | 37 0/7 weeks |\n| **Preeclampsia — no severe features** | 37 0/7 weeks |\n| **Preeclampsia — severe features** | 34 0/7 weeks (earlier for instability) |\n| **Superimposed PE — no severe** | 37 0/7 weeks |\n| **Superimposed PE — severe** | 34 0/7 weeks |\n| **HELLP** | **Delivery after stabilization** — GA irrelevant if maternal deterioration |\n| **Eclampsia** | 12–24 h post-stabilization |\n\n**Immediate delivery regardless of GA if:**\n• Uncontrollable severe HTN despite multiple agents\n• Eclampsia (see [Eclampsia consult](#/tree/eclampsia))\n• Pulmonary edema\n• Placental abruption\n• DIC\n• Fetal demise or non-reassuring testing\n• HELLP with hepatic hematoma / worsening labs\n\n**Route:**\n• Vaginal is acceptable for most — cesarean is **not mandatory** for HTN disorders\n• Cesarean for usual obstetric indications + instability\n\n**Anesthesia pearls:** [7]\n• Neuraxial preferred (epidural smooths BP); check platelets — generally >70,000 for neuraxial\n• Magnesium potentiates succinylcholine — reduce dose\n• General anesthesia: blunt hypertensive response to intubation (lidocaine 1.5 mg/kg, remifentanil, esmolol)',
    citation: [1, 7, 13],
    next: 'htnp-postpartum',
    summary: 'Deliver: chronic 38–39 wk, gestational/PE-no-severe 37 wk, PE-severe 34 wk, HELLP after stabilization. Vaginal OK — cesarean not mandatory.',
  },

  // =====================================================================
  // MODULE 5: HELLP & COMPLICATIONS
  // =====================================================================
  {
    id: 'htnp-hellp',
    type: 'info',
    module: 5,
    title: 'HELLP Syndrome',
    body: '**HELLP = Hemolysis, Elevated Liver enzymes, Low Platelets.** Complicates 10–20% of preeclampsia cases; 15–20% present WITHOUT hypertension or proteinuria. [15]\n\n**Diagnostic criteria (Tennessee classification):** [15]\n• **H**emolysis — LDH >600, schistocytes on smear, indirect bilirubin elevated\n• **E**L — AST or ALT >2× upper limit of normal\n• **L**P — Platelets <100,000/µL\n\n**Mississippi classification (severity):**\n| Class | Platelets | AST/ALT | LDH |\n|-------|-----------|---------|-----|\n| I | <50K | >70 | >600 |\n| II | 50–100K | >70 | >600 |\n| III | 100–150K | >40 | >600 |\n\n**Classic presentation:**\n• RUQ/epigastric pain (65–90%)\n• Nausea/vomiting (30–80%)\n• Headache (30–60%)\n• Malaise preceding abdominal symptoms (common)\n• HTN or proteinuria may be mild or absent (15–20%)\n\n**Complications:**\n• **Hepatic subcapsular hematoma / rupture** (rare but catastrophic — mortality 60–80%)\n• DIC (15–20%)\n• Placental abruption (15–20%)\n• Acute kidney injury (5–10%)\n• Pulmonary edema (5–10%)\n• ARDS, cerebral edema, intracranial hemorrhage\n\n**Imaging:** Consider CT/MRI abdomen if severe RUQ pain, hemodynamic instability, dropping Hgb, or shoulder pain — r/o subcapsular hematoma. [15]\n\n**Differential (don\'t miss):** AFLP (acute fatty liver of pregnancy), TTP/HUS, viral hepatitis, cholestasis of pregnancy, lupus flare.\n\nBleeding or pain: [Placental abruption](#/tree/placental-disorders/node/plac-abruption)',
    citation: [15],
    next: 'htnp-hellp-mgmt',
    summary: 'HELLP: LDH>600, AST/ALT>2×ULN, plt<100K. 10–20% of PE; 15–20% without HTN. Look for subcapsular hematoma if RUQ pain + ↓Hgb.',
    safetyLevel: 'critical',
  },

  {
    id: 'htnp-hellp-mgmt',
    type: 'info',
    module: 5,
    title: 'HELLP Management',
    body: '**Management principles:** [15]\n\n**Maternal stabilization:**\n• Same BP control as severe preeclampsia (labetalol/hydralazine/nifedipine → target 140–150/90–100)\n• [Magnesium sulfate](#/drug/magnesium-sulfate/eclampsia) seizure prophylaxis — load 4–6 g IV, maintenance 1–2 g/hr through 24 h postpartum\n• Serial labs q4–6 h in acute phase (CBC, LDH, AST/ALT, Cr, fibrinogen, coags)\n• Type and crossmatch, consider blood products:\n  - Platelets <20K regardless, OR <50K if bleeding/cesarean planned\n  - Cryoprecipitate if fibrinogen <100–150\n  - FFP if PT/PTT prolonged with bleeding\n  - PRBC for symptomatic anemia or active hemorrhage\n\n**Delivery is the only definitive treatment:**\n• **≥34 weeks → deliver after stabilization**\n• **<34 weeks → case-by-case** — steroid course if mother/fetus stable, otherwise immediate delivery\n• Class I HELLP, hepatic hematoma, DIC, non-reassuring fetal status, or rapid deterioration → **deliver immediately regardless of GA**\n\n**Corticosteroids:**\n• **Betamethasone 12 mg IM q24h × 2** — for fetal lung maturity if <34 wk AND delivery expected <7 d\n• **Maternal steroids for platelet recovery** (dexamethasone 10 mg IV q12h) — **evidence is poor**; routine use not recommended. May briefly boost platelets enough to allow neuraxial anesthesia in select cases. [15]\n\n**Hepatic subcapsular hematoma:**\n• If contained, not expanding, hemodynamically stable → supportive, ICU, transfuse\n• If expanding, ruptured, or unstable → emergent laparotomy with hepatic packing/embolization, massive transfusion protocol\n\n**Postpartum course:**\n• Labs typically nadir **24–48 h postpartum** (platelets may drop further after delivery — not failure of therapy)\n• Resolution by 4–7 days in most\n• Up to **20–30% of HELLP presents postpartum** — don\'t dismiss the diagnosis after delivery',
    citation: [15],
    treatment: {
      firstLine: {
        drug: 'Magnesium Sulfate + BP Control',
        dose: 'Mg 4–6 g IV load, 1–2 g/hr. Labetalol/hydralazine/nifedipine per severe-range BP protocol',
        route: 'IV / PO',
        frequency: 'Continuous',
        duration: 'Through delivery + 24 h postpartum',
        notes: 'Definitive treatment is delivery. Transfuse platelets <20K regardless; <50K if bleeding/cesarean. Cryo if fibrinogen <100–150.',
      },
      monitoring: 'Labs q4–6h. Hepatic imaging if RUQ pain + ↓Hgb. Fetal monitoring. Postpartum labs q12–24h — expect nadir 24–48h.',
    },
    next: 'htnp-postpartum',
    summary: 'HELLP: mag + BP + platelets <20K or <50K if bleeding + deliver. Labs nadir 24–48h postpartum. 20–30% HELLP presents postpartum.',
    safetyLevel: 'critical',
  },

  // =====================================================================
  // MODULE 6: POSTPARTUM & PREVENTION
  // =====================================================================
  {
    id: 'htnp-postpartum',
    type: 'info',
    module: 6,
    title: 'Postpartum Hypertension',
    body: '**Most maternal deaths from preeclampsia occur postpartum.** [4,16]\n\n**Why it matters:**\n• BP often peaks **3–6 days postpartum** — autotransfusion + mobilization of extravascular fluid\n• Up to 55% of postpartum preeclampsia occurs in patients **without** antepartum preeclampsia\n• Risk window extends to **6 weeks postpartum** — patients routinely present to ED with severe headache, vision changes, or seizure days/weeks after discharge\n\n**Postpartum severe-range BP (≥160/110):**\n• Same protocol as antepartum: labetalol / hydralazine / nifedipine IR\n• Add / continue [magnesium sulfate](#/drug/magnesium-sulfate/eclampsia) through 24 h postpartum if:\n  - Delivered with severe features\n  - New-onset severe features postpartum\n  - Any eclamptic seizure (see [Eclampsia consult](#/tree/eclampsia))\n\n**Oral maintenance options (breastfeeding-compatible):**\n• [Labetalol](#/drug/labetalol/chronic hypertension pregnancy) 200 mg PO q8–12 h\n• [Nifedipine XL](#/drug/nifedipine-ir/chronic hypertension pregnancy) 30–60 mg PO daily\n• Enalapril, captopril — ACE-i acceptable postpartum and compatible with breastfeeding (different from pregnancy)\n• Avoid atenolol in breastfeeding\n\n**Postpartum preeclampsia workup (any ED patient up to 6 wk postpartum with HTN, HA, visual, seizure, or dyspnea):**\n• Full preeclampsia labs (CBC, CMP, LFTs, LDH, UA)\n• CT head if new neuro deficit or prolonged AMS — rule out **PRES**, cerebral venous thrombosis, ICH\n• Admit for BP control + observation even if no severe features if BP persistently ≥150/100\n\n**ACOG follow-up standard:**\n• **BP check 3–7 days postpartum** for anyone with HTN in pregnancy\n• At-home BP monitoring for 1–2 weeks\n• 6-week postpartum OB visit with BP + medication reconciliation',
    citation: [4, 16],
    next: 'htnp-asa-prophylaxis',
    summary: 'BP peaks 3–6 d postpartum. 55% postpartum PE had no antepartum PE. Up to 6 wk window. BP check 3–7 d post. ACE-i OK postpartum.',
    safetyLevel: 'warning',
  },

  {
    id: 'htnp-asa-prophylaxis',
    type: 'info',
    module: 6,
    title: 'Aspirin Prophylaxis — Future Pregnancies',
    body: '**Low-dose [aspirin](#/drug/aspirin/preeclampsia prophylaxis) prevents preeclampsia** in high-risk patients. [12,17]\n\n**USPSTF + ACOG recommendation (2021):**\n• **81 mg PO daily, started 12–28 weeks (ideally <16 weeks), continued until delivery**\n• Reduces preeclampsia by **~15%** and preterm birth by ~10%\n• Safety well established — no increase in abruption, PPH, or fetal bleeding\n\n**High-risk (≥1 factor → prescribe aspirin):** [12]\n• History of preeclampsia (especially early onset or severe)\n• Multifetal gestation\n• Chronic hypertension\n• Type 1 or 2 diabetes\n• Kidney disease\n• Autoimmune disease (SLE, APS)\n\n**Moderate-risk (≥2 factors → prescribe aspirin):** [12]\n• Nulliparity\n• Obesity (BMI >30)\n• Family history of preeclampsia (mother, sister)\n• Sociodemographic (low-income, Black race, age ≥35)\n• Prior poor obstetric outcome (SGA infant, stillbirth, abruption)\n• >10 years since last pregnancy\n\n**Not recommended for low-risk patients** without any of the above factors.\n\n**ED relevance:**\n• Any patient presenting to the ED with a prior pregnancy complicated by preeclampsia, HELLP, or eclampsia should be told: **"For your next pregnancy, ask your OB about starting low-dose aspirin at 12 weeks — it cuts the risk of this happening again."**\n• Document recommendation and the referral.\n\n**Calcium supplementation:** Consider 1–2 g/day in populations with low dietary calcium intake (<600 mg/day) — minor additional benefit. [1]',
    citation: [1, 12, 17],
    next: 'htnp-discharge',
    summary: 'ASA 81 mg daily 12–28 wk for ≥1 high-risk factor or ≥2 moderate-risk. Cuts PE ~15%. Counsel every prior-PE patient for next pregnancy.',
  },

  {
    id: 'htnp-discharge',
    type: 'info',
    module: 6,
    title: 'Discharge & Return Precautions',
    body: '**Before discharge, every HTN-in-pregnancy patient needs:** [1,16]\n\n**BP plan:**\n• Written BP log (home cuff, properly sized)\n• BP recheck at **3–7 days** post-discharge with OB\n• Target outpatient BP <140/90 (most protocols)\n\n**Medication reconciliation:**\n• Clear list of current antihypertensives with doses\n• Breastfeeding compatibility confirmed (labetalol, nifedipine XL, enalapril, captopril OK; avoid atenolol)\n• Taper plan if BP normalizes — do NOT abruptly stop\n\n**Share the [HTN in Pregnancy Discharge Instructions](#/info/htnp-discharge-patient) with the patient** (patient-facing handout).\n\n**Return immediately for:**\n• BP ≥160/110 at home\n• **Severe headache** not relieved by acetaminophen\n• Visual changes (blurring, spots, loss of vision)\n• **Severe RUQ or epigastric pain** (HELLP, hepatic hematoma)\n• Shortness of breath, orthopnea (pulmonary edema)\n• Seizure (eclampsia — call 911)\n• Decreased fetal movement (if still pregnant)\n• Heavy vaginal bleeding (abruption)\n• Swelling with rapid weight gain\n\n**Follow-up scheduling:**\n• OB clinic 3–7 days for BP\n• 6-week postpartum visit with BP and medication review\n• Lifetime cardiovascular risk is elevated after preeclampsia — PCP handoff for long-term HTN, CAD, and stroke risk monitoring',
    citation: [1, 16],
    next: 'htnp-final',
    summary: 'Discharge: BP log, recheck 3–7 d, med rec, breastfeeding-compatible agents. Return for BP≥160/110, HA, visual, RUQ, dyspnea, seizure, ↓FM.',
  },

  {
    id: 'htnp-final',
    type: 'result',
    module: 6,
    title: 'Disposition & Plan',
    body: '**Disposition summary:**\n\n| Scenario | Disposition |\n|----------|-------------|\n| Chronic HTN, stable, <140/90 on meds, no severe features | Outpatient OB follow-up |\n| Gestational HTN, stable | Outpatient with 2×/wk BP + labs weekly; admit for severe features or fetal concern |\n| Preeclampsia — no severe features | Usually admit for initial evaluation; select patients to outpatient with close follow-up |\n| Preeclampsia — severe features | **Admit to L&D**, magnesium, expedite delivery per GA |\n| HELLP | **Admit to L&D or ICU**, stabilize, deliver |\n| Refractory severe BP or multi-organ dysfunction | **ICU admission** |\n| Active seizure | [Eclampsia consult](#/tree/eclampsia) — ICU + delivery planning |\n| Postpartum severe-range BP | Admit for BP control, mag if eclampsia/severe features |\n\n**Key takeaways:**\n1. **Severe-range BP (≥160/110) is a stroke emergency** — treat in 30–60 min.\n2. **Magnesium is for severe features, not mild preeclampsia.**\n3. **Severe features are defined without proteinuria** — don\'t require it to call disease severe.\n4. **Delivery is definitive** — timing by GA + severity.\n5. **Postpartum risk runs 6 weeks** — BP check 3–7 days mandatory.\n6. **Aspirin 81 mg 12–28 wk** for high-risk patients in future pregnancies.\n\n**If you have an active seizure → use the [Eclampsia consult](#/tree/eclampsia) directly; this tree does not duplicate active-seizure management.**',
    recommendation: 'Match disposition to severity (see table). Admit L&D for any severe features; ICU for refractory BP, pulmonary edema, or multi-organ dysfunction. Delivery is definitive.',
    confidence: 'definitive',
    citation: [1, 3, 6, 16],
    summary: 'Disposition by severity. Stroke>seizure as killer. Mag only for severe features. Delivery is definitive. Eclampsia = separate tree.',
  },
];

export const HTN_PREGNANCY_NODE_COUNT = HTN_PREGNANCY_NODES.length;

export const HTN_PREGNANCY_CITATIONS: Citation[] = [
  { num: 1, text: 'ACOG Practice Bulletin No. 222: Gestational Hypertension and Preeclampsia. Obstet Gynecol. 2020;135(6):e237-e260.' },
  { num: 2, text: 'Ananth CV, Keyes KM, Wapner RJ. Pre-eclampsia rates in the United States, 1980-2010. BMJ. 2013;347:f6564.' },
  { num: 3, text: 'ACOG Committee Opinion No. 767: Emergent Therapy for Acute-Onset, Severe Hypertension During Pregnancy and the Postpartum Period. Obstet Gynecol. 2019;133(2):e174-e180.' },
  { num: 4, text: 'Sibai BM. Etiology and management of postpartum hypertension-preeclampsia. Am J Obstet Gynecol. 2012;206(6):470-475.' },
  { num: 5, text: 'American College of Obstetricians and Gynecologists. Hypertension in pregnancy. Executive summary. Obstet Gynecol. 2013;122(5):1122-1131.' },
  { num: 6, text: 'ACOG Practice Bulletin No. 222 (Eclampsia sections) — see also Sibai BM. Diagnosis, prevention, and management of eclampsia. Obstet Gynecol. 2005;105(2):402-410.' },
  { num: 7, text: 'Dennis AT. Management of pre-eclampsia: issues for anaesthetists. Anaesthesia. 2012;67(9):1009-1020.' },
  { num: 8, text: 'Martin JN Jr, Thigpen BD, Moore RC, et al. Stroke and severe preeclampsia and eclampsia: a paradigm shift focusing on systolic blood pressure. Obstet Gynecol. 2005;105(2):246-254.' },
  { num: 9, text: 'Magee LA, Miremadi S, Li J, et al. Therapy with both magnesium sulfate and nifedipine does not increase the risk of serious magnesium-related maternal side effects. Am J Obstet Gynecol. 2005;193(1):153-163.' },
  { num: 10, text: 'Tita AT, Szychowski JM, Boggess K, et al. Treatment for Mild Chronic Hypertension during Pregnancy (CHAP Trial). N Engl J Med. 2022;386(19):1781-1792.' },
  { num: 11, text: 'ACOG Practice Bulletin No. 203: Chronic Hypertension in Pregnancy. Obstet Gynecol. 2019;133(1):e26-e50.' },
  { num: 12, text: 'US Preventive Services Task Force. Aspirin Use to Prevent Preeclampsia and Related Morbidity and Mortality: US Preventive Services Task Force Recommendation Statement. JAMA. 2021;326(12):1186-1191.' },
  { num: 13, text: 'Society for Maternal-Fetal Medicine. SMFM Statement: Benefit of antihypertensive therapy for mild-to-moderate chronic hypertension during pregnancy (CHAP endorsement). Am J Obstet Gynecol. 2022;227(2):B24-B27.' },
  { num: 14, text: 'Altman D, Carroli G, Duley L, et al. Do women with pre-eclampsia, and their babies, benefit from magnesium sulphate? The Magpie Trial. Lancet. 2002;359(9321):1877-1890.' },
  { num: 15, text: 'Haram K, Svendsen E, Abildgaard U. The HELLP syndrome: clinical issues and management. A review. BMC Pregnancy Childbirth. 2009;9:8.' },
  { num: 16, text: 'ACOG Committee Opinion No. 736: Optimizing Postpartum Care. Obstet Gynecol. 2018;131(5):e140-e150.' },
  { num: 17, text: 'Rolnik DL, Wright D, Poon LC, et al. Aspirin versus placebo in pregnancies at high risk for preterm preeclampsia (ASPRE trial). N Engl J Med. 2017;377(7):613-622.' },
  { num: 18, text: 'Tidy J, Seckl M, Hancock BW. Management of Gestational Trophoblastic Disease. RCOG Green-top Guideline No. 38. BJOG 2021;128:e1-e27. https://doi.org/10.1111/1471-0528.16266' },
];
