import"./shared-j3pt7ce0.js";var b=[{text:"Give thiamine 100-500mg IV before or with glucose; never delay dextrose for hypoglycemia",nodeId:"aw-start"},{text:"Check fingerstick glucose, electrolytes (Ca/Mg/Phos), CBC, LFTs",nodeId:"aw-start"},{text:"Screen for hepatic encephalopathy (contraindication to phenobarbital)",nodeId:"aw-he-warning"},{text:"Give phenobarbital 15-20mg/kg IV for withdrawal seizure",nodeId:"aw-seizure"},{text:"Phenobarbital loading 10mg/kg, then titrate 130mg IV q30min to RASS 0 to -1",nodeId:"aw-pb-protocol"},{text:"Re-evaluate diagnosis if >20mg/kg phenobarbital without improvement (NARD)",nodeId:"aw-nard"},{text:"Use symptom-triggered benzodiazepines with CIWA-Ar monitoring",nodeId:"aw-bz-dosing"},{text:"Replete magnesium aggressively (often severely depleted)",nodeId:"aw-controlled"},{text:"Initiate naltrexone or acamprosate for AUD before discharge",nodeId:"aw-aud-select"}],a=[{id:"aw-start",type:"info",module:1,title:"Alcohol Withdrawal",body:`[Alcohol Withdrawal Steps Summary](#/info/aw-summary) — quick reference.

Alcohol withdrawal occurs when chronic alcohol use is abruptly reduced or stopped. Symptoms range from mild tremor to life-threatening delirium tremens (DT).

**Pathophysiology:**
• Chronic alcohol ↑ inhibitory GABA activity and ↓ excitatory glutamate activity
• Brain adapts: **down-regulates** GABA receptors, **up-regulates** glutamate receptors
• Cessation unmasks these adaptations → CNS hyperexcitability

**Immediate actions:**
• Fingerstick glucose (exclude hypoglycemia)
• Electrolytes including Ca/Mg/Phos
• CBC, INR, liver function tests
• Chest X-ray
• Consider CT head (exclude subdural hematoma)
• [Thiamine](#/drug/thiamine/wernicke) 100-500 mg IV (prevent Wernicke encephalopathy)`,images:[{src:"images/alcohol-withdrawal/wernicke-mri.jpg",alt:"MRI FLAIR sequence showing hyperintense signal in mammillary bodies and periventricular regions in Wernicke Encephalopathy",caption:"Wernicke Encephalopathy MRI — hyperintense FLAIR signal in mammillary bodies and periaqueductal grey. Give thiamine before or with dextrose in any alcohol patient; never delay dextrose for hypoglycemia. (CC BY-SA 3.0)"}],citation:[1,2,3],next:"aw-history",summary:"Thiamine IV before or with glucose (never delay dextrose for low glucose), check glucose/electrolytes/LFTs — withdrawal from GABA downregulation + glutamate upregulation",safetyLevel:"warning"},{id:"aw-history",type:"info",module:1,title:"Alcohol History & Timing",body:`**Key history elements:**
• How much does the patient drink? Pattern (daily vs binge)?
• Does the patient withdraw when they stop drinking?
• History of withdrawal seizures, DT, or intubation?
• Verify EMR documentation — "alcoholism" may be years outdated [2]
• Obtain collateral from family/friends if needed

**Admission blood alcohol level:**
• BAL >200 mg/dL = high risk for withdrawal [3]
• Withdrawal can begin while BAL is still elevated

[Timing of Withdrawal Syndromes](#/info/aw-withdrawal-timing)

• **6+ hours:** Minor symptoms (tremor, anxiety, insomnia, diaphoresis)
• **8-12 hours:** Alcoholic hallucinosis (visual > auditory, clear sensorium)
• **12-48 hours:** Withdrawal seizures (usually generalized tonic-clonic)
• **48-96 hours:** Delirium tremens (hallucinations + disorientation + autonomic instability)`,citation:[2,3,4],next:"aw-diagnosis",summary:"Timeline: minor 6h, hallucinosis 8-12h, seizures 12-48h, DT 48-96h — BAL>200 = high risk",skippable:!0},{id:"aw-diagnosis",type:"question",module:1,title:"Diagnostic Confidence",body:`Alcohol withdrawal is a **diagnosis of exclusion.** Consider alternative diagnoses: infection (meningitis), trauma (intracranial hemorrhage), metabolic derangements, drug overdose, hepatic failure.

**Clues the patient does NOT have withdrawal:**
• Becomes somnolent after moderate-low doses of benzodiazepine [2]
• Remains agitated despite >15 mg/kg phenobarbital [1]
• Delirium without other withdrawal features (no hypertension, no tremor)`,citation:[1,2],options:[{label:"Confident — Alcohol withdrawal",description:"History, timing, and clinical features consistent",next:"aw-severity"},{label:"Concern for hepatic encephalopathy",description:"Cirrhosis, asterixis, elevated ammonia",next:"aw-he-warning",urgency:"urgent"},{label:"Diagnostic uncertainty",description:"Unclear history or atypical presentation",next:"aw-test-dose"}],summary:"Diagnosis of exclusion — exclude infection, trauma, metabolic; somnolence after low-dose benzo argues against withdrawal"},{id:"aw-test-dose",type:"info",module:2,title:"Diagnostic Uncertainty — Test Dose",body:`**IV midazolam test dose** can help clarify the diagnosis [2].

[Midazolam](#/drug/midazolam/acute agitation) 2-5 mg IV:

• **If patient becomes sedated** → withdrawal is LESS likely (patients with true withdrawal exhibit benzodiazepine tolerance)
• **If favorable response** (symptom improvement without oversedation) → withdrawal is likely, proceed with definitive treatment

Midazolam has rapid onset and short duration — ideal for diagnostic assessment.

If withdrawal is confirmed, proceed to severity assessment.`,citation:[2],next:"aw-severity",summary:"Midazolam 2-5mg IV test — if sedated, NOT true withdrawal (tolerance absent); if improved without oversedation, likely withdrawal"},{id:"aw-he-warning",type:"result",module:2,title:"Hepatic Encephalopathy — Caution",body:`⚠️ **Hepatic encephalopathy and alcohol withdrawal are nearly opposite pathologies** [1]:

• **Alcohol withdrawal:** Inadequate GABA → hyperexcitability
• **Hepatic encephalopathy:** Excess GABA → obtundation

**Giving GABAergic medications (benzodiazepines or barbiturates) to a patient with hepatic encephalopathy risks prolonged coma.**

**Clues favoring hepatic encephalopathy over withdrawal:**
• Advanced cirrhosis (ascites, jaundice, coagulopathy)
• Asterixis
• No tremor, no autonomic hyperactivity
• Elevated ammonia
• History of prior hepatic encephalopathy episodes

**If hepatic encephalopathy is suspected:**
• Treat the encephalopathy (lactulose, rifaximin)
• Do NOT give phenobarbital
• If benzodiazepines are necessary, use only small titrated doses of [Lorazepam](#/drug/lorazepam/alcohol withdrawal) (short-acting, no active metabolites)`,recommendation:"Hepatic encephalopathy is a strong contraindication to phenobarbital. Use extreme caution with any GABAergic medication. Treat underlying liver disease.",confidence:"definitive",citation:[1,2]},{id:"aw-severity",type:"question",module:2,title:"Severity Assessment",body:`Assess current clinical severity.

[PAWSS Calculator](#/calculator/pawss) — Prediction of Alcohol Withdrawal Severity Scale. Score ≥4 predicts clinically significant withdrawal [5].

[CIWA-Ar Calculator](#/calculator/ciwa-ar) — Clinical Institute Withdrawal Assessment for monitoring.

**Minor symptoms:** tremor, anxiety, insomnia, GI upset, headache, diaphoresis
**Moderate-severe:** marked autonomic instability (hypertension, tachycardia, fever), hallucinosis, or agitated delirium
**Delirium tremens:** hallucinations + disorientation + tachycardia + hypertension + hyperthermia + diaphoresis`,citation:[2,3,5],calculatorLinks:[{id:"pawss",label:"PAWSS Calculator"},{id:"ciwa-ar",label:"CIWA-Ar Calculator"}],options:[{label:"Asymptomatic — At-risk patient",description:"History of heavy use but no current symptoms",next:"aw-prophylaxis"},{label:"Minor symptoms",description:"Tremor, anxiety, insomnia, GI upset — CIWA-Ar <15",next:"aw-mild"},{label:"Moderate-severe withdrawal or DT",description:"Autonomic instability, hallucinosis, delirium — CIWA-Ar ≥15",next:"aw-treatment-choice",urgency:"urgent"},{label:"Withdrawal seizure",description:"Active or recent generalized tonic-clonic seizure",next:"aw-seizure",urgency:"critical"}],summary:"PAWSS ≥4 predicts significant withdrawal; CIWA-Ar for monitoring severity; DT = hallucinations + disorientation + autonomic instability"},{id:"aw-mild",type:"result",module:2,title:"Minor Withdrawal — Outpatient Management",body:`Minor withdrawal symptoms typically resolve within 24-48 hours if they do not progress [3].

**Outpatient options:**
• [Chlordiazepoxide](#/drug/chlordiazepoxide/alcohol withdrawal) 25-50 mg PO q6-8h with taper over 3-5 days
• [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal prophylaxis) 130 mg PO q8h × 1-2 days (if preferred)

**Monitoring:**
• Close follow-up within 24-48 hours
• Return precautions: seizure, hallucinations, worsening tremor, confusion
• Avoid alcohol — discuss AUD treatment at follow-up

**Escalation criteria — return to ED if:**
• Symptoms worsen despite medication
• New seizure activity
• Hallucinations or confusion
• Unable to take oral medications

[Supportive Care Info](#/info/aw-supportive-care) — thiamine, electrolytes, nutrition`,recommendation:"Outpatient management with oral benzodiazepine or phenobarbital taper. Close follow-up within 24-48 hours. Return precautions for seizure, hallucinations, or worsening symptoms.",confidence:"recommended",citation:[2,3],treatment:{firstLine:{drug:"Chlordiazepoxide",dose:"25-50 mg PO",route:"PO",frequency:"q6-8h",duration:"Taper over 3-5 days",notes:"Day 1-2: 25-50 mg q6-8h, Day 3-4: 25 mg q8h, Day 5: 25 mg once then stop."},alternative:{drug:"Phenobarbital",dose:"130 mg PO",route:"PO",frequency:"q8h",duration:"1-2 days",notes:"Long half-life provides auto-taper. Preferred in patients with benzodiazepine history."},monitoring:"Follow-up within 24-48 hours. Return precautions: seizure, hallucinations, worsening tremor, confusion."}},{id:"aw-prophylaxis",type:"result",module:2,title:"Prophylaxis — At-Risk Patient",body:`**Criteria for prophylactic phenobarbital** [1]:
• Definite history of heavy, steady alcohol intake until admission
• Significant risk from withdrawal (history of seizures, DT, or comorbid medical conditions)
• Normal mental status, no active neurologic problems
• Not on benzodiazepines, high-dose opioids, or multiple respiratory depressants
• No hepatic encephalopathy

**Phenobarbital prophylaxis protocol:**
• [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal prophylaxis) 10-15 mg/kg total in divided doses (e.g., 5-7.5 mg/kg × 2 doses)
• IV or PO administration
• 10 mg/kg achieves serum level ~15 μg/mL — minimal sedation, excellent seizure prophylaxis

**Alternative: Oral benzodiazepine prophylaxis** [2]:
• [Chlordiazepoxide](#/drug/chlordiazepoxide/alcohol withdrawal) 25-100 mg q6h × 1 day, then 25-50 mg q6h × 2 days

**Monitor:** Reassess frequently. If CIWA-Ar ≥8, prophylaxis has failed — treat for active withdrawal.`,recommendation:"Prophylactic phenobarbital 10-15 mg/kg (divided doses) for at-risk asymptomatic patients. Alternative: oral chlordiazepoxide taper. Monitor closely for breakthrough symptoms.",confidence:"recommended",citation:[1,2,5],treatment:{firstLine:{drug:"Phenobarbital",dose:"10-15 mg/kg total (use ideal body weight)",route:"IV or PO",frequency:"Divided into 2 doses (5-7.5 mg/kg each)",duration:"Single day loading, auto-taper over 3-4 days",notes:"10 mg/kg achieves level ~15 mcg/mL. Give second dose 2-4 hours after first."},alternative:{drug:"Chlordiazepoxide",dose:"25-100 mg PO",route:"PO",frequency:"q6h",duration:"3-day taper",notes:"Day 1: 25-100 mg q6h, Day 2-3: 25-50 mg q6h, then stop."},monitoring:"CIWA-Ar q4-6h. If CIWA-Ar >= 8, prophylaxis has failed. Escalate to active treatment."}},{id:"aw-seizure",type:"info",module:3,title:"Withdrawal Seizure Management",body:`⚠️ **Withdrawal seizures tend to recur** — up to one-third progress to DT if untreated [3].

**Characteristics:**
• Usually generalized tonic-clonic, brief, self-limiting
• Peak risk 12-48 hours after last drink
• Tend to cluster (2-6 seizures)
• Recurrent or prolonged seizures → investigate structural/infectious causes

**Treatment:**
• [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal seizure) **15-20 mg/kg IV** at no faster than 60 mg/min — excellent choice for withdrawal seizures [1][6]
• Provides both anti-seizure activity AND treats underlying withdrawal
• Consider [Pyridoxine](#/drug/pyridoxine/seizure) 100 mg IV/PO — pyridoxine deficiency in alcoholics may contribute to seizures [7][8]

**Phenytoin is NOT effective** for alcohol withdrawal seizures — do not use [2][3].

**First-line per ASAM 2020: a fast-acting IV benzodiazepine. Phenobarbital is an option but less preferred, and IV phenobarbital needs a highly supervised setting:**
• [Lorazepam](#/drug/lorazepam/status epilepticus) 4 mg IV or [Diazepam](#/drug/diazepam/status epilepticus) 10 mg IV
• Benzodiazepines have lower anti-seizure efficacy in alcohol withdrawal due to tolerance [3]`,citation:[1,2,3,6,7,8],treatment:{firstLine:{drug:"Phenobarbital",dose:"15-20 mg/kg IV (use ideal body weight)",route:"IV infusion",frequency:"Single loading dose",duration:"Max rate 50-100 mg/min",notes:"Both treats seizure AND underlying withdrawal. Long half-life provides ongoing prophylaxis."},alternative:{drug:"Lorazepam",dose:"4 mg IV",route:"IV push",frequency:"May repeat once in 5-10 min",duration:"Total max 8 mg",notes:"Use if phenobarbital unavailable. Lower efficacy due to tolerance. Alternative: diazepam 10 mg IV."},monitoring:"Continuous pulse oximetry, respiratory monitoring. Have airway equipment ready. Monitor for recurrent seizures."},next:"aw-post-seizure",summary:"Phenobarbital 15-20mg/kg IV for seizure — treats both seizure AND underlying withdrawal; phenytoin is NOT effective",safetyLevel:"critical"},{id:"aw-post-seizure",type:"question",module:3,title:"Post-Seizure Assessment",body:`After seizure is controlled and phenobarbital loaded (15-20 mg/kg), assess for ongoing withdrawal symptoms.

Patients who have had a withdrawal seizure are at high risk for DT and should generally be admitted.`,citation:[1,3],options:[{label:"Ongoing withdrawal symptoms",description:"Continued tremor, autonomic instability, agitation",next:"aw-treatment-choice",urgency:"urgent"},{label:"Seizure resolved, patient stable",description:"Calm, oriented, stable vitals after phenobarbital loading",next:"aw-seizure-done"}],summary:"Post-seizure: assess for ongoing withdrawal symptoms — high risk for DT, generally requires admission"},{id:"aw-seizure-done",type:"result",module:3,title:"Post-Seizure — Stable",body:`Seizure controlled with phenobarbital loading (15-20 mg/kg).

**The long half-life (~3-4 days) of phenobarbital provides ongoing seizure prophylaxis** — gradual auto-taper protects against recurrence [1].

**Disposition:** Admit for observation (minimum 24 hours)
• Monitor for recurrent seizures or progression to DT
• Do NOT add benzodiazepines on top of large phenobarbital load — synergistic sedation risk
• [Supportive Care](#/info/aw-supportive-care) — thiamine, electrolytes, nutrition

**Communicate phenobarbital dose to receiving team** — patients may be sensitive to any additional GABAergic medications [1].`,recommendation:"Admit for observation after seizure controlled with phenobarbital. Long half-life provides ongoing prophylaxis. Avoid benzodiazepines on top of phenobarbital load.",confidence:"definitive",citation:[1,3]},{id:"aw-treatment-choice",type:"question",module:3,title:"Treatment Strategy",body:`Two evidence-based approaches exist. Select based on institutional practice, patient factors, and clinical comfort.

[Phenobarbital Dosing Guide](#/info/aw-phenobarb-guide) — pharmacology and dosing reference.

**Phenobarbital monotherapy** [1]:
• Dual mechanism: ↑ GABA + ↓ glutamate (AMPA/kainate receptors)
• No paradoxical agitation (unlike benzodiazepines)
• Predictable pharmacokinetics — measurable levels
• Long half-life provides auto-taper and seizure prophylaxis
• Cannot fail — no patient is truly phenobarbital-refractory

**Benzodiazepine-first** [2]:
• Traditional approach, most widely studied
• Preferred for diagnostic uncertainty or advanced cirrhosis
• ~5-10% of patients will be benzodiazepine-refractory → require phenobarbital rescue`,citation:[1,2,9,10],options:[{label:"Phenobarbital monotherapy",description:"IBCC/EMCrit approach — growing evidence base",next:"aw-pb-screen"},{label:"Benzodiazepine-first",description:"UpToDate/traditional approach — add phenobarbital if refractory",next:"aw-bz-select"}],summary:"Phenobarbital: dual GABA+glutamate mechanism, predictable levels, auto-taper; BZD: traditional, 5-10% refractory"},{id:"aw-pb-screen",type:"question",module:3,title:"Phenobarbital — Contraindication Screen",body:`[Phenobarbital Contraindications](#/info/aw-pb-contraindications)

**Contraindications to phenobarbital:**
• Hepatic encephalopathy (strong contraindication)
• Severe respiratory depression without ventilatory support
• Porphyria
• Already received large dose of benzodiazepines (synergistic sedation risk)

**Use caution in:**
• Older adults (>65)
• Cardiovascular disease, COPD
• Volume depletion
• Advanced cirrhosis without encephalopathy`,citation:[1,2],options:[{label:"No contraindications",description:"Safe to proceed with phenobarbital",next:"aw-pb-protocol"},{label:"Contraindication present",description:"Switch to benzodiazepine pathway",next:"aw-bz-select"}],summary:"Screen for hepatic encephalopathy (strong contraindication), respiratory depression, porphyria, prior large BZD doses",safetyLevel:"warning"},{id:"aw-pb-protocol",type:"info",module:3,title:"Phenobarbital Protocol",body:`**Step 1 — Loading dose (most patients):**
• [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal loading) **10 mg/kg IV** over 30 min
• Achieves serum level ~15 μg/mL — well below toxic range
• Use **ideal body weight** (phenobarbital is water-soluble) [11]
• Omit loading if patient has received significant benzodiazepines

**Step 2 — Titration:**
• [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal titration) **130 mg IV q30 min** PRN
• Target: **RASS 0 to -1** (calm, cooperative) [10]
• Each dose provides predictable, incremental improvement
• Be patient — may take several hours to reach therapeutic level

**Step 3 — Dose limits:**
• **20 mg/kg = SOFT STOP** — vast majority controlled by this dose [9]
• Before exceeding 20 mg/kg: carefully re-evaluate diagnosis
• **30 mg/kg = HARD STOP** — serum level ~40 μg/mL (top of therapeutic range)
• Symptoms persisting beyond 30 mg/kg are unlikely due to alcohol withdrawal [1]

**Once controlled:** Phenobarbital auto-tapers over days due to long half-life (~3-4 days). Little additional therapy typically needed.`,citation:[1,9,10,11],treatment:{firstLine:{drug:"Phenobarbital",dose:"10 mg/kg IV loading (use ideal body weight)",route:"IV infusion",frequency:"Then 130 mg IV q30 min PRN",duration:"Until RASS 0 to -1 achieved",notes:"Max rate 50-100 mg/min. 20 mg/kg = soft stop, 30 mg/kg = hard stop. Auto-tapers over 3-4 days."},monitoring:"RASS q15-30 min during titration. Target RASS 0 to -1. Check phenobarbital level if uncertain of total dose or if approaching 20 mg/kg."},next:"aw-pb-response",summary:"Load 10mg/kg IV, then 130mg q30min to RASS 0 to -1; 20mg/kg=soft stop, 30mg/kg=hard stop; use ideal body weight"},{id:"aw-pb-response",type:"question",module:3,title:"Phenobarbital — Response Assessment",body:`Assess response to cumulative phenobarbital dose.

**Expected response:** Gradual, incremental improvement with each dose. Patient becomes calm, cooperative, awake (RASS 0 to -1).

**Pharmacokinetic reference:**
• 10 mg/kg → ~15 μg/mL (low therapeutic)
• 20 mg/kg → ~30 μg/mL (mid-high therapeutic)
• 30 mg/kg → ~40 μg/mL (upper therapeutic limit)
• Toxic range: >50 μg/mL (ataxia, nystagmus)
• Stupor/coma: >65 μg/mL [1]

If uncertain about total dose, **check a phenobarbital level** — one of the major advantages of this approach.`,citation:[1,9,10],options:[{label:"Controlled at ≤20 mg/kg",description:"Symptoms resolved, RASS 0 to -1",next:"aw-pb-success"},{label:"Persistent symptoms at 20 mg/kg",description:"Soft stop — re-evaluate diagnosis",next:"aw-nard",urgency:"urgent"},{label:"Approaching 30 mg/kg — hard stop",description:"Maximum dose reached — likely NOT withdrawal",next:"aw-nard",urgency:"critical"}],summary:"Check level if uncertain; >20mg/kg without improvement = re-evaluate diagnosis; 30mg/kg = upper therapeutic limit"},{id:"aw-pb-success",type:"info",module:3,title:"Phenobarbital — Controlled",body:`**Symptoms controlled with phenobarbital monotherapy.**

**Key points for ongoing management:**
• Phenobarbital will **auto-taper** over ~3-4 days due to long half-life
• Little additional GABAergic therapy should be needed
• **Do NOT add benzodiazepines** — synergistic sedation risk, especially after large cumulative phenobarbital doses [1]
• Communicate total phenobarbital dose to ALL providers caring for the patient

**If breakthrough symptoms occur:**
• Additional [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal titration) 130 mg IV/PO/IM PRN
• Oral or IM phenobarbital is acceptable for mild-moderate breakthrough on the ward [12]

[Supportive Care](#/info/aw-supportive-care) — thiamine, electrolytes, refeeding risk`,citation:[1,9,12],treatment:{firstLine:{drug:"Phenobarbital",dose:"130 mg IV/PO/IM",route:"IV, PO, or IM",frequency:"PRN for breakthrough symptoms",duration:"Auto-taper over 3-4 days due to long half-life",notes:"Oral or IM acceptable on ward for mild-moderate breakthrough. Avoid benzodiazepines on top of phenobarbital load."},monitoring:"Monitor for oversedation. Communicate total phenobarbital dose to all providers. Check level if uncertain."},next:"aw-disposition",summary:"Auto-tapers over 3-4 days — do NOT add benzodiazepines; communicate total dose to all providers"},{id:"aw-nard",type:"result",module:3,title:"NARD — Non-Alcohol-Related Delirium",body:`[NARD Recognition Guide](#/info/aw-nard-guide)

⚠️ **If symptoms persist despite adequate phenobarbital (>20 mg/kg), the diagnosis may NOT be alcohol withdrawal.**

**Clues to NARD:**
• Agitation without other withdrawal signs (no tremor, normal BP, no tachycardia)
• Symptoms persist >2-3 days into treatment
• Cumulative phenobarbital >20 mg/kg without improvement

**This is a critical recognition point** — continuing GABAergic medications for NARD creates a vicious cycle of over-medication → stupor → coma [1].

**Management of NARD:**
• **STOP** escalating GABAergic medications
• Evaluate for other causes of delirium (infection, metabolic, medication-induced)
• [Haloperidol](#/drug/haloperidol/acute agitation) 2-5 mg IV PRN for agitation
• Consider dexmedetomidine for overnight sedation — stop in morning and reassess
• Flumazenil may reverse benzodiazepine-induced delirium in patients who received benzos [13]`,recommendation:"Stop escalating GABAergic medications. Evaluate for alternative causes of delirium. Use antipsychotics (haloperidol) for symptom control. Dexmedetomidine for overnight sedation if needed.",confidence:"recommended",citation:[1,2,13]},{id:"aw-bz-select",type:"question",module:3,title:"Benzodiazepine Selection",body:`**Long-acting benzodiazepines are preferred** — smoother clinical course, less chance of recurrent withdrawal or seizures [2].

**Avoid intramuscular diazepam** — variable absorption [2].`,citation:[2,3],options:[{label:"Diazepam (preferred — most patients)",description:"Rapid onset (2-5 min IV), long-acting with active metabolites",next:"aw-bz-dosing"},{label:"Lorazepam (severe cirrhosis)",description:"No active metabolites, shorter half-life — safer in liver disease",next:"aw-bz-dosing"}],summary:"Diazepam preferred (rapid onset, long-acting); lorazepam for cirrhosis (no active metabolites); avoid IM diazepam"},{id:"aw-bz-dosing",type:"info",module:3,title:"Benzodiazepine Dosing Strategy",body:`**Symptom-triggered therapy (recommended for most)** [2][14]:
• Assess with [CIWA-Ar](#/calculator/ciwa-ar) every 1-4 hours (severe: q10-15 min)
• Medicate when CIWA-Ar ≥8
• [Diazepam](#/drug/diazepam/alcohol withdrawal) 5-10 mg IV q5-10 min, OR
• [Lorazepam](#/drug/lorazepam/alcohol withdrawal) 2-4 mg IV q15-20 min (cirrhosis)
• Reduces total medication and length of stay vs fixed-dose [14]

**Front-loading (high-risk patients):**
• Appropriate for patients at risk of dangerous complications (older, cardiac disease, prior DT)
• [Diazepam](#/drug/diazepam/alcohol withdrawal) 5-10 mg IV q5-10 min until calm
• Some patients may require massive doses (>500 mg diazepam) [2]

**Oral alternative (less severe):**
• [Chlordiazepoxide](#/drug/chlordiazepoxide/alcohol withdrawal) 25-100 mg PO q1h PRN

**Convert to oral** as soon as clinical response allows.

**RASS target:** 0 to -1 (calm, alert to drowsy) [10]`,citation:[2,10,14],treatment:{firstLine:{drug:"Diazepam",dose:"5-10 mg IV",route:"IV push",frequency:"q5-10 min PRN",duration:"Until RASS 0 to -1 achieved",notes:"Preferred for most patients. Rapid onset, long-acting. Some patients may need >500 mg total."},alternative:{drug:"Lorazepam",dose:"2-4 mg IV",route:"IV push",frequency:"q15-20 min PRN",duration:"Until RASS 0 to -1 achieved",notes:"Use in severe cirrhosis (no active metabolites, shorter half-life). Slower onset than diazepam."},monitoring:"CIWA-Ar q1-4h (severe: q10-15 min). Target RASS 0 to -1. Continuous pulse oximetry. Monitor for respiratory depression."},next:"aw-bz-response",summary:"Symptom-triggered with CIWA-Ar q1-4h; diazepam 5-10mg IV q5-10min to RASS 0 to -1; some need >500mg total"},{id:"aw-bz-response",type:"question",module:3,title:"Benzodiazepine — Response Assessment",body:`**Refractory DT** is not clearly defined, but consider if [2]:
• Symptoms not controlled after >50 mg diazepam (or 10 mg lorazepam) in the first hour
• >200 mg diazepam (or 40 mg lorazepam) in the first 3-4 hours

~5-10% of patients will be benzodiazepine-refractory — they will subsequently respond to phenobarbital [1][9].`,citation:[1,2,9],options:[{label:"Controlled — symptoms improving",description:"CIWA-Ar decreasing, RASS 0 to -1, stable vitals",next:"aw-controlled"},{label:"Refractory — not responding to benzos",description:"Persistent agitation despite escalating doses",next:"aw-refractory",urgency:"critical"}],summary:"Refractory if >50mg diazepam in 1h or >200mg in 3-4h — 5-10% will need phenobarbital rescue"},{id:"aw-refractory",type:"info",module:3,title:"Refractory DT — Escalation",body:`**Add phenobarbital to benzodiazepine regimen** [1][2]:

• [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal refractory) **130-260 mg IV q15-20 min** until symptoms controlled
• Do NOT exceed cumulative 15 mg/kg in 24 hours when given WITH benzodiazepines [2]
• **Intubation is frequently necessary** due to synergistic respiratory depression

⚠️ **Phenobarbital + benzodiazepines are synergistic** — the combination is more dangerous than either alone. Use smaller incremental doses and monitor closely.

**If still refractory:**
• [Propofol](#/drug/propofol/refractory se) infusion — opens chloride channels independently of GABA, also antagonizes excitatory amino acids [2]
• Requires intubation and ICU

**Consider dissociative [Ketamine](#/drug/ketamine/acute agitation)** for immediate behavioral control while phenobarbital takes effect [1]:
• 1.5-2 mg/kg IV — achieves control for ~30 minutes
• Start phenobarbital during dissociation period`,citation:[1,2],treatment:{firstLine:{drug:"Phenobarbital",dose:"130-260 mg IV",route:"IV infusion",frequency:"q15-20 min",duration:"Until symptoms controlled (max 15 mg/kg/24h with benzos)",notes:"Use smaller incremental doses due to synergy with benzodiazepines. Intubation frequently required."},alternative:{drug:"Ketamine",dose:"1.5-2 mg/kg IV",route:"IV push",frequency:"Single dose for immediate control",duration:"~30 min dissociation",notes:"Bridges while phenobarbital takes effect. Useful for immediate behavioral control in severely agitated patient."},monitoring:"Prepare for intubation. Synergistic respiratory depression with phenobarbital + benzodiazepines. ICU admission required."},next:"aw-refractory-result",summary:"Phenobarbital 130-260mg IV q15-20min + BZD is synergistic — intubation often needed; ketamine bridges while PB takes effect",safetyLevel:"critical"},{id:"aw-refractory-result",type:"result",module:3,title:"Refractory DT — ICU Management",body:`**ICU admission required.** Intubation likely if using phenobarbital + benzodiazepine combination or propofol.

**Ongoing management:**
• Continue phenobarbital titration in ICU (avoid further benzodiazepines if possible)
• Once controlled, **do NOT simultaneously titrate both** phenobarbital and benzodiazepines [1]
• Maintenance: [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal titration) 130-260 mg IV total per day ÷ 2-3 doses × 3-5 days [2]

**Consult medical toxicology or poison center** (1-800-222-1222) for refractory cases [2].

[Supportive Care](#/info/aw-supportive-care) — thiamine, electrolytes, refeeding risk

**Prolonged phenobarbital use induces hepatic enzymes** — anticipate altered drug metabolism. Monitor methadone levels if applicable [2].`,recommendation:"ICU admission with likely intubation. Phenobarbital + benzodiazepine or propofol. Consult toxicology. Transition to phenobarbital monotherapy when possible.",confidence:"recommended",citation:[1,2]},{id:"aw-controlled",type:"info",module:3,title:"Withdrawal Controlled — Supportive Care",body:`Acute withdrawal symptoms are controlled. Address supportive care and plan disposition.

[Supportive Care Reference](#/info/aw-supportive-care)

**Thiamine (Wernicke prophylaxis):**
• If altered mental status: [Thiamine](#/drug/thiamine/wernicke) **500 mg IV q8h** × 2-3 days [2][3]
• If normal mental status: [Thiamine](#/drug/thiamine/wernicke) **100 mg IV daily** [2]
• Always give thiamine BEFORE or WITH glucose [2]
• Never delay dextrose for hypoglycemia

**Electrolyte repletion:**
• [Magnesium Sulfate](#/drug/magnesium-sulfate/hypomagnesemia) — alcoholics often severely depleted, may require multiple IV doses
• Potassium — hypokalemia common from renal/extrarenal losses
• Phosphate — monitor for refeeding syndrome in malnourished patients

**Fluids:** Isotonic IV fluid until clinically euvolemic
**Glucose:** Monitor fingerstick — risk of hypoglycemia with depleted glycogen stores
**Nutrition:** Most patients are malnourished with high metabolic needs`,citation:[1,2,3],treatment:{firstLine:{drug:"Thiamine",dose:"500 mg IV (if AMS) or 100 mg IV (normal mental status)",route:"IV",frequency:"q8h (if AMS) or daily (normal mental status)",duration:"2-3 days IV, then oral",notes:"Always give BEFORE or WITH glucose. Prevents Wernicke encephalopathy."},alternative:{drug:"Magnesium Sulfate",dose:"2-4 g IV",route:"IV infusion",frequency:"May repeat based on levels",duration:"Until magnesium repleted",notes:"Alcoholics often severely depleted. Also replace potassium and phosphate as needed."},monitoring:"Electrolytes daily (Mg, K, Phos). Fingerstick glucose q4-6h. Monitor for refeeding syndrome in malnourished patients."},next:"aw-disposition",summary:"Thiamine 500mg IV q8h if AMS, 100mg daily if normal — aggressively replete Mg, K, phosphate; monitor for refeeding"},{id:"aw-disposition",type:"question",module:4,title:"Disposition",body:`[ICU Admission Criteria](#/info/aw-icu-criteria)

**ICU indications:**
• Delirium tremens
• Refractory withdrawal requiring phenobarbital + benzodiazepine
• Intubation/mechanical ventilation
• Significant comorbidities (cardiovascular disease, sepsis)
• Recurrent seizures
• Cumulative phenobarbital >15 mg/kg with benzodiazepines

**Floor admission:**
• Controlled withdrawal requiring ongoing monitoring
• Transition to oral phenobarbital or benzodiazepine taper

**Discharge (after adequate observation):**
• Mild withdrawal fully resolved
• Tolerating oral medications
• Safe social situation and follow-up arranged
• Consider initiating medication for AUD before discharge [15]`,citation:[1,2,15],options:[{label:"ICU admission",description:"DT, refractory withdrawal, intubated, or significant comorbidities",next:"aw-icu-admit",urgency:"critical"},{label:"Floor admission",description:"Controlled withdrawal, needs continued monitoring/taper",next:"aw-floor"},{label:"Discharge",description:"Resolved, tolerating PO, safe disposition",next:"aw-aud-screen"}],summary:"ICU for DT/refractory/intubated; floor for controlled withdrawal needing taper; discharge if mild and resolved"},{id:"aw-icu-admit",type:"result",module:4,title:"ICU Admission",body:`**ICU management priorities:**
• Continuous monitoring: vitals, SpO2, neurologic status
• Continue treatment pathway (phenobarbital or benzodiazepine)
• Frequent reassessment using RASS (preferred over CIWA-Ar for intubated patients) [2][10]
• Aggressive electrolyte repletion
• [Thiamine](#/drug/thiamine/wernicke) 500 mg IV q8h until alert

**Monitor for complications:**
• Aspiration pneumonia
• Rhabdomyolysis (from prolonged agitation/restraints)
• Cardiac dysrhythmias (correct Mg/K first)
• Hyperthermia (temperature >40°C associated with increased mortality) [2]

**After stabilization:**
• Transfer to floor when RASS 0 to -1 on stable medication regimen
• Continue oral phenobarbital or benzodiazepine taper
• Initiate AUD medication before discharge if appropriate [15]`,recommendation:"ICU with continuous monitoring. Target RASS 0 to -1. Aggressive supportive care. Plan early transition to floor when stable.",confidence:"definitive",citation:[1,2,10,15],treatment:{firstLine:{drug:"Thiamine",dose:"500 mg IV",route:"IV",frequency:"q8h",duration:"Until alert and tolerating PO",notes:"Higher dose for ICU patients with AMS. Continue aggressive supplementation."},monitoring:"Continuous vitals, SpO2, neuro checks. RASS q2-4h (preferred over CIWA-Ar if intubated). Electrolytes daily. Monitor for aspiration, rhabdo, dysrhythmias, hyperthermia."}},{id:"aw-floor",type:"result",module:4,title:"Floor Admission",body:`**Floor management:**
• Transition to oral medications:
  — [Phenobarbital](#/drug/phenobarbital/alcohol withdrawal titration) 130 mg PO/IM PRN for breakthrough symptoms [1][12]
  — OR [Chlordiazepoxide](#/drug/chlordiazepoxide/alcohol withdrawal) 25-50 mg PO q6h with taper
• CIWA-Ar monitoring q4-6h [2]
• Continue thiamine, electrolyte repletion

**Communicate to floor team** [1]:
• Total cumulative phenobarbital dose given
• Avoid benzodiazepines if patient received large phenobarbital load
• Phenobarbital auto-tapers — additional doses may not be needed

**Discharge planning:**
• Screen for AUD and offer medication therapy
• Arrange outpatient follow-up (addiction medicine, primary care)
• Consider social work consult for substance use resources`,recommendation:"Floor admission with oral medication transition. Monitor with CIWA-Ar q4-6h. Communicate total phenobarbital dose to receiving team. Plan AUD medication initiation before discharge.",confidence:"recommended",citation:[1,2,12],treatment:{firstLine:{drug:"Phenobarbital",dose:"130 mg PO/IM",route:"PO or IM",frequency:"PRN for breakthrough symptoms",duration:"As needed during admission (auto-tapers)",notes:"Phenobarbital auto-tapers due to long half-life. Additional doses may not be needed."},alternative:{drug:"Chlordiazepoxide",dose:"25-50 mg PO",route:"PO",frequency:"q6h",duration:"Taper over 3-5 days",notes:"Use if patient did NOT receive phenobarbital loading. Do not combine with large phenobarbital load."},monitoring:"CIWA-Ar q4-6h. Continue thiamine and electrolyte repletion. Communicate total phenobarbital dose to floor team."}},{id:"aw-aud-screen",type:"question",module:4,title:"AUD Medication Screening",body:`[AUD Medication Comparison](#/info/aw-aud-comparison)

**Medication for Alcohol Use Disorder (MAUD)** should be offered to patients with moderate-severe AUD or those who request medical therapy [15][16].

**Benefits of in-hospital initiation:**
• Patients are sober and receptive
• Can manage initial side effects (nausea, diarrhea)
• Associated with reduced ED visits and readmissions [15]
• Combination with psychosocial interventions is ideal

**Contraindications to in-hospital initiation:**
• Patient actively refusing treatment
• Unstable medical condition requiring full focus
• Unable to arrange follow-up`,citation:[15,16,17],options:[{label:"Initiate MAUD",description:"Patient willing, appropriate candidate",next:"aw-aud-select"},{label:"Defer — discharge with referral",description:"Not appropriate now or patient declines",next:"aw-discharge"}],summary:"In-hospital MAUD initiation reduces ED visits and readmissions — patients are sober and receptive"},{id:"aw-aud-select",type:"question",module:4,title:"AUD Medication Selection",body:`[AUD Medication Comparison](#/info/aw-aud-comparison) — detailed selection guide.

**First-line: Naltrexone** [15][16][17]
• NNT 12 (prevent return to heavy drinking)
• Once daily dosing, reduces cravings
• Supports both abstinence and reduced-consumption goals

**Second-line: Acamprosate** [15][16]
• NNT 9-12 (prevent return to any drinking)
• Safe in cirrhosis (not hepatically metabolized)
• Best for abstinence-focused patients

**If one agent fails, stop and try another** — combination therapy has not been shown to be more effective [17].

Optimal duration: at least 6 months [16].`,citation:[15,16,17],options:[{label:"Naltrexone (first-line)",description:"No cirrhosis, no current opioid use, LFTs <5× normal",next:"aw-naltrexone"},{label:"Acamprosate (cirrhosis-safe)",description:"Advanced cirrhosis or LFTs >5× normal, abstinence goal",next:"aw-acamprosate"},{label:"Other options",description:"Gabapentin, topiramate, or disulfiram",next:"aw-aud-other"}],summary:"Naltrexone first-line (NNT 12, once daily); acamprosate if cirrhosis (safe, NNT 9-12); minimum 6 months duration"},{id:"aw-naltrexone",type:"result",module:4,title:"Naltrexone — First-Line AUD Treatment",body:`[Naltrexone](#/drug/naltrexone/alcohol use disorder)

**Dosing:**
• Start 25 mg PO daily × 3-7 days (reduces side effects)
• Maintenance: **50 mg PO daily**
• Take with food to reduce nausea
• For persistent symptoms: may increase to 100 mg daily

**Contraindications:**
• Current opioid use (precipitates withdrawal)
• Need for opioids in near term (stop 48-72h before surgery)
• LFTs >5× normal or Child-Pugh C cirrhosis
• GFR <45 mL/min

**Monitoring:**
• LFTs at baseline, then q6 months [15]
• Monitor for depression/suicidality

**Common side effects (FDA label, alcoholism study):** Nausea (10%), headache (7%), dizziness (4%), nervousness (4%), fatigue (4%), insomnia (3%), somnolence (2%). Usually improve over time.

**Mechanism:** Mu-opioid receptor antagonist — blocks alcohol-related reward signaling. Reduces cravings and heavy drinking.`,recommendation:"Naltrexone 25 mg daily × 3-7 days, then 50 mg daily. Monitor LFTs q6 months. Arrange outpatient follow-up for ongoing management.",confidence:"recommended",citation:[15,16,17],treatment:{firstLine:{drug:"Naltrexone",dose:"25 mg PO daily (start), then 50 mg PO daily (maintenance)",route:"PO",frequency:"Once daily",duration:"Minimum 6 months, continue indefinitely if beneficial",notes:"Take with food to reduce nausea. Start low to minimize GI side effects. May increase to 100 mg daily if needed."},monitoring:"LFTs at baseline, then q6 months. Monitor for depression/suicidality. NNT 12 for preventing return to heavy drinking."}},{id:"aw-acamprosate",type:"result",module:4,title:"Acamprosate — Cirrhosis-Safe Option",body:`[Acamprosate](#/drug/acamprosate/alcohol use disorder)

**Dosing:**
• Start 333 mg PO TID (to minimize GI side effects)
• Maintenance: **666 mg PO TID** (1998 mg/day)
• For weight <60 kg: consider lower starting dose
• Take on empty stomach (food reduces absorption)

**Renal dosing:**
• GFR 30-50 mL/min: 333 mg TID
• GFR <30 mL/min: **Contraindicated**

**Key advantage:** Not metabolized by the liver. No dose adjustment in mild to moderate hepatic impairment (Child-Pugh A-B). Not evaluated in severe impairment (Child-Pugh C)

**Side effects:** Diarrhea (~25%, usually resolves in days), anxiety, fatigue. Very well tolerated overall.

**Monitoring:** No routine labs required. Monitor adherence (TID dosing is challenging).

**Mechanism:** Modulates glutamatergic neurotransmission (NMDA receptors). Best for patients pursuing abstinence strategy.

May help improve sleep architecture and reduce sleep deprivation-induced cravings [17].`,recommendation:"Acamprosate 333 mg TID initially, titrate to 666 mg TID. No hepatic monitoring needed. Best for abstinence goal in patients with liver disease.",confidence:"recommended",citation:[15,16,17],treatment:{firstLine:{drug:"Acamprosate",dose:"333 mg PO TID (start), then 666 mg PO TID (maintenance)",route:"PO",frequency:"TID (three times daily)",duration:"Minimum 6 months, continue indefinitely if beneficial",notes:"Take on empty stomach. Safe in cirrhosis (not hepatically metabolized). GFR 30-50: 333 mg TID. Contraindicated if GFR <30."},monitoring:"No routine labs required. Monitor adherence (TID dosing is challenging). NNT 9-12 for preventing return to drinking."}},{id:"aw-aud-other",type:"result",module:4,title:"Other AUD Medications",body:`[AUD Medication Comparison](#/info/aw-aud-comparison)

[Gabapentin](#/drug/gabapentin/alcohol use disorder) [16][17]:
• Least evidence among AUD medications
• May help with residual withdrawal symptoms and neuropathy
• Risk of misuse/abuse (~1% general population)
• Renally cleared — contraindicated in renal failure
• Avoid with concurrent opioid use

**Topiramate** [16]:
• Increased odds of maintaining abstinence (OR 1.88)
• Requires slow dose titration to minimize side effects
• Side effects: metabolic acidosis, somnolence, paresthesia
• Mostly cleared by the kidneys (about 70% unchanged in urine): use half the usual dose if CrCl is below 70 mL/min/1.73 m²
• Moderate to severe hepatic impairment lowers clearance by about 26%: use with caution (not a labeled contraindication)
• May help comorbid seizure disorder

**Disulfiram** [16][17]:
• Aversion therapy — causes severe reaction with alcohol exposure
• Most toxic agent: hepatotoxicity, disulfiram reactions
• Requires close LFT monitoring (baseline + 2 weeks + monthly)
• Multiple contraindications: cirrhosis, renal dysfunction, seizure disorder, coronary disease, psychosis
• Only effective with supervised administration

**For most patients, naltrexone or acamprosate should be tried first.**`,recommendation:"Third-line options for AUD when naltrexone and acamprosate have failed or are contraindicated. Arrange outpatient follow-up for titration and monitoring.",confidence:"consider",citation:[16,17]},{id:"aw-discharge",type:"result",module:4,title:"Discharge Planning",body:`**Before discharge:**
• Ensure withdrawal symptoms have resolved
• Patient tolerating oral medications
• Electrolytes corrected
• [Thiamine](#/drug/thiamine/wernicke) — transition to PO (100 mg daily)
• If on phenobarbital: auto-taper provides ongoing coverage for days [1]

**Discharge medications:**
• Thiamine 100 mg PO daily × 5 days
• Folate 1 mg PO daily
• Multivitamin daily
• AUD medication if initiated (naltrexone, acamprosate)

**Follow-up:**
• Primary care within 1 week
• Addiction medicine referral
• AA or other peer support programs
• Social work resources (housing, employment, counseling)

**Counsel patient:**
• Risk of future withdrawal episodes increases with each successive episode ("kindling")
• Importance of medication adherence for AUD
• Return precautions: seizure, confusion, hallucinations`,recommendation:"Discharge with thiamine, folate, multivitamin. AUD medication if appropriate. Follow-up within 1 week. Addiction medicine and psychosocial referrals.",confidence:"recommended",citation:[1,2,15],treatment:{firstLine:{drug:"Thiamine",dose:"100 mg PO daily",route:"PO",frequency:"Once daily",duration:"5 days minimum",notes:"Replenish depleted stores. Continue indefinitely if continued alcohol use expected."},alternative:{drug:"Folic Acid",dose:"1 mg PO daily",route:"PO",frequency:"Once daily",duration:"Ongoing",notes:"Addresses folate deficiency common in alcoholism. Also prescribe daily multivitamin."},monitoring:"Follow-up within 1 week. Return precautions: seizure, confusion, hallucinations. Kindling increases risk of future withdrawal episodes."}}],c=a.length,d=["Assessment","Severity","Treatment","Disposition & AUD"],e=[{num:1,text:"Farkas J. Alcohol withdrawal & alcohol use disorder. Internet Book of Critical Care (IBCC). EMCrit. Updated March 2023. https://emcrit.org/ibcc/etoh/"},{num:2,text:"Hoffman RS, Weinhouse GL. Management of moderate and severe alcohol withdrawal syndromes. UpToDate. Updated March 2026."},{num:3,text:"Wolf C, Curry A, Nacht J, Simpson SA. Management of Alcohol Withdrawal in the Emergency Department: Current Perspectives. Open Access Emerg Med. 2020;12:53-65. doi:10.2147/OAEM.S235288"},{num:4,text:"Farrokh S, Roels C, Owusu KA, Nelson SE, Cook AM. Alcohol Withdrawal Syndrome in Neurocritical Care Unit: Assessment and Treatment Challenges. Neurocrit Care. 2021;34(2):593-607. doi:10.1007/s12028-020-01061-8"},{num:5,text:"Maldonado JR, Sher Y, Das S, et al. Prospective Validation Study of the Prediction of Alcohol Withdrawal Severity Scale (PAWSS) in Medically Ill Inpatients. Alcohol Alcohol. 2015;50(5):509-518. doi:10.1093/alcalc/agv043"},{num:6,text:"Rosenson J, Clements C, Simon B, et al. Phenobarbital for acute alcohol withdrawal: a prospective randomized double-blind placebo-controlled study. J Emerg Med. 2013;44(3):592-598. doi:10.1016/j.jemermed.2012.07.056"},{num:7,text:"Tong Y. Seizures caused by pyridoxine (vitamin B6) deficiency in adults: A case report and literature review. Intractable Rare Dis Res. 2014;3(2):52-56. doi:10.5582/irdr.2014.01005"},{num:8,text:"Lee DG, Lee Y, Shin H, Kang K, Park JM, Kim BK, Kwon O, Lee JJ. Seizures Related to Vitamin B6 Deficiency in Adults. J Epilepsy Res. 2015;5(1):23-24. doi:10.14581/jer.15006"},{num:9,text:"Nisavic M, Nejad SH, Isenberg BM, et al. Use of Phenobarbital in Alcohol Withdrawal Management — A Retrospective Comparison Study. Psychosomatics. 2019;60(5):458-467. doi:10.1016/j.psym.2019.02.002"},{num:10,text:"Oks M, Cleven KL, Healy L, et al. The Safety and Utility of Phenobarbital Use for the Treatment of Severe Alcohol Withdrawal Syndrome in the Medical Intensive Care Unit. J Intensive Care Med. 2020;35(9):844-850. doi:10.1177/0885066618783947"},{num:11,text:"Ives TJ, Mooney AJ 3rd, Gwyther RE. Pharmacokinetic dosing of phenobarbital in the treatment of alcohol withdrawal syndrome. South Med J. 1991;84(1):18-21. doi:10.1097/00007611-199101000-00006"},{num:12,text:"Tangmose K, Nielsen MK, Allerup P, Ulrichsen J. Linear correlation between phenobarbital dose and concentration in alcohol withdrawal patients. Dan Med Bull. 2010;57(8):A4141."},{num:13,text:"Moore PW, Donovan JW, Burkhart KK, et al. Safety and efficacy of flumazenil for reversal of iatrogenic benzodiazepine-associated delirium toxicity during treatment of alcohol withdrawal. J Med Toxicol. 2014;10(2):126-132. doi:10.1007/s13181-014-0391-6"},{num:14,text:"Saitz R, Mayo-Smith MF, Roberts MS, et al. Individualized treatment for alcohol withdrawal: A randomized double-blind controlled trial. JAMA. 1994;272(7):519-523. doi:10.1001/jama.1994.03520070039035"},{num:15,text:"Borgundvaag B, Bellolio F, Miles I, et al. Guidelines for Reasonable and Appropriate Care in the Emergency Department (GRACE-4): Alcohol use disorder and cannabinoid hyperemesis syndrome management in the emergency department. Acad Emerg Med. 2024;31(5):425-455. doi:10.1111/acem.14911"},{num:16,text:"Wood E, Bright J, Hsu K, et al. Canadian guideline for the clinical management of high-risk drinking and alcohol use disorder. CMAJ. 2023;195(40):E1364-E1379. doi:10.1503/cmaj.230715"},{num:17,text:"Fairbanks J, Umbreit A, Kolla BP, et al. Evidence-Based Pharmacotherapies for Alcohol Use Disorder: Clinical Pearls. Mayo Clin Proc. 2020;95(9):1964-1977. doi:10.1016/j.mayocp.2020.01.030"}];export{c as ALCOHOL_WITHDRAWAL_NODE_COUNT,a as ALCOHOL_WITHDRAWAL_NODES,d as ALCOHOL_WITHDRAWAL_MODULE_LABELS,b as ALCOHOL_WITHDRAWAL_CRITICAL_ACTIONS,e as ALCOHOL_WITHDRAWAL_CITATIONS};
