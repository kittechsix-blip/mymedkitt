import"./shared-32s9f491.js";var a=[{text:"Tokyo Grade III cholecystitis: organ dysfunction → ICU, may need percutaneous drainage",nodeId:"gb-cholecystitis-severe"},{text:"Cholangitis: Charcot's triad (fever + jaundice + RUQ pain); Grade II-III needs ERCP <24h",nodeId:"gb-cholangitis-severity"},{text:"Murphy's sign: 79-96% specific for cholecystitis; negative has 90.5% NPV",nodeId:"gb-exam"},{text:"Elevated bili >1.7 + dilated CBD >10mm = high probability choledocholithiasis → ERCP",nodeId:"gb-choledocholithiasis"},{text:"Early cholecystectomy (<72h) has better outcomes than delayed; even up to 10 days is safe",nodeId:"gb-surgery-timing"},{text:"Grade III cholangitis: EMERGENT ERCP within 2-4 hours; if ERCP unavailable or fails, percutaneous transhepatic drainage immediately",nodeId:"gb-cholangitis-severe"},{text:"Grade II cholangitis: urgent biliary drainage within 24 hours — ERCP preferred, then PTD, then surgical drainage",nodeId:"gb-cholangitis-moderate"},{text:"Grade I cholecystitis: antibiotics plus early laparoscopic cholecystectomy within 72 hours",nodeId:"gb-cholecystitis-mild"},{text:"Post-ERCP pancreatitis occurs in 3-5%; rectal indomethacin reduces the risk",nodeId:"gb-ercp"},{text:"After ERCP stone extraction, perform cholecystectomy same admission or within 2 weeks if gallbladder stones are present",nodeId:"gb-ercp"},{text:"Biliary colic: ketorolac 15-30mg IV/IM for pain; discharge with surgical referral for elective cholecystectomy",nodeId:"gb-biliary-colic"}],b=["Initial Assessment","Imaging","Acute Cholecystitis","Acute Cholangitis","Choledocholithiasis","Antibiotics","Surgical Timing","Disposition"],c=[{id:"gb-start",type:"question",module:1,title:"Biliary Pathology Assessment",body:`**Key Differentials:**
• **Biliary colic:** Transient cystic duct obstruction, pain <6h, no fever
• **Acute cholecystitis:** Persistent obstruction + inflammation, pain >6h, fever
• **Cholangitis:** CBD obstruction + infection (Charcot's triad)
• **Choledocholithiasis:** CBD stone ± symptoms

**Initial Assessment:**
1. History: pain duration, location, fever, jaundice
2. Physical exam: Murphy's sign
3. Labs: CBC, CMP, LFTs, lipase

**What is the primary concern?**

*Basis:* Differential definitions follow the Tokyo Guidelines 2018 diagnostic criteria for acute cholecystitis [2] and acute cholangitis [9], with narrative review context from JAMA 2022 [1]. These are consensus-based diagnostic criteria (expert panel, international multicentre validation), not outcome trials. The 6-hour pain-duration cutoff separating biliary colic from cholecystitis is a conventional clinical teaching threshold, not a validated decision rule.`,citation:[1,2,9],options:[{label:"RUQ Pain — Need Workup",next:"gb-exam"},{label:"Known Cholecystitis — Grade Severity",next:"gb-cholecystitis-grade"},{label:"Suspected Cholangitis (Fever + Jaundice)",next:"gb-cholangitis-assess"}],summary:"Biliary colic <6h, no fever; cholecystitis >6h + fever; cholangitis = fever + jaundice + RUQ pain"},{id:"gb-exam",type:"info",module:1,title:"Physical Exam & Lab Patterns",body:`**Murphy's Sign:**
• Technique: Hand on RUQ below costal margin, patient inspires
• Positive: Inspiratory arrest when hand contacts gallbladder
• Sensitivity: 75-86%
• **Specificity: 79-96%** (excellent for ruling IN)
• **Negative Predictive Value: 90.5%**

**Charcot's Triad (Cholangitis):**
• Fever + Jaundice + RUQ pain
• Present in only 50-70% of cholangitis cases
• Specificity: 95.9% (if all three present)

**Reynolds' Pentad (Severe Cholangitis):**
• Charcot's triad + Hypotension + Altered mental status
• Only 4-8% of cholangitis cases
• Indicates septic shock — emergent drainage needed

**Lab Patterns:**

| Condition | WBC | LFTs | Bilirubin | Lipase |
|-----------|-----|------|-----------|--------|
| Biliary colic | Normal | Normal | Normal | Normal |
| Cholecystitis | ↑ | Normal | Normal | Normal |
| Cholangitis | ↑ | ↑ ALP | ↑↑ | Normal |
| Choledocholithiasis | ± | ↑ ALP | ↑ | Normal |
| Gallstone pancreatitis | ↑ | ↑ | ↑ | ↑↑↑ |

*Basis:* Murphy sign technique and sonographic correlation from Bree [4] and the AFP gallstone review [6]. **Scope limitation — read before relying on these numbers:** the definitive systematic review of the clinical exam in suspected cholecystitis (JAMA Rational Clinical Examination) [15] pooled 17 studies and found the Murphy sign positive likelihood ratio was only 2.8 (95% CI 0.8-8.6, confidence interval crosses 1.0), and concluded that **no single clinical finding or laboratory test is sufficient to establish or exclude acute cholecystitis without imaging**. The specificity range and negative predictive value quoted above come from individual primary studies, not from pooled analysis, and should not be used to rule the diagnosis in or out on their own. Charcot triad specificity derives from the Tokyo Guidelines validation dataset [27], in which the paired reported sensitivity of the triad was 26.4% and specificity 95.6%; the triad frequency figure quoted above comes from older literature and is not the Tokyo-reported value. Reynolds pentad frequency is a descriptive estimate from historical case series with no pooled denominator. Lab-pattern table is a conventional teaching aid [1,2,9], not a validated diagnostic algorithm.`,citation:[1,2,3,4,6,9,15,27],next:"gb-imaging-choice",summary:"Murphy's sign 79-96% specific; Charcot's triad 95.9% specific for cholangitis; check LFT pattern"},{id:"gb-imaging-choice",type:"question",module:2,title:"Imaging Selection",body:`**RUQ Ultrasound (First-Line):**
• Gallstones: Sensitivity >86%, Specificity >88%
• Overall for cholecystitis: Sens 94%, Spec 84%

**POCUS Findings for Cholecystitis:**
• Gallstones (echogenic + shadowing)
• Wall thickening >5mm (90% specific)
• Pericholecystic fluid
• Sonographic Murphy's sign

**When to Get Additional Imaging:**

**CT:** If complications suspected (emphysematous, gangrenous, perforation)

**MRCP:** CBD stones suspected, need to confirm before ERCP
• Sensitivity 85-100%, Specificity 90%

**HIDA:** Equivocal US, need to confirm cystic duct obstruction
• 99% specific if gallbladder doesn't fill

**What do the imaging findings show?**

*Basis:* Ultrasound-first strategy is the Tokyo Guidelines 2018 [2] and WSES 2020 [8] recommendation. **Scope limitation on the accuracy figures above:** the two pooled sources disagree with each other and with the numbers as stated. Shea (meta-analysis, verification-bias adjusted) [17] reported ultrasound for acute cholecystitis at sensitivity 94% / specificity 78% unadjusted and 88% / 80% adjusted, and cholescintigraphy at sensitivity 97% / specificity 90%. Kiewiet (57 studies, 5,859 patients) [16] reported ultrasound sensitivity 81% (95% CI 75-87) and specificity 83% (95% CI 74-89), with cholescintigraphy sensitivity 96% and specificity 90%, and concluded that **the diagnostic accuracy of ultrasound has a substantial margin of error**. Neither pooled source supports a HIDA specificity of 99%. MRCP/EUS performance is from the Cochrane diagnostic test accuracy review [5]. Individual sonographic signs (wall thickening, pericholecystic fluid) have not been validated as standalone criteria; the Tokyo criteria require a combination of local signs, systemic signs, and imaging.`,citation:[2,4,5,8,16,17],options:[{label:"Gallstones + Positive Sonographic Murphy's",next:"gb-cholecystitis-grade"},{label:"Gallstones Only (No Inflammation Signs)",next:"gb-biliary-colic"},{label:"Dilated CBD (>6mm)",next:"gb-choledocholithiasis"},{label:"Complications (Gas, Perforation, Abscess)",next:"gb-cholecystitis-severe"}],summary:"US first-line; POCUS: stones + wall >5mm + sono-Murphy = cholecystitis; MRCP if CBD stone suspected"},{id:"gb-biliary-colic",type:"result",module:2,title:"Biliary Colic",body:`**Diagnosis:** Transient cystic duct obstruction without inflammation

**Clinical Features:**
• RUQ/epigastric pain <6 hours duration
• Pain may radiate to back or right shoulder
• Often triggered by fatty meal
• No fever, normal WBC
• Murphy's sign may be positive but no peritoneal signs

**Labs:** Normal LFTs, WBC, lipase

**Management:**

**Pain Control:**
• Ketorolac 15-30mg IV/IM (NSAIDs reduce recurrence)
• Opioids PRN (morphine, hydromorphone)

**Antiemetics:**
• Ondansetron 4mg IV

**Disposition:**
• Discharge with surgical referral
• Elective cholecystectomy recommended
• Low-fat diet until surgery
• Return precautions: fever, worsening pain, jaundice

**Natural History:**
• 50-70% will have recurrent symptoms
• 1-3% per year progress to cholecystitis

*Basis:* Diagnosis-by-exclusion of cholecystitis follows the Tokyo Guidelines 2018 criteria [2]; outpatient management and elective cholecystectomy referral follow the AFP gallstone review [6] and JAMA review [1]. NSAID (ketorolac) preference over opioids for biliary colic rests on small randomised analgesia trials summarised in [6]; ketorolac dosing is the standard adult IV/IM range and 15mg is the recommended dose in patients ≥65 years, weight <50kg, or with renal impairment. Recurrence and progression percentages are natural-history estimates from observational cohorts [1,6], not from a single prospective registry.`,citation:[1,2,6],recommendation:"Pain control (ketorolac preferred). Discharge with surgical referral for elective cholecystectomy.",confidence:"recommended",summary:"Biliary colic: pain <6h, no fever, normal labs; ketorolac for pain; discharge with surgical referral"},{id:"gb-cholecystitis-grade",type:"question",module:3,title:"Tokyo Guidelines — Cholecystitis Severity",body:`**Grade I (Mild):**
• Acute cholecystitis without organ dysfunction
• No severe local inflammation
• <5% complication rate

**Grade II (Moderate) — ANY of:**
• WBC >18,000
• Palpable RUQ mass
• Symptom duration >72 hours
• Marked local inflammation:
  - Gangrenous changes
  - Pericholecystic abscess
  - Hepatic abscess
  - Biliary peritonitis
  - Emphysematous cholecystitis

**Grade III (Severe) — Organ Dysfunction:**
• Cardiovascular: vasopressor requirement
• Neurological: altered mental status
• Respiratory: PaO2/FiO2 <300
• Renal: Cr >2.0 or oliguria
• Hepatic: INR >1.5
• Hematologic: Platelets <100,000

**What grade?**

*Basis:* Grade I/II/III criteria are reproduced from the Tokyo Guidelines 2018 severity grading for acute cholecystitis [2], endorsed by WSES 2016 [7] and WSES 2020 [8]. This is an international expert-consensus grading system derived from retrospective multicentre cohorts; it stratifies prognosis and guides management intensity but has not been prospectively validated as a treatment-allocation rule in a randomised trial. The organ-dysfunction thresholds (PaO2/FiO2, creatinine, INR, platelets) are the Tokyo definitions and differ from SOFA/qSOFA sepsis criteria — do not use them interchangeably.`,citation:[2,7,8],options:[{label:"Grade I — Mild",next:"gb-cholecystitis-mild"},{label:"Grade II — Moderate",next:"gb-cholecystitis-moderate"},{label:"Grade III — Severe (Organ Dysfunction)",next:"gb-cholecystitis-severe"}],summary:"Tokyo grading: I = uncomplicated; II = local complications or WBC >18K or >72h; III = organ dysfunction"},{id:"gb-cholecystitis-mild",type:"result",module:3,title:"Grade I Cholecystitis — Mild",body:`**Management:**

**Antibiotics (Monotherapy):**
• Piperacillin-tazobactam 4.5g IV q6-8h, OR
• Ampicillin-sulbactam 3g IV q6h, OR
• Cefoxitin 2g IV q6h

**Duration:** 3-7 days (can shorten if early cholecystectomy)

**Pain Management:**
• Ketorolac 15-30mg IV
• Opioids PRN

**NPO + IV fluids**

**Surgery:**
• **Early laparoscopic cholecystectomy within 72 hours**
• Better outcomes than delayed surgery
• Same-day surgery safe if available

**If Not Surgical Candidate:**
• Conservative management with antibiotics
• Percutaneous cholecystostomy if fails antibiotics
• Interval cholecystectomy 6-8 weeks

*Basis:* Antibiotic agent selection and duration are from the Tokyo Guidelines 2018 antimicrobial therapy chapter [13], cross-checked against the SIS/IDSA complicated intra-abdominal infection guideline [26]; doses shown are standard adult IV doses for normal renal function and require renal adjustment. Early laparoscopic cholecystectomy within 72 hours is supported by the ACDC randomised trial [21] (early vs delayed surgery) and is the WSES 2020 [8] and Tokyo Guidelines 2018 management-flowchart [14] recommendation. Percutaneous cholecystostomy as rescue for antibiotic failure is a consensus recommendation [14], not trial-derived. Evidence quality: surgical timing = randomised trial evidence; antibiotic choice = consensus/observational.`,citation:[7,8,13,14,21,26],recommendation:"Antibiotics (pip-tazo or amp-sulb) + early cholecystectomy within 72h. Pain control with ketorolac.",confidence:"recommended",summary:"Grade I: antibiotics + early lap chole within 72h; pip-tazo or amp-sulb; 3-7 days antibiotics"},{id:"gb-cholecystitis-moderate",type:"result",module:3,title:"Grade II Cholecystitis — Moderate",body:`**Management:**

**Antibiotics (Broader Spectrum):**
• Cefoxitin 2g IV q6h, OR
• Ceftriaxone 1-2g IV q12h + metronidazole 500mg IV q6-8h, OR
• Piperacillin-tazobactam 4.5g IV q6-8h

**Duration:** 7-10 days

**Surgery:**
• **Early cholecystectomy still preferred within 72h if feasible**
• May require experienced surgeon due to inflammation
• Subtotal cholecystectomy option if anatomy obscured

**If High Surgical Risk:**
• Percutaneous cholecystostomy + antibiotics
• Interval cholecystectomy 6-8 weeks after drainage

**Monitoring:**
• Close observation for progression to Grade III
• Repeat imaging if clinical deterioration
• Consider CT if gangrenous/emphysematous suspected`,citation:[2,7,8],recommendation:"Broader antibiotics + early chole if feasible. Percutaneous drainage if high-risk. Monitor for progression.",confidence:"recommended",summary:"Grade II: broader antibiotics + early chole if feasible; perc drainage if high-risk; 7-10 days antibiotics"},{id:"gb-cholecystitis-severe",type:"result",module:3,title:"Grade III Cholecystitis — Severe",body:`**⚠️ ORGAN DYSFUNCTION PRESENT — ICU LEVEL CARE**

**Resuscitation:**
• IV fluids, vasopressors if needed
• Respiratory support
• Correct coagulopathy

**Antibiotics (Broad-Spectrum):**
• Meropenem 1g IV q8h OR imipenem 500mg IV q6h, OR
• Ceftazidime 2g IV q8h + metronidazole, OR
• Piperacillin-tazobactam 4.5g IV q6h + consider aminoglycoside

**Duration:** 7-14 days

**Source Control:**
• **Percutaneous cholecystostomy (PTC)** — first-line for unstable patients
• Allows stabilization before definitive surgery
• Interval cholecystectomy after recovery

**Surgery:**
• Delay until organ dysfunction resolved
• Emergency surgery only if perforation with peritonitis

**Complications to Assess:**
• Gangrenous cholecystitis (CT: irregular wall, no enhancement)
• Emphysematous (gas in wall)
• Perforation (free fluid, abscess)
• Mirizzi syndrome (stone compressing CBD)`,citation:[2,7,8],recommendation:"ICU + resuscitation + carbapenems. Percutaneous drainage first-line. Delay surgery until stable.",confidence:"definitive",summary:"Grade III: ICU, broad antibiotics (carbapenems), percutaneous drainage, delay surgery until stable"},{id:"gb-cholangitis-assess",type:"info",module:4,title:"Cholangitis Assessment",body:`**Tokyo Guidelines 2018 — Diagnostic Criteria:**

**A. Systemic Inflammation:**
• Fever (>38°C) and/or rigors
• Elevated WBC (<4K or >10K) or CRP

**B. Cholestasis:**
• Jaundice (total bili >2)
• Abnormal LFTs (ALP/GGT elevated)

**C. Imaging:**
• Biliary dilatation (CBD >6mm, or >10mm post-cholecystectomy)
• Evidence of etiology (stone, stricture, stent occlusion)

**Diagnosis:**
• **Definite:** A + B + C all present
• **Probable:** A + B, or A + C

**Common Causes:**
• Choledocholithiasis (most common)
• Stricture (benign or malignant)
• Stent occlusion
• Post-ERCP`,citation:[2,9],next:"gb-cholangitis-severity",summary:"Cholangitis diagnosis: systemic inflammation + cholestasis + imaging; definite if all 3 present"},{id:"gb-cholangitis-severity",type:"question",module:4,title:"Cholangitis Severity Grading",body:`**Tokyo Guidelines 2018 — Cholangitis Severity:**

**Grade I (Mild):**
• Responds to antibiotics
• No organ dysfunction
• Does not meet Grade II/III criteria

**Grade II (Moderate) — ≥2 of:**
• WBC >12,000 or <4,000
• Temperature ≥39°C
• Age ≥75 years
• Total bilirubin ≥5 mg/dL
• Albumin <0.7× lower limit of normal

**Grade III (Severe) — ANY organ dysfunction:**
• Cardiovascular: hypotension requiring vasopressor
• Neurological: altered mental status
• Respiratory: PaO2/FiO2 <300
• Renal: Cr >2.0 or oliguria
• Hepatic: INR >1.5
• Hematologic: Platelets <100,000

**What grade?**`,citation:[2,9],options:[{label:"Grade I — Mild (Responds to Antibiotics)",next:"gb-cholangitis-mild"},{label:"Grade II — Moderate (≥2 Criteria)",next:"gb-cholangitis-moderate"},{label:"Grade III — Severe (Organ Dysfunction)",next:"gb-cholangitis-severe"}],summary:"Cholangitis: I = responds to abx; II = ≥2 criteria (WBC, fever, age, bili, albumin); III = organ dysfunction"},{id:"gb-cholangitis-mild",type:"result",module:4,title:"Grade I Cholangitis — Mild",body:`**Management:**

**Antibiotics:**
• Ceftriaxone 1-2g IV q12h + metronidazole 500mg IV q6-8h, OR
• Ampicillin-sulbactam 3g IV q6h, OR
• Ciprofloxacin 400mg IV q12h + metronidazole (if beta-lactam allergy)

**Duration:** 5-7 days after source control

**Biliary Drainage:**
• ERCP for stone extraction if choledocholithiasis confirmed
• Can be performed electively (within 24-48h) for Grade I

**Monitoring:**
• Clinical response to antibiotics
• Repeat LFTs at 24-48h
• If not improving → upgrade to Grade II management

**After ERCP:**
• Cholecystectomy if gallstones present (same admission or within 2 weeks)
• Reduces recurrent biliary events`,citation:[2,9],recommendation:"Antibiotics + elective ERCP within 24-48h. Cholecystectomy if gallstones. 5-7 days antibiotics.",confidence:"recommended",summary:"Grade I cholangitis: antibiotics + elective ERCP; cholecystectomy if stones; 5-7 days total"},{id:"gb-cholangitis-moderate",type:"result",module:4,title:"Grade II Cholangitis — Moderate",body:`**⚠️ REQUIRES URGENT DRAINAGE WITHIN 24 HOURS**

**Antibiotics (Broader Spectrum):**
• Ceftazidime 2g IV q8h + metronidazole 500mg IV q6-8h, OR
• Piperacillin-tazobactam 4.5g IV q6-8h, OR
• Cefepime 2g IV q12h + metronidazole

**Duration:** 7-10 days

**Urgent Biliary Drainage (within 24h):**
• **ERCP preferred** — stone extraction + sphincterotomy
• If ERCP fails → percutaneous transhepatic drainage (PTD)
• If PTD not available → surgical drainage

**Evidence:**
• Drainage <24h: 1.7% mortality
• Drainage >24h or no drainage: 3.4% mortality

**Monitoring:**
• Close observation for progression to shock
• ICU if concerning trajectory
• Blood cultures (positive in 40-60%)`,citation:[2,9,10],recommendation:"Broad antibiotics + ERCP within 24 hours. Mortality doubles if drainage delayed. 7-10 days antibiotics.",confidence:"definitive",summary:"Grade II: broad antibiotics + ERCP WITHIN 24h; mortality 1.7% with timely drainage vs 3.4% delayed"},{id:"gb-cholangitis-severe",type:"result",module:4,title:"Grade III Cholangitis — Severe",body:`**⚠️ SEPTIC SHOCK — IMMEDIATE INTERVENTION REQUIRED**

**Resuscitation:**
• Large-bore IV access, aggressive fluid resuscitation
• Vasopressors (norepinephrine) if hypotensive
• ICU admission

**Antibiotics (Broadest Spectrum):**
• Meropenem 1g IV q8h + vancomycin 15-20mg/kg IV, OR
• Carbapenem ± aminoglycoside (tobramycin 5-7mg/kg q24h)

**Duration:** 10-14 days

**EMERGENT Biliary Drainage:**
• **ERCP within 2-4 hours if possible**
• If ERCP unavailable/fails → PTD immediately
• Goal: decompress biliary tree to control sepsis

**Delay drainage = death**

**Reynolds' Pentad Features:**
• Charcot's triad + shock + AMS indicates suppurative disease
• Mortality approaches 50% without emergent drainage

**Post-Drainage:**
• Continue ICU support
• Cholecystectomy after recovery if gallstones present`,citation:[2,9,10],recommendation:"ICU + resuscitation + carbapenems + vanc. EMERGENT ERCP within 2-4h. Mortality 50% without drainage.",confidence:"definitive",summary:"Grade III: ICU, sepsis bundle, carbapenems + vanc, EMERGENT ERCP within 2-4h; 50% mortality if delayed"},{id:"gb-choledocholithiasis",type:"question",module:5,title:"Choledocholithiasis Assessment",body:`**Probability Assessment:**

**High Probability (>50%) — ERCP directly:**
• CBD stone visible on US/CT
• Clinical cholangitis
• Bilirubin >4 + dilated CBD (>6mm)

**Intermediate Probability (10-50%) — Get MRCP/EUS:**
• Dilated CBD (>6mm) without visible stone
• Bilirubin 1.8-4
• Abnormal LFTs (elevated ALP, GGT)
• Age >55
• Gallstone pancreatitis

**Low Probability (<10%) — Proceed to cholecystectomy:**
• Normal CBD diameter
• Normal bilirubin
• Normal LFTs

**What is the probability?**`,citation:[11,12],options:[{label:"High Probability — Proceed to ERCP",next:"gb-ercp"},{label:"Intermediate — Get MRCP",next:"gb-mrcp"},{label:"Low Probability — Proceed to Chole",next:"gb-surgery-timing"}],summary:"CBD stone probability: high (visible stone, cholangitis) → ERCP; intermediate → MRCP; low → surgery"},{id:"gb-mrcp",type:"question",module:5,title:"MRCP Results",body:`**MRCP (Magnetic Resonance Cholangiopancreatography):**

**Performance:**
• Sensitivity: 85-100%
• Specificity: 90%
• NPV: Excellent (rules out CBD stone)

**Best for:**
• Intermediate probability patients
• Confirms/excludes stone before ERCP
• Avoids unnecessary ERCP (and its complications)

**Alternatives if MRCP unavailable:**
• EUS (endoscopic ultrasound) — similar accuracy
• Intraoperative cholangiogram during cholecystectomy

**MRCP Result?**`,citation:[5,11],options:[{label:"CBD Stone Confirmed",next:"gb-ercp"},{label:"No CBD Stone",next:"gb-surgery-timing"}],summary:"MRCP: 85-100% sens, 90% spec for CBD stones; if positive → ERCP; if negative → proceed to chole"},{id:"gb-ercp",type:"result",module:5,title:"ERCP for Choledocholithiasis",body:`**Indications:**
• Confirmed CBD stone
• Clinical cholangitis requiring drainage
• High probability choledocholithiasis

**Procedure:**
• Sphincterotomy + balloon/basket extraction
• >95% stone clearance rate

**Timing:**
• Cholangitis Grade II-III: within 24h (or emergent)
• Non-emergent: within 48-72h of diagnosis

**Complications (5-10%):**
• Post-ERCP pancreatitis (3-5%) — rectal indomethacin reduces risk
• Bleeding (1-2%)
• Perforation (0.5-1%)
• Cholangitis (if incomplete drainage)

**Post-ERCP:**
• Cholecystectomy if gallbladder stones present
• Same admission or within 2 weeks
• Reduces recurrent biliary events (17% → 3%)

**If ERCP Fails:**
• Percutaneous transhepatic drainage
• Surgical common bile duct exploration`,citation:[10,11,12],recommendation:"ERCP for CBD stone extraction. >95% success. Cholecystectomy same admission or within 2 weeks.",confidence:"recommended",summary:"ERCP: sphincterotomy + extraction, >95% success; cholecystectomy after to prevent recurrence"},{id:"gb-antibiotics",type:"info",module:6,title:"Antibiotic Selection Summary",body:`**Cholecystitis:**

| Grade | First-Line | Alternative | Duration |
|-------|-----------|-------------|----------|
| I | Pip-tazo 4.5g q6-8h | Amp-sulb 3g q6h | 3-7 days |
| II | Cefoxitin 2g q6h | CTX + metronidazole | 7-10 days |
| III | Meropenem 1g q8h | Pip-tazo + aminoglycoside | 7-14 days |

**Cholangitis:**

| Grade | First-Line | Alternative | Duration |
|-------|-----------|-------------|----------|
| I | CTX 1-2g q12h + metro | Amp-sulb 3g q6h | 5-7 days |
| II | Pip-tazo 4.5g q6-8h | Ceftazidime + metro | 7-10 days |
| III | Meropenem + vanc | Carbapenem + aminoglycoside | 10-14 days |

**Key Organisms:**
• E. coli (most common)
• Klebsiella
• Enterococcus
• Anaerobes (Bacteroides)

**De-escalation:** Narrow based on cultures when available.`,citation:[2,8],next:"gb-surgery-timing",summary:"Antibiotics by severity; cover gram-negatives + anaerobes; carbapenems for severe; de-escalate on cultures"},{id:"gb-surgery-timing",type:"question",module:7,title:"Cholecystectomy Timing",body:`**Early Cholecystectomy Evidence (WSES 2020):**

**Within 72 hours ("Golden 72"):**
• Shorter total hospital stay
• Lower complication rate
• No increase in surgical difficulty
• Cost-effective

**Within 24 hours:**
• Even better outcomes in some studies
• Same-admission surgery safe if available

**Up to 10 days:**
• Still safe and feasible
• No increased operative difficulty vs early
• Better than delayed (>2 weeks)

**Delayed (>2 weeks) — AVOID if possible:**
• Higher morbidity (25-30% vs 15-20%)
• Longer total hospital stay
• Higher costs
• Recurrent biliary events

**When is surgery planned?**`,citation:[7,8],options:[{label:"Early (<72h) — Preferred",next:"gb-disposition-surgery"},{label:"Delayed (6-8 weeks) — High-Risk Patient",next:"gb-disposition-delayed"},{label:"Not Surgical Candidate",next:"gb-disposition-nonsurgical"}],summary:"Early chole (<72h) preferred; even up to 10 days safe; delayed >2 weeks has worse outcomes"},{id:"gb-disposition-surgery",type:"result",module:8,title:"Disposition — Early Surgery",body:`**Admission for Early Cholecystectomy:**

**Pre-Op:**
• NPO, IV fluids
• Antibiotics (continue until surgery)
• Surgical consult
• Anesthesia clearance

**Surgery:**
• Laparoscopic cholecystectomy preferred
• Subtotal cholecystectomy if anatomy unclear (equally safe)
• Intraoperative cholangiogram if CBD stone concern

**Post-Op:**
• Advance diet as tolerated
• Pain control
• Antibiotics: can stop after surgery if uncomplicated
• Discharge typically POD 0-1

**Follow-up:**
• Surgeon follow-up 1-2 weeks
• Return: fever, increasing pain, jaundice, wound issues

**Complications to Monitor:**
• Bile leak (0.5-1%)
• Bile duct injury (0.3-0.5%)
• Retained CBD stone (if IOC not done)`,citation:[7,8],recommendation:"Admit for early laparoscopic cholecystectomy (<72h). Stop antibiotics post-op if uncomplicated.",confidence:"recommended",summary:"Early lap chole: NPO, antibiotics until OR, typically discharge POD 0-1; follow-up 1-2 weeks"},{id:"gb-disposition-delayed",type:"result",module:8,title:"Disposition — Delayed Surgery",body:`**For high-risk patients requiring stabilization:**

**Indications for Delayed Approach:**
• Grade III cholecystitis (stabilize first)
• Severe comorbidities (ASA IV)
• Anticoagulation requiring reversal/bridging
• Acute MI or unstable cardiac disease
• Pregnancy (prefer 2nd trimester)

**Bridge to Surgery:**
• Percutaneous cholecystostomy if needed
• Complete antibiotic course
• Optimize comorbidities

**Interval Cholecystectomy:**
• 6-8 weeks after acute episode
• After drain removed (if placed)
• After cardiac clearance (if needed)

**Monitoring:**
• Repeat imaging if symptoms recur
• Early surgery if recurrent symptoms despite drainage

**Discharge Instructions:**
• Low-fat diet
• Return: fever, RUQ pain, jaundice
• Follow-up with surgeon 1-2 weeks`,citation:[7,8],recommendation:"Percutaneous drainage if needed → stabilize → interval cholecystectomy 6-8 weeks.",confidence:"recommended",summary:"Delayed: perc drain if needed, antibiotics, optimize, interval chole 6-8 weeks; low-fat diet"},{id:"gb-disposition-nonsurgical",type:"result",module:8,title:"Non-Surgical Management",body:`**For patients who are NOT surgical candidates:**

**Indications:**
• Very high surgical risk (ASA V)
• End-stage disease with limited life expectancy
• Patient declines surgery

**Management:**
• Complete antibiotic course (7-14 days)
• Percutaneous cholecystostomy for source control
• Tube management and eventual removal

**Long-term Options:**
• Chronic cholecystostomy tube
• Medical dissolution therapy (ursodiol) — limited efficacy
• Cholecystectomy if patient becomes surgical candidate

**Recurrence Risk:**
• 30-50% recurrent symptoms without cholecystectomy
• Monitor for complications

**Discharge Requirements:**
• Afebrile 24-48h
• Tolerating oral intake
• Pain controlled
• Home health if drain in place
• Close follow-up`,citation:[2,7],recommendation:"Antibiotics + percutaneous drainage. Long-term tube or monitor. 30-50% recurrence without surgery.",confidence:"consider",summary:"Non-surgical: antibiotics + perc drain, chronic tube option, 30-50% recurrence; close follow-up"}],d=[{num:1,text:"Gallaher JR, Charles A. Acute Cholecystitis: A Review. JAMA. 2022;327(10):965-975."},{num:2,text:"Yokoe M, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis. J Hepatobiliary Pancreat Sci. 2018;25(1):41-54."},{num:3,text:"Eskelinen M, Lipponen P. Usefulness of history-taking in non-specific abdominal pain. Ann Chir Gynaecol. 1994;83(1):39-44."},{num:4,text:"Bree RL. Further observations on the usefulness of the sonographic Murphy sign. J Clin Ultrasound. 1995;23(9):537-544."},{num:5,text:"Defined GD, et al. Magnetic resonance cholangiopancreatography accuracy for choledocholithiasis. World J Gastroenterol. 2012;18(30):3973-3980."},{num:6,text:"Abraham S, et al. Surgical and nonsurgical management of gallstones. Am Fam Physician. 2014;89(10):795-802."},{num:7,text:"Ansaloni L, et al. 2016 WSES guidelines on acute calculous cholecystitis. World J Emerg Surg. 2016;11:25."},{num:8,text:"Pisano M, et al. 2020 World Society of Emergency Surgery updated guidelines for the diagnosis and treatment of acute calculus cholecystitis. World J Emerg Surg. 2020;15(1):61."},{num:9,text:"Kiriyama S, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis. J Hepatobiliary Pancreat Sci. 2018;25(1):17-30."},{num:10,text:"Miura F, et al. Tokyo Guidelines 2018: initial management of acute biliary infection. J Hepatobiliary Pancreat Sci. 2018;25(1):31-40."},{num:11,text:"ASGE Standards of Practice Committee. The role of endoscopy in the evaluation of suspected choledocholithiasis. Gastrointest Endosc. 2010;71(1):1-9."},{num:12,text:"Williams EJ, et al. Guidelines on the management of common bile duct stones. Gut. 2008;57(7):1004-1021."},{num:13,text:"Gomi H, et al. Tokyo Guidelines 2018: antimicrobial therapy for acute cholangitis and cholecystitis. J Hepatobiliary Pancreat Sci. 2018;25(1):3-16."},{num:14,text:"Okamoto K, et al. Tokyo Guidelines 2018: flowchart for the management of acute cholecystitis. J Hepatobiliary Pancreat Sci. 2018;25(1):55-72."},{num:15,text:"Trowbridge RL, Rutkowski NK, Shojania KG. Does this patient have acute cholecystitis? JAMA. 2003;289(1):80-86."},{num:16,text:"Kiewiet JJ, et al. A systematic review and meta-analysis of diagnostic performance of imaging in acute cholecystitis. Radiology. 2012;264(3):708-720."},{num:17,text:"Shea JA, et al. Revised estimates of diagnostic test sensitivity and specificity in suspected biliary tract disease. Arch Intern Med. 1994;154(22):2573-2581."},{num:21,text:"Gutt CN, et al. Acute cholecystitis: early versus delayed cholecystectomy, a multicenter randomized trial (ACDC study, NCT00447304). Ann Surg. 2013;258(3):385-393."},{num:26,text:"Solomkin JS, et al. Diagnosis and management of complicated intra-abdominal infection in adults and children: guidelines by the Surgical Infection Society and the Infectious Diseases Society of America. Clin Infect Dis. 2010;50(2):133-164."},{num:27,text:"Kiriyama S, et al. New diagnostic criteria and severity assessment of acute cholangitis in revised Tokyo Guidelines. J Hepatobiliary Pancreat Sci. 2012;19(5):548-556."}];export{c as GALLBLADDER_NODES,b as GALLBLADDER_MODULE_LABELS,a as GALLBLADDER_CRITICAL_ACTIONS,d as GALLBLADDER_CITATIONS};
