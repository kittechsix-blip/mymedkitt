import"./shared-yfkerqfw.js";var a=[{id:"bronch-start",type:"info",module:1,title:"Bronchiolitis — Clinical Recognition",body:`**Inclusion Criteria:**
• Age >28 days and <24 months
• Clinical symptoms: increased work of breathing, persistent cough, feeding difficulty, ± fever
• First episode of wheezing OR diagnosis of bronchiolitis

If respiratory arrest is imminent, triage and initiate care in the resuscitation room.

Use the [BAS Calculator](#/calculator/bas) for objective severity scoring.

See [NOT Recommended Interventions](#/info/bronch-not-recommended) — CXR, viral testing, albuterol, steroids, and antibiotics have no role in standard bronchiolitis.`,images:[{src:"images/bronchiolitis/bronchiolitis-cxr.jpg",alt:"Infant AP chest X-ray showing bilateral hyperinflation, flattened diaphragms, and perihilar peribronchial streaking in bronchiolitis",caption:"Bronchiolitis CXR — hyperinflation and peribronchial thickening. CXR is NOT routinely indicated but shows classic radiographic changes when ordered. (CC BY 2.0, Di Nardo et al.)"}],citation:[1,2],next:"bronch-exclude",summary:"Age 28d-24mo, first wheeze, increased WOB — CXR and albuterol NOT indicated"},{id:"bronch-exclude",type:"question",module:1,title:"Exclusion Criteria",body:`Does the patient have **any** of the following?

• Chronic lung disease or cystic fibrosis
• Congenital heart disease
• Immunodeficiency
• Toxic appearance or shock
• Neuromuscular disease
• Artificial or abnormal airway
• Recurrent wheezing (>3 episodes)
• Respiratory failure requiring mechanical ventilation`,citation:[1,2],options:[{label:"No exclusions",description:"Proceed with standard bronchiolitis pathway",next:"bronch-severity"},{label:"Exclusion criteria present",description:"Patient has comorbidities or does not meet inclusion",next:"bronch-excluded",urgency:"urgent"}],summary:"Exclude CHD, chronic lung, immunodeficiency, recurrent wheeze from pathway"},{id:"bronch-excluded",type:"result",module:1,title:"Not Eligible for Standard Pathway",body:`This pathway applies to previously healthy infants with first-episode bronchiolitis. Patients with significant comorbidities require **individualized evaluation and management**.

Consider:
• Subspecialty consultation
• Alternative diagnoses (reactive airway disease, [pertussis](#/tree/pertussis), foreign body)
• Management guided by underlying condition`,recommendation:"Individualized management required. Consider subspecialty consult.",confidence:"recommended",citation:[1],summary:"Comorbidities need individualized management — not standard pathway"},{id:"bronch-severity",type:"question",module:2,title:"Severity Assessment",body:`Classify severity using clinical findings. Use the [BAS Calculator](#/calculator/bas) for objective scoring.

**Document BAS score before and after all interventions.**`,calculatorLinks:[{id:"bas",label:"BAS Calculator"}],citation:[1,2],options:[{label:"Mild (BAS 0–3)",description:"Alert, active, feeding well. None or minimal retractions. RR normal to mildly elevated (<50). SpO₂ ≥90% awake or ≥88% asleep.",next:"bronch-mild"},{label:"Moderate (BAS 4–8)",description:"Alert, consolable, feeding decreased. Minimal to moderate retractions. RR 50–69. SpO₂ <90% awake or <88% asleep.",next:"bronch-moderate"},{label:"Severe (BAS 9–12)",description:"Fussy, difficult to console, poor feeding. Moderate to severe retractions. RR ≥70. SpO₂ <90% awake or <88% asleep.",next:"bronch-severe",urgency:"urgent"}],summary:"BAS calculator before and after every intervention for objective scoring"},{id:"bronch-mild",type:"info",module:2,title:"Mild Bronchiolitis — Supportive Care",body:`**Interventions:**
• Nasal suction using nasal aspirator (gentle, superficial — **NOT** deep suction beyond nasopharynx)
• Reposition for comfort
• Assess hydration status and encourage PO fluids

**Document BAS score before and after interventions.**

Observe for 1–2 hours, then reassess.

See [NOT Recommended Interventions](#/info/bronch-not-recommended).`,citation:[1,2],next:"bronch-mild-reassess",summary:"Gentle nasal suction + PO fluids + observe 1-2hrs — no meds needed"},{id:"bronch-moderate",type:"info",module:2,title:"Moderate Bronchiolitis — Notify Provider",body:`**NOTIFY PROVIDER**

**Interventions:**
• Nasal suction using nasal aspirator
• Rehydration (IV if unable to tolerate PO)
• Supplemental O₂ via nasal cannula or simple mask
• Target SpO₂ ≥90% awake or ≥88% asleep

**Document BAS score before and after interventions.**

See [NOT Recommended Interventions](#/info/bronch-not-recommended).`,citation:[1,2],next:"bronch-resp-check",summary:"Notify provider — suction, O2, IV if poor PO, target SpO2 >=90%"},{id:"bronch-severe",type:"info",module:2,title:"Severe Bronchiolitis — Escalate",body:`**NOTIFY PROVIDER IMMEDIATELY**

**Interventions:**
• Nasal suction using nasal aspirator
• Supplemental O₂ — prepare for HFNC initiation
• Assess dehydration — IV fluid resuscitation if needed
• Continuous monitoring
• Place PIV if not already done

Proceed directly to HFNC initiation.`,citation:[1,2,3],next:"bronch-hfnc-init",summary:"HFNC immediately — IV access, continuous monitoring, notify stat",safetyLevel:"warning"},{id:"bronch-mild-reassess",type:"question",module:3,title:"Mild — Reassessment",body:`Reassess after 1–2 hours of supportive care.

Check: SpO₂, RR, work of breathing, ability to feed, hydration status.

Use [BAS Calculator](#/calculator/bas) for objective scoring.`,citation:[1],options:[{label:"Improving — meets discharge criteria",description:"SpO₂ ≥90% RA, RR <60, feeding well, parents comfortable",next:"bronch-ed-dc"},{label:"Not improving or worsening",description:"Escalate to moderate pathway",next:"bronch-moderate"}],summary:"Reassess 1-2hrs — SpO2 >=90% RA and feeding well qualifies discharge"},{id:"bronch-resp-check",type:"question",module:3,title:"Response to Interventions",body:`Reassess after nasal suction and supplemental O₂.

Are **oxygen needs AND work of breathing** adequately managed?`,citation:[1,2],options:[{label:"Improving — meets discharge criteria",description:"SpO₂ ≥90% RA, RR <60, minimal WOB, feeding well",next:"bronch-ed-dc"},{label:"Stable on NC/mask — admit",description:"Requires ongoing supplemental O₂ but not escalating",next:"bronch-admit-acu"},{label:"Not improving — escalate to HFNC",description:"O₂ and WOB needs not met with NC/simple mask",next:"bronch-hfnc-init",urgency:"urgent"}],summary:"After suction + O2 — discharge, NC admit, or escalate HFNC"},{id:"bronch-hfnc-init",type:"info",module:3,title:"HFNC Initiation",body:`**Starting Flow Rates:**
• <7 kg: **4 LPM**
• ≥7 kg: **6 LPM**

Start FiO₂ at 21%, titrate to maintain SpO₂ ≥90%.

Patient must be watched for at least **30 minutes** in the ED after starting HFNC.

Continuous pulse oximetry required.

**Feeding:** NPO for ~1 hour to assess response.

See [HFNC Protocol Reference](#/info/bronch-hfnc-protocol) for full details including contraindications and max flow rates.`,citation:[2,3],next:"bronch-hfnc-assess",summary:"HFNC: <7kg 4 LPM, >=7kg 6 LPM — FiO2 21% titrate SpO2 >=90%"},{id:"bronch-hfnc-assess",type:"question",module:3,title:"HFNC Response (Q15min BAS)",body:`Assess BAS every 15 minutes after HFNC initiation.

If BAS ≥9: **suction first**, then reassess. If still ≥9 after suction, contact primary team.

Use [BAS Calculator](#/calculator/bas) for scoring.`,calculatorLinks:[{id:"bas",label:"BAS Calculator"}],citation:[3],options:[{label:"BAS <9 — improving",description:"Continue current settings, transition to maintenance",next:"bronch-hfnc-stable"},{label:"BAS ≥9 persists after suction",description:"Contact primary team. Consider escalation.",next:"bronch-hfnc-escalate",urgency:"urgent"}],summary:"BAS q15min on HFNC — suction first if >=9 then reassess"},{id:"bronch-hfnc-stable",type:"info",module:3,title:"HFNC Maintenance",body:`**Monitoring:**
• Continuous pulse oximetry
• BAS Q4h or per PEWS score
• Document HR, RR, pulse ox
• Suction PRN + BAS Q4h

**Feeding:**
• Mild BAS → May resume PO (first feed observed by staff)
• Moderate to severe BAS → Consider NG feeds

Must be **stable for ≥4 hours** on maintenance phase before weaning.

See [HFNC Weaning Protocol](#/info/bronch-hfnc-weaning) and [Feeding Guidelines](#/info/bronch-feeding).`,citation:[3],next:"bronch-wean-check",summary:"Stable HFNC: monitoring, BAS q4h, must be stable >=4hrs before wean"},{id:"bronch-hfnc-escalate",type:"question",module:3,title:"Escalation Decision",body:`Patient not improving on HFNC.

**If NOT at max flow:** Increase by 2 LPM.
• Max: 2 LPM/kg for ≤7 kg, **14 LPM** for >7 kg
• Monitor for signs of excess flow

**Critical care consult triggers:**
• Worsening after 60 minutes on HFNC
• Severe respiratory distress on HFNC
• FiO₂ >50%
• Flow rates above recommended maximum
• Apnea
• Severe dehydration or shock`,citation:[2,3],options:[{label:"Increase flow — reassess",description:"Not at max flow. Increase 2 LPM, reassess in 15 min.",next:"bronch-hfnc-assess"},{label:"Worsening on max flow (<60 min)",description:"High acuity admission",next:"bronch-admit-high",urgency:"urgent"},{label:"Worsening >60 min / apnea / PPV needed",description:"PICU / Critical care consult",next:"bronch-picu",urgency:"critical"}],summary:"Increase 2 LPM if not max — PICU if worsening >60min or apnea",safetyLevel:"warning"},{id:"bronch-wean-check",type:"question",module:4,title:"Ready to Wean?",body:`Has the patient been stable on current HFNC settings for **≥4 hours**?

See [HFNC Weaning & Holiday Protocol](#/info/bronch-hfnc-weaning) for detailed criteria and weaning steps.`,citation:[3],options:[{label:"Yes — stable ≥4 hours",description:"Begin weaning protocol. Admit for continued monitoring.",next:"bronch-admit-acu"},{label:"Not yet stable",description:"Continue maintenance phase. Reassess in 4 hours.",next:"bronch-hfnc-stable"}],summary:"Stable >=4hrs HFNC maintenance required before wean attempt"},{id:"bronch-ed-dc",type:"result",module:4,title:"ED Discharge",body:`**ALL discharge criteria must be met:**
• SpO₂ ≥90% on room air
• Respirations <60/min and/or minimal to no increased WOB
• Tolerating oral feeding at a level to maintain hydration
• Parents comfortable with providing home care
• Parent/guardian education complete

**Parent Education:**
• [Bronchiolitis: Home Care (English)](#/info/bronch-parent-en)
• [Bronquiolitis: Cuidados en el Hogar (Español)](#/info/bronch-parent-es)

**Return precautions:** Feeding decreases >50%, worsening breathing, signs of dehydration (fewer wet diapers, no tears, dry mouth), fever ≥100.4°F in infants <3 months.

**Follow up with pediatrician in 1–2 days.**`,recommendation:"Discharge with education. Parents should demonstrate nasal suction technique. Follow up with PCP in 1–2 days.",confidence:"recommended",citation:[1,2],summary:"Discharge: SpO2 >=90% RA, RR <60, feeding well, parents suction demo"},{id:"bronch-admit-acu",type:"result",module:4,title:"Admit — Acute Care Unit",body:`**Admission criteria:**
• Routine bronchiolitis management
• FiO₂ <50% to maintain SaO₂ ≥90%
• HFNC at standard flow rates
• Continuation of care from higher acuity unit

**Orders:**
• BAS Q4h
• Nasal suction PRN
• Continuous or intermittent pulse oximetry
• Assess hydration and feeding tolerance

See [Admission Criteria](#/info/bronch-admission-criteria) and [HFNC Weaning Protocol](#/info/bronch-hfnc-weaning).

**Inpatient Discharge Criteria:** SpO₂ ≥90% on room air for **≥2 continuous hours**, RR <60, minimal WOB, tolerating PO, parents demonstrate suction technique, education complete.

**Parent Education:**
• [Bronchiolitis: Home Care (English)](#/info/bronch-parent-en)
• [Bronquiolitis: Cuidados en el Hogar (Español)](#/info/bronch-parent-es)`,recommendation:"Admit to acute care unit. Continue supportive care. Wean HFNC when stable ≥4 hours.",confidence:"recommended",citation:[1,2,3],summary:"Admit ongoing O2/HFNC — BAS q4h, suction PRN, feeding assessment"},{id:"bronch-admit-high",type:"result",module:4,title:"Admit — High Acuity",body:`**High acuity criteria:**
• Significant cardiac or pulmonary comorbidities
• Moderate to severe symptoms (BAS 4–12)
• Worsening clinical status despite increasing flow rates
• Comorbidities requiring closer monitoring

Continuous monitoring. Lower threshold for PICU transfer.

See [Admission Criteria](#/info/bronch-admission-criteria).`,recommendation:"Admit to high acuity unit. Continuous monitoring. Reassess Q15min. Escalate to PICU if worsening.",confidence:"recommended",citation:[1,2],summary:"High acuity — worsening despite flow increases, lower PICU threshold"},{id:"bronch-picu",type:"result",module:4,title:"PICU / Critical Care Consult",body:`**PICU admission indications:**
• Worsening clinical status after **60 minutes** of HFNC
• Requiring positive pressure ventilation
• Witnessed episode of apnea
• Flow rates above maximum recommended levels
• FiO₂ >50% to maintain SpO₂
• Severe dehydration or shock

**NICU consideration:**
• <44 weeks corrected gestational age
• Prematurity ≤32 weeks and <44 weeks post-menstrual age

Prepare for potential intubation. Ensure IV access. Fluid resuscitation if dehydrated.`,recommendation:"PICU admission or transfer. Critical care consult immediately.",confidence:"definitive",citation:[1,2,3],summary:"PICU: worsening >60min, apnea, PPV, FiO2 >50%, severe dehydration",safetyLevel:"critical"},{id:"bronch-inpt-dc",type:"result",module:4,title:"Inpatient Discharge Criteria",body:`**ALL must be met:**
• SpO₂ ≥90% on room air for **≥2 continuous hours** (not a single reading)
• Respirations <60/min and age-appropriate
• Minimal to no increased work of breathing
• Tolerating PO feeding at a level to maintain hydration
• Parents comfortable with home care
• Parents demonstrate nasal suction technique
• Return precautions reviewed and understood

**Follow up with pediatrician in 1–2 days.** Symptoms may persist 1–2 weeks — parents should expect gradual improvement.

**Parent Education:**
• [Bronchiolitis: Home Care (English)](#/info/bronch-parent-en)
• [Bronquiolitis: Cuidados en el Hogar (Español)](#/info/bronch-parent-es)`,recommendation:"Discharge when SpO₂ ≥90% on room air for ≥2 continuous hours, feeding adequately, and parents confident in home care.",confidence:"recommended",citation:[1,2],summary:"Inpatient DC: SpO2 >=90% RA >=2 continuous hrs, RR <60, PO OK"}],b=a.length,c=["Assessment","Severity & Interventions","Response & Respiratory Support","Disposition"],d=[{text:"Use BAS Calculator for objective severity scoring before and after all interventions",nodeId:"bronch-severity"},{text:"HFNC starting flow: <7 kg = 4 LPM, ≥7 kg = 6 LPM (start FiO₂ 21%, titrate to SpO₂ ≥90%)",nodeId:"bronch-hfnc-init"},{text:"Monitor BAS every 15 minutes after HFNC initiation (suction first if BAS ≥9)",nodeId:"bronch-hfnc-assess"},{text:"HFNC escalation triggers: worsening after 60 min, FiO₂ >50%, max flow rates, apnea",nodeId:"bronch-hfnc-escalate"},{text:"NOT recommended: CXR, viral testing, albuterol, steroids, antibiotics (no role in standard bronchiolitis)",nodeId:"bronch-start"},{text:"Target SpO₂ ≥90% awake or ≥88% asleep (do not over-oxygenate)",nodeId:"bronch-moderate"},{text:"Nasal suction using nasal aspirator (gentle, superficial - NOT deep beyond nasopharynx)",nodeId:"bronch-mild"},{text:"Stable ≥4 hours on maintenance phase required before weaning HFNC",nodeId:"bronch-wean-check"},{text:"Discharge criteria: SpO₂ ≥90% RA for ≥2 continuous hours, RR <60, tolerating PO, parents confident",nodeId:"bronch-inpt-dc"},{text:"PICU if worsening >60 min on HFNC, requiring PPV, witnessed apnea, or FiO₂ >50%",nodeId:"bronch-picu"}],e=[{num:1,text:"Ralston SL, et al. Clinical Practice Guideline: The Diagnosis, Management, and Prevention of Bronchiolitis. Pediatrics. 2014;134(5):e1474-e1502."},{num:2,text:"Dell Children's Medical Center EBOC. Bronchiolitis Clinical Pathway. Rev Oct 2019."},{num:3,text:"Dell Children's Medical Center EBOC. HFNC Initiation, Maintenance, and Weaning Pathway. Rev Nov 2021."},{num:4,text:"Franklin D, et al. A Randomized Trial of High-Flow Oxygen Therapy in Infants with Bronchiolitis. N Engl J Med. 2018;378(12):1121-1131."},{num:5,text:"Gadomski AM, Scribani MB. Bronchodilators for Bronchiolitis. Cochrane Database Syst Rev. 2014;(6):CD001266."},{num:6,text:"Zhang L, et al. Nebulized Hypertonic Saline for Acute Bronchiolitis in Infants. Cochrane Database Syst Rev. 2017;(12):CD006458."},{num:7,text:"Spurling GK, et al. Antibiotics for Bronchiolitis in Children. Cochrane Database Syst Rev. 2011;(6):CD005189."},{num:8,text:"Perrotta C, et al. Chest Physiotherapy for Acute Bronchiolitis. Cochrane Database Syst Rev. 2012;(2):CD004873."},{num:9,text:"Children's Hospital Association of Texas. Bronchiolitis Patient Education Brochure."}];export{b as BRONCHIOLITIS_NODE_COUNT,a as BRONCHIOLITIS_NODES,c as BRONCHIOLITIS_MODULE_LABELS,d as BRONCHIOLITIS_CRITICAL_ACTIONS,e as BRONCHIOLITIS_CITATIONS};
