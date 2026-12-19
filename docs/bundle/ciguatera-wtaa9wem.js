import"./shared-qbsgwmgy.js";var a=["Recognition & Diagnosis","Severity Assessment","ED Treatment","Disposition & Chronic Care"],b=[{num:1,text:"Friedman MA, et al. An Updated Review of Ciguatera Fish Poisoning: Clinical, Epidemiological, Environmental, and Public Health Management. Mar Drugs. 2017;15(3):72."},{num:2,text:"Isbister GK, Kiernan MC. Neurotoxic marine poisoning. Lancet Neurol. 2005;4(4):219-228."},{num:3,text:"Schnorf H, et al. Ciguatera fish poisoning: a double-blind randomized trial of mannitol therapy. Neurology. 2002;58(6):873-880."},{num:4,text:"CDC Yellow Book 2024. Food Poisoning from Marine Toxins."},{num:5,text:"Palafox NA, et al. Successful treatment of ciguatera fish poisoning with intravenous mannitol. JAMA. 1988;259(18):2740-2742."},{num:6,text:"Pearn J. Neurology of ciguatera. J Neurol Neurosurg Psychiatry. 2001;70(1):4-8."},{num:7,text:"Mullins ME, Hoffman RS. Is mannitol the treatment of choice for patients with ciguatera fish poisoning? Clin Toxicol. 2017;55(9):947-955."},{num:8,text:"Bagnis R, et al. Origins, epidemiology, clinical features and treatment of ciguatera fish poisoning. Toxicon. 1979;17(5):575-588."}],c=[{text:"Confirm reef fish ingestion within 72 hours",nodeId:"cig-history"},{text:"Screen for pathognomonic hot-cold reversal",nodeId:"cig-symptoms"},{text:"Mannitol 1 g/kg IV over 45 min for severe symptoms",nodeId:"cig-mannitol-protocol"},{text:"Admit for cardiovascular monitoring if bradycardia/hypotension",nodeId:"cig-cardiac-assess"},{text:"Avoid ciguatoxic fish for 6 months after poisoning",nodeId:"cig-discharge"}],d=[{id:"cig-start",type:"info",module:1,title:"Ciguatera Fish Poisoning",body:`Ciguatera is the most common nonbacterial seafood poisoning worldwide, affecting 50,000-500,000 people annually. Caused by ciguatoxin from dinoflagellates that bioaccumulate in reef fish.

KEY FEATURES
• GI symptoms (early) + neurological symptoms (characteristic)
• Pathognomonic: HOT-COLD REVERSAL (cold feels burning, hot feels cold)
• Cardiovascular instability in 20-40%
• No rapid lab test — clinical diagnosis

TOXIN CHARACTERISTICS
• Heat-stable: cooking does not destroy it
• Lipid-soluble: concentrates in fish tissue
• No taste, smell, or visual indicators
• Larger fish (>5-6 lbs) accumulate more toxin

GEOGRAPHIC RISK
• Caribbean, Pacific Islands, Hawaii, Florida Keys
• Expanding range due to warming oceans
• Can occur anywhere contaminated fish is shipped`,citation:[1,4],next:"cig-history",summary:"Most common nonbacterial seafood poisoning — heat-stable toxin, no rapid test, clinical diagnosis"},{id:"cig-history",type:"question",module:1,title:"Exposure History",body:"Confirm fish consumption and timeline. Symptoms typically begin 15 minutes to 6 hours after ingestion, but can be delayed up to 72 hours.",options:[{label:"Reef fish within 6 hours",description:"Barracuda, grouper, snapper, sea bass, amberjack",next:"cig-symptoms"},{label:"Reef fish 6-72 hours ago",description:"Delayed presentation still consistent",next:"cig-symptoms"},{label:"Unknown fish type",description:"Restaurant meal, travel, cannot identify species",next:"cig-unknown-fish"},{label:"No recent fish consumption",description:"Consider other diagnoses",next:"cig-differential"}],summary:"Confirm reef fish consumption within 72 hours — barracuda, grouper, snapper highest risk"},{id:"cig-unknown-fish",type:"info",module:1,title:"High-Risk Fish Species",body:`If fish species unknown, assess risk based on geographic source and preparation.

HIGHEST RISK (Avoid entirely)
• Barracuda — most common culprit
• Moray eel
• Amberjack

HIGH RISK
• Grouper, Red snapper, Sea bass
• Sturgeon, Parrotfish, Surgeonfish
• Kingfish, Jack, Hogfish

RISK FACTORS
• Fish >5-6 lbs (larger = more toxin)
• Fish head, liver, roe, intestines (highest concentration)
• Reef-caught vs. open ocean
• Tropical/subtropical source

LOW RISK
• Pelagic fish (tuna, mahi-mahi, salmon)
• Shellfish (different toxins)

If recent tropical reef fish consumption with compatible symptoms, treat as presumptive ciguatera.`,citation:[1,4,8],next:"cig-symptoms",summary:"Highest risk: barracuda, moray eel, amberjack — fish >5-6 lbs accumulate more toxin"},{id:"cig-differential",type:"info",module:1,title:"Differential Diagnosis",body:`Without fish exposure history, consider alternative diagnoses.

OTHER MARINE TOXINS
• Scombroid: histamine-like (flushing, urticaria, rapid onset)
• Shellfish poisoning: paralytic, amnestic, neurotoxic
• Tetrodotoxin: pufferfish (rapid paralysis)

INFECTIOUS
• Vibrio, Salmonella, Campylobacter
• Norovirus (outbreak pattern)

NEUROLOGICAL
• Guillain-Barré (ascending weakness)
• Multiple sclerosis (chronic cases)
• Botulism (descending paralysis)

OTHER
• Organophosphate poisoning
• Anxiety/panic disorder (chronic phase)

Key differentiator: HOT-COLD REVERSAL is essentially pathognomonic for ciguatera.`,citation:[2,6],next:"cig-symptoms",summary:"Hot-cold reversal is essentially pathognomonic — distinguishes from scombroid, shellfish, GBS",skippable:!0},{id:"cig-symptoms",type:"question",module:1,title:"Symptom Pattern",body:"Which symptom complex predominates? GI symptoms typically appear first (1-2 hours), neurological symptoms follow (6-24 hours), cardiovascular can occur early or late.",options:[{label:"GI only (early presentation)",description:"Nausea, vomiting, diarrhea within 1-6 hours",next:"cig-gi-only"},{label:"GI + Neurological",description:"Paresthesias, weakness, or hot-cold reversal",next:"cig-neuro-assess"},{label:"GI + Cardiovascular",description:"Bradycardia, hypotension, or chest pain",next:"cig-cardiac-assess",urgency:"urgent"},{label:"All three systems",description:"GI + neuro + cardiovascular symptoms",next:"cig-severe",urgency:"critical"}],summary:"GI symptoms first (1-2h), neurological follow (6-24h), cardiovascular in 20-40%"},{id:"cig-gi-only",type:"info",module:2,title:"GI-Predominant Ciguatera",body:`Early presentation with primarily GI symptoms. Neurological symptoms often develop over the next 12-24 hours.

TYPICAL GI SYMPTOMS
• Nausea and vomiting (onset 1-2 hours)
• Watery diarrhea (can be profuse)
• Abdominal cramping
• Duration: 1-4 days typically

MANAGEMENT
• IV fluids for dehydration
• Antiemetics (ondansetron 4-8 mg IV/PO)
• Monitor for neurological symptom development

IMPORTANT: Ask specifically about:
• Tingling around lips/tongue
• Temperature perception changes
• Weakness or fatigue

These suggest evolving neurological involvement.`,citation:[1,8],next:"cig-treatment",summary:"Early GI presentation — IV fluids, antiemetics, monitor for neurological symptom development"},{id:"cig-neuro-assess",type:"question",module:2,title:"Neurological Severity",body:`Neurological symptoms are the hallmark of ciguatera and can persist for weeks to months.

ASK SPECIFICALLY about hot-cold reversal — patients may not volunteer this symptom.`,options:[{label:"Mild: Paresthesias only",description:"Tingling lips, fingers, toes; no motor deficit",next:"cig-neuro-mild"},{label:"Moderate: Multiple neuro symptoms",description:"Hot-cold reversal, myalgias, arthralgias, fatigue",next:"cig-neuro-moderate"},{label:"Severe: Motor/CNS involvement",description:"Ataxia, weakness, altered mental status, seizures",next:"cig-neuro-severe",urgency:"critical"}],summary:"Ask specifically about hot-cold reversal — patients may not volunteer this pathognomonic symptom"},{id:"cig-neuro-mild",type:"info",module:2,title:"Mild Neurological Symptoms",body:`Mild sensory symptoms without motor involvement.

TYPICAL SYMPTOMS
• Perioral paresthesias (tingling lips/tongue)
• Distal extremity paresthesias
• Mild headache
• Metallic taste

EXPECTED COURSE
• May worsen over first 24-48 hours
• Usually resolves within 1-2 weeks
• Some patients develop chronic symptoms

TREATMENT
• Supportive care
• Consider amitriptyline 25 mg PO daily for neuropathic symptoms
• NSAIDs for myalgias/headache

MONITOR FOR PROGRESSION
• Hot-cold reversal development
• Motor weakness
• Cardiac symptoms`,citation:[2,6],next:"cig-treatment",summary:"Mild sensory only: perioral tingling, distal paresthesias — usually resolves in 1-2 weeks"},{id:"cig-neuro-moderate",type:"info",module:2,title:"Moderate Neurological Symptoms",body:`Classic ciguatera presentation with hot-cold reversal and sensory symptoms.

PATHOGNOMONIC: HOT-COLD REVERSAL
• Cold objects feel burning hot
• Hot objects feel cold
• Present in ~80% if specifically asked
• May persist for months

OTHER SYMPTOMS
• Diffuse paresthesias
• Myalgias, arthralgias
• Severe fatigue
• Pruritus (itching)
• Cold allodynia (burning pain on cold contact)

TREATMENT
• Consider IV mannitol if within 72 hours
• Amitriptyline 25-50 mg daily
• Gabapentin 300-400 mg TID for neuropathic pain
• Antihistamines for pruritus

These patients often have prolonged recovery (weeks to months).`,citation:[2,5,6],next:"cig-mannitol",summary:"Hot-cold reversal in ~80% — consider IV mannitol within 72h, amitriptyline for neuropathy"},{id:"cig-neuro-severe",type:"result",module:2,title:"Severe Neurological Symptoms",body:"Motor or CNS involvement indicates severe poisoning.",recommendation:`ADMIT TO ICU/MONITORED BED

SEVERE NEUROLOGICAL FEATURES
• Ataxia or incoordination
• Motor weakness (may mimic GBS)
• Altered mental status
• Seizures (rare but reported)
• Respiratory compromise

IMMEDIATE MANAGEMENT
• Continuous cardiac monitoring
• Frequent neuro checks
• Consider IV mannitol 1 g/kg over 30-45 min
• Airway assessment — intubation if respiratory muscle weakness

WORKUP
• ECG (assess for bradycardia, QT prolongation)
• Basic metabolic panel
• Consider LP if meningitis in differential
• MRI brain if symptoms atypical

NEUROLOGY CONSULTATION if motor weakness or altered mental status.`,confidence:"definitive",citation:[2,6],summary:"Ataxia, weakness, or AMS = ICU admission — airway assessment, continuous cardiac monitoring"},{id:"cig-cardiac-assess",type:"question",module:2,title:"Cardiovascular Assessment",body:"Cardiovascular toxicity occurs in 20-40% of cases. Bradycardia is most common; hypotension can be severe.",options:[{label:"Bradycardia (HR <50)",description:"Symptomatic or asymptomatic slow heart rate",next:"cig-bradycardia",urgency:"urgent"},{label:"Hypotension (SBP <90)",description:"With or without symptoms",next:"cig-hypotension",urgency:"urgent"},{label:"Both bradycardia and hypotension",description:"Combined hemodynamic instability",next:"cig-severe",urgency:"critical"},{label:"Chest pain or palpitations",description:"Cardiac symptoms without vital sign changes",next:"cig-chest-pain"}],summary:"Cardiovascular toxicity in 20-40% — bradycardia most common, usually responds to atropine"},{id:"cig-bradycardia",type:"info",module:2,title:"Ciguatera Bradycardia",body:`Bradycardia is the most common cardiovascular manifestation (67% of cardiac cases). Usually responds to atropine.

MECHANISM
• Ciguatoxin opens sodium channels
• Vagal stimulation predominates
• Direct cardiac ion channel effects

MANAGEMENT

ASYMPTOMATIC (HR 40-50)
• Monitor on telemetry
• IV access
• Observe for progression

SYMPTOMATIC (HR <40 or symptoms)
• Atropine 0.5-1 mg IV push
• May repeat q3-5 min to max 3 mg
• Transcutaneous pacing if refractory

AVOID
• Beta-blockers
• Calcium channel blockers
• These worsen bradycardia

Most bradycardia resolves within 2-5 days.`,citation:[1,8],next:"cig-treatment",summary:"Atropine 0.5-1 mg IV for symptomatic bradycardia — AVOID beta-blockers and CCBs",skippable:!0,safetyLevel:"warning"},{id:"cig-hypotension",type:"info",module:2,title:"Ciguatera Hypotension",body:`Hypotension occurs in up to 75% of patients with cardiovascular involvement. Usually responds to fluids.

MANAGEMENT

FIRST-LINE: IV Fluids
• NS or LR 20 mL/kg bolus over 30 min
• Repeat as needed
• Monitor urine output

REFRACTORY HYPOTENSION
• Norepinephrine if persistent shock
• Consider concurrent bradycardia (treat with atropine)
• Rule out other causes (sepsis, bleeding)

MONITORING
• Continuous cardiac monitoring
• Serial BPs q15 min until stable
• Strict I/Os

Most hypotension resolves within 2-5 days with supportive care.`,citation:[1],next:"cig-treatment",summary:"NS/LR 20 mL/kg bolus first — NE only if persistent shock after fluids"},{id:"cig-chest-pain",type:"info",module:2,title:"Cardiac Symptoms Without Instability",body:`Chest pain, palpitations, and dyspnea can occur without hemodynamic compromise.

WORKUP
• 12-lead ECG (assess rhythm, QT interval)
• Troponin (ciguatoxin can cause myocardial injury)
• Continuous monitoring

ECG FINDINGS TO WATCH
• Sinus bradycardia (most common)
• AV blocks (rare)
• QT prolongation
• T-wave inversions

MANAGEMENT
• Observation with telemetry
• Treat symptoms supportively
• Consider admission if ECG abnormal or troponin elevated

Most cardiac symptoms resolve within 2-5 days.`,citation:[1],next:"cig-treatment",summary:"ECG and troponin — ciguatoxin can cause direct myocardial injury and QT prolongation"},{id:"cig-severe",type:"result",module:2,title:"Severe Ciguatera Poisoning",body:"Multi-system involvement requires ICU-level care.",recommendation:`ADMIT TO ICU

IMMEDIATE INTERVENTIONS
• Continuous cardiac monitoring
• Large-bore IV access
• Airway assessment

FOR BRADYCARDIA
• Atropine 0.5-1 mg IV, repeat q3-5 min to max 3 mg
• Transcutaneous pacing if refractory

FOR HYPOTENSION
• NS/LR 20 mL/kg bolus
• Norepinephrine if persistent shock

CONSIDER IV MANNITOL
• 1 g/kg over 30-45 minutes
• If within 72 hours of ingestion
• Monitor renal function and osmolality

NEURO MONITORING
• Frequent neuro checks
• Seizure precautions
• Respiratory status (may need intubation)

Mortality is <1% but severe cases can progress rapidly in first 24 hours.`,confidence:"definitive",citation:[1,5,7],summary:"Multi-system: ICU for continuous monitoring — atropine for bradycardia, fluids for hypotension, consider mannitol"},{id:"cig-treatment",type:"info",module:3,title:"ED Treatment Overview",body:`Treatment is primarily supportive. No antidote exists.

ALL PATIENTS
• IV access and fluids for dehydration
• Antiemetics: ondansetron 4-8 mg IV/PO q4-6h
• Cardiac monitoring if any cardiovascular symptoms

GI DECONTAMINATION
• Activated charcoal: consider if within 3-4 hours (limited evidence)
• AVOID ipecac and lavage

PAIN/NEUROPATHY
• Acetaminophen, NSAIDs for myalgias/headache
• Amitriptyline 25-50 mg PO daily for neuropathic symptoms
• Gabapentin 300-400 mg TID if severe paresthesias

PRURITUS
• Diphenhydramine 25-50 mg IV/PO q4-6h
• Cool compresses for dysesthesias

AVOID
• Opiates (worsen GI and neuro symptoms)
• Barbiturates
• Beta-blockers, calcium channel blockers`,citation:[1,4,7],next:"cig-mannitol",summary:"No antidote exists — supportive care with IV fluids, antiemetics, cardiac monitoring",skippable:!0},{id:"cig-mannitol",type:"question",module:3,title:"IV Mannitol Consideration",body:`IV mannitol has been used for neurological symptoms, though evidence is mixed. One RCT showed no benefit over saline, but case series report improvement.

Best evidence is within 72 hours of ingestion.`,options:[{label:"Give mannitol",description:"Moderate-severe neuro symptoms, within 72 hours",next:"cig-mannitol-protocol"},{label:"Do not give mannitol",description:"Mild symptoms, >72 hours, or contraindicated",next:"cig-dispo"}],summary:"Mannitol evidence is mixed — best within 72h, monitor osmolality and renal function closely"},{id:"cig-mannitol-protocol",type:"info",module:3,title:"Mannitol Protocol",body:`IV mannitol may reduce neurological symptoms if given early.

DOSING
• 25% mannitol 1.0 g/kg IV over 30-45 minutes
• May repeat in 3-4 hours if partial response
• Maximum 2 doses in 24 hours

MONITORING (REQUIRED)
• Strict intake/output
• Serum osmolality (keep <320 mOsm/kg)
• Electrolytes q4-6 hours
• Renal function

CONTRAINDICATIONS
• Oliguric or anuric renal failure
• Severe dehydration (correct first)
• Pulmonary edema or CHF
• Active intracranial hemorrhage

FLUID REPLACEMENT
• Replace urine output with isotonic crystalloid
• Mannitol causes significant diuresis

Evidence: Palafox 1988 case series showed benefit; Schnorf 2002 RCT showed no difference vs saline. Still considered reasonable if given early.`,citation:[3,5,7],next:"cig-dispo",summary:"Mannitol 1 g/kg IV over 30-45 min — max 2 doses in 24h, keep osmolality <320, replace UOP"},{id:"cig-dispo",type:"question",module:4,title:"Disposition Decision",body:"Assess for admission criteria.",options:[{label:"Discharge criteria met",description:"Stable vitals, mild symptoms, able to tolerate PO, safe environment",next:"cig-discharge"},{label:"Observation needed",description:"Moderate symptoms, need IV hydration, mannitol given",next:"cig-observe"},{label:"Admission required",description:"Hemodynamic instability, severe neuro symptoms, respiratory concerns",next:"cig-admit"},{label:"Persistent symptoms >2 weeks",description:"Chronic ciguatera syndrome — fatigue, paresthesias, sensitization management",next:"cig-chronic"}],summary:"Discharge if stable vitals, mild symptoms, tolerating PO; admit if cardiac or severe neuro; chronic path if symptoms persist >2 weeks"},{id:"cig-discharge",type:"result",module:4,title:"Discharge Home",body:"Mild ciguatera with stable vital signs.",recommendation:`DISCHARGE CRITERIA MET
• Normal vital signs
• No severe neurological symptoms
• No cardiovascular instability
• Tolerating oral fluids
• Safe discharge environment

DISCHARGE MEDICATIONS
• Antiemetic PRN (ondansetron ODT)
• Amitriptyline 25 mg PO qHS for neuropathic symptoms
• NSAIDs PRN for myalgias

STRICT AVOIDANCE (6+ months minimum)
• ALL fish and seafood (risk of sensitization)
• Alcohol (triggers symptom recurrence)
• Caffeine, nuts, chocolate (reported triggers)

FOLLOW-UP
• PCP within 48-72 hours
• Neurology if symptoms persist >2 weeks

RETURN PRECAUTIONS
• Worsening neurological symptoms
• Bradycardia or palpitations
• Syncope or near-syncope
• Inability to tolerate fluids`,confidence:"recommended",citation:[1,4],summary:"Avoid ALL fish, alcohol, caffeine, nuts for 6+ months — amitriptyline for neuropathy, PCP follow-up"},{id:"cig-observe",type:"result",module:4,title:"Observation",body:"Moderate symptoms requiring observation.",recommendation:`ADMIT TO OBSERVATION (23-hour)

INDICATIONS
• Moderate neurological symptoms
• Requiring IV hydration
• Mannitol administered
• Mild cardiovascular symptoms
• Unreliable follow-up

MONITORING
• Continuous cardiac monitoring for first 6-12 hours
• Serial vitals q2-4h
• Neuro checks q4h
• Strict I/Os (especially if mannitol given)

DISCHARGE WHEN
• Stable vitals x 6 hours
• Symptoms improving or stable
• Tolerating PO
• No cardiac arrhythmias

Provide same discharge instructions and avoidance list as outpatient discharge.`,confidence:"recommended",citation:[1],summary:"Admit 23-hour observation — continuous cardiac monitoring, serial vitals, neuro checks"},{id:"cig-admit",type:"result",module:4,title:"Inpatient Admission",body:"Severe ciguatera requiring admission.",recommendation:`ADMIT TO TELEMETRY OR ICU

ADMISSION CRITERIA
• Bradycardia requiring atropine
• Hypotension requiring IV fluids or vasopressors
• Respiratory symptoms
• Seizures or altered mental status
• Severe dehydration
• Syncope with hemodynamic changes
• ECG abnormalities
• Pregnancy

MONITORING
• Continuous cardiac monitoring x 24-48 hours minimum
• Serial vitals q1h initially
• Neuro checks q2h
• Repeat ECG if initial abnormal
• Serial electrolytes

CONSULTS
• Toxicology (if available)
• Cardiology if arrhythmias
• Neurology if motor weakness or AMS

Most severe cases stabilize within 24-48 hours.`,confidence:"definitive",citation:[1,2],summary:"Admit telemetry/ICU — continuous cardiac monitoring 24-48h, consult tox/neuro/cards as needed"},{id:"cig-chronic",type:"info",module:4,title:"Chronic Ciguatera Syndrome",body:`For patients with persistent symptoms >2 weeks.

CHRONIC SYMPTOMS (3-20% of patients)
• Fatigue (most common)
• Persistent paresthesias
• Myalgias, arthralgias
• Cognitive difficulties
• Depression, mood changes
• Duration: months to years

SENSITIZATION PHENOMENON
• Symptoms recur with:
  — Any fish consumption (even safe species)
  — Alcohol (even years later)
  — Caffeine, nuts, chocolate
• May persist for 6-12+ months

LONG-TERM MANAGEMENT
• Amitriptyline 25-50 mg daily (fatigue, pain, mood)
• Gabapentin 300-400 mg TID (neuropathy)
• SSRIs for depression (fluoxetine)
• Strict dietary avoidance

REFERRALS
• Neurology if symptoms persist
• Toxicology for chronic management
• Psychiatry if significant depression/anxiety`,citation:[2,6],next:"cig-start",summary:"Chronic ciguatera (3-20%): persistent fatigue, paresthesias, cognitive issues — sensitization for months to years",skippable:!0}];export{d as CIGUATERA_NODES,a as CIGUATERA_MODULE_LABELS,c as CIGUATERA_CRITICAL_ACTIONS,b as CIGUATERA_CITATIONS};
