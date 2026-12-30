import"./shared-yfkerqfw.js";var b=[{text:"Obtain accurate submersion duration (most important prognostic factor)",nodeId:"submersion-start"},{text:"Begin CPR immediately if pulseless (prolonged resuscitation may be successful)",nodeId:"submersion-arrest"},{text:"Warm hypothermic patients before declaring death",nodeId:"submersion-severe-hypothermia"},{text:"Chest X-ray in symptomatic submersion patients is guided by clinical condition (hypoxia, abnormal lung exam, worsening symptoms); an early film is often normal and does not predict outcome",nodeId:"submersion-resp-symptoms"},{text:"Observe all symptomatic patients for minimum 4-8 hours",nodeId:"submersion-observation-ed"},{text:"Admit patients with hypoxia, altered mental status, or respiratory distress",nodeId:"submersion-observation-admit"},{text:"Consider child abuse in submersion injuries <1 year or with inconsistent history",nodeId:"submersion-scene-info"},{text:"Provide family support and anticipatory guidance",nodeId:"submersion-disposition-critical"}],a=[{id:"submersion-start",type:"info",module:1,title:"Pediatric Submersion Injury",body:`**Submersion Summary** — resuscitation and disposition pathway.

**Drowning** is the leading cause of injury death in children ages 1-4 and second leading cause ages 5-14.

**Key prognostic factors:**
• **Submersion duration** — most important predictor
• Scene CPR and time to ROSC
• Water temperature (cold water may be protective)
• Initial GCS and pupil reactivity

**Critical thresholds:**
• <5 min submersion: generally good outcomes
• 5-10 min: variable outcomes
• >10 min: poor prognosis in normothermic patients
• >25 min in warm water: futility likely

**No "dry drowning" as distinct entity** — delayed complications occur within 4-8 hours of symptomatic presentation.`,citation:[1,2],calculatorLinks:[{id:"peds-submersion-severity",label:"Submersion Severity"},{id:"peds-drowning-prognosis",label:"Outcome Prediction"},{id:"submersion-observation",label:"Observation Criteria"}],next:"submersion-scene-info",summary:'Leading injury death ages 1-4; submersion duration is key prognostic factor; <5min good, >10min poor; no "dry drowning" entity'},{id:"submersion-scene-info",type:"question",module:1,title:"Scene Information",body:`**Critical history to obtain:**

**Submersion details:**
• Estimated duration of submersion
• Water type (fresh vs salt, pool vs natural)
• Water temperature
• Witnessed or unwitnessed

**Rescue details:**
• Time to rescue and extrication
• CPR at scene (bystander or EMS)
• Time to first breath/pulse

**Pre-event:**
• Trauma (diving, fall)?
• Seizure prior to event?
• Underlying conditions?

**Non-accidental trauma red flags:** [3]
• Consider child abuse in submersion injuries <1 year of age
• Inconsistent history, delayed presentation, or mechanism that does not fit development

What is the patient's current status?`,citation:[1,3],options:[{label:"Cardiac arrest/CPR ongoing",description:"No pulse, active resuscitation",next:"submersion-arrest"},{label:"Altered mental status",description:"GCS <15, obtunded, confused",next:"submersion-ams"},{label:"Respiratory symptoms only",description:"Coughing, dyspnea, normal mentation",next:"submersion-resp-symptoms"},{label:"Asymptomatic",description:"Normal exam, no symptoms",next:"submersion-asymptomatic"}],summary:"Obtain submersion duration, water type/temp, scene CPR, time to first breath; stratify by current status"},{id:"submersion-arrest",type:"info",module:2,title:"Cardiac Arrest Management",body:`**Drowning cardiac arrest priorities:**

**Airway first!** Drowning is a respiratory emergency:
1. Clear airway of water/debris
2. **5 rescue breaths** before compressions
3. Then standard PALS CPR 15:2

**Do NOT attempt Heimlich** — aspirated water cannot be expelled

**Defibrillation:**
• Initial rhythm usually asystole or PEA (hypoxic)
• VF/pVT rare but shockable if present

**Hypothermia considerations:**
• If core temp <30°C: limit shocks to 3, hold meds
• Continue CPR during rewarming
• "Not dead until warm and dead"

**Resuscitation duration:**
• Prolonged resuscitation may be appropriate in hypothermia
• Consider ECMO for refractory arrest with hypothermia`,citation:[2,4],calculatorLinks:[{id:"peds-drowning-prognosis",label:"Outcome Prediction"}],next:"submersion-arrest-continue",summary:"Airway first: 5 rescue breaths before compressions; do NOT Heimlich; if cold <30C limit shocks to 3 and hold meds",safetyLevel:"critical"},{id:"submersion-arrest-continue",type:"question",module:2,title:"Cardiac Arrest — Hypothermia Status",body:`**Assess core temperature:**

**Mild hypothermia (32-35°C / 90-95°F):**
• Standard PALS, active rewarming
• Medications at standard intervals

**Moderate hypothermia (28-32°C / 82-90°F):**
• May have bradycardia, AF — often self-correcting
• Below 30°C (86°F): withhold epinephrine and other IV drugs; if VF persists after 3 shocks, delay further shocks until >30°C
• 30°C and above: epinephrine at doubled intervals (every 6-10 min) until core temp reaches 35°C

**Severe hypothermia (<28°C / <82°F):**
• VF may be refractory
• Limit to 3 defibrillation attempts until >30°C
• Withhold IV medications until >30°C
• Consider ECMO rewarming if available

What is the core temperature?`,citation:[4,5],options:[{label:"Normothermic (>35°C)",description:"Standard resuscitation",next:"submersion-rosc-or-term"},{label:"Mild hypothermia (32-35°C)",description:"Active rewarming, standard PALS",next:"submersion-mild-hypothermia"},{label:"Moderate/Severe (<32°C)",description:"30-32°C: epinephrine at longer intervals (about every 8 min). Below 30°C: max 3 shocks, single epinephrine dose unless immediate ECLS, no amiodarone; consider ECMO",next:"submersion-severe-hypothermia"},{label:"Unknown temperature",description:"Obtain rectal/esophageal temp",next:"submersion-rosc-or-term"}]},{id:"submersion-mild-hypothermia",type:"info",module:2,title:"Mild Hypothermia Management",body:`**Mild hypothermia (32-35°C):**

**Rewarming methods:**
• Remove wet clothing
• Warm blankets, forced-air warming blanket
• Warm IV fluids (38-42°C)
• Warm humidified oxygen

**Expected rate:** 1-2°C/hour with external methods

**Resuscitation:**
• Epinephrine at doubled intervals (every 6-10 min) while core temp is 30-35°C; standard PALS intervals once ≥35°C. Doses unchanged
• Active CPR — do not withhold
• Defibrillation for VF/pVT

**Monitor for:**
• "Afterdrop" — core temp may drop during rewarming
• Rewarming arrhythmias (usually benign)
• Hyperkalemia (cellular release during rewarming)`,citation:[4,5],next:"submersion-rosc-or-term",summary:"Mild 32-35C: standard PALS, active rewarming 1-2C/hr; moderate 28-32C: space med dosing; severe <28C: limit defib, consider ECMO"},{id:"submersion-severe-hypothermia",type:"info",module:2,title:"Severe Hypothermia Management",body:`**Severe hypothermia (<28°C) — "Not dead until warm and dead":**

**Modified resuscitation:**
• **Limit defibrillation to 3 attempts** until temp >30°C
• **Withhold IV medications** until temp >30°C
• Continue high-quality CPR

**Rewarming priority:**

**ECMO/cardiopulmonary bypass (if available):**
• Gold standard for severe hypothermic arrest
• Can rewarm at 9-10°C/hour
• Consider transfer to ECMO center

**If ECMO unavailable:**
• Warm IV fluids (38-42°C)
• Warm peritoneal lavage
• Warm pleural lavage (thoracostomy)
• Warm bladder irrigation

**Continue CPR during transport** — prolonged resuscitation may be appropriate`,citation:[4,5],calculatorLinks:[{id:"peds-drowning-prognosis",label:"Outcome Prediction"}],next:"submersion-rosc-or-term",summary:"Not dead until warm and dead; ECMO gold standard for severe hypothermic arrest; limit defib to 3 until >30C; withhold meds until >30C",safetyLevel:"critical"},{id:"submersion-rosc-or-term",type:"question",module:2,title:"Resuscitation Outcome",body:`**Assess resuscitation progress:**

**Favorable signs:**
• Return of spontaneous circulation (ROSC)
• Return of brainstem reflexes
• Any purposeful movement

**Poor prognostic indicators:**
• Submersion >25 min in warm water
• CPR >25 min without ROSC (normothermic)
• Asystole as initial rhythm (not hypothermic)
• No pupillary response after rewarming
• Initial blood pH <6.75

**ILCOR guidance:**
No single predictor should be used to determine termination. Consider multiple factors including hypothermia status.

What is the resuscitation outcome?`,citation:[2,6],options:[{label:"ROSC achieved",description:"Pulse returned, post-arrest care",next:"submersion-post-arrest"},{label:"Resuscitation ongoing",description:"Continue efforts",next:"submersion-arrest-continue"},{label:"Termination considered",description:"Poor prognostic factors present",next:"submersion-termination"}]},{id:"submersion-termination",type:"info",module:2,title:"Termination Considerations",body:`**Consider termination when:**

**Multiple poor prognostic factors present:**
• Warm water submersion >25 minutes
• Normothermic CPR >25 minutes without ROSC
• Asystole as initial rhythm (without hypothermia)
• pH <6.75 on initial ABG
• Serum K+ >10 mEq/L

**Do NOT terminate if:**
• Core temperature <30°C (continue until rewarmed)
• ECMO available and transfer possible
• Any signs of life during resuscitation

**Family communication:**
• Involve family early when prognosis poor
• Allow witnessed resuscitation if appropriate
• Provide clear, compassionate explanation

**Organ donation consideration if appropriate**`,citation:[2,5,6],next:void 0},{id:"submersion-post-arrest",type:"info",module:3,title:"Post-Arrest Care",body:`**Post-ROSC management priorities:**

**Airway & Ventilation:**
• Maintain intubation, lung-protective ventilation
• Target SpO2 94-98% (avoid hyperoxia)
• Avoid hyperventilation (worsens brain injury)

**Circulation:**
• Target MAP for age-appropriate cerebral perfusion
• Avoid hypotension
• Consider vasopressors if needed

**Temperature management:**
• **Targeted Temperature Management (TTM):**
  — 32-34°C for 24-72 hours (comatose patients)
  — Or maintain normothermia 36-37.5°C
• Avoid hyperthermia (worsens outcomes)

**Neuroprotection:**
• Treat seizures aggressively
• Avoid hypoglycemia and hyperglycemia
• Early neurology consultation`,citation:[2,7],calculatorLinks:[{id:"peds-gcs",label:"Pediatric GCS"}],next:"submersion-icu-monitoring",summary:"Target SpO2 94-98% (avoid hyperoxia); TTM 32-34C for comatose; treat seizures aggressively; avoid hypoglycemia/hyperglycemia"},{id:"submersion-icu-monitoring",type:"info",module:3,title:"ICU Monitoring & Complications",body:`**Monitor for complications:**

**Pulmonary:**
• ARDS — may develop 24-72 hours post-submersion
• Aspiration pneumonitis/pneumonia
• Bronchospasm

**Neurologic:**
• Hypoxic-ischemic encephalopathy
• Cerebral edema — may worsen at 24-48 hours
• Seizures (up to 30%)

**Metabolic:**
• Electrolyte disturbances (usually mild)
  — Fresh water: hyponatremia (rare)
  — Salt water: hypernatremia (rare)
• Acidosis
• Rhabdomyolysis

**Infectious:**
• Pneumonia (develops 48-72 hours post-event)
• Empiric antibiotics only if sewage exposure

**Labs:** ABG, CBC, CMP, lactate, glucose Q4-6h initially`,citation:[3,8],next:"submersion-disposition-critical"},{id:"submersion-disposition-critical",type:"info",module:3,title:"Critical Patient Disposition",body:`**ICU admission criteria:**

**Mandatory ICU admission:**
• Post-cardiac arrest
• Intubated/mechanically ventilated
• GCS <13
• Hemodynamic instability
• Significant respiratory failure
• Hypothermia requiring active rewarming

**Transfer to higher level of care if:**
• ECMO capability needed
• Pediatric intensivist not available
• Neurosurgical intervention anticipated

**Prognosis communication:**
• MRI at 3-5 days is best predictor of neurologic outcome
• EEG for seizure monitoring
• Avoid early prognostication (<72 hours)`,citation:[6,7],next:void 0},{id:"submersion-ams",type:"info",module:4,title:"Altered Mental Status",body:`**Patient with altered mentation post-submersion:**

**Immediate assessment:**
• Airway: Protected? Gag intact?
• Breathing: Hypoxic? Work of breathing?
• Circulation: Perfusion, heart rate, BP

**Consider intubation if:**
• GCS ≤8
• Unable to protect airway
• Severe hypoxia despite supplemental O2
• Anticipated deterioration

**Workup:**
• Continuous SpO2, cardiac monitoring
• ABG/VBG
• Glucose (hypoglycemia as cause)
• Consider CT head if trauma suspected

**Do NOT attribute AMS solely to drowning** — rule out:
• Hypoglycemia
• Seizure (pre-drowning)
• Head trauma
• Toxic ingestion`,citation:[1,3],calculatorLinks:[{id:"peds-gcs",label:"Pediatric GCS"}],next:"submersion-ams-management"},{id:"submersion-ams-management",type:"question",module:4,title:"AMS Management Pathway",body:`**Assess severity and trajectory:**

**Improving mental status:**
• Serial neuro exams Q15-30 min
• Continuous monitoring
• Supportive care

**Static or worsening:**
• Intubation for airway protection
• Consider head CT
• ICU admission

**Key interventions:**
• High-flow O2 or intubation if needed
• Treat seizures: [Lorazepam](#/drug/lorazepam/seizure) + AED load [11]
• Avoid hyperthermia
• Correct glucose abnormalities

What is the clinical trajectory?`,citation:[3,7,11],options:[{label:"Improving/Stable GCS >8",description:"Observation with close monitoring",next:"submersion-observation-admit"},{label:"GCS ≤8 or worsening",description:"Intubate, ICU admission",next:"submersion-post-arrest"},{label:"Seizing",description:"Seizure management needed",next:"submersion-seizures"}]},{id:"submersion-seizures",type:"info",module:4,title:"Seizure Management",body:`**Post-submersion seizures:**

**First-line:** [Lorazepam](#/drug/lorazepam/seizure)
• 0.1 mg/kg IV (max 4 mg)
• May repeat x1 in 5 minutes

**Second-line:** [Levetiracetam](#/drug/levetiracetam/status-epilepticus)
• 60 mg/kg IV (max 4500 mg)
• OR fosphenytoin 20 mg PE/kg

**Refractory status:**
• Intubate if not already
• Midazolam or propofol infusion
• Neurology consultation

**Important considerations:**
• Seizures may be due to hypoxic-ischemic injury
• Also consider: hypoglycemia, hyponatremia, trauma
• Aggressive treatment — seizures worsen brain injury
• Continuous EEG monitoring in ICU`,citation:[7,11],next:"submersion-post-arrest"},{id:"submersion-resp-symptoms",type:"info",module:4,title:"Respiratory Symptoms",body:`**Patient with respiratory symptoms, normal mentation:**

**Common symptoms:**
• Cough (most common)
• Dyspnea/tachypnea
• Wheezing/crackles
• Chest discomfort

**Assessment:**
• Vital signs including SpO2 on room air
• Work of breathing
• Auscultation (often abnormal initially)

**Workup:**
• SpO2 on room air
• Consider CXR (often normal initially)
• ABG/VBG if significant hypoxia

**Pathophysiology:**
• Surfactant washout → atelectasis
• Noncardiogenic pulmonary edema
• Both salt and fresh water cause similar injury
• 1-3 mL/kg aspiration causes significant injury`,citation:[3,8],next:"submersion-resp-treatment"},{id:"submersion-resp-treatment",type:"question",module:4,title:"Respiratory Treatment",body:`**Supplemental oxygen and monitoring:**

**Mild symptoms (SpO2 >94% on room air):**
• Supplemental O2 PRN
• Observation 4-6 hours
• Serial exams

**Moderate symptoms (SpO2 90-94%, mild distress):**
• Supplemental O2 to maintain SpO2 >94%
• Consider CPAP/BiPAP
• Prolonged observation or admission

**Severe symptoms (SpO2 <90%, significant distress):**
• High-flow O2 or NIPPV
• Consider intubation if failing
• ARDS-protocol ventilation if intubated

**What NOT to use routinely:**
• Diuretics (pulmonary edema is NOT fluid overload)
• Steroids (unless bronchospasm)
• Empiric antibiotics (unless sewage exposure)

What is the respiratory status?`,citation:[3,8],options:[{label:"Mild (SpO2 >94% RA, mild cough)",description:"Observation candidate",next:"submersion-observation-ed"},{label:"Moderate (O2 requirement)",description:"Admit for observation",next:"submersion-observation-admit"},{label:"Severe (respiratory failure)",description:"ICU, consider intubation",next:"submersion-post-arrest"}]},{id:"submersion-asymptomatic",type:"info",module:5,title:"Asymptomatic Patient",body:`**Asymptomatic after submersion event:**

**Good prognostic signs:**
• Normal mental status (GCS 15)
• Normal respiratory exam
• SpO2 ≥95% on room air
• Normal vital signs
• Brief submersion (<5 min)

**"Secondary drowning" myth:**
• No evidence for delayed deterioration in truly asymptomatic patients
• Complications manifest within 4-8 hours if they occur
• Patient symptomatic at >8 hours extremely unlikely to be drowning-related

**However, monitor if:**
• Submersion >1 minute
• Any CPR required
• Any symptoms at any point
• Concerning mechanism`,citation:[3,9],calculatorLinks:[{id:"submersion-observation",label:"Observation Criteria"}],next:"submersion-observation-ed",summary:"Asymptomatic with GCS 15 and SpO2 >=95%: no delayed deterioration if truly asymptomatic; complications within 4-8 hours"},{id:"submersion-observation-ed",type:"info",module:6,title:"ED Observation Criteria",body:`**ED observation for low-risk patients:**

**Observe for 4-8 hours if:**
• GCS 15, normal mentation throughout
• SpO2 ≥95% on room air at 4-6 hours
• Normal vital signs
• No respiratory symptoms or symptoms resolving
• Adequate home observation possible

**Safe discharge criteria after at least 6 hours of observation:**
• Asymptomatic throughout observation
• Normal SpO2 on room air
• Normal respiratory exam
• Reliable caregiver for home observation

**Return precautions:**
• Any difficulty breathing
• Persistent cough
• Drowsiness or confusion
• Vomiting
• Fever`,citation:[9,10],calculatorLinks:[{id:"submersion-observation",label:"Observation Criteria"}],next:"submersion-discharge-criteria",summary:"Observe 4-8h; safe discharge if asymptomatic throughout, normal SpO2 RA, normal resp exam, reliable caregiver"},{id:"submersion-observation-admit",type:"info",module:6,title:"Admission Criteria",body:`**Admit for observation if:**

**Clinical indicators:**
• Any persistent respiratory symptoms
• Oxygen requirement (even minimal)
• Abnormal chest X-ray
• GCS <15 at any point
• Prolonged submersion (>5 min)
• Required CPR at scene
• Concerning trajectory during ED observation

**Disposition options:**

**Floor/Observation unit:**
• Stable vitals, improving
• Minimal O2 requirement
• GCS 14-15

**ICU:**
• GCS <14
• Significant O2 requirement
• Hemodynamic instability
• Post-arrest
• Anticipated deterioration`,citation:[9,10],next:void 0},{id:"submersion-discharge-criteria",type:"info",module:6,title:"Discharge Criteria",body:`**Safe for discharge if ALL present:**

**Clinical criteria:**
• Normal mental status throughout
• SpO2 ≥95% on room air at 4-6 hours
• Normal respiratory exam
• No persistent symptoms
• Normal or unchanged chest X-ray (if obtained)

**Social criteria:**
• Reliable caregiver present
• Able to return within 1 hour if needed
• Understanding of return precautions
• No child safety concerns

**Discharge instructions:**
• Watch for: difficulty breathing, persistent cough, drowsiness, vomiting, fever
• Return immediately for any of above
• Follow-up with PCP in 24-48 hours
• Water safety counseling`,citation:[9,10],calculatorLinks:[{id:"submersion-observation",label:"Observation Criteria"}],next:void 0}],c=[{num:1,text:"Szpilman D, et al. Drowning. N Engl J Med. 2012;366(22):2102-2110."},{num:2,text:"Topjian AA, et al. Part 4: Pediatric Basic and Advanced Life Support: 2020 AHA Guidelines. Circulation. 2020;142(16 Suppl 2):S469-S523."},{num:3,text:"StatPearls. Drowning: Clinical Management. NCBI Bookshelf. 2024."},{num:4,text:"Truhlář A, et al. European Resuscitation Council Guidelines: Cardiac arrest in special circumstances. Resuscitation. 2015;95:148-201."},{num:5,text:"Brown DJ, et al. Accidental hypothermia. N Engl J Med. 2012;367(20):1930-1938."},{num:6,text:"Kieboom JK, et al. Outcome after resuscitation beyond 30 minutes in drowned children with cardiac arrest and hypothermia: Dutch nationwide retrospective cohort study. BMJ. 2015;350:h418."},{num:7,text:"Fink EL, et al. Targeted temperature management after pediatric cardiac arrest. Pediatr Crit Care Med. 2021;22(1):e21-e33."},{num:8,text:"Brenner RA, et al. The epidemiology of drowning. Pediatrics. 2003;112(2):440-445."},{num:9,text:"Causey AL, et al. Predicting discharge in uncomplicated near-drowning. Am J Emerg Med. 2000;18(1):9-11."},{num:10,text:"Cohen N, et al. Duration of observation after submersion injury. Ann Emerg Med. 2021;77(6):651-659."},{num:11,text:"Glauser T, et al. Evidence-based guideline: treatment of convulsive status epilepticus in children and adults. Report of the Guideline Committee of the American Epilepsy Society. Epilepsy Curr. 2016;16(1):48-61."}],d=a.length,e=["Scene/Rescue","Resuscitation","Post-Arrest/Critical","AMS/Respiratory","Asymptomatic","Disposition"];export{d as PEDS_SUBMERSION_NODE_COUNT,a as PEDS_SUBMERSION_NODES,e as PEDS_SUBMERSION_MODULE_LABELS,b as PEDS_SUBMERSION_CRITICAL_ACTIONS,c as PEDS_SUBMERSION_CITATIONS};
