import"./shared-qab3xfew.js";var b=[{text:"Calcium gluconate 3 g IV (30 mL of 10%) over 10 min, or calcium chloride 1 g IV (10 mL of 10%) via central line, for ECG changes - onset <5 min",nodeId:"k-hyper-calcium"},{text:"Insulin 5 units IV (10 units only if normal renal function AND adequate glucose) + 25 g dextrose - recheck glucose at 30/60/90/120 min, then hourly to 6 h",nodeId:"k-hyper-insulin"},{text:"Terbutaline 0.5 mg SQ preferred over albuterol (logistically superior)",nodeId:"k-hyper-beta2"},{text:"Isotonic bicarbonate (3 amp in 1L D5W) AS resuscitative fluid if bicarb <22",nodeId:"k-hyper-bicarb"},{text:"Diuretic + replace losses with LR - simple, scalable, effective kaliuresis",nodeId:"k-hyper-step3"},{text:"K+ <2.5 or life-threatening: KCl 5-10 mEq over 15-30 min with cardiac monitoring",nodeId:"k-hypo-severe"},{text:"Always check and correct magnesium - up to 50% of hypoK have concurrent hypoMg",nodeId:"k-hypo-severe"},{text:"HypoPP: oral KCl 1 mEq/kg (transcellular shift, NOT true depletion - avoid aggressive IV)",nodeId:"k-hypopp-acute"},{text:"AVOID normal saline in hyperkalemia when a balanced fluid (LR or Plasmalyte) is available: large-volume saline causes hyperchloremic acidosis that shifts K+ out of cells. Do not withhold volume if saline is the only fluid on hand.",nodeId:"k-hyper-step2"}],a=[{id:"k-start",type:"question",module:1,title:"Potassium Level",body:`[Potassium Disorders Steps Summary](#/info/k-summary) — stepwise management of hyperkalemia and hypokalemia.

What is the serum potassium level?

Confirm result with clinical context. Consider repeating if unexpected.`,options:[{label:"Hyperkalemia (K+ > 5.5 mEq/L)",next:"k-hyper-ecg"},{label:"Hypokalemia (K+ < 3.5 mEq/L)",next:"k-hypo-assess"},{label:"Borderline / Unexpected Result",next:"k-pseudo"}],summary:"Route to hyperkalemia or hypokalemia pathway — repeat if unexpected, consider pseudohyperkalemia"},{id:"k-pseudo",type:"info",module:1,title:"Pseudohyperkalemia & Lab Verification",body:`**Rule out pseudohyperkalemia before treating:**

• In vitro hemolysis (most common artifact) — repeat lab
• Severe thrombocytosis (platelets >1M) or leukocytosis (WBC >50K) — use heparinized tube or POC
• Prolonged tourniquet application or fist clenching
• Delayed sample processing

**Point-of-care testing** is generally accurate but cannot detect hemolysis.

If lab reports severe hyperkalemia but ECG is normal → consider pseudohyperkalemia and repeat the lab.`,citation:[1,7],next:"k-start",summary:"Rule out hemolysis, polycythemia, prolonged tourniquet — POC testing if severe polycythemia",skippable:!0},{id:"k-hyper-ecg",type:"info",module:1,title:"Check ECG Immediately",body:`The **first response** to a lab report of hyperkalemia should be to look at telemetry and obtain an ECG.

[Hyperkalemia ECG Findings](#/info/k-hyper-ecg-info) — progression by K+ level

**If ECG shows hyperkalemia features** → confirms diagnosis, treat as severe.

**If severe lab value but normal ECG** → a normal ECG does NOT exclude true severe hyperkalemia. Confirm quickly (blood gas or repeat sample; check for hemolysis), but do not delay treatment of K+ ≥6.5 while waiting.

Most patients with hyperkalemia are **asymptomatic**, even with severe elevations.`,images:[{src:"images/potassium/hyperkalemia-ecg.jpg",alt:"ECG from a patient with K+ 8.2 mmol/L showing prominent peaked narrow T waves",caption:"Hyperkalemia ECG (K⁺ 8.2 mmol/L) — peaked narrow T waves. Escalating findings: peaked T → PR prolongation → wide QRS → sine wave → PEA. (CC BY 4.0)"}],citation:[1,5],next:"k-hyper-severity",summary:"First response: check ECG — features confirm diagnosis; normal ECG with severe lab = consider pseudohyperkalemia",safetyLevel:"critical"},{id:"k-hyper-severity",type:"question",module:2,title:"Hyperkalemia Severity",body:`Classify severity based on potassium level, ECG changes, chronicity, and ongoing K+ release.

**Severe hyperkalemia (KDIGO):**
• K+ ≥ 6.5 mEq/L with ECG changes
• K+ ≥ 6.0 mEq/L with rapid rise or ongoing release (TLS, rhabdo)

**Chronic hyperkalemia** (e.g., dialysis patients) is better tolerated than acute.

**Most dangerous ECG findings:** Bradycardia (RR 12.3), QRS widening (RR 4.7), junctional rhythm (RR 7.5).`,citation:[1,5,7,10],options:[{label:"Severe Hyperkalemia",description:"K+ ≥6.5 regardless of ECG, any hyperkalemic ECG changes, or rapid rise / ongoing K+ release",next:"k-hyper-step1"},{label:"Moderate Hyperkalemia",description:"K+ 5.5-6.5, no ECG changes, hemodynamically stable",next:"k-hyper-mod"}],summary:"Severe: K+ >=6.5 + ECG changes or rapid rise; bradycardia and QRS widening most dangerous findings"},{id:"k-hyper-mod",type:"info",module:2,title:"Moderate Hyperkalemia Management",body:`**[1] Treat definable causes:**
• Discontinue offending medications and nephrotoxins
• Establish euvolemia with adequate perfusion
• Consider renal diet with limited K+ intake

**[2] Gentle kaliuresis:**
• [Furosemide](#/drug/furosemide/hyperkalemia) 40-80 mg IV — may be sufficient as sole diuretic
• Replace urine volume with Lactated Ringers to maintain even fluid balance

If single diuretic fails → escalate to aggressive kaliuresis strategy.`,citation:[1],treatment:{firstLine:{drug:"Furosemide",dose:"40-80 mg",route:"IV",frequency:"Once, may repeat",duration:"Until K+ normalizes",notes:"May be sufficient as sole diuretic in moderate hyperkalemia with normal renal function"},monitoring:"Monitor urine output, replace urine losses with LR to maintain euvolemia. Recheck K+ in 2-4 hours."},next:"k-hyper-step3",summary:"Gentle kaliuresis with furosemide 40-80mg IV, replace urine volume with LR to maintain euvolemia"},{id:"k-hyper-step1",type:"info",module:3,title:"Step 1: Temporizing Measures",body:`**Start ALL temporizing measures simultaneously.**

These shift K+ into cells and stabilize the myocardium. They are **temporizing only** — K+ will return to baseline in 2-4 hours without definitive elimination therapy.

**Three interventions:**
1. IV Calcium → membrane stabilization
2. Insulin + Dextrose → intracellular K+ shift
3. Beta-2 agonist → intracellular K+ shift

**Do NOT provide temporizing measures without definitive therapy.** This will temporarily improve the K+ but hyperkalemia will inevitably recur.`,citation:[1,2],next:"k-hyper-calcium",summary:"Start ALL three temporizing measures simultaneously — calcium, insulin/dextrose, beta-2 agonist",safetyLevel:"critical"},{id:"k-hyper-calcium",type:"info",module:3,title:"IV Calcium — Membrane Stabilization",body:`**Indications:** ECG changes (especially bradycardia, QRS widening, conduction delays). Controversial for isolated peaked T-waves.

**Dosing:**
• Peripheral access: [Calcium Gluconate](#/drug/calcium-gluconate) **3 grams IV over 10 minutes**
• Central access: [Calcium Chloride](#/drug/calcium-chloride) **1 gram IV over 10 minutes**

**Duration:** 30-60 minutes only — may need to repeat 1-2 times.

Rapid IV calcium may cause flushing, nausea, abdominal discomfort.

**Hyperkalemia is generally more dangerous than hypercalcemia** — err on the side of treating. Avoid pushing ionized calcium >3 mM.`,citation:[1,2,11],summary:"Calcium gluconate 3g IV over 10 min (peripheral) or CaCl 1g (central) — 30-60 min effect, may repeat",safetyLevel:"critical",treatment:{firstLine:{drug:"Calcium Gluconate",dose:"3 grams",route:"IV over 10 minutes",frequency:"May repeat 1-2 times",duration:"30-60 minutes effect",notes:"Peripheral access. For central access use Calcium Chloride 1g IV."},alternative:{drug:"Calcium Chloride",dose:"1 gram",route:"IV over 10 minutes (central line)",frequency:"May repeat 1-2 times",duration:"30-60 minutes effect",notes:"Requires central access due to extravasation risk"},monitoring:"Repeat ECG. Avoid ionized calcium >3 mM. Watch for flushing, nausea, abdominal discomfort."},next:"k-hyper-insulin"},{id:"k-hyper-insulin",type:"info",module:3,title:"Insulin + Dextrose — K+ Shift",body:`**[Regular Insulin](#/drug/regular-insulin) IV — dose by hypoglycemia risk** (must be IV, NOT subcutaneous). Give WITH **25 g dextrose (D50W 50 mL)** unless glucose >250 mg/dL.

• **5 units** (or 0.1 units/kg, max 10) — eGFR <60, dialysis-dependent, pre-treatment glucose <150 mg/dL, weight <60 kg, or no diabetes
• **10 units** — normal renal function AND adequate glucose

**Check glucose at 30, 60, 90 and 120 minutes, then hourly to at least 6 hours (180, 240, 300, 360 min); longer if high risk of late hypoglycemia (kidney disease, low pre-treatment glucose).** If glucose < 70 → give additional dextrose.

**Dextrose delivery:** D50W 50 mL (25 g) IV is the standard co-administration. If pre-treatment glucose is < 126 mg/dL (7.0 mmol/L), follow the 25 g bolus with **D10W at 50 mL/hour for 5 hours (25 g)** to prevent late hypoglycemia. Do not substitute a slow D10W drip for the initial 25 g. Glucose > 250 mg/dL → no dextrose needed.

**Effect:** Onset 15-30 min. K+ reduction: 0.5-1.2 mEq/L. Duration: ~4 hours — plan for redosing or definitive therapy.`,citation:[1,3,4],summary:"Insulin 5 units IV (10 units if normal renal function AND adequate glucose) + 25 g dextrose — glucose at 30/60/90/120 min then hourly to 6 h, K+ drops 0.5-1.2",safetyLevel:"warning",treatment:{firstLine:{drug:"Regular Insulin + Dextrose",dose:"5 units (10 units if normal renal function AND adequate glucose) + 25 g dextrose (D50W 50 mL)",route:"IV bolus (both) - insulin must be IV, NOT subcutaneous",frequency:"Once, may redose in 4 hours",duration:"4 hours effect",notes:"Use 5 units (or 0.1 units/kg, max 10) if eGFR <60, dialysis-dependent, pre-treatment glucose <150 mg/dL, weight <60 kg, or no diabetes. Skip dextrose if glucose >250."},alternative:{drug:"Regular Insulin + D10W infusion",dose:"5 units (10 units if normal renal function AND adequate glucose) + D10W 500 mL over 4 hours",route:"IV bolus (insulin) + IV infusion (D10W)",frequency:"Once, may redose in 4 hours",duration:"4 hours effect",notes:"Prolonged dextrose delivery - less rebound hypoglycemia than a single D50W bolus. Skip dextrose if glucose >250."},monitoring:"Fingerstick glucose at 30, 60, 90 and 120 minutes, then hourly to at least 6 hours. Give additional dextrose if glucose <70."},next:"k-hyper-beta2"},{id:"k-hyper-beta2",type:"info",module:3,title:"Beta-2 Agonist — K+ Shift",body:`**Preferred:** [Terbutaline](#/drug/terbutaline) **0.5 mg SQ** — single injection, logistically superior.

**Alternative:** [Albuterol](#/drug/albuterol-neb) **10-20 mg nebulized** (4-8 standard nebs back-to-back). Nearly always underdosed in practice — a single 2.5 mg neb is inadequate.

**If hypotensive/bradycardic:** [Epinephrine](#/drug/epinephrine) infusion — treats both hyperkalemia AND hemodynamic instability simultaneously.

**Effect:** Onset 5-30 min. K+ reduction: 0.5-1 mEq/L. Duration: 2-4 hours. Efficacy ~50% lower in ESRD.`,citation:[1,6],summary:"Terbutaline 0.5mg SQ preferred over nebulized albuterol — single injection vs 4-8 nebs, similar efficacy",treatment:{firstLine:{drug:"Terbutaline",dose:"0.5 mg",route:"Subcutaneous",frequency:"Once",duration:"2-4 hours effect",notes:"Single injection, logistically superior to nebulized albuterol"},alternative:{drug:"Albuterol",dose:"10-20 mg (4-8 standard nebs)",route:"Nebulized back-to-back",frequency:"Once",duration:"2-4 hours effect",notes:"A single 2.5 mg neb is inadequate. Efficacy ~50% lower in ESRD."},monitoring:"Monitor heart rate. Watch for tremor, tachycardia. Onset 5-30 min."},next:"k-hyper-step2"},{id:"k-hyper-step2",type:"question",module:3,title:"Step 2: Volume Resuscitation",body:`Assess volume status and serum bicarbonate to guide fluid choice.

**Do NOT use normal saline** — high chloride content worsens hyperkalemia.

Isotonic bicarbonate is the **preferred resuscitative fluid** for hyperkalemic patients with metabolic acidosis.`,citation:[1,8,9],options:[{label:"Bicarb < 22 mEq/L (metabolic acidosis)",description:"Use isotonic bicarbonate for volume resuscitation",next:"k-hyper-bicarb"},{label:"Bicarb ≥ 22 mEq/L or euvolemic",description:"Use LR or Plasmalyte if fluid needed. Proceed to kaliuresis.",next:"k-hyper-step3"}],summary:"Do NOT use normal saline — high chloride worsens hyperK; isotonic bicarb preferred if acidotic",safetyLevel:"warning"},{id:"k-hyper-bicarb",type:"info",module:3,title:"Isotonic Bicarbonate Resuscitation",body:`**Preparation:** 3 ampules NaHCO₃ in 1 liter D5W = **150 mM isotonic bicarbonate solution**.

**Dosing:** 500-1000 mL/hour if severely hypovolemic. Target serum bicarb 24-28 mEq/L.

**Isotonic bicarb lowers K+ three ways:**
1. Dilution
2. Shifting K+ into muscle cells
3. Alkalosis promotes renal K+ excretion

**Common mistake:** Giving isotonic bicarb at 100-150 mL/hr alongside another crystalloid. This prevents achieving the full benefit — use isotonic bicarb AS the resuscitative fluid.

**Do not rely on hypertonic bicarbonate ampules alone to lower K+.** Bolus bicarbonate did not lower K+ acutely in small studies of dialysis patients, the evidence is limited and inconsistent, and UKKA 2026 suggests IV bicarbonate is not used routinely for acute hyperkalemia (Guideline 16.5). **Exception:** UKKA suggests sodium bicarbonate when hyperkalemia is the known or suspected cause of cardiac arrest (Guideline 25.3).

Once bicarb > 24 and still hypovolemic → switch to LR for remaining volume.`,citation:[1,8,9],treatment:{firstLine:{drug:"Isotonic Sodium Bicarbonate",dose:"3 ampules NaHCO3 in 1 L D5W (150 mM solution)",route:"IV infusion",frequency:"500-1000 mL/hour if severely hypovolemic",duration:"Until serum bicarb 24-28 mEq/L",notes:"Use AS the resuscitative fluid, not alongside other crystalloids. Switch to LR once bicarb >24."},monitoring:"Serum bicarbonate, K+, volume status. Avoid hypertonic bicarb ampules alone (proven ineffective)."},next:"k-hyper-step3",summary:"3 amps NaHCO3 in 1L D5W AS the resuscitative fluid — hypertonic bicarb ampules alone are ineffective"},{id:"k-hyper-step3",type:"info",module:3,title:"Step 3: Kaliuresis (Diuretic Strategy)",body:`Scale diuretic intensity to severity of hyperkalemia and renal function.

**Normal renal function:**
• [Furosemide](#/drug/furosemide/hyperkalemia) 40-80 mg IV alone may suffice

**Moderate-severe renal dysfunction ("nephron bomb"):**
• [Furosemide](#/drug/furosemide/hyperkalemia) 160-250 mg IV (or [Bumetanide](#/drug/bumetanide) 4-5 mg IV)
• + [Chlorothiazide](#/drug/chlorothiazide) 500-1000 mg IV (or [Metolazone](#/drug/metolazone) 5-10 mg PO)
• +/- [Acetazolamide](#/drug/acetazolamide) 250-1000 mg IV/PO
• +/- [Fludrocortisone](#/drug/fludrocortisone/hyperkalemia) 0.2 mg PO (esp. patients on ACEi/ARB, tacrolimus)

**Replace urine losses** with crystalloid:
• Bicarb < 22 → isotonic bicarbonate
• Bicarb ≥ 22 → Lactated Ringers

In life-threatening hyperK, **err on the side of excessive diuretic**. Large-volume diuresis is easily corrected with crystalloid.`,citation:[1,2],treatment:{firstLine:{drug:"Furosemide + Chlorothiazide (Nephron Bomb)",dose:"Furosemide 160-250 mg IV + Chlorothiazide 500-1000 mg IV",route:"IV",frequency:"Once, may repeat",duration:"Until adequate urine output and K+ improving",notes:"For moderate-severe renal dysfunction. Add Acetazolamide 250-1000 mg and/or Fludrocortisone 0.2 mg PO PRN."},alternative:{drug:"Furosemide (monotherapy)",dose:"40-80 mg",route:"IV",frequency:"Once, may repeat",duration:"Until adequate urine output and K+ improving",notes:"May suffice alone with normal renal function"},monitoring:"Urine output, replace losses with LR (bicarb >22) or isotonic bicarb (bicarb <22). Check K+, Mg frequently."},next:"k-hyper-step3-response",summary:'Scale diuretic to renal function — "nephron bomb" for moderate-severe CKD, replace urine losses with crystalloid'},{id:"k-hyper-step3-response",type:"question",module:3,title:"Assess Diuretic Response",body:`Monitor urine output. If the patient produces urine, check potassium content.

If making urine but K+ not falling → consider adding [Fludrocortisone](#/drug/fludrocortisone/hyperkalemia) 0.2 mg PO.

Check electrolytes (including Mg) frequently and replete as needed.`,citation:[1],options:[{label:"Making urine — K+ improving",description:"Continue kaliuresis, replace urine volume, monitor",next:"k-hyper-step4"},{label:"Not making urine — kaliuresis failed",description:"Anuric despite diuretics → dialysis indicated",next:"k-hyper-step5"}],summary:"Monitor urine output and K+ — add fludrocortisone if making urine but K+ not falling"},{id:"k-hyper-step4",type:"info",module:4,title:"Step 4: Potassium Binders",body:`[Lokelma (SZC)](#/drug/sodium-zirconium-cyclosilicate/acute hyperkalemia) **10 grams PO q8h**

Only **mildly effective** (~0.2 mM reduction at 4 hours, ~0.4 mM at 24 hours). Should NOT be relied upon as sole treatment.

May help **avoid or delay dialysis** in borderline cases.

**Avoid Kayexalate** — antiquated, probably ineffective for acute hyperK, and can cause **colonic necrosis**.

Patiromer is less effective than SZC (~0.23 mM at 7 hours). Only use if SZC unavailable.`,citation:[1,12,13],treatment:{firstLine:{drug:"Sodium Zirconium Cyclosilicate (Lokelma)",dose:"10 grams",route:"PO",frequency:"Every 8 hours",duration:"Up to 48 hours at 10 g three times daily (FDA label); UKKA allows up to 72 hours. Stop if K+ is not controlled by then.",notes:"Mildly effective (~0.2-0.4 mM reduction). Do NOT rely on as sole treatment. May delay dialysis."},alternative:{drug:"Patiromer",dose:"8.4 grams",route:"PO",frequency:"Daily",duration:"Until K+ normalized",notes:"Less effective than SZC. Only use if SZC unavailable. Avoid Kayexalate (colonic necrosis risk)."},monitoring:"Recheck K+ in 4-6 hours. Do NOT delay dialysis if indicated."},next:"k-hyper-monitor",summary:"SZC 10g PO q8h mildly effective — avoid Kayexalate (colonic necrosis risk), do not rely as sole treatment",safetyLevel:"warning"},{id:"k-hyper-step5",type:"info",module:4,title:"Step 5: Dialysis",body:`**Indications for emergent dialysis:**
1. Chronic hemodialysis patient (kaliuresis is futile)
2. Failure of all other measures (anuric despite diuretic bomb, not a candidate for large-volume isotonic bicarb)

**Do NOT delay dialysis** while hoping potassium binders will work.

For chronic HD patients, 5 grams of SZC daily on non-dialysis days may help reduce intradialytic hyperkalemia.`,citation:[1],next:"k-hyper-monitor",summary:"Dialysis for chronic HD patients or anuric despite diuretic bomb — do not delay for binders",safetyLevel:"critical"},{id:"k-hyper-monitor",type:"result",module:4,title:"Hyperkalemia Monitoring & Reassessment",body:`**Ongoing monitoring during acute hyperkalemia treatment.**

Recheck K+ every 1-2 hours. Repeat ECG with any clinical change.

Insulin K+ shift lasts ~4 hours — plan for redosing or definitive elimination.

Monitor glucose q1h for 4-6 hours post-insulin. Check Mg, Ca, phosphorus frequently.

Replace urine losses with appropriate crystalloid. Address underlying cause simultaneously.`,recommendation:"Recheck K+ every 1-2 hours during acute treatment. Repeat ECG with any clinical change. Insulin K+ shift lasts ~4 hours — plan for redosing or definitive elimination. Monitor glucose q1h for 4-6 hours post-insulin. Check Mg, Ca, phosphorus frequently. Replace urine losses with appropriate crystalloid. Address underlying cause simultaneously.",citation:[1,2]},{id:"k-hypo-assess",type:"question",module:5,title:"Hypokalemia Assessment",body:`Check ECG for arrhythmia risk. [Hypokalemia ECG Findings](#/info/k-hypo-ecg-info)

Assess for life-threatening features:
• Arrhythmia (VT, TdP, new AF)
• Respiratory failure
• Paralysis or severe weakness`,citation:[14,15],options:[{label:"Severe (K+ ≤ 2.5 or life-threatening features)",description:"Arrhythmia, paralysis, respiratory failure, or K+ ≤ 2.5",next:"k-hypo-severe"},{label:"Mild-Moderate (K+ 2.5-3.5, stable)",description:"No arrhythmia, hemodynamically stable",next:"k-hypo-mild"},{label:"Suspect Periodic Paralysis",description:"Episodic weakness, triggers, family history",next:"k-hypopp-assess"}],summary:"Check ECG for arrhythmia, assess for life-threatening features — arrhythmia, paralysis, respiratory failure"},{id:"k-hypo-severe",type:"info",module:5,title:"Severe Hypokalemia — IV Replacement",body:`[Potassium Chloride IV](#/drug/potassium-chloride-iv) **5-10 mEq over 15-30 minutes** with continuous cardiac monitoring.

Repeat until hemodynamically stable, ECG changes resolve, and K+ > 3 mEq/L. Then:
• 20-40 mEq IV at up to 10 mEq/hr (peripheral)
• Up to 20 mEq/hr (central line + cardiac monitoring)

**Use glucose-free fluids** — glucose stimulates insulin and worsens intracellular K+ shift.

**Always check and correct magnesium** — up to 50% of hypokalemic patients have concurrent hypoMg, which makes K+ repletion refractory.

If Mg < 2.0 → [Magnesium Sulfate](#/drug/magnesium-sulfate/hypomagnesemia) 2g IV over 1 hour.`,citation:[14,15,16],treatment:{firstLine:{drug:"Potassium Chloride IV",dose:"5-10 mEq",route:"IV over 15-30 minutes",frequency:"Repeat until K+ >3 mEq/L, then 20-40 mEq at 10 mEq/hr",duration:"Until hemodynamically stable and ECG normalized",notes:"Use glucose-free fluids. Up to 20 mEq/hr with central line. Peripheral max 10 mEq/hr."},alternative:{drug:"Magnesium Sulfate",dose:"2 grams",route:"IV over 1 hour",frequency:"Once",duration:"If Mg <2.0",notes:"Up to 50% of hypoK have concurrent hypoMg. Correct Mg for effective K+ repletion."},monitoring:"Continuous cardiac monitoring. Recheck K+ frequently. Always check and correct magnesium."},next:"k-hypo-workup",summary:"KCl 5-10 mEq over 15-30 min IV with cardiac monitoring — always correct concurrent hypoMg (50% coexist)",safetyLevel:"critical"},{id:"k-hypo-mild",type:"info",module:5,title:"Mild-Moderate Hypokalemia — Oral Replacement",body:`[Potassium Chloride Oral](#/drug/potassium-chloride-oral) **20-40 mEq PO**

Each 20 mEq raises serum K+ ~0.2 mEq/L. KCl is the **preferred salt** (most causes of hypoK involve concurrent chloride losses).

Recheck K+ in 2-4 hours.

**Target K+ ≥ 4.0 mEq/L** — especially in heart failure and arrhythmia-prone patients.

**Dietary potassium alone is INSUFFICIENT** — food K+ is coupled with phosphate, not chloride, and ineffective for replacing chloride-associated losses.

**Always check magnesium** — hypoMg causes refractory hypokalemia via ROMK channel dysfunction.`,citation:[14,15,16],treatment:{firstLine:{drug:"Potassium Chloride Oral",dose:"20-40 mEq",route:"PO",frequency:"Once, may repeat",duration:"Until K+ at target",notes:"Each 20 mEq raises K+ ~0.2 mEq/L. KCl preferred over other potassium salts."},monitoring:"Recheck K+ in 2-4 hours. Target K+ >=4.0 mEq/L. Always check magnesium."},next:"k-hypo-workup",summary:"KCl 20-40 mEq PO (each 20 mEq raises K+ ~0.2) — dietary potassium alone is insufficient"},{id:"k-hypo-workup",type:"info",module:5,title:"Hypokalemia Etiology",body:`**Common causes:**
• Diuretics (thiazides > loops — 0.6 vs 0.3 mEq/L decrease)
• GI losses (vomiting, diarrhea, NG suction)
• Refeeding syndrome
• DKA treatment (insulin shifts K+ intracellularly)
• Alkalosis

**Workup:**
• BMP, Mg, Phos
• Urine K+ and Cl-
• If urine K+ > 30 mEq/day → renal losses
• If urine K+ < 25 mEq/day → extrarenal losses

**Key:** Identify and treat the underlying cause in ALL patients.`,citation:[14,15],next:"k-hypo-chronic",summary:"Check urine K+ to differentiate renal vs extrarenal losses — diuretics, GI losses, DKA treatment common",skippable:!0},{id:"k-hypo-chronic",type:"result",module:5,title:"Long-Term Hypokalemia Management",body:`**Chronic K+ replacement and prevention strategy.**

Oral KCl 50-75 mEq/day for chronic replacement.

For diuretic-induced hypokalemia: low-salt diet, consider K-sparing diuretic, ACEi/ARB, or beta-blocker addition.

Loop diuretics cause less hypoK than thiazides. Correct hypomagnesemia. Target K+ ≥ 4.0 mEq/L in heart failure patients.`,recommendation:"Oral KCl 50-75 mEq/day for chronic replacement (raises K+ ~0.14 mEq/L, enhanced with ACEi/ARB). For diuretic-induced: low-salt diet, consider K-sparing diuretic, ACEi/ARB, or beta-blocker addition. Loop diuretics cause less hypoK than thiazides. Monitor renal function and potassium regularly. Correct hypomagnesemia. Target K+ ≥ 4.0 mEq/L in heart failure patients.",citation:[14,15,16]},{id:"k-hypopp-assess",type:"question",module:6,title:"Periodic Paralysis Assessment",body:`**Hypokalemic Periodic Paralysis (HypoPP)**

Episodic flaccid paralysis, **proximal > distal**, with normal-to-decreased reflexes. Lasting minutes to days with spontaneous recovery.

**Triggers:** Rest after strenuous exercise, carbohydrate-rich evening meals (morning attacks), stress, cold, high sodium intake, corticosteroids, alcohol

**KEY DISTINCTION:** Hypokalemia in HypoPP is **transcellular redistribution, NOT true body K+ depletion**. This fundamentally changes treatment.

**Genetics:** CACNA1S (calcium channel) or SCN4A (sodium channel) mutations.`,citation:[17,18],options:[{label:"Confirmed/Suspected HypoPP — Treat Attack",description:"Episodic weakness with triggers, family history, or prior episodes",next:"k-hypopp-acute"},{label:"Not Periodic Paralysis",description:"Proceed to standard hypokalemia management",next:"k-hypo-severe"}],summary:"Episodic flaccid paralysis with triggers — transcellular redistribution, NOT true depletion"},{id:"k-hypopp-acute",type:"info",module:6,title:"HypoPP: Acute Attack Management",body:`**CRITICAL: This is NOT true K+ depletion — aggressive replacement causes dangerous rebound hyperkalemia.**

[Potassium Chloride Oral](#/drug/potassium-chloride-oral) **1 mEq/kg oral** (~60 mEq for 60 kg patient)
• Use **immediate-release or liquid** formulation ONLY
• **AVOID slow-release** KCl — too slow and unpredictable
• If no improvement in 30 min → 0.3 mEq/kg additional dose
• Monitor K+ every 30 minutes

**For severe attacks requiring IV:**
• IV only if oral potassium is not tolerated: KCl 40 mEq/L in 5% mannitol, max 20 mEq/hr, not to exceed 200 mEq/day, with continuous cardiac monitoring
• Avoid saline-containing as well as glucose-containing carrier fluids

**AVOID:**
• Glucose-containing fluids (worsens intracellular shift)
• Corticosteroids (known trigger)
• Aggressive IV KCl (rebound hyperkalemia)

**Resolution of weakness may lag behind K+ normalization.**`,citation:[17,18],calculatorLinks:[{id:"weight-dose",label:"Weight-Based Calculator"}],treatment:{firstLine:{drug:"Potassium Chloride Oral (immediate-release)",dose:"1 mEq/kg (~60 mEq for 60 kg patient)",route:"PO (immediate-release or liquid only)",frequency:"Once, may add 0.3 mEq/kg if no improvement in 30 min",duration:"Until weakness resolves",notes:"AVOID slow-release KCl. This is transcellular shift, NOT true depletion."},alternative:{drug:"Potassium Chloride IV (severe attacks)",dose:"Max 0.3 mEq/kg/hr",route:"IV with continuous cardiac monitoring",frequency:"Continuous infusion",duration:"Until clinical improvement",notes:"Avoid aggressive IV replacement - risk of rebound hyperkalemia."},monitoring:"K+ every 30 minutes. Avoid glucose-containing fluids and corticosteroids. Weakness may lag K+ normalization."},next:"k-hypopp-prevent",summary:"Oral KCl 1 mEq/kg immediate-release ONLY — avoid aggressive IV (rebound hyperK), avoid glucose/steroids",safetyLevel:"critical"},{id:"k-hypopp-prevent",type:"result",module:6,title:"HypoPP: Prevention & Long-Term",body:`**Long-term prevention of hypokalemic periodic paralysis attacks.**

Trigger avoidance: low sodium, low carbohydrate diet, avoid steroids/cold/stress/alcohol.

Daily oral KCl 10-20 mEq TID (especially nocturnal dose for morning attacks).

Dichlorphenamide (50 mg twice daily, max 200 mg/day) is the FDA-approved carbonic anhydrase inhibitor for primary HypoPP and the one with randomized trial evidence. Acetazolamide 125-1000 mg/day is an alternative supported only by anecdotal and non-randomized data (about 50% respond). Carbonic anhydrase inhibitors work less often in SCN4A HypoPP (16% response versus 56% with CACNA1S) and can worsen attacks: stop if weakness worsens. If intolerant or worse: K-sparing diuretics (triamterene, spironolactone, eplerenone).

Genetic counseling: CACNA1S or SCN4A testing for family planning.`,recommendation:"Trigger avoidance: low sodium, low carbohydrate diet, avoid steroids/cold/stress/alcohol. Daily oral KCl 10-20 mEq TID (especially nocturnal dose for morning attacks). Acetazolamide is first-line pharmacologic prevention (mechanism uncertain — may involve systemic acidosis reducing attack susceptibility). If intolerant: K-sparing diuretics (triamterene, spironolactone, eplerenone). Magnesium supplementation may enhance renal K+ retention. Anesthetic precautions: strict K+ control, avoid glucose/salt loads, maintain temperature and acid-base balance. Genetic counseling: CACNA1S or SCN4A testing for family planning.",citation:[17,18]}],c=a.length,d=["Initial Assessment","HyperK Severity","Severe HyperK Rx","K+ Elimination","HypoK Management","Periodic Paralysis"],e=[{num:1,text:"Palmer BF, Clegg DJ. Hyperkalemia treatment standard. Nephrol Dial Transplant. 2024;39(7):1097-1104."},{num:2,text:"Rossignol P, et al. Emergency management of severe hyperkalemia. Pharmacol Res. 2016;113(Pt A):585-591."},{num:3,text:"Moussavi K, et al. Management of Hyperkalemia With Insulin and Glucose. J Emerg Med. 2019;57(1):36-42."},{num:4,text:"Harel Z, Kamel KS. Optimal Dose of Intravenous Insulin for Hyperkalemia. PLoS One. 2016;11(5):e0154963."},{num:5,text:"Durfey N, et al. Severe Hyperkalemia: Can the ECG Risk Stratify for Short-term Adverse Events? West J Emerg Med. 2017;18(5):963-971."},{num:6,text:"Sowinski KM, et al. Subcutaneous terbutaline use in CKD to reduce potassium. Am J Kidney Dis. 2005;45(6):1040-5."},{num:7,text:"Lindner G, et al. Acute hyperkalemia in the emergency department. Eur J Emerg Med. 2020;27(5):329-337."},{num:8,text:"Weisberg LS. Management of severe hyperkalemia. Crit Care Med. 2008;36(12):3246-51."},{num:9,text:"O'Malley CM, et al. A randomized comparison of lactated Ringer's and 0.9% NaCl during renal transplantation. Anesth Analg. 2005;100(5):1518-24."},{num:10,text:"Palmer BF, Clegg DJ. Diagnosis and Treatment of Hyperkalemia. Cleve Clin J Med. 2017;84(12):934-942."},{num:11,text:"Gupta AA, et al. Dispelling myths and misconceptions about treatment of acute hyperkalemia. Am J Emerg Med. 2022;52:85-91."},{num:12,text:"Sterns RH, et al. Ion-exchange resins for the treatment of hyperkalemia: are they safe and effective? J Am Soc Nephrol. 2010;21(5):733-5."},{num:13,text:"Long B, et al. Controversies in Management of Hyperkalemia. J Emerg Med. 2018;55(2):192-205."},{num:14,text:"Kim MJ, et al. Potassium Disorders: Hypokalemia and Hyperkalemia. Am Fam Physician. 2023;107(1):59-70."},{num:15,text:"Gennari FJ. Hypokalemia. N Engl J Med. 1998;339(7):451-8."},{num:16,text:"Ferreira JP, et al. Abnormalities of Potassium in Heart Failure: JACC State-of-the-Art Review. J Am Coll Cardiol. 2020;75(22):2836-2850."},{num:17,text:"Statland JM, et al. Review of the Diagnosis and Treatment of Periodic Paralysis. Muscle Nerve. 2018;57(4):522-530."},{num:18,text:"Weber F, Lehmann-Horn F. Hypokalemic Periodic Paralysis. GeneReviews. Updated 2018."}],f=["Regular insulin dosing is branch-explicit, not a single number: 5 units IV (or 0.1 units/kg, max 10) when hypoglycemia risk is high — eGFR <60, dialysis-dependent, pre-treatment glucose <150 mg/dL, weight <60 kg, or no diabetes; 10 units when renal function is normal AND glucose is adequate. Give WITH 25 g dextrose (D50W 50 mL) unless glucose >250 mg/dL, and check glucose at 30, 60, 90 and 120 minutes, then hourly to at least 6 hours. Evidence: 5 units roughly halves hypoglycemia — 19.5% vs 28.6% (LaRue 2017); pooled OR 0.55, 10 studies, n=3437 (Moussavi 2021) — but does NOT eliminate it. No published series reports a rate under 5%. K-lowering was equal in LaRue and in the Moussavi pooled analysis, but 10 units lowered K+ more in Finder 2022 (-0.9 vs -0.63 mmol/L, p=0.001) and Pierce 2020 (-1.11 vs -0.94 mmol/L, p=0.008). UKKA 2023 specifies 10 units in 25 g glucose with no renal reduction; KDIGO specifies 5 units and concedes the data are limited.","Terbutaline 0.5 mg SQ is logistically superior to nebulized albuterol — single injection vs. 4-8 back-to-back nebs with similar efficacy.","Normal saline worsens hyperkalemia via renal tubular chloride-bicarbonate exchange. Use LR or Plasmalyte.","Kayexalate has NO role in acute hyperkalemia management. Risk of colonic necrosis supersedes any theoretical benefit.","ECG sensitivity for peaked T-waves in hyperkalemia is only ~34%. Never rule out dangerous hyperkalemia based on normal ECG.","Always check and correct magnesium in hypokalemia — up to 50% have concurrent hypoMg which makes K+ repletion refractory.","Hypokalemic Periodic Paralysis involves transcellular K+ redistribution — NOT true depletion. Aggressive IV repletion risks dangerous rebound hyperkalemia.","IV KCl rates >10 mEq/hr require central venous access and continuous cardiac monitoring.","Glucose-containing IV fluids worsen hypokalemia by stimulating insulin release and driving K+ intracellularly.","Fludrocortisone 0.2 mg PO is underutilized for hyperK in patients on ACEi/ARB or tacrolimus — replaces suppressed mineralocorticoid effect.","Isotonic bicarbonate (150 mM) works for hyperK with metabolic acidosis. Hypertonic bicarbonate ampules are proven ineffective in multiple RCTs.","For life-threatening hyperkalemia, err on excessive diuretic — large-volume diuresis is easily corrected with crystalloid; inadequate diuretic may require dialysis."];export{c as POTASSIUM_NODE_COUNT,a as POTASSIUM_NODES,d as POTASSIUM_MODULE_LABELS,b as POTASSIUM_CRITICAL_ACTIONS,f as POTASSIUM_CLINICAL_NOTES,e as POTASSIUM_CITATIONS};
