import"./shared-5v15kf1h.js";var e=[{id:"kclinf-start",type:"info",module:1,title:"Potassium Infusion Protocol",body:`[Potassium Infusion Steps](#/info/kclinf-steps)

Use IV potassium when hypokalemia is severe, symptomatic, associated with ECG changes/arrhythmia, ongoing losses are significant, or the patient cannot take oral replacement.

Core safety rule: IV potassium is a high-alert medication. Confirm indication, renal function/urine output, infusion concentration, access, pump programming, and monitoring before administration.`,citation:[1,2,3],next:"kclinf-indication",summary:"IV potassium is high-alert therapy for severe or clinically significant hypokalemia.",safetyLevel:"critical"},{id:"kclinf-indication",type:"question",module:1,title:"Clinical Scenario",body:"Which potassium replacement scenario fits best?",options:[{label:"Severe/symptomatic hypokalemia",description:"K <=2.5, weakness/paralysis, arrhythmia, ECG changes, digoxin risk",next:"kclinf-severe",urgency:"critical"},{label:"DKA/HHS protocol",description:"Insulin-dependent potassium management",next:"kclinf-dka",urgency:"critical"},{label:"Moderate hypokalemia unable PO",description:"Needs IV replacement but not immediately life-threatening",next:"kclinf-access"},{label:"Renal failure/anuria or hyperkalemia risk",description:"Contraindication or specialist-directed dosing required",next:"kclinf-contra",urgency:"critical"}],citation:[1,3,4],summary:"Route and rate depend on severity, ECG risk, renal function, and DKA status."},{id:"kclinf-contra",type:"result",module:1,title:"Contraindication / Do Not Reflexively Infuse",body:`Do not give routine IV potassium when any are present:

- Hyperkalemia or rapidly rising K
- Anuria or severe renal failure without specialist-directed replacement
- Unknown current potassium in an unstable renal patient
- Potassium-containing IV fluid running without a clear indication
- Concern for pseudohypokalemia or hemolyzed/invalid lab driving treatment

If life-threatening hypokalemia coexists with renal failure, use senior/pharmacy/nephrology guidance, continuous ECG monitoring, and very small reassessed doses.`,recommendation:"Hold routine potassium infusion and reassess indication, renal function, urine output, and current K.",confidence:"recommended",citation:[1,3],summary:"Renal failure, anuria, or hyperkalemia risk should stop automatic potassium infusion.",safetyLevel:"critical"},{id:"kclinf-severe",type:"info",module:2,title:"Severe / Symptomatic Hypokalemia",body:`Severe hypokalemia with arrhythmia, ECG changes, paralysis, respiratory weakness, or K <=2.5 requires monitored IV replacement.

Initial approach:
- Continuous ECG monitoring
- Replace magnesium concurrently if low or unknown and torsades/arrhythmia risk is present
- Prefer central access for rates >10 mEq/hr
- Typical severe replacement: [Potassium chloride IV](#/drug/potassium-chloride-iv/severe hypokalemia) 20 mEq/hr via central line with continuous monitoring
- In immediately life-threatening arrhythmia/paralysis, higher rates may be used only by institutional protocol with senior/pharmacy involvement

Recheck K every 2-4 hr, or more frequently during aggressive replacement.`,citation:[1,2,3],next:"kclinf-mag",summary:"Severe symptomatic hypokalemia needs monitored IV K, magnesium correction, and frequent reassessment.",safetyLevel:"critical"},{id:"kclinf-dka",type:"info",module:2,title:"DKA / HHS Potassium Rules",body:`Potassium determines whether insulin can safely start.

**First establish adequate renal function (urine output about 0.5 mL/kg/h) before any potassium replacement.** If urine output is inadequate or AKI is present, do not run these doses automatically: use the renal failure / hyperkalemia-risk screen and specialist-directed dosing. [6]

DKA/HHS rules [6]:
- K ≤3.5 mEq/L: HOLD insulin. Replace potassium first ([Potassium chloride IV](#/drug/potassium-chloride-iv/DKA severe hypokalemia) 10 mEq/hr) and start insulin only once K is above 3.5 (recheck before starting). 10-20 mEq/hr only with central access + continuous cardiac monitoring
- K >3.5 to <5.0 mEq/L: give 20-30 mEq potassium per LITRE of IV fluid while insulin runs — a concentration in the bag, not an hourly rate
- K ≥5.0 mEq/L: hold potassium; recheck q2h and start replacement when K falls below 5.0

Potassium chloride is the default. Routine phosphate replacement is NOT indicated in DKA: give [potassium phosphate](#/drug/potassium-phosphate/DKA phosphate repletion) (20-30 mmol added to replacement fluids) only when phosphate is <1.0 mmol/L (about 3.1 mg/dL) with muscle weakness or respiratory or cardiac compromise, and never rapidly, because over-rapid phosphate can precipitate hypocalcemia. [6] [Potassium acetate](#/drug/potassium-acetate/DKA) is an option per local protocol when hyperchloremia is a concern. Potassium phosphate delivers 1.47 mEq potassium per mmol of phosphorus — count it in the hourly potassium total.`,citation:[4,5,6],next:"kclinf-monitor",summary:"DKA/HHS: K ≤3.5 = HOLD insulin. Replace potassium first; start insulin only once K is above 3.5.",safetyLevel:"critical"},{id:"kclinf-access",type:"question",module:2,title:"Access / Monitoring",body:"What access and monitoring are available?",options:[{label:"Peripheral IV only",description:"Routine ED replacement pathway",next:"kclinf-peripheral"},{label:"Central line + telemetry",description:"Allows higher monitored rates when clinically necessary",next:"kclinf-central",urgency:"urgent"},{label:"No pump/monitoring",description:"Unsafe for IV potassium infusion",next:"kclinf-stop",urgency:"critical"}],citation:[1,3],summary:"Access and monitoring determine safe potassium infusion rate."},{id:"kclinf-peripheral",type:"info",module:3,title:"Peripheral Infusion",body:`Peripheral route:
- Typical maximum: 10 mEq/hr per peripheral line
- Common concentration: 10 mEq in 100 mL, infused over 1 hr. The premixed-bag label calls for continuous cardiac monitoring and frequent serum potassium and acid-base checks during infusion, and prefers a central route whenever possible
- Use infusion pump; never IV push
- Burning/phlebitis is common; slow rate, dilute, or use a second line when needed
- If more than 10 mEq/hr total is required, the patient needs continuous cardiac monitoring and preferably central access. A second peripheral line (10 mEq/hr each, 20 mEq/hr total maximum) is only a bridge per local policy, never a way around monitoring [1]

For moderate hypokalemia, oral replacement is preferred when gut function and urgency allow.`,citation:[1,3],next:"kclinf-mag",summary:"Peripheral KCl is generally limited to 10 mEq/hr per line with a pump."},{id:"kclinf-central",type:"info",module:3,title:"Central Monitored Infusion",body:`Central line + continuous ECG monitoring:
- Common severe replacement: 20 mEq/hr
- Higher rates require institutional protocol, pharmacist/senior clinician involvement, and frequent serum K checks
- Avoid routine concentrated potassium through peripheral lines
- Verify pump channel, bag concentration, and line tracing before starting

If arrhythmia or paralysis is present, treat as a resuscitation medication with continuous reassessment.`,citation:[1,2,3],next:"kclinf-mag",summary:"Central monitored potassium allows higher rates but still needs strict safeguards.",safetyLevel:"critical"},{id:"kclinf-mag",type:"info",module:3,title:"Magnesium Co-Repletion",body:`Hypomagnesemia causes renal potassium wasting and makes hypokalemia difficult to correct.

Actions:
- Check magnesium early
- Replete magnesium when low, unknown with arrhythmia, torsades risk, alcoholism/malnutrition, diuretic use, or refractory hypokalemia
- Treat torsades or marked QT prolongation with IV magnesium while correcting potassium

Failure to correct magnesium is a common reason potassium replacement appears ineffective.`,citation:[1,2],next:"kclinf-monitor",summary:"Correct magnesium to make potassium repletion effective and reduce arrhythmia risk."},{id:"kclinf-monitor",type:"info",module:4,title:"Monitoring / Endpoints",body:`Monitoring:
- Continuous ECG for severe hypokalemia, rates >10 mEq/hr, arrhythmia, digoxin use, or high-risk cardiac disease
- Recheck K q2-4 hr during aggressive IV replacement
- Check Mg, phosphate, creatinine, glucose/acid-base when relevant
- Track total potassium administered from all sources

Endpoints:
- Resolve symptoms/ECG changes
- K generally >3.0 for immediate safety, then target 3.5-4.5 in most patients; target 4.0-5.0 mEq/L in DKA/HHS [6] and in coronary artery disease or heart failure [1]
- Avoid overshoot in renal impairment or when acidosis/insulin shifts reverse.`,citation:[1,3,4],next:"kclinf-dispo",summary:"Monitor ECG, serial K, renal function, magnesium, and total administered potassium."},{id:"kclinf-dispo",type:"result",module:4,title:"Disposition",body:`Admit/ICU when:
- Severe symptoms, arrhythmia, ECG changes, paralysis, respiratory weakness
- Need for central/high-rate replacement
- DKA/HHS requiring insulin infusion
- Ongoing GI/renal losses or unclear cause
- Renal failure or high overshoot risk

Discharge only when the cause is addressed, patient is asymptomatic, ECG is safe, potassium has stabilized, oral replacement/follow-up is arranged, and repeat labs are planned.`,recommendation:"Disposition depends on arrhythmia risk, replacement rate, renal function, and cause control.",confidence:"recommended",citation:[1,3],summary:"Severe or high-rate potassium replacement generally needs admission and monitoring."},{id:"kclinf-stop",type:"result",module:4,title:"Stop / Safety Check",body:`Stop before potassium infusion if:
- No infusion pump
- Dose/rate/concentration cannot be verified
- No current potassium or renal function in a high-risk patient
- Hyperkalemia, anuria, or rapidly worsening renal failure
- The line cannot be traced to the patient

Potassium must never be given IV push.`,recommendation:"Do not start IV potassium until indication, rate, access, pump, and monitoring are verified.",confidence:"recommended",citation:[1,3],summary:"Potassium IV push or unverified infusion setup is unsafe.",safetyLevel:"critical"}],i=["Indication","Scenario","Rate / Access","Monitor / Dispo"],n=[{num:1,text:"Kim MJ, Valerio C, Knobloch GK. Potassium Disorders: Hypokalemia and Hyperkalemia. Am Fam Physician. 2023;107(1):59-70. https://www.aafp.org/pubs/afp/issues/2023/0100/potassium-disorders-hypokalemia-hyperkalemia.html"},{num:2,text:"Gennari FJ. Hypokalemia. N Engl J Med. 1998;339(7):451-458."},{num:3,text:"Potassium Chloride Injection prescribing information. ICU Medical. DailyMed. https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=eb56a807-ea94-4edb-9811-a04b19568468"},{num:4,text:"Kitabchi AE, et al. Hyperglycemic Crises in Adult Patients With Diabetes. Diabetes Care. 2009;32(7):1335-1343."},{num:5,text:"EMCrit/IBCC. Diabetic Ketoacidosis and Hypokalemia management chapters. Accessed 2026."},{num:6,text:"Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic Crises in Adults With Diabetes: A Consensus Report. Diabetes Care. 2024;47(8):1257-1275. doi:10.2337/dci24-0032"}],a=[{text:"Never give IV potassium push.",nodeId:"kclinf-stop"},{text:"Confirm renal function/urine output and current K before routine infusion.",nodeId:"kclinf-contra"},{text:"Use pump and line tracing for every infusion.",nodeId:"kclinf-access"},{text:"In DKA/HHS, HOLD insulin when K ≤3.5 mEq/L; start insulin only once K is above 3.5.",nodeId:"kclinf-dka"},{text:"Correct magnesium when low or hypokalemia is refractory.",nodeId:"kclinf-mag"}],t=e.length;export{t as POTASSIUM_INFUSION_NODE_COUNT,e as POTASSIUM_INFUSION_NODES,i as POTASSIUM_INFUSION_MODULE_LABELS,a as POTASSIUM_INFUSION_CRITICAL_ACTIONS,n as POTASSIUM_INFUSION_CITATIONS};
