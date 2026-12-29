// MedKitt - Eclampsia
// ED management of seizures in pregnancy with preeclampsia
// 5 modules: Recognition -> Seizure Control -> BP Management -> Maternal/Fetal Stabilization -> Delivery
// Based on ACOG Practice Bulletin 222 (2020), ACOG Committee Opinion 767, and cited literature

import type { DecisionNode } from '../../models/types.js';

interface Citation {
  num: number;
  text: string;
}

export const ECLAMPSIA_NODES: DecisionNode[] = [
  // ===================================================================
  // MODULE 1: Recognition & Definitions
  // ===================================================================
  {
    id: 'eclampsia-start',
    type: 'info',
    module: 1,
    title: 'Eclampsia Overview',
    body: '**Eclampsia = new-onset tonic-clonic seizures in a patient with preeclampsia.** [1,2]\n\n**Definition requirements:** [1]\n- Pregnancy ≥20 weeks gestation OR postpartum\n- Generalized tonic-clonic seizure\n- Absence of other cause (epilepsy, intracranial pathology)\n\n**Timing of eclampsia:** [2]\n- Antepartum: 38-53%\n- Intrapartum: 18-36%\n- Postpartum: 11-44% (most within 48h, can occur up to 4 weeks)\n\n**Key epidemiology:**\n- Incidence: 1.6-10 per 10,000 deliveries\n- Maternal mortality: 0-1.8% (developed countries)\n- Major cause of maternal and perinatal morbidity/mortality worldwide\n\n**Risk factors:**\n- Nulliparity\n- Multiple gestation\n- Extremes of maternal age (<20 or >35)\n- Pre-existing hypertension, renal disease, diabetes\n- Previous preeclampsia/eclampsia\n- Inadequate prenatal care',
    citation: [1, 2],
    calculatorLinks: [
      { id: 'map-calculator', label: 'MAP Calculator' },
    ],
    next: 'eclampsia-preeclampsia',
    summary: 'Eclampsia = new tonic-clonic seizures in preeclampsia, can occur up to 4 weeks postpartum',
  },
  {
    id: 'eclampsia-preeclampsia',
    type: 'info',
    module: 1,
    title: 'Preeclampsia Spectrum',
    body: '**Eclampsia exists on the spectrum of hypertensive disorders of pregnancy.** [1,3]\n\n**Preeclampsia without severe features:**\n- BP ≥140/90 on two occasions ≥4h apart after 20 weeks\n- Proteinuria (≥300mg/24h or protein/creatinine ≥0.3)\n- OR other end-organ dysfunction without severe features\n\n**Preeclampsia with severe features (any of):** [1]\n- SBP ≥160 or DBP ≥110 (two readings ≥4h apart, unless antihypertensive therapy is started sooner; severe-range BP can be confirmed within minutes, so do not delay treatment)\n- Platelets <100,000\n- Liver enzymes >2x normal OR RUQ/epigastric pain\n- Creatinine >1.1 or doubling of baseline\n- Pulmonary edema\n- New-onset headache unresponsive to meds\n- Visual disturbances\n\n**HELLP Syndrome:** [3]\n- **H**emolysis (LDH >600, schistocytes)\n- **E**levated **L**iver enzymes (AST/ALT >2x normal)\n- **L**ow **P**latelets (<100,000)\n\n**Key point:** 20-38% of eclampsia occurs WITHOUT prior diagnosis of preeclampsia or hypertension. [2]\n\nPreeclampsia before 20 weeks: look for a mole, [Molar Pregnancy](#/tree/molar-pregnancy). [15]',
    images: [{ src: 'images/eclampsia/hypertensive-retinopathy.jpg', alt: 'Fundoscopic photo showing grade III/IV hypertensive retinopathy with flame hemorrhages, cotton wool spots, and papilledema', caption: 'Hypertensive retinopathy. Image: Frank Wood, CC BY 3.0, via Wikimedia Commons (commons.wikimedia.org/wiki/File:Hypertensiveretinopathy.jpg)' }],
    citation: [1, 2, 3, 15],
    next: 'eclampsia-warning',
    summary: '20-38% of eclampsia occurs WITHOUT prior preeclampsia diagnosis or hypertension',
    skippable: true,
    safetyLevel: 'warning',
  },
  {
    id: 'eclampsia-warning',
    type: 'info',
    module: 1,
    title: 'Warning Signs',
    body: '**Prodromal symptoms often precede eclamptic seizure:** [1,2]\n\n**Headache (66-83%):**\n- Severe, persistent, frontal or occipital\n- Unrelieved by acetaminophen\n- Different from patient\'s usual headaches\n\n**Visual disturbances (27-44%):**\n- Scotomata (blind spots)\n- Blurred vision\n- Photophobia\n- Cortical blindness (rare)\n\n**Epigastric/RUQ pain (12-25%):**\n- Suggests hepatic involvement/HELLP\n- May mimic GERD, cholecystitis\n\n**Other warning signs:**\n- Altered mental status\n- Hyperreflexia with clonus\n- Rapid weight gain/edema\n- Oliguria\n\n**Important:** [2]\n- 20% of eclampsia has NO warning symptoms\n- 16-38% have minimal or no hypertension at seizure onset\n- Cannot rely on absence of symptoms to exclude risk',
    citation: [1, 2],
    next: 'eclampsia-branch',
    summary: 'Headache 66-83%, visual changes 27-44% precede seizure — but 20% have NO warning signs',
    skippable: true,
    safetyLevel: 'warning',
  },
  {
    id: 'eclampsia-branch',
    type: 'question',
    module: 1,
    title: 'Current Status',
    body: 'What is the current clinical scenario? [1,2]',
    citation: [1, 2],
    options: [
      {
        label: 'Active seizure',
        description: 'Patient currently seizing or just seized',
        next: 'eclampsia-seizure-active',
        urgency: 'critical',
      },
      {
        label: 'Post-ictal / recent seizure',
        description: 'Seizure terminated, patient recovering',
        next: 'eclampsia-postictal',
        urgency: 'urgent',
      },
      {
        label: 'Severe preeclampsia, no seizure yet',
        description: 'High-risk patient, seizure prophylaxis needed',
        next: 'eclampsia-prophylaxis',
      },
    ],
    summary: 'Determine: active seizure, post-ictal, or severe preeclampsia needing prophylaxis',
  },

  // ===================================================================
  // MODULE 2: Seizure Control
  // ===================================================================
  {
    id: 'eclampsia-seizure-active',
    type: 'info',
    module: 2,
    title: 'Active Seizure Management',
    body: '**Eclamptic seizures are self-limited but require immediate intervention.** [1,4]\n\n**Immediate actions:**\n\n**1. Call for help:**\n- OB stat consult\n- Neonatology if viable fetus\n- Anesthesia\n\n**2. Protect patient:**\n- Left lateral decubitus position (after seizure) to improve uteroplacental flow\n- Pad bedrails\n- Suction available\n- Do NOT restrain or place anything in mouth\n\n**3. Oxygenation:**\n- High-flow O2 via non-rebreather\n- Bag-valve mask if hypoventilating\n- Be prepared for intubation\n\n**4. IV access:**\n- Two large-bore IVs\n- Labs: CBC, CMP, LFTs, coags, type and screen\n- Magnesium level if already on mag\n\n**5. Fetal monitoring:**\n- Continuous fetal monitoring when possible\n- Expect fetal bradycardia during/after seizure (usually recovers)',
    citation: [1, 4],
    next: 'eclampsia-mag-loading',
    summary: 'Call OB stat, left lateral position, high-flow O2, two large-bore IVs, fetal monitoring',
    safetyLevel: 'critical',
  },
  {
    id: 'eclampsia-mag-loading',
    type: 'info',
    module: 2,
    title: 'Magnesium Loading Dose',
    body: '**[Magnesium sulfate](#/drug/magnesium-sulfate/eclampsia) is the FIRST-LINE treatment for eclamptic seizures.** [1,4,5]\n\n**Loading dose:**\n- **4-6g IV over 15-20 minutes**\n- Most protocols: 4g in 100mL NS over 15-20 min\n- If seizure ongoing: give 4g IV push over 5 minutes\n\n**Magnesium works because:** [5]\n- Cerebral vasodilation\n- NMDA receptor antagonism\n- Calcium channel blockade\n- Decreased acetylcholine release\n\n**Why magnesium over benzodiazepines:** [4,8,9]\n- Cochrane review: Mag reduces recurrent seizures better than phenytoin (RR 0.34, 95% CI 0.24-0.49) [8] or diazepam [9]\n- Prevents eclampsia in severe preeclampsia better than phenytoin [4]\n- Lower maternal mortality [8,9]\n\n**If already on magnesium when seizure occurs:** [1]\n- Give additional **2g IV bolus over 3-5 minutes**\n- Check magnesium level\n- Consider other etiologies if seizing on therapeutic mag\n\n**Mixing:** 4g MgSO4 = 8mL of 50% solution OR 16mL of 25% solution',
    citation: [1, 4, 5, 8, 9],
    calculatorLinks: [
      { id: 'map-calculator', label: 'MAP Calculator' },
    ],
    treatment: {
      firstLine: {
        drug: 'Magnesium Sulfate',
        dose: '4-6g IV',
        route: 'IV',
        frequency: 'Loading dose over 15-20 minutes',
        duration: 'Single loading dose, then maintenance',
        notes: 'If seizure ongoing, give 4g IV push over 5 minutes. Follow with maintenance infusion.',
      },
      monitoring: 'Monitor DTRs q1-2h, RR every hour, urine output (Foley). Target mag level 4.8-8.4 mg/dL. Check q6h or if toxicity suspected.',
    },
    next: 'eclampsia-mag-maintenance',
    summary: 'Magnesium 4-6g IV over 15-20min — first-line for eclamptic seizures over benzodiazepines',
    safetyLevel: 'critical',
  },
  {
    id: 'eclampsia-mag-maintenance',
    type: 'info',
    module: 2,
    title: 'Magnesium Maintenance',
    body: '**After loading dose, start maintenance infusion:** [1,5]\n\n**Standard protocol:**\n- **1-2 g/hour IV continuous infusion**\n- Typical: 40g MgSO4 in 1000mL NS at 50mL/hr (2g/hr)\n- Continue for 24-48 hours postpartum (or after last seizure)\n\n**Therapeutic levels:**\n- Target: 4.8-8.4 mg/dL (4-7 mEq/L)\n- Seizure prophylaxis effective at 4.8-8.4 mg/dL\n\n**Monitoring:**\n- Reflexes (patellar) every 1-2 hours\n- Respiratory rate every hour\n- Urine output (Foley catheter)\n- Magnesium level q6h or if toxicity suspected\n\n**Renal adjustment:**\n- Serum creatinine 1.0-1.5 mg/dL or urine output <30 mL/h for more than 4 hours: give the 4-6g load, then reduce maintenance to 1g/hour [1]\n- Renal dysfunction: check serum magnesium every 4 hours [1]\n- Anuria: hold maintenance, check levels frequently\n\n**Watch for toxicity:**\n- Absent patellar reflexes, respiratory depression or cardiovascular instability require immediate assessment and stopping magnesium. Do not wait for a serum level.\n- See the [Magnesium Toxicity table and rescue treatment](#/node/eclampsia-mag-toxicity) for the ACOG reference concentrations. [1]',
    citation: [1, 5],
    next: 'eclampsia-mag-toxicity',
    summary: 'Magnesium 1-2g/hr continuous — check reflexes q1-2h, RR hourly, UOP >25mL/hr',
  },
  {
    id: 'eclampsia-mag-toxicity',
    type: 'info',
    module: 2,
    title: 'Magnesium Toxicity',
    body: '**Recognize and treat magnesium toxicity immediately.** [1,5]\n\n**Serum magnesium and toxicity: ACOG reference concentrations** [1]\n| Serum magnesium (mg/dL) | Associated finding |\n|-----------|------------------|\n| >9 | Loss of patellar reflexes |\n| >12 | Respiratory paralysis |\n| >30 | Cardiac arrest |\n\nThese are approximate associations from ACOG Practice Bulletin 222, Table 2, not guaranteed onset thresholds or safe levels below each cutoff. Toxicity can occur at lower concentrations. **Stop magnesium and treat suspected toxicity based on clinical findings; do not wait for a magnesium result or for the cardiac-arrest concentration.** [1]\n\n**Management of toxicity:**\n\n**1. Stop magnesium infusion immediately**\n\n**2. Calcium gluconate (antidote):**\n- **1g (10mL of 10% solution) IV over 3-5 minutes**\n- Can repeat in 5 minutes if needed\n- Works within 1-3 minutes\n\n**3. Supportive care:**\n- Ventilatory support (BVM, intubation)\n- Continuous cardiac monitoring\n- IV fluids for diuresis (if renal function adequate)\n\n**Prevention:**\n- Check reflexes before each bolus\n- Never give mag if reflexes absent\n- Ensure UOP >25mL/hr\n- Respiratory rate >12/min',
    citation: [1, 5],
    treatment: {
      firstLine: {
        drug: 'Calcium Gluconate',
        dose: '1g (10mL of 10% solution)',
        route: 'IV',
        frequency: 'Over 3-5 minutes',
        duration: 'May repeat in 5 minutes if needed',
        notes: 'Antidote for magnesium toxicity. Give immediately if respiratory depression or absent reflexes.',
      },
      monitoring: 'Continuous cardiac monitoring. Monitor respiratory status and mental status. Check magnesium level after administration.',
    },
    next: 'eclampsia-refractory',
    summary: 'Absent reflexes or respiratory depression: stop magnesium and treat without waiting for a level; calcium gluconate 1g IV is the antidote',
    safetyLevel: 'critical',
  },
  {
    id: 'eclampsia-refractory',
    type: 'info',
    module: 2,
    title: 'Refractory Seizures',
    body: '**If seizures continue despite magnesium:** [1,4]\n\n**Additional magnesium:**\n- 2g IV bolus over 3-5 minutes (if not already given)\n- Maximum total loading: 8g\n\n**Benzodiazepines:** [9,11]\n- [Lorazepam](#/drug/lorazepam/eclampsia) 2-4mg IV\n- [Diazepam](#/drug/diazepam/eclampsia) 5-10mg IV\n- Use if mag fails or if concern for non-eclamptic etiology\n\n**Propofol or thiopental:** [11]\n- For status epilepticus\n- Requires intubation\n- Anesthesia consultation\n\n**Levetiracetam:** [11]\n- 1000-2000mg IV\n- Safe in pregnancy\n- Consider if recurrent seizures\n\n**Basis note:** benzodiazepine, propofol/thiopental, and levetiracetam dosing here is extrapolated from the Neurocritical Care Society status epilepticus guideline [11] and is not eclampsia-specific; magnesium remains the guideline-recommended first-line agent [1,8,9].\n\n**Important considerations:**\n- If seizing on adequate magnesium, consider other causes\n- CT/MRI to rule out: ICH, venous thrombosis, PRES\n- Eclampsia is diagnosis of exclusion in setting of head trauma, focal deficits, or prolonged altered mental status',
    citation: [1, 4, 8, 9, 11],
    next: 'eclampsia-postictal',
    summary: 'If seizing on adequate mag: additional 2g bolus, then lorazepam — consider non-eclamptic etiology',
    safetyLevel: 'critical',
  },
  {
    id: 'eclampsia-postictal',
    type: 'info',
    module: 2,
    title: 'Post-Ictal Management',
    body: '**After seizure terminates:** [1,2]\n\n**Immediate assessment:**\n- Airway patency\n- Oxygen saturation (target >94%)\n- Vital signs including BP\n- Mental status (expect postictal confusion 10-20 minutes)\n\n**Fetal assessment:**\n- Fetal heart rate monitoring\n- Bradycardia common during/after seizure (usually resolves)\n- Category III tracing: allow recovery before emergent cesarean\n- Late decelerations may persist - continuous monitoring\n\n**Labs:**\n- Magnesium level (if on mag)\n- CBC, BMP, LFTs, coags, LDH\n- Type and screen\n- Uric acid\n- Urinalysis with protein\n\n**Imaging considerations:** [2]\n- CT head if: focal deficits, prolonged AMS, head trauma, atypical presentation\n- MRI: if suspicion for PRES, venous thrombosis\n- Most uncomplicated eclampsia does NOT need imaging\n\n**Expected recovery:**\n- Mental status clears within 20-30 minutes\n- Persistent AMS (>30 min) warrants imaging',
    citation: [1, 2],
    next: 'eclampsia-bp-assessment',
    summary: 'AMS clears within 20-30 min — persistent AMS >30 min warrants CT head',
  },
  {
    id: 'eclampsia-prophylaxis',
    type: 'info',
    module: 2,
    title: 'Seizure Prophylaxis',
    body: '**Magnesium for seizure prophylaxis in severe preeclampsia:** [1,4]\n\n**Indications for prophylaxis:**\n- Preeclampsia with severe features\n- HELLP syndrome\n- Active labor in patient with preeclampsia\n- Planned delivery in severe preeclampsia\n\n**Prophylaxis protocol:**\n- Loading: 4g IV over 20 minutes\n- Maintenance: 1-2g/hour IV\n- Continue 24-48 hours postpartum\n\n**NNT (Number Needed to Treat):** [4,10]\n- Severe preeclampsia: NNT = 50-100 to prevent 1 eclamptic seizure [4]\n- MAGPIE trial: 58% reduction in eclampsia risk (RR 0.42, 95% CI 0.29-0.60) [10]\n\n**Controversial areas:** [4]\n- Mild preeclampsia: benefit less clear\n- Individual risk assessment warranted\n\n**Alternative if magnesium contraindicated:** [8,11]\n- Phenytoin (loading 10-15 mg/kg, max rate 50 mg/min) — loading dose and infusion-rate cap per status epilepticus guideline [11]\n- Less effective than magnesium (Cochrane: seizure recurrence RR 0.34, 95% CI 0.24-0.49 favoring magnesium) [8]\n- Use only when magnesium is contraindicated or unavailable: myasthenia gravis, hypocalcemia, moderate-to-severe renal failure, cardiac ischemia, heart block, or myocarditis [1]',
    citation: [1, 4, 8, 10, 11],
    next: 'eclampsia-bp-assessment',
    summary: 'Mag prophylaxis for severe preeclampsia: 4g IV load then 1-2g/hr, NNT 50-100',
    skippable: true,
  },

  // ===================================================================
  // MODULE 3: Blood Pressure Management
  // ===================================================================
  {
    id: 'eclampsia-bp-assessment',
    type: 'info',
    module: 3,
    title: 'Blood Pressure in Eclampsia',
    body: '**Severe hypertension requires urgent treatment to prevent complications.** [1,6]\n\n**Severe hypertension definition:**\n- SBP ≥160 mmHg OR DBP ≥110 mmHg\n- Sustained for ≥15 minutes\n\n**Risks of untreated severe hypertension:**\n- Hemorrhagic stroke (leading cause of eclampsia death)\n- Cardiac failure\n- Placental abruption\n- Pulmonary edema\n\n**Treatment threshold:**\n- Treat within 30-60 minutes of confirmed severe hypertension\n- ACOG recommends treatment as emergency (like stroke BP emergency)\n\n**Target BP:**\n- Goal: 140-150/90-100 mmHg\n- Avoid precipitous drops (risk of uteroplacental hypoperfusion)\n- Never drop MAP by >25% in first hour\n\n**Important:** [6]\n- Persistent severe hypertension is an indication for delivery\n- BP control is bridge to delivery, not definitive treatment',
    citation: [1, 6],
    next: 'eclampsia-bp-labetalol',
    summary: 'Treat SBP ≥160 or DBP ≥110 within 30-60 min — hemorrhagic stroke is leading cause of death',
    safetyLevel: 'critical',
  },
  {
    id: 'eclampsia-bp-labetalol',
    type: 'info',
    module: 3,
    title: 'Labetalol Protocol',
    body: '**[Labetalol](#/drug/labetalol/eclampsia) is first-line for severe hypertension in pregnancy.** [1,6]\n\n**Mechanism:**\n- Combined alpha and beta blocker (1:7 ratio)\n- Reduces SVR without reducing cardiac output\n- Does not reduce uteroplacental blood flow\n\n**IV Labetalol escalating protocol:** [6]\n\n| Dose | Wait | If BP still ≥160/110 |\n|------|------|----------------------|\n| 20mg IV | 10 min | Give next dose |\n| 40mg IV | 10 min | Give next dose |\n| 80mg IV | 10 min | Give next dose |\n| 80mg IV | 10 min | Switch to hydralazine |\n\n**Maximum:** 300mg total in escalating protocol\n\n**Contraindications:**\n- Asthma/severe reactive airway disease\n- Heart block (2nd or 3rd degree)\n- Decompensated heart failure\n- Bradycardia <60\n\n**Alternative if labetalol contraindicated:** Start with hydralazine',
    citation: [1, 6],
    calculatorLinks: [
      { id: 'map-calculator', label: 'MAP Calculator' },
    ],
    treatment: {
      firstLine: {
        drug: 'Labetalol',
        dose: '20mg → 40mg → 80mg → 80mg IV',
        route: 'IV',
        frequency: 'Escalating doses every 10 minutes until BP controlled',
        duration: 'Until target BP achieved or max 300mg',
        notes: 'Goal BP 140-150/90-100. Switch to hydralazine if labetalol fails.',
      },
      monitoring: 'BP every 5-10 minutes during titration. Monitor HR (watch for bradycardia). Continuous fetal monitoring.',
    },
    next: 'eclampsia-bp-hydralazine',
    summary: 'Labetalol first-line: 20/40/80/80mg escalating q10min, max 300mg total',
  },
  {
    id: 'eclampsia-bp-hydralazine',
    type: 'info',
    module: 3,
    title: 'Hydralazine Protocol',
    body: '**Hydralazine is second-line or alternative to labetalol.** [1,6]\n\n**Mechanism:**\n- Direct arteriolar vasodilator\n- No effect on venous capacitance\n- Can cause reflex tachycardia\n\n**IV Hydralazine protocol:**\n\n| Dose | Wait | If BP still ≥160/110 |\n|------|------|----------------------|\n| 5mg IV | 20 min | Give next dose |\n| 5-10mg IV | 20 min | Give next dose |\n| 10mg IV | 20 min | Consider other agent |\n\n**Maximum:** 20-30mg total\n\n**Onset:** 5-20 minutes (slower than labetalol)\n**Duration:** 4-6 hours\n\n**Considerations:**\n- Less predictable response than labetalol\n- May cause maternal tachycardia, headache\n- Pre-load with 500mL NS if volume depleted (prevents hypotension)\n\n**When to use:**\n- Labetalol contraindicated (asthma, bradycardia)\n- Labetalol max dose reached without BP control\n- Provider preference/availability',
    citation: [1, 6],
    treatment: {
      firstLine: {
        drug: 'Hydralazine',
        dose: '5-10mg IV',
        route: 'IV',
        frequency: 'Every 20-30 minutes',
        duration: 'Until target BP achieved or max 20-30mg',
        notes: 'Slower onset than labetalol. May cause reflex tachycardia.',
      },
      monitoring: 'BP every 10-20 minutes during titration. Monitor HR (may cause tachycardia). Continuous fetal monitoring.',
    },
    next: 'eclampsia-bp-nifedipine',
    summary: 'Hydralazine second-line: 5-10mg IV q20min, slower onset, may cause reflex tachycardia',
  },
  {
    id: 'eclampsia-bp-nifedipine',
    type: 'info',
    module: 3,
    title: 'Nifedipine (Oral Option)',
    body: '**Oral nifedipine is an acceptable alternative.** [1,6]\n\n**Immediate-release nifedipine:**\n- 10-20mg PO\n- May repeat in 20-30 minutes\n- Maximum 50mg in short-term management\n\n**Advantages:**\n- No IV required\n- Effective and fast onset (10-20 minutes)\n- Safe in pregnancy\n\n**Concerns (historical, now debunked):**\n- Old teaching avoided nifedipine with magnesium (neuromuscular blockade)\n- Current evidence: safe to use together\n- Brief BP drop possible but usually well-tolerated\n\n**Practical considerations:**\n- Patient must be able to swallow\n- Not for actively seizing patient\n- Good option for severe preeclampsia without active seizure\n- Can use as bridge while obtaining IV access\n\n**Note:** Do NOT use sublingual nifedipine (unpredictable absorption, severe hypotension)',
    citation: [1, 6],
    next: 'eclampsia-bp-refractory',
    summary: 'Nifedipine 10-20mg PO acceptable alternative — safe with magnesium despite old teaching',
    skippable: true,
  },
  {
    id: 'eclampsia-bp-refractory',
    type: 'info',
    module: 3,
    title: 'Refractory Hypertension',
    body: '**If BP remains ≥160/110 despite first and second-line agents:** [1,6]\n\n**Options:**\n\n**Nicardipine infusion:** [12]\n- Start: 5 mg/hr IV\n- Titrate: increase by 2.5 mg/hr every 5 minutes\n- Maximum: 15 mg/hr\n- Requires ICU monitoring\n\n**Esmolol infusion:** [7]\n- Load: 500 mcg/kg over 1 minute\n- Maintenance: 50-200 mcg/kg/min\n- Ultra-short acting (useful near delivery)\n\n**Sodium nitroprusside:** [7]\n- Last resort (fetal cyanide toxicity risk)\n- 0.25-5 mcg/kg/min\n- Use for <4 hours if possible\n- ICU only\n\n**Basis note:** ACOG Committee Opinion 767 addresses only labetalol, hydralazine, and immediate-release nifedipine as first-line agents [6]. The infusion agents above are second-line/off-guideline; evidence supporting them in pregnancy is low or very low quality [12], and the anaesthetic-management basis is reviewed in [7].\n\n**When BP truly refractory:**\n- Delivery is the definitive treatment\n- Persistent severe hypertension = indication for delivery\n- Involve MFM/anesthesia for planning\n\n**Consider secondary causes:**\n- Pheochromocytoma (rare but catastrophic in pregnancy)\n- Renal artery stenosis',
    citation: [1, 6, 7, 12],
    next: 'eclampsia-stabilization',
    summary: 'Refractory BP: nicardipine infusion 5-15mg/hr — persistent severe HTN indicates delivery',
    skippable: true,
  },

  // ===================================================================
  // MODULE 4: Maternal & Fetal Stabilization
  // ===================================================================
  {
    id: 'eclampsia-stabilization',
    type: 'info',
    module: 4,
    title: 'Maternal Stabilization',
    body: '**Priorities for maternal stabilization:** [1,2,7]\n\n**Airway/Breathing:**\n- Maintain SpO2 >94%\n- Supplemental O2 as needed\n- Aspiration precautions (left lateral positioning)\n- Intubation if: persistent AMS, airway compromise, respiratory failure\n\n**Circulation:**\n- Two large-bore IVs\n- Fluid resuscitation cautiously (avoid pulmonary edema)\n- Avoid aggressive fluid boluses (1-2L max unless hemorrhage)\n\n**Ongoing monitoring:**\n- Continuous pulse oximetry\n- Cardiac monitor\n- Foley catheter (strict I/O)\n- Frequent neuro checks\n\n**Labs to follow:**\n- CBC q6-12h (watch platelets)\n- LFTs, LDH q6-12h (HELLP progression)\n- Creatinine (renal function)\n- Magnesium level q6h or as indicated\n\n**Complications to monitor for:**\n- HELLP syndrome progression\n- DIC\n- Acute kidney injury\n- Pulmonary edema\n- Placental abruption',
    citation: [1, 2, 7],
    next: 'eclampsia-hellp',
    summary: 'SpO2 >94%, two large IVs, Foley, cautious fluids, serial labs q6-12h for HELLP progression',
  },
  {
    id: 'eclampsia-hellp',
    type: 'info',
    module: 4,
    title: 'HELLP Syndrome',
    body: '**HELLP syndrome occurs in 0.5-0.9% of all pregnancies and in 10-20% of cases of severe preeclampsia.** [3]\n\n**Diagnostic criteria:** [3]\n- **H**emolysis: LDH >600, schistocytes, indirect bili elevated\n- **E**levated **L**iver enzymes: AST or ALT >2x upper normal\n- **L**ow **P**latelets: <100,000/µL\n\n**Clinical presentation:**\n- Epigastric/RUQ pain (65%)\n- Nausea/vomiting (36%)\n- Headache (31%)\n- May occur without hypertension or proteinuria (15-20%)\n\n**Complications:**\n- DIC (20%)\n- Placental abruption (16%)\n- Acute kidney injury (8%)\n- Pulmonary edema (6%)\n- Hepatic hematoma/rupture (rare but catastrophic)\n\n**Management:**\n- Supportive care\n- Blood products for coagulopathy/thrombocytopenia\n- Delivery (definitive treatment)\n- Steroids (betamethasone) for fetal lung maturity if <34 weeks [13]\n- Dexamethasone 10mg IV q12h x 2 doses may accelerate platelet recovery post-delivery (controversial) [3]',
    citation: [3, 7, 13],
    next: 'eclampsia-fetal',
    summary: 'HELLP in 10-20% of eclampsia: LDH >600, AST/ALT >2x, platelets <100K — delivery is treatment',
    safetyLevel: 'warning',
  },
  {
    id: 'eclampsia-fetal',
    type: 'info',
    module: 4,
    title: 'Fetal Assessment',
    body: '**Fetal status monitoring during eclampsia:** [1,7]\n\n**Expected findings during/after seizure:**\n- Fetal bradycardia (common)\n- Late decelerations\n- Loss of variability\n- Usually recover within 10-20 minutes\n\n**Management approach:** [7]\n- Continuous electronic fetal monitoring\n- Allow fetal recovery after seizure (15-30 minutes)\n- Intrauterine resuscitation:\n  - Maternal left lateral positioning\n  - Oxygen supplementation\n  - IV fluids (cautiously)\n  - Correct maternal hypotension\n\n**When NOT to wait:**\n- Category III tracing with no recovery >30 minutes\n- Placental abruption\n- Cord prolapse\n- Maternal hemodynamic instability\n\n**Antenatal corticosteroids:** [1,13]\n- Betamethasone 12mg IM q24h x 2 doses\n- If 23-34 weeks gestation and delivery expected within 7 days\n- Do NOT delay delivery for steroid completion if maternal condition unstable',
    citation: [1, 7, 13],
    next: 'eclampsia-delivery-decision',
    summary: 'Allow fetal recovery 15-30 min after seizure — do not rush to cesarean during active seizure',
    safetyLevel: 'warning',
  },

  // ===================================================================
  // MODULE 5: Delivery
  // ===================================================================
  {
    id: 'eclampsia-delivery-decision',
    type: 'info',
    module: 5,
    title: 'Delivery Decision',
    body: '**Delivery is the definitive treatment for eclampsia.** [1,2]\n\n**Timing of delivery:**\n- Eclampsia at ≥34 weeks: delivery after stabilization\n- Eclampsia at any gestational age: deliver after maternal stabilization; eclampsia precludes expectant management [1]\n- <34 weeks: give antenatal corticosteroids if time allows, but do NOT delay delivery to complete the course [1,13]\n- Never delay delivery for steroids if maternal/fetal compromise\n\n**Indications for immediate delivery:**\n- Maternal hemodynamic instability\n- Non-reassuring fetal status (persistent Category III)\n- Placental abruption\n- Uncontrollable seizures\n- Uncontrollable hypertension\n- HELLP with hepatic hemorrhage\n\n**Route of delivery:** [2]\n- Cesarean is NOT mandatory for eclampsia\n- Vaginal delivery acceptable if:\n  - Favorable cervix\n  - Reassuring fetal status\n  - Stable maternal condition\n- Cesarean indications: usual obstetric indications, fetal distress, failed induction\n\n**Timing after seizure:**\n- Stabilize first (seizure control, BP management)\n- Target delivery within 12-24 hours of eclampsia diagnosis\n- Do NOT rush to cesarean during active seizure or immediate postictal period',
    citation: [1, 2],
    next: 'eclampsia-anesthesia',
    summary: 'Delivery is definitive treatment — target within 12-24h, cesarean not mandatory for eclampsia',
  },
  {
    id: 'eclampsia-anesthesia',
    type: 'info',
    module: 5,
    title: 'Anesthesia Considerations',
    body: '**Anesthesia consultation is essential.** [1,7]\n\n**Regional anesthesia (preferred if eligible):** [14]\n- Epidural or spinal\n- Contraindicated if: platelets <70,000, coagulopathy, patient refusal\n- Check platelet count before neuraxial\n\n**General anesthesia risks in eclampsia:** [7]\n- Difficult airway (edema, short neck)\n- Hypertensive response to intubation\n- Increased aspiration risk\n- Drug interactions with magnesium (prolonged paralysis)\n\n**If general anesthesia required:** [7]\n- Rapid sequence intubation\n- Blunt hypertensive response:\n  - Lidocaine 1.5 mg/kg IV before intubation\n  - Remifentanil 1 mcg/kg\n  - Esmolol 1-2 mg/kg\n- Have difficult airway equipment ready\n- Reduce succinylcholine dose (mag potentiates)\n\n**Platelet thresholds:** [14]\n- Neuraxial: >70,000 (some say >80,000)\n- Cesarean with general: no minimum if emergent\n- Platelet transfusion available',
    citation: [1, 7, 14],
    next: 'eclampsia-postpartum',
    summary: 'Neuraxial preferred if platelets >70K — magnesium prolongs succinylcholine effect',
    safetyLevel: 'warning',
  },
  {
    id: 'eclampsia-postpartum',
    type: 'info',
    module: 5,
    title: 'Postpartum Management',
    body: '**Most maternal deaths from eclampsia occur postpartum.** [1,2]\n\n**Magnesium continuation:**\n- Continue 24-48 hours after delivery OR after last seizure\n- Minimum 24 hours\n- Some protocols extend to 48 hours for severe cases\n\n**Postpartum monitoring:**\n- Frequent vital signs (q1h initially)\n- Continued neurologic assessment\n- Strict I/O\n- Watch for pulmonary edema (fluid mobilization post-delivery)\n\n**BP management postpartum:** [6]\n- Continue IV agents if needed\n- Transition to oral agents:\n  - Labetalol 200-400mg PO q8-12h\n  - Nifedipine 30-60mg daily (extended release)\n  - Enalapril is an option if breastfeeding\n- Target BP <150/100 before discharge\n\n**Late postpartum eclampsia:**\n- Can occur up to 4 weeks postpartum (most within 48h)\n- Evaluate any postpartum seizure for eclampsia\n- Lower threshold for imaging (rule out CVT, PRES)\n\n**Breastfeeding:**\n- Safe with magnesium\n- Safe with labetalol, nifedipine, enalapril\n- Encourage breastfeeding',
    citation: [1, 2, 6],
    next: 'eclampsia-disposition',
    summary: 'Continue mag 24-48h postpartum — most maternal deaths from eclampsia occur postpartum',
    safetyLevel: 'warning',
  },
  {
    id: 'eclampsia-disposition',
    type: 'question',
    module: 5,
    title: 'Disposition',
    body: 'Determine appropriate level of care: [1]',
    citation: [1],
    options: [
      {
        label: 'ICU / High-risk L&D',
        description: 'Refractory seizures, refractory BP, HELLP, multi-organ dysfunction',
        next: 'eclampsia-icu',
        urgency: 'critical',
      },
      {
        label: 'L&D with close monitoring',
        description: 'Stabilized, controlled BP and seizures, preparing for delivery',
        next: 'eclampsia-ld',
      },
    ],
    summary: 'ICU for refractory seizures/BP, multi-organ dysfunction; L&D for stabilized patients',
  },
  {
    id: 'eclampsia-icu',
    type: 'result',
    module: 5,
    title: 'ICU Admission',
    body: '**ICU/high-acuity admission criteria:** [1,7]\n\n**Indications:**\n- Refractory seizures\n- Refractory hypertension requiring continuous infusion\n- Respiratory failure / need for intubation\n- HELLP with DIC\n- Multi-organ dysfunction\n- Pulmonary edema\n- Suspected hepatic hemorrhage\n- Altered mental status >30 minutes\n\n**ICU management:**\n- Arterial line for BP monitoring\n- Continuous magnesium infusion with close monitoring\n- Mechanical ventilation if needed\n- Blood product support for coagulopathy\n- Serial labs q6h\n\n**Team involvement:**\n- OB/MFM\n- Critical care\n- Anesthesia\n- Neonatology\n- Nephrology if AKI\n- Hematology if severe coagulopathy\n\n**Delivery planning:**\n- Usually cesarean in unstable patients\n- Plan timing with multidisciplinary team',
    recommendation: 'Admit to ICU with OB/MFM co-management. Continuous monitoring, prepare for urgent delivery.',
    confidence: 'definitive',
    citation: [1, 7],
    summary: 'ICU with arterial line, continuous mag, prepare for urgent delivery with multidisciplinary team',
  },
  {
    id: 'eclampsia-ld',
    type: 'result',
    module: 5,
    title: 'L&D Admission',
    body: '**Criteria for L&D (vs ICU):** [1]\n- Seizures controlled on magnesium\n- BP controlled with intermittent IV or oral agents\n- Stable maternal status\n- Reassuring fetal status\n- No multi-organ dysfunction\n\n**L&D management:**\n- Continuous fetal monitoring\n- Magnesium infusion 1-2g/hr\n- Frequent BP checks (q15-30 min initially)\n- Neurologic checks every 1-2 hours\n- Strict I/O\n- Foley catheter\n\n**Preparation for delivery:**\n- NPO\n- Anesthesia consultation\n- Type and screen (crossmatch if HELLP/bleeding)\n- Neonatology notified\n\n**Escalation criteria (to ICU):**\n- Recurrent seizure\n- BP refractory to treatment\n- Pulmonary edema\n- Decreasing urine output\n- Worsening labs/HELLP\n\n**Postpartum:**\n- Continue magnesium 24-48 hours\n- Monitor for late complications',
    recommendation: 'Admit to L&D with continuous monitoring. Prepare for delivery within 12-24 hours. Continue magnesium and BP management.',
    confidence: 'definitive',
    citation: [1],
    summary: 'L&D with continuous fetal monitoring, mag infusion, serial BP checks q15-30min',
  },
];

export const ECLAMPSIA_NODE_COUNT = ECLAMPSIA_NODES.length;

export const ECLAMPSIA_MODULE_LABELS = [
  'Recognition',
  'Seizure Control',
  'BP Management',
  'Stabilization',
  'Delivery',
];

export const ECLAMPSIA_CRITICAL_ACTIONS = [
  { text: 'Magnesium sulfate 4-6 g IV bolus over 15-20 min, then 1-2 g/hr infusion', nodeId: 'eclampsia-mag-loading' },
  { text: 'Labetalol 20 mg IV (then 40-80 mg q10min) or hydralazine 5-10 mg IV for SBP >160', nodeId: 'eclampsia-bp-labetalol' },
  { text: 'Benzodiazepines if seizures persist despite magnesium (lorazepam 2-4 mg IV)', nodeId: 'eclampsia-refractory' },
  { text: 'OB consult stat - definitive treatment is delivery (stabilize mother first)', nodeId: 'eclampsia-delivery-decision' },
  { text: 'Monitor magnesium toxicity: loss of DTRs, respiratory depression (hold if RR <12)', nodeId: 'eclampsia-mag-toxicity' },
  { text: 'Calcium gluconate 1 g IV for magnesium toxicity (antidote)', nodeId: 'eclampsia-mag-toxicity' },
  { text: 'Labs: CBC, CMP, LFTs, uric acid, 24h protein or spot protein/Cr ratio', nodeId: 'eclampsia-postictal' },
];

export const ECLAMPSIA_CITATIONS: Citation[] = [
  { num: 1, text: 'American College of Obstetricians and Gynecologists. Gestational Hypertension and Preeclampsia: ACOG Practice Bulletin No. 222 (Interim Update). Obstet Gynecol. 2020;135(6):e237-e260. doi:10.1097/AOG.0000000000003891. PMID: 32443079. Magnesium toxicity: Table 2, p. e248; clinical monitoring and calcium rescue: pp. e247-e248. Full text: https://doi.org/10.1097/AOG.0000000000003891 . Replaced Practice Bulletin No. 202; current ACOG guidance as of this audit. Focused update: ACOG Clinical Practice Update: Biomarker Prediction of Preeclampsia With Severe Features. Obstet Gynecol. 2024;143(6):e153-e154. doi:10.1097/AOG.0000000000005576.' },
  { num: 2, text: 'Sibai BM. Diagnosis, prevention, and management of eclampsia. Obstet Gynecol. 2005;105(2):402-410. doi:10.1097/01.AOG.0000152351.13671.99. PMID: 15684172.' },
  { num: 3, text: 'Haram K, Svendsen E, Abildgaard U. The HELLP syndrome: clinical issues and management. A review. BMC Pregnancy Childbirth. 2009;9:8. doi:10.1186/1471-2393-9-8. PMID: 19245695. PMCID: PMC2654858 (free full text).' },
  { num: 4, text: 'Duley L, Gulmezoglu AM, Henderson-Smart DJ, Chou D. Magnesium sulphate and other anticonvulsants for women with pre-eclampsia. Cochrane Database Syst Rev. 2010;2010(11):CD000025. doi:10.1002/14651858.CD000025.pub2. PMID: 21069663. PMCID: PMC7061250 (free full text).' },
  { num: 5, text: 'Lu JF, Nightingale CH. Magnesium sulfate in eclampsia and pre-eclampsia: pharmacokinetic principles. Clin Pharmacokinet. 2000;38(4):305-314. doi:10.2165/00003088-200038040-00002. PMID: 10803454.' },
  { num: 6, text: 'American College of Obstetricians and Gynecologists. Emergent Therapy for Acute-Onset, Severe Hypertension During Pregnancy and the Postpartum Period. ACOG Committee Opinion No. 767 (Interim Update). Obstet Gynecol. 2019;133(2):e174-e180. doi:10.1097/AOG.0000000000003075. PMID: 30575639. Replaced Committee Opinion No. 692.' },
  { num: 7, text: 'Dennis AT. Management of pre-eclampsia: issues for anaesthetists. Anaesthesia. 2012;67(9):1009-1020. doi:10.1111/j.1365-2044.2012.07195.x. PMID: 22731893.' },
  { num: 8, text: 'Duley L, Henderson-Smart DJ, Chou D. Magnesium sulphate versus phenytoin for eclampsia. Cochrane Database Syst Rev. 2010;(10):CD000128. doi:10.1002/14651858.CD000128.pub2. PMID: 20927719. Recurrence of seizures RR 0.34 (95% CI 0.24-0.49), 6 trials, 972 women.' },
  { num: 9, text: 'Duley L, Henderson-Smart DJ, Walker GJ, Chou D. Magnesium sulphate versus diazepam for eclampsia. Cochrane Database Syst Rev. 2010;2010(12):CD000127. doi:10.1002/14651858.CD000127.pub2. PMID: 21154341. Seven trials, 1396 women; magnesium reduced maternal death and recurrent seizures versus IV diazepam.' },
  { num: 10, text: 'Altman D, Carroli G, Duley L, et al; Magpie Trial Collaborative Group. Do women with pre-eclampsia, and their babies, benefit from magnesium sulphate? The Magpie Trial: a randomised placebo-controlled trial. Lancet. 2002;359(9321):1877-1890. doi:10.1016/S0140-6736(02)08778-0. PMID: 12057549. 10,141 women, 175 hospitals, 33 countries; eclampsia RR 0.42 (95% CI 0.29-0.60).' },
  { num: 11, text: 'Brophy GM, Bell R, Claassen J, et al; Neurocritical Care Society Status Epilepticus Guideline Writing Committee. Guidelines for the evaluation and management of status epilepticus. Neurocrit Care. 2012;17(1):3-23. doi:10.1007/s12028-012-9695-z. PMID: 22528274. Basis for benzodiazepine, levetiracetam, and anesthetic-infusion dosing in refractory seizures; not eclampsia-specific.' },
  { num: 12, text: 'Sridharan K, Sequeira RP. Drugs for treating severe hypertension in pregnancy: a network meta-analysis and trial sequential analysis of randomized clinical trials. Br J Clin Pharmacol. 2018;84(9):1906-1916. doi:10.1111/bcp.13649. PMID: 29974489. PMCID: PMC6089822 (free full text). Nicardipine and other second-line agents; evidence for non-first-line agents is low or very low quality.' },
  { num: 13, text: 'American College of Obstetricians and Gynecologists. Antenatal Corticosteroid Therapy for Fetal Maturation. ACOG Committee Opinion No. 713 (Interim Update). Obstet Gynecol. 2017;130(2):e102-e109. doi:10.1097/AOG.0000000000002237. Summary PMID: 28742672. Replaced Committee Opinion No. 677. Correction published Obstet Gynecol. 2017;130(5):1159.' },
  { num: 14, text: 'Bauer ME, Arendt K, Beilin Y, et al. The Society for Obstetric Anesthesia and Perinatology Interdisciplinary Consensus Statement on Neuraxial Procedures in Obstetric Patients With Thrombocytopenia. Anesth Analg. 2021;132(6):1531-1544. doi:10.1213/ANE.0000000000005355. PMID: 33861047. Endorsed by ASRA, ACOG, and SMFM; addresses platelet-count thresholds at or above 70,000 x 10^6/L.' },
  { num: 15, text: 'Tidy J, Seckl M, Hancock BW. Management of Gestational Trophoblastic Disease. RCOG Green-top Guideline No. 38. BJOG 2021;128:e1-e27. https://doi.org/10.1111/1471-0528.16266' },
];
