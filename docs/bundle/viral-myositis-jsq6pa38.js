import"./shared-bhdkw3cb.js";var b=[{text:"CK >10,000 OR myoglobinuria = rhabdomyolysis risk, admit for IV fluids",nodeId:"vm-rhabdo"},{text:"Goal UOP 200-300 mL/hr (adults) or 2-3 mL/kg/hr (peds) to prevent AKI",nodeId:"vm-rhabdo-treatment"},{text:"DO NOT use diuretics for rhabdomyolysis - worsens hemoconcentration and VTE risk",nodeId:"vm-rhabdo-treatment"},{text:"Oseltamivir within 48h if influenza confirmed (most common viral cause)",nodeId:"vm-influenza"},{text:"Pediatric BACM rarely causes AKI even with massive CK elevation - less aggressive than adults",nodeId:"vm-peds-high"},{text:"AVOID NSAIDs in viral myositis - risk of worsening renal function",nodeId:"vm-rhabdo-treatment"},{text:"Exclude Guillain-Barre (ascending weakness, areflexia) before diagnosing benign myositis",nodeId:"vm-peds-exclude"},{text:"Influenza B more commonly associated with BACM than Influenza A",nodeId:"vm-influenza"}],a=[{id:"vm-start",type:"question",module:1,title:"Viral Myositis Assessment",body:`**Viral Myositis** is an acute inflammatory condition of skeletal muscle following viral infection. In children, it typically presents as Benign Acute Childhood Myositis (BACM) with excellent prognosis. In adults, it may progress to rhabdomyolysis with potential for acute kidney injury.

**Common causative viruses:**
• Influenza A and B (most common)
• Parainfluenza, RSV
• Enteroviruses, Coxsackie
• EBV, CMV, Adenovirus
• COVID-19

Select the patient age group:`,citation:[1,2],options:[{label:"Pediatric (2-14 years)",description:"Classic BACM presentation",next:"vm-peds-presentation"},{label:"Adult (>14 years)",description:"Higher rhabdomyolysis risk",next:"vm-adult-presentation"},{label:"Toxic / Ill-Appearing",description:"Any age with systemic illness",next:"vm-toxic",urgency:"urgent"}],summary:"Age-based triage: pediatric BACM has excellent prognosis; adults higher rhabdomyolysis and AKI risk"},{id:"vm-toxic",type:"result",module:1,title:"Toxic / Ill-Appearing Patient",body:`Patient appears systemically ill, suggesting severe viral myositis with potential rhabdomyolysis or alternative diagnosis.

**IMMEDIATE ACTIONS:**
• IV access, cardiac monitor
• Aggressive IV fluid resuscitation (NS at 10-20 mL/kg bolus)
• Labs: CBC, CMP, CK, UA, myoglobin, lactate
• ECG (hyperkalemia screening)

**RED FLAGS for Alternative Diagnoses:**
• Focal neurologic deficits (consider GBS, transverse myelitis)
• Ascending paralysis (GBS)
• Ptosis, bulbar symptoms (myasthenia gravis)
• Diffuse rash (dermatomyositis, toxic shock)
• Proximal > distal weakness (inflammatory myopathy)`,recommendation:"Admit for IV fluid resuscitation and close monitoring. Consider ICU if hemodynamic instability, severe hyperkalemia, or respiratory compromise. Consult nephrology early if AKI present.",confidence:"definitive",citation:[3,4],treatment:{firstLine:{drug:"Normal Saline",dose:"10-20 mL/kg bolus, then adults 200-300 mL/hr; children 2x maintenance (max 200 mL/hr)",route:"IV",frequency:"continuous",duration:"Until urine output 200-300 mL/hr",notes:"Goal: dilute myoglobin, maintain renal perfusion"},monitoring:"UOP goal 200-300 mL/hr. Monitor K+ q4-6h. Serial CK until downtrending. Renal function daily."}},{id:"vm-peds-presentation",type:"info",module:2,title:"BACM Clinical Presentation",body:`**Benign Acute Childhood Myositis (BACM):**

Typical presentation:
• **Age:** Peak 5-9 years (range 2-14)
• **Sex:** Male predominance (3:1)
• **Timing:** 1-7 days after viral prodrome (often influenza)

**Classic Symptoms:**
• Sudden-onset bilateral calf pain (90%)
• Refusal to walk or "duck waddle" gait
• Calf tenderness to palpation
• May have resolving URI symptoms

**Key Features:**
• Fever common in the prodrome (81-85%) and may still be present at presentation; fever does not exclude BACM
• Normal neurologic exam
• Symmetric involvement
• Self-limited (resolves in 3-5 days)`,citation:[1,5],next:"vm-peds-exclude",summary:"BACM: bilateral calf pain, refusal to walk, post-viral prodrome in boys 5-9yo; resolves 3-5 days",skippable:!0},{id:"vm-peds-exclude",type:"question",module:2,title:"Exclude Serious Conditions",body:`Before diagnosing BACM, exclude conditions requiring emergent management.

**RED FLAGS:**
• Asymmetric leg pain/swelling (DVT, osteomyelitis, septic arthritis)
• Focal tenderness over bone (fracture, osteomyelitis)
• Joint effusion/erythema (septic arthritis)
• Abdominal pain + leg pain (psoas abscess, appendicitis)
• Ascending weakness (Guillain-Barre syndrome)
• Petechiae/purpura (meningococcemia, HSP)
• Tea-colored urine (myoglobinuria)
• History of recent trauma or extreme exertion

Are any red flags present?`,citation:[1,6],options:[{label:"Yes - Red flags present",description:"Requires broader workup",next:"vm-expanded-workup",urgency:"urgent"},{label:"No - Classic BACM presentation",description:"Bilateral calf pain, post-viral, well-appearing",next:"vm-peds-labs"}],summary:"Exclude GBS (ascending weakness), DVT (asymmetric), septic arthritis, osteomyelitis before diagnosing BACM",safetyLevel:"warning"},{id:"vm-adult-presentation",type:"info",module:2,title:"Adult Viral Myositis",body:`**Adult Viral Myositis:**

Unlike pediatric BACM, adults have higher risk of rhabdomyolysis and AKI.

**Common Presentation:**
• Diffuse myalgias (not limited to calves)
• Proximal weakness (thighs, shoulders)
• Muscle tenderness
• May have ongoing fever/constitutional symptoms

**Associated Features:**
• Dark urine (myoglobinuria) - concerning sign
• Decreased urine output
• Fatigue, malaise

**Risk Factors for Severe Course:**
• Older age
• Pre-existing renal disease
• Dehydration
• Concurrent medications (statins, fibrates)
• Immunocompromised state`,citation:[3,7],next:"vm-adult-assess",summary:"Adults: diffuse myalgias, proximal weakness; dark urine = myoglobinuria; higher AKI risk than children",skippable:!0},{id:"vm-adult-assess",type:"question",module:2,title:"Adult Myositis Assessment",body:`Assess for features suggesting progression to rhabdomyolysis.

**Concerning Features:**
• Tea-colored or dark urine
• Decreased urine output
• Severe muscle pain/weakness
• Inability to ambulate
• Fever persisting >5 days
• Concurrent statin/fibrate use

Select the clinical picture:`,citation:[4,7],options:[{label:"Mild Myalgias Only",description:"Ambulatory, normal urine, tolerating PO",next:"vm-adult-mild-workup"},{label:"Moderate Symptoms",description:"Significant pain, some weakness, no dark urine",next:"vm-adult-labs"},{label:"Concerning Features Present",description:"Dark urine, decreased UOP, severe weakness",next:"vm-adult-labs",urgency:"urgent"}],summary:"Assess for rhabdomyolysis progression: dark urine, decreased UOP, severe weakness, concurrent statin use"},{id:"vm-peds-labs",type:"info",module:3,title:"BACM Laboratory Workup",body:`**Minimal Workup for Classic BACM:**
• **CK (Creatine Kinase):** Elevated, typically 1,000-10,000 U/L
• **UA:** Check for myoglobin (blood + on dipstick, no RBCs on micro)
• **BMP (optional):** If clinical concern for renal involvement

**Expected Findings in BACM:**
• CK elevated (median 1,750 U/L, can reach >100,000)
• Normal creatinine (renal function preserved)
• Mild transaminitis (AST > ALT, from muscle)
• Possible mild leukopenia/thrombocytopenia (viral)

**Important Note:**
• CK level does NOT correlate with severity in BACM [5]
• Even massive CK elevation rarely causes AKI in children
• CK peaks at 2-3 days, normalizes by 7-14 days`,citation:[1,5,8],next:"vm-peds-ck-result",summary:"CK + UA minimum; CK does NOT correlate with severity in BACM; even massive CK rarely causes AKI in children"},{id:"vm-peds-ck-result",type:"question",module:3,title:"BACM CK Results",body:`Review CK level and urinalysis results.

**CK Interpretation:**
• <1,000 U/L: Mild elevation, consistent with BACM
• 1,000-5,000 U/L: Typical BACM range
• 5,000-10,000 U/L: Higher end, still usually benign
• >10,000 U/L: Evaluate more closely but still often benign

**UA for Myoglobinuria:**
• Dipstick positive for blood + <5 RBCs on microscopy = myoglobinuria
• Indicates significant muscle breakdown

Select the findings:`,citation:[5,8],options:[{label:"CK <5,000, UA negative",description:"Low risk - typical BACM",next:"vm-peds-low-risk"},{label:"CK 5,000-10,000, UA negative",description:"Moderate elevation, no myoglobinuria",next:"vm-peds-moderate"},{label:"CK >5,000 + Myoglobinuria OR CK >10,000",description:"Higher risk - needs monitoring",next:"vm-peds-high",urgency:"urgent"}],summary:"Risk-stratify by CK level and UA myoglobin — dipstick blood+ with <5 RBCs on micro = myoglobinuria"},{id:"vm-adult-mild-workup",type:"info",module:3,title:"Mild Adult Myositis Workup",body:`**Outpatient Workup for Mild Symptoms:**

**Basic Labs:**
• CK (Creatine Kinase)
• BMP (creatinine, potassium)
• UA (check for myoglobin)

**If Normal Renal Function + CK <5,000:**
• Supportive care at home
• PO hydration (2-3L/day)
• [Acetaminophen](#/drug/acetaminophen/pain) or [Ibuprofen](#/drug/ibuprofen/viral myositis) for pain
• Avoid strenuous activity
• Return if dark urine, decreased UOP, or worsening symptoms

**Consider viral testing:**
• Influenza (if suggestive history, for oseltamivir consideration)
• COVID-19`,citation:[4,7],next:"vm-adult-mild-result",summary:"Mild symptoms: CK, BMP, UA; if normal renal and CK <5000, supportive care and PO hydration at home"},{id:"vm-adult-mild-result",type:"question",module:3,title:"Adult Mild Myositis Results",body:`Review laboratory findings.

**Reassuring findings:**
• CK <5,000 U/L
• Normal creatinine
• No myoglobinuria
• Normal potassium

Select result pattern:`,citation:[4],options:[{label:"All reassuring (CK <5,000, normal renal)",description:"Low risk for rhabdomyolysis",next:"vm-adult-low-risk"},{label:"CK 5,000-10,000 OR mild renal impairment",description:"Borderline - needs observation",next:"vm-adult-moderate"},{label:"CK >10,000 OR myoglobinuria OR elevated Cr",description:"Rhabdomyolysis risk - admit",next:"vm-rhabdo",urgency:"urgent"}],summary:"Interpret mild adult labs: CK <5000 + normal renal = low risk; CK >10000 or AKI = rhabdomyolysis"},{id:"vm-adult-labs",type:"info",module:3,title:"Adult Myositis Lab Panel",body:`**Complete Workup for Moderate-Severe Symptoms:**

**Standard Labs:**
• CBC with differential
• CMP (renal function, electrolytes, LFTs)
• CK (Creatine Kinase)
• UA with microscopy
• Serum myoglobin (if available)
• Lactate (if ill-appearing)

**Consider:**
• ECG (if K+ concerns)
• Influenza/COVID testing
• TSH (hypothyroid myopathy)
• ANA, aldolase (if subacute course, consider inflammatory myopathy)

**CK Thresholds:**
• CK >5,000 U/L + dehydration/acidosis: high AKI risk
• CK >10,000 U/L: significant rhabdomyolysis
• CK >100,000 U/L: severe, high AKI risk regardless of hydration`,citation:[4,7,9],next:"vm-adult-lab-results",summary:"Full panel: CBC, CMP, CK, UA, myoglobin, lactate; CK >100K = severe AKI risk regardless of hydration"},{id:"vm-adult-lab-results",type:"question",module:3,title:"Adult Lab Results",body:`Interpret lab findings to risk stratify.

**High Risk for AKI:**
• CK >10,000 U/L
• Myoglobinuria present
• Elevated creatinine
• Hyperkalemia (K+ >5.5)
• Metabolic acidosis

Select the risk category:`,citation:[4,9],options:[{label:"CK <5,000, normal renal, no myoglobinuria",description:"Low risk",next:"vm-adult-low-risk"},{label:"CK 5,000-10,000, normal-mildly elevated Cr",description:"Moderate risk",next:"vm-adult-moderate"},{label:"CK >10,000 OR AKI OR hyperkalemia",description:"Rhabdomyolysis - requires IV fluids",next:"vm-rhabdo",urgency:"urgent"}],summary:"Risk-stratify adults: CK >10K or AKI or hyperkalemia = rhabdomyolysis requiring IV fluids and admission"},{id:"vm-expanded-workup",type:"info",module:3,title:"Expanded Workup for Red Flags",body:`**When red flags are present, expand workup:**

**Labs:**
• CBC, CMP, CK, UA
• ESR, CRP (inflammatory markers)
• Blood culture (if febrile)
• Procalcitonin (if sepsis concern)

**Imaging as indicated:**
• X-ray of affected limb (fracture, osteomyelitis)
• Ultrasound (DVT, abscess, joint effusion)
• MRI (if osteomyelitis, pyomyositis concern)

**Additional Testing:**
• LP (if GBS or meningitis concern)
• Nerve conduction studies (GBS)

**Disposition depends on findings:**
• If alternative diagnosis confirmed: treat accordingly
• If BACM confirmed after workup: manage per risk stratification`,citation:[1,6],next:"vm-peds-labs",summary:"Expanded workup for red flags: ESR/CRP, cultures, imaging for fracture/DVT/abscess, LP if GBS concern"},{id:"vm-peds-low-risk",type:"result",module:4,title:"BACM - Low Risk",body:`**Benign Acute Childhood Myositis - Low Risk**

CK <5,000 U/L with no myoglobinuria indicates excellent prognosis.

**Management:**
• Oral hydration encouraged (2-3x normal intake)
• [Ibuprofen](#/drug/ibuprofen/viral myositis) 10 mg/kg PO q6-8h PRN for pain (max 400 mg/dose)
• OR [Acetaminophen](#/drug/acetaminophen/pain) 15 mg/kg PO q4-6h PRN
• Rest with gradual return to activity

**Expected Course:**
• Symptoms resolve in 3-5 days
• CK normalizes in 7-14 days
• Recurrence rate ~10%

**Return Precautions:**
• Dark/tea-colored urine
• Decreased urine output
• Worsening pain or inability to walk
• New weakness or numbness`,recommendation:"Discharge home with supportive care. No routine CK recheck needed. Follow-up PRN or if symptoms worsen.",confidence:"definitive",citation:[1,5,8],treatment:{firstLine:{drug:"Ibuprofen",dose:"10 mg/kg",route:"PO",frequency:"q6-8h PRN",duration:"3-5 days as needed",notes:"Max 400 mg/dose. Encourage oral hydration."},alternative:{drug:"Acetaminophen",dose:"15 mg/kg",route:"PO",frequency:"q4-6h PRN",duration:"3-5 days as needed",notes:"Max 15 mg/kg/dose and 75 mg/kg/day, counting all acetaminophen products (never above 1 g/dose or 4 g/day). No more than 5 doses in 24 hours"},monitoring:"Clinical follow-up only. Return if dark urine, decreased UOP, or worsening symptoms."}},{id:"vm-peds-moderate",type:"result",module:4,title:"BACM - Moderate CK Elevation",body:`**BACM with CK 5,000-10,000 U/L**

While still likely benign, higher CK warrants closer monitoring.

**Management Options:**

**Option A - ED Observation (Preferred if concerns):**
• IV NS 10-20 mL/kg bolus, then maintenance + deficit
• Repeat CK, BMP in 4-6 hours
• If CK trending down and normal renal function: discharge

**Option B - Discharge with Close Follow-up:**
• Aggressive PO hydration
• [Ibuprofen](#/drug/ibuprofen/viral myositis) for pain
• Recheck CK and creatinine in 24-48 hours
• Return immediately if dark urine or decreased UOP

**Admission Criteria:**
• Unable to tolerate PO
• Rising CK on recheck
• Any renal impairment
• Unreliable follow-up`,recommendation:"Consider ED observation with IV hydration and CK recheck. If stable, may discharge with next-day CK recheck and strict return precautions.",confidence:"recommended",citation:[5,8],treatment:{firstLine:{drug:"Normal Saline",dose:"20 mL/kg bolus, then 1.5x maintenance",route:"IV",frequency:"continuous",duration:"4-6 hours observation",notes:"Recheck CK before discharge"},monitoring:"CK and BMP recheck in 4-6 hours or 24-48 hours if discharged."}},{id:"vm-peds-high",type:"result",module:4,title:"BACM - High CK or Myoglobinuria",body:`**BACM with CK >10,000 U/L or Myoglobinuria**

Risk of rhabdomyolysis complications requires admission.

**Management:**

**IV Fluid Resuscitation:**
• NS 20 mL/kg bolus
• Then 1.5-2x maintenance rate
• Goal: UOP 2-3 mL/kg/hr

**Monitoring:**
• Strict I/Os
• Foley catheter if needed for accurate UOP
• Serial CK q6-12h until downtrending
• BMP q8-12h (monitor K+, creatinine)

**Consults:**
• Nephrology if creatinine rising
• Pediatric hospitalist

**Note:** Despite high CK, pediatric patients rarely develop AKI from viral myositis. Rhabdomyolysis occurred in only 1% of BACM patients in large studies. [8]`,recommendation:"Admit for IV fluid hydration and monitoring. Goal UOP 2-3 mL/kg/hr. Serial CK until downtrending. Most children do well even with very high CK.",confidence:"definitive",citation:[5,8,10],treatment:{firstLine:{drug:"Normal Saline",dose:"20 mL/kg bolus, then 1.5-2x maintenance",route:"IV",frequency:"continuous",duration:"Until CK downtrending and UOP adequate",notes:"Goal UOP 2-3 mL/kg/hr"},monitoring:"Strict I/Os. CK q6-12h. BMP q8-12h. Foley if needed."}},{id:"vm-adult-low-risk",type:"result",module:4,title:"Adult Myositis - Low Risk",body:`**Adult Viral Myositis - Low Risk**

CK <5,000 U/L with normal renal function.

**Outpatient Management:**
• Aggressive oral hydration (2-3 L/day)
• [Acetaminophen](#/drug/acetaminophen/pain) 650-1000 mg PO q6h PRN
• OR [Ibuprofen](#/drug/ibuprofen/viral myositis) 400-600 mg PO q6-8h PRN
• Avoid strenuous activity until symptoms resolve
• Hold statins/fibrates temporarily (if applicable)

**If Influenza Confirmed:**
• Consider [Oseltamivir](#/drug/oseltamivir/influenza) 75 mg PO BID x 5 days if <48h from symptom onset

**Return Precautions:**
• Dark or tea-colored urine
• Decreased urine output
• Worsening weakness or pain
• Fever >5 days
• Inability to stay hydrated`,recommendation:"Discharge with supportive care and hydration. Consider oseltamivir if confirmed influenza <48h from onset. Follow-up with PCP in 3-5 days or sooner if worsening.",confidence:"definitive",citation:[4,7],treatment:{firstLine:{drug:"Acetaminophen",dose:"650-1000 mg",route:"PO",frequency:"q6h PRN",duration:"as needed",notes:"Max 4g/day"},alternative:{drug:"Ibuprofen",dose:"400-600 mg",route:"PO",frequency:"q6-8h PRN",duration:"as needed",notes:"Take with food. Avoid if renal concerns."},monitoring:"Clinical follow-up in 3-5 days. Return immediately if dark urine or decreased UOP."}},{id:"vm-adult-moderate",type:"result",module:4,title:"Adult Myositis - Moderate Risk",body:`**Adult Viral Myositis - Moderate Risk**

CK 5,000-10,000 U/L or mild creatinine elevation.

**ED Observation Recommended:**
• IV NS 1-2 L bolus
• Then 150-200 mL/hr maintenance
• Goal UOP 100-200 mL/hr (about 1-3 mL/kg/hr)
• Recheck CK, BMP in 4-6 hours

**Discharge if:**
• CK stable or downtrending
• Creatinine stable or improving
• Tolerating PO
• UOP adequate

**Admit if:**
• Rising CK
• Rising creatinine
• Unable to tolerate PO
• Electrolyte abnormalities (hyperkalemia)
• Social concerns (lives alone, no transportation)`,recommendation:"ED observation with IV fluids. If improving after 4-6 hours, may discharge with 24-hour CK recheck. If any concerning trends, admit.",confidence:"recommended",citation:[4,9],treatment:{firstLine:{drug:"Normal Saline",dose:"1-2 L bolus, then 150-200 mL/hr",route:"IV",frequency:"continuous",duration:"Until CK stable and adequate UOP",notes:"Goal UOP 100-200 mL/hr"},monitoring:"UOP hourly. CK and BMP recheck in 4-6 hours. ECG if K+ elevated."}},{id:"vm-rhabdo",type:"info",module:5,title:"Rhabdomyolysis Management",body:`**Rhabdomyolysis from Viral Myositis**

CK >10,000 U/L OR evidence of AKI OR myoglobinuria requires aggressive management.

**Pathophysiology:**
• Muscle cell necrosis releases myoglobin
• Myoglobin precipitates in renal tubules
• Direct tubular toxicity
• Renal vasoconstriction
• AKI can occur rapidly

**Complications:**
• AKI (21% incidence in rhabdomyolysis)
• Hyperkalemia (life-threatening)
• Hypocalcemia (early)
• Hypercalcemia (recovery phase)
• DIC (severe cases)
• Compartment syndrome (rare in viral)`,citation:[4,9,10],next:"vm-rhabdo-treatment",summary:"Myoglobin causes direct tubular toxicity and renal vasoconstriction — 21% AKI incidence in rhabdomyolysis",safetyLevel:"warning"},{id:"vm-rhabdo-treatment",type:"result",module:5,title:"Rhabdomyolysis Treatment Protocol",body:`**IV Fluid Resuscitation:**
• NS 1-2 L bolus (adults) or 20 mL/kg (peds)
• Then 200-300 mL/hr (or 3-5 mL/kg/hr peds)
• Goal UOP: 200-300 mL/hr (adults) or 2-3 mL/kg/hr (peds)
• May require 10-12 L in first 24 hours

**Electrolyte Management:**
• **Hyperkalemia:** Treat if K+ >6.0 or ECG changes
  - Calcium gluconate for cardiac membrane stabilization
  - Insulin + dextrose, albuterol
  - Do not withhold IV calcium (gluconate or chloride) for hyperkalemia with ECG changes; avoid calcium given only to correct asymptomatic hypocalcemia (it can deposit in injured muscle)
• **Hypocalcemia:** Do NOT treat unless symptomatic (will correct with recovery)

**Bicarbonate:**
• Controversial - no proven benefit
• Consider if pH <7.1 or severe acidosis

**Diuretics:**
• Generally avoid (can worsen hypovolemia)
• Mannitol only with nephrology guidance

**Dialysis Indications:**
• Refractory hyperkalemia
• Severe acidosis
• Fluid overload
• Uremia symptoms`,recommendation:"Admit to ICU or step-down. Aggressive IV fluid resuscitation targeting UOP 200-300 mL/hr. Serial CK, BMP, and UOP monitoring. Early nephrology consult if AKI progressing.",confidence:"definitive",citation:[4,9,10],treatment:{firstLine:{drug:"Normal Saline",dose:"1-2 L bolus, then 200-300 mL/hr",route:"IV",frequency:"continuous",duration:"Until CK <5,000 and downtrending",notes:"May need 10-12 L in first 24 hours. Foley catheter required."},monitoring:"UOP hourly. CK q6h. BMP q4-6h. ECG if K+ elevated. Daily renal function."}},{id:"vm-influenza",type:"info",module:5,title:"Influenza-Associated Myositis",body:`**Influenza-Associated Myositis Considerations:**

**Antiviral Therapy:**
• [Oseltamivir](#/drug/oseltamivir/influenza) if <48h from symptom onset
• May still provide benefit after 48h in severe cases
• Dosing: 75 mg PO BID x 5 days (adults)
• Pediatric: weight-based dosing

**2024-2025 Season Data:** [2]
• BACM incidence 32.7% in hospitalized influenza cases
• Influenza B more commonly associated than A
• Median CK 2,637 U/L (range 189-129,390)
• All had preserved renal function
• No ICU admissions or deaths

**Prevention:**
• Annual influenza vaccination may reduce BACM incidence
• Quadrivalent vaccine preferred`,citation:[2,7],next:"vm-peds-low-risk",summary:"Oseltamivir within 48h of onset; influenza B more associated with BACM than A; vaccination reduces incidence",skippable:!0},{id:"vm-ddx",type:"info",module:2,title:"Differential Diagnosis",body:`**Conditions Mimicking Viral Myositis:**

**Infectious:**
• Pyomyositis (focal, often unilateral)
• Necrotizing fasciitis (rapid progression, systemic toxicity)
• Trichinosis (eosinophilia, periorbital edema)
• Lyme disease (may have rash, arthritis)

**Inflammatory:**
• Dermatomyositis (rash, proximal weakness, chronic)
• Polymyositis (insidious onset, proximal weakness)
• Vasculitis

**Neurologic:**
• Guillain-Barre syndrome (ascending weakness, areflexia)
• Transverse myelitis (sensory level)
• Myasthenia gravis (fatigable weakness, ptosis)

**Other:**
• Compartment syndrome (tense compartment, pain with passive stretch)
• DVT (unilateral swelling, Homan sign)
• Drug-induced myopathy (statins, fibrates, colchicine)`,citation:[3,6],next:"vm-start",summary:"Key mimics: GBS (ascending weakness), dermatomyositis (rash), pyomyositis (focal), DVT (unilateral)",skippable:!0}],c=a.length,d=["Initial Assessment","Clinical Presentation","Workup","Risk Stratification","Treatment & Disposition"],e=[{num:1,text:"Brisca G, Mariani M, Pirlo D, et al. Management and outcome of benign acute childhood myositis in pediatric emergency department. Ital J Pediatr. 2021;47:57. PMID: 33750449. https://pmc.ncbi.nlm.nih.gov/articles/PMC7945053/"},{num:2,text:"Kosmeri C, Papasavva ME, Kyrkou A, et al. Influenza-Associated Benign Acute Childhood Myositis During the 2024-2025 Season: A Retrospective Multicenter Study. Children. 2025;12(10):1333. doi:10.3390/children12101333"},{num:3,text:"Crum-Cianflone NF. Bacterial, fungal, parasitic, and viral myositis. Clin Microbiol Rev. 2008;21(3):473-494. PMID: 18625683"},{num:4,text:"Bosch X, Poch E, Grau JM. Rhabdomyolysis and acute kidney injury. N Engl J Med. 2009;361(1):62-72. PMID: 19571284"},{num:5,text:"Mackay MT, Kornberg AJ, Shield LK, Dennett X. Benign acute childhood myositis: laboratory and clinical features. Neurology. 1999;53(9):2127-2131. PMID: 10599793"},{num:6,text:"Agyeman P, Duppenthaler A, Heininger U, Aebi C. Influenza-associated myositis in children. Infection. 2004;32(4):199-203. PMID: 15293074"},{num:7,text:"Fadila MF, Wool KJ. Rhabdomyolysis secondary to influenza a infection: a case report and review of the literature. N Am J Med Sci. 2015;7(3):122-124. PMID: 25839007"},{num:8,text:"Alghamdi NA, Ajeebi AA, Alajlan AK, et al. Benign acute childhood myositis: a retrospective cohort study from a large tertiary care children's hospital. Front Pediatr. 2025;13:1653651. doi:10.3389/fped.2025.1653651"},{num:9,text:"Chavez LO, Leon M, Einav S, Varon J. Beyond muscle destruction: a systematic review of rhabdomyolysis for clinical practice. Crit Care. 2016;20:135. PMID: 27301374"},{num:10,text:"Bagley WH, Yang H, Shah KH. Rhabdomyolysis. Intern Emerg Med. 2007;2(3):210-218. PMID: 17909702"}];export{c as VIRAL_MYOSITIS_NODE_COUNT,a as VIRAL_MYOSITIS_NODES,d as VIRAL_MYOSITIS_MODULE_LABELS,b as VIRAL_MYOSITIS_CRITICAL_ACTIONS,e as VIRAL_MYOSITIS_CITATIONS};
