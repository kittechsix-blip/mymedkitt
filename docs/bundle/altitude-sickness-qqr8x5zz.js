import"./shared-dwph60jr.js";var a=[{id:"alt-start",type:"question",module:1,title:"Altitude Sickness — ED Evaluation",body:`[Steps Summary](#/info/alt-steps)

**Altitude Illness Spectrum:**
• **AMS** — Acute Mountain Sickness (mild)
• **HACE** — High Altitude Cerebral Edema (severe)
• **HAPE** — High Altitude Pulmonary Edema (severe)

**Key History:**
• Current and recent altitude exposure
• Rate of ascent
• Time at altitude
• Prior altitude illness
• Acclimatization attempts

**Risk factors:** Rapid ascent, sleeping at altitude, prior AMS/HACE/HAPE, exertion, dehydration

**What is the presentation?** [1][2]`,options:[{label:"Headache + GI/fatigue symptoms",description:"Possible AMS",next:"alt-ams-assessment"},{label:"Ataxia, confusion, or altered mental status",description:"Possible HACE",next:"alt-hace",urgency:"critical"},{label:"Dyspnea at rest, cough, or hypoxia",description:"Possible HAPE",next:"alt-hape",urgency:"critical"},{label:"Mixed symptoms",description:"HACE + HAPE can coexist",next:"alt-hace",urgency:"critical"}],citation:[1,2],calculatorLinks:[{id:"weight-dose",label:"Weight Calculator"}]},{id:"alt-ams-assessment",type:"question",module:2,title:"AMS — Lake Louise Criteria",body:`**Lake Louise Acute Mountain Sickness Score:**

Recent gain in altitude PLUS headache AND ≥1 of:

| Symptom | 0 | 1 | 2 | 3 |
|---------|---|---|---|---|
| Headache | None | Mild | Moderate | Severe |
| GI symptoms | None | Poor appetite/nausea | Mod nausea/vomiting | Severe |
| Fatigue/weakness | None | Mild | Moderate | Severe |
| Dizziness | None | Mild | Moderate | Severe |

**Scoring:**
• 3-5 = Mild AMS
• 6+ = Moderate-Severe AMS
• Any ataxia = HACE (not AMS)

**What is the Lake Louise Score?** [1][3]`,options:[{label:"Score 3-5 (Mild AMS)",description:"Headache + minor symptoms",next:"alt-ams-mild"},{label:"Score 6+ (Moderate-Severe AMS)",description:"Significant symptoms",next:"alt-ams-severe"},{label:"Score <3 or no headache",description:"Does not meet AMS criteria",next:"alt-other-causes"},{label:"Ataxia present",description:"This is HACE, not AMS",next:"alt-hace",urgency:"critical"}],citation:[1,3]},{id:"alt-ams-mild",type:"info",module:2,title:"Mild AMS — Management",body:`**Mild AMS (Lake Louise 3-5):**

**Treatment:**
• **STOP ascent** — do not go higher
• Symptomatic treatment:
  - Acetaminophen or ibuprofen for headache
  - Ondansetron for nausea
• Rest at current altitude
• Hydration (avoid alcohol)

**Optional medications:**
• Acetazolamide 125-250mg PO BID (speeds acclimatization)
• Dexamethasone 4mg PO q6h (if acetazolamide contraindicated)

**When to descend:**
• Symptoms worsen despite treatment
• No improvement in 24-48 hours
• Development of ataxia or altered mental status

**Key point:** AMS is self-limiting if ascent stops. Most improve within 24-72h at same altitude. [1][4]`,next:"alt-disposition",citation:[1,4]},{id:"alt-ams-severe",type:"info",module:2,title:"Moderate-Severe AMS — Management",body:`**Moderate-Severe AMS (Lake Louise 6+):**

**Treatment:**
• **DESCEND** — minimum 500-1000m (1500-3000 ft)
• Dexamethasone 8mg PO/IM/IV x1, then 4mg q6h
• Acetazolamide 250mg PO BID
• Supplemental O2 if available
• Symptomatic treatment (antiemetics, analgesics)

**If descent impossible:**
• Portable hyperbaric chamber (Gamow bag)
• Simulates descent of ~1500-2000m
• Temporary measure only

**Monitor for progression to HACE:**
• Ataxia (heel-to-toe walk)
• Confusion
• Behavioral changes
• Decreasing GCS

**Do NOT delay descent if available.** [1][4]`,next:"alt-disposition",citation:[1,4],safetyLevel:"warning"},{id:"alt-other-causes",type:"info",module:2,title:"Does Not Meet AMS Criteria",body:`**Consider alternative diagnoses:**

**Common mimics:**
• Dehydration
• Exhaustion/overexertion
• Viral illness (coincidental)
• Migraine
• Carbon monoxide poisoning (stoves in tents)
• Hypothermia
• Hyponatremia (overhydration)

**Red flags requiring workup:**
• Focal neurologic signs
• Fever
• Neck stiffness
• Rash
• No altitude exposure history

**If symptoms persist or worsen:**
• Reassess for AMS/HACE/HAPE
• Consider broader workup
• Low threshold to treat empirically if at altitude [1]`,next:"alt-disposition",citation:[1]},{id:"alt-hace",type:"info",module:3,title:"HACE — High Altitude Cerebral Edema",body:`**HACE is a MEDICAL EMERGENCY:**

AMS that has progressed to encephalopathy.

**Diagnostic criteria:**
• Recent altitude gain
• Either:
  - Change in mental status AND/OR
  - Ataxia in person with AMS
• OR: Both ataxia AND mental status change (even without AMS history)

**Clinical features:**
• Truncal ataxia (cannot walk heel-to-toe)
• Confusion, disorientation
• Drowsiness progressing to coma
• Behavioral changes (irritability, combativeness)
• Hallucinations
• Papilledema (if can examine)

**Pathophysiology:** Vasogenic cerebral edema from hypoxia-induced BBB disruption.

**Mortality:** Can be fatal within 24 hours if untreated. [1][2][5]`,next:"alt-hace-treatment",citation:[1,2,5],safetyLevel:"critical"},{id:"alt-hace-treatment",type:"info",module:3,title:"HACE — Treatment",body:`**HACE Treatment — Life-Threatening Emergency:**

**Immediate actions:**
1. **DESCEND IMMEDIATELY** — minimum 1000m (3000 ft)
   - This is the definitive treatment
   - Do not wait for medications to work
2. **Dexamethasone** 8mg IV/IM/PO x1, then 4mg q6h
3. **Supplemental O2** — maintain SpO2 >90%
4. Keep patient warm (hypothermia worsens outcome)

**If descent impossible (weather, terrain, nighttime):**
• Portable hyperbaric chamber (Gamow bag) at 2-4 PSI
• Temporary measure — still need descent ASAP
• Continue dexamethasone

**Do NOT give:**
• Sedatives (mask neurologic decline)
• Excessive fluids (can worsen edema)

**Evacuation:** Helicopter if available. Patient may need assistance walking. [1][5]`,next:"alt-hace-monitoring",citation:[1,5],safetyLevel:"critical"},{id:"alt-hace-monitoring",type:"info",module:3,title:"HACE — Monitoring & Prognosis",body:`**Monitoring:**
• Neurologic checks q1-2h
• GCS tracking
• Pulse oximetry
• Watch for concurrent HAPE (common)

**Response to descent:**
• Should improve within hours of descent
• Full recovery expected if treated promptly
• Persistent symptoms: consider CT/MRI to rule out other pathology

**CT/MRI findings:**
• White matter edema (especially corpus callosum)
• May be normal early
• Not required for diagnosis if classic presentation

**Return to altitude:**
• Avoid re-ascent for at least 72 hours after resolution
• Slower ascent rate required
• Prophylaxis recommended (acetazolamide or dexamethasone)
• Some recommend avoiding high altitude permanently after severe HACE [5]`,next:"alt-disposition",citation:[5]},{id:"alt-hape",type:"info",module:4,title:"HAPE — High Altitude Pulmonary Edema",body:`**HAPE is a MEDICAL EMERGENCY:**

Non-cardiogenic pulmonary edema from hypoxic pulmonary vasoconstriction.

**Diagnostic criteria (≥2 symptoms + ≥2 signs):**

**Symptoms:**
• Dyspnea at rest
• Cough (dry → productive)
• Decreased exercise tolerance
• Chest tightness

**Signs:**
• Crackles or wheezing
• Central cyanosis
• Tachypnea
• Tachycardia

**Typically occurs:**
• 2-4 days after arrival at altitude
• More common >2500m (8000 ft)
• Often at night (recumbent position)

**Risk factors:** Prior HAPE, rapid ascent, exertion, cold, viral URI, unilateral PA [1][2][6]`,next:"alt-hape-treatment",citation:[1,2,6],safetyLevel:"critical"},{id:"alt-hape-treatment",type:"info",module:4,title:"HAPE — Treatment",body:`**HAPE Treatment — Life-Threatening Emergency:**

**Immediate actions:**
1. **DESCEND IMMEDIATELY** — minimum 1000m (3000 ft)
   - Definitive treatment
   - Patient may need to be carried
2. **Supplemental O2** — high flow, target SpO2 >90%
   - Most important intervention if descent delayed
3. **Minimize exertion** — even walking worsens hypoxia
4. Keep patient warm

**Medications (adjunctive, do not delay descent):**
• Nifedipine 30mg SR PO q12h (reduces PAP)
• Sildenafil 50mg PO q8h (alternative)
• Tadalafil 10mg PO q12h (alternative)

**If descent impossible:**
• Hyperbaric chamber + O2
• Continuous positive airway pressure if available

**Do NOT give:**
• Diuretics (patient is volume depleted)
• Dexamethasone alone (does not treat HAPE, but give if HACE coexists) [1][6]`,next:"alt-hape-monitoring",citation:[1,6],safetyLevel:"critical"},{id:"alt-hape-monitoring",type:"info",module:4,title:"HAPE — Monitoring & Prognosis",body:`**Monitoring:**
• Continuous pulse oximetry
• Work of breathing
• Mental status (HACE can develop)
• Response to descent/O2

**Response to treatment:**
• Dramatic improvement expected within hours of descent
• Radiographic clearing may take days
• Full recovery typical if treated promptly

**CXR findings:**
• Patchy infiltrates (often right > left, perihilar)
• Kerley B lines
• May mimic pneumonia

**Labs (if obtained):**
• ABG: hypoxemia, respiratory alkalosis
• BNP may be elevated (not heart failure)
• No infection

**Return to altitude:**
• Wait until fully recovered (usually 2-3 days)
• Slower ascent required
• Nifedipine prophylaxis recommended
• Some susceptible individuals should avoid high altitude [6]`,next:"alt-disposition",citation:[6]},{id:"alt-meds",type:"info",module:5,title:"Altitude Medications — Dosing",body:`**Acetazolamide (Diamox):**
• MOA: Carbonic anhydrase inhibitor, induces metabolic acidosis → hyperventilation
• Prevention: 125 mg PO BID, start 1 day before ascent (RADICAL trial: 125mg superior to 62.5mg)
• Treatment: 250mg PO BID
• Pediatric: prevention 1.25 mg/kg q12h (max 125mg); treatment 2.5 mg/kg q12h (max 250mg)
• Side effects: Paresthesias, dysgeusia, polyuria
• CI: **Absolute** only with prior anaphylaxis or SJS to a sulfonamide; non-anaphylactic sulfa allergy is a relative CI (supervised pre-trip trial acceptable per WMS 2024). Severe renal/hepatic disease.

**Dexamethasone:**
• MOA: Reduces vasogenic edema, stabilizes BBB
• Prevention: 2mg q6h or 4mg q12h
• AMS treatment: 4mg q6h
• HACE treatment: 8mg x1, then 4mg q6h
• Caution: Does not aid acclimatization

**Nifedipine (for HAPE):**
• MOA: Reduces pulmonary artery pressure
• Dose: 30mg SR q12h or 20mg SR q8h
• Use extended-release only

**Sildenafil/Tadalafil (for HAPE):**
• Alternative to nifedipine; tadalafil 10mg q12h elevated to alternative for prevention (WMS 2024 strong rec). Treatment use is weak rec — only if descent / O2 / hyperbaric / nifedipine unavailable.
• Sildenafil 50mg q8h, Tadalafil 10mg q12h
• **Do NOT combine nifedipine with a PDE5 inhibitor** — additive hypotension. Pick one. [1][4]`,next:"alt-disposition",citation:[1,4]},{id:"alt-disposition",type:"question",module:6,title:"Disposition",body:`**Admit to ICU:**
• HACE with altered mental status
• Severe HAPE requiring intubation/high O2
• Concurrent HACE + HAPE
• Hemodynamically unstable

**Admit to floor:**
• Moderate HAPE with O2 requirement
• HACE responding to treatment
• Need for observation after descent

**Discharge:**
• Mild AMS, improved with treatment
• Patient has descended to safe altitude
• No hypoxia, normal mental status
• Can return to lower altitude

**What is the disposition?**`,options:[{label:"Admit ICU",description:"HACE/HAPE, unstable, high O2 needs",next:"alt-admit-icu"},{label:"Admit floor",description:"Observation, moderate symptoms",next:"alt-admit-floor"},{label:"Discharge",description:"Mild AMS, resolved, at low altitude",next:"alt-discharge"}],citation:[1]},{id:"alt-admit-icu",type:"result",module:6,title:"Admit ICU",body:`**ICU Admission — HACE/HAPE:**

**Orders:**
• Continuous pulse oximetry
• Neuro checks q1-2h (HACE)
• Supplemental O2 to maintain SpO2 >90%
• Dexamethasone 4mg IV q6h (HACE)
• Nifedipine 30mg SR q12h (HAPE)
• IV access, labs (CBC, BMP, ABG)
• CXR
• CT head if focal neuro signs or not improving

**Avoid:**
• Excessive IV fluids
• Sedatives (mask neuro changes)

**Consults:**
• Pulmonology (HAPE)
• Neurology (HACE with persistent deficits)

**Expected course:** Should improve significantly within 24-48h with supportive care at low altitude.`,recommendation:"Admit ICU for HACE/HAPE. O2 >90%, dexamethasone if HACE, nifedipine if HAPE. Neuro checks. CT head if not improving.",citation:[1,5,6]},{id:"alt-admit-floor",type:"result",module:6,title:"Admit Floor — Observation",body:`**Floor Admission:**

**Indications:**
• Moderate HAPE improving on O2
• HACE responding to dexamethasone
• Severe AMS requiring monitoring
• Need for rehydration

**Orders:**
• Pulse oximetry q4h
• Neuro checks q4h
• Continue medications (acetazolamide, dexamethasone)
• PO intake as tolerated
• Activity as tolerated

**Discharge criteria:**
• SpO2 >93% on room air
• Normal mental status
• Able to ambulate
• Symptoms resolved or significantly improved
• Safe to return to low altitude

**Follow-up:** PCP within 1 week, consider altitude medicine specialist if recurrent.`,recommendation:"Admit for observation. O2 PRN, continue acetazolamide/dexamethasone. Discharge when SpO2 >93% RA, asymptomatic.",citation:[1]},{id:"alt-discharge",type:"result",module:6,title:"Discharge — Mild AMS",body:`**Discharge Criteria (ALL must be met):**
• Mild AMS only (Lake Louise 3-5)
• Improved with treatment/rest
• SpO2 >93% on room air
• Normal mental status, no ataxia
• At low altitude or returning to low altitude
• Reliable, can return if symptoms worsen

**Discharge Medications:**
• Acetazolamide 125-250mg PO BID x 2-3 days
• Ibuprofen or acetaminophen PRN headache
• Ondansetron PRN nausea

**Instructions:**
• Do NOT ascend until fully recovered
• If returning to altitude: ascend slowly (<300m/day above 3000m)
• Hydrate well, avoid alcohol
• Consider acetazolamide prophylaxis for future ascents

**Return immediately for:**
• Confusion or difficulty walking
• Worsening headache despite meds
• Shortness of breath at rest
• Persistent vomiting`,recommendation:"Discharge with acetazolamide. Do not re-ascend until recovered. Written return precautions. PCP follow-up PRN.",citation:[1,4]}],b=["Assessment","AMS","HACE","HAPE","Medications","Disposition"],c=[{num:1,text:"Luks AM, Beidleman BA, Freer L, et al. Wilderness Medical Society Clinical Practice Guidelines for the Prevention, Diagnosis, and Treatment of Acute Altitude Illness: 2024 Update. Wilderness Environ Med. 2024;35(1_suppl):2S-19S. doi:10.1016/j.wem.2023.05.013. PMID 37833187."},{num:2,text:"Hackett PH, Roach RC. High-Altitude Illness. N Engl J Med. 2001;345(2):107-114."},{num:3,text:"Roach RC, et al. The 2018 Lake Louise Acute Mountain Sickness Score. High Alt Med Biol. 2018;19(1):4-6."},{num:4,text:"Luks AM, et al. Acute high-altitude sickness. Eur Respir Rev. 2017;26(143):160096."},{num:5,text:"Hackett PH, Yarnell PR, Hill R, et al. High-altitude cerebral edema evaluated with magnetic resonance imaging. JAMA. 1998;280(22):1920-1925."},{num:6,text:"Stream JO, Grissom CK. Update on high-altitude pulmonary edema: pathogenesis, prevention, and treatment. Wilderness Environ Med. 2008;19(4):293-303."}];export{a as ALTITUDE_SICKNESS_NODES,b as ALTITUDE_SICKNESS_MODULE_LABELS,c as ALTITUDE_SICKNESS_CITATIONS};
