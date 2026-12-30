import"./shared-yfkerqfw.js";var b=[{text:"Verbal de-escalation FIRST — BETA protocol",nodeId:"agit-deescalate"},{text:"Check glucose, O2 sat, temp before sedation",nodeId:"agit-organic-screen"},{text:"Droperidol 5-10 mg IM/IV — fastest single-agent sedation. Not in Lewy body dementia or Parkinson disease.",nodeId:"agit-droperidol"},{text:"Ketamine 5 mg/kg IM — for high-threat situations only",nodeId:"agit-ketamine"},{text:"Never prone restraint — highest mortality risk",nodeId:"agit-physical"},{text:"Hyperactive delirium = aggressive cooling + rapid sedation",nodeId:"agit-excited-delirium"}],a=[{id:"agit-start",type:"question",module:1,title:"Acute Agitation",body:`**Is patient an IMMEDIATE DANGER to self, staff, or others?**

Assess: Combative? Threatening? Attempting to leave AMA? Unable to cooperate with any care?`,options:[{label:"Yes — immediate danger",description:"Combative, violent, cannot de-escalate",next:"agit-immediate-danger",urgency:"critical"},{label:"No — agitated but not violent",description:"Pacing, yelling, but not attacking",next:"agit-deescalate"}],citation:[1],summary:"Assess immediate danger level to determine de-escalation vs rapid sedation pathway."},{id:"agit-immediate-danger",type:"info",module:1,title:"Immediate Danger Protocol",body:`**Parallel actions:**

1. **Activate security** — multiple trained personnel
2. **Prepare medications** — draw up sedation agents
3. **Clear the area** — remove other patients/visitors
4. **Brief verbal attempt** (10-15 seconds max)

**If ANY verbal de-escalation possible:**
Use single calm staff member, offer choices, maintain distance.

**If patient actively attacking:**
Proceed directly to chemical restraint → do not delay.`,citation:[1,2],next:"agit-organic-screen",summary:"Activate security, prepare meds, attempt brief verbal de-escalation.",safetyLevel:"critical"},{id:"agit-deescalate",type:"info",module:1,title:"Verbal De-escalation (BETA)",body:`**Project BETA — 10 Domains:**

1. **Respect personal space** — 2+ arm lengths
2. **Do not be provocative** — no direct eye contact, hands visible
3. **Establish verbal contact** — calm, low voice, slow speech
4. **Be concise** — simple sentences, one instruction at a time
5. **Identify wants and feelings** — "I can see you're frustrated"
6. **Listen actively** — nod, reflect back
7. **Agree or agree to disagree** — find common ground
8. **Set clear limits** — "I want to help, but I can't if you're threatening"
9. **Offer choices** — "Would you prefer to sit here or over there?"
10. **Debrief** — after de-escalation, process what happened

**Time limit:** 5-10 minutes. If not improving → chemical restraint.`,citation:[2],next:"agit-deescalation-response",summary:"BETA protocol: respect space, concise speech, identify feelings, offer choices. 5-10 min limit."},{id:"agit-deescalation-response",type:"question",module:1,title:"De-escalation Response",body:"After 5-10 minutes of verbal de-escalation:",options:[{label:"Improving — cooperating",description:"Able to sit, talk, engage",next:"agit-organic-screen"},{label:"Unchanged or worsening",description:"Still agitated, escalating",next:"agit-organic-screen"},{label:"Became violent",description:"Now attacking, spitting, throwing",next:"agit-immediate-danger",urgency:"critical"}],summary:"Assess response to de-escalation to determine next steps."},{id:"agit-organic-screen",type:"info",module:1,title:"Rapid Organic Screening",body:`**Check BEFORE sedation if possible:**

• **Glucose** — hypoglycemia mimics psych
• **O2 sat** — hypoxia causes agitation
• **Temperature** — fever = infection, hyperthermia = hyperactive delirium
• **Pupils** — toxidrome clues
• **Diaphoresis** — sympathomimetic, withdrawal

**CANNOT delay sedation** if patient is immediate threat.
Obtain these during/after sedation if needed.`,citation:[3],next:"agit-etiology",summary:"Check glucose, O2, temp, pupils before sedation. Cannot delay if immediate threat."},{id:"agit-etiology",type:"question",module:2,title:"Likely Etiology",body:`**What is the most likely cause?**

This guides medication selection.`,options:[{label:"Delirium / Medical cause",description:"Altered, inattentive, abnormal vitals, elderly",next:"agit-delirium-path"},{label:"Intoxication / Withdrawal",description:"Substance use history, toxidrome",next:"agit-intox-path"},{label:"Primary psychiatric",description:"Known psych history, normal exam/vitals",next:"agit-psych-path"},{label:"Undifferentiated",description:"Cannot determine, need rapid control",next:"agit-undiff-path"}],citation:[1,3],summary:"Etiology guides medication choice: delirium, intoxication, psychiatric, or undifferentiated."},{id:"agit-delirium-path",type:"info",module:2,title:"Delirium Pathway",body:`**Delirium = medical emergency**

**Find and treat the cause:**
• Infection (UTI, pneumonia, meningitis)
• Metabolic (glucose, Na+, Ca2+, uremia)
• Hypoxia
• Medication toxicity
• Withdrawal (alcohol, benzos)
• Structural (stroke, bleed, mass)

**Sedation for delirium:**
**Lewy body dementia or Parkinson disease: no haloperidol or droperidol** [10]. See the [Parkinson delirium consult](#/tree/delirium/node/del-parkinsons).

• **Haloperidol preferred** in elderly — less sedating
• **Avoid benzodiazepines alone** — worsen delirium (except in withdrawal)

**Labs:** CBC, BMP, UA, glucose, lactate, troponin, toxicology`,citation:[3,4,10],next:"agit-med-choice",summary:"Find and treat the cause. Haloperidol preferred, but not in Lewy body or Parkinson disease."},{id:"agit-intox-path",type:"question",module:2,title:"Intoxication / Withdrawal",body:"**Which substance?**",options:[{label:"Stimulants (cocaine, meth, PCP)",description:"Sympathomimetic, high-threat",next:"agit-stimulant",urgency:"urgent"},{label:"Alcohol / Benzo withdrawal",description:"Tremor, diaphoresis, tachycardia",next:"agit-withdrawal"},{label:"Unknown intoxication",description:"Unclear substance",next:"agit-unknown-intox"},{label:"Hallucinogens (LSD, psilocybin)",description:"Perceptual disturbances, not usually violent",next:"agit-hallucinogen"}],summary:"Substance type guides treatment approach."},{id:"agit-stimulant",type:"info",module:2,title:"Stimulant Intoxication",body:`**High-threat situation — rapid control essential**

**Physiology:** Hyperdopaminergic + hyperthermia + rhabdomyolysis risk

**Treatment priorities:**
1. **Aggressive cooling** if hyperthermic (>38.5°C)
2. **Benzodiazepines** when feasible — midazolam or lorazepam
3. **Ketamine** if immediate violent threat, severe hyperthermia preventing care, or failed benzodiazepines
4. **Avoid antipsychotics alone** — can worsen hyperthermia

**Monitor for:**
• Rhabdomyolysis (CK, dark urine)
• Cardiac arrhythmias
• Acute kidney injury`,citation:[1,5],next:"agit-med-choice",summary:"Stimulant intoxication — cooling + benzodiazepines when feasible; ketamine for immediate high-threat or failed benzos.",safetyLevel:"critical"},{id:"agit-withdrawal",type:"info",module:2,title:"Withdrawal Agitation",body:`**→ [Alcohol Withdrawal Consult](#/tree/alcohol-withdrawal) for detailed protocol**

**Quick reference:**
• **Benzodiazepines are first-line**
• Lorazepam 2-4 mg IV/IM q5-15 min PRN
• Diazepam 10-20 mg IV q5-10 min PRN (if no liver disease)

**Do NOT use antipsychotics alone** — lower seizure threshold.

**High-risk features:**
• Prior seizures or DTs
• PAWSS ≥4
• Consider phenobarbital loading`,citation:[6],next:"agit-end",summary:"Withdrawal — benzos first-line. Avoid antipsychotics alone. See Alcohol Withdrawal consult."},{id:"agit-unknown-intox",type:"info",module:2,title:"Unknown Intoxication",body:`**When substance is unclear:**

**Safest single agent: Lorazepam**
• Works for most toxidromes
• Safe in withdrawal
• Minimal cardiovascular effects

**Dosing:**
• Lorazepam 2 mg IV/IM, repeat q5-10 min as needed
• Max: 10-20 mg for severe agitation

**Avoid:** Antipsychotics if stimulant possible (worsen hyperthermia)`,citation:[1],next:"agit-benzo-protocol",summary:"Unknown intoxication — lorazepam safest single agent."},{id:"agit-hallucinogen",type:"info",module:2,title:"Hallucinogen Intoxication",body:`**Usually not violent — reassurance often works**

**Management:**
• Quiet, dark environment
• Calm verbal reassurance
• Benzodiazepine if needed (lorazepam 1-2 mg)

**Avoid:** Antipsychotics — can worsen "bad trip"

**Duration:** LSD effects 8-12 hours; patient will return to baseline`,citation:[1],next:"agit-end",summary:"Hallucinogens — reassurance first, benzos if needed. Avoid antipsychotics."},{id:"agit-psych-path",type:"info",module:2,title:"Primary Psychiatric",body:`**Primary psychosis / mania:**

**Lewy body dementia or Parkinson disease: no haloperidol or droperidol** [10]. See the [Parkinson delirium consult](#/tree/delirium/node/del-parkinsons).

**Preferred agents:**
• Droperidol + midazolam when rapid sedation is needed
• Ziprasidone + midazolam as an atypical antipsychotic combo option
• Haloperidol + lorazepam when local practice favors it
• Olanzapine IM alone when antipsychotic monotherapy is appropriate

**Avoid:** IM olanzapine with parenteral benzodiazepines (IM/IV). If both are needed, separate per local protocol and monitor airway/respirations closely.`,citation:[1,7,10],next:"agit-med-choice",summary:"Primary psychiatric — droperidol + midazolam fastest. No droperidol in Lewy body or Parkinson disease. Olanzapine IM should not be paired with parenteral benzodiazepines."},{id:"agit-undiff-path",type:"info",module:2,title:"Undifferentiated Agitation",body:`**When etiology unclear:**

**Lewy body dementia or Parkinson disease: no haloperidol or droperidol** [10]. See the [Parkinson delirium consult](#/tree/delirium/node/del-parkinsons).

**ACEP Level B recommendation:**
• **Droperidol + midazolam** — fastest, most effective
• Alternative: Atypical antipsychotic + midazolam

**Continue workup in parallel:**
• Labs, glucose, toxicology
• Imaging if indicated
• Reassess once sedation achieved`,citation:[1,10],next:"agit-med-choice",summary:"Undifferentiated — droperidol + midazolam (ACEP Level B). No droperidol in Lewy body or Parkinson disease. Continue workup."},{id:"agit-med-choice",type:"question",module:3,title:"Medication Selection",body:"**Choose sedation approach:**",options:[{label:"Droperidol protocol",description:"Fastest single agent; preferred",next:"agit-droperidol"},{label:"Ketamine protocol",description:"High-threat situations only",next:"agit-ketamine",urgency:"critical"},{label:"Benzodiazepine protocol",description:"Withdrawal, unknown intox, liver disease",next:"agit-benzo-protocol"},{label:"Antipsychotic + Benzo combo",description:"Primary psychiatric",next:"agit-combo-protocol"},{label:"Elderly / Special populations",description:"Reduced doses, specific considerations",next:"agit-elderly"}],summary:"Select medication protocol based on etiology and patient factors."},{id:"agit-droperidol",type:"info",module:3,title:"Droperidol Protocol",body:`**ACEP Level B — Fastest single-agent sedation**

**Lewy body dementia or Parkinson disease: no haloperidol or droperidol** [10]. See the [Parkinson delirium consult](#/tree/delirium/node/del-parkinsons).

**Dosing:**
• [Droperidol](#/drug/droperidol/agitation) 5-10 mg IM/IV
• IV onset: 3-5 min | IM onset: 10-15 min
• Duration: 4-6 hours

**Add midazolam for faster control:**
• Midazolam 5 mg IM/IV

**Reassess at 15 min:**
• Adequate? → Monitor
• Inadequate? → Repeat dose OR add benzo

**Side effects:** QTc prolongation, EPS, hypotension
• **FDA boxed warning:** QT prolongation and torsades reported at or below recommended doses, some fatal. In a 16,546-patient ED cohort torsades was rare (1 case)
• **ECG before dosing;** if agitation makes that impossible, get one as soon as the patient is calm. Label: continue ECG monitoring for 2-3 h after
• **Do not give** with known or suspected QT prolongation (QTc >440 ms male, >450 ms female) or congenital long QT`,citation:[1,7,10],next:"agit-reassess",summary:"Droperidol 5-10 mg IM/IV, add midazolam for speed. Not in Lewy body or Parkinson disease."},{id:"agit-ketamine",type:"info",module:3,title:"Ketamine Protocol",body:`**ACEP Level C — High-threat situations only**

**Indications:**
• Patient actively attacking staff
• Stimulant intoxication with hyperthermia
• Failed other agents

**Dosing:**
• [Ketamine](#/drug/ketamine/agitation) 5 mg/kg IM (max 400 mg)
• OR 1-2 mg/kg IV
• Onset: IM 3-5 min | IV 1-2 min
• Duration: 15-30 min

**REQUIRES:**
• Continuous cardiac monitoring
• Pulse oximetry + capnography
• Airway equipment at bedside

**Adverse effects:**
• Laryngospasm (1-4%)
• Hypersalivation (20%)
• Respiratory depression (2-20%)
• Emergence reactions`,citation:[1,5],next:"agit-reassess",summary:"Ketamine 5 mg/kg IM — high-threat only. Requires airway monitoring.",safetyLevel:"critical"},{id:"agit-benzo-protocol",type:"info",module:3,title:"Benzodiazepine Protocol",body:`**Best for withdrawal, unknown intox, liver disease**

**Lorazepam** (preferred if liver disease):
• [Lorazepam](#/drug/lorazepam/agitation) 2-4 mg IM/IV
• IM onset: 15-30 min | IV onset: 1-3 min
• Can repeat q5-10 min
• Max: 10-20 mg for severe agitation

**Midazolam** (faster IM onset):
• [Midazolam](#/drug/midazolam/agitation) 5 mg IM/IV
• IM onset: 12-15 min (fastest IM benzo)
• Can repeat at 10 min

**Cautions:**
• Respiratory depression (especially + alcohol)
• Elderly: reduce dose 50%`,citation:[1,7],next:"agit-reassess",summary:"Lorazepam 2-4 mg or midazolam 5 mg. Midazolam = faster IM onset."},{id:"agit-combo-protocol",type:"info",module:3,title:"Antipsychotic + Benzo Combo",body:`**For primary psychiatric agitation:**

**Lewy body dementia or Parkinson disease: no haloperidol or droperidol** [10]. See the [Parkinson delirium consult](#/tree/delirium/node/del-parkinsons).

**Option 1 — Droperidol + Midazolam:**
• Droperidol 5 mg IM/IV + Midazolam 5 mg IM/IV
• Fastest evidence-supported combination for severe agitation

**Option 2 — Ziprasidone + Midazolam:**
• Ziprasidone 20 mg IM + Midazolam 5 mg IM
• Onset: 15-20 min

**Option 3 — Haloperidol + Lorazepam:**
• Haloperidol 5 mg IM + Lorazepam 2 mg IM
• Onset: 30-45 min (slower)
• Add diphenhydramine 25-50 mg only when EPS risk is high

**Do NOT combine:** IM olanzapine with parenteral benzodiazepines (IM/IV). Use olanzapine IM as monotherapy or separate per local protocol with close respiratory monitoring.`,citation:[1,7,10],next:"agit-reassess",summary:"Droperidol + midazolam preferred. Lewy body or Parkinson: no haloperidol or droperidol."},{id:"agit-elderly",type:"info",module:3,title:"Elderly / Special Populations",body:`**Age >65 — Reduce ALL doses 30-50%**

**Lewy body dementia or Parkinson disease: no haloperidol or droperidol** [10]. See the [Parkinson delirium consult](#/tree/delirium/node/del-parkinsons).

**Preferred:** Haloperidol 2.5 mg IV/IM
• Less sedating, safer in delirium
• Avoid benzos if possible (worsen delirium)

**Lorazepam max:** 1-2 mg (not 4 mg)

**Higher risk of:**
• Falls
• Oversedation
• Respiratory depression
• Orthostatic hypotension

**ADEPT Framework:** Assess baseline → Diagnose delirium → Evaluate triggers → Prevent complications → Treat medically

**Pregnancy:** Lorazepam/midazolam relatively safer. Involve OB. Avoid physical restraints if possible (IVC compression).`,citation:[4,10],next:"agit-reassess",summary:"Elderly: cut doses 30-50%, haloperidol preferred. Lewy body or Parkinson: no haloperidol or droperidol."},{id:"agit-reassess",type:"question",module:3,title:"Reassess at 15-20 min",body:`**Goal:** Calm but arousable (RASS 0 to -1)

How is the patient responding?`,options:[{label:"Adequate — calm, cooperative",description:"RASS 0 to -1",next:"agit-workup"},{label:"Partial — still agitated",description:"Needs additional dose",next:"agit-rescue"},{label:"Oversedated",description:"RASS -3 or lower, airway concern",next:"agit-oversedation",urgency:"urgent"}],summary:"Target RASS 0 to -1 (calm but arousable). Reassess response."},{id:"agit-rescue",type:"info",module:3,title:"Rescue Sedation",body:`**Inadequate response at 15-20 min:**

**If gave antipsychotic alone:**
→ Add benzodiazepine (midazolam 5 mg or lorazepam 2 mg)

**If gave benzodiazepine alone:**
→ Consider antipsychotic (ziprasidone 20 mg IM)
→ Avoid IM olanzapine after a parenteral benzodiazepine (excessive sedation, cardiorespiratory depression)

**If gave antipsychotic + benzo:**
→ Reassess for organic cause
→ Consider ketamine if safety risk escalates

**Refractory agitation (>10 mg lorazepam/hr or >40 mg/4h):**
→ Consider phenobarbital loading
→ Consider propofol infusion (requires intubation)
→ ICU admission`,citation:[1,5],next:"agit-reassess",summary:"Add complementary agent. If refractory (>40 mg lorazepam/4h), consider phenobarbital or ICU.",safetyLevel:"critical"},{id:"agit-oversedation",type:"info",module:3,title:"Oversedation Management",body:`**Airway first:**

1. **Head positioning** — chin lift, jaw thrust
2. **Suction** if secretions
3. **Supplemental O2** — nasal cannula or BVM
4. **Capnography** — monitor for hypoventilation

**Reversal agents:**
• **Flumazenil** — benzodiazepine reversal
  - 0.2 mg IV, repeat q1 min to max 1 mg
  - ⚠️ Seizure risk if chronic benzo use
• **Naloxone** — if opioid co-ingestion suspected

**If airway compromise:**
→ Intubation`,citation:[1],next:"agit-workup",summary:"Airway management first. Flumazenil for benzo reversal (seizure risk if chronic use).",safetyLevel:"critical"},{id:"agit-physical",type:"info",module:4,title:"Physical Restraint",body:`**Use as BRIDGE to chemical restraint — not standalone treatment**

**Indications:**
• Immediate danger while awaiting medication effect
• Brief restraint during medication administration

**Safe technique:**
• **NEVER prone position** — highest mortality
• Supine with head elevated 30°
• 5-point restraint minimum (wrists, ankles, chest)
• Minimum 5 trained personnel
• Ensure no tight clothing around neck

**Monitoring (Joint Commission):**
• q15 min minimum
• Check distal pulses, skin color
• Reposition every 15-30 min
• Document time of application

**Goal:** Discontinue restraints as soon as chemical sedation effective.`,citation:[1,8],next:"agit-rhabdo",summary:"NEVER prone. Supine with head elevated. Bridge to chemical restraint only.",safetyLevel:"critical"},{id:"agit-rhabdo",type:"info",module:4,title:"Rhabdomyolysis Risk",body:`**High risk in:**
• Prolonged struggling against restraints
• Stimulant intoxication
• Hyperthermia
• Severe agitation

**Monitor for:**
• Dark (cola-colored) urine
• Muscle tenderness
• Weakness

**Labs:** CK, BMP (K+), creatinine

**Treatment:**
• Aggressive IV hydration (target UOP 200-300 mL/hr)
• Monitor K+ (hyperkalemia risk)
• Avoid restraints if possible
• Rapid sedation to stop struggling`,citation:[8],next:"agit-workup",summary:"Rhabdo risk with restraints + stimulants. Check CK, hydrate aggressively."},{id:"agit-excited-delirium",type:"info",module:5,title:"Hyperactive Delirium",body:`**Hyperactive delirium with hyperthermia — HIGH MORTALITY**

**Recognition:**
• Disoriented + combative + altered
• Adrenergic overdrive (tachycardia, hypertension)
• Hyperthermia (>40°C)
• Often: stimulant use (cocaine, meth)

**Immediate management:**
1. **Aggressive cooling** — ice packs, cold fluids, evaporative
2. **Rapid sedation** — benzodiazepines when feasible; ketamine 5 mg/kg IM if immediate safety threat or failed benzos
3. **Large-bore IV × 2** — prepare for massive hydration
4. **Continuous monitoring** — cardiac, pulse ox, capnography
5. **Minimal physical restraint** — prioritize chemical control and avoid prone restraint

**Complications:**
• Sudden cardiac arrest
• Rhabdomyolysis → AKI
• Extreme hyperthermia`,citation:[1,5,9],next:"agit-workup",summary:"Hyperactive delirium = high mortality. Aggressive cooling, rapid sedation, hydration, and close monitoring.",safetyLevel:"critical"},{id:"agit-workup",type:"info",module:6,title:"Complete Evaluation",body:`**Once sedation achieved:**

**Labs:**
• CBC, BMP, glucose, lactate
• Troponin (if tachycardia, hypertension)
• UA, toxicology
• CK if rhabdo concern

**Imaging:**
• CT head if: trauma, focal neuro findings, headache/seizure, anticoagulation/immunosuppression, delirium features, age >45 first psychiatric symptoms, or atypical presentation
• CXR if: hypoxia, aspiration concern

**ECG:**
• QTc (if antipsychotics given)
• Arrhythmia assessment

**Assess for:**
• Underlying medical cause (infection, metabolic)
• Psychiatric history
• Suicide/homicide risk (once able to participate)`,citation:[3],next:"agit-disposition",summary:"Labs, imaging, ECG once sedated. Assess for underlying cause and safety risk."},{id:"agit-disposition",type:"question",module:6,title:"Disposition",body:"**Where does this patient need to go?**",options:[{label:"ICU",description:"Ongoing sedation, airway concern, organ failure risk",next:"agit-icu"},{label:"Inpatient Psychiatry",description:"Primary psychiatric, safety risk",next:"agit-psych-admit"},{label:"Medical Admission",description:"Underlying medical condition",next:"agit-med-admit"},{label:"ED Observation",description:"Mild intoxication, expected to resolve",next:"agit-observe"},{label:"Discharge",description:"Clear benign etiology, safe environment",next:"agit-discharge"}],summary:"Disposition based on etiology, ongoing sedation needs, and safety assessment."},{id:"agit-icu",type:"result",module:6,title:"ICU Admission",body:`**ICU criteria:**
• Ongoing sedation requirements
• Airway concern / intubated
• Rhabdomyolysis with renal injury
• Cardiac arrhythmias
• Hyperactive delirium with hyperthermia
• Refractory agitation (phenobarbital/propofol infusion)`,recommendation:"Admit to ICU for ongoing monitoring and management.",confidence:"definitive",citation:[1],summary:"ICU for ongoing sedation, airway, rhabdo, arrhythmia, or refractory agitation."},{id:"agit-psych-admit",type:"result",module:6,title:"Psychiatric Admission",body:`**Psychiatric admission if:**
• Primary psychiatric etiology confirmed
• Ongoing safety risk (suicidal, homicidal)
• Unable to care for self

**Requires medical stability assessment first:**
→ [Psych Medical Stability](#/tree/medical-clearance-psych)`,recommendation:"Admit to inpatient psychiatry after medical clearance.",confidence:"definitive",citation:[1],summary:"Psychiatric admission for primary psych with ongoing safety risk."},{id:"agit-med-admit",type:"result",module:6,title:"Medical Admission",body:`**Medical admission if:**
• Underlying medical condition requiring treatment
  - Sepsis, DKA, stroke, etc.
• Delirium requiring ongoing workup
• Withdrawal requiring monitored taper`,recommendation:"Admit to medicine or appropriate specialty service.",confidence:"definitive",citation:[1],summary:"Medical admission for underlying condition (sepsis, metabolic, withdrawal)."},{id:"agit-observe",type:"result",module:6,title:"ED Observation",body:`**Observation if:**
• Mild intoxication expected to resolve
• Awaiting sobriety for complete assessment
• Unclear etiology, low acuity

**Reassess when sober:**
• Complete psychiatric assessment
• Safety evaluation
• Disposition planning`,recommendation:"Observe in ED until sober, then reassess.",confidence:"recommended",citation:[1],summary:"Observe until sober, then complete assessment and disposition."},{id:"agit-discharge",type:"result",module:6,title:"Discharge",body:`**Discharge if:**
• Clear benign etiology (mild intoxication, resolved)
• No safety concerns
• Safe environment
• Reliable follow-up available

**Provide:**
• Follow-up appointment
• Crisis resources (988 Suicide & Crisis Lifeline)
• Return precautions`,recommendation:"Discharge with follow-up and crisis resources.",confidence:"recommended",citation:[1],summary:"Discharge if benign etiology, safe, with follow-up arranged."},{id:"agit-end",type:"result",module:6,title:"Management Complete",body:`Patient managed per protocol.

**Key reminders:**
• Document all interventions
• Debrief with team
• Review for quality improvement`,recommendation:"Document interventions and debrief with team.",confidence:"recommended",citation:[1],summary:"Document interventions, debrief, review for QI."}],c=["Assessment & Safety","Etiology","Medications","Physical Restraint","Hyperactive Delirium","Workup & Disposition"],d=[{num:1,text:"Thiessen MEW, et al. Clinical Policy: Critical Issues in the Evaluation and Management of Adult Out-of-Hospital or Emergency Department Patients Presenting With Severe Agitation. Ann Emerg Med. 2024;83(1):e1-e30. https://pubmed.ncbi.nlm.nih.gov/38105109/"},{num:2,text:"Richmond JS, et al. Verbal De-escalation of the Agitated Patient: Consensus Statement of the American Association for Emergency Psychiatry Project BETA De-escalation Workgroup. West J Emerg Med 2012;13:17-25."},{num:3,text:"Wilson MP, et al. The Psychopharmacology of Agitation: Consensus Statement of the American Association for Emergency Psychiatry Project BETA. West J Emerg Med 2012;13:26-34."},{num:4,text:"Shenvi C, et al. Managing Delirium and Agitation in the Older ED Patient: The ADEPT Tool. Ann Emerg Med 2020;75:136-45."},{num:5,text:"ACEP Task Force Report on Hyperactive Delirium with Severe Agitation in Emergency Settings. 2021."},{num:6,text:"ASAM Clinical Practice Guideline on Alcohol Withdrawal Management. 2020."},{num:7,text:"Klein LR, Driver BE, et al. Intramuscular Midazolam, Olanzapine, Ziprasidone, or Haloperidol for Treating Acute Agitation in the Emergency Department. Ann Emerg Med 2018;72(4):374-385. https://pubmed.ncbi.nlm.nih.gov/29885904/"},{num:8,text:"Strote J, Walsh M, Auerbach D, Burns T, Maher P. Medical conditions and restraint in patients experiencing excited delirium. Am J Emerg Med 2014;32(9):1093-6."},{num:9,text:'ACEP. ACEP Reaffirms Positions on Hyperactive Delirium. 2023; ACMT. Position Statement: End the Use of the Term "Excited Delirium." J Med Toxicol. 2023;19(3):310-312.'},{num:10,text:"Haloperidol injection (haloperidol lactate) prescribing information, Contraindications: Parkinson disease and dementia with Lewy bodies. DailyMed, National Library of Medicine. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=65df5d2d-79aa-41d4-866a-566e520320f7"}],e=a.length;export{e as ACUTE_AGITATION_NODE_COUNT,a as ACUTE_AGITATION_NODES,c as ACUTE_AGITATION_MODULE_LABELS,b as ACUTE_AGITATION_CRITICAL_ACTIONS,d as ACUTE_AGITATION_CITATIONS};
