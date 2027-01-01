import"./shared-bhdkw3cb.js";var t=[{text:"Unstable and slow: drugs and pacer pads now",nodeId:"hb-drugs"},{text:"Mobitz II, high-grade and complete block need cardiology and usually a pacemaker",nodeId:"hb-high"},{text:"Look for a reversible cause before a permanent pacemaker",nodeId:"hb-reversible"},{text:"No atropine for sinus bradycardia after heart transplant",nodeId:"hb-special"}],e=[{id:"hb-start",type:"question",module:1,title:"Is the slow rhythm causing harm?",body:`[Heart Block & Slow Sinus Rhythm Steps Summary](#/info/heart-block-steps)

**First minutes**

• Cardiac monitor, blood pressure, pulse oximetry, IV access and a 12-lead ECG [1]
• Put pacer pads on anyone with symptoms or a high-grade rhythm
• Potassium, glucose and a medication list early [1]
• No pulse: [Bradycardic Arrest](#/tree/bradycardic-arrest)
• Cause of the slow pulse unclear: [Bradycardia Hub](#/tree/bradycardia-hub)

**Harm from the rate** means low blood pressure, poor perfusion, confusion, fainting, ischemic chest pain or heart failure.`,citation:[1],options:[{label:"Yes: unstable or symptoms from the slow rate",next:"hb-drugs",urgency:"critical"},{label:"No: stable, read the ECG",next:"hb-ecg"}],summary:"Unstable from the rate: treat now. Stable: read the ECG first.",safetyLevel:"critical"},{id:"hb-drugs",type:"info",module:1,title:"Drugs and Pacing",body:`**Start with atropine** for symptomatic sinus bradycardia, or for second or third degree block thought to be at the AV node. [1]

• [Atropine](#/drug/atropine/bradycardia)

**Infusion if atropine is not enough** [1]

• [Epinephrine](#/drug/epinephrine/bradycardia)
• [Dopamine](#/drug/dopamine/bradycardia)
• [Isoproterenol](#/drug/isoproterenol/bradycardia)

Use these beta-agonists when coronary ischemia is unlikely. [1]

**Pacing** [1]

• Persistent instability despite drugs: temporary transvenous pacing
• Transcutaneous pacing may be used as a bridge to a transvenous or permanent pacemaker
• Do not pace a patient with minimal symptoms and stable hemodynamics
• [Pacing settings](#/calculator/pm-tcp-settings), [transcutaneous pacing](#/tree/pacemaker/node/pm-tcp), [transvenous pacing](#/tree/pacemaker/node/pm-tvp)

**Special causes change the drug**

• High potassium: atropine and pacing may fail. Treat the potassium. [2] [Potassium](#/tree/potassium)
• Inferior MI with second or third degree block: [aminophylline](#/node/hb-special) may be considered [1]
• Overdose: [Beta-Blocker](#/tree/beta-blocker-od), [Calcium Channel Blocker](#/tree/ccb-od), [Digoxin](#/tree/digoxin-toxicity)
• Beta blocker or diltiazem or verapamil with kidney injury and high potassium: [BRASH](#/tree/brash-syndrome)`,citation:[1,2],next:"hb-ecg",summary:"Atropine, then an infusion, then pacing; fix potassium and drug causes",safetyLevel:"critical"},{id:"hb-ecg",type:"question",module:2,title:"Which rhythm is it?",body:`Find the P waves and compare them with the QRS complexes. [1]

| Rhythm | What you see |
|---|---|
| Sinus bradycardia | Sinus rate under 50 |
| Sinus pause | No atrial beat for more than 3 seconds |
| First degree | PR over 200 ms, every P conducts |
| Mobitz I | PR changes around a single dropped beat |
| Mobitz II | PR constant around a single dropped beat |
| 2:1 block | Every other P conducts |
| High grade | 2 or more P waves in a row do not conduct |
| Complete | No P wave conducts |`,citation:[1],options:[{label:"Sinus bradycardia or pauses",next:"hb-sinus"},{label:"First degree or Mobitz I",next:"hb-nodal"},{label:"2:1 block",next:"hb-two-one",urgency:"urgent"},{label:"Mobitz II, high grade or complete",next:"hb-high",urgency:"critical"},{label:"Slow atrial fibrillation",next:"hb-af",urgency:"urgent"}],summary:"Look at the PR interval and count the P waves that do not conduct"},{id:"hb-sinus",type:"info",module:2,title:"Sinus Bradycardia and Pauses",body:`**Tie the symptoms to the rhythm.** No minimum heart rate or pause length by itself calls for a pacemaker. [1]

• Bradycardia during sleep or from high vagal tone, without symptoms, does not need pacing [1]
• Night-time bradycardia: ask about sleep apnea [1]
• Symptoms plus sinus node disease, with no reversible cause: permanent pacing is indicated [1]
• Alternating fast atrial rhythm and slow rhythm (tachy-brady): cardiology [1]
• Symptoms unclear: ambulatory monitoring`,citation:[1],next:"hb-reversible",summary:"Pace for symptoms from sinus node disease, not for a number"},{id:"hb-nodal",type:"info",module:2,title:"First Degree and Mobitz I",body:`**Usually block at the AV node**, especially Mobitz I with a narrow QRS, or a PR over 0.30 seconds with a narrow QRS. [1]

• No symptoms: no pacemaker [1]
• Symptoms that do not match the block: no pacemaker; monitor and look for another cause [1]
• Symptoms clearly from the block: cardiology; permanent pacing is reasonable [1]
• Exertional symptoms: exercise test as an outpatient [1]
• With a neuromuscular disease, sarcoidosis or lamin mutation, progression is the worry: cardiology [1]`,citation:[1],next:"hb-reversible",summary:"Without symptoms, no pacemaker; check for drugs, ischemia and Lyme"},{id:"hb-two-one",type:"info",module:2,title:"2:1 Block",body:`**2:1 block can be at the AV node or below it.** It cannot be called Mobitz I or II from the dropped beats alone. [1]

• Look at a long strip and old ECGs for two PR intervals in a row
• A narrow QRS with Mobitz I on other strips points to the AV node
• A wide QRS or bundle branch block raises concern for disease below the node: treat as [high grade](#/node/hb-high)
• Cardiology decides the level; exercise testing or an electrophysiology study may be used [1]
• At the AV node and no symptoms: no pacemaker [1]`,citation:[1],next:"hb-reversible",summary:"Find the level of block; a wide QRS is the worrying sign",safetyLevel:"warning"},{id:"hb-high",type:"info",module:2,title:"Mobitz II, High Grade or Complete Block",body:`**Pacer pads on, monitored bed and cardiology now.**

• Acquired Mobitz II, high-grade or complete block that is not from a reversible or vagal cause needs a permanent pacemaker, with or without symptoms [1]
• Get a transthoracic echocardiogram [1]
• Atropine is aimed at block in the AV node; do not count on it for block below the node [1]
• Symptoms or instability: [Drugs and pacing](#/node/hb-drugs)
• Fever, new murmur or a prosthetic valve: think of [endocarditis](#/tree/infectious-endocarditis) with abscess; transesophageal echocardiogram and cardiac surgery [1]`,citation:[1],next:"hb-reversible",summary:"Pads, monitor, cardiology; pacemaker unless the cause is reversible",safetyLevel:"critical"},{id:"hb-af",type:"info",module:2,title:"Slow Atrial Fibrillation",body:`**A slow or regular ventricular response in atrial fibrillation means AV conduction disease, drugs or a metabolic cause.**

• Check rate-slowing drugs, digoxin level, potassium and thyroid [1]
• Permanent atrial fibrillation with symptomatic bradycardia: permanent pacing is recommended once reversible causes are excluded [1]
• Digoxin: [Digoxin Toxicity](#/tree/digoxin-toxicity)
• Unstable: [Drugs and pacing](#/node/hb-drugs)`,citation:[1],next:"hb-reversible",summary:"Check drugs, digoxin, potassium and thyroid before a pacemaker",safetyLevel:"warning"},{id:"hb-reversible",type:"info",module:3,title:"Find a Reversible Cause",body:`**Treat the cause first, pacing temporarily if needed, before deciding on a permanent pacemaker.** [1]

| Cause | What to do |
|---|---|
| Drugs | Beta blockers (eye drops too), diltiazem, verapamil, digoxin, antiarrhythmics, clonidine, lithium, donepezil |
| Potassium and pH | Potassium, venous gas |
| Ischemia | Serial ECG and troponin; inferior MI is the classic one |
| Lyme disease | Exposure history and serology |
| Thyroid, temperature, oxygen | TSH, core temperature, pulse oximetry |
| Valve infection | Blood cultures and echocardiogram if febrile |
| Infiltrative | Sarcoidosis or amyloidosis: cardiology |

• Block that fully resolves with treatment of a one-time cause does not need a pacemaker [1]
• Block that stays despite treatment does [1]
• On a necessary long-term beta blocker or antiarrhythmic, pacing without waiting for washout can be reasonable [1]

Links: [STEMI](#/tree/stemi), [Hypothermia](#/tree/hypothermia), [Thyroid](#/tree/thyroid), [Lyme Disease](#/tree/lyme-disease)`,citation:[1],next:"hb-special",summary:"Drugs, potassium, ischemia, Lyme and valve infection come first"},{id:"hb-special",type:"info",module:3,title:"Special Situations",body:`**Lyme carditis** [3]

• Admit with continuous ECG monitoring for a PR of 300 ms or more, other arrhythmia, or myopericarditis
• Symptomatic bradycardia that drugs do not fix: temporary pacing, not a permanent pacemaker
• Antibiotics: [Lyme carditis](#/tree/lyme-disease/node/lyme-carditis-recognize)

**After valve replacement or cardiac surgery** [1]

• New block with symptoms or instability that does not resolve: permanent pacemaker before discharge
• New bundle branch block after transcatheter aortic valve replacement: watch closely for bradycardia

**Heart transplant** [1]

• Do not give atropine for sinus bradycardia without evidence of reinnervation
• Aminophylline or theophylline is reasonable

**Acute spinal cord injury** [1]

• Aminophylline or theophylline is reasonable for symptomatic sinus node dysfunction

**Acute inferior MI with second or third degree block** [1]

• Aminophylline 250 mg IV bolus may be considered`,citation:[1,3],next:"hb-dispo",summary:"Lyme, recent valve procedure, transplant and spinal injury change care"},{id:"hb-dispo",type:"question",module:4,title:"Where does this patient go?",body:"Decide after the cause search and a period on the monitor.",citation:[1,3],options:[{label:"Unstable, needs infusion or temporary pacing",next:"hb-icu",urgency:"critical"},{label:"Mobitz II, 2:1, high grade, complete, slow atrial fibrillation with symptoms, any symptoms, or Lyme PR 300 ms or more",next:"hb-admit",urgency:"urgent"},{label:"Stable: sinus bradycardia, first degree or Mobitz I, no dangerous cause",next:"hb-home"}],summary:"High-grade rhythms stay; stable nodal rhythms without a dangerous cause go home"},{id:"hb-icu",type:"result",module:4,title:"Admit to ICU or Cardiac Unit",body:`• Continuous monitoring with pacer pads on
• Cardiology now for transvenous or permanent pacing [1]
• Recheck potassium and keep treating the cause
• [Drugs and pacing](#/node/hb-drugs)`,recommendation:"Admit to intensive care for instability, a rate-supporting infusion or temporary pacing.",citation:[1],confidence:"recommended",safetyLevel:"critical"},{id:"hb-admit",type:"result",module:4,title:"Monitored Admission and Cardiology",body:`• Continuous ECG monitoring
• Transthoracic echocardiogram for Mobitz II, high-grade or complete block [1]
• Hold rate-slowing drugs
• Permanent pacemaker decision after reversible causes are treated [1]`,recommendation:"Admit to a monitored bed with cardiology for Mobitz II, 2:1, high-grade or complete block, slow atrial fibrillation with symptoms, symptomatic bradycardia or Lyme carditis needing monitoring.",citation:[1,3],confidence:"recommended",safetyLevel:"warning"},{id:"hb-home",type:"result",module:4,title:"Discharge With Follow-up",body:`**Before discharge**

• No symptoms from the rate, stable blood pressure, walking normally
• No Mobitz II, 2:1, high-grade or complete block on the monitor
• No slow atrial fibrillation with symptoms
• Potassium, drugs and ischemia addressed
• A medication plan agreed with the prescriber

Routine cardiac imaging is not needed for sinus bradycardia or first degree block without symptoms or signs of heart disease. [1]

**Follow-up:** primary care or cardiology; ambulatory monitor if symptoms are unexplained. [1]

**Return now** for fainting, chest pain, breathlessness, confusion or new weakness.`,recommendation:"Discharge the stable patient with sinus bradycardia, first degree block or Mobitz I and no dangerous cause, with follow-up and return precautions.",citation:[1],confidence:"consider"}],a=e.length,o=["Act Now","Read the ECG","Cause","Disposition"],n=[{num:1,text:"Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay: Executive Summary. Circulation. 2019;140:e333-e381. https://doi.org/10.1161/CIR.0000000000000627"},{num:2,text:"UK Kidney Association. Clinical Practice Guidelines: Treatment of Acute Hyperkalaemia in Adults. Updated July 2026. https://www.ukkidney.org/sites/default/files/documents/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20UPDATED%20JULY%202026_0.pdf"},{num:3,text:"Lantos PM, Rumbaugh J, Bockenstedt LK, et al. Clinical Practice Guidelines by IDSA, AAN and ACR: 2020 Guidelines for the Prevention, Diagnosis and Treatment of Lyme Disease. Clin Infect Dis. 2021;72(1):e1-e48. https://www.idsociety.org/practice-guideline/lyme-disease/"}];export{a as HEART_BLOCK_NODE_COUNT,e as HEART_BLOCK_NODES,o as HEART_BLOCK_MODULE_LABELS,t as HEART_BLOCK_CRITICAL_ACTIONS,n as HEART_BLOCK_CITATIONS};
