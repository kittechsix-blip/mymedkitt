import"./shared-qab3xfew.js";var t=[{text:"Benzodiazepine first for stimulant agitation and seizures",nodeId:"stm-sedation"},{text:"Core temperature 40 °C or higher: ice water immersion now",nodeId:"stm-cooling"},{text:"Wide QRS after cocaine: sodium bicarbonate",nodeId:"stm-wide-qrs"},{text:"Do not restrain without sedating",nodeId:"stm-sedation"}],e=[{id:"stm-start",type:"info",module:1,title:"Stimulant Toxicity",body:`[Stimulant Toxicity Steps Summary](#/info/stimulant-toxicity-steps)

**First minutes**

• Core temperature, glucose, pulse oximetry, cardiac monitor, 12-lead ECG
• Fast heart rate, high blood pressure, sweating, agitation or seizure fit a sympathomimetic picture [1]
• Look for trauma and for hidden packets
• Violent or cannot be safely examined: [Severe Agitation](#/tree/excited-delirium)
• Swallowed or concealed packets: [Drug Packers](#/tree/drug-packer-stuffer)

**Do not miss** heat above 40 °C, wide QRS, heart ischemia and low sodium. [1][4]`,citation:[1,4],next:"stm-triage",summary:"Temperature, glucose and ECG first; sedate and cool early",safetyLevel:"critical"},{id:"stm-triage",type:"question",module:1,title:"What is the most dangerous problem now?",body:"Treat in this order. Come back for the next problem.",citation:[1],options:[{label:"Core temperature 40 °C or higher",next:"stm-cooling",urgency:"critical"},{label:"Wide QRS or ventricular rhythm",next:"stm-wide-qrs",urgency:"critical"},{label:"Dangerous agitation or seizure",next:"stm-sedation",urgency:"critical"},{label:"Chest pain",next:"stm-chest-pain",urgency:"urgent"},{label:"Confusion or seizure after MDMA",next:"stm-sodium",urgency:"urgent"},{label:"Severe hypertension",next:"stm-htn",urgency:"urgent"},{label:"Fast and restless, none of the above",next:"stm-sedation"}],summary:"Heat and wide QRS kill fastest"},{id:"stm-sedation",type:"info",module:2,title:"Sedate",body:`**Start with a benzodiazepine.** It calms agitation, relaxes muscle and treats seizures. [1]

• [Midazolam](#/drug/midazolam/agitation) when there is no IV
• [Lorazepam](#/drug/lorazepam/agitation) or [Diazepam](#/drug/diazepam/agitation) by IV
• Repeat until calm, with airway and capnography monitoring

**If still agitated**

• An antipsychotic such as [Droperidol](#/drug/droperidol/agitation) is an option. In cocaine or methamphetamine agitation it sedated faster than lorazepam in one trial. [1] Check the QT and do not use it alone when the patient is very hot
• Full plan for violent agitation: [Severe Agitation](#/tree/excited-delirium/node/exdel-stimulant)

**Physical restraint** is only a bridge. Restraint without sedation is associated with death. [1]

Prepare to control the airway if sedation fails or heat keeps rising.`,citation:[1],next:"stm-workup",summary:"Benzodiazepine first; never restrain without sedating",safetyLevel:"critical"},{id:"stm-cooling",type:"info",module:2,title:"Cool Now",body:`**Core temperature 40 °C or higher is an emergency.** [1]

| Method | Water temperature | Use when |
|---|---|---|
| Ice water immersion | 1-5 °C | First choice |
| Tepid water immersion | 8-17 °C | No ice water |
| Tarp with ice water | Iced | Immersion not feasible |

• Cool faster than 0.15 °C per minute; slower cooling is associated with more deaths [1]
• Evaporative or immersion cooling beats cooling blankets, cold packs and endovascular devices [1]
• Stop near 38.6 °C to avoid overshoot [1]
• Continuous core temperature probe
• Sedate to stop heat from muscle activity: [Sedate](#/node/stm-sedation) [1]

Dantrolene: evidence is mixed, including for MDMA. [1]`,citation:[1],next:"stm-workup",summary:"Ice water immersion, fast, and stop near 38.6 °C",safetyLevel:"critical"},{id:"stm-wide-qrs",type:"info",module:2,title:"Wide QRS or Ventricular Rhythm",body:`**Cocaine blocks cardiac sodium channels** and can prolong QRS and QT. [1]

**Sodium bicarbonate** [1]

• Adult: 50-150 mEq IV push, repeat as needed
• Child: 1-3 mEq/kg, not above the adult dose
• Infusion: 150 mEq/L solution at 1-3 mL/kg per hour
• Watch sodium, pH and potassium
• [Sodium bicarbonate](#/drug/sodium-bicarbonate/cocaine)

**Ventricular arrhythmia:** [Lidocaine](#/drug/lidocaine) is reasonable; evidence is limited. [1]

**Cardiac arrest or refractory shock:** standard resuscitation and call for ECMO early. [1]`,citation:[1],next:"stm-workup",summary:"Give sodium bicarbonate for wide QRS after cocaine",safetyLevel:"critical"},{id:"stm-chest-pain",type:"info",module:2,title:"Cocaine Chest Pain",body:`**Treat as possible acute coronary syndrome.** Cocaine causes spasm and accelerates coronary disease. [1]

• Serial ECG and troponin
• Benzodiazepine or nitroglycerin: pain relief was similar, and giving both added nothing in a trial of 40 patients [2]
• [Diazepam](#/drug/diazepam/agitation), [Nitroglycerin](#/drug/nitroglycerin/ACS)
• Refractory spasm: vasodilators such as [Phentolamine](#/drug/phentolamine/pheochromocytoma), nitrates or verapamil [1]

**Beta-blockers:** evidence does not support them in acute cocaine toxicity, and harm has been reported. [1]

**STEMI or ongoing ischemia:** activate the cardiac catheterization team as for any patient. [Chest Pain](#/tree/chest-pain-hub)`,citation:[1,2],next:"stm-workup",summary:"Serial ECG and troponin; benzodiazepine or nitroglycerin; no acute beta-blocker",safetyLevel:"warning"},{id:"stm-htn",type:"info",module:2,title:"Severe Hypertension and Tachycardia",body:`**Sedate first.** Pressure often falls with the agitation.

Persisting, with organ injury (chest pain, stroke signs, aortic pain, kidney injury):

• Vasodilators: nitrates, a calcium channel blocker or [Phentolamine](#/drug/phentolamine/pheochromocytoma) [1]
• [Nicardipine](#/drug/nicardipine/hypertensive)

Do not use a beta-blocker to treat the pressure in acute cocaine toxicity. [1]

Severe headache, focal deficit or tearing chest or back pain: image for stroke or aortic dissection.`,citation:[1],next:"stm-workup",summary:"Sedate, then vasodilate; no beta-blocker in acute cocaine toxicity",safetyLevel:"warning"},{id:"stm-sodium",type:"info",module:2,title:"MDMA and Low Sodium",body:`**Check the sodium before giving large fluid volumes.**

Among MDMA poison center cases with a sodium level, 38.8% were below 130 mmol/L. Women had higher odds of low sodium and of coma with it. [4]

• Seizure or coma with low sodium: hypertonic saline; dosing and correction limits are in [Sodium](#/tree/sodium)
• Restrict free water
• Hot, rigid or clonus: [Serotonin Syndrome](#/tree/serotonin-syndrome)`,citation:[4],next:"stm-workup",summary:"Confusion after MDMA needs a sodium level now",safetyLevel:"warning"},{id:"stm-workup",type:"info",module:3,title:"Look for Injury",body:`**For everyone sick enough to treat**

• ECG, repeated if the QRS or QT is long
• Basic metabolic panel, glucose
• CK and urinalysis: [Rhabdomyolysis](#/tree/rhabdomyolysis)
• Pregnancy test

**If indicated**

• Troponin for chest pain or ECG change
• Liver tests, coagulation and lactate for high temperature
• Head CT for focal deficit, persisting coma or new seizure
• Acetaminophen and salicylate levels for intentional overdose

Stimulant injury includes seizures, rhabdomyolysis, acidosis and stress cardiomyopathy. [1]

A positive urine screen does not explain fever or altered mental status by itself.`,citation:[1],next:"stm-dispo",summary:"ECG, chemistries, CK; then look for what the drug damaged"},{id:"stm-dispo",type:"question",module:4,title:"Where does this patient go?",body:"Reassess once sedation has worn off.",citation:[1,3],options:[{label:"Hyperthermia, wide QRS, shock, seizure or organ injury",next:"stm-icu",urgency:"critical"},{label:"Cocaine chest pain without ischemia so far",next:"stm-obs",urgency:"urgent"},{label:"Psychosis or suicidal thoughts persist when sober",next:"stm-psych",urgency:"urgent"},{label:"Back to baseline, tests reassuring",next:"stm-home"}],summary:"Admit for organ injury; observe chest pain; discharge only at baseline"},{id:"stm-icu",type:"result",module:4,title:"Admit: ICU or Monitored Bed",body:`• Continuous cardiac monitoring and core temperature
• Repeat CK, creatinine, potassium, liver tests and coagulation
• Call poison control: 1-800-222-1222`,recommendation:"Admit to the ICU for hyperthermia, wide QRS, arrhythmia, shock, repeated seizure or organ injury.",citation:[1],confidence:"recommended",safetyLevel:"critical"},{id:"stm-obs",type:"result",module:4,title:"Observation for Cocaine Chest Pain",body:`**Observe 9 to 12 hours** with serial troponin and ECG. [3]

**Discharge after that window** only if all hold [3]

• Low to intermediate risk
• Normal troponin
• No new ischemic ECG change
• No arrhythmia, infarction or recurrent symptoms

In that study of 302 patients there were no cardiovascular deaths at 30 days. The infarctions were all in people who kept using cocaine. [3] The study used troponin I, not high-sensitivity assays.

Offer addiction treatment and counsel stopping cocaine.`,recommendation:"Observe 9 to 12 hours; discharge only with normal troponin, no new ischemic ECG change and no complication.",citation:[3],confidence:"recommended",safetyLevel:"warning"},{id:"stm-psych",type:"result",module:4,title:"Psychosis That Outlasts the Drug",body:`• Recheck temperature, glucose, sodium and neuro exam first
• Consider head injury, infection, withdrawal and a primary psychiatric illness
• Ask about suicide and violence
• Offer addiction treatment
• Behavior workup: [Behavior Change](#/tree/behavior-change-hub)`,recommendation:"Psychiatry evaluation once medically clear. Keep safe until seen.",citation:[1],confidence:"consider"},{id:"stm-home",type:"result",module:4,title:"Discharge",body:`**Before discharge**

• Normal mental status, walking, eating and drinking
• Temperature, heart rate and blood pressure settled
• ECG, sodium and CK reassuring
• Sedative effect worn off, safe ride
• Addiction referral and naloxone, since the supply may contain fentanyl

**Return now** for chest pain, fainting, confusion, seizure, dark urine or severe headache.`,recommendation:"Discharge when back to baseline with addiction follow-up and naloxone.",citation:[1],confidence:"consider"}],n=e.length,i=["Danger","Treat","Workup","Disposition"],o=[{num:1,text:"Cao D, Arens AM, Chow SL, et al. Part 10: Adult and Pediatric Special Circumstances of Resuscitation: 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care (Toxicology: Cocaine; Sympathomimetics; Hyperthermia; Table 4). Circulation. 2025. https://doi.org/10.1161/CIR.0000000000001380"},{num:2,text:"Baumann BM, Perrone J, Hornig SE, Shofer FS, Hollander JE. Randomized, double-blind, placebo-controlled trial of diazepam, nitroglycerin, or both for treatment of patients with potential cocaine-associated acute coronary syndromes. Acad Emerg Med. 2000;7(8):878-885. https://pubmed.ncbi.nlm.nih.gov/10958127/"},{num:3,text:"Weber JE, Shofer FS, Larkin GL, Kalaria AS, Hollander JE. Validation of a brief observation period for patients with cocaine-associated chest pain. N Engl J Med. 2003;348(6):510-517. https://pubmed.ncbi.nlm.nih.gov/12571258/"},{num:4,text:"Rosenson J, Smollin C, Sporer KA, Blanc P, Olson KR. Patterns of ecstasy-associated hyponatremia in California. Ann Emerg Med. 2007;49(2):164-171. https://pubmed.ncbi.nlm.nih.gov/17084942/"}];export{n as STIMULANT_TOXICITY_NODE_COUNT,e as STIMULANT_TOXICITY_NODES,i as STIMULANT_TOXICITY_MODULE_LABELS,t as STIMULANT_TOXICITY_CRITICAL_ACTIONS,o as STIMULANT_TOXICITY_CITATIONS};
