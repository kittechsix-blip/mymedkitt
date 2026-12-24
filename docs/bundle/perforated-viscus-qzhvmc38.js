import"./shared-qab3xfew.js";var i=[{text:"Call the surgeon for peritonitis or free air; do not hold the call for more tests",nodeId:"perf-start"},{text:"A normal upright film does not exclude perforation: get CT",nodeId:"perf-imaging"},{text:"Give broad-spectrum antibiotics early, within 1 hour in septic shock",nodeId:"perf-antibiotics"},{text:"An older or steroid-treated patient can perforate with a soft belly",nodeId:"perf-occult"}],e=[{id:"perf-start",type:"info",module:1,title:"Perforated Viscus: Act Now",body:`[Perforated Viscus Steps Summary](#/info/perforated-viscus-steps)

**When to think of it** [1]

• Sudden severe abdominal pain
• Local or diffuse peritonitis, rigid abdomen
• Free air on a film or CT
• Pain, distension or fever after endoscopy [5]

**Peritonitis is present in only about two thirds.** A contained or sealed leak can have a soft belly. [1]

**First minutes**

• Monitor, two large IVs, lactate, blood gas, blood cultures [1][3]
• Nothing by mouth
• Call the surgeon now if there is peritonitis, shock or free air [1]`,citation:[1,3,5],next:"perf-resus",summary:"Peritonitis, shock or free air: resuscitate and call the surgeon now",safetyLevel:"critical"},{id:"perf-resus",type:"info",module:1,title:"Resuscitate While You Image",body:`**Fluids and pressure**

• Sepsis with hypoperfusion or shock: at least 30 mL/kg IV crystalloid in the first 3 hours, reassessing as you go [3]
• Septic shock: [Norepinephrine](#/drug/norepinephrine) first; target MAP 65 mmHg [3]
• Follow urine output (0.5 mL/kg/h or more) and lactate clearance [1]
• [Shock Index](#/calculator/shock-index)

**Alongside**

• Antibiotics now if septic: [Antibiotics](#/node/perf-antibiotics)
• Nasogastric tube to decompress the stomach [1]
• IV proton pump inhibitor when an ulcer is possible: [Pantoprazole](#/drug/pantoprazole/perforated viscus) [1]
• Treat pain; type and screen; tell the surgeon about anticoagulants and steroids`,citation:[1,3,7],next:"perf-imaging",summary:"Fluids, norepinephrine for shock, antibiotics, stomach tube and surgeon in parallel",safetyLevel:"critical"},{id:"perf-imaging",type:"question",module:2,title:"What does imaging show?",body:`**CT abdomen and pelvis is the test** [1]

• Look for free air, free fluid, wall thickening, fat stranding and leaking oral contrast
• Free air not seen but suspicion remains: add water-soluble contrast by mouth or stomach tube [1]
• Up to 12% of perforations can have a normal CT [1]

**Upright chest or abdominal film** [1]

• Use it when CT is not promptly available
• Shows free air in only 30-85% of perforations; a normal film does not exclude it
• Left lateral decubitus film is about as accurate if the patient cannot sit up

Free air on a film with a clear story and peritonitis is enough to operate. Do not delay the surgeon for CT. [1]`,citation:[1],options:[{label:"Free air, leak or peritonitis",description:"Operative disease until the surgeon says otherwise",next:"perf-antibiotics",urgency:"critical"},{label:"Small contained leak, stable, little tenderness",description:"Surgeon decides whether it can be watched",next:"perf-contained",urgency:"urgent"},{label:"CT negative, suspicion remains",description:"Older, on steroids or immunosuppressed, or a story that fits",next:"perf-occult",urgency:"urgent"},{label:"Another diagnosis found",next:"perf-other"}],summary:"CT finds it and the source; a normal upright film does not exclude it",safetyLevel:"critical"},{id:"perf-antibiotics",type:"info",module:3,title:"Antibiotics for Perforation",body:`Cover gram-negative, gram-positive and anaerobic bacteria. Septic shock: give immediately, within 1 hour. Draw cultures first only if this does not delay the dose. [1][3]

| Patient | Regimen |
|---|---|
| Critically ill | [Piperacillin-tazobactam](#/drug/piperacillin-tazobactam/perforated viscus) 4.5 g IV every 6 hours [2] |
| Stable, not critically ill | [Ceftriaxone](#/drug/ceftriaxone/perforated viscus) 2 g IV daily plus [Metronidazole](#/drug/metronidazole/perforated viscus) 500 mg IV every 6 hours [2] |
| Beta-lactam allergy, not critically ill | Ciprofloxacin 400 mg IV every 8 hours plus metronidazole 500 mg IV every 6 hours [2] |
| Critically ill with ESBL risk | Meropenem 1 g IV every 8 hours [2] |

The piperacillin-tazobactam label dose for abdominal infection is 3.375 g every 6 hours; lower it for creatinine clearance of 40 or less after the first dose. [6]

Healthcare-associated infection: broaden with the surgeon and pharmacy. [2]

**Antifungal: not routine** [1][4]

• Consider if immunocompromised, elderly with major illness, long ICU stay or infection not resolving [1]
• Critically ill: an echinocandin [4]
• Otherwise, no recent azole: [Fluconazole](#/drug/fluconazole/perforated viscus) 800 mg, then 400 mg daily [8]`,citation:[1,2,3,4,6,8],next:"perf-source",summary:"Gram-negative, gram-positive and anaerobic cover now; antifungal only if high risk",safetyLevel:"critical"},{id:"perf-source",type:"question",module:3,title:"Where is the hole?",body:"Use the CT and the history. If the source is unknown and there is peritonitis, the surgeon explores; do not wait to localize it. [1][2]",citation:[1,2],options:[{label:"Stomach or duodenum",description:"Ulcer, NSAIDs, steroids, possible gastric cancer",next:"perf-surgery",urgency:"critical"},{label:"Small bowel",description:"Ischemia, strangulation, Crohn disease, trauma",next:"perf-smallbowel",urgency:"critical"},{label:"Colon",description:"Diverticulitis, cancer",next:"perf-colon",urgency:"critical"},{label:"After colonoscopy",description:"Call the endoscopist and the surgeon",next:"perf-endoscopy",urgency:"urgent"}],summary:"Name the source if CT can, but never delay surgery to find it"},{id:"perf-surgery",type:"result",module:4,title:"Surgery Now: Stomach or Duodenum",body:`**Operate for** [1]

• Significant free air
• Contrast leaking outside the bowel
• Signs of peritonitis

**Timing** [1]

• As soon as possible, above all with late presentation or age over 70
• In the first 24 hours after admission, each hour of delay lowered survival by 2.4% in a Danish cohort

**Do not** send a perforated ulcer for endoscopic clips or stenting as routine care. [1]

**Tell the surgeon**: onset time, shock and lactate, CT findings, antibiotic and time given, NSAIDs, steroids, anticoagulants, last meal.

No surgeon or ICU here: start treatment and transfer now.

Ulcer care after repair: [Peptic Ulcer Disease](#/tree/peptic-ulcer-disease). Bleeding ulcer: [Upper GI Bleed](#/tree/upper-gi-bleed).`,recommendation:"Emergency surgery for peritonitis, significant free air or contrast leak. Resuscitate and give antibiotics without delaying the operating room.",citation:[1],confidence:"definitive",safetyLevel:"critical"},{id:"perf-smallbowel",type:"result",module:4,title:"Surgery Now: Small Bowel",body:`Surgery is the treatment of choice. [2]

**Look for the cause** [2]

• Mesenteric or strangulation ischemia: [Mesenteric Ischemia](#/tree/mesenteric-ischemia), [Bowel Obstruction](#/tree/bowel-obstruction-volvulus)
• Crohn disease
• Travel or residence where typhoid or tuberculosis is common
• NSAIDs, potassium chloride, steroids, chemotherapy, radiation
• Blunt abdominal trauma, including late perforation from a seat belt injury`,recommendation:"Admit to surgery for operation. Continue resuscitation and antibiotics.",citation:[2],confidence:"definitive",safetyLevel:"critical"},{id:"perf-colon",type:"result",module:4,title:"Colon Perforation",body:`**Diffuse peritonitis or free perforation**: emergency surgery and antibiotics. [2]

**Diverticular source**: size of abscess and amount of air decide between drainage, antibiotics and surgery. Use [Diverticulitis](#/tree/diverticulitis).

**Possible cancer**: perforated colon cancer needs an operation that treats both the peritonitis and the tumor. [2]`,recommendation:"Surgical consult for every colon perforation. Diffuse peritonitis goes to the operating room.",citation:[2],confidence:"recommended",safetyLevel:"critical"},{id:"perf-endoscopy",type:"result",module:4,title:"Perforation After Colonoscopy",body:`**Work up** pain, tenderness, distension, fever or rectal bleeding after colonoscopy. A normal film with ongoing suspicion needs contrast CT. [5]

**Surgical consult for every case.** [5]

**Operate for** [5]

• Peritonitis, sepsis or worsening
• Large perforation, poor bowel prep, or colon disease that needs surgery
• Transplant or immunosuppressed patient
• Failed nonoperative care

**Nonoperative care** only if hemodynamically stable, no sepsis, localized pain and no free fluid: nothing by mouth, IV fluids, broad antibiotics, repeat exam and imaging every 3-6 hours. [5]

**Endoscopic clip closure**: during the procedure or within 4 hours, with adequate prep. [5]

After upper endoscopy with chest or neck symptoms: [Esophageal Rupture](#/tree/esophageal-rupture).`,recommendation:"Admit with surgery and the endoscopist. Operate for peritonitis, sepsis or a large perforation.",citation:[5],confidence:"recommended",safetyLevel:"critical"},{id:"perf-contained",type:"result",module:4,title:"Contained or Sealed Leak",body:`Do not choose this yourself; the surgeon decides. [1]

**Ulcer: only if the water-soluble contrast study shows the hole has sealed.** Routine nonoperative care is advised against. Patients over 70 are less likely to succeed. [1]

**What it includes** [1]

• Nothing by mouth, IV fluids, stomach tube
• IV proton pump inhibitor and IV antibiotics: [Antibiotics](#/node/perf-antibiotics)
• Repeat exams and labs, with the operating room ready
• Endoscopy in 4-6 weeks

Worse pain, peritonitis, fever or shock: [Surgery](#/node/perf-surgery).`,recommendation:"Admit to surgery for close watching only when the leak is proven sealed. Operate if the patient does not improve.",citation:[1],confidence:"consider",safetyLevel:"warning"},{id:"perf-occult",type:"info",module:2,title:"Soft Belly or Negative CT",body:`**Who hides it**

• Contained or sealed leak: exam may be equivocal or nearly normal [1]
• Older, frail, on steroids or immunosuppressed: pain, fever and guarding can be muted, so image early

**Next**

• Review the CT with the radiologist for small bubbles and fluid
• Repeat CT with water-soluble contrast by mouth or stomach tube [1]
• Admit for repeat exams and lactate, with a surgeon involved
• Look for [Mesenteric Ischemia](#/tree/mesenteric-ischemia), [Acute Pancreatitis](#/tree/acute-pancreatitis) and inferior [STEMI](#/tree/stemi)

If peritonitis develops, go to [Surgery](#/node/perf-surgery).`,citation:[1],next:"perf-other",summary:"A negative CT with a worrying story means contrast CT, admission and repeat exams",safetyLevel:"warning"},{id:"perf-other",type:"result",module:4,title:"No Perforation Found",body:`**Before discharge**

• Pain settled, repeat exam benign, vital signs normal, eating and drinking
• Older, steroid-treated or immunosuppressed with unexplained pain: admit or observe

**Return now** for worse or spreading pain, a hard belly, fever, vomiting, black stool or fainting.

See again within 24 hours if pain persists.

Keep looking: [Abdominal Pain](#/tree/abdominal-pain-hub), [Epigastric Pain](#/tree/acute-dyspepsia-epigastric-hub).`,recommendation:"Treat the diagnosis found. Do not discharge ongoing unexplained abdominal pain in a high-risk patient.",citation:[1],confidence:"consider"}],t=e.length,n=["Resuscitate","Confirm","Treat","Disposition"],o=[{num:1,text:"Tarasconi A, Coccolini F, Biffl WL, et al. Perforated and bleeding peptic ulcer: WSES guidelines. World J Emerg Surg. 2020;15:3. https://pmc.ncbi.nlm.nih.gov/articles/PMC6947898/"},{num:2,text:"Sartelli M, Chichom-Mefire A, Labricciosa FM, et al. The management of intra-abdominal infections from a global perspective: 2017 WSES guidelines. World J Emerg Surg. 2017;12:29. https://pmc.ncbi.nlm.nih.gov/articles/PMC5504840/"},{num:3,text:"Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47:1181-1247. https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/"},{num:4,text:"Solomkin JS, Mazuski JE, Bradley JS, et al. Diagnosis and management of complicated intra-abdominal infection in adults and children: guidelines by the Surgical Infection Society and IDSA. Clin Infect Dis. 2010;50:133-164. https://academic.oup.com/cid/article/50/2/133/327316"},{num:5,text:"de'Angelis N, Di Saverio S, Chiara O, et al. 2017 WSES guidelines for the management of iatrogenic colonoscopy perforation. World J Emerg Surg. 2018;13:5. https://pmc.ncbi.nlm.nih.gov/articles/PMC5784542/"},{num:6,text:"Piperacillin and tazobactam for injection, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2c8f06a2-49b2-4169-94ef-182d13d248bf"},{num:7,text:"Pantoprazole sodium for injection, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=014f9762-6948-46b7-8659-5c89f35ad8bf"},{num:8,text:"Pappas PG, Kauffman CA, Andes DR, et al. Clinical practice guideline for the management of candidiasis: 2016 update by IDSA. Clin Infect Dis. 2016;62:e1-e50. https://www.idsociety.org/practice-guideline/candidiasis/"}];export{t as PERFORATED_VISCUS_NODE_COUNT,e as PERFORATED_VISCUS_NODES,n as PERFORATED_VISCUS_MODULE_LABELS,i as PERFORATED_VISCUS_CRITICAL_ACTIONS,o as PERFORATED_VISCUS_CITATIONS};
