import"./shared-qab3xfew.js";var a=[{id:"alcohol-intoxication-start",type:"info",module:1,title:"Alcohol Intoxication: Immediate Checks",body:`Airway protection and maintenance of breathing come first.

1. Assess the airway and breathing.
2. Check pulse, respiratory rate, blood pressure, temperature and oxygen saturation.
3. Measure blood glucose.

[Airway and intubation decision](#/tree/alcohol-intoxication/node/alcohol-intoxication-airway) | [Low glucose](#/tree/alcohol-intoxication/node/alcohol-intoxication-hypoglycemia)`,citation:[1],safetyLevel:"critical",next:"alcohol-intoxication-red-flags"},{id:"alcohol-intoxication-red-flags",type:"info",module:1,title:"Red Flags for Critical Illness",body:`In a large ED cohort presenting for acute alcohol intoxication, 325 encounters (1%) used critical care resources. These findings were associated with critical illness:

| Finding | Adjusted odds ratio |
|---|---|
| Hypoglycemia | 9.2 |
| Fever | 7.6 |
| Hypothermia | 4.2 |
| Hypotension | 3.8 |
| Hypoxia | 3.8 |
| Parenteral sedation | 2.4 |
| Tachycardia | 1.8 |`,citation:[7],safetyLevel:"warning",next:"alcohol-intoxication-level"},{id:"alcohol-intoxication-level",type:"info",module:1,title:"Blood Alcohol Level and Its Limits",body:`In drinkers without tolerance:

| Blood alcohol (mg/dL) | Effect |
|---|---|
| 150–250 | Clinically apparent intoxication |
| 350 | Stupor and coma |
| Above 450 | Can be fatal |

In ED patients, clinical features of intoxication correlated poorly with the ethanol level.`,citation:[1,12],next:"alcohol-intoxication-mimics"},{id:"alcohol-intoxication-mimics",type:"info",module:2,title:"Mimics and Altered Mental Status",body:`**Metabolic causes**
• Hypoglycemia
• Electrolyte imbalance
• Hyperosmolar state

**Encephalopathy and other substances**
• Encephalopathies
• Methanol
• Lithium
• Barbiturates
• Benzodiazepines
• Isoniazid

**Critical diagnoses found in patients who presented as intoxicated**

| Diagnosis | Per 1,000 ED encounters |
|---|---|
| Acute hypoxic respiratory failure | 3.1 |
| Alcohol withdrawal | 1.7 |
| Sepsis or infection | 1.1 |
| Intracranial hemorrhage | 1.0 |

[Altered mental status](#/tree/altered-mental-status-hub)`,citation:[1,7],next:"alcohol-intoxication-opioid"},{id:"alcohol-intoxication-opioid",type:"question",module:2,title:"Is Opioid Co-Ingestion Suspected?",body:"Consider other substances alongside alcohol.",citation:[1],options:[{label:"Opioid intoxication suspected",next:"alcohol-intoxication-naloxone",urgency:"urgent"},{label:"Opioid intoxication not suspected",next:"alcohol-intoxication-head"}]},{id:"alcohol-intoxication-naloxone",type:"info",module:2,title:"Opioid Co-Ingestion: Naloxone",body:`Support breathing first. Give [naloxone](#/drug/naloxone/opioid) if breathing is depressed and opioids are possible.

Dosing, cardiac arrest, the intubated patient and observation: [Opioid toxicity](#/tree/opioid-toxicity)`,citation:[1],safetyLevel:"warning",next:"alcohol-intoxication-head"},{id:"alcohol-intoxication-head",type:"info",module:3,title:"Occult Head Injury",body:`An unresponsive intoxicated patient may have an occult head injury. Consider head CT to detect intracranial pathology when the sensorium is altered.

[Head trauma](#/tree/head-trauma)

| Population | Head CT finding |
|---|---|
| Intoxicated blunt trauma patients selected for CT | Intracranial injury in 231 of 3,356 (6.9%) |
| Frequent ED users with alcohol use disorders | 3% of scans positive for acute intracranial hemorrhage |`,citation:[1,13,14],safetyLevel:"warning",next:"alcohol-intoxication-cspine"},{id:"alcohol-intoxication-cspine",type:"info",module:3,title:"Cervical Spine in the Intoxicated Patient",body:`When the cervical spine needs evaluation, CT-based clearance in intoxicated patients appears safe and may avoid unnecessary prolonged immobilization.

[Cervical spine injuries](#/tree/cervical-spine)`,citation:[15],next:"alcohol-intoxication-airway"},{id:"alcohol-intoxication-airway",type:"question",module:4,title:"Airway Protection and Intubation Decision",body:`Respiratory depression from alcohol can be fatal. Base the intubation decision on aspiration risk factors. Absent protective reflexes are associated with a significantly higher risk of aspiration.

A low GCS alone does not mandate intubation: among alcohol-intoxicated patients with GCS < 9 and no traumatic brain injury, 110 (75.9%) had no secured airway. Use special caution with trauma, other intoxications or other diseases.

In a randomized trial of comatose patients with suspected acute poisoning, withholding intubation gave a clinical benefit on the primary end point (win ratio 1.85).`,citation:[1,8,9,10],safetyLevel:"critical",options:[{label:"Breathing inadequate, reflexes absent or other aspiration risk",next:"alcohol-intoxication-airway-risk",urgency:"critical"},{label:"Breathing adequate and no aspiration risk factor found",next:"alcohol-intoxication-supportive"}]},{id:"alcohol-intoxication-airway-risk",type:"info",module:4,title:"Airway at Risk",body:`Protect the airway and maintain breathing first. Decide on intubation from the aspiration risk factors, not from the GCS alone.

Severely intoxicated patients should be admitted to a step-down unit or the ICU.`,citation:[1,8,9],safetyLevel:"critical",next:"alcohol-intoxication-supportive"},{id:"alcohol-intoxication-supportive",type:"info",module:4,title:"Supportive Care and IV Fluids",body:`• Measure blood glucose, plasma electrolytes and blood gases, and repeat them as often as possible.
• Give IV fluids to counter dehydration and maintain urine output.
• In uncomplicated intoxication, adding IV normal saline to observation does not shorten ED length of stay.`,citation:[1,11],next:"alcohol-intoxication-agitation"},{id:"alcohol-intoxication-agitation",type:"question",module:5,title:"Agitation or Violence?",body:"Start with a concerned, non-threatening approach.",citation:[1],options:[{label:"Agitation or violence needing medication",next:"alcohol-intoxication-sedation",urgency:"urgent"},{label:"No medication needed for agitation",next:"alcohol-intoxication-hypoglycemia"}]},{id:"alcohol-intoxication-sedation",type:"info",module:5,title:"Agitation and Sedation Doses",body:`Use sedatives judiciously to avoid over-sedation. Parenteral sedation was associated with critical illness in patients presenting for alcohol intoxication.

| Option | Dose |
|---|---|
| [Droperidol](#/drug/droperidol/agitation) IM | 5 mg (median dose studied) |
| [Olanzapine](#/drug/olanzapine/agitation) IM | 10 mg (median dose studied) |

IM droperidol and olanzapine did not differ in time to adequate sedation. In that ED study, 1,086 patients (86%) were agitated because of alcohol intoxication.

[Acute agitation](#/tree/acute-agitation)`,citation:[1,7,16],safetyLevel:"warning",next:"alcohol-intoxication-hypoglycemia"},{id:"alcohol-intoxication-hypoglycemia",type:"info",module:6,title:"Hypoglycemia: Detect and Treat",body:`Measure blood glucose and repeat it as often as possible.

**Low glucose**
• [Dextrose](#/drug/dextrose/hypoglycemia) 10%: 5 g (50 mL) IV aliquots, to a maximum of 25 g. This regimen was tested in unresponsive adults out of hospital. The dextrose card lists D50W 50 mL (25 g) for adults and D10W 5 mL/kg for children.
• Where practical, give [thiamine](#/drug/thiamine/Wernicke) before any carbohydrate load, but do not hold dextrose to wait for it.

**Children**
Much smaller amounts cause intoxication in children and young adolescents, with a higher risk of death. [1] Check glucose early and dose dextrose by weight.

[Hypoglycemia](#/tree/hypoglycemia)`,citation:[1,2,17],safetyLevel:"critical",next:"alcohol-intoxication-wernicke"},{id:"alcohol-intoxication-wernicke",type:"question",module:6,title:"Is Wernicke Encephalopathy Suspected?",body:"Wernicke encephalopathy may be mistaken for intoxication, withdrawal, head injury or other causes of confusion.",citation:[3],options:[{label:"Wernicke encephalopathy suspected",next:"alcohol-intoxication-thiamine",urgency:"urgent"},{label:"Not suspected at this time",next:"alcohol-intoxication-withdrawal"}]},{id:"alcohol-intoxication-thiamine",type:"info",module:6,title:"Treat Suspected Wernicke Encephalopathy",body:`**Give parenteral [thiamine](#/drug/thiamine/Wernicke) now, and keep giving it every day for at least 3–5 days.** A single dose is not treatment.

Dose and frequency: [Wernicke encephalopathy](#/tree/wernicke-encephalopathy/node/wernicke-encephalopathy-treatment)

Where practical, give thiamine before any carbohydrate load, but do not hold dextrose to wait for it.`,citation:[2],safetyLevel:"warning",next:"alcohol-intoxication-withdrawal"},{id:"alcohol-intoxication-withdrawal",type:"question",module:6,title:"Is Withdrawal Starting?",body:"Withdrawal usually begins 6–24 hours after the last drink. It can start while the blood alcohol level is falling, even if the patient is still intoxicated.",citation:[4],options:[{label:"Signs of withdrawal",next:"alcohol-intoxication-withdrawal-active",urgency:"urgent"},{label:"No signs of withdrawal at this time",next:"alcohol-intoxication-toxic"}]},{id:"alcohol-intoxication-withdrawal-active",type:"info",module:6,title:"Withdrawal While Still Intoxicated",body:`A measurable or high blood alcohol level does not exclude withdrawal.

[Alcohol withdrawal](#/tree/alcohol-withdrawal)`,citation:[4],safetyLevel:"warning",next:"alcohol-intoxication-toxic"},{id:"alcohol-intoxication-toxic",type:"question",module:7,title:"Could This Be a Toxic Alcohol?",body:"Early ethylene glycol poisoning mimics ethanol ingestion, with inebriation and ataxia. Methanol is also on the differential.",citation:[1,5],options:[{label:"Toxic alcohol possible or not yet excluded",next:"alcohol-intoxication-toxic-workup",urgency:"urgent"},{label:"No concern for toxic alcohol",next:"alcohol-intoxication-disposition"}]},{id:"alcohol-intoxication-toxic-workup",type:"question",module:7,title:"Toxic Alcohol Workup",body:`Check blood gases, electrolytes and anion gap, and repeat them.

• With ethylene glycol, metabolic acidemia appears only after a latent period of about 3–6 h. An early normal pH does not exclude it.
• The osmol gap is a poor screening test for ethylene glycol, especially when the gap is low.

**Indications for dialysis (extracorporeal treatment)**

| Poisoning | Indication |
|---|---|
| Ethylene glycol | Anion gap > 27 mEq/L (27 mmol/L) |
| Methanol | Coma, seizures or new vision deficits |
| Methanol | Blood pH ≤ 7.15 |

These are indications for dialysis only. Other dialysis indications, the antidote decision, levels and the rest of the workup are in [Toxic alcohols](#/tree/toxic-alcohols).`,citation:[1,5,6],safetyLevel:"warning",options:[{label:"An extracorporeal treatment indication is present",next:"alcohol-intoxication-ectr",urgency:"critical"},{label:"None of these indications at this time",description:"Toxic alcohol is not excluded: finish the Toxic alcohols consult before disposition",next:"alcohol-intoxication-disposition"}]},{id:"alcohol-intoxication-ectr",type:"result",module:7,title:"Toxic Alcohol: Extracorporeal Treatment Indicated",body:`| Poisoning | Indication |
|---|---|
| Ethylene glycol | Anion gap > 27 mEq/L (27 mmol/L) |
| Methanol | Coma, seizures or new vision deficits |
| Methanol | Blood pH ≤ 7.15 |

[Toxic alcohols](#/tree/toxic-alcohols)`,citation:[5,6],recommendation:"Call nephrology for hemodialysis, and give the antidote as in the Toxic alcohols consult.",safetyLevel:"critical",confidence:"recommended"},{id:"alcohol-intoxication-disposition",type:"question",module:8,title:"Observation and Disposition",body:`Ethanol elimination in an ED population averaged 19.6 mg/dL/h.

Consider admission for:
• Severe intoxication
• Medical complications such as Wernicke encephalopathy, alcoholic hepatitis, dysrhythmias or convulsions
• Persistent disorientation
• Continued cardiopulmonary abnormality`,citation:[1,12],options:[{label:"Severe intoxication, complication or persistent abnormality",next:"alcohol-intoxication-admit",urgency:"urgent"},{label:"Mild or moderate, consciousness not impaired, no significant medical issue",next:"alcohol-intoxication-observe"}]},{id:"alcohol-intoxication-admit",type:"result",module:8,title:"Admit",body:"Admission can be considered for severe intoxication, medical complications (Wernicke encephalopathy, alcoholic hepatitis, dysrhythmias or convulsions), persistent disorientation or continued cardiopulmonary abnormality.",citation:[1],recommendation:"Admit. Severe intoxication needs a step-down unit or the ICU.",safetyLevel:"warning",confidence:"recommended"},{id:"alcohol-intoxication-observe",type:"result",module:8,title:"Mild or Moderate Intoxication: Observe",body:`This applies when consciousness is not impaired and there is no significant medical issue. Reassess for withdrawal, which can start while the blood alcohol level is falling.

**Before discharge**
• Re-examine until the patient is clinically sober. Do not discharge on a blood alcohol number: clinical features correlate poorly with the level. [12]
• Persistent disorientation or a continued cardiopulmonary abnormality: admit and look for another cause. [1]

[Alcohol withdrawal](#/tree/alcohol-withdrawal)`,citation:[1,4,12],recommendation:"Observe with repeat exams until clinically sober. Little medical intervention is needed.",confidence:"recommended"}],b=a.length,c=["Recognition and red flags","Mimics and co-ingestions","Head and cervical spine injury","Airway and supportive care","Agitation and sedation","Glucose, thiamine and withdrawal","Toxic alcohols","Observation and disposition"],d=[{text:"Protect the airway and breathing first; base intubation on aspiration risk, not GCS alone.",nodeId:"alcohol-intoxication-airway"},{text:"Measure glucose and treat hypoglycemia.",nodeId:"alcohol-intoxication-hypoglycemia"},{text:"Consider head CT when the sensorium is altered.",nodeId:"alcohol-intoxication-head"},{text:"Early toxic alcohol poisoning can look like ethanol intoxication.",nodeId:"alcohol-intoxication-toxic"},{text:"Suspected Wernicke encephalopathy: parenteral thiamine now, then repeated doses every day.",nodeId:"alcohol-intoxication-thiamine"}],e=[{num:1,text:"Clinical Practice Guidelines for Assessment and Management of Patients with Substance Intoxication Presenting to the Emergency Department. https://pmc.ncbi.nlm.nih.gov/articles/PMC10096213/"},{num:2,text:"Guidelines for the Treatment of Alcohol Problems (Australia): Preventing and Treating Wernicke’s Encephalopathy. https://alcoholtreatmentguidelines.com.au/wernickekorsakoffs-syndrome/preventing-and-treating-wernickes-encephalopathy"},{num:3,text:"Guidelines for the Treatment of Alcohol Problems (Australia): Wernicke-Korsakoff’s Syndrome, Clinical Presentation and Diagnosis. https://alcoholtreatmentguidelines.com.au/wernickekorsakoffs-syndrome/clinical-presentation-and-diagnosis"},{num:4,text:"Guidelines for the Treatment of Alcohol Problems (Australia): Onset and Duration of Withdrawal Symptoms. https://alcoholtreatmentguidelines.com.au/chapter-8-alcohol-withdrawal/onset-and-duration-of-withdrawal-symptoms"},{num:5,text:"Extracorporeal treatment for ethylene glycol poisoning: systematic review and recommendations from the EXTRIP workgroup. https://pmc.ncbi.nlm.nih.gov/articles/PMC9921105/"},{num:6,text:"Roberts et al. (2015): Recommendations for the role of extracorporeal treatments in the management of acute methanol poisoning: a systematic review and consensus statement. https://pubmed.ncbi.nlm.nih.gov/25493973/"},{num:7,text:"Unsuspected Critical Illness Among Emergency Department Patients Presenting for Acute Alcohol Intoxication. https://pubmed.ncbi.nlm.nih.gov/28844504/"},{num:8,text:"Intubation in acute alcohol intoxications at the emergency department. https://pmc.ncbi.nlm.nih.gov/articles/PMC7011261/"},{num:9,text:"Aspiration risk in relation to Glasgow Coma Scale score and clinical parameters in patients with severe acute alcohol intoxication: a single-centre, retrospective study. https://pmc.ncbi.nlm.nih.gov/articles/PMC8488741/"},{num:10,text:"Effect of Noninvasive Airway Management of Comatose Patients With Acute Poisoning: A Randomized Clinical Trial. https://pubmed.ncbi.nlm.nih.gov/38019968/"},{num:11,text:"Intravenous 0.9% sodium chloride therapy does not reduce length of stay of alcohol-intoxicated patients in the emergency department: a randomised controlled trial. https://pmc.ncbi.nlm.nih.gov/articles/PMC4253317/"},{num:12,text:"Ethanol elimination rates in an ED population. https://pubmed.ncbi.nlm.nih.gov/7755817/"},{num:13,text:"Effect of intoxication among blunt trauma patients selected for head computed tomography scanning. https://pubmed.ncbi.nlm.nih.gov/17141144/"},{num:14,text:"Imaging of Frequent Emergency Department Users with Alcohol Use Disorders. https://pmc.ncbi.nlm.nih.gov/articles/PMC5690979/"},{num:15,text:"Cervical spine evaluation and clearance in the intoxicated patient: A prospective Western Trauma Association Multi-Institutional Trial and Survey. https://pubmed.ncbi.nlm.nih.gov/28723840/"},{num:16,text:"A prospective study of intramuscular droperidol or olanzapine for acute agitation in the emergency department. https://pubmed.ncbi.nlm.nih.gov/33846015/"},{num:17,text:"Dextrose 10% or 50% in the treatment of hypoglycaemia out of hospital? A randomised controlled trial. https://pubmed.ncbi.nlm.nih.gov/15983093/"}];export{b as ALCOHOL_INTOXICATION_NODE_COUNT,a as ALCOHOL_INTOXICATION_NODES,c as ALCOHOL_INTOXICATION_MODULE_LABELS,d as ALCOHOL_INTOXICATION_CRITICAL_ACTIONS,e as ALCOHOL_INTOXICATION_CITATIONS};
