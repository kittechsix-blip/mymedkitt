import"./shared-32s9f491.js";var e=[{id:"hdi-start",type:"info",module:1,title:"High Dose Insulin Protocol",body:`[High Dose Insulin Steps](#/info/hdi-steps)

High-dose insulin euglycemia therapy (HDI/HIET) is used for poison-induced cardiogenic shock, especially calcium channel blocker and beta-blocker toxicity.

Core indication:
- Severe or persistent hypotension, bradycardia, cardiogenic shock, or mixed shock from calcium channel blocker or beta-blocker overdose
- Use early when myocardial dysfunction is present; do not wait for prolonged failure of low-yield therapies

This is not DKA dosing. The goal is hemodynamic support through myocardial metabolic/inotropic effects while maintaining euglycemia with dextrose.`,citation:[1,2,3],next:"hdi-indication",summary:"HDI/HIET treats BB/CCB poison-induced shock with insulin plus dextrose and close electrolyte monitoring.",safetyLevel:"critical"},{id:"hdi-indication",type:"question",module:1,title:"Indication",body:"What is the likely toxicologic syndrome?",options:[{label:"Calcium channel blocker toxicity",description:"Verapamil/diltiazem/amlodipine with hypotension, bradycardia, hyperglycemia, shock",next:"hdi-ccb",urgency:"critical"},{label:"Beta-blocker toxicity",description:"Bradycardia, hypotension, cardiogenic shock, hypoglycemia possible",next:"hdi-bb",urgency:"critical"},{label:"Mixed or unknown cardiotoxic ingestion",description:"Shock phenotype suggests BB/CCB or poison-induced cardiogenic shock",next:"hdi-mixed",urgency:"critical"},{label:"No hemodynamic instability",description:"Asymptomatic or mild ingestion without shock",next:"hdi-not-yet"}],citation:[1,2],summary:"HDI is for hemodynamically significant BB/CCB toxicity, not routine asymptomatic observation."},{id:"hdi-ccb",type:"info",module:1,title:"CCB Toxicity",body:`HDI is a first-line therapy for CCB poisoning with myocardial dysfunction or shock, alongside IV calcium and vasopressors.

Use HDI early when any are present:
- Hypotension or shock
- Bradycardia or high-grade AV block with poor perfusion
- Cool extremities, low cardiac output, rising lactate
- Severe hyperglycemia with shock phenotype
- Failure to stabilize rapidly with fluids/calcium/vasopressors

Linked consult: [Calcium Channel Blocker Overdose](#/tree/ccb-od)`,citation:[1,2],next:"hdi-setup",summary:"CCB shock with myocardial dysfunction should trigger early HDI plus calcium and vasopressors.",safetyLevel:"critical"},{id:"hdi-bb",type:"info",module:1,title:"Beta-Blocker Toxicity",body:`Use HDI for beta-blocker overdose with persistent hypotension, bradycardia, or cardiogenic shock.

Do not wait for glucagon to be definitive. Glucagon may be used as a bridge, but vomiting, tachyphylaxis, drug shortage, and transient response limit reliability.

Use HDI early when any are present:
- Persistent hypotension despite fluids/atropine/glucagon
- Bradycardia with poor perfusion
- Myocardial dysfunction on POCUS or invasive monitoring
- Need for escalating vasopressors
- Cardiac arrest or peri-arrest toxicologic shock

Linked consult: [Beta-Blocker Overdose](#/tree/beta-blocker-od)`,citation:[2,3,4],next:"hdi-setup",summary:"BB shock often needs HDI early; glucagon is a bridge, not a definitive endpoint.",safetyLevel:"critical"},{id:"hdi-mixed",type:"info",module:1,title:"Mixed / Unknown Cardiotoxic Shock",body:`If the patient has poison-induced cardiogenic or mixed shock and BB/CCB toxicity is plausible, start HDI while continuing diagnostic clarification.

Parallel treatments may include:
- IV calcium when CCB possible
- Glucagon when BB possible
- Norepinephrine and/or epinephrine for perfusion
- Lipid emulsion for refractory lipophilic drug toxicity
- Sodium bicarbonate if sodium-channel blockade/QRS widening
- VA-ECMO discussion for refractory cardiogenic shock or arrest

Call poison center/toxicology early: 1-800-222-1222.`,citation:[1,2,3],next:"hdi-setup",summary:"Mixed cardiotoxic shock can justify HDI while parallel antidotes and tox consultation proceed.",safetyLevel:"critical"},{id:"hdi-not-yet",type:"result",module:1,title:"HDI Not Yet Indicated",body:`Do not start HDI for a stable, asymptomatic patient solely because a BB/CCB was ingested.

Instead:
- Call poison center for agent-specific observation time
- Obtain ECG, glucose, electrolytes, lactate as indicated
- Decontaminate if appropriate and safe
- Observe extended-release products longer
- Prepare HDI kit early if deterioration is plausible

Start HDI immediately if shock, bradycardia with hypoperfusion, or myocardial dysfunction develops.`,recommendation:"Observe and prepare, but reserve HDI for hemodynamically significant toxicity.",confidence:"recommended",citation:[1],summary:"Stable ingestion does not need HDI, but deterioration should trigger rapid escalation."},{id:"hdi-setup",type:"info",module:2,title:"Before Starting HDI",body:`Do these in parallel; do not delay HDI in shock.

Team/setup:
- Call poison center/toxicology and pharmacy
- Assign glucose, potassium, insulin pump, and hemodynamic monitoring roles
- Obtain at least 2 reliable IVs; central access preferred for concentrated dextrose but do not delay insulin
- Consider arterial line and bedside echo/POCUS

Baseline labs:
- Fingerstick/serum glucose
- BMP with potassium, magnesium, phosphate
- VBG/ABG, lactate
- ECG and continuous telemetry
- Consider acetaminophen/salicylate/ethanol and co-ingestion labs

Have at bedside:
- D50W boluses
- D10W/D20W/D50W infusion plan
- Potassium replacement plan
- Vasopressors and calcium as indicated`,citation:[1,2,4],next:"hdi-glucose-start",summary:"Set up insulin, dextrose, potassium, tox/pharmacy support, and close monitoring before bolus.",safetyLevel:"critical"},{id:"hdi-glucose-start",type:"question",module:2,title:"Starting Glucose",body:"What is the initial glucose?",options:[{label:"< 200 mg/dL",description:"Give dextrose bolus before or with insulin",next:"hdi-dextrose-bolus",urgency:"critical"},{label:"200-400 mg/dL",description:"Insulin can start; dextrose infusion still usually needed during therapy",next:"hdi-potassium-start",urgency:"urgent"},{label:"> 400 mg/dL",description:"Common in severe CCB toxicity; insulin can start without initial dextrose bolus",next:"hdi-potassium-start",urgency:"urgent"}],citation:[2,4],summary:"Dextrose bolus depends on starting glucose, but ongoing dextrose needs can rise later."},{id:"hdi-dextrose-bolus",type:"info",module:2,title:"Initial Dextrose Bolus",body:`If glucose is <200 mg/dL, give dextrose before or with insulin.

Adult:
- [Dextrose](#/drug/dextrose/high dose insulin) 25 g IV (50 mL D50W)

Pediatric:
- D25W 2-4 mL/kg IV per poison center/pediatric pharmacy protocol

Then start a dextrose infusion and titrate to maintain euglycemia. Concentrated dextrose may require central access depending on local policy, but insulin initiation should not be delayed in shock.`,citation:[2,4],next:"hdi-potassium-start",summary:"If glucose <200, give adult D50W 25 g before or with insulin.",safetyLevel:"critical"},{id:"hdi-potassium-start",type:"question",module:2,title:"Starting Potassium",body:"What is the potassium before starting HDI?",options:[{label:"K < 3.0 mEq/L",description:"Begin potassium replacement immediately; start HDI in shock with intensive monitoring",next:"hdi-k-replace",urgency:"critical"},{label:"K >= 3.0 mEq/L",description:"Proceed with insulin while monitoring closely",next:"hdi-insulin-bolus",urgency:"urgent"},{label:"K not back yet and patient is crashing",description:"Do not delay HDI in peri-arrest shock; draw stat K and monitor ECG",next:"hdi-insulin-bolus",urgency:"critical"}],citation:[2,4],summary:"Replace K if low, but do not delay life-saving HDI in crashing toxicologic shock."},{id:"hdi-k-replace",type:"info",module:2,title:"Potassium Replacement",body:`HDI shifts potassium intracellularly; hypokalemia is expected and usually reflects redistribution rather than total body depletion.

Approach:
- If K <3.0 mEq/L, begin IV potassium replacement immediately
- Continue HDI when shock is life-threatening, with frequent K/ECG monitoring
- Cited thresholds: replace when K <3.0 mEq/L (Ontario Poison Centre 2024); Woodward 2014 repletes below 2.8 mEq/L to maintain 2.8-3.2 mEq/L. Do not replete to normal
- Avoid overcorrection; rebound hyperkalemia may occur when insulin is weaned

Use local IV potassium replacement policy and central access for higher infusion rates.`,citation:[2,4],next:"hdi-insulin-bolus",summary:"Start K replacement for K <3.0; avoid excessive replacement because HDI causes redistribution.",safetyLevel:"critical"},{id:"hdi-insulin-bolus",type:"info",module:3,title:"Insulin Bolus",body:`Use regular insulin.

Initial bolus:
- [Regular insulin](#/drug/regular-insulin/high dose insulin) 1 unit/kg IV bolus
- Prepare in a clearly labeled syringe
- Give after initial dextrose bolus if glucose <200 mg/dL

If the patient is peri-arrest, do not delay insulin bolus while waiting for central access or perfect lab setup.`,citation:[2,4],calculatorLinks:[{id:"ccb-hiet",label:"HDI / HIET Calculator"}],next:"hdi-infusion",treatment:{firstLine:{drug:"Regular insulin",dose:"1 unit/kg IV bolus",route:"IV",frequency:"Once at initiation",duration:"Follow immediately with continuous infusion",notes:"Give dextrose first/with bolus if glucose <200 mg/dL."},monitoring:"Glucose q15-20 min initially; potassium at least hourly during titration."},summary:"Bolus regular insulin 1 unit/kg IV, with dextrose first/with bolus if glucose <200.",safetyLevel:"critical"},{id:"hdi-infusion",type:"info",module:3,title:"Insulin Infusion",body:`Start infusion immediately after bolus.

Initial infusion:
- [Regular insulin](#/drug/regular-insulin/high dose insulin) 1 unit/kg/hr IV
- Use 1 unit/mL or concentrated preparation per pharmacy/local policy
- Use smart pump and dedicated line when possible

Titration:
- If no hemodynamic improvement, increase by 1 unit/kg/hr every 20-30 minutes
- Typical upper target: 10 units/kg/hr with poison center/toxicology guidance
- Higher doses are reported but should be specialist-guided

Targets:
- SBP >90 mmHg or MAP >65 mmHg
- HR >50/min when clinically relevant
- Improving perfusion, lactate, mentation, urine output, and cardiac function`,citation:[2,4],calculatorLinks:[{id:"ccb-hiet",label:"HDI / HIET Calculator"}],next:"hdi-dextrose-infusion",treatment:{firstLine:{drug:"Regular insulin infusion",dose:"Start 1 unit/kg/hr; titrate by 1 unit/kg/hr q20-30 min to hemodynamic response, commonly up to 10 units/kg/hr",route:"IV infusion",frequency:"Continuous",duration:"Until hemodynamically stable, then slow wean",notes:"Requires concurrent dextrose and potassium monitoring."},monitoring:"Continuous telemetry/BP, glucose q15-20 min during initiation/titration, potassium at least hourly during titration."},summary:"Start 1 unit/kg/hr, titrate q20-30 min by 1 unit/kg/hr up to 10 units/kg/hr with tox guidance.",safetyLevel:"critical"},{id:"hdi-dextrose-infusion",type:"info",module:3,title:"Dextrose Infusion",body:`Start dextrose early and titrate to glucose target.

Adult starting option:
- D10W 1/2NS at 100 mL/hr, then titrate
- Use D20W/D25W/D50W through central access when fluid load becomes excessive

Glucose target:
- Maintain 100-200 mg/dL per Ontario Poison Centre protocol
- Some US protocols use 150-250 mg/dL; follow local poison center guidance

Monitoring:
- Glucose q15-20 minutes for first hour and during insulin titration
- Then q1h once stable
- Dextrose needs may increase as CCB toxicity improves and insulin resistance resolves
- Continue supplemental dextrose after insulin is stopped if needed; delayed hypoglycemia can occur`,citation:[2,4],next:"hdi-monitoring",summary:"Use continuous dextrose to keep glucose in protocol target, with q15-20 min checks early.",safetyLevel:"critical"},{id:"hdi-monitoring",type:"info",module:4,title:"Monitoring During HDI",body:`Minimum monitoring:

- Continuous telemetry and frequent BP; arterial line if available
- Glucose q15-20 min for first hour and during titration, then q1h once stable
- Potassium hourly during titration, then q2h if stable
- Magnesium/phosphate q4-6h or per ICU protocol
- Lactate, VBG/ABG, urine output, mental status, perfusion exam
- Serial ECG for conduction/QRS/QT changes
- Bedside echo or hemodynamic monitoring when available

Common complications:
- Hypoglycemia
- Hypokalemia
- Hypophosphatemia/hypomagnesemia
- Fluid overload from dextrose infusion
- Rebound instability if insulin is weaned too early`,citation:[2,3,4],next:"hdi-response",summary:"Glucose and potassium monitoring are mandatory; hemodynamic response may take 15-60 minutes.",safetyLevel:"critical"},{id:"hdi-response",type:"question",module:4,title:"Response at 30-60 Minutes",body:`Assess hemodynamic response after initiation and titration.

Expected onset is often 15-45 minutes but may be delayed. Do not abandon HDI too early if dose is still being escalated and perfusion is not worsening.`,options:[{label:"Improving perfusion",description:"MAP, HR, lactate, mentation, urine output, cardiac function improving",next:"hdi-continue"},{label:"No improvement yet",description:"Still unstable but not arrested",next:"hdi-escalate",urgency:"critical"},{label:"Peri-arrest or arrest",description:"Refractory shock/arrest despite HDI and vasopressors",next:"hdi-refractory",urgency:"critical"}],citation:[2,3,4],summary:"Assess response after 30-60 minutes; titrate insulin and escalate support if still unstable."},{id:"hdi-continue",type:"info",module:4,title:"Continue Until Stable",body:`Continue insulin and supportive therapies until sustained hemodynamic stability.

Continue tracking:
- Vasopressor requirement
- MAP/SBP and HR
- Lactate clearance
- Urine output
- POCUS/cardiac output if available
- Glucose and potassium replacement needs

Do not stop HDI abruptly just because the first BP improves. Sustained-release products and large ingestions can relapse.`,citation:[2,3,4],next:"hdi-wean",summary:"Continue until sustained stability; early withdrawal can cause recurrent hypotension.",safetyLevel:"warning"},{id:"hdi-escalate",type:"info",module:4,title:"Escalate If No Improvement",body:`If no hemodynamic improvement:

- Confirm insulin is at an adequate dose and titrating q20-30 min
- Increase insulin by 1 unit/kg/hr toward 10 units/kg/hr with toxicology guidance
- Ensure glucose and potassium support are keeping pace
- Continue vasopressors: norepinephrine and/or epinephrine are typical first-line choices
- Give/repeat IV calcium for CCB toxicity per local protocol
- Consider glucagon bridge for BB toxicity
- Consider lipid emulsion for refractory lipophilic agent toxicity
- Contact ECMO/cardiac surgery early when shock is refractory and potentially reversible`,citation:[1,2,3],next:"hdi-response",summary:"Escalate insulin dose and parallel shock therapies; call ECMO early for refractory reversible shock.",safetyLevel:"critical"},{id:"hdi-refractory",type:"result",module:4,title:"Refractory Shock / Arrest",body:`For refractory shock or arrest:

- Continue HDI if already started; escalate to toxicology-guided target
- Use norepinephrine/epinephrine for perfusion
- Use IV calcium for CCB toxicity
- Consider lipid emulsion for lipophilic agents
- Treat QRS widening with sodium bicarbonate when sodium-channel blockade suspected
- Activate VA-ECMO/ECPR pathway early when available and patient is a candidate
- Continue prolonged toxicologic resuscitation when ingestion is potentially reversible`,recommendation:"Escalate to maximal toxicologic shock support and early VA-ECMO/ECPR consultation for refractory reversible cardiogenic shock.",confidence:"recommended",citation:[1,2,3],summary:"Refractory BB/CCB shock should trigger toxicology and VA-ECMO discussion early.",safetyLevel:"critical"},{id:"hdi-wean",type:"info",module:5,title:"Weaning HDI",body:`Wean only after sustained hemodynamic improvement.

Suggested approach:
- Wean vasopressors first when possible
- Then decrease insulin by 1 unit/kg/hr at a time, or by local ICU/toxicology protocol
- Continue glucose and potassium checks during every dose change
- Watch for recurrent hypotension, bradycardia, or lactate rise
- CCB patients may require increasing dextrose as toxicity improves
- Continue dextrose after insulin stops if needed; delayed hypoglycemia can persist up to 24 hours

Avoid abrupt discontinuation in large or sustained-release ingestions unless toxicology directs it.`,citation:[2,3,4],next:"hdi-dispo",summary:"Wean slowly after sustained stability; continue dextrose monitoring after insulin stops.",safetyLevel:"warning"},{id:"hdi-dispo",type:"result",module:5,title:"Disposition",body:`Patients requiring HDI need ICU-level care.

Handoff must include:
- Agent, formulation, dose/time, and co-ingestions
- Current insulin rate and highest rate used
- Dextrose concentration/rate and recent glucose trend
- Potassium/magnesium/phosphate replacement
- Vasopressor doses and response
- Calcium/glucagon/lipid/bicarbonate therapies given
- ECG intervals/conduction issues
- Poison center recommendations and case number

Observation duration depends on agent, formulation, clinical course, and poison center guidance.`,recommendation:"Admit to ICU with toxicology/poison center involvement and serial hemodynamic, glucose, electrolyte, and ECG monitoring.",confidence:"definitive",citation:[1,2,4],summary:"HDI requires ICU care, poison center guidance, and detailed handoff.",safetyLevel:"critical"},{id:"hdi-stop",type:"result",module:5,title:"STOP: HDI Safety Checks",body:`Stop and correct the process if any are present:

- Insulin running without dextrose plan and glucose monitoring
- No potassium monitoring/replacement plan
- Infusion pump concentration unclear or unlabeled
- Dose entered as DKA insulin rate instead of HDI rate
- No poison center/toxicology/pharmacy involvement for severe toxicity
- Persistent shock without escalation toward vasopressors, calcium, lipid, or VA-ECMO as appropriate

HDI dosing errors are high-risk because infusion rates are intentionally far above routine insulin protocols.`,recommendation:"Verify insulin concentration, dose units, dextrose, potassium, monitoring, and escalation plan before and during HDI.",confidence:"recommended",citation:[2,4],summary:"HDI requires deliberate safety checks because dosing is far above routine insulin protocols.",safetyLevel:"critical"}],i=[{text:"Call poison center/toxicology and pharmacy early for BB/CCB shock requiring HDI.",nodeId:"hdi-setup"},{text:"Give regular insulin 1 unit/kg IV bolus, then start 1 unit/kg/hr infusion.",nodeId:"hdi-insulin-bolus"},{text:"Titrate insulin by 1 unit/kg/hr every 20-30 minutes if no hemodynamic improvement, commonly up to 10 units/kg/hr.",nodeId:"hdi-infusion"},{text:"Maintain euglycemia with dextrose; check glucose q15-20 minutes during initiation/titration.",nodeId:"hdi-dextrose-infusion"},{text:"Monitor potassium at least hourly during titration and replace if <3.0 mEq/L per local policy.",nodeId:"hdi-monitoring"},{text:"Early VA-ECMO/ECPR discussion for refractory reversible cardiogenic shock or arrest.",nodeId:"hdi-refractory"}],n=[{num:1,text:"St-Onge M, Anseeuw K, Cantrell FL, et al. Experts Consensus Recommendations for the Management of Calcium Channel Blocker Poisoning in Adults. Crit Care Med. 2017;45(3):e306-e315. doi:10.1097/CCM.0000000000002087."},{num:2,text:"Woodward C, Pourmand A, Mazer-Amirshahi M. High dose insulin therapy, an evidence based approach to beta blocker/calcium channel blocker toxicity. DARU J Pharm Sci. 2014;22:36. doi:10.1186/2008-2231-22-36."},{num:3,text:"Engebretsen KM, Kaczmarek KM, Morgan J, Holger JS. High-Dose Insulin Therapy in Beta-Blocker and Calcium Channel-Blocker Poisoning. Clin Toxicol. 2011;49(4):277-283. doi:10.3109/15563650.2011.582471."},{num:4,text:"Ontario Poison Centre. High-Dose Insulin Euglycemia Therapy (HDIE)/Hyperinsulinemia-Euglycemia Therapy (HIE). Revised February 2024. https://www.ontariopoisoncentre.ca/siteassets/pdfs/english/highdoseinsulin2024.pdf"}],t=e.length,o=["Indications","Setup","Dosing","Titration","Wean"];export{t as HIGH_DOSE_INSULIN_NODE_COUNT,e as HIGH_DOSE_INSULIN_NODES,o as HIGH_DOSE_INSULIN_MODULE_LABELS,i as HIGH_DOSE_INSULIN_CRITICAL_ACTIONS,n as HIGH_DOSE_INSULIN_CITATIONS};
