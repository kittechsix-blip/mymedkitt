import"./shared-5v15kf1h.js";var b=[{text:"Aggressive IV fluids targeting UOP 1-3 mL/kg/hr - cornerstone of treatment",nodeId:"rhabdo-fluid-resus"},{text:"CK >15,000 significantly increases AKI risk (5-14% dialysis rate)",nodeId:"rhabdo-severity"},{text:"Lactated Ringers preferred over NS - better pH maintenance, avoids hyperchloremic acidosis",nodeId:"rhabdo-lr-protocol"},{text:"Bicarbonate (150 mEq NaHCO3 in 1L D5W) only if severe acidosis pH <7.1 - NOT routine, fluids are priority",nodeId:"rhabdo-bicarb"},{text:"Always check and correct magnesium - up to 50% have concurrent hypoMg",nodeId:"rhabdo-electrolyte-check"},{text:"Compartment syndrome if pain with passive stretch + pressure >30 mmHg - fasciotomy within 6h",nodeId:"rhabdo-compartment-eval"},{text:"Hyperkalemia treatment: Calcium + Insulin/glucose + Beta-2 agonist + Kaliuresis ALL together",nodeId:"rhabdo-hyperkalemia-tx"},{text:"Sodium bicarbonate for urine alkalinization NOT proven effective (multiple RCTs) - fluids alone sufficient",nodeId:"rhabdo-bicarb"}],a=[{id:"rhabdo-start",type:"info",module:1,title:"Rhabdomyolysis - Recognition",body:`**Rhabdomyolysis** is skeletal muscle breakdown releasing intracellular contents (myoglobin, CK, potassium, phosphate) into circulation.

**Classic triad (present in <10%):**
• Myalgia
• Muscle weakness
• Dark/tea-colored urine (myoglobinuria)

**Diagnostic criteria:**
• CK >5x upper limit of normal (~1,000 U/L)
• Many clinicians use CK >1,000 U/L as threshold [1]

**AKI incidence:** 15-55% of cases, higher with:
• CK >15,000-16,000 U/L [2]
• Concurrent dehydration or sepsis
• Delayed fluid resuscitation (>6 hours)

**Key point:** AKI risk increases progressively with CK level, but there is no absolute threshold that guarantees injury.`,images:[{src:"images/rhabdomyolysis/rhabdo-urine.jpg",alt:"Specimen cup showing dark cola/tea-colored urine from myoglobinuria in confirmed rhabdomyolysis",caption:"Cola-colored urine from myoglobinuria — clinical hallmark of significant rhabdomyolysis; indication for aggressive IV fluid resuscitation. (CC BY-SA 3.0, James Heilman MD)"}],citation:[1,2],next:"rhabdo-severity",summary:"Skeletal muscle breakdown releasing myoglobin, CK, K, phosphate — CK >1000 diagnostic, AKI in 15-55%, classic triad present in <10%",skippable:!0,calculatorLinks:[{id:"mcmahon-rhabdo",label:"McMahon Score (AKI Risk)"}]},{id:"rhabdo-severity",type:"question",module:1,title:"Severity Stratification by CK Level",body:`**CK level guides treatment intensity and disposition:**

| CK Level | Severity | Fluid Target | AKI Risk |
|----------|----------|--------------|----------|
| 1,000-5,000 | Mild | 2-3 L/day | ~2% dialysis |
| 5,000-15,000 | Moderate | 3-6 L/day | ~3-8% dialysis |
| >15,000 | Severe | >6 L/day | ~5-14% dialysis |
| >50,000 | Very Severe | Aggressive + ICU | ~9-21% dialysis |

**2025 cohort study (n=73,036):** [2]
• CK 1K-5K: 6.4% developed Cr ≥4
• CK 50K-100K: 21% developed Cr ≥4
• CK >100K: 25% developed Cr ≥4

**McMahon Score** predicts dialysis or in-hospital death: <5 low risk (about 2%), >10 high risk (about 60%). [3] A score ≥6 was 86% sensitive and 68% specific for RRT in a separate ICU validation (Simpson 2016).`,citation:[2,3],options:[{label:"Mild (CK 1,000-5,000)",description:"Low AKI risk, outpatient possible",next:"rhabdo-etiology"},{label:"Moderate (CK 5,000-15,000)",description:"Moderate AKI risk, admission likely",next:"rhabdo-etiology",urgency:"urgent"},{label:"Severe (CK >15,000)",description:"High AKI risk, aggressive resuscitation",next:"rhabdo-etiology",urgency:"critical"}],summary:"CK guides treatment intensity: 1-5K (mild, 2% dialysis), 5-15K (moderate, 3-8%), >15K (severe, 5-14%), >50K (ICU, 9-21%)"},{id:"rhabdo-etiology",type:"question",module:2,title:"Etiology Assessment",body:`**Identify the underlying cause - guides management and prognosis.**

**Traumatic/Physical:**
• Crush injury, prolonged immobilization
• Compartment syndrome
• Excessive exercise (exertional rhabdo)
• Seizures, electrical injury, burns

**Non-traumatic:**
• **Drugs/Toxins:** Statins (especially + fibrates/cyclosporine), alcohol, cocaine, amphetamines, heroin, NMS, serotonin syndrome
• **Metabolic:** Hypokalemia, hypophosphatemia, hypothyroidism, DKA
• **Infectious:** Viral (influenza, COVID-19), bacterial (Legionella)
• **Inflammatory:** Polymyositis, dermatomyositis
• **Genetic:** McArdle disease, CPT2 deficiency

**Exertional rhabdo** has better prognosis than other causes. [3]`,citation:[1,3,4],options:[{label:"Traumatic / Crush Injury",description:"Includes immobilization, compartment syndrome risk",next:"rhabdo-compartment-eval",urgency:"critical"},{label:"Exertional",description:"Exercise-induced, military/athletes, better prognosis",next:"rhabdo-workup"},{label:"Drug/Toxin-Induced",description:"Statins, cocaine, alcohol, NMS, serotonin syndrome",next:"rhabdo-drug-induced"},{label:"Medical/Metabolic",description:"Infection, electrolyte, inflammatory",next:"rhabdo-workup"}],summary:"Identify underlying cause — traumatic/crush (compartment risk), exertional (better prognosis), drug-induced, or metabolic/infectious"},{id:"rhabdo-drug-induced",type:"info",module:2,title:"Drug/Toxin-Induced Rhabdomyolysis",body:`**Statin-induced:**
• Risk ~0.1% overall, higher with:
  - High-intensity statins (rosuvastatin, atorvastatin high-dose)
  - Fibrate combination (avoid gemfibrozil)
  - CYP3A4 inhibitors (cyclosporine, macrolides, azoles)
• **Management:** STOP statin immediately. Can rechallenge with different statin after recovery if needed.

**Cocaine/Amphetamines:**
• Sympathomimetic excess + hyperthermia + vasoconstriction
• Treat hyperthermia aggressively
• Avoid pure beta-blockers (unopposed alpha); mixed alpha/beta agents (labetalol, carvedilol): evidence conflicts, not first line

**Alcohol:**
• Direct myotoxicity + immobilization + electrolyte derangement
• Check and correct Mg, K, Phos

**NMS/Serotonin Syndrome:**
• See [Serotonin Syndrome](#/tree/serotonin-syndrome) consult
• Cooling, benzodiazepines, supportive care
• Cyproheptadine for serotonin syndrome
• Dantrolene for NMS with severe rigidity`,citation:[1,4],next:"rhabdo-workup",summary:"Statin-induced: stop immediately (rechallenge later OK), cocaine: treat hyperthermia/avoid pure beta-blockers, NMS/SS: see specific consults",skippable:!0},{id:"rhabdo-compartment-eval",type:"info",module:2,title:"Compartment Syndrome Evaluation",body:`**Compartment syndrome requires urgent evaluation in crush/trauma patients.**

**Early signs (6 Ps - unreliable order):**
• **Pain** - disproportionate, worse with passive stretch
• **Paresthesias** - nerve ischemia
• **Pressure** - tense compartment on exam
• **Pallor** - late sign
• **Paralysis** - late sign (muscle death)
• **Pulselessness** - very late sign

**Diagnosis:**
• Clinical suspicion is paramount
• Compartment pressure measurement:
  - Absolute pressure >30 mmHg concerning
  - Delta pressure (DBP - compartment pressure) <30 mmHg = fasciotomy indicated [5]

**Time-critical:** Muscle necrosis can begin within 3 hours and there is no safe waiting period. Fasciotomy as soon as the diagnosis is made.

**Management:**
• Remove constrictive dressings
• Keep limb at heart level (NOT elevated)
• **Urgent orthopedic/surgical consult for fasciotomy**
• Do NOT wait for pressure measurement if clinical suspicion high

Related: [Compartment Syndrome consult](#/tree/compartment-syndrome)`,citation:[5],next:"rhabdo-workup",summary:"Compartment syndrome: pain with passive stretch, pressure >30mmHg or delta <30mmHg — fasciotomy within 6h, do NOT elevate limb",safetyLevel:"critical"},{id:"rhabdo-workup",type:"info",module:3,title:"Laboratory Workup",body:`**Initial labs:**

**Muscle injury markers:**
• **CK** - most sensitive marker, peaks 24-72h
• **Myoglobin** - cleared faster than CK, may be negative with high CK
• LDH, AST (also from muscle, not just liver)

**Renal function:**
• BUN, Creatinine, GFR
• Urinalysis: + blood on dipstick but no RBCs = myoglobinuria
• Urine myoglobin (if available, not necessary for diagnosis)

**Electrolytes (critical):**
• **Potassium** - life-threatening hyperkalemia possible
• **Calcium** - often LOW early (Ca deposits in damaged muscle)
• **Phosphorus** - often HIGH (released from muscle)
• **Bicarbonate/ABG** - assess for metabolic acidosis

**Other:**
• CBC, coagulation studies (DIC risk)
• ECG (hyperkalemia changes)
• Lactate (if sepsis/shock concern)
• TSH (hypothyroid myopathy)
• Toxicology screen if indicated`,citation:[1,2],next:"rhabdo-electrolyte-check",summary:"CK, BMP, Ca/Phos/Mg, UA (dipstick + blood but no RBCs = myoglobinuria), ECG for hyperK, LDH/AST from muscle not just liver"},{id:"rhabdo-electrolyte-check",type:"question",module:3,title:"Critical Electrolyte Abnormalities?",body:`**Check for life-threatening abnormalities requiring immediate intervention:**

**Hyperkalemia:**
• K >6.0 mEq/L or ECG changes
• Treat immediately: IV calcium if ECG changes, insulin/glucose, albuterol; bicarbonate only if acidotic (not routine)
• See [Potassium Disorders](#/tree/potassium)

**Hypocalcemia:**
• Corrected Ca <7.0 mg/dL with symptoms
• **Caution:** Only treat symptomatic hypocalcemia
• Aggressive Ca replacement may worsen muscle calcium deposition

**Metabolic acidosis:**
• pH <7.2, bicarb <15
• Bicarbonate therapy controversial (see treatment module)`,citation:[1,6],options:[{label:"Hyperkalemia Present (K >6 or ECG changes)",description:"Requires immediate treatment",next:"rhabdo-hyperkalemia-tx",urgency:"critical"},{label:"Symptomatic Hypocalcemia",description:"Tetany, seizures, QT prolongation",next:"rhabdo-hypocalcemia-tx",urgency:"critical"},{label:"No Critical Abnormalities",description:"Proceed to fluid resuscitation",next:"rhabdo-fluid-resus"}],summary:"Check for hyperK (>6 or ECG changes), symptomatic hypocalcemia, and severe acidosis — treat immediately before fluid resuscitation",safetyLevel:"critical"},{id:"rhabdo-hyperkalemia-tx",type:"result",module:3,title:"Hyperkalemia Management",body:`**Life-threatening hyperkalemia requires immediate treatment:**

**Cardiac membrane stabilization:**
• [Calcium gluconate](#/drug/calcium-gluconate/hyperkalemia) 3 g IV over 10 min (preferred) OR
• [Calcium chloride](#/drug/calcium-chloride/hyperkalemia) 500-1000 mg (5-10 mL of 10%) slow IV over 5-10 min with ECG monitoring (label maximum 1 mL/min = 100 mg/min), into a central or deep vein

**Potassium shifting:**
• [Regular insulin](#/drug/regular-insulin/hyperkalemia) IV — dose by hypoglycemia risk. Give WITH 25 g dextrose ([D50W](#/drug/dextrose/hyperkalemia) 50 mL) unless glucose >250 mg/dL
  — **5 units** (or 0.1 units/kg, max 10) — eGFR <60, dialysis-dependent, pre-treatment glucose <150 mg/dL, weight <60 kg, or no diabetes
  — **10 units** — normal renal function AND adequate glucose
  — Rhabdomyolysis-associated AKI puts most patients in the 5-unit group
  — Check glucose at 30, 60, 120 and 240 min
• [Albuterol](#/drug/albuterol-neb/hyperkalemia) 10-20 mg nebulized
• [Sodium bicarbonate](#/drug/sodium-bicarbonate/hyperkalemia) 50-100 mEq IV (if acidotic)

**Potassium elimination:**
• [Furosemide](#/drug/furosemide/hyperkalemia) 40-80 mg IV (if adequate urine output)
• Dialysis for refractory cases or AKI

**Continuous cardiac monitoring. Recheck K in 1-2 hours.**

See [Potassium Disorders](#/tree/potassium) for complete management.`,recommendation:"Treat hyperkalemia immediately with calcium, insulin/glucose, albuterol. Consider dialysis if refractory or anuric.",confidence:"definitive",citation:[1,6],treatment:{firstLine:{drug:"Calcium gluconate",dose:"1-2 g (10-20 mL of 10%)",route:"IV",frequency:"Over 2-3 min, may repeat",duration:"As needed for cardiac protection",notes:"Cardiac membrane stabilization. Does NOT lower K."},alternative:{drug:"Regular insulin + D50W",dose:"Insulin 5 units IV (10 units if normal renal function and adequate glucose) + 25 g dextrose (D50W 50 mL)",route:"IV",frequency:"Once, may repeat",duration:"Effect lasts 4-6 hours",notes:"Shifts K intracellularly. Dose by hypoglycemia risk — 5 units (or 0.1 units/kg, max 10) if eGFR <60, dialysis-dependent, pre-treatment glucose <150 mg/dL, weight <60 kg, or no diabetes (LaRue 2017; Moussavi 2021); 10 units if normal renal function AND adequate glucose (Pierce 2020; UKKA 2023). Check glucose at 30, 60, 120 and 240 min."},monitoring:"Continuous cardiac monitor. Recheck K in 1-2 hours. Glucose at 30, 60, 120 and 240 min after insulin."}},{id:"rhabdo-hypocalcemia-tx",type:"result",module:3,title:"Symptomatic Hypocalcemia",body:`**Only treat symptomatic hypocalcemia:**

**Symptoms requiring treatment:**
• Tetany, carpopedal spasm, Chvostek/Trousseau signs
• Seizures
• QT prolongation with arrhythmia

**Treatment:**
• [Calcium gluconate](#/drug/calcium-gluconate/hypocalcemia) 1-2 g IV over 10-20 min
• May need continuous infusion: 5.4-21.5 mg/kg/hr (about 0.4-1.5 g/hr at 70 kg); start at the low end with kidney injury and check serum calcium every 1-4 h

**CAUTION - Asymptomatic hypocalcemia:**
• Common in early rhabdomyolysis (Ca deposits in damaged muscle)
• Do NOT aggressively replace if asymptomatic
• May worsen heterotopic calcification in muscle
• Calcium often normalizes during recovery phase (may even rebound to hypercalcemia)

**Correct hypomagnesemia:** Hypocalcemia may be refractory if Mg is low.`,recommendation:"Only treat symptomatic hypocalcemia. Avoid aggressive calcium replacement in asymptomatic patients - calcium often normalizes spontaneously.",confidence:"recommended",citation:[1,6],treatment:{firstLine:{drug:"Calcium gluconate",dose:"1-2 g (10-20 mL of 10%)",route:"IV",frequency:"Over 10-20 min",duration:"PRN symptoms",notes:"Only for symptomatic hypocalcemia. Peripheral IV acceptable through a secure line; watch the site. Extravasation can cause tissue necrosis and calcinosis cutis: stop the infusion at that site if it occurs."},monitoring:"Ionized calcium q4-6h. Monitor for rebound hypercalcemia during recovery."}},{id:"rhabdo-fluid-resus",type:"info",module:4,title:"Fluid Resuscitation - Cornerstone of Treatment",body:`**Aggressive IV fluid resuscitation is the mainstay of treatment.** [1][7]

**Goals:**
• Maintain urine output **1-3 mL/kg/hr** (some recommend up to 200-300 mL/hr)
• Early resuscitation (<6 hours) reduces AKI risk
• Replace volume deficit AND ongoing losses

**Fluid choice - NS vs LR:** [7]
• **Both are acceptable** per AAST consensus
• **LR may have advantages:**
  - Better maintenance of alkaline urine pH
  - Less hyperchloremic acidosis risk with large volumes
  - Small K content (4 mEq/L) - clinically insignificant
• **NS disadvantages:**
  - Large volumes cause hyperchloremic metabolic acidosis
  - May counteract urine alkalinization goals
• **One small RCT (doxylamine rhabdo):** LR had higher urine/serum pH, less bicarbonate needed [7]

**Starting rate:**
• 400-500 mL/hr initially, then goal-directed
• Moderate CK (5-15K): 3-6 L/day
• Severe CK (>15K): >6 L/day or more`,citation:[1,7,8],next:"rhabdo-fluid-choice",summary:"Aggressive IV fluids are the mainstay — target UOP 1-3mL/kg/hr, early resuscitation <6h reduces AKI, LR may have pH advantages over NS"},{id:"rhabdo-fluid-choice",type:"question",module:4,title:"Fluid Selection",body:`**Choose crystalloid based on clinical context:**

**Lactated Ringers (preferred by many):**
• Maintains alkaline urine pH better than NS
• Avoids hyperchloremic acidosis with large volumes
• K content (4 mEq/L) did not raise serum K in the one small RCT, which was not in rhabdo with AKI [7]. The label advises avoiding LR in patients with or at risk of hyperkalemia (severe renal impairment, extensive tissue injury) or monitoring K closely
• LR actually may LOWER K by avoiding acidosis-induced K shift

**Normal Saline:**
• Acceptable alternative
• May require bicarbonate supplementation for urine alkalinization
• Large volumes cause NAGMA

**Volume targets:**
• Initial: 1-2 L bolus
• Maintenance: 200-500 mL/hr
• Goal UOP: 1-3 mL/kg/hr (200-300 mL/hr)`,citation:[7,8],options:[{label:"Lactated Ringers",description:"Preferred - better pH maintenance, less NAGMA",next:"rhabdo-lr-protocol"},{label:"Normal Saline",description:"Acceptable alternative",next:"rhabdo-ns-protocol"},{label:"Special Population (CHF, ESRD)",description:"Modified fluid strategy needed",next:"rhabdo-special-fluid"}],summary:"LR preferred (better pH, less NAGMA with large volumes), K content 4mEq/L is clinically insignificant — NS acceptable alternative"},{id:"rhabdo-lr-protocol",type:"result",module:4,title:"LR Fluid Protocol",body:`**Lactated Ringers Protocol:**

**Initial bolus:**
• 1-2 L IV bolus (20 mL/kg if pediatric)

**Maintenance:**
• 200-500 mL/hr (adjust based on UOP)
• Goal UOP: **1-3 mL/kg/hr** (or 200-300 mL/hr)

**Monitoring:**
• Urine output q1-2h (Foley catheter recommended)
• Reassess volume status frequently
• BMP, CK q6-12h

**Duration:**
• Continue until CK trending down AND <5,000 U/L
• OR until clear urine (myoglobinuria resolved)

**Watch for volume overload:**
• JVD, pulmonary edema, peripheral edema
• Reduce rate if signs develop
• Consider diuretics if oliguric despite adequate resuscitation`,recommendation:"Aggressive LR resuscitation targeting UOP 1-3 mL/kg/hr. Continue until CK <5,000 and trending down.",confidence:"recommended",citation:[1,7,8],treatment:{firstLine:{drug:"Lactated Ringers",dose:"1-2 L bolus, then 200-500 mL/hr",route:"IV",frequency:"Continuous",duration:"Until CK <5,000 and trending down",notes:"Goal UOP 1-3 mL/kg/hr (200-300 mL/hr). Foley recommended for monitoring."},monitoring:"UOP q1-2h, BMP and CK q6-12h, volume status assessment, watch for pulmonary edema."}},{id:"rhabdo-ns-protocol",type:"result",module:4,title:"NS Fluid Protocol",body:`**Normal Saline Protocol:**

**Initial bolus:**
• 1-2 L IV bolus

**Maintenance:**
• 200-500 mL/hr (adjust based on UOP)
• Goal UOP: **1-3 mL/kg/hr**

**Considerations:**
• Monitor for hyperchloremic metabolic acidosis (NAGMA)
• If severe acidosis develops, may need to:
  - Switch to LR
  - Add bicarbonate supplementation
• Check urine pH - if goal is alkalinization, may need bicarbonate

**Same duration and monitoring as LR protocol.**`,recommendation:"NS is acceptable. Monitor for hyperchloremic acidosis with large volumes. Goal UOP 1-3 mL/kg/hr.",confidence:"recommended",citation:[7,8],treatment:{firstLine:{drug:"Normal Saline 0.9%",dose:"1-2 L bolus, then 200-500 mL/hr",route:"IV",frequency:"Continuous",duration:"Until CK <5,000 and trending down",notes:"Monitor for hyperchloremic acidosis. May need bicarbonate if targeting urine alkalinization."},monitoring:"UOP q1-2h, BMP and CK q6-12h, chloride and bicarb levels."}},{id:"rhabdo-special-fluid",type:"result",module:4,title:"Special Populations - Modified Fluid Strategy",body:`**Heart Failure:**
• Cautious fluid resuscitation
• Smaller boluses (250-500 mL), reassess frequently
• Lower maintenance rates
• Continuous pulse oximetry, consider POCUS for volume assessment
• May need loop diuretics if volume overloaded
• Nephrology consult for early dialysis consideration

**ESRD / Dialysis Patients:**
• Minimal to no IV fluids needed
• Focus on dialysis for volume/toxin removal
• Urgent nephrology consult
• Watch for severe hyperkalemia

**Elderly:**
• Higher AKI risk
• More cautious fluid resuscitation
• Lower threshold for ICU admission

**Pregnancy:**
• Aggressive resuscitation similar to non-pregnant
• Fetal monitoring
• OB consultation`,recommendation:"Modify fluid strategy for CHF and ESRD. Early nephrology consultation recommended.",confidence:"recommended",citation:[1,8]},{id:"rhabdo-bicarb",type:"info",module:5,title:"Urine Alkalinization (Bicarbonate) - Evidence",body:`**The role of bicarbonate for urine alkalinization is CONTROVERSIAL.** [9]

**Theory:**
• Myoglobin is more soluble at alkaline pH
• Alkaline urine may prevent myoglobin precipitation in tubules
• Target urine pH >6.5

**Evidence (2025 meta-analysis):** [9]
• 5 studies analyzed
• Urine alkalinization NOT significantly effective in:
  - Preventing AKI (OR 2.11, p=0.3)
  - Preventing acute renal failure (OR 1.26, p=0.36)
  - Reducing dialysis need (OR 4.25, p=0.25)

**Bottom line:**
• **No definitive evidence that bicarbonate is superior to fluids alone**
• Aggressive fluid resuscitation is the priority
• Consider bicarbonate only if:
  - Severe acidosis (pH <7.1)
  - Very high CK (>30,000) without AKI/oliguria
  - Not volume overloaded

**If using bicarbonate:**
• 150 mEq NaHCO3 in 1L D5W at 150-200 mL/hr
• Target urine pH >6.5
• Monitor serum pH, K, ionized Ca`,citation:[9,10],next:"rhabdo-adjunct-choice",summary:"Bicarbonate for urine alkalinization is NOT proven effective (2025 meta-analysis) — fluids alone sufficient, consider only for pH <7.1",skippable:!0},{id:"rhabdo-adjunct-choice",type:"question",module:5,title:"Adjunctive Therapy Decisions",body:"**Based on clinical scenario, select appropriate adjunctive measures:**",options:[{label:"Severe Acidosis (pH <7.1)",description:"Consider bicarbonate therapy",next:"rhabdo-bicarb-protocol"},{label:"Oliguria Despite Fluids",description:"Consider diuretics or dialysis",next:"rhabdo-oliguria"},{label:"No Additional Therapies Needed",description:"Continue fluid resuscitation",next:"rhabdo-monitoring"}],summary:"Adjunctive therapy decisions: bicarbonate for severe acidosis, diuretics/dialysis for oliguria, or continue fluids alone"},{id:"rhabdo-bicarb-protocol",type:"result",module:5,title:"Bicarbonate Protocol (If Used)",body:`**If bicarbonate therapy chosen:**

**Indications (weak evidence):**
• Severe acidosis (pH <7.1)
• Very high CK (>30,000) WITHOUT oliguria/AKI
• Adequate volume status

**Protocol:**
• [Sodium bicarbonate](#/drug/sodium-bicarbonate/rhabdomyolysis) 150 mEq in 1L D5W
• Run at 150-200 mL/hr
• Target urine pH >6.5

**Monitoring:**
• Urine pH q2-4h
• Serum pH, bicarb, K, ionized calcium q4-6h

**Contraindications:**
• Hypocalcemia (bicarb worsens it)
• Pulmonary edema/volume overload
• Severe hypernatremia

**Stop if:**
• No improvement in urine output
• Worsening hypocalcemia
• Volume overload develops`,recommendation:"Bicarbonate not routinely recommended. If used, target urine pH >6.5. Monitor for hypocalcemia.",confidence:"consider",citation:[9,10],treatment:{firstLine:{drug:"Sodium bicarbonate 8.4%",dose:"150 mEq in 1L D5W",route:"IV",frequency:"150-200 mL/hr",duration:"Until CK trending down or target pH achieved",notes:"Controversial benefit. Monitor urine pH, serum Ca, K."},monitoring:"Urine pH q2-4h (goal >6.5), serum bicarb/pH/ionized Ca/K q4-6h."}},{id:"rhabdo-oliguria",type:"result",module:5,title:"Oliguria Management",body:`**Oliguria (<0.5 mL/kg/hr) despite adequate fluid resuscitation:**

**Step 1 - Ensure adequate volume:**
• Reassess volume status (POCUS, CVP if available)
• If hypovolemic, continue aggressive fluids

**Step 2 - Consider loop diuretics:**
• [Furosemide](#/drug/furosemide/rhabdomyolysis) 40-80 mg IV
• May help maintain urine output and aid K excretion
• **No evidence diuretics prevent AKI** - use for volume management

**Step 3 - Nephrology consultation for dialysis:**

**Dialysis indications:**
• Refractory hyperkalemia (K >6.5 despite treatment)
• Severe metabolic acidosis (pH <7.1 despite bicarb)
• Volume overload unresponsive to diuretics
• Uremic symptoms (encephalopathy, pericarditis)
• Progressive AKI (Cr >4, rapidly rising)

**Mannitol:**
• Previously recommended, now generally NOT recommended
• May worsen outcomes in established AKI
• EAST 2022 conditionally recommends against mannitol in rhabdomyolysis. Compartment syndrome is treated with fasciotomy, not mannitol`,recommendation:"Ensure adequate volume first. Loop diuretics for volume management. Early nephrology consult if oliguria persists. Dialysis for standard indications.",confidence:"recommended",citation:[1,8,10],treatment:{firstLine:{drug:"Furosemide",dose:"40-80 mg",route:"IV",frequency:"Once, then q6-12h PRN",duration:"PRN for volume or K management",notes:"Does not prevent AKI. Use for volume management or hyperkalemia."},monitoring:"UOP, K, creatinine, volume status. Nephrology consult if no improvement."}},{id:"rhabdo-monitoring",type:"info",module:5,title:"Monitoring Protocol",body:`**Serial monitoring is essential:**

**Labs:**
• CK: q6-12h until clearly trending down
• BMP (K, Cr, bicarb): q6-12h initially
• Calcium, phosphorus, magnesium: q12-24h
• Urine output: q1-2h (Foley catheter)

**CK trending:**
• Peak typically 24-72 hours
• Should decline by about 40-50% per day once injury stops (half-life about 1.5 days)
• Persistent or rising CK suggests ongoing injury

**Volume status:**
• Daily weights
• Lung exam, JVD assessment
• I/O balance

**Compartment syndrome surveillance:**
• In trauma/crush injury: documented exams every hour while at risk
• Pain assessment, compartment palpation
• Low threshold for pressure measurement

**ECG:**
• Repeat if K abnormal or changing`,citation:[1,2],next:"rhabdo-complications",summary:"Serial CK q6-12h (peak 24-72h, should decline 50% q48-72h), BMP, UOP q1-2h with Foley, ECG if K abnormal — persistent CK = ongoing injury"},{id:"rhabdo-complications",type:"info",module:5,title:"Complications to Monitor",body:`**Acute Kidney Injury (15-55%):**
• Peak incidence with CK >15,000
• Most common cause: myoglobin-induced ATN
• Usually reversible with supportive care
• 5-8% require dialysis (higher with severe CK elevation)

**Hyperkalemia:**
• Can be life-threatening
• Monitor ECG for peaked T-waves, widened QRS
• Treat aggressively (see hyperkalemia node)

**Hypocalcemia (early):**
• Usually asymptomatic, self-limited
• Only treat if symptomatic

**Hypercalcemia (late/recovery phase):**
• Calcium mobilizes from damaged muscle
• Usually self-limited

**Compartment Syndrome:**
• In crush injury, immobilization
• Surgical emergency

**DIC (rare):**
• Check PT, PTT, fibrinogen, D-dimer if suspected
• Supportive treatment

**Cardiac arrhythmias:**
• From electrolyte abnormalities
• Continuous monitoring recommended`,citation:[1,2,5],next:"rhabdo-disposition",summary:"AKI 15-55%, hyperK life-threatening, early hypoCa (do NOT treat unless symptomatic), late hyperCa in recovery, DIC rare but monitor",skippable:!0},{id:"rhabdo-disposition",type:"question",module:6,title:"Disposition Decision",body:`**Disposition based on severity, response to treatment, and comorbidities:**

**McMahon Score ≥6:** Predicts need for RRT - consider ICU admission [3]

**Score components:**
• Age >70: 2 points
• Female: 1 point
• Initial CK >40,000: 2 points
• Initial phosphate >4.0: 2 points
• Initial calcium <7.5: 2 points
• Initial creatinine elevated: 2 points
• Initial bicarbonate <19: 2 points
• Cause NOT exercise, seizure, syncope, statin, myositis: 3 points`,citation:[3,11],options:[{label:"ICU Admission",description:"Severe rhabdo, AKI, electrolyte derangements",next:"rhabdo-icu-criteria",urgency:"critical"},{label:"Floor Admission",description:"Moderate rhabdo, stable electrolytes",next:"rhabdo-floor-admit"},{label:"Observation/Discharge Consideration",description:"Mild rhabdo, low risk features",next:"rhabdo-discharge"}],summary:"McMahon Score >=6 predicts RRT need — disposition by severity, electrolytes, response to treatment, and comorbidities"},{id:"rhabdo-icu-criteria",type:"result",module:6,title:"ICU Admission Criteria",body:`**ICU admission recommended for:**

• **CK >50,000 U/L** (some use >100,000)
• **AKI with oliguria** (<0.5 mL/kg/hr despite fluids)
• **Life-threatening hyperkalemia** (K >6.5, arrhythmias)
• **Severe metabolic acidosis** (pH <7.1)
• **Compartment syndrome** (post-fasciotomy care)
• **Need for dialysis or high likelihood**
• **McMahon Score ≥6**
• **Multiorgan dysfunction**
• **Hemodynamic instability**

**ICU goals:**
• Close electrolyte monitoring (q4-6h)
• Aggressive fluid management
• Early dialysis if indicated
• Continuous cardiac monitoring
• Frequent reassessment for complications`,recommendation:"ICU for severe rhabdomyolysis with AKI, severe hyperkalemia, acidosis, or need for dialysis.",confidence:"definitive",citation:[3,8,11]},{id:"rhabdo-floor-admit",type:"result",module:6,title:"Floor Admission",body:`**Floor admission appropriate for:**

• Moderate CK (5,000-15,000) OR
• Mild CK (1,000-5,000) with risk factors
• Stable electrolytes (K <5.5, normal creatinine)
• Adequate urine output on fluids
• No compartment syndrome concern
• McMahon Score <6

**Floor management:**
• IV fluids to maintain UOP 1-3 mL/kg/hr
• BMP, CK q12h
• Telemetry if K abnormal
• Serial exams for compartment syndrome (if applicable)

**Discharge criteria:**
• CK trending down
• CK <5,000 U/L (some use <10,000)
• Normal or improving creatinine
• Adequate oral intake
• Stable electrolytes
• Underlying cause addressed`,recommendation:"Floor admission for moderate rhabdomyolysis with stable electrolytes and adequate urine output.",confidence:"recommended",citation:[11]},{id:"rhabdo-discharge",type:"result",module:6,title:"Observation or Discharge",body:`**Discharge may be considered if ALL criteria met:** [11]

**Safe discharge criteria:**
• CK <5,000 U/L (conservative: <10,000)
• **CK is trending DOWN** after hydration
• Normal creatinine (or baseline if CKD)
• Normal potassium
• Able to tolerate oral fluids
• Underlying cause identified and addressed
• Reliable follow-up available

**Observation (6-12 hour) with discharge:**
• CK 5,000-10,000 with normal renal function
• Give 2-3L IV fluids
• Recheck CK and creatinine
• If improving: discharge with oral hydration instructions

**Discharge instructions:**
• Aggressive oral hydration (2-3 L/day)
• Avoid strenuous exercise until fully recovered
• Return for dark urine, decreased urination, muscle weakness
• PCP/nephrology follow-up in 1-2 weeks
• Recheck CK and BMP in 48-72 hours

**Do NOT discharge if:**
• CK still rising
• Creatinine elevated or rising
• Inadequate oral intake
• No reliable follow-up`,recommendation:"Discharge if CK <5,000 and trending down, normal creatinine, and cause addressed. Aggressive oral hydration and close follow-up.",confidence:"recommended",citation:[11]}],c=a.length,d=["Recognition","Etiology","Workup","Treatment","Complications","Disposition"],e=[{num:1,text:"Bosch X, Poch E, Grau JM. Rhabdomyolysis and acute kidney injury. N Engl J Med. 2009;361(1):62-72."},{num:2,text:"Chavez LO, et al. Creatine Kinase Elevations and Risk of Renal Failure and Dialysis in Patients With Rhabdomyolysis. Am J Med. 2025;138(1):45-52."},{num:3,text:"McMahon GM, et al. A risk prediction score for kidney failure or mortality in rhabdomyolysis. JAMA Intern Med. 2013;173(19):1821-8."},{num:4,text:"Voermans NC. A Clinical Approach to Rhabdomyolysis. Neuromuscul Disord. 2024;34(2):78-89."},{num:5,text:"Schmidt AH. Acute compartment syndrome. Injury. 2017;48 Suppl 1:S22-S25."},{num:6,text:"Weisberg LS. Management of severe hyperkalemia. Crit Care Med. 2008;36(12):3246-3251."},{num:7,text:"Brown CV, et al. Rhabdomyolysis: an American Association for the Surgery of Trauma Critical Care Committee Clinical Consensus Document. Trauma Surg Acute Care Open. 2022;7(1):e000836."},{num:8,text:"EB Medicine. Rhabdomyolysis: Evidence-Based Management in the Emergency Department. 2024."},{num:9,text:"Ghahramani M, et al. The Role of Urine Alkalinization in Preventing Rhabdomyolysis-Induced Acute Kidney Injury: A Systematic Review and Meta-Analysis. J Clin Med. 2025;14(1):112."},{num:10,text:"Scharman EJ, Troutman WG. Prevention of kidney injury following rhabdomyolysis: a systematic review. Ann Pharmacother. 2013;47(1):90-105."},{num:11,text:"Fernandez WG, et al. Prediction of safe discharge of emergency department patients with acute rhabdomyolysis. Crit Care Med. 2005;33(5):926-927."}];export{c as RHABDOMYOLYSIS_NODE_COUNT,a as RHABDOMYOLYSIS_NODES,d as RHABDOMYOLYSIS_MODULE_LABELS,b as RHABDOMYOLYSIS_CRITICAL_ACTIONS,e as RHABDOMYOLYSIS_CITATIONS};
