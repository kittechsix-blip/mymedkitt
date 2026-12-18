import"./shared-r8sky361.js";var a=[{num:1,text:"ACEP Now. How to Tell Whether a Psychiatric Emergency is Due to Disease or Psychological Illness. September 2017."},{num:2,text:"Anderson EL, et al. AAEP Task Force on Medical Clearance Part I: Introduction, Review and Evidence-Based Guidelines. West J Emerg Med. 2017;18(2):235-242."},{num:3,text:"Wilson MP, et al. AAEP Task Force on Medical Clearance Part II: Controversies over Medical Assessment and Consensus Recommendations. West J Emerg Med. 2017;18(4):640-646."},{num:4,text:"Olshaker JS, Browne B, Jerrard DA, Prendergast H, Stair TO. Medical clearance and screening of psychiatric patients in the emergency department. Acad Emerg Med. 1997;4(2):124-128. PMID: 9043539."},{num:5,text:"Henneman PL, et al. Prospective evaluation of ED medical clearance for 100 patients with new-onset psychiatric symptoms. Ann Emerg Med. 1994;24(4):672-677."},{num:6,text:"Han JH, et al. Delirium in older emergency department patients: recognition, risk factors, and psychomotor subtypes. Acad Emerg Med. 2009;16(3):193-200."},{num:7,text:"ACEP Clinical Policy: Critical Issues in the Diagnosis and Management of the Adult Psychiatric Patient in the Emergency Department. Ann Emerg Med. 2017;69(4):480-498."},{num:8,text:"Chennapan K, et al. Medical Screening of Mental Health Patients in the Emergency Department: A Systematic Review. J Emerg Med. 2018;55(6):799-812."},{num:9,text:"Inouye SK, et al. Clarifying confusion: the confusion assessment method. Ann Intern Med. 1990;113(12):941-948."},{num:10,text:"Journal of Urgent Care Medicine. Psychiatric Manifestations of Organic Disease: Don't Get Fooled. 2021."},{num:11,text:"ACEP. Statement withdrawing approval of the 2009 White Paper Report on Excited Delirium Syndrome. Adopted by ACEP Council October 8, 2023; confirmed by Board of Directors October 12, 2023. Preferred terminology per ACEP Task Force Report on Hyperactive Delirium with Severe Agitation in Emergency Settings (Board-approved June 23, 2021). https://www.acep.org/news/acep-newsroom-articles/aceps-position-on-hyperactive-delirium"},{num:12,text:"Lee S, Carpenter CR, Han JH, et al. GRADE-Based Clinical Practice Guidelines for Emergency Department Delirium Risk Stratification, Screening, and Brain Imaging in Older Patients With Suspected Delirium (Geriatric ED Guidelines 2.0). Acad Emerg Med. 2026. doi:10.1111/acem.70167. PMID: 41146403."},{num:13,text:"Carpenter CR, Hammouda N, Linton EA, et al. Delirium detection in the emergency department: a diagnostic accuracy meta-analysis of history, physical examination, laboratory tests, and screening instruments. Acad Emerg Med. 2024;31(5):488-506. doi:10.1111/acem.14935."},{num:14,text:"ACEP Clinical Policies Subcommittee. Clinical Policy: Critical Issues in the Evaluation and Management of Adult Out-of-Hospital or Emergency Department Patients Presenting With Severe Agitation. Ann Emerg Med. 2024;83(1):e1-e30. doi:10.1016/j.annemergmed.2023.09.010. PMID: 38105109."}],b=[{text:"Obtain complete vital signs on every behavioral patient (abnormal VS are the best clue to organic cause)",nodeId:"ovp-vital-signs"},{text:"Check fingerstick glucose immediately (hypoglycemia can mimic any psychiatric presentation)",nodeId:"ovp-start"},{text:"Screen for red flags: new-onset symptoms, age >45 without psych history, abnormal vitals, focal deficits",nodeId:"ovp-red-flags"},{text:"Obtain collateral history: family, prior records, EMS - baseline mental status is critical",nodeId:"ovp-history"},{text:"Consider delirium in ALL elderly patients with behavioral change (missed 76% of the time)",nodeId:"ovp-delirium"},{text:"Do NOT use routine labs for all psychiatric patients - selective testing based on clinical findings",nodeId:"ovp-workup"}],c=["Initial Assessment","History & Red Flags","Organic Mimics","Targeted Workup","Psychiatric Assessment","Disposition"],d=[{id:"ovp-start",type:"info",module:1,title:"Organic vs Psychiatric Emergency",body:`[Quick Reference: Red Flags for Organic Cause](#/info/ovp-red-flags-summary)

**The Challenge:** 19-80% of presentations attributed to psychiatric illness have an underlying medical cause. Missed medical diagnosis rates: **8-48%** in EDs, with highest rates in first presentations.

**Key Principle:** The approach to behavioral complaints should be the same as general medical conditions: ABCs, thorough history (including collateral), physical exam, and **selective** testing.

**History is most sensitive:** Olshaker et al (1997) showed complete history was **94% sensitive** for identifying medical conditions - more than physical exam or lab tests.

**This consult guides:** Differentiating organic from psychiatric causes, targeted workup, and safe disposition.`,citation:[1,2,4],next:"ovp-vital-signs",summary:"Medical causes underlie 19-80% of behavioral presentations - history is 94% sensitive"},{id:"ovp-vital-signs",type:"question",module:1,title:"Vital Signs Assessment",body:`**Complete vital signs are mandatory** - only 50% of psych patients have full VS documented.

**SMART Protocol thresholds:**
• Temp >100.4°F (38°C) or <96.8°F (36°C)
• HR <50 or >100
• BP <100 systolic or >180/110 (x2, 15 min apart)
• RR <8 or >22
• SpO2 <95% on room air

**Fingerstick glucose** - the "6th vital sign." Hypoglycemia can mimic ANY psychiatric presentation from catatonia to mania.

Any vital sign abnormality **must be explained and addressed** before psychiatric disposition.`,citation:[2,3],options:[{label:"All vital signs normal",description:"Proceed to history and red flag assessment",next:"ovp-history"},{label:"Abnormal vital signs",description:"Organic cause more likely - requires medical workup",next:"ovp-abnormal-vs",urgency:"urgent"},{label:"Hypoglycemia (glucose <60)",description:"Treat immediately with D50W",next:"ovp-hypoglycemia",urgency:"critical"}],summary:"Abnormal vital signs suggest organic cause - all must be explained before psych disposition"},{id:"ovp-abnormal-vs",type:"info",module:1,title:"Abnormal Vital Signs",body:`**Abnormal vitals strongly suggest organic etiology.** Do NOT attribute to "anxiety" without investigation.

**Fever + behavioral change:**
• Infection (UTI most common in elderly, meningitis, encephalitis)
• Neuroleptic malignant syndrome (NMS)
• Serotonin syndrome
• Thyroid storm
• **Hyperactive delirium with severe agitation** — hyperthermia + severe agitation + altered mental status + metabolic derangement. This is a true life threat: cool aggressively, sedate, check K+/lactate/CK, and watch for rhabdomyolysis and arrest.

⚠️ **Terminology:** do NOT chart "excited delirium." ACEP withdrew its 2009 excited-delirium white paper on 12 Oct 2023 and states the term should not be used clinically or in expert testimony. AMA, APA, AAEM, NAME, and ACMT have all disavowed it. The accepted descriptor is **hyperactive delirium with severe agitation** (ACEP Task Force Report, June 2021).

**Tachycardia:**
• Sympathomimetic toxidrome
• Alcohol/benzo withdrawal
• Thyrotoxicosis
• PE (panic overlap)
• Pheochromocytoma (mimics panic)

**Hypertension:**
• Stimulant intoxication
• Withdrawal syndromes
• Hypertensive encephalopathy

**Hypoxia:**
• PE, pneumonia, aspiration
• CO toxicity (multiple patients same location)

Proceed with targeted workup based on vital sign pattern.`,citation:[2,10,11],next:"ovp-workup",summary:"Vital sign patterns guide differential - fever suggests infection/toxidrome, tachycardia suggests withdrawal/stimulants"},{id:"ovp-hypoglycemia",type:"info",module:1,title:"Hypoglycemia",body:`**Hypoglycemia can cause ANY psychiatric presentation:**
• Anxiety, agitation, combativeness
• Confusion, altered consciousness
• Bizarre behavior, psychosis
• Catatonia, unresponsiveness
• Seizures

**Treatment:**
• D50W 25g (50 mL) IV push (adults)
• D10W 2-5 mL/kg (pediatrics)
• Glucagon 1mg IM if no IV access

**Recheck glucose in 15 minutes.** If mental status does not improve after glucose correction, proceed with full organic workup.

**Consider underlying cause:** Insulinoma, sepsis, liver failure, insulin/sulfonylurea overdose, adrenal insufficiency.`,citation:[1,10],next:"ovp-history",summary:"Hypoglycemia mimics any psych presentation - treat and recheck glucose in 15 minutes"},{id:"ovp-history",type:"info",module:2,title:"Critical History Elements",body:`**History is 94% sensitive** for identifying organic causes.

**Essential collateral:** Family, prior records, group home staff, EMS. What is BASELINE mental status?

**Key questions:**
• Psychiatric history? (prior diagnoses, hospitalizations, medications)
• Substance use? (alcohol, drugs, new prescriptions)
• Recent medication changes? (especially anticholinergics, steroids, opioids)
• Recent illness, surgery, or trauma?
• Chronic medical conditions? (diabetes, thyroid, renal, hepatic)
• Living situation and social supports?
• Similar episodes in past? (if yes, what was the cause?)

**Without baseline, delirium diagnosis is unreliable.** If no collateral available, err on side of medical workup.`,citation:[1,4,5],next:"ovp-red-flags",summary:"Collateral history is critical - cannot diagnose delirium without knowing baseline"},{id:"ovp-red-flags",type:"question",module:2,title:"Red Flags for Organic Cause",body:`[Red Flags Quick Reference](#/info/ovp-red-flags-summary)

**High-risk features suggesting organic etiology:**

• **New-onset psychiatric symptoms** without prior history
• **Age >45** with first psychiatric presentation
• **Age <12** with behavioral emergency
• **Altered level of consciousness** (drowsy, obtunded)
• **Fluctuating course** (waxes and wanes)
• **Visual hallucinations** (rare in primary psych)
• **Disorientation** (to person, place, time)
• **Memory impairment** (recent memory)
• **Focal neurologic deficits**
• **Abnormal vital signs**
• **Recent head trauma**
• **Immunocompromised** (HIV, transplant, chemo)
• **Catatonia** (immobility, mutism, posturing)

**63% of patients with new-onset psychiatric symptoms had organic etiology** (Henneman 1994, n=100).

⚠️ **Read that number correctly.** Henneman enrolled a narrow slice: alert, ages 16-65, urban county hospital, **first-episode psych symptoms only** — patients with known psych disease, obvious intoxication, medical complaints, and overdose were all excluded. And **28 of the 63 "organic" findings were a positive alcohol/drug screen**, not occult medical disease. Older series in broader psych populations found organic illness in only 4-12% (Dolan 1985, Koran 1988).

**Bottom line:** 63% justifies aggressive workup in the true first-break patient. It does NOT justify shotgun labs on the known-schizophrenic having his usual relapse — that patient belongs in the Olshaker/ACEP targeted-testing lane.`,citation:[2,5,6],options:[{label:"Red flags present",description:"High suspicion for organic cause - proceed to targeted workup",next:"ovp-workup",urgency:"urgent"},{label:"No red flags",description:"Known psych history, similar presentation, normal exam",next:"ovp-low-risk"},{label:"Elderly patient (≥65)",description:"Higher risk - delirium missed 76% of the time",next:"ovp-elderly",urgency:"urgent"}],summary:"63% of new-onset psych symptoms have organic cause - visual hallucinations, fluctuation, disorientation suggest delirium"},{id:"ovp-low-risk",type:"info",module:2,title:"Low-Risk Presentation",body:`**Low-risk criteria (all must be present):**
• Known psychiatric history
• Similar to prior presentations
• Alert, cooperative, oriented
• Normal vital signs
• Normal physical exam
• Non-contributory history
• Age <45
• No recent medication/substance changes

**ACEP 2017 recommendation:** "Do not routinely order laboratory testing on patients with acute psychiatric symptoms" who meet low-risk criteria.

**Testing adds little** beyond clinical judgment of attending EP for disposition decisions in low-risk patients.

**However:** If anything about the presentation differs from baseline or raises clinical concern, proceed with targeted workup.`,citation:[3,7,8],next:"ovp-psych-features",summary:"Low-risk: known psych history, similar presentation, normal VS/exam - routine labs not indicated"},{id:"ovp-organic-mimics",type:"info",module:3,title:"Medical Conditions Mimicking Psychiatric Illness",body:`[AEIOU-TIPS Mnemonic](#/info/ovp-aeiou-tips)

**Neurologic:**
• Encephalitis (autoimmune increasing - present with psychosis, catatonia)
• Complex partial seizures (postictal state, temporal lobe)
• Stroke/TIA (frontal, temporal)
• Subdural hematoma (especially elderly on anticoagulants)
• Neurosyphilis (US syphilis rose ~80% from 2018 to 2022; 209,253 total cases in 2023 remains the most since 1950, though primary/secondary syphilis fell 10% in 2023 and a further 22% in 2024 — the first sustained decline since 2001. Congenital syphilis has risen 12 straight years.)
• Parkinson disease (psychiatric symptoms precede motor)
• Huntington disease

**Endocrine:**
• Thyroid (hyper = anxiety 60%; hypo = depression, "myxedema madness")
• Hypoglycemia, hyperglycemia
• Cushing syndrome (depression, anxiety in 50%+)
• Pheochromocytoma (mimics panic attacks)
• Adrenal insufficiency

**Metabolic:**
• Hyponatremia (common, especially elderly on diuretics/SSRIs)
• Hypercalcemia
• Uremia, hepatic encephalopathy
• B12 deficiency (depression, psychosis, OCD)

**Infectious:**
• UTI (most common delirium trigger in elderly women)
• Pneumonia
• Sepsis
• HIV-related CNS infections`,citation:[5,10],next:"ovp-workup",summary:"Thyroid, glucose, sodium, B12, UTI are common mimics - encephalitis and neurosyphilis are re-emerging"},{id:"ovp-elderly",type:"info",module:3,title:"Elderly Patient (≥65 years)",body:`**Delirium is missed 76% of the time** in ED elderly patients (Han 2009).

**Prevalence: 8-17% of older ED patients**, with pooled meta-analytic estimates clustering ~15% and large recent cohorts at 14-16%. The full published range is 7-35% depending on screening method. **Up to 40% in patients arriving from a nursing home.** New psychiatric symptoms in the elderly = delirium until proven otherwise.

**Common precipitants in elderly:**
• UTI (most common in women)
• Medications (anticholinergics, benzos, opioids, polypharmacy)
• Dehydration
• Constipation/urinary retention
• Pneumonia
• Metabolic (Na, glucose, Ca)
• Acute coronary syndrome (ACS can present as confusion)
• Stroke

**Highest-yield risk factors (high-certainty evidence):** nursing home residence (OR 3.45), known cognitive impairment (OR 4.46), prior stroke (OR 3.20), hearing impairment (OR 2.57). ED length of stay >10 h itself raises risk (OR 2.23).

**Screen with CAM or bCAM:**
[CAM Screening Tool](#/info/ovp-cam-tool)

• bCAM: 84% sensitive, 96% specific when performed by physician
• Takes <2 minutes

**Geriatric ED Guidelines 2.0 (Acad Emerg Med 2026):** 4AT, bCAM, CAM-ICU, mCAM, AMT-4, or RASS may each be used to rule delirium in or out. The Delirium Triage Screen may be used to **rule out only — it cannot rule in.** All recommendations are conditional (very low certainty; ED evidence base is thin).

**If CAM positive or uncertain:** Admit for medical workup. Do NOT send to psychiatric facility.`,citation:[6,9,12,13],calculatorLinks:[{id:"cam-icu",label:"CAM-ICU"}],next:"ovp-workup",summary:"Elderly + behavioral change = delirium until proven otherwise. UTI is #1 cause in elderly women."},{id:"ovp-workup",type:"question",module:4,title:"Targeted Medical Workup",body:`**Not all patients need labs.** Routine testing of low-yield and not recommended by ACEP 2017.

**Selective testing based on clinical picture:**

**All patients with red flags or concern for organic cause:**
• Fingerstick glucose (if not already done)
• BMP (Na, glucose, renal function)
• Consider CBC, UA

**If fever, infection suspected:**
• CBC, lactate, UA, CXR
• Blood cultures if sepsis concern
• LP if meningitis/encephalitis suspected

**If toxidrome or overdose:**
• Acetaminophen, salicylate levels
• ECG (QTc, sodium channel blockers)
• Consider UDS (though rarely changes management)

**If focal deficits or new psychosis:**
• CT head
• Consider MRI, LP, EEG

**If elderly or metabolic concern:**
• TSH, B12, calcium
• Ammonia if liver disease
• RPR if risk factors`,citation:[3,7,8],options:[{label:"Workup normal",description:"No organic cause identified - reassess for primary psychiatric",next:"ovp-psych-features"},{label:"Abnormality found",description:"Medical condition identified - treat and reassess",next:"ovp-medical-found"},{label:"Workup pending",description:"Results not yet available",next:"ovp-pending"}],summary:"Selective testing based on presentation - not all patients need labs"},{id:"ovp-medical-found",type:"info",module:4,title:"Medical Condition Identified",body:`**Medical condition found - classify as:**

**CAUSAL:** Medical condition is directly causing the psychiatric symptoms
• Treat the medical condition
• Psychiatric symptoms should improve with treatment
• Medical admission usually required

**CONTRIBUTORY:** Medical condition is worsening or triggering underlying psychiatric illness
• Treat both medical and psychiatric components
• May need medical stabilization before psychiatric care

**INCIDENTAL:** Medical finding unrelated to presentation
• Address per standard care
• May still proceed with psychiatric evaluation

**Reassess mental status after treating medical condition.** If symptoms persist, may have co-existing psychiatric illness requiring further evaluation.`,citation:[2,3],next:"ovp-dispo-medical",summary:"Classify as causal, contributory, or incidental - treat medical condition and reassess"},{id:"ovp-pending",type:"info",module:4,title:"Workup Pending",body:`**While awaiting results:**

• Continue monitoring vital signs
• Maintain safe environment
• Avoid physical restraints if possible (worsens delirium)
• Verbal de-escalation preferred
• If sedation needed, avoid benzodiazepines (worsen delirium) - use antipsychotics

⚠️ **Three exceptions where that rule inverts — benzodiazepines are the DRUG OF CHOICE, not the drug to avoid:**
1. **Alcohol or sedative-hypnotic withdrawal** (including benzo withdrawal) — benzos are first-line and withholding them risks seizure and DTs.
2. **Sympathomimetic/stimulant toxicity** (cocaine, methamphetamine, synthetic cathinones) — benzos treat the underlying adrenergic storm; antipsychotics lower the seizure threshold and impair heat dissipation.
3. **Catatonia** — lorazepam challenge is both diagnostic and therapeutic; antipsychotics can precipitate malignant catatonia/NMS.

If you cannot exclude these, do not reflexively reach for the antipsychotic.

**Severe agitation, per ACEP 2024 (Level B):** droperidol + midazolam, or an atypical antipsychotic + midazolam, works fastest. Single agent = droperidol or an atypical antipsychotic (midazolam alone has the worst adverse-effect profile). Ketamine (Level C) when patient/staff safety demands immediate control — only with airway and resuscitation capability at the bedside. These recommendations do NOT extend to patients >65, pregnant patients, or children.

**Document clearly:**
• "Patient remains under observation pending medical workup"
• "Not medically cleared for psychiatric facility"

**Do NOT transfer to psychiatric facility** with pending workup or abnormal vital signs.

**Repeat assessment** after results return.`,citation:[2,3,14],next:"ovp-workup",summary:"Do not transfer to psych facility with pending workup - continue monitoring and reassess"},{id:"ovp-psych-features",type:"info",module:5,title:"Features Suggesting Primary Psychiatric Illness",body:`**Suggests primary psychiatric (vs organic):**

• **Auditory hallucinations** (command voices, commentary) - common in schizophrenia
• **Intact orientation** and attention
• **Stable consciousness** - no fluctuation
• **Organized delusions** (paranoid, persecutory, grandiose)
• **Normal vital signs**
• **No cognitive impairment** on testing
• **Chronic/subacute course** (not acute onset)
• **Known psychiatric history** with similar episodes
• **Identifiable stressor** (relapse trigger)

**Contrast with organic:**
• Visual hallucinations suggest delirium
• Fluctuating consciousness suggests organic
• Disorientation suggests organic
• Inattention suggests organic

[Delirium vs Psychiatric Features](#/info/ovp-delirium-vs-psych)`,citation:[1,6],next:"ovp-risk-assess",summary:"Auditory hallucinations, organized delusions, intact orientation favor psychiatric - visual hallucinations favor organic"},{id:"ovp-risk-assess",type:"question",module:5,title:"Psychiatric Risk Assessment",body:`**Assess dangerousness:**

**Suicidal ideation:**
• Active SI with plan/intent?
• Access to means (firearms)?
• Prior attempts?
• Risk factors: recent loss, hopelessness, substance use, psychiatric illness

**Homicidal ideation:**
• Specific threats toward identified person?
• Access to weapons?
• History of violence?

**Unable to care for self:**
• Gravely disabled?
• Unable to meet basic needs?

**Document findings clearly** for disposition decision.`,citation:[7],options:[{label:"High risk (SI/HI with plan, prior attempts)",description:"Requires psychiatric admission or extended observation",next:"ovp-dispo-psych-admit"},{label:"Moderate risk",description:"SI/HI without plan, needs psychiatric evaluation",next:"ovp-dispo-psych-eval"},{label:"Low risk",description:"No SI/HI, able to care for self, has supports",next:"ovp-dispo-outpatient"}],summary:"Assess SI, HI, ability to care for self - document risk level for disposition"},{id:"ovp-dispo-medical",type:"result",module:6,title:"Disposition: Medical Admission",body:`**Medical admission indicated when:**
• Organic cause identified requiring inpatient treatment
• Abnormal vital signs not explained or corrected
• Pending workup with clinical concern
• Delirium requiring ongoing medical evaluation
• Patient unsafe for psychiatric facility (medical instability)

**Document as:**
• "Patient has [medical condition] causing/contributing to psychiatric symptoms"
• "Patient is medically UNSTABLE for psychiatric facility"
• "Requires medical admission for [treatment/workup]"

**Avoid "medical clearance" terminology** - use specific descriptors:
• Causal, contributory, or incidental medical conditions
• Medically stable vs unstable`,citation:[2,3],recommendation:"Medical admission for evaluation and treatment of organic cause. Document specific medical condition and instability.",confidence:"recommended",summary:"Medical admission for organic cause, unstable vitals, or pending concerning workup"},{id:"ovp-dispo-psych-admit",type:"result",module:6,title:"Disposition: Psychiatric Admission",body:`**Criteria for psychiatric admission:**
• High risk for suicide or harm to others
• Unable to care for self (gravely disabled)
• Requires medication stabilization or ECT
• No adequate outpatient support

**Before transfer to psychiatric facility, ensure:**
✓ Vital signs normal and stable
✓ No pending abnormal labs
✓ Medical causes evaluated and ruled out/treated
✓ Patient is medically stable for facility
✓ Appropriate documentation provided

**Documentation should include:**
• Specific medical evaluation performed
• Results of any testing
• Statement: "Patient is medically STABLE for inpatient psychiatric care"
• Any ongoing medical needs (medications, monitoring)`,citation:[2,3,7],recommendation:"Transfer to psychiatric facility after ensuring medical stability. Document evaluation and stable status.",confidence:"recommended",summary:"Ensure medically stable before transfer - document all medical evaluation performed"},{id:"ovp-dispo-psych-eval",type:"result",module:6,title:"Disposition: Psychiatric Evaluation",body:`**Extended observation or psychiatric consultation:**

**In ED:**
• Psychiatry consult if available
• Crisis team evaluation
• Social work involvement
• Continue safety monitoring

**Transfer considerations:**
• If inpatient psychiatric bed needed, ensure medical stability before transfer
• Crisis stabilization unit if available
• Average ED length of stay for psychiatric patients: 15-30 hours

**If disposition unclear:**
• Period of observation (sober up, medication effect)
• Re-evaluate after 4-8 hours
• Document serial assessments`,citation:[1,7],recommendation:"Psychiatric consultation or extended observation with serial reassessment.",confidence:"recommended",summary:"Psychiatric consult, crisis team, or extended observation - serial reassessment for unclear cases"},{id:"ovp-dispo-outpatient",type:"result",module:6,title:"Disposition: Outpatient Follow-up",body:`**Safe discharge criteria:**
✓ No SI/HI or denies with reliable historian
✓ Able to contract for safety
✓ Has adequate social support
✓ Able to care for self
✓ Has follow-up plan (PCP, psychiatrist, therapist)
✓ Access to crisis resources provided

**Provide:**
• Crisis hotline: 988 (Suicide & Crisis Lifeline)
• Local crisis resources
• Follow-up appointment or referral
• Medication refills if needed
• Safety plan if any SI history

**Involve family/support persons** in discharge planning.

**Document:**
• Risk assessment findings
• Patient's stated plan
• Resources provided
• Follow-up arranged`,citation:[7],recommendation:"Discharge with outpatient follow-up. Provide crisis resources (988), safety plan, and ensure follow-up arranged.",confidence:"recommended",summary:"Discharge if low risk, has supports, can contract for safety - provide crisis resources and follow-up"},{id:"ovp-delirium",type:"info",module:3,title:"Delirium Recognition",body:`[Jump to Delirium Consult](#/tree/delirium)

**Delirium = Organic until proven otherwise**

**CAM Criteria (need 1+2, plus 3 or 4):**
1. **Acute onset / fluctuating course** (change from baseline)
2. **Inattention** (cannot spell WORLD backward, months backward, or count 20 to 1)
3. **Altered level of consciousness** (hyper- or hypoactive)
4. **Disorganized thinking** (illogical, rambling, unpredictable)

**Risk factors:**
• Age >65
• Cognitive impairment/dementia
• Polypharmacy
• Recent surgery/anesthesia
• Infection
• Dehydration

**Key distinction:**
• Delirium: acute onset, fluctuating, inattention
• Dementia: chronic, progressive, attention relatively preserved
• Psychiatric: chronic/subacute, stable consciousness, intact attention`,citation:[6,9],next:"ovp-elderly",summary:"Delirium = acute onset + inattention + either altered consciousness or disorganized thinking"}];export{d as ORGANIC_PSYCH_NODES,c as ORGANIC_PSYCH_MODULE_LABELS,b as ORGANIC_PSYCH_CRITICAL_ACTIONS,a as ORGANIC_PSYCH_CITATIONS};
