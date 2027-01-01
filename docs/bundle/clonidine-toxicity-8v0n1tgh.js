import"./shared-ak41wf4b.js";var n=[{text:"Stimulate and support breathing; remove any clonidine patch",nodeId:"clon-airway"},{text:"Treat poor perfusion with atropine, fluids, then a vasopressor",nodeId:"clon-brady"},{text:"Try naloxone for sleepiness or apnea and watch blood pressure",nodeId:"clon-naloxone"},{text:"Do not give a long-acting antihypertensive for early high blood pressure",nodeId:"clon-bp"},{text:"Screen for self-harm and lock up the medicine before discharge",nodeId:"clon-home"}],e=[{id:"clon-start",type:"question",module:1,title:"Clonidine or Guanfacine: How Sick?",body:`[Clonidine & Guanfacine Toxicity Steps Summary](#/info/clonidine-toxicity-steps)

Depressed mental status, small pupils, slow pulse and low blood pressure can look like an opioid overdose [2]. Blood pressure can be high first and fall later [3].

• Put the patient on a cardiac monitor and pulse oximetry
• Check glucose and a 12-lead ECG
• Look for a patch on the skin, and ask whether one was chewed or swallowed [3]
• Poison Control: 1-800-222-1222`,citation:[2,3,4],options:[{label:"Apnea or cannot be aroused",next:"clon-airway",urgency:"critical"},{label:"Slow pulse or low blood pressure",next:"clon-brady",urgency:"urgent"},{label:"Sleepy but breathing well and perfusing",next:"clon-recognize"}],summary:"Breathing first; then pulse, pressure and a patch search",safetyLevel:"critical"},{id:"clon-airway",type:"info",module:1,title:"Stimulate and Support Breathing",body:`**Breathing comes first**

1. Stimulate, and recheck breathing often
2. Open the airway, give oxygen, and use bag-mask ventilation for apnea or weak breathing
3. Give [naloxone](#/node/clon-naloxone) while you support breathing
4. Intubate if breathing or airway protection stays inadequate

• Remove every clonidine patch. Drug levels hold for about 8 hours after removal, then fall over days [3]
• Charcoal may help, including after a swallowed patch [3][4]. Sleepiness comes on fast, so do not give it unless the airway is protected. [Activated charcoal](#/drug/activated-charcoal/general)
• Do not induce vomiting [4]
• Dialysis does not remove much clonidine or guanfacine [3][5]
• Opioid possible too: [Opioid Toxicity](#/tree/opioid-toxicity)`,citation:[3,4,5],next:"clon-brady",summary:"Stimulate, ventilate, give naloxone; intubate if breathing stays poor",safetyLevel:"critical"},{id:"clon-brady",type:"info",module:3,title:"Slow Pulse and Low Blood Pressure",body:`Treat poor perfusion, not the number. In one pediatric series, most abnormal vital signs needed only observation or IV fluids [1].

**Adult**

1. [Atropine](#/drug/atropine/symptomatic bradycardia) 0.5 to 1 mg IV every 3 to 5 minutes, maximum 3 mg [7]
2. Isotonic IV fluid bolus for low blood pressure [3][1]
3. Vasopressor if still poorly perfused: [dopamine](#/drug/dopamine/symptomatic bradycardia) 5 to 20 mcg/kg/min, or epinephrine 2 to 10 mcg/min [7]. [Norepinephrine](#/drug/norepinephrine/vasodilatory) if the problem is mainly low pressure

**Child**

• [Atropine](#/drug/atropine/pediatric bradycardia) 0.02 mg/kg IV; minimum 0.1 mg, maximum single dose 0.5 mg, may repeat once (label range 0.01 to 0.03 mg/kg) [8][25]. Total maximum 1 mg in a child, 2 mg in an adolescent [9]
• Isotonic fluid, then an epinephrine infusion: [Pediatric Bradycardia](#/tree/pediatric-bradycardia)
• Oxygenate and ventilate before treating a child's slow pulse
• Heart rate still under 60 with poor perfusion despite effective ventilation with oxygen: start chest compressions [25]. [CPR and doses](#/tree/pediatric-bradycardia/node/pbr-cpr)

Atropine may work only briefly [1]. If drugs fail: [Emergency Pacing](#/tree/emergency-pacing)`,citation:[1,3,7,8,9,25],next:"clon-recognize",summary:"Atropine, fluids, then a vasopressor; pace if drugs fail",safetyLevel:"critical"},{id:"clon-recognize",type:"info",module:2,title:"Is It Something Else?",body:`| Poison | What points to it | Open |
|---|---|---|
| Opioid | Slow breathing and small pupils; naloxone usually reverses it [15] | [Opioid](#/tree/opioid-toxicity) |
| Xylazine or medetomidine | Drug use; sedation that naloxone does not reverse. Medetomidine often causes slow pulse with high blood pressure [10] | [Xylazine](#/tree/xylazine-toxicity) |
| Beta-blocker | Heart medicine available; atropine and fluids fail [11] | [Beta-blocker](#/tree/beta-blocker-od) |
| Calcium channel blocker | Shock with high glucose [12] | [CCB](#/tree/ccb-od) |
| Digoxin | High potassium, new heart block or ventricular ectopy; send a level [11] | [Digoxin](#/tree/digoxin-toxicity) |

**Clonidine and guanfacine**

• Early high blood pressure can come before low blood pressure [3][13]
• Pupils are often normal in adults: small pupils were recorded in 29% [14]
• The diagnosis is clinical. A history of a child, sibling or parent on either drug matters [2]
• Check acetaminophen level after any intentional ingestion`,citation:[2,3,10,11,12,13,14,15],next:"clon-naloxone",summary:"Rule out opioid, sedative adulterant, beta-blocker, CCB and digoxin"},{id:"clon-naloxone",type:"info",module:3,title:"Naloxone",body:`Give it for depressed breathing or marked sleepiness. It does not work every time, so keep supporting breathing and pulse.

**Adult**

• [Naloxone](#/drug/naloxone/clonidine) 0.4 to 2 mg IV, repeat every 2 to 3 minutes. No response after 10 mg makes an opioid unlikely [15]. It does not rule out clonidine: only 1 of 23 adults given naloxone had a documented response [14]
• With opioid dependence, start much lower and titrate to breathing [15]
• In 108 adult overdoses, naloxone was not linked to better outcomes [14]

**Child**

• [Naloxone](#/drug/naloxone/clonidine) 0.1 mg/kg IV (maximum 2 mg per dose) [9]; repeat every 2 to 3 minutes [15]. The label starts lower, at 0.01 mg/kg, for opioid reversal [15]
• One poison center study gave a 10 mg IV bolus to 20 sleepy, bradycardic children. 13 woke, and heart rate stayed low in 6 of those [16]
• In that study of 52 children, 40 of 51 sleepy children woke after naloxone, with no adverse events reported [16]

**Weak evidence for high doses:** a single-center chart review [16]. Two other series found little or no response [1][14]. Discuss a dose above 2 mg in a child with Poison Control.

**Expect:** more wakeful and better breathing. Pulse and pressure may not change. Sleepiness can return and needs a repeat dose [16]. Check blood pressure: naloxone has occasionally caused a sharp rise [4][17].`,citation:[1,4,9,14,15,16,17],next:"clon-bp",summary:"Give naloxone for sleepiness or apnea; response is variable",safetyLevel:"warning"},{id:"clon-bp",type:"info",module:3,title:"Early High Blood Pressure",body:`Large ingestions can raise blood pressure first, then drop it [3][13]. In adults it was seen in 3 of 108 overdoses, all after 8 to 12 mg [14].

**No symptoms of organ injury**

• Recheck often and do not treat. It usually passes [18]

**Encephalopathy, chest pain or other organ injury**

• Use a short-acting drug you can turn off, such as a [nicardipine](#/drug/nicardipine/clonidine) infusion [18]
• Stop it as soon as the pressure settles; low blood pressure can follow [3][13]
• Do not give a long-acting antihypertensive

**Child:** one reported toddler with guanfacine overdose was started at 0.5 mcg/kg/min on Poison Control advice. Discuss with Poison Control or the pediatric ICU. [18]

After a massive injected dose of clonidine with hydromorphone, hypertensive urgency, a seizure and myocardial infarction followed naloxone. The authors warn that naloxone can worsen the adverse effects of clonidine [19].`,citation:[3,13,14,18,19],next:"clon-observe",summary:"Usually leave it alone; a short-acting infusion only for organ injury",safetyLevel:"warning"},{id:"clon-observe",type:"question",module:4,title:"Observe or Admit?",body:`Count from the time of ingestion. Decide by product, then symptoms.

| Product | Minimum watch if well |
|---|---|
| Clonidine immediate-release, child | 4 hours [20] |
| Clonidine immediate-release, adult | At least 6 hours; slow pulse began a median 2.5 hours out, upper quartile 5.5 hours [14] |
| Clonidine extended-release | Up to 24 hours; no product-specific study |
| Clonidine patch chewed or swallowed | Admit; effects can be delayed and long [2] |
| Guanfacine, any form, sleepy child or teen | At least 24 hours [23]; the label says to observe for up to 24 hours for delayed low pressure [21] |
| Guanfacine extended-release | Peak can be 6 to 12 hours out; low pressure as late as 18 hours [22] |

• Any symptomatic child after guanfacine: at least 24 hours [23]
• Child who took less than 5 micrograms per kilogram of clonidine: in one series of 5 children, none had a moderate or severe slow pulse or low pressure, but one had a lowest GCS of 11 and one needed IV fluid [1]`,citation:[1,2,14,20,21,22,23],options:[{label:"Apnea, coma, shock or needs an infusion",next:"clon-icu",urgency:"critical"},{label:"Symptomatic, patch, or long-acting product still in the watch window",next:"clon-admit",urgency:"urgent"},{label:"Watch window passed, awake, normal vital signs",next:"clon-home"}],summary:"Patch and extended-release need long watching, even if well",safetyLevel:"warning"},{id:"clon-icu",type:"result",module:4,title:"Admit: ICU",body:`• Continuous cardiac and oxygen monitoring, frequent blood pressure and mental status
• Repeat naloxone for returning sleepiness [16]
• Vasopressor or pacing as needed: [Slow Pulse and Low Blood Pressure](#/node/clon-brady)
• Poison Control: 1-800-222-1222

**Before discharge**

• Screen for suicidal intent and get psychiatry after any intentional ingestion [1]
• Ask how a child reached the drug; screen for neglect or a dose given to sedate
• Lock up all medicines, including a sibling's [1]`,recommendation:"Admit to the ICU until breathing, blood pressure and mental status are normal without infusions.",citation:[1,16],confidence:"recommended",safetyLevel:"critical"},{id:"clon-admit",type:"result",module:4,title:"Admit and Monitor",body:`• Cardiac monitor, pulse oximetry, repeat vital signs and mental status
• Watch at least 24 hours for a symptomatic child after guanfacine [23]
• Check standing blood pressure before discharge: orthostatic low pressure has lasted a median 36 hours after guanfacine [24]
• Medical clearance first. Guanfacine ER has caused low pressure 13 to 17 hours after ingestion in teens already moved to psychiatry [6]

**Before discharge**

• Screen for suicidal intent; psychiatry after any intentional ingestion [1]
• Child safety screen: how the drug was reached, dosing errors, neglect or deliberate sedation
• Lock up all medicines, including a sibling's [1]`,recommendation:"Admit to a monitored bed. Do not send to psychiatry until the watch period has passed.",citation:[1,6,23,24],confidence:"recommended",safetyLevel:"warning"},{id:"clon-home",type:"result",module:4,title:"Discharge After Observation",body:`**All must be true**

• Watch period for the product has passed: [Observe or Admit?](#/node/clon-observe)
• Awake and at baseline, walking normally
• Pulse and blood pressure normal for age, including standing [24]
• No patch on the skin or in the gut

**Self-harm and child safety**

• Ask directly about suicidal intent. Intentional ingestion needs psychiatry first [1]
• Ask how the child got it. Screen for dosing errors, neglect and deliberate sedation

**Safe storage**

• Lock up tablets, including siblings' and grandparents' medicines [1]
• Fold used patches sticky sides together and discard out of reach [3]

**Return now** for hard to wake, slow or odd breathing, fainting or dizziness on standing. Poison Control: 1-800-222-1222.`,recommendation:"Discharge only when the watch period has passed, vital signs are normal and the self-harm and safety screens are done.",citation:[1,3,24],confidence:"recommended",safetyLevel:"warning"}],o=e.length,i=["Act Now","Confirm","Treat","Disposition"],a=[{num:1,text:"Duong C, Lovett C, Downes MA, Isbister GK. Reality of clonidine poisoning in children and adolescents. J Paediatr Child Health. 2023;59(6):827-832. https://pmc.ncbi.nlm.nih.gov/articles/PMC10946816/"},{num:2,text:"Vaid RA, Shakeri S, Conners GP. Pediatric clonidine toxicity: a review. Pediatr Emerg Care. 2025;41(12):969-975. PMID 41292070 (abstract reviewed)."},{num:3,text:"Catapres-TTS (clonidine transdermal system) prescribing information: Overdosage and Warnings. DailyMed set id d4a55825-7041-42f4-b3b2-dd7a25dbe793."},{num:4,text:"Clonidine hydrochloride tablets USP prescribing information: Overdosage. DailyMed set id f30324be-47b6-7f54-e053-2995a90a3ad4."},{num:5,text:"Guanfacine tablets USP prescribing information: Overdosage. DailyMed set id fa7ae501-ee34-4e50-9052-7952e36bbd0e."},{num:6,text:"Mishra S, Shekunov J, Derscheid DJ, Canterbury EA. Delayed signs and symptoms of extended release guanfacine overdose in two adolescent patients. Case Rep Psychiatry. 2022;2022:2149301. PMID 35371580."},{num:7,text:"Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS guideline on the evaluation and management of patients with bradycardia and cardiac conduction delay. Circulation. 2019;140(8):e382-e482. doi:10.1161/CIR.0000000000000628."},{num:8,text:"Atropine sulfate injection prescribing information: Pediatric Dosage. DailyMed set id b753894e-81f8-4e81-b07a-c338311ded5b."},{num:9,text:"Hon KL, Hui WF, Leung AK. Antidotes for childhood toxidromes. Drugs Context. 2021;10. PMID 34122588. https://pmc.ncbi.nlm.nih.gov/articles/PMC8177957/"},{num:10,text:"Nham A, Le JN, Thomas SA, et al. Overdoses involving medetomidine mixed with opioids: Chicago, Illinois, May 2024. MMWR Morb Mortal Wkly Rep. 2025;74:258. PMID 40310760."},{num:11,text:"Givens ML. Toxic bradycardias in the critically ill poisoned patient. Emerg Med Int. 2012;2012:852051. PMID 22545217."},{num:12,text:"Alshaya OA, Alhamed A, Althewaibi S, et al. Calcium channel blocker toxicity: a practical approach. J Multidiscip Healthc. 2022;15:1851. PMID 36065348."},{num:13,text:"Guanfacine extended-release tablets prescribing information: Overdosage. DailyMed set id 301f01a7-2b0a-cfba-9c3d-a1dd831785a3."},{num:14,text:"Isbister GK, Heppell SP, Page CB, Ryan NM. Adult clonidine overdose: prolonged bradycardia and central nervous system depression, but not severe toxicity. Clin Toxicol (Phila). 2017;55(3):187-192. PMID 28107093."},{num:15,text:"Naloxone hydrochloride injection USP prescribing information (Baxter): Opioid overdose, adults and children. DailyMed set id 3d8813be-6d22-46f1-ac25-0d8a817a521c."},{num:16,text:"Seger DL, Loden JK. Naloxone reversal of clonidine toxicity: dose, dose, dose. Clin Toxicol (Phila). 2018;56(10):873-879. PMID 29544366."},{num:17,text:"Wasserberger J, Ordog GJ. Naloxone-induced hypertension in patients on clonidine. Ann Emerg Med. 1988;17(5):557. PMID 3364851."},{num:18,text:"Assali DR, Adkins AQ, Chang J. Accidental ingestion of extended-release guanfacine in a toddler. Cureus. 2025;17(6):e85261. https://pmc.ncbi.nlm.nih.gov/articles/PMC12225953/"},{num:19,text:"Frye CB, Vance MA. Hypertensive crisis and myocardial infarction following massive clonidine overdose. Ann Pharmacother. 2000;34(5):611-615. PMID 10852088."},{num:20,text:"Spiller HA, Klein-Schwartz W, Colvin JM, et al. Toxic clonidine ingestion in children. J Pediatr. 2005;146(2):263-266. PMID 15689921."},{num:21,text:"Guanfacine extended-release tablets prescribing information: observation up to 24 hours for lethargy. DailyMed set id 301f01a7-2b0a-cfba-9c3d-a1dd831785a3."},{num:22,text:"Mohammed O, Chu C, Shah D, Song N, et al. Extended-release guanfacine overdose in a pediatric emergency department: a systematic review and a 10-year retrospective chart review. Paediatr Child Health. 2026;31(7):759-770. PMID 42974584."},{num:23,text:"Winograd EJ, Sollee D, Schauben JL, et al. Pediatric guanfacine exposures reported to the National Poison Data System, 2000-2016. Clin Toxicol (Phila). 2020;58(1):49-55. PMID 31008653."},{num:24,text:"Peters E, Hodgson SE, Elliott R, Greene SL. Guanfacine exposure in paediatric and adolescent patients: a multicentre retrospective review. Emerg Med Australas. 2025;37(2):e70018. PMID 40033958."},{num:25,text:"Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(suppl 2):S479-S537. doi:10.1161/CIR.0000000000001368"}];export{o as CLONIDINE_TOXICITY_NODE_COUNT,e as CLONIDINE_TOXICITY_NODES,i as CLONIDINE_TOXICITY_MODULE_LABELS,n as CLONIDINE_TOXICITY_CRITICAL_ACTIONS,a as CLONIDINE_TOXICITY_CITATIONS};
