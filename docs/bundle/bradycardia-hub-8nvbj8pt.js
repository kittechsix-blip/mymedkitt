import"./shared-ak41wf4b.js";var g=(h)=>`[Consult](#/tree/${h})`,f=(h,j)=>`[Consult](#/tree/${h}/node/${j})`,b=(h,j,p,q)=>`- **${h}** — Clue: ${j} · Rule out: ${p} · ${q}`,s=["Grouped by what you find. Alphabetical within each group, not ranked. More than one can be true.","","## Heart: conduction, ischemia or device",b("Atrial fibrillation with a slow rate","irregular slow rhythm with no P waves","12-lead ECG; review rate-slowing drugs and digoxin",f("heart-block","hb-af")),b("Heart block (Mobitz II, high grade or complete)","dropped or unrelated P waves, fainting","12-lead ECG with a long rhythm strip [1]",f("heart-block","hb-ecg")),b("Heart transplant recipient","denervated heart; rejection or graft problem","ECG and call the transplant team; no atropine without reinnervation [1]",f("transplant-patient-ed","tpe-heart-brady")),b("Inferior myocardial infarction","chest pain, nausea, ST changes in II, III, aVF [1]","serial ECGs with right-sided leads, troponin",g("stemi")),b("Lyme carditis","endemic area, tick exposure, rash, high-grade AV block [1]","Lyme serology; treat without waiting when block is high grade",f("lyme-disease","lyme-carditis-recognize")),b("Myocarditis","recent viral illness, chest pain, heart failure","troponin, echocardiogram",g("myocarditis")),b("Pacemaker failure","device patient with a rate below the programmed rate","ECG, chest film, device check",f("pacemaker","pm-malfunction-start")),b("Sick sinus syndrome","sinus pauses or alternating fast and slow rhythm, often older","monitoring that links symptoms to the rhythm [1]",f("heart-block","hb-sinus")),b("Valve infection with an abscess","fever, new murmur, new AV block or longer PR [1]","blood cultures, echocardiogram",f("infectious-endocarditis","ie-complications")),"","## Drug or poison",b("Beta-blocker toxicity","ingestion or dose change, hypotension, low glucose possible","history, pill count, ECG",g("beta-blocker-od")),b("Calcium-channel blocker toxicity","ingestion or dose change, hypotension, high glucose","history, pill count, ECG",g("ccb-od")),b("Ciguatera fish poisoning","reef fish meal, gut symptoms, tingling, temperature reversal","meal history; clinical diagnosis",g("ciguatera")),b("Clonidine or guanfacine overdose","sleepy child or adult, small pupils, hypotension [4]","medication and household drug history [4]",g("clonidine-toxicity")),b("Dexmedetomidine","slow rate during sedation","review the infusion and other sedatives",f("dexmedetomidine","dex-bradycardia")),b("Digoxin or plant glycoside","digoxin use, kidney injury, visual symptoms, plant or toad ingestion","digoxin level, potassium, ECG",g("digoxin-toxicity")),b("First dose of an MS drug (fingolimod type)","new multiple sclerosis drug within the past day","medication history, ECG",f("multiple-sclerosis","ms-fingolimod-cardiac")),b("Lithium toxicity","lithium use, tremor, confusion, kidney injury","lithium level, sodium, creatinine",g("lithium-toxicity")),b("Opioid toxicity","slow breathing, small pupils, reduced consciousness","breathing and response to naloxone",g("opioid-toxicity")),b("Organophosphate or cholinergic toxicity","secretions, wheeze, vomiting, small pupils, pesticide exposure","exposure history; treat on the clinical picture",g("cholinergic-toxicity")),b("Xylazine or medetomidine","sedation from street opioids that persists after naloxone, skin wounds","substance history; clinical diagnosis",f("xylazine-toxicity","xyl-bradycardia")),"","## Potassium, hormone or temperature",b("BRASH syndrome","AV nodal blocker plus kidney injury and potassium that may be only mildly high [2][3]","potassium, creatinine, medication list [2]",g("brash-syndrome")),b("Eating disorder","low weight, restriction or purging","electrolytes including phosphate and magnesium, ECG",g("eating-disorders")),b("High magnesium","kidney disease or magnesium infusion, lost reflexes, weakness","magnesium level",f("magnesium-disorders","mg-hyper-toxic")),b("Hyperkalemia","dialysis or kidney disease, wide or bizarre rhythm, weakness","potassium and ECG now",f("potassium","k-hyper-ecg")),b("Hypothermia","cold exposure, older or intoxicated, low core temperature [1]","core temperature, ECG",g("hypothermia")),b("Severe hypothyroidism","slow mentation, low temperature, missed thyroid medicine [1]","TSH and free T4",f("thyroid","thyroid-hypo-confirm")),"","## Brain, spinal cord or reflex",b("Autonomic dysreflexia","spinal cord injury, pounding headache, high blood pressure","blood pressure; search bladder, bowel and skin",g("autonomic-dysreflexia")),b("Carotid sinus hypersensitivity","older adult who faints with neck turning or a tight collar","history, ECG; supervised carotid massage only when safe",f("syncope","sync-carotid-massage")),b("Internal bleeding with a paradoxically slow pulse","hypotension with trauma, pregnancy or abdominal pain","FAST or pelvic ultrasound, hemoglobin",f("hypotension-workup","shock-hemorrhagic")),b("Neurogenic shock","spinal injury, hypotension, warm skin","spine exam and imaging after excluding bleeding",g("neurogenic-shock")),b("Raised intracranial pressure","high blood pressure with a slow pulse, headache, reduced consciousness","CT head",g("brain-herniation")),b("Trapped eye muscle in a child with an orbital fracture","eye trauma, nausea, pain on upgaze, little bruising","eye movements, CT orbits",f("facial-fractures","ffx-webof")),b("Vasovagal faint","clear trigger, warning symptoms, quick recovery","history and a normal ECG",f("syncope","sync-vasovagal")),"","## Infant or child",b("Congenital heart block","newborn or child with a persistent slow rate; maternal lupus or Sjogren [6]","12-lead ECG, maternal antibody history [6]",f("pediatric-bradycardia","pbr-congenital")),b("Inflicted head injury","infant with vomiting, seizure or altered behavior and no clear story","full exam, head imaging",g("nat-screening")),b("Low oxygen or airway trouble in a newborn","newborn who is not breathing well","ventilate first and recheck the heart rate",g("neonatal-resus")),b("Slow pulse with poor perfusion in a child","pale, mottled, drowsy child","oxygenation and breathing first; then ECG, glucose, temperature",g("pediatric-bradycardia")),"","## Healthy slow pulse",b("Athlete, sleep or normal variant","fit or asleep, no symptoms, normal ECG apart from the rate [1]","history and 12-lead ECG [1]",`${f("heart-block","hb-sinus")} · [Work it up](#/node/brdy-negative)`),b("Sleep apnea with night pauses","snoring, obesity, pauses only during sleep [1]","symptom screen, then sleep study [1]",f("heart-block","hb-sinus"))].join(`
`),v=[{id:"brdy-start",type:"info",module:1,title:"Bradycardia — Sick or Not Sick",body:`[Bradycardia Steps Summary](#/info/brdy-steps)

[Skip to the diagnosis list](#/node/brdy-triage)

**First minutes:**
- Monitor, blood pressure, SpO₂, glucose, temperature, IV access, pacing pads nearby.
- 12-lead ECG and a long rhythm strip: [read the strip](#/node/brdy-rhythm).
- **Hypotension, shock, chest pain, heart failure, fainting or confusion from the slow rate:** [treat now](#/node/brdy-unstable).
- **No pulse, or about to arrest:** [Bradycardic Arrest](#/tree/bradycardic-arrest).
- Low oxygen is a reversible cause: fix airway and breathing first. [1]
- A sinus rate below 50 counts as sinus bradycardia. [1] Treat the patient, not the number.

**⚠️ DO NOT MISS**
1. **Beta-blocker overdose** — Clue: ingestion or dose change, hypotension · Rule out: medication history, pill count, ECG · [Consult](#/tree/beta-blocker-od)
2. **BRASH syndrome** — Clue: AV nodal blocker, kidney injury, potassium even mildly high · Rule out: potassium and creatinine [2] · [Consult](#/tree/brash-syndrome)
3. **Calcium-channel blocker overdose** — Clue: hypotension with high glucose · Rule out: medication history, ECG · [Consult](#/tree/ccb-od)
4. **Complete or high-grade heart block** — Clue: P waves not conducting, fainting · Rule out: 12-lead ECG and monitoring [1] · [Consult](#/tree/heart-block)
5. **Digoxin toxicity** — Clue: digoxin use, kidney injury, ectopy with block · Rule out: digoxin level and potassium · [Consult](#/tree/digoxin-toxicity)
6. **Hyperkalemia** — Clue: kidney disease or dialysis, wide slow rhythm · Rule out: potassium and ECG now · [Consult](#/tree/potassium)
7. **Inferior myocardial infarction** — Clue: chest pain, nausea, ST changes in II, III, aVF · Rule out: serial ECGs and troponin · [Consult](#/tree/stemi)
8. **Pacemaker failure** — Clue: device patient with a rate below the programmed rate · Rule out: ECG, chest film, device check · [Consult](#/tree/pacemaker/node/pm-malfunction-start)
9. **Raised intracranial pressure** — Clue: high blood pressure, slow pulse, reduced consciousness · Rule out: CT head · [Consult](#/tree/brain-herniation)`,citation:[1,2],calculatorLinks:[{kind:"tree",id:"bradycardia-hub",node:"brdy-triage",label:"Skip to the diagnosis list"}],safetyLevel:"critical",next:"brdy-ask"},{id:"brdy-ask",type:"info",module:2,title:"Bradycardia — Five Questions",body:`Slow, forceful beats that the patient mainly feels as palpitations: see [Palpitations](#/tree/palpitations-hub).

1. **Low blood pressure, chest pain, heart failure, fainting or confusion because of the slow rate?**
- Yes: [treat now](#/node/brdy-unstable), then find the cause → **Heart: conduction, ischemia or device**

2. **Which drugs, eye drops, pesticides or overdoses?**
- A rate-slowing drug, opioid, sedative or poison → **Drug or poison**

3. **Kidney disease, dialysis, cold, slow thyroid or starvation?**
- Yes → **Potassium, hormone or temperature**

4. **Headache, high blood pressure with a slow pulse, spinal injury, or a faint with a clear trigger?**
- Yes → **Brain, spinal cord or reflex**

5. **Baby or child? Or a fit adult with no symptoms?**
- Baby or child → **Infant or child**
- Fit, asleep or an athlete, with a normal ECG apart from the rate → **Healthy slow pulse**`,citation:[1],next:"brdy-ddx"},{id:"brdy-rhythm",type:"info",module:2,title:"Read the Strip",summary:"Match P waves to QRS. Pads on for Mobitz II, high grade or complete block; atropine mainly helps block at the AV node.",body:`**What you see**

| Rhythm | On the strip |
|---|---|
| Sinus bradycardia | Sinus rate under 50 [1] |
| Junctional | Regular, narrow QRS; P absent or inverted; escape rate 40 to 60 [9][10] |
| First degree | PR over 200 ms; every P conducts [1] |
| Mobitz I | Single dropped beat; PR not constant around it [1] |
| Mobitz II | Single dropped beat; PR constant around it [1] |
| High grade | 2 or more P waves in a row not conducted; some conduction remains [1] |
| Complete | No AV conduction [1] |
| Slow atrial fibrillation | No P waves; irregular, slow. Slow and regular suggests AV conduction disease or drugs [1] |

**What it means for treatment** (only when the slow rate is causing harm)

| Rhythm | Atropine | Pacing |
|---|---|---|
| Sinus bradycardia | Reasonable [1] | Temporary, if severe and drugs fail [1] |
| Junctional | As for sinus node disease [1] | Temporary, if severe and drugs fail [1] |
| First degree | Not needed without symptoms; look for another cause | Not without symptoms [1] |
| Mobitz I | Reasonable [1] | Temporary, if drugs fail [1] |
| Mobitz II | Do not count on it; block is usually below the AV node [1] | Pads on; transvenous if drugs fail [1] |
| High grade or complete | Only for block thought to be at the AV node [1] | Pads on; transvenous if drugs fail [1] |
| Slow atrial fibrillation | No specific advice; treat drugs, potassium, thyroid | Temporary, if unstable and drugs fail [1] |

2:1 block cannot be called Mobitz I or II from the dropped beats alone. [1]

Digoxin toxicity: antibody fragments before pacing. Heart transplant without reinnervation: no atropine. [1][8]

**Go to**
- [Sinus bradycardia or junctional rhythm](#/tree/heart-block/node/hb-sinus)
- [First degree or Mobitz I](#/tree/heart-block/node/hb-nodal)
- [2:1 block](#/tree/heart-block/node/hb-two-one)
- [Mobitz II, high grade or complete block](#/tree/heart-block/node/hb-high)
- [Slow atrial fibrillation](#/tree/heart-block/node/hb-af)`,images:[{src:"images/bradycardia-hub/sinus-bradycardia.jpg",alt:"12-lead ECG of sinus bradycardia",caption:"Sinus bradycardia, 49/min: an upright P wave in lead II before every QRS. Image: Ewingdo / Wikimedia Commons, CC BY-SA 4.0.",sourceUrl:"https://commons.wikimedia.org/wiki/File:ECG_Sinus_Bradycardia_49_bpm.jpg",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"},{src:"images/bradycardia-hub/junctional-rhythm.jpg",alt:"12-lead ECG of a junctional rhythm",caption:"Junctional rhythm: slow, regular, narrow QRS with no visible P waves before the complexes. Image: Dhaval Desai, MD, MPH, CC BY-SA 4.0, converted to JPEG.",sourceUrl:"https://commons.wikimedia.org/wiki/File:ECG_of_Junctional_Rhythm.png",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"},{src:"images/bradycardia-hub/mobitz-1.jpg",alt:"Rhythm strips of Mobitz I second degree AV block",caption:"Mobitz I (Wenckebach). Top strip: the PR lengthens, then a P wave is dropped (3:2 conduction). Where only every other P wave conducts (2:1), that stretch alone cannot tell Mobitz I from Mobitz II. Image: Michael Rosengarten / ECGpedia, CC BY-SA 3.0, resized.",sourceUrl:"https://commons.wikimedia.org/wiki/File:E267_(CardioNetworks_ECGpedia).jpg",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"},{src:"images/bradycardia-hub/mobitz-2.jpg",alt:"Rhythm strips of 2:1 block and Mobitz II block",caption:"Top: 2:1 block, so Mobitz I and Mobitz II cannot be told apart. Bottom: Mobitz II. After three conducted beats a P wave is dropped, and the PR is the same just before and just after it. The QRS is narrow here; in Mobitz II it is often wide. Image: Michael Rosengarten / ECGpedia, CC BY-SA 3.0, resized.",sourceUrl:"https://commons.wikimedia.org/wiki/File:E000738_(CardioNetworks_ECGpedia).jpg",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"},{src:"images/bradycardia-hub/complete-heart-block-12lead.jpg",alt:"12-lead ECG of complete heart block",caption:"Complete heart block, ventricular rate about 41/min. The QRS complexes are regular, but the PR changes from beat to beat because the P waves are not conducted. Easiest to see in the lead II strip at the bottom. Image: Michael Rosengarten / ECGpedia, with permission from the site of Dr. Dean Jenkins, CC BY-SA 3.0, resized, compressed.",sourceUrl:"https://commons.wikimedia.org/wiki/File:E312_(CardioNetworks_ECGpedia).jpg",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}],citation:[1,8,9,10],safetyLevel:"warning",next:"brdy-ddx"},{id:"brdy-ddx",type:"info",module:2,title:"Bradycardia — Differential",body:s,citation:[1,2,3,4,5,6],next:"brdy-workup"},{id:"brdy-workup",type:"info",module:2,title:"Bradycardia — Workup",body:`**For everyone**
- 12-lead ECG with a long rhythm strip; compare with old tracings.
- Name the rhythm: [read the strip](#/node/brdy-rhythm).
- Blood pressure and perfusion, glucose, potassium, creatinine, temperature.
- Full medication list, including eye drops, supplements and recent dose changes.

**By group**

| Finding | Add |
|---|---|
| Ischemic symptoms or ST changes | Serial ECGs, right-sided leads, troponin |
| Drug or poison | Digoxin or lithium level, other levels as the history fits |
| Unexplained or high-grade block | TSH, magnesium, blood gas; Lyme serology where Lyme is possible [1] |
| Slow pulse with high blood pressure or reduced consciousness | CT head |
| Pacemaker or defibrillator | Chest film and device check |

**What results mean**
- Treat a wide or bizarre slow rhythm as possible hyperkalemia until the potassium is back.
- A mildly raised potassium does not exclude BRASH syndrome. [2][3]
- Mobitz II, high-grade and complete block need a monitored bed even without symptoms; without a reversible cause they need a permanent pacemaker. [1]
- A normal ECG now does not exclude an intermittent rhythm: a patient with symptoms still needs monitoring. [1]
- Cause unclear after these and the patient is well: [negative workup](#/node/brdy-negative).`,citation:[1,2,3],next:"brdy-triage"},{id:"brdy-negative",type:"result",module:2,title:"Negative Workup — Observe or Discharge",body:`**Observe or admit**
- Symptoms from the slow rate, fainting, hypotension or heart failure.
- Mobitz II, high-grade or complete block, or a new block you cannot explain.
- An overdose, a long-acting drug, kidney injury or an abnormal potassium.

**Discharge only when**
- No symptoms from the rate, and blood pressure and mental status are normal.
- The ECG shows sinus bradycardia or a benign vagal pattern, with no high-risk block.
- Potassium, kidney function and temperature are normal when checked, and no toxic exposure.

Sinus bradycardia or pauses from high vagal tone or sleep, without symptoms, do not need a pacemaker. [1]

**Return precautions**
Return now for fainting, near-fainting, chest pain, breathlessness, new confusion or unusual tiredness.

**Follow-up:** primary care or cardiology within 1 week, with ambulatory monitoring if symptoms recur.`,recommendation:"Discharge only a patient without symptoms, with a normal blood pressure and no high-risk block, toxin or electrolyte cause, with follow-up within 1 week.",citation:[1],safetyLevel:"warning",confidence:"consider"},{id:"brdy-triage",type:"question",module:3,title:"Bradycardia — What Fits Best?",body:"Take the most dangerous problem first. If it is ruled out, come back and take the next one.",options:[{label:"Unstable from the slow rate",description:"Hypotension, shock, chest pain, heart failure or confusion",next:"brdy-unstable",urgency:"critical"},{label:"Kidney disease, wide QRS or high potassium",description:"Hyperkalemia or BRASH syndrome",next:"brdy-potassium",urgency:"critical"},{label:"Drug or poison",description:"Overdose, dose change or exposure",next:"brdy-drug",urgency:"critical"},{label:"Infant or child",description:"Oxygenation and perfusion first",next:"brdy-child",urgency:"urgent"},{label:"Stable: pick a diagnosis",description:"Differential by findings, with consults",next:"brdy-ddx"},{label:"None of these fit, stable: well-appearing, no red flags",description:"Observe or discharge criteria",next:"brdy-negative"}],citation:[1],safetyLevel:"critical"},{id:"brdy-unstable",type:"result",module:3,title:"Unstable Bradycardia — Treat Now",body:`Doses are in the drug entries.

1. Fix airway, oxygenation and breathing; put on pacing pads.
2. [Atropine](#/drug/atropine/bradycardia).
3. No response: infusion of [Epinephrine](#/drug/epinephrine/symptomatic bradycardia) or [Dopamine](#/drug/dopamine/bradycardia), and transcutaneous pacing.
4. Arrange transvenous pacing and call cardiology.

Pacing step by step: [Emergency Pacing](#/tree/emergency-pacing).

**Digoxin or plant glycoside is the exception to pacing**
- Give [digoxin antibody fragments](#/tree/digoxin-toxicity) first. Pacing can trigger ventricular fibrillation. Wait until the fragments are in unless the patient is failing; if you must pace, use the lowest output that captures. [8]

**Atropine may not work**
- It acts at the AV node: Mobitz II or complete block with a wide QRS is usually below it, so do not delay pacing. [1]
- **Heart transplant:** do not use atropine without evidence of reinnervation. [1]

Look for the cause at the same time: potassium, ischemia, drugs, temperature, oxygen. [1]

No pulse, or about to arrest: [Bradycardic Arrest](#/tree/bradycardic-arrest).`,recommendation:"Atropine, then an epinephrine or dopamine infusion and pacing. Do not wait on atropine when the block is below the AV node. Digoxin toxicity: antibody fragments before pacing.",citation:[1,8],safetyLevel:"critical",confidence:"recommended",next:"brdy-ddx"},{id:"brdy-potassium",type:"result",module:3,title:"Potassium or BRASH — Treat the Membrane First",body:`- ECG and an urgent potassium, ideally on a blood gas.
- Wide or bizarre rhythm with kidney disease: give calcium and lower potassium without waiting for the laboratory: [Hyperkalemia](#/tree/potassium/node/k-hyper-step1).
- On a beta-blocker, diltiazem or verapamil with kidney injury: treat potassium, volume and rate together: [BRASH Syndrome drips](#/tree/brash-syndrome/node/brash-drips). [2]
- Call early for dialysis if potassium will not come down or the kidneys are not working.`,recommendation:"Calcium and potassium-lowering therapy for a wide slow rhythm; treat BRASH syndrome as one problem, not two.",images:[{src:"images/bradycardia-hub/hyperkalemia-wide-slow.jpg",alt:"12-lead ECG with a slow wide rhythm and peaked T waves in hyperkalemia",caption:"Hyperkalemia with BRASH, potassium 8.6 mmol/L. Slow and wide (39/min, QRS 173 ms) with tall, narrow, peaked T waves. The authors read complete heart block with a ventricular escape; P waves are hard to see on this copy. Image: Diribe N, Le J. West J Emerg Med: Clin Pract Cases Emerg Med 2019, CC BY 4.0.",sourceUrl:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6682249/",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"}],citation:[2,3],safetyLevel:"critical",confidence:"recommended",next:"brdy-ddx"},{id:"brdy-drug",type:"result",module:3,title:"Drug or Poison — Antidote First, Pacing Ready",body:`Call the poison center. If symptoms are severe, have pacing ready while the antidote goes in. Digoxin is the exception. [1]

- [Beta-blocker overdose](#/tree/beta-blocker-od): glucagon, high-dose insulin. [1]
- [Calcium-channel blocker overdose](#/tree/ccb-od): calcium, high-dose insulin. [1]
- [Digoxin or plant glycoside](#/tree/digoxin-toxicity): digoxin antibody fragments first. Pacing can trigger ventricular fibrillation in digoxin toxicity. Wait until the fragments are in unless the patient is failing; if you must pace, use the lowest output that captures. [1][8]
- [Organophosphate or cholinergic](#/tree/cholinergic-toxicity): decontaminate, atropine, pralidoxime.
- [Opioid](#/tree/opioid-toxicity): ventilate and give naloxone.
- [Clonidine or guanfacine](#/tree/clonidine-toxicity): airway and breathing first, stimulation, fluids; atropine if unstable (response may be brief); naloxone is often tried; monitored bed. [4][5]

Doses are in each consult. Adult doses do not apply to children. For a child with a calcium-channel blocker, use the [pediatric doses](#/tree/ccb-od/node/ccb-pediatric).`,recommendation:"Match the antidote to the drug and have pacing ready. In digoxin toxicity, give antibody fragments before pacing.",images:[{src:"images/digoxin-toxicity/digoxin-ecg.jpg",alt:"12-lead ECG with scooped ST depression from digoxin",caption:"Digoxin effect: scooped ST depression in I, II, III, aVF, V5 and V6, with sinus bradycardia about 45/min and a long PR (about 0.3 s, best seen in V1 and V2). Scooped ST segments show digoxin use; they do not by themselves mean toxicity. Image: James Heilman, MD, CC BY-SA 3.0.",sourceUrl:"https://commons.wikimedia.org/wiki/File:DigToxCrop.jpg",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}],citation:[1,4,5,8],safetyLevel:"critical",confidence:"recommended",next:"brdy-ddx"},{id:"brdy-child",type:"result",module:3,title:"Slow Pulse in a Child — Breathe for Them First",body:`- Full pathway: [Pediatric Bradycardia](#/tree/pediatric-bradycardia).
- In a child, think low oxygen and poor ventilation first. Open the airway and ventilate.
- Heart rate still below 60 with poor perfusion after oxygen and ventilation: start chest compressions, then epinephrine. Atropine is for a vagal cause or primary AV block. [7]
- Check perfusion, glucose and temperature.
- Newborn: [Neonatal Resuscitation](#/tree/neonatal-resus).
- Poor perfusion or weight-based numbers: [Pediatric Resuscitation Numbers](#/tree/pedi-resus-numbers).
- Think about swallowed pills, head injury (including inflicted) and congenital heart block: [abuse screen](#/tree/nat-screening).
- Swallowed a calcium-channel blocker (diltiazem, verapamil, amlodipine): adult doses do not apply. Use the [pediatric doses](#/tree/ccb-od/node/ccb-pediatric).`,recommendation:"Oxygenate and ventilate first, then look for the cause; use pediatric weight-based numbers.",citation:[7],safetyLevel:"critical",confidence:"recommended",next:"brdy-ddx"}],w=[{text:"Unstable bradycardia: atropine, then epinephrine or dopamine infusion and pacing; do not delay pacing when atropine fails. Digoxin toxicity is the exception: antibody fragments before pacing.",nodeId:"brdy-unstable"},{text:"Wide slow rhythm with kidney disease: treat as hyperkalemia until the potassium is back.",nodeId:"brdy-potassium"},{text:"Heart transplant without reinnervation: do not use atropine.",nodeId:"brdy-unstable"},{text:"Child with a slow pulse: oxygenate and ventilate first.",nodeId:"brdy-child"}],y=v.length,z=["Sick Check","Ask & Workup","Next Step"],F=[{num:1,text:"Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay: Executive Summary. Circulation. 2019;140:e333-e381. doi:10.1161/CIR.0000000000000627."},{num:2,text:"Farkas JD, Long B, Koyfman A, Menson K. BRASH syndrome: bradycardia, renal failure, AV blockade, shock, and hyperkalemia. J Emerg Med. 2020;59(2):216-223. PMID 32565167."},{num:3,text:"Majeed H, Khan U, Khan AM, et al. BRASH syndrome: a systematic review of reported cases. Curr Probl Cardiol. 2023;48(6):101663. PMID 36842470."},{num:4,text:"Vaid RA, Shakeri S, Conners GP. Pediatric clonidine toxicity: a review. Pediatr Emerg Care. 2025;41(12):969-975. PMID 41292070."},{num:5,text:"Duong C, Lovett C, Downes MA, Isbister GK. Reality of clonidine poisoning in children and adolescents. J Paediatr Child Health. 2023;59(6):827-832. PMID 37036115."},{num:6,text:"Huang Y, Deng J, Liu J, et al. Autoimmune congenital heart block: a case report and review of the literature related to pathogenesis and pregnancy management. Arthritis Res Ther. 2024;26(1):8. PMID 38167489."},{num:7,text:"Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(suppl 2):S479-S537. doi:10.1161/CIR.0000000000001368"},{num:8,text:"Taboulet P, Baud FJ, Bismuth C, Vicaut E. Acute digitalis intoxication: is pacing still appropriate? J Toxicol Clin Toxicol. 1993;31(2):261-273. PMID: 8492339."},{num:9,text:"Da Costa D, Brady WJ, Edhouse J. Bradycardias and atrioventricular conduction block. BMJ. 2002;324(7336):535-538. doi:10.1136/bmj.324.7336.535. https://pmc.ncbi.nlm.nih.gov/articles/PMC1122450/"},{num:10,text:"Kim GS, Uhm JS, Kim TH, et al. Junctional bradycardia is a potential risk factor of stroke. BMC Neurol. 2016;16:113. doi:10.1186/s12883-016-0645-9. https://pmc.ncbi.nlm.nih.gov/articles/PMC4959053/"}];export{y as BRADYCARDIA_HUB_NODE_COUNT,v as BRADYCARDIA_HUB_NODES,z as BRADYCARDIA_HUB_MODULE_LABELS,w as BRADYCARDIA_HUB_CRITICAL_ACTIONS,F as BRADYCARDIA_HUB_CITATIONS};
