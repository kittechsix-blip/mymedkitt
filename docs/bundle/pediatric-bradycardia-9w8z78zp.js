import"./shared-ak41wf4b.js";var n=[{text:"Open the airway, give oxygen and ventilate before anything else",nodeId:"pbr-breathe"},{text:"Heart rate under 60 with poor perfusion despite ventilation: start chest compressions",nodeId:"pbr-cpr"},{text:"Epinephrine for persistent poor perfusion; atropine only for a vagal cause or primary AV block",nodeId:"pbr-cpr"},{text:"AV block in a baby: maternal antibodies, 12-lead ECG and pediatric cardiology",nodeId:"pbr-congenital"}],e=[{id:"pbr-start",type:"question",module:1,title:"Slow Pulse in a Child: Is Perfusion Poor?",body:`[Bradycardia in Infants & Children Steps Summary](#/info/pediatric-bradycardia-steps)

**Poor perfusion** means new altered mental status, signs of shock or hypotension [1]

• Monitor, pulse oximetry, feel the pulse, get a weight or length
• **Newborn at delivery:** [Neonatal Resuscitation](#/tree/neonatal-resus)
• **No pulse:** [Pediatric arrest doses](#/calculator/pedi-arrest) and start CPR
• A palpable pulse can still be the step before arrest [1]`,citation:[1],options:[{label:"Poor perfusion",description:"Altered, mottled, shock or hypotension",next:"pbr-breathe",urgency:"critical"},{label:"Perfusing well",description:"Check the rate for age and read the ECG",next:"pbr-rate"}],calculatorLinks:[{id:"pedi-arrest",label:"Arrest doses"},{id:"pedi-zone",label:"Weight zone"}],summary:"Altered, shocked or hypotensive? Breathe for the child now",safetyLevel:"critical"},{id:"pbr-breathe",type:"info",module:1,title:"Airway and Breathing First",body:`**Low oxygen is the cause to fix first** [1][3]

1. Open and keep the airway; give oxygen [1]
2. Positive-pressure ventilation if breathing is poor [1]
3. Cardiorespiratory monitor and pulse check [1]
4. IV or IO access
5. Reassess perfusion and heart rate

**While you do it** [1]

• Glucose, temperature, blood gas
• Ask about swallowed medicines and poisons
• 12-lead ECG when it does not delay care

**Improved:** [check the rate for age](#/node/pbr-rate)
**Still poorly perfused:** next step

Airway sizes: [Pediatric airway](#/calculator/pedi-airway)`,citation:[1,3],calculatorLinks:[{id:"pedi-airway",label:"Airway sizes"}],summary:"Airway, oxygen, ventilate, then recheck perfusion and heart rate",safetyLevel:"critical",next:"pbr-cpr"},{id:"pbr-cpr",type:"info",module:1,title:"Still Under 60 With Poor Perfusion: CPR",body:`**Start chest compressions** when the heart rate is under 60 with poor perfusion despite effective ventilation with oxygen [1]

• 100 to 120 a minute, at least one third of the chest depth; 15:2 with two rescuers before puberty; continuous with an advanced airway [1]
• Check the pulse every 2 minutes. Pulse lost: [arrest doses](#/calculator/pedi-arrest) [1]

**Epinephrine** (perfusion still poor after oxygen and ventilation) [1]

• [Epinephrine](#/drug/epinephrine/pediatric bradycardia) 0.01 mg/kg IV/IO of 0.1 mg/mL, max 1 mg [1]
• Repeat every 3 to 5 minutes if needed [3]

**Atropine** only for high vagal tone or primary AV block, not for low oxygen [1]

• [Atropine](#/drug/atropine/pediatric bradycardia) 0.02 mg/kg IV/IO; minimum 0.1 mg (under 5 kg give 0.1 mg), maximum single 0.5 mg; may repeat once [1]

**Pacing**

• Complete heart block or sinus node dysfunction not responding to CPR: transcutaneous pacing may be considered [1]
• Child settings differ from the adult steps: pediatric pads under 8 years or 25 kg (check the pad label), front and back; rate about 100/min, or 10 to 20 above the child's own rate, not 60 to 80; raise the current in 10 mA steps until every spike has a wide QRS and T wave with a pulse [6]
• Technique: [Emergency Pacing](#/tree/emergency-pacing); call pediatric cardiology for transvenous pacing [1]

Shock after the rate recovers: [Pediatric shock](#/calculator/pedi-shock)`,citation:[1,3,6],calculatorLinks:[{id:"pedi-arrest",label:"Arrest doses"},{id:"pedi-shock",label:"Shock"}],summary:"Compress, give epinephrine; atropine for vagal cause or AV block; pace complete block",safetyLevel:"critical",next:"pbr-ecg"},{id:"pbr-rate",type:"info",module:2,title:"Is This Slow for Age?",body:`| Age | Awake | Asleep |
|---|---|---|
| Newborn to 3 months | 85 to 205 | 80 to 160 |
| 3 months to 2 years | 100 to 190 | 75 to 160 |
| 2 to 10 years | 60 to 140 | 60 to 90 |
| Over 10 years | 60 to 100 | 50 to 90 |

Rates per minute, from the PALS reference ranges [3][4]

• Compare with the child’s own earlier rates and state: asleep, athlete, cold, on rate-slowing drugs
• Count over a full minute and confirm on the monitor or ECG
• A rate inside the range does not excuse poor perfusion: [airway and breathing](#/node/pbr-breathe)`,citation:[3,4],summary:"Compare with the awake or asleep range for age; perfusion matters more than the number",next:"pbr-ecg"},{id:"pbr-ecg",type:"question",module:2,title:"What Does the ECG Show?",body:`Get a 12-lead ECG and a long rhythm strip. Match each P wave to a QRS.

| Rhythm | On the strip |
|---|---|
| Sinus bradycardia | Upright P before every QRS, slow for age |
| Junctional | Regular narrow QRS; P absent, inverted or after the QRS |
| Second or third degree block | P waves not conducted; in complete block P and QRS are unrelated |
| Long QT with 2:1 block | Long QT and two P waves per QRS, seen in infants [2] |

Rhythm definitions (written for adults): [Heart block](#/tree/heart-block)`,citation:[2,3],options:[{label:"AV block in a newborn or infant",description:"Or maternal lupus, Sjogren or known antibodies",next:"pbr-congenital",urgency:"critical"},{label:"High-grade or complete block",description:"Or 2:1 block with a long QT",next:"pbr-block-high",urgency:"critical"},{label:"Sinus or junctional slow rhythm",description:"Or first degree or Mobitz I: find the cause",next:"pbr-causes"},{label:"Normal sinus, well child",description:"Rate fits sleep or fitness",next:"pbr-home"}],summary:"Sinus, junctional, AV block, or long QT with 2:1 block"},{id:"pbr-causes",type:"info",module:3,title:"Find and Treat the Cause",body:`| Cause | Clue | Go to |
|---|---|---|
| Low oxygen | Breathing or airway trouble | [Breathing](#/node/pbr-breathe) |
| Clonidine or guanfacine | Sleepy child, small pupils | [Consult](#/tree/clonidine-toxicity) |
| Beta-blocker | Household pills, low glucose | [Consult](#/tree/beta-blocker-od) |
| Calcium-channel blocker | Hypotension, high glucose | [Child doses](#/tree/ccb-od/node/ccb-pediatric) |
| Digoxin or plant glycoside | Vomiting, ectopy, block | [Consult](#/tree/digoxin-toxicity) |
| Cholinergic poison | Secretions, wheeze, small pupils | [Consult](#/tree/cholinergic-toxicity) |
| Raised intracranial pressure | High blood pressure, drowsy | [Consult](#/tree/brain-herniation) |
| Hypothermia | Low core temperature | [Consult](#/tree/hypothermia) |
| Potassium | Kidney disease, wide QRS | [Consult](#/tree/potassium/node/k-hyper-ecg) |
| Myocarditis | Viral illness, heart failure, ST changes | [Consult](#/tree/myocarditis) |
| Lyme carditis | Endemic area, rash, high-grade block | [Consult](#/tree/lyme-disease/node/lyme-carditis-recognize) |
| After heart surgery | New block or slow junctional rhythm | [High-grade block](#/node/pbr-block-high) |
| Inflicted injury | Story does not fit, vomiting, seizure | [Abuse screen](#/tree/nat-screening) |

[1][2]

**Also check** glucose, blood gas and acidosis [1]

**Sick, poisoned, myocarditis or high-grade block:** [ICU](#/node/pbr-icu)
**Well, cause known and resolved:** [discharge criteria](#/node/pbr-home)`,citation:[1,2],summary:"Oxygen first, then poisons, brain pressure, temperature, potassium, heart and abuse",safetyLevel:"warning",next:"pbr-admit"},{id:"pbr-congenital",type:"info",module:3,title:"Congenital Heart Block",body:`**Ask the mother** [3][5]

• Lupus, Sjögren syndrome or other autoimmune disease
• Known anti-Ro/SSA or anti-La/SSB antibodies; send them if unknown
• A slow fetal heart rate in pregnancy

**Now**

• 12-lead ECG and continuous monitoring
• Call pediatric cardiology
• Echocardiogram: ventricular function and structural heart disease [2]
• Poor perfusion: [CPR, drugs and child pacing settings](#/node/pbr-cpr), then [Emergency Pacing](#/tree/emergency-pacing) for technique [1][6]

**Tell cardiology** the average escape rate (not one reading), QRS width, ectopy and function [2]

**Permanent pacemaker indications** [2]

| Finding | Strength |
|---|---|
| Symptoms from the slow rate | Indicated |
| Wide QRS escape, complex ventricular ectopy or poor function | Indicated |
| Newborn or infant, no symptoms, mean rate 50 or less | Indicated |
| Complex congenital heart disease, mean rate under 60 to 70 or compromise | Indicated |
| Over 1 year, mean rate under 50 or long pauses | Reasonable |

Poor feeding or fast breathing in a baby can be low output [2]`,images:[{src:"images/pediatric-bradycardia/congenital-chb-neonate-ecg.jpg",alt:"12-lead ECG of congenital complete heart block in a newborn",caption:"Congenital complete heart block in a newborn: atrial rate 125/min, ventricular rate 52/min, no relation between them. Image: Kotecha MK et al. Diagnostics 2023, CC BY 4.0, cropped.",sourceUrl:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10137427/",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"}],citation:[1,2,3,5,6],summary:"Maternal antibodies, 12-lead ECG, cardiology; report escape rate, QRS and function",safetyLevel:"critical",next:"pbr-block-high"},{id:"pbr-block-high",type:"result",module:4,title:"High-Grade Block: Pads, Cardiology, ICU",body:`• Pacing pads on, continuous monitoring, IV or IO access
• Call pediatric cardiology now
• Poor perfusion: [CPR, drugs and child pacing settings](#/node/pbr-cpr), then [Emergency Pacing](#/tree/emergency-pacing) for technique [1][6]
• Atropine is only for high vagal tone or primary AV block [1]
• Look for a reversible cause: [causes](#/node/pbr-causes) [1]

**After heart surgery:** advanced block that lasts 7 to 10 days needs a permanent pacemaker; late block years after surgery also does [2]

**Long QT with 2:1 block:** cardiology directs treatment; pacing may be added [2]

**Lyme or myocarditis:** temporary pacing may be needed while the block recovers [2]`,recommendation:"Pads on, pediatric cardiology now, ICU. Pace if perfusion stays poor.",citation:[1,2,6],confidence:"recommended",safetyLevel:"critical",next:"pbr-icu"},{id:"pbr-icu",type:"result",module:4,title:"Admit: Pediatric ICU",body:`**Who goes**

• Needed CPR, epinephrine, atropine or pacing
• High-grade or complete block
• Myocarditis with arrhythmia, block, ST changes or low output: transfer early [1]
• Poisoning with a slow rate or sleepiness, raised intracranial pressure, severe hypothermia

**For transport:** pacing pads on, weight-based drugs drawn up, ECG and rhythm strips sent, a team able to pace`,recommendation:"Pediatric ICU with pacing available. Transfer early if your hospital cannot pace a child.",citation:[1],confidence:"recommended",safetyLevel:"critical"},{id:"pbr-admit",type:"result",module:4,title:"Admit and Monitor",body:`**Admit to a monitored bed**

• Perfusion normal now but the cause is not yet fixed
• Swallowed a heart or blood pressure medicine, especially long-acting
• New conduction abnormality, or symptoms such as fainting
• Infant with an unexplained slow rate
• Abuse cannot be excluded: [abuse screen](#/tree/nat-screening)

Sicker or worsening: [ICU](#/node/pbr-icu)`,recommendation:"Admit with continuous cardiac monitoring until the cause is found and treated.",citation:[1,2],confidence:"recommended",safetyLevel:"warning"},{id:"pbr-home",type:"result",module:4,title:"Discharge Check",body:`**All must be true**

• Alert, well perfused, normal blood pressure for age
• Sinus rhythm with a normal PR and QT on the 12-lead ECG
• Rate fits sleep or athletic fitness and rises with waking or activity
• No fainting, exercise symptoms, heart disease, ingestion or family history of sudden death

**Return now** for fainting, poor feeding, unusual sleepiness, color change, breathing trouble or chest pain

**Follow-up:** primary care; cardiology if the rate stays low or symptoms occur`,recommendation:"A well child with sinus rhythm and no warning features can go home with return precautions. Pacing is not indicated without symptoms.",citation:[2],confidence:"consider"}],t=e.length,a=["Act Now","Read the ECG","Cause","Disposition"],r=[{num:1,text:"Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(suppl 2):S479-S537. doi:10.1161/CIR.0000000000001368"},{num:2,text:"Shah MJ, Silka MJ, Silva JNA, et al. 2021 PACES expert consensus statement on the indications and management of cardiovascular implantable electronic devices in pediatric patients. Heart Rhythm. 2021;18:1888-1924. https://pmc.ncbi.nlm.nih.gov/articles/PMC8577100/"},{num:3,text:"Strangio A, Ielapi J, Sabatino J, et al. Arrhythmias in pediatric age: a narrative review. Children (Basel). 2025;12(12):1580. doi:10.3390/children12121580"},{num:4,text:"Pediatric ECGs and rhythm disturbances (normal awake and sleeping heart rates, adapted from the AHA PALS manual). Pediatric Emergency Medicine Reports. July 1, 1999. https://clinician.com/articles/50080-pediatric-ecgs-and-rhythm-disturbances"},{num:5,text:"Huang Y, Deng J, Liu J, et al. Autoimmune congenital heart block: a case report and review of the literature related to pathogenesis and pregnancy management. Arthritis Res Ther. 2024;26(1):8. PMID 38167489."},{num:6,text:"South Thames Retrieval Service / Evelina London. Paediatric Critical Care: Emergency Transcutaneous Pacing. Approved 8 July 2026. https://evelinalondon.nhs.uk/resources/our-services/hospital/south-thames-retrieval-service/critical-care-emergency-transcutaneous-pacing.pdf"}];export{t as PEDIATRIC_BRADYCARDIA_NODE_COUNT,e as PEDIATRIC_BRADYCARDIA_NODES,a as PEDIATRIC_BRADYCARDIA_MODULE_LABELS,n as PEDIATRIC_BRADYCARDIA_CRITICAL_ACTIONS,r as PEDIATRIC_BRADYCARDIA_CITATIONS};
