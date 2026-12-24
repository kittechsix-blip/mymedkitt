import"./shared-qab3xfew.js";var b=[{text:"Stop ALL antipsychotics/dopamine blockers immediately",nodeId:"nms-stop-agents"},{text:"Lead-pipe rigidity + hyperthermia + antipsychotic = NMS",nodeId:"nms-start"},{text:"Dantrolene 1-2.5 mg/kg IV q6h for severe hyperthermia",nodeId:"nms-dantrolene"},{text:"Bromocriptine 2.5 mg PO/NG q8h for dopamine restoration",nodeId:"nms-bromocriptine"},{text:"Distinguish from SS: NMS = rigidity, normal reflexes; SS = clonus, hyperreflexia",nodeId:"nms-vs-ss"}],a=[{id:"nms-start",type:"info",module:1,title:"Neuroleptic Malignant Syndrome",body:`**Definition:** Life-threatening reaction to dopamine antagonists (antipsychotics).

**Classic tetrad:**
* **Hyperthermia** (often >40 degC)
* **Lead-pipe rigidity** (severe, generalized)
* **Autonomic instability** (tachycardia, labile BP, diaphoresis)
* **Mental status changes** (confusion -> coma)

**Onset:** Usually within 2 weeks of drug initiation/dose change (often 4-14 days)`,citation:[1],next:"nms-triggers",summary:"NMS = hyperthermia + lead-pipe rigidity + autonomic instability + AMS. Onset 4-14 days."},{id:"nms-triggers",type:"info",module:1,title:"Causative Agents",body:`**Dopamine antagonists:**

| Class | Examples |
|-------|----------|
| Typical antipsychotics | Haloperidol, droperidol, chlorpromazine |
| Atypical antipsychotics | Olanzapine, risperidone, quetiapine, clozapine |
| Antiemetics | Metoclopramide, prochlorperazine, promethazine |
| Other | Lithium withdrawal, dopamine agonist withdrawal |

**Risk factors:**
* High-potency agents (haloperidol highest risk)
* Rapid dose escalation
* IM administration
* Dehydration
* Organic brain disease
* Previous NMS episode (17-30% recurrence)`,citation:[1,2],next:"nms-criteria",summary:"Haloperidol, droperidol, olanzapine, metoclopramide. High potency = higher risk."},{id:"nms-criteria",type:"info",module:1,title:"Diagnostic Criteria",body:`**Levenson Criteria:**

**Major (3 required if no other cause):**
* Fever (>38 degC)
* Rigidity
* Elevated CK (>1000 U/L typical)

**Minor (need 2 additional):**
* Tachycardia
* Abnormal BP (hyper or hypotension)
* Tachypnea
* Altered consciousness
* Diaphoresis
* Leukocytosis

**Labs:**
* CK markedly elevated (often >1000, can be >100,000)
* Leukocytosis (10,000-40,000)
* Metabolic acidosis
* Elevated LFTs, myoglobinuria`,citation:[3],next:"nms-criteria-check",summary:"Levenson: 3 major (fever, rigidity, elevated CK) + 2 minor. CK often >1000."},{id:"nms-criteria-check",type:"question",module:1,title:"Diagnostic Assessment",body:`**Does patient meet Levenson criteria?**

Recent antipsychotic/dopamine blocker + rigidity + fever + elevated CK?`,options:[{label:"Yes - criteria met",description:"NMS diagnosis",next:"nms-severity",urgency:"critical"},{label:"Possible - incomplete picture",description:"Early NMS or mimic",next:"nms-exam"},{label:"No - consider other diagnosis",description:"Does not fit NMS",next:"nms-vs-ss"}],citation:[3],summary:"Levenson criteria met = NMS diagnosis. Incomplete = early NMS or mimic."},{id:"nms-exam",type:"info",module:1,title:"Physical Exam Findings",body:`**Neuromuscular:**
* **Lead-pipe rigidity** (constant resistance through full ROM)
* Normal or DECREASED reflexes (unlike SS)
* Bradykinesia
* Tremor
* Dysphagia, dysarthria

**Autonomic:**
* Hyperthermia (often >40 degC, can reach 42 degC)
* Tachycardia
* Labile blood pressure
* Diaphoresis
* Tachypnea

**Mental status:**
* Confusion -> delirium -> coma
* Mutism`,citation:[1],next:"nms-criteria-check",summary:"Lead-pipe rigidity, normal/decreased reflexes, severe hyperthermia, autonomic instability."},{id:"nms-severity",type:"question",module:2,title:"Severity Assessment",body:"**Assess severity:**",options:[{label:"Mild",description:"Temp <39 degC, mild rigidity, stable vitals",next:"nms-mild"},{label:"Moderate",description:"Temp 39-40 degC, significant rigidity, autonomic instability",next:"nms-moderate",urgency:"urgent"},{label:"Severe / Life-threatening",description:"Temp >40 degC, severe rigidity, rhabdo, organ failure",next:"nms-severe",urgency:"critical"}],citation:[1],summary:"Mild (<39 degC), Moderate (39-40 degC), Severe (>40 degC, organ failure)."},{id:"nms-mild",type:"info",module:2,title:"Mild NMS Management",body:`**Management:**

1. **Stop causative agent(s)**
2. **Supportive care:**
   * IV fluids
   * External cooling if febrile
   * Benzodiazepines PRN for rigidity/agitation
3. **Monitoring:**
   * Vitals q2-4h
   * Serial CK
   * Renal function
4. **Consider bromocriptine** if not improving

**Duration:** Symptoms can persist 5-10 days after stopping oral agents; 2-3 weeks after depot.`,citation:[1,4],next:"nms-stop-agents",summary:"Mild: stop agent, supportive care, benzos PRN. May last 5-10 days."},{id:"nms-moderate",type:"info",module:2,title:"Moderate NMS Management",body:`**Management:**

1. **Stop ALL dopamine antagonists**
2. **Aggressive IV fluids** - rhabdo prevention
3. **External cooling**
4. **Benzodiazepines:**
   * [Lorazepam](#/drug/lorazepam/agitation) 2-4 mg IV q5-10min PRN
5. **Bromocriptine:**
   * 2.5 mg PO/NG q8h
   * Increase to 5 mg q8h if no response
   * Max 45 mg/day
6. **Admit** to ICU or step-down for monitoring`,citation:[1,4],next:"nms-bromocriptine",summary:"Moderate: stop agents, fluids, cooling, benzos, bromocriptine 2.5 mg q8h.",safetyLevel:"critical"},{id:"nms-severe",type:"info",module:2,title:"Severe NMS Management",body:`**LIFE-THREATENING - ICU mandatory**

1. **Airway:** Intubate if severe rigidity/hyperthermia
2. **Stop ALL dopamine antagonists**
3. **Dantrolene:**
   * 1-2.5 mg/kg IV
   * Repeat q6h PRN (max 10 mg/kg/day)
   * Reduces muscle rigidity -> decreases heat production
4. **Bromocriptine:**
   * 2.5-5 mg PO/NG q8h (via NG if intubated)
5. **Aggressive cooling:**
   * Ice packs, cooling blankets, cold IV fluids
6. **Aggressive IV fluids:**
   * Target UOP 200-300 mL/hr (rhabdo prevention)
7. **Consider ECT** if refractory`,citation:[1,2,4],next:"nms-dantrolene",summary:"Severe: intubate, dantrolene 1-2.5 mg/kg IV q6h, bromocriptine, aggressive cooling/fluids.",safetyLevel:"critical"},{id:"nms-stop-agents",type:"info",module:2,title:"Stop Causative Agents",body:`**Discontinue ALL dopamine antagonists:**

* Typical and atypical antipsychotics
* Metoclopramide, prochlorperazine, promethazine
* Droperidol

**Also consider:**
* Stopping lithium (can contribute)
* Restarting recently discontinued dopamine agonists (if applicable)

**Duration of risk:**
* Oral agents: symptoms may persist 5-10 days
* Depot/long-acting: may persist 2-3 weeks

**Rechallenge:** If antipsychotic needed later, wait >=2 weeks, use different class, start LOW dose.`,citation:[1,4],next:"nms-bromocriptine",summary:"Stop all antipsychotics/dopamine blockers. Symptoms persist 5-10 days (oral) or weeks (depot)."},{id:"nms-bromocriptine",type:"info",module:2,title:"Bromocriptine",body:`**Dopamine agonist - restores dopaminergic transmission**

**Dosing:**
* **Initial:** 2.5 mg PO/NG q8h
* **Escalate:** 5 mg q8h if no improvement in 24h
* **Max:** 45 mg/day
* **Duration:** Continue for 10 days minimum after NMS resolves

**Route:** PO or NG tube

**Mechanism:** D2 agonist - counteracts dopamine blockade

**Cautions:**
* Hypotension (start low)
* Nausea/vomiting
* Psychosis (rare at these doses)
* **Prothrombotic:** bromocriptine increases MI/stroke/VTE risk — consider VTE prophylaxis/anticoagulation in immobilized NMS patients on bromocriptine [9]`,citation:[4,9],next:"nms-dantrolene",summary:"Bromocriptine 2.5 mg q8h, increase to 5 mg q8h. Continue 10 days after resolution."},{id:"nms-dantrolene",type:"info",module:2,title:"Dantrolene",body:`**Muscle relaxant - for severe hyperthermia/rigidity**

**Dosing:**
* 1-2.5 mg/kg IV
* Repeat q6h PRN
* Max: 10 mg/kg/day

**Mechanism:** Blocks calcium release from sarcoplasmic reticulum -> reduces muscle contraction -> decreases heat production

**Indication:** Severe hyperthermia (>40 degC) with marked rigidity

**Monitoring:**
* LFTs (hepatotoxicity risk)
* Respiratory function (can cause weakness)

**NOT first-line** for mild-moderate NMS. Use bromocriptine + benzos first.`,citation:[2,4],next:"nms-monitoring",summary:"Dantrolene 1-2.5 mg/kg IV q6h for severe hyperthermia. Max 10 mg/kg/day."},{id:"nms-vs-ss",type:"info",module:3,title:"NMS vs Serotonin Syndrome",body:`**Critical distinction:**

| Feature | NMS | Serotonin Syndrome |
|---------|-----|-------------------|
| **Onset** | Days (4-14) | Hours (<24h) |
| **Drug** | Dopamine blocker | Serotonergic |
| **Rigidity** | LEAD-PIPE (severe) | Mild, lower > upper |
| **Reflexes** | Normal or ↓ | HYPERREFLEXIA |
| **Clonus** | NO | YES (key finding) |
| **CK** | Very elevated | Mildly elevated |
| **Bradykinesia** | Yes | No |
| **Treatment** | Bromocriptine, dantrolene | Cyproheptadine, benzos |

**Mnemonic:**
* **NMS = SLOW** (onset days, bradykinesia, lead-pipe)
* **SS = FAST** (onset hours, hyperreflexia, clonus)`,citation:[1,5],next:"nms-differential",summary:"NMS = slow onset, lead-pipe rigidity, normal reflexes. SS = fast onset, clonus, hyperreflexia."},{id:"nms-differential",type:"info",module:3,title:"Differential Diagnosis",body:`**Other hyperthermic emergencies:**

* **Serotonin syndrome** - serotonergic drugs, clonus, hyperreflexia
* **[Malignant hyperthermia](#/tree/malignant-hyperthermia)** - post-anesthesia, genetic, succinylcholine/inhalational agents
* **Anticholinergic toxicity** - dry skin, urinary retention, absent bowel sounds
* **Lethal catatonia** - psychiatric history, may precede NMS
* **Infections** - meningitis, encephalitis, sepsis
* **Thyroid storm** - thyroid history, goiter
* **Heat stroke** - environmental, dry skin
* **Illicit drugs** - cocaine, amphetamines, MDMA`,citation:[1],next:"nms-monitoring",summary:"DDx: SS, malignant hyperthermia, anticholinergic, catatonia, infection, thyroid storm."},{id:"nms-monitoring",type:"question",module:4,title:"Disposition",body:"**Where does patient need to go?**",citation:[1],options:[{label:"ICU",description:"Severe: temp >40 degC, intubated, rhabdo, organ failure",next:"nms-icu-admit"},{label:"Step-down/Telemetry",description:"Moderate: requires monitoring and treatment",next:"nms-floor-admit"}],summary:"ICU for severe, step-down for moderate. All NMS requires admission."},{id:"nms-icu-admit",type:"result",module:4,title:"ICU Admission",body:`**ICU mandatory for:** [1][2][6]
* Temp >40 degC
* Severe rigidity
* Rhabdomyolysis (CK >10,000)
* Respiratory compromise
* Renal failure
* Autonomic instability

**Mortality:** Historically reported at 10-20%, but contemporary cohorts are lower — ~5-10% in-hospital, with 30-day mortality near 4.7% and 1-year mortality ~15.1% in recent data. Risk rises with delayed diagnosis, severe rhabdomyolysis, and renal failure. [3][7][9]`,recommendation:"ICU admission for severe NMS.",confidence:"definitive",citation:[1,2,3,6,7,9],summary:"ICU for severe NMS. Modern mortality ~5-10% in-hospital (30-day ~4.7%), historically up to 20%."},{id:"nms-floor-admit",type:"result",module:4,title:"Step-down Admission",body:`**Step-down/telemetry for:** [1][2][8]
* Mild-moderate symptoms
* Stable vitals
* CK <10,000
* No respiratory compromise

**Continue:**
* Bromocriptine
* Benzos PRN
* Aggressive hydration
* Serial CK and renal function

**Duration:** Average hospitalization 7-14 days. [4][8]`,recommendation:"Step-down admission for moderate NMS.",confidence:"definitive",citation:[1,2,4,8],summary:"Step-down for moderate. Average stay 7-14 days."}],c=["Recognition","Treatment","Differentiation","Disposition"],d=[{num:1,text:"Berman BD. Neuroleptic Malignant Syndrome: A Review for Neurohospitalists. Neurohospitalist 2011;1:41-7."},{num:2,text:"Strawn JR, et al. Neuroleptic Malignant Syndrome. Am J Psychiatry 2007;164:870-6."},{num:3,text:"Levenson JL. Neuroleptic Malignant Syndrome. Am J Psychiatry 1985;142:1137-45."},{num:4,text:"Rosenberg MR, Green M. Neuroleptic Malignant Syndrome: Review of Response to Therapy. Arch Intern Med 1989;149:1927-31."},{num:5,text:"Boyer EW, Shannon M. The Serotonin Syndrome. N Engl J Med 2005;352:1112-20."},{num:6,text:"Caroff SN, Mann SC. Neuroleptic Malignant Syndrome. Med Clin North Am 1993;77:185-202."},{num:7,text:"Modi S, Dharaiya D, Schultz L, Varelas P. Neuroleptic Malignant Syndrome: Complications, Outcomes, and Mortality. Neurocrit Care 2016;24:97-103."},{num:8,text:"Velamoor VR, Norman RM, Caroff SN, Mann SC, Sullivan KA, Antelo RE. Progression of symptoms in neuroleptic malignant syndrome. J Nerv Ment Dis 1994;182:168-73."},{num:9,text:"Pileggi DJ, Cook AM, et al. Neuroleptic Malignant Syndrome (Review). N Engl J Med 2024;391(12):1130-1138. Reports contemporary 30-day mortality ~4.7%, 1-year ~15.1%."}],e=a.length;export{e as NMS_NODE_COUNT,a as NMS_NODES,c as NMS_MODULE_LABELS,b as NMS_CRITICAL_ACTIONS,d as NMS_CITATIONS};
