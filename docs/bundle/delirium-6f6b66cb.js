import"./shared-qab3xfew.js";var b=[{text:"Ensure scene safety: remove sharps, adequate staffing, security if needed",nodeId:"del-safety"},{text:"Use verbal de-escalation techniques (AAEP Project BETA guidelines)",nodeId:"del-safety"},{text:"Search for reversible causes: hypoxia, hypoglycemia, infection, medications",nodeId:"del-workup"},{text:"Prioritize non-pharmacological interventions: reorientation, family presence, quiet environment",nodeId:"del-nonpharm"},{text:"Use haloperidol or olanzapine for severe agitation (avoid benzodiazepines)",nodeId:"del-pharm-decision"},{text:"Avoid physical restraints unless imminent danger (worsens delirium)",nodeId:"del-restraints"},{text:"Monitor for QTc prolongation if using antipsychotics",nodeId:"del-monitoring"}],a=[{id:"delirium-start",type:"info",module:1,title:"Delirium Management",body:`[Delirium Steps Summary](#/info/delirium-summary) — rapid assessment and management pathway.

Delirium is acute brain dysfunction — DSM-5 defines as acute/fluctuating disturbance in attention and cognition. **7-24% of elderly ED patients** have delirium; up to **80% of ICU patients**. Missed diagnosis rate **54-89%**. Mortality comparable to sepsis and MI.

Delirium is a **SYMPTOM** requiring urgent etiology search, not just behavioral management.`,citation:[1,3],next:"del-safety",summary:"Delirium is a medical emergency — always identify and treat the underlying cause"},{id:"del-safety",type:"info",module:1,title:"Scene Safety & Team Preparation",body:`Personal and team safety first. For agitated patients: remove sharps/equipment from reach, ensure adequate staffing (minimum 5 for physical restraint), activate security if needed. Approach calmly, non-threateningly. One person speaks.

[Verbal De-escalation: 10 Elements](#/info/del-deescalation) — AAEP Project BETA guidelines for engaging the agitated patient.

Position yourself near the exit. Do not corner the patient. Show of force (security presence) is effective nonpharmacological intervention — avoided sedation in 27% of cases in one study.`,citation:[8],next:"del-rapid-reversible",summary:"Scene Safety & Team Preparation — review key clinical information before proceeding"},{id:"del-rapid-reversible",type:"question",module:1,title:"Rapid Reversible Causes",body:`Primary survey: ABCs, vital signs, fingerstick glucose. Check for immediately correctable causes before proceeding with delirium workup.

**Fingerstick glucose** — hypoglycemia is common and immediately reversible. D50W 25g IV if <60 mg/dL.

**SpO2** — supplement O2 if hypoxic. Hypoxia causes direct brain insult.

**Temperature** — fever suggests infection; >104°F (40°C) raises concern for hyperactive delirium with hyperthermia or CNS infection.

**[Naloxone](#/drug/naloxone/opioid toxicity)** — consider if opioid features present (miosis, respiratory depression, decreased consciousness). 0.4-2 mg IV/IN.

**[Thiamine](#/drug/thiamine/wernicke)** — give before or with dextrose in suspected alcohol use disorder to prevent Wernicke encephalopathy. Never delay dextrose for hypoglycemia.`,citation:[1,4],options:[{label:"Reversible cause identified",description:"Hypoglycemia, hypoxia, opioid toxicity, or hypothermia",next:"del-correct-reversible"},{label:"No immediate reversible cause",description:"Proceed to delirium screening and subtype assessment",next:"del-screening"}],summary:"Rapid Reversible Causes — assess clinical status to guide next management decision"},{id:"del-correct-reversible",type:"info",module:1,title:"Correct Reversible Cause",body:`Treat the identified cause with standard emergency care:

• **Hypoglycemia:** D50W 25g IV (adults) or D10W 2-5 mL/kg (peds). Recheck glucose in 15 min.
• **Hypoxia:** Supplemental O2 to SpO2 >94%. Evaluate for pneumonia, PE, CHF.
• **Opioid toxicity:** [Naloxone](#/drug/naloxone/opioid toxicity) 0.4-2 mg IV/IN. May repeat q2-3 min. Consider infusion if recurrent (2/3 of effective dose per hour).
• **Hypothermia:** Active warming. Evaluate for underlying cause.
• **Hypotension:** IV fluid bolus. Evaluate for sepsis, hemorrhage, cardiac cause.

If mental status does not improve after correction, proceed with full delirium evaluation — multiple precipitants often coexist.`,citation:[1],next:"del-screening",summary:"Correct Reversible Cause — review key clinical information before proceeding"},{id:"del-screening",type:"question",module:1,title:"Delirium Screening & Subtype Assessment",body:`**RASS (Richmond Agitation-Sedation Scale)** — assess level of agitation or sedation to determine delirium subtype and guide management.

**CAM (Confusion Assessment Method)** — gold standard ED screening tool. Delirium is present when ALL of:
1. **Acute onset** or **fluctuating course** (change from baseline)
2. **Inattention** (unable to recite months backward, spell WORLD backward, or count backward from 20)
PLUS EITHER:
3. **Altered level of consciousness** (RASS ≠ 0)
4. **Disorganized thinking** (incoherent, illogical, or unpredictable thought process)

[CAM & bCAM Screening Guide](#/info/del-cam-guide) — detailed 2-tier screening protocol.
[Delirium vs Dementia](#/info/del-vs-dementia) — key differentiating features.

**Critical:** Obtain baseline mental status from family/caregivers/prior records. Without baseline, diagnosis is unreliable.`,citation:[1,6,7],calculatorLinks:[{id:"rass",label:"RASS Score"}],options:[{label:"Hypoactive (RASS -1 to -3)",description:"Quiet, withdrawn, decreased alertness — most commonly MISSED subtype",next:"del-hypoactive",urgency:"urgent"},{label:"Hyperactive (RASS +1 to +4)",description:"Agitated, combative, psychomotor hyperactivity",next:"del-hyperactive",urgency:"urgent"},{label:"Hyperactive delirium with hyperthermia suspected",description:"Extreme agitation + hyperthermia + unusual strength + pain tolerance",next:"del-exds",urgency:"critical"}],summary:"Delirium Screening & Subtype Assessment — assess clinical status to guide next management decision"},{id:"del-hypoactive",type:"info",module:2,title:"Hypoactive Delirium",body:`RASS -1 to -3. The **most commonly missed** subtype — 32-67% undiagnosed in the ED. **Higher mortality** than hyperactive.

Patients are often dismissed as "tired" or "baseline dementia." Verify with family/prior documentation before attributing to baseline.

**Common causes:** Metabolic derangements, medication effects (opioids, sedatives, anticholinergics), infection (UTI/pneumonia in elderly), dehydration.

Antipsychotics are NOT beneficial — focus on treating the underlying cause.`,citation:[1,3,4],next:"del-etiology",summary:"Hypoactive Delirium — review key clinical information before proceeding"},{id:"del-hyperactive",type:"info",module:2,title:"Hyperactive / Mixed Delirium",body:`RASS +1 to +4. Agitation, combativeness, hyperactivity, hallucinations. **Mixed delirium** fluctuates between subtypes — most persistent course.

**Distinguish from primary psychiatric disorder:**
• Delirium: acute onset, fluctuating, inattention, altered consciousness
• Primary psychosis: chronic/subacute, organized delusions, intact attention, stable vitals
• New-onset "psychiatric" symptoms without psychiatric history → assume medical until proven otherwise

May require immediate pharmacological management — but always search for underlying etiology concurrently.`,citation:[1,4],next:"del-etiology",summary:"Hyperactive / Mixed Delirium — review key clinical information before proceeding"},{id:"del-exds",type:"info",module:2,title:"Hyperactive Delirium With Hyperthermia",body:`[Hyperactive Delirium With Hyperthermia](#/info/del-exds-info) — recognition, physiology, and emergency management.

**Medical emergency** — severe agitation plus hyperthermia, acidosis, or prolonged physical struggle can rapidly progress to dysrhythmia, rhabdomyolysis, AKI, or arrest.

Temperature >104°F is a major danger sign.

**IMMEDIATE:** Remove from prone position → aggressive cooling → IV access → rapid sedation and monitoring.`,citation:[1,12],next:"del-exds-mgmt",summary:"Hyperactive delirium with hyperthermia — cooling, rapid sedation, IV fluids, and close monitoring."},{id:"del-etiology",type:"question",module:2,title:"Etiology Assessment",body:`Multiple causes often coexist. In 13% of cases, no precipitant is identified.

[Precipitating Factors](#/info/del-precipitants) — comprehensive list by category.
[Vulnerability Factors](#/info/del-vulnerability) — patient risk factors that lower the delirium threshold.

Which category is most likely based on your clinical assessment?`,citation:[1,3],options:[{label:"Infection suspected",description:"Fever, UTI symptoms, pneumonia signs, immunocompromised",next:"del-infection"},{label:"Metabolic / endocrine",description:"Electrolyte abnormality, hepatic/renal failure, thyroid, glucose",next:"del-metabolic"},{label:"Intracranial pathology",description:"Focal deficits, trauma, anticoagulation, seizure, meningeal signs",next:"del-intracranial"},{label:"Toxic / medication-related",description:"New medications, polypharmacy, intoxication, withdrawal",next:"del-toxic"},{label:"Multifactorial or unclear",description:"No single clear etiology — proceed with broad workup",next:"del-workup"}],summary:"Etiology Assessment — assess clinical status to guide next management decision"},{id:"del-infection",type:"info",module:2,title:"Infection-Precipitated Delirium",body:`**Infection is the most common precipitant** — cited in 16-67% of cases, particularly in the elderly.

**Most common sources:**
• **Urinary tract infection** — most common infectious cause in elderly. Delirium may be the ONLY presenting sign — fever is absent in up to 50% of elderly patients with UTI.
• **Pneumonia** — second most common. Cough and dyspnea may be absent. Tachypnea or hypoxia may be the only clue.
• **Skin/soft tissue infection** — cellulitis, infected wounds, decubitus ulcers
• **Bacteremia/sepsis** — check lactate, blood cultures
• **Intra-abdominal** — cholecystitis, appendicitis, diverticulitis, C. diff

**Workup:** CBC, UA with culture, CXR, blood cultures if febrile. Lactate. Consider CT abdomen/pelvis if no clear source. LP if meningeal signs, immunocompromised, or no clear source in elderly with fever.

**Treatment:** Empiric antibiotics based on suspected source. IV fluids for dehydration. Delirium often resolves with treatment of infection, though resolution may lag behind clinical improvement by days.`,citation:[1,3],next:"del-nonpharm",summary:"Infection-Precipitated Delirium — review key clinical information before proceeding"},{id:"del-metabolic",type:"info",module:2,title:"Metabolic / Endocrine Causes",body:`**Common metabolic precipitants:**

• **Sodium disorders** — hypo- and hypernatremia. [Sodium Disorders](#/tree/sodium) consult for management.
• **Hypercalcemia** — malignancy, hyperparathyroidism. "Stones, bones, groans, moans, psychiatric overtones."
• **Hepatic encephalopathy** — check ammonia level. Lactulose, rifaximin.
• **Uremia** — BUN/Cr ratio >18 associated with increased delirium risk.
• **Hypoglycemia / hyperglycemia** — DKA, HHS
• **Thyroid** — myxedema coma (hypothyroid), thyroid storm (hyperthyroid)
• **B12 / folate deficiency** — subacute, but worth checking in undifferentiated cases
• **Hypoxia / hypercarbia** — ABG if respiratory disease or unreliable SpO2

**Workup:** BMP (Na, K, Ca, Mg, Phos, glucose, BUN/Cr), LFTs, ammonia, TSH, VBG/ABG, lactate.

**Predictive markers for delirium:** Elevated serum bicarbonate, elevated glucose, elevated BUN:Cr ratio, low hemoglobin, low chloride.`,citation:[1,5],next:"del-nonpharm",summary:"Metabolic / Endocrine Causes — review key clinical information before proceeding"},{id:"del-intracranial",type:"info",module:2,title:"Intracranial Pathology",body:`**Structural and neurologic causes of delirium:**

• **Stroke** — both ischemic and hemorrhagic. Delirium can be the presenting symptom, especially posterior circulation strokes.
• **Subdural hematoma** — especially in elderly on anticoagulants. May present without clear trauma history.
• **Subarachnoid hemorrhage** — "worst headache of life" may be absent in elderly; delirium may predominate.
• **Meningitis / encephalitis** — fever + meningeal signs + AMS. [Meningitis/Encephalitis](#/tree/meningitis) consult for workup.
• **Seizure / postictal state** — consider NCSE if persistent AMS without convulsions. EEG when available.
• **Space-occupying lesion** — tumor, abscess.
• **Normal pressure hydrocephalus** — triad: wet, wacky, wobbly (incontinence, dementia, gait disturbance).

**Workup:** CT head non-contrast if: focal neurologic deficits, anticoagulation, trauma history, new-onset seizure. LP if: fever + meningeal signs, immunocompromised, or no clear cause. CT yield for undifferentiated delirium without focal deficits is only ~5%.

**Neurologic exam:** Focus on focal/lateralizing signs, cranial nerves, cerebellar signs (gait, truncal ataxia). Mental status exam: orientation, attention, recall, language.`,citation:[1,4],next:"del-nonpharm",summary:"Intracranial Pathology — review key clinical information before proceeding"},{id:"del-toxic",type:"info",module:2,title:"Toxic / Medication-Related Delirium",body:`**Medications are a particularly prevalent cause** — especially in the elderly. Even without new prescriptions, dose changes and OTC interactions can precipitate delirium.

**Beers Criteria high-risk medications:**
• **Anticholinergics** — diphenhydramine, promethazine, scopolamine, oxybutynin, TCAs
• **Benzodiazepines** — independent risk factor for delirium
• **Opioids** — especially meperidine (highest risk)
• **Sedative-hypnotics** — zolpidem, eszopiclone
• **H2-receptor antagonists** — ranitidine, famotidine
• **Corticosteroids** — especially high-dose pulse therapy
• **Fluoroquinolones** — CNS effects underrecognized

**Intoxication syndromes:**
• Sympathomimetic (cocaine, meth): agitation, tachycardia, hyperthermia, mydriasis
• Anticholinergic: "red as a beet, dry as a bone, hot as a hare, blind as a bat, mad as a hatter"
• Serotonin syndrome: altered mental status + neuromuscular excitability + autonomic instability

**Withdrawal syndromes:**
• Alcohol: tremor, tachycardia, hallucinations, seizures, DT
• Benzodiazepine: similar to alcohol withdrawal
• Opioid: NOT typically delirious, more dysphoria/GI symptoms

**Workup:** Detailed medication reconciliation. Urine drug screen (interpret cautiously — false positives/negatives). Serum ethanol. Acetaminophen/salicylate levels if intentional ingestion suspected.`,citation:[1,3],next:"del-nonpharm",summary:"Toxic / Medication-Related Delirium — review key clinical information before proceeding"},{id:"del-workup",type:"info",module:2,title:"Directed Diagnostic Workup",body:`**Directed by history, physical, and differential** — not a shotgun approach. Clinical judgment and common sense are the consensus recommendation.

**For ALL patients with suspected delirium:**
• Fingerstick glucose (already done)
• BMP: Na, K, Ca, Mg, glucose, BUN/Cr
• CBC with differential
• Urinalysis with culture
• VBG or ABG with lactate
• **ECG** — arrhythmia, MI (delirium is the ONLY symptom in up to 5% of elderly STEMI), QTc baseline (needed before antipsychotics)

**Consider based on clinical suspicion:**
• LFTs, lipase, ammonia — hepatic/abdominal causes
• TSH — thyroid disorders
• Blood cultures — if febrile or suspected bacteremia
• Troponin — if cardiac cause suspected
• CK — if rhabdomyolysis risk (prolonged agitation, restraints, hyperthermia)
• Urine drug screen — co-ingestions, atypical presentations (interpret with caution)
• Blood gas — if hypercarbia suspected (COPD, hypoventilation)

**Imaging:**
• CT head non-contrast: if focal neuro deficits, anticoagulated, trauma, new seizure. Yield ~5% in undifferentiated delirium without focal findings, but subacute/chronic findings (hydrocephalus, old infarcts, SDH) may guide care.
• CXR: if respiratory symptoms or fever

**Lower threshold for LP:** Undifferentiated elderly with fever, immunocompromised, suspected NCSE, or encephalitis.`,citation:[1,4,5],next:"del-med-review",summary:"Directed Diagnostic Workup — review key clinical information before proceeding",skippable:!0},{id:"del-med-review",type:"info",module:2,title:"Medication Review",body:`**Systematic medication reconciliation** — one of the most easily correctable precipitants.

**Check for:**
• New medications within past 2 weeks
• Recent dose changes
• Drug-drug interactions (CYP inhibitors/inducers)
• Polypharmacy (≥5 meds independently increases risk)
• Anticholinergic burden — cumulative effect of multiple low-anticholinergic drugs
• Recent discontinuation (withdrawal risk)

See [Precipitating Factors](#/info/del-precipitants) for high-risk medication classes (Beers Criteria).

**Iatrogenic ED/hospital precipitants:** Physical restraints, bladder catheter, ≥3 new medications, sleep disruption, malnutrition.`,citation:[1,3],next:"del-nonpharm",summary:"Medication Review — review key clinical information before proceeding"},{id:"del-nonpharm",type:"info",module:3,title:"Nonpharmacological Interventions",body:`**First-line treatment for mild-moderate agitation** in cooperative patients. Also used to prevent iatrogenic delirium.

[Verbal De-escalation: 10 Elements](#/info/del-deescalation) — AAEP Project BETA evidence-based guidelines.

**Environmental modifications:**
• Reduce excessive stimulation (noise, bright lights, alarms)
• Reorient patient frequently — clock, calendar, familiar objects
• Facilitate verbal orientation from family members
• Provide visual and hearing assistive devices (glasses, hearing aids)
• Maintain sleep-wake cycle — adequate daytime lighting, minimize nighttime interruptions
• Ensure adequate hydration and nutrition

**Minimize iatrogenic triggers:**
• Remove unnecessary lines, leads, and catheters (Foley catheters are a known delirium precipitant)
• Avoid medications known to precipitate delirium
• Limit tethering and medical procedures when possible
• Allow patient mobility within safety bounds

**TADA approach:** Tolerate, Anticipate, Don't Agitate — allow patient leeway to mobilize and voice discontent within safety bounds. Stop reorientation when it exacerbates agitation.

**One-to-one observation** — perceived efficacy of 48%. Dedicated sitter for high-risk patients.

For patients requiring physical restraint, see: [Physical Restraints](#/node/del-restraints)`,citation:[1,8],next:"del-pharm-decision",summary:"Nonpharmacological Interventions — review key clinical information before proceeding"},{id:"del-restraints",type:"info",module:3,title:"Physical Restraints",body:`**Temporizing measure only** — physical restraints can paradoxically INCREASE agitation and risk of injury. Associated with significant injuries and death by asphyxiation.

**Indications:**
• Imminent danger to patient or staff despite verbal de-escalation
• Violent/severely agitated patient requiring medical workup
• To facilitate pharmacological management in dangerous agitation

**Proper technique:**
• Minimum 5-person team (1 per extremity + team leader at head)
• Remove all objects that could be used as weapons
• Supine position with **head of bed elevated** to prevent aspiration
• Team leader controls head while others secure extremities in extension
• **Soft restraints** preferred over leather (less injury risk)
• Secure to bed frame, not side rails

**Monitoring requirements:**
• Reassess q15 minutes: neurovascular checks, position, basic needs
• Re-evaluate need for restraints q1-2 hours
• Anticipate basic needs (voiding, hydration, repositioning)
• **NEVER prone positioning** — risk of positional asphyxia
• Document indication, type, and monitoring

**Concurrent pharmacological management** should be initiated to facilitate restraint removal as quickly as possible.`,citation:[1,8],next:"del-pharm-decision",summary:"Physical Restraints — review key clinical information before proceeding"},{id:"del-pharm-decision",type:"question",module:3,title:"Pharmacological Treatment Needed?",calculatorLinks:[{id:"rass",label:"RASS Score"}],body:`**Pharmacological treatment is second-line** — only when nonpharmacological interventions fail and safety is at risk.

**Indications:**
• Severe agitation threatening patient or staff safety
• Unable to cooperate with essential workup or critical care
• Physical restraints needed to facilitate evaluation

**Do NOT sedate hypoactive delirium** — treat the underlying cause instead.`,citation:[1,2,11],options:[{label:"Yes — agitated, danger to self or staff",description:"Requires pharmacological sedation to facilitate safe evaluation",next:"del-population",urgency:"urgent"},{label:"Not acutely needed",description:"Hypoactive, controlled with nonpharmacological measures, or etiology being treated",next:"del-monitoring"}],summary:"Pharmacological Treatment Needed? — assess clinical status to guide next management decision"},{id:"del-population",type:"question",module:4,title:"Patient Population",body:`Tailor to patient age, comorbidities, and suspected etiology.

[Medications for Acute Agitation](#/info/del-meds-table) — dosing, onset, and contraindications by agent.

Which population best describes this patient?`,citation:[1,2],options:[{label:"Young adult / undifferentiated",description:"Age <65, no Parkinson's, no active intoxication/withdrawal",next:"del-young-adult"},{label:"Elderly (age ≥65)",description:"Reduce all doses by 50%. Avoid benzodiazepines.",next:"del-elderly"},{label:"Parkinson's disease or Lewy body dementia",description:"Avoid typical antipsychotics — use quetiapine",next:"del-parkinsons"},{label:"Intoxication or withdrawal syndrome",description:"Alcohol, benzodiazepine, or stimulant related",next:"del-intox-withdrawal"},{label:"Hyperactive delirium with hyperthermia",description:"Extreme agitation + hyperthermia + metabolic crisis",next:"del-exds-mgmt",urgency:"critical"}],summary:"Patient Population — assess clinical status to guide next management decision"},{id:"del-young-adult",type:"info",module:4,title:"Standard Adult Agitation",body:`**First-line options (choose one):**

**Option 1 — Butyrophenone + benzodiazepine:**
• [Haloperidol](#/drug/haloperidol/agitation) 5-10 mg IM + [Midazolam](#/drug/midazolam/agitation) 2.5-5 mg IM
• Classic "B52" variant. Combination therapy achieves more rapid symptom resolution than either agent alone.
• QTc monitoring required after haloperidol.

**Option 2 — Droperidol monotherapy:**
• [Droperidol](#/drug/droperidol/agitation) 5 mg IM
• Faster onset (3-10 min) and more sedating than haloperidol. FDA black box for QTc, but real-world risk is very low.

**Option 3 — Olanzapine monotherapy:**
• [Olanzapine](#/drug/olanzapine/agitation) 10 mg IM
• **No QTc prolongation.** No dystonia. Equally effective as haloperidol.
• **⚠️ DO NOT combine with parenteral benzodiazepines** — risk of fatal respiratory depression and hypotension.

Wait ≥20 min before redosing. If 10 mg cumulative of any agent produces no response, reconsider etiology and try a different class.

**QTc >500 ms?** Use olanzapine (no QTc effect) or benzodiazepines alone.`,citation:[1,2,9,10],treatment:{firstLine:{drug:"Haloperidol + Midazolam",dose:"Haloperidol 5-10 mg + Midazolam 2.5-5 mg",route:"IM",frequency:"Once, may repeat after 20 min",duration:"Single dose PRN",notes:'Classic "B52" combination. QTc monitoring required. Do not combine olanzapine with parenteral benzodiazepines.'},alternative:{drug:"Olanzapine",dose:"10 mg",route:"IM",frequency:"Once, may repeat after 20 min",duration:"Single dose PRN",notes:"No QTc prolongation. Do NOT combine with parenteral benzodiazepines."},monitoring:"Reassess RASS q15 min. Continuous pulse oximetry and telemetry. ECG for QTc after haloperidol/droperidol. Watch for EPS/dystonia."},next:"del-response",summary:"Standard Adult Agitation — review key clinical information before proceeding"},{id:"del-elderly",type:"info",module:4,title:"Elderly / Geriatric Agitation",body:`**Reduce ALL doses by 50%.** Elderly patients are more sensitive to both therapeutic and adverse effects.

**First-line:**
• [Haloperidol](#/drug/haloperidol/elderly agitation) 0.5-2 mg IM or IV
• OR [Olanzapine](#/drug/olanzapine/elderly agitation) 2.5-5 mg IM

**AVOID benzodiazepines in elderly delirium:**
• Independent risk factor for delirium
• Increased fall risk
• Paradoxical agitation
• Respiratory depression
• Oversedation

**For mild agitation (cooperative patient):**
• [Quetiapine](#/drug/quetiapine/delirium) 25-50 mg PO — significant sedation at low doses
• [Risperidone](#/drug/risperidone/delirium) 0.5-1 mg PO — less sedating

**⚠️ Black box warning:** All antipsychotics carry increased mortality risk (1.6-1.7×) in elderly patients with dementia-related psychosis. However, acute delirium management in the ED represents a different risk-benefit calculation — untreated delirium also carries significant mortality.

**Document:** Risk-benefit discussion, lowest effective dose used, monitoring plan.`,citation:[1,2,3],treatment:{firstLine:{drug:"Haloperidol",dose:"0.5-2 mg",route:"IM or IV",frequency:"Once, may repeat after 20 min",duration:"Single dose PRN",notes:"Reduce all doses by 50% in elderly. AVOID benzodiazepines. Black box warning for dementia-related psychosis."},alternative:{drug:"Quetiapine",dose:"25-50 mg",route:"PO",frequency:"Once",duration:"Single dose PRN",notes:"For mild agitation in cooperative patients. Significant sedation at low doses."},monitoring:"Reassess RASS q15 min. Continuous pulse oximetry and telemetry. ECG for QTc. Watch for EPS, oversedation, and falls."},next:"del-response",summary:"Elderly / Geriatric Agitation — review key clinical information before proceeding"},{id:"del-parkinsons",type:"info",module:4,title:"Parkinson's Disease / Lewy Body Dementia",body:`**AVOID typical antipsychotics** (haloperidol, droperidol) — high D2 receptor blockade worsens motor symptoms and can trigger severe neuroleptic sensitivity reactions in Lewy body dementia.

**First-line — Quetiapine:**
• [Quetiapine](#/drug/quetiapine/parkinsons) 12.5-25 mg PO
• **Lowest D2 receptor affinity** of all antipsychotics — least likely to worsen motor symptoms
• Shown NOT to affect motor symptoms of Parkinson disease
• PO only — limits use in severe agitation

**If severe agitation and PO not feasible:**
• Low-dose [Midazolam](#/drug/midazolam/agitation) 1-2 mg IM — avoid high doses
• Low-dose [Olanzapine](#/drug/olanzapine/parkinsons) 2.5 mg IM — moderate D2 affinity, still safer than typical antipsychotics. Use with caution.

**Lewy body dementia specifics:**
• Fluctuating cognition and visual hallucinations are baseline features — can mimic delirium
• Extreme sensitivity to antipsychotics — even "safe" agents can trigger life-threatening reactions
• Diagnosis of exclusion — always evaluate for underlying medical precipitant first

**Key:** Consult neurology early for these patients.`,citation:[1,2],treatment:{firstLine:{drug:"Quetiapine",dose:"12.5-25 mg",route:"PO",frequency:"Once",duration:"Single dose PRN",notes:"Lowest D2 receptor affinity. AVOID typical antipsychotics (haloperidol, droperidol). Consult neurology early."},alternative:{drug:"Midazolam",dose:"1-2 mg",route:"IM",frequency:"Once, may repeat cautiously",duration:"Single dose PRN",notes:"Use low doses only. For severe agitation when PO not feasible. Avoid high doses."},monitoring:"Reassess RASS q15 min. Watch for worsening motor symptoms. Extreme caution with any antipsychotic in Lewy body dementia."},next:"del-response",summary:"Parkinson — review key clinical information before proceeding"},{id:"del-intox-withdrawal",type:"info",module:4,title:"Intoxication / Withdrawal Syndromes",body:`**Benzodiazepines are the drug of choice** for agitation related to intoxication or withdrawal.

**Alcohol / sedative withdrawal:**
• [Lorazepam](#/drug/lorazepam/agitation) 1-2 mg IV or [Midazolam](#/drug/midazolam/agitation) 2.5-5 mg IM
• May require large, repeated doses for delirium tremens
• Benzodiazepines have protective benefit against alcohol withdrawal seizures
• For severe alcohol withdrawal, see phenobarbital protocol

**Sympathomimetic intoxication (cocaine, methamphetamine):**
• **Benzodiazepines preferred** — [Midazolam](#/drug/midazolam/agitation) 5 mg IM or [Lorazepam](#/drug/lorazepam/agitation) 2 mg IV
• **AVOID antipsychotics** in acute stimulant intoxication — lower seizure threshold, impair thermoregulation, may worsen hyperthermia
• Active cooling if hyperthermic. IV fluids aggressively.

**Anticholinergic toxidrome:**
• Physostigmine 0.5-1 mg IV slow push over at least 5 min if classic toxidrome and no contraindications; may repeat every 20-30 min (maximum 2 mg in the first hour)
• Benzodiazepines for agitation if physostigmine unavailable or contraindicated
• Avoid antipsychotics (additional anticholinergic effects with typical agents)

**Serotonin syndrome:**
• Benzodiazepines for agitation and muscle rigidity
• Cyproheptadine 12 mg PO/NG, then 4 mg q4-6h
• Active cooling. Avoid antipsychotics.`,citation:[1,2],treatment:{firstLine:{drug:"Lorazepam",dose:"1-2 mg",route:"IV",frequency:"q5-10 min PRN",duration:"Until adequate sedation",notes:"Drug of choice for intoxication/withdrawal. May require large, repeated doses for delirium tremens. Protects against alcohol withdrawal seizures."},alternative:{drug:"Midazolam",dose:"2.5-5 mg",route:"IM",frequency:"q5-10 min PRN",duration:"Until adequate sedation",notes:"Faster onset than lorazepam. AVOID antipsychotics in stimulant intoxication."},monitoring:"Continuous pulse oximetry and capnography. Monitor for respiratory depression. Active cooling if hyperthermic. IV fluids aggressively."},next:"del-response",summary:"Intoxication / Withdrawal Syndromes — review key clinical information before proceeding"},{id:"del-exds-mgmt",type:"info",module:4,title:"Hyperactive Delirium With Severe Agitation — Management",body:`**Sedation:**
• [Midazolam](#/drug/midazolam/agitation) 5 mg IM when feasible. Repeat q5-10 min as needed.
• **Immediate violent threat or failed benzodiazepines:** [Ketamine](#/drug/ketamine/agitation) 4-5 mg/kg IM. Prepare for airway support.

**Concurrent management:**
• Aggressive cooling → target <101°F
• Large-bore IV × 2, aggressive NS
• Continuous telemetry — anticipate PEA/asystole
• Avoid prone restraint and minimize prolonged struggle.

**Labs:** CK, K+, VBG/lactate, creatinine. Core temp q15 min.

**Disposition:** ICU for hyperthermia, severe acidosis, rhabdomyolysis, organ injury, or ongoing sedation/airway risk. See [Hyperactive Delirium With Hyperthermia](#/info/del-exds-info) for full protocol.`,citation:[1,2,12],treatment:{firstLine:{drug:"Midazolam",dose:"5 mg",route:"IM",frequency:"q5-10 min PRN",duration:"Until adequate sedation",notes:"Use when feasible for hyperactive delirium with severe agitation. Concurrent aggressive cooling required."},alternative:{drug:"Ketamine",dose:"4-5 mg/kg",route:"IM",frequency:"Once, may repeat",duration:"Single dose",notes:"For immediate violent threat or failed benzodiazepines. Prepare airway equipment before administration."},monitoring:"Continuous telemetry (anticipate PEA/asystole). Core temp q15 min, target <101F. Large-bore IV x2, aggressive NS. Labs: CK, K+, VBG/lactate, creatinine. ICU for severe cases."},next:"del-response",summary:"Hyperactive delirium with severe agitation — cooling, sedation, monitoring, ICU-risk screen"},{id:"del-response",type:"question",module:4,title:"Treatment Response",calculatorLinks:[{id:"rass",label:"RASS Score"}],body:`**Reassess 15-20 minutes after pharmacological intervention.**

Target RASS score: **0 to -1** (alert and calm to drowsy). Oversedation increases aspiration risk, delays evaluation, and masks clinical deterioration.

Monitor: respiratory rate, SpO2, blood pressure, level of consciousness. Maintain head of bed elevated.`,citation:[1],options:[{label:"Adequate sedation achieved",description:"RASS 0 to -1, patient and staff safe, able to proceed with evaluation",next:"del-monitoring"},{label:"Inadequate — needs escalation",description:"Persistent severe agitation despite initial treatment",next:"del-escalation",urgency:"urgent"}],summary:"Treatment Response — assess clinical status to guide next management decision"},{id:"del-escalation",type:"info",module:5,title:"Treatment Escalation",body:`**If initial agent ineffective after adequate dose and time:**

1. **Redose** at the same or slightly higher dose after appropriate interval (≥20 min for antipsychotics, ≥10 min for BZDs)
2. **Switch routes** — IV if IM not effective (faster, more reliable absorption)
3. **Add a second class:**
   • If antipsychotic alone failed → add benzodiazepine (unless olanzapine was used — switch to haloperidol first, THEN add BZD)
   • If benzodiazepine alone failed → add antipsychotic
   • Combination therapy (antipsychotic + BZD) is superior to either class alone for rapid resolution
4. **Ketamine** for refractory agitation: [Ketamine](#/drug/ketamine/agitation) 1-2 mg/kg IV or 4 mg/kg IM
   • Use when traditional agents fail
   • Prepare for possible intubation
   • Avoid in elderly and patients with heart disease or schizophrenia

**If unable to protect airway** — intubation may be required. This is a management endpoint, not a failure.

**If cumulative dose of any single agent exceeds reasonable range** (haloperidol >20 mg, midazolam >15 mg), reconsider the diagnosis — is there an untreated underlying cause driving persistent agitation?`,citation:[1,2],treatment:{firstLine:{drug:"Ketamine",dose:"1-2 mg/kg IV or 4 mg/kg IM",route:"IV or IM",frequency:"Once, may repeat",duration:"Single dose",notes:"For refractory agitation when traditional agents fail. Prepare for intubation. Avoid in elderly, heart disease, schizophrenia."},alternative:{drug:"Combination therapy",dose:"Haloperidol 5-10 mg + Midazolam 5 mg",route:"IM or IV",frequency:"q20 min PRN",duration:"Until adequate sedation",notes:"Combination superior to monotherapy. If olanzapine was used, switch to haloperidol before adding BZD."},monitoring:"Continuous pulse oximetry and capnography. Prepare airway equipment. If cumulative haloperidol >20 mg or midazolam >15 mg, reconsider diagnosis."},next:"del-monitoring",summary:"Treatment Escalation — review key clinical information before proceeding"},{id:"del-monitoring",type:"info",module:5,title:"Post-Treatment Monitoring",calculatorLinks:[{id:"rass",label:"RASS Score"}],body:`**All patients receiving pharmacological sedation require close monitoring:**

**Respiratory:**
• Continuous pulse oximetry
• **Capnography (ETCO2) recommended** — detects hypoventilation earlier than SpO2, especially after benzodiazepines
• Supplemental O2 as needed
• Have BVM, suction at bedside

**Cardiac:**
• Continuous telemetry if antipsychotic administered
• **QTc monitoring:** Obtain ECG post-treatment for haloperidol/droperidol. QTc >500 ms or increase >60 ms from baseline → discontinue agent, correct electrolytes (K, Mg)
• Monitor for arrhythmia (torsades de pointes risk with typical antipsychotics)

**Neurologic:**
• Reassess RASS q15 min — target 0 to -1
• Watch for **extrapyramidal symptoms (EPS):** acute dystonia (neck/jaw rigidity, oculogyric crisis) → treat with diphenhydramine 50 mg IV/IM or benztropine 1-2 mg IV
• Watch for **akathisia** (restlessness) — can be misdiagnosed as worsening agitation. Do NOT escalate antipsychotic dose.

**General:**
• Blood pressure, temperature q15-30 min
• Position: head of bed elevated, lateral positioning if aspiration risk
• Continue etiology workup while patient is sedated
• Reassess need for restraints — remove as soon as safe
• Document all medications, doses, times, and monitoring`,citation:[1,2],next:"del-disposition",summary:"Post-Treatment Monitoring — review key clinical information before proceeding"},{id:"del-disposition",type:"question",module:6,title:"Disposition",body:`**Delirium is an independent risk factor for increased morbidity and mortality.** Up to 37% of delirious ED patients are discharged home. Mortality for discharged delirium patients is 2-3× higher at 3-6 months compared to nondelirious patients.

**Key disposition factors:**
• Has the etiology been identified and treated?
• Has the patient returned to baseline mental status?
• Are vital signs stable?
• Is the patient safe for discharge (not living alone with new cognitive impairment)?
• Can reliable follow-up be arranged?

**Observation units** may NOT be optimal — one study showed similar 30% mortality rate for delirious patients in observation vs 10% for nondelirious patients.

**Team-based disposition** is recommended — consider geriatric consult, social work, care coordination for complex elderly patients.`,citation:[1,3,5],options:[{label:"Admit — ICU",description:"Severe hyperactive delirium, intubated, hemodynamic instability, refractory agitation, arrhythmia",next:"del-admit",urgency:"critical"},{label:"Admit — floor or observation",description:"New-onset delirium, persistent AMS, elderly with infection, unable to maintain PO, fall risk",next:"del-admit",urgency:"urgent"},{label:"Discharge candidate",description:"Clear reversible cause corrected, returned to baseline, safe environment, reliable follow-up",next:"del-discharge"}],summary:"Disposition — assess clinical status to guide next management decision"},{id:"del-admit",type:"result",module:6,title:"Admission",body:`**ICU admission criteria:**
• Severe hyperactive delirium with hyperthermia
• Intubated for airway protection
• Hemodynamic instability
• Cardiac arrhythmia (post-sedation or underlying)
• Refractory agitation requiring continuous infusion
• Rhabdomyolysis with renal failure

**Floor / observation admission criteria:**
• New-onset delirium without clear reversible cause
• Persistent altered mental status
• Elderly with infection + delirium (even if "just UTI")
• Unable to maintain adequate oral intake
• Fall risk / unsafe for discharge
• Need for inpatient medication adjustment
• Pending further workup (LP, MRI, EEG)

**Communicate to admitting team:**
• Baseline cognitive status and timeline of changes
• Medications administered in ED and response
• Current RASS score and QTc
• Suspected etiology and workup results
• Medications to AVOID (Beers criteria, patient-specific contraindications)
• Recommend multicomponent nonpharmacological delirium prevention protocol`,citation:[1,3],recommendation:"Admit for further evaluation and management of delirium. Communicate baseline status, ED interventions, and suspected etiology to admitting team.",confidence:"recommended",summary:"Admission — determine disposition and follow-up plan based on clinical findings"},{id:"del-discharge",type:"result",module:6,title:"Discharge with Follow-Up",body:`**Discharge may be appropriate when ALL of the following are met:**
• Clear reversible cause identified AND corrected (e.g., hypoglycemia, UTI in young patient)
• Patient has returned to documented baseline mental status
• Vital signs stable and normalizing
• Safe home environment with capable caregiver present
• Reliable follow-up arranged within 24-48 hours
• Patient and caregiver understand return precautions

**Discharge planning:**
• Medication reconciliation — discontinue or adjust delirium-precipitating medications
• Written discharge instructions (but recognize that delirious/recently delirious patients have markedly decreased comprehension of discharge instructions)
• Ensure caregiver understands the diagnosis and return precautions
• PCP follow-up within 24-48 hours
• Consider geriatric referral for elderly patients

**⚠️ Caution:** Patients with delirium have increased 30-day readmission rates and 2-3× increased mortality at 3-6 months even after discharge. Lower your threshold for admission in elderly patients with multiple vulnerability factors.

**Document:** Baseline mental status, return to baseline confirmed, etiology identified and treated, safe disposition plan, follow-up arranged.`,citation:[1,3,5],recommendation:"Discharge with close follow-up. Ensure caregiver understands return precautions and follow-up plan.",confidence:"recommended",summary:"Discharge with Follow-Up — determine disposition and follow-up plan based on clinical findings"}],c=["Initial Assessment & Safety","Etiology Workup","Nonpharmacological Management","Pharmacological Management","Monitoring","Disposition"],d=[{num:1,text:"Nassisi D, Okuda Y, Koyfman A, et al. Managing Delirium in the Emergency Department: Tools for Targeting Underlying Etiology. Emergency Medicine Practice (EB Medicine)."},{num:2,text:"Farkas J. Antipsychotic Pharmacology. Internet Book of Critical Care (IBCC). PulmCrit. 2024."},{num:3,text:"Inouye SK, Westendorp RGJ, Saczynski JS. Delirium in Elderly People. Lancet. 2014;383(9920):911-922."},{num:4,text:"Han JH, Wilber ST. Altered Mental Status in Older Emergency Department Patients. Clin Geriatr Med. 2013;29(1):101-136."},{num:5,text:"Kennedy M, Enander R, Tadiri SP, et al. Delirium Risk Prediction, Healthcare Use and Mortality of Elderly Adults in the Emergency Department. J Am Geriatr Soc. 2014;62(3):462-469."},{num:6,text:"Wei L, Fearing M, Sternberg EJ, et al. The Confusion Assessment Method: A Systematic Review of Current Usage. J Am Geriatr Soc. 2008;56(5):823-830."},{num:7,text:"Han JH, Wilson A, Vasilevskis EE, et al. Diagnosing Delirium in Older Emergency Department Patients: Validity and Reliability of the Delirium Triage Screen and the Brief Confusion Assessment Method. Ann Emerg Med. 2013;62(5):457-465."},{num:8,text:"Richmond JS, Berlin JS, Fishkind AB, et al. Verbal De-escalation of the Agitated Patient: Consensus Statement of the American Association for Emergency Psychiatry Project BETA De-escalation Workgroup. West J Emerg Med. 2012;13(1):17-25."},{num:9,text:"Chase PB, Biros MH. A Retrospective Review of the Use and Safety of Droperidol in a Large, High-Risk, Inner-City Emergency Department Patient Population. Acad Emerg Med. 2002;9(12):1402-1410."},{num:10,text:"Chan EW, Taylor DM, Knott JC, et al. Intravenous Droperidol or Olanzapine as an Adjunct to Midazolam for the Acutely Agitated Patient: A Multicenter, Randomized, Double-Blind, Placebo-Controlled Clinical Trial. Ann Emerg Med. 2013;61(1):72-81."},{num:11,text:"Girard TD, Exline MC, Carson SS, et al. Haloperidol and Ziprasidone for Treatment of Delirium in Critical Illness (MIND-USA). N Engl J Med. 2018;379(26):2506-2516."},{num:12,text:'ACEP. ACEP Reaffirms Positions on Hyperactive Delirium. 2023; ACMT. Position Statement: End the Use of the Term "Excited Delirium." J Med Toxicol. 2023;19(3):310-312.'}],e=a.length;export{e as DELIRIUM_NODE_COUNT,a as DELIRIUM_NODES,c as DELIRIUM_MODULE_LABELS,b as DELIRIUM_CRITICAL_ACTIONS,d as DELIRIUM_CITATIONS};
