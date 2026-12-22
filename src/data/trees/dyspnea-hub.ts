// MedKitt - Shortness of Breath / Dyspnea Hub
// Rule-in / rule-out engine. Each differential walks its validated decision
// instrument to an explicit verdict. Scoring tools live in the bottom toolbar.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const DYSPNEA_HUB_CRITICAL_ACTIONS = [
  { text: 'Work of breathing and mental status outrank pulse ox alone', nodeId: 'dysp-start' },
  { text: 'In LOW pretest probability, PERC-negative rules out PE with no D-dimer', nodeId: 'dysp-pe-perc' },
  { text: 'HIGH pretest probability PE goes straight to CTPA - D-dimer cannot rule it out', nodeId: 'dysp-pe-highprob' },
  { text: 'Tension pneumothorax is decompressed clinically before imaging', nodeId: 'dysp-ptx-verdict' },
  { text: 'Titrate oxygen DOWN once the patient is safe - liberal oxygen raises mortality (IOTA, RR 1.21); 88-92% in CO2 retainers, 94-98% otherwise', nodeId: 'dysp-start' },
  { text: 'D-dimer units: 500 ng/mL FEU = 250 ng/mL DDU. Age-adjusted is age x 10 FEU or age x 5 DDU - applying an FEU cutoff to a DDU result doubles your threshold', nodeId: 'dysp-pe-ddimer' },
  { text: 'NT-proBNP rule-in is age-stratified: >450 if <50y, >900 if 50-75y, >1800 if >75y; <300 rules out at any age', nodeId: 'dysp-scape-entry' },
  { text: 'Intermediate-risk-or-worse PE: deep sedation and intubation are a Class 3 HARM recommendation (2026 AHA/ACC) - support with NIV/vasopressors instead when possible', nodeId: 'dysp-pe-ctpa' },
  { text: 'Asymptomatic/minimally symptomatic primary spontaneous pneumothorax is managed conservatively REGARDLESS of size (BTS 2023, ERS/EACTS/ESTS 2024) - 2 cm is a safety marker, not an indication', nodeId: 'dysp-ptx-verdict' },
  { text: 'Anaphylaxis: epinephrine 0.3-0.5 mg of the 1 mg/mL concentration IM anterolateral thigh (peds 0.01 mg/kg, max 0.5 mg). Do not grab the 0.1 mg/mL cardiac syringe', nodeId: 'dysp-anaphylaxis-verdict' },
  { text: 'qSOFA is a deterioration flag, not a sepsis screen - Surviving Sepsis makes a STRONG recommendation against qSOFA as a single screening tool', nodeId: 'dysp-pna-verdict' },
];

export const DYSPNEA_HUB_NODES: DecisionNode[] = [
  // ---------------------------------------------------------------------
  // MODULE 1 - SICK CHECK
  // ---------------------------------------------------------------------
  {
    id: 'dysp-start',
    type: 'info',
    module: 1,
    title: 'Shortness of Breath Hub - Sick Check First',
    body: '[Hub Steps Summary](#/info/dysp-steps) | [Hub Stop / Pitfalls](#/info/dysp-stop)\n\n**\u26A0\uFE0F 5 DO NOT MISS:**\n1. **Tension pneumothorax** \u2014 unilateral absent breath sounds + shock \u2192 decompress before imaging.\n2. **Pulmonary embolism** \u2014 hypoxia, RV strain, clear lungs, VTE risk factors.\n3. **Acute pulmonary edema / SCAPE** \u2014 crackles, hypoxia, hypertension \u2192 NIV + nitrates early.\n4. **Anaphylaxis / airway angioedema** \u2014 stridor, urticaria, exposure \u2192 IM epinephrine now.\n5. **Toxic/metabolic dyspnea (CO, methemoglobin, DKA, salicylate)** \u2014 co-oximetry, ABG, gaps.\n\n**First 60 seconds:**\n- Can they speak? Single words, tripod, diaphoresis, exhaustion, agitation, cyanosis?\n- Work of breathing: accessory muscles, paradoxical breathing, silent chest.\n- SpO2 is not enough: check waveform, consider CO/methemoglobin, watch ventilation.\n- Monitor, IV, ECG, CXR when stable, POCUS early when the diagnosis is unclear.\n- Position upright. Oxygen target usually 94-98%; 88-92% if known CO2 retainer or hypercapnic risk.\n- If impending failure: call airway help early, prepare NIV vs intubation while treating the cause.\n\n**Why the ceiling matters \u2014 oxygen is a drug with an upper bound.** The IOTA systematic review and meta-analysis (25 RCTs, 16,037 acutely ill adults) found liberal oxygen increased in-hospital mortality (RR 1.21, 95% CI 1.03-1.43) with harm emerging above an SpO2 of roughly 94-96%. Titrate down once the target is met; do not leave a non-rebreather running on a patient saturating 100%. [30]\n\n**Hypercapnic-risk patients (COPD, obesity hypoventilation, neuromuscular, chest-wall disease):** the 88-92% target is a target, not a floor to chase from above \u2014 over-oxygenation worsens hypercapnia via the Haldane effect and loss of hypoxic drive. Detailed device selection and titration live in [Oxygen Delivery](#/tree/oxygen-delivery) and [HFNC](#/tree/hfnc). [2][31]\n\n**Before you intubate any of these patients:** severe dyspnea is frequently a *physiologically difficult airway*, not just an anatomically difficult one. Screen for the HOp killers (hypotension, hypoxemia, acidosis, RV failure) in [HOp Killers](#/tree/hop-killers) \u2014 induction can arrest a patient whose exam looks survivable.\n\nThis hub does not stop at a differential. For each diagnosis it gives the **validated rule-in / rule-out pathway**, ending in **ruled out**, **needs more testing**, or **confirmed: treat**.',
    citation: [1, 2, 30, 31],
    next: 'dysp-triage',
    summary: 'Work of breathing, mental status, and ventilation first; oxygen target depends on hypercapnia risk.',
    safetyLevel: 'critical',
  },

  // ---------------------------------------------------------------------
  // MODULE 2 - TIME-CRITICAL EXCLUSIONS (rule-in / rule-out engine)
  // ---------------------------------------------------------------------
  {
    id: 'dysp-triage',
    type: 'question',
    module: 2,
    title: 'Which Diagnosis Are You Working Up?',
    body: 'Pick the most dangerous diagnosis that fits and use its validated decision rule (Wells, Geneva, PERC, CURB-65, and others in the bottom toolbar) to reach one of three answers: **ruled out**, **needs more testing**, or **confirmed: treat**. Work through more than one if the picture is mixed.\n\nIf no single diagnosis dominates yet, take the **last option** \u2014 it runs the default resuscitation bundle and the reassess / imaging / disposition arc while the picture declares itself.',
    options: [
      { label: 'Pulmonary embolism', description: 'Wells / revised Geneva -> PERC -> age-adjusted D-dimer -> CTPA', next: 'dysp-pe-entry', urgency: 'critical' },
      { label: 'Acute pulmonary edema / SCAPE', description: 'Clinical + POCUS B-lines + BNP/NT-proBNP -> NIV / nitrates', next: 'dysp-scape-entry', urgency: 'critical' },
      { label: 'Pneumonia / lower respiratory infection', description: 'CXR + CURB-65 / PSI -> admit vs discharge', next: 'dysp-pna-entry', urgency: 'urgent' },
      { label: 'Pneumothorax', description: 'Exam + POCUS -> tension decompress vs size-based', next: 'dysp-ptx-entry', urgency: 'critical' },
      { label: 'COPD / asthma exacerbation', description: 'Severity + bronchodilator response -> NIV vs admit', next: 'dysp-obstructive-entry', urgency: 'critical' },
      { label: 'ACS presenting as dyspnea', description: 'ECG + troponin (Sgarbossa if paced/LBBB)', next: 'dysp-acs-entry', urgency: 'critical' },
      { label: 'Anaphylaxis', description: 'NIAID/FAAN criteria -> IM epinephrine now', next: 'dysp-anaphylaxis-entry', urgency: 'critical' },
      { label: 'Toxic / metabolic (CO, methemoglobin, acidosis)', description: 'Co-oximetry + ABG + gaps', next: 'dysp-tox-entry', urgency: 'critical' },
      { label: 'No single diagnosis dominates yet', description: 'Run the default bundle, then reassess / image / disposition', next: 'dysp-rescue', urgency: 'urgent' },
    ],
    citation: [1, 2],
    summary: 'Pick the most dangerous diagnosis that fits. Use its validated score to rule it out, keep testing, or confirm and treat.',
    safetyLevel: 'critical',
  },

  // ===================== PE PATHWAY =====================
  {
    id: 'dysp-pe-entry',
    type: 'question',
    module: 2,
    title: 'PE - Step 1: Establish Pretest Probability',
    body: 'Anchor the entire PE workup on pretest probability. Use a **validated score, not gestalt alone** (open **Wells PE** or **Revised Geneva** in the toolbar). The result decides whether PERC, D-dimer, or straight-to-CTPA is correct.\n\n- **Wells PE:** \u22644 = PE unlikely; >4 = PE likely.\n- **Revised Geneva:** 0-3 low, 4-10 intermediate, \u226511 high (fully objective, no judgment call).\n\n**2026 AHA/ACC/ACCP/ACEP multisociety PE guideline \u2014 probability thresholds that decide the next test:** [20]\n- **<15% pretest probability:** PERC is applicable; if all 8 criteria are negative, stop \u2014 no D-dimer, no imaging (Class 2a).\n- **15-50% (low/intermediate):** D-dimer with an **age-adjusted** or **YEARS**-adjusted threshold (both Class 2a, B-R).\n- **>50% pretest probability:** proceed **directly to imaging**. A negative D-dimer does not lower risk enough to stop, and ordering one here only delays the CTPA (Class 3: No Benefit).\n\n**Echocardiography is a risk-stratification tool, not a diagnostic one.** The 2026 guideline explicitly states echo should **not** be used to confirm or exclude PE \u2014 a normal RV does not rule PE out, and RV strain is not specific to it. Use echo after the diagnosis to grade severity or during arrest/peri-arrest when CT is not survivable. [20]\n\n**Pregnancy:** Wells, PERC, and the age-adjusted D-dimer cutoff are **not validated in pregnancy**. Use the pregnancy-adapted YEARS / CT-first algorithms in [PE in Pregnancy](#/tree/pe-pregnancy) instead of this pathway. [20]',
    options: [
      { label: 'LOW / unlikely (Wells \u22644 or Geneva low)', description: 'Eligible for PERC or age-adjusted D-dimer', next: 'dysp-pe-perc', urgency: 'urgent' },
      { label: 'INTERMEDIATE (Geneva 4-10)', description: 'Go to age-adjusted D-dimer', next: 'dysp-pe-ddimer', urgency: 'urgent' },
      { label: 'HIGH / likely (Wells >4 or Geneva \u226511)', description: 'CTPA directly - do NOT D-dimer', next: 'dysp-pe-highprob', urgency: 'critical' },
    ],
    citation: [3, 4, 6, 20],
    summary: 'Score first (Wells or Geneva). Probability tier selects PERC vs D-dimer vs CTPA.',
    safetyLevel: 'critical',
  },
  {
    id: 'dysp-pe-perc',
    type: 'question',
    module: 2,
    title: 'PE - Step 2 (LOW prob): Apply PERC',
    body: 'Only in **low pretest probability** (gestalt <15% or Wells \u22644). Open **PERC** in the toolbar. All 8 criteria must be negative to rule out PE without any testing.\n\nPERC: age <50, HR <100, SpO2 \u226595%, no hemoptysis, no estrogen, no prior VTE, no unilateral leg swelling, no recent surgery/trauma.\n\n**The eligibility requirement is the whole rule.** PERC is only valid when pretest probability is already **<15%** \u2014 the 2026 AHA/ACC guideline states this explicitly (Class 2a). Applying PERC to a moderate- or high-probability patient does not make PE go away; it manufactures a false negative. If you are not comfortable putting a number under 15% on this patient, PERC is the wrong tool and you owe them a D-dimer or imaging. [20]\n\n**Not validated in:** pregnancy, active malignancy, prior VTE on anticoagulation, or patients already on therapeutic anticoagulation. [20]',
    options: [
      { label: 'PERC negative (all 8 met)', description: 'PE ruled OUT - no D-dimer, no CT', next: 'dysp-pe-excluded', urgency: 'routine' },
      { label: 'PERC positive (any criterion fails)', description: 'Cannot rule out - go to D-dimer', next: 'dysp-pe-ddimer', urgency: 'urgent' },
    ],
    citation: [5, 20],
    summary: 'PERC-negative in low probability rules out PE with zero further testing (sensitivity ~97.4%).',
    safetyLevel: 'critical',
  },
  {
    id: 'dysp-pe-ddimer',
    type: 'question',
    module: 2,
    title: 'PE - Step 3: Age-Adjusted D-Dimer',
    body: 'For low/intermediate probability that is not PERC-negative. Use an **age-adjusted threshold** in patients >50: cutoff = age \u00D7 10 ng/mL (FEU). This safely raises the negative rate without missing PE (ADJUST-PE).\n\n**Example:** a 70-year-old uses 700 ng/mL, not 500.\n\nThe **YEARS** algorithm is an accepted alternative (0 items + D-dimer <1000 rules out).\n\n**\u26A0\uFE0F KNOW YOUR ASSAY UNITS BEFORE YOU TRUST THE NUMBER.** D-dimer is reported in two non-interchangeable units and the conversion is a factor of two:\n- **FEU** (fibrinogen-equivalent units): conventional cutoff **500 ng/mL**; age-adjusted cutoff **age \u00D7 10**.\n- **DDU** (D-dimer units): conventional cutoff **250 ng/mL**; age-adjusted cutoff **age \u00D7 5**.\n\nApplying an FEU cutoff to a DDU result **doubles your effective threshold** and can falsely clear a real PE. If your lab reports in mg/L FEU, 500 ng/mL FEU = 0.50 mg/L FEU. Confirm the unit on the resulted value, not from memory. [7][20]\n\n**Full YEARS rule (both arms):** three items \u2014 clinical signs of DVT, hemoptysis, PE as the most likely diagnosis.\n- **Zero items present \u2192 cutoff 1000 ng/mL FEU.**\n- **One or more items present \u2192 cutoff 500 ng/mL FEU.**\nDo not carry the 1000 threshold into a patient who has any YEARS item \u2014 that is the single most common misapplication of the algorithm. The 2026 AHA/ACC guideline endorses YEARS as Class 2a. [8][20]\n\n**Where D-dimer does not belong:** high pretest probability (>50%), pregnancy (thresholds not validated), and patients already on therapeutic anticoagulation. [20]',
    options: [
      { label: 'D-dimer below age-adjusted cutoff', description: 'PE ruled OUT', next: 'dysp-pe-excluded', urgency: 'routine' },
      { label: 'D-dimer at/above cutoff', description: 'Proceed to CTPA', next: 'dysp-pe-ctpa', urgency: 'urgent' },
    ],
    citation: [7, 8, 20],
    summary: 'Age-adjusted D-dimer (age x 10 FEU if >50; age x 5 if the assay reports DDU). Below cutoff rules out; at/above -> CTPA.',
    safetyLevel: 'warning',
  },
  {
    id: 'dysp-pe-highprob',
    type: 'info',
    module: 2,
    title: 'PE - HIGH Probability: CTPA Directly',
    body: 'In **high pretest probability, D-dimer cannot rule out PE** and only delays diagnosis. Go straight to CTPA (or V/Q if contrast-contraindicated).\n\n- If unstable / suspected massive PE: **bedside echo for RV strain** while arranging definitive care; do not send an unresuscitated crashing patient to CT.\n- Consider empiric anticoagulation before imaging if the delay is meaningful and bleeding risk is acceptable.\n\n**2026 AHA/ACC framing:** above a **50%** pretest probability, a D-dimer is Class 3 (No Benefit) \u2014 it cannot get you low enough to stop and only buys delay. Empiric parenteral anticoagulation while imaging is arranged is reasonable when bleeding risk is acceptable. Bedside echo here is for **RV assessment in the crashing patient**, not to confirm or exclude the diagnosis. [20]\n\n**\u26A0\uFE0F Airway warning \u2014 the 2026 guideline adds a Class 3: Harm.** In intermediate-risk and higher acute PE, **deep sedation and mechanical ventilation should be avoided** when they can be. Positive-pressure ventilation raises intrathoracic pressure and RV afterload while induction agents drop preload and systemic pressure \u2014 the combination can arrest an RV that was compensating a minute earlier. If you must secure the airway, plan for it as an RV-failure airway (see [HOp Killers](#/tree/hop-killers)): pressors and often push-dose epinephrine ready before induction, ketamine or etomidate at reduced dose, lowest effective tidal volume and PEEP. [20]',
    citation: [4, 6, 20],
    next: 'dysp-pe-ctpa',
    summary: 'High probability -> CTPA. Never use D-dimer to rule out high-probability PE.',
    safetyLevel: 'critical',
  },
  {
    id: 'dysp-pe-ctpa',
    type: 'result',
    module: 2,
    title: 'PE - Confirmed / Imaging Positive: Risk-Stratify + Treat',
    body: 'PE confirmed on CTPA. Now **risk-stratify severity** to choose disposition and therapy (open **PESI** in the toolbar).\n\n- **Unstable (SBP <90 / shock):** massive PE \u2192 systemic thrombolysis or catheter therapy; activate PERT. Open [PE Treatment](#/tree/pe-treatment).\n- **Stable + RV strain (echo/CT) or elevated troponin:** submassive \u2192 monitored bed, PERT discussion.\n- **Low-risk (PESI I-II / sPESI 0):** anticoagulation; consider outpatient/observation if criteria met.\n\n**\u26A0\uFE0F TERMINOLOGY UPDATE \u2014 the 2026 AHA/ACC/ACCP/ACEP guideline retires "massive" and "submassive"** and replaces them with **five clinical categories (A-E)**, because the old two-bucket scheme lumped very different physiologies together. [20] The mapping to the text above:\n\n| 2026 Category | Physiology | Old label |\n|---|---|---|\n| **A** | No symptoms (subclinical, found incidentally) | Low-risk |\n| **B** | Symptoms with low clinical severity: PESI I-II or sPESI 0, no RV strain, normal troponin and BNP, no hypotension | Low-risk |\n| **C** | Normotensive with elevated clinical severity (PESI >85 or sPESI \u22651); RV dysfunction and raised troponin or BNP mark the higher-risk patients | Submassive |\n| **D** | Impending circulatory failure: transient or borderline hypotension, or HR <40 | Submassive, deteriorating |\n| **E** | Sustained SBP <90, cardiogenic shock or cardiac arrest | Massive |\n\n**Categories C-E need admission. Activate the PE Response Team (PERT) early**, and right away for D and E. Do not wait for a higher-risk PE to declare itself. [20]\n\n**Categories C-E resuscitation traps (all covered in detail in [PE Treatment](#/tree/pe-treatment)):**\n- **Avoid deep sedation and mechanical ventilation when possible (Class 3: Harm).** Positive pressure worsens RV performance.\n- **Do not volume-load a dilated RV.** Limit to <500 mL and only if clearly hypovolemic; diuresis can actually improve hemodynamics.\n- **Norepinephrine early** rather than fluids for hypotension.\n- **No routine IVC filter** in patients who can be anticoagulated. [20]\n\n**Thrombolysis in cardiac arrest from suspected PE:** alteplase 50 mg IV bolus with sustained CPR. [20]',
    recommendation: 'Confirmed PE: anticoagulate; stratify with PESI; reperfusion for Category D-E (hypotension, shock or arrest).',
    citation: [4, 9, 20],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'dysp-pe-excluded',
    type: 'result',
    module: 2,
    title: 'PE - Ruled Out',
    body: 'PE is excluded by this validated pathway. **Document the pathway** (score tier + PERC or age-adjusted D-dimer result) so the reasoning is independently reviewable.\n\nGo back to Rule In / Rule Out and work the next diagnosis if dyspnea is unexplained \u2014 a negative PE workup is not a diagnosis.',
    recommendation: 'PE excluded by validated pathway; document and pursue alternate cause.',
    citation: [5, 7],
    next: 'dysp-triage',
    safetyLevel: 'warning',
    confidence: 'definitive',
  },

  // ===================== SCAPE / PULMONARY EDEMA =====================
  {
    id: 'dysp-scape-entry',
    type: 'question',
    module: 2,
    title: 'Acute Pulmonary Edema - Rule In',
    body: 'Rule in cardiogenic pulmonary edema at the bedside. **Diffuse bilateral B-lines on lung POCUS** are ~94% sensitive / ~92% specific for cardiogenic edema and beat CXR early. BNP helps when the picture is mixed (<100 pg/mL argues against; >500 supports).\n\n**If your lab runs NT-proBNP instead of BNP, the cutoffs are completely different and are age-stratified.** The two assays are not interchangeable and an NT-proBNP cannot be read against BNP thresholds. [23][24]\n\n**NT-proBNP rule-IN (age-stratified, ICON / ICON-RELOADED):**\n- Age **<50**: **>450 pg/mL**\n- Age **50-75**: **>900 pg/mL**\n- Age **>75**: **>1800 pg/mL**\n\n**NT-proBNP rule-OUT is age-independent: <300 pg/mL** (negative predictive value ~98%). Values between 300 and the age-specific rule-in cutoff sit in a **grey zone** \u2014 they neither confirm nor exclude, so let POCUS and the clinical picture decide. [23]\n\n**Assay pitfalls that move the number without moving the physiology:**\n- **Obesity lowers** natriuretic peptide levels \u2014 a "normal" value in a high-BMI patient can accompany real decompensation.\n- **Renal impairment raises** them; with eGFR <60, a rule-in threshold nearer **1200 pg/mL** performs better than 900.\n- **Atrial fibrillation, sepsis, PE, and advancing age all raise** levels independent of LV failure.\n- **Sacubitril/valsartan raises BNP but not NT-proBNP** (neprilysin degrades BNP, not NT-proBNP) \u2014 in a patient on Entresto, use NT-proBNP.\n\n**Neither peptide diagnoses SCAPE.** SCAPE is a clinical phenotype \u2014 abrupt severe distress, hypertension, diffuse B-lines. Do not wait on a lab to start NIV and nitrates. [24]',
    options: [
      { label: 'Hypertensive, diffuse B-lines, severe distress', description: 'SCAPE phenotype', next: 'dysp-scape-verdict', urgency: 'critical' },
      { label: 'B-lines but normotensive / uncertain', description: 'Edema likely - treat and reassess', next: 'dysp-scape-verdict', urgency: 'urgent' },
      { label: 'No B-lines / A-lines predominate', description: 'Cardiogenic edema unlikely - reconsider', next: 'dysp-triage', urgency: 'routine' },
    ],
    citation: [1, 10, 23, 24],
    summary: 'Diffuse B-lines + hypertension rule in SCAPE; A-line pattern argues against edema. NT-proBNP rule-in is age-stratified (450/900/1800); rule-out is <300 regardless of age.',
    safetyLevel: 'critical',
  },
  {
    id: 'dysp-scape-verdict',
    type: 'result',
    module: 2,
    title: 'SCAPE / Pulmonary Edema - Treat',
    body: 'Open [CHF Exacerbation](#/tree/chf-exacerbation) and consider [SCAPE High-Dose Nitroglycerin](#/tree/scape-nitroglycerin).\n\n**Next 5 minutes:** upright, **NIV now**, high-dose nitrates for the hypertensive SCAPE phenotype, ECG/troponin, POCUS for B-lines/LV function. Avoid reflex large fluid boluses.\n\n**Pitfall:** wheeze can be cardiac asthma. Diffuse B-lines + hypertension + acute distress push toward NIV/nitrates, not just nebulizers.\n\n**Why NIV first \u2014 it is guideline-supported, not just comfort care.** The ERS/ATS clinical practice guideline gives a **strong recommendation** for NIV (bilevel or CPAP) in acute cardiogenic pulmonary edema; it reduces intubation rate and mortality. Detailed settings live in [Oxygen Delivery](#/tree/oxygen-delivery). [31]\n\n**Contraindications to NIV that push you toward intubation instead:** inability to protect the airway, vomiting, altered mental status precluding cooperation, hemodynamic collapse, facial trauma, or high aspiration risk. [31]\n\n**Before high-dose nitrates, ask two questions:** is the SBP genuinely high (SCAPE requires a hypertensive phenotype), and has this patient taken a PDE-5 inhibitor (sildenafil/vardenafil within 24 h, tadalafil within 48 h)? Also avoid in suspected preload-dependent states \u2014 RV infarct, severe aortic stenosis, obstructive HCM. Dosing and the full contraindication list live in [SCAPE High-Dose Nitroglycerin](#/tree/scape-nitroglycerin).\n\n**Diuretics are not the first-minute drug in SCAPE.** The immediate problem is afterload and volume redistribution, not total body water. Give NIV and nitrates first; diurese after the work of breathing and blood pressure improve, or when there is genuine chronic congestion. [24]',
    recommendation: 'NIV + nitrates for the hypertensive pulmonary edema phenotype.',
    citation: [1, 10, 24, 31],
    safetyLevel: 'critical',
    confidence: 'recommended',
  },

  // ===================== PNEUMONIA =====================
  {
    id: 'dysp-pna-entry',
    type: 'question',
    module: 2,
    title: 'Pneumonia - Rule In + Severity',
    body: 'Diagnosis needs a compatible syndrome (fever, cough, focal findings) **plus** an infiltrate (CXR, or POCUS consolidation/air-bronchograms when CXR lags). Once confirmed, decide disposition with a **validated severity tool** (open **CURB-65** or **PSI/PORT** in the toolbar).\n\n**These two tools are not equivalent \u2014 ATS/IDSA prefers PSI.** The 2019 ATS/IDSA guideline recommends the **Pneumonia Severity Index (PSI/PORT) over CURB-65** for the admit-versus-discharge decision (strong recommendation, moderate-quality evidence, versus a conditional recommendation with low-quality evidence for CURB-65). PSI has been more extensively validated and more reliably identifies low-risk patients who can go home. Use CURB-65 when PSI is impractical, not as a co-equal first choice. [11]\n\n**Neither score sets the level of care inside the hospital.** ATS/IDSA is explicit that PSI and CURB-65 are for **site-of-care** (home vs hospital) \u2014 use the **IDSA/ATS severe-CAP criteria** (either major criterion: mechanical ventilation or vasopressors; or \u22653 of nine minor criteria) for the ward-versus-ICU decision. [11]\n\n**Neither score overrides you.** A low PSI in a hypoxic patient, or one who cannot take oral medication, has no support at home, or is deteriorating in front of you, still gets admitted. [11]\n\n**\u26A0\uFE0F A normal CXR does not exclude pneumonia.** Early presentation, dehydration, neutropenia, and *Pneumocystis* all produce false negatives, and portable/supine films are worse. Lung POCUS is more sensitive than CXR for consolidation, and CT is more sensitive than both. If the syndrome fits and the film is clean, treat the syndrome. [1][11]',
    options: [
      { label: 'Confirmed - score severity', description: 'CURB-65 / PSI decides site of care', next: 'dysp-pna-verdict', urgency: 'urgent' },
      { label: 'Sepsis physiology present', description: 'qSOFA + lactate, treat as sepsis', next: 'dysp-pna-verdict', urgency: 'critical' },
    ],
    citation: [1, 11, 25, 26],
    summary: 'Confirm infiltrate, then PSI (preferred over CURB-65 per ATS/IDSA) for site of care; severe-CAP criteria for ICU. qSOFA is a deterioration flag, not a sepsis screen.',
    safetyLevel: 'warning',
  },
  {
    id: 'dysp-pna-verdict',
    type: 'result',
    module: 2,
    title: 'Pneumonia - Disposition + Treat',
    body: 'Open [Pneumonia](#/tree/pneumonia); open [Sepsis Management](#/tree/sepsis) if septic.\n\n**Disposition (ATS/IDSA):**\n- **CURB-65 0-1 / PSI I-II:** outpatient candidate.\n- **CURB-65 2 / PSI III:** observation vs short admission.\n- **CURB-65 \u22653 / PSI IV-V:** admit; consider ICU (use IDSA minor criteria / need for pressors or ventilation).\n\n**Treat:** oxygen, timely guideline-concordant antibiotics by severity and risk, lactate + blood cultures if septic (do not let cultures delay antibiotics), cautious fluids with frequent lung/IVC reassessment.\n\n**\u26A0\uFE0F qSOFA basis note \u2014 read this before using the qSOFA calculator in the toolbar.** The Surviving Sepsis Campaign makes a **strong recommendation AGAINST using qSOFA as a single screening tool** for sepsis, in preference to SIRS, NEWS, or MEWS \u2014 qSOFA is specific but insensitive and will miss septic patients. SSC 2026 reaffirms this: qSOFA is useful for flagging patients at risk of **deterioration and death**, but it is not a screen, and sepsis cannot be ruled in or out by any single score or biomarker. In practice: if the pneumonia patient looks septic, act on that judgement and start the bundle \u2014 do not require two qSOFA points first, and do not use a qSOFA of 0-1 to reassure yourself. [25][26]\n\n**Lactate is a resuscitation marker, not a sepsis screen either.** A normal lactate does not exclude sepsis; a raised one demands serial remeasurement and reassessment. [25][26]\n\n**Antibiotic timing:** within **1 hour** for septic shock or probable sepsis; SSC allows a short diagnostic window (up to 3 hours) when sepsis is only possible and shock is absent. Blood cultures before antibiotics if they cause no meaningful delay. [25][26]',
    recommendation: 'Severity score sets site of care; antibiotics by ATS/IDSA severity tier.',
    citation: [11, 25, 26],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // ===================== PNEUMOTHORAX =====================
  {
    id: 'dysp-ptx-entry',
    type: 'question',
    module: 2,
    title: 'Pneumothorax - Rule In',
    body: 'Lung POCUS beats supine CXR for pneumothorax: **absent lung sliding + absent B-lines + a lung point** rules it in (lung point ~100% specific). Sudden pleuritic pain, unilateral hyperresonance, or a positive-pressure/procedure context raises suspicion.\n\n**\u26A0\uFE0F GUIDELINE UPDATE \u2014 stable pneumothorax is now managed by SYMPTOMS, not by size.** The **BTS 2023** pleural disease guideline and the **2024 ERS/EACTS/ESTS** guideline both moved away from the size-threshold algorithm of BTS 2010. Size is now used as a **safety and feasibility marker for whether an intervention can be done**, not as the indication to do one. An asymptomatic or minimally symptomatic primary spontaneous pneumothorax is a candidate for **conservative management regardless of size**. This hub\'s sibling consult [Pneumothorax](#/tree/pneumothorax) already implements the current paradigm \u2014 follow it. [21][22]\n\n**Absent lung sliding alone is not enough.** It also occurs with pleural adhesions/pleurodesis, consolidation, ARDS, main-stem intubation, apnea, and severe bullous disease. The **lung point** is the specific finding; the combination of absent sliding + absent B-lines + lung point is what rules the diagnosis in.\n\n**Supine CXR misses a large minority of pneumothoraces** \u2014 air layers anteriorly and the deep sulcus sign is easy to miss. Do not use a normal supine portable film to exclude pneumothorax in a patient at risk; scan them.',
    options: [
      { label: 'Hypotension / severe distress / peri-arrest', description: 'Tension - decompress NOW before imaging', next: 'dysp-ptx-verdict', urgency: 'critical' },
      { label: 'POCUS/CXR positive, hemodynamically stable', description: 'Size-based management', next: 'dysp-ptx-verdict', urgency: 'urgent' },
      { label: 'Lung sliding present / no lung point', description: 'Pneumothorax effectively excluded', next: 'dysp-triage', urgency: 'routine' },
    ],
    citation: [12, 21, 22],
    summary: 'Absent sliding + lung point rules in PTX; present sliding rules it out. Tension is clinical.',
    safetyLevel: 'critical',
  },
  {
    id: 'dysp-ptx-verdict',
    type: 'result',
    module: 2,
    title: 'Pneumothorax - Treat',
    body: "Open [Pneumothorax](#/tree/pneumothorax).\n\n- **Tension physiology (hypotension, severe distress):** immediate finger thoracostomy by a trained clinician; needle fallback if open decompression would be delayed, then tube — **do not wait for imaging.**\n- **Stable:** size and symptom-based management per BTS (observation, aspiration, or small-bore drain). Watch ventilated and severe COPD/asthma patients closely — positive pressure can convert a small PTX into tension.\n\n**⚠️ CURRENT PARADIGM (BTS 2023 / ERS-EACTS-ESTS 2024) — the bullet above reflects the older BTS 2010 size-threshold model. Manage stable pneumothorax by SYMPTOMS:** [21][22]\n- **Asymptomatic or minimally symptomatic primary spontaneous pneumothorax → conservative management is first-line REGARDLESS of size.** The 2 cm rule is no longer an indication to intervene; it now tells you whether a needle or drain can be placed safely.\n- **Symptomatic → intervene**, choosing by patient priorities: **needle aspiration or a small-bore (≤14 Fr) catheter is preferred over a large-bore chest tube** for primary spontaneous pneumothorax. Ambulatory devices are an option in selected patients.\n- **Secondary spontaneous pneumothorax** (underlying COPD, malignancy, fibrosis) has far less physiologic reserve — admit and lower the threshold to drain.\n- **Traumatic, iatrogenic, ventilated, or hemodynamically abnormal → drain.** These are not conservative-management candidates.\n\n**Needle decompression is not definitive.** After decompressing a tension pneumothorax, the patient still needs a tube, and the needle can fail (too short, kinked, clotted, or displaced). Reassess immediately, and use prompt finger thoracostomy if a fallback needle does not work.\n\n**Do not decompress the wrong chest.** In a peri-arrest patient with bilateral risk, confirm side by POCUS or exam findings without delaying decompression, and consider bilateral finger thoracostomy in traumatic arrest.",
    recommendation: 'Tension is decompressed clinically before imaging; stable PTX is size-based.',
    citation: [12, 21, 22, 33],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },

  // ===================== COPD / ASTHMA =====================
  {
    id: 'dysp-obstructive-entry',
    type: 'question',
    module: 2,
    title: 'COPD / Asthma - Severity Assessment',
    body: 'Grade severity by physiology (speech, work of breathing, mental status, air movement), not by a single number. Silent chest, exhaustion, or altered mental status = impending ventilatory failure.',
    options: [
      { label: 'Silent chest / exhaustion / AMS', description: 'Impending failure - NIV, escalate', next: 'dysp-obstructive-verdict', urgency: 'critical' },
      { label: 'Severe distress, moving air, alert', description: 'Maximize therapy, reassess response', next: 'dysp-obstructive-verdict', urgency: 'urgent' },
    ],
    citation: [13, 14],
    summary: 'Physiologic severity drives therapy; silent chest/AMS signals impending failure.',
    safetyLevel: 'critical',
  },
  {
    id: 'dysp-obstructive-verdict',
    type: 'result',
    module: 2,
    title: 'COPD / Asthma - Treat',
    body: 'Open [Asthma Exacerbation](#/tree/asthma-exacerbation) or [COPD Exacerbation](#/tree/copd-exacerbation).\n\n**Next 5 minutes:** continuous albuterol for severe asthma, ipratropium, systemic steroid, magnesium for severe asthma; **NIV early** for COPD/hypercapnic failure when cooperative and protecting the airway.\n\n**Intubation warning:** severe obstruction is a physiologically difficult airway. Use a low rate, long expiratory time, permissive hypercapnia, and disconnect/allow exhalation if peri-arrest auto-PEEP occurs.\n\n**Doses referenced above (full regimens in the sibling consults):** [13][14]\n- **Magnesium sulfate: 2 g IV over 20 minutes** for severe asthma \u2014 an adjunct that reduces admissions in severe exacerbations, not a routine drug for mild-moderate disease.\n- **Systemic corticosteroid:** prednisone **40-60 mg PO** daily \u00D7 5 days for asthma, or **dexamethasone 12-16 mg** as a single dose; for COPD, methylprednisolone **125 mg IV** if severe, then prednisone **40 mg** daily \u00D7 5 days. Longer courses and tapers add harm without benefit.\n- **Ipratropium** is for the acute exacerbation only \u2014 it is not continued as inpatient therapy alongside a LAMA.\n\n**\u26A0\uFE0F Oxygen target in the COPD/hypercapnic-risk patient is 88-92%, not 94-98%.** Over-oxygenation worsens hypercapnia through the Haldane effect and loss of hypoxic drive, and can produce a narcotized, acidotic patient who now needs a tube. Titrate down as deliberately as you titrate up. Asthma without CO2-retention risk uses the usual 94-98%. [2][13][30]\n\n**NIV in COPD is a strong recommendation, and it is time-critical.** The ERS/ATS guideline strongly recommends bilevel NIV for acute hypercapnic exacerbation of COPD with respiratory acidosis (pH \u22647.35) \u2014 it reduces intubation and mortality. Start it early rather than after a trial of hoping. Typical start: **IPAP 10-12 / EPAP 5**, titrating IPAP up by 2 every 5-10 minutes to 18-20 (max 20-25), targeting SpO2 88-92% and a falling RR; recheck a gas at 1-2 hours. [31]\n\n**HFNC is now formally endorsed in COPD (GOLD 2026)** as an alternative when NIV is not tolerated or not indicated. [13]\n\n**When NIV is failing, say so out loud.** No improvement in pH, pCO2, RR, or mental status after 1-2 hours of well-fitted NIV is a failed trial \u2014 intubate rather than continuing to watch. [31]',
    recommendation: 'Maximize bronchodilation and NIV early; avoid rushed intubation unless failing.',
    citation: [2, 13, 14, 30, 31],
    safetyLevel: 'critical',
    confidence: 'recommended',
  },

  // ===================== ACS AS DYSPNEA =====================
  {
    id: 'dysp-acs-entry',
    type: 'question',
    module: 2,
    title: 'ACS as Dyspnea - ECG First',
    body: 'Dyspnea can be an anginal equivalent, especially in older, diabetic, or female patients. **12-lead ECG within 10 minutes.** If paced or LBBB, apply **Sgarbossa** (toolbar) to detect occlusion.\n\n**Know which Sgarbossa you are using \u2014 the two populations are different.**\n- The **modified Sgarbossa criteria** were derived and validated in **left bundle branch block** (Smith 2012): any concordant STE \u22651 mm, any concordant ST depression in V1-V3, or **proportionally excessive discordant STE with an ST/S ratio \u2264-0.25**. Replacing the original 5 mm absolute-discordance rule with the proportional ratio is what improved sensitivity. [16]\n- The extension to **ventricular paced rhythm** was validated separately (Dodd 2021, PERFECT study) using the same three criteria and the **same discordance ratio threshold, ST/S \u2264-0.25**. Sensitivity for occlusion MI was 81% versus 56% for the original criteria, with specificity 96%. [27]\n\n**Sgarbossa-negative does not mean occlusion-negative.** It is a rule-in tool; sensitivity is imperfect in both LBBB and paced rhythm. If the patient has refractory symptoms, hemodynamic instability, or a strong clinical story, get serial ECGs, a bedside echo for regional wall-motion abnormality, and talk to cardiology \u2014 do not let a negative score close the case. [16][27]\n\n**Do not give supplemental oxygen reflexively in suspected ACS.** With SpO2 \u226590% there is no benefit and there is signal for harm; oxygen is for the hypoxemic patient. [30][32]',
    options: [
      { label: 'STEMI / Sgarbossa-positive', description: 'Occlusion MI - activate cath lab', next: 'dysp-acs-verdict', urgency: 'critical' },
      { label: 'Ischemic changes / high suspicion, no STEMI', description: 'Serial troponin + NSTEMI pathway', next: 'dysp-acs-verdict', urgency: 'urgent' },
    ],
    citation: [15, 16, 27, 30, 32],
    summary: 'ECG in 10 min; Sgarbossa for paced/LBBB; troponin for the rest.',
    safetyLevel: 'critical',
  },
  {
    id: 'dysp-acs-verdict',
    type: 'result',
    module: 2,
    title: 'ACS - Treat',
    body: 'Open [STEMI](#/tree/stemi) or [NSTEMI](#/tree/nstemi).\n\n**Next 5 minutes:** ECG, monitor, troponin, POCUS for LV/RV/pericardium/lungs. Treat dysrhythmia instability immediately. Keep **PE and aortic dissection** in the differential when dyspnea and chest pain travel together.\n\n**Use a high-sensitivity troponin pathway, not a single value.** Both the 2025 ACC/AHA/ACEP ACS guideline and the 2023 ESC guideline endorse validated **0/1-hour or 0/2-hour hs-cTn algorithms**; a single troponin at presentation does not exclude ACS, particularly with an early symptom onset. Interpret the **delta**, not just the absolute number. [15][32]\n\n**A dyspneic patient with a raised troponin is not automatically an ACS patient.** Type 2 MI and non-ischemic myocardial injury are common in this population \u2014 PE, sepsis, tachyarrhythmia, decompensated heart failure, myocarditis, and renal failure all raise troponin without an occluded coronary. Match the troponin to the ECG, the echo, and the story before committing to an antiplatelet/anticoagulant strategy. [32]',
    recommendation: 'ECG + troponin (+ POCUS) guides the ACS-as-dyspnea patient.',
    citation: [15, 16, 32],
    safetyLevel: 'critical',
    confidence: 'recommended',
  },

  // ===================== ANAPHYLAXIS =====================
  {
    id: 'dysp-anaphylaxis-entry',
    type: 'question',
    module: 2,
    title: 'Anaphylaxis - Clinical Criteria',
    body: 'Anaphylaxis is a **clinical diagnosis** (NIAID/FAAN). It is likely with acute onset of any ONE of:\n1. Skin/mucosa + respiratory OR hypotension.\n2. Two or more systems (skin, respiratory, GI, cardiovascular) after a likely allergen.\n3. Hypotension after a known allergen for that patient.\n\n**Current criteria \u2014 WAO 2020 simplified the 2006 NIAID/FAAN set from three to two, and the 2023 practice parameter update carries this forward.** Anaphylaxis is likely when EITHER: [28][29]\n1. **Acute onset** (minutes to hours) of **skin/mucosal involvement PLUS** at least one of \u2014 respiratory compromise, hypotension/end-organ dysfunction, **or severe GI symptoms** (WAO added severe GI symptoms, especially for insect-sting and drug reactions); **OR**\n2. **Acute onset of hypotension, bronchospasm, or laryngeal involvement after exposure to a known or highly probable allergen for that patient**, even with **no skin findings at all**.\n\n**\u26A0\uFE0F Up to 10-20% of anaphylaxis has no urticaria or rash.** The single most common reason epinephrine is delayed is waiting for hives that never come. A patient with acute bronchospasm or stridor after a known trigger meets criterion 2 with a completely normal skin exam. [28][29]\n\n**Other misses this pathway is prone to:** isolated GI symptoms with an implicated food; hypotension attributed to "vasovagal" after a sting or injection; a patient on beta blockers whose tachycardia is blunted; and biphasic reactions that recur hours after apparent resolution.',
    options: [
      { label: 'Criteria met', description: 'IM epinephrine NOW', next: 'dysp-anaphylaxis-verdict', urgency: 'critical' },
      { label: 'Isolated bronchospasm, no allergen/multisystem', description: 'Reconsider - treat obstruction path', next: 'dysp-obstructive-entry', urgency: 'urgent' },
    ],
    citation: [17, 28, 29],
    summary: 'Meet NIAID/FAAN criteria -> IM epinephrine without delay.',
    safetyLevel: 'critical',
  },
  {
    id: 'dysp-anaphylaxis-verdict',
    type: 'result',
    module: 2,
    title: 'Anaphylaxis - Treat',
    body: 'Open [Anaphylaxis Management](#/tree/anaphylaxis).\n\n**Next 5 minutes:** **IM epinephrine now** for airway/breathing/circulation involvement; repeat q5-15 min as needed. Oxygen, fluids, albuterol for bronchospasm, early epinephrine infusion for refractory shock.\n\n**Pitfall:** antihistamines and steroids are adjuncts. They do not rescue airway, bronchospasm, or shock.\n\n**Epinephrine dose \u2014 the drug and route referenced above:** [28][29]\n- **Adult: 0.3-0.5 mg (0.3-0.5 mL of 1 mg/mL, "1:1000") IM into the anterolateral thigh (vastus lateralis).** Repeat every **5-15 minutes** as needed.\n- **Pediatric: 0.01 mg/kg IM, maximum 0.5 mg**, same site and interval.\n- **Route matters:** anterolateral thigh IM produces higher and faster peak levels than deltoid IM or any subcutaneous route. Do not give subcutaneous epinephrine for anaphylaxis.\n- **Concentration trap:** the IM dose uses the **1 mg/mL** ("1:1000") ampule. The **0.1 mg/mL** ("1:10,000") code syringe is for IV use \u2014 giving an undiluted 1 mg/mL ampule IV push is a classic and dangerous error.\n\n**There is no absolute contraindication to epinephrine in anaphylaxis.** Age, coronary disease, and pregnancy are not reasons to withhold it \u2014 untreated anaphylaxis kills faster than epinephrine does. Full dosing, the infusion recipe, and the refractory pathway live in [Anaphylaxis Management](#/tree/anaphylaxis). [28][29]\n\n**Refractory anaphylaxis (no response after 2-3 IM doses):** move to an **IV epinephrine infusion** with continuous monitoring, give aggressive IV crystalloid for the profound vasodilation and capillary leak, and consider **glucagon** in beta-blocked patients who are not responding. [28]\n\n**Observation and discharge:** biphasic reactions occur in a minority but can be severe. Observation length should be risk-stratified (longer for severe initial presentation, more than one epinephrine dose, or a history of biphasic reaction) rather than a fixed number of hours. **Every patient goes home with two epinephrine autoinjectors, a demonstration of how to use them, a written anaphylaxis action plan, and allergy follow-up.** [28][29]',
    recommendation: 'IM epinephrine first. Do not delay for adjuncts.',
    citation: [17, 28, 29],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },

  // ===================== TOXIC / METABOLIC =====================
  {
    id: 'dysp-tox-entry',
    type: 'question',
    module: 2,
    title: 'Toxic / Metabolic Dyspnea - Rule In',
    body: 'Suspect when saturation, cyanosis, and PaO2 do not agree, or with exposure history. **Standard pulse oximetry misleads in CO and methemoglobinemia** \u2014 use co-oximetry. Check ABG/VBG with lactate and an anion gap.',
    options: [
      { label: 'Fire/smoke/generator exposure, headache, confusion', description: 'Carbon monoxide', next: 'dysp-tox-verdict', urgency: 'critical' },
      { label: 'Cyanosis with normal PaO2, chocolate blood, dapsone/nitrate/topical anesthetic', description: 'Methemoglobinemia', next: 'dysp-tox-verdict', urgency: 'critical' },
      { label: 'Tachypnea compensating a metabolic acidosis (DKA, salicylate, toxic alcohol)', description: 'Wide-gap acidosis', next: 'dysp-tox-verdict', urgency: 'critical' },
    ],
    citation: [2, 18, 19],
    summary: 'Co-oximetry + ABG + gaps when saturation/cyanosis/PaO2 disagree or exposure is plausible.',
    safetyLevel: 'critical',
  },
  {
    id: 'dysp-tox-verdict',
    type: 'result',
    module: 2,
    title: 'Toxic / Metabolic - Treat',
    body: 'Open [CO Toxicity](#/tree/co-toxicity) or [Methemoglobinemia](#/tree/methemoglobinemia).\n\n- **CO:** 100% oxygen immediately; consider hyperbaric per criteria (syncope, ischemia, neuro deficit, pregnancy, high COHb).\n- **Methemoglobinemia:** methylene blue for symptomatic levels; remove the offending agent.\n- **Metabolic acidosis:** treat the cause (DKA, salicylate, toxic alcohol); a tiring compensatory tachypnea is an intubation trap \u2014 match minute ventilation if you must intubate.\n\n**Pitfall:** a normal pulse ox does not exclude CO poisoning.\n\n---\n\n**Carbon monoxide \u2014 the numbers behind "high COHb":** [18]\n- **High-flow 100% oxygen by tight non-rebreather immediately** (or via the ETT if intubated). This shortens the COHb half-life from roughly 4-5 hours on room air to about 60-90 minutes.\n- **Hyperbaric oxygen** is generally considered for **COHb \u226525%**, or **\u226520% in pregnancy**, or at **any COHb level** with loss of consciousness/syncope, neurologic deficit, myocardial ischemia (ECG changes or troponin rise), or persistent metabolic acidosis. Discuss with the hyperbaric service or poison center early \u2014 benefit is time-dependent.\n- **COHb level does not track severity.** A modest level in a symptomatic patient still warrants aggressive treatment; a high level in an asymptomatic chronic smoker may not.\n- **Suspect concomitant cyanide toxicity** in enclosed-space fire victims with a profound lactic acidosis out of proportion to their CO level \u2014 consider hydroxocobalamin.\n\n**Methemoglobinemia \u2014 the dose and its caveats:** [19]\n- **Methylene blue 1 mg/kg IV over 5-30 minutes** is the antidote, generally for **MetHb >20-30%** or for symptomatic patients at lower levels (ischemia, altered mental status, acidosis, dyspnea). Response is usually within 20-60 minutes; if MetHb remains >30% or symptoms persist, repeat 1 mg/kg once, one hour after the first dose. If it has not resolved after 2 doses, move to alternative interventions.\n- **Remove the offending agent.** Common culprits: dapsone, benzocaine and other topical/local anesthetics, nitrites and nitrates, phenazopyridine, sulfonamides, aniline dyes.\n- **\u26A0\uFE0F G6PD deficiency:** methylene blue is largely ineffective (it needs NADPH) and can precipitate hemolysis. Use ascorbic acid, exchange transfusion, or hyperbaric oxygen instead.\n- **\u26A0\uFE0F Serotonin syndrome risk:** methylene blue is an MAO inhibitor. In patients on SSRIs/SNRIs/MAOIs, weigh the risk \u2014 but do not withhold it from a critically hypoxic patient.\n- **Dapsone-induced methemoglobinemia is prolonged and recurs** because of the long half-life and active metabolites; anticipate rebound and add cimetidine.\n\n**Compensated metabolic acidosis \u2014 the intubation trap made explicit:** a salicylate or DKA patient with a respiratory rate of 40 is not "failing," they are **compensating**. Sedating and paralyzing them collapses that compensation and the pH falls off a cliff at induction. If intubation is unavoidable, **match the pre-intubation minute ventilation** and treat the acidosis (bicarbonate for salicylate, insulin/fluids for DKA, dialysis for toxic alcohol) rather than the number. Screen with [HOp Killers](#/tree/hop-killers) first.\n\n**In salicylate toxicity specifically, intubation is associated with deterioration and death** \u2014 pursue alkalinization and urgent dialysis instead, and involve nephrology/toxicology before the airway.',
    recommendation: 'Use co-oximetry; treat the specific toxin; beware intubating compensated acidosis.',
    citation: [2, 18, 19],
    safetyLevel: 'critical',
    confidence: 'recommended',
  },

  // ---------------------------------------------------------------------
  // MODULE 3 - RESCUE / REASSESS
  // ---------------------------------------------------------------------
  {
    id: 'dysp-rescue',
    type: 'info',
    module: 3,
    title: 'Rescue / Initial Bundle + Reassess',
    body: '**Default bundle while the diagnosis clarifies:**\n- Upright positioning.\n- Oxygen target: 94-98% for most; 88-92% for hypercapnic risk.\n- Monitor, IV, ECG.\n- CXR when stable.\n- Lung/cardiac POCUS when the diagnosis is uncertain or the patient is sick.\n- VBG/ABG when ventilatory failure, severe COPD/asthma, tox, or altered mental status is possible.\n- Nebulizers if wheeze, NIV if COPD/CHF physiology and no contraindication, antibiotics if infection/sepsis, epinephrine if anaphylaxis.\n\n**Reassess every 5-15 minutes** in severe dyspnea: work of breathing, mental status, RR, ETCO2/VBG trend, oxygen requirement, and hemodynamics.\n\n**Titrate oxygen DOWN once the target is met, not just up.** Liberal oxygen raises in-hospital mortality in acutely ill adults (IOTA, 25 RCTs, RR 1.21) \u2014 leaving a patient on a non-rebreather at 100% because nobody came back to wean it is an active harm, not neutral. [30]\n\n**NIV vs HFNC vs intubation, in one line each:**\n- **CPAP/bilevel NIV** \u2014 cardiogenic pulmonary edema and hypercapnic COPD (both strong ERS/ATS recommendations); needs a cooperative patient who protects their airway. [31]\n- **HFNC** \u2014 hypoxemic (type 1) failure; endorsed in COPD by GOLD 2026 when NIV is not tolerated. Track the **ROX index** ((SpO2/FiO2)/RR): **\u22654.88** at 2, 6 or 12 h predicts success; failure thresholds are time-specific: **<2.85 at 2 h, <3.47 at 6 h, <3.85 at 12 h** (Roca 2019, derived in pneumonia with hypoxemic failure). Values in between are indeterminate: reassess in 1-2 h.\n- **Intubation** \u2014 failure to protect the airway, deteriorating mental status, refractory hypoxemia, or a failed NIV trial at 1-2 hours. Device selection and titration detail: [Oxygen Delivery](#/tree/oxygen-delivery) and [HFNC](#/tree/hfnc).\n\n**Screen before you induce.** Run [HOp Killers](#/tree/hop-killers) on any dyspneic patient you are about to intubate \u2014 hypotension, hypoxemia, acidosis, and RV failure each turn a routine induction into an arrest, and severe dyspnea frequently carries more than one.',
    citation: [1, 2, 13, 30, 31],
    next: 'dysp-reassess',
    summary: 'Position, oxygen target, ECG/CXR/POCUS, VBG when ventilation matters, treat the cause in parallel.',
    safetyLevel: 'critical',
  },
  {
    id: 'dysp-reassess',
    type: 'question',
    module: 3,
    title: 'Reassess After Initial Bundle',
    body: 'The dyspnea patient can improve quickly or crash quickly. Reassess physiology, not just the diagnosis label.',
    options: [
      { label: 'Worse or tiring: AMS, rising CO2, exhaustion, shock', description: 'Airway/NIV/ICU path; recheck what you ruled out', next: 'dysp-triage', urgency: 'critical' },
      { label: 'Stable but diagnosis unclear', description: 'Use imaging strategy', next: 'dysp-imaging' },
      { label: 'Clearly improving with diagnosis and safe follow-up', description: 'Disposition checklist', next: 'dysp-disposition' },
    ],
    citation: [1, 2],
    summary: 'Tiring patients need escalation; stable unclear patients need diagnosis-directed imaging.',
  },

  // ---------------------------------------------------------------------
  // MODULE 4 - IMAGING
  // ---------------------------------------------------------------------
  {
    id: 'dysp-imaging',
    type: 'info',
    module: 4,
    title: 'Imaging Decision',
    body: '**Imaging by likely cause:**\n- **CXR:** pneumonia, pneumothorax, edema, effusion, device/tube checks.\n- **Lung POCUS:** B-lines, pneumothorax, pleural effusion, consolidation.\n- **Cardiac POCUS:** LV function, RV strain, pericardial effusion/tamponade.\n- **CTPA:** suspected PE when pretest probability and testing support it and the patient is stable enough.\n- **CT chest:** unclear severe disease, complications, malignancy, occult pneumonia, or alternate diagnoses.\n\nDo not send an unstable dyspnea patient away from resus without an airway, oxygen, pressor, and procedure plan.\n\n**\u26A0\uFE0F What a normal chest x-ray does NOT exclude.** CXR is a useful test with a wide blind spot, and the following are all regularly missed on it \u2014 especially on a supine portable film:\n- **Pulmonary embolism** \u2014 CXR is essentially useless for it; a clear film in a hypoxic patient with clear lungs should raise, not lower, PE suspicion. [20]\n- **Pneumothorax** \u2014 supine films miss a substantial minority; air layers anteriorly. POCUS is more sensitive. [21]\n- **Early pneumonia** \u2014 false negatives with early presentation, dehydration, neutropenia, and *Pneumocystis*. POCUS and CT are both more sensitive. [1][11]\n- **Early cardiogenic pulmonary edema** \u2014 B-lines appear on ultrasound before radiographic congestion does. [1][10]\n\nA normal CXR narrows nothing on its own. If the physiology is abnormal, keep going.\n\n**The ACP guideline endorses POCUS as an adjunct to standard evaluation in acute dyspnea**, not a replacement for it \u2014 use it to answer a specific question (B-lines? sliding? RV size? effusion?), and integrate it with the history, exam, and labs. [1]\n\n**Do not let CT be the reason a crashing patient leaves the resus bay.** The scanner is a hostile environment: no airway kit, poor monitoring, and the patient is supine and alone. Stabilize, then image \u2014 or treat empirically.',
    citation: [1, 4, 10, 11, 20, 21],
    next: 'dysp-disposition',
    summary: 'CXR plus POCUS first for many; CT/CTPA only when stable enough and actionable.',
    safetyLevel: 'warning',
  },

  // ---------------------------------------------------------------------
  // MODULE 5 - DISPOSITION
  // ---------------------------------------------------------------------
  {
    id: 'dysp-disposition',
    type: 'question',
    module: 5,
    title: 'Disposition',
    body: 'Disposition follows oxygen requirement, work of breathing, trajectory, and cause.',
    options: [
      { label: 'Persistent distress, NIV/intubation, shock, rising CO2, high O2 need', description: 'ICU / resus admission', next: 'dysp-dispo-icu', urgency: 'critical' },
      { label: 'Improving but ongoing O2 need or unclear diagnosis', description: 'Admit/observe', next: 'dysp-dispo-admit' },
      { label: 'Resolved or mild, stable room air, clear plan', description: 'Discharge checklist', next: 'dysp-dispo-discharge' },
    ],
    citation: [1, 11],
    summary: 'ICU for support/escalation, admit for oxygen or uncertainty, discharge only if stable on room air with a clear plan.',
  },
  {
    id: 'dysp-dispo-icu',
    type: 'result',
    module: 5,
    title: 'ICU / Resus Admission',
    body: 'ICU/resus for NIV or intubation, persistent severe work of breathing, shock, rising CO2/acidosis, massive PE, severe asthma/COPD with exhaustion, SCAPE not rapidly improving, anaphylaxis needing infusion, or unclear diagnosis with unstable physiology.',
    recommendation: 'Escalate early. Dyspnea deterioration is often abrupt.',
    citation: [1, 4, 11],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'dysp-dispo-admit',
    type: 'result',
    module: 5,
    title: 'Admit / Observation',
    body: 'Admit or observe for a new oxygen requirement, persistent tachypnea, recurrent symptoms after treatment, pneumonia with risk features, COPD/CHF needing repeated therapy, PE workup/treatment, social inability to manage therapy, or diagnostic uncertainty that remains actionable.',
    recommendation: 'Use the cause-specific consult for final destination and orders.',
    citation: [11, 13, 14],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'dysp-dispo-discharge',
    type: 'result',
    module: 5,
    title: 'Discharge Checklist',
    body: 'Discharge only when: stable room-air oxygenation at rest and with ambulation as appropriate, work of breathing resolved or mild, clear diagnosis, durable treatment response, no high-risk alternate diagnosis, meds/equipment available, and return precautions given.\n\n**Return precautions:** worsening dyspnea, chest pain, syncope, fever/rigors, hemoptysis, new confusion, inability to speak full sentences, or oxygen saturation below the patient-specific threshold.',
    recommendation: 'Document ambulation/room-air status when relevant.',
    citation: [1, 2],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
];

export const DYSPNEA_HUB_NODE_COUNT = DYSPNEA_HUB_NODES.length;

export const DYSPNEA_HUB_MODULE_LABELS = [
  'Sick Check',
  'Rule In / Rule Out',
  'Rescue / Reassess',
  'Imaging',
  'Disposition',
];

export const DYSPNEA_HUB_CITATIONS: Citation[] = [
  { num: 1, text: 'Qaseem A, Etxeandia-Ikobaltzeta I, Mustafa RA, et al. Appropriate Use of Point-of-Care Ultrasonography in Patients With Acute Dyspnea in Emergency Department or Inpatient Settings: A Clinical Guideline From the American College of Physicians. Ann Intern Med. 2021;174(7):985-993. doi:10.7326/M20-7844' },
  { num: 2, text: "O'Driscoll BR, Howard LS, Earis J, et al. British Thoracic Society Guideline for oxygen use in adults in healthcare and emergency settings. Thorax. 2017;72(Suppl 1):ii1-ii90. doi:10.1136/thoraxjnl-2016-209729" },
  { num: 3, text: 'Wells PS, Anderson DR, Rodger M, et al. Derivation of a simple clinical model to categorize patients probability of pulmonary embolism. Thromb Haemost. 2000;83(3):416-420. PMID: 10744147' },
  { num: 4, text: 'Konstantinides SV, Meyer G, Becattini C, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism developed in collaboration with the ERS. Eur Heart J. 2020;41(4):543-603. doi:10.1093/eurheartj/ehz405' },
  { num: 5, text: 'Kline JA, Courtney DM, Kabrhel C, et al. Prospective multicenter evaluation of the pulmonary embolism rule-out criteria. J Thromb Haemost. 2008;6(5):772-780. doi:10.1111/j.1538-7836.2008.02944.x' },
  { num: 6, text: 'Le Gal G, Righini M, Roy PM, et al. Prediction of pulmonary embolism in the emergency department: the revised Geneva score. Ann Intern Med. 2006;144(3):165-171. PMID: 16461960' },
  { num: 7, text: 'Righini M, Van Es J, Den Exter PL, et al. Age-adjusted D-dimer cutoff levels to rule out pulmonary embolism: the ADJUST-PE study. JAMA. 2014;311(11):1117-1124. doi:10.1001/jama.2014.2135' },
  { num: 8, text: 'van der Hulle T, Cheung WY, Kooij S, et al. Simplified diagnostic management of suspected pulmonary embolism (the YEARS study): a prospective, multicentre, cohort study. Lancet. 2017;390(10091):289-297. doi:10.1016/S0140-6736(17)30885-1' },
  { num: 9, text: 'Aujesky D, Obrosky DS, Stone RA, et al. Derivation and validation of a prognostic model for pulmonary embolism (PESI). Am J Respir Crit Care Med. 2005;172(8):1041-1046. doi:10.1164/rccm.200506-862OC' },
  { num: 10, text: 'Al Deeb M, Barbic S, Featherstone R, et al. Point-of-care ultrasonography for the diagnosis of acute cardiogenic pulmonary edema in patients presenting with acute dyspnea: a systematic review and meta-analysis. Acad Emerg Med. 2014;21(8):843-852. doi:10.1111/acem.12435' },
  { num: 11, text: 'Metlay JP, Waterer GW, Long AC, et al. Diagnosis and Treatment of Adults with Community-acquired Pneumonia. An Official Clinical Practice Guideline of the ATS and IDSA. Am J Respir Crit Care Med. 2019;200(7):e45-e67. doi:10.1164/rccm.201908-1581ST' },
  { num: 12, text: 'MacDuff A, Arnold A, Harvey J; BTS Pleural Disease Guideline Group. Management of spontaneous pneumothorax: British Thoracic Society Pleural Disease Guideline 2010. Thorax. 2010;65(Suppl 2):ii18-ii31. doi:10.1136/thx.2010.136986. SUPERSEDED by BTS 2023 [21] and ERS/EACTS/ESTS 2024 [22] - retained only as the origin of the historical 2 cm size threshold.' },
  { num: 13, text: 'Global Initiative for Chronic Obstructive Lung Disease (GOLD). Global Strategy for the Prevention, Diagnosis and Management of COPD: 2026 Report. goldcopd.org' },
  { num: 14, text: 'Global Initiative for Asthma (GINA). Global Strategy for Asthma Management and Prevention: 2026 Update. ginasthma.org' },
  { num: 15, text: 'Byrne RA, Rossello X, Coughlan JJ, et al. 2023 ESC Guidelines for the management of acute coronary syndromes. Eur Heart J. 2023;44(38):3720-3826. doi:10.1093/eurheartj/ehad191' },
  { num: 16, text: 'Smith SW, Dodd KW, Henry TD, et al. Diagnosis of ST-elevation myocardial infarction in the presence of left bundle branch block with the modified Sgarbossa criteria. Ann Emerg Med. 2012;60(6):766-776. doi:10.1016/j.annemergmed.2012.07.119' },
  { num: 17, text: 'Sampson HA, Munoz-Furlong A, Campbell RL, et al. Second symposium on the definition and management of anaphylaxis: summary report - NIAID/FAAN symposium. J Allergy Clin Immunol. 2006;117(2):391-397. doi:10.1016/j.jaci.2005.12.1303. PMID: 16461139. NOTE: for current ED use apply the WAO 2020 two-criterion set [29] as operationalized in the 2023 practice parameter update [28].' },
  { num: 18, text: 'Weaver LK. Clinical practice. Carbon monoxide poisoning. N Engl J Med. 2009;360(12):1217-1225. doi:10.1056/NEJMcp0808891. PMID: 19297574' },
  { num: 19, text: 'Wright RO, Lewander WJ, Woolf AD. Methemoglobinemia: etiology, pharmacology, and clinical management. Ann Emerg Med. 1999;34(5):646-656. doi:10.1016/s0196-0644(99)70167-8. PMID: 10533013' },
  { num: 20, text: 'Creager MA, Barnes GD, Giri J, et al. 2026 AHA/ACC/ACCP/ACEP/CHEST/SCAI/SHM/SIR/SVM/SVN Guideline for the Evaluation and Management of Acute Pulmonary Embolism in Adults: A Report of the AHA/ACC Joint Committee on Clinical Practice Guidelines. Circulation. 2026;153(12):e977-e1051. doi:10.1161/CIR.0000000000001415. PMID: 41712677. CURRENT US STANDARD - replaces the massive/submassive vocabulary with Clinical Categories A-E.' },
  { num: 21, text: 'Roberts ME, Rahman NM, Maskell NA, et al; BTS Pleural Guideline Development Group. British Thoracic Society Guideline for pleural disease. Thorax. 2023;78(Suppl 3):s1-s42. doi:10.1136/thorax-2022-219784. PMID: 37433578' },
  { num: 22, text: 'Walker S, Hallifax R, Ricciardi S, et al. Joint ERS/EACTS/ESTS clinical practice guidelines on adults with spontaneous pneumothorax. Eur Respir J. 2024;63(5):2300797. doi:10.1183/13993003.00797-2023. PMID: 38806203. Concurrently published: Eur J Cardiothorac Surg. 2024;65(5):ezae189. PMID: 38804185.' },
  { num: 23, text: 'Januzzi JL Jr, Chen-Tournoux AA, Christenson RH, et al. N-Terminal Pro-B-Type Natriuretic Peptide in the Emergency Department: The ICON-RELOADED Study. J Am Coll Cardiol. 2018;71(11):1191-1200. doi:10.1016/j.jacc.2018.01.021. PMID: 29544601' },
  { num: 24, text: 'Heidenreich PA, Bozkurt B, Aguilar D, et al. 2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure. Circulation. 2022;145(18):e895-e1032. doi:10.1161/CIR.0000000000001063. PMID: 35363499' },
  { num: 25, text: 'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021. Crit Care Med. 2021;49(11):e1063-e1143. doi:10.1097/CCM.0000000000005337. PMID: 34605781. Strong recommendation AGAINST qSOFA as a single screening tool.' },
  { num: 26, text: 'Prescott HC, Antonelli M, Alhazzani W, et al. Surviving Sepsis Campaign: International Guidelines for the Management of Sepsis and Septic Shock 2026. Crit Care Med. 2026;54(4):725-812. doi:10.1097/CCM.0000000000007075. Concurrently published in Intensive Care Med. 2026. doi:10.1007/s00134-026-08361-1' },
  { num: 27, text: 'Dodd KW, Zvosec DL, Hart MA, et al. Electrocardiographic Diagnosis of Acute Coronary Occlusion Myocardial Infarction in Ventricular Paced Rhythm Using the Modified Sgarbossa Criteria. Ann Emerg Med. 2021;78(4):517-529. doi:10.1016/j.annemergmed.2021.04.036. PMID: 34172301' },
  { num: 28, text: 'Golden DBK, Wang J, Waserman S, et al. Anaphylaxis: a 2023 practice parameter update. Ann Allergy Asthma Immunol. 2024;132(2):124-176. doi:10.1016/j.anai.2023.09.015. PMID: 38108678' },
  { num: 29, text: 'Cardona V, Ansotegui IJ, Ebisawa M, et al. World Allergy Organization Anaphylaxis Guidance 2020. World Allergy Organ J. 2020;13(10):100472. doi:10.1016/j.waojou.2020.100472. PMID: 33204386' },
  { num: 30, text: 'Chu DK, Kim LH, Young PJ, et al. Mortality and morbidity in acutely ill adults treated with liberal versus conservative oxygen therapy (IOTA): a systematic review and meta-analysis. Lancet. 2018;391(10131):1693-1705. doi:10.1016/S0140-6736(18)30479-3. PMID: 29726345' },
  { num: 31, text: 'Rochwerg B, Brochard L, Elliott MW, et al. Official ERS/ATS clinical practice guidelines: noninvasive ventilation for acute respiratory failure. Eur Respir J. 2017;50(2):1602426. doi:10.1183/13993003.02426-2016. PMID: 28860265' },
  { num: 32, text: 'Rao SV, O\'Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes. Circulation. 2025;151(13):e771-e862. doi:10.1161/CIR.0000000000001309. PMID: 40014670. CURRENT US STANDARD alongside the 2023 ESC guideline [15].' },
  { num: 33, text: "NICE NG39. Major trauma: assessment and initial management. Recommendations 1.3.4–1.3.6 and 1.4.1–1.4.2. https://www.nice.org.uk/guidance/ng39/chapter/recommendations ; Merck Manual Professional. Tension Pneumothorax. Updated October 2026. https://www.merckmanuals.com/professional/injuries-poisoning/thoracic-trauma/tension-pneumothorax" },
];
