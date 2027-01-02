import"./shared-5v15kf1h.js";var a=[{id:"ed-start",type:"info",module:1,title:"Eating Disorders - Initial Assessment",body:`**Eating disorders** are psychiatric conditions with the highest mortality rate of any mental illness. The ED is often the first medical contact for complications [1].

[MARSIPAN Risk Assessment](#/calculator/marsipan-risk)

**Three main types:**
- **Anorexia Nervosa (AN):** Restriction, fear of weight gain, distorted body image
- **Bulimia Nervosa (BN):** Binge-purge cycles, often normal weight
- **ARFID:** Avoidant/Restrictive Food Intake Disorder - no body image disturbance

**Key ED presentations:**
- Bradycardia, hypotension, hypothermia
- Electrolyte abnormalities (hypokalemia, hypophosphatemia)
- Syncope, weakness, palpitations
- Dental erosions, parotid swelling (purging)
- Severe malnutrition, cachexia

**Critical point:** Medical instability takes precedence over psychiatric disposition. Stabilize first.`,citation:[1,2],calculatorLinks:[{id:"marsipan-risk",label:"MARSIPAN Risk Assessment"},{id:"bmi-severity",label:"BMI Severity Classification"}],next:"ed-type-assessment",summary:"Screen all ED patients with unexplained electrolyte abnormalities or weight loss for eating disorders"},{id:"ed-type-assessment",type:"question",module:1,title:"Eating Disorder Type Assessment",body:`**Distinguish the primary eating disorder type:**

**Anorexia Nervosa (Restrictive or Binge-Purge):**
- BMI <18.5 kg/m² (or <5th percentile in peds)
- Intense fear of gaining weight
- Distorted body image
- Restriction +/- purging behaviors

**Bulimia Nervosa:**
- Recurrent binge eating + compensatory behaviors
- Often normal or slightly elevated BMI
- Self-induced vomiting, laxatives, diuretics, excessive exercise

**ARFID (Avoidant/Restrictive Food Intake Disorder):**
- Significant nutritional deficiency or weight loss
- No body image disturbance or fear of weight gain
- Often sensory-based food avoidance

**Atypical AN:** Meets all criteria but BMI is not low (significant weight loss from higher baseline)

What is the predominant presentation?`,citation:[1,3],options:[{label:"Anorexia Nervosa / Restrictive",description:"Low BMI, restriction, fear of weight gain",next:"ed-an-vitals"},{label:"Bulimia / Purging Behaviors",description:"Binge-purge, often normal weight",next:"ed-bn-assessment"},{label:"ARFID / Other",description:"No body image disturbance, sensory avoidance",next:"ed-arfid-assessment"}],summary:"Classify as anorexia nervosa, bulimia nervosa, or ARFID — guides medical workup"},{id:"ed-an-vitals",type:"info",module:1,title:"Anorexia Nervosa - Vital Sign Red Flags",body:`**Anorexia Nervosa** causes adaptive physiological changes that can rapidly decompensate [1][2].

[MARSIPAN Risk Assessment](#/calculator/marsipan-risk)

**Vital Sign Red Flags (MEED 2022, RCPsych CR233):**

| Finding | High Risk Threshold |
|---------|--------------------|
| **Heart Rate** | <40 bpm (40-50 = high concern) |
| **QTc** | >460ms (female) / >450ms (male) |
| **Blood Pressure** | Systolic <90 mmHg |
| **Orthostatic Drop** | SBP drop >20 mmHg or HR rise >30 bpm |
| **Temperature** | <35.5°C (95.9°F) |
| **BMI** | <13 kg/m² (13-14.9 = high concern); peds use %median BMI <70% |

**Physical Exam Findings:**
- Lanugo (fine downy hair)
- Muscle wasting, loss of subcutaneous fat
- Acrocyanosis, cold extremities
- Peripheral edema (hypoalbuminemia)
- Russell sign (knuckle calluses from purging)

**ECG abnormalities:**
- Sinus bradycardia
- QTc prolongation (>450ms = high risk)
- U waves, ST changes`,citation:[1,2],calculatorLinks:[{id:"qtc-calculator",label:"QTc Calculator"}],next:"ed-complications",summary:"AN vital sign red flags: HR <40, SBP <90, temp <35.5°C, BMI <13 — high mortality risk",safetyLevel:"critical"},{id:"ed-bn-assessment",type:"info",module:1,title:"Bulimia Nervosa - Assessment",body:`**Bulimia Nervosa** often presents with complications from purging behaviors rather than low weight [1][3].

**Purging Methods & Complications:**

| Method | Complications |
|--------|---------------|
| **Vomiting** | Hypokalemia, metabolic alkalosis, dental erosions, Mallory-Weiss tears, esophageal rupture |
| **Laxatives** | Hypokalemia, metabolic acidosis, dehydration, cathartic colon |
| **Diuretics** | Hypokalemia, hyponatremia, volume depletion |
| **Ipecac** | Cardiomyopathy (emetine toxicity) - can be fatal |

**Physical Exam Findings:**
- Dental enamel erosion (perimylolysis)
- Parotid/salivary gland hypertrophy ("chipmunk cheeks")
- Russell sign (calluses on knuckles)
- Facial petechiae (from vomiting)

**Lab Abnormalities:**
- **Hypokalemia** (most common)
- Hypochloremic metabolic alkalosis (vomiting)
- Elevated amylase (salivary)
- Hypomagnesemia

**Cardiac risk:** QTc prolongation from hypokalemia - can cause Torsades de Pointes.`,citation:[1,3],calculatorLinks:[{id:"electrolyte-replacement",label:"Electrolyte Replacement Guide"}],next:"ed-complications",summary:"Bulimia: hypokalemia most common, metabolic alkalosis from vomiting, QTc risk from low K+",safetyLevel:"warning"},{id:"ed-arfid-assessment",type:"info",module:1,title:"ARFID - Assessment",body:`**ARFID (Avoidant/Restrictive Food Intake Disorder)** is characterized by nutritional deficiency without body image disturbance [3].

**Diagnostic Criteria:**
- Eating disturbance leading to:
  - Significant weight loss or failure to gain
  - Significant nutritional deficiency
  - Dependence on enteral feeding or supplements
  - Marked interference with psychosocial functioning
- NOT explained by food scarcity or cultural practice
- NOT due to AN/BN (no body image disturbance)
- NOT better explained by medical condition

**Common Presentations:**
- Sensory sensitivity (textures, colors, smells)
- Fear of choking or vomiting after food trauma
- General lack of interest in eating
- Highly selective/restrictive diet

**Medical Complications:**
- Same malnutrition complications as AN
- Specific deficiencies based on avoided foods
- Growth failure in children

**Key Difference from AN:** No fear of weight gain, no distorted body image.`,citation:[3],next:"ed-complications",summary:"ARFID: nutritional deficiency without body image distortion — same malnutrition complications as AN",skippable:!0},{id:"ed-complications",type:"question",module:2,title:"Medical Complications Assessment",body:`**Eating disorders affect every organ system.** Identify the primary complication requiring treatment [1][2].

**Cardiovascular:**
- Bradycardia, hypotension, orthostatic changes
- QTc prolongation, arrhythmias
- Pericardial effusion, CHF (refeeding)

**Metabolic/Electrolyte:**
- Hypokalemia, hypophosphatemia, hypomagnesemia
- Hypoglycemia
- Refeeding syndrome (phosphate, K+, Mg2+ drops)

**Hematologic:**
- Pancytopenia, anemia, leukopenia
- Bone marrow hypoplasia

**GI:**
- Gastroparesis, constipation
- Superior mesenteric artery (SMA) syndrome
- Mallory-Weiss tears, esophageal rupture

**Endocrine:**
- Amenorrhea, hypothalamic dysfunction
- Osteoporosis, stress fractures
- Sick euthyroid syndrome

What is the primary concern?`,citation:[1,2],options:[{label:"Cardiac Instability",description:"Bradycardia <40, QTc prolongation, syncope",next:"ed-cardiac",urgency:"critical"},{label:"Electrolyte Derangement",description:"Hypokalemia, hypophosphatemia, hypomagnesemia",next:"ed-electrolytes",urgency:"urgent"},{label:"Refeeding Syndrome Risk",description:"At risk before feeding, or new electrolyte decline/symptoms after nutrition",next:"ed-refeeding",urgency:"critical"},{label:"Stable - Proceed to Risk Stratification",description:"No acute medical emergency",next:"ed-risk-strat"}],summary:"Identify primary complication: cardiac instability, electrolytes, or refeeding syndrome risk"},{id:"ed-cardiac",type:"info",module:2,title:"Cardiac Complications",body:`**Cardiac complications** are the leading cause of death in eating disorders [1][2].

[QTc Calculator](#/calculator/qtc-calculator)

**Bradycardia:**
- Adaptive response to starvation (reduced metabolic demand)
- HR <40 bpm is HIGH RISK - may indicate decompensation
- Asymptomatic bradycardia still warrants monitoring
- Usually improves with nutritional rehabilitation

**QTc Prolongation:**
- **QTc >450ms = high risk for arrhythmia**
- Caused by hypokalemia, hypomagnesemia, hypocalcemia
- Can progress to Torsades de Pointes, sudden death
- Correct electrolytes promptly, but do not delay refeeding to do it

**Other Cardiac Findings:**
- Mitral valve prolapse (lost myocardial mass)
- Pericardial effusion (protein-calorie malnutrition)
- Cardiomyopathy (ipecac use)

**Management:**
- Continuous telemetry monitoring
- Correct electrolytes (K+ >3.5, Mg2+ >2.0)
- Avoid QTc-prolonging medications
- If HR <30 or symptomatic bradycardia: cardiology consult

**Refeeding can worsen cardiac function initially** - fluid shifts cause CHF risk.`,citation:[1,2],calculatorLinks:[{id:"qtc-calculator",label:"QTc Calculator"}],next:"ed-risk-strat",summary:"HR <40 (40-50 = high concern) or QTc >450ms: admit to telemetry; correct electrolytes without delaying refeeding",safetyLevel:"critical"},{id:"ed-electrolytes",type:"info",module:2,title:"Electrolyte Derangements",body:`**Electrolyte abnormalities** are common and potentially fatal [1][4].

**Electrolyte Replacement Guide**

**Hypokalemia (Most Common):**
- Causes: Vomiting, laxatives, diuretics, starvation
- Symptoms: Weakness, constipation, arrhythmias
- **K+ <3.0 mEq/L:** Urgent medical review, consider admission and cardiac monitoring; replace orally if tolerated. Consider IV if K+ <2.5 or oral doses are being vomited; beware overcorrection to hyperkalemia
- **K+ <2.5 mEq/L:** HIGH RISK for arrhythmia
- Target: K+ >3.5 mEq/L; correct while feeding is started, do not delay refeeding to reach it

**Hypophosphatemia:**
- Often normal or high-normal on presentation
- **DROPS PRECIPITOUSLY** with refeeding (shifts into cells)
- Causes: Respiratory failure, cardiac dysfunction, rhabdomyolysis, hemolysis
- **Phos <1.0 mg/dL:** Critical - IV replacement
- Prophylactic supplementation during refeeding

**Hypomagnesemia:**
- Coexists with hypokalemia (difficult to correct K+ without Mg2+)
- Mg2+ <1.5 mEq/L: Replace IV
- Also contributes to QTc prolongation

**Replacement Principles:**
1. Correct Mg2+ first (enables K+ correction)
2. Correct K+ to >3.5 mEq/L
3. Prophylactic phosphate with refeeding
4. Recheck levels q6-12h initially`,citation:[1,4],treatment:{firstLine:{drug:"Potassium Chloride",dose:"IV: 10 mEq/hr when K+ >2.5 mEq/L (max 200 mEq/24 h); up to 20 mEq/hr via central line on telemetry if K+ <2.5. Up to 40 mEq/hr ONLY if K+ <2.0 mEq/L with ECG changes or muscle paralysis, under continuous ECG monitoring with frequent K+ checks (max 400 mEq/24 h) | PO: 40-80 mEq/day divided",route:"IV (if K+ <3.0 or symptomatic) or PO",frequency:"Recheck q4-6h until stable",duration:"Until K+ >3.5 mEq/L",notes:"Do not exceed 10 mEq/hr via peripheral IV. Correct Mg2+ concurrently."},alternative:{drug:"Magnesium Sulfate",dose:"2g IV over 2 hours",route:"IV",frequency:"May repeat if Mg2+ <1.5",duration:"Until Mg2+ >2.0 mEq/L",notes:"Essential for refractory hypokalemia. Replace before/with potassium."},monitoring:"Telemetry, serial electrolytes q6-12h, ECG for QTc monitoring."},calculatorLinks:[{id:"electrolyte-replacement",label:"Electrolyte Replacement Guide"}],next:"ed-risk-strat",summary:"Correct hypokalemia, hypomagnesemia, and hypophosphatemia before refeeding",safetyLevel:"critical"},{id:"ed-refeeding",type:"info",module:2,title:"Established Refeeding Syndrome: Treatment",body:`**Established refeeding syndrome: adult rescue treatment**
New hypophosphatemia, hypokalemia or hypomagnesemia after nutrition restarts, especially with weakness, delirium, arrhythmia, respiratory failure or edema, requires monitored medical admission. Do not treat this as prevention alone. [6]

**1. Reduce the carbohydrate/calorie load**
If electrolytes drop precipitously or are difficult to correct, reduce CURRENT calories and grams of dextrose by about 50%, including oral/enteral/parenteral nutrition and IV dextrose in fluids or medications. For life-threatening electrolyte depletion or organ dysfunction, consider temporarily holding nutrition with the inpatient/critical-care and nutrition teams while stabilizing. This is an ASPEN rescue strategy written for general at-risk adults, not a universal reduction for every mild laboratory change. [6] Eating-disorder guidance differs: MEED (RCPsych CR233) states that if phosphate falls, intake should remain static, not be reduced, until it stabilises, because underfeeding carries its own mortality risk in anorexia nervosa. Replace phosphate and hold further calorie increases for a fall that corrects readily; reserve the 50% reduction for precipitous or hard-to-correct drops or organ dysfunction, decided with the inpatient and nutrition teams. [2][6]

**2. Replace depleted electrolytes**
Severe symptomatic hypophosphatemia (for example, phosphate 0.8 mg/dL) requires [monitored IV phosphate](#/tree/phosphorus-disorders/node/phos-hypo-severe). Correct potassium and magnesium deficits concurrently; use IV replacement for severe/symptomatic deficits or inability to use the enteral route, individualized to measured levels, renal function and local protocols. Count potassium delivered by potassium phosphate. Do not give potassium or magnesium blindly when levels are normal/high. [6][7]

**3. Give thiamine**
Give thiamine 100 mg IV before further carbohydrate when feasible, then daily for 5-7 days or longer in severe starvation or alcohol use. Suspected Wernicke encephalopathy needs a therapeutic high-dose IV protocol rather than this prophylactic regimen. Do not delay emergency glucose for true hypoglycemia while waiting for thiamine. [6][7]

**4. Monitor and re-advance**
Check phosphate, potassium and magnesium at least every 12 hours for the first 3 days, more often for severe deficits or IV replacement per protocol; also follow glucose, calcium and renal function. Use telemetry for severe deficits/instability, strict intake/output and daily weights. Once clinically stable with electrolytes responding, re-advance by about one-third of the nutrition goal every 1-2 days, individualized with the nutrition team. [6]

**Why more calories or a dextrose bolus can worsen it**
Carbohydrate stimulates insulin, increasing intracellular phosphate and potassium uptake and metabolic demand for phosphate, magnesium and thiamine. Avoid extra calories or concentrated dextrose for confusion when glucose is adequate; they can deepen the electrolyte disturbance. Treat documented hypoglycemia promptly, then account for that glucose in the feeding plan. [6][7]

**Why diuresis alone is not treatment**
Refeeding-related sodium/water retention and cardiac dysfunction need reassessment of nutrition and fluid delivery. Loop/thiazide diuretics can worsen potassium and magnesium losses and do not correct the metabolic cause. Avoid reflex diuresis for peripheral edema alone. Pulmonary edema or clinically significant overload may still require carefully monitored diuresis alongside electrolyte replacement and treatment of the cause. [7]

[Prevention / starting nutrition](#/node/ed-refeeding-protocol)`,citation:[6,7],calculatorLinks:[{id:"refeeding-risk",label:"Refeeding Risk Calculator"}],next:"ed-risk-strat",summary:"Established refeeding: reduce calories/dextrose 50% for rapidly falling or refractory electrolytes; IV replacement, thiamine and monitoring.",safetyLevel:"critical"},{id:"ed-risk-strat",type:"question",module:3,title:"Risk Stratification - MARSIPAN Criteria",body:`**MARSIPAN (Management of Really Sick Patients with Anorexia Nervosa)** provides admission criteria [2].

[MARSIPAN Risk Assessment](#/calculator/marsipan-risk)

**HIGH RISK - Admit to Medical Unit:**
- **BMI <13 kg/m²** (adults) or **<70% median BMI** (peds)
- **HR <40 bpm** or **QTc >450ms**
- **SBP <90 mmHg** or orthostatic drop >20 mmHg
- **Temperature <35.5°C**
- **Hypoglycemia** (glucose <60 mg/dL)
- **K+ <3.0**, Phos <2.0, Mg2+ <1.5 mEq/L
- **Rapid weight loss** (>1 kg/week)
- **Acute medical complication** (seizures, syncope, chest pain)

**MODERATE RISK:**
- BMI 13-15 kg/m²
- HR 40-50 bpm with normal QTc
- Electrolytes mildly abnormal
- Weight loss 0.5-1 kg/week

**LOWER RISK:**
- BMI >15 kg/m²
- Stable vital signs
- Normal electrolytes
- Slow weight loss with outpatient support

What is the risk level?`,citation:[2],calculatorLinks:[{id:"marsipan-risk",label:"MARSIPAN Risk Assessment"},{id:"bmi-severity",label:"BMI Severity Classification"}],options:[{label:"High Risk",description:"Meets any high-risk criterion",next:"ed-acute-mgmt",urgency:"critical"},{label:"Moderate Risk",description:"Concerning but no critical findings",next:"ed-acute-mgmt",urgency:"urgent"},{label:"Lower Risk",description:"Medically stable, consider outpatient",next:"ed-psych-assess"}],summary:"Risk stratify using MARSIPAN criteria: BMI, vitals, electrolytes, ECG — determines disposition"},{id:"ed-bmi-classification",type:"info",module:3,title:"BMI Severity Classification",body:`**BMI is a key indicator** of severity in Anorexia Nervosa (DSM-5 criteria) [1][3].

[BMI Calculator](#/calculator/bmi-severity)

**Adult AN Severity by BMI:**

| Severity | BMI (kg/m²) | Risk Level |
|----------|------------|------------|
| Mild | 17.0-18.49 | Severity label only: set the care level by vitals, ECG and electrolytes |
| Moderate | 16.0-16.99 | Day program |
| Severe | 15.0-15.99 | Inpatient |
| Extreme | <15.0 | Medical admission |

**MARSIPAN Critical Thresholds:**
- **BMI <13:** Extreme medical risk, ICU may be needed
- **BMI <11:** Imminent life threat

**Pediatric Considerations:**
- Use **%median BMI** (based on 50th percentile for age/sex)
- Severe: <70% median BMI
- Moderate: 70-80% median BMI
- Mild: 80-90% median BMI

**Important Caveats:**
- **Atypical AN:** Significant weight loss but BMI may be normal
- **Dehydration:** Lowers measured weight and BMI
- **Water-loading:** Artificially elevates weight and hides weight loss; urine specific gravity <1.010 or hyponatremia suggests it
- **Edema:** Artificially elevates weight
- **Rate of loss matters:** Rapid loss is higher risk regardless of absolute BMI`,citation:[1,3],calculatorLinks:[{id:"bmi-severity",label:"BMI Severity Classification"}],next:"ed-acute-mgmt",summary:"BMI severity: <15 high risk, <13 extreme risk — correlates with medical instability",skippable:!0},{id:"ed-acute-mgmt",type:"info",module:4,title:"Acute Management Principles",body:`**ED management priorities** for medically unstable eating disorder patients [1][2][4].

**Initial Stabilization:**
1. **Cardiac monitoring:** Continuous telemetry
2. **IV access:** Two large-bore IVs
3. **Labs:** BMP, Mg2+, Phos, CBC, LFTs, glucose, ECG
4. **Fluids:** Cautious - avoid rapid volume expansion (CHF risk)

**Specific Interventions:**

| Problem | Intervention |
|---------|-------------|
| Bradycardia <40 | Monitor, rewarming, atropine rarely needed |
| Hypotension | Cautious fluids (250mL boluses), avoid vasopressors |
| Hypothermia | Passive rewarming (blankets), warm IV fluids |
| Hypoglycemia | D10W or D50 bolus, then D5 maintenance |
| QTc >450ms | Correct K+, Mg2+, Phos; avoid QTc-prolonging drugs |

**Medication Cautions:**
- Avoid SSRIs acutely (QTc prolongation when malnourished)
- Avoid metoclopramide (QTc, dystonias)
- Use ondansetron cautiously (QTc)
- Avoid laxatives (reinforces purging)

**Do NOT delay refeeding** for mild electrolyte abnormalities - correct and feed simultaneously.`,citation:[1,2,4],next:"ed-electrolyte-replacement",summary:"Medical stabilization takes precedence over psychiatric disposition — correct lethal derangements first",safetyLevel:"warning"},{id:"ed-electrolyte-replacement",type:"info",module:4,title:"Electrolyte Replacement Protocol",body:`**Systematic electrolyte correction** before and during refeeding [4].

**Electrolyte Replacement Guide**

**Order of Correction:**
1. **Magnesium FIRST** (enables K+ repletion)
2. **Potassium SECOND** (most common deficit)
3. **Phosphate THIRD** (often normal until refeeding)

**Potassium Replacement:**
- **K+ 3.0-3.5:** PO KCl 40-80 mEq/day in divided doses
- **K+ 2.5-3.0:** IV KCl 10 mEq/hr (peripheral) + PO
- **K+ <2.5:** IV KCl 20 mEq/hr (central line), cardiac monitoring

**Magnesium Replacement:**
- **Mg2+ 1.5-2.0:** PO Mg oxide 400-800 mg/day
- **Mg2+ <1.5:** IV MgSO4 2g over 2h, may repeat

**Phosphate Replacement:**
- **Phos 2.0-2.5:** PO Neutra-Phos 250-500 mg TID
- **Phos 1.8-2.0:** IV sodium/potassium phos 0.16-0.31 mmol/kg over 6h
- **Phos 1.0-1.7:** IV sodium/potassium phos 0.32-0.43 mmol/kg over 6h (max single dose 45 mmol; max rate 6.8 mmol/h peripheral, 15 mmol/h central)
- **Phos <1.0:** IV phos 0.5 mmol/kg over 6h (monitor for hypocalcemia)

**Monitoring:**
- Q6h electrolytes for first 24-48h of refeeding
- Daily thereafter until stable
- ECG daily while QTc elevated`,citation:[4],treatment:{firstLine:{drug:"Potassium Chloride",dose:"PO: 40-80 mEq/day divided | IV: 10-20 mEq/hr",route:"PO preferred if K+ >2.5 and tolerating PO",frequency:"Divided doses PO or continuous IV",duration:"Until K+ >3.5 mEq/L",notes:"Max 10 mEq/hr via peripheral IV. Central line for higher rates."},alternative:{drug:"Magnesium Sulfate",dose:"2g IV over 2 hours",route:"IV",frequency:"May repeat q4-6h if Mg2+ remains low",duration:"Until Mg2+ >2.0 mEq/L",notes:"Correct before potassium for refractory hypokalemia."},adjunct:{drug:"Sodium/Potassium Phosphate",dose:"Prophylactic: 0.3 mmol/kg/day PO | Treatment: 0.2-0.6 mmol/kg IV over 6h by severity",route:"PO (prophylactic) or IV (if Phos <2.0)",frequency:"Daily, check Phos q6h during refeeding",duration:"Until Phos stable >2.5 mg/dL",notes:"Start prophylactically with refeeding. Monitor calcium (can cause hypocalcemia) and do not infuse phosphate through a line carrying calcium. IV potassium phosphate carries 1.47 mEq potassium per mmol phosphorus — use sodium phosphate if K is 4 mEq/L or higher or renal function is impaired."},monitoring:"Telemetry, electrolytes q6h x 48h then daily, ECG daily while QTc elevated."},calculatorLinks:[{id:"electrolyte-replacement",label:"Electrolyte Replacement Guide"}],next:"ed-refeeding-protocol",summary:"Replace K+, Mg2+ and phosphate while feeding starts (do not delay refeeding); give Mg2+ with or before K+ (Mg depletion causes K+ wasting)",safetyLevel:"critical"},{id:"ed-refeeding-protocol",type:"info",module:4,title:"Refeeding Protocol - Start Low, Go Slow",body:`**Safe refeeding initiation** prevents refeeding syndrome [1][4].

[Refeeding Risk Calculator](#/calculator/refeeding-risk)

**Before Starting:**
- Check K+, Mg2+ and Phos and start correcting any deficit, but do not delay feeding to reach a target; if significantly deranged, correct in a monitored high-dependency bed while feeding is established
- Give **Thiamine 100-200 mg IV** (prevents Wernicke)
- Baseline ECG, electrolytes, glucose

**Initial Caloric Prescription:**

| Risk Level | Starting Calories | Advancement |
|------------|------------------|-------------|
| Extreme (BMI <13) | 5-10 kcal/kg/day | +5 kcal/kg q2-3 days |
| High Risk | 10-15 kcal/kg/day | +200 kcal/day |
| Moderate Risk | 15-20 kcal/kg/day | +200 kcal/day |

**Route:**
- Oral feeding preferred if patient is cooperative
- NG tube if refusing or unable to meet caloric goals
- TPN rarely needed (higher refeeding risk)

**Monitoring During Refeeding:**
- **Electrolytes:** q6-12h for 72h, then daily
- **Glucose:** q6h initially (hypoglycemia common)
- **Weights:** Daily (expect initial fluid retention)
- **I/Os:** Strict - watch for fluid overload
- **ECG:** Daily until QTc normalizes

**Red Flags During Refeeding:**
- Rapid/refractory electrolyte decline = [established refeeding rescue](#/node/ed-refeeding); reduce current calories/dextrose about 50% per ASPEN [6]
- New arrhythmia, heart failure or organ dysfunction = urgent monitored stabilization; consider holding nutrition temporarily [6]`,citation:[1,4,6],treatment:{firstLine:{drug:"Thiamine (Vitamin B1)",dose:"100-200 mg",route:"IV",frequency:"Daily",duration:"5-7 days or longer if indicated",notes:"Give before carbohydrate when feasible; never delay emergency glucose for hypoglycemia. Suspected Wernicke encephalopathy requires a therapeutic high-dose IV protocol."},alternative:{drug:"Multivitamin + Minerals",dose:"Standard multivitamin daily + Zinc 15 mg + Vitamin D",route:"PO",frequency:"Daily",duration:"Throughout hospitalization and outpatient",notes:"Nutritional deficiencies are universal. Include zinc for appetite."},monitoring:"Electrolytes q6-12h x 72h, daily weights, strict I/Os, daily ECG."},calculatorLinks:[{id:"refeeding-risk",label:"Refeeding Risk Calculator"}],next:"ed-cardiac-monitoring",summary:"Start 10-20 kcal/kg/day, advance slowly over 5-7 days, replace phosphate aggressively",safetyLevel:"critical"},{id:"ed-cardiac-monitoring",type:"info",module:4,title:"Cardiac Monitoring Protocol",body:`**Cardiac complications** require vigilant monitoring [1][2].

[QTc Calculator](#/calculator/qtc-calculator)

**Telemetry Indications:**
- HR <50 bpm or >100 bpm
- QTc >450 ms
- Electrolyte abnormalities (K+ <3.5, Mg2+ <2.0)
- During refeeding initiation (first 72h minimum)
- Any arrhythmia history

**QTc Monitoring:**
- **QTc 450-480 ms:** Moderate risk - daily ECG, correct electrolytes
- **QTc >480 ms:** High risk - q12h ECG, aggressive electrolyte correction
- **QTc >500 ms:** Critical - ICU monitoring, cardiology consult

**Drugs to AVOID:**
- Metoclopramide, ondansetron (QTc)
- Erythromycin, fluoroquinolones (QTc)
- Antipsychotics (especially haloperidol, droperidol)
- SSRIs during acute malnutrition

**Bradycardia Management:**
- Usually physiologic adaptation - observe
- **Bradycardia causing hypotension, altered mental status, shock, ischemic chest pain or acute heart failure:** Atropine 1 mg IV, repeat every 3-5 min to a maximum of 3 mg; transcutaneous pacing available. Do not give atropine for a low rate alone (HR <30 without instability: monitor, ECG for heart block, cardiology consult)
- Improves with nutritional rehabilitation

**When to consult cardiology:**
- HR <30 bpm
- QTc >500 ms
- New arrhythmia
- Signs of heart failure during refeeding`,citation:[1,2],calculatorLinks:[{id:"qtc-calculator",label:"QTc Calculator"}],next:"ed-psych-assess",summary:"Continuous telemetry if QTc >450ms, HR <40, or electrolyte derangement — arrhythmia risk",safetyLevel:"critical"},{id:"ed-psych-assess",type:"question",module:5,title:"Psychiatric Assessment",body:`**Eating disorders have high rates of psychiatric comorbidity** [1][5].

**Suicide Risk:**
- **AN has the highest mortality of any psychiatric disorder**
- ~20% due to suicide
- All patients need suicide risk assessment
- Document: ideation, plan, intent, means, protective factors

**Common Comorbidities:**
- Major Depression (50-75%)
- Anxiety disorders (up to 60%)
- OCD (25-40%)
- Substance use disorders
- Personality disorders (especially BN)
- PTSD/trauma history

**Capacity Assessment:**
- Malnutrition impairs cognition and judgment
- Anosognosia (lack of insight) is common in AN
- Assess: understanding, appreciation, reasoning, communication
- Severely malnourished patients may lack capacity

**Treatment Refusal:**
- **Life-threatening emergency in a patient who lacks capacity, with no surrogate reachable in time = treat under the emergency exception.** A patient with capacity may refuse
- Otherwise, involve psychiatry and ethics
- Consider involuntary commitment if imminent danger

Is the patient at risk for self-harm or refusing treatment?`,citation:[1,5],options:[{label:"Acute Suicide Risk",description:"Active ideation with plan/intent",next:"ed-suicide-risk",urgency:"critical"},{label:"Treatment Refusal",description:"Refusing medical care or nutrition",next:"ed-capacity",urgency:"urgent"},{label:"Cooperative, No Acute Risk",description:"Accepting treatment, no self-harm risk",next:"ed-involuntary"}],summary:"Psychiatric assessment after medical stabilization — assess suicidality, capacity, and motivation",safetyLevel:"warning"},{id:"ed-suicide-risk",type:"info",module:5,title:"Suicide Risk Management",body:`**Suicide risk assessment** is critical in eating disorder patients [5].

**Risk Factors Specific to Eating Disorders:**
- Prior suicide attempts (strongest predictor)
- Purging behaviors (higher risk than restrictive AN)
- Comorbid depression, substance use, personality disorder
- Recent weight restoration (paradoxically increases risk)
- Treatment dropout
- Longer duration of illness

**Assessment Questions:**
- "Have you had thoughts of hurting yourself or ending your life?"
- "Do you have a plan? Access to means?"
- "What has stopped you from acting on these thoughts?"
- "How would you rate your safety right now on a scale of 1-10?"

**Immediate Actions:**
- 1:1 observation
- Remove means (sharps, cords, medications)
- Psychiatric consultation
- Safety plan documentation
- Consider involuntary hold if imminent risk

**Documentation:**
- Risk level (low/moderate/high/imminent)
- Risk and protective factors
- Means restriction counseling
- Plan for monitoring and disposition`,citation:[5],next:"ed-disposition",summary:"Eating disorders carry high suicide risk — formal safety assessment on all presentations",safetyLevel:"warning"},{id:"ed-capacity",type:"info",module:5,title:"Capacity Evaluation & Treatment Refusal",body:`**Capacity assessment** is essential when patients refuse treatment [5].

**Four Components of Capacity:**
1. **Understanding:** Can explain the diagnosis and proposed treatment
2. **Appreciation:** Recognizes how illness applies to their situation
3. **Reasoning:** Can weigh risks/benefits, compare alternatives
4. **Expression:** Can communicate a stable choice

**Factors That Impair Capacity in AN:**
- Severe malnutrition affects cognition
- Anosognosia (inability to recognize illness severity)
- Depression/anxiety cloud judgment
- Obsessional thinking about weight/food

**If Patient Refuses Treatment:**

**Medical Emergency (imminent life threat):**
- Assess capacity now; a patient with capacity may refuse even life-saving treatment
- If the patient lacks capacity and no surrogate is reachable in time, treat under the emergency exception, then seek surrogate consent or a hold/court order for ongoing treatment (state law varies)
- Document the emergency clearly
- Examples: K+ <2.5, HR <30, glucose <50

**Not Immediate Emergency:**
- Formal capacity evaluation
- Psychiatry consult
- If lacks capacity: seek surrogate decision-maker or court order
- If has capacity: document informed refusal, offer alternatives

**Consider Involuntary Commitment** if:
- Lacks capacity AND
- Imminent danger to self AND
- Less restrictive alternatives exhausted`,citation:[5],next:"ed-involuntary",summary:"Assess decision-making capacity — severe malnutrition can impair cognition and judgment",skippable:!0},{id:"ed-involuntary",type:"info",module:5,title:"Involuntary Treatment Considerations",body:`**Involuntary psychiatric hold** may be necessary for life-saving treatment [5].

**Criteria for Involuntary Hold (vary by state):**
1. Mental illness present (eating disorder qualifies)
2. Imminent danger to self (medical instability or suicide risk)
3. Unable to provide for basic needs (nutrition)
4. Less restrictive alternatives insufficient

**Medical Criteria Supporting Involuntary Hold:**
- BMI <13 with refusal to eat
- Life-threatening electrolyte abnormalities
- Cardiac instability (HR <40, QTc >500)
- Inability to recognize severity of illness

**Process:**
1. Document medical necessity thoroughly
2. Psychiatry consultation
3. Complete state-specific hold paperwork
4. Arrange appropriate level of care (medical unit with psych support)
5. Legal review within statutory timeframe

**Ethical Considerations:**
- Autonomy vs. beneficence
- Preserving life allows future autonomous decisions
- Malnutrition impairs the very cognition needed for capacity
- Most patients later grateful for intervention

**Court-ordered treatment** may be needed for extended medical treatment against patient wishes.`,citation:[5],next:"ed-disposition",summary:"Involuntary treatment may be needed if life-threatening refusal of care and lacks capacity",safetyLevel:"critical"},{id:"ed-disposition",type:"question",module:6,title:"Disposition Planning",body:`**Disposition depends on medical stability AND psychiatric safety** [1][2].

**Medical Admission Criteria (MARSIPAN):**
- BMI <13 kg/m² (or rapid weight loss)
- HR <40 or QTc >450ms
- SBP <90 or significant orthostatic changes
- Temperature <35.5°C
- Electrolyte abnormalities requiring IV correction
- Refeeding syndrome risk requiring monitoring
- Unable to stop purging behaviors

**Psychiatric Admission Criteria:**
- Acute suicide risk
- Unable to contract for safety
- Treatment refusal with lack of capacity
- Failure of outpatient treatment

**Levels of Care (least to most intensive):**
1. Outpatient (therapy + nutrition counseling)
2. Intensive Outpatient (IOP) - 3+ days/week
3. Partial Hospitalization (PHP) - daily treatment, home nights
4. Residential Treatment - 24h treatment facility
5. Inpatient Psychiatric - acute stabilization
6. Medical Hospitalization - medical complications

What is the appropriate disposition?`,citation:[1,2],options:[{label:"Medical Admission",description:"Medical instability requiring monitoring",next:"ed-medical-admit",urgency:"critical"},{label:"Psychiatric Admission",description:"Suicide risk or treatment refusal",next:"ed-psych-admit",urgency:"urgent"},{label:"Outpatient with Close Follow-up",description:"Medically and psychiatrically stable",next:"ed-outpatient"}],summary:"Admit if BMI <13, HR <40, QTc >450, K+ <3.0, SBP <90 or orthostatic, temp <35.5°C, or refeeding risk; BMI 13-15 or HR 40-50 is high concern"},{id:"ed-medical-admit",type:"result",module:6,title:"Medical Admission",body:`**Medical admission** for eating disorder requires specialized care [1][2].

**Admission Orders:**
- Telemetry monitoring
- Strict I/Os, daily weights (AM, gowned, post-void)
- Electrolytes q6-12h initially, then daily
- Glucose q6h (hypoglycemia risk)
- Daily ECG until QTc normalizes
- 1:1 or close observation during/after meals
- Bathroom supervision (prevent purging)

**Nutrition Orders:**
- Registered dietitian consult
- Start 10-20 kcal/kg/day (based on risk)
- Advance by 200 kcal/day as tolerated
- Thiamine 100mg IV/PO daily
- Multivitamin with minerals
- Prophylactic phosphate supplementation

**Consults:**
- Psychiatry (mandatory)
- Nutrition/Dietitian
- Social Work
- Consider Cardiology if QTc >480 or HR <40

**Discharge Criteria:**
- HR >50, SBP >90, afebrile
- QTc <450ms
- Electrolytes normal without IV supplementation
- Tolerating adequate oral nutrition
- No refeeding syndrome
- Psychiatric clearance and follow-up arranged`,recommendation:"Medical admission with telemetry, refeeding protocol, and psychiatric consultation. Target HR >50, QTc <450ms, normal electrolytes before discharge. Arrange appropriate step-down level of care.",confidence:"recommended",citation:[1,2],summary:"Medical admission: HR <50, QTc >450, K+ <3.0, BMI <15, orthostatic, refeeding risk",safetyLevel:"warning"},{id:"ed-psych-admit",type:"result",module:6,title:"Psychiatric Admission",body:`**Psychiatric admission** for eating disorders requires medical clearance [1][5].

**Indications:**
- Acute suicidality with plan/intent
- Severe self-harm behaviors
- Treatment refusal with lack of capacity
- Severe functional impairment
- Failed outpatient/partial hospitalization
- Need for intensive behavioral intervention

**Medical Clearance Requirements:**
- HR >50 bpm
- QTc <450ms
- Electrolytes stable (can continue PO replacement)
- No active refeeding syndrome
- Able to eat orally (some psychiatric units cannot do NG feeds)

**If Medically Unstable for Psychiatric Unit:**
- Admit to medical unit with psychiatric consultation
- Some facilities have combined medical-psychiatric units
- Transfer to psychiatric facility once medically stable

**Documentation for Transfer:**
- Medical stability summary
- Current medications and labs
- Psychiatric evaluation and risk assessment
- Recommended level of care
- Follow-up requirements

**Post-Discharge:**
- Outpatient therapy (CBT-E, FBT for adolescents)
- Nutrition counseling
- Medical monitoring
- Psychiatric medication management if indicated`,recommendation:"Psychiatric admission after medical clearance. Ensure HR >50, QTc <450ms, stable electrolytes. Document risk assessment and recommended treatment level. Coordinate medical monitoring post-discharge.",confidence:"recommended",citation:[1,5],summary:"Psychiatric admission if medically stable but high self-harm risk or unable to maintain nutrition"},{id:"ed-outpatient",type:"result",module:6,title:"Outpatient Disposition",body:`**Outpatient management** is appropriate for medically and psychiatrically stable patients [1].

**Prerequisites for Discharge:**
- HR >50 bpm
- SBP >90 mmHg, no significant orthostatics
- QTc <450ms
- K+ >3.5, Phos >2.5, Mg2+ >2.0
- No active suicidal ideation
- Supportive living environment
- Commitment to follow-up and treatment

**Discharge Instructions:**
1. **Follow-up:** PCP within 1 week, eating disorder specialist within 2 weeks
2. **Warning signs to return:**
   - Dizziness, fainting, chest pain, palpitations
   - Severe weakness or inability to function
   - Suicidal thoughts
   - Unable to keep down food/fluids
3. **Medications:** Continue electrolyte supplements as prescribed
4. **Nutrition plan:** Provide written meal plan from dietitian

**Outpatient Resources:**
- **NEDA Helpline:** 1-800-931-2237
- **Crisis Text Line:** Text "NEDA" to 741741
- Individual therapy (CBT-E, DBT)
- Family-Based Treatment (FBT) for adolescents
- Registered dietitian specialized in eating disorders

**Safety Planning:**
- Identify warning signs
- Coping strategies
- Support contacts
- Crisis resources`,recommendation:"Discharge with close outpatient follow-up. PCP within 1 week, eating disorder specialist within 2 weeks. Provide written nutrition plan, safety resources, and clear return precautions.",confidence:"recommended",citation:[1],calculatorLinks:[{id:"marsipan-risk",label:"MARSIPAN Risk Assessment"}],summary:"Outpatient only if medically stable, eating disorder team in place, and reliable follow-up",skippable:!0}],b=a.length,c=["Recognition","Medical Complications","Risk Stratification","Acute Management","Psychiatric Assessment","Disposition"],d=[{text:"MARSIPAN Risk Assessment for medical severity stratification",nodeId:"ed-start"},{text:"Check BMI - severe AN defined as BMI <15 (extreme <13)",nodeId:"ed-bmi-classification"},{text:"Screen for refeeding syndrome risk: phosphate <0.6, K+ <2.5, Mg <1.4, or rapid weight loss",nodeId:"ed-refeeding"},{text:"Start prophylactic thiamine 100-300 mg IV/PO BEFORE nutrition if at refeeding risk",nodeId:"ed-refeeding-protocol"},{text:"Established refeeding with precipitous/refractory electrolyte decline: reduce calories/dextrose 50%, replace deficits and give thiamine",nodeId:"ed-refeeding"},{text:"Initial feeding: 10-20 kcal/kg/day for high-risk, increase 200 kcal every 3-4 days",nodeId:"ed-refeeding-protocol"},{text:"Check phosphate, K+, Mg, glucose daily during first week of refeeding",nodeId:"ed-electrolytes"},{text:"ECG for prolonged QTc (>450ms) - increased risk of sudden death",nodeId:"ed-cardiac-monitoring"},{text:"Admit for HR <40, SBP <90, glucose <60, temp <35.5C, prolonged QTc, or severe electrolytes",nodeId:"ed-medical-admit"},{text:"NG feeds if unable to meet oral nutrition goals (NOT as punishment)",nodeId:"ed-acute-mgmt"},{text:"Psychiatric clearance required before discharge for intentional self-harm or active suicidal ideation",nodeId:"ed-psych-assess"}],e=[{num:1,text:"Mehler PS, Andersen AE. Eating Disorders: A Guide to Medical Care and Complications. 3rd ed. Johns Hopkins University Press. 2017."},{num:2,text:"Royal College of Psychiatrists. Medical Emergencies in Eating Disorders (MEED): Guidance on Recognition and Management. CR233. 2022. (Replaced MARSIPAN CR189, 2014.)"},{num:3,text:"American Psychiatric Association. Diagnostic and Statistical Manual of Mental Disorders (DSM-5-TR). 5th ed. 2022."},{num:4,text:"National Institute for Health and Care Excellence (NICE). Eating Disorders: Recognition and Treatment. NG69. 2017 (updated 2020)."},{num:5,text:"American Psychiatric Association. Practice Guideline for the Treatment of Patients with Eating Disorders. 3rd ed. 2023."},{num:6,text:"da Silva JSV et al. ASPEN Consensus Recommendations for Refeeding Syndrome. Nutr Clin Pract. 2020;35:178-195. https://doi.org/10.1002/ncp.10474"},{num:7,text:"Reber E et al. Management of Refeeding Syndrome in Medical Inpatients. J Clin Med. 2019;8:2202. https://pmc.ncbi.nlm.nih.gov/articles/PMC6947262/"}];export{b as EATING_DISORDERS_NODE_COUNT,a as EATING_DISORDERS_NODES,c as EATING_DISORDERS_MODULE_LABELS,d as EATING_DISORDERS_CRITICAL_ACTIONS,e as EATING_DISORDERS_CITATIONS};
