// MedKitt — Palpitations Hub (EM canonical + Cardiology cross-list, type: 'hub')
//
// Six-step hub standard (~/Desktop/claude-brain/decisions/2026-12-16-chief-complaint-hub.md):
//   1. Sick Check
//   2. Ask, Differential, Workup
//   3. Triage + Time-Critical Exclusions (branches -> deep-dive consults)
//   4. Initial Bundle + Reassess
//   5. Imaging / Monitoring
//   6. Disposition (incl. negative workup)
//
// CROSS-LINK DIRECTIONALITY (R8): hub links INTO splits; splits never link back.
// All outbound tree-route links validated against the repo on 2026-07-30 (16 targets, all present
// in src/data/trees/ AND registered in src/services/tree-service.ts). No info-page overlays exist
// for this hub yet, so no overlay links are present -- author the overlays in src/data/info-pages.ts
// BEFORE linking to them, or the links will be dead.
//
// Medical audit: Dr. Kitlowski 2026-07-30 -- see
// ~/Desktop/claude-brain/wikis/emergency-medicine/wiki/consults/palpitations-hub.md

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const PALPITATIONS_HUB_NODES: DecisionNode[] = [
  // ============================================================
  // Module 1 — Sick Check
  // ============================================================
  {
    id: 'palp-start',
    type: 'info',
    module: 1,
    title: 'Palpitations Hub — Get the ECG, Sort Stable vs Unstable',
    body: '**Stable or unstable? Get the ECG**\n- **Get a 12-lead ECG and a rhythm strip while the patient has symptoms** if at all possible. [1,2]\n- **Unstable** (hypotension or shock, ischemic chest pain, acute heart failure or pulmonary edema, altered mentation) with a tachyarrhythmia causing it: **synchronized cardioversion now**. [3]\n- **Wide-complex tachycardia is VT until proven otherwise.** Do not treat it as SVT with a nodal blocker. [4,10]\n- **Syncope with palpitations** is a red flag for a serious arrhythmia. Do not discharge as \u201canxiety.\u201d [13]\n- **Rhythm:** rate, regular or irregular, narrow or wide.\n- **Vitals:** blood pressure, SpO2, temperature and glucose.\n- **Appearance:** pallor (anemia or GI bleed), tremor or goiter (thyroid), diaphoresis (ACS).\n- **Resting ECG:** WPW, Brugada, long QT, short QT, HCM, ARVC and Wellens. CPVT and some long QT have a normal resting ECG, so history carries the weight. [4,10]\n\n**\u26A0\uFE0F DO NOT MISS:**\n1. **Ventricular tachycardia** \u2014 Clue: wide-complex tachycardia, especially with prior myocardial infarction or structural heart disease [25] \u00B7 Rule out: 12-lead ECG during the rhythm; treat a regular wide-complex tachycardia as VT, and a negative ECG algorithm does not exclude it [18] [Consult](#/tree/ventricular-tachycardia) \u00B7 [Wide Complex Tachycardia](#/tree/wide-complex-tachycardia)\n2. **Pre-excited atrial fibrillation** \u2014 Clue: fast, irregular, wide-complex rhythm with changing QRS shape, often in a young person or known WPW [27] \u00B7 Rule out: 12-lead ECG during the rhythm, then a sinus-rhythm ECG for a short PR and delta wave [27] [Consult](#/tree/wide-complex-tachycardia) \u00B7 [AFib with RVR](#/tree/afib-rvr)\n3. **Torsades de pointes** \u2014 Clue: palpitations or syncope with a QT-prolonging drug, low potassium, low magnesium or bradycardia [28] \u00B7 Rule out: rhythm strip for polymorphic VT, manual QTc on the 12-lead, potassium and magnesium [28] [Consult](#/tree/torsades-de-pointes)\n4. **Acute coronary syndrome** \u2014 Clue: chest, jaw, arm or epigastric discomfort, dyspnea or sweating; associated symptoms are common in younger women [29] \u00B7 Rule out: serial 12-lead ECGs and serial troponins [29] [Consult](#/tree/nstemi) \u00B7 ST elevation: [STEMI](#/tree/stemi)\n5. **Pulmonary embolism** \u2014 Clue: dyspnea, tachypnea, hypoxia, pleuritic pain or unexplained sinus tachycardia with clot risk [30] \u00B7 Rule out: clinical probability, then D-dimer if not high, or CT pulmonary angiogram (CTA chest) [31,32] [Consult](#/tree/pe-treatment) \u00B7 pregnant or postpartum: [PE in Pregnancy](#/tree/pe-pregnancy)\n6. **Hypertrophic cardiomyopathy** \u2014 Clue: exertional palpitations, dizziness or syncope, a murmur louder on Valsalva, or family history of sudden death [33] \u00B7 Rule out: echocardiogram for unexplained left ventricular wall thickening; a normal ECG does not exclude it [34] [Consult](#/tree/hypertrophic-cardiomyopathy)\n7. **Brugada syndrome** \u2014 Clue: unexplained syncope, cardiac arrest or family history of sudden death, often at rest or with fever [35] \u00B7 Rule out: type 1 coved ST elevation in V1-V2, including high-lead placement; drug challenge by cardiology if suspicion stays [35] [Consult](#/tree/brugada-syndrome)\n8. **Catecholaminergic polymorphic ventricular tachycardia** \u2014 Clue: palpitations or collapse with exercise or strong emotion in a young person with a normal resting ECG [36] \u00B7 Rule out: exercise stress test arranged by cardiology; a normal resting ECG does not exclude it [36] [Work it up](#/node/palp-exc-substrate)\n9. **Arrhythmogenic right ventricular cardiomyopathy** \u2014 Clue: palpitations or syncope, often with exercise, or family history of sudden death [37] \u00B7 Rule out: ECG for T-wave inversion in V1-V3 or an epsilon wave, then echocardiogram and cardiac MRI [37] [Work it up](#/node/palp-exc-substrate)\n10. **Thyroid storm** \u2014 Clue: marked tachycardia or AF with fever, agitation or confusion, heart failure, or vomiting and diarrhea [38] \u00B7 Rule out: TSH with free T4 and free T3; it takes thyrotoxicosis plus the clinical picture, so do not wait for results to treat [38] [Consult](#/tree/thyroid)\n11. **Hypoglycemia** \u2014 Clue: sweating, shaking, hunger or confusion, especially on insulin or a sulfonylurea [39] \u00B7 Rule out: immediate bedside glucose [40,41] [Consult](#/tree/hypoglycemia)\n12. **Acute gastrointestinal bleeding** \u2014 Clue: black stool, hematemesis, syncope, pallor, anticoagulant or NSAID use, or unexplained sinus tachycardia [42] \u00B7 Rule out: hemoglobin, urea, pulse, blood pressure and stool check; an early normal hemoglobin does not exclude acute bleeding [42] [Consult](#/tree/gi-bleed-hub)\n13. **Sepsis** — Clue: fever or low temperature, infection source, confusion or low blood pressure [73] · Rule out: vital signs, lactate and cultures; look for the source; no single test excludes it [74] [Consult](#/tree/sepsis)',
    citation: [1, 2, 3, 4, 10, 13, 18, 25, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 73, 74, 92],
    next: 'palp-ask',
    calculatorLinks: [{ kind: 'tree', id: 'palpitations-hub', node: 'palp-triage', label: 'Skip to the diagnosis list' }],
    safetyLevel: 'critical',
  },

  // ============================================================
  // Module 2 — Ask, Differential, Workup
  // ============================================================
  {
    id: 'palp-ask',
    type: 'info',
    module: 2,
    title: 'Ask — Five Sorting Questions',
    body: 'Each answer points to a group on the differential. More than one group can apply. [1,2,24]\n\n1. **What does the ECG or monitor show during symptoms?**\n- Fast, irregular, wide, paused or extra beats → **Abnormal rhythm on the ECG**\n- Delta wave, coved ST elevation in V1-V2, long or short QT, marked LVH, or T-wave inversion in V1-V3 → **Inherited or structural heart disease**\n- ST elevation or depression, or new T-wave changes → **Ischemia, clot or inflammation**\n- Sinus tachycardia only → **Endocrine, metabolic, infection or blood loss**; also consider pulmonary embolism under **Ischemia, clot or inflammation** and **Drugs, toxins or withdrawal**\n\n2. **Did it come with exertion, fainting, or a family history of sudden death?**\n- Yes to any of these, even with a normal resting ECG → **Inherited or structural heart disease**\n- No, but it starts and stops abruptly like a switch → **Abnormal rhythm on the ECG**\n\n3. **Is there chest pain, breathlessness or low oxygen?**\n- Yes, with chest pain, dyspnea, hypoxia or clot risk, including pregnancy and recent delivery → **Ischemia, clot or inflammation**\n- Yes, with leg swelling, orthopnea, a murmur or recent pregnancy → **Inherited or structural heart disease**\n\n4. **Is there a whole-body clue: fever, black stool, pallor, sweating, tremor, weight loss, diabetes treatment, or a missed period with pelvic pain or bleeding?**\n- Yes to any of these → **Endocrine, metabolic, infection or blood loss**\n\n5. **What have you taken, stopped or been exposed to, and does standing or panic bring it on?**\n- Stimulants, caffeine, decongestants, new medicines, overdose, or recently stopped alcohol or opioids → **Drugs, toxins or withdrawal**\n- Comes on with standing and settles when lying down → **Autonomic or anxiety**\n- Comes with sudden intense fear, and the ECG is normal → **Autonomic or anxiety**',
    citation: [1, 2, 24],
    next: 'palp-ddx',
  },
  {
    id: 'palp-ddx',
    type: 'info',
    module: 2,
    title: 'Differential — Grouped by What You Find',
    body: 'Not ranked. Diagnoses are alphabetical inside each group. [23,24]\n\n## Abnormal rhythm on the ECG\n- **Atrial fibrillation** — Clue: irregularly irregular pulse [36] · Rule out: 12-lead ECG or rhythm strip read by a clinician [27] [Consult](#/tree/afib-rvr)\n- **Atrial flutter** — Clue: regular rate fixed near 150, or variable block · Rule out: 12-lead ECG for sawtooth waves in the inferior leads [27] [Consult](#/tree/afib-rvr)\n- **Heart block or sinus pauses** — Clue: slow forceful beats, near-syncope, AV-nodal drugs [46] · Rule out: 12-lead ECG and telemetry [36] · First steps: 12-lead ECG and telemetry, check potassium and rate-slowing medicines, keep pads available, cardiology. · [Consult](#/tree/heart-block)\n- **Multifocal atrial tachycardia** — Clue: irregular tachycardia in severe lung disease [47] · Rule out: ECG with at least three P-wave shapes [48] No consult yet — first steps: check oxygen saturation, potassium and magnesium, and treat the underlying illness.\n- **Pacemaker or ICD malfunction** — Clue: implanted device, shocks or pacing-related symptoms [49] · Rule out: ECG, chest X-ray and device interrogation [50] [Consult](#/tree/pacemaker)\n- **Pre-excited atrial fibrillation** — Clue: fast, irregular, wide-complex rhythm with changing QRS shape [27] · Rule out: 12-lead ECG during the rhythm, then a sinus-rhythm ECG for a delta wave; do not give adenosine, diltiazem, verapamil, beta-blockers, digoxin or amiodarone [27] \u00B7 [Consult](#/tree/wide-complex-tachycardia) \u00B7 [AFib with RVR](#/tree/afib-rvr)\n- **Premature atrial or ventricular beats** — Clue: skipped or extra beats, intermittent pulse deficit [36] · Rule out: ECG or Holter that matches ectopy to symptoms [36] No consult yet — first steps: check potassium and magnesium, remove triggers, arrange an outpatient monitor, and get an echocardiogram if frequent or any red flag.\n- **Supraventricular tachycardia** — Clue: sudden on and off, regular narrow-complex tachycardia · Rule out: 12-lead ECG during symptoms; response to a vagal maneuver or adenosine [43] [Consult](#/tree/svt)\n- **Torsades de pointes** — Clue: QT-prolonging drug, low potassium or magnesium, syncope [28] · Rule out: rhythm strip for polymorphic VT, QTc, potassium and magnesium [28] [Consult](#/tree/torsades-de-pointes)\n- **Ventricular tachycardia** — Clue: wide-complex tachycardia, prior myocardial infarction or cardiomyopathy [25] · Rule out: 12-lead ECG; treat as VT until proven otherwise. No RS complex in any precordial lead rules it in [26] [Consult](#/tree/ventricular-tachycardia) · [Wide Complex Tachycardia](#/tree/wide-complex-tachycardia) · [Stable monomorphic VT, first drugs: Wide-complex tachycardia](#/node/palp-exc-wct)\n\n## Inherited or structural heart disease\n- **Arrhythmogenic right ventricular cardiomyopathy** — Clue: palpitations or syncope, often with exercise [37] · Rule out: ECG for V1-V3 T-wave inversion or epsilon wave, then echocardiogram and cardiac MRI [37] [Work it up](#/node/palp-exc-substrate)\n- **Brugada syndrome** — Clue: unexplained syncope or family history of sudden death [35] · Rule out: type 1 coved ST elevation in V1-V2 at baseline or on drug challenge [35] [Consult](#/tree/brugada-syndrome)\n- **Catecholaminergic polymorphic ventricular tachycardia** — Clue: exercise or emotion trigger with a normal resting ECG [36] · Rule out: exercise stress test through cardiology [36] [Work it up](#/node/palp-exc-substrate)\n- **Heart failure** — Clue: orthopnea, paroxysmal nocturnal dyspnea, leg swelling, crackles [51] · Rule out: exam, natriuretic peptide, chest X-ray or lung ultrasound, echocardiogram [52] [Consult](#/tree/chf-exacerbation)\n- **Hypertrophic cardiomyopathy** — Clue: exertional symptoms, murmur louder on Valsalva [33] · Rule out: echocardiogram for unexplained wall thickening [34] [Consult](#/tree/hypertrophic-cardiomyopathy)\n- **Long QT syndrome** — Clue: syncope with exercise, emotion or a new drug; family history [36] · Rule out: manual QTc on a resting 12-lead; a normal resting QTc does not exclude it, so cardiology testing if borderline or the history fits [28] [Consult](#/tree/torsades-de-pointes)\n- **Peripartum cardiomyopathy** — Clue: late pregnancy or recent delivery with dyspnea or swelling [53] · Rule out: echocardiogram and natriuretic peptide [54] [Consult](#/tree/peripartum-cardiomyopathy)\n- **Short QT syndrome** — Clue: syncope, young-onset AF or family history of sudden death [55] · Rule out: short QTc with tall peaked T waves after excluding high calcium and potassium [48,55] [Work it up](#/node/palp-exc-substrate)\n- **Valvular heart disease** — Clue: new or known murmur, exertional dyspnea or syncope [56,57] · Rule out: echocardiogram [57] No consult yet — first steps: ECG and bedside echo, then cardiology.\n- **Wolff-Parkinson-White pattern in sinus rhythm** — Clue: abrupt episodes in a young person [58] · Rule out: resting ECG for a short PR and delta wave; an intermittent pattern can be missed [58,59] [Work it up](#/node/palp-exc-substrate)\n\n## Ischemia, clot or inflammation\n- **Acute coronary syndrome** — Clue: chest, jaw, arm or epigastric discomfort, dyspnea, sweating [29] · Rule out: serial ECGs and troponins [29] [Consult](#/tree/nstemi) · [ST elevation: STEMI](#/tree/stemi)\n- **Cardiac tamponade** — Clue: low blood pressure or near-fainting with distended neck veins, a fast pulse, breathlessness and clear lungs, especially with cancer or a known effusion [101] · Rule out: bedside echocardiogram now; look for pulsus paradoxus [101] · First steps: call cardiology or cardiac surgery for drainage; avoid intubation if you can · [Tamponade with cancer](#/tree/oncological-emergencies) · [Pericarditis and tamponade](#/tree/pericarditis)\n- **Myocarditis** — Clue: recent viral illness, chest pain, new heart failure or arrhythmia [60] · Rule out: ECG, troponin, echocardiogram, then cardiac MRI [60] [Consult](#/tree/myocarditis)\n- **Pericarditis** — Clue: sharp chest pain worse lying flat, better leaning forward [61] · Rule out: ECG, rub and bedside echo for effusion [61] [Consult](#/tree/pericarditis)\n- **Pulmonary embolism** — Clue: dyspnea, tachypnea, hypoxia or clot risk [30] · Rule out: clinical probability with D-dimer, or CT pulmonary angiogram (CTA chest) [31,32] [Consult](#/tree/pe-treatment)\n- **Pulmonary embolism in pregnancy** — Clue: pregnant or postpartum with dyspnea or chest pain, signs of deep-vein thrombosis, hemoptysis or unexplained sinus tachycardia [96] · Rule out: leg ultrasound if there are signs of deep-vein thrombosis, D-dimer with the pregnancy-adapted YEARS rule, then CT pulmonary angiogram (CTA chest) if not excluded [96] [Consult](#/tree/pe-pregnancy)\n- **Wellens syndrome** — Clue: recent chest pain, now pain-free [62] · Rule out: ECG for biphasic or deeply inverted T waves in V2-V3; no stress test [62,63] [Consult](#/tree/wellens-syndrome)\n\n## Endocrine, metabolic, infection or blood loss\n- **Acute gastrointestinal bleeding** — Clue: black stool, hematemesis, syncope or pallor [42] · Rule out: hemoglobin, urea, pulse, blood pressure and stool check [42] [Consult](#/tree/gi-bleed-hub)\n- **Anemia without active bleeding** — Clue: fatigue, pallor, exertional dyspnea, heavy periods [64,65] · Rule out: complete blood count, then ferritin and a hemolysis screen as indicated [66] No consult yet — first steps: CBC, look for bleeding and hemolysis, and type and crossmatch if bleeding is possible. · [Anemia Workup](#/tree/anemia-workup)\n- **Dehydration** — Clue: vomiting, diarrhea, poor intake, postural symptoms [67] · Rule out: volume exam, electrolytes and creatinine [67] No consult yet — first steps: check electrolytes and creatinine, replace lost fluid, find the cause, and recheck heart rate before discharge. [68]\n- **Diabetic ketoacidosis** — Clue: thirst and passing urine often, weight loss, vomiting, abdominal pain or deep fast breathing; glucose may be near normal with an SGLT2 inhibitor [102] · Rule out: fingerstick glucose, blood ketones, venous blood gas and basic metabolic panel with anion gap [102] · [Consult](#/tree/dka)\n- **Ectopic pregnancy** — Clue: early pregnancy or a missed period with lower abdominal pain or vaginal bleeding; peritoneal signs or unstable vital signs mean surgery now [97] · Rule out: pregnancy test (urine or serum hCG), then transvaginal ultrasound to show an intrauterine pregnancy [97] [Consult](#/tree/first-trimester)\n- **Hyperthyroidism without storm** — Clue: weight loss, tremor, heat intolerance, goiter, new AF [27] · Rule out: TSH, then free T4 and free T3 [Consult](#/tree/thyroid)\n- **Hypoglycemia** — Clue: sweating, shaking, hunger or confusion [39] · Rule out: immediate bedside glucose [40] [Consult](#/tree/hypoglycemia)\n- **Magnesium disorder** — Clue: alcohol use, diuretics, PPI use or diarrhea [69,70] · Rule out: serum magnesium with potassium and calcium [70] [Consult](#/tree/magnesium-disorders)\n- **Pheochromocytoma** — Clue: spells of headache, sweating and palpitations with hypertension · Rule out: plasma free or urinary fractionated metanephrines [44] \u00B7 First steps: check blood pressure and arrange endocrine referral for metanephrines \u00B7 [Hypertensive crisis](#/tree/hypertensive-emergency-adult)\n- **Pneumonia** — Clue: fast breathing, low oxygen, crackles or new confusion; older adults may have no cough or fever [100] · Rule out: chest X-ray with oxygen saturation; a clear film does not exclude it [100] · [Consult](#/tree/pneumonia)\n- **Potassium disorder (hypokalemia or hyperkalemia)** — Clue: diuretics, kidney disease, vomiting, diarrhea or weakness [71,72] · Rule out: serum potassium and 12-lead ECG [72] [Consult](#/tree/potassium)\n- **Sepsis** — Clue: fever or low temperature, infection source, confusion or low blood pressure [73] · Rule out: vital signs, lactate and cultures; look for the source; no single test excludes it [74] [Consult](#/tree/sepsis)\n- **Thyroid storm** — Clue: fever, agitation, heart failure or GI upset with marked tachycardia [38] · Rule out: TSH, free T4 and free T3 with the clinical picture [38] [Consult](#/tree/thyroid)\n\n## Drugs, toxins or withdrawal\n- **Alcohol withdrawal** — Clue: recent stop or cut-down, tremor, sweating, anxiety [75,76] · Rule out: history and a withdrawal severity score; check glucose and electrolytes [76,77] [Consult](#/tree/alcohol-withdrawal)\n- **Anaphylaxis** — Clue: hives, flushing or lip and tongue swelling with wheeze, stridor or low blood pressure, minutes to hours after a food, drug or sting [98] · Rule out: clinical diagnosis; a normal tryptase does not exclude it [98] [Consult](#/tree/anaphylaxis)\n- **Anticholinergic toxicity** — Clue: dry skin, large pupils, urinary retention, delirium [78] · Rule out: clinical toxidrome and ECG for QRS and QT [79] [Consult](#/tree/anticholinergic-toxicity)\n- **Caffeine or energy-drink excess** — Clue: high intake, tremor, nausea, insomnia [80] · Rule out: intake history, ECG and potassium [80] No consult yet — first steps: ECG and potassium, observe on a monitor, and call poison control for a significant overdose.\n- **Carbon monoxide toxicity** — Clue: headache, nausea, others at home unwell, fuel heater [81] · Rule out: carboxyhemoglobin by co-oximetry; standard pulse oximetry can look normal [81] [Consult](#/tree/co-toxicity)\n- **Digoxin toxicity** — Clue: digoxin use with nausea, visual change or kidney injury [82,83] · Rule out: ECG, digoxin level, potassium and creatinine [82] [Consult](#/tree/digoxin-toxicity)\n- **Opioid withdrawal** — Clue: recent opioid stop, yawning, large pupils, gooseflesh, cramps [84] · Rule out: history and a withdrawal score [84,85] [Consult](#/tree/opioid-withdrawal)\n- **Serotonin syndrome** — Clue: serotonergic drug change with clonus, tremor, sweating [86] · Rule out: clinical exam for clonus and hyperreflexia; negative criteria do not exclude it [86,87] [Consult](#/tree/serotonin-syndrome)\n- **Stimulant toxicity** — Clue: cocaine, amphetamine or decongestant use, large pupils, hypertension, sweating [77] · Rule out: history and toxidrome, ECG, temperature, troponin if chest pain; a urine screen does not prove or exclude it [77,88] [Consult](#/tree/stimulant-toxicity)\n- **Tricyclic antidepressant overdose** — Clue: overdose, drowsiness, seizure, dry skin [89] · Rule out: ECG for QRS widening and a tall terminal R wave in aVR [89] [Consult](#/tree/tca-toxidrome)\n\n## Autonomic or anxiety\n- **Inappropriate sinus tachycardia** — Clue: persistently fast sinus rate at rest without a cause [90] · Rule out: exclude thyroid, anemia, infection, drugs and PE, then 24-hour monitoring [90] No consult yet — first steps: exclude secondary causes, then outpatient monitor and cardiology.\n- **Panic attack or anxiety disorder** — Clue: sudden intense fear, tingling, prior similar episodes [91] · Rule out: diagnosis of exclusion after ECG, vital signs and red-flag review [91] No consult yet — first steps: review the ECG first, use a calm setting, ask about self-harm and substances, and arrange follow-up with a monitor if episodes recur.\n- **Postural orthostatic tachycardia syndrome** — Clue: palpitations and lightheadedness on standing that ease when lying down [45] · Rule out: 10-minute stand test with heart rate and blood pressure, after excluding bleeding and dehydration [45] No consult yet — first steps: exclude bleeding, anemia, dehydration and thyroid disease, then outpatient referral.\n- **Vasovagal near-syncope** — Clue: trigger, warmth, nausea, sweating, quick recovery [90] · Rule out: typical history, normal ECG and no red flags [90] [Consult](#/tree/syncope)\n\nNone of these fit, with a normal ECG, normal vital signs, no red flags and symptoms gone: [Negative workup](#/node/palp-negative).',
    citation: [23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 96, 97, 98, 100, 101, 102],
    next: 'palp-workup',
  },
  {
    id: 'palp-workup',
    type: 'info',
    module: 2,
    title: 'Workup & Monitoring Decision',
    body: '**For everyone**\n- **Stability first.** If a tachyarrhythmia is causing shock, ischemic chest pain, acute heart failure or altered mentation, give synchronized cardioversion now. [3]\n- **12-lead ECG during symptoms if possible, and again when they stop.** Read rate, regularity, QRS width, PR, delta wave, QTc, V1-V3 and ST-T changes, and compare with old ECGs. [1,2]\n- **Full vital signs** with temperature and oxygen saturation, bedside glucose, and continuous monitoring in the ED.\n- **Ask** about exertion, syncope, family history of sudden death, heart disease, medicines, stimulants, alcohol, bleeding and pregnancy. [1,8]\n- **Blood tests** when there is a red flag, an abnormal ECG, a systemic clue or no clear cause: [1,8]\n- **Basic metabolic panel (potassium, calcium, glucose)** with creatinine\n- **Magnesium**\n- **Complete blood count**\n- **Thyroid-stimulating hormone (TSH)**\n- **Pregnancy test (urine or serum hCG)** in anyone who could be pregnant\n- **Troponin** only if ischemia or myocarditis is possible\n\n**By group**\n- **Abnormal rhythm on the ECG:** print the rhythm strip before and during any treatment; potassium, magnesium, and TSH for new AF; troponin only if ischemia is possible; echocardiogram for new AF, VT or suspected structural disease. [27]\n- **Inherited or structural heart disease:** manual QTc, high-lead V1-V2 ECG if Brugada is suspected, and family history; bedside then formal echocardiogram; cardiology or EP for exercise testing, cardiac MRI or drug challenge. [35,36,37]\n- **Ischemia, clot or inflammation:** serial ECGs and troponins; PE clinical probability with D-dimer; order a CT pulmonary angiogram (CTA chest) if the D-dimer is positive or the probability is high; if pregnant or postpartum use [PE in Pregnancy](#/tree/pe-pregnancy); chest X-ray and bedside echo. [29,32,96]\n- **Endocrine, metabolic, infection or blood loss:** blood ketones and venous blood gas for thirst, vomiting or fast breathing; chest X-ray for fever with cough or low oxygen; glucose now; CBC and electrolytes, with type and crossmatch if bleeding is possible; TSH with free T4 and free T3; lactate, cultures and source search if infection is possible; metanephrines through follow-up for typical spells. [38,44,74]\n- **Drugs, toxins or withdrawal:** ECG for QRS and QTc; medicine and substance history, temperature, potassium and CK if agitated or hot; specific levels only when the history fits (digoxin, or co-oximetry for carbon monoxide); poison control for a significant overdose. [81,82,89]\n- **Autonomic or anxiety:** 10-minute stand test with heart rate and blood pressure; confirm a normal ECG and no red flags before naming anxiety; ambulatory monitor matched to how often episodes happen. [45,91]\n\n**What results mean**\n- **Regular wide-complex tachycardia:** treat as VT. A negative ECG algorithm does not exclude VT. [18]\n- **Irregular, wide and very fast:** treat as pre-excited AF. No AV-nodal blockers and no amiodarone. [27]\n- **QTc above 500 ms:** stop QT-prolonging drugs, correct potassium and magnesium, and monitor. [28]\n- **Sinus tachycardia:** find the cause. Do not cardiovert it or simply slow it.\n- **Normal resting ECG with exertional symptoms or syncope:** not cleared. CPVT, some long QT syndrome and intermittent pre-excitation remain possible. [36,59]\n- **Normal ECG, normal vital signs, no red flags and symptoms gone:** go to the [negative workup](#/node/palp-negative).\n\nRhythm capture at home: [Ambulatory monitoring and referral](#/node/palp-monitor).',
    citation: [1, 2, 3, 8, 18, 27, 28, 29, 32, 35, 36, 37, 38, 44, 45, 59, 74, 81, 82, 89, 91, 96],
    next: 'palp-triage',
  },

  // ============================================================
  // Module 3 — Triage + Time-Critical Exclusions
  // ============================================================
  {
    id: 'palp-triage',
    type: 'question',
    module: 3,
    title: 'Diagnosis List — Pick the One That Fits',
    body: 'Instability first, then read the ECG.',
    options: [
      {
        label: 'Unstable: hypotension, ischemic chest pain, heart failure, altered \u2014 with a tachyarrhythmia',
        description: 'Synchronized cardioversion NOW \u2014 do not delay for drugs',
        next: 'palp-exc-unstable',
        urgency: 'critical',
      },
      {
        label: 'Wide-complex tachycardia (QRS \u2265120 ms), regular, including stable monomorphic VT',
        description: 'VT until proven otherwise \u2014 do NOT give AV-nodal blockers',
        next: 'palp-exc-wct',
        urgency: 'critical',
      },
      {
        label: 'Irregularly irregular, often fast (AF/flutter); wide + irregular = pre-excited AF',
        description: 'Afib RVR / pre-excited AF \u2014 rate/rhythm control; procainamide if WPW',
        next: 'palp-exc-af',
        urgency: 'urgent',
      },
      {
        label: 'Regular narrow-complex tachycardia ~150-250, abrupt onset/offset',
        description: 'SVT \u2014 vagal maneuvers, adenosine',
        next: 'palp-exc-svt',
        urgency: 'urgent',
      },
      {
        label: 'Polymorphic VT / long QT / recent QT-prolonging drug or low K/Mg',
        description: 'Torsades de pointes \u2014 magnesium, correct QT drivers',
        next: 'palp-exc-torsades',
        urgency: 'critical',
      },
      {
        label: 'Baseline ECG red flag: delta wave (WPW), Brugada pattern, or Wellens',
        description: 'Malignant substrate \u2014 cardiology, avoid the wrong drug',
        next: 'palp-exc-substrate',
        urgency: 'urgent',
      },
      {
        label: 'Chest pain / dyspnea / systemic trigger driving the palpitations',
        description: 'ACS, PE, thyroid, sepsis, hypoglycemia, anemia \u2014 treat the cause',
        next: 'palp-exc-secondary',
        urgency: 'urgent',
      },
      {
        label: 'Stable, but red flags or the cause is still unclear',
        description: 'First steps and structured workup',
        next: 'palp-rescue',
      },
      {
        label: 'None of these fit, stable: well-appearing, no red flags',
        description: 'Negative workup: observe or discharge',
        next: 'palp-negative',
      },
    ],
    citation: [1, 2, 3],
    safetyLevel: 'critical',
  },

  // ============================================================
  // Module 2 — Time-Critical Exclusions
  // ============================================================
  {
    id: 'palp-exclusions',
    type: 'question',
    module: 3,
    title: 'Time-Critical Exclusions — Pick the One That Fits',
    body: 'Instability first, then read the ECG. Each choice opens the treatment screen and its consult.',
    options: [
      {
        label: 'Unstable: hypotension, ischemic chest pain, heart failure, altered \u2014 with a tachyarrhythmia',
        description: 'Synchronized cardioversion NOW \u2014 do not delay for drugs',
        next: 'palp-exc-unstable',
        urgency: 'critical',
      },
      {
        label: 'Wide-complex tachycardia (QRS \u2265120 ms), regular',
        description: 'VT until proven otherwise \u2014 do NOT give AV-nodal blockers',
        next: 'palp-exc-wct',
        urgency: 'critical',
      },
      {
        label: 'Irregularly irregular, often fast (AF/flutter); wide + irregular = pre-excited AF',
        description: 'Afib RVR / pre-excited AF \u2014 rate/rhythm control; procainamide if WPW',
        next: 'palp-exc-af',
        urgency: 'urgent',
      },
      {
        label: 'Regular narrow-complex tachycardia ~150-250, abrupt onset/offset',
        description: 'SVT \u2014 vagal maneuvers, adenosine',
        next: 'palp-exc-svt',
        urgency: 'urgent',
      },
      {
        label: 'Polymorphic VT / long QT / recent QT-prolonging drug or low K/Mg',
        description: 'Torsades de pointes \u2014 magnesium, correct QT drivers',
        next: 'palp-exc-torsades',
        urgency: 'critical',
      },
      {
        label: 'Baseline ECG red flag: delta wave (WPW), Brugada pattern, or Wellens',
        description: 'Malignant substrate \u2014 cardiology, avoid the wrong drug',
        next: 'palp-exc-substrate',
        urgency: 'urgent',
      },
      {
        label: 'Chest pain / dyspnea / systemic trigger driving the palpitations',
        description: 'ACS, PE, thyroid, sepsis, hypoglycemia, anemia \u2014 treat the cause',
        next: 'palp-exc-secondary',
        urgency: 'urgent',
      },
      {
        label: 'None of the above \u2014 palpitations now resolved / benign, stable',
        description: 'First steps and structured workup',
        next: 'palp-rescue',
      },
    ],
    citation: [1, 2, 3],
    summary: 'Instability first (cardiovert), then read the ECG: wide=VT, irregular=AF (pre-excited if wide+irregular), regular narrow=SVT, polymorphic=torsades, plus baseline red-flag substrates and secondary causes.',
    safetyLevel: 'critical',
  },

  // -------- Time-critical exclusion branch results --------
  {
    id: 'palp-exc-unstable',
    type: 'result',
    module: 3,
    title: 'Unstable Tachyarrhythmia — Cardiovert Now',
    body: 'An unstable patient (hypotension, ischemic chest pain, acute heart failure, or altered mentation) whose picture is driven by a tachyarrhythmia needs **immediate synchronized cardioversion** \u2014 do not delay for a drug trial. [3]\n\n**Stable after all?** Get a 12-lead ECG now and treat by rhythm: [regular wide-complex rhythm: treat as ventricular tachycardia](#/node/palp-exc-wct), or go back to the [diagnosis list](#/node/palp-triage).\n\n**Next 5 minutes:**\n- Confirm the instability is caused by the rhythm (not a fast sinus rate compensating for shock/sepsis/hemorrhage \u2014 cardioverting sinus tachycardia is useless and harmful; treat the underlying cause instead).\n- **Synchronized cardioversion:** sedate/analgese if time permits; initial energy per the 2025 AHA Electrical Cardioversion Algorithm: **AF 200 J, atrial flutter 200 J, narrow-complex tachycardia 100 J, monomorphic VT 100 J**; escalate if the first shock fails. Polymorphic VT gets an unsynchronized high-energy shock (defibrillation).\n\n\u26A0\uFE0F **Energy guidance changed in 2025. Read this before you dial a number.** The **2025 AHA ALS guideline prints rhythm-specific starting energies** in its Electrical Cardioversion Algorithm: **AF 200 J, atrial flutter 200 J, narrow-complex tachycardia 100 J, monomorphic VT 100 J**. Its tachycardia algorithm adds: refer to **your specific device\'s recommended energy level, and if that is not known, use the maximum energy setting** to maximize first-shock success. Do not start at the older, lower settings (50 J narrow regular, 120 J AF). [3]\n- **For AF specifically: an initial shock of at least 200 J biphasic is reasonable** (COR 2a, LOE B-R for elective cardioversion in the 2023 ACC/AHA/ACCP/HRS guideline [93]; in the 2025 AHA guideline \u2265200 J achieved >90% cumulative success across all three US biphasic platforms in a network meta-analysis of >3000 patients). **200 J initial may also be reasonable for atrial flutter.** The [Atrial Fibrillation with RVR](#/tree/afib-rvr) consult uses 200 J biphasic and escalates \u2014 prefer that over the low end of the legacy 120-200 J range. [3,5]\n- If the rhythm is polymorphic/pulseless VT or degenerates to VF \u2192 defibrillate (unsynchronized) and run [Cardiac Arrest](#/tree/cardiac-arrest) / [Refractory VF/VT](#/tree/refractory-vfvt).\n- IV \u00d7 2, monitor, pads on, airway kit, correct K/Mg, treat reversible causes.\n- After stabilization, capture a 12-lead and route to the specific rhythm consult.\n\n\ud83d\uded1 Do NOT cardiovert a compensatory sinus tachycardia \u2014 confirm the arrhythmia is the cause of instability. \ud83d\uded1 Unstable = electricity first, not a prolonged drug trial.',
    recommendation: 'Confirm the arrhythmia is causing the instability (not compensatory sinus tach), then immediate synchronized cardioversion (defibrillate if pulseless/polymorphic). IV access, correct K/Mg, treat reversible causes.',
    confidence: 'definitive',
    citation: [3, 5, 93],
    safetyLevel: 'critical',
  },
  {
    id: 'palp-exc-wct',
    type: 'result',
    module: 3,
    title: 'Wide-Complex Tachycardia — VT Until Proven Otherwise',
    body: 'Open [Wide-Complex Tachycardia](#/tree/wide-complex-tachycardia) for the diagnostic approach and [Ventricular Tachycardia](#/tree/ventricular-tachycardia) for management.\n\n**Any regular wide-complex tachycardia (QRS \u2265120 ms) is ventricular tachycardia until proven otherwise \u2014 especially with structural heart disease or prior MI.** Treating VT as \u201cSVT with aberrancy\u201d by giving an AV-nodal blocker (verapamil/diltiazem/adenosine as therapy) can precipitate hemodynamic collapse. [4,10]\n\n**Next 5 minutes:**\n- **Unstable \u2192 synchronized cardioversion** (see [Unstable Tachyarrhythmia](#/node/palp-exc-unstable)).\n- **Stable, regular monomorphic WCT:** antiarrhythmic \u2014 procainamide (often preferred) or amiodarone; call cardiology; prepare for cardioversion if it fails. **Doses, as in the Ventricular Tachycardia consult:** procainamide **20-50 mg/min IV** (or 10 mg/kg over 20 min; max 17 mg/kg). **Avoid procainamide if the QT is prolonged or the patient has heart failure.** **Stop the infusion if the QRS widens >50%, hypotension develops, or the rhythm terminates**; amiodarone **150 mg IV over 10 min**, then 1 mg/min \u00d7 6 h \u2192 0.5 mg/min \u00d7 18 h. Procainamide outperformed amiodarone in the **PROCAMIO** RCT (67% vs 38% termination; 9% vs 41% major adverse events). [17]\n- **Avoid AV-nodal blocking agents** for undifferentiated WCT (dangerous if it is VT or pre-excited AF). Per the 2025 AHA ALS guideline, adenosine may be used in a wide-complex tachycardia **only if the rhythm is both regular AND monomorphic** \u2014 never for an irregular or polymorphic WCT. [3]\n- \u26A0\uFE0F **Do not let an ECG algorithm talk you out of VT.** The Brugada and Vereckei criteria look authoritative but degrade badly outside the derivation lab. In a blinded study of 157 EP-proven WCT tracings, **board-certified emergency physicians achieved only 79-83% sensitivity and 43-70% specificity** with the Brugada algorithm (cardiologists 85-91% / 55-60%) \u2014 nowhere near the 98.7%/96.5% originally reported. Sensitivity of only 79-83% means about one in five true VTs was called SVT. **A negative algorithm does not exclude VT.** [18]\n- **Before procainamide or amiodarone, ask about overdose and check potassium.** A wide QRS from a tricyclic antidepressant or another sodium-channel blocker is treated with sodium bicarbonate, and hyperkalemia has its own treatment: open [Wide Complex Tachycardia](#/tree/wide-complex-tachycardia), [TCA overdose](#/tree/tca-toxidrome) or [Potassium Disorders](#/tree/potassium). [99]\n- IV \u00d7 2, monitor, pads on, correct electrolytes (K, Mg).\n- Look for the substrate: prior MI, cardiomyopathy, channelopathy; get old ECGs.\n- **Polymorphic** wide-complex \u2192 think Torsades / ischemia (see [Torsades de Pointes](#/node/palp-exc-torsades) and [STEMI](#/tree/stemi) if ischemic).\n\n\ud83d\uded1 Do NOT give calcium-channel blockers or adenosine as therapy for undifferentiated WCT. \ud83d\uded1 When in doubt, treat a wide-complex tachycardia as VT.',
    recommendation: 'Treat regular WCT as VT: unstable \u2192 cardiovert; stable \u2192 procainamide 20-50 mg/min (stop if QRS widens >50%) or amiodarone 150 mg over 10 min + cardiology. Avoid AV-nodal blockers; adenosine only if regular AND monomorphic. Correct K/Mg. A negative Brugada/Vereckei algorithm does not exclude VT.',
    confidence: 'definitive',
    citation: [3, 4, 10, 17, 18, 94, 99],
    safetyLevel: 'critical',
  },
  {
    id: 'palp-exc-af',
    type: 'result',
    module: 3,
    title: 'Atrial Fibrillation / Flutter (incl. Pre-Excited AF)',
    body: 'Open [Atrial Fibrillation with RVR](#/tree/afib-rvr) for the rate/rhythm-control, anticoagulation, and disposition pathway.\n\n**Irregularly irregular tachycardia = AF (or atrial flutter with variable block).** Key ED tasks: control the rate/rhythm, decide on anticoagulation, and detect the dangerous variant. [5]\n\n**Next 5 minutes:**\n- **Unstable \u2192 synchronized cardioversion.**\n- **Stable AF with RVR:** rate control with a beta-blocker or a non-dihydropyridine calcium-channel blocker (diltiazem) \u2014 choose per LV function (avoid CCB in reduced EF; consider amiodarone/digoxin in heart failure).\n- **Pre-excited AF (WPW): irregular, wide, and often very fast (>200) with varying QRS morphology.** **Do NOT give AV-nodal blockers (adenosine, diltiazem, verapamil, digoxin, beta-blockers) or amiodarone** \u2014 they can accelerate conduction down the accessory pathway and precipitate VF. Use **procainamide** (or synchronized cardioversion, especially if unstable); **ibutilide** is an accepted alternative. Open [Wide Complex Tachycardia](#/tree/wide-complex-tachycardia). [5,6,27]\n- Assess stroke risk (CHA2DS2-VASc) and bleeding risk; decide on anticoagulation and the rate-vs-rhythm and cardioversion-timing questions per the AF consult. The legacy teaching splits at 48 h of symptom duration \u2014 **but read the next paragraph before you rely on that number, because current guidelines no longer do.**\n\n\u26A0\uFE0F **The \u201c48-hour safe window\u201d is obsolete \u2014 do not treat <48 h as a free pass to cardiovert without anticoagulation.** The 2023 ACC/AHA/ACCP/HRS guideline moved away from it: **therapeutic anticoagulation should be established before cardioversion and continued for at least 4 weeks afterwards without interruption (Class 1)**. AF of **\u226548 h** needs 3 weeks of uninterrupted anticoagulation or imaging to exclude thrombus before elective cardioversion (Class 1). With AF **<48 h** and **CHA2DS2-VASc \u22652**, precardioversion imaging may be considered (Class 2b). Only with **CHA2DS2-VASc 0-1 AND AF duration <12 h** does the guideline call the benefit of precardioversion imaging or pericardioversion anticoagulation uncertain (Class 2b). The 2024 ESC/EACTS guideline independently cut the threshold from 48 h to **24 h**. Outside those narrow windows, address thromboembolic risk (anticoagulation and/or TEE) before elective cardioversion. Unstable patients are still cardioverted immediately, with anticoagulation started as soon as feasible. [5,16]\n- **Anticoagulation threshold:** CHA2DS2-VASc **\u22652 in men / \u22653 in women** (\u2248 \u22652%/yr thromboembolic risk) \u2192 anticoagulate; 1 in men / 2 in women (\u22481-2%/yr) \u2192 reasonable, shared decision. The 2023 guideline **de-emphasizes CHA2DS2-VASc as the sole tool** and accepts other validated scores (e.g. ATRIA, GARFIELD-AF); it also added **stages of AF (1 at-risk \u2192 4 permanent)**. [5]\n- Look for triggers: sepsis, PE, thyroid, ischemia, alcohol, electrolytes.\n\n\ud83d\uded1 Wide + irregular + very fast = pre-excited AF \u2014 procainamide or cardioversion, NEVER an AV-nodal blocker or amiodarone. \ud83d\uded1 Do not cardiovert AF of unknown/\u226548 h duration without addressing thromboembolic risk unless the patient is unstable \u2014 and note that under the 2023 ACC/AHA and 2024 ESC guidelines the unanticoagulated window is far narrower than 48 h (Class 2b, CHA2DS2-VASc 0-1, <12 h; ESC 24 h).',
    recommendation: 'Rate/rhythm control per LV function; anticoagulate at CHA2DS2-VASc \u22652 men / \u22653 women. The 48-h window is obsolete \u2014 unanticoagulated DCCV without TEE is Class 2b and only at CHA2DS2-VASc 0-1 with <12 h of symptoms. Pre-excited AF (wide, irregular, fast) \u2192 procainamide or ibutilide or cardioversion, NEVER AV-nodal blockers or amiodarone. Hunt triggers (sepsis, PE, thyroid).',
    confidence: 'definitive',
    citation: [3, 5, 6, 16, 27],
    safetyLevel: 'critical',
  },
  {
    id: 'palp-exc-svt',
    type: 'result',
    module: 3,
    title: 'Supraventricular Tachycardia',
    body: 'Open [SVT](#/tree/svt) for the vagal / adenosine / disposition pathway.\n\n**A regular, narrow-complex tachycardia around 150-250 with abrupt onset and offset is paroxysmal SVT (AVNRT/AVRT).** [6]\n\n**Next 5 minutes:**\n- **Unstable \u2192 synchronized cardioversion.**\n- **Stable:** **vagal maneuvers first** \u2014 the modified Valsalva (with leg raise) is more effective than the standard maneuver: **43% vs 17% conversion in the REVERT RCT (NNT \u2248 4)**. A standard Valsalva terminates only 20-30% of these rhythms; modified techniques reach up to ~50%. [3,9]\n- **Adenosine 6 mg rapid IV push** (large proximal vein, fast flush), then 12 mg if needed \u2014 warn the patient about the transient unpleasant pause. Adenosine also unmasks flutter/atrial tachycardia diagnostically. [3,6]\n- **Adenosine dose adjustments and cautions (easy to miss):**\n  - **Reduce the first dose** if giving via a **central line** or in a **heart-transplant / denervated heart**: the 2025 AHA guideline warns of profound effects and says **1 mg IV may be adequate** (older ACLS tables used 3 mg). The transplanted heart is supersensitive (threefold to fourfold exaggerated sinus-node response). On **dipyridamole** (potentiates adenosine; the label says smaller doses may be effective) or **carbamazepine** (higher degrees of heart block), also start with a reduced dose (3 mg in older ACLS tables). [3,6,12,21,22]\n  - **Bronchospasm:** adenosine can provoke **severe bronchospasm**. **Avoid it in asthma (2025 AHA: contraindicated) and in any patient with bronchospasm**; use it with caution in COPD without bronchospasm. In these patients prefer **diltiazem or verapamil** (or cardioversion if unstable). Distinguish true bronchospasm from the transient dyspnea ~12% of patients report. [3,6]\n  - **Have pads on and a defibrillator ready** \u2014 transient sinus arrest/AV block is expected, and adenosine can rarely precipitate AF/VF.\n- **Children:** adenosine is dosed by weight: open [Adenosine](#/drug/adenosine/pediatric svt).\n- If refractory: rate-controlling agents (diltiazem or beta-blocker) in the stable patient with good LV function.\n- **Caution:** if the rhythm is actually pre-excited AF or VT (irregular or wide), do NOT use adenosine/AV-nodal blockers as your default \u2014 re-check the width and regularity.\n- Correct triggers (caffeine, stimulants, thyroid, electrolytes).\n\n\ud83d\uded1 Confirm the rhythm is regular AND narrow before treating as SVT \u2014 irregular/wide changes the drug. \ud83d\uded1 Push adenosine fast with an immediate saline flush or it will not work.',
    recommendation: 'Vagal maneuvers (modified Valsalva, 43% vs 17%) first, then adenosine 6 mg \u2192 12 mg rapid IV push. Reduce the first dose to 3 mg for central-line delivery, transplanted heart, or dipyridamole/carbamazepine; avoid in active bronchospasm (use diltiazem/verapamil instead). Cardiovert if unstable. Confirm regular + narrow before treating as SVT.',
    confidence: 'definitive',
    citation: [3, 6, 9, 12, 21, 22],
    safetyLevel: 'warning',
  },
  {
    id: 'palp-exc-torsades',
    type: 'result',
    module: 3,
    title: 'Torsades de Pointes / Long QT',
    body: 'Open [Torsades de Pointes](#/tree/torsades-de-pointes) for the full pathway.\n\n**Polymorphic VT in the setting of a prolonged QT is torsades de pointes.** It is driven by QT-prolonging drugs and electrolyte depletion (low K, low Mg, low Ca) and can degenerate into VF. [7]\n\n**Put a number on the QT.** The AHA/ACCF action thresholds are a **QTc >500 ms**, or a **rise of \u226560 ms from the pre-drug baseline** \u2014 either one demands prompt action (stop/substitute the offending drug, correct electrolytes, defibrillator at the bedside, no off-unit transport). QTc >500 ms carries a **2- to 3-fold** higher torsades risk, and risk climbs continuously (~5-7% per additional 10 ms) rather than switching on at a cutoff. Look for the classic **short-long-short** initiating sequence and QT-U deformity. Beware Bazett over-correction at rates >85 bpm. [7]\n\n**Next 5 minutes:**\n- **Unstable / pulseless \u2192 defibrillate** (polymorphic VT is treated with unsynchronized shock; run [Cardiac Arrest](#/tree/cardiac-arrest)).\n- **IV magnesium sulfate 2 g** over minutes is the drug of choice, even if the serum magnesium is normal; repeat as needed.\n- **Correct potassium** (target high-normal) and calcium.\n- **Stop all QT-prolonging drugs.**\n- **Increase the heart rate** to shorten the QT and suppress pauses \u2014 overdrive pacing or an isoproterenol infusion for recurrent/pause-dependent torsades (acquired long QT). **Put numbers on it:** overdrive pacing at **90-110 bpm**, or **isoproterenol 1-10 mcg/min titrated to a heart rate of 90-110** \u2014 the endpoint is the *rate*, not the drug dose. Correct **potassium to >4.5 mEq/L** while you do it. Both are bridges until the offending drug clears. [4,7]\n- Cardiology/EP consult; admit with continuous monitoring.\n- Distinguish acquired (drugs/electrolytes) from congenital long-QT syndromes (may need beta-blockade, avoid isoproterenol).\n\n\ud83d\uded1 Give magnesium even with a normal level. \ud83d\uded1 Avoid QT-prolonging antiarrhythmics here \u2014 they make it worse; pacing/isoproterenol is the pause-dependent strategy.',
    recommendation: 'Act at a QTc >500 ms or a \u226560 ms rise from baseline. IV magnesium 2 g (even if level normal) followed by a continuous infusion, correct K to >4.5 mEq/L and Ca, stop QT-prolonging drugs, and raise the rate to 90-110 bpm (overdrive pacing, or isoproterenol 1-10 mcg/min titrated to rate) for recurrent acquired torsades. Defibrillate if pulseless. EP consult + monitored admission.',
    confidence: 'definitive',
    citation: [3, 4, 7, 10],
    safetyLevel: 'critical',
  },
  {
    id: 'palp-exc-substrate',
    type: 'result',
    module: 3,
    title: 'Dangerous Baseline Substrate — Read the Resting ECG',
    body: 'Even when the palpitations have resolved, the resting 12-lead can reveal a substrate that is dangerous and changes management. [1,2,10,11]\n\n**What to look for and what to do:**\n- **WPW (short PR + delta wave):** risk of pre-excited AF and sudden death; **avoid AV-nodal blockers and amiodarone** if they ever go into AF; EP referral for risk stratification/ablation. (Acute pre-excited AF \u2192 procainamide/cardioversion, see [Atrial Fibrillation / Flutter](#/node/palp-exc-af).)\n- **[Brugada Syndrome](#/tree/brugada-syndrome)** (coved ST elevation in V1-V2): risk of polymorphic VT/sudden death; avoid provoking drugs and fever; cardiology/EP referral.\n- **[Wellens Syndrome](#/tree/wellens-syndrome)** (biphasic/deeply inverted T waves in V2-V3 in a pain-free patient): critical proximal LAD stenosis \u2014 do NOT stress test; admit for urgent cardiology/angiography.\n- **Long QT** (congenital or acquired): torsades risk \u2014 see [Torsades de Pointes](#/node/palp-exc-torsades); review QT-prolonging drugs. Act at **QTc >500 ms** or a **\u226560 ms rise from baseline**.\n- **Short QT** (QTc \u2264340-360 ms with tall peaked T waves, no ST segment): rare but a genuine sudden-death channelopathy \u2014 EP referral, do not dismiss a \u201cshort\u201d QT as normal.\n- **HCM** (LVH with deep narrow \u201cdagger\u201d lateral/inferior Q waves, giant T inversions in the apical variant): exertional palpitations/syncope with a systolic murmur that *increases* on Valsalva \u2014 echo, EP/cardiology, exercise restriction pending evaluation.\n- **ARVC** (T-wave inversion in V1-V3 with an epsilon wave or delayed S upstroke): exercise-triggered palpitations/VT in a young patient \u2014 cardiac MRI, EP referral.\n- **CPVT:** exertional or emotion-triggered palpitations and syncope with a **completely normal resting ECG** \u2014 the diagnosis lives in the history and exercise testing, not the 12-lead. Do not clear an exertional syncope/palpitation story on a normal ECG alone.\n- **Ischemic changes / prior MI:** substrate for VT \u2014 troponin, cardiology.\n\n**Next steps:**\n- Compare with old ECGs; obtain cardiology/EP input for these patterns.\n- Counsel on avoiding specific triggers/drugs per the substrate.\n- Do not discharge a Wellens or newly identified malignant substrate without the appropriate admission/referral.\n\n\ud83d\uded1 A delta wave changes your entire AF drug list. \ud83d\uded1 Wellens = pain-free but pre-infarction \u2014 admit, do not stress test. \ud83d\uded1 A normal resting ECG does not exclude CPVT or every long-QT genotype \u2014 an exertional syncope/palpitation history outranks a clean 12-lead.',
    recommendation: 'Read the resting ECG for WPW (avoid nodal blockers and amiodarone in AF), Brugada, Wellens (admit, no stress test), long QT (>500 ms), short QT, HCM, and ARVC. Compare with old ECGs and get cardiology/EP input; counsel on substrate-specific trigger/drug avoidance. A normal ECG does not exclude CPVT or all LQTS genotypes \u2014 refer on the exertional history alone.',
    confidence: 'recommended',
    citation: [1, 2, 4, 5, 10, 11, 12, 93],
    safetyLevel: 'warning',
  },
  {
    id: 'palp-exc-secondary',
    type: 'result',
    module: 3,
    title: 'Secondary Cause — Palpitations as a Symptom',
    body: 'Palpitations are often the visible tip of another problem. When the rhythm is sinus (or a rate-driven response), treat the driver rather than the heart rate. [1,2,8]\n\n**Find and treat the cause:**\n- **ACS / ischemia** \u2014 chest pain, diaphoresis, ischemic ECG: [STEMI](#/tree/stemi), [NSTEMI/NSTE-ACS](#/tree/nstemi), or the [Chest Pain](#/tree/chest-pain-hub) hub; troponin, aspirin, cardiology.\n- **Syncope with the palpitations** \u2014 this is an arrhythmic-syncope story until proven otherwise: run [Syncope](#/tree/syncope) and risk-stratify with the **Canadian Syncope Risk Score**, the best-validated ED tool. [13,14,15]\n- **Pulmonary embolism** \u2014 dyspnea, pleuritic pain, VTE risk, sinus tachycardia/right strain: [PE Treatment](#/tree/pe-treatment); if pregnant or postpartum, [PE in Pregnancy](#/tree/pe-pregnancy). Order a CT pulmonary angiogram (CTA chest) when the D-dimer cannot exclude it, in pregnancy too. PE can present with **palpitations or new-onset AF as the dominant complaint**, and the ECG may show only sinus tachycardia \u2014 do not let a \u201cjust palpitations\u201d framing stop you from asking the PE question in a dyspneic or hypoxic patient.\n- **Thyrotoxicosis / thyroid storm** \u2014 tremor, heat intolerance, goiter, AF: [Thyroid Emergencies](#/tree/thyroid).\n- **Hypoglycemia** \u2014 adrenergic palpitations + low glucose: [Hypoglycemia](#/tree/hypoglycemia).\n- **Tamponade** \u2014 distended neck veins, low blood pressure or known cancer: bedside echocardiogram now, then [Oncological Emergencies](#/tree/oncological-emergencies) with cancer or [Pericarditis](#/tree/pericarditis).\n- **DKA** \u2014 thirst, vomiting or deep fast breathing: fingerstick glucose, blood ketones and venous blood gas, then [DKA](#/tree/dka).\n- **Pneumonia** \u2014 fever with cough, fast breathing or low oxygen: chest X-ray, then [Pneumonia](#/tree/pneumonia).\n- **Sepsis / fever** ([Sepsis](#/tree/sepsis)), **hemorrhage / anemia** ([GI Bleed](#/tree/gi-bleed-hub); ectopic pregnancy: [First Trimester Emergencies](#/tree/first-trimester)), **dehydration** \u2014 compensatory sinus tachycardia; treat the cause, do not cardiovert.\n- Low hemoglobin: [Anemia Workup](#/tree/anemia-workup)\n- **Anaphylaxis** \u2014 hives, wheeze or low blood pressure after a food, drug or sting: [Anaphylaxis](#/tree/anaphylaxis).\n- **Stimulants / drugs / withdrawal / caffeine**, **electrolyte disturbance** (K, Mg, Ca) \u2014 correct and remove the trigger.\n- **Anxiety/panic** \u2014 a diagnosis of exclusion only after the dangerous causes are addressed and the ECG is reviewed.\n\n**Next steps:**\n- 12-lead ECG, glucose, CBC, electrolytes (K, Mg, Ca), TSH, troponin if ischemia possible, pregnancy test (urine or serum hCG) in anyone who could be pregnant; targeted PE workup if suspected.\n- Treat the identified cause; the palpitations usually follow.\n\n\ud83d\uded1 Do NOT rate-control or cardiovert a compensatory sinus tachycardia \u2014 find and treat the cause (bleeding, sepsis, PE, thyroid). \ud83d\uded1 Anxiety is a last-resort diagnosis, never the first.',
    recommendation: 'When the rhythm is sinus/rate-driven, treat the cause: ACS, PE, thyroid, hypoglycemia, sepsis, anemia/hemorrhage, drugs, electrolytes. Palpitations plus syncope routes to the Syncope pathway (Canadian Syncope Risk Score), not to reassurance. Do not cardiovert compensatory sinus tachycardia. Anxiety is a diagnosis of exclusion.',
    confidence: 'recommended',
    citation: [1, 2, 8, 13, 14, 15],
    safetyLevel: 'warning',
  },

  // ============================================================
  // Module 3 - Treat and Reassess
  // ============================================================
  {
    id: 'palp-rescue',
    type: 'info',
    module: 4,
    title: 'First Steps — Palpitations, Currently Stable',
    body: 'No unstable arrhythmia and no dangerous ECG captured on arrival. Standard ED first steps while you characterize the episode and screen for a cause: [1,2,8]\n\n**First steps:**\n- **12-lead ECG (and capture a rhythm strip during any recurrence)** \u2014 the single highest-yield test; scrutinize for pre-excitation (delta wave), Brugada, prolonged or short QT, HCM or ARVC pattern, Wellens, ischemia, and prior MI.\n- **Continuous cardiac monitoring** while in the ED to catch a recurrence.\n- **IV access** if any concern; keep pads available if the history is high-risk.\n- **Focused labs:** electrolytes (K, Mg, Ca), glucose, CBC (anemia), TSH, troponin if ischemia is possible, \u03b2-hCG in reproductive-age females; targeted tests for suspected PE/thyroid.\n- **History that risk-stratifies:** abrupt vs gradual onset/offset, regular vs irregular, associated syncope/near-syncope, chest pain, dyspnea; family history of sudden death or known channelopathy; medications/stimulants/caffeine/alcohol/drugs; structural heart disease.\n- **Red flags mandating a serious workup:** syncope with the palpitations, palpitations during exertion, **family history of sudden cardiac death in a first-degree relative under 40-50 years** (an unexplained drowning, single-vehicle crash, or \u201cmassive heart attack\u201d in a young relative counts), known structural heart disease, or an abnormal ECG.\n- **If there was true syncope, stop treating this as isolated palpitations.** Run the [Syncope](#/tree/syncope) pathway and score it: the **Canadian Syncope Risk Score** (\u22123 to +11) is the best-validated ED tool \u2014 derived in 4030 patients and prospectively validated in 3819 across 9 Canadian EDs (AUC 0.91). 30-day serious-outcome rates: **very low (\u22123 to \u22122) 0.3%, low (\u22121 to 0) 0.7%, medium (1-3) 8%, high (4-5) ~20%, very high (6-11) 51%.** No very-low- or low-risk patient died or had a ventricular arrhythmia. **Note what the score does and does not contain:** the nine predictors are predisposition to vasovagal symptoms, history of heart disease, any ED systolic BP <90 or >180, elevated troponin, abnormal QRS axis, QRS >130 ms, QTc >480 ms, an ED diagnosis of vasovagal syncope (\u22122) and an ED diagnosis of cardiac syncope (+2). **Palpitations itself is not a scored variable** \u2014 it earns no points, so do not read a low score as reassurance about a palpitation-then-syncope story. Exertional syncope and a family history of young sudden death are likewise outside the score and remain non-negotiable red flags. [13,14,15]\n\n**Reassess:** benign, resolved, normal ECG, no red flags vs a captured/again-symptomatic arrhythmia or a red-flag history requiring monitoring and cardiology.',
    citation: [1, 2, 8, 13, 14, 15, 95],
    next: 'palp-rescue-reassess',
    summary: '12-lead ECG + continuous monitoring + focused labs (K/Mg/Ca, glucose, CBC, TSH, troponin if indicated). Risk-stratify by history; red flags = syncope (run the Syncope pathway + Canadian Syncope Risk Score), exertional palpitations, family history of sudden cardiac death in a first-degree relative <40-50 y, structural disease, abnormal ECG.',
    safetyLevel: 'warning',
  },
  {
    id: 'palp-rescue-reassess',
    type: 'question',
    module: 4,
    title: 'Reassess — Rhythm and Red Flags',
    body: 'Re-examine: the ECG/monitor, whether an arrhythmia recurred, and the red-flag history.',
    options: [
      {
        label: 'Resolved, normal ECG, no red flags, benign history, low-risk',
        description: 'Discharge with outpatient workup + follow-up',
        next: 'palp-dispo-discharge',
      },
      {
        label: 'Red-flag history (syncope, exertional, family SCD) or abnormal ECG, no active arrhythmia',
        description: 'Monitoring + cardiology; observe/admit for workup',
        next: 'palp-monitor',
        urgency: 'urgent',
      },
      {
        label: 'Arrhythmia recurs or dangerous rhythm captured',
        description: 'Stop. Go back to the time-critical rhythm list and treat the rhythm',
        next: 'palp-exclusions',
        urgency: 'critical',
      },
      {
        label: 'Secondary cause identified (thyroid, PE, anemia, ACS, hypoglycemia)',
        description: 'Open the consult for that cause',
        next: 'palp-dispo',
      },
    ],
    citation: [1, 2],
    summary: 'Resolved + normal ECG + no red flags \u2192 discharge. Red flags/abnormal ECG \u2192 monitor + cardiology. Recurrent/dangerous rhythm \u2192 STOP, return to exclusions.',
  },

  // ============================================================
  // Module 4 — Workup / Monitoring Decision
  // ============================================================
  {
    id: 'palp-monitor',
    type: 'info',
    module: 5,
    title: 'Ambulatory Monitoring & Referral',
    body: 'The goal is to capture the rhythm during symptoms and identify structural or ischemic substrate. [1,2,8]\n\n**In the ED:**\n- **12-lead ECG** (repeat with any recurrence) + **continuous telemetry** while the patient is monitored.\n- **Labs:** electrolytes (K, Mg, Ca), glucose, CBC, TSH, troponin (if ischemia possible), \u03b2-hCG; PE/thyroid testing as indicated.\n- **Echocardiography** (structural heart disease, reduced EF, valvular cause) \u2014 inpatient or expedited outpatient depending on risk.\n\n**Ambulatory rhythm monitoring (outpatient, matched to episode frequency):**\n- **Daily episodes** \u2192 24-48 h Holter monitor.\n- **Weekly episodes** \u2192 event/patch monitor (1-4 weeks).\n- **Rare but concerning episodes** \u2192 external loop recorder or, for infrequent high-risk syncope, an implantable loop recorder (via cardiology).\n- **Why frequency-matching matters \u2014 the yield gap is enormous.** Yield tracks monitoring *duration* against event frequency, not device sophistication. A 24-h Holter achieves symptom-rhythm correlation in only about **22%**; a randomized comparison found an external loop recorder reached **56%** in the same syncope/presyncope population. [19] With ~3-4 weeks of external loop recording, a conclusive diagnosis was reached in **86% of patients with palpitations but only 17% of those with syncope** \u2014 because palpitations are frequent and self-reportable while syncope is rare and incapacitating. [20] Practical translation: **a patch or external loop recorder worn for several weeks usually settles palpitations; unexplained recurrent syncope with suspected arrhythmia needs an implantable loop recorder, not another Holter.** Note that ~23% of patients with a symptomatic recurrence fail to activate a patient-triggered recorder, so auto-trigger capability matters. [19]\n- Do not order a 24-h Holter for symptoms that happen monthly \u2014 that is a guaranteed non-diagnostic test.\n\n**Cardiology/EP referral for:** documented SVT/VT, pre-excitation (WPW), Brugada, long QT, short QT, HCM/ARVC features, suspected structural/ischemic substrate, exertional palpitations, syncope with palpitations (also run [Syncope](#/tree/syncope)), or family history of sudden cardiac death in a first-degree relative <40-50 y.\n\n**Provocative testing:** exercise stress testing for exertional palpitations/suspected exercise-induced arrhythmia (NOT for Wellens \u2014 that is admitted for angiography).\n\n**Admit for monitoring when:** the palpitations are associated with syncope, a documented dangerous arrhythmia, an abnormal ECG substrate, structural heart disease, or a high-risk clinical picture \u2014 rather than sending the capture home.',
    citation: [1, 2, 4, 8, 13, 19, 20],
    next: 'palp-dispo',
    summary: 'ECG + telemetry + labs (\u00b1 echo). Match ambulatory monitoring to episode frequency: Holter (~22% symptom-rhythm yield) for daily, event/patch or external loop recorder (~56%; 86% in palpitations) for weekly, implantable loop recorder for rare high-risk syncope (external monitoring is only ~17% diagnostic there). Cardiology/EP for documented arrhythmia, pre-excitation, Brugada, long/short QT, HCM/ARVC, exertional palpitations, or syncope. Stress test for exertional (not Wellens).',
  },

  // ============================================================
  // Module 5 — Disposition
  // ============================================================
  {
    id: 'palp-dispo',
    type: 'question',
    module: 6,
    title: 'Disposition',
    body: 'Disposition is driven by risk features and whether a dangerous rhythm/substrate is present. Once you have a diagnosis, follow its consult.',
    options: [
      {
        label: 'Discharge \u2014 benign, resolved, normal ECG, no red flags, reliable',
        description: 'Outpatient monitoring + cardiology if indicated + return precautions',
        next: 'palp-dispo-discharge',
      },
      {
        label: 'Observe \u2014 recurrent SVT/AF controlled, workup pending, borderline risk',
        description: 'ED obs / monitored bed for telemetry + workup',
        next: 'palp-dispo-observe',
        urgency: 'urgent',
      },
      {
        label: 'Admit \u2014 dangerous rhythm/substrate, syncope, structural/ischemic cause',
        description: 'Monitored or ICU admission, per the consult for that diagnosis',
        next: 'palp-dispo-admit',
        urgency: 'critical',
      },
    ],
    citation: [1, 2],
    summary: 'Discharge benign/resolved/normal-ECG low-risk; observe recurrent-but-controlled or pending workup; admit dangerous rhythm/substrate, syncope, or structural/ischemic cause.',
  },
  {
    id: 'palp-dispo-discharge',
    type: 'result',
    module: 6,
    title: 'Discharge — Benign, Resolved Palpitations',
    body: 'Safe discharge criteria: [1,2,8]\n\n1. **Currently asymptomatic** with a **normal 12-lead ECG** (no pre-excitation, Brugada, long or short QT, HCM or ARVC pattern, Wellens, ischemia, or prior MI).\n2. **No red flags** \u2014 no syncope with the episode, not exertional, no family history of sudden cardiac death, no known structural heart disease.\n3. **No dangerous arrhythmia** documented; normal or corrected electrolytes and glucose; no secondary cause needing admission.\n4. **Hemodynamically stable** throughout.\n5. **Reliable follow-up** and an outpatient monitoring plan matched to episode frequency (Holter/event/patch), with cardiology referral if any concern.\n\n**Discharge plan:**\n- Arrange ambulatory monitoring and cardiology follow-up as indicated.\n- Remove reversible triggers: caffeine, stimulants, alcohol, sympathomimetics, decongestants; treat thyroid or electrolyte issues.\n- Teach vagal maneuvers for recurrent documented SVT if applicable.\n\n**Written return precautions:**\n- Palpitations with chest pain, shortness of breath, fainting or near-fainting \u2014 call 911\n- Palpitations that do not stop, occur with exertion, or are associated with a rapid sustained rate\n- Any new weakness, confusion, or collapse\n\n**Do NOT discharge if:** syncope with palpitations (run [Syncope](#/tree/syncope) instead \u2014 and note that palpitations earn no points on the Canadian Syncope Risk Score, so a low score is not clearance), exertional palpitations, abnormal ECG/substrate, documented dangerous arrhythmia, structural or ischemic heart disease, family history of sudden cardiac death in a first-degree relative <40-50 y, or unreliable follow-up. [13,14]',
    recommendation: 'Discharge only if asymptomatic with a normal ECG, no red flags, stable, cause benign/corrected, with ambulatory monitoring matched to frequency, cardiology referral if indicated, trigger avoidance, and clear return precautions. Syncope with the palpitations, exertional symptoms, or a family history of young sudden cardiac death all block discharge.',
    confidence: 'definitive',
    citation: [1, 2, 8, 13, 14],
    next: 'palp-negative',
  },
  {
    id: 'palp-negative',
    type: 'result',
    module: 6,
    title: 'Negative Workup — Observe or Discharge',
    body: '**Discharge when all are true** [1,2,8]\n- Symptoms have resolved.\n- Vital signs and glucose are normal.\n- The 12-lead ECG is normal.\n- No syncope, exertional trigger, chest pain or dyspnea.\n- No known structural heart disease or family history of early sudden death.\n\n**Observe on a monitor**\n- Symptoms recur, tests are pending, or the history is uncertain.\n\n**Admit or call cardiology**\n- Any red flag or abnormal ECG.\n\n**Return precautions**\n- Call emergency services for fainting or near-fainting, chest pain, shortness of breath, confusion, or palpitations that will not stop.\n- Return for episodes during exercise, black stools, fever, or episodes that are longer or more frequent.\n- Do not drive or do hazardous work if you feel faint.\n\n**If a simple cause was found, open its consult**\n- Low or high potassium: [Potassium Disorders](#/tree/potassium)\n- Low magnesium: [Magnesium Disorders](#/tree/magnesium-disorders)\n- Abnormal TSH: [Thyroid Disorders](#/tree/thyroid)\n- Typical faint with a clear trigger: [Syncope Evaluation](#/tree/syncope)\n- Alcohol withdrawal: [Alcohol Withdrawal](#/tree/alcohol-withdrawal)\n- Positive pregnancy test with pain or bleeding: [First Trimester Emergencies](#/tree/first-trimester)\n- Premature beats, caffeine, anxiety and postural tachycardia have no consult yet; first steps are on the [differential](#/node/palp-ddx).\n\n**Follow-up**\n- Primary care or cardiology with an ambulatory monitor matched to frequency: 24-48 hour Holter for daily episodes, a patch or event monitor for weekly episodes. [19,20]\n- Record an ECG during symptoms if possible.\n- Review caffeine, stimulants, decongestants and alcohol.\n- Follow up any pending thyroid or blood tests.',
    recommendation: 'Discharge if symptoms have resolved, vital signs, glucose and 12-lead ECG are normal, and there are no red flags. Observe on a monitor if symptoms recur, tests are pending, or the history is uncertain. Admit or call cardiology for any red flag or abnormal ECG.',
    confidence: 'recommended',
    citation: [1, 2, 8, 19, 20],
  },
  {
    id: 'palp-dispo-observe',
    type: 'result',
    module: 6,
    title: 'Observe — Recurrent/Controlled or Pending Workup',
    body: 'ED observation / monitored bed appropriate when: [1,2,5,6]\n\n- Recurrent SVT or AF that has been controlled/converted but warrants a period of telemetry\n- Rate-controlled AF needing observation of response and anticoagulation decision-making\n- Borderline-risk history (some concerning features) while labs/echo/monitoring are completed\n- A secondary cause being treated (e.g., electrolyte correction, thyroid workup) that needs a few hours of monitoring\n\n**Observation protocol:**\n- Continuous telemetry; capture any recurrence with a 12-lead\n- Complete labs (electrolytes, TSH, troponin if indicated) and expedite echo if needed\n- Cardiology input for rhythm-control/anticoagulation and follow-up\n- **Escalate to admission** for any dangerous rhythm, syncope, hemodynamic change, or a newly identified high-risk substrate\n\n**Discharge from observation** once the rhythm is stable/controlled, the workup is reassuring or safely deferred to arranged outpatient follow-up, and a monitoring/cardiology plan is in place.',
    recommendation: 'Observe with telemetry for controlled recurrent SVT/AF or pending workup; complete labs/echo and get cardiology input. Escalate to admission for any dangerous rhythm, syncope, or high-risk substrate.',
    confidence: 'recommended',
    citation: [1, 2, 5, 6],
  },
  {
    id: 'palp-dispo-admit',
    type: 'result',
    module: 6,
    title: 'Admit',
    body: 'Monitored / ICU admission for: [1,2,4,7,10,11]\n\n- **Documented dangerous arrhythmia** \u2014 VT ([Ventricular Tachycardia](#/tree/ventricular-tachycardia)), pre-excited AF, torsades ([Torsades de Pointes](#/tree/torsades-de-pointes)) \u2014 continuous monitoring, EP involvement.\n- **Malignant substrate** newly identified \u2014 [Wellens Syndrome](#/tree/wellens-syndrome) (urgent angiography), [Brugada Syndrome](#/tree/brugada-syndrome), symptomatic long QT/WPW per cardiology.\n- **Palpitations with syncope** \u2014 high risk for a serious arrhythmia; admit for monitoring and workup. Run [Syncope](#/tree/syncope) and document the **Canadian Syncope Risk Score**; note that palpitations are *not* one of its scored variables, so a low score does not license discharge of a palpitation-then-collapse story. [13,14,15]\n- **Structural or ischemic cause** \u2014 ACS ([STEMI](#/tree/stemi), [NSTEMI/NSTE-ACS](#/tree/nstemi)), significant cardiomyopathy, reduced EF.\n- **Secondary cause requiring admission** \u2014 thyroid storm ([Thyroid Emergencies](#/tree/thyroid)), significant PE ([PE Treatment](#/tree/pe-treatment)), symptomatic anemia/hemorrhage.\n- **Hemodynamic instability** or recurrent arrhythmia not controlled in the ED.\n\n**Service selection:**\n- **Cardiology / EP** for documented arrhythmia, pre-excitation, channelopathy, ablation candidates.\n- **ICU / monitored bed** for unstable or malignant arrhythmias, torsades, or post-cardioversion instability.\n- **Medicine** co-management for secondary systemic causes.\n\n**Handoff content:** the captured rhythm (with strips/12-leads), stability, treatments given (drugs, cardioversion energy, magnesium), electrolytes and correction, ECG substrate (delta wave, QT, Brugada, Wellens), suspected trigger/secondary cause, and the monitoring/EP plan.',
    recommendation: 'Admit documented dangerous arrhythmia, malignant substrate, palpitations with syncope, structural/ischemic cause, or a secondary cause requiring inpatient care. Cardiology/EP for rhythm substrate; ICU for instability/torsades.',
    confidence: 'recommended',
    citation: [1, 2, 4, 7, 10, 11, 13, 14, 15],
    safetyLevel: 'warning',
  },
];

export const PALPITATIONS_HUB_CRITICAL_ACTIONS = [
  { text: 'Get a 12-lead ECG while symptomatic and sort stable vs unstable first \u2014 unstable + tachyarrhythmia = synchronized cardioversion NOW.', nodeId: 'palp-start' },
  { text: 'Confirm the arrhythmia (not compensatory sinus tach) is causing instability before cardioverting; defibrillate if pulseless/polymorphic. The 2025 AHA guideline no longer publishes a fixed joule ladder \u2014 use your device\u2019s recommended energy, or maximum if unknown; \u2265200 J biphasic for AF.', nodeId: 'palp-exc-unstable' },
  { text: 'Regular wide-complex tachycardia = VT until proven otherwise \u2014 procainamide 20-50 mg/min (preferred, PROCAMIO) or amiodarone 150 mg over 10 min, or cardioversion; NEVER AV-nodal blockers. A negative Brugada/Vereckei algorithm does not exclude VT (emergency physician sensitivity only 79-83%).', nodeId: 'palp-exc-wct' },
  { text: 'Pre-excited AF (wide, irregular, very fast) \u2192 procainamide or cardioversion, NEVER adenosine/CCB/beta-blocker/digoxin/amiodarone. The \u201c48-hour safe window\u201d is obsolete: unanticoagulated DCCV without TEE is Class 2b and only at CHA2DS2-VASc 0-1 with <12 h of symptoms (2024 ESC uses 24 h).', nodeId: 'palp-exc-af' },
  { text: 'Regular narrow SVT \u2192 modified Valsalva (43% vs 17%, NNT \u22484) then adenosine 6\u219212 mg rapid IV push; confirm regular + narrow first. Reduce the first dose to 3 mg with a central line, a transplanted (denervated) heart, dipyridamole, or carbamazepine; avoid in severe bronchospasm \u2014 use diltiazem or verapamil instead.', nodeId: 'palp-exc-svt' },
  { text: 'Polymorphic VT / long QT = torsades \u2192 act at QTc >500 ms or a \u226560 ms rise from baseline: IV magnesium 2 g then an infusion (even if level normal), correct K to >4.5 and Ca, stop QT drugs, raise the rate to 90-110 bpm (pacing or isoproterenol 1-10 mcg/min); defibrillate if pulseless.', nodeId: 'palp-exc-torsades' },
  { text: 'Read the resting ECG for WPW (avoid nodal blockers and amiodarone in AF), Brugada, Wellens (admit, no stress test), long QT, short QT, HCM, and ARVC \u2014 and remember CPVT and some LQTS genotypes have a normal resting ECG, so an exertional history still earns a referral.', nodeId: 'palp-exc-substrate' },
  { text: 'Do NOT cardiovert a compensatory sinus tachycardia \u2014 treat the cause (ACS, PE, thyroid, sepsis, anemia, hypoglycemia). Anxiety is a diagnosis of exclusion.', nodeId: 'palp-exc-secondary' },
  { text: 'First steps: 12-lead + continuous monitoring + labs (K/Mg/Ca, glucose, CBC, TSH, troponin if indicated). Red flags = syncope (run the Syncope pathway + Canadian Syncope Risk Score), exertional palpitations, family SCD in a first-degree relative <40-50 y, structural disease, abnormal ECG.', nodeId: 'palp-rescue' },
  { text: 'Match ambulatory monitoring to episode frequency \u2014 a 24-h Holter yields symptom-rhythm correlation only ~22% of the time vs ~56% for a loop recorder (86% when the complaint is palpitations, but only 17% when it is syncope). Holter for daily, patch/event for weekly, implantable loop recorder for rare high-risk syncope; cardiology/EP for documented arrhythmia or dangerous substrate.', nodeId: 'palp-monitor' },
  { text: 'Discharge only if asymptomatic with a normal ECG, no red flags, stable, with monitoring and follow-up arranged.', nodeId: 'palp-dispo-discharge' },
  { text: 'Admit documented dangerous arrhythmia, malignant substrate, palpitations with syncope, or structural/ischemic cause \u2014 monitored/ICU with cardiology/EP.', nodeId: 'palp-dispo-admit' },
];

export const PALPITATIONS_HUB_CITATIONS: Citation[] = [
  { num: 1, text: 'Raviele A, Giada F, Bergfeldt L, et al. Management of patients with palpitations: a position paper from the European Heart Rhythm Association. Europace. 2011;13(7):920-934. PMID: 21697315. doi:10.1093/europace/eur130 (Verified 2026-07-29 as the current EHRA position paper on palpitations; not superseded.)' },
  { num: 2, text: 'Wexler RK, Pleister A, Raman SV. Palpitations: Evaluation in the Primary Care Setting. Am Fam Physician. 2017;96(12):784-789. PMID: 29431371. NOTE: narrative review, not a society guideline \u2014 used for the general evaluation framework only. Every arrhythmia-specific and disposition recommendation in this consult is independently supported by the society guidelines cited below.' },
  { num: 3, text: 'Wigginton JG, Agarwal S, Bartos JA, et al. Part 9: Adult Advanced Life Support: 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16_suppl_2):S538-S577. PMID: 41122884. doi:10.1161/CIR.0000000000001376 (Supersedes Panchal AR et al. Part 3: Adult Basic and Advanced Life Support. Circulation. 2020;142(16 Suppl 2):S366-S468.)' },
  { num: 4, text: 'Al-Khatib SM, Stevenson WG, Ackerman MJ, et al. 2017 AHA/ACC/HRS Guideline for Management of Patients With Ventricular Arrhythmias and the Prevention of Sudden Cardiac Death. Circulation. 2018;138(13):e272-e391. PMID: 29084731. doi:10.1161/CIR.0000000000000549 (Verified 2026-07-29 as the current US ventricular-arrhythmia guideline; see ref 10 for the 2022 ESC counterpart.)' },
  { num: 5, text: 'Joglar JA, Chung MK, Armbruster AL, et al. 2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2024;149(1):e1-e156. PMID: 38033089. doi:10.1161/CIR.0000000000001193 (Supersedes January CT et al. 2019 AHA/ACC/HRS Focused Update. Circulation. 2019;140(2):e125-e151.)' },
  { num: 6, text: 'Page RL, Joglar JA, Caldwell MA, et al. 2015 ACC/AHA/HRS Guideline for the Management of Adult Patients With Supraventricular Tachycardia. Circulation. 2016;133(14):e506-e574. PMID: 26399663. doi:10.1161/CIR.0000000000000311 (Verified 2026-07-29 as the current US SVT guideline; see ref 12 for the 2019 ESC counterpart.)' },
  { num: 7, text: 'Drew BJ, Ackerman MJ, Funk M, et al. Prevention of torsade de pointes in hospital settings: a scientific statement from the American Heart Association and the American College of Cardiology Foundation. Circulation. 2010;121(8):1047-1060. PMID: 20142454. doi:10.1161/CIRCULATIONAHA.109.192704 (Verified 2026-07-29 as the operative AHA/ACCF statement on torsade prevention; not superseded.)' },
  { num: 8, text: 'Gauer RL, Thomas MF, McNutt RA. Palpitations: Evaluation, Management, and Wearable Smart Devices. Am Fam Physician. 2024;110(3):259-269. PMID: 39283849. (Supersedes Abbott AV. Diagnostic approach to palpitations. Am Fam Physician. 2005;71(4):743-750. PMID: 15742913.)' },
  { num: 9, text: 'Appelboam A, Reuben A, Mann C, et al. Postural modification to the standard Valsalva manoeuvre for emergency treatment of supraventricular tachycardias (REVERT): a randomised controlled trial. Lancet. 2015;386(10005):1747-1753. PMID: 26314489. doi:10.1016/S0140-6736(15)61485-4 (Randomised trial basis for the modified Valsalva with leg raise.)' },
  { num: 10, text: 'Zeppenfeld K, Tfelt-Hansen J, de Riva M, et al. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. Eur Heart J. 2022;43(40):3997-4126. PMID: 36017572. doi:10.1093/eurheartj/ehac262 (Basis for the wide-complex tachycardia and Brugada/long-QT substrate recommendations.)' },
  { num: 11, text: 'de Zwaan C, B\u00E4r FW, Wellens HJ. Characteristic electrocardiographic pattern indicating a critical stenosis high in left anterior descending coronary artery in patients admitted because of impending myocardial infarction. Am Heart J. 1982;103(4 Pt 2):730-736. PMID: 6121481. (Original description of the Wellens ECG pattern.)' },
  { num: 12, text: 'Brugada J, Katritsis DG, Arbelo E, et al. 2019 ESC Guidelines for the management of patients with supraventricular tachycardia. Eur Heart J. 2020;41(5):655-720. PMID: 31504425. doi:10.1093/eurheartj/ehz467' },
  { num: 13, text: 'Shen WK, Sheldon RS, Benditt DG, et al. 2017 ACC/AHA/HRS Guideline for the Evaluation and Management of Patients With Syncope. J Am Coll Cardiol. 2017;70(5):e39-e110. PMID: 28286221. doi:10.1016/j.jacc.2017.03.003 (Verified 2026-07-30 as the current US syncope guideline; not superseded. Basis for routing palpitations-with-syncope to the syncope pathway and for frequency-matched ambulatory monitoring.)' },
  { num: 14, text: 'Thiruganasambandamoorthy V, Sivilotti MLA, Le Sage N, et al. Multicenter Emergency Department Validation of the Canadian Syncope Risk Score. JAMA Intern Med. 2020;180(5):737-744. PMID: 32202605. doi:10.1001/jamainternmed.2020.0288 (Prospective validation in 3819 patients across 9 Canadian EDs; AUC 0.91, calibration slope 1.0. Source of the risk-category outcome rates quoted in this consult.)' },
  { num: 15, text: 'Thiruganasambandamoorthy V, Kwong K, Wells GA, et al. Development of the Canadian Syncope Risk Score to predict serious adverse events after emergency department assessment of syncope. CMAJ. 2016;188(12):E289-E298. PMID: 27378464. doi:10.1503/cmaj.151469 (Derivation cohort, 4030 patients; source of the nine scored predictors listed in this consult.)' },
  { num: 16, text: 'Van Gelder IC, Rienstra M, Bunting KV, et al. 2024 ESC Guidelines for the management of atrial fibrillation developed in collaboration with the European Association for Cardio-Thoracic Surgery (EACTS). Eur Heart J. 2024;45(36):3314-3414. PMID: 39210723. doi:10.1093/eurheartj/ehae176 (Independently narrowed the no-anticoagulation cardioversion window from 48 h to 24 h; cited alongside ref 5.)' },
  { num: 17, text: 'Ortiz M, Mart\u00EDn A, Arribas F, et al. Randomized comparison of intravenous procainamide vs. intravenous amiodarone for the acute treatment of tolerated wide QRS tachycardia: the PROCAMIO study. Eur Heart J. 2017;38(17):1329-1335. PMID: 27354046. doi:10.1093/eurheartj/ehw230 (Procainamide 67% vs amiodarone 38% tachycardia termination at 40 min; major adverse cardiac events 9% vs 41%.)' },
  { num: 18, text: 'Isenhour JL, Craig S, Gibbs M, et al. Wide-complex tachycardia: continued evaluation of diagnostic criteria. Acad Emerg Med. 2000;7(7):769-773. PMID: 10917326. doi:10.1111/j.1553-2712.2000.tb02266.x (Real-world performance of the Brugada criteria: emergency physicians 79-83% sensitivity and 43-70% specificity, far below the originally reported 98.7%/96.5% \u2014 the basis for the \u201cdo not let an algorithm talk you out of VT\u201d caution.)' },
  { num: 19, text: 'Sivakumaran S, Krahn AD, Klein GJ, et al. A prospective randomized comparison of loop recorders versus Holter monitors in patients with syncope or presyncope. Am J Med. 2003;115(1):1-5. PMID: 12867227. doi:10.1016/s0002-9343(03)00233-x (Symptom-rhythm correlation 56% with loop recorder vs 22% with Holter; 23% of patients with a symptomatic recurrence failed to activate the recorder.)' },
  { num: 20, text: 'Locati ET, Vecchi AM, Vargiu S, et al. Role of extended external loop recorders for the diagnosis of unexplained syncope, pre-syncope, and sustained palpitations. Europace. 2014;16(6):914-922. PMID: 24158255. doi:10.1093/europace/eut337 (Conclusive diagnosis in 86% of patients monitored for palpitations vs only 17% of those monitored for syncope \u2014 the basis for matching device choice to episode frequency.)' },
  { num: 21, text: 'Chang M, Wrenn K. Adenosine dose should be less when administered through a central line. J Emerg Med. 2002;22(2):195-198. PMID: 11858927. doi:10.1016/s0736-4679(01)00479-0 (Primary source for the central-line dose reduction to 3 mg. The 2015 ACC/AHA/HRS SVT guideline addresses prolonged adenosine effect in denervated transplanted hearts and on carbamazepine/dipyridamole, but the central-line-specific reduction comes from this report and the ACLS drug tables, not from ref 6 \u2014 cited separately to avoid mis-attribution.)' },
  { num: 22, text: 'Ellenbogen KA, Thames MD, DiMarco JP, et al. Electrophysiological effects of adenosine in the transplanted human heart. Evidence of supersensitivity. Circulation. 1990;81(3):821-828. PMID: 2306833. doi:10.1161/01.cir.81.3.821 (Source of the supersensitivity magnitude: donor sinus-node response increased threefold to fourfold versus the recipient atrium and threefold to sixfold versus controls, with threefold to fivefold greater PR prolongation versus controls \u2014 the physiologic basis for reducing the first adenosine dose in a transplanted heart.)' },
  { num: 23, text: 'US national emergency department (NHAMCS) analysis of visits for palpitations, 2001-2010. https://pmc.ncbi.nlm.nih.gov/articles/PMC4011931/' },
  { num: 24, text: 'Evaluation and outcomes of patients with palpitations. https://pubmed.ncbi.nlm.nih.gov/8629647/' },
  { num: 25, text: 'Useful clinical criteria for the diagnosis of ventricular tachycardia. https://pubmed.ncbi.nlm.nih.gov/3337132/' },
  { num: 26, text: 'A new approach to the differential diagnosis of a regular tachycardia with a wide QRS complex. https://pubmed.ncbi.nlm.nih.gov/2022022/' },
  { num: 27, text: '2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. https://pmc.ncbi.nlm.nih.gov/articles/PMC11095842/' },
  { num: 28, text: 'Prevention of Torsade de Pointes in Hospital Settings: A Scientific Statement from the American Heart Association and the American College of Cardiology Foundation. https://pmc.ncbi.nlm.nih.gov/articles/PMC3057430/' },
  { num: 29, text: 'Sex Differences in Symptom Presentation and Perception Among Young Patients with MI: The VIRGO Study. https://pmc.ncbi.nlm.nih.gov/articles/PMC5822747/' },
  { num: 30, text: 'Clinical characteristics of patients with acute pulmonary embolism: data from PIOPED II. https://pubmed.ncbi.nlm.nih.gov/17904458/' },
  { num: 31, text: 'Clinical characteristics, management, and outcomes of patients diagnosed with acute pulmonary embolism in the emergency department: initial report of EMPEROR. https://pubmed.ncbi.nlm.nih.gov/21292129/' },
  { num: 32, text: 'Diagnosis of Pulmonary Embolism with d-Dimer Adjusted to Clinical Probability. https://pubmed.ncbi.nlm.nih.gov/31774957/' },
  { num: 33, text: 'Patient experiences with hypertrophic cardiomyopathy: a conceptual model of symptoms and impacts on quality of life. https://pmc.ncbi.nlm.nih.gov/articles/PMC7708573/' },
  { num: 34, text: 'Transthoracic echocardiography of hypertrophic cardiomyopathy in adults: a practical guideline from the British Society of Echocardiography (PubMed record). https://pubmed.ncbi.nlm.nih.gov/33667195/' },
  { num: 35, text: 'Long-term prognosis of patients diagnosed with Brugada syndrome: Results from the FINGER Brugada Syndrome Registry. https://pubmed.ncbi.nlm.nih.gov/20100972/' },
  { num: 36, text: 'JCS/JHRS 2022 Guideline on Diagnosis and Risk Assessment of Arrhythmia. https://www.jstage.jst.go.jp/article/circj/88/9/88_CJ-22-0827/_html/-char/en' },
  { num: 37, text: 'Characterisation of patients referred to a tertiary-level inherited cardiac condition clinic with suspected arrhythmogenic right ventricular cardiomyopathy (ARVC). https://pmc.ncbi.nlm.nih.gov/articles/PMC9837886/' },
  { num: 38, text: 'Diagnostic criteria, clinical features, and incidence of thyroid storm based on nationwide surveys. https://pubmed.ncbi.nlm.nih.gov/22690898/' },
  { num: 39, text: 'Partitioning the symptoms of hypoglycaemia using multi-sample confirmatory factor analysis. https://pubmed.ncbi.nlm.nih.gov/8405746/' },
  { num: 40, text: 'Hypoglycemia and Diabetes: A Report of a Workgroup of the American Diabetes Association and The Endocrine Society. https://pmc.ncbi.nlm.nih.gov/articles/PMC3631867/' },
  { num: 41, text: 'Diabetes Canada Clinical Practice Guidelines, Chapter 14: Hypoglycemia in Adults, 2023 Update. https://www.diabetes.ca/chapter-14-2023-update' },
  { num: 42, text: 'A risk score to predict need for treatment for upper-gastrointestinal haemorrhage. https://pubmed.ncbi.nlm.nih.gov/11073021/' },
  { num: 43, text: 'Postural modification to the standard Valsalva manoeuvre for emergency treatment of supraventricular tachycardias (REVERT): a randomised controlled trial. https://pubmed.ncbi.nlm.nih.gov/26314489/' },
  { num: 44, text: 'Pheochromocytoma and paraganglioma: an endocrine society clinical practice guideline. https://pubmed.ncbi.nlm.nih.gov/24893135/' },
  { num: 45, text: 'Postural orthostatic tachycardia syndrome (POTS): State of the science and clinical care from a 2019 National Institutes of Health Expert Consensus Meeting - Part 1. https://pmc.ncbi.nlm.nih.gov/articles/PMC8455420/' },
  { num: 46, text: 'Bradycardia in Older Patients in a Single-Center Emergency Department: Incidence, Characteristics and Outcomes. https://pmc.ncbi.nlm.nih.gov/articles/PMC9021000/' },
  { num: 47, text: 'Evidence supporting a new rate threshold for multifocal atrial tachycardia. https://pubmed.ncbi.nlm.nih.gov/16405199/' },
  { num: 48, text: 'III SBC Guidelines on the Analysis and Issuance of Electrocardiographic Reports - Executive Summary. https://pmc.ncbi.nlm.nih.gov/articles/PMC5137383/' },
  { num: 49, text: 'Should We Check It? Assessing Interrogation of Cardiac Implantable Electronic Devices in the Emergency Department-The CHECK-ED Study: Implications for Service Planning and Care Delivery. https://pubmed.ncbi.nlm.nih.gov/35461785/' },
  { num: 50, text: 'Safety and efficiency of emergency department interrogation of cardiac devices. https://pmc.ncbi.nlm.nih.gov/articles/PMC5292301/' },
  { num: 51, text: 'Does this dyspneic patient in the emergency department have congestive heart failure? https://pubmed.ncbi.nlm.nih.gov/16234501/' },
  { num: 52, text: 'Diagnosing Acute Heart Failure in the Emergency Department: A Systematic Review and Meta-analysis. https://pubmed.ncbi.nlm.nih.gov/26910112/' },
  { num: 53, text: 'Peripartum cardiomyopathy: Euro Observational Research Program. https://pmc.ncbi.nlm.nih.gov/articles/PMC4160455/' },
  { num: 54, text: 'Pathophysiology, diagnosis and management of peripartum cardiomyopathy: a position statement from the Heart Failure Association of the European Society of Cardiology Study Group on peripartum cardiomyopathy. https://pubmed.ncbi.nlm.nih.gov/31243866/' },
  { num: 55, text: 'Long-Term Follow-Up of Patients With Short QT Syndrome: Clinical Profile and Outcome. https://pmc.ncbi.nlm.nih.gov/articles/PMC6405569/' },
  { num: 56, text: 'Bedside Physical Examination for the Diagnosis of Aortic Stenosis: A Systematic Review and Meta-analysis. https://pmc.ncbi.nlm.nih.gov/articles/PMC10290951/' },
  { num: 57, text: 'Clinical, Echocardiographic Characteristics and Management Practices in Patients with Rheumatic Valvular Heart Disease. https://pmc.ncbi.nlm.nih.gov/articles/PMC7548315/' },
  { num: 58, text: 'Clinical and electrophysiological evaluation of pediatric Wolff-Parkinson-White patients. https://pmc.ncbi.nlm.nih.gov/articles/PMC5779142/' },
  { num: 59, text: 'Intermittent Ventricular Pre-Excitation: Clinical Features and Electrophysiological Properties. https://pmc.ncbi.nlm.nih.gov/articles/PMC12614145/' },
  { num: 60, text: 'JCS 2023 Guideline on the Diagnosis and Treatment of Myocarditis. https://www.jstage.jst.go.jp/article/circj/87/5/87_CJ-22-0696/_html/-char/en' },
  { num: 61, text: 'Is acute idiopathic pericarditis associated with recent upper respiratory tract infection or gastroenteritis? A case-control study. https://pmc.ncbi.nlm.nih.gov/articles/PMC4663417/' },
  { num: 62, text: 'Characteristics of Wellens\u2019 Syndrome in the Current PCI Era: A Single-Center Retrospective Study. https://pmc.ncbi.nlm.nih.gov/articles/PMC10065856/' },
  { num: 63, text: 'Characteristic electrocardiographic pattern indicating a critical stenosis high in left anterior descending coronary artery in patients admitted because of impending myocardial infarction. https://pubmed.ncbi.nlm.nih.gov/6121481/' },
  { num: 64, text: 'Assesment of the patients presenting with severe anemia to the emergency internal medicine clinic. https://pmc.ncbi.nlm.nih.gov/articles/PMC5175068/' },
  { num: 65, text: 'Biochemical, Metabolic, and Cardiovascular Factors Associated With Anemia Severity and Hemoglobin Recovery in Women With Heavy Menstrual Bleeding: A Prospective Cohort Study. https://pmc.ncbi.nlm.nih.gov/articles/PMC13834116/' },
  { num: 66, text: 'American Society of Hematology 2026 guidelines for diagnosis of iron deficiency. https://pmc.ncbi.nlm.nih.gov/articles/PMC13743953/' },
  { num: 67, text: 'The rational clinical examination. Is this patient hypovolemic? https://pubmed.ncbi.nlm.nih.gov/10086438/' },
  { num: 68, text: 'Acute gastroenteritis-related acute kidney injury in a tertiary care center. https://pmc.ncbi.nlm.nih.gov/articles/PMC10082947/' },
  { num: 69, text: 'Impact of proton pump inhibitor use on magnesium homoeostasis: a cross-sectional study in a tertiary emergency department. https://pubmed.ncbi.nlm.nih.gov/24898571/' },
  { num: 70, text: 'Incidence of Dysmagnesemia among Medically Hospitalized Patients and Associated Clinical Characteristics: A Prospective Cohort Study. https://pmc.ncbi.nlm.nih.gov/articles/PMC10567362/' },
  { num: 71, text: 'Severe hypokalemia in the emergency department: A retrospective, single-center study. https://pmc.ncbi.nlm.nih.gov/articles/PMC9059213/' },
  { num: 72, text: 'Clinical and electrocardiogram presentations of patients with high serum potassium concentrations within emergency settings: a prospective study. https://pmc.ncbi.nlm.nih.gov/articles/PMC9137132/' },
  { num: 73, text: 'Presenting Symptoms in Sepsis: Is the Mnemonic "SEPSIS" Useful? https://pmc.ncbi.nlm.nih.gov/articles/PMC7354908/' },
  { num: 74, text: 'Surviving sepsis campaign: international guidelines for management of sepsis and septic shock 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/' },
  { num: 75, text: 'Relationship of Biochemical and Hematological Markers With Alcohol Withdrawal Severity. https://pmc.ncbi.nlm.nih.gov/articles/PMC11574745/' },
  { num: 76, text: 'Clinical Characteristics and Treatment Outcomes of Alcohol Withdrawal Syndrome in Adolescents and Young Adults. https://pmc.ncbi.nlm.nih.gov/articles/PMC12166939/' },
  { num: 77, text: 'Clinical Practice Guidelines for Assessment and Management of Patients with Substance Intoxication Presenting to the Emergency Department. https://pmc.ncbi.nlm.nih.gov/articles/PMC10096213/' },
  { num: 78, text: 'Indian Society of Critical Care Medicine Position Statement: Approach to a Patient with Poisoning in the Emergency Room and Intensive Care Unit. https://pmc.ncbi.nlm.nih.gov/articles/PMC11369925/' },
  { num: 79, text: 'Evolving trends of pharmaceutical poisonings associated with QRS prolongation. https://pmc.ncbi.nlm.nih.gov/articles/PMC11421585/' },
  { num: 80, text: 'A Retrospective Study on the Epidemiological and Clinical Features of Emergency Patients with Large or Massive Consumption of Caffeinated Supplements or Energy Drinks in Japan. https://pmc.ncbi.nlm.nih.gov/articles/PMC6120846/' },
  { num: 81, text: 'S2k guideline diagnosis and treatment of carbon monoxide poisoning. https://pmc.ncbi.nlm.nih.gov/articles/PMC8607608/' },
  { num: 82, text: 'Retrospective evaluation of patients with elevated digoxin levels at an emergency department. https://pmc.ncbi.nlm.nih.gov/articles/PMC4882205/' },
  { num: 83, text: 'Digoxin Toxicity Among Cardiac Patients at Ariana Hospital, Kabul: A Prospective Observational Study. https://pmc.ncbi.nlm.nih.gov/articles/PMC13840728/' },
  { num: 84, text: 'Interobserver agreement between emergency clinicians and nurses for Clinical Opiate Withdrawal Scale. https://pmc.ncbi.nlm.nih.gov/articles/PMC8212561/' },
  { num: 85, text: 'American Society of Addiction Medicine (ASAM) National Practice Guideline for the Use of Medications in the Treatment of Addiction Involving Opioid Use. https://pmc.ncbi.nlm.nih.gov/articles/PMC4605275/' },
  { num: 86, text: 'The Hunter Serotonin Toxicity Criteria: simple and accurate diagnostic decision rules for serotonin toxicity. https://pubmed.ncbi.nlm.nih.gov/12925718/' },
  { num: 87, text: 'Risk Factors and Clinical Correlates of Pediatric Serotonin Syndrome in Hospitalized Suicide Attempters. https://pmc.ncbi.nlm.nih.gov/articles/PMC10258115/' },
  { num: 88, text: 'The ASAM/AAAP Clinical Practice Guideline on the Management of Stimulant Use Disorder. https://pmc.ncbi.nlm.nih.gov/articles/PMC11105801/' },
  { num: 89, text: 'Extracorporeal Treatment for Tricyclic Antidepressant Poisoning: Recommendations from the EXTRIP Workgroup. https://pmc.ncbi.nlm.nih.gov/articles/PMC4282541/' },
  { num: 90, text: '2015 Heart Rhythm Society Expert Consensus Statement on the Diagnosis and Treatment of Postural Tachycardia Syndrome, Inappropriate Sinus Tachycardia, and Vasovagal Syncope. https://pmc.ncbi.nlm.nih.gov/articles/PMC5267948/' },
  { num: 91, text: 'Clinical Practice Guidelines for Assessment and Management of Anxiety and Panic Disorders in Emergency Setting. https://pmc.ncbi.nlm.nih.gov/articles/PMC10096212/' },
  { num: 92, text: 'Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/' },
  { num: 93, text: '2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation. https://pmc.ncbi.nlm.nih.gov/articles/PMC11095842/' },
  { num: 94, text: 'Isenhour JL et al. Wide-complex tachycardia: continued evaluation of diagnostic criteria. Acad Emerg Med 2000 (PMID 10917326). https://pubmed.ncbi.nlm.nih.gov/10917326/' },
  { num: 95, text: 'Thiruganasambandamoorthy V et al. Development of the Canadian Syncope Risk Score. CMAJ 2016 (PMID 27378464). https://pubmed.ncbi.nlm.nih.gov/27378464/' },
  { num: 96, text: 'Pregnancy-Adapted YEARS Algorithm for Diagnosis of Suspected Pulmonary Embolism. https://pubmed.ncbi.nlm.nih.gov/30893534/' },
  { num: 97, text: 'Ectopic Pregnancy: Diagnosis and Management. https://pubmed.ncbi.nlm.nih.gov/32412215/' },
  { num: 98, text: 'World allergy organization anaphylaxis guidance 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7607509/' },
  { num: 99, text: 'A Literature Review of the Use of Sodium Bicarbonate for the Treatment of QRS Widening. https://pmc.ncbi.nlm.nih.gov/articles/PMC4781799/' },
  { num: 100, text: 'Clinical Performance of Existing Diagnostic Criteria for Pneumonia in Older Emergency Patients: A Prospective Cohort Study. https://pmc.ncbi.nlm.nih.gov/articles/PMC11572722/' },
  { num: 101, text: 'Does this patient with a pericardial effusion have cardiac tamponade? https://pubmed.ncbi.nlm.nih.gov/17456823/' },
  { num: 102, text: 'Hyperglycaemic crises in adults with diabetes: a consensus report. https://pmc.ncbi.nlm.nih.gov/articles/PMC11343900/' },
];

export const PALPITATIONS_HUB_NODE_COUNT = PALPITATIONS_HUB_NODES.length;
export const PALPITATIONS_HUB_MODULE_LABELS = [
  'Sick Check',
  'Ask & Differential',
  'Diagnosis List',
  'Treat & Reassess',
  'Imaging & Monitoring',
  'Disposition',
];
