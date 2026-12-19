import"./shared-747pq79z.js";var b=[{text:"Safety first — secure environment before assessment",nodeId:"pst-start"},{text:"Rule out organic causes in ALL psychiatric presentations",nodeId:"pst-altered"},{text:"Agitated patient — verbal de-escalation before chemical restraint",nodeId:"pst-agitated"},{text:"Suicidal patient — 1:1 observation, remove ligatures/sharps",nodeId:"pst-suicidal"},{text:"Withdrawal symptoms — early benzodiazepines prevent seizures/DTs",nodeId:"pst-withdrawal"}],a=[{id:"pst-start",type:"question",module:1,title:"Psych Triage",body:`**What is the PRIMARY presenting concern?**

Select the most urgent/dominant feature. Many psychiatric presentations overlap — this routes to the most appropriate starting point.`,options:[{label:"Agitation / Aggression",description:"Combative, threatening, pacing, unable to cooperate",next:"pst-agitated",urgency:"critical"},{label:"Suicidal Ideation / Attempt",description:"Expressed SI, self-harm, or post-attempt",next:"pst-suicidal",urgency:"critical"},{label:"Altered Mental Status",description:"Confused, disoriented, fluctuating consciousness",next:"pst-altered",urgency:"urgent"},{label:"Bizarre Behavior / Psychosis",description:"Hallucinations, delusions, disorganized thinking",next:"pst-psychotic"},{label:"Anxiety / Panic",description:"Acute anxiety, panic attack, hyperventilation",next:"pst-anxiety"},{label:"Withdrawal Symptoms",description:"Tremor, diaphoresis, tachycardia, h/o alcohol/benzo/opioid use",next:"pst-withdrawal",urgency:"urgent"},{label:"Unresponsive / Mute / Rigid",description:"Catatonic features, not speaking, waxy flexibility",next:"pst-catatonia",urgency:"urgent"},{label:"Medication Reaction",description:"Suspected NMS, serotonin syndrome, dystonia",next:"pst-med-reaction",urgency:"critical"},{label:"Not Eating / Purging",description:"Eating disorder presentation, weight loss, electrolyte concerns",next:"pst-eating"}],citation:[1],summary:"Route to appropriate psychiatric pathway based on primary presenting concern."},{id:"pst-agitated",type:"info",module:2,title:"Agitation Pathway",body:`**→ [Acute Agitation Consult](#/tree/acute-agitation)**

**Immediate priorities:**
• Verbal de-escalation (BETA protocol)
• Chemical restraint if de-escalation fails
• Rule out organic causes (hypoglycemia, hypoxia, intoxication)

**Key decision:** Is this delirium/medical OR primary psychiatric?`,citation:[2],next:"pst-end",summary:"Agitated patient — route to Acute Agitation consult for BETA protocol and chemical restraint."},{id:"pst-suicidal",type:"info",module:2,title:"Suicidal Patient Pathway",body:`**→ [Suicidal Patient Consult](#/tree/suicidal-patient)**

**Immediate priorities:**
• 1:1 constant visual observation
• Remove ligatures, sharps, medications from room
• Environmental safety checklist
• ASQ or C-SSRS screening

**Key decision:** Risk stratification → disposition (discharge vs voluntary vs involuntary)`,citation:[3],next:"pst-end",summary:"Suicidal patient — route to Suicidal Patient consult for C-SSRS and risk stratification."},{id:"pst-altered",type:"info",module:2,title:"Altered Mental Status Pathway",body:`**→ [Psych Medical Stability](#/tree/medical-clearance-psych)**

**Critical question:** Is this DELIRIUM or PRIMARY PSYCHOSIS?

**Delirium red flags:**
• Acute onset (hours-days)
• Fluctuating course
• Inattention (cannot focus on interview)
• Visual hallucinations
• Abnormal vital signs
• Age >45 with first psychiatric symptoms

Use history, vitals, exam, mentation, and red flags to decide the medical workup intensity.`,citation:[4],next:"pst-end",summary:"Altered mental status — route to Psych Medical Stability for organic workup."},{id:"pst-psychotic",type:"info",module:2,title:"Psychosis Pathway",body:`**Start with:** [Psych Medical Stability](#/tree/medical-clearance-psych)

**Then continue:** [Acute Psychosis / First Break](#/tree/acute-psychosis)

**Rule out organic causes FIRST when red flags are present:**
• Anti-NMDA receptor encephalitis
• Stimulant intoxication
• Medication toxicity
• Encephalitis/meningitis
• Metabolic derangement

**New-onset psychosis in patient >45:** Medical cause until proven otherwise.

**If agitated:** [Acute Agitation](#/tree/acute-agitation) for chemical restraint options.`,citation:[4,5],next:"pst-end",summary:"Psychosis — start with medical stability assessment, then use Acute Psychosis / First Break for workup and disposition."},{id:"pst-anxiety",type:"info",module:2,title:"Anxiety / Panic Pathway",body:`**Panic attack vs medical emergency:**

Before diagnosing panic, rule out:
• Pulmonary embolism (consider PERC, Wells)
• Acute coronary syndrome (especially if risk factors)
• Arrhythmia (check ECG)
• Hyperthyroidism
• Pheochromocytoma
• Stimulant intoxication

**If true panic attack:**
• Reassurance, calm environment
• Breathing exercises
• Benzodiazepine if severe (lorazepam 0.5-1 mg PO/SL)
• Outpatient psychiatry/therapy referral`,citation:[1],next:"pst-end",summary:"Anxiety/panic — rule out PE, ACS, arrhythmia before diagnosing panic disorder."},{id:"pst-withdrawal",type:"info",module:2,title:"Withdrawal Pathway",body:`**→ [Alcohol Withdrawal Consult](#/tree/alcohol-withdrawal)**

**Early treatment prevents:**
• Withdrawal seizures (peak 12-48h)
• Delirium tremens (peak 48-96h)

**DT mortality — say the number correctly:** untreated DTs historically carried 15-37% mortality. With modern ICU care, aggressive benzodiazepine/phenobarbital treatment, and correction of electrolytes, mortality is roughly **1-4%**. Quote the low number only for the patient who is actually being treated.

**Which substance?**
• **Alcohol/Benzos:** CIWA-Ar, benzodiazepines, phenobarbital
• **Opioids:** COWS score, buprenorphine initiation, clonidine
• **Stimulants:** Supportive care, benzos for agitation

**High-risk features:** Prior seizures/DTs, PAWSS ≥4, prolonged heavy use`,citation:[6],next:"pst-end",summary:"Withdrawal — route to Alcohol Withdrawal consult for CIWA-Ar and benzo protocols."},{id:"pst-catatonia",type:"info",module:2,title:"Catatonia Pathway",body:`**→ [Catatonia Consult](#/tree/catatonia)**

**Recognize catatonia early — it is treatable.**

**Bush-Francis catatonia signs:**
• Immobility / stupor
• Mutism
• Staring / fixed gaze
• Posturing / waxy flexibility
• Negativism (resistance to movement)

**Treatment:**
• **Lorazepam challenge:** 2 mg IV — improvement within 10-15 min strongly supports diagnosis
• If response: Continue lorazepam 2 mg q4-6h
• If no response: Consider ECT

⚠️ **AVOID antipsychotics initially** — can trigger malignant catatonia or NMS`,citation:[7],next:"pst-end",summary:"Catatonia — lorazepam challenge 2 mg IV. Avoid antipsychotics initially."},{id:"pst-med-reaction",type:"info",module:2,title:"Medication Reaction Pathway",body:`**Differentiate these emergencies:**

| Feature | NMS | Serotonin Syndrome | Dystonia |
|---------|-----|-------------------|----------|
| **Onset** | Days | Hours | Minutes-hours |
| **Rigidity** | Lead-pipe | Hyperreflexia, clonus | Focal (torticollis, oculogyric) |
| **Temp** | >40°C | Variable | Normal |
| **Mental status** | Altered | Agitated | Clear |
| **Pupils** | Normal | Dilated | Normal |
| **Cause** | Antipsychotics | SSRIs, MAOIs | Antipsychotics, antiemetics |

**Treatments:**
• **NMS:** Stop offending agent, dantrolene, bromocriptine, cooling
• **Serotonin syndrome:** Stop offending agent, cyproheptadine, benzos
• **Dystonia:** [Acute Dystonic Reaction consult](#/tree/dystonic-reaction) → [Diphenhydramine](#/drug/diphenhydramine/dystonia) 50 mg IV/IM or benztropine 1-2 mg IV/IM`,citation:[8,9],next:"pst-end",summary:"Med reaction — differentiate NMS vs serotonin syndrome vs dystonia. Treatment differs."},{id:"pst-eating",type:"info",module:2,title:"Eating Disorder Pathway",body:`**Eating disorder emergency — focus on medical stability:**

**Check immediately:**
• Electrolytes: K+, PO4, Mg2+ (refeeding risk)
• ECG: QTc prolongation, bradycardia
• Glucose
• Vitals: Bradycardia, orthostatic hypotension

**High-risk features that should trigger admission (legacy MARSIPAN 2014 thresholds):**
• BMI <13 or rapid weight loss >1 kg/week
• K+ <3.0 or PO4 <0.5
• HR <40 or BP <90 systolic
• QTc >450 ms
• Syncope
• Hypoglycemia

⚠️ **Guideline update — MARSIPAN is retired.** The Royal College of Psychiatrists replaced MARSIPAN (CR189) and Junior MARSIPAN (CR168) with **MEED — Medical Emergencies in Eating Disorders, College Report CR233 (May 2022)**. MEED deliberately moves away from single absolute cutoffs like BMI and instead uses a **red / amber / green risk matrix** across BMI/weight trajectory, cardiovascular status, hydration, muscle power (sit-up–squat–stand), ECG, biochemistry, and engagement. **Any one RED item, or two or more AMBER items, marks a high-risk patient who warrants urgent medical admission** — a patient can be high risk at a BMI well above 13. Use the numbers above as a floor, not a ceiling, and check the current MEED matrix for the case in front of you.

**Refeeding syndrome risk:** Start feeding slowly, monitor PO4/K+/Mg2+ daily × 3 days`,citation:[10],next:"pst-end",summary:"Eating disorder — check electrolytes, ECG, vitals. MEED CR233 risk matrix (any red or 2+ amber = admit). Refeeding syndrome risk."},{id:"pst-end",type:"result",module:2,title:"Routed to Consult",body:`Continue with the linked specialty consult for detailed management.

**Return to Psych Triage** if the clinical picture changes or a different pathway is needed.`,recommendation:"Follow the linked consult pathway for detailed management.",confidence:"recommended",summary:"Continue with specialty consult for detailed management."}],c=["Entry","Routing"],d=[{num:1,text:'ACEP Clinical Policies Subcommittee. Clinical Policy: Critical Issues in the Diagnosis and Management of the Adult Psychiatric Patient in the Emergency Department. Ann Emerg Med. 2017;69(4):480-498. doi:10.1016/j.annemergmed.2017.01.036. PMID: 28335913. (See also ACEP policy statement "Adult Psychiatric Emergencies," Ann Emerg Med. 2021 — a policy statement, not a clinical policy.)'},{num:2,text:"ACEP Clinical Policies Subcommittee. Clinical Policy: Critical Issues in the Evaluation and Management of Adult Out-of-Hospital or Emergency Department Patients Presenting With Severe Agitation. Ann Emerg Med. 2024;83(1):e1-e30. doi:10.1016/j.annemergmed.2023.09.010. PMID: 38105109."},{num:3,text:"Joint Commission National Patient Safety Goal NPSG 15.01.01: Suicide Prevention. 2024."},{num:4,text:"Wilson MP, Nordstrom K, Anderson EL, et al. American Association for Emergency Psychiatry Task Force on Medical Clearance of Adult Psychiatric Patients. Part II: Controversies over Medical Assessment, and Consensus Recommendations. West J Emerg Med. 2017;18(4):640-646. doi:10.5811/westjem.2017.3.32259."},{num:5,text:"Dalmau J, et al. Anti-NMDA-receptor encephalitis: case series and analysis of the effects of antibodies. Lancet Neurol 2008;7:1091-8."},{num:6,text:"ASAM Clinical Practice Guideline on Alcohol Withdrawal Management. 2020."},{num:7,text:"Sienaert P, et al. A Clinical Review of the Treatment of Catatonia. Front Psychiatry 2014;5:181."},{num:8,text:"Berman BD. Neuroleptic malignant syndrome: a review for neurohospitalists. Neurohospitalist 2011;1:41-7."},{num:9,text:"Boyer EW, Shannon M. The serotonin syndrome. N Engl J Med 2005;352:1112-20."},{num:10,text:"Royal College of Psychiatrists. Medical Emergencies in Eating Disorders (MEED): Guidance on Recognition and Management. College Report CR233. May 2022. (Supersedes MARSIPAN CR189 and Junior MARSIPAN CR168.) https://www.rcpsych.ac.uk/improving-care/campaigning-for-better-mental-health-policy/college-reports/2022-college-reports/cr233"}],e=a.length;export{e as PSYCH_TRIAGE_NODE_COUNT,a as PSYCH_TRIAGE_NODES,c as PSYCH_TRIAGE_MODULE_LABELS,b as PSYCH_TRIAGE_CRITICAL_ACTIONS,d as PSYCH_TRIAGE_CITATIONS};
