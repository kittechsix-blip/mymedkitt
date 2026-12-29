import"./shared-x43f9v0e.js";var e=[{id:"acute-pancreatitis-ranson-start",type:"info",module:1,title:"Ranson Criteria: When to Use It",body:`**Ranson is a 48-hour score. Admission items alone are not a final score.** [22][23][24]

**Which tool, when:**
• **First 24 h:** BISAP (five items, within 24 h) [4]
• **Any time:** Revised Atlanta. Organ failure drives classification and management [3]
• **48 h:** full Ranson score (5 admission items plus 5 or 6 at 48 h) [22][23][24]

**Ranson 3 or higher is commonly taught as severe.** This is a teaching convention, not a sourced cutoff. Do not act on it as an instruction on its own.

**Ranson does not direct therapy.** Read the item breakdown together with Atlanta organ-failure status.

**Open the [Ranson calculator](#/calculator/ranson).**`,citation:[3,4,22,23,24],calculatorLinks:[{id:"ranson",label:"Ranson Criteria"}],next:"acute-pancreatitis-ranson-variant"},{id:"acute-pancreatitis-ranson-variant",type:"question",module:1,title:"Which Ranson Cutoffs Apply?",body:`Ranson's non-gallstone cutoffs and gallstone cutoffs differ. The non-gallstone set is taken from the 1976 abstract [23]. The gallstone set is attributed to the 1982 review [24] and is provisional.

**Rule:** use the gallstone set only when a biliary cause is confirmed. If the biliary cause is not confirmed, including when the etiology is unknown, use the non-gallstone set.

The calculator scores one set per run.`,citation:[23,24],options:[{label:"Gallstone etiology",description:"Biliary cause confirmed, for example stones on US, CT or ERCP. Gallstone cutoffs (provisional).",next:"acute-pancreatitis-ranson-admit-gs"},{label:"Non-gallstone etiology",description:"Biliary cause not confirmed (includes unknown etiology), or alcohol, hypertriglyceridemia, post-ERCP, drug, other. Non-gallstone cutoffs.",next:"acute-pancreatitis-ranson-admit-ng"}]},{id:"acute-pancreatitis-ranson-admit-gs",type:"info",module:1,title:"Admission Items: Gallstone Cutoffs",body:`**Gallstone set (provisional). Score each item 1 point if over the cutoff:** [24]
• Age >70 years
• WBC >18,000/mm³
• Glucose >220 mg/dL
• LDH >400 IU/L
• AST >250 (units not verified for this set; the 1976 Sigma-Frankel units belong to the non-gallstone set). Other teaching uses a lower value. Confirm the value and its units with the lab before entering it.

**Gallstone cutoffs are provisional.** The AST cutoff, the base-deficit cutoff and the BUN rule for the 48-hour items differ across references. Show the total only with that caveat.

**Admission items are incomplete alone.** Enter them in the [Ranson calculator](#/calculator/ranson) with the gallstone switch on. Leave the 48-hour items for later.`,citation:[24],calculatorLinks:[{id:"ranson",label:"Ranson Criteria"}],next:"acute-pancreatitis-ranson-48h"},{id:"acute-pancreatitis-ranson-admit-ng",type:"info",module:1,title:"Admission Items: Non-Gallstone Cutoffs",body:`**Score each item 1 point if over the cutoff:** [22][23]
• Age >55 years
• WBC >16,000/mm³
• Glucose >200 mg/dL
• LDH >350 IU/L
• AST >250 Sigma-Frankel units/100 mL (1976 abstract units; convert per lab)

**Admission items are incomplete alone.** Enter them in the [Ranson calculator](#/calculator/ranson) with the gallstone switch off. Leave the 48-hour items for later.`,citation:[22,23],calculatorLinks:[{id:"ranson",label:"Ranson Criteria"}],next:"acute-pancreatitis-ranson-48h"},{id:"acute-pancreatitis-ranson-48h",type:"info",module:1,title:"48-Hour Items",body:`**Score each item 1 point at 48 hours:** [22][23][24]

**Non-gallstone (6 items):**
• Hematocrit fall >10%
• BUN rise >5 mg/dL (1976 abstract). The "after IV hydration" qualifier comes from secondary summaries, not the primary abstract.
• Serum calcium <8 mg/dL (<2.0 mmol/L)
• PaO₂ <60 mmHg
• Base deficit >4 mEq/L
• Sequestered fluid >6 L

**Gallstone set (provisional; 5 items, no PaO₂ item):**
• Hematocrit fall >10%
• BUN rise >2 mg/dL (provisional; not confirmed against the primary text).
• Serum calcium <8 mg/dL
• Base deficit: one reference gives >4 mEq/L. Other teaching gives >5 mEq/L. Both shown; the sources differ.
• Sequestered fluid >4 L (provisional)

**Any 48-hour value missing = score is incomplete. Do not quote a total.**`,citation:[22,23,24],calculatorLinks:[{id:"ranson",label:"Ranson Criteria"}],next:"acute-pancreatitis-ranson-total"},{id:"acute-pancreatitis-ranson-total",type:"question",module:1,title:"Ranson Total at 48 Hours",body:`**Total = admission items + 48-hour items.** Maximum 11 (non-gallstone) or 10 (gallstone).

**Pick the band the total falls in.** These are commonly used bands, not a sourced cutoff set.

**The band does not set severity alone.** Atlanta organ-failure status is separate. [3]`,citation:[3],options:[{label:"0-2 points",description:"Lowest band",next:"acute-pancreatitis-ranson-result-low"},{label:"3-4 points",description:"Commonly taught as severe (teaching convention, not sourced)",next:"acute-pancreatitis-ranson-result-moderate",urgency:"urgent"},{label:"5-6 points",description:"Band only",next:"acute-pancreatitis-ranson-result-high",urgency:"critical"},{label:"7 or more points",description:"Top band (maximum 11 or 10)",next:"acute-pancreatitis-ranson-result-very-high",urgency:"critical"}]},{id:"acute-pancreatitis-ranson-result-low",type:"result",module:1,title:"Ranson 0-2 at 48 Hours",body:`**Band 0-2 at 48 h (commonly used band).** Mortality figures are not reproduced in this module.

**Still governs:**
• Atlanta organ-failure status. Persistent organ failure >48 h = severe, regardless of score [3]
• Re-score if the 48-hour data change`,recommendation:"Ranson 0-2 at 48 h: lowest band. Do not de-escalate on the score alone. Atlanta organ-failure status governs.",confidence:"recommended",citation:[3]},{id:"acute-pancreatitis-ranson-result-moderate",type:"result",module:1,title:"Ranson 3-4 at 48 Hours",body:`**Band 3-4 at 48 h (commonly used band).** Commonly taught as severe. This is a teaching convention, not a sourced cutoff. Mortality figures are not reproduced in this module.

**Classify with Atlanta organ-failure status, not the score alone.** [3]
• Check organ failure and local complications ([Complications](#/node/ap-complications-q))
• Severe pathway, reference only: [Severe AP: critical care](#/node/ap-severe-resus)

**Escalation threshold: not set by a sourced reference here. Follow local protocol.**`,recommendation:"Ranson 3-4 at 48 h: commonly taught as severe, not a sourced cutoff. Classify by Atlanta organ-failure status. Escalation threshold per local protocol.",confidence:"recommended",citation:[3]},{id:"acute-pancreatitis-ranson-result-high",type:"result",module:1,title:"Ranson 5-6 at 48 Hours",body:`**Band 5-6 at 48 h (commonly used band).** Mortality figures are not reproduced in this module.

**Classify with Atlanta organ-failure status.** [3]
• Check organ failure and local complications ([Complications](#/node/ap-complications-q))
• Severe pathway, reference only: [Severe AP: critical care](#/node/ap-severe-resus)
• Disposition, reference only: [Disposition](#/node/ap-dispo-complicated)

**Escalation threshold: not set by a sourced reference here. Follow local protocol.**`,recommendation:"Ranson 5-6 at 48 h: band only. Classify by Atlanta organ-failure status. Escalation threshold per local protocol.",confidence:"recommended",citation:[3]},{id:"acute-pancreatitis-ranson-result-very-high",type:"result",module:1,title:"Ranson 7 or More at 48 Hours",body:`**Top band: total 7 or more at 48 h.** Maximum 11 (non-gallstone) or 10 (gallstone). Older-series mortality figures are not reproduced in this module.

**Classify with Atlanta organ-failure status.** [3]
• Check organ failure and local complications ([Complications](#/node/ap-complications-q))
• Disposition, reference only: [Disposition](#/node/ap-dispo-complicated)
• Re-check each item against the chart before quoting the total

**Escalation threshold: not set by a sourced reference here. Follow local protocol.**`,recommendation:"Ranson 7 or more at 48 h: top band. Classify by Atlanta organ-failure status. Escalation threshold per local protocol.",confidence:"recommended",citation:[3]}],t=[{num:22,text:"Ranson JH, Rifkind KM, Roses DF, Fink SD, Eng K, Spencer FC. Prognostic signs and the role of operative management in acute pancreatitis. Surg Gynecol Obstet. 1974;139(1):69-81. PMID 4834279."},{num:23,text:"Ranson JH, Rifkind KM, Turner JW. Prognostic signs and nonoperative peritoneal lavage in acute pancreatitis. Surg Gynecol Obstet. 1976;143(2):209-219. PMID 941075."},{num:24,text:"Ranson JH. Etiological and prognostic factors in human acute pancreatitis: a review. Am J Gastroenterol. 1982;77(9):633-638. PMID 7051819."}];var a=[{id:"ap-start",type:"info",module:1,title:"Acute Pancreatitis",body:`[Acute Pancreatitis Steps Summary](#/info/ap-summary) — diagnosis, severity, resuscitation, complications.

**Diagnosis requires 2 of 3 criteria:** [1][2]
• Characteristic abdominal pain (epigastric, radiating to back, sudden onset)
• Serum lipase (or amylase) >3× upper limit of normal
• Imaging evidence on CT, MRI, or ultrasound

**Key Principles:**
• Most cases are mild and self-limiting
• Early severity stratification guides disposition
• Avoid excessive fluid resuscitation (recent evidence)
• Delayed intervention for necrotizing pancreatitis
• Same-admission cholecystectomy for gallstone pancreatitis`,images:[{src:"images/acute-pancreatitis/pancreatitis-ct.jpg",alt:"Axial CT scan showing acute exudative pancreatitis with peripancreatic fluid collections and fat stranding around an edematous pancreas",caption:"Acute pancreatitis CT (axial) — peripancreatic fat stranding and fluid collections. CT reserved for diagnostic uncertainty or suspected complications (necrosis, pseudocyst, abscess) — not required for initial diagnosis. (CC BY-SA 3.0, Hellerhoff)"}],citation:[1,2],calculatorLinks:[{id:"bisap",label:"BISAP Score"},{id:"atlanta-severity",label:"Atlanta Classification"}],next:"ap-severity",summary:"Diagnose with 2 of 3: epigastric pain, lipase >3x ULN, imaging — most cases mild and self-limiting",skippable:!0},{id:"ap-severity",type:"question",module:1,title:"Severity Assessment",body:`**Revised Atlanta Classification (2012):** [3]

Assess for organ failure using Modified Marshall Score:
• **Respiratory:** PaO₂/FiO₂ ratio
• **Renal:** Creatinine
• **Cardiovascular:** SBP (fluid-responsive vs vasopressor-dependent)

**BISAP Score** (within 24h of admission): [4]
• BUN >25 mg/dL
• Impaired mental status (GCS <15)
• SIRS (≥2 criteria)
• Age >60 years
• Pleural effusion

**BISAP ≥3:** 12-30% mortality risk

**Ranson Criteria** (admission + 48 h): [Ranson Criteria](#/node/acute-pancreatitis-ranson-start)`,citation:[3,4],calculatorLinks:[{id:"bisap",label:"BISAP Score"},{id:"modified-marshall",label:"Modified Marshall Score"},{id:"ranson",label:"Ranson Criteria"}],options:[{label:"Mild — No Organ Failure",description:"No organ failure, no local/systemic complications",next:"ap-mild-resus"},{label:"Moderately Severe",description:"Transient organ failure (<48h) OR local complications",next:"ap-moderate-resus",urgency:"urgent"},{label:"Severe — Persistent Organ Failure",description:"Organ failure >48 hours; mortality ~17-30%",next:"ap-severe-resus",urgency:"critical"}],summary:"Atlanta Classification: mild (no OF), moderate (transient OF <48h), severe (persistent OF >48h, 17-30% mortality)"},{id:"ap-mild-resus",type:"info",module:2,title:"Mild AP — Initial Management",body:`**Fluid Resuscitation:** [5][6]
• **Lactated Ringer's preferred** over NS (reduced inflammation)
• Moderate approach: 3-4 L in first 24 hours
• Initial bolus: 10 mL/kg over 2 hours if hypovolemic
• Maintenance: ~1.5 mL/kg/hr
• Avoid net positive >3-4 L (overresuscitation harmful)

**Monitoring Goals:**
• Urine output >0.5 mL/kg/hr
• Decreasing BUN
• Improving hematocrit (Hct >44% is poor prognostic sign)

**Pain Control:**
• Opioids are safe and effective
• No evidence that morphine worsens AP

**Nutrition:**
• Early oral feeding within 24-48h as tolerated
• Start with low-fat solid diet (no stepwise progression needed)
• No need to wait for pain resolution or normalized enzymes`,citation:[5,6],calculatorLinks:[{id:"ap-fluid-rate",label:"Fluid Rate Calculator"}],next:"ap-etiology",summary:"LR 3-4L/24h (not aggressive), early PO feeding within 24-48h, opioids safe for pain — morphine OK"},{id:"ap-moderate-resus",type:"info",module:2,title:"Moderate AP — Resuscitation",body:`**Aggressive Monitoring Required:** [5][7]

**Fluids:**
• LR preferred; avoid NS (hyperchloremic acidosis)
• Start LR 1.5 mL/kg/hr; give a 10 mL/kg bolus only if hypovolemic (WATERFALL). Then goal-directed: titrate to UOP, BUN, Hct
• Consider early norepinephrine if fluid-refractory hypotension
• Avoid excessive crystalloid (increases abdominal compartment pressure)

**Nutrition:**
• **Enteral nutrition** prevents infectious complications [8]
• Nasogastric route equivalent to nasojejunal (easier)
• Start within 24-48 hours if no ileus
• Avoid TPN unless enteral not tolerated

**ICU Consideration:**
• Monitor for progression to severe disease
• Serial abdominal exams
• Trending lactate, BUN, inflammatory markers`,citation:[5,7,8],next:"ap-etiology",summary:"Enteral nutrition prevents infections, NG equivalent to NJ — start within 24-48h, avoid TPN"},{id:"ap-severe-resus",type:"info",module:2,title:"Severe AP — Critical Care",body:`**ICU Admission Required** [7][9]

**Hemodynamic Support:**
• Goal MAP ≥65 mmHg
• Early norepinephrine if fluid-refractory
• Avoid excessive crystalloid (worsens outcomes)
• Consider POCUS for fluid responsiveness

**Respiratory Support:**
• High flow nasal cannula or BiPAP for hypoxemia
• Low threshold for intubation if declining
• Lung-protective ventilation if ARDS develops

**Abdominal Compartment Syndrome:**
• Measure bladder pressure if tense abdomen
• >20 mmHg with organ dysfunction = ACS
• May require decompressive laparotomy

**Enteral Nutrition:**
• Critical in severe AP — reduces infection
• NG tube feeding is acceptable
• Start within 48 hours if possible`,citation:[7,9],calculatorLinks:[{id:"map-calculator",label:"MAP Calculator"}],next:"ap-etiology",summary:"ICU required — NE if fluid-refractory, monitor for ACS (bladder pressure >20), enteral nutrition critical",safetyLevel:"critical"},{id:"ap-etiology",type:"question",module:3,title:"Etiology Workup",body:`**Most Common Causes:** [1][2]
• Gallstones (40-70%)
• Alcohol (25-35%)
• Hypertriglyceridemia (TG >1,000 mg/dL)
• Post-ERCP
• Drugs, trauma, autoimmune

**All Patients Need:**
• **RUQ ultrasound** — evaluate for gallstones/CBD dilation
• **Serum triglycerides** — etiology if >1,000 mg/dL
• **LFTs** — ALT >3× ULN highly suggestive of biliary etiology

**Age >40 with Unknown Etiology:**
• Consider pancreatic tumor (EUS or MRCP)`,citation:[1,2],options:[{label:"Gallstone Pancreatitis",description:"Stones on US, elevated LFTs, CBD dilation",next:"ap-gallstone"},{label:"Alcoholic Pancreatitis",description:"History of heavy alcohol use",next:"ap-alcohol"},{label:"Hypertriglyceridemic",description:"TG >1,000 mg/dL",next:"ap-htg"},{label:"Other / Idiopathic",description:"Post-ERCP, drug-induced, trauma, autoimmune",next:"ap-other-etiology"}],summary:"All patients need RUQ US + triglycerides + LFTs — gallstones 40-70%, alcohol 25-35%, HTG if TG>1000"},{id:"ap-gallstone",type:"info",module:3,title:"Gallstone Pancreatitis",body:`**Key Decision: Cholangitis Present?** [10][11]

**Signs of Cholangitis (Charcot's Triad):**
• Fever
• Jaundice
• RUQ pain

**If Cholangitis Present:**
• **Urgent ERCP within 24 hours**
• Antibiotics: Piperacillin-tazobactam (avoid ampicillin-sulbactam empirically: high community E. coli resistance)
• Do not delay for severity of pancreatitis

**If NO Cholangitis:**
• No routine ERCP
• MRCP or EUS if CBD stone suspected but not confirmed
• Avoid diagnostic ERCP (unnecessary risk)

**Cholecystectomy Timing:** [12]
• **Mild AP:** Same admission, before discharge
• **Moderate/Severe AP:** Delay 3-6 weeks until inflammation resolved
• Same-admission CCY reduces readmission for recurrent biliary events`,citation:[10,11,12],next:"ap-complications-q",summary:"Cholangitis = urgent ERCP <24h; no cholangitis = no routine ERCP; mild AP = same-admission cholecystectomy",safetyLevel:"warning"},{id:"ap-alcohol",type:"info",module:3,title:"Alcoholic Pancreatitis",body:`**Management Considerations:** [1]

**Acute Phase:**
• Same resuscitation principles as other etiologies
• Watch for alcohol withdrawal syndrome
• Thiamine 100mg IV before or with glucose-containing fluids; never delay dextrose for hypoglycemia
• Consider CIWA protocol

**Alcohol Withdrawal Risk:**
• Onset 6-24 hours after last drink
• Peak risk 24-72 hours
• Benzodiazepines for prophylaxis/treatment

**Long-term:**
• Alcohol cessation counseling critical
• Recurrent episodes → chronic pancreatitis
• Consider GI follow-up for chronic pancreatitis evaluation`,citation:[1],calculatorLinks:[{id:"ciwa-ar",label:"CIWA-Ar Score"}],next:"ap-complications-q",summary:"Give thiamine before or with glucose, watch for alcohol withdrawal 6-72h, cessation counseling critical"},{id:"ap-htg",type:"info",module:3,title:"Hypertriglyceridemic Pancreatitis",body:`**Definition:** TG >1,000 mg/dL as the etiology [13]

**Acute Management:**
• **Insulin infusion:** Activates lipoprotein lipase
  - Regular insulin 0.1-0.3 units/kg/hr IV with close blood glucose AND potassium monitoring; replace potassium as needed (IV insulin drives potassium into cells: arrhythmia, respiratory paralysis)
  - Dextrose to prevent hypoglycemia
  - Continue until TG <500 mg/dL

• **Apheresis/Plasmapheresis:**
  - Consider if TG >2,000 mg/dL
  - Or if not responding to insulin
  - Rapidly reduces TG by 50-80%

**NPO Critical:**
• Dietary fat worsens hypertriglyceridemia
• Delay feeding until TG controlled

**Outpatient:**
• Fibrates (fenofibrate, gemfibrozil)
• Omega-3 fatty acids
• Strict low-fat diet
• Diabetes control if applicable`,citation:[13],next:"ap-complications-q",summary:"Insulin infusion to activate lipoprotein lipase, target TG<500; apheresis if TG>2000 or refractory"},{id:"ap-other-etiology",type:"info",module:3,title:"Other Etiologies",body:`**Post-ERCP Pancreatitis:** [14]
• Most common complication of ERCP (3-5%)
• Usually mild, self-limiting
• NSAIDs and pancreatic duct stents reduce risk

**Drug-Induced:**
• Azathioprine, 6-MP, valproic acid, ACE inhibitors
• GLP-1 agonists (controversial)
• Discontinue offending agent

**Autoimmune Pancreatitis:** [15]
• Type 1: IgG4-related disease, older males
• Type 2: Associated with IBD
• Elevated IgG4, pancreatic enlargement on imaging
• Responds dramatically to steroids

**Trauma:**
• Blunt abdominal trauma → pancreatic duct injury
• MRCP to evaluate duct integrity

**Idiopathic:**
• 10-25% remain without identified cause
• Consider EUS for occult microlithiasis
• Genetic testing in recurrent cases`,citation:[14,15],next:"ap-complications-q",summary:"Post-ERCP, drug-induced, autoimmune (responds to steroids), trauma — 10-25% remain idiopathic",skippable:!0},{id:"ap-complications-q",type:"question",module:4,title:"Complications Assessment",body:`**Local Complications:** [3][16]

**Early (<4 weeks):**
• Acute peripancreatic fluid collection (APFC)
• Acute necrotic collection (ANC)

**Late (>4 weeks):**
• Pseudocyst (walled-off fluid)
• Walled-off necrosis (WON)

**When to Image:**
• No improvement at 48-72 hours
• Clinical deterioration
• Suspected infected necrosis
• Do NOT routinely image early in mild AP`,citation:[3,16],calculatorLinks:[{id:"mctsi",label:"Modified CT Severity Index"}],options:[{label:"No Complications",description:"Improving clinically, no imaging concerns",next:"ap-dispo-mild"},{label:"Fluid Collection / Pseudocyst",description:"Peripancreatic fluid without necrosis",next:"ap-pseudocyst"},{label:"Necrotizing Pancreatitis",description:"Pancreatic/peripancreatic necrosis on imaging",next:"ap-necrosis"},{label:"Suspected Infected Necrosis",description:"Gas on CT, clinical deterioration, fever, rising WBC/PCT",next:"ap-infected-necrosis",urgency:"critical"}],summary:"Image only if no improvement at 48-72h — do NOT routinely image early in mild AP"},{id:"ap-pseudocyst",type:"info",module:4,title:"Pseudocyst Management",body:`**Definition:** Encapsulated fluid collection with well-defined wall, NO solid debris, develops >4 weeks after onset [3]

**Observation (Most Cases):**
• Asymptomatic pseudocysts: serial imaging
• Most acute fluid collections resolve spontaneously
• Size alone is NOT an indication for drainage

**Intervention Indications:** [17]
• Symptomatic (pain, early satiety, nausea)
• Gastric outlet obstruction
• Biliary obstruction
• Infected pseudocyst
• Expanding despite conservative management

**Drainage Options:**
• **Endoscopic (EUS-guided):** Preferred approach
• **Percutaneous:** For poor surgical candidates or difficult access
• **Surgical:** Rarely needed, cystgastrostomy if other approaches fail`,citation:[3,17],next:"ap-dispo-complicated",summary:"Most pseudocysts resolve spontaneously — size alone is NOT an indication for drainage",skippable:!0},{id:"ap-necrosis",type:"info",module:4,title:"Necrotizing Pancreatitis",body:`**Definition:** Necrosis of pancreatic parenchyma and/or peripancreatic tissue [3]

**Sterile Necrosis — Conservative Management:** [18][19]
• NO prophylactic antibiotics (ACG/AGA)
• Supportive care: fluids, nutrition, pain control
• Most sterile necrosis resolves without intervention
• Allow walled-off necrosis (WON) to mature (>4 weeks)

**When to Suspect Infection:**
• Clinical deterioration after initial improvement
• New/persistent fever, rising WBC
• **Gas bubbles in necrosis on CT** (diagnostic)
• **Procalcitonin >3.5 ng/mL** (suggestive)

**DO NOT perform routine FNA** to diagnose infected necrosis — clinical + imaging sufficient [2]

**Key Principle:** DELAY intervention if patient is stable. Walled-off necrosis (>4 weeks) is safer to drain/debride.`,citation:[3,18,19],next:"ap-necrosis-decision",summary:"No prophylactic abx, no routine FNA — delay intervention until WON matures >4 weeks if stable",safetyLevel:"warning"},{id:"ap-necrosis-decision",type:"question",module:4,title:"Necrotizing Pancreatitis — Management",body:`**Is there evidence of infected necrosis?**

• Gas on CT imaging
• Procalcitonin >3.5 ng/mL
• Clinical sepsis syndrome
• Failure to improve with supportive care`,citation:[18,19],options:[{label:"Sterile Necrosis — Stable",description:"No infection signs, improving or stable",next:"ap-sterile-necrosis-mgmt"},{label:"Infected Necrosis",description:"Gas on CT, sepsis, or clinical deterioration",next:"ap-infected-necrosis",urgency:"critical"}],summary:"Assess for gas on CT, elevated PCT >3.5, clinical sepsis — determines sterile vs infected necrosis path"},{id:"ap-sterile-necrosis-mgmt",type:"info",module:4,title:"Sterile Necrosis — Conservative",body:`**Continue Supportive Care:** [18]

• Aggressive enteral nutrition
• Pain management
• Serial imaging (CT in 7-10 days or with clinical change)
• NO prophylactic antibiotics

**Indications for Intervention in Sterile Necrosis:**
• Gastric outlet or biliary obstruction
• Persistent symptoms >8 weeks despite conservative therapy
• Disconnected pancreatic duct syndrome

**Timing:**
• Delay intervention until WON matures (>4 weeks, ideally 6+ weeks)
• Mature WON is safer to drain and debride

**Prognosis:**
• Most sterile necrosis resolves with conservative management
• ~30% will develop infected necrosis (usually weeks 2-4)`,citation:[18],next:"ap-dispo-complicated",summary:"No prophylactic abx, enteral nutrition, serial imaging — ~30% will develop infected necrosis at weeks 2-4",skippable:!0},{id:"ap-infected-necrosis",type:"info",module:5,title:"Infected Necrosis — Overview",body:`**Infected Pancreatic Necrosis is a Life-Threatening Emergency** [18][19][20]

**Diagnosis:**
• Gas on CT (pathognomonic)
• Clinical: fever, sepsis, rising WBC/PCT, failure to improve
• FNA NOT routinely recommended

**Initial Management:**
• **Antibiotics with pancreatic penetration:**
  - Piperacillin-tazobactam (first-line)
  - Carbapenems (meropenem, imipenem)
  - Fluoroquinolone + metronidazole
• Prolonged course: 2-4 weeks minimum
• May avoid intervention in stable patients

**Key Principle: DELAY IS BENEFICIAL** [20]
• Antibiotics alone may resolve infection (some cases)
• Allow necrosis to wall off before intervention
• Early surgery = higher mortality
• Ideal timing: >4 weeks from onset`,citation:[18,19,20],next:"ap-step-up",summary:"Life-threatening emergency — pip-tazo or carbapenems with pancreatic penetration, delay intervention >4 weeks",safetyLevel:"critical"},{id:"ap-step-up",type:"info",module:5,title:"Step-Up Approach",body:`**Step-Up Approach (PANTER Trial)** — Superior to open necrosectomy [20][21]

**STEP 1: DELAY + ANTIBIOTICS**
• If patient stable: antibiotics alone, delay intervention
• Goal: allow WON to mature (>4 weeks)
• 35% of patients improve without drainage

**STEP 2: PERCUTANEOUS/ENDOSCOPIC DRAINAGE**
• Percutaneous catheter drainage (PCD)
• OR endoscopic transluminal drainage (ETD)
• 35% resolve with drainage alone

**STEP 3: MINIMALLY INVASIVE NECROSECTOMY**
• Video-assisted retroperitoneal debridement (VARD)
• Endoscopic necrosectomy (direct endoscopic approach)
• Sinus tract endoscopy through PCD tract

**STEP 4: OPEN NECROSECTOMY**
• Last resort when minimally invasive fails
• Higher morbidity, longer recovery
• Delay to >4-6 weeks if possible`,citation:[20,21],calculatorLinks:[{id:"infected-necrosis-step",label:"Step-Up Decision Aid"}],next:"ap-intervention-decision",summary:"PANTER step-up: delay+abx (35% resolve) → drain (35% resolve) → minimally invasive → open necrosectomy last"},{id:"ap-intervention-decision",type:"question",module:5,title:"Intervention Decision",body:`**Assess current clinical status and response to antibiotics:**

**Continue Antibiotics Alone If:**
• Clinically improving
• Inflammatory markers trending down
• No expanding collections

**Proceed to Drainage If:**
• Clinical deterioration despite antibiotics
• Enlarging collections
• Persistent sepsis >72 hours on antibiotics
• Gas persisting/increasing on imaging`,citation:[20,21],options:[{label:"Improving on Antibiotics",description:"Continue conservative management",next:"ap-abx-continue"},{label:"Stable but Not Improving",description:"Consider drainage, timing based on WON maturity",next:"ap-drainage-timing"},{label:"Deteriorating / Septic",description:"Urgent drainage required",next:"ap-urgent-drainage",urgency:"critical"}],summary:"Continue abx alone if improving; drainage if persistent sepsis >72h on abx or enlarging collections"},{id:"ap-abx-continue",type:"info",module:5,title:"Continuing Antibiotics",body:`**Antibiotic Management:** [19]

**Duration:**
• Minimum 2-4 weeks
• Continue until clinical resolution
• Serial imaging to monitor collections

**If Improving:**
• Continue current regimen
• May transition to oral with good bioavailability
  - Ciprofloxacin + metronidazole
  - Amoxicillin-clavulanate

**Monitoring:**
• Daily clinical assessment
• Trending WBC, procalcitonin, CRP
• Repeat CT if clinical change

**No Antifungal Prophylaxis** unless documented fungal infection`,citation:[19],next:"ap-dispo-complicated",summary:"Minimum 2-4 week abx course, may transition to oral cipro+metronidazole — no antifungal prophylaxis",skippable:!0},{id:"ap-drainage-timing",type:"info",module:5,title:"Drainage Timing",body:`**Optimal Timing: >4 Weeks from Symptom Onset** [20][21]

**Why Delay?**
• Necrosis becomes walled-off (organized collection)
• Easier to drain/debride
• Lower complication rate
• Better demarcation of viable tissue

**Drainage Options:**

**Percutaneous Catheter Drainage (PCD):**
• IR-placed drain into collection
• May need upsizing or additional drains
• Success: ~35% resolve with drainage alone

**Endoscopic Transluminal Drainage (ETD):**
• EUS-guided transgastric or transduodenal approach
• Lumen-apposing metal stent (LAMS) or plastic stents
• Preferred if collection abuts stomach/duodenum
• TENSION trial: fewer fistulas vs surgical approach

**Consult GI and IR** for multidisciplinary planning`,citation:[20,21],next:"ap-dispo-complicated",summary:"Delay drainage >4 weeks for WON maturation — PCD or ETD, consult GI and IR for multidisciplinary plan"},{id:"ap-urgent-drainage",type:"info",module:5,title:"Urgent Drainage",body:`**Indications for Urgent Intervention:** [20][21]

• Hemodynamic instability despite resuscitation
• Multiorgan failure worsening
• Abdominal compartment syndrome
• Massive hemorrhage from pseudoaneurysm

**Approach:**
• **PCD preferred** even urgently (less morbid than surgery)
• May need multiple drains
• IR on standby for bleeding (angioembolization)

**If PCD Not Feasible or Fails:**
• Video-assisted retroperitoneal debridement (VARD)
• Open necrosectomy (last resort)

**Bleeding Complications:**
• Pseudoaneurysm (splenic, gastroduodenal arteries)
• CT angiography to identify
• Angioembolization preferred over surgery

**Surgical Consultation Essential** for all infected necrosis cases`,citation:[20,21],next:"ap-dispo-complicated",summary:"PCD preferred even urgently over surgery; IR standby for pseudoaneurysm embolization; surgical consult essential",safetyLevel:"critical"},{id:"ap-dispo-mild",type:"info",module:6,title:"Disposition — Mild AP",body:`**Discharge Criteria:** [1][2]
• Pain controlled with oral medications
• Tolerating oral diet
• Hemodynamically stable
• Trending labs improving

**Before Discharge:**
• Confirm etiology
• **Gallstone AP:** Schedule cholecystectomy (same admission or within 2 weeks)
• **Alcohol AP:** Cessation counseling, withdrawal precautions
• **HTG:** Lipid clinic referral, fibrate prescription

**Follow-up:**
• PCP within 1-2 weeks
• GI referral if recurrent or uncertain etiology
• Return precautions: worsening pain, fever, vomiting`,citation:[1,2],next:"ap-complete",summary:"Discharge when PO tolerant, pain controlled — gallstone AP: same-admit or 2-week cholecystectomy"},{id:"ap-dispo-complicated",type:"info",module:6,title:"Disposition — Complicated AP",body:`**ICU Admission Criteria:**
• Persistent organ failure (severe AP)
• Infected necrosis requiring intervention
• Hemodynamic instability
• Respiratory failure

**Step-Down/Floor:**
• Moderate AP with transient organ failure resolved
• Stable necrotizing pancreatitis on antibiotics
• Pseudocyst not requiring urgent intervention

**Multidisciplinary Team:**
• GI (endoscopic drainage, nutrition)
• IR (percutaneous drainage, embolization)
• Surgery (necrosectomy if needed)
• Nutrition (enteral feeding optimization)

**Long-term Considerations:**
• Exocrine insufficiency (enzyme supplementation)
• Endocrine insufficiency (diabetes)
• Chronic pancreatitis if recurrent episodes`,citation:[1,3],next:"ap-complete",summary:"ICU for persistent organ failure or infected necrosis; multidisciplinary team: GI, IR, surgery, nutrition"},{id:"ap-complete",type:"result",module:6,title:"Acute Pancreatitis — Complete",body:`**Summary:**
• Diagnosed with 2 of 3 criteria (pain, lipase >3×, imaging)
• Severity by Atlanta Classification guides management
• Moderate fluid resuscitation (LR, ~3-4L/24h)
• Early enteral nutrition
• No prophylactic antibiotics
• Gallstone → same-admission cholecystectomy (if mild)
• Infected necrosis → step-up approach (delay + antibiotics → drain → debride)

**Key Resources:**
• [BISAP Score](#/calculator/bisap)
• [Atlanta Classification](#/calculator/atlanta-severity)
• [Modified CTSI](#/calculator/mctsi)
• [Fluid Rate Calculator](#/calculator/ap-fluid-rate)`,recommendation:"Management pathway complete. Ensure appropriate disposition and follow-up."},...e],i=["Diagnosis & Severity","Resuscitation","Etiology & Workup","Complications","Intervention","Disposition"],s=[{text:"Diagnosis requires 2 of 3: characteristic pain, lipase >3x ULN, imaging findings",nodeId:"ap-start"},{text:"BISAP score ≥3 = high risk, ICU candidate. Ranson ≥3 flags severe disease (needs 48 h of data); it does not decide ICU on its own",nodeId:"ap-severity"},{text:"MODERATE fluid resuscitation: LR 5-10 mL/kg/hr (NOT aggressive 20 mL/kg - increases mortality)",nodeId:"ap-moderate-resus"},{text:"Goal-directed resuscitation: reassess q6h, target UOP 0.5-1 mL/kg/hr, HR <120, MAP 65-85",nodeId:"ap-moderate-resus"},{text:"Early feeding within 24h if tolerated (oral > enteral > parenteral)",nodeId:"ap-mild-resus"},{text:"Antibiotics only for infected necrosis or cholangitis (NOT prophylactic)",nodeId:"ap-abx-continue"},{text:"ERCP within 24h for acute cholangitis with gallstone pancreatitis (NOT routine)",nodeId:"ap-gallstone"},{text:"Cholecystectomy same admission for gallstone pancreatitis if mild (NOT delayed)",nodeId:"ap-gallstone"},{text:"Avoid early CT (<72h) unless uncertain diagnosis - CECT after 72h for necrosis assessment",nodeId:"ap-complications-q"},{text:"ICU for SIRS ≥2 criteria, organ failure, or BISAP ≥3",nodeId:"ap-dispo-complicated"}],r=[{num:1,text:"Tenner S, et al. American College of Gastroenterology Guideline: Management of Acute Pancreatitis. Am J Gastroenterol. 2024;119(3):419-437."},{num:2,text:"Crockett SD, et al. American Gastroenterological Association Institute Guideline on Initial Management of Acute Pancreatitis. Gastroenterology. 2018;154(4):1096-1101."},{num:3,text:"Banks PA, et al. Classification of acute pancreatitis—2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102-111."},{num:4,text:"Wu BU, et al. The early prediction of mortality in acute pancreatitis: a large population-based study. Gut. 2008;57(12):1698-1703."},{num:5,text:"de-Madaria E, et al. Aggressive or Moderate Fluid Resuscitation in Acute Pancreatitis. N Engl J Med. 2022;387(11):989-1000."},{num:6,text:"Working Group IAP/APA Acute Pancreatitis Guidelines. IAP/APA evidence-based guidelines for the management of acute pancreatitis. Pancreatology. 2013;13(4 Suppl 2):e1-15."},{num:7,text:"Mounzer R, et al. Comparison of existing clinical scoring systems to predict persistent organ failure in patients with acute pancreatitis. Gastroenterology. 2012;142(7):1476-1482."},{num:8,text:"Petrov MS, et al. Enteral nutrition and the risk of mortality and infectious complications in patients with severe acute pancreatitis: a meta-analysis of randomized trials. Arch Surg. 2008;143(11):1111-1117."},{num:9,text:"Malbrain ML, et al. Results from the International Conference of Experts on Intra-abdominal Hypertension and Abdominal Compartment Syndrome. Intensive Care Med. 2006;32(11):1722-1732."},{num:10,text:"van Santvoort HC, et al. Early versus conservative management of acute biliary pancreatitis. N Engl J Med. 2007;357(2):96-106."},{num:11,text:"Tse F, Yuan Y. Early routine endoscopic retrograde cholangiopancreatography strategy versus early conservative management strategy in acute gallstone pancreatitis. Cochrane Database Syst Rev. 2012;5:CD009779."},{num:12,text:"da Costa DW, et al. Same-admission versus interval cholecystectomy for mild gallstone pancreatitis (PONCHO): a multicentre randomised controlled trial. Lancet. 2015;386(10000):1261-1268."},{num:13,text:"Scherer J, et al. Issues in hypertriglyceridemic pancreatitis: an update. J Clin Gastroenterol. 2014;48(3):195-203."},{num:14,text:"Elmunzer BJ, et al. A randomized trial of rectal indomethacin to prevent post-ERCP pancreatitis. N Engl J Med. 2012;366(15):1414-1422."},{num:15,text:"Shimosegawa T, et al. International consensus diagnostic criteria for autoimmune pancreatitis: guidelines of the International Association of Pancreatology. Pancreas. 2011;40(3):352-358."},{num:16,text:"Thoeni RF. The revised Atlanta classification of acute pancreatitis: its importance for the radiologist and its effect on treatment. Radiology. 2012;262(3):751-764."},{num:17,text:"Varadarajulu S, et al. Equal efficacy of endoscopic and surgical cystogastrostomy for pancreatic pseudocyst drainage in a randomized trial. Gastroenterology. 2013;145(3):583-590."},{num:18,text:"van Santvoort HC, et al. A step-up approach or open necrosectomy for necrotizing pancreatitis. N Engl J Med. 2010;362(16):1491-1502."},{num:19,text:"Wittau M, et al. Systematic review and meta-analysis of antibiotic prophylaxis in severe acute pancreatitis. Scand J Gastroenterol. 2011;46(3):261-270."},{num:20,text:"Hollemans RA, et al. Superiority of Step-up Approach vs Open Necrosectomy in Long-term Follow-up of Patients With Necrotizing Pancreatitis. Gastroenterology. 2019;156(4):1016-1026."},{num:21,text:"van Brunschot S, et al. Endoscopic or surgical step-up approach for infected necrotising pancreatitis: a multicentre randomised trial (TENSION). Lancet. 2018;391(10115):51-58."},...t];export{a as ACUTE_PANCREATITIS_NODES,i as ACUTE_PANCREATITIS_MODULE_LABELS,s as ACUTE_PANCREATITIS_CRITICAL_ACTIONS,r as ACUTE_PANCREATITIS_CITATIONS};
