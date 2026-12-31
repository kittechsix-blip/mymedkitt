import"./shared-ak41wf4b.js";var a=[{id:"dka-start",type:"question",module:1,title:"Suspected Diabetic Ketoacidosis — Diagnosis",body:`**Adult DKA requires all three domains:**
• Known diabetes or glucose ≥200 mg/dL.
• Blood beta-hydroxybutyrate ≥3.0 mmol/L (or urine ketones ≥2+ when blood testing is unavailable).
• Venous pH <7.3 and/or bicarbonate <18 mmol/L. [1]

Near-normal glucose does not exclude DKA, particularly with SGLT2 inhibitors, reduced intake, insulin use or pregnancy. Ketosis alone does not prove DKA; vomiting may cause a concurrent alkalosis. [Compare ketoacidosis causes](#/info/ab-lactate-ketones).

Related: [End-Tidal CO2: cut-offs for DKA, by study](#/tree/etco2/node/etco2-dka).`,citation:[1,2,3],options:[{label:"Confirmed DKA",description:"All three diagnostic domains met, including known diabetes with normal glucose",next:"dka-severity-assess",urgency:"critical"},{label:"Suspected DKA — Workup Needed",description:"Unclear lab findings or euglycemic presentation",next:"dka-workup-labs"},{label:"Alternative Diagnosis",description:"Hyperglycemia without ketonemia or acidosis",next:"dka-exclude"}],summary:"Use diabetes/glucose, ketones and acidosis together. Normal glucose does not exclude DKA.",safetyLevel:"warning"},{id:"dka-workup-labs",type:"info",module:1,title:"Diagnostic Workup — Laboratory Assessment",body:`Order venous blood gas, electrolytes/bicarbonate, glucose, quantitative blood beta-hydroxybutyrate, creatinine/BUN and potassium. Consider magnesium/phosphate, lactate, ECG, pregnancy testing and targeted infection investigations as indicated. [1]

**Beta-hydroxybutyrate ≥3.0 mmol/L establishes significant ketosis, not DKA by itself.** Interpret all three diagnostic domains. Urine nitroprusside strips do not measure beta-hydroxybutyrate and can underestimate early ketosis or remain positive during recovery. [Interpret ketones](#/info/ab-lactate-ketones).`,citation:[1,2,3],next:"dka-bohb-interpret",summary:"Measure blood ketones, glucose, acidosis and potassium together; do not diagnose from ketones alone.",skippable:!0},{id:"dka-bohb-interpret",type:"question",module:1,title:"Ketones Plus Clinical Context: Are DKA Criteria Met?",body:`Use all three domains: diabetes or glucose ≥200 mg/dL; beta-hydroxybutyrate ≥3.0 mmol/L (or urine ≥2+ if blood testing unavailable); pH <7.3 and/or bicarbonate <18 mmol/L. [1]

An isolated elevated ketone result does not identify diabetic versus alcoholic/starvation ketoacidosis. In a suspicious early or partially treated case, repeat testing and assess mixed disorders. [Compare causes](#/info/ab-lactate-ketones).`,citation:[1,2],options:[{label:"All DKA domains met",next:"dka-severity-assess",urgency:"critical"},{label:"Incomplete or uncertain criteria",next:"dka-moderate-ketosis"},{label:"Alternative cause established",next:"dka-exclude"}],summary:"Confirm all three DKA domains; if uncertain, reassess rather than excluding on one value."},{id:"dka-moderate-ketosis",type:"question",module:1,title:"Ketosis with Uncertain Cause",body:`Review diabetes, missed insulin, SGLT2 inhibitors, alcohol, vomiting and reduced intake. Check acid-base status, serial blood ketones, glucose, lactate and kidney function. Normal glucose or alcohol use does not exclude DKA. DKA and AKA may coexist. [1]

If clinically concerning or acidotic, observe and repeat testing while evaluating other causes; do not discharge from a single ketone/glucose result.`,citation:[2,10,11],options:[{label:"DKA confirmed on reassessment",next:"dka-severity-assess"},{label:"Euglycemic DKA confirmed",next:"dka-euglycemic"},{label:"Alternative or mixed cause: continue assessment",next:"dka-alt-ketosis"}],summary:"Use the whole presentation and serial results, not glucose cutoffs alone, to separate causes.",safetyLevel:"warning"},{id:"dka-alt-ketosis",type:"result",module:1,title:"Alternative or Mixed Ketoacidosis",body:`Alcoholic or starvation ketoacidosis can cause substantial ketonemia. Alcohol use or normal glucose does not rule out concurrent DKA.

[Ketone interpretation and AKA management](#/info/ab-lactate-ketones) • [Find other acid sources](#/tree/acid-base/node/ab-etiology).

Uncomplicated AKA generally needs carbohydrate, thiamine and volume/electrolyte replacement, not routine insulin. If DKA is present, use the DKA protocol with potassium safeguards. Persistent uncertainty or acidosis needs monitored reassessment. [1][18]`,recommendation:"Treat the identified cause; do not exclude DKA from glucose or alcohol history alone. Reassess mixed causes and admit/observe when unresolved.",citation:[1,18],summary:"Differentiate AKA, starvation and concurrent DKA before choosing treatment.",safetyLevel:"warning"},{id:"dka-exclude",type:"result",module:1,title:"DKA Criteria Not Met: Reassess Alternatives",body:`If DKA criteria are not met, assess hyperglycemia without ketoacidosis, HHS or other acid sources. Anion gap alone is not an exclusion test. Early or partially treated disease and mixed acid-base states may require repeat testing. [1]

[Hyperglycemia evaluation](#/tree/hyperglycemia-ed) • [Acid-base cause assessment](#/tree/acid-base/node/ab-etiology). Persistent acidosis or diagnostic uncertainty warrants monitored reassessment.`,recommendation:"Treat the established cause; do not declare DKA excluded from one ketone, glucose or anion-gap result when clinical concern persists.",citation:[1,9],summary:"No confirmed DKA yet: assess alternatives and repeat tests when clinically indicated."},{id:"dka-severity-assess",type:"question",module:2,title:"DKA Severity Classification",body:`**DKA severity determines urgency, ICU admission, and management intensity.** [1]

**2024 Consensus Criteria (ADA/EASD/JBDS):**

| Severity | pH | HCO3 (mEq/L) | BOHB (mmol/L) | Altered Mental Status? |
|----------|-----|-----|-----|-----|
| **Mild** | 7.25-7.30 | 15-18 | 3-4 | No |
| **Moderate** | 7.00-7.24 | 10-14 | 4-6 | Variable |
| **Severe** | <7.00 | <10 | >6 | Often yes |

**Additional risk factors requiring ICU:**
• Osmolality >320 mOsm/kg (increased risk of cerebral edema in children)
• Presentation in shock (SBP <90, lactate >5, altered MS)
• Age >65 years
• Pregnancy
• Comorbidities (renal failure, cardiac disease, infection)

**Severe DKA pathway:** pH <7.0 or HCO3 <10 requires ICU admission, aggressive management, closer monitoring for complications.`,citation:[1,2,5],images:[{src:"images/dka/dka-pathophysiology.png",alt:"Diabetic ketoacidosis pathophysiology concept map",caption:"DKA pathophysiology: insulin deficiency → ketogenesis + hyperglycemia → osmotic diuresis → dehydration/electrolyte loss (Wikimedia Commons, CC BY-SA 4.0)"}],options:[{label:"Mild DKA",description:"pH 7.25-7.30, HCO3 15-18, alert and oriented",next:"dka-mild-insulin-choice"},{label:"Moderate DKA",description:"pH 7.00-7.24, HCO3 10-14",next:"dka-risk-factors",urgency:"urgent"},{label:"Severe DKA",description:"pH <7.00, HCO3 <10, or altered mental status",next:"dka-severe-pathway",urgency:"critical"}],summary:"Classify by pH/HCO3/BOHB: mild (7.25-7.30), moderate (7.00-7.24), severe (<7.00). Severe = ICU."},{id:"dka-risk-factors",type:"question",module:2,title:"Special Populations & Risk Factors",body:`**Certain populations have higher DKA mortality and require modified management:**

**Higher-risk groups:**
• **Hemodialysis patients:** Euvolemic/hypervolemic, cannot tolerate aggressive fluids, avoid K supplementation
• **Insulin pump users:** Rapid presentation, missed boluses cause rapid DKA
• **Pregnant patients:** DKA can occur at lower glucose (<200), higher fetal mortality, requires ICU/L&D coordination, continuous fetal monitoring
• **SGLT2i-associated:** Euglycemic DKA, may present at glucose 150-300, avoid SGLT2i permanently
• **New diabetes diagnosis:** Often presents with severe DKA; consider HHS overlap

**Comorbidity assessment:**
• Renal impairment (eGFR <30): slower glucose correction, K monitoring
• Heart failure: aggressive fluids increase decompensation risk
• Sepsis: additional ICU admission criterion
• Cerebrovascular disease: osmolality >320 increases stroke risk`,citation:[1,2,10,11],options:[{label:"Standard Risk",description:"No major comorbidities or special populations",next:"dka-precipitant-screen"},{label:"High Risk — Special Protocol Needed",description:"Pregnancy, HD, pump user, SGLT2i, severe comorbidity",next:"dka-special-protocol",urgency:"critical"}],summary:"Screen for HD, pregnancy, SGLT2i, pump user, HF — each requires modified fluid/insulin protocol.",safetyLevel:"warning"},{id:"dka-severe-pathway",type:"info",module:2,title:"Severe DKA — Immediate Management",body:`**Severe DKA (pH <7.0, HCO3 <10) requires aggressive, immediate intervention:**

**Immediate actions (parallel, do NOT delay):**
• **IV access:** Two large-bore IVs, continuous cardiac monitor
• **Labs:** VBG, CBC, BMP, lactate, BOHB, cultures, UA, EKG
• **Fluids:** **Normal saline** 500-1000 mL IV bolus over 30-60 min. Reassess HR, BP, perfusion.
• **Insulin:** NO insulin (bolus or drip) until serum K is above 3.5 mmol/L (HOLD if ≤3.5, replace potassium first). Once K is above 3.5, start the fixed-rate infusion at 0.1 U/kg/hr immediately (see Module 5). A 0.1 U/kg IV bolus is optional and only if starting the infusion will be delayed. [1]
• **Potassium:** Check K level STAT. If ≤3.5, HOLD insulin, replete K first, and start insulin only once K is above 3.5 (critical). If >3.5 to <5.0, start K repletion concurrent with insulin. [1]
• **Bicarbonate:** NOT routine at any pH — fluids, insulin and potassium are definitive and no trial has shown benefit. The 2024 ADA/EASD/JBDS/AACE/DTS consensus considers bicarbonate only if acidosis is severe (pH <7.0), superseding the 2009 pH <6.9 threshold. If given: **100 mmol (100 mL of 8.4%) in 400 mL sterile water — an ISOTONIC infusion — q2h until pH >7.0.** Do NOT push undiluted 8.4%. [1,12]

**Disposition:** ICU admission mandatory.
**Monitoring:** Reassess labs q1-2h initially.`,citation:[1,2,5],next:"dka-precipitant-screen",treatment:{firstLine:{drug:"Normal saline",dose:"500-1000 mL",route:"IV",frequency:"Bolus over 30-60 min",duration:"Initial resuscitation",notes:"Reassess HR, BP, perfusion after bolus. Repeat if needed."},alternative:{drug:"Sodium bicarbonate 8.4% (diluted to isotonic)",dose:"100 mmol (100 mL of 8.4%) in 400 mL sterile water",route:"IV",frequency:"Infuse over ~2 h; may repeat q2h until pH >7.0",duration:"Stop once pH >7.0; recheck VBG q2h",notes:"Not routine. Consider only if pH <7.0 per the 2024 ADA/EASD consensus (supersedes the 2009 pH <6.9 threshold). No mortality, cardiac or neurologic benefit has been demonstrated. Never push undiluted 8.4%."},monitoring:"Continuous cardiac monitor. Labs q1-2h. ICU admission mandatory."},summary:"pH <7.0 = immediate parallel resuscitation: 2 IVs, NS bolus, check K+ before insulin, ICU.",safetyLevel:"critical"},{id:"dka-special-protocol",type:"info",module:2,title:"Special Population Management Overview",body:`**High-risk populations require protocol modifications to prevent harm:**

**Hemodialysis patients:**
• Problem: Often euvolemic/hypervolemic; aggressive fluid resuscitation causes volume overload, pulmonary edema, hypertension
• Solution: Target fluid resuscitation carefully; may only need insulin + modest fluids + dextrose
• Insulin: Same 0.1 U/kg/hr drip protocol
• Dialysis: Consider during severe DKA for K removal, HCO3 correction, acidosis clearance
• Potassium: Very restricted; use [potassium acetate](#/drug/potassium-acetate/DKA) preferentially over KCl
• Resolution marker: Use BHB <0.6 mmol/L plus pH ≥7.3 or bicarbonate ≥18 mmol/L, not AG normalization (AG may not normalize in renal disease)

**SGLT2 inhibitor-associated & Euglycemic DKA:**
• Discontinue SGLT2i permanently — high recurrence risk
• Lower glucose threshold for suspicion (<200 acceptable)
• Same insulin + fluid protocol as classic DKA
• Earlier basal glargine to prevent recurrence

**Pregnancy:**
• Higher risk, lower glucose threshold
• Continuous fetal monitoring
• Obstetric & endocrinology co-management
• Insulin requirements rise through the second and third trimesters; expect higher doses than pre-pregnancy and titrate to response with obstetric and endocrinology input
• Avoid bicarbonate — not routine at any pH; consider only if pH <7.0 (2024 ADA/EASD), and then only as the isotonic 100 mmol-in-400 mL preparation

**Insulin pump users:**
• Rapid onset — often severe at presentation (4-8h from failure to severe DKA)
• [Detailed pump troubleshooting protocol](#/node/dka-insulin-pump) in Module 7
• Check pump function, infusion site, reservoir, tubing
• Aggressive insulin dosing (IV drip + basal glargine early)
• Decision: suspend pump vs continue with increased basal

**Details for each path available in Module 7.**`,citation:[1,10,11,13,14],next:"dka-precipitant-screen",summary:"HD = restrict fluids/K+. SGLT2i = permanently discontinue. Pregnancy = fetal monitoring + OB/endo.",safetyLevel:"warning"},{id:"dka-mild-insulin-choice",type:"question",module:2,title:"Mild DKA — Insulin Route Selection",body:`**Subcutaneous rapid-acting insulin is an evidence-based alternative to IV insulin for mild DKA.**

The 2024 ADA/EASD/JBDS Consensus and SQuID II trial support SC insulin for **uncomplicated mild DKA** in appropriate patients. [1][6]

**SC insulin eligibility criteria (ALL must be met):**
• pH ≥7.25 AND HCO3 ≥15 mEq/L (mild DKA only)
• BOHB ≤6 mmol/L
• Alert and oriented, able to tolerate PO
• Hemodynamically stable (no shock, SBP >90)
• No peritonitis, severe vomiting, or surgical abdomen
• No concern for impaired absorption (severe edema, hypoperfusion)
• Reliable patient/family for monitoring

**Benefits of SC insulin:**
• No IV insulin drip required → less ICU resource use
• Can be managed on medical floor or observation unit
• Similar resolution times in eligible patients (SQuID II trial)
• Easier transition to outpatient regimen

**When to choose IV insulin instead:**
• Any doubt about eligibility criteria
• Moderate-to-severe DKA (pH <7.25, HCO3 <15)
• Hemodynamic instability
• Unable to tolerate PO fluids
• Pregnancy, ESRD, or special populations`,citation:[1,6],options:[{label:"Eligible for SC Insulin",description:"Meets all criteria: mild DKA, stable, alert, tolerates PO",next:"dka-sc-insulin-protocol"},{label:"IV Insulin Required",description:"Does not meet SC criteria or provider preference",next:"dka-precipitant-screen",urgency:"urgent"}],summary:"SC insulin is an option for mild DKA (pH ≥7.25, stable, alert). All criteria must be met.",safetyLevel:"warning"},{id:"dka-sc-insulin-protocol",type:"info",module:2,title:"Subcutaneous Insulin Protocol for Mild DKA",body:`**Rapid-acting SC insulin is safe and effective for mild DKA when eligibility criteria are met.** [1][6]

**Initial Dose (Priming Bolus):**
• [Insulin lispro (Humalog)](#/drug/insulin-lispro/DKA SC priming): **0.3 U/kg SC** (max 30 units) — [Calculate dose](#/drug/insulin-lispro/DKA SC priming)
• Example: 70 kg patient → 21 units SC
• Give immediately after confirming eligibility
• Alternative: Insulin aspart (Novolog) same dosing

**Maintenance Dosing (choose one):**

**Option A — Hourly SC dosing:**
• [Insulin lispro](#/drug/insulin-lispro/DKA SC q1h): **0.1 U/kg SC every hour** — [Calculate dose](#/drug/insulin-lispro/DKA SC q1h)
• Example: 70 kg → 7 units q1h
• More frequent monitoring required

**Option B — Every-2-hour dosing (preferred):**
• [Insulin lispro](#/drug/insulin-lispro/DKA SC q2h): **0.2 U/kg SC every 2 hours** — [Calculate dose](#/drug/insulin-lispro/DKA SC q2h)
• Example: 70 kg → 14 units q2h
• Easier to manage, similar efficacy

**Monitoring (same as IV protocol):**
• Glucose: q1-2h until stable, then q2-4h
• K+ before each dose — **hold insulin if K+ ≤3.5 mEq/L**
• BMP: q2-4h (Na, K, Cl, HCO3)
• BOHB: q4h if available
• Continue until DKA resolution criteria met

**When glucose reaches 200-250 mg/dL:**
• Add D5W or D10W to IV fluids (or oral carbs if eating)
• Reduce rapid-acting SC insulin to 0.05 U/kg every hour or 0.1 U/kg every 2 hours, and continue until DKA resolves
• **Do NOT stop insulin for low glucose — give more dextrose**

**Transition to maintenance:**
• Once DKA resolved (see [DKA resolution criteria](#/node/dka-stopping-criteria)):
• Start [insulin glargine](#/drug/insulin-glargine/DKA basal) **0.25 U/kg SC** if not already given — [Calculate dose](#/drug/insulin-glargine/DKA basal)
• Continue rapid-acting insulin with meals
• Overlap SC rapid-acting × 1-2 hours after first basal dose

**Escalation to IV insulin:**
• If glucose not improving after 2-3 doses
• If clinical deterioration (worsening mental status, hemodynamic instability)
• If K+ ≤3.5 mEq/L (same as IV protocol — hold insulin, replete K+)`,citation:[1,6],next:"dka-precipitant-screen",treatment:{firstLine:{drug:"Insulin lispro (Humalog)",dose:"0.3 U/kg initial, then 0.2 U/kg q2h",route:"Subcutaneous",frequency:"Initial dose, then every 2 hours",duration:"Until DKA resolved (see [DKA resolution criteria](#/node/dka-stopping-criteria))",notes:"Alternative: 0.1 U/kg q1h after initial 0.3 U/kg bolus. Max initial dose 30 units. Aspart (Novolog) can substitute."},alternative:{drug:"Regular insulin SC (if rapid-acting unavailable)",dose:"0.3 U/kg initial, then 0.1-0.2 U/kg q2h",route:"Subcutaneous",frequency:"Every 2 hours",duration:"Until DKA resolved",notes:"Onset slower than lispro/aspart (30-60 min vs 15-30 min). Monitor closely. Rapid-acting preferred."},monitoring:"Glucose q1-2h. K+ before each dose (hold if ≤3.5). BMP q2-4h. Escalate to IV if not improving."},summary:"Lispro/aspart: 0.3 U/kg SC (max 30 units) → 0.2 U/kg q2h (or 0.1 U/kg q1h). Same K+ rules as IV.",safetyLevel:"warning"},{id:"dka-precipitant-screen",type:"info",module:3,title:'Common Precipitating Causes — "Five Is"',body:`**Common triggers for DKA — "Five Is" framework:** [1][2][3]

• **Infection (30-40%):** Most common. Bacterial infection in adults (UTI, aspiration pneumonia, meningitis), viral in children. Fever, WBC >20-25k, bands elevated, CRP >70, lactate >2.
• **Ischemia/Infarction:** Myocardial infarction, stroke, mesenteric ischemia. High mortality.
• **Insulin noncompliance (20-30%):** Missed injections, running out of insulin, deliberate reduction, cost/access issues.
• **Intoxication:** Alcohol withdrawal, cocaine, other drugs. Rare direct DKA cause but common precipitant of noncompliance.
• **Iatrogenic (10-20%):** Steroid use (high-dose corticosteroids, IVIG), SGLT2 inhibitors, some antipsychotics (clozapine), thiazide diuretics.

**~10% have no identifiable precipitant.** [1]

**Workup steps:**
1. History: Fever? Missed insulin? Recent medication changes? Alcohol use? Sick days?
2. Vitals: Fever, tachycardia, hypotension?
3. Labs from diagnostic workup: WBC, bands, lactate, UA for pyuria/nitrites, blood cultures, CXR
4. Abdominal exam: Severe pain out of proportion to mild ketoacidosis argues AGAINST DKA as primary cause`,citation:[1,2,3,7],next:"dka-infection-screen",summary:'Use "Five Is": Infection (30%), Insulin noncompliance, Ischemia, Intoxication, Iatrogenic (SGLT2i/steroids).',skippable:!0},{id:"dka-infection-screen",type:"question",module:3,title:"Red Flags for Infection?",body:`**DKA impairs immune function — infection may be underappreciated at presentation.**

**Red flags for occult infection:**
• Fever (any temp >38°C is abnormal in DKA and suggests infection)
• WBC >20-25k or <4k
• Bands >10% (left shift)
• Lactate >2 mmol/L (suggests tissue hypoperfusion/infection)
• CRP >70 mg/L (sensitive for bacterial infection)
• Band count ≥10 was the only admission lab that reliably predicted infection in DKA (sensitivity 100%, specificity 80%); total WBC did not [7]
• Any focal symptoms: dysuria, cough, throat pain, wound infection

**Sepsis screening:**
• qSOFA: altered mentation, SBP <100, RR ≥22 — if ≥2, sepsis likely
• Blood cultures ×2 if infection suspected
• Urinalysis + culture
• Chest X-ray if respiratory symptoms or any fever

**Important:** Absence of fever does NOT exclude infection in DKA — young, immunocompromised, or severe illness may blunt fever response.

**Look at the face, nose and palate.** Facial swelling, a numb cheek, eye signs or black tissue: open [Mucormycosis](#/tree/mucormycosis).`,citation:[1,2,7],options:[{label:"No Infection Red Flags",description:"Afebrile, normal WBC, normal lactate, no focal symptoms",next:"dka-precipitant-other"},{label:"Possible Infection",description:"Fever, elevated WBC/lactate, focal symptoms",next:"dka-infection-treatment",urgency:"critical"}],summary:"Any fever in DKA = infection until proven otherwise. Check WBC, lactate, NLR, cultures, UA, CXR."},{id:"dka-infection-treatment",type:"info",module:3,title:"Infection Management in DKA",body:`**Infection in DKA requires aggressive treatment — high mortality if missed.**

**Empiric antibiotics:**
• Do NOT wait for culture results — start empiric coverage immediately
• **Community-acquired:** [Ceftriaxone](#/drug/ceftriaxone/community-acquired) 1-2 g IV q24h + [azithromycin](#/drug/azithromycin/atypical-coverage) 500 mg IV/PO q24h (covers S. pneumoniae, atypicals, H. influenzae)
• **Hospital-acquired or immunocompromised:** Add [vancomycin](#/drug/vancomycin/gram-positive) 15-20 mg/kg IV q8-12h (MRSA coverage)
• **Aspiration concern:** Add [clindamycin](#/drug/clindamycin/anaerobic) 600 mg IV q6h or [metronidazole](#/drug/metronidazole/anaerobic) 500 mg IV q8h
• **Urinary symptoms:** [Fluoroquinolone](#/drug/ciprofloxacin/UTI) preferred if creatinine normal

**Sepsis management:**
• Aggressive fluids (may exceed typical DKA fluid targets in sepsis)
• Consider vasopressors if shock refractory to fluids (norepinephrine first-line)
• Source control: catheterize for UTI, possible imaging for source
• Repeat lactate in 2-4 hrs

**ICU admission criterion met.** Coordinate infectious disease consultation if not already involved.`,citation:[1,2,5],next:"dka-fluid-management",treatment:{firstLine:{drug:"Ceftriaxone + Azithromycin",dose:"Ceftriaxone 1-2 g + Azithromycin 500 mg",route:"IV",frequency:"Ceftriaxone q12-24h, Azithromycin q24h",duration:"5-7 days (adjust per culture)",notes:"Community-acquired coverage. Start immediately, do not wait for cultures."},alternative:{drug:"Vancomycin",dose:"15-20 mg/kg",route:"IV",frequency:"q8-12h (adjust for renal function)",duration:"Per culture results",notes:"Add for hospital-acquired, immunocompromised, or MRSA risk. Trough goal 15-20 mcg/mL."},pcnAllergy:{drug:"Levofloxacin + Vancomycin",dose:"Levofloxacin 750 mg + Vancomycin 15-20 mg/kg",route:"IV",frequency:"Levofloxacin q24h, Vancomycin q8-12h",duration:"Per culture results",notes:"Fluoroquinolone for beta-lactam allergy. Covers atypicals and gram-negatives."},monitoring:"WBC, procalcitonin, lactate q4-6h. Blood cultures before antibiotics. Repeat lactate in 2-4 hrs. Vancomycin troughs."},summary:"Start empiric antibiotics immediately — do NOT wait for cultures. CTX + azithro; add vanc if HAP/immunocompromised."},{id:"dka-precipitant-other",type:"question",module:3,title:"Other Precipitants",body:`**If infection excluded, assess for other triggers:**

**Insulin noncompliance:**
• Missed injections? Patient reports or history?
• Running out of insulin — cost, access, supply issues?
• Intentional reduction?
• Pump failure or disconnection?

**Medication-related (Iatrogenic):**
• Recent steroid initiation or high-dose (prednisone >20 mg/day)? [Dexamethasone](#/drug/dexamethasone/indication) or IV methylprednisolone?
• SGLT2 inhibitors (canagliflozin, dapagliflozin, empagliflozin)? → Permanent discontinuation
• Antipsychotics (clozapine > others)?
• Thiazide diuretics?

**Cardiac/Vascular ischemia:**
• Chest pain, EKG changes, elevated troponin?
• Stroke symptoms?
• Abdominal pain suggesting mesenteric ischemia?

**New diabetes diagnosis:**
• No prior known diabetes, presenting in DKA → often severe, consider HHS overlap, check osmolality
• Check C-peptide/autoimmune markers for type 1 vs type 2

**Alcohol withdrawal or intoxication:**
• History of heavy use, recent cessation?
• Tremor, autonomic instability?
• May also reflect noncompliance with insulin

**Unknown (10% of cases):**
• Supportive care, optimize insulin, monitor for late-presenting infection

**UTI in a diabetic:** [Gas in the kidney on CT](#/tree/adult-uti/node/uti-epn)`,citation:[1,2,3],options:[{label:"Insulin Noncompliance Identified",description:"Missed doses, cost, access issues, pump failure",next:"dka-noncompliance-address"},{label:"Medication-Related (Steroids, SGLT2i, Antipsych)",description:"New steroid, SGLT2i, or antipsychotic initiation",next:"dka-medication-adjust"},{label:"Ischemia or Infarction Suspected",description:"Chest pain, EKG changes, abdominal pain",next:"dka-ischemia-workup",urgency:"critical"},{label:"New Diabetes Diagnosis or Unknown Cause",description:"No prior history or precipitant unclear",next:"dka-fluid-management"}],summary:"Assess noncompliance (cost/access), SGLT2i/steroids, cardiac ischemia, new-onset DM, or substance use."},{id:"dka-noncompliance-address",type:"info",module:3,title:"Insulin Noncompliance — Management & Prevention",body:`**High recurrence risk in noncompliance-triggered DKA — requires intervention:**

**During acute phase:**
• Provide insulin pen/vial supply before discharge
• Refer to social work/case management for insulin access programs
• If cost is barrier: Samples from clinic, 340B pharmacy programs, manufacturer copay assistance programs
• If access/storage: Distribute to safe location, deliver to home

**Diabetes education:**
• Reinforce sick-day insulin rules: NEVER stop insulin, even if vomiting
• Recognition of early DKA symptoms (nausea, abdominal pain, dyspnea)
• Insulin storage, rotation, injection technique

**Follow-up plan:**
• Endocrinology or primary care within 1-2 weeks
• Consider insulin pump if basal-bolus noncompliance (single daily pump may improve adherence)
• Behavioral health assessment if intentional noncompliance

**Special consideration:** Recurrent DKA (>2 episodes/year) may indicate mental health crisis, substance use, or homelessness — screening essential. [1][5]`,citation:[1,5],next:"dka-fluid-management",summary:"High recurrence risk — ensure insulin supply, sick-day rules, and social work referral before discharge.",skippable:!0},{id:"dka-medication-adjust",type:"info",module:3,title:"Medication-Related DKA — Adjustments",body:`**Remove or modify offending agent if possible:**

**Steroids:**
• If high-dose (prednisone >20 mg/day): Taper rapidly if clinically feasible
• If essential (cancer, autoimmune): Continue, increase insulin doses significantly (may need 10-50% increase or more)
• Educate on insulin adjustment with steroid taper

**SGLT2 Inhibitors:**
• **PERMANENTLY discontinue** — euglycemic DKA recurrence risk very high [10][11]
• Document in allergy section: "SGLT2i-associated DKA"
• Switch to alternative agent (GLP-1 agonist, DPP-4 inhibitor, sulfonylurea if renal function adequate)
• Counsel on euglycemic DKA risk if SGLT2i restarted

**Antipsychotics:**
• If clozapine: Consider switch to other agent if DKA recurs
• Avoid if possible, but if essential for psychiatric stability: Continue with close monitoring
• Increase insulin doses

**Thiazides & Loop Diuretics:**
• May worsen hyperglycemia; consider alternative BP agent if possible
• ACE inhibitor or ARB preferred in diabetes

**Follow-up:** Ensure new medications are not restarted without endocrinology input.`,citation:[1,10,11],next:"dka-fluid-management",summary:"SGLT2i = permanently discontinue. Steroids = increase insulin significantly. Document as allergy.",safetyLevel:"warning"},{id:"dka-ischemia-workup",type:"info",module:3,title:"Ischemic Complications — Evaluation",body:`**DKA in setting of possible ischemia has very high mortality (~30-50%).**

**Myocardial infarction:**
• Troponin I or T (high sensitivity preferred) — check at 0, 3, 6 hours
• Serial EKG
• Echocardiography if ejection fraction uncertain (affects fluid management)
• Consider cardiology consultation
• Management: Cautious fluid resuscitation (HFrEF risk with aggressive fluids), insulin therapy, possible IABP/mechanical support

**Cerebral vascular accident:**
• Head CT (r/o hemorrhage) if altered MS or focal neuro findings
• Consider hyperglycemia as risk factor for worse stroke outcome
• Glucose control essential but avoid overcorrection (>50-70 mg/dL/hr glucose drop)

**Mesenteric ischemia:**
• Severe abdominal pain with minimal exam findings (pain out of proportion)
• Elevated lactate >5, worsening metabolic acidosis despite insulin therapy
• CT angiography abdomen/pelvis if suspicion high
• Surgery consultation if imaging confirms ischemia

**Mortality drivers:** Ischemic events account for 10-15% of DKA deaths. Early recognition and specialist input reduce mortality.`,citation:[1,2,5],next:"dka-fluid-management",summary:"DKA + ischemia = 30-50% mortality. Serial troponin, ECG, CT angio if mesenteric ischemia suspected.",safetyLevel:"critical"},{id:"dka-fluid-management",type:"info",module:4,title:"Fluid Resuscitation Strategy",body:`**Aggressive but careful IV fluid therapy is cornerstone of DKA management.** [1][2][8]

**Overall strategy:**
• Correct dehydration: Most DKA patients are 5-8L depleted (sometimes >10L in severe DKA)
• Target: Replace half deficit in first 8-12 hours, remainder over next 24 hours
• Monitor: Reassess HR, BP, urine output, perfusion q1-2h
• Adjust based on clinical response

**Fluid choice (UPDATED 2024 ADA/EASD/JBDS Consensus):**
• **Balanced crystalloid (LR, Plasmalyte) — PREFERRED FIRST-LINE when available:** 2024 consensus suggests balanced crystalloids over normal saline due to faster DKA resolution, less hyperchloremic acidosis (NAGMA), and shorter hospital LOS. [1][8]
• **Normal saline (0.9%) — acceptable alternative:** Long-standing first-line that remains appropriate per institutional preference. Higher NAGMA risk with large-volume use.
• Either is acceptable; institutional preference respected by 2024 ADA/EASD/JBDS guidelines.

**Initial bolus:**
• For volume depletion/shock: 500 mL-1 L IV bolus over 30-60 min (or 500-1000 mL/hr over 2-4 hours per 2024 consensus)
• Reassess hemodynamics, urine output
• Repeat bolus if needed to achieve HR <100-110, SBP >90-100
• Caution in heart failure, ESRD, pregnancy — use POCUS to assess intravascular volume vs edema

**Ongoing fluids after bolus:**
• Depends on glucose level — see next decision point`,citation:[1,2,8],next:"dka-glucose-threshold",treatment:{firstLine:{drug:"Lactated Ringers or Plasmalyte (balanced crystalloid)",dose:"500 mL-1 L bolus, then 150-200 mL/hr",route:"IV",frequency:"Bolus over 30-60 min, then continuous",duration:"Replace half deficit in 8-12 hrs, rest over 24 hrs",notes:"PREFERRED per 2024 ADA/EASD/JBDS consensus — faster DKA resolution, less NAGMA, shorter LOS vs NS. Goal HR <100-110, SBP >90-100. Caution in HF/ESRD."},alternative:{drug:"Normal saline 0.9%",dose:"500 mL-1 L bolus, then 150-200 mL/hr",route:"IV",frequency:"Same as balanced crystalloid",duration:"Same protocol",notes:"Acceptable alternative. Higher hyperchloremic acidosis (NAGMA) risk with large-volume infusion. Institutional preference respected."},monitoring:'HR, BP, UOP q1-2h. POCUS if HF/ESRD/pregnancy. Switch to "drop and split" when glucose <300.'},summary:"Balanced crystalloid (LR/Plasmalyte) preferred per 2024 consensus; NS acceptable. 500-1000 mL bolus, then 150-200 mL/hr. 5-8L depleted."},{id:"dka-glucose-threshold",type:"question",module:4,title:"Current Glucose Level?",body:`**Fluid composition changes based on glucose level to prevent hypoglycemia once acidosis resolves.**

**Glucose >300 mg/dL:**
• Continue **normal saline** at 150-200 mL/hr (or per urine output + insensible losses)
• Goal: Replace remaining deficit gradually
• NO dextrose yet

**Glucose <250 mg/dL:**
• This is the critical transition point in DKA
• **"Drop and Split":** Cut NS rate IN HALF + add [D10W](#/drug/dextrose/D10W) at equal rate
• Example: If on 200 mL/hr NS → switch to 100 mL/hr NS + 100 mL/hr D10W = 200 mL/hr total
• D10W is safe for peripheral IV (non-vesicant), can Y-site with NS
• Goal: Continue replacing deficit while providing dextrose to prevent hypoglycemia during insulin therapy
• Insulin therapy should NOT stop when glucose drops — reduce rate instead, use dextrose

**Special populations:**
• **Hemodialysis patient:** May require earlier switch to D10W (lower glucose tolerance), minimal NS (volume-overload risk)
• **Pregnancy:** Watch glucose closely — insulin demands increase, need frequent reassessment
• **Osmolality >320:** More cautious fluid resuscitation (cerebral edema risk); reduce rate to 100-150 mL/hr`,citation:[1,2,5],options:[{label:"Glucose >300 mg/dL",description:"Continue NS — no dextrose yet",next:"dka-ns-protocol"},{label:"Glucose ≤300 mg/dL",description:'"Drop and Split" — reduce NS, add D10W',next:"dka-drop-split-protocol"}],summary:'At glucose <=300: "Drop and Split" — cut NS in half, add D10W at equal rate. Never delay dextrose.',safetyLevel:"warning"},{id:"dka-ns-protocol",type:"info",module:4,title:"NS Protocol (Glucose >300)",body:`**Continue **normal saline** at 150-200 mL/hr.**

Monitoring:
• Recheck glucose q1-2h (expect 50-70 mg/dL/hr drop with insulin therapy running)
• UOP goal: 0.5-1 mL/kg/hr
• When glucose reaches ≤300 → **IMMEDIATELY switch to "Drop and Split"** (see next node)
• Do NOT delay dextrose addition — hypoglycemia risk as pH normalizes and insulin continues

Common error: Continuing NS after glucose drops below 300 → severe iatrogenic hypoglycemia despite ongoing acidosis. This is a critical transition point.

Re-evaluate: Any signs of volume overload (crackles, JVD, pulmonary edema)? Reduce rate to 100 mL/hr. Any hypotension despite fluids? Reassess for cardiogenic shock, sepsis, or need for vasopressors.`,citation:[1,5],next:"dka-potassium-check",summary:"Continue NS at 150-200 mL/hr. Switch to Drop and Split the moment glucose hits 300 — common error point.",safetyLevel:"warning"},{id:"dka-drop-split-protocol",type:"info",module:4,title:'"Drop and Split" Protocol (Glucose ≤300)',body:`**At glucose ≤300, implement the critical "Drop and Split" strategy:**

**Action:**
• CUT **normal saline** rate IN HALF
• ADD [D10W](#/drug/dextrose/D10W) at EQUAL rate to dropped NS rate
• Example: 200 mL/hr NS → becomes 100 mL/hr NS + 100 mL/hr D10W

**Why this works:**
• Continues deficit replacement with dextrose to prevent hypoglycemia
• Glucose keeps falling about 50-75 mg/dL/hr while the insulin infusion runs, so dextrose is needed to let insulin continue until the acidosis clears
• Allows insulin infusion to continue (CRITICAL) — stopping insulin can paradoxically worsen acidosis even if glucose normalized
• Once dextrose running, hypoglycemia risk minimal

**D10W peripheral IV safety:**
• D10W is NON-vesicant — safe for peripheral IV
• Can Y-site with NS in same line (preferred — fewer IVs)
• Do NOT use for CVL extravasation concern

**Reassessment every 1-2 hours:**
• If glucose <150 → increase D10W rate or decrease NS further
• If glucose >300 again → switch back to full-rate NS without dextrose

**Critical point:** This transition is where most iatrogenic hypoglycemia in DKA occurs. Earlier switch = safer.`,citation:[1,5],next:"dka-potassium-check",treatment:{firstLine:{drug:"Dextrose 10% (D10W) + Normal saline (reduced)",dose:"Cut NS rate in half + add D10W at equal rate",route:"IV",frequency:"Continuous",duration:"Until DKA resolved and tolerating PO",notes:"Example: 200 mL/hr NS becomes 100 mL/hr NS + 100 mL/hr D10W. D10W safe for peripheral IV."},alternative:{drug:"Dextrose 5% (D5W)",dose:'Same "drop and split" protocol',route:"IV",frequency:"Continuous",duration:"Until resolved",notes:"Lower dextrose concentration. Use if glucose still trending high despite D10W."},monitoring:"Glucose q1-2h. If glucose <150, increase D10W rate. If glucose >300, switch back to full NS. NEVER stop insulin for low glucose."},summary:"Cut NS in half, add D10W at equal rate. NEVER stop insulin for low glucose — increase dextrose instead.",safetyLevel:"critical"},{id:"dka-hemodialysis-fluid",type:"result",module:4,title:"Hemodialysis Patient — Fluid Protocol",body:`**Hemodialysis patients often euvolemic or hypervolemic — aggressive fluids cause harm:**

**Assessment:**
• POCUS or clinical exam: JVD, edema, crackles?
• Weight compared to dry weight
• Recent dialysis: When was last session? Any fluid removal?

**Modified fluid strategy:**
• Very cautious initial bolus: 250-500 mL NS only if hypotensive
• Maintenance: Minimal — often 50-100 mL/hr NS (smaller total than non-HD DKA)
• Often can omit separate fluids if on scheduled HD during DKA treatment

**Insulin + dextrose approach:**
• Start insulin drip per standard protocol (0.1 U/kg/hr)
• Add [D10W or D5W](#/drug/dextrose/) to provide calories/glucose without volume burden
• Minimal or no NS — insulin + dextrose often sufficient

**Potassium management:**
• Very restricted — no routine potassium (anuric patients cannot excrete it). Serum K still FALLS with insulin and acidosis correction, so recheck K q2h and replace cautiously only if K <3.5 mmol/L, with nephrology
• Use [potassium acetate](#/drug/potassium-acetate/DKA) if any supplementation necessary (preferred over KCl to reduce Cl load)

**Dialysis timing:**
• Consider dialysis during severe DKA (pH <6.9, K >6.5, bicarb <5) for acid/K removal and hemodynamic support
• Coordinate with nephrology

**Resolution:** Use BHB <0.6 mmol/L plus pH ≥7.3 or bicarbonate ≥18 mmol/L (not AG normalization) as stopping point.`,recommendation:"Minimal fluid resuscitation in HD patient. Insulin + dextrose protocol. Restricted K. Consider dialysis for severe DKA. Coordinate with nephrology.",citation:[1,2,14],summary:"HD patient: minimal fluids (risk pulm edema), restrict K+, use BOHB not AG for resolution, consider dialysis.",safetyLevel:"warning",treatment:{firstLine:{drug:"Regular insulin IV drip + Dextrose 10%",dose:"Insulin 0.1 U/kg/hr + D10W 50-100 mL/hr",route:"IV",frequency:"Continuous",duration:"Until BHB <0.6 mmol/L plus pH ≥7.3 or bicarbonate ≥18 mmol/L",notes:"Minimal NS. D10W provides glucose without volume burden. Primary therapy is insulin + dextrose."},alternative:{drug:"Normal saline (cautious)",dose:"250-500 mL bolus, then 50-100 mL/hr",route:"IV",frequency:"Only if hypotensive",duration:"Minimal total volume",notes:"AVOID aggressive fluids. Risk of pulmonary edema. May omit if on scheduled HD."},monitoring:"BOHB for resolution (not AG). K very restricted. Coordinate dialysis STAT if pH <6.9 or K >6.5. POCUS for volume status."}},{id:"dka-potassium-check",type:"question",module:5,title:"Serum Potassium Level — Check Before Insulin",body:`**Potassium is the MOST CRITICAL electrolyte in DKA — wrong management is fatal.**

**Paradox of DKA potassium:**
• Presents with NORMAL or HIGH potassium despite substantial total-body potassium deficit
• Why? Acidosis shifts K OUT of cells — ECF K appears high, but ICF K is LOW
• When insulin + bicarbonate given → K shifts BACK into cells → severe hypokalemia develops (risk of arrhythmia, cardiac arrest)
• Therefore: HOLD insulin if K ≤3.5 and start it only once K is above 3.5 (recheck before starting)

**Potassium tiers:**
**K ≤3.5 mEq/L (HYPOKALEMIA):** HOLD insulin. Replace potassium first and start insulin only once K is above 3.5 (recheck before starting). CRITICAL urgency. [1]
**K >3.5 to <5.0 mEq/L (NORMAL/MILD LOW):** Safe to start insulin WITH concurrent K repletion. [1]
**K ≥5.0 mEq/L (HYPERKALEMIA):** Safe to start insulin immediately (insulin will bring K down). [1]

**EKG findings correlate with danger:**
• K >6: peaked T-waves
• K >7: prolonged PR, widened QRS, atrial fibrillation possible
• Physiology: Insulin + bicarb will LOWER K further → life-threatening hypokalemia if started without K repletion

**ACTION:** If K ≤3.5, potassium chloride (KCl) or potassium acetate must be given BEFORE insulin infusion starts.`,citation:[1,2,5,12],options:[{label:"K ≤3.5 (HOLD insulin: replace first)",description:"HYPOKALEMIA — HOLD insulin",next:"dka-hypokalemia-protocol",urgency:"critical"},{label:"K >3.5 to <5.0 mEq/L",description:"Normal/mild low — start insulin WITH K repletion",next:"dka-insulin-start"},{label:"K ≥5.0 mEq/L",description:"Hyperkalemia — start insulin immediately",next:"dka-insulin-start"}],summary:"K+ ≤3.5: HOLD insulin. Replace potassium first and start insulin only once K+ is above 3.5 (recheck before starting); insulin with low K+ causes fatal arrhythmia.",safetyLevel:"critical"},{id:"dka-hypokalemia-protocol",type:"info",module:5,title:"Hypokalemia Management (K ≤3.5)",body:`**CRITICAL: Do NOT start insulin until K is above 3.5 — fatal arrhythmias if K falls further.**

**Aggressive potassium repletion:**
• **[Potassium chloride (KCl)](#/drug/potassium-chloride-iv/DKA) IV:** 10 mEq/hr — this is a RATE, not a concentration in the bag [1]
• Up to 10-20 mEq/hr ONLY with central venous access + continuous cardiac monitoring; peripheral ceiling is 10 mEq/hr at a maximum concentration of 40 mEq/L [1]
• Potassium acetate may be substituted if preferring to avoid Cl load
• Goal: Bring K above 3.5 mmol/L before insulin starts
• Check K q1-2h during repletion — often need 40-80 mEq to raise K by 0.5-1 mEq/L
• Do NOT trust estimates — must recheck lab

**Oral potassium (if tolerating PO):**
• [Potassium chloride oral solution](#/drug/potassium-chloride-oral/DKA) 20-40 mEq per dose (label limits: 40 mEq per dose, 200 mEq per 24 h); repeat only after rechecking K
• Much slower but useful adjunct if GI tolerant

**Cardiac monitoring:**
• Continuous monitor if possible
• Watch for peaked T-waves, prolonged PR
• Do NOT rely on EKG — renal or acid-base factors affect threshold

**When insulin becomes safe:**
• Once K is above 3.5, proceed to insulin protocol
• But continue aggressive K repletion SIMULTANEOUSLY
• Insulin lowers K rapidly once given — need replacement drip running during insulin infusion

**Time consideration:** May delay insulin 1-2 hours to replete K — this is appropriate and safer than rushing insulin with low K.`,citation:[1,5,12],next:"dka-k-repleted",treatment:{firstLine:{drug:"Potassium chloride (KCl)",dose:"10 mEq/hr IV (10-20 mEq/hr only via central line with cardiac monitor)",route:"IV",frequency:"Continuous infusion",duration:"Until K is above 3.5 mEq/L",notes:"This is a RATE, not a bag concentration. Peripheral maximum 10 mEq/hr (max concentration 40 mEq/L); 10-20 mEq/hr requires central access + continuous cardiac monitoring. HOLD insulin until K is above 3.5."},alternative:{drug:"Potassium chloride oral",dose:"40-60 mEq",route:"PO",frequency:"q2-4h",duration:"Adjunct to IV if tolerating PO",notes:"Slower absorption. Use as supplement to IV if patient tolerating oral intake."},monitoring:"Continuous cardiac monitor. K level q1-2h during aggressive repletion. EKG for peaked T-waves, prolonged PR. Do NOT start insulin until K is above 3.5."},summary:"KCl 10 mEq/hr IV (10-20 mEq/hr only via central line) until K+ is above 3.5. Do NOT start insulin until then — fatal arrhythmia risk.",safetyLevel:"critical"},{id:"dka-k-repleted",type:"info",module:5,title:"K Repleted — Now Safe for Insulin",body:`**Once K is above 3.5, insulin infusion can now be started safely.**

But REMEMBER: Insulin will lower K further. You must:
• Continue potassium supplementation DURING insulin therapy
• Target serum K 4-5 mEq/L during acute phase; withhold potassium once K ≥5.0 (normal renal function) [1]
• Check K q1-2h × 4-6 hrs, then q4h
• Adjust K supplementation based on trending

**Proceed to DKA insulin protocol (next node).**`,citation:[1,5],next:"dka-insulin-start",summary:"K+ now above 3.5: safe to start insulin, but continue K+ repletion concurrently. Target K+ 4-5 mEq/L; withhold potassium once K+ ≥5.0."},{id:"dka-insulin-start",type:"info",module:5,title:"Insulin Infusion Protocol",body:`**Standard DKA insulin regimen:**

**Dosing:**
• [Regular insulin](#/drug/regular-insulin/DKA) IV infusion: **0.1 U/kg/hr** (starting dose; the 2024 consensus doses by weight and states no maximum rate, so apply a cap only if your local protocol sets one)
• Example: 70 kg patient → 7 U/hr. 100 kg patient → 10 U/hr.
• Prepare: 100 units insulin in 100 mL normal saline = 1 U/mL solution. Use dedicated insulin drip IV (separate from fluid lines if possible to avoid delays in rate adjustment)

**Bolus insulin (optional, consider if):**
• 10 U IV bolus of regular insulin IF any of:
  - Severe hyperkalemia (K >6.5) — insulin helps drive K into cells
  - Severe acidosis (pH <6.9 or BOHB >15)
  - Significant delay to drip establishment
• Bolus is NOT required if drip starting immediately

**Titration:**
• Goal: Glucose drop 50-70 mg/dL per hour [1]
• Reassess glucose q1-2h
• If glucose dropping too slowly (<50 mg/dL/hr): Increase drip to 0.15 U/kg/hr or 15-20 U/hr
• If glucose dropping too fast (>100 mg/dL/hr): Decrease drip; increase dextrose rate

**When glucose reaches ~250 mg/dL:**
• Reduce insulin to 0.05 U/kg/hr (holding rate, roughly 5 U/hr for 100 kg patient)
• Continue until acidosis resolved (see stopping criteria)

**Critical rule:** NEVER stop insulin even if glucose <100 — give MORE DEXTROSE instead. Continue insulin until acid-base normalized.`,citation:[1,2,5],next:"dka-basal-insulin",treatment:{firstLine:{drug:"Regular insulin",dose:"0.1 U/kg/hr",route:"IV continuous infusion",frequency:"Continuous drip",duration:"Until DKA resolved (see [DKA resolution criteria](#/node/dka-stopping-criteria))",notes:"Mix 100 U in 100 mL NS (1 U/mL). Max 15 U/hr. Reduce to 0.05 U/kg/hr when glucose <250."},alternative:{drug:"Regular insulin bolus",dose:"10 units",route:"IV push",frequency:"Once (optional)",duration:"Single dose before drip",notes:"Consider if K >6.5, pH <6.9, or delay to drip. Not required if drip starts immediately."},monitoring:"Glucose q1-2h. Goal drop 50-70 mg/dL/hr. K level q2h. NEVER stop insulin for low glucose. Give dextrose instead."},summary:"Regular insulin 0.1 U/kg/hr IV. Goal glucose drop 50-70/hr. NEVER stop insulin — give dextrose instead.",safetyLevel:"critical"},{id:"dka-basal-insulin",type:"info",module:5,title:"Early Basal Insulin (Glargine)",body:`**Give basal insulin on admission — this is critical to prevent recurrent DKA.**

**Timing:** Administer [insulin glargine](#/drug/insulin-glargine/DKA basal) within first 6-12 hours of DKA presentation. Do NOT wait until glucose normalized or acidosis resolved.

**Dosing:**
• **Known diabetes on insulin:** Use home insulin glargine dose if known (or home total daily insulin × 0.5 if not on glargine)
• **New diagnosis or dose unknown:** 0.25 U/kg once daily (example: 70 kg → 17-18 units once daily)
• Some experts use 0.3 U/kg for new diagnosis
• Starting glargine is SEPARATE from IV insulin drip — not calculated from drip rate

**Why so early?**
• IV insulin drip stops once acidosis resolves, but patient still has insulin requirement
• Basal insulin prevents relapse (DKA recurrence common if basal not given)
• Provides 24-hour coverage while transitioning from drip

**Administration:**
• [Insulin glargine (Lantus, Basagam)](#/drug/insulin-glargine/) SC daily (preferred: evening, or AM if long-acting preferred)
• Can overlap with IV drip — no problem

**Transition planning (later, see Module 6):** Transition from drip to basal + bolus SC insulin once patient eating and stable.`,citation:[1,5,14,17],next:"dka-electrolytes-monitor",treatment:{firstLine:{drug:"Insulin glargine (Lantus)",dose:"0.25 U/kg",route:"Subcutaneous",frequency:"Once daily",duration:"Ongoing (discharge on this)",notes:"Give within 6-12 hrs of admission. Use home dose if known. Can overlap with IV drip."},alternative:{drug:"Insulin detemir (Levemir)",dose:"0.25-0.3 U/kg",route:"Subcutaneous",frequency:"Once or twice daily",duration:"Ongoing",notes:"Alternative long-acting. May require BID dosing. Less preferred in acute DKA."},monitoring:"Continue IV drip until DKA resolved. Give basal at least 2 hrs before stopping drip. Glucose q4-6h once on SC insulin only."},summary:"Give glargine 0.25 U/kg SC within 6-12h of admission — prevents rebound DKA when IV drip stops."},{id:"dka-electrolytes-monitor",type:"info",module:6,title:"Electrolyte Management & Monitoring",body:`**Aggressive potassium and phosphate/magnesium repletion is essential to prevent complications.**

**Potassium Target:**
• Goal: Maintain K 4-5 mEq/L during acute DKA; withhold potassium once K ≥5.0 (normal renal function) [1]
• Aggressive repletion: [Potassium acetate](#/drug/potassium-acetate/DKA) IV (preferred over KCl to reduce chloride load and NAGMA risk) or [potassium chloride](#/drug/potassium-chloride-iv/DKA)
• IV: add 20-30 mEq of potassium per LITRE of IV fluid — a CONCENTRATION in the bag, not an hourly rate [1]
• Infusion RATE ceiling is separate: 10 mEq/hr peripherally (max 40 mEq/L), 10-20 mEq/hr only with central access + continuous cardiac monitoring
• Oral potassium chloride 20-40 mEq per dose if tolerating PO (max 40 mEq per dose, max 200 mEq per 24 h); recheck K before repeating
• Check K q1-2h × 6 hours, then q4h minimum

**Magnesium & Phosphate:**
• Check both on admission and q4-6h during acute phase
• Repletion needed: Mg <1.5 mg/dL or Phos <1.5 mg/dL
• [Magnesium sulfate](#/drug/magnesium-sulfate/DKA): 1-2 g IV over at least 15 min, not faster than 150 mg/min per the label (recheck after 2-4 hrs)
• Phosphate repletion: NOT routine. Replace only for muscle weakness with phosphate <1.0 mmol/L. [1] IV: 20-30 mmol potassium phosphate added to replacement fluids. PO if tolerating: neutral phosphate tablets, 1-2 tablets (250-500 mg, about 8-16 mmol phosphorus) four times daily. Potassium content differs by product - oral neutral phosphate tablets are sodium-dominant (about 1.1 mEq K per tablet), while IV [potassium phosphate](#/drug/potassium-phosphate/DKA phosphate repletion) delivers 1.47 mEq K per mmol phosphorus (30 mmol = 44 mEq K). Count the salt's potassium against the potassium above Potassium content differs by product — oral neutral phosphate tablets are sodium-dominant (about 1.1 mEq K per tablet), while IV [potassium phosphate](#/drug/potassium-phosphate/DKA phosphate repletion) delivers 1.47 mEq K per mmol phosphorus (30 mmol = 44 mEq K). Count the salt's potassium against the potassium above
• Both common in DKA — 25-50% of patients are Mg/Phos depleted

**Thiamine (Vitamin B1):**
• Give [thiamine](#/drug/thiamine/DKA) 100 mg IV on admission — 25% of DKA patients are thiamine deficient [1]
• Prevents Wernicke encephalopathy if alcohol history

**Monitoring Schedule:**
• Glucose: q1-2h × 4h, then q2-4h
• BMP (Na, K, Cl, HCO3): q2-4h until improving, then q4-6h
• Mg, Phos, Ca: admission + q4-6h
• Lactate: q4h if elevated initially
• VBG: q2-4h to assess pH, HCO3 progress
• EKG: admission, and if K abnormal
• BOHB or serum ketones: q4-6h (optional but useful)

**Trend interpretation:**
• AG should decrease as insulin works (ketones being metabolized)
• HCO3 should rise gradually
• Glucose should drop 50-70 mg/dL/hr`,citation:[1,2,5],next:"dka-nagma-screen",treatment:{firstLine:{drug:"Potassium chloride or acetate",dose:"20-30 mEq per LITRE of IV fluid",route:"IV",frequency:"Continuous per K level",duration:"Throughout DKA treatment",notes:"CONCENTRATION in the bag, not an hourly rate. Target K 4-5 mEq/L; withhold potassium once K ≥5.0. Separate RATE ceiling: 10 mEq/hr peripheral, 10-20 mEq/hr only with central access + cardiac monitor."},alternative:{drug:"Magnesium sulfate",dose:"1-2 g",route:"IV",frequency:"Over 10-15 min, repeat PRN",duration:"Until Mg >1.5 mg/dL",notes:"Give if Mg <1.5 mg/dL. Recheck in 2-4 hrs. 25-50% of DKA patients are depleted."},monitoring:"K q1-2h x6h then q4h. Mg/Phos q4-6h. Glucose q1-2h. VBG q2-4h. EKG if K abnormal."},summary:"Target K+ >5 during treatment. Replace Mg/Phos if low. Give thiamine 100 mg IV on admission."},{id:"dka-nagma-screen",type:"question",module:6,title:"NAGMA (Hyperchloremic Acidosis) — Screen?",body:`**Normal anion gap metabolic acidosis (NAGMA) complicates ~30% of DKA cases as AG closes.**

**What is NAGMA?**
• Normal or low AG acidosis that develops as ketoacidosis improves
• Caused by: aggressive normal saline (chloride load), urinary bicarb losses, impaired renal excretion
• Delayed resolution — patient may seem "stuck" with persistent acidosis despite improving ketones

**Detection:**
• Calculate predicted final bicarb: **Predicted final HCO3 = Na - Cl - 10** (chloride is the anion replacing HCO3)
• Example: Na 140, Cl 110 → predicted final HCO3 = 140 - 110 - 10 = 20 mEq/L
• If this predicted value is <<20 (like 15-17), patient has NAGMA already or developing

**Risk factors:**
• High-dose normal saline infusion
• Hyperchloremia (Cl >110-115)
• Severe initial acidosis requiring large NS volumes
• Renal dysfunction

**Clinical significance:**
• Slows acidosis resolution (limits recovery to HCO3 ~18-20 despite resolved ketonemia)
• May require bicarbonate therapy to speed recovery
• Does NOT change DKA treatment but explains delayed recovery`,citation:[1,2],options:[{label:"No NAGMA Developing",description:"Cl <110, predicted final HCO3 >20, good AG closure",next:"dka-stopping-criteria"},{label:"NAGMA Present or Developing",description:"Hyperchloremia, predicted final HCO3 <20, slow HCO3 recovery",next:"dka-nagma-treatment"}],summary:"Check for hyperchloremic acidosis (Cl >110) delaying recovery. Predicted final HCO3 = Na - Cl - 10.",safetyLevel:"warning"},{id:"dka-nagma-treatment",type:"info",module:6,title:"NAGMA Treatment — IV Bicarbonate",body:`**If NAGMA present (Cl >110 or predicted final HCO3 <20), consider IV bicarbonate to speed resolution.**

**Timing:**
• Usually appears when initial acidosis improving (AG closing) and pH 7.15-7.30 range
• Can start IV bicarb once AG <12 and HCO3 rising
• Goal: Raise bicarb to >18-20

**Bicarbonate Dosing Options:**

**Option 1: Isotonic bicarbonate (preferred)**
• [Sodium bicarbonate](#/drug/sodium-bicarbonate/DKA) 250 mL of isotonic solution (150 mEq/L bicarb in 250 mL D5W) IV at 250 mL/hr
• Infuse until HCO3 >18-20
• Gentler, lower hypernatremia risk

**Option 2: Hypertonic bicarbonate (for urgent correction)**
• [Sodium bicarbonate](#/drug/sodium-bicarbonate/DKA) ampules: 50 mEq in 50 mL (8.4%) IV over 5-10 min
• Can repeat q2-4h if HCO3 still <18
• Higher hypernatremia risk — use cautiously

**Monitoring:**
• Check BMP q2-4h to assess HCO3 rise
• Watch sodium (risk of hypernatremia from bicarbonate)
• Continue insulin, K repletion, fluids
• Often can transition off drip once HCO3 >18

**Controversial — note the scope:** this node is about hyperchloremic NAGMA during DKA recovery, not the ketoacidosis itself. For the ketoacidosis, bicarbonate is not routine at any pH and the 2024 ADA/EASD consensus considers it only if pH <7.0 (superseding the 2009 pH <6.9). Practice for NAGMA varies (some treat at HCO3 <10, some not at all) and no outcome data support either. Use clinical judgment. [1]`,citation:[1,2,5,9],next:"dka-stopping-criteria",treatment:{firstLine:{drug:"Sodium bicarbonate isotonic",dose:"150 mEq in 250 mL D5W",route:"IV",frequency:"250 mL/hr",duration:"Until HCO3 >18-20",notes:"Preferred for NAGMA. Lower hypernatremia risk than hypertonic."},alternative:{drug:"Sodium bicarbonate 8.4% (hypertonic)",dose:"50 mEq (50 mL ampule)",route:"IV",frequency:"Over 5-10 min, repeat q2-4h PRN",duration:"Until HCO3 >18",notes:"For urgent correction. Higher hypernatremia risk. Use cautiously."},monitoring:"BMP q2-4h. Watch sodium for hypernatremia. Continue insulin and K repletion. Goal HCO3 >18-20."},summary:"IV bicarb for NAGMA once AG <12: isotonic preferred, hypertonic if urgent. Watch for hypernatremia."},{id:"dka-stopping-criteria",type:"info",module:6,title:"DKA Resolution — Stopping Insulin Infusion",body:`**Biochemical resolution:** blood beta-hydroxybutyrate <0.6 mmol/L **plus** venous pH ≥7.3 **or** bicarbonate ≥18 mmol/L. Glucose should ideally also be <200 mg/dL. Do not use urine ketones or anion-gap closure as the resolution criterion; hyperchloremic acidosis can persist after ketones improve. [1]

**Safe transition is a separate decision:** clinical stability, potassium safety, an individualized subcutaneous insulin plan, and basal insulin overlap for 1–2 hours before stopping IV insulin. Account for oral intake and ongoing illness; patients unable to eat still need an appropriate insulin/dextrose plan.

Continue glucose and electrolyte monitoring. Critical hypokalemia requires holding insulin and replacement, even if DKA has not resolved. Treat hypoglycemia promptly and adjust insulin/dextrose to maintain safety.

[Ketone interpretation](#/info/ab-lactate-ketones).`,citation:[1,2,4,5,16,17],next:"dka-disposition-plan",summary:"Resolution: BHB <0.6 plus pH ≥7.3 or bicarbonate ≥18. Separately ensure a safe SC transition and basal overlap."},{id:"dka-euglycemic",type:"result",module:7,title:"Euglycemic DKA Management",body:`**Euglycemic DKA: glucose <200 mg/dL with significant ketosis and metabolic acidosis in the appropriate diabetes/SGLT2 context. Use all three diagnostic domains; there is no lower glucose cutoff.**

**Presentation:**
• Minimal hyperglycemia (may be euglycemic or only mildly elevated) — easily missed!
• Nausea, vomiting, dyspnea, abdominal pain
• Risk factors: SGLT2 inhibitors (primary), insulin pump with reduced basal dose, GLP-1 use, illness with reduced eating
• Diagnosis: BOHB >3, pH <7.3, low-normal glucose

**Unique management:**

**Fluids:**
• Start [D10W or D5W](#/drug/dextrose/) immediately — do NOT wait for glucose to drop
• Euglycemic DKA requires dextrose infusion from the START (unlike classic DKA which waits for glucose 200-300)
• **Normal saline** at 100-150 mL/hr PLUS [D10W](#/drug/dextrose/) at 100-150 mL/hr
• Goal: Prevent further glucose drop while treating acidosis

**Insulin:**
• 0.1 U/kg/hr IV drip (same as classic DKA)
• Titrate to pH/HCO3 improvement, not glucose
• Glucose may actually decrease during early treatment (insulin + dextrose in parallel manages this)

**Potassium & Electrolytes:**
• Same aggressive approach as classic DKA
• Check K early and often

**Basal insulin:**
• [Insulin glargine](#/drug/insulin-glargine/DKA) 0.25 U/kg on admission

**CRITICAL: Discontinue SGLT2i permanently** — very high recurrence risk. Document as contraindication. [10][11]

**Disposition:** ICU admission if pH <7.15 or altered mental status. Many cases can be managed on monitored floor bed with closer monitoring.`,recommendation:"Start D10W immediately. IV insulin 0.1 U/kg/hr. Aggressive K repletion. Discontinue SGLT2i permanently. Monitor closely for late hypoglycemia.",citation:[10,11,13],summary:"Euglycemic DKA: start D10W IMMEDIATELY (do not wait). SGLT2i = permanently discontinue. Easily missed.",safetyLevel:"critical",treatment:{firstLine:{drug:"Dextrose 10% (D10W) + Normal saline",dose:"D10W 100-150 mL/hr + NS 100-150 mL/hr",route:"IV",frequency:"Continuous",duration:"Until acidosis resolved",notes:"Start D10W IMMEDIATELY in euglycemic DKA. Do NOT wait for glucose drop. Run in parallel with NS."},alternative:{drug:"Regular insulin IV drip",dose:"0.1 U/kg/hr",route:"IV continuous",frequency:"Continuous",duration:"Until DKA resolved",notes:"Same protocol as classic DKA. Titrate to pH/HCO3, not glucose. Give with D10W."},monitoring:"Glucose q1-2h (risk of hypoglycemia). K q2h. BOHB q4-6h. Discontinue SGLT2i permanently."}},{id:"dka-intubation",type:"info",module:7,title:"Intubation in DKA — Avoid if Possible",body:`**Intubation in DKA is HIGH RISK and generally avoided unless absolutely necessary.** [5]

**Why avoid intubation:**
• Removal of spontaneous hyperventilation → paradoxical CO2 retention and acidosis worsening
• Positive pressure ventilation increases PEEP → worse acidosis
• Risk of post-intubation hypotension despite fluids (loss of sympathetic tone)
• Aspiration risk if altered MS or vomiting
• Prolongs ICU stay

**Indications for intubation (rare in pure DKA):**
• Loss of airway protective reflexes + inability to protect
• Respiratory failure (RR >35-40 with fatigue, inadequate gas exchange on ABG)
• Severe altered mental status with risk of aspiration
• Aspiration event already occurred
• Septic shock requiring pressors (not DKA alone)

**If intubation unavoidable:**

**Preoperative management:**
• AGGRESSIVE pre-intubation resuscitation — 1-2L fluid bolus if not already given
• [Intravenous bicarbonate](#/drug/sodium-bicarbonate/DKA): Not routine — consider only if pH <7.0 (2024 ADA/EASD, superseding the 2009 pH <6.9), given as 100 mmol in 400 mL sterile water (isotonic), not an undiluted push
• Correct severe hyperkalemia (K >6.5) with insulin bolus

**Drug selection:**
• Induction: [Ketamine](#/drug/ketamine/induction) preferred (maintains BP, does not worsen acidosis)
• Avoid propofol (myocardial depression), avoid theophylline derivatives

**Ventilation post-intubation:**
• High minute ventilation (MV): 12-18 L/min to maintain hyperventilation 
• Large ETT: ≥7.5 to allow high tidal volumes without excessive pressure
• Mode: Assist-control (not pressure-limited)
• PEEP: Minimize (0-5 cm H2O)

**Monitoring:** Frequent ABGs (q30min × 2h, then q1-2h), K monitoring, sedation adequate to allow hyperventilation`,citation:[1,2,5],next:"dka-disposition-plan",treatment:{firstLine:{drug:"Ketamine",dose:"1-2 mg/kg",route:"IV push",frequency:"Single induction dose",duration:"Induction only",notes:"Preferred induction agent. Maintains BP and does not worsen acidosis. AVOID propofol."},alternative:{drug:"Sodium bicarbonate (pre-intubation)",dose:"50-100 mEq",route:"IV",frequency:"Prior to intubation",duration:"Single dose",notes:"Not guideline-endorsed and not routine. Consider only if pH <7.0 (2024 ADA/EASD consensus, superseding the 2009 pH <6.9), given as 100 mmol of 8.4% sodium bicarbonate in 400 mL sterile water (isotonic), never an undiluted push. Intended to blunt the acidosis worsening from loss of hyperventilation. Recheck pH."},monitoring:"ABG q30min x2h then q1-2h. High MV (12-18 L/min). Minimize PEEP (0-5 cm H2O). Large ETT (>=7.5)."},summary:"Avoid intubation if possible — loss of hyperventilation worsens acidosis. Use ketamine if unavoidable.",safetyLevel:"critical"},{id:"dka-recurrent",type:"result",module:7,title:"Recurrent DKA (Prior Episode)",body:`**Recurrent DKA (≥2 episodes in 12 months) is a marker of adherence, psychiatric, or social problems with very high mortality (~5-10% per episode).**

**Management differs from first presentation:**

**Acute phase:**
• Same insulin protocol (0.1 U/kg/hr drip or higher if needed)
• Aggressive K repletion — maintain K >5 throughout
• TREAT NAGMA aggressively with IV bicarbonate (more likely to develop in recurrent cases)
• Higher threshold for ICU admission — coordinate psychiatry/social work early

**Basal insulin intensification:**
• Significantly uptitrate [insulin glargine](#/drug/insulin-glargine/DKA) at discharge
• May need 0.4-0.5 U/kg/day (higher than standard new-onset doses)
• Consider basal-bolus therapy (basal glargine + meal-time rapid-acting insulin)
• Consider insulin pump if on MDI (some patients adhere better to pump)

**Addressing root cause:**
• **Psychiatric evaluation:** Screen for depression, bipolar disorder, anxiety — DKA often triggered by psychiatric crisis or substance use
• **Behavioral health referral:** Therapy, crisis plan, medication optimization
• **Social work:** Address food insecurity, housing, healthcare access, insurance
• **Substance use screening:** Alcohol, opioids, stimulants — may precipitate missed insulin doses
• **Provider continuity:** Assign primary care and endocrinology team to reduce fragmentation

**Education:**
• Intensive diabetes education (some patients benefit from home health nursing)
• Sick-day rules written down and reviewed
• Emergency contact numbers — encourage use before ER visit

**Disposition:** Admission to monitored bed (or ICU if severe). Psychiatry, case management, and endocrinology consults mandatory before discharge. Discharge directly to outpatient support (not home alone).`,recommendation:"ICU or monitored admission. Aggressive basal insulin uptitration. Psychiatry evaluation and referral. Social work intervention. Address adherence barriers. Endocrinology continuity.",citation:[1,5],summary:"Recurrent DKA = psychiatric/social crisis marker. Uptitrate glargine, mandate psych eval and social work."},{id:"dka-hd-patient-result",type:"result",module:7,title:"Hemodialysis Patient — Detailed Protocol",body:`**HD patients with DKA have unique needs: euvolemia/hypervolemia, limited K tolerance, accelerated correction possible via dialysis.**

**Pathophysiology:**
• Usually euvolemic or hypervolemic — aggressive fluids cause pulmonary edema, hypertensive crisis
• K does NOT drain into dialysate if K concentration in bath = patient K (thus K may rise despite dialysis if not on low-K bath)
• Acidosis can be corrected rapidly via hemodialysis (HCO3 diffusion and lactate clearance)

**Fluid management:**
• MINIMAL: 250-500 mL NS bolus only if hypotensive (SBP <90)
• Maintenance: 50-100 mL/hr NS at most, often no separate NS infusion
• Primary therapy: Insulin + dextrose

**Insulin:**
• 0.1 U/kg/hr IV drip (standard)
• Once glucose <300 → switch to D10W (minimal NS)
• Do NOT restrict insulin based on glucose alone — titrate to acid-base improvement

**Potassium:**
• VERY restrictive — do NOT supplement potassium even if K 4.5-5.5 (high end normal)
• May only need [potassium acetate](#/drug/potassium-acetate/DKA) if K <3.0 (rare)
• Use LOW-potassium dialysate bath (usually 1-2 mEq/L)
• Coordinate dialysis K bath with nephrology

**Dialysis integration:**
• Schedule dialysis within first 4-6 hours of DKA diagnosis if available
• Hemodialysis rapidly corrects K, H+, and metabolic acidosis (much faster than IV therapy alone) [1]
• Dialysate composition: Low K bath (1 mEq/L) + bicarb bath 35-40 mEq/L
• May need higher blood flow (300-400 mL/min) during DKA

**Resolution criteria (differ from non-HD):**
• Use **BHB <0.6 mmol/L plus pH ≥7.3 or bicarbonate ≥18 mmol/L** as resolution marker (not AG normalization — AG may not close with renal disease)
• May discharge when BOHB <1, able to eat, K stable, prior bicarb level achieved
• pH <7.30 acceptable if trending up and BOHB very low

**Disposition:** Monitored bed (ICU if severe). Nephrology co-management. Dialysis as first-line for severe DKA (pH <6.9, K >6.5).`,recommendation:"Minimal fluid resuscitation. Insulin + dextrose protocol. Restrict K. Coordinate dialysis STAT for K/acid removal. Use the [DKA resolution criteria](#/node/dka-stopping-criteria). Nephrology co-management.",citation:[1,2,14],treatment:{firstLine:{drug:"Regular insulin IV + Dextrose 10%",dose:"Insulin 0.1 U/kg/hr + D10W when glucose <300",route:"IV",frequency:"Continuous",duration:"Until BHB <0.6 mmol/L plus pH ≥7.3 or bicarbonate ≥18 mmol/L",notes:"Primary therapy. Minimal fluids. Titrate insulin to pH/HCO3, not glucose."},alternative:{drug:"Hemodialysis (urgent)",dose:"Low K bath (1-2 mEq/L) + bicarb bath 35-40 mEq/L",route:"HD circuit",frequency:"Single session, may extend",duration:"3-4 hours or until stable",notes:"First-line for severe DKA (pH <6.9, K >6.5). Blood flow 300-400 mL/min. Coordinate with nephrology."},monitoring:"BOHB for resolution (not AG). Very restricted K supplementation. POCUS for volume. Nephrology co-management."},summary:"HD DKA: insulin + D10W, minimal NS, restrict K+, low-K dialysate, use blood-ketone plus pH/bicarbonate resolution criteria (not AG).",safetyLevel:"warning"},{id:"dka-disposition-plan",type:"question",module:7,title:"Disposition Planning",body:`**DKA severity, presence of complications, and social stability determine discharge vs admission level.**

**ICU admission criteria:**
• pH <7.1 or HCO3 <10 (severe DKA)
• Altered mental status (GCS <13)
• Respiratory distress (RR >30, O2 requirement, considered for intubation)
• Hemodynamic instability (SBP <90 despite fluids, need vasopressors)
• Complications: myocardial infarction, stroke, mesenteric ischemia, sepsis
• Recurrent DKA or behavioral/psychiatric crisis
• Age >65 with comorbidities
• Pregnancy
• ESRD/HD patient
• Osmolality >320

**Monitored floor bed criteria:**
• Mild-moderate DKA (pH 7.00-7.30, HCO3 10-18)
• Stable hemodynamics
• Alert and oriented
• No acute complications
• Social stability (home support, follow-up capability)

**Step-down to general floor (rare, usually still needs monitoring):**
• Well-controlled glucose on SC insulin
• Eating well
• No complications
• Very mild presentation (pH >7.25 only)

**Discharge direct from ED (extremely rare):**
• Very mild DKA (pH ~7.25-7.30, minimal symptoms)
• Reliable patient, good support system
• Can follow up within 24 hours with primary care + endocrinology
• Most DKA patients should be admitted for monitoring`,citation:[1,2,5],options:[{label:"ICU Admission",description:"Severe DKA, complications, hemodynamic instability, altered MS",next:"dka-icu-orders",urgency:"critical"},{label:"Monitored Floor Admission",description:"Moderate DKA, stable hemodynamics, alert, no complications",next:"dka-floor-orders"},{label:"Consider Discharge Planning",description:"Very mild DKA, excellent adherence history, strong support",next:"dka-discharge-planning"}],summary:"ICU if pH <7.1, altered MS, shock, ischemia, pregnancy, or ESRD. Most DKA = monitored floor minimum."},{id:"dka-icu-orders",type:"result",module:7,title:"ICU Admission Orders",body:`**ICU-level DKA management:**

**Monitoring:**
• Continuous cardiac monitor, pulse oximetry, capnography if intubated
• Arterial line if shock or severe acidosis (pH <6.9)
• Hourly vitals, UOP q1h, neuro q1h
• Labs: VBG/ABG q1-2h × 4h, then q2-4h. BMP q2h × 6h then q4h. Lactate q4h. BOHB q4-6h

**Medications:**
• [Regular insulin IV drip](#/drug/regular-insulin/DKA): 0.1 U/kg/hr (adjust per protocol)
• [Insulin glargine](#/drug/insulin-glargine/DKA) 0.25-0.3 U/kg SC daily (given on admission)
• [Potassium chloride or acetate IV](#/drug/potassium-chloride-iv/DKA): 10 mEq/hr IV if K ≤3.5 (10-20 mEq/hr only via central line with cardiac monitor); once K is above 3.5, 20-30 mEq per LITRE of IV fluid, target K 4-5
• **Normal saline or balanced crystalloid**: IV bolus then maintenance (or switch to D10W once glucose <300)
• [Magnesium sulfate](#/drug/magnesium-sulfate/DKA): 1-2 g IV once if Mg <1.5
• [Thiamine](#/drug/thiamine/DKA): 100 mg IV on admission
• [Sodium bicarbonate](#/drug/sodium-bicarbonate/DKA) is NOT routine — consider only if pH <7.0 (2024 ADA/EASD): 100 mmol in 400 mL sterile water (isotonic) q2h until pH >7.0

**Consultations:**
• Endocrinology (mandatory)
• Nephrology if ESRD/HD or worsening Cr
• Cardiology if troponin elevated or EKG abnormal
• Infectious disease if sepsis confirmed
• Psychiatry if recurrent DKA or suicidal ideation

**Disposition trigger:** When stable (pH >7.25, HCO3 >15, glucose controlled, tolerating PO), stepdown to monitored floor; discharge when all stopping criteria met.`,recommendation:"ICU admission. Hourly reassessment. Insulin + aggressive electrolyte repletion. Endocrinology, and specialist consultations as indicated. Serial labs q1-4h.",citation:[1,2,5],summary:"ICU orders: insulin drip + glargine, aggressive K+, NS/D10W, thiamine, bicarb only if pH <7.0 (not routine). Labs q1-2h.",treatment:{firstLine:{drug:"Regular insulin IV drip",dose:"0.1 U/kg/hr",route:"IV continuous",frequency:"Continuous, adjust per glucose",duration:"Until DKA resolved",notes:"Reduce to 0.05 U/kg/hr when glucose <250. Never stop for hypoglycemia, give D10W instead."},alternative:{drug:"Insulin glargine (basal)",dose:"0.25-0.3 U/kg",route:"Subcutaneous",frequency:"Once daily",duration:"Give on admission, continue at discharge",notes:"Give within 6-12 hrs. Must overlap with IV drip by 2+ hrs before stopping drip."},monitoring:"Continuous cardiac monitor. VBG/ABG q1-2h x4h then q2-4h. BMP q2h x6h then q4h. K q1-2h. Glucose q1-2h. UOP q1h."}},{id:"dka-floor-orders",type:"result",module:7,title:"Monitored Floor Admission Orders",body:`**Moderate DKA on monitored medical floor:**

**Monitoring:**
• Continuous cardiac monitor + continuous pulse oximetry
• Vitals q2h, UOP q1h
• Labs: VBG/ABG q2-4h initially, then q4-6h. BMP q2-4h × 6h then q6h. Lactate q4-6h initially.
• Neuro checks q2-4h (watch for cerebral edema — rare but catastrophic)

**Medications:**
• [Regular insulin IV drip](#/drug/regular-insulin/DKA): 0.1 U/kg/hr IV (adjust per glucose response)
• [Insulin glargine](#/drug/insulin-glargine/DKA) 0.25 U/kg SC daily (given on admission)
• [Potassium chloride or acetate IV](#/drug/potassium-chloride-iv/DKA): 20-30 mEq per LITRE of IV fluid per K level (target K 4-5; withhold if K ≥5.0)
• **Normal saline** then [D10W](#/drug/dextrose/) per "drop and split" protocol
• [Magnesium sulfate](#/drug/magnesium-sulfate/DKA): 1-2 g IV if Mg low
• [Thiamine](#/drug/thiamine/DKA): 100 mg IV on admission

**Consultations:**
• Endocrinology (routine, can consult next business day if needed)
• Case management/social work (address precipitants, discharge planning)
• Psychiatry if recurrent DKA or mental health concern

**Diet/Activity:**
• NPO until tolerating PO and glucose <250
• Once able to eat: start meal-associated insulin (regular or rapid-acting 2-4U with meals)
• Add sliding scale (2-4 U per 50 mg/dL glucose >150)

**Discharge criteria:**
• All DKA stopping criteria met (see [DKA resolution criteria](#/node/dka-stopping-criteria))
• Stable glucose on SC insulin ×2-4 doses
• Patient education completed
• Follow-up arranged (endocrinology within 1-2 weeks, PCP within 1 week)
• Discharge medications and sick-day rules provided`,recommendation:"Admit to monitored floor. Insulin + electrolyte protocol. Endocrinology and case management consults. Discharge when stopping criteria met + patient stable on SC insulin.",citation:[1,2,5],summary:"Floor orders: insulin drip, glargine, K+ repletion, D10W protocol, labs q2-4h. Discharge when all criteria met.",treatment:{firstLine:{drug:"Regular insulin IV drip",dose:"0.1 U/kg/hr",route:"IV continuous",frequency:"Continuous",duration:"Until DKA resolved",notes:"Reduce to 0.05 U/kg/hr when glucose <250. Switch to D10W per drop-and-split protocol."},alternative:{drug:"Potassium chloride or acetate",dose:"20-30 mEq per LITRE of IV fluid",route:"IV",frequency:"Continuous per K level",duration:"Target K 4-5 mEq/L throughout treatment",notes:"CONCENTRATION in the bag, not an hourly rate. Withhold potassium once K ≥5.0. Acetate preferred to reduce chloride load."},monitoring:"Continuous cardiac monitor. VBG q2-4h then q4-6h. BMP q2-4h x6h then q6h. Glucose q1-2h. Neuro q2-4h."}},{id:"dka-insulin-pump",type:"question",module:7,title:"Insulin Pump User — Troubleshooting & Management",body:`**Pump users develop DKA RAPIDLY — often 4-8 hours from pump failure to severe DKA.**

**Why pump DKA is different:**
• No long-acting basal insulin depot — rely 100% on continuous delivery
• Pump failure = complete insulin deficiency within hours
• Often MORE severe at presentation (pH <7.0 common)
• Rapid onset ketosis masks early symptoms

**STEP 1: Troubleshoot the pump system:**

**Infusion site inspection:**
• Check insertion site for erythema, induration, leakage, blood in tubing
• Kinked or dislodged cannula? (most common cause)
• Lipohypertrophy at site? (causes erratic absorption)
• How long since site change? (>3 days = high failure risk)

**Reservoir/cartridge check:**
• Is there insulin remaining?
• Is insulin cloudy, discolored, or expired?
• Air bubbles in reservoir or tubing?

**Pump device inspection:**
• Battery status?
• Any alarm history? (occlusion, low reservoir, delivery failure)
• Is pump showing active basal delivery?
• Review bolus history — missed meal boluses?

**Tubing check:**
• Kinks, disconnections, or cracks?
• Primed after cartridge change?

**STEP 2: Immediate management decision:**`,citation:[1,2,5,14],options:[{label:"Pump Malfunction Identified",description:"Site failure, occlusion, empty reservoir, device error",next:"dka-pump-malfunction",urgency:"critical"},{label:"Pump Functioning — Other Cause",description:"Pump appears normal, likely infection or other precipitant",next:"dka-pump-functioning"},{label:"Unknown — Treat Empirically",description:"Cannot assess pump or unclear cause",next:"dka-pump-empiric",urgency:"urgent"}],summary:"Pump DKA is rapid (4-8h to severe). Check site, reservoir, tubing, alarms. Suspend if any doubt."},{id:"dka-pump-malfunction",type:"question",module:7,title:"Pump Malfunction — Suspend vs Continue",body:`**When pump has clearly failed:**

**SUSPEND THE PUMP immediately** if:
• Site infection/abscess at insertion site
• Cannula completely dislodged or kinked
• Device error/alarm showing delivery failure
• Empty reservoir discovered
• Significant air in tubing
• Patient unable to manage pump during illness

**After suspending:**
• Remove infusion set and cap the reservoir
• Document pump settings (basal rates, correction factor, I:C ratio) for later
• Patient keeps pump for outpatient follow-up

**Start IV insulin protocol:**
• 0.1 U/kg/hr IV drip (standard DKA protocol)
• [Insulin glargine](#/drug/insulin-glargine/DKA) 0.25-0.3 U/kg SC within 6-12 hours
• Aggressive K+ repletion (pump users often severely K+ depleted)

**What about restarting the pump?**`,citation:[1,2,5],options:[{label:"Suspend Pump — IV Insulin Only",description:"Clear malfunction, start IV drip, transition to MDI or restart pump outpatient",next:"dka-pump-suspended",urgency:"critical"},{label:"Patient Wants to Restart Pump",description:"Fixed issue, experienced pump user, wants to resume",next:"dka-pump-restart-criteria"}],summary:"Suspend pump immediately if malfunction found. Document settings, remove set, start IV insulin drip."},{id:"dka-pump-suspended",type:"result",module:7,title:"Pump Suspended — IV Insulin Protocol",body:`**Pump OFF — manage as standard severe DKA:**

**Acute phase (IV insulin):**
• [Regular insulin drip](#/drug/regular-insulin/DKA) 0.1 U/kg/hr
• Aggressive fluid resuscitation (pump DKA often MORE dehydrated)
• [Potassium](#/drug/potassium-chloride-iv/DKA) repletion per protocol (goal K+ >5 during treatment)
• Switch to D10W when glucose <300

**Basal insulin bridge:**
• [Insulin glargine](#/drug/insulin-glargine/DKA) 0.25-0.3 U/kg SC within 6-12 hours
• This is CRITICAL — prevents rebound DKA when IV stopped
• If patient was on pump basal ~24 U/day → glargine ~20-24 U (slightly less, adjust for illness)

**Transition options:**

**Option A: Discharge on MDI (multiple daily injections):**
• Basal: Continue glargine at ~80% of pump total daily basal
• Bolus: [Insulin lispro](#/drug/insulin-lispro/DKA) or aspart with meals using patient's known I:C ratio
• Correction: Same correction factor patient used on pump
• Follow-up with endocrinology within 1 week to restart pump

**Option B: Restart pump before discharge:**
• Only if patient experienced, DKA fully resolved, and clear cause identified/fixed
• See pump restart criteria

**Documentation:**
• Record pump settings (basal rates by hour, I:C ratios, correction factor, active insulin time)
• Include pump brand/model for outpatient team
• Note suspected cause of failure`,recommendation:"Suspend pump. IV insulin 0.1 U/kg/hr. Glargine 0.25 U/kg SC within 6-12h. Transition to MDI or supervised pump restart. Endocrinology follow-up within 1 week.",citation:[1,2,5,14],summary:"Pump off: IV insulin drip + glargine SC bridge. Document pump settings for outpatient endo follow-up.",treatment:{firstLine:{drug:"Regular insulin IV + Insulin glargine SC",dose:"Drip 0.1 U/kg/hr + Glargine 0.25-0.3 U/kg",route:"IV continuous + SC daily",frequency:"Drip continuous, glargine once",duration:"Drip until DKA resolved, glargine ongoing",notes:"Give glargine within 6-12h of admission. Overlap drip x2h after glargine before stopping."},alternative:{drug:"Insulin lispro or aspart (bolus)",dose:"Per patient's I:C ratio",route:"SC",frequency:"With meals",duration:"Ongoing",notes:"Start when eating. Use patient's known pump settings for dosing."},monitoring:"Standard DKA monitoring. Document pump settings for outpatient team."}},{id:"dka-pump-restart-criteria",type:"result",module:7,title:"Pump Restart Criteria — Before Discharge",body:`**Restarting pump in hospital is ONLY appropriate if ALL criteria met:**

**Required criteria:**
• ✓ DKA fully resolved (see [DKA resolution criteria](#/node/dka-stopping-criteria))
• ✓ Patient alert, oriented, able to manage pump
• ✓ Clear cause of failure identified AND corrected
• ✓ Patient experienced pump user (>6 months on pump)
• ✓ Endocrinology approves restart
• ✓ New infusion set placed at DIFFERENT site
• ✓ Fresh insulin cartridge loaded
• ✓ Pump settings verified correct

**Contraindications to inpatient pump restart:**
• ✗ Site infection (needs 48-72h antibiotics before new site)
• ✗ Recurrent pump DKA (2+ episodes in 12 months)
• ✗ Patient overwhelmed, fatigued, or unable to focus
• ✗ Cause unclear — may recur
• ✗ Psychiatric crisis or intentional noncompliance
• ✗ No endocrinology input available

**If restarting:**
• Resume at ~80-90% of usual basal rate (illness increases insulin resistance but also infection risk)
• Correction boluses via pump
• Keep glargine dose on board for 12-24h overlap
• Monitor glucose q1-2h for first 6 hours
• Patient must have working pump supplies for home

**Discharge instructions:**
• New site every 2-3 days maximum
• Check ketones if glucose >300 or nausea/vomiting
• Sick-day rules: Do NOT suspend pump during illness
• Have backup insulin pens at home
• Low threshold to return if symptoms recur`,recommendation:"Only restart pump if ALL criteria met. Overlap with glargine x12-24h. Monitor q1-2h x6h. Ensure backup supplies and sick-day education. Endocrinology must approve.",citation:[1,2,5],summary:"Restart pump inpatient ONLY if all criteria met, endo approves, and cause clearly fixed. Otherwise MDI."},{id:"dka-pump-functioning",type:"info",module:7,title:"Pump Functioning — Investigate Other Causes",body:`**If pump appears to be working correctly, DKA was triggered by another cause:**

**Common causes in pump users with functioning pumps:**
• **Infection** — UTI, pneumonia, skin/soft tissue (most common)
• **Missed boluses** — meals without boluses (check pump history)
• **Illness-related insulin resistance** — basal rate inadequate during acute illness
• **Site absorption issues** — lipohypertrophy, scarring (pump "working" but insulin not absorbing)
• **Gastroparesis** — delayed gastric emptying causing mismatch between bolus and absorption

**Management:**
• Confirmed DKA: treat with IV insulin (or the SC rapid-acting protocol for mild-moderate DKA) per the standard pathway, including the potassium check. Pump-only correction is not a guideline DKA regimen
• If continuing pump:
  - Increase basal rate by 20-50% for illness
  - Correction boluses via pump q2-4h
  - Monitor closely — switch to IV if not improving in 4-6h
• If switching to IV: Suspend pump, standard IV protocol

**Pump history review (important!):**
• Download or review last 72h of pump data
• Look for missed meal boluses, suspended periods, site changes
• Basal delivery vs programmed — discrepancy = delivery failure

**Treat underlying precipitant per standard DKA protocol.**`,citation:[1,2,5],next:"dka-precipitant-screen",summary:"Pump working but DKA occurred — check for missed boluses, infection, or site absorption failure.",skippable:!0},{id:"dka-pump-empiric",type:"result",module:7,title:"Unknown Pump Status — Empiric Management",body:`**When pump status unclear or cannot be assessed:**

**Default approach: Suspend pump and start IV insulin**

Rationale: IV insulin gives predictable delivery and tight control during critical illness. Pump can be reassessed when patient stable.

**Steps:**
1. **Suspend pump** — remove infusion set, cap reservoir
2. **Document pump settings** if accessible (photo of settings screen helpful)
3. **Start IV insulin** 0.1 U/kg/hr
4. **Give basal glargine** 0.25 U/kg SC within 6-12h
5. **Standard DKA protocol** — fluids, K+, monitoring

**When patient stable:**
• Full pump interrogation (download history)
• Determine cause of DKA
• Decide: restart pump vs transition to MDI
• Endocrinology consultation

**Key point:** Do NOT let pump troubleshooting delay insulin therapy. If any doubt about pump function, start IV insulin immediately.

**Hybrid closed-loop systems (670G, 780G, t:slim Control-IQ, Omnipod 5):**
• These auto-adjust basal but can still fail
• Sensor failures cause algorithm to revert to preset basal (may be inadequate)
• Still suspend and use IV insulin during severe DKA
• Resume only after full resolution and system check`,recommendation:"Suspend pump if any uncertainty. Start IV insulin 0.1 U/kg/hr immediately. Give glargine 0.25 U/kg SC. Full pump assessment when patient stable.",citation:[1,2,5],summary:"When in doubt: suspend pump, start IV insulin immediately. Do NOT let troubleshooting delay treatment.",treatment:{firstLine:{drug:"Regular insulin IV drip",dose:"0.1 U/kg/hr",route:"IV continuous",frequency:"Continuous",duration:"Until DKA resolved",notes:"Do not delay for pump troubleshooting. Suspend pump and start IV."},alternative:{drug:"Insulin glargine (basal bridge)",dose:"0.25 U/kg",route:"SC",frequency:"Once",duration:"Within 6-12h of admission",notes:"Critical to prevent rebound DKA. Overlap with IV drip."},monitoring:"Standard DKA monitoring. Pump interrogation when patient stable. Endocrinology consult."}},{id:"dka-discharge-planning",type:"result",module:7,title:"Discharge Planning & Follow-Up",body:`**For very mild DKA (pH >7.25, HCO3 >15) in highly reliable patient with excellent support:**

**Discharge checklist (ALL must be met):**
• ✓ DKA resolved per stopping criteria (see [DKA resolution criteria](#/node/dka-stopping-criteria))
• ✓ Stable on SC basal + bolus insulin ×2-4 doses
• ✓ Electrolytes normal (K 3.5-5.5, Mg >1.5, Phos >1.5)
• ✓ Understanding of sick-day rules
• ✓ Adequate insulin supply (pens, vials, syringes, or pump supplies)
• ✓ Emergency glucagon kit or similar hypoglycemia rescue
• ✓ Reliable transportation
• ✓ Phone access for follow-up calls
• ✓ Identified prescriber (PCP or endocrinologist)

**Discharge medications:**
• [Insulin glargine](#/drug/insulin-glargine/maintenance) (basal) — dose from hospitalization
• Rapid-acting or regular insulin (bolus) — meal-time dosing
• Metformin or other agents if not contraindicated (often held during acute phase, restart if GFR adequate)

**Discharge education (written):**
• **Sick-day rules:** Never skip insulin even if unable to eat; use dextrose instead of meal
• **Hypoglycemia symptoms & glucagon use:** When to call 911 vs treat at home
• **Hyperglycemia warning signs:** Nausea, dyspnea, fruity breath — seek care immediately
• **Insulin administration:** Injection technique, storage, expiration
• **Dietary guidelines:** Regular meals, hydration, carbohydrate consistency
• **Exercise:** Adjust insulin for activity, carry fast carbs

**Follow-up (CRITICAL):**
• **Endocrinology:** Appointment within 2-4 weeks
• **Primary care:** Within 1 week
• **Diabetes educator:** Within 1-2 weeks (certified educators preferred)
• **Case management:** Phone call within 24 hours to confirm discharge arrangements

**Documentation:**
• Precipitant clearly documented
• Discharge summary includes basal + bolus insulin regimen, K level at discharge, glucose trend
• Copy to endocrinologist + PCP

**Return precautions (written & verbal):**
• Nausea/vomiting >2 episodes
• Dyspnea or chest pain
• Altered mental status
• Inability to take insulin or eat for 2+ hours
• Glucose >400 despite insulin
• Fever or signs of infection
• Any DKA symptoms: fruity breath, severe fatigue, abdominal pain`,recommendation:"Discharge to home with strong outpatient support. Insulin supply + glucagon kit. Written sick-day rules & warning signs. PCP + endocrinology within 1-2 weeks. Case management follow-up call within 24h.",citation:[1,2,5,15],summary:"Discharge only if all criteria met, insulin supply secured, sick-day rules taught, and follow-up within 1-2 weeks."}],b=["Diagnosis — Is This DKA?","Severity Assessment","Evaluate Precipitating Cause","Initial Resuscitation — Fluids","Insulin Management & Potassium","Electrolytes & Monitoring","Special Scenarios & Disposition"],c=[{text:"IV fluid bolus 500-1000 mL NS over 30-60 min for volume depletion/shock",nodeId:"dka-fluid-management"},{text:"Check K+ before starting insulin - hold insulin if K+ ≤3.5 mEq/L",nodeId:"dka-potassium-check"},{text:"Regular insulin infusion 0.1 units/kg/hr IV (max 15 U/hr) after K+ is above 3.5 mEq/L (never start insulin with K+ ≤3.5) — no routine bolus per 2024 ADA/EASD/JBDS consensus",nodeId:"dka-insulin-start"},{text:"Add dextrose to IV fluids when glucose drops to 200-250 mg/dL to prevent hypoglycemia",nodeId:"dka-glucose-threshold"},{text:"Potassium repletion 20-30 mEq/L in IV fluids if K+ >3.5 to <5.0 (avoid if K+ ≥5.0)",nodeId:"dka-potassium-check"},{text:"Check β-hydroxybutyrate (BOHB) ≥3 mmol/L to confirm DKA diagnosis",nodeId:"dka-bohb-interpret"},{text:"Repeat labs q2-4h: BMP, glucose, anion gap, BOHB until DKA resolved",nodeId:"dka-electrolytes-monitor"},{text:"DKA resolution (2025 ADA): glucose <250 + anion gap <12 + venous pH >7.3 + HCO₃ ≥18 + BOHB <0.6 mmol/L + basal insulin given + tolerating PO",nodeId:"dka-stopping-criteria"},{text:"Overlap insulin: continue IV insulin x1-2 hours after starting subcutaneous insulin",nodeId:"dka-stopping-criteria"},{text:"Identify and treat precipitant (infection most common) to prevent recurrence",nodeId:"dka-precipitant-screen"},{text:"PUMP USERS: Suspend pump if malfunction suspected — start IV insulin, do not delay for troubleshooting",nodeId:"dka-insulin-pump"}],d=[{num:1,text:"Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic Crises in Adults With Diabetes: A Consensus Report. Diabetes Care. 2024;47(8):1257-1275."},{num:2,text:"Farkas J. Diabetic Ketoacidosis (DKA). Internet Book of Critical Care (IBCC). Updated Sep 2025."},{num:3,text:"Dhatariya KK, Glaser NS, Codner E, Umpierrez GE. Diabetic ketoacidosis. Nat Rev Dis Primers. 2020;6(1):40."},{num:4,text:"Canadian Diabetes Association, Goguen J, Gilbert J. Hyperglycemic emergencies in adults. Can J Diabetes. 2013;37 Suppl 1:S72-6."},{num:5,text:"Long B, Willis GC, Lentz S, et al. Evaluation and Management of the Critically Ill Adult With Diabetic Ketoacidosis. J Emerg Med. 2020;59(3):371-383."},{num:6,text:"Griffey RT, Schneider RM, et al. SQuID II: Clinical and operational effectiveness of subcutaneous insulin protocol. Acad Emerg Med. 2025;32(1):61-71."},{num:7,text:"Slovis CM, Mork VG, et al. Diabetic ketoacidosis and infection: leukocyte count and neutrophil-to-lymphocyte ratio as early predictors. Am J Emerg Med. 1987;5(1):1-5."},{num:8,text:"Self WH, Evans CS, Jenkins CA, et al. Clinical Effects of Balanced Crystalloids vs Saline in Adults With Diabetic Ketoacidosis. JAMA Netw Open. 2020;3(11):e2024596."},{num:9,text:"Cardoso L, Vicente N, et al. Controversies in management of hyperglycaemic emergencies. Metabolism. 2017;68:43-54."},{num:10,text:"Rawla P, Vellipuram AR, et al. Euglycemic diabetic ketoacidosis: a diagnostic and therapeutic dilemma. Endocrinol Diabetes Metab Case Rep. 2017;2017:17-0081."},{num:11,text:"Long B, Lentz S, et al. Euglycemic diabetic ketoacidosis: Etiologies, evaluation, and management. Am J Emerg Med. 2021;44:157-160."},{num:12,text:"Kitabchi AE, Umpierrez GE, et al. Hyperglycemic crises in adult patients with diabetes: a practical approach. Diabetes Care. 2009;32(7):1335-43."},{num:13,text:"Mehta AE, Zimmerman R. Classic diabetic ketoacidosis and the euglycemic variant. Cleve Clin J Med. 2025;92(1):33-39."},{num:14,text:"Fayfman M, Pasquel FJ, Umpierrez GE. Management of Hyperglycemic Crises: Diabetic Ketoacidosis and Hyperglycemic Hyperosmolar State. Med Clin North Am. 2017;101(3):587-606."},{num:15,text:"EBMedicine. Diabetic Hyperglycemic Emergencies: A Systematic Approach to Diagnosis and Management. Emergency Medicine Practice. 2020;22(2):1-20."},{num:16,text:"American Diabetes Association. 16. Diabetes Care in the Hospital: Standards of Care in Diabetes—2025. Diabetes Care. 2025;48(Suppl 1):S321-S334."},{num:17,text:"Thammakosol K, et al. Early subcutaneous basal insulin with intravenous insulin infusion for DKA: systematic review and meta-analysis of RCTs. Diabetes Obes Metab. 2026."},{num:18,text:"McGuire LC et al. Alcoholic ketoacidosis. Emerg Med J. 2006;23:417-420. https://doi.org/10.1136/emj.2004.017590"}];export{a as DKA_NODES,b as DKA_MODULE_LABELS,c as DKA_CRITICAL_ACTIONS,d as DKA_CITATIONS};
