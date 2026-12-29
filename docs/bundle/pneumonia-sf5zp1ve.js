import"./shared-x43f9v0e.js";var a=[{text:"PSI Class I-II or CURB-65 0: outpatient treatment appropriate",nodeId:"pna-severity"},{text:"Severe CAP: 1 major criterion (septic shock, mechanical ventilation) OR 3+ minor criteria → ICU",nodeId:"pna-severe-criteria"},{text:"MRSA coverage: add if prior MRSA isolation, recent hospitalization, ESRD, recent IV antibiotics",nodeId:"pna-mrsa-risk"},{text:"Pseudomonas coverage: add if prior isolation, bronchiectasis, severe COPD, tracheostomy history",nodeId:"pna-pseudo-risk"},{text:"Macrolide monotherapy NO LONGER recommended for CAP (>30% resistance in US)",nodeId:"pna-outpatient-healthy"},{text:"ACCP Stage 3-4 effusion (pH <7.2, glucose <40, positive culture, pus) requires drainage",nodeId:"pna-effusion-assess"},{text:"Loculated effusion: tPA 10mg + DNase 5mg BID × 3 days (MIST2 protocol) → 90% success",nodeId:"pna-drainage-fibrinolytics"},{text:"Failed tube drainage 48-72h → escalate to VATS; early surgery (7-10d) has better outcomes",nodeId:"pna-surgery-indications"},{text:"HAP/VAP: 7 days total treatment, de-escalate at 48h if cultures negative",nodeId:"pna-hap-abx"},{text:"CAP duration: 5 days total if clinically stable with normal vitals",nodeId:"pna-inpatient-nonsevere"}],b=["Initial Assessment","Severity Assessment","CAP Outpatient","CAP Inpatient","HAP/VAP","Complicated Pneumonia","Special Populations","Disposition"],c=[{id:"pna-start",type:"question",module:1,title:"Pneumonia Type",body:`[Pneumonia Overview](#/info/pna-overview)

**Clinical definition:** Acute respiratory infection with pulmonary infiltrate on imaging + compatible symptoms (cough, dyspnea, fever, sputum production).

**Key initial questions:**
• Where was pneumonia acquired?
• Is the patient immunocompromised?
• Are there risk factors for resistant organisms?

**This pathway covers:**
• Community-acquired pneumonia (CAP)
• Hospital-acquired pneumonia (HAP) / Ventilator-associated (VAP)
• Complicated pneumonia (empyema, abscess)
• Special populations (aspiration, influenza, COVID-19)

**Note:** Immunocompromised patients may need additional workup for opportunistic infections.`,citation:[1,2],options:[{label:"Community-Acquired (CAP)",next:"pna-severity"},{label:"Hospital-Acquired (HAP/VAP)",next:"pna-hap-start"},{label:"Complicated (Effusion/Empyema/Abscess)",next:"pna-complicated-start"},{label:"Aspiration Pneumonia",next:"pna-aspiration"},{label:"Influenza Pneumonia",next:"pna-influenza"}],summary:"Triage by acquisition setting: CAP vs HAP/VAP vs complicated vs aspiration vs influenza"},{id:"pna-severity",type:"info",module:2,title:"CAP Severity Assessment",body:`[PSI/PORT Calculator](#/calculator/psi-port) | [CURB-65 Calculator](#/calculator/curb-65) | [SMART-COP Calculator](#/calculator/smart-cop)

**IDSA 2019 recommends PSI over CURB-65** for disposition decisions.

**PSI/PORT Score (5 classes):**
• Class I-II (<50 pts): Outpatient
• Class III (51-70 pts): Observation/short admission
• Class IV (71-130 pts): Hospitalization
• Class V (>130 pts): ICU-level care

**CURB-65 (simpler, 5 variables):**
• 0: 0.9% mortality → outpatient
• 1-2: 9.2% mortality → observation/short admission
• 3-4: 22% mortality → hospitalization
• 5: 57% mortality → ICU

**SMART-COP (predicts ICU need):**
• 0-2: Low risk (5% need IRVS)
• 3-4: Moderate (13% need IRVS)
• 5-6: High (33% need IRVS)
• ≥7: Very high (67% need IRVS)`,citation:[1,3,4],calculatorLinks:[{id:"psi-port",label:"PSI/PORT Score"},{id:"curb-65",label:"CURB-65"},{id:"smart-cop",label:"SMART-COP"}],next:"pna-severity-result",summary:"PSI preferred over CURB-65 per IDSA 2019; PSI I-II = outpatient, III = observation, IV-V = admit/ICU"},{id:"pna-severity-result",type:"question",module:2,title:"Severity Score Result",body:`**Based on PSI or CURB-65:**

**Low severity (PSI I-II or CURB-65 0-1):**
• Outpatient treatment appropriate
• Ensure no severe CAP criteria

**Moderate severity (PSI III or CURB-65 2):**
• Consider observation or short hospitalization
• Patient factors may tip decision

**High severity (PSI IV-V or CURB-65 ≥3):**
• Hospitalization required
• Assess for ICU need

**Always check for severe CAP criteria regardless of score.**`,citation:[1],options:[{label:"Low Severity → Outpatient",next:"pna-outpatient-comorbid"},{label:"Moderate → Admit Non-ICU",next:"pna-mrsa-risk"},{label:"High Severity → Check Severe Criteria",next:"pna-severe-criteria"}],summary:"Route to outpatient, inpatient, or ICU based on severity scoring"},{id:"pna-severe-criteria",type:"question",module:2,title:"Severe CAP Criteria",body:`[Severe CAP Criteria](#/info/pna-severe-info)

**Major criteria (any 1 = ICU):**
• Septic shock requiring vasopressors
• Respiratory failure requiring mechanical ventilation

**Minor criteria (3+ = severe CAP):**
• RR ≥30
• PaO2/FiO2 ≤250
• Multilobar infiltrates
• Confusion/disorientation
• Uremia (BUN ≥20)
• Leukopenia (WBC <4,000)
• Thrombocytopenia (<100,000)
• Hypothermia (<36°C)
• Hypotension requiring aggressive fluid resuscitation

**How many criteria does the patient meet?**`,citation:[1,2],options:[{label:"Major Criterion (Shock or Vent) → ICU",next:"pna-icu"},{label:"3+ Minor Criteria → ICU",next:"pna-icu"},{label:"<3 Minor Criteria → Non-ICU",next:"pna-mrsa-risk"}],summary:"Severe CAP: 1 major (shock/vent) or 3+ minor criteria → direct ICU admission"},{id:"pna-outpatient-comorbid",type:"question",module:3,title:"Outpatient Risk Assessment",body:`**Does the patient have comorbidities?**

**Comorbidities that affect treatment:**
• Chronic heart disease
• Chronic lung disease (COPD, asthma)
• Chronic liver disease
• Chronic kidney disease
• Diabetes mellitus
• Alcoholism
• Malignancy
• Asplenia
• Recent antibiotic use (<90 days)

**These patients need broader coverage** due to higher risk of resistant organisms.`,citation:[1],options:[{label:"Healthy, No Comorbidities",next:"pna-outpatient-healthy"},{label:"Has Comorbidities",next:"pna-outpatient-comorbid-abx"}],summary:"Comorbidities (COPD, CHF, DM, CKD, liver disease, asplenia) → broader coverage needed"},{id:"pna-outpatient-healthy",type:"result",module:3,title:"Outpatient CAP — Healthy Patient",body:`[Antibiotic Dosing Reference](#/info/pna-abx-dosing)

**IDSA 2019 First-Line (choose one):**

**1. Amoxicillin** (preferred)
• 1g PO TID × 5 days

**2. Doxycycline**
• 100mg PO BID × 5 days

**3. Respiratory Fluoroquinolone** (if allergies)
• Levofloxacin 750mg daily × 5 days
• Moxifloxacin 400mg daily × 5 days

**⚠️ Macrolide monotherapy (azithromycin) NO LONGER recommended**
• S. pneumoniae resistance >30% in US
• Only use if local resistance <25%

**Duration:** 5 days if afebrile ≥48h and clinically stable

**Return precautions:** Worsening symptoms, persistent fever >48h, new chest pain, hemoptysis`,citation:[1,5],recommendation:"Amoxicillin 1g PO TID or doxycycline 100mg BID × 5 days. NO macrolide monotherapy. Return if worsening.",confidence:"recommended",summary:"Healthy outpatient: amoxicillin 1g TID or doxycycline 100mg BID × 5 days; NO macrolide monotherapy"},{id:"pna-outpatient-comorbid-abx",type:"result",module:3,title:"Outpatient CAP — With Comorbidities",body:`[Antibiotic Dosing Reference](#/info/pna-abx-dosing)

**IDSA 2019 — Choose ONE regimen:**

**Option 1: Respiratory Fluoroquinolone** (preferred)
• Levofloxacin 750mg PO daily × 5 days, OR
• Moxifloxacin 400mg PO daily × 5 days

**Option 2: Beta-lactam + Macrolide/Doxycycline**
• Amoxicillin-clavulanate 875/125mg TID × 5 days, PLUS
• Azithromycin 500mg day 1, then 250mg daily × 4 days, OR
• Doxycycline 100mg BID × 5 days

**Option 3: 3rd-Gen Cephalosporin + Macrolide**
• Cefpodoxime 200mg BID + azithromycin × 5 days

**Duration:** 5 days if afebrile ≥48h and clinically stable

**Close follow-up:** Return in 48-72h if not improving`,citation:[1,5],recommendation:"FQ monotherapy OR beta-lactam + macrolide/doxy × 5 days. Close follow-up in 48-72h.",confidence:"recommended",summary:"Comorbid outpatient: FQ monotherapy OR beta-lactam + macrolide/doxy × 5 days"},{id:"pna-mrsa-risk",type:"question",module:4,title:"MRSA Risk Assessment",body:`[MRSA Risk Factors](#/info/pna-mrsa-info)

**Add empiric MRSA coverage if ANY of:**
• Prior MRSA isolation (respiratory or other site)
• IV antibiotics within past 90 days
• Hospitalization within past 90 days
• Nursing home/long-term care resident
• End-stage renal disease (ESRD)
• Injection drug use
• Lung abscess or empyema
• Recent influenza

**Local epidemiology matters:**
• If MRSA prevalence >10-20% in your facility, lower threshold to cover

**MRSA nasal PCR:** Excellent NPV (~95%). If negative, can guide stopping vancomycin at 48h.`,citation:[1,2,6],options:[{label:"MRSA Risk Factors Present",next:"pna-pseudo-risk"},{label:"No MRSA Risk Factors",next:"pna-pseudo-risk"}],summary:"MRSA coverage if: prior isolation, recent hospitalization/abx, ESRD, IVDU, abscess/empyema, recent flu"},{id:"pna-pseudo-risk",type:"question",module:4,title:"Pseudomonas Risk Assessment",body:`[Pseudomonas Risk Factors](#/info/pna-pseudo-info)

**Add empiric Pseudomonas coverage if ANY of:**
• Prior Pseudomonas respiratory isolation (strongest predictor)
• Bronchiectasis
• Severe COPD (FEV1 <25% predicted)
• Tracheostomy history
• Lung abscess or empyema
• Recurrent pneumonia requiring hospitalization

**Note:** Isolated COPD without additional factors has same Pseudomonas risk as general population (~1-2.5%).

**Do NOT add Pseudomonas coverage routinely** — reserve for specific risk factors.`,citation:[1,2,6],options:[{label:"Pseudomonas Risk Factors Present",next:"pna-inpatient-resistant"},{label:"No Pseudomonas Risk Factors",next:"pna-inpatient-nonsevere"}],summary:"Pseudomonas coverage if: prior isolation, bronchiectasis, severe COPD, tracheostomy; NOT routine COPD"},{id:"pna-inpatient-nonsevere",type:"result",module:4,title:"Inpatient CAP — Non-Severe",body:`[Antibiotic Dosing Reference](#/info/pna-abx-dosing)

**IDSA 2019 — Choose ONE regimen:**

**Option 1: Beta-lactam + Macrolide** (preferred)
• Ceftriaxone 1-2g IV daily + azithromycin 500mg IV/PO daily, OR
• Ampicillin-sulbactam 3g IV Q6h + azithromycin 500mg daily

**Option 2: Respiratory Fluoroquinolone Monotherapy**
• Levofloxacin 750mg IV/PO daily, OR
• Moxifloxacin 400mg IV/PO daily

**If MRSA risk flagged, add:**
• Vancomycin 15-20 mg/kg IV Q8-12h (target trough 15-20), OR
• Linezolid 600mg IV/PO BID

**Duration:** 5 days total (IV + PO) if:
• Afebrile ≥48h
• Clinically stable (RR <24, HR <100, SBP >90)
• Tolerating PO
• Improving mentation

**De-escalation:** Stop MRSA coverage at 48h if cultures negative and improving.`,citation:[1,5,6],recommendation:"CTX + azithro OR FQ monotherapy. Add vanc/linezolid if MRSA risk. 5 days total. De-escalate at 48h.",confidence:"recommended",summary:"Non-severe inpatient: CTX + azithro OR FQ; add vanc/linezolid if MRSA risk; 5 days total"},{id:"pna-inpatient-resistant",type:"result",module:4,title:"Inpatient CAP — MRSA/Pseudomonas Risk",body:`[Antibiotic Dosing Reference](#/info/pna-abx-dosing)

**Empiric Regimen (cover all gaps):**

**Anti-pseudomonal Beta-lactam (choose one):**
• Cefepime 2g IV Q8h, OR
• Piperacillin-tazobactam 4.5g IV Q6h, OR
• Meropenem 1g IV Q8h (if ESBL concern)

**PLUS Atypical Coverage:**
• Azithromycin 500mg IV daily, OR
• Levofloxacin 750mg IV daily (also covers Pseudomonas)

**PLUS MRSA Coverage (if flagged):**
• Vancomycin 15-20 mg/kg IV Q8-12h (trough 15-20), OR
• Linezolid 600mg IV/PO BID

**De-escalation at 48h:**
• Stop Pseudomonas coverage if cultures negative
• Stop MRSA coverage if nasal PCR negative or cultures negative
• Narrow based on susceptibilities

**Duration:** 5-7 days (may extend if slow response)`,citation:[1,2,6],recommendation:"Cefepime/pip-tazo + azithro/levo + vanc. Aggressive de-escalation at 48h based on cultures.",confidence:"recommended",summary:"MRSA/Pseudomonas risk: cefepime/pip-tazo + azithro/levo + vanc; de-escalate at 48h based on cultures"},{id:"pna-icu",type:"result",module:4,title:"Severe CAP — ICU Admission",body:`[Severe CAP Criteria](#/info/pna-severe-info) | [Antibiotic Dosing Reference](#/info/pna-abx-dosing)

**Standard Severe CAP Regimen:**

**Beta-lactam + Macrolide or FQ:**
• Ceftriaxone 2g IV daily + azithromycin 500mg IV daily, OR
• Ceftriaxone 2g IV daily + levofloxacin 750mg IV daily

**If Pseudomonas risk:**
• Cefepime 2g IV Q8h OR piperacillin-tazobactam 4.5g IV Q6h
• PLUS levofloxacin 750mg IV daily (dual Pseudomonas coverage)

**If MRSA risk:**
• ADD vancomycin 25-30 mg/kg loading then 15-20 mg/kg Q8-12h, OR
• ADD linezolid 600mg IV BID

**Additional ICU considerations:**
• Steroids: Consider methylprednisolone 40mg IV daily × 5 days if refractory shock
• Source control: Check for empyema, abscess
• Blood cultures × 2 before antibiotics
• Procalcitonin at baseline (helps guide de-escalation)

**Duration:** 7 days minimum; reassess at 48-72h`,citation:[1,2,7],recommendation:"CTX 2g + azithro/levo. Add anti-pseudomonal + vanc if risk factors. Consider steroids if shock. 7+ days.",confidence:"definitive",summary:"Severe/ICU CAP: CTX 2g + azithro/levo; add anti-pseudomonal + vanc if risk factors; consider steroids if shock"},{id:"pna-hap-start",type:"info",module:5,title:"Hospital-Acquired Pneumonia",body:`**Definitions:**
• **HAP:** Pneumonia ≥48h after hospital admission (non-intubated)
• **VAP:** Pneumonia 48-72h after endotracheal intubation

**Key pathogens (different from CAP):**
• Staphylococcus aureus (including MRSA)
• Pseudomonas aeruginosa
• Enterobacteriaceae (Klebsiella, E. coli)
• Acinetobacter (ICU-associated)

**All HAP/VAP requires coverage for:**
1. S. aureus (MRSA if local rate >10-20%)
2. Pseudomonas aeruginosa
3. Gram-negative bacilli

**MDR Risk Factors:**
• IV antibiotics within 90 days
• Septic shock
• ARDS
• High antibiotic use in unit
• Prolonged hospitalization before ICU`,citation:[2,6],next:"pna-hap-mdr",summary:"HAP = ≥48h post-admission; VAP = 48-72h post-intubation; must cover MRSA + Pseudomonas + GNB"},{id:"pna-hap-mdr",type:"question",module:5,title:"MDR Risk Assessment",body:`**Assess risk for multidrug-resistant organisms:**

**High MDR Risk if ANY of:**
• IV antibiotics within 90 days
• Septic shock at time of VAP/HAP
• ARDS preceding VAP
• ≥5 days hospitalization prior to VAP
• Acute renal replacement therapy prior to VAP
• High local MRSA prevalence (>10-20%)
• High local gram-negative resistance rates

**Local antibiogram is critical** — adjust based on your facility's resistance patterns.`,citation:[2],options:[{label:"High MDR Risk",next:"pna-hap-abx-mdr"},{label:"Low MDR Risk",next:"pna-hap-abx"}],summary:"High MDR risk: recent abx, shock, ARDS, prolonged hospitalization, high local resistance"},{id:"pna-hap-abx",type:"result",module:5,title:"HAP/VAP — Low MDR Risk",body:`[Antibiotic Dosing Reference](#/info/pna-abx-dosing)

**Empiric Regimen:**

**Anti-pseudomonal Beta-lactam (choose one):**
• Piperacillin-tazobactam 4.5g IV Q6h, OR
• Cefepime 2g IV Q8h, OR
• Levofloxacin 750mg IV daily (if beta-lactam allergy)

**MRSA Coverage (if local rate >10-20%):**
• Vancomycin 15-20 mg/kg IV Q8-12h, OR
• Linezolid 600mg IV BID

**Duration:** 7 days total

**De-escalation:**
• Stop MRSA coverage at 48h if cultures negative
• Narrow based on susceptibilities
• Can shorten to 5 days if rapid clinical improvement

**Aminoglycosides: NEVER as monotherapy** (increased mortality)`,citation:[2,6],recommendation:"Pip-tazo or cefepime ± vanc. 7 days. De-escalate at 48h if cultures negative. Never aminoglycoside monotherapy.",confidence:"recommended",summary:"Low MDR HAP/VAP: pip-tazo or cefepime ± vanc; 7 days; de-escalate at 48h if cultures negative"},{id:"pna-hap-abx-mdr",type:"result",module:5,title:"HAP/VAP — High MDR Risk",body:`[Antibiotic Dosing Reference](#/info/pna-abx-dosing)

**Empiric Regimen (broad coverage):**

**TWO anti-pseudomonal agents from different classes:**

**Agent 1 — Beta-lactam:**
• Piperacillin-tazobactam 4.5g IV Q6h, OR
• Cefepime 2g IV Q8h, OR
• Meropenem 1g IV Q8h (if ESBL concern), OR
• Imipenem 500mg IV Q6h

**Agent 2 — Non-beta-lactam:**
• Levofloxacin 750mg IV daily, OR
• Ciprofloxacin 400mg IV Q8h, OR
• Amikacin 15-20 mg/kg IV daily, OR
• Tobramycin 5-7 mg/kg IV daily

**PLUS MRSA Coverage:**
• Vancomycin 25-30 mg/kg loading, then 15-20 mg/kg Q8-12h, OR
• Linezolid 600mg IV BID (may be preferred for lung penetration)

**Duration:** 7 days

**De-escalation:** Aggressive narrowing at 48-72h based on cultures`,citation:[2,6],recommendation:"Dual anti-pseudomonal (different classes) + vanc/linezolid. 7 days. Aggressive de-escalation at 48-72h.",confidence:"definitive",summary:"High MDR HAP/VAP: dual anti-pseudomonal (different classes) + vanc/linezolid; 7 days; aggressive de-escalation"},{id:"pna-complicated-start",type:"question",module:6,title:"Complicated Pneumonia",body:`[Effusion Assessment](#/info/pna-effusion-info)

**Complicated pneumonia includes:**
• Parapneumonic effusion
• Empyema
• Lung abscess
• Necrotizing pneumonia

**Initial assessment:**
• Chest imaging (CT preferred if complicated PNA suspected)
• If effusion present → diagnostic thoracentesis
• Send fluid for: pH, glucose, LDH, protein, cell count, gram stain, culture

**What does the patient have?**`,citation:[8],options:[{label:"Parapneumonic Effusion",next:"pna-effusion-assess"},{label:"Empyema",next:"pna-empyema"},{label:"Lung Abscess",next:"pna-abscess"}],summary:"Complicated PNA: effusion vs empyema vs abscess; CT preferred; thoracentesis for effusions"},{id:"pna-effusion-assess",type:"question",module:6,title:"Parapneumonic Effusion Assessment",body:`[RAPID Score](#/info/pna-rapid)

**Step 1: Confirm exudate (Light's Criteria — ANY 1):**
• Pleural/serum protein ratio >0.5
• Pleural/serum LDH ratio >0.6
• Pleural LDH >2/3 upper limit of serum normal

**Step 2: ACCP Staging (determines drainage need):**

| Stage | Pleural Findings | Risk | Drainage? |
|-------|-----------------|------|----------|
| 1 | Minimal (<10mm), free-flowing | Very low | No |
| 2 | >10mm, free-flowing, pH ≥7.2, glucose ≥60, negative culture | Low | No |
| 3 | pH <7.2 OR glucose <40 OR positive culture OR loculated | Moderate | **Yes** |
| 4 | Frank pus | High | **Yes** |

**What stage is this effusion?**`,citation:[8,9,13],options:[{label:"Stage 1-2: Simple Effusion",next:"pna-effusion-simple"},{label:"Stage 3: Complicated Effusion",next:"pna-effusion-complicated"},{label:"Stage 4: Empyema (Frank Pus)",next:"pna-empyema"}],summary:"ACCP staging: Stage 1-2 = no drainage; Stage 3 (pH <7.2, loculated, positive culture) = drain; Stage 4 (pus) = drain"},{id:"pna-effusion-simple",type:"result",module:6,title:"Simple Parapneumonic Effusion (Stage 1-2)",body:`**Management — Antibiotics alone:**

• Standard CAP regimen based on severity
• Duration: 5-7 days
• Drainage NOT required

**Monitoring:**
• Repeat imaging at 48-72h
• 95% resolve with antibiotics alone

**⚠️ Indications to Reclassify → Drain:**
• Enlarging effusion despite antibiotics
• Persistent fever >72h
• Clinical deterioration
• New loculations on follow-up imaging

**Re-tap if any of above** — check pH, glucose, culture

If now meets Stage 3-4 criteria → proceed to drainage pathway.`,citation:[8,13],recommendation:"Antibiotics alone. Repeat imaging 48-72h. Re-tap if enlarging, persistent fever, or deteriorating.",confidence:"recommended",summary:"Simple effusion: antibiotics alone; 95% resolve; re-tap if enlarging, fever >72h, or deteriorating"},{id:"pna-effusion-complicated",type:"question",module:6,title:"Complicated Effusion — Drainage Method",body:`**Drainage is REQUIRED for Stage 3 effusions.**

**Assess effusion characteristics:**

**Free-flowing (no loculations):**
• Chest tube (≥14 Fr) or pigtail catheter
• Success rate ~90%

**Loculated/Septated:**
• tPA + DNase (MIST2 protocol) with chest tube
• Success rate ~90% vs 16% for tube alone
• Alternative: early VATS

**Large/Organizing (>50% hemithorax or pleural thickening >2mm):**
• Consider early VATS
• Higher tube failure rate

**What are the effusion characteristics?**`,citation:[8,9,14],options:[{label:"Free-Flowing — Chest Tube",next:"pna-drainage-tube"},{label:"Loculated — tPA/DNase or VATS",next:"pna-drainage-fibrinolytics"},{label:"Large/Organizing — Consider Early Surgery",next:"pna-surgery-indications"}],summary:"Free-flowing = tube; loculated = tPA/DNase or VATS; large/organizing = consider early surgery"},{id:"pna-drainage-tube",type:"question",module:6,title:"Chest Tube Drainage",body:`**Chest Tube Placement:**

**Size:** ≥14 Fr (larger not proven better)
• Small-bore (10-14 Fr) catheter equally effective
• Image-guided placement preferred

**Placement:**
• Under ultrasound or CT guidance
• Avoid "safe triangle" blind insertion if loculated

**Management:**
• -20 cm H2O suction
• Daily drainage volume tracking
• Flush Q6-8h with 20-30mL saline

Cough or chest tightness while draining a large effusion: [Re-expansion pulmonary edema](#/info/reexpansion-pulmonary-edema)

**Success criteria at 24-48h:**
• Clinical improvement (fever, WBC, oxygenation)
• Drainage >200mL/day initially
• CXR: lung re-expansion, decreasing fluid

**Assess response at 24-48h:**`,citation:[8,9],options:[{label:"Adequate Response — Continue Tube",next:"pna-drainage-success"},{label:"Inadequate Response — Escalate",next:"pna-drainage-failed"}],summary:"Small-bore (10-14 Fr) image-guided; -20 cmH2O suction; assess response at 24-48h"},{id:"pna-drainage-fibrinolytics",type:"info",module:6,title:"Intrapleural Fibrinolytics (MIST2)",body:`**tPA + DNase Protocol (MIST2 Trial):**

**Indication:** Loculated/septated parapneumonic effusion or empyema

**Regimen:**
• tPA 10mg + DNase 5mg in 30mL saline
• Instill via chest tube, clamp 1 hour
• BID × 3 days (6 total doses)

**Evidence (MIST2 NEJM 2011):**
• Combination: 90% success, 4% surgery rate
• tPA alone: 55% success
• DNase alone: 22% success
• Placebo: 16% success

**Contraindications:**
• Bronchopleural fistula
• Active bleeding/coagulopathy
• Recent surgery (<2 weeks)
• Allergy to components

**Monitor for:**
• Chest pain (common, transient)
• Bleeding (rare but serious)
• Systemic fibrinolysis (very rare)

**Assess response after 3 days. If inadequate → surgery.**`,citation:[8,14],next:"pna-drainage-tube",summary:"MIST2: tPA 10mg + DNase 5mg BID × 3 days; 90% success vs 16% placebo; contraindicated if fistula/bleeding"},{id:"pna-drainage-success",type:"result",module:6,title:"Successful Tube Drainage",body:`**Tube Management:**

**Continue drainage until:**
• Output <100-150 mL/day (some use <50mL)
• CXR shows lung re-expansion
• No air leak

**Tube Removal:**
• When output low AND imaging clear
• Consider water seal trial before removal
• CXR 2-4h post-removal to rule out pneumothorax

**Antibiotics:**
• Ampicillin-sulbactam 3g IV Q6h, OR
• Piperacillin-tazobactam 4.5g IV Q6h
• Add MRSA coverage if risk factors
• **Duration: 2-4 weeks total** (IV → PO transition)

**PO Transition Options:**
• Amoxicillin-clavulanate 875mg TID
• If MRSA: add TMP-SMX or linezolid

**Follow-up:**
• CXR at 4-6 weeks
• Persistent opacity → CT to assess for trapped lung`,citation:[8,9],recommendation:"Remove tube when <100-150mL/day + lung re-expanded. Antibiotics 2-4 weeks total. CXR at 4-6 weeks.",confidence:"recommended",summary:"Remove tube when <100-150mL/day + lung re-expanded; antibiotics 2-4 weeks; follow-up CXR 4-6 weeks"},{id:"pna-drainage-failed",type:"question",module:6,title:"Failed Tube Drainage — Escalation",body:`**Signs of Drainage Failure (at 24-48h):**
• Persistent fever
• No clinical improvement
• Persistent/enlarging effusion on imaging
• Loculations developing
• Tube output <50mL with significant residual fluid

**Options:**

**1. Intrapleural Fibrinolytics (if not yet tried):**
• tPA + DNase protocol
• Success ~90% for loculated effusions

**2. VATS (Video-Assisted Thoracoscopic Surgery):**
• Break up loculations
• Debride fibrinous peel
• Definitive drainage
• Success rate 85-90%

**3. Thoracotomy with Decortication:**
• Reserved for VATS failure or trapped lung
• Higher morbidity but definitive

**What is the next step?**`,citation:[9,14,15],options:[{label:"Try Fibrinolytics First",next:"pna-drainage-fibrinolytics"},{label:"Proceed to VATS",next:"pna-surgery-indications"}],summary:"Failed drainage: try tPA/DNase if not done; otherwise VATS; thoracotomy reserved for VATS failure"},{id:"pna-surgery-indications",type:"result",module:6,title:"Surgical Indications — VATS vs Thoracotomy",body:`**VATS Indications (preferred first-line surgical approach):**

• Failed chest tube ± fibrinolytics (48-72h no improvement)
• Multiloculated empyema
• Empyema with thick fibrinous peel
• Large effusion (>50% hemithorax)
• Organizing effusion (>2mm pleural thickening)
• Early Stage 3 empyema (some centers prefer early VATS)

**VATS Procedure:**
• Debridement of loculations/peel
• Complete evacuation of infected material
• Chest tube placement under direct vision
• Success: 85-90%, mortality 0-2%

**Thoracotomy with Decortication Indications:**

• **VATS failure** (10-15% conversion rate)
• **Trapped lung** (organized fibrous peel preventing expansion)
• **Stage IV empyema** (organized with lung entrapped)
• **Bronchopleural fistula** requiring repair
• **Suspected malignancy** requiring tissue

**Timing Matters:**
• Early surgery (within 7-10 days) has better outcomes
• After 3-4 weeks, fibrosis makes decortication more difficult

**Thoracotomy Risks:**
• Mortality 2-8%
• Prolonged air leak (10-20%)
• Higher morbidity than VATS

**Post-Op:**
• Continue IV antibiotics 2-4 weeks
• CT at 6-8 weeks to assess resolution`,citation:[9,14,15],recommendation:"VATS first if tube/fibrinolytics fail. Thoracotomy for VATS failure, trapped lung, or fistula. Early surgery (7-10d) preferred.",confidence:"definitive",summary:"VATS: failed tube, loculated, organizing; Thoracotomy: VATS failure, trapped lung, fistula. Early surgery (7-10d) better."},{id:"pna-empyema",type:"question",module:6,title:"Empyema (Stage 4) — Frank Pus",body:`[RAPID Score](#/info/pna-rapid) | [Antibiotic Dosing Reference](#/info/pna-abx-dosing)

**Definition:** Frank pus in the pleural space

**IMMEDIATE DRAINAGE REQUIRED**

**Antibiotics (anaerobic coverage critical):**
• Ampicillin-sulbactam 3g IV Q6h, OR
• Piperacillin-tazobactam 4.5g IV Q6h, OR
• Ceftriaxone 2g IV + metronidazole 500mg IV Q8h

**If MRSA risk:** Add vancomycin or linezolid

**Duration:** 2-4 weeks total (IV → PO)

**Common Organisms:**
• Streptococcus (especially S. milleri group)
• Staphylococcus aureus (including MRSA)
• Anaerobes (esp. with aspiration history)
• Gram-negatives (Klebsiella, E. coli)

**Assess effusion characteristics for drainage method:**`,citation:[8,9],options:[{label:"Free-Flowing Pus — Chest Tube",next:"pna-drainage-tube"},{label:"Loculated Pus — tPA/DNase",next:"pna-drainage-fibrinolytics"},{label:"Organizing/Trapped — Early VATS",next:"pna-surgery-indications"}],summary:"Frank pus = immediate drainage; choose method by loculation status; antibiotics 2-4 weeks with anaerobic coverage"},{id:"pna-abscess",type:"result",module:6,title:"Lung Abscess Management",body:`[Antibiotic Dosing Reference](#/info/pna-abx-dosing)

**First-Line Treatment (antibiotics alone):**
• Success rate 63-95%

**Preferred Regimen (anaerobic coverage):**
• Ampicillin-sulbactam 3g IV Q6h, OR
• Amoxicillin-clavulanate 875/125mg PO TID

**Alternative:**
• Ceftriaxone 1-2g IV daily + clindamycin 600mg IV Q6h, OR
• Ceftriaxone + metronidazole 500mg IV Q8h

**Duration:** 3-4 weeks total (minimum)
• IV until clinical improvement (7-14 days)
• PO to complete course
• Treat until cavity resolved or stable on imaging

**When to Drain:**
• Abscess >6 cm (less likely to respond to antibiotics)
• No improvement after 7-14 days antibiotics
• Immunocompromised host
• MRSA, Pseudomonas, or Klebsiella (higher failure rate)

**Drainage Options:** Percutaneous CT-guided (84% success) or endoscopic

**Surgery:** Reserved for failed medical/drainage, hemoptysis, suspected malignancy`,citation:[8,10],recommendation:"Antibiotics first (amp-sulb) × 3-4 weeks. Drain if >6cm, refractory, or resistant organisms.",confidence:"recommended",summary:"Lung abscess: antibiotics first (amp-sulb) × 3-4 weeks; drain if >6cm, refractory, or resistant organisms"},{id:"pna-aspiration",type:"result",module:7,title:"Aspiration Pneumonia",body:`**Modern Approach: DO NOT routinely cover anaerobes**

**Standard treatment = Standard CAP regimen:**
• Beta-lactam + macrolide OR respiratory fluoroquinolone
• Anaerobic coverage NOT needed for simple aspiration PNA

**ADD Anaerobic Coverage ONLY IF:**
• Evidence of empyema
• Necrotizing pneumonia
• Lung abscess (diagnosed on CT)
• Severe periodontal disease + putrid sputum

**When Anaerobic Coverage Needed:**
• Piperacillin-tazobactam 4.5g IV Q6h (monotherapy), OR
• Ampicillin-sulbactam 3g IV Q6h, OR
• Standard CAP regimen + metronidazole 500mg IV Q8h

**Duration:** 5-7 days (longer if abscess/empyema)

**Note:** Aspiration pneumonitis (chemical inflammation) does NOT need antibiotics unless bacterial superinfection develops.`,citation:[1,11],recommendation:"Treat as standard CAP. Add anaerobic coverage ONLY if empyema, abscess, or necrotizing. 5-7 days.",confidence:"recommended",summary:"Aspiration PNA: treat as standard CAP; add anaerobic coverage ONLY if empyema, abscess, or necrotizing"},{id:"pna-influenza",type:"result",module:7,title:"Influenza Pneumonia",body:`**Antiviral Therapy (start within 48h, but benefit even if later):**
• Oseltamivir 75mg PO BID × 5 days, OR
• Peramivir 600mg IV × 1 (if unable to take PO)

**Bacterial Superinfection Risk:** 26-77% of hospitalized influenza patients

**When to Add Bacterial Coverage:**
• Severe disease at presentation (extensive infiltrates, respiratory failure, hypotension)
• Deterioration after initial improvement
• Persistent/recurrent fever after 3-5 days

**Bacterial Coverage (if needed):**
• Standard CAP regimen (CTX + azithro or FQ)
• MRSA coverage NOT routine — only if specific risk factors
• Most common: S. pneumoniae, S. aureus

**De-escalation:** Can stop bacterial antibiotics at 48-72h if:
• Clinically stable
• Cultures negative
• Low suspicion for bacterial pneumonia

**Duration:** Antiviral × 5 days; antibiotics × 5 days if started

[Influenza & COVID-19](#/tree/influenza-covid)`,citation:[1,12],recommendation:"Oseltamivir 75mg BID × 5d. Add CAP abx if severe or deteriorating. MRSA coverage not routine.",confidence:"recommended",summary:"Influenza PNA: oseltamivir 75mg BID × 5d; add CAP abx if severe or deteriorating; MRSA coverage not routine"},{id:"pna-disposition",type:"question",module:8,title:"Disposition Decision",body:`**Criteria for Discharge (all must be met):**
• Temperature <37.8°C for ≥24h
• Heart rate <100 bpm
• Respiratory rate <24
• Systolic BP ≥90 mmHg
• O2 sat ≥90% on room air (or baseline)
• Tolerating oral intake
• Normal mentation (or baseline)
• Able to take oral antibiotics

**Red flags requiring extended observation:**
• Persistent hypoxia
• Hemodynamic instability
• Altered mentation
• Inability to tolerate PO
• Unreliable follow-up
• Complicated pneumonia (effusion, abscess)`,citation:[1],options:[{label:"Meets Discharge Criteria",next:"pna-discharge"},{label:"Does Not Meet Criteria → Continue Inpatient",next:"pna-inpatient-monitoring"}],summary:"Discharge if: afebrile 24h, HR <100, RR <24, SBP ≥90, O2 sat ≥90%, tolerating PO, normal mentation"},{id:"pna-discharge",type:"result",module:8,title:"Discharge Instructions",body:`**Oral Antibiotic Transition:**
• Complete total 5-day course (IV + PO)
• Respiratory fluoroquinolone if monotherapy appropriate
• Amoxicillin-clavulanate + azithromycin if combination needed

**Follow-up:**
• PCP follow-up within 1 week
• Repeat chest X-ray at 6-8 weeks (especially if smoker, age >50, or persistent symptoms)
• Pneumococcal and influenza vaccination if not up to date

**Return Precautions:**
• Worsening shortness of breath
• Persistent fever >48h
• New chest pain
• Hemoptysis
• Confusion or lethargy

**Smoking Cessation:** Counsel all smokers; offer NRT or prescription therapy`,citation:[1],recommendation:"Complete 5-day abx course PO. PCP follow-up 1 week. Repeat CXR 6-8 weeks if smoker or >50yo.",confidence:"recommended",summary:"Discharge: complete 5-day abx course PO; PCP follow-up 1 week; repeat CXR 6-8 weeks if smoker or >50yo"},{id:"pna-inpatient-monitoring",type:"info",module:8,title:"Inpatient Monitoring",body:`**Reassess at 48-72h:**

**Signs of Clinical Response:**
• Defervescence
• Improving oxygenation
• Decreasing WBC
• Declining procalcitonin
• Hemodynamic stability

**If NOT Improving:**
• Re-culture (blood, sputum, consider BAL)
• CT chest to evaluate for complications (abscess, empyema)
• Broaden antibiotic coverage
• Consider resistant organisms or alternate diagnosis

**Alternate Diagnoses to Consider:**
• PE with infarct
• Malignancy
• Organizing pneumonia
• Drug-induced pneumonitis
• Heart failure with infiltrates

**De-escalation:**
• Narrow antibiotics based on culture results
• Stop MRSA/Pseudomonas coverage if cultures negative
• Use procalcitonin to guide stopping antibiotics`,citation:[1,2],next:"pna-disposition",summary:"Reassess 48-72h; if not improving: re-culture, CT chest, broaden coverage; consider PE, malignancy, CHF"}],d=[{num:1,text:"Metlay JP, et al. Diagnosis and Treatment of Adults with Community-Acquired Pneumonia: IDSA/ATS Clinical Practice Guideline. Am J Respir Crit Care Med. 2019;200(7):e45-e67."},{num:2,text:"Kalil AC, et al. Management of Adults with Hospital-Acquired and Ventilator-Associated Pneumonia: IDSA/ATS Clinical Practice Guidelines. Clin Infect Dis. 2016;63(5):e61-e111."},{num:3,text:"Fine MJ, et al. A prediction rule to identify low-risk patients with community-acquired pneumonia. N Engl J Med. 1997;336(4):243-250."},{num:4,text:"Charles PG, et al. SMART-COP: a tool for predicting the need for intensive respiratory or vasopressor support in community-acquired pneumonia. Clin Infect Dis. 2008;47(3):375-384."},{num:5,text:"Mandell LA, Wunderink RG. Pneumonia. In: Jameson JL, et al., eds. Harrison's Principles of Internal Medicine. 21st ed. McGraw-Hill; 2022."},{num:6,text:"Farkas J. Severe Community-Acquired Pneumonia. EMCrit IBCC. https://emcrit.org/ibcc/pneumonia/ Accessed 2026."},{num:7,text:"Torres A, et al. Effect of corticosteroids on treatment failure among hospitalized patients with severe community-acquired pneumonia and high inflammatory response. JAMA. 2015;313(7):677-686."},{num:8,text:"Rahman NM, et al. Intrapleural use of tissue plasminogen activator and DNase in pleural infection. N Engl J Med. 2011;365(6):518-526."},{num:9,text:"Corcoran JP, et al. Pleural infection: past, present, and future directions. Lancet Respir Med. 2015;3(7):563-577."},{num:10,text:"Kuhajda I, et al. Lung abscess-etiology, diagnostic and treatment options. Ann Transl Med. 2015;3(13):183."},{num:11,text:"Mandell LA, Niederman MS. Aspiration Pneumonia. N Engl J Med. 2019;380(7):651-663."},{num:12,text:"Uyeki TM, et al. Clinical Practice Guidelines by IDSA: 2018 Update on Diagnosis, Treatment, Chemoprophylaxis, and Institutional Outbreak Management of Seasonal Influenza. Clin Infect Dis. 2019;68(6):e1-e47."},{num:13,text:"Colice GL, et al. Medical and Surgical Treatment of Parapneumonic Effusions: An Evidence-Based Guideline. ACCP. Chest. 2000;118(4):1158-1171."},{num:14,text:"Piccolo F, et al. Management of the Infected Pleural Space. Semin Respir Crit Care Med. 2019;40(3):370-382."},{num:15,text:"Reichert M, et al. Surgical treatment of pleural empyema: comparison of VATS decortication versus open thoracotomy. J Thorac Dis. 2021;13(7):4398-4406."}];export{c as PNEUMONIA_NODES,b as PNEUMONIA_MODULE_LABELS,a as PNEUMONIA_CRITICAL_ACTIONS,d as PNEUMONIA_CITATIONS};
