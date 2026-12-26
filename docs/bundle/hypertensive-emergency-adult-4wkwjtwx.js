import"./shared-qab3xfew.js";var b=[{text:"Confirm acute target-organ injury before calling this an emergency. Emergency is BP above 180/120 mmHg with acute organ injury. Severe BP without acute organ injury is urgency and is treated with oral agents.",nodeId:"hypertensive-emergency-adult-start"},{text:"Screen for aortic dissection, ischemic stroke, intracerebral hemorrhage, pregnancy, pheochromocytoma, cocaine or sympathomimetic toxicity, and SCAPE before choosing the agent.",nodeId:"hypertensive-emergency-adult-exceptions"},{text:"In the general case, do not drop SBP by more than 25% in the first hour, then reduce gradually over 24 to 48 hours (2025 AHA/ACC guideline, section 6.2). Do not dose to a MAP percentage.",nodeId:"hypertensive-emergency-adult-first-hour"},{text:"Use a titratable short-acting IV agent with continuous monitoring. Never give sublingual nifedipine for hypertensive emergency.",nodeId:"hypertensive-emergency-adult-pitfalls"}],a=[{id:"hypertensive-emergency-adult-start",type:"question",module:1,title:"Severe BP: Is There Acute Target-Organ Injury?",body:`[Adult steps summary](#/info/hypertensive-emergency-adult-steps) | [BP target calculator](#/calculator/htne-bp-target) | [MAP calculator](#/calculator/map-calculator)

**Adult only.** For children use [Pediatric hypertensive emergency](#/tree/peds-hypertensive-emergency).

**Definitions:** [1]
- Severe hypertension (non-pregnant): SBP >180 and/or DBP >120 mmHg. [1] Pregnancy has its own thresholds on the pregnancy branch.
- Hypertensive emergency: severe BP with acute injury to brain, heart, or kidney.
- Urgency: severe BP without acute target-organ injury.

**Do not treat the number alone.** The question is whether an organ is failing now. [2]

**Pick the most specific branch.** An exception (dissection, stroke, hemorrhage, pregnancy, pheochromocytoma, cocaine, SCAPE) changes the drug and the target.

Related: [Autonomic Dysreflexia](#/tree/autonomic-dysreflexia)`,citation:[1,2],options:[{label:"Acute organ injury (brain, heart, or kidney)",description:"Identify the organ, then screen for exceptions",next:"hypertensive-emergency-adult-organ-injury",urgency:"critical"},{label:"Severe BP, no acute organ injury",description:"Urgency: oral pathway and reassessment",next:"hypertensive-emergency-adult-urgency",urgency:"routine"},{label:"Pregnant or postpartum",description:"Severe-range pregnancy pathway",next:"hypertensive-emergency-adult-pregnancy",urgency:"critical"},{label:"Exception suspected",description:"Dissection, stroke, hemorrhage, pheochromocytoma, cocaine, SCAPE",next:"hypertensive-emergency-adult-exceptions",urgency:"critical"}],summary:"Emergency means severe BP plus acute organ injury. Severe BP alone is urgency. Exceptions change the agent.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-organ-injury",type:"question",module:1,title:"Which Organ Is Injured?",body:`**Look for injury, not just high numbers.**
- Brain: headache with confusion, seizure, focal deficit, or vision change
- Heart: chest pain, acute pulmonary edema, or ischemic ECG change
- Kidney: acute kidney injury, new proteinuria or hematuria

**Choose the organ with the strongest evidence.** If more than one is involved, go through brain first, then heart. [1,2]`,citation:[1,2],options:[{label:"Brain",description:"Encephalopathy, seizure, focal deficit, or severe headache",next:"hypertensive-emergency-adult-neuro-injury",urgency:"critical"},{label:"Heart",description:"ACS, acute pulmonary edema, or ischemic ECG change",next:"hypertensive-emergency-adult-cardiac-injury",urgency:"critical"},{label:"Kidney",description:"Acute kidney injury or new renal sediment findings",next:"hypertensive-emergency-adult-renal-injury",urgency:"urgent"}],summary:"The injured organ decides which screen comes next."},{id:"hypertensive-emergency-adult-neuro-injury",type:"question",module:1,title:"Brain Injury: Focal or Hemorrhagic Picture?",body:`**Focal deficit, thunderclap headache, or sudden severe neurologic change?**
- Yes: stroke or hemorrhage must be excluded with imaging before the BP plan is final. [5,8]
- No: diffuse encephalopathy pattern. Proceed to the first-hour target. [1]

**Imaging is not optional when focal findings are present.** Do not let an IV drip start before the stroke or hemorrhage decision. [8]`,citation:[1,5,8],options:[{label:"Focal deficit, thunderclap, or sudden severe neuro change",description:"Stroke or hemorrhage branch",next:"hypertensive-emergency-adult-exceptions",urgency:"critical"},{label:"Diffuse encephalopathy without focal signs",description:"Continue to first-hour targets",next:"hypertensive-emergency-adult-first-hour",urgency:"urgent"}],summary:"Focal signs send you to the stroke or hemorrhage exception before any general BP plan.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-cardiac-injury",type:"question",module:1,title:"Heart Injury: Dissection Screen First",body:`**Tearing chest or back pain, a pulse or BP deficit between arms, or a widened mediastinum?**
- Yes: suspect aortic dissection. It changes the agent and the target. [6]
- No: ACS or pulmonary edema. Continue to first-hour targets and agent choice. [1]

**Dissection is missed when this screen is skipped.** Beta-blocker-first logic applies before any other agent in the dissection branch. [6]`,citation:[1,6],options:[{label:"Tearing pain, pulse or BP deficit, or wide mediastinum",description:"Aortic dissection branch",next:"hypertensive-emergency-adult-exceptions",urgency:"critical"},{label:"ACS or pulmonary edema, no dissection features",description:"Continue to first-hour targets",next:"hypertensive-emergency-adult-first-hour",urgency:"urgent"}],summary:"Screen for dissection before picking a heart-directed agent.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-renal-injury",type:"info",module:1,title:"Kidney Injury Pattern",body:`**Kidney involvement means emergency if BP is severe.** [1]
- Rising creatinine or acute kidney injury
- New proteinuria or hematuria
- Hemolysis with schistocytes suggests a microangiopathic process. Treat the cause in parallel with BP.

**Labs confirm the pattern.** Send creatinine, urinalysis, and a smear or hemolysis panel as the picture suggests.`,citation:[1],next:"hypertensive-emergency-adult-first-hour",summary:"Renal injury counts as organ injury and moves the patient into the emergency pathway."},{id:"hypertensive-emergency-adult-urgency",type:"question",module:1,title:"Urgency: Oral Pathway or Admit?",body:`**Severe BP with no acute organ injury is urgency.** [1,2]

**Before you label it urgency, rule out:** headache, chest pain, dyspnea, neurologic change, and lab evidence of organ injury.

**Do not start IV drugs for an asymptomatic severe BP.** Oral agents and reassessment are the usual approach. [2]

**Decide disposition now.** Can the patient take an oral regimen with reliable follow-up?`,citation:[1,2],options:[{label:"Oral regimen and reliable follow-up",description:"Discharge pathway with return precautions",next:"hypertensive-emergency-adult-dispo-discharge",urgency:"routine"},{label:"Not safe for outpatient management",description:"Observation or admission",next:"hypertensive-emergency-adult-dispo-admit",urgency:"urgent"}],summary:"Urgency is oral therapy and reassessment, not IV titration, unless organ injury appears."},{id:"hypertensive-emergency-adult-exceptions",type:"question",module:1,title:"Exception Present?",body:`**Each exception changes the agent or the target. Pick the one that applies.**
- Aortic dissection: beta-blocker-first branch [6]
- Ischemic stroke: stroke-specific thresholds [8]
- Intracerebral hemorrhage: the ICH consult governs the target [5]
- Pregnancy or postpartum: severe-range pathway [4]
- Pheochromocytoma: alpha-blockade before beta-blockade [7]
- Cocaine or sympathomimetic toxicity: benzodiazepine first, then a toxicology step; avoid pure beta-blockers; phentolamine is second-line [10,11]
- SCAPE: nitrate-led pathway [2]

**None present:** continue to the general first-hour target.`,citation:[2,4,5,6,7,8,10,11],options:[{label:"Aortic dissection suspected",description:"Beta-blocker first; SBP and HR goals per consult",next:"hypertensive-emergency-adult-exc-dissection",urgency:"critical"},{label:"Ischemic stroke",description:"Stroke consult governs BP",next:"hypertensive-emergency-adult-exc-ischemic-stroke",urgency:"critical"},{label:"Intracerebral hemorrhage",description:"ICH consult governs the target",next:"hypertensive-emergency-adult-exc-ich",urgency:"critical"},{label:"Pheochromocytoma or catecholamine crisis",description:"Alpha-blockade first",next:"hypertensive-emergency-adult-exc-pheo",urgency:"critical"},{label:"Cocaine or sympathomimetic toxicity",description:"Benzodiazepine first; toxicology governs",next:"hypertensive-emergency-adult-exc-cocaine",urgency:"critical"},{label:"SCAPE (sympathetic crisis pulmonary edema)",description:"Nitrate-led pathway",next:"hypertensive-emergency-adult-exc-scape",urgency:"critical"},{label:"Pregnant or postpartum",description:"Severe-range pregnancy pathway",next:"hypertensive-emergency-adult-pregnancy",urgency:"critical"},{label:"No exception",description:"Continue to general first-hour target",next:"hypertensive-emergency-adult-first-hour",urgency:"urgent"}],summary:"Screen the exceptions first. Each one has its own target or agent.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-first-hour",type:"info",module:2,title:"First-Hour and 24-Hour Targets",body:`[BP target calculator](#/calculator/htne-bp-target) | [MAP calculator](#/calculator/map-calculator)

**First-hour targets (2025 AHA/ACC) [10]:**
- **Aortic dissection:** SBP ≤120 mmHg, within 20 minutes. Beta-blocker first, then a vasodilator if needed.
- **Most other compelling conditions:** SBP <140 mmHg in the first hour, with monitoring of target-organ function.
- **Pheochromocytoma:** not an indication for immediate reduction to <120 or <140 mmHg.
- **No compelling indication:** strategies to reduce BP should be more conservative to achieve 25% reduction in the first hour, followed by gradual further reduction within 24 to 48 hours. [10]

**Do not drive SBP to 110-139 mmHg early in patients without dissection or pheochromocytoma**, particularly with a very high starting SBP (>220): early intensive lowering was linked to adverse kidney events. [10]

**Pregnancy and ischemic stroke have their own targets:** use those branches. [10]

**Do not dose to a MAP percentage.** This consult sets SBP limits only.

**After the first hour:** if stable and not hypoperfused, reduce further gradually. Overly rapid drops can worsen renal, cerebral, or coronary perfusion. [1,2]

**Pitfalls to avoid during this step:** [Over-lowering and wrong agents](#/node/hypertensive-emergency-adult-pitfalls).

**Do not use the pediatric 8-hour target for an adult.** [10]`,citation:[1,2,10],next:"hypertensive-emergency-adult-agent-by-organ",calculatorLinks:[{id:"htne-bp-target",label:"BP Target"},{id:"map-calculator",label:"MAP"}],summary:"General case: SBP no more than 25% in the first hour, then gradual further reduction within 24 to 48 hours (2025 guideline).",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-agent-by-organ",type:"question",module:3,title:"Pick the Agent by Organ at Risk",body:`**Use a titratable, short-acting IV agent with continuous monitoring.** [2,4,9]

**Choose by the organ and the clinical need:**
- General or brain, no exception: a calcium-channel blocker infusion
- Heart, ACS or pulmonary edema: nitrate
- Heart-rate control needed: beta-blocker
- Refractory, ICU-level, or other agents failing: nitroprusside. Avoid in acute cerebrovascular disease unless other agents are not available. [10]

**Hydralazine is possible but has caveats.** See pitfalls before using it. [4]`,citation:[2,4,9,10],options:[{label:"General or brain, no exception",description:"Calcium-channel blocker infusion",next:"hypertensive-emergency-adult-agent-nicardipine",urgency:"urgent"},{label:"Heart: ACS or pulmonary edema",description:"Nitrate infusion",next:"hypertensive-emergency-adult-agent-nitroglycerin",urgency:"critical"},{label:"Heart-rate control needed",description:"Beta-blocker infusion",next:"hypertensive-emergency-adult-agent-beta-blocker",urgency:"urgent"},{label:"Refractory or ICU-level",description:"Nitroprusside with arterial line",next:"hypertensive-emergency-adult-agent-nitroprusside",urgency:"critical"}],summary:"Match the agent to the organ at risk and the clinical need.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-agent-nicardipine",type:"result",module:3,title:"Calcium-Channel Blocker Infusion",body:`**Nicardipine IV infusion** is a common titratable choice when no exception applies. [Nicardipine](#/drug/nicardipine/hypertensive emergency)

**Clevidipine** is an alternative titratable calcium-channel blocker. It is a lipid emulsion. The 2025 guideline maximum is 21 mg/h; the label states most patients were treated with maximum doses of 16 mg/h or less. [10] **Contraindicated** in soybean or egg allergy, in defective lipid metabolism (pathologic hyperlipemia, lipoid nephrosis, or acute pancreatitis accompanied by hyperlipidemia), and in severe aortic stenosis. [10] Check the current label before ordering. [Clevidipine](#/drug/clevidipine/hypertensive emergency)

**Drug entries carry the dosing.** Verify against the current label before ordering.

**Do NOT give sublingual nifedipine.** See pitfalls. [9]`,recommendation:"Titratable IV calcium-channel blocker infusion with continuous monitoring, for hypertensive emergency without a specific exception.",citation:[9,10],confidence:"recommended",next:"hypertensive-emergency-adult-dispo",summary:"Nicardipine or clevidipine: titratable, short-acting, monitored.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-agent-nitroglycerin",type:"result",module:3,title:"Nitrate Infusion for ACS or Pulmonary Edema",body:`**Nitroglycerin IV** reduces preload, and venodilation dominates at lower doses. Used for ACS or pulmonary edema. [Nitroglycerin](#/drug/nitroglycerin/acs)

**Caution:** nitrates given with phosphodiesterase-5 inhibitors may induce profound hypotension. [10] **Do not use in volume-depleted patients.** [10] Preload-dependent physiology (such as RV involvement) needs review before a nitrate. [9]

**SCAPE** is a nitrate-led pathway with its own consult: [SCAPE nitroglycerin](#/tree/scape-nitroglycerin).`,recommendation:"Nitroglycerin infusion for ACS or pulmonary edema with monitored titration and a check for preload-dependent physiology.",citation:[9,10],confidence:"recommended",next:"hypertensive-emergency-adult-dispo",summary:"Nitrate for ACS or pulmonary edema, with a preload and PDE5 check.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-agent-beta-blocker",type:"result",module:3,title:"Beta-Blocker Infusion for Heart-Rate Control",body:`**Cocaine or sympathomimetic toxicity:** do not use a pure beta-blocker (esmolol, propranolol, metoprolol). Mixed agents such as labetalol: evidence conflicts, not first line. See the [cocaine branch](#/node/hypertensive-emergency-adult-exc-cocaine). [11]

**Labetalol or esmolol** when heart-rate control is needed, after the cocaine screen. Beta-blocker-first is the dissection class. [6] [Labetalol](#/drug/labetalol/hypertensive emergency) | [Esmolol](#/drug/esmolol/hypertensive emergency)

**Check before any beta-blocker:** acute pulmonary edema, heart rate below 60, SBP below 100 mm Hg, second- or third-degree heart block, reactive airways disease, moderate-to-severe LV failure, and poor peripheral perfusion. [10]

**Pheochromocytoma or catecholamine crisis:** no beta-blocker, labetalol included, until alpha-blockade is established; paradoxical hypertensive responses are reported with labetalol. See the [pheochromocytoma branch](#/node/hypertensive-emergency-adult-exc-pheo). [7]

**Pregnancy:** labetalol may cause neonatal bradycardia. [4]`,recommendation:"Labetalol or esmolol infusion for heart-rate control, after screening for acute pulmonary edema, low heart rate or SBP, heart block, reactive airways disease, and cocaine use (no pure beta-blocker in acute cocaine toxicity).",citation:[4,6,10,11],confidence:"recommended",next:"hypertensive-emergency-adult-dispo",summary:"Beta-blocker when heart rate needs control. Screen for asthma, block, and cocaine first.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-agent-nitroprusside",type:"result",module:3,title:"Nitroprusside for Refractory Cases",body:`**Nitroprusside** is reserved for refractory cases, ICU-level care, and invasive monitoring. [Nitroprusside](#/drug/nitroprusside/hypertensive emergency)

**Avoid in acute cerebrovascular disease** unless other agents are not available, because of increased mortality risk. [10] Do not use it on the neuro-injury branch without neurocritical input. [9]

**Cyanide toxicity** risk rises with dose, duration, and renal or hepatic impairment. Titrate with an arterial line and watch the total dose and time. [9]

**Monitoring is part of the drug:** titrate with arterial monitoring and reassess the total dose and duration. [9]`,recommendation:"Nitroprusside only for refractory hypertensive emergency in an ICU-level setting with arterial monitoring and cyanide-risk review. Avoid in acute cerebrovascular disease unless other agents are not available.",citation:[9,10],confidence:"recommended",next:"hypertensive-emergency-adult-dispo",summary:"Nitroprusside is for refractory cases with arterial monitoring and cyanide awareness. Avoid in acute cerebrovascular disease.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-pregnancy",type:"result",module:3,title:"Pregnancy or Postpartum: Severe-Range BP",body:`**Severe-range pregnancy BP:** SBP ≥160 or DBP ≥110 mmHg, persistent. [4]

**Treat within 30-60 minutes** of confirmed severe hypertension. [4]

**First-line agents:** IV labetalol, IV hydralazine, or immediate-release oral nifedipine. Use the oral route when IV access is not available. [4,10] [Labetalol](#/drug/labetalol/pregnancy) | [Hydralazine](#/drug/hydralazine/pregnancy) | [Nifedipine IR](#/drug/nifedipine-ir/pregnancy)

**Never give nifedipine sublingually.** [4]

**If first-line agents fail:** call anesthesia, maternal-fetal medicine, or critical care now. [4]

See [Eclampsia](#/tree/eclampsia) and [Hypertension in pregnancy](#/tree/htn-pregnancy).`,recommendation:"Treat severe-range pregnancy or postpartum BP (SBP ≥160 or DBP ≥110 mmHg, persistent) within 30-60 minutes with IV labetalol, IV hydralazine, or immediate-release oral nifedipine. Escalate early if first-line agents fail.",citation:[4,10],confidence:"definitive",next:"hypertensive-emergency-adult-dispo",summary:"Pregnancy severe-range BP (SBP ≥160 or DBP ≥110 mmHg): treat within 30-60 minutes with first-line agents, and escalate early. ACOG CO 767.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-exc-dissection",type:"result",module:3,title:"Aortic Dissection",body:`**Suspected aortic dissection** is managed in the [Aortic dissection consult](#/tree/aortic-dissection) and in the ICU.

**Beta-blocker is first-line** for dissection under the 2022 ACC/AHA guideline. [6]

**Lower SBP to ≤120 mm Hg, within 20 minutes.** [10] Control heart rate first with the beta-blocker, then add a vasodilator if needed. [6] The heart-rate goal is set in the dissection consult and the primary guideline [6]; it is not restated here.`,recommendation:"Beta-blocker first-line for suspected dissection. SBP and heart-rate goals come from the aortic dissection consult.",citation:[6],confidence:"recommended",next:"hypertensive-emergency-adult-dispo",summary:"Dissection: beta-blocker first. Numeric goals come from the dissection consult.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-exc-ischemic-stroke",type:"result",module:3,title:"Ischemic Stroke: Stroke-Specific BP Rules",body:`**Ischemic stroke** BP rules are stroke-specific and differ before and after thrombolysis. [Stroke consult](#/tree/stroke)

**Do not apply the general first-hour rule** before the thrombolysis decision. [8]

**Before alteplase:** SBP must be below 185 and DBP below 110 mmHg. [10] [Stroke BP threshold before IVT](#/tree/stroke/node/stroke-ivt-check)

**After alteplase:** keep BP below 180/105 mmHg for 24 hours. [10] [Stroke post-treatment BP](#/tree/stroke/node/stroke-post-treatment)`,recommendation:"Use the stroke consult for BP thresholds: below 185/110 mmHg before thrombolysis and below 180/105 mmHg for 24 hours after. Do not apply the general first-hour rule before the thrombolysis decision.",citation:[8,10],confidence:"recommended",next:"hypertensive-emergency-adult-dispo",summary:"Ischemic stroke: stroke consult governs BP, and the thrombolysis decision comes first.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-exc-ich",type:"result",module:3,title:"Intracerebral Hemorrhage: Target from the ICH Consult",body:`**Spontaneous ICH:** the general first-hour SBP rule does not apply. The SBP target and timing are not written here. See the 2022 AHA/ASA guideline via the ICH consult. [5]

**Evidence for the intensive target is largely post hoc.** [5]

[ICH consult](#/tree/ich)`,recommendation:"Use the ICH consult for the BP target and timing. Do not apply the general MAP rule. Target set by the ICH consult.",citation:[5],confidence:"consider",next:"hypertensive-emergency-adult-dispo",summary:"ICH: general MAP rule does not apply. Target and timing come from the ICH consult.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-exc-pheo",type:"result",module:3,title:"Pheochromocytoma or Catecholamine Crisis • MAOI–Tyramine",body:`[MAOI–tyramine hypertensive crisis • BP treatment and drugs to avoid](#/tree/maoi-tyramine/node/maoi-tyramine-bp) [12, 13, 14]
Phenelzine plus aged cheese or tap beer can trigger a catecholamine surge. Avoid isolated beta blockade. For persistent severe crisis, exclude MI history, angina, other coronary disease and hypersensitivity before phentolamine 5 mg slowly IV under close monitoring. Reassess for hypotension. No automatic repeat. Evaluate thunderclap headache urgently.

**Pheochromocytoma** • **Alpha-blockade first.** Give IV phentolamine before any beta-blocker. [Phentolamine](#/drug/phentolamine/pheochromocytoma)

**Beta-blockade only after adequate alpha-blockade,** to avoid unopposed alpha stimulation. [7]

Oral phenoxybenzamine is the preoperative agent: [Phenoxybenzamine](#/drug/phenoxybenzamine/pheochromocytoma). It is a pre-operative oral agent that takes days to reach full effect, not an acute ED drug. Start low, titrate, and direct it with a specialist. Dosing and the label maximum are in the entry.`,recommendation:"Avoid isolated beta blockade. For a dietary MAOI crisis, check BP trajectory and coronary contraindications before phentolamine. In pheochromocytoma, establish alpha blockade first.",citation:[7,12,13,14],confidence:"recommended",next:"hypertensive-emergency-adult-dispo",summary:"MAOI hypertensive crisis after tyramine or pheochromocytoma? Avoid isolated beta blockade. Check indications and exclusions before phentolamine.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-exc-cocaine",type:"result",module:3,title:"Cocaine or Sympathomimetic Toxicity",body:`**Benzodiazepine first** for agitation or sympathomimetic signs. Dose from the benzodiazepine drug entry. [11]

**Toxicology step:** assess agitation and temperature (hyperthermia), obtain a 12-lead ECG and a troponin, and involve toxicology or the poison center. [11]

**Avoid pure beta-blockers in acute cocaine toxicity:** propranolol, metoprolol, and esmolol. [11]

**Mixed alpha/beta agents (labetalol, carvedilol): evidence conflicts; not first line.** Benzodiazepine comes first; phentolamine (below) is second-line. See the [Labetalol drug entry](#/drug/labetalol/hypertensive emergency). [11]

**Nitroglycerin** is the vasodilator to add after the benzodiazepine. [Nitroglycerin](#/drug/nitroglycerin/hypertensive emergency)

**Phentolamine is second-line** when BP stays above target after the benzodiazepine and nitroglycerin: **5 mg IV bolus, repeat every 10 minutes, cumulative maximum 50 mg per 24 hours** (catecholamine excess including cocaine toxicity). [10] Cautions: reflex tachycardia and hypotension; MI and cerebrovascular spasm or occlusion have followed marked hypotension. The label contraindicates phentolamine in MI, prior MI, coronary insufficiency, angina or other evidence of coronary artery disease: in cocaine chest pain or suspected ischemia, weigh this explicitly and decide with toxicology/cardiology before giving it. [Phentolamine](#/drug/phentolamine/pheochromocytoma)

**Do not apply the general BP plan** to cocaine or sympathomimetic toxicity without toxicology input.

For cocaine chest pain, see the [Chest pain hub](#/tree/chest-pain-hub).`,recommendation:"Benzodiazepine first, then a toxicology step (agitation, temperature, 12-lead ECG, troponin). Avoid pure beta-blockers (propranolol, metoprolol, esmolol) in acute cocaine toxicity. Mixed alpha/beta agents (labetalol, carvedilol): evidence conflicts, not first line. Then a vasodilator (nitroglycerin). Phentolamine second-line, with cautions for reflex tachycardia and hypotension. Toxicology governs.",citation:[10,11],confidence:"consider",next:"hypertensive-emergency-adult-dispo",summary:"Cocaine or sympathomimetic toxicity: benzodiazepine first, toxicology step, no pure beta-blockers; labetalol and carvedilol are not first line (evidence conflicts); phentolamine second-line.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-exc-scape",type:"result",module:3,title:"SCAPE (Sympathetic Crisis Pulmonary Edema)",body:`**SCAPE** is managed on the nitrate-led pathway in [SCAPE nitroglycerin](#/tree/scape-nitroglycerin).

**Bolus and dose details are NOT restated here.** The SCAPE consult cites secondary sources for those numbers. [2]`,recommendation:"Follow the SCAPE pathway. Nitrate dosing is not restated here.",citation:[2],confidence:"consider",next:"hypertensive-emergency-adult-dispo",summary:"SCAPE: nitrate-led pathway in the SCAPE consult; numbers are in the SCAPE consult.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-pitfalls",type:"info",module:3,title:"Pitfalls: Over-Lowering and Wrong Agents",body:`**Over-lowering:** a fast drop can worsen renal, cerebral, and coronary perfusion. The general first-hour rule is on the [first-hour node](#/node/hypertensive-emergency-adult-first-hour). [1,2]

**Sublingual nifedipine:** unpredictable absorption and hypotension. Never give it sublingually. [4]

**Treating an asymptomatic severe BP with IV drugs:** urgency is an oral pathway. [2]

**Hydralazine:** reflex tachycardia, unpredictable hypotension, and it can cause maternal hypotension in pregnancy. Do not use it as the only agent when heart-rate control is needed. [4]

**Labetalol:** contraindicated in reactive airway or obstructive pulmonary disease, and should not be given with second- or third-degree heart block or bradycardia. It may worsen heart failure. [10] In pregnancy it can cause neonatal bradycardia. [4]

**Clevidipine:** contraindicated in soybean or egg allergy, defective lipid metabolism (including acute pancreatitis), and severe aortic stenosis. [10] Confirm against the current label.

**Nitroprusside:** avoid in acute cerebrovascular disease unless other agents are not available. [10] [Nitroprusside](#/drug/nitroprusside/hypertensive emergency)

**Treating the number, not the organ:** if no organ injury is present, this is urgency. [1,2]`,citation:[1,2,4,10],next:"hypertensive-emergency-adult-dispo",summary:"The common errors: over-lowering, sublingual nifedipine, IV therapy for urgency, agent misuse, and nitroprusside in acute cerebrovascular disease.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-dispo",type:"question",module:4,title:"Disposition • Hypertensive Emergency and MAOI Crisis",calculatorLinks:[{kind:"tree",id:"maoi-tyramine",node:"maoi-tyramine-dispo",label:"MAOI crisis • observation or admission"}],body:`**MAOI–tyramine hypertensive crisis** [12, 14, 15]
Isolated dietary reaction without acute organ injury? Observe with serial BP for 4 hours after full symptom resolution per Austin Health. Require stable BP off IV therapy and toxicology review. Admit for recurrence or persistent severe BP. Hospitalize suspected overdose immediately. Acute injury or ongoing IV control requires ICU. Use the MAOI link for dietary disposition. The ICU options below apply to hypertensive emergency.

**Hypertensive emergency is an ICU admission** (2025 AHA/ACC section 6.2, recommendation 1, COR 1). [10] Stability after the first hour does not change the level of care.

**Confirm the branch:** is the patient on IV titration, with an exception, or with acute organ injury? Each of these goes to ICU.

Before you finalize the plan, review [Over-lowering and wrong agents](#/node/hypertensive-emergency-adult-pitfalls).`,citation:[2,4,10,12,14,15],options:[{label:"Ongoing IV titration, arterial line, or exception with organ injury",description:"ICU admission",next:"hypertensive-emergency-adult-dispo-icu",urgency:"critical"},{label:"Stable after the first hour, organ injury treated",description:"ICU admission (stability does not change the level of care)",next:"hypertensive-emergency-adult-dispo-icu",urgency:"critical"}],summary:"Hypertensive emergency requires ICU. For MAOI hypertensive crisis without organ injury, distinguish isolated dietary tyramine from overdose before choosing observation.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-dispo-icu",type:"result",module:4,title:"ICU Admission",body:`**ICU admission with continuous monitoring** for hypertensive emergency (2025 AHA/ACC section 6.2, recommendation 1, COR 1). [10]

Admit to ICU for:
- Acute organ injury, even when BP is stable after the first hour
- Ongoing IV titration of a titratable agent
- Neurologic change, pulmonary edema, or suspected dissection
- Pregnancy with severe-range BP not controlled by first-line agents
- Refractory BP or nitroprusside use

**Arterial monitoring** when a titratable infusion is running. [2,4,10]`,recommendation:"ICU admission with continuous monitoring for hypertensive emergency: acute organ injury, ongoing IV titration, exceptions, or refractory BP.",citation:[2,4,10],confidence:"recommended",summary:"Hypertensive emergency: ICU admission, including organ injury that is stable after the first hour.",safetyLevel:"critical"},{id:"hypertensive-emergency-adult-dispo-admit",type:"result",module:4,title:"Urgency: Admit or Observe",body:`**Urgency only:** severe BP with no acute organ injury, where an oral regimen is not yet safe. Observe or admit to a monitored bed while the oral regimen is established.

**If any acute organ injury is present, this is hypertensive emergency.** Use the ICU admission result instead. [10]

**Monitor:** serial BP, neurologic checks, renal labs, and cardiac markers and ECG trend when indicated. [2]`,recommendation:"Urgency not safe for oral care: observe or admit with serial BP checks. Any organ injury goes to ICU admission.",citation:[2,10],confidence:"recommended",summary:"Urgency only: observe or admit. Any organ injury is hypertensive emergency and goes to ICU."},{id:"hypertensive-emergency-adult-dispo-discharge",type:"result",module:4,title:"Discharge: Urgency Only",body:`**Discharge only for urgency:** no acute organ injury, a reliable oral regimen, and follow-up in a short window.

**Return precautions:** headache, chest pain, shortness of breath, weakness or numbness, confusion, vision loss, or low urine output.

**Do NOT discharge severe BP with any organ injury.** [1,2]`,recommendation:"Discharge on oral therapy only for urgency with no organ injury, reliable follow-up, and clear return precautions.",citation:[1,2],confidence:"recommended",summary:"Discharge is for urgency only, with follow-up and return precautions."}],c=a.length,d=["Recognition","Stabilise","Targeted Treatment","Disposition"],e=[{num:1,text:"Whelton PK, Carey RM, Aronow WS, et al. 2017 ACC/AHA/AAPA/ABC/ACPM/AGS/APhA/ASH/ASPC/NMA/PCNA Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults. Hypertension. 2018;71(6):e13-e115."},{num:2,text:"Whelton PK, Carey RM, Aronow WS, et al. 2017 ACC/AHA/AAPA/ABC/ACPM/AGS/APhA/ASH/ASPC/NMA/PCNA Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults. Hypertension. 2018;71(6):e13-e115. doi:10.1161/HYP.0000000000000065."},{num:3,text:"Rhoney DH, Peacock WF. Intravenous therapy for hypertensive emergencies, part 1. Am J Health Syst Pharm. 2009;66(12). PMID 19635770."},{num:4,text:"American College of Obstetricians and Gynecologists. Committee Opinion No. 767: Emergent Therapy for Acute-Onset, Severe Hypertension During Pregnancy and the Postpartum Period. Obstet Gynecol. 2019;133(2):e174-e180. doi:10.1097/AOG.0000000000003075."},{num:5,text:"Greenberg SM, et al. 2022 AHA/ASA Guideline for the Management of Patients With Spontaneous Intracerebral Hemorrhage. Stroke. 2022;53:e282-e361. doi:10.1161/STR.0000000000000407."},{num:6,text:"Isselbacher EM, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24). doi:10.1161/CIR.0000000000001106."},{num:7,text:"Lenders JWM, et al. Pheochromocytoma and Paraganglioma: Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2014;99(6):1915-1942. doi:10.1210/jc.2014-1498."},{num:8,text:"Prabhakaran S, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2026;57:e316-e436. doi:10.1161/STR.0000000000000513."},{num:9,text:"Varon J. Treatment of acute severe hypertension: current and newer agents. Drugs. 2008. PMID 18257607."},{num:10,text:"2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation and Management of High Blood Pressure in Adults. Circulation. 2025. Section 6.2, Hypertensive Emergencies and Severe Hypertension in Nonpregnant and Nonstroke Patients, with Tables 26 and 27; Section 5.3.9.2, Acute Ischemic Stroke. doi:10.1161/CIR.0000000000001356."},{num:11,text:"McCord J, Jneid H, Hollander JE, de Lemos JA, Cercek B, Hsue P, et al. Management of cocaine-associated chest pain and myocardial infarction: a scientific statement from the American Heart Association Acute Cardiac Care Committee of the Council on Clinical Cardiology. Circulation. 2008;117(14):1897-1907. doi:10.1161/CIRCULATIONAHA.107.188950. PMID 18347214."},{num:12,text:"Pfizer · Nardil prescribing information https://labeling.pfizer.com/ShowLabeling.aspx?id=638"},{num:13,text:"DailyMed · Phentolamine contraindications https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e146c7ee-d2fa-433c-8768-0945e4ff0990"},{num:14,text:"StatPearls · MAOI toxicity https://www.ncbi.nlm.nih.gov/books/NBK459386/"},{num:15,text:"Austin Health, Australia · MAOI disposition (2025) https://www.austin.org.au/Assets/Files/MAOI_jan2025.pdf"}];export{c as HTNE_NODE_COUNT,a as HTNE_NODES,d as HTNE_MODULE_LABELS,b as HTNE_CRITICAL_ACTIONS,e as HTNE_CITATIONS};
