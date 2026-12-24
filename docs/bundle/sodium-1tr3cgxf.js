import"./shared-qab3xfew.js";var b=[{text:"Assess severity of hyponatremia: severe symptoms require immediate 3% saline",nodeId:"na-hypo-symptoms"},{text:"Give 3% saline 100mL bolus for severe symptomatic hyponatremia",nodeId:"na-hypo-emergency"},{text:"Calculate serum osmolality and check urine osmolality/sodium",nodeId:"na-hypo-etiology"},{text:"Limit sodium correction to <8-10 mEq/L in 24h (avoid osmotic demyelination)",nodeId:"na-hypo-emergency"},{text:"Fluid restrict to 800-1000mL/day for SIAD",nodeId:"na-siad-treatment"},{text:"Correct hypernatremia slowly with D5W or 0.45% saline (<10-12 mEq/L per 24h)",nodeId:"na-hyper-fwd"},{text:"Monitor sodium q2-4h during active correction",nodeId:"na-hypo-emergency"},{text:"Treat underlying cause (not just the number)",nodeId:"na-start"}],a=[{id:"na-start",type:"question",module:1,title:"Sodium Level",body:`[Sodium Disorders Steps Summary](#/info/na-summary) — stepwise management of hyponatremia and hypernatremia.

What is the serum sodium level?

Confirm result with clinical context. Consider repeating if unexpected or if sample was drawn from an IV-containing arm.`,options:[{label:"Hyponatremia (Na+ < 135 mEq/L)",next:"na-hypo-symptoms"},{label:"Hypernatremia (Na+ > 145 mEq/L)",next:"na-hyper-assess"}],summary:"Confirm sodium result with clinical context — repeat if unexpected or drawn from IV-containing arm"},{id:"na-hypo-symptoms",type:"question",module:1,title:"Symptom Severity",body:`Assess for neurological symptoms of hyponatremia. Symptom severity — not the sodium number alone — determines urgency of treatment.

**Severe symptoms:**
• Seizures
• Obtundation or coma
• Respiratory arrest

**Moderate symptoms:**
• Nausea and vomiting
• Confusion or disorientation
• Severe headache

**Mild or asymptomatic:**
• Subtle cognitive changes, gait instability, or fatigue
• Incidental finding on labs`,citation:[1,5],summary:"Symptom severity determines urgency — seizures/coma need emergent 3% saline; incidental finding needs slow workup",options:[{label:"Severe or Moderate Symptoms",description:"Seizures, coma, respiratory arrest, vomiting, confusion",next:"na-hypo-emergency",urgency:"critical"},{label:"Mild or Asymptomatic",description:"Subtle changes, incidental finding, stable",next:"na-hypo-initial"}]},{id:"na-hypo-initial",type:"info",module:1,title:"Initial Laboratory Package",body:`**Order the diagnostic triad simultaneously:**

• **Serum osmolality** — distinguishes true hypotonic hyponatremia from non-hypotonic causes
• **Urine osmolality** — determines if ADH is active (>100 mOsm/kg) or suppressed (<100)
• **Urine sodium** — distinguishes renal from extrarenal sodium losses

[Hyponatremia Lab Interpretation](#/info/na-lab-interpretation) — stepwise algorithm for interpreting results

**Additional labs:** BMP, Mg, Phos, TSH, cortisol (AM), glucose, lipid panel, serum protein

**Give empirically:** [Thiamine](#/drug/thiamine/hyponatremia) **100 mg IV** — all patients undergoing sodium correction are at risk for osmotic demyelination syndrome (ODS), and thiamine deficiency dramatically increases this risk. [ODS Risk Factors](#/info/na-ods-risk)

**Check potassium** — concurrent hypokalemia is common and must be corrected simultaneously. [Potassium Disorders](#/tree/potassium)

Results typically return within 1-2 hours. Proceed to etiology once available.`,images:[{src:"images/sodium/central-pontine-myelinolysis.jpg",alt:"MRI T2 fat-sat showing trident-shaped increased signal in central pons — osmotic demyelination syndrome (ODS/CPM)",caption:'Central pontine myelinolysis MRI — "trident" T2 signal in pons from osmotic demyelination. Complication of too-rapid sodium correction (>10 mEq/L in 24h). (CC BY-SA 3.0)'}],citation:[1,3,8],next:"na-hypo-etiology",summary:"Order serum osm, urine osm, urine sodium simultaneously; give thiamine 100mg IV empirically; check and correct potassium"},{id:"na-hypo-etiology",type:"question",module:1,title:"Serum Osmolality Result",body:`The serum osmolality determines whether this is **true hypotonic hyponatremia** or a non-hypotonic cause.

**Hypotonic (<275 mOsm/kg):** True hyponatremia — excess water relative to sodium. Proceed to urine osmolality.

**Non-hypotonic (≥275 mOsm/kg):** Pseudohyponatremia or translocational hyponatremia. The sodium is artifactually low or diluted by effective osmoles.

[Non-Hypotonic Hyponatremia](#/info/na-non-hypotonic-info) — detailed explanation of translocational and pseudohyponatremia causes`,citation:[1,4],summary:"Serum osm <275 = true hypotonic hyponatremia; >=275 = pseudohyponatremia or translocational (hyperglycemia, mannitol)",options:[{label:"Serum Osm ≥ 275 (Non-Hypotonic)",description:"Hyperglycemia, mannitol, pseudohyponatremia",next:"na-non-hypotonic"},{label:"Serum Osm < 275 (Hypotonic)",description:"True hyponatremia — proceed to urine osm",next:"na-hypo-urine-osm"}]},{id:"na-non-hypotonic",type:"result",module:1,title:"Non-Hypotonic Hyponatremia",body:`**This is NOT true hyponatremia.** The measured sodium is low but total body water and sodium balance may be normal.

**Translocational (elevated osm):**
• Hyperglycemia — correct Na+ by adding **1.6 mEq/L for every 100 mg/dL glucose above 100** (use 2.4 mEq/L if glucose >400)
• Mannitol, IV contrast, glycine (TURP syndrome)
• Treatment: correct the underlying osmole

**Pseudohyponatremia (normal osm):**
• Severe hyperlipidemia (triglycerides >1500)
• Paraproteinemia (myeloma, Waldenström)
• Confirm with **point-of-care sodium** (direct ISE, not affected by protein/lipid interference)
• Treatment: treat the underlying condition

[Non-Hypotonic Hyponatremia](#/info/na-non-hypotonic-info)`,recommendation:"Non-hypotonic hyponatremia does not require sodium-directed therapy. For hyperglycemia: correct Na+ by +1.6 mEq/L per 100 mg/dL glucose above 100 (use 2.4 if glucose >400). For pseudohyponatremia: confirm with POC sodium (direct ISE). Treat the underlying cause (insulin for hyperglycemia, address hyperlipidemia or paraproteinemia). No hypertonic saline needed.",citation:[1,2,4]},{id:"na-hypo-urine-osm",type:"question",module:2,title:"Urine Osmolality",body:`Suspected water loading? Open [Psychogenic Polydipsia](#/tree/psychogenic-polydipsia).

Urine osmolality determines whether ADH (vasopressin) is active.

**Urine Osm ≤100 mOsm/kg** — ADH is appropriately suppressed. The kidney is maximally diluting urine. The problem is **excessive water intake or inadequate solute intake** overwhelming the kidney’s diluting capacity.

**Urine Osm > 100 mOsm/kg** — ADH is active (either appropriately or inappropriately). The kidney is concentrating urine when it should be diluting. Proceed to urine sodium to differentiate causes.`,citation:[1,3,6],summary:"Urine osm ≤100 = ADH suppressed (water excess); >100 = ADH active (appropriate or inappropriate) — proceed to urine sodium",options:[{label:"Urine Osm ≤100 (ADH suppressed)",description:"Water excess: polydipsia, beer potomania, tea-and-toast",next:"na-hypo-water-excess"},{label:"Urine Osm > 100 (ADH active)",description:"Proceed to urine sodium for etiology",next:"na-hypo-urine-na"}]},{id:"na-hypo-water-excess",type:"result",module:2,title:"Water Intake > Solute Intake",body:`**Urine Osm ≤100 mOsm/kg** suggests relative water excess. Open [Psychogenic Polydipsia](#/tree/psychogenic-polydipsia) for compulsive drinking. Assess dietary protein, salt and beer intake. Low solute limits water excretion. Severe neurologic symptoms attributable to hyponatremia require immediate [3% saline](#/info/pp-saline).

Supervise excess intake. Track urine hourly and check Na every 1–2 h during rapid changes. Feeding or stopping water can trigger aquaresis. For threatened limits call ICU and nephrology. See [Rescue](#/info/pp-rescue).`,recommendation:"No routine DDAVP clamp in primary polydipsia. Never give DDAVP with uncontrolled drinking. The injection label contraindicates polydipsia and hyponatremia. Correction protocols are off-label and require specialist oversight and reliable control of intake.",citation:[1,6,17,18,19],calculatorLinks:[{id:"psychogenic-polydipsia",label:"Psychogenic Polydipsia",kind:"tree"}]},{id:"na-hypo-urine-na",type:"question",module:2,title:"Urine Sodium",body:`Urine sodium differentiates **renal sodium losses** from **extrarenal losses** in the setting of ADH-mediated hyponatremia.

**Urine Na < 30 mEq/L** — The kidney is retaining sodium. Volume depletion (hypovolemic) or edematous states (hypervolemic) with reduced effective arterial blood volume.

**Urine Na > 30 mEq/L** — The kidney is wasting sodium. SIAD, diuretics, adrenal insufficiency, cerebral salt wasting, or renal failure.

**Caveat:** Diuretics can raise urine Na even in hypovolemic patients. Check urine Na **before** or >48 hours after last diuretic dose if possible.`,citation:[1,3],summary:"UNa <30 = kidney retaining sodium (hypovolemic or edematous); UNa >30 = kidney wasting (SIAD, diuretics, adrenal insufficiency)",options:[{label:"Urine Na < 30 mEq/L",description:"Low UNa — kidney retaining sodium",next:"na-hypo-low-una"},{label:"Urine Na > 30 mEq/L",description:"High UNa — kidney wasting sodium",next:"na-hypo-high-una"}]},{id:"na-hypo-low-una",type:"question",module:2,title:"Low UNa — Volume Assessment",body:`The kidney is retaining sodium, indicating **reduced effective circulating volume.** The key distinction is between true hypovolemia and hypervolemic states with reduced effective arterial blood volume.

**Hypovolemic (dry):**
• GI losses (vomiting, diarrhea)
• Third-spacing (pancreatitis, burns)
• Diaphoresis, insensible losses
• Clinical: tachycardia, orthostatic hypotension, poor skin turgor, dry mucous membranes

**Hypervolemic (edematous):**
• Heart failure
• Cirrhosis
• Nephrotic syndrome
• Clinical: peripheral edema, ascites, JVD, pulmonary rales`,citation:[1,2],summary:"Distinguish hypovolemic (dry: GI losses, third-spacing) from hypervolemic (edematous: CHF, cirrhosis, nephrotic syndrome)",options:[{label:"Hypovolemic (volume depleted)",description:"GI losses, third-spacing, dehydration",next:"na-hypo-hypovolemic"},{label:"Hypervolemic (edematous)",description:"Heart failure, cirrhosis, nephrotic syndrome",next:"na-hypo-hypervolemic"}]},{id:"na-hypo-emergency",type:"info",module:3,title:"Emergency Hypertonic Saline",body:`**Immediate treatment for severe symptomatic hyponatremia** (seizures, coma, respiratory distress).

[3% Hypertonic Saline](#/drug/hypertonic-saline/severe symptomatic) **100-150 mL IV bolus over 10-20 minutes.** Repeat up to 2 additional times (total 3 boluses) if severe symptoms persist.

**Target:** Raise Na+ by **4-6 mEq/L** in the first 1-2 hours — this is sufficient to reverse cerebral edema and stop seizures. Each 100 mL bolus of 3% NaCl raises Na+ approximately **2 mEq/L** in a 70 kg adult. For this patient’s own estimate, use the [Sodium Change per Liter calculator](#/calculator/adrogue-madias).

**Peripheral access is acceptable for boluses** — do NOT delay treatment for central line placement. Central access is preferred only for continuous infusions.

**SALSA Trial (2021):** Bolus 3% NaCl was noninferior to continuous infusion for symptomatic hyponatremia, with lower overcorrection rates.

**Give empirically:** [Thiamine](#/drug/thiamine/hyponatremia) **100 mg IV** now if not already given — thiamine deficiency increases ODS risk.

**After stabilization:** Recheck Na+ at 1 hour. If symptoms improved, proceed to correction limits.`,citation:[5,7,14],summary:"3% NaCl 100-150mL bolus over 10-20min (repeat x2); target 4-6 mEq/L rise in 1-2hr; peripheral access OK; give thiamine",safetyLevel:"critical",calculatorLinks:[{id:"adrogue-madias",label:"Sodium Change per Liter"}],treatment:{firstLine:{drug:"3% Hypertonic Saline",dose:"100-150 mL",route:"IV bolus",frequency:"Over 10-20 min, repeat x2 PRN",duration:"Until symptoms improve",notes:"Each 100 mL raises Na+ ~2 mEq/L (patient-specific estimate: Sodium Change per Liter calculator). Peripheral access OK for boluses."},alternative:{drug:"Thiamine",dose:"100 mg",route:"IV",frequency:"Once",duration:"Single dose",notes:"Give empirically to reduce ODS risk"},monitoring:"Recheck Na+ at 1 hour. Target 4-6 mEq/L rise in first 1-2 hours. Do not exceed 10 mEq/L in 24 hours."},next:"na-hypo-correction-limits"},{id:"na-hypo-correction-limits",type:"info",module:3,title:"Correction Rate Limits",body:`**Overcorrection causes osmotic demyelination syndrome (ODS)** — a devastating and often irreversible pontine and extrapontine injury.

**Maximum correction rates:**
• **Standard risk:** ≤10 mEq/L in first 24 hours, ≤18 mEq/L in 48 hours
• **High risk for ODS:** ≤8 mEq/L in first 24 hours

[ODS Risk Factors](#/info/na-ods-risk) — high-risk populations include: Na+ ≤105, alcohol use disorder, liver disease, malnutrition, hypokalemia, thiamine deficiency

**Key principle:** The goal is to correct enough to stop symptoms (4-6 mEq/L rise), then **slow down.** The acute danger is cerebral edema; the correction danger is ODS.

**If overcorrecting** stop active correction and call ICU and nephrology. No routine DDAVP clamp in primary polydipsia. Never give DDAVP with uncontrolled drinking. The injection label contraindicates polydipsia and hyponatremia. Correction protocols are off-label and require specialist oversight and reliable control of intake. [Water intoxication rescue](#/info/pp-rescue) · [General rescue](#/info/na-overcorrection)

Check Na every 1–2 h during rapid changes. Potassium replacement counts toward sodium correction.`,citation:[1,5,7,15,17,18,19],summary:"Review correction limits and potassium replacement. No automatic DDAVP for water intoxication. Avoid with uncontrolled drinking.",safetyLevel:"critical",calculatorLinks:[{id:"adrogue-madias",label:"Sodium Change per Liter"}],next:"na-hypo-ddavp-decision"},{id:"na-hypo-ddavp-decision",type:"question",module:3,title:"DDAVP Clamp Strategy",body:`No routine DDAVP clamp in primary polydipsia. Never give DDAVP with uncontrolled drinking. The injection label contraindicates polydipsia and hyponatremia. Correction protocols are off-label and require specialist oversight and reliable control of intake.

A [DDAVP clamp](#/info/na-ddavp-clamp) may limit aquaresis in selected patients with chronic severe hyponatremia at high risk of rapid correction, such as reversal of hypovolemia. Continue frequent sodium checks. Review existing desmopressin therapy with nephrology before changing it.`,citation:[1,7,17,18,19],summary:"Exclude primary polydipsia and uncontrolled intake before considering an off-label clamp with nephrology.",options:[{label:"Primary polydipsia or water loading",next:"na-hypo-water-excess"},{label:"Specialist-directed clamp",description:"Selected chronic cases with reliable fluid control",next:"na-hypo-ddavp-protocol"},{label:"Monitor Without Clamp",description:"Continue close observation and serial sodium",next:"na-hypo-initial"}]},{id:"na-hypo-ddavp-protocol",type:"info",module:3,title:"DDAVP Clamp-Bolus Protocol",body:`No routine DDAVP clamp in primary polydipsia. Never give DDAVP with uncontrolled drinking. The injection label contraindicates polydipsia and hyponatremia. Correction protocols are off-label and require specialist oversight and reliable control of intake.

**Step 1 — Lock the kidneys:**
[Desmopressin (DDAVP)](#/drug/desmopressin/ddavp clamp) **2 mcg IV q6-8h** (schedule doses around the clock). Monitor for ongoing fluid shifts.

**Step 2 — Controlled bolus correction:**
[3% Hypertonic Saline](#/drug/hypertonic-saline/ddavp clamp bolus) **100 mL IV bolus** — each bolus raises Na+ approximately **2 mEq/L** in a 70 kg adult. For this patient’s own estimate, use the [Sodium Change per Liter calculator](#/calculator/adrogue-madias). Give boluses every 4-6 hours as needed to achieve target correction rate.

**Step 3 — Monitor:**
• Check Na+ **every 2 hours** during active clamp
• Track cumulative 24-hour correction on a flow sheet
• Target: 4-6 mEq/L rise in first 24 hours for high-risk patients, up to 10 mEq/L for standard risk

**Step 4 — Discontinue clamp:**
• Once Na+ >125 mEq/L and underlying cause addressed
• Taper: extend DDAVP interval to q12h for 24 hours, then stop
• Continue monitoring Na+ q4-6h for 24 hours after stopping DDAVP

**If Na+ rises too fast despite clamp:** Confirm DDAVP dosing is adequate (urine Osm should be >500). Give **D5W 3 mL/kg/hr** to actively lower Na+ back to safe trajectory.

[DDAVP Clamp-Bolus Protocol](#/info/na-ddavp-clamp) — expanded protocol with discontinuation guidance`,citation:[1,7,8,17,18,19,20],summary:"Off-label specialist protocol. No routine clamp for primary polydipsia. Never give with uncontrolled drinking.",treatment:{firstLine:{drug:"Desmopressin (DDAVP)",dose:"2 mcg",route:"IV",frequency:"q6-8h",duration:"Until Na+ >125 and cause addressed",notes:"Off-label. Requires specialist oversight and reliable intake control."},alternative:{drug:"3% Hypertonic Saline",dose:"100 mL",route:"IV bolus",frequency:"q4-6h PRN",duration:"Until target correction achieved",notes:"Each bolus raises Na+ ~2 mEq/L in 70 kg adult."},monitoring:"Check Na+ q2h during clamp. Track cumulative 24h correction. Taper DDAVP to q12h x24h before discontinuing."},next:"na-hypo-etiology"},{id:"na-hypo-high-una",type:"question",module:4,title:"High UNa — Differential",body:`Urine Na >30 mEq/L with ADH-mediated hyponatremia. The kidney is actively wasting sodium. The three main causes are:

**SIAD (Syndrome of Inappropriate Antidiuresis):**
• Most common cause of euvolemic hyponatremia
• Euvolemic on exam, urine Osm >100, urine Na >30, low uric acid
• [SIAD Causes & Diagnosis](#/info/na-siad-causes) — medications, malignancy, neurologic, pulmonary

**Diuretic-induced:**
• Thiazides >> loops (thiazides impair dilution; loops impair concentration)
• May have UNa >30 despite being volume depleted
• Check urine Na 48 hours after holding diuretic — if still >30, not solely diuretic

**Adrenal insufficiency:**
• Primary (Addison) or secondary (pituitary)
• Cortisol is a tonic inhibitor of ADH — deficiency → unopposed ADH secretion
• Check AM cortisol and ACTH`,citation:[1,3,6],summary:"High UNa: SIAD (euvolemic, most common), diuretic-induced (thiazides >> loops), or adrenal insufficiency (check cortisol/ACTH)",options:[{label:"SIAD (euvolemic, no diuretic)",description:"Euvolemic, Urine Osm >100, Urine Na >30, low uric acid",next:"na-siad-treatment"},{label:"Diuretic-Induced",description:"On thiazide or recent diuretic use",next:"na-hypo-diuretic"},{label:"Adrenal Insufficiency",description:"Suspect cortisol deficiency, on chronic steroids, or critically ill",next:"na-hypo-adrenal"}]},{id:"na-siad-treatment",type:"info",module:4,title:"SIAD Treatment",body:`**First-line: Fluid restriction**
• Restrict to 800-1000 mL/day total fluid intake
• Effective only if urine Osm < 500 AND urine Osm/serum Osm ratio < 1.0
• If ratio >1.0, every mL of urine excretes more water than intake replaces — fluid restriction will fail

**Second-line: Oral urea**
[Oral Urea](#/drug/oral-urea/siad) **15-30g PO daily** (titrate up to 60g/day). Creates obligate osmotic diuresis. Bitter taste — mix with orange juice or cola. Ure-Na brand designed for palatability.

**Third-line: Salt tabs + loop diuretic**
[Sodium Chloride Tablets](#/drug/nacl-tablets/siad) **1-3g PO TID** + [Furosemide](#/drug/furosemide/siad) **20-40 mg PO daily**. The loop diuretic impairs urinary concentration (breaks the medullary gradient), and salt tabs replace renal sodium losses.

**NOT recommended: Vaptans** (tolvaptan, conivaptan). Unpredictable overcorrection risk, hepatotoxicity, expensive, no mortality benefit. European guidelines and IBCC explicitly recommend against.

**Treat the underlying cause:** Discontinue offending medication (SSRIs, carbamazepine, NSAIDs, opioids). Evaluate for occult malignancy if no obvious cause identified. [SIAD Causes & Diagnosis](#/info/na-siad-causes)`,citation:[6,8,9],summary:"Fluid restrict 800-1000mL/day; oral urea 15-30g if restriction fails; vaptans NOT recommended — overcorrection risk, hepatotoxicity",treatment:{firstLine:{drug:"Fluid Restriction",dose:"800-1000 mL/day",route:"PO",frequency:"Daily",duration:"Ongoing while SIAD persists",notes:"Effective only if urine Osm <500 and urine/serum Osm ratio <1.0"},alternative:{drug:"Oral Urea",dose:"15-30g (up to 60g)",route:"PO",frequency:"Daily",duration:"Ongoing",notes:"Mix with OJ or cola for palatability. Creates obligate osmotic diuresis."},monitoring:"Check Na+ daily during titration. Monitor urine Osm to assess response."},next:"na-hypo-monitoring"},{id:"na-hypo-diuretic",type:"result",module:4,title:"Diuretic-Induced Hyponatremia",body:`**Thiazide diuretics are the most common medication cause of hyponatremia.** Typically occurs within 2 weeks of initiation, especially in elderly women with low body mass.

**Mechanism:** Thiazides impair the kidney’s diluting segment (distal convoluted tubule) while preserving the concentrating segment. Loops do the opposite — they impair concentration, which is why loop diuretics rarely cause severe hyponatremia and are even used to treat SIAD.

**Management:**
• **Hold the thiazide immediately** — never rechallenge
• Replace volume deficit with normal saline if hypovolemic
• Check and correct potassium and magnesium

**HIGH overcorrection risk.** Once the thiazide is discontinued and volume is restored, the kidney rapidly excretes free water (ADH suppresses, diluting segment recovers). Na+ can rise 15-20 mEq/L in 24 hours without intervention.

• **If Na+ <120:** Proactive [Desmopressin (DDAVP)](#/drug/desmopressin/ddavp clamp) clamp strongly recommended
• Check Na+ every 2 hours for at least 24 hours after holding the diuretic
• [Overcorrection Rescue Protocol](#/info/na-overcorrection) if Na+ rising too fast`,recommendation:"Hold thiazide immediately and never rechallenge. Replace volume deficit with NS if hypovolemic. Correct K+ and Mg2+. HIGH overcorrection risk once diuretic held — consider proactive DDAVP clamp if Na+ <120. Monitor Na+ q2h for 24 hours. Have D5W and DDAVP rescue at bedside. Switch to loop diuretic if ongoing diuresis needed.",citation:[1,2,7],treatment:{firstLine:{drug:"Desmopressin (DDAVP)",dose:"2 mcg",route:"IV",frequency:"q6-8h",duration:"Until Na+ stable >125",notes:"Proactive clamp if Na+ <120. Prevents uncontrolled water diuresis."},alternative:{drug:"Normal Saline",dose:"Volume-based",route:"IV",frequency:"As needed",duration:"Until euvolemic",notes:"For volume repletion if hypovolemic. Monitor for rapid Na+ rise."},monitoring:"Na+ q2h for 24 hours after holding diuretic. Have D5W and DDAVP rescue at bedside."}},{id:"na-hypo-adrenal",type:"result",module:4,title:"Adrenal Insufficiency",body:`**Cortisol deficiency causes hyponatremia through two mechanisms:**
• Cortisol tonically inhibits ADH — deficiency leads to unopposed ADH secretion
• Reduced cardiac output and GFR → nonosmotic ADH release

**Diagnosis:**
• AM cortisol <3 mcg/dL → virtually diagnostic
• AM cortisol 3-18 mcg/dL → cosyntropin stimulation test
• AM cortisol >18 mcg/dL → AI unlikely
• Check ACTH to distinguish primary (high ACTH) from secondary (low ACTH)

**If hemodynamically unstable:**
• **Stress-dose hydrocortisone 100 mg IV** immediately — do NOT wait for cortisol results
• Then 50 mg IV q8h until stable
• Normal saline for volume resuscitation

**If stable:**
• Draw cortisol/ACTH, then start hydrocortisone 15 mg AM / 5 mg PM
• Na+ corrects as cortisol is replaced
• Monitor for overcorrection — ADH suppresses once cortisol is adequate`,recommendation:"Check AM cortisol and ACTH. If hemodynamically unstable, give stress-dose hydrocortisone 100 mg IV stat (do not wait for results), then 50 mg IV q8h. If stable, draw labs then start physiologic replacement (15 mg AM / 5 mg PM). Na+ corrects as cortisol is replaced. Monitor for overcorrection once ADH suppresses. Endocrinology consult for all new adrenal insufficiency diagnoses.",citation:[1,2,3],treatment:{firstLine:{drug:"Hydrocortisone",dose:"100 mg (stress dose) or 15 mg AM/5 mg PM (physiologic)",route:"IV (stress) or PO (physiologic)",frequency:"Stress: 100 mg stat then 50 mg q8h. Physiologic: BID",duration:"Until hemodynamically stable, then transition to maintenance",notes:"Do NOT wait for cortisol results if unstable. Na+ corrects as cortisol is replaced."},monitoring:"Monitor for Na+ overcorrection once ADH suppresses. Check cortisol response. Endocrinology consult."}},{id:"na-hypo-hypovolemic",type:"result",module:4,title:"Hypovolemic Hyponatremia",body:`**Volume depletion triggers nonosmotic ADH release** — the body prioritizes volume over tonicity. ADH retains free water, diluting sodium.

**Common causes:**
• GI losses (vomiting, diarrhea, NG suction)
• Third-spacing (pancreatitis, burns, bowel obstruction)
• Diaphoresis, insensible losses in febrile patients
• Cerebral salt wasting (post-neurosurgery)

**Management:**
• **Normal saline (0.9% NaCl)** for volume resuscitation — NS is hypertonic relative to the patient’s serum in severe hyponatremia
• Replace ongoing losses (NG output, drain output)
• Correct potassium and magnesium

**HIGH overcorrection risk.** Once euvolemia is restored, ADH suppresses abruptly. The kidney suddenly excretes a large volume of dilute urine ("aquaresis"), and Na+ can rise 15-20 mEq/L in hours.

• **If Na+ <120:** Proactive [Desmopressin (DDAVP)](#/drug/desmopressin/ddavp clamp) clamp before volume resuscitation
• Watch for sudden increase in urine output — this signals ADH suppression and imminent rapid Na+ rise
• Check Na+ every 2 hours during resuscitation
• [Overcorrection Rescue Protocol](#/info/na-overcorrection) at bedside`,recommendation:"Resuscitate with normal saline. HIGH overcorrection risk once euvolemia restored and ADH suppresses. If Na+ <120, start proactive DDAVP clamp before NS resuscitation. Monitor Na+ q2h. Watch for sudden urine output increase (signals ADH suppression). Correct K+ and Mg2+ concurrently. Have D5W and DDAVP rescue at bedside. Maximum correction 8-10 mEq/L in 24 hours.",citation:[1,4,7],treatment:{firstLine:{drug:"Normal Saline (0.9% NaCl)",dose:"Volume-based resuscitation",route:"IV",frequency:"As needed for volume repletion",duration:"Until euvolemic",notes:"NS is hypertonic relative to severely hyponatremic serum."},alternative:{drug:"Desmopressin (DDAVP)",dose:"2 mcg",route:"IV",frequency:"q6-8h",duration:"Until Na+ stable",notes:"Proactive clamp BEFORE NS if Na+ <120. Prevents overcorrection."},monitoring:"Na+ q2h. Watch for sudden urine output increase (signals ADH suppression). Max correction 8-10 mEq/L in 24h."}},{id:"na-hypo-hypervolemic",type:"result",module:4,title:"Hypervolemic Hyponatremia",body:`**Edematous states with reduced effective arterial blood volume** trigger ADH release despite total body water excess.

**Causes:**
• **Heart failure** — poor forward flow → baroreceptor-mediated ADH release
• **Cirrhosis** — splanchnic vasodilation → reduced effective arterial volume
• **Nephrotic syndrome** — hypoalbuminemia → reduced oncotic pressure

**Management:**
• **Fluid restriction** 1-1.5 L/day (first-line for all three)
• [Furosemide](#/drug/furosemide/hypernatremia) **20-40 mg IV** for diuresis — loop diuretics produce dilute urine and help correct Na+
• Treat the underlying condition (guideline-directed HF therapy, TIPS for cirrhosis)
• **Sodium restriction** <2g/day

**Avoid:**
• Normal saline — worsens total body sodium and edema
• Hypertonic saline — only if severe symptoms (seizures/coma), and only as temporizing bolus
• Vaptans — unpredictable overcorrection, hepatotoxicity, no mortality benefit

**Prognosis:** Hyponatremia in HF and cirrhosis is an independent marker of disease severity and mortality.`,recommendation:"Fluid restriction 1-1.5 L/day. Loop diuretic (furosemide 20-40 mg IV) for diuresis. Sodium restriction <2g/day. Treat the underlying disease (GDMT for HF, TIPS for cirrhosis). Avoid NS, hypertonic saline (unless seizures/coma), and vaptans. Hyponatremia is a marker of disease severity. Goal Na+ correction is slow and may not normalize until underlying disease improves.",citation:[1,2,8],treatment:{firstLine:{drug:"Fluid Restriction",dose:"1-1.5 L/day",route:"PO",frequency:"Daily",duration:"Ongoing",notes:"First-line for all hypervolemic hyponatremia."},alternative:{drug:"Furosemide",dose:"20-40 mg",route:"IV",frequency:"Daily or BID",duration:"Until euvolemic",notes:"Produces dilute urine, helps correct Na+. Also treat underlying HF/cirrhosis."},monitoring:"Slow correction expected. Na+ may not normalize until underlying disease improves."}},{id:"na-hypo-monitoring",type:"result",module:5,title:"HypoNa Monitoring & Disposition",body:`**Ongoing monitoring during hyponatremia treatment.**

**Active correction (Na+ <125 or symptomatic):**
• Check Na+ every **2 hours**
• Plot correction trajectory on flow sheet
• Track all IV fluids, PO intake, and urine output
• I&O catheter for accurate urine measurement

**Stable/improving (Na+ 125-130):**
• Check Na+ every **4-6 hours**
• Continue fluid restriction or treatment of underlying cause

**ICU admission criteria:**
• Na+ <120 mEq/L
• Active DDAVP clamp in progress
• Severe neurological symptoms
• Active overcorrection requiring D5W infusion
• Receiving hypertonic saline

**Step-down from ICU:**
• Na+ >125 and stable uptrend
• DDAVP clamp successfully discontinued
• Underlying cause addressed

[Safe Discharge Criteria](#/info/na-discharge-criteria) — detailed criteria for ED discharge vs admission`,recommendation:"Monitor Na+ q2h during active correction, q4-6h once stable. ICU for Na+ <120, DDAVP clamp, severe symptoms, or hypertonic saline infusion. Track correction trajectory on flow sheet. Correct concurrent K+ and Mg2+. Step down when Na+ >125 and stable. Discharge when Na+ ≥130 and asymptomatic with cause addressed. Outpatient Na+ recheck in 1 week.",citation:[1,5,8]},{id:"na-hyper-assess",type:"question",module:5,title:"Hypernatremia Assessment",body:`Hypernatremia (Na+ >145 mEq/L) is **almost always a free water deficit** — either inadequate intake or excessive loss. Rarely, it results from sodium gain.

**Assess volume status and urine output:**

**Volume depleted (most common):**
• Inadequate water intake (altered mental status, intubated, elderly, infant)
• GI losses + inadequate replacement
• Insensible losses (fever, burns, mechanical ventilation)
• Diuretic use without free water replacement

**Polyuria (>3 L/day):**
• Diabetes insipidus (central or nephrogenic)
• Osmotic diuresis (hyperglycemia, mannitol, urea)
• Post-obstructive diuresis

**Volume overloaded (iatrogenic):**
• Excessive hypertonic saline, NaHCO₃, or high-Na medications
• Excess NS resuscitation with inadequate free water

[Hypernatremia Causes](#/info/na-hyper-causes) — 7-category breakdown of all etiologies`,citation:[2,10,13],summary:"Almost always free water deficit — inadequate intake, excessive loss, or rarely sodium gain; assess volume status and urine output",options:[{label:"Volume Depleted",description:"Inadequate water intake, GI/insensible losses, most common",next:"na-hyper-fwd"},{label:"Polyuria (>3 L/day)",description:"Diabetes insipidus, osmotic diuresis",next:"na-hyper-di"},{label:"Volume Overloaded (iatrogenic)",description:"Excess sodium administration, NS resuscitation",next:"na-hyper-overload"}]},{id:"na-hyper-di",type:"question",module:5,title:"Diabetes Insipidus Workup",body:`**Polyuria with dilute urine (Urine Osm <300 mOsm/kg) suggests diabetes insipidus.**

**Central DI** — deficient ADH production:
• Post-neurosurgery (pituitary), head trauma, brain death
• Tumors (craniopharyngioma, metastases)
• Autoimmune hypophysitis
• **Diagnostic clue:** Urine Osm rises >50% after DDAVP 2 mcg IV trial

**Nephrogenic DI** — kidney resistant to ADH:
• Lithium (most common medication cause — up to 40% of long-term users)
• Hypercalcemia, hypokalemia
• Sickle cell disease, amyloidosis
• Pregnancy (placental vasopressinase)
• **Diagnostic clue:** Urine Osm does NOT rise after DDAVP trial

**DDAVP trial interpretation:**
• Give DDAVP 2 mcg IV, measure urine Osm at 0 and 2 hours
• >50% rise → central DI (kidney responds to exogenous ADH)
• <50% rise → nephrogenic DI (kidney does not respond)`,citation:[10,12],summary:"Urine osm <300 with polyuria: central DI responds to DDAVP trial (>50% rise); nephrogenic does not; lithium most common med cause",options:[{label:"Central DI",description:"Urine Osm rises >50% with DDAVP, or post-neurosurgery/trauma",next:"na-hyper-central-di"},{label:"Nephrogenic DI",description:"Urine Osm does not respond to DDAVP, lithium, hypercalcemia",next:"na-hyper-nephrogenic-di"}]},{id:"na-hyper-central-di",type:"info",module:5,title:"Central DI Treatment",body:`**Replace ADH with DDAVP + replace free water deficit.**

**DDAVP replacement:**
[Desmopressin (DDAVP)](#/drug/desmopressin/central diabetes insipidus) **2 mcg IV q8-12h** (acute inpatient) OR **10 mcg intranasal BID** (stable/outpatient)

**Free water replacement:** Calculate deficit and replace (see next step).

**Post-neurosurgical DI:**
• Often a **triphasic response:**
  1. DI phase (days 1-5): polyuria, rising Na+
  2. SIAD phase (days 5-10): oliguria, falling Na+ (uncontrolled ADH release from dying neurons)
  3. Permanent DI (if >80% of neurons destroyed)
• **Critical:** Monitor Na+ closely during transitions — do NOT continue DDAVP blindly into the SIAD phase (will cause dangerous hyponatremia)
• Check urine output and Na+ q4-6h in the first 2 weeks post-surgery

**Brain death evaluation:** Central DI with polyuria is a supportive finding but not diagnostic alone. If urine output >300 mL/hr with urine Osm <200, strongly suggestive.`,citation:[10,12],summary:"DDAVP replacement + free water deficit correction; post-neurosurgical: watch for triphasic response (DI days 1-5, SIAD days 5-10)",safetyLevel:"warning",treatment:{firstLine:{drug:"Desmopressin (DDAVP)",dose:"2 mcg IV (acute) or 10 mcg intranasal (stable)",route:"IV or intranasal",frequency:"IV q8-12h or intranasal BID",duration:"Ongoing for permanent DI, short-term for post-surgical",notes:"Monitor closely post-neurosurgery for triphasic response. Stop DDAVP if SIAD phase begins."},monitoring:"Urine output and Na+ q4-6h post-surgery. Watch for triphasic response (DI days 1-5, SIAD days 5-10, then permanent DI)."},next:"na-hyper-fwd"},{id:"na-hyper-nephrogenic-di",type:"info",module:5,title:"Nephrogenic DI Treatment",body:`**The kidney does not respond to ADH — DDAVP is ineffective.** Treatment relies on reducing solute load and using pharmacologic tricks.

**Step 1 — Remove the offending agent:**
• **Lithium** — discuss with psychiatry before discontinuing. Amiloride 5-10 mg BID blocks lithium entry into collecting duct cells (partially protective even if lithium continued)
• **Hypercalcemia** — treat aggressively (IV saline, calcitonin, bisphosphonates)
• **Hypokalemia** — correct to >3.5 mEq/L

**Step 2 — Thiazide paradox:**
• Thiazide diuretic (HCTZ 25 mg daily) + amiloride 5 mg BID
• **Paradoxical antidiuresis** — thiazides cause mild volume depletion → increased proximal tubular reabsorption → less water delivered to diluting segment → less urine output
• Combined with low-sodium diet (<2g/day) to enhance the effect

**Step 3 — Large free water volumes:**
• Patients may require **10-20 liters/day** of free water intake to keep up with urinary losses
• If unable to drink enough: D5W IV to match urine output + ongoing losses
• Enteral free water via NG/OG tube if intubated

**NSAIDs** (indomethacin 50 mg TID) can reduce urine output by 25-50% but GI/renal toxicity limits long-term use.`,citation:[10,12],summary:"DDAVP ineffective — remove offending agent; thiazide paradox for antidiuresis; may need 10-20 L/day free water intake",treatment:{firstLine:{drug:"Hydrochlorothiazide + Amiloride",dose:"HCTZ 25 mg + Amiloride 5 mg",route:"PO",frequency:"Daily (HCTZ) + BID (Amiloride)",duration:"Ongoing",notes:"Thiazide paradox: causes mild volume depletion reducing urine output. Amiloride blocks lithium entry if lithium-induced."},alternative:{drug:"Indomethacin",dose:"50 mg",route:"PO",frequency:"TID",duration:"Short-term only",notes:"Reduces urine output 25-50%. GI/renal toxicity limits long-term use."},monitoring:"May require 10-20 L/day free water intake. Match D5W IV to urine output if unable to drink."},next:"na-hyper-fwd"},{id:"na-hyper-fwd",type:"info",module:6,title:"Free Water Deficit & Replacement",body:`**Calculate the free water deficit (FWD) to guide replacement volume.**

**Formula:** FWD (liters) = TBW × [(Na/140) - 1]
• TBW = weight (kg) × 0.6 (men) or × 0.5 (women/elderly)
• Example: 70 kg male, Na+ 160 → TBW = 42L, FWD = 42 × (160/140 - 1) = **6.0 liters**

**The FWD formula underestimates true deficit** — it does not account for ongoing losses (insensible, urinary, GI). Add ~1-1.5 L/day for ongoing losses.

**Fluid choice (order of preference):**
1. **Enteral free water** (PO or NG/OG tube) — safest, most physiologic
2. **D5W IV** — if NPO or insufficient enteral intake (D5W = free water once glucose is metabolized)
3. **0.45% NaCl** — only half is free water; use if concurrent volume depletion

**Correction rate:**
• **Acute hypernatremia (<48 hours):** Can correct 1 mEq/L/hr safely
• **Chronic hypernatremia (>48 hours or unknown):** Maximum **10-12 mEq/L per 24 hours** — rapid correction risks cerebral edema
• Most hypernatremia in hospitalized patients is chronic → correct slowly

**Replace the deficit over 48-72 hours** — not in a single bolus. Divide calculated free water evenly.

**Address the underlying cause simultaneously** — free water alone does not fix DI, ongoing GI losses, or medication causes.`,citation:[10,11,13],summary:"FWD = TBW x (Na/140 - 1); add 1-1.5L/day for ongoing losses; correct chronic over 48-72hr, max 10-12 mEq/L per 24hr",calculatorLinks:[{id:"fwd",label:"Free Water Deficit"},{id:"adrogue-madias",label:"Sodium Change per Liter"}],treatment:{firstLine:{drug:"Enteral Free Water",dose:"Calculated FWD + 1-1.5 L/day for ongoing losses",route:"PO or NG/OG",frequency:"Divided over 48-72 hours",duration:"Until Na+ normalizes",notes:"Safest, most physiologic. Use D5W IV if NPO."},alternative:{drug:"D5W",dose:"Calculated FWD + ongoing losses",route:"IV",frequency:"Continuous infusion",duration:"Until Na+ normalizes",notes:"D5W = free water once glucose metabolized. Use if unable to take PO."},monitoring:"Chronic hypernatremia: max 10-12 mEq/L decrease in 24h. Acute (<48h): can correct 1 mEq/L/hr."},next:"na-hyper-monitoring"},{id:"na-hyper-overload",type:"info",module:6,title:"Hypernatremia + Volume Overload",body:`**Iatrogenic hypernatremia from excessive sodium administration** is increasingly common in ICU patients receiving NS boluses, NaHCO₃, and high-sodium medications.

**Causes:**
• Large-volume NS resuscitation without free water
• NaHCO₃ infusions (isotonic bicarb = 150 mEq Na/L)
• High-sodium medications (piperacillin-tazobactam = 4.7 mEq Na per gram)
• Hypertonic saline overcorrection during hyponatremia treatment

**Management — natriuretic diuresis + free water:**
• [Furosemide](#/drug/furosemide/hypernatremia) **20-40 mg IV** — produces hypotonic urine (Na+ ~75 mEq/L), removing more sodium than water
• Replace urine volume with **D5W or enteral free water** to lower Na+ while diuresing excess sodium
• Thiazide + amiloride if loop diuretic insufficient

**Target:** Negative sodium balance (remove more Na+ than you give) while maintaining neutral or positive water balance.

**Switch IV fluids** from NS to D5W or 0.45% NaCl for maintenance. Review all sodium-containing medications and minimize where possible.

**Monitor:** Na+ every 4-6 hours. Strict I&O. Daily weights.`,citation:[10,13,16],summary:"Furosemide produces hypotonic urine (removes more Na than water); replace urine volume with D5W; switch maintenance from NS to D5W",treatment:{firstLine:{drug:"Furosemide",dose:"20-40 mg",route:"IV",frequency:"Daily or BID",duration:"Until sodium balance negative",notes:"Produces hypotonic urine (Na+ ~75 mEq/L), removing more sodium than water."},alternative:{drug:"D5W or Enteral Free Water",dose:"Replace urine volume",route:"IV or PO/NG",frequency:"Match to urine output",duration:"Until Na+ normalizes",notes:"Replace urine volume with free water while diuresing excess sodium."},monitoring:"Target negative sodium balance while maintaining neutral/positive water balance. Na+ q4-6h. Strict I&O."},next:"na-hyper-monitoring"},{id:"na-hyper-monitoring",type:"result",module:6,title:"Hypernatremia Monitoring & Disposition",body:`**Ongoing monitoring during hypernatremia treatment.**

**Active correction:**
• Check Na+ every **4-6 hours**
• Strict intake and output (I&O catheter recommended)
• Daily weights
• Monitor for signs of cerebral edema during correction (headache, confusion, seizures)

**Correction targets:**
• Chronic: maximum 10-12 mEq/L decrease in 24 hours
• Acute (<48h): can correct 1 mEq/L/hr
• Target Na+ 140-145 mEq/L

**Overcorrection is RARE in hypernatremia** (unlike hyponatremia). Cerebral edema from overcorrection is theoretical but reported only in aggressive pediatric correction.

**ICU admission criteria:**
• Na+ >160 mEq/L
• Hemodynamic instability
• Active DI with massive polyuria
• Unable to maintain adequate free water intake

**Hospital-acquired hypernatremia** (Na+ develops during admission) carries mortality up to 40-60% in ICU patients — reflects severity of underlying illness, not sodium toxicity per se.

[Safe Discharge Criteria](#/info/na-discharge-criteria) | [Hypernatremia in the Elderly](#/node/na-hyper-elderly)`,recommendation:"Monitor Na+ q4-6h during active correction. Correct chronic hypernatremia slowly (max 10-12 mEq/L/day). ICU for Na+ >160, hemodynamic instability, or active DI with massive polyuria. Overcorrection risk is low (unlike hyponatremia). Hospital-acquired hypernatremia reflects underlying illness severity. Address the cause (free water access, DI treatment, medication review). Target Na+ 140-145. Discharge when Na+ <150, asymptomatic, and free water access ensured.",citation:[10,11,13,16]},{id:"na-hyper-elderly",type:"info",module:6,title:"Hypernatremia in the Elderly",body:`**Hypernatremia in elderly patients is almost always chronic and related to impaired thirst or access to water.**

**Why the elderly are vulnerable:**
• **Diminished thirst** — aging blunts the thirst response to hypertonicity
• **Reduced total body water** — TBW factor ~0.45-0.50 (vs 0.60 in younger adults)
• **Impaired renal concentrating ability** — maximum urine Osm declines with age
• **Functional limitations** — dementia, immobility, dependence on caregivers for water access
• **Medications** — diuretics, lithium, laxatives

**Key management differences:**
• **Usually chronic** → correct slowly (max 10-12 mEq/L/day)
• **Oral water first** if patient can swallow safely — 200-300 mL PO every 2-4 hours
• If unable to drink: **D5W IV** or enteral free water via NG tube
• **ICU is usually NOT needed** unless Na+ >160 or hemodynamically unstable
• Avoid overdiuresis — elderly have limited renal reserve

**Discharge planning is critical:**
• Ensure caregivers provide regular water access
• Set water intake schedule (not reliant on patient requesting water)
• Review and minimize diuretics
• Follow-up Na+ in 1 week`,citation:[10,13,16],next:"na-hyper-monitoring",summary:"Elderly hypernatremia almost always chronic from impaired thirst — correct slowly; ensure caregiver-driven water schedule on discharge",skippable:!0}],c=a.length,d=["Initial Assessment","HypoNa Etiology","Emergency HypoNa Rx","SIAD & Specific Causes","HyperNa Assessment","HyperNa Treatment"],e=[{num:1,text:"Adrogué HJ et al. Diagnosis and Management of Hyponatremia. JAMA. 2022;328(3):280-291."},{num:2,text:"Miller NE et al. Sodium Disorders: Hyponatremia and Hypernatremia. AFP. 2023;108(5):476-486."},{num:3,text:"Hoorn EJ, Zietse R. Diagnosis and Treatment of Hyponatremia: Guidelines. JASN. 2017;28(5):1340-1349."},{num:4,text:"Seay NW et al. Body Tonicity Disorders Core Curriculum. AJKD. 2020;75(2):272-286."},{num:5,text:"Spasovski G et al. Clinical Practice Guideline on Hyponatraemia. Eur J Endocrinol. 2014;170(3):G1-G47."},{num:6,text:"Adrogué HJ, Madias NE. Syndrome of Inappropriate Antidiuresis. NEJM. 2023;389(16):1499-1509."},{num:7,text:"Sterns RH. Disorders of Plasma Sodium. NEJM. 2015;372(1):55-65."},{num:8,text:"Verbalis JG et al. Hyponatremia: Expert Panel Recommendations. Am J Med. 2013;126(10S1):S1-42."},{num:9,text:"Decaux G et al. Treatment of Euvolemic Hyponatremia by Urea. Crit Care. 2010;14(5):R184."},{num:10,text:"Adrogué HJ, Madias NE. Hypernatremia. NEJM. 2000;342(20):1493-1499."},{num:11,text:"Feigin E et al. Correction Rate and Mortality in Severe Hypernatremia. JAMA Netw Open. 2023;6(9):e2335415."},{num:12,text:"Bichet DG. Diagnosis and Management of Nephrogenic DI. Semin Nephrol. 2023;43(2):151402."},{num:13,text:"Lindner G et al. Hypernatremia in Critically Ill. J Crit Care. 2013;28(2):216.e11-20."},{num:14,text:"Baek SH et al. SALSA Trial: Bolus vs Continuous 3% Saline. JAMA Intern Med. 2021;181(1):81-92."},{num:15,text:"Ayus JC et al. Correction Rates in Severe Hyponatremia Meta-Analysis. JAMA Intern Med. 2025;185(1):38-51."},{num:16,text:"Polderman KH et al. Hypernatremia in the ICU: Quality of Care. Crit Care Med. 1999;27(6):1105-8."},{num:17,text:"Sterns et al. Treatment Guidelines for Hyponatremia. https://pmc.ncbi.nlm.nih.gov/articles/PMC10843202/"},{num:18,text:"Endocrine Reviews • SIAD and overcorrection. https://pmc.ncbi.nlm.nih.gov/articles/PMC10502587/"},{num:19,text:"DailyMed • desmopressin acetate injection. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2a2a6eba-c5bf-4ee4-bb18-c992ae59dce5"},{num:20,text:"Sood et al. Hypertonic saline and desmopressin. Am J Kidney Dis. 2013. https://pubmed.ncbi.nlm.nih.gov/23266328/"}],f=["Symptom severity — not the sodium number — determines urgency. A patient with Na+ 118 and seizures needs emergent hypertonic saline; Na+ 118 found incidentally may need only slow correction.","No routine DDAVP clamp in primary polydipsia. Never give DDAVP with uncontrolled drinking. The injection label contraindicates polydipsia and hyponatremia. Correction protocols are off-label and require specialist oversight and reliable control of intake.","Overcorrection is the most dangerous complication of hyponatremia treatment. ODS is devastating and often irreversible. Maximum 10 mEq/L in 24 hours (8 for high-risk patients).","Thiazides cause hyponatremia by impairing dilution while preserving concentration. Loops do the opposite — loops impair concentration and are used to TREAT SIAD.","Concurrent potassium correction counts toward sodium correction — 40 mEq KCl raises Na+ approximately 1 mEq/L as K+ enters cells and Na+ exits.","Stopping excess drinking or restoring solute can trigger brisk aquaresis. ODS risk depends on duration and comorbidity.","Vaptans (tolvaptan, conivaptan) are NOT recommended: unpredictable overcorrection risk, hepatotoxicity, expensive, no mortality benefit. European guidelines explicitly advise against.","Oral urea (Ure-Na) is second-line for SIAD after fluid restriction fails. Creates obligate osmotic diuresis. Extremely bitter — mix with flavored liquids for palatability.","Thiamine 100 mg IV should be given empirically to ALL patients undergoing Na+ correction — thiamine deficiency dramatically increases ODS risk.","The free water deficit formula underestimates true deficit by not accounting for ongoing losses. Add 1-1.5 L/day for insensible/urinary/GI losses on top of calculated FWD.","Hospital-acquired hypernatremia carries 40-60% ICU mortality — but this reflects illness severity, not sodium toxicity. Prevention (scheduled free water) is more effective than treatment.","Lithium-induced nephrogenic DI affects up to 40% of long-term users. Amiloride 5-10 mg BID blocks lithium entry into collecting duct cells and is partially protective.","Post-neurosurgical DI often follows a triphasic pattern: DI (days 1-5) → SIAD (days 5-10) → permanent DI. Monitor closely during transitions — continuing DDAVP into the SIAD phase causes dangerous hyponatremia.","Elderly hypernatremia is almost always chronic and related to impaired thirst. Correct slowly, ensure caregiver-driven water access on a schedule, and review diuretics."];export{c as SODIUM_NODE_COUNT,a as SODIUM_NODES,d as SODIUM_MODULE_LABELS,b as SODIUM_CRITICAL_ACTIONS,f as SODIUM_CLINICAL_NOTES,e as SODIUM_CITATIONS};
