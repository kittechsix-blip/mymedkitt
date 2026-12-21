import"./shared-j3pt7ce0.js";var b=[{text:"Catheter or SPA specimen required for culture - bag specimens NOT acceptable for culture",nodeId:"uti-ua-cath"},{text:"Neonatal UTI (<48 wks PMA, >7 days old, no bacteremia/meningitis): cefazolin 50 mg/kg/day IV divided q8h, then cephalexin PO once sensitivities are back; 7 days (10 days if complicated)",nodeId:"uti-neo-abx"},{text:"Febrile infant 2-24 months, well-appearing and tolerating PO: cephalexin 50 mg/kg/day PO divided TID-QID first line (max 1 g/dose); single-dose ceftriaxone 75 mg/kg IV/IM (max 2 g) before discharge only if <6 months, not tolerating PO, or compliance concern",nodeId:"uti-ed-abx"},{text:"VCUG only needed after first febrile UTI if renal ultrasound shows abnormalities",nodeId:"uti-rbus-result"},{text:"Uncircumcised males: screen ALL febrile males for UTI",nodeId:"uti-infant-screen"},{text:"Do NOT repeat urine culture for test of cure unless Candida or ESBL organism",nodeId:"uti-neo-dx"},{text:"Prophylactic antibiotics NOT routinely recommended post first febrile UTI",nodeId:"uti-ed-followup"}],a=[{id:"uti-start",type:"question",module:1,title:"Patient Age",body:`**Inclusion criteria:** Pediatric patient with suspected urinary tract infection.

**UTI definition:** >50,000 CFU/mL in catheter-obtained specimen OR ≥100,000 CFU/mL in clean catch specimen, with pyuria on urinalysis.

**Note — Exclusion criteria (2 months to 18 years, First Febrile UTI pathway):** Known genitourinary anatomical abnormality, known immunodeficiency or immunosuppressant therapy, uncorrected hemodynamically unstable complex heart disease, prior febrile UTI with a pathogen other than E. coli or with E. coli resistant to empiric therapy, or clinical instability (septic shock) should be managed off-pathway with specialist consultation.

**Neonatal pathway (<48 wks PMA, >7 days old):** excluded only for history of Candida infection (consult ID), concomitant bacteremia or meningitis, >48 weeks PMA, or <7 days of age. Urinary tract abnormality, indwelling catheter, recent instrumentation, recent antibiotics and immunosuppression do NOT exclude a neonate; they define complicated UTI (10-day course).`,citation:[1,2,3],options:[{label:"Neonatal (<48 wks PMA, >7 days old)",next:"uti-neo-dx"},{label:"2–24 months",next:"uti-infant-screen"},{label:">24 months / Toilet Trained",next:"uti-older-screen"}],summary:"Age-based triage for suspected pediatric UTI — defines UTI criteria and exclusion populations"},{id:"uti-neo-dx",type:"info",module:1,title:"Neonatal UTI — Confirmed Diagnosis",body:`**STOP: this pathway is ONLY for culture-CONFIRMED UTI in which bacteremia and meningitis have already been excluded.** A febrile or ill-appearing young infant with suspected UTI needs a full sepsis evaluation first (catheter urine culture, blood culture, and CSF per the AAP 2021 febrile infant guideline; CSF and admission are expected at 8-21 days) and empiric broad-spectrum parenteral antibiotics. Do NOT start cefazolin monotherapy until those cultures are resulted.

This pathway applies to infants **<48 weeks postmenstrual age** and **>7 days of life** with UTI defined as >50,000 CFU/mL in catheter-obtained specimen.

**Exclusion criteria:**
• History of Candida infection (consult Infectious Disease)
• Concomitant bacteremia or meningitis
• >48 weeks PMA
• <7 days of age

Alter antibiotic therapy based on culture-specific antimicrobial susceptibility.

**DO NOT repeat urine culture for test of cure UNLESS Candida or ESBL.**`,citation:[2],next:"uti-neo-abx",summary:"Neonatal UTI pathway for <48wk PMA — exclude Candida, bacteremia, meningitis; do NOT repeat culture for test of cure",safetyLevel:"warning"},{id:"uti-infant-screen",type:"question",module:2,title:"UTI Risk Screening (2–24 months)",body:`**Assess probability of UTI >1%:**

**Females** — 2 or more risk factors:
• Non-Black race
• Temperature ≥39°C
• Fever ≥2 days duration
• No apparent source of infection
• Age <12 months

**Males (uncircumcised):** Any febrile male — screen.
**Males (circumcised):** 3 or more risk factors:
• Non-Black race
• Temperature ≥39°C
• Fever ≥2 days duration
• No apparent source of infection
• Age <6 months

Also screen if: prior history of UTI or fever ≥2 days without identified source.`,citation:[1,4],options:[{label:"Likelihood of UTI >1% — Screen",next:"uti-ua-cath"},{label:"Likelihood ≤1%",next:"uti-low-risk"}],summary:"Risk-stratify febrile infants 2-24mo for UTI >1% probability — screen all uncircumcised febrile males"},{id:"uti-older-screen",type:"question",module:2,title:"UTI Screening (>24 months / Toilet Trained)",body:`**Screen all patients with:**
• Symptoms referable to the urinary tract (dysuria, frequency, urgency, abdominal/flank pain, new incontinence)
• Prior history of UTI with fever ≥2 days
• Prolonged fever (≥5 days) without identified source

**Collection method:** Clean catch UA with micro.

Include additional tests if STI is being considered.`,citation:[1,3],options:[{label:"Symptoms present — Screen",next:"uti-ua-clean"},{label:"No screening criteria met",next:"uti-low-risk"}],summary:"Screen toilet-trained children with urinary symptoms, prior UTI with fever, or prolonged fever >5 days"},{id:"uti-ua-cath",type:"question",module:2,title:"Obtain UA (Catheter or SPA)",body:`Order UA with Micro.

**Collection:**
**OPTION 1:** Catheter or suprapubic aspirate (preferred)
**OPTION 2:** Bag specimen

[UTI Definitions & Urinalysis](#/info/uti-definition-info)

**Positive UA:** Leukocyte esterase OR nitrites OR microscopic WBC/bacteria.`,citation:[1,4],options:[{label:"UA Positive",next:"uti-culture"},{label:"UA Negative",next:"uti-ua-neg"}],summary:"Catheter or SPA specimen required — bag specimens NOT acceptable for culture",safetyLevel:"warning"},{id:"uti-ua-clean",type:"info",module:2,title:"Clean Catch UA",body:`Obtain clean catch urine analysis with micro.

Include additional tests if STI is being considered.

If UA positive, **must obtain catheter or clean catch specimen for culture** — bag specimens are not acceptable for culture.

[UTI Definitions & Urinalysis](#/info/uti-definition-info)`,citation:[1,3],next:"uti-ua-result-older",summary:"Obtain clean catch UA with micro — must use catheter or clean catch for culture if positive"},{id:"uti-ua-result-older",type:"question",module:2,title:"UA Results",body:"Assess urinalysis results. Positive UA: leukocyte esterase OR nitrites OR microscopic WBC/bacteria.",citation:[1],options:[{label:"UA Positive",next:"uti-culture"},{label:"UA Negative",next:"uti-ua-neg"}],summary:"Assess UA for leukocyte esterase, nitrites, or microscopic WBC/bacteria"},{id:"uti-ua-neg",type:"result",module:2,title:"UA Negative — Discharge",body:`Negative UA. Discharge with PCP or ED follow-up in 24–48 hours.

Close clinical follow-up recommended. Consider alternative diagnoses for fever source.`,recommendation:"Discharge with PCP/ED follow-up in 24–48 hours.",citation:[1]},{id:"uti-culture",type:"info",module:2,title:"Order Urine Culture",body:`**MUST be obtained from clean catch, catheter, or suprapubic aspirate.**

If bag sample was previously tested, another specimen must be obtained for culture.

Case manager follow-up on culture results.`,citation:[1,3],next:"uti-admit-assess",summary:"Culture MUST come from catheter, SPA, or clean catch — never bag specimen",safetyLevel:"warning"},{id:"uti-admit-assess",type:"question",module:3,title:"Disposition Assessment",body:`**Assess for hospital admission criteria.**

**Inpatient criteria:**
• Ill-appearing (SIRS/sepsis)
• Dehydration requiring IV or NG fluids
• Persistent vomiting / inability to tolerate PO antibiotics
• Social indicators affecting compliance or follow-up
• Failure of outpatient treatment`,citation:[1,3],options:[{label:"Outpatient — Discharge from ED",next:"uti-ed-abx"},{label:"Admit to Hospital",next:"uti-inpatient-abx"}],summary:"Admit if ill-appearing, dehydrated, vomiting, social concerns, or failed outpatient treatment"},{id:"uti-ed-abx",type:"info",module:3,title:"ED/Outpatient Antibiotic Management",body:`**First Line:** [Cephalexin](#/drug/cephalexin) 50 mg/kg/day divided TID–QID | Max 1 g/dose

**Alternative:** [Amoxicillin-Clavulanate](#/drug/amoxicillin-clavulanate) 20–40 mg/kg/day divided BID | Max 875 mg/dose

**If IgE-mediated allergy to penicillins AND cephalosporins:** [Ciprofloxacin](#/drug/ciprofloxacin) 20 mg/kg/day divided BID | Max 750 mg/dose

**Medication intolerant, concern for compliance, or age <6 months:** Consider single dose [Ceftriaxone](#/drug/ceftriaxone/pediatric uti) 75 mg/kg IV or IM prior to discharge | Max 2 g/dose

**Total duration:**
• <6 months: IV + PO = **10 days**
• ≥6 months: IV + PO = **7 days**

TMP-SMX should be used with caution — only 71% susceptible among E. coli isolates.`,citation:[1,3],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],next:"uti-ed-followup",treatment:{firstLine:{drug:"Cephalexin",dose:"50 mg/kg/day",route:"PO",frequency:"TID-QID",duration:"7 days (age ≥6 months) or 10 days (age <6 months)",notes:"Max 1 g/dose"},alternative:{drug:"Amoxicillin-Clavulanate",dose:"20-40 mg/kg/day",route:"PO",frequency:"BID",duration:"7 days (age ≥6 months) or 10 days (age <6 months)",notes:"Max 875 mg/dose"},pcnAllergy:{drug:"Ciprofloxacin",dose:"20 mg/kg/day",route:"PO",frequency:"BID",duration:"7 days (age ≥6 months) or 10 days (age <6 months)",notes:"Max 750 mg/dose. Use only for IgE-mediated allergy to penicillins AND cephalosporins."},monitoring:"Culture follow-up in 24-48 hours. Adjust antibiotics based on susceptibility results."},summary:"Cephalexin first-line PO; ceftriaxone IM if <6mo or compliance concern; 7-day course (10 if <6mo)"},{id:"uti-inpatient-abx",type:"info",module:3,title:"Inpatient Antibiotic Management",body:`**First Line:** [Cefazolin](#/drug/cefazolin) 50 mg/kg/day divided q8h | Max 2 g/dose

**If IgE-mediated allergy to penicillins AND cephalosporins:** Aztreonam 90 mg/kg/day divided q8h | Max 2 g/dose, plus Gentamicin 5–7 mg/kg/day q24h

**If concern for CNS involvement:** [Ceftriaxone](#/drug/ceftriaxone/pediatric uti) 100 mg/kg/day divided q12h | Max 2 g/dose

**Transition criteria:** 24–48 hours of IV therapy with clinical improvement. Assess susceptibility and narrow spectrum.

**Total IV + PO = 7 days.**`,citation:[1,3,4],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],next:"uti-inpatient-dc",treatment:{firstLine:{drug:"Cefazolin",dose:"50 mg/kg/day",route:"IV",frequency:"q8h",duration:"7 days total (IV + PO)",notes:"Max 2 g/dose. Transition to PO after 24-48 hours with clinical improvement."},alternative:{drug:"Ceftriaxone",dose:"100 mg/kg/day",route:"IV",frequency:"q12h",duration:"7 days total (IV + PO)",notes:"Max 2 g/dose. Use if concern for CNS involvement."},pcnAllergy:{drug:"Aztreonam + Gentamicin",dose:"Aztreonam 90 mg/kg/day + Gentamicin 5-7 mg/kg/day",route:"IV",frequency:"Aztreonam q8h, Gentamicin q24h",duration:"7 days total (IV + PO)",notes:"Aztreonam max 2 g/dose. Use for IgE-mediated allergy to penicillins AND cephalosporins."},monitoring:"Clinical response at 24-48 hours. Culture susceptibility to guide de-escalation. Transition to PO when tolerating oral intake."},summary:"IV cefazolin first-line; ceftriaxone if CNS concern; transition PO at 24-48h; total 7 days"},{id:"uti-neo-abx",type:"question",module:3,title:"Neonatal UTI — Antibiotic Selection",body:`Treatment is based on whether UTI is **complicated or uncomplicated**.

**Complicated UTI criteria:**
• Functional or anatomic abnormality
• Indwelling catheter
• Recent instrumentation
• Recent antibiotics
• Immunosuppression`,citation:[2],options:[{label:"Uncomplicated UTI (7-day course)",next:"uti-neo-rx"},{label:"Complicated UTI (10-day course)",next:"uti-neo-rx-comp"}],summary:"Classify neonatal UTI as complicated vs uncomplicated based on anatomy, catheter, recent abx, immunosuppression"},{id:"uti-neo-rx",type:"info",module:3,title:"Neonatal UTI — Uncomplicated Treatment",body:`**IV:** [Cefazolin](#/drug/cefazolin) 50 mg/kg/day divided q8h

**Transition to PO** if term (by PMA), once sensitivities completed:
[Cephalexin](#/drug/cephalexin)
• ≤28 days of life: 75 mg/kg/day divided q8h
• ≥29 days of life: 100 mg/kg/day divided q6h

**Duration: 7 days**

Alter therapy based on culture susceptibility.

**DO NOT repeat urine culture for test of cure unless Candida or ESBL.**`,citation:[2],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],next:"uti-neo-imaging",treatment:{firstLine:{drug:"Cefazolin then Cephalexin",dose:"Cefazolin 50 mg/kg/day IV, then Cephalexin 75 mg/kg/day (≤28 days) or 100 mg/kg/day (≥29 days) PO",route:"IV then PO",frequency:"Cefazolin q8h IV, Cephalexin q8h (≤28 days) or q6h (≥29 days) PO",duration:"7 days total",notes:"Transition to PO once sensitivities completed and patient is term by PMA."},monitoring:"Culture susceptibility to guide therapy. Do NOT repeat urine culture for test of cure unless Candida or ESBL."},summary:"IV cefazolin then PO cephalexin for 7 days — do NOT repeat culture for test of cure unless Candida/ESBL"},{id:"uti-neo-rx-comp",type:"info",module:3,title:"Neonatal UTI — Complicated Treatment",body:`Same antibiotic regimen as uncomplicated but **Duration: 10 days**.

**IV:** [Cefazolin](#/drug/cefazolin) 50 mg/kg/day divided q8h

**Transition to PO:**
[Cephalexin](#/drug/cephalexin)
• ≤28 days of life: 75 mg/kg/day divided q8h
• ≥29 days of life: 100 mg/kg/day divided q6h

Alter therapy based on culture susceptibility.

**DO NOT repeat urine culture unless Candida or ESBL.**`,citation:[2],calculatorLinks:[{id:"peds-dose",label:"Peds Dose Calculator"}],next:"uti-neo-imaging",treatment:{firstLine:{drug:"Cefazolin then Cephalexin",dose:"Cefazolin 50 mg/kg/day IV, then Cephalexin 75 mg/kg/day (≤28 days) or 100 mg/kg/day (≥29 days) PO",route:"IV then PO",frequency:"Cefazolin q8h IV, Cephalexin q8h (≤28 days) or q6h (≥29 days) PO",duration:"10 days total",notes:"Extended duration for complicated UTI. Transition to PO once sensitivities completed and patient is term by PMA."},monitoring:"Culture susceptibility to guide therapy. Do NOT repeat urine culture for test of cure unless Candida or ESBL."},summary:"Same regimen as uncomplicated but extended to 10-day total course for complicated neonatal UTI"},{id:"uti-neo-imaging",type:"info",module:4,title:"Neonatal Post-Treatment Imaging",body:`Obtain **renal and bladder ultrasound (RBUS)** following UTI treatment completion.

*If fever persists >48 hours after start of antibiotics or unusually severe clinical illness, obtain RBUS sooner.`,citation:[2,7],next:"uti-neo-rbus-risk",summary:"Obtain RBUS after neonatal UTI treatment; sooner if fever persists >48h or unusually severe illness",skippable:!0},{id:"uti-neo-rbus-risk",type:"question",module:4,title:"Neonatal RBUS Risk Assessment",body:`**Are any of the following present?**
• Atypical pathogen (non-E. coli)
• Family history of VUR or CAKUT
• Complex clinical course
• Any prior UTI`,citation:[2,5,7],options:[{label:"Yes — Risk factors present",next:"uti-neo-rbus-abnl"},{label:"No risk factors",next:"uti-neo-rbus-check"}],summary:"Assess for atypical pathogen, VUR/CAKUT family history, complex course, or prior UTI"},{id:"uti-neo-rbus-check",type:"question",module:4,title:"RBUS Results",body:"Assess renal and bladder ultrasound findings.",citation:[2],options:[{label:"RBUS Normal",next:"uti-neo-complete"},{label:"RBUS Abnormal",next:"uti-neo-rbus-abnl"}],summary:"Assess RBUS for hydronephrosis, parenchymal abnormalities, or size discrepancies"},{id:"uti-neo-rbus-abnl",type:"result",module:4,title:"Abnormal RBUS — Further Workup",body:`**Obtain VCUG.** Obtain renal functional panel. Consult Urology. Consider Nephrology consult.

Patients with **grade IV or V VUR** are at increased risk of future complications.`,recommendation:"Obtain VCUG, renal functional panel, Urology consult, consider Nephrology.",citation:[2,6,7]},{id:"uti-neo-complete",type:"result",module:4,title:"Neonatal UTI — Complete",body:`RBUS normal, no risk factors. Complete antibiotic course.

No further evaluation is necessary.`,recommendation:"Complete antibiotic course. No further imaging or evaluation needed.",citation:[2,5]},{id:"uti-ed-followup",type:"info",module:5,title:"ED Discharge & Culture Follow-up",body:`Discharge with PCP or ED follow-up in **24–48 hours**.

Case manager follow-up on urine culture.

**If culture positive:** Assess antibiotic susceptibility and adjust as necessary with PCP involvement.

**If culture negative:** Contact PCP with results.`,citation:[1],next:"uti-imaging",summary:"Discharge with PCP/ED follow-up in 24-48h; adjust antibiotics based on culture susceptibility",skippable:!0},{id:"uti-inpatient-dc",type:"info",module:5,title:"Inpatient Discharge Criteria",body:`**Discharge criteria:**
• Non-toxic appearing
• Well-hydrated
• Can tolerate oral antibiotics and fluids
• Normal genitourinary anatomy
• RBUS reviewed if performed
• Quality follow-up within 24–48 hours
• Clinically stable for home`,citation:[1,3],next:"uti-imaging",summary:"Discharge when non-toxic, hydrated, tolerating PO, normal anatomy, and quality follow-up arranged"},{id:"uti-imaging",type:"question",module:5,title:"Imaging Recommendations",body:`**RBUS criteria:**
• Age 2–24 months with first febrile UTI
• Children >24 months: pathogen other than E. coli, family history of renal/urologic disease, hypertension, poor growth, no improvement after 48h empiric therapy

**Timing:**
• Outpatient: order RBUS >48h of antibiotics
• Inpatient: order after 36h (no less than 24h)`,citation:[1,4,5],options:[{label:"RBUS criteria met",next:"uti-rbus-result"},{label:"No imaging needed",next:"uti-complete"}],summary:"RBUS for first febrile UTI 2-24mo; also if non-E. coli, family hx, or no improvement at 48h"},{id:"uti-rbus-result",type:"question",module:5,title:"RBUS Findings",body:`**Assess for:**
• Hydronephrosis (pelvocaliectasis)
• Renal parenchymal loss
• Kidney size discrepancies independent of SFU grade
• Radiologist recommendation for further imaging`,citation:[1,5,6],options:[{label:"Abnormal findings or radiologist recommendation",next:"uti-vcug"},{label:"Normal RBUS",next:"uti-complete"}],summary:"Assess RBUS for hydronephrosis, parenchymal loss, kidney size discrepancies, or radiologist concern"},{id:"uti-vcug",type:"question",module:5,title:"VCUG Criteria",body:`**Criteria for obtaining VCUG:**
• Recurrence of febrile UTI (VCUG indicated even if RBUS is normal)
• Hydronephrosis
• Scarring
• Dilated pelvis
• Dilated ureter
• Recommended by reviewing pediatric radiologist
• Chronic hypertension +/- poor growth
• Urinary pathogen other than E. coli
• ESBL-producing E. coli`,citation:[1,5,6],options:[{label:"VCUG criteria met",next:"uti-vcug-result"},{label:"VCUG not indicated",next:"uti-complete"}],summary:"VCUG criteria: hydronephrosis, scarring, dilated ureter, non-E. coli pathogen, ESBL, or radiologist recommendation"},{id:"uti-vcug-result",type:"result",module:5,title:"VCUG — Urology Consult",body:`Consider Urology consult if abnormal VCUG.

Patients with **grade IV or V VUR** are at increased risk of future complications.`,recommendation:"Urology consult for abnormal VCUG. Grade IV–V VUR requires close follow-up.",citation:[1,6,7]},{id:"uti-complete",type:"result",module:5,title:"UTI Management Complete",body:`Antibiotic course complete. Ensure PCP follow-up within 24–48 hours.

Monitor for recurrent UTI symptoms.`,recommendation:"Complete antibiotic course, ensure PCP follow-up in 24–48 hours.",citation:[1,3]},{id:"uti-low-risk",type:"result",module:5,title:"Low Risk — Manage Off-Pathway",body:`UTI likelihood ≤1% based on risk factor screening.

Manage off-pathway with close clinical follow-up. Consider alternative diagnoses for fever source.`,recommendation:"Manage off-pathway with close clinical follow-up.",citation:[1,4]}],c=a.length,d=["Initial Assessment","Screening & Workup","Antibiotic Management","Imaging","Disposition & Follow-up"],e=[{num:1,text:"Dell Children's EBOC. First Febrile UTI Clinical Pathway. May 2017."},{num:2,text:"Dell Children's EBOC. UTI Management Pathway (Neonatal). September 2024."},{num:3,text:"Mattoo TK, Shaikh N, Nelson CP. Contemporary Management of UTI in Children. Pediatrics. 2021;147(2):e2020012138."},{num:4,text:"Roberts KB. UTI: clinical practice guideline for febrile infants 2 to 24 months. Pediatrics. 2011;128(3):595-610."},{num:5,text:"Pauchard JY, et al. Avoidance of VCUG in infants <3 months with E. coli UTI and normal RBUS. Arch Dis Child. 2017;102(9):804-808."},{num:6,text:"Garcia-Roig M, et al. National trends in management of primary VUR in children. J Urol. 2018;199(1):287-293."},{num:7,text:"Bahat H, et al. Predictors of grade 3-5 VUR in infants ≤2 months with pyelonephritis. Pediatr Nephrol. 2019;34(5):907-915."}],f=["Bag specimens have a false-positive rate up to 85% — always obtain catheter or clean catch for culture confirmation before starting antibiotics.","Nitrites have high specificity (~98%) but low sensitivity (~53%) for UTI in children — a negative nitrite does NOT rule out UTI. Leukocyte esterase is more sensitive.","Uncircumcised males under 12 months have 4–8x higher UTI risk than circumcised males — always screen febrile uncircumcised infants.","E. coli accounts for ~80% of pediatric UTIs. Non-E. coli pathogens (Klebsiella, Proteus, Enterococcus) are associated with higher rates of urinary tract abnormalities and warrant RBUS.","TMP-SMX resistance among E. coli isolates is ~29% — first-generation cephalosporins (cephalexin) remain first-line with >90% susceptibility.","AAP guidelines recommend RBUS after first febrile UTI in children 2–24 months but VCUG only if RBUS is abnormal or there are atypical/complex features — this reduces unnecessary invasive imaging by ~70%.","Neonatal UTI without concurrent bacteremia or meningitis can be safely treated with a shorter IV-to-PO transition — culture-directed oral step-down reduces hospital stay without increasing treatment failure.","Antibiotic prophylaxis after first febrile UTI remains controversial — RIVUR trial showed 50% reduction in recurrence but no difference in scarring. Reserve for patients with VUR grade III or higher."];export{c as UTI_PEDS_NODE_COUNT,a as UTI_PEDS_NODES,d as UTI_PEDS_MODULE_LABELS,b as UTI_PEDS_CRITICAL_ACTIONS,f as UTI_PEDS_CLINICAL_NOTES,e as UTI_PEDS_CITATIONS};
