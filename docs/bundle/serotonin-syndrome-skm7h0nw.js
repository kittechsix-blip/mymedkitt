import"./shared-5v15kf1h.js";var a=[{id:"ss-start",type:"info",module:1,title:"Serotonin Syndrome",body:`[Serotonin Syndrome Steps Summary](#/info/ss-summary)

**Definition:** Life-threatening condition caused by excessive serotonergic activity in the CNS. [1]

**Classic Triad:** [1][2]
• **Altered mental status** (agitation, confusion, anxiety)
• **Autonomic dysfunction** (hyperthermia, tachycardia, diaphoresis, mydriasis)
• **Neuromuscular excitation** (clonus, hyperreflexia, tremor, rigidity)

**Key Features:**
• Onset typically within **24 hours** (often within 6 hours) of drug change
• Hyperkinetic state with **clonus** (unlike NMS)
• Lower extremity findings more pronounced than upper
• Rapid progression possible → hyperthermia >41°C, rhabdomyolysis, DIC, death`,citation:[1,2],calculatorLinks:[{id:"hunter-criteria",label:"Hunter Criteria"}],next:"ss-drug-history",summary:"Serotonergic excess causing AMS, autonomic dysfunction, neuromuscular excitation — onset within 24h of drug change, clonus is hallmark",skippable:!0},{id:"ss-drug-history",type:"question",module:1,title:"Serotonergic Drug Exposure?",body:`**Has the patient taken a serotonergic drug?**

Hunter Criteria REQUIRE exposure to a serotonergic agent for diagnosis.

[Serotonergic Drug List](#/calculator/ss-drug-list)

**Common triggers:**
• SSRI/SNRI (most common)
• MAOI combinations (most severe)
• Tramadol, fentanyl, meperidine
• MDMA/ecstasy, cocaine, amphetamines
• Linezolid, methylene blue (MAOIs)
• Drug interactions (SSRI + triptan, SSRI + MAOI)`,citation:[1,3],calculatorLinks:[{id:"ss-drug-list",label:"Serotonergic Drug Lookup"}],options:[{label:"Yes — Serotonergic drug taken",description:"Known exposure to serotonergic medication",next:"ss-hunter"},{label:"Uncertain / Unknown ingestion",description:"Possible exposure, need to investigate",next:"ss-investigate-drugs"},{label:"No — No serotonergic exposure",description:"Consider alternative diagnosis",next:"ss-alternative-dx"}],summary:"Determine serotonergic drug exposure — required for Hunter Criteria diagnosis, check SSRIs/SNRIs/MAOIs/tramadol/MDMA/linezolid"},{id:"ss-investigate-drugs",type:"info",module:1,title:"Investigate Drug Exposure",body:`**Obtain Complete Medication History:** [3]

**Prescription medications:**
• Antidepressants (SSRIs, SNRIs, TCAs, MAOIs)
• Psychiatric medications (buspirone, lithium)
• Pain medications (tramadol, fentanyl, meperidine)
• Migraine medications (triptans)
• Antibiotics (linezolid)
• Antiemetics (ondansetron, metoclopramide)

**OTC/Supplements:**
• Dextromethorphan (DXM in cough syrups)
• St. John's Wort
• SAMe, tryptophan

**Recreational drugs:**
• MDMA/ecstasy
• Cocaine, amphetamines
• LSD

**Recent changes:**
• New medication started?
• Dose increased?
• Drug-drug interaction?
• Medication switched without washout?`,citation:[3],calculatorLinks:[{id:"ss-drug-list",label:"Serotonergic Drug Lookup"}],next:"ss-hunter",summary:"Complete medication history including Rx, OTC/supplements, and recreational drugs — check for new starts, dose changes, and interactions",skippable:!0},{id:"ss-hunter",type:"info",module:2,title:"Hunter Serotonin Toxicity Criteria",body:`**Hunter Criteria** — More sensitive (84%) and specific (97%) than Sternbach criteria. [4]

**REQUIRES:**
1. Exposure to serotonergic agent, AND
2. ONE of the following:

**Spontaneous clonus** ✓
**Inducible clonus** + (agitation OR diaphoresis) ✓
**Ocular clonus** + (agitation OR diaphoresis) ✓
**Tremor** + hyperreflexia ✓
**Hypertonia** + temp >38°C + (ocular OR inducible clonus) ✓

**Key exam findings:**
• **Clonus** — rhythmic, involuntary muscle contractions
• **Ocular clonus** — slow roving eye movements, lateral nystagmus
• **Hyperreflexia** — more pronounced in lower extremities
• Check ankle clonus (>3 beats = positive)`,images:[{src:"images/serotonin-syndrome/serotonin-syndrome-triad.jpg",alt:"Clinical diagram showing the triad of serotonin syndrome: altered mental status, autonomic instability, and neuromuscular abnormalities including clonus",caption:"Serotonin syndrome triad — Hunter Criteria require clonus (spontaneous/inducible/ocular) as the key discriminator from NMS. Check ankle clonus >3 beats. (CC BY 4.0)"}],citation:[4],calculatorLinks:[{id:"hunter-criteria",label:"Hunter Criteria Calculator"}],next:"ss-hunter-result",summary:"Hunter Criteria (84% sens, 97% spec) — serotonergic agent + clonus/tremor/hyperreflexia/hypertonia, check ankle clonus >3 beats"},{id:"ss-hunter-result",type:"question",module:2,title:"Hunter Criteria Result",body:`**Does the patient meet Hunter Criteria?**

Serotonergic agent exposure + ONE of:
• Spontaneous clonus
• Inducible clonus + agitation/diaphoresis
• Ocular clonus + agitation/diaphoresis
• Tremor + hyperreflexia
• Hypertonia + temp >38°C + ocular/inducible clonus`,citation:[4],calculatorLinks:[{id:"hunter-criteria",label:"Hunter Criteria"}],options:[{label:"Hunter Criteria POSITIVE",description:"Meets criteria — diagnose serotonin syndrome",next:"ss-severity",urgency:"urgent"},{label:"Hunter Criteria NEGATIVE",description:"Does not meet criteria — consider alternatives",next:"ss-ddx"},{label:"Equivocal / Borderline",description:"Unclear findings — differentiate from mimics",next:"ss-ddx"}],summary:"Assess if patient meets Hunter Criteria — serotonergic exposure + one clinical finding cluster"},{id:"ss-ddx",type:"info",module:3,title:"Differential Diagnosis",body:`**Consider these mimics:** [2][5]

• **Neuroleptic Malignant Syndrome (NMS)**
• **Anticholinergic toxicity**
• **[Malignant hyperthermia](#/tree/malignant-hyperthermia)**
• **Sympathomimetic toxicity**
• **Meningitis/encephalitis**
• **Sepsis**
• **Thyroid storm**
• **Heat stroke**

[SS vs NMS Differentiator](#/calculator/ss-vs-nms)

**Key differentiating features:**
• Onset timing (SS rapid, NMS slow)
• Muscle tone (SS hyperkinetic/clonus, NMS rigid/bradyreflexic)
• Drug class (serotonergic vs dopamine antagonist)
• Pupils (SS dilated, NMS normal)`,citation:[2,5],calculatorLinks:[{id:"ss-vs-nms",label:"SS vs NMS Differentiator"}],next:"ss-vs-nms-q",summary:"Differentiate SS from NMS, anticholinergic toxicity, malignant hyperthermia, sympathomimetics, sepsis, thyroid storm",skippable:!0},{id:"ss-vs-nms-q",type:"question",module:3,title:"SS vs NMS Differentiation",body:`**Key differentiating features:** [5][6]

| Feature | Serotonin Syndrome | NMS |
|---------|-------------------|-----|
| **Onset** | Hours (within 24h) | Days to weeks |
| **Drug** | Serotonergic | Dopamine antagonist |
| **Muscle** | Hyperkinetic, clonus | "Lead-pipe" rigidity |
| **Reflexes** | Hyperreflexia | Bradyreflexia |
| **Pupils** | Dilated (mydriasis) | Normal |
| **Bowel sounds** | Hyperactive | Normal/decreased |
| **CK elevation** | Mild-moderate | Very high (>1000) |
| **Resolution** | 24-72 hours | Days to weeks |`,citation:[5,6],calculatorLinks:[{id:"ss-vs-nms",label:"SS vs NMS Differentiator"}],options:[{label:"Serotonin Syndrome likely",description:"Hyperkinetic, clonus, rapid onset, serotonergic drug",next:"ss-severity"},{label:"NMS likely",description:"Rigidity, bradyreflexia, slow onset, antipsychotic",next:"ss-nms-referral"},{label:"Other diagnosis likely",description:"Anticholinergic, sepsis, heat stroke, etc.",next:"ss-alternative-dx"}],summary:"Compare SS vs NMS features — onset speed, drug class, muscle tone (hyperkinetic vs rigid), reflexes, pupils, CK level"},{id:"ss-nms-referral",type:"result",module:3,title:"NMS — Different Management",body:`**Neuroleptic Malignant Syndrome requires different treatment:** [6]

**Immediate:**
• Stop offending antipsychotic
• Aggressive cooling
• IV fluids
• Benzodiazepines for rigidity

**Specific therapy:**
• **Dantrolene** — muscle relaxant, first-line
• [Bromocriptine](#/drug/bromocriptine/NMS) — dopamine agonist (contraindicated in SS!)

**Duration:**
• Resolution takes days to weeks
• 2-week washout before restarting antipsychotics

**ICU admission** for all but mildest cases`,recommendation:"Consult toxicology and psychiatry. ICU admission for moderate-severe NMS.",citation:[6]},{id:"ss-alternative-dx",type:"result",module:3,title:"Alternative Diagnosis",body:`**Serotonin syndrome unlikely** — consider: [1][5][7]

• **Anticholinergic toxicity:** Dry, hot, flushed, urinary retention, absent bowel sounds
• **Sympathomimetic:** Cocaine, amphetamines — similar but no clonus
• **Sepsis:** Fever, altered mental status — check source
• **Meningitis/Encephalitis:** Meningismus, CSF analysis
• **Thyroid storm:** History of hyperthyroidism, check TSH
• **Heat stroke:** Environmental exposure, dry skin
• **Malignant hyperthermia:** Anesthesia exposure, extreme rigidity

**Workup:**
• CBC, BMP, LFTs, CK, lactate
• TSH, cortisol
• Urinalysis, blood cultures
• CT head if altered mental status
• LP if meningitis concern`,recommendation:"Continue workup for alternative etiology.",citation:[1,5,7]},{id:"ss-severity",type:"question",module:4,title:"Severity Assessment",body:`**Classify severity to guide management:** [1][7]

**Mild:**
• Mild tremor, hyperreflexia
• Tachycardia, diaphoresis
• Alert and cooperative
• Temp <38.5°C

**Moderate:**
• Significant agitation, confusion
• Hypertension, tachycardia >120
• Temp 38.5-40°C
• Ocular clonus, inducible clonus
• Hyperactive bowel sounds, diarrhea

**Severe:**
• Temp >40°C
• Muscle rigidity
• Seizures
• Rhabdomyolysis (CK >1000)
• Cardiovascular instability
• Obtunded/comatose`,citation:[1,7],options:[{label:"Mild",description:"Tremor, hyperreflexia, mild tachycardia, alert",next:"ss-mild-tx"},{label:"Moderate",description:"Agitation, confusion, temp 38.5-40°C, clonus",next:"ss-moderate-tx",urgency:"urgent"},{label:"Severe",description:"Temp >40°C, rigidity, seizures, rhabdo, unstable",next:"ss-severe-tx",urgency:"critical"}],summary:"Classify severity: mild (tremor, alert), moderate (agitation, temp 38.5-40), severe (temp >40, rigidity, seizures, rhabdo)"},{id:"ss-mild-tx",type:"info",module:4,title:"Mild SS — Treatment",body:`**Mild Serotonin Syndrome Management:** [1][7]

**1. STOP offending agent(s)**
• Identify and discontinue ALL serotonergic drugs
• Review medication list thoroughly

**2. Supportive care:**
• IV fluids
• Cardiac monitoring
• Observation for 6-12 hours

**3. Symptom management:**
• **Benzodiazepines** for agitation/tremor
  - Lorazepam 1-2 mg IV or
  - Diazepam 5-10 mg IV

**4. Cyproheptadine (optional for mild):**
• Generally not needed for mild cases
• Consider if symptoms persist

**Resolution:**
• Most mild cases resolve within **24-72 hours**
• Half-life of offending drug determines duration`,citation:[1,7],next:"ss-dispo-mild",summary:"Stop serotonergic agents, benzos for agitation/tremor, IV fluids, observe 6-12h — most resolve in 24-72h",skippable:!0},{id:"ss-moderate-tx",type:"info",module:4,title:"Moderate SS — Treatment",body:`**Moderate Serotonin Syndrome Management:** [1][7][8]

**1. STOP all serotonergic agents**

**2. Supportive care:**
• IV fluids (aggressive hydration)
• Continuous cardiac monitoring
• Cooling measures if temp >38.5°C

**3. Sedation:**
• **Benzodiazepines** — first-line for agitation
  - Lorazepam 2-4 mg IV q15-30min PRN
  - Diazepam 5-10 mg IV q15min PRN
• May require large doses
• Also reduces muscle activity → decreases thermogenesis

**4. Cyproheptadine:**
• **Loading:** 12 mg PO/NG once
• **Maintenance:** 2 mg PO q2h until response
• **Max:** 32 mg/24 hours
• Continue 4-8 mg q6h for 24-48 hours after symptoms resolve
• Only available PO — can crush for NG tube

**5. Avoid:**
• Physical restraints (worsen hyperthermia)
• Antipyretics (ineffective — hyperthermia is muscular)`,citation:[1,7,8],calculatorLinks:[{id:"cyproheptadine-dose",label:"Cyproheptadine Dosing"}],next:"ss-dispo-moderate",summary:"Stop agents, high-dose benzos, cyproheptadine 12mg load then 2mg q2h (max 32mg/day), cooling — avoid restraints and antipyretics",safetyLevel:"warning"},{id:"ss-severe-tx",type:"info",module:4,title:"Severe SS — Treatment",body:`**SEVERE Serotonin Syndrome — Life-Threatening Emergency** [1][7][8]

**1. ABC — Secure airway if needed**
• Consider early intubation if severely agitated/rigid
• Avoid succinylcholine (hyperkalemia risk with rhabdo)
• Use rocuronium or vecuronium

**2. Aggressive cooling:**
• Target temp <38.5°C
• Ice packs, cooling blankets, mist/fan
• Consider ice water immersion if >41°C
• Paralysis may be needed for intractable hyperthermia

**3. High-dose benzodiazepines:**
• Lorazepam 4 mg IV, repeat q5-10min
• No ceiling dose for severe agitation
• Paralysis if benzos inadequate

**4. Cyproheptadine:**
• 12 mg loading via NG tube
• 2 mg q2h until improvement
• Less effective in severe cases

**5. Treat complications:**
• Rhabdomyolysis → aggressive fluids, monitor CK/renal
• Seizures → benzodiazepines
• DIC → supportive
• Arrhythmias → avoid antiarrhythmics if possible`,citation:[1,7,8],calculatorLinks:[{id:"cyproheptadine-dose",label:"Cyproheptadine Dosing"}],next:"ss-dispo-severe",summary:"Secure airway (avoid succinylcholine), aggressive cooling, high-dose benzos, paralysis if needed, cyproheptadine via NG",safetyLevel:"critical"},{id:"ss-dispo-mild",type:"info",module:5,title:"Disposition — Mild SS",body:`**Discharge Considerations:** [7]

**May discharge if:**
• Symptoms resolving after 6-12 hour observation
• Vital signs stable and normalizing
• Able to tolerate PO
• No ongoing exposure risk
• Reliable follow-up

**Before discharge:**
• Confirm offending agent discontinued
• Educate on drug interactions
• Provide return precautions
• Psychiatry follow-up if on psychotropic medications

**Return precautions:**
• Fever >38.5°C
• Worsening confusion or agitation
• Muscle stiffness or tremor
• Rapid heart rate

**Consider admission if:**
• Symptoms not improving
• Unable to discontinue serotonergic medication safely
• Psychiatric risk (intentional overdose)`,citation:[7],next:"ss-complete",summary:"Discharge if resolving after 6-12h observation, stable vitals, tolerating PO — educate on drug interactions, psych follow-up"},{id:"ss-dispo-moderate",type:"info",module:5,title:"Disposition — Moderate SS",body:`**Admission Required:** [7]

**Floor vs Telemetry:**
• Telemetry bed preferred
• Continuous cardiac monitoring
• Frequent neuro checks

**Monitoring:**
• Vital signs q2-4h
• Neuro exam q4h (clonus, reflexes, mental status)
• Temperature trending
• CK levels if concern for rhabdomyolysis

**Treatment continuation:**
• Continue benzodiazepines PRN
• Continue cyproheptadine q6h for 24-48h
• IV fluids until PO tolerant

**Consults:**
• Toxicology
• Psychiatry (medication management)

**Resolution:**
• Most cases resolve within 24-72 hours
• MAOIs may take longer (up to 1 week)`,citation:[7],next:"ss-complete",summary:"Telemetry admission, continue benzos and cyproheptadine q6h for 24-48h, tox and psych consults — MAOIs may take up to 1 week"},{id:"ss-dispo-severe",type:"info",module:5,title:"Disposition — Severe SS",body:`**ICU Admission Required:** [7][8]

**ICU level care for:**
• Temp >40°C
• Intubation needed
• Paralysis required for hyperthermia control
• Hemodynamic instability
• Rhabdomyolysis with renal failure
• Seizures
• DIC

**ICU monitoring:**
• Continuous vital signs
• Core temperature
• Urine output
• Serial CK, renal function, coags
• Lactate trending

**Prolonged recovery:**
• Severe cases may take days to weeks
• MAOI-related SS has longest duration
• Watch for complications during recovery

**Mortality:**
• Untreated severe SS can be fatal
• Most deaths from hyperthermia complications
• Early recognition and treatment improves outcomes`,citation:[7,8],next:"ss-complete",summary:"ICU for temp >40, intubation, paralysis, hemodynamic instability, rhabdo with renal failure, DIC — MAOI cases longest duration"},{id:"ss-complete",type:"result",module:5,title:"Serotonin Syndrome — Complete",body:`**Summary:** [1][2][4][7][8]

**Diagnosis:**
• Hunter Criteria = serotonergic drug + clinical findings
• Clonus is the hallmark finding
• Distinguish from NMS (rigidity, slow onset, antipsychotics)

**Treatment:**
• STOP serotonergic agents
• Benzodiazepines for agitation
• Cyproheptadine 12 mg load → 2 mg q2h (max 32 mg/day)
• Aggressive cooling for hyperthermia
• Supportive care

**Prognosis:**
• Most cases resolve in 24-72 hours
• Excellent outcomes with early recognition
• Severe cases can be fatal if untreated

**Key Resources:**
• [Hunter Criteria](#/calculator/hunter-criteria)
• [SS vs NMS Differentiator](#/calculator/ss-vs-nms)
• [Serotonergic Drug List](#/calculator/ss-drug-list)
• [Cyproheptadine Dosing](#/calculator/cyproheptadine-dose)`,recommendation:"Management pathway complete. Ensure psychiatry follow-up for medication reconciliation.",citation:[1,2,4,7,8]}],b=["Recognition","Hunter Criteria","Differentiation","Treatment","Disposition"],c=[{text:"Stop all serotonergic agents immediately (SSRIs, SNRIs, MAOIs, tramadol, linezolid, etc)",nodeId:"ss-mild-tx"},{text:"Benzodiazepines first-line for agitation: lorazepam 2-4 mg IV q15-30min PRN (or diazepam 5-10 mg IV q15min); reduces muscle activity and thermogenesis",nodeId:"ss-moderate-tx"},{text:"Cyproheptadine 12 mg PO initial, then 2 mg q2h (max 32 mg/day) for moderate-severe cases",nodeId:"ss-moderate-tx"},{text:"Aggressive cooling for hyperthermia >41°C (evaporative + cold IV fluids)",nodeId:"ss-severe-tx"},{text:"Intubate with paralysis (rocuronium/vecuronium) if severe rigidity or temp >41°C",nodeId:"ss-severe-tx"},{text:"Avoid antipyretics (ineffective), avoid succinylcholine (rhabdo risk with rigidity)",nodeId:"ss-severe-tx"},{text:"Hunter criteria: serotonergic agent + ONE of - spontaneous clonus; inducible clonus + agitation/diaphoresis; ocular clonus + agitation/diaphoresis; tremor + hyperreflexia; or hypertonia + temp >38°C + ocular/inducible clonus",nodeId:"ss-hunter"}],d=[{num:1,text:"Boyer EW, Shannon M. The Serotonin Syndrome. N Engl J Med. 2005;352(11):1112-1120."},{num:2,text:"Ables AZ, Nagubilli R. Prevention, recognition, and management of serotonin syndrome. Am Fam Physician. 2010;81(9):1139-1142."},{num:3,text:"Volpi-Abadie J, Kaye AM, Kaye AD. Serotonin syndrome. Ochsner J. 2013;13(4):533-540."},{num:4,text:"Dunkley EJ, Isbister GK, Sibbritt D, et al. The Hunter Serotonin Toxicity Criteria: simple and accurate diagnostic decision rules for serotonin toxicity. QJM. 2003;96(9):635-642."},{num:5,text:"Perry PJ, Wilborn CA. Serotonin syndrome vs neuroleptic malignant syndrome: a contrast of causes, diagnoses, and management. Ann Clin Psychiatry. 2012;24(2):155-162."},{num:6,text:"Berman BD. Neuroleptic malignant syndrome: a review for neurohospitalists. Neurohospitalist. 2011;1(1):41-47."},{num:7,text:"Buckley NA, Dawson AH, Isbister GK. Serotonin syndrome. BMJ. 2014;348:g1626."},{num:8,text:"Graudins A, Stearman A, Chan B. Treatment of the serotonin syndrome with cyproheptadine. J Emerg Med. 1998;16(4):615-619."}];export{a as SEROTONIN_SYNDROME_NODES,b as SEROTONIN_SYNDROME_MODULE_LABELS,c as SEROTONIN_SYNDROME_CRITICAL_ACTIONS,d as SEROTONIN_SYNDROME_CITATIONS};
