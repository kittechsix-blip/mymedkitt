import"./shared-qab3xfew.js";var a=[{id:"brugada-start",type:"info",module:1,title:"Brugada Syndrome",body:`**Brugada Summary** — inherited channelopathy with SCD risk.

**Brugada syndrome (BrS)** is an inherited sodium channelopathy causing distinctive ECG patterns and ventricular fibrillation risk.

**Key features:**
• **Type 1 ECG pattern** = diagnostic (coved ST elevation ≥2mm in V1-V3)
• Male predominance (8:1)
• Mean age of events: ~40 years
• Often presents with syncope, VF, or sudden death
• Risk is highest after cardiac arrest or arrhythmic syncope; asymptomatic patients have lower but nonzero risk

**Triggers:**
• Fever (most common)
• Sodium channel blocking drugs
• Vagal stimulation, large meals
• Cocaine use`,citation:[1,2],calculatorLinks:[{id:"brugada-shanghai",label:"Shanghai Score"},{id:"brugada-drugs-avoid",label:"Drugs to Avoid"}],next:"brugada-presentation",summary:"Inherited channelopathy SCD risk — Type 1 coved ST >=2mm V1-V3 diagnostic"},{id:"brugada-presentation",type:"question",module:1,title:"Clinical Presentation",body:`**How did this patient present?**

**High-risk presentations:**
• Cardiac arrest/VF
• Syncope (especially nocturnal or at rest)
• Nocturnal agonal breathing

**Incidental findings:**
• ECG obtained for other reason
• Family screening
• Pre-operative evaluation

**Consider Brugada if:**
• Young patient with unexplained syncope
• Family history of sudden death <45 years
• Syncope with fever`,citation:[1,2],options:[{label:"Cardiac arrest / VF",description:"Resuscitated or ongoing",next:"brugada-arrest"},{label:"Syncope / Near-syncope",description:"Concerning for arrhythmic cause",next:"brugada-syncope"},{label:"Incidental ECG finding",description:"Asymptomatic, ECG abnormality noted",next:"brugada-ecg-patterns"},{label:"Known Brugada with complication",description:"Fever, ICD shocks, medication concern",next:"brugada-known-complication"}],summary:"Arrest, syncope rest/sleep, or incidental ECG — determine type"},{id:"brugada-ecg-patterns",type:"info",module:2,title:"ECG Pattern Types",body:`**Brugada ECG Patterns:**

**Type 1 (Coved) — DIAGNOSTIC**
• Coved ST elevation ≥2mm in ≥1 lead (V1-V3)
• Followed by T-wave inversion
• Concave or straight ST descent below baseline
• **This is the ONLY diagnostic pattern**

**Type 2 (Saddleback) — SUGGESTIVE ONLY**
• Saddleback ST elevation ≥0.5mm
• J-point elevation ≥1mm
• Positive or biphasic T wave
• Requires provocation test if clinical suspicion

**Type 3 — No longer considered diagnostic**
• Now considered normal variant

**Tip: Use HIGH precordial leads**
• Place V1/V2 in 2nd or 3rd intercostal space
• Increases sensitivity for detecting patterns`,images:[{src:"images/brugada/brugada-type1-ecgpedia.png",alt:"12-lead ECG showing Brugada Type 1 coved ST elevation pattern. Leads labeled V5 and V6 are V1 and V2 recorded one rib space higher, not lateral leads.",note:"On this tracing, leads V5 and V6 are V1 and V2 recorded one rib space higher. These are not lateral changes.",sourceUrl:"https://commons.wikimedia.org/wiki/File:Brugada_syndrome_type1_example1_(CardioNetworks_ECGpedia).png",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/",caption:"Brugada Type 1 pattern: coved ST elevation in right precordial leads. CardioNetworks ECGpedia / P.G. Postema, CC BY-SA 3.0, Wikimedia Commons."},{src:"images/brugada/brugada-type2-ecgpedia.png",alt:"12-lead ECG showing Brugada Type 2 saddleback ST elevation pattern. Leads labeled V5 and V6 are V1 and V2 recorded one rib space higher, not lateral leads.",note:"On this tracing, leads V5 and V6 are V1 and V2 recorded one rib space higher. These are not lateral changes.",sourceUrl:"https://commons.wikimedia.org/wiki/File:Brugada_syndrome_type2_example1_(CardioNetworks_ECGpedia).png",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/",caption:"Brugada Type 2 saddleback pattern: suggestive, not diagnostic without conversion to Type 1. CardioNetworks ECGpedia, CC BY-SA 3.0, Wikimedia Commons."},{src:"images/brugada/brugada-ecg-patterns.jpg",alt:"Brugada syndrome ECG pattern in precordial leads V1 V2 and V3",caption:"Typical Type 1 Brugada pattern in V1-V3. PeaBrainC, CC BY-SA 4.0, Wikimedia Commons."}],citation:[2,3],calculatorLinks:[{id:"brugada-shanghai",label:"Shanghai Score"}],next:"brugada-phenocopy-check",summary:"Only Type 1 coved diagnostic — high precordial leads increase sensitivity",skippable:!0},{id:"brugada-phenocopy-check",type:"question",module:2,title:"Rule Out Brugada Phenocopies",body:`**Brugada phenocopies** mimic BrS but are caused by reversible conditions.

**Check for:**

**Metabolic:**
• Hyperkalemia (most common)
• Hyponatremia, hypocalcemia
• Hypothermia, acidosis

**Structural:**
• Pulmonary embolism
• Anterior MI / RV infarct
• Myocarditis, pericarditis

**Mechanical:**
• Tension pneumothorax
• Mediastinal mass

**Technical:**
• Lead misplacement (V1/V2 too high)

**Phenocopy resolves with treatment of underlying cause.**

Any reversible cause identified?`,citation:[3,4],options:[{label:"Yes — reversible cause found",description:"Treat underlying condition",next:"brugada-phenocopy-manage"},{label:"No — true Brugada suspected",description:"Continue workup",next:"brugada-shanghai-assessment"},{label:"Unclear — need workup",description:"Labs and imaging needed",next:"brugada-phenocopy-workup"}],summary:"Rule out hyperK, PE, hypothermia, MI — phenocopy resolves with treatment"},{id:"brugada-phenocopy-manage",type:"info",module:2,title:"Brugada Phenocopy",body:`**Brugada Phenocopy — Treat Underlying Cause**

**Management:**
• Correct the underlying condition
• ECG pattern should resolve
• Repeat ECG after correction

**If phenocopy:**
• No long-term Brugada management needed
• No ICD indication
• No drug restrictions

**If pattern persists after correction:**
• May have true BrS unmasked by stressor
• Proceed with Brugada evaluation
• EP consultation recommended

**Document:**
• Pre- and post-treatment ECGs
• Clear diagnosis of phenocopy vs true BrS`,citation:[4],next:void 0,summary:"Treat cause, repeat ECG — if resolves, no Brugada management needed",skippable:!0},{id:"brugada-phenocopy-workup",type:"info",module:2,title:"Phenocopy Workup",body:`**Labs to rule out phenocopies:**

• BMP (K+, Na+, Ca++, glucose)
• Magnesium
• ABG/VBG (acidosis)
• Troponin (MI)
• D-dimer if PE suspected

**Imaging:**
• CXR (pneumothorax, mediastinal mass)
• Echo (RV strain, pericardial effusion)

**Temperature:**
• Check for hypothermia or fever

**If all negative:**
• True Brugada syndrome likely
• Proceed with Shanghai score assessment

**If positive:**
• Treat condition, repeat ECG
• Pattern should resolve`,citation:[3,4],next:"brugada-shanghai-assessment",summary:"BMP, Mg, ABG, troponin, CXR, echo — rule out mimics",skippable:!0},{id:"brugada-shanghai-assessment",type:"info",module:2,title:"Shanghai Score Assessment",body:`**Shanghai Diagnostic Score for Brugada Syndrome:**

| Component | Points |
|-----------|--------|
| **ECG** | |
| Spontaneous Type 1 | 3.5 |
| Fever-induced Type 1 | 3.0 |
| Drug-induced Type 1 | 2.0 |
| **Clinical** | |
| Cardiac arrest / documented VF | 3.0 |
| Nocturnal agonal breathing | 2.0 |
| Suspected arrhythmic syncope | 2.0 |
| Unclear syncope | 1.0 |
| AF/flutter <30 years | 0.5 |
| **Family History** | |
| 1st/2nd degree relative with BrS | 2.0 |
| Suspicious SCD in relative | 1.0 |
| Unexplained SCD <45y (neg autopsy) | 0.5 |
| **Genetics** | |
| Pathogenic SCN5A variant | 0.5 |

**Interpretation:**
• **≥3.5** = Probable/Definite BrS
• **2-3** = Possible BrS
• **<2** = Non-diagnostic`,citation:[2,3],calculatorLinks:[{id:"brugada-shanghai",label:"Shanghai Score"}],next:"brugada-risk-stratification",summary:"Shanghai >=3.5 = probable/definite BrS — systematic scoring",skippable:!0},{id:"brugada-syncope",type:"info",module:3,title:"Syncope Evaluation",body:`**Syncope in suspected Brugada:**

**High-risk features (arrhythmic syncope):**
• Occurs at rest or during sleep
• No prodrome (sudden loss of consciousness)
• Associated with palpitations
• Brief duration
• Nocturnal occurrence

**Lower-risk features:**
• Clear vasovagal trigger
• Typical prodrome (nausea, diaphoresis)
• Prolonged standing
• Situational (micturition, defecation)

**If Type 1 ECG + arrhythmic syncope:**
• **High-risk combination**
• ICD discussion warranted (Class IIa)
• Admit for monitoring
• EP consultation`,citation:[1,5],next:"brugada-risk-stratification",summary:"Rest/sleep syncope without prodrome = high-risk arrhythmic syncope"},{id:"brugada-arrest",type:"info",module:3,title:"Cardiac Arrest / VF",body:`**Cardiac arrest with suspected Brugada:**

**Immediate management:**
• Standard ACLS
• Post-arrest care if ROSC

**⚠️ AVOID in resuscitation:**
• Amiodarone (may worsen BrS)
• Procainamide
• Flecainide

**If VF refractory:**
• Consider isoproterenol (suppresses VF in BrS)

**Post-ROSC:**
• 12-lead ECG (Type 1 pattern?)
• Continuous monitoring
• Check temperature (fever-induced?)
• EP consultation STAT

**ICD indication:**
• **Class I** — Survivors of cardiac arrest from VF
• Essentially all survivors should receive ICD`,citation:[1,5],next:"brugada-risk-stratification",summary:"AVOID amiodarone Brugada VF — isoproterenol for refractory",safetyLevel:"critical"},{id:"brugada-risk-stratification",type:"question",module:3,title:"Risk Stratification",body:`**Risk factors for SCD in Brugada:**

**High risk:**
• Prior cardiac arrest (highest)
• Documented spontaneous sustained VT
• Arrhythmic syncope + spontaneous Type 1 ECG

**Intermediate risk:**
• Spontaneous Type 1 ECG (vs drug-induced)
• Family history of SCD
• QRS fragmentation
• Inducible VF on EPS (controversial)

**Lower risk:**
• Drug-induced only pattern
• Asymptomatic
• No family history

**Annual event rates:**
• Asymptomatic: ~0.5%
• Prior syncope: ~1.9%
• Prior arrest: much higher

What is this patient's risk category?`,citation:[5,6],options:[{label:"High risk (arrest, VT, arrhythmic syncope)",description:"ICD indicated",next:"brugada-icd-indication"},{label:"Intermediate risk (symptoms, family hx)",description:"Risk/benefit discussion",next:"brugada-intermediate-risk"},{label:"Low risk (asymptomatic, drug-induced only)",description:"Observation appropriate",next:"brugada-low-risk"}],summary:"Prior arrest highest — Type 1 + arrhythmic syncope = ICD discussion"},{id:"brugada-icd-indication",type:"info",module:3,title:"ICD Indications",body:`**ICD Recommendations (2022 ESC Guidelines):**

**Class I (Definite):**
• Survivors of cardiac arrest from VF/sustained VT
• Documented spontaneous sustained VT

**Class IIa (Reasonable):**
• Spontaneous Type 1 ECG + arrhythmic syncope
• Spontaneous Type 1 ECG + ≥2 multiparametric risk factors

**Class III (Not Recommended):**
• Asymptomatic with drug-induced only pattern
• Type 2/3 pattern alone

**Disposition:**
• Admit to telemetry
• EP consultation for ICD discussion
• Continue cardiac monitoring
• Aggressive fever control if present`,citation:[1,5],next:"brugada-disposition",summary:"ICD Class I VF/VT survivors — IIa Type 1 + arrhythmic syncope"},{id:"brugada-intermediate-risk",type:"info",module:3,title:"Intermediate Risk Management",body:`**Intermediate risk Brugada — shared decision making:**

**Options:**

**1. ICD implantation**
• Definitive protection against SCD
• Complications: inappropriate shocks, infection, lead issues
• Lifelong device management

**2. Quinidine therapy**
• Class IIa indication
• 88% effective at suppressing VF induction
• Side effects: GI, thrombocytopenia
• Availability issues in some regions

**3. Close surveillance**
• Lifestyle modifications
• Aggressive fever treatment
• Drug avoidance
• Regular EP follow-up
• Consider implantable loop recorder

**Factors favoring ICD:**
• Spontaneous Type 1 (not drug-induced)
• Strong family history SCD
• Syncope of any type
• QRS fragmentation on ECG`,citation:[5,6],next:"brugada-disposition",summary:"ICD vs quinidine vs surveillance — Type 1 favors ICD",skippable:!0},{id:"brugada-low-risk",type:"info",module:3,title:"Low Risk / Asymptomatic",body:`**Asymptomatic Brugada — observation appropriate:**

**Annual event rate: ~0.5%** (vs 0.4% background mortality)

**Management:**
• Lifestyle modifications
• Aggressive fever treatment (antipyretics immediately)
• Drug avoidance list (provide to patient)
• Avoid cocaine, cannabis, excessive alcohol
• EP follow-up for ongoing risk assessment

**Patient education:**
• Symptoms to watch for (syncope, palpitations)
• Fever management protocol
• Drug list for all providers (anesthesia, dental)
• Family screening discussion

**Follow-up:**
• Outpatient EP referral
• Consider genetic testing
• Periodic risk reassessment`,citation:[5,6],calculatorLinks:[{id:"brugada-drugs-avoid",label:"Drugs to Avoid"}],next:"brugada-disposition",summary:"Asymptomatic ~0.5%/yr — fever treatment and drug avoidance list",skippable:!0},{id:"brugada-known-complication",type:"question",module:4,title:"Known Brugada — Complication Type",body:`**Patient with known Brugada syndrome presenting with complication:**

What is the presenting issue?`,citation:[1],options:[{label:"Fever",description:"Can unmask/worsen pattern",next:"brugada-fever"},{label:"ICD shocks",description:"Single or multiple",next:"brugada-icd-shocks"},{label:"Electrical storm",description:"≥3 VF/VT episodes per day",next:"brugada-storm"},{label:"Medication concern",description:"Exposed to contraindicated drug",next:"brugada-drug-exposure"}],summary:"Known Brugada: fever, ICD shocks, storm, or drug exposure"},{id:"brugada-fever",type:"info",module:4,title:"Fever Management",body:`**Fever in Brugada Syndrome — TREAT AGGRESSIVELY**

**Why fever is dangerous:**
• Temperature-sensitive sodium channels (SCN5A)
• Fever unmasks Type 1 pattern 20× more frequently
• 40% recurrence rate with subsequent fevers
• Can trigger VF

**Management protocol:**

**1. Aggressive antipyresis:**
• Acetaminophen 1000 mg q6h (IV if available)
• Ibuprofen 400-600 mg q6h (if no contraindications)
• **Do not wait for high fever — treat early**

**2. External cooling if refractory:**
• Cooling blankets
• Ice packs to axillae/groin
• Arctic Sun device if available

**3. Continuous cardiac monitoring**

**4. Treat underlying cause** (infection, etc.)

**Admission criteria:**
• Febrile patient without ICD → ADMIT
• New Type 1 pattern with fever → ADMIT
• History of fever-triggered events → ADMIT`,citation:[7,8],next:"brugada-disposition",summary:"Fever unmasks Type 1 20x — antipyretics and cooling aggressively",safetyLevel:"warning"},{id:"brugada-icd-shocks",type:"question",module:4,title:"ICD Shocks",body:`**ICD shocks in Brugada patient:**

**Assess:**
• Number of shocks in past 24 hours
• Circumstances (fever, medication, activity)
• Symptoms before shocks

**Device interrogation needed** to confirm:
• Appropriate vs inappropriate shocks
• VF/VT vs SVT vs artifact

How many shocks in the past 24 hours?`,citation:[1,8],options:[{label:"1-2 shocks",description:"May be appropriate therapy",next:"brugada-few-shocks"},{label:"≥3 shocks (electrical storm)",description:"Urgent intervention needed",next:"brugada-storm"}],summary:"Device interrogation needed — appropriate vs inappropriate changes mgmt"},{id:"brugada-few-shocks",type:"info",module:4,title:"Isolated ICD Shocks",body:`**1-2 ICD shocks — evaluation:**

**Immediate:**
• Continuous cardiac monitoring
• 12-lead ECG
• Check temperature (fever?)
• Review medications
• Magnet available at bedside

**Device interrogation (EP/cardiology):**
• Confirm appropriate vs inappropriate
• Review stored episodes
• Check lead integrity

**If appropriate shocks (VF terminated):**
• Assess for triggers (fever, drugs, ischemia)
• May need medication adjustment
• Admit for observation

**If inappropriate shocks (SVT, artifact, lead issue):**
• Address underlying cause
• May need reprogramming
• Consider lead revision if fractured`,citation:[8],next:"brugada-disposition",summary:"1-2 shocks: telemetry, ECG, temp, meds review, await interrogation"},{id:"brugada-storm",type:"info",module:4,title:"Electrical Storm Protocol",body:`**Electrical Storm (≥3 VF/VT episodes/day) — EMERGENCY**

**First-line: ISOPROTERENOL**

**Mechanism:** Increases HR → decreases J-point → suppresses VF

**Protocol:**
• **Bolus:** 1-2 mcg IV
• **Infusion:** 0.15-2.0 mcg/min
• **Target:** 20% increase in heart rate
• **Duration:** Continue until stable (mean 24±13 days)

**Add QUINIDINE when stable:**
• 200 mg PO TID → increase to 400 mg TID
• Allows weaning of isoproterenol in 24-48h

**❌ DO NOT USE:**
• **Beta-blockers** — ineffective
• [Amiodarone](#/drug/amiodarone/cardiac arrest) — may worsen
• **Lidocaine** — ineffective
• **Flecainide/propafenone** — will worsen

**If refractory:**
• Catheter ablation (RVOT epicardial substrate)
• Consult EP urgently`,citation:[8,9],calculatorLinks:[{id:"brugada-vf-storm",label:"VF Storm Protocol"}],next:"brugada-disposition",summary:"Isoproterenol for storm — NO beta-blockers or amiodarone",safetyLevel:"critical"},{id:"brugada-drug-exposure",type:"info",module:4,title:"Drug Exposure Management",body:`**Exposed to contraindicated medication:**

**Immediate actions:**
• Discontinue offending agent
• Continuous cardiac monitoring
• Serial 12-lead ECGs
• Check for Type 1 pattern unmasking

**High-risk drugs (AVOID):**
• Class 1A/1C antiarrhythmics
• Tricyclic antidepressants
• Lithium
• Cocaine
• Flecainide, propafenone, procainamide

**Monitoring duration:**
• Depends on drug half-life
• Ajmaline: minutes
• Procainamide: 3-4 hours
• Flecainide: 20 hours
• TCAs: 24+ hours

**If VF/VT develops:**
• Isoproterenol protocol
• ACLS (avoid amiodarone)`,citation:[7,8],calculatorLinks:[{id:"brugada-drugs-avoid",label:"Drugs to Avoid"}],next:"brugada-disposition",summary:"Stop agent, continuous monitoring — duration per drug half-life",safetyLevel:"warning"},{id:"brugada-disposition",type:"info",module:5,title:"Disposition",body:`**Admission Criteria:**

**ADMIT to telemetry/ICU:**
• Cardiac arrest / VF survivor
• Electrical storm
• New Type 1 ECG with syncope or concerning symptoms
• Febrile Brugada patient without ICD
• Multiple ICD shocks
• Drug exposure with ECG changes

**May discharge with close EP follow-up:**
• Asymptomatic incidental finding
• Drug-induced only pattern (confirmed)
• Known Brugada, routine visit, no acute issue
• Stable with ICD, single appropriate shock, no ongoing arrhythmia

**Discharge requirements:**
• Drug avoidance list provided
• Fever management instructions
• Return precautions (syncope, palpitations)
• EP appointment scheduled
• Family screening discussed`,citation:[1,5],calculatorLinks:[{id:"brugada-drugs-avoid",label:"Drugs to Avoid"}],next:void 0,summary:"Admit: arrest, storm, febrile no ICD, Type 1+syncope, drug list"}],b=[{text:"Type 1 ECG (coved ST elevation ≥2mm in V1-V3) is DIAGNOSTIC - Types 2/3 are NOT diagnostic",nodeId:"brugada-ecg-patterns"},{text:"Use high precordial leads (V1/V2 in 2nd or 3rd intercostal space) to increase sensitivity",nodeId:"brugada-ecg-patterns"},{text:"Rule out Brugada phenocopies: hyperkalemia, PE, RV infarct, hypothermia (pattern resolves when treated)",nodeId:"brugada-phenocopy-check"},{text:"Aggressive fever control with acetaminophen/ibuprofen + cooling measures (fever unmasks Type 1)",nodeId:"brugada-fever"},{text:"Isoproterenol for VF storm; treat fever, stop triggers, correct electrolytes.",nodeId:"brugada-storm"},{text:"Avoid sodium channel blockers and other high-risk drugs; use the drug avoidance tool.",nodeId:"brugada-drug-exposure"},{text:"ICD for cardiac arrest survivors or Type 1 with arrhythmic syncope.",nodeId:"brugada-icd-indication"},{text:"EP consult for all symptomatic patients or confirmed Type 1 pattern",nodeId:"brugada-disposition"},{text:"Family screening for first-degree relatives (ECG ± genetic testing)",nodeId:"brugada-disposition"},{text:"Shanghai Score ≥3.5 points = probable/definite diagnosis",nodeId:"brugada-shanghai-assessment"}],c=[{num:1,text:"2022 ESC Guidelines for ventricular arrhythmias and prevention of sudden cardiac death. Eur Heart J. 2022;43(40):3997-4126."},{num:2,text:"Priori SG, et al. HRS/EHRA/APHRS Expert Consensus on Inherited Primary Arrhythmia Syndromes. Heart Rhythm. 2013;10(12):1932-1963."},{num:3,text:"Probst V, et al. Shanghai Score System for Diagnosis of Brugada Syndrome. JACC Clin Electrophysiol. 2018;4(6):742-750."},{num:4,text:"Anselm DD, et al. Brugada phenocopy: a new electrocardiogram phenomenon. World J Cardiol. 2014;6(3):81-86."},{num:5,text:"Antzelevitch C, et al. Brugada syndrome: report of the second consensus conference. Circulation. 2005;111(5):659-670."},{num:6,text:"Sieira J, et al. Prognostication in Brugada syndrome using right ventricular programmed stimulation. Circ Arrhythm Electrophysiol. 2015;8(5):1140-1147."},{num:7,text:"Postema PG, et al. Drugs and Brugada syndrome: consensus report. Heart Rhythm. 2009;6(11):1335-1341."},{num:8,text:"Nademanee K, et al. Isoproterenol in Brugada syndrome: prevention of ventricular fibrillation. Circulation. 2000;102(11):1307-1310."},{num:9,text:"Pappone C, et al. Epicardial ablation in Brugada syndrome. Circ Arrhythm Electrophysiol. 2017;10(6):e005053."}],d=a.length,e=["Recognition","ECG Patterns","Risk Stratification","Acute Management","Disposition"];export{d as BRUGADA_SYNDROME_NODE_COUNT,a as BRUGADA_SYNDROME_NODES,e as BRUGADA_SYNDROME_MODULE_LABELS,b as BRUGADA_SYNDROME_CRITICAL_ACTIONS,c as BRUGADA_SYNDROME_CITATIONS};
