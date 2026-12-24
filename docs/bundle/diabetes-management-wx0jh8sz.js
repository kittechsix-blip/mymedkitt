import"./shared-ejajptqh.js";var b=[{text:"Treat severe hypoglycemia (<40 or symptomatic) with D50 25-50mL IV",nodeId:"dm-hypo-severe"},{text:"Check for DKA/HHS: glucose, VBG/ABG, ketones, anion gap",nodeId:"dm-dka-screen"},{text:"Start insulin infusion (0.1 units/kg/hr) for DKA after fluids",nodeId:"dm-dka-link"},{text:"Give aggressive fluid resuscitation for HHS (often 6-10L deficit)",nodeId:"dm-hhs-management"},{text:"Correct sodium slowly (<10-12 mEq/L per 24h) to avoid osmotic demyelination",nodeId:"dm-hhs-management"},{text:"Continue basal insulin even if NPO (prevents rebound hyperglycemia)",nodeId:"dm-npo-management"},{text:"Use correctional insulin with sliding scale for inpatient management",nodeId:"dm-inpatient-regimen"},{text:"Bridge to outpatient diabetes care with medication reconciliation",nodeId:"dm-discharge-planning"}],a=[{id:"dm-start",type:"info",module:1,title:"Diabetes Management - Initial Assessment",body:`[ED hyperglycemia and affordable bridge care](#/tree/hyperglycemia-ed)

[Diabetes Management Steps Summary](#/info/dm-summary) - quick reference.

**Approach to the diabetic patient:**

**Immediate triage based on glucose level:**
- Glucose <70 mg/dL: [Hypoglycemia pathway](#/node/dm-hypo-severity)
- Glucose 70-180 mg/dL: Assess for DKA/HHS risk factors
- Glucose 180-300 mg/dL: Mild hyperglycemia, assess context
- Glucose >300 mg/dL: Evaluate for DKA/HHS
- Glucose >600 mg/dL: High suspicion for HHS

**Critical questions:**
1. Type 1 vs Type 2 diabetes?
2. On insulin? What type (pump, basal-bolus, premixed)?
3. Recent illness, missed doses, new medications?
4. Last oral intake? NPO status?

**Red flags requiring immediate text:**
- Altered mental status
- Kussmaul respirations (deep, rapid breathing)
- Fruity breath odor (ketones)
- Signs of dehydration/shock`,citation:[1,2],next:"dm-glucose-triage",summary:"Identify the acute diabetic emergency — DKA, HHS, or hypoglycemia require different management"},{id:"dm-glucose-triage",type:"question",module:1,title:"Current Glucose Level",body:`**What is the current point-of-care glucose?**

If glucose unknown, obtain fingerstick immediately.

**Clinical context matters:**
- Symptomatic hypoglycemia can occur at higher glucose in poorly controlled diabetics
- Euglycemic DKA (glucose <250) occurs with SGLT2 inhibitors
- Elderly/renal patients may have HHS at lower glucose levels`,citation:[1],options:[{label:"Hypoglycemia (<70 mg/dL)",description:"Or symptomatic at higher glucose",next:"dm-hypo-severity",urgency:"critical"},{label:"Normal/Mild Hyperglycemia (70-300 mg/dL)",description:"Assess for underlying cause",next:"dm-dka-screen"},{label:"Significant Hyperglycemia (>300 mg/dL)",description:"Evaluate for DKA/HHS",next:"dm-dka-screen",urgency:"urgent"}],summary:"Current Glucose Level — assess clinical status to guide next management decision"},{id:"dm-dka-screen",type:"question",module:1,title:"DKA/HHS Screening",body:`**Check for diabetic emergencies before routine hyperglycemia management.**

**DKA criteria — 2024 ADA/EASD consensus (all 3 required):** [1][2]
- **D (hyperglycemia):** glucose >=200 mg/dL OR known history of diabetes (history allows euglycemic DKA)
- **K (ketosis):** beta-hydroxybutyrate >=3.0 mmol/L (or ketonuria >=2+)
- **A (acidosis):** pH <7.3 AND/OR HCO3 <18 mmol/L

*The 2024 consensus REMOVED the anion gap from the diagnostic criteria and uses venous (not arterial) samples. Anion gap remains useful for tracking response but is no longer required for diagnosis.*

**HHS criteria:** [3]
- Glucose >600 mg/dL
- Serum osmolality >320 mOsm/kg
- Minimal/no ketosis
- pH usually >7.3

**Euglycemic DKA:**
- SGLT2 inhibitor use (empagliflozin, dapagliflozin, canagliflozin)
- Can present with glucose 150-250 mg/dL with full DKA
- Check beta-hydroxybutyrate if SGLT2i and any GI symptoms`,citation:[1,2,3],options:[{label:"DKA Confirmed or Suspected",description:"Acidosis + ketosis + hyperglycemia",next:"dm-dka-link",urgency:"critical"},{label:"HHS Suspected",description:"Glucose >600, osmolality >320, no significant ketosis",next:"dm-hhs-management",urgency:"critical"},{label:"No DKA/HHS - Routine Hyperglycemia",description:"Proceed to inpatient or outpatient pathway",next:"dm-type-assess"}],summary:"DKA/HHS Screening — assess clinical status to guide next management decision"},{id:"dm-dka-link",type:"result",module:1,title:"DKA Management",body:`**DKA requires dedicated protocol management.**

[Go to DKA Consult](#/tree/dka) for comprehensive management including:
- Fluid resuscitation strategy
- Insulin drip protocol
- Potassium management
- Transition to subcutaneous insulin
- Special populations (pregnancy, HD, SGLT2i)

**Key DKA pearls:**
- Never stop insulin just because glucose is low - add dextrose instead
- Start basal insulin early (within 6-12h) to prevent rebound DKA
- Resolution = AG <12, HCO3 >18, pH >7.3, eating (not just glucose normalization)`,recommendation:"Navigate to DKA consult for detailed protocol management.",citation:[1,2],confidence:"definitive",summary:"DKA Management — determine disposition and follow-up plan based on clinical findings"},{id:"dm-hhs-management",type:"result",module:1,title:"HHS Management",body:`**Hyperglycemic Hyperosmolar State (HHS)** [3]

**Characteristics:**
- Glucose often >600 mg/dL (can be >1000)
- Serum osmolality >320 mOsm/kg
- Minimal ketosis (BOHB usually <3)
- pH usually >7.3
- Profound dehydration (average 8-10L deficit)
- Mortality 10-20% (higher than DKA)

**Key differences from DKA:**
- Slower onset (days to weeks)
- More severe dehydration
- Higher mortality
- Often elderly with Type 2 DM
- Precipitants: infection, stroke, MI, medications

**Management priorities:**
1. **Aggressive fluid resuscitation** - NS 1L/hr for first 1-2 hours, then adjust
2. **Slower glucose correction** - Target 50-75 mg/dL/hr (faster correction risks cerebral edema)
3. **Insulin** - May delay until fluid resuscitation begun; lower doses than DKA (0.05-0.1 U/kg/hr)
4. **Electrolyte monitoring** - K shifts similar to DKA
5. **Thromboprophylaxis** - High risk for VTE

**Osmolality calculation:** [2 x Na] + [Glucose/18] + [BUN/2.8]`,recommendation:"ICU admission. Aggressive fluid resuscitation with NS. Slower glucose correction than DKA. Thromboprophylaxis. Search for precipitant.",citation:[3,4],confidence:"definitive",treatment:{firstLine:{drug:"Normal Saline 0.9%",dose:"1 L/hr for 1-2 hours, then 250-500 mL/hr",route:"IV",frequency:"Continuous",duration:"Until euvolemic",notes:"Average deficit 8-10L. Switch to 0.45% NS when Na normalizes or is high. Add dextrose when glucose <300."},alternative:{drug:"Regular Insulin",dose:"0.05-0.1 U/kg/hr IV infusion",route:"IV",frequency:"Continuous",duration:"Until resolution",notes:"May delay until after initial fluid bolus. Lower dose than DKA. Target glucose drop 50-75 mg/dL/hr."},monitoring:"Glucose q1h, BMP q2-4h, osmolality q4h. ICU admission mandatory. Target osmolality decrease <3 mOsm/kg/hr."},summary:"HHS Management — determine disposition and follow-up plan based on clinical findings"},{id:"dm-type-assess",type:"question",module:1,title:"Type 1 vs Type 2 Assessment",body:`**Distinguishing diabetes type affects management decisions.**

**Type 1 indicators:**
- Younger onset (though can occur at any age)
- Normal or low BMI
- Rapid onset of symptoms
- History of DKA
- On basal-bolus insulin
- C-peptide low or undetectable
- Autoantibodies positive (GAD65, IA-2, ZnT8)

**Type 2 indicators:**
- Older onset (though increasing in youth)
- Overweight/obese BMI
- Gradual symptom onset
- May be on oral agents, GLP-1, or insulin
- C-peptide normal or high
- Associated metabolic syndrome

**Key management implications:**
- Type 1: NEVER stop insulin (will develop DKA)
- Type 2: Can often manage with oral agents initially`,citation:[1,5],options:[{label:"Type 1 or Insulin-Dependent",description:"On basal-bolus, history of DKA, or confirmed Type 1",next:"dm-pump-assess"},{label:"Type 2 Diabetes",description:"On oral agents, GLP-1, or basal insulin only",next:"dm-inpatient-vs-outpatient"},{label:"New Diagnosis / Unknown",description:"First presentation or type unclear",next:"dm-new-dx"}],summary:"Type 1 vs Type 2 Assessment — assess clinical status to guide next management decision"},{id:"dm-pump-assess",type:"question",module:1,title:"Insulin Pump Assessment",body:`**Is the patient on an insulin pump?**

**Pump continuation criteria:** [6]
- Patient is alert and able to manage pump
- Pump is functioning properly
- Adequate supplies available
- Patient is eating or will be eating
- Not going to OR

**Disconnect pump if:**
- Altered mental status
- Unable to self-manage
- Going to surgery/procedure
- DKA (need IV insulin)
- Pump malfunction
- MRI (must remove)

**When disconnecting:**
- Start IV insulin OR basal-bolus SC within 30 minutes
- Pump users have NO long-acting insulin - will develop DKA quickly without coverage
- Document pump settings (basal rates, ICR, correction factor)`,citation:[6],options:[{label:"On Pump - Continue",description:"Alert, functioning pump, able to manage",next:"dm-pump-continue"},{label:"On Pump - Disconnect",description:"AMS, surgery, DKA, pump issue",next:"dm-pump-disconnect",urgency:"urgent"},{label:"Not on Pump",description:"On injections (MDI)",next:"dm-inpatient-vs-outpatient"}],summary:"Insulin Pump Assessment — assess clinical status to guide next management decision"},{id:"dm-pump-continue",type:"result",module:1,title:"Continue Insulin Pump",body:`**Insulin pump continuation protocol:** [6]

**Document:**
- Pump type and model
- Current basal rate(s)
- Insulin-to-carb ratio (ICR)
- Correction factor (sensitivity)
- Target glucose range
- Active insulin time

**Patient responsibilities:**
- Continue self-management
- Count carbs and bolus for meals
- Check glucose before meals and at bedtime
- Alert staff to any pump alarms
- Change infusion site if indicated

**Staff responsibilities:**
- Document glucose values in EMR
- Notify diabetes team if glucose consistently out of range
- Have backup insulin available (basal-bolus or IV drip)
- Know how to suspend/disconnect pump in emergency

**Target glucose:** 140-180 mg/dL inpatient`,recommendation:"Continue patient-managed insulin pump with documented settings. Target glucose 140-180 mg/dL. Have backup insulin available.",citation:[6],confidence:"definitive",summary:"Continue Insulin Pump — determine disposition and follow-up plan based on clinical findings"},{id:"dm-pump-disconnect",type:"result",module:1,title:"Disconnect Insulin Pump",body:`**Pump discontinuation with insulin transition:** [6]

**CRITICAL: Must start alternative insulin within 30 minutes of pump removal.**

Pump users have no long-acting insulin depot - DKA can develop within 4-6 hours.

**Transition to IV insulin (preferred for DKA, NPO, surgery):**
- Start IV regular insulin drip at 0.5-1 U/hr
- Adjust based on glucose monitoring
- See DKA consult if acidosis present

**Transition to SC basal-bolus:**
1. Calculate total daily dose: sum of 24h pump basal + typical daily boluses
2. Give 50% as basal (glargine SC once daily)
3. Divide remaining 50% as bolus insulin with meals
4. Add correction scale

**Example:** Pump user with basal rate 1 U/hr (24 U/day) + average 18 U boluses/day = 42 U TDD
- Basal: 21 U glargine SC daily
- Bolus: 7 U lispro with each meal`,recommendation:"Disconnect pump and start IV insulin or SC basal-bolus within 30 minutes. Calculate TDD from pump history. Monitor closely.",citation:[6],confidence:"definitive",treatment:{firstLine:{drug:"Insulin Glargine + Rapid-Acting Insulin",dose:"TDD from pump history: 50% as glargine, 50% divided with meals",route:"Subcutaneous",frequency:"Glargine daily, lispro/aspart with meals",duration:"Until pump resumed or discharge",notes:"Must start within 30 min of pump removal. Add correction scale."},alternative:{drug:"Regular Insulin IV Drip",dose:"0.5-1 U/hr, titrate to target",route:"IV",frequency:"Continuous",duration:"Until eating/pump resumed",notes:"Preferred for surgery, NPO, or DKA. See DKA consult for acidosis."},monitoring:"Glucose q1h on IV drip, q4-6h on SC. Start basal 2-4h before stopping IV drip."},summary:"Disconnect Insulin Pump — determine disposition and follow-up plan based on clinical findings"},{id:"dm-new-dx",type:"info",module:1,title:"New Diabetes Diagnosis",body:`**Approach to new diabetes in the ED/hospital:**

**Immediate assessment:**
1. Check for DKA (glucose, VBG, BMP, ketones)
2. Assess symptoms: polyuria, polydipsia, weight loss, fatigue
3. HbA1c if not recently checked

**Classification clues:**
- **Likely Type 1:** young, thin, rapid onset, DKA at presentation, FH of autoimmune disease
- **Likely Type 2:** older, obese, gradual onset, metabolic syndrome features
- **Uncertain:** send C-peptide (fasting), consider GAD65 antibodies

**Initial management:**
- If DKA: treat as DKA protocol
- If stable hyperglycemia: start basal insulin 0.1-0.2 U/kg/day
- Diabetes education consult
- Outpatient endocrinology follow-up

**Do NOT discharge without:**
- Glucose monitoring supplies
- Basic insulin education if starting insulin
- Follow-up appointment
- Hypoglycemia education and treatment supplies`,citation:[1,5],next:"dm-inpatient-vs-outpatient",summary:"New Diabetes Diagnosis — review key clinical information before proceeding"},{id:"dm-inpatient-vs-outpatient",type:"question",module:1,title:"Inpatient vs Outpatient Management",body:`**Is this patient being admitted or discharged?**

**Admission criteria for diabetes-related issues:**
- DKA or HHS
- Severe hypoglycemia with altered mental status
- Recurrent hypoglycemia
- New Type 1 diabetes
- Significant comorbid illness
- Unable to take oral medications
- Social factors preventing safe discharge

**Outpatient management appropriate if:**
- Stable glucose
- Eating/drinking normally
- No acute illness
- Able to self-manage
- Follow-up available`,citation:[1],options:[{label:"Inpatient Management",description:"Admission for hyperglycemia or comorbid illness",next:"dm-inpatient-target"},{label:"Outpatient Management",description:"Discharge with new/adjusted diabetes regimen",next:"dm-outpatient-start"}],summary:"Inpatient vs Outpatient Management — assess clinical status to guide next management decision"},{id:"dm-hypo-severity",type:"question",module:2,title:"Hypoglycemia Severity Assessment",body:`**Classify hypoglycemia severity:** [7]

**Level 1 (Alert, glucose 54-70 mg/dL):**
- Mild symptoms: tremor, palpitations, sweating, hunger
- Patient can self-treat
- Neurologically intact

**Level 2 (Alert, glucose <54 mg/dL):**
- More significant symptoms
- Still able to self-treat
- Clinically significant hypoglycemia

**Level 3 (Severe):**
- Altered mental status, confusion, seizure, loss of consciousness
- Requires assistance from another person
- May or may not have documented low glucose

**Whipple triad (confirms hypoglycemia as cause):**
1. Symptoms consistent with hypoglycemia
2. Low plasma glucose at time of symptoms
3. Resolution of symptoms with glucose correction`,citation:[7,8],options:[{label:"Level 1-2: Alert Patient",description:"Can take oral glucose",next:"dm-hypo-oral"},{label:"Level 3: Severe/AMS",description:"Cannot take oral, needs IV/IM treatment",next:"dm-hypo-severe",urgency:"critical"}],summary:"Hypoglycemia Severity Assessment — assess clinical status to guide next management decision"},{id:"dm-hypo-oral",type:"result",module:2,title:"Oral Hypoglycemia Treatment",body:`**Alert patient with hypoglycemia - oral treatment preferred:** [7]

**First-line: Fast-acting carbohydrates (15-20g)**
- 4 glucose tablets (4g each)
- 4 oz (120 mL) juice or regular soda
- 1 tablespoon honey or sugar
- 6-8 hard candies

**Rule of 15:**
1. Give 15-20g fast-acting carbs
2. Recheck glucose in 15 minutes
3. Repeat if still <70 mg/dL
4. Once >70, give snack with protein/fat to sustain

**Avoid:**
- Chocolate (fat slows absorption)
- Diet drinks (no sugar)
- Complex carbs initially (too slow)

**Follow with:**
- Snack or meal if next meal >1 hour away
- Investigate cause (missed meal, extra insulin, exercise, alcohol)`,recommendation:"Give 15-20g fast-acting carbohydrates. Recheck glucose in 15 minutes. Repeat if needed. Follow with protein-containing snack.",citation:[7],confidence:"definitive",treatment:{firstLine:{drug:"Oral Glucose",dose:"15-20 grams",route:"PO",frequency:"Repeat every 15 min if glucose remains <70",duration:"Until glucose >70 mg/dL",notes:"4 glucose tablets, 4 oz juice, or 1 tbsp honey. Follow with protein snack."},monitoring:"Recheck glucose q15 min until >70. Investigate underlying cause."},summary:"Oral Hypoglycemia Treatment — determine disposition and follow-up plan based on clinical findings"},{id:"dm-hypo-severe",type:"question",module:2,title:"Severe Hypoglycemia - IV Access?",body:`**Severe hypoglycemia requires immediate intervention.** [7][8]

**IV access available:**
- Dextrose 50% (D50W) or Dextrose 10% (D10W) preferred
- Faster and more reliable than IM glucagon

**No IV access:**
- Glucagon IM/SC/intranasal
- Can use IM in outer thigh through clothing
- Intranasal glucagon (Baqsimi) if available

**Special considerations:**
- Alcoholics: Give thiamine BEFORE or WITH dextrose (Wernicke prevention); never delay dextrose for hypoglycemia
- Malnourished patients: Same thiamine consideration
- Sulfonylurea overdose: Will need prolonged monitoring/treatment`,citation:[7,8],options:[{label:"IV Access Available",description:"Give IV dextrose",next:"dm-hypo-iv-dextrose",urgency:"critical"},{label:"No IV Access",description:"Give IM/intranasal glucagon",next:"dm-hypo-glucagon",urgency:"critical"}],summary:"Severe Hypoglycemia - IV Access? — assess clinical status to guide next management decision"},{id:"dm-hypo-iv-dextrose",type:"result",module:2,title:"IV Dextrose for Severe Hypoglycemia",body:`**IV dextrose is first-line for severe hypoglycemia with IV access:** [7][8]

**Adult dosing:**
- **D50W:** 25-50 mL (12.5-25g dextrose) IV push
- **D10W:** 100-250 mL (10-25g dextrose) IV infusion

**Why D10W may be preferred:**
- Less osmotic/tissue injury if extravasation
- Can run through peripheral IV safely
- Easier to titrate
- D50W is hyperosmolar and can cause phlebitis/tissue necrosis

**Expected response:**
- Mental status should improve within 5-15 minutes
- Recheck glucose after 15 minutes
- May need repeat dosing

**Calculator:** [Hypoglycemia Treatment Calculator](#/calculator/hypo-treatment)

**IMPORTANT - Never delay dextrose for hypoglycemia. Give thiamine before or with it in:**
- Chronic alcoholics
- Malnourished patients
- Suspected thiamine deficiency
- [Thiamine](#/drug/thiamine/hypoglycemia) 100 mg IV before or with dextrose`,recommendation:"D50W 25-50 mL IV push or D10W 100-250 mL IV. Recheck glucose in 15 min. Give thiamine before or with dextrose in alcoholics/malnourished; never delay dextrose for hypoglycemia.",citation:[7,8],confidence:"definitive",calculatorLinks:[{id:"hypo-treatment",label:"Calculate Dextrose Dose"}],treatment:{firstLine:{drug:"Dextrose 50% (D50W)",dose:"25-50 mL (12.5-25g)",route:"IV push",frequency:"Repeat in 15 min if glucose remains <70",duration:"Until glucose >70 mg/dL",notes:"Hyperosmolar - use large vein. Risk of phlebitis/extravasation injury."},alternative:{drug:"Dextrose 10% (D10W)",dose:"100-250 mL",route:"IV infusion",frequency:"Over 10-15 min, repeat PRN",duration:"Until glucose stable",notes:"Safer for peripheral IV. Preferred in some protocols."},monitoring:"Glucose q15 min until stable >100. May need D10W infusion for sustained hypoglycemia."},summary:"IV Dextrose for Severe Hypoglycemia — determine disposition and follow-up plan based on clinical findings"},{id:"dm-hypo-glucagon",type:"result",module:2,title:"Glucagon for Severe Hypoglycemia",body:`**Glucagon when IV access unavailable:** [7][8]

**Intramuscular/Subcutaneous:**
- [Glucagon](#/drug/glucagon/hypoglycemia) 1 mg IM or SC
- Can inject through clothing into lateral thigh
- Onset: 10-15 minutes
- May cause nausea/vomiting when patient wakes

**Intranasal (Baqsimi):**
- 3 mg intranasal (single-use device)
- No reconstitution needed
- Administer into one nostril
- Patient does not need to inhale

**Limitations of glucagon:**
- Requires intact hepatic glycogen stores
- May be ineffective in:
  - Alcohol-induced hypoglycemia (depleted glycogen)
  - Starvation
  - Adrenal insufficiency
  - Liver disease
- Duration shorter than IV dextrose

**After glucagon:**
- Position patient on side (vomiting risk)
- Give oral carbs when able to swallow
- Obtain IV access when possible
- Monitor for rebound hypoglycemia`,recommendation:"Glucagon 1 mg IM/SC or 3 mg intranasal. Position on side. Give oral carbs when alert. Obtain IV access.",citation:[7,8],confidence:"definitive",treatment:{firstLine:{drug:"Glucagon",dose:"1 mg",route:"IM or SC",frequency:"May repeat in 15 min if no response",duration:"Single dose usually sufficient",notes:"Can inject through clothing. Onset 10-15 min. Causes nausea."},alternative:{drug:"Glucagon Intranasal (Baqsimi)",dose:"3 mg",route:"Intranasal",frequency:"Single dose",duration:"One-time use device",notes:"No reconstitution. Does not require inhalation."},monitoring:"Recheck glucose q15 min. Give oral carbs when able to swallow. Obtain IV access."},summary:"Glucagon for Severe Hypoglycemia — determine disposition and follow-up plan based on clinical findings"},{id:"dm-hypo-cause",type:"question",module:2,title:"Hypoglycemia - Underlying Cause",body:`**After treating acute hypoglycemia, identify the cause:** [7][9]

**Common causes in diabetics:**
- Missed or delayed meal
- Excessive insulin dose
- Increased physical activity
- Alcohol (especially without food)
- Medication error
- Renal impairment (reduced insulin clearance)
- New medication interaction

**Sulfonylurea hypoglycemia:**
- Glipizide, glyburide, glimepiride
- Can cause prolonged hypoglycemia (12-72 hours)
- Requires extended monitoring
- May need octreotide

**Non-diabetic hypoglycemia (less common in ED):**
- Insulinoma
- Adrenal insufficiency
- Sepsis
- Liver failure
- Accidental/intentional insulin administration`,citation:[7,9],options:[{label:"Sulfonylurea-Induced",description:"On glipizide, glyburide, or glimepiride",next:"dm-hypo-sulfonylurea",urgency:"urgent"},{label:"Insulin-Induced",description:"Excessive dose or missed meal",next:"dm-hypo-insulin"},{label:"Other/Unknown Cause",description:"Alcohol, illness, or unclear etiology",next:"dm-hypo-other"}],summary:"Hypoglycemia - Underlying Cause — assess clinical status to guide next management decision"},{id:"dm-hypo-sulfonylurea",type:"result",module:2,title:"Sulfonylurea-Induced Hypoglycemia",body:`**Sulfonylurea hypoglycemia requires extended monitoring:** [9]

**Why it is dangerous:**
- Long half-life (glipizide 2-5h, glyburide 10h, glimepiride 5-9h)
- Continuous insulin secretion independent of glucose
- Active metabolites in renal impairment
- Hypoglycemia can recur for 12-72+ hours

**Management:**
1. IV dextrose as above
2. **D10W infusion** to maintain glucose 100-150 mg/dL
3. Consider [octreotide](#/drug/octreotide/sulfonylurea hypoglycemia) for refractory cases
4. Frequent glucose monitoring (q1-2h)
5. Admission for observation

**Octreotide:** [9]
- Inhibits insulin secretion
- Dose: 50-100 mcg SC/IV q6-8h
- Indicated for recurrent hypoglycemia despite dextrose
- Duration: until drug cleared (24-72h typically)

**Disposition:** Admission for observation minimum 12-24 hours, longer for glyburide or renal impairment.`,recommendation:"Admit for extended monitoring. D10W infusion to maintain glucose 100-150. Consider octreotide 50-100 mcg SC q6-8h for refractory cases.",citation:[9],confidence:"definitive",treatment:{firstLine:{drug:"Dextrose 10% (D10W) Infusion",dose:"100-200 mL/hr, titrate to glucose 100-150",route:"IV",frequency:"Continuous",duration:"24-72 hours depending on agent",notes:"Goal glucose 100-150 mg/dL. Check q1-2h initially."},alternative:{drug:"Octreotide",dose:"50-100 mcg",route:"SC or IV",frequency:"q6-8h",duration:"Until sulfonylurea cleared",notes:"For refractory hypoglycemia despite dextrose infusion. Inhibits insulin release."},monitoring:"Glucose q1-2h initially. Admission required. Extended monitoring for glyburide."},summary:"Sulfonylurea-Induced Hypoglycemia — determine disposition and follow-up plan based on clinical findings"},{id:"dm-hypo-insulin",type:"result",module:2,title:"Insulin-Induced Hypoglycemia",body:`**Insulin hypoglycemia - duration depends on insulin type:** [7]

**Rapid-acting (lispro, aspart, glulisine):**
- Peak: 1-2 hours
- Duration: 3-5 hours
- Observation: 2-4 hours usually sufficient

**Regular insulin:**
- Peak: 2-4 hours
- Duration: 6-8 hours
- Observation: 4-6 hours

**NPH/intermediate:**
- Peak: 4-10 hours
- Duration: 10-16 hours
- Observation: extended, consider admission

**Long-acting (glargine, detemir, degludec):**
- No significant peak but prolonged action
- Duration: 20-42 hours
- May cause delayed/prolonged hypoglycemia

**Disposition considerations:**
- Can discharge if glucose stable >100 for 2-4 hours (rapid-acting)
- Educate on cause and prevention
- Adjust insulin regimen if needed
- Follow up with diabetes provider`,recommendation:"Duration of observation based on insulin type. Educate on cause. Adjust regimen if indicated. Consider endocrine follow-up.",citation:[7],confidence:"definitive",summary:"Insulin-Induced Hypoglycemia — determine disposition and follow-up plan based on clinical findings"},{id:"dm-hypo-other",type:"result",module:2,title:"Hypoglycemia - Other Causes",body:`**Investigate underlying cause for recurrent/unexplained hypoglycemia:**

**Alcohol-induced:**
- Inhibits gluconeogenesis
- Depletes glycogen stores
- Glucagon may not work
- Give thiamine with dextrose
- May need D10W infusion

**Sepsis:**
- Increased glucose utilization
- Impaired gluconeogenesis
- Poor prognostic sign
- Treat underlying infection

**Adrenal insufficiency:**
- Cortisol required for gluconeogenesis
- Consider if recurrent hypoglycemia + hypotension
- Give stress-dose steroids if suspected

**Renal impairment:**
- Reduced insulin clearance
- Reduce insulin doses in CKD

**Discharge considerations:**
- Ensure glucose stable for appropriate observation period
- Investigate cause
- Diabetes regimen adjustment
- Outpatient follow-up
- Hypoglycemia education for patient/family`,recommendation:"Investigate underlying cause. Treat accordingly. Ensure appropriate observation period before discharge.",citation:[7,9],confidence:"recommended",summary:"Hypoglycemia - Other Causes — determine disposition and follow-up plan based on clinical findings"},{id:"dm-inpatient-target",type:"info",module:3,title:"Inpatient Glucose Targets",body:`**Glycemic targets for hospitalized patients:** [1][10]

**General inpatient (non-ICU):**
- Target: 140-180 mg/dL
- Preprandial: <140 mg/dL
- Random: <180 mg/dL
- Avoid glucose <70 mg/dL (hypoglycemia)

**ICU patients:**
- Target: 140-180 mg/dL (same as general)
- Previous target of 80-110 mg/dL abandoned due to increased hypoglycemia and mortality (NICE-SUGAR trial)

**Stricter targets (110-140 mg/dL) may be appropriate for:**
- Cardiac surgery patients
- Stroke patients (avoid hyperglycemia)
- Selected stable patients with low hypoglycemia risk

**Less strict targets (>180-200 mg/dL) may be appropriate for:**
- Terminal/palliative patients
- Severe comorbidities
- History of severe hypoglycemia
- Limited life expectancy`,citation:[1,10,11],next:"dm-inpatient-regimen",summary:"Inpatient Glucose Targets — review key clinical information before proceeding"},{id:"dm-inpatient-regimen",type:"question",module:3,title:"Inpatient Insulin Regimen Selection",body:`**Select insulin regimen based on clinical status:** [1][10]

**Basal-bolus-correction (preferred):**
- Best for most hospitalized diabetics
- Mimics physiologic insulin secretion
- Better glycemic control than sliding scale alone
- Requires patient to be eating

**IV insulin infusion:**
- Critical illness/ICU
- NPO status expected >12-24 hours
- DKA/HHS
- Perioperative management
- Refractory hyperglycemia

**Sliding scale alone (NOT recommended):**
- Reactive rather than proactive
- Does not prevent hyperglycemia
- Associated with worse outcomes
- Only appropriate for short-term/transitional use

**Calculators:**
- [TDD Estimator](#/calculator/tdd-estimator)
- [Basal/Bolus Calculator](#/calculator/basal-bolus-calc)`,citation:[1,10],calculatorLinks:[{id:"tdd-estimator",label:"Calculate TDD"},{id:"basal-bolus-calc",label:"Split Basal/Bolus"}],options:[{label:"Basal-Bolus-Correction",description:"Patient is eating or will eat",next:"dm-basal-bolus-protocol"},{label:"IV Insulin Drip",description:"NPO, critical illness, or perioperative",next:"dm-iv-insulin"},{label:"NPO Patient - Not Critical",description:"Short NPO period expected",next:"dm-npo-management"}],summary:"Inpatient Insulin Regimen Selection — assess clinical status to guide next management decision"},{id:"dm-basal-bolus-protocol",type:"info",module:3,title:"Basal-Bolus-Correction Protocol",body:`**Step 1: Estimate Total Daily Dose (TDD)** [1][10]

**If insulin-naive or dose unknown:**
- General: 0.4-0.5 U/kg/day
- Elderly/renal impairment: 0.2-0.3 U/kg/day
- Insulin-resistant (obese, on steroids): 0.5-0.6 U/kg/day
- High-dose steroids: may need 0.6-1.0 U/kg/day

**If on home insulin:**
- Use home TDD as starting point
- May reduce by 20-25% for acute illness with poor intake

**Step 2: Distribute TDD**
- **50% as BASAL:** Glargine once daily (or NPH BID)
- **50% as BOLUS:** Divide equally among 3 meals (lispro/aspart/glulisine)

**Step 3: Add Correction Scale**
- Correction factor = 1800 / TDD (for rapid insulin)
- Example: TDD 60 U -> CF = 1800/60 = 30 (1 U drops glucose ~30 mg/dL)

[Sliding Scale Generator](#/calculator/sliding-scale-gen)`,citation:[1,10],calculatorLinks:[{id:"sliding-scale-gen",label:"Generate Sliding Scale"}],next:"dm-basal-bolus-example",summary:"Basal-Bolus-Correction Protocol — review key clinical information before proceeding"},{id:"dm-basal-bolus-example",type:"result",module:3,title:"Basal-Bolus Example & Orders",body:`**Example: 80 kg patient, insulin-naive** [10]

**Step 1: Calculate TDD**
- 0.4 U/kg x 80 kg = 32 U/day

**Step 2: Distribute**
- Basal: 16 U [Glargine](#/drug/insulin-glargine/inpatient) SC at bedtime
- Bolus: 16 U divided = ~5 U [Lispro](#/drug/insulin-lispro/inpatient) with each meal

**Step 3: Correction Scale (CF = 1800/32 = 56, round to 50)**

| Glucose | Correction Dose |
|---------|----------------|
| 150-199 | +1 U |
| 200-249 | +2 U |
| 250-299 | +3 U |
| 300-349 | +4 U |
| >350 | +5 U, notify MD |

**Adjustments:**
- If BG consistently >180: increase TDD by 10-20%
- If BG <100: decrease TDD by 10-20%
- If hypoglycemia: investigate cause, reduce insulin

**Hold bolus if NPO** (continue basal at 75-100%)`,recommendation:"Basal-bolus-correction: 50% TDD as glargine, 50% divided as meal-time lispro/aspart. Add correction scale. Adjust based on glucose trends.",citation:[1,10],confidence:"definitive",treatment:{firstLine:{drug:"Insulin Glargine (Basal)",dose:"50% of TDD once daily",route:"Subcutaneous",frequency:"Once daily at bedtime",duration:"Throughout hospitalization",notes:"Continue even if NPO (may reduce to 75-80% of usual dose)."},alternative:{drug:"Insulin Lispro/Aspart (Bolus)",dose:"50% of TDD divided equally at meals",route:"Subcutaneous",frequency:"With each meal (breakfast, lunch, dinner)",duration:"When eating",notes:"Hold if NPO or <50% meal consumed. Add correction scale."},monitoring:"Glucose before meals and at bedtime (QID). Adjust TDD by 10-20% based on trends."},summary:"Basal-Bolus Example & Orders — determine disposition and follow-up plan based on clinical findings"},{id:"dm-iv-insulin",type:"result",module:3,title:"IV Insulin Drip Protocol",body:`**IV insulin for critical illness, NPO, or perioperative:** [10][11]

**Standard preparation:**
- [Regular Insulin](#/drug/regular-insulin/iv drip) 100 U in 100 mL NS = 1 U/mL

**Starting rate:**
- Glucose 150-200: start 1-2 U/hr
- Glucose 200-300: start 2-4 U/hr
- Glucose >300: start 4-6 U/hr
- DKA: 0.1 U/kg/hr (see DKA consult)

**Titration (check glucose q1h):**
- Target: 140-180 mg/dL
- Glucose dropping appropriately (50-70/hr): no change
- Glucose dropping too slowly: increase rate by 1-2 U/hr
- Glucose dropping too fast or <100: decrease rate, add dextrose

**Dextrose supplementation:**
- Add D5W or D10W when glucose <150-200
- Goal: maintain glucose 140-180 while continuing insulin
- Never stop insulin abruptly in Type 1 or DKA

**Transition to SC:**
- Give basal insulin 2-4 hours BEFORE stopping drip
- Calculate TDD from IV rate: (avg hourly rate x 24) x 0.8
- Do not stop drip until SC basal has been absorbed`,recommendation:"Regular insulin drip 1 U/mL. Start 1-4 U/hr based on glucose. Target 140-180. Add dextrose when glucose <150-200.",citation:[10,11],confidence:"definitive",treatment:{firstLine:{drug:"Regular Insulin IV Drip",dose:"1-6 U/hr, titrate q1h to target 140-180",route:"IV continuous infusion",frequency:"Continuous with q1h glucose checks",duration:"Until eating or transitioned to SC",notes:"100 U in 100 mL NS = 1 U/mL. Add D5W/D10W when glucose <150."},monitoring:"Glucose q1h while on drip. BMP q6-12h for potassium. Transition to SC: give basal 2-4h before stopping drip."},summary:"IV Insulin Drip Protocol — determine disposition and follow-up plan based on clinical findings"},{id:"dm-npo-management",type:"result",module:3,title:"NPO Diabetic Patient Management",body:`**Managing the NPO diabetic patient (non-critical):** [10]

**Type 1 Diabetes (NPO):**
- MUST continue basal insulin (will develop DKA without it)
- Hold meal-time bolus insulin
- May reduce basal by 20-25% if prolonged NPO
- Consider D5W maintenance to prevent hypoglycemia
- Monitor glucose q4-6h

**Type 2 Diabetes (NPO):**
- Continue basal insulin at 75-100% of usual dose
- Hold oral agents (especially metformin if contrast planned)
- Hold GLP-1 agonists
- Correction-scale insulin for hyperglycemia
- Monitor glucose q4-6h

**Short NPO period (<12 hours):**
- Usually can manage with basal + correction scale
- Resume normal regimen when eating

**Extended NPO (>24 hours):**
- Consider IV insulin drip for tighter control
- D5W infusion to prevent hypoglycemia
- Frequent monitoring`,recommendation:"Type 1: Continue basal, hold bolus, monitor closely. Type 2: Continue basal at 75-100%, hold oral agents, correction scale PRN.",citation:[10],confidence:"definitive",summary:"NPO Diabetic Patient Management — determine disposition and follow-up plan based on clinical findings"},{id:"dm-steroid-induced",type:"result",module:3,title:"Steroid-Induced Hyperglycemia",body:`**Corticosteroids cause significant hyperglycemia:** [12]

**Mechanism:**
- Increase hepatic gluconeogenesis
- Decrease peripheral glucose uptake
- Increase insulin resistance

**Pattern with once-daily morning steroids:**
- Glucose peaks afternoon/evening (4-8 hours post-dose)
- May be near-normal fasting
- NPH at breakfast covers this pattern well

**Management approach:**

**New hyperglycemia on steroids:**
- Start NPH 0.1-0.2 U/kg in morning (with steroid dose)
- Or increase basal by 20-40%
- Add correction scale

**Known diabetic on steroids:**
- Increase TDD by 20-50% depending on steroid dose
- May need to double insulin in high-dose steroids
- Consider adding NPH to existing basal-bolus

**Steroid taper:**
- Reduce insulin proportionally as steroids reduced
- Monitor closely for hypoglycemia during taper

**Rule of thumb:**
- Prednisone 10-20 mg: increase TDD ~20%
- Prednisone 20-40 mg: increase TDD ~40%
- Prednisone >40 mg: increase TDD ~50-100%`,recommendation:"Add or increase insulin based on steroid dose. NPH covers afternoon peak from morning steroids. Reduce insulin as steroids taper.",citation:[12],confidence:"recommended",treatment:{firstLine:{drug:"NPH Insulin",dose:"0.1-0.2 U/kg in morning with steroid dose",route:"Subcutaneous",frequency:"Once daily with morning steroid",duration:"While on steroids",notes:"Matches peak action of NPH (4-8h) with steroid-induced hyperglycemia peak."},alternative:{drug:"Increase existing basal insulin",dose:"Increase TDD 20-50% based on steroid dose",route:"Subcutaneous",frequency:"As per existing regimen",duration:"While on steroids",notes:"Reduce proportionally as steroids tapered."},monitoring:"Glucose QID. Watch for afternoon/evening peaks. Adjust with steroid taper."},summary:"Steroid-Induced Hyperglycemia — determine disposition and follow-up plan based on clinical findings"},{id:"dm-outpatient-start",type:"question",module:4,title:"Outpatient Diabetes Management",body:`**Outpatient diabetes management decision points:** [5]

**Is patient already on therapy?**
- If yes: assess current control, adjust regimen
- If no: determine initial therapy

**HbA1c targets:**
- General: <7.0%
- More strict (<6.5%): young, healthy, low hypoglycemia risk
- Less strict (<8.0%): elderly, limited life expectancy, hypoglycemia risk

**When to initiate insulin:**
- HbA1c >10%
- Glucose >300 mg/dL with symptoms
- Type 1 diabetes (always)
- Pregnancy with diabetes
- Failure of oral agents
- Hospitalization for hyperglycemia`,citation:[5,13],options:[{label:"Start New Oral Therapy",description:"First-line therapy or adding agents",next:"dm-oral-agents"},{label:"Start Insulin",description:"HbA1c >10%, glucose >300, or failed oral agents",next:"dm-outpatient-insulin"},{label:"Adjust Existing Regimen",description:"Patient on therapy, not at goal",next:"dm-regimen-adjust"}],summary:"Outpatient Diabetes Management — assess clinical status to guide next management decision"},{id:"dm-oral-agents",type:"info",module:4,title:"Oral Diabetes Agents",body:`**First-line: Metformin** [5][13]

[Metformin](#/drug/metformin/diabetes):
- Start 500 mg daily with dinner, increase to 500 mg BID after 1 week
- Target: 1000 mg BID (max 2550 mg/day)
- GI side effects common initially (start low, titrate slow)
- Contraindicated: eGFR <30, acute kidney injury, contrast within 48h
- Hold if eGFR 30-45 (reassess)

**Second-line agents (add to metformin if not at goal):**

**SGLT2 Inhibitors** (empagliflozin, dapagliflozin, canagliflozin):
- Cardiovascular and renal benefits (especially with HFrEF or CKD)
- Weight loss
- Risk: euglycemic DKA, UTI, genital yeast infections
- Stop before surgery

**GLP-1 Receptor Agonists** (semaglutide, liraglutide, dulaglutide):
- Weight loss benefit
- Cardiovascular benefit
- GI side effects (nausea, vomiting)
- Injectable or oral (semaglutide)

**Sulfonylureas** (glipizide, glimepiride):
- Inexpensive
- Risk of hypoglycemia and weight gain
- Avoid glyburide (long half-life, hypoglycemia risk)`,citation:[5,13],next:"dm-oral-agents-choice",summary:"Oral Diabetes Agents — review key clinical information before proceeding"},{id:"dm-oral-agents-choice",type:"result",module:4,title:"Oral Agent Selection",body:`**Agent selection based on patient factors:** [5][13]

**If HFrEF or CKD (eGFR 25-60):**
- SGLT2 inhibitor preferred (empagliflozin, dapagliflozin)
- Proven mortality benefit in heart failure
- Renal protection independent of glucose

**If ASCVD:**
- GLP-1 agonist (semaglutide, liraglutide) or SGLT2i
- Both have cardiovascular benefit

**If weight loss desired:**
- GLP-1 agonist (significant weight loss)
- SGLT2 inhibitor (modest weight loss)
- Avoid sulfonylureas (weight gain)

**If cost is major factor:**
- Metformin (very inexpensive)
- Sulfonylurea (inexpensive)
- GLP-1 and SGLT2i are expensive without insurance

**If hypoglycemia risk high:**
- Avoid sulfonylureas
- Metformin, SGLT2i, GLP-1 agonists have low hypoglycemia risk

**SGLT2i warning:**
- Risk of euglycemic DKA (counsel patients)
- Hold before major surgery
- UTI/yeast infection risk`,recommendation:"Metformin first-line. Add SGLT2i if HF/CKD, GLP-1 if weight loss/ASCVD. Avoid sulfonylureas if hypoglycemia risk.",citation:[5,13],confidence:"definitive",summary:"Oral Agent Selection — determine disposition and follow-up plan based on clinical findings"},{id:"dm-outpatient-insulin",type:"info",module:4,title:"Outpatient Insulin Initiation",body:`**Starting insulin in the outpatient setting:** [5]

**Basal insulin first (easiest for patients):**
- [Glargine](#/drug/insulin-glargine/outpatient) or degludec once daily
- Start: 0.1-0.2 U/kg/day (or 10 U fixed dose)
- Take at same time daily (bedtime or morning)
- Titrate: increase by 2 U every 3 days until fasting glucose at target

**Calculator:** [TDD Estimator](#/calculator/tdd-estimator)

**Example: 90 kg patient**
- Starting dose: 0.15 U/kg = ~14 U glargine at bedtime
- Target fasting glucose: 80-130 mg/dL
- If fasting glucose >130: increase by 2 U every 3 days

**Continue oral agents initially:**
- Continue metformin (unless contraindicated)
- May continue GLP-1 agonist
- Consider stopping sulfonylurea (hypoglycemia risk with insulin)

**When to add mealtime insulin:**
- Basal optimized (fasting at goal) but A1c still elevated
- Start with largest meal
- Or consider premixed insulin (simpler but less flexible)`,citation:[5],calculatorLinks:[{id:"tdd-estimator",label:"Calculate Starting Dose"}],next:"dm-outpatient-insulin-titration",summary:"Outpatient Insulin Initiation — review key clinical information before proceeding"},{id:"dm-outpatient-insulin-titration",type:"result",module:4,title:"Insulin Titration Protocol",body:`**Basal insulin titration (patient self-titration):** [5]

**Fasting Glucose-Based Adjustment:**

| Fasting Glucose (mg/dL) | Adjustment |
|------------------------|------------|
| <70 (hypoglycemia) | Decrease by 2-4 U |
| 70-130 (at goal) | No change |
| 130-180 | Increase by 2 U |
| >180 | Increase by 4 U |

**Titrate every 3 days until fasting glucose at goal.**

**Adding mealtime insulin:**
- Start 4 U or 10% of basal dose with largest meal
- Titrate based on post-meal glucose (target <180 at 2h)
- Carb counting: use insulin-to-carb ratio (ICR)

[Carb-to-Insulin Ratio Calculator](#/calculator/icr-calc)

**ICR calculation (500 rule):**
- ICR = 500 / TDD
- Example: TDD 50 U -> ICR = 10 (1 U per 10g carbs)

**Correction factor (1800 rule for rapid insulin):**
- CF = 1800 / TDD
- Example: TDD 50 U -> CF = 36 (1 U drops glucose ~36 mg/dL)`,recommendation:"Start basal 0.1-0.2 U/kg. Titrate by 2-4 U every 3 days based on fasting glucose. Add mealtime insulin when basal optimized but A1c still elevated.",citation:[5],confidence:"definitive",calculatorLinks:[{id:"icr-calc",label:"Calculate ICR"}],treatment:{firstLine:{drug:"Insulin Glargine (Basal)",dose:"0.1-0.2 U/kg once daily",route:"Subcutaneous",frequency:"Once daily at bedtime",duration:"Ongoing",notes:"Titrate by 2-4 U every 3 days until fasting glucose 80-130."},alternative:{drug:"Insulin Lispro/Aspart (Mealtime)",dose:"4 U or 10% of basal with largest meal",route:"Subcutaneous",frequency:"With meal",duration:"When adding prandial coverage",notes:"Use carb counting with ICR for flexible dosing."},monitoring:"Fasting glucose daily. Adjust every 3 days. Check A1c in 3 months."},summary:"Insulin Titration Protocol — determine disposition and follow-up plan based on clinical findings"},{id:"dm-regimen-adjust",type:"result",module:4,title:"Adjusting Existing Regimen",body:`**Adjusting diabetes regimen for patients not at goal:** [5]

**If on metformin alone (A1c 7-9%):**
- Add second agent: SGLT2i, GLP-1 agonist, or sulfonylurea
- Choose based on comorbidities and patient factors

**If on dual oral therapy (A1c 8-10%):**
- Add third agent OR
- Add basal insulin (often more effective)

**If on basal insulin + orals:**
- Optimize basal dose first (titrate to fasting goal)
- If fasting at goal but A1c still elevated: add mealtime insulin
- Consider GLP-1 agonist if not already on (can combine with basal)

**If on basal-bolus:**
- Review technique (injection sites, timing)
- Review carb counting accuracy
- Adjust TDD based on patterns
- Consider CGM for trend data

**Red flags requiring urgent intervention:**
- A1c >10% or glucose >300 with symptoms
- Recent hospitalization for hyperglycemia
- New DKA (especially in Type 2 - concerning for latent autoimmune diabetes)`,recommendation:"Intensify therapy stepwise. Optimize current regimen before adding agents. Basal insulin often more effective than third oral agent.",citation:[5],confidence:"recommended",summary:"Adjusting Existing Regimen — determine disposition and follow-up plan based on clinical findings"},{id:"dm-special-situations",type:"question",module:5,title:"Special Situations",body:"**Select the clinical scenario:**",options:[{label:"IV to SC Insulin Transition",description:"Transitioning from drip to subcutaneous",next:"dm-iv-to-sc"},{label:"Discharge Planning",description:"Preparing diabetic patient for discharge",next:"dm-discharge-planning"},{label:"Perioperative Management",description:"Surgery/procedure in diabetic patient",next:"dm-perioperative"}],summary:"Special Situations — assess clinical status to guide next management decision"},{id:"dm-iv-to-sc",type:"result",module:5,title:"IV to SC Insulin Transition",body:`**Transitioning from IV insulin drip to subcutaneous:** [10]

**Timing is critical:**
- Give SC basal insulin 2-4 hours BEFORE stopping IV drip
- This allows SC insulin to reach therapeutic level
- Stopping drip without basal = rapid hyperglycemia/DKA in Type 1

**Calculating SC dose from IV drip:**
1. Determine average hourly IV rate over last 6-12 hours
2. Calculate estimated daily dose: (hourly rate x 24) x 0.8
3. Distribute as basal-bolus (50/50) if eating

**Example:**
- Average IV rate: 2.5 U/hr
- Estimated TDD: (2.5 x 24) x 0.8 = 48 U/day
- Basal: 24 U glargine SC
- Bolus: 8 U with each meal (if eating)

**Alternative for NPO patient:**
- Give full calculated dose as basal only
- Add correction scale
- Start bolus when eating

**Timeline:**
- Give glargine at usual basal time (or now if transitioning)
- Continue IV drip for 2-4 hours
- Stop drip, start meal-time insulin with next meal`,recommendation:"Calculate TDD from IV rate x 24 x 0.8. Give basal 2-4 hours before stopping drip. Never stop IV drip without basal coverage.",citation:[10],confidence:"definitive",summary:"IV to SC Insulin Transition — determine disposition and follow-up plan based on clinical findings"},{id:"dm-discharge-planning",type:"result",module:5,title:"Diabetes Discharge Planning",body:`**Essential discharge components:** [14]

**Medication reconciliation:**
- Clear insulin regimen (names, doses, timing)
- Oral agent adjustments
- Supplies: insulin, needles/pens, glucose monitor, strips, lancets

**Patient education (Teach-back method):**
- Insulin injection technique
- Glucose monitoring schedule
- Hypoglycemia recognition and treatment
- Sick-day rules (when to check ketones, when to seek care)

**Follow-up:**
- Primary care or endocrinology within 1-2 weeks
- A1c check in 3 months
- Diabetes educator referral if new to insulin

**Red flag education - return if:**
- Persistent vomiting
- Glucose consistently >300 despite medication
- Signs of DKA (nausea, vomiting, abdominal pain, rapid breathing)
- Severe hypoglycemia
- Unable to eat or drink

**Written instructions:**
- Insulin type, dose, and timing
- Target glucose ranges
- Hypoglycemia treatment steps
- Emergency contact numbers`,recommendation:"Ensure clear medication instructions, adequate supplies, hypoglycemia education, sick-day rules, and close follow-up.",citation:[14],confidence:"definitive",summary:"Diabetes Discharge Planning — determine disposition and follow-up plan based on clinical findings"},{id:"dm-perioperative",type:"result",module:5,title:"Perioperative Diabetes Management",body:`**Perioperative glucose management:** [15]

**Preoperative:**
- Target glucose 140-180 mg/dL
- Hold metformin if contrast planned or major surgery
- Hold SGLT2 inhibitors 3-4 days before surgery (DKA risk)
- Continue basal insulin at 75-100% of usual dose
- Hold morning bolus/mealtime insulin if NPO

**Day of surgery:**
- Check morning glucose
- Basal insulin: give 75-100% of usual dose
- Bolus insulin: hold if NPO
- Oral agents: hold day of surgery
- GLP-1 agonists: hold (delays gastric emptying)

**Intraoperative:**
- IV insulin drip for major surgery or poor control
- Check glucose q1-2h
- D5W if glucose <150 and on insulin

**Postoperative:**
- Continue IV insulin until eating
- Transition to SC as above (basal 2-4h before stopping drip)
- Resume oral agents when eating and renal function stable
- Resume metformin when creatinine stable and no contrast planned

**SGLT2 inhibitor post-op:**
- Do not restart until eating well
- Monitor for euglycemic DKA
- Ensure adequate hydration`,recommendation:"Continue basal insulin, hold bolus/orals day of surgery. IV insulin for major surgery. Transition to SC when eating.",citation:[15],confidence:"definitive",summary:"Perioperative Diabetes Management — determine disposition and follow-up plan based on clinical findings"}],c=a.length,d=["Initial Assessment","Hypoglycemia","Inpatient Hyperglycemia","Outpatient Management","Special Situations"],e=[{num:1,text:"ElSayed NA, Aleppo G, Aroda VR, et al. 16. Diabetes Care in the Hospital: Standards of Care in Diabetes - 2024. Diabetes Care. 2024;47(Suppl 1):S295-S306."},{num:2,text:"Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic Crises in Adults With Diabetes: A Consensus Report (ADA/EASD/JBDS/AACE/DTS). Diabetes Care. 2024;47(8):1257-1275."},{num:3,text:"Pasquel FJ, Umpierrez GE. Hyperosmolar Hyperglycemic State: A Historic Review of the Clinical Presentation, Diagnosis, and Treatment. Diabetes Care. 2014;37(11):3124-3131."},{num:4,text:"Fadini GP, de Kreutzenberg SV, Rigato M, et al. Characteristics and Outcomes of the Hyperglycemic Hyperosmolar Non-Ketotic Syndrome in a Cohort of 51 Consecutive Cases at a Single Center. Diabetes Res Clin Pract. 2011;94(2):172-179."},{num:5,text:"ElSayed NA, Aleppo G, Aroda VR, et al. 9. Pharmacologic Approaches to Glycemic Treatment: Standards of Care in Diabetes - 2024. Diabetes Care. 2024;47(Suppl 1):S158-S178."},{num:6,text:"Boyle ME, Seifert KM, Beer KA, et al. Guidelines for Application of Continuous Subcutaneous Insulin Infusion (Insulin Pump) Therapy in the Perioperative Period. J Diabetes Sci Technol. 2012;6(1):184-190."},{num:7,text:"ElSayed NA, Aleppo G, Aroda VR, et al. 6. Glycemic Goals and Hypoglycemia: Standards of Care in Diabetes - 2024. Diabetes Care. 2024;47(Suppl 1):S111-S125."},{num:8,text:"Cryer PE, Axelrod L, Grossman AB, et al. Evaluation and Management of Adult Hypoglycemic Disorders: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2009;94(3):709-728."},{num:9,text:"Murad MH, Coto-Yglesias F, Wang AT, et al. Drug-Induced Hypoglycemia: A Systematic Review. J Clin Endocrinol Metab. 2009;94(3):741-745."},{num:10,text:"Umpierrez GE, Hellman R, Korytkowski MT, et al. Management of Hyperglycemia in Hospitalized Patients in Non-Critical Care Setting: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2012;97(1):16-38."},{num:11,text:"NICE-SUGAR Study Investigators. Intensive versus Conventional Glucose Control in Critically Ill Patients. N Engl J Med. 2009;360(13):1283-1297."},{num:12,text:"Kwon S, Hermayer KL. Glucocorticoid-Induced Hyperglycemia. Am J Med Sci. 2013;345(4):274-277."},{num:13,text:"American Diabetes Association Professional Practice Committee. Summary of Revisions: Standards of Care in Diabetes - 2024. Diabetes Care. 2024;47(Suppl 1):S1-S4."},{num:14,text:"Dungan KM. The Effect of Diabetes on Hospital Readmissions. J Diabetes Sci Technol. 2012;6(5):1045-1052."},{num:15,text:"Duggan EW, Carlson K, Umpierrez GE. Perioperative Hyperglycemia Management: An Update. Anesthesiology. 2017;126(3):547-560."}];export{c as DIABETES_MANAGEMENT_NODE_COUNT,a as DIABETES_MANAGEMENT_NODES,d as DIABETES_MANAGEMENT_MODULE_LABELS,b as DIABETES_MANAGEMENT_CRITICAL_ACTIONS,e as DIABETES_MANAGEMENT_CITATIONS};
