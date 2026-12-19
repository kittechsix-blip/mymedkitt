import"./shared-6bmb288d.js";var b={id:"sah-start",type:"info",module:1,title:"Subarachnoid Hemorrhage",body:`[SAH Steps Summary](#/info/sah-summary) — quick reference.

Spontaneous SAH (sSAH) results from extravasation of blood into the CSF. **85% are caused by aneurysm rupture.** 10% are nonaneurysmal perimesencephalic hemorrhage (better prognosis).

• Incidence: ~10 per 100,000/year in the US
• Mortality: ~40% at 1 week; 10-15% die prehospital
• Misdiagnosis rate: up to 5% on initial ED visit
• Delayed or missed diagnosis → significantly worse outcomes

**Risk factors:** Hypertension, smoking, heavy alcohol use, cocaine, family history of aSAH, polycystic kidney disease, connective tissue disorders, female sex.`,citation:[1,2,3],next:"sah-presentation",summary:"Spontaneous SAH: 85% aneurysmal, 40% mortality at 1 week, 5% misdiagnosis rate on initial ED visit — delayed diagnosis worsens outcomes",skippable:!0},g={id:"sah-presentation",type:"info",module:1,title:"Clinical Presentation",body:`**Classic:** Sudden-onset severe headache ("worst headache of my life") peaking within seconds — **thunderclap headache**. Neither sensitive nor specific for SAH.

• 10-16% of thunderclap headaches are SAH
• 70% present with headache alone, no focal symptoms
• **Normal neurologic exam in 75%** of aSAH patients
• Transient LOC in ~25%
• Vomiting in ~70%; neck stiffness in ~60%
• Seizures or cranial nerve palsies suggest serious pathology

**Atypical presentations:**
• Isolated neck/back pain (8% have no headache)
• General malaise without typical headache
• Sentinel/warning headache (10-43%) days to weeks before major SAH — **10x higher rebleeding risk**

**Key pearl:** No headache features reliably distinguish SAH from benign causes. Pain responding to analgesics does NOT exclude SAH.`,citation:[1,4,13,14],next:"sah-ottawa",summary:"Thunderclap headache in 10-16% is SAH, 70% present with headache alone, normal neuro exam in 75% — pain responding to analgesics does NOT exclude SAH",skippable:!0},j={id:"sah-ottawa",type:"question",module:1,title:"Ottawa SAH Rule",body:`For patients with **acute nontraumatic headache** reaching maximal intensity within 1 hour and a **normal neurologic examination**, apply the Ottawa SAH Rule.

**Further workup required if ANY present:**
• Age ≥40 years
• Neck pain or stiffness
• Witnessed loss of consciousness
• Onset during exertion
• Thunderclap headache (peaks within 1 minute)
• Limited neck flexion on examination

Sensitivity **100%** (validation studies). Specificity 27.5%.

2019 ACEP Clinical Policy supports using this rule to identify patients who may not require imaging.`,citation:[1,4,15],calculatorLinks:[{id:"ottawa-sah",label:"Ottawa SAH Rule"}],options:[{label:"≥1 criteria present",description:"Patient meets one or more Ottawa SAH Rule criteria",next:"sah-ct",urgency:"urgent"},{label:"All criteria absent",description:"No criteria present — may avoid imaging per ACEP 2019",next:"sah-low-risk",urgency:"routine"}],summary:"Ottawa SAH Rule (100% sensitivity): age >=40, neck pain/stiffness, LOC, exertional onset, thunderclap, limited neck flexion — any present needs workup"},k={id:"sah-low-risk",type:"result",module:1,title:"Ottawa Rule Negative — Low Risk",body:`Patient meets **no Ottawa SAH Rule criteria** (age <40, no neck pain/stiffness, no LOC, no exertional onset, no thunderclap, normal neck flexion).

2019 ACEP Clinical Policy supports that these patients may not require imaging for SAH.

**However**, if clinical suspicion remains high based on overall presentation, proceeding with CT is still appropriate. The rule is designed to identify the lowest-risk cohort, not to replace clinical judgment.

**Discharge instructions:**
• Return immediately for worsening headache, new neurologic symptoms, or altered consciousness
• Follow up with primary care within 1-2 weeks`,recommendation:"Low-risk per Ottawa SAH Rule — may discharge with return precautions if clinical suspicion is low",confidence:"recommended",citation:[1,4,15]},m={id:"sah-ct",type:"info",module:2,title:"Noncontrast CT Head",body:`The initial test for suspected sSAH is **noncontrast head CT**. CT sensitivity is time-dependent — blood is degraded and diluted by CSF circulation over time.

**CT sensitivity by timing:**
• Within 6 hours: **98.7%** (meta-analysis of 8,907 patients)
• Day 0: 92-100%
• Day 1: 86%
• Day 2: 76%
• Day 5: 58%

**Conditions for highest sensitivity (≤6h):**
• Third-generation or newer scanner
• Interpreted by attending radiologist
• Normal neurologic examination
• Normal hematocrit (anemia may make blood isodense with CSF)

**Key pearl:** A negative CT does not rule out SAH, especially with later presentations.`,citation:[1,5,6],summary:"CT sensitivity: 98.7% within 6h, 86% at day 1, 58% at day 5 — requires 3rd-gen scanner and attending radiologist read for highest sensitivity",images:[{src:"images/sah/sah-ct.jpg",alt:"Noncontrast CT head showing subarachnoid hemorrhage",caption:"SAH on CT: hyperdense blood filling the basal cisterns (star pattern) — CT sensitivity 98% within 6h of onset (Wikimedia Commons, CC BY-SA 3.0)"}],next:"sah-ct-result"},q={id:"sah-ct-result",type:"question",module:2,title:"CT Result",body:`Interpret the noncontrast head CT result in the context of **time from symptom onset.**

**CT positive:** Hyperdensity in the basal cisterns (typical aneurysmal pattern) or cerebral convexities (consider traumatic or convexal SAH).

**CT negative ≤6h:** In a prospective study of 3,132 patients, CT within 6 hours had 100% sensitivity. A meta-analysis reports 98.7% sensitivity with appropriate conditions.

**CT negative >6h:** Sensitivity decreases progressively — additional testing is needed.`,citation:[5,6,13],options:[{label:"CT positive for SAH",description:"Subarachnoid blood identified",next:"sah-confirmed",urgency:"critical"},{label:"CT negative, ≤6h from onset",description:"Normal CT within 6 hours of headache onset",next:"sah-early-neg"},{label:"CT negative, >6h from onset",description:"Normal CT more than 6 hours after headache onset",next:"sah-lp",urgency:"urgent"}],summary:"Interpret CT in context of time from onset — positive = confirmed SAH, negative <=6h may rule out, negative >6h needs LP"},w={id:"sah-early-neg",type:"question",module:2,title:"CT Negative Within 6 Hours",body:`A negative CT within 6 hours of symptom onset has very high sensitivity for SAH, **but may not be 100%** depending on scanner generation and interpretation.

**ACEP 2019 Level B recommendation:** In patients presenting within 6 hours with a negative CT on a third-generation or newer scanner read by an attending radiologist, a normal neurologic exam, and no anemia, sSAH may be ruled out without LP.

**Consider proceeding to LP if:**
• High clinical suspicion despite negative CT
• Uncertain scanner generation
• CT read by non-radiologist
• Patient has anemia (Hct <30%)
• Symptom onset time uncertain`,citation:[1,5,6],options:[{label:"All criteria met — rule out SAH",description:"3rd-gen+ scanner, attending radiologist, normal neuro exam, normal Hct, low suspicion",next:"sah-negative-workup",urgency:"routine"},{label:"Criteria not met or high suspicion",description:"Proceed to lumbar puncture for definitive evaluation",next:"sah-lp",urgency:"urgent"}],summary:"ACEP 2019 Level B: negative CT within 6h on 3rd-gen scanner + attending read + normal neuro + no anemia may rule out SAH without LP"},x={id:"sah-lp",type:"info",module:2,title:"Lumbar Puncture",body:`[LP Interpretation Guide](#/info/sah-lp-guide) — detailed reference.

For patients with negative CT and ongoing suspicion for SAH, LP is the next diagnostic step.

**Technique:**
• Patient in lateral recumbent position
• Measure **opening pressure** (elevated >20 cm H₂O in 60% of sSAH)
• Collect **4 serial tubes** of CSF
• Send last tube for cell count AND xanthochromia

**Key considerations:**
• Traumatic tap occurs in 10-15% of patients
• Xanthochromia takes up to 12 hours to develop
• If LP performed <12h after onset, accept either RBCs or xanthochromia as positive
• Finding normal CSF at any time point excludes SAH

**Opening pressure clues:** Elevated → SAH, cerebral venous thrombosis, or idiopathic intracranial hypertension. Decreased → spontaneous intracranial hypotension.`,citation:[1,2,13],next:"sah-lp-results",summary:"LP technique: lateral recumbent, opening pressure, 4 serial tubes, last tube for xanthochromia — xanthochromia takes up to 12h to develop"},y={id:"sah-lp-results",type:"question",module:2,title:"LP Interpretation",body:`**Assess the CSF results:**

**Positive for SAH:**
• Xanthochromia (yellow color from hemoglobin breakdown) — highly suggestive, unlikely with traumatic tap
• Persistent RBCs constant across all 4 tubes (usually in thousands)

**Equivocal:**
• Partial clearing of RBCs (e.g., 3,000 in tube 1, 400 in tube 4) — may be traumatic tap OR SAH
• >10,000 RBCs in final tube = 6x more likely SAH

**Negative:**
• Zero RBCs in final tube = traumatic tap
• Normal CSF (no RBCs, no xanthochromia) = SAH excluded

**Visual xanthochromia:** Centrifuge last tube, compare against water on white background. Sensitivity 93%, specificity 95%, NPV 99%.`,citation:[1,6,13],options:[{label:"Xanthochromia or persistent RBCs",description:"CSF positive for subarachnoid hemorrhage",next:"sah-confirmed",urgency:"critical"},{label:"Equivocal — partial clearing",description:"RBCs decrease but do not clear to zero",next:"sah-equivocal",urgency:"urgent"},{label:"Normal CSF",description:"No RBCs and no xanthochromia — SAH excluded",next:"sah-negative-workup",urgency:"routine"}],summary:"Xanthochromia or persistent RBCs = SAH, partial clearing = equivocal (get CTA), normal CSF = SAH excluded — visual xanthochromia 93% sens/95% spec"},z={id:"sah-equivocal",type:"question",module:2,title:"Equivocal CSF Results",body:`With partial clearing of RBCs, the distinction between traumatic tap and true SAH can be difficult.

**Obtain CTA** to evaluate for aneurysm. CTA sensitivity for aneurysms is **97-99%** compared to digital subtraction angiography.

**Key findings:**
• Patients with bloody CSF and negative cerebrovascular imaging are at low risk for subsequent SAH
• CTA may identify incidental aneurysms (2% of population) — require neurosurgical consultation
• Aneurysm detection decreases for aneurysms <4 mm

**Consult neurosurgery** for shared decision-making regarding further workup or observation.`,citation:[2,6],options:[{label:"Aneurysm identified on CTA",description:"Vascular abnormality found — treat as confirmed SAH",next:"sah-confirmed",urgency:"critical"},{label:"CTA negative",description:"No aneurysm found — low risk for subsequent SAH",next:"sah-negative-workup",urgency:"routine"}],summary:"Equivocal CSF: get CTA (97-99% sensitivity for aneurysm) — negative CTA with bloody CSF = low risk, consult neurosurgery for shared decision-making"},J={id:"sah-negative-workup",type:"result",module:2,title:"SAH Excluded",body:`SAH has been excluded by the diagnostic workup.

**Negative CT + negative LP** = SAH confidently ruled out, supported by multiple prospective studies with long-term follow-up (no subsequent SAH over 3+ years).

**Negative CT within 6h** (with appropriate conditions) = SAH ruled out per ACEP 2019 Level B recommendation.

**Consider alternative diagnoses:**
• Migraine or other primary headache syndrome
• Cerebral venous sinus thrombosis
• Idiopathic intracranial hypertension
• Spontaneous intracranial hypotension
• Meningitis
• Reversible cerebral vasoconstriction syndrome (RCVS)

**Discharge safely** with outpatient follow-up and return precautions for worsening symptoms.`,recommendation:"SAH excluded — safe discharge with outpatient follow-up and clear return precautions",confidence:"definitive",citation:[1,13]},X={id:"sah-confirmed",type:"info",module:3,title:"SAH Confirmed",body:`**Subarachnoid hemorrhage is confirmed.** Immediately:

• **Obtain neurosurgical consultation** — arrange definitive therapy
• **Order CTA** (if not already done) to identify the aneurysm
• Begin ED management and monitoring

**CT hemorrhage patterns:**
• **Basal cisterns** — typical aneurysmal SAH
• **Cerebral convexities** — traumatic SAH, or convexal SAH (RCVS if <60y, cerebral amyloid angiopathy if >60y)
• **Perimesencephalic** — blood around midbrain with normal angiogram; 10% of sSAH, excellent prognosis (98% survive without deficits)

**Aneurysm locations** (85% of sSAH):
• 70% in anterior communicating, posterior communicating, or middle cerebral arteries
• Remainder in posterior circulation`,citation:[2,3,14],next:"sah-grading",summary:"SAH confirmed: immediate neurosurgery consult + CTA for aneurysm — 85% aneurysmal (70% in ACA/PCA/MCA), 10% perimesencephalic (excellent prognosis)"},$={id:"sah-grading",type:"info",module:3,title:"Clinical Severity Grading",body:`**Grade severity** to guide management and predict outcomes.

**Hunt & Hess Scale** — most widely used clinically:
• Grade 1: Asymptomatic or mild headache
• Grade 2: Severe headache, stiff neck, no focal deficits
• Grade 3: Drowsy, mild focal deficit
• Grade 4: Stupor, moderate-severe hemiparesis
• Grade 5: Coma, decerebrate posturing

Higher grade = higher mortality. Grades 4-5 historically 70-90% mortality, improved with modern care.

**Modified Fisher Scale** — predicts vasospasm risk from CT:
• Grade 0-1: Low vasospasm risk
• Grade 2-3: Moderate-high risk
• Grade 4: Thick SAH with IVH → highest vasospasm risk`,citation:[7,8],calculatorLinks:[{id:"hunt-hess",label:"Hunt & Hess Scale"},{id:"modified-fisher",label:"Modified Fisher Scale"}],next:"sah-vasospasm-risk",summary:"Hunt & Hess (clinical) and Modified Fisher (CT/vasospasm risk) — grades 4-5 historically 70-90% mortality, improved with modern care"},l={id:"sah-vasospasm-risk",type:"info",module:3,title:"Vasospasm Risk Assessment",body:`**Cerebral vasospasm** is a delayed complication developing **days to 2 weeks** post-SAH, with peak incidence at **7-10 days**.

**Risk prediction (Modified Fisher Scale):**
• Thick clot and intraventricular hemorrhage → highest risk
• Thin SAH without IVH → lowest risk

**Vasospasm may be:**
• **Asymptomatic** — detected only on imaging
• **Symptomatic** — delayed neurologic deterioration causing significant morbidity

**Key management implications:**
• All confirmed SAH patients should receive [Nimodipine](#/drug/nimodipine/vasospasm prevention) for vasospasm prevention
• High-grade Fisher patients need closer monitoring and earlier neurosurgical intervention
• The VASOGRADE scale (combines WFNS + Modified Fisher) further stratifies risk as green/yellow/red`,citation:[8,10],next:"sah-initial-mgmt",summary:"Vasospasm peaks days 7-10 — all SAH patients get nimodipine, high Fisher = closer monitoring, VASOGRADE further stratifies risk"},u={id:"sah-initial-mgmt",type:"info",module:4,title:"Initial ED Management",body:`**Prioritize:** Airway management, hemodynamic monitoring, supportive care, and prevention of complications.

**General measures:**
• **Bed rest** with head of bed at 30° (facilitates venous drainage)
• **NPO** until surgical/endovascular treatment plan is decided
• **Continuous cardiac monitoring** — ECG changes in 50-100% of patients
• **Serial neurologic examinations** — monitor for deterioration
• **Adequate analgesia** — [Acetaminophen](#/drug/acetaminophen/headache) 1 g PO/IV q6h. Avoid NSAIDs (platelet dysfunction). Use opioids cautiously (interfere with neuro exam).
• **Antiemetics** as needed for comfort

**Outcomes are best** when care is provided by multidisciplinary teams at specialized high-volume centers (OR 0.77 for in-hospital mortality).`,citation:[2,3,12],treatment:{firstLine:{drug:"Acetaminophen",dose:"1 g",route:"PO or IV",frequency:"Every 6 hours",duration:"As needed for pain control",notes:"Avoid NSAIDs (platelet dysfunction). Use opioids cautiously (interfere with neuro exam)."},monitoring:"Serial neurologic examinations. Continuous cardiac monitoring. Monitor for pain control adequacy."},next:"sah-bp-control",summary:"HOB 30 degrees, NPO, continuous cardiac monitoring, acetaminophen for pain — avoid NSAIDs, use opioids cautiously (interfere with neuro exam)"},v={id:"sah-bp-control",type:"info",module:4,title:"Blood Pressure Management",body:`**Target: SBP <160 mmHg** until aneurysm is secured (AHA/ASA 2023 — no precise numeric target mandated, but avoiding hypertension minimizes rebleeding).

Higher pressures may increase rebleeding risk, but aggressive lowering may compromise cerebral perfusion.

**Titratable IV agents:**
• [Labetalol](#/drug/labetalol/sah blood pressure) — 10-20 mg IV bolus over 1-2 min. Repeat or start infusion 2-8 mg/min. Max 300 mg/24h.
• [Nicardipine](#/drug/nicardipine/sah blood pressure) — 5 mg/hr IV, titrate by 2.5 mg/hr q5-15 min. Max 15 mg/hr.
• [Clevidipine](#/drug/clevidipine/sah blood pressure) — 1-2 mg/hr IV, double q90 sec to target. Ultra-short t½ (~1 min).

**Avoid nitroprusside** — increases intracranial pressure and risk of toxicity with prolonged infusion.

**Arterial line** recommended for continuous BP monitoring if extended ED stay anticipated.`,citation:[2,3],treatment:{firstLine:{drug:"Labetalol",dose:"10-20 mg IV bolus, then 2-8 mg/min infusion",route:"IV",frequency:"Bolus over 1-2 min, repeat PRN or continuous infusion",duration:"Until SBP <160 mmHg sustained",notes:"Max 300 mg/24h. Avoid in bradycardia, heart block, severe asthma."},alternative:{drug:"Nicardipine",dose:"5 mg/hr, titrate by 2.5 mg/hr q5-15 min",route:"IV infusion",frequency:"Continuous",duration:"Until SBP <160 mmHg sustained",notes:"Max 15 mg/hr. Preferred if beta-blocker contraindicated. Clevidipine (1-2 mg/hr, double q90 sec) is an alternative with ultra-short half-life."},monitoring:"Arterial line for continuous BP monitoring. Target SBP <160 mmHg. Avoid nitroprusside (increases ICP)."},next:"sah-vasospasm-prev",summary:"Target SBP <160 until aneurysm secured — labetalol or nicardipine IV, avoid nitroprusside (increases ICP), arterial line recommended",safetyLevel:"critical"},Q={id:"sah-vasospasm-prev",type:"info",module:4,title:"Vasospasm Prevention — Nimodipine",body:`[Nimodipine](#/drug/nimodipine/vasospasm prevention) is the **only proven pharmacologic intervention** to reduce morbidity from vasospasm-related ischemia.

**Dosing:** 60 mg PO every 4 hours × 21 days
• **Start within 96 hours of ictus** — the initiation window used in the landmark trial (Pickard 1989); earlier is better
• If unable to swallow: crush and administer via nasogastric tube
• **No evidence for IV nimodipine** — oral route only
• Give to hemodynamically stable patients
• Part of comprehensive stroke center measures

**Evidence:** Cochrane review of 16 trials — risk ratio 0.67 (95% CI 0.55-0.81) for secondary ischemia. Landmark RCT (554 patients) established the standard regimen.

**Not effective for vasospasm prevention:**
• IV magnesium sulfate
• Statins (no benefit in recent large RCTs despite early promise)

**Note:** Can be initiated in the ED but does not necessarily need to start before transfer. Discuss with specialist team.`,citation:[9,10],treatment:{firstLine:{drug:"Nimodipine",dose:"60 mg",route:"PO (or via NG tube if unable to swallow)",frequency:"Every 4 hours",duration:"21 days",notes:"Only proven pharmacologic intervention for vasospasm prevention. Oral route only (no evidence for IV). Give to hemodynamically stable patients."},monitoring:"Monitor BP (may cause hypotension). Peak vasospasm risk days 7-10. IV magnesium and statins NOT effective for prevention."},next:"sah-seizure-mgmt",summary:"Nimodipine 60mg PO q4h x21 days — only proven intervention for vasospasm, oral route only, IV magnesium and statins NOT effective"},Y={id:"sah-seizure-mgmt",type:"info",module:4,title:"Seizure Management",body:`Up to **20% of patients** have a seizure during or soon after aSAH. Seizures can cause rebleeding from an unsecured aneurysm.

**Key points:**
• **No RCTs** on prophylactic antiepileptic drugs (AEDs) in SAH
• **Phenytoin should be avoided** — associated with worse outcomes, functional decline, and cognitive disability
• If prophylaxis is used, prefer a **short course (<3 days)** — same benefit as longer courses without cumulative adverse effects

**If prophylaxis is initiated:**
• [Levetiracetam](#/drug/levetiracetam/sah seizure) 500 mg PO/IV BID — preferred due to better side-effect profile
• No hepatic metabolism, no drug interactions, no cardiac effects

**Reasonable to defer AED initiation** to the inpatient management service in patients who have not already seized. Use in accordance with local institutional protocols.`,citation:[2,3],treatment:{firstLine:{drug:"Levetiracetam",dose:"500 mg",route:"PO or IV",frequency:"Twice daily (BID)",duration:"<3 days if used prophylactically",notes:"Preferred AED due to better side-effect profile. No hepatic metabolism, no drug interactions, no cardiac effects. Avoid phenytoin (worse outcomes)."},monitoring:"Monitor for seizure activity. Seizures can cause rebleeding from unsecured aneurysm. Reasonable to defer AED initiation to inpatient service if no seizures."},next:"sah-rebleed-prev",summary:"Seizures in up to 20% — levetiracetam preferred over phenytoin (worse outcomes), short course <3 days if prophylaxis used",safetyLevel:"warning"},Z={id:"sah-rebleed-prev",type:"info",module:4,title:"Rebleeding Prevention",body:`Rebleeding is **one of the most devastating complications** after aSAH, with the highest mortality of any complication.

• Cumulative incidence: **8-23%** in first 72 hours
• **50-90% of episodes occur within first 6 hours** after primary bleed
• Clinical signs: acute/worsening headache, decreased consciousness, loss of brainstem reflexes, posturing, respiratory arrest, seizures

**Risk factors for rebleeding:**
• High-grade SAH (Hunt & Hess 4-5)
• Larger aneurysms
• Prolonged time to surgery
• Sentinel/warning bleeds
• Catheter angiography

**Prevention strategies:**
• **Early definitive repair** — primary strategy (within 24-72 hours per 2023 AHA/ASA)
• **Blood pressure control** — SBP <160 mmHg
• **Antifibrinolytics (TXA): NOT recommended** by 2023 AHA/ASA. The ULTRA trial (Post 2021, Lancet) showed ultra-early short-course TXA did not improve 6-month functional outcomes (mRS 0-3: 60% TXA vs 64% control) and the rate of excellent outcome (mRS 0-2) was *lower* in the TXA arm. Increased hydrocephalus (pooled +13%) and seizures (17% vs 10%, OR 1.95) signals — risks outweigh the modest rebleed reduction. [16]

**Rapid diagnosis + early repair** remains the optimal approach.`,citation:[2,14,16],next:"sah-cardiac-comp",summary:"Rebleeding 8-23% in first 72h (50-90% within 6h) — highest mortality of any SAH complication, early repair is primary prevention. TXA NOT recommended per 2023 AHA/ASA (ULTRA trial negative).",safetyLevel:"critical"},c={id:"sah-cardiac-comp",type:"info",module:4,title:"Cardiac Complications",body:`[SAH ECG Changes](#/info/sah-ecg-changes) — detailed reference.

Cardiac abnormalities are **common** following acute sSAH due to catecholamine surge and autonomic stimulation.

**ECG changes (50-100% of patients):**
• Nonspecific ST-segment and T-wave changes
• Prolonged QRS, U waves, prolonged QT interval
• ST elevations mimicking MI — coronary angiography typically normal
• Serious arrhythmias in <5% (associated with worse outcomes)

**Troponin:** Elevated in 20-40% of acute cases. Indicates cardiopulmonary complications and worse outcomes.

**Neurogenic stunned myocardium (Takotsubo):**
• Acutely depressed EF (can be as low as 20%)
• Apical akinesis/ballooning with normal coronary arteries
• Transient — most recover over several weeks
• May present with pulmonary edema and ACS symptoms

**Management:** SAH is a **contraindication to thrombolytics and anticoagulants**. Focus on the primary neurologic insult while supporting cardiac dysfunction.`,citation:[2,3],next:"sah-definitive",summary:"ECG changes in 50-100%, troponin elevated in 20-40% — neurogenic stunned myocardium (Takotsubo), SAH contraindicates thrombolytics/anticoagulants",safetyLevel:"warning"},f={id:"sah-definitive",type:"info",module:5,title:"Definitive Aneurysm Repair",body:`**Vascular imaging:** Cerebral angiography (DSA) is the gold standard for preoperative planning. CTA has 97-99% sensitivity. Angiography may be negative in 10-20% (perimesencephalic hemorrhage, vasospasm, thrombosed aneurysm).

**Two approaches to aneurysm repair:**

**Endovascular coiling:**
• ISAT trial (2,143 patients) — improved outcomes vs clipping
• Slightly higher rebleeding risk
• Increasing use as first-line approach

**Microvascular clipping:**
• Higher seizure risk
• May be necessary for certain aneurysm anatomies

**Timing:** Early treatment within 72 hours is the common approach.

The choice depends on **aneurysm anatomy, clinician expertise, and patient factors** — best made by a multidisciplinary team.`,citation:[2,11],next:"sah-special-pop",summary:"Endovascular coiling (ISAT: improved outcomes) vs microvascular clipping — early treatment within 72h, choice depends on anatomy and expertise",skippable:!0},n={id:"sah-special-pop",type:"info",module:5,title:"Special Populations",body:`**Pregnant/Postpartum Women:**
• Pregnancy and postpartum are hypercoagulable states
• Also consider: ischemic stroke, cerebral venous thrombosis, RCVS, pre-eclampsia, PRES
• Management principles are the same

**Anticoagulated Patients:**
• Reverse therapeutic anticoagulation in the acute setting
• **Do NOT reverse antiplatelet agents** unless neurosurgical procedure is planned — transfusion without benefit increases mortality

**Perimesencephalic Hemorrhage:**
• 10% of sSAH; blood confined around midbrain on CT
• Normal angiogram required (DSA is test of choice)
• **Excellent prognosis** — 98% survive without deficits
• Fewer complications than aSAH

**Acute Clinical Deterioration:**
• Repeat CT immediately to identify cause
• Possible causes: rebleeding, cerebral infarction, acute hydrocephalus, subdural extension
• These declines are potentially treatable — early identification is key`,citation:[2,3],next:"sah-dispo",summary:"Pregnant/postpartum: same principles, also consider CVT/RCVS/preeclampsia — anticoagulated: reverse, but do NOT reverse antiplatelets without surgical plan",skippable:!0},o={id:"sah-dispo",type:"question",module:5,title:"Disposition",body:`All patients with confirmed SAH require **ICU admission**, preferably a neurointensive care unit, for continuous monitoring until definitive aneurysm repair.

**Better outcomes at high-volume centers** — meta-analysis of 36,000+ patients: reduction in mortality (OR 0.77, 95% CI 0.60-0.97).

**Transfer considerations:**
• Average 5.2 hours from diagnosis to arrival at neurosurgical center
• 90% arrive without significant GCS deterioration
• Air transport is safe and effective
• Prearranged interfacility agreements facilitate efficient transfer`,citation:[2,12],options:[{label:"Transfer to specialized center",description:"Requires transfer to a high-volume center with neurosurgical/endovascular capability",next:"sah-transfer",urgency:"critical"},{label:"At specialized center",description:"Already at a center with neurosurgical ICU and repair capabilities",next:"sah-icu",urgency:"urgent"}],summary:"All confirmed SAH require ICU admission — better outcomes at high-volume centers (OR 0.77 mortality), 90% arrive without GCS deterioration"},r={id:"sah-transfer",type:"result",module:5,title:"Transfer to High-Volume Center",body:`**Arrange emergent transfer** to a center with:
• Neurosurgical ICU
• Both surgical (clipping) and endovascular (coiling) capabilities
• Multidisciplinary neurovascular team

**Pre-transfer management:**
• Secure airway if GCS ≤8
• Continuous cardiac monitoring and BP management (SBP <160)
• Start [Nimodipine](#/drug/nimodipine/vasospasm prevention) 60 mg PO q4h if hemodynamically stable
• Communicate Hunt & Hess grade, Fisher grade, and CT findings to receiving team
• NPO for potential procedural intervention
• Bring all imaging on disc or ensure electronic transfer

**Transfer is generally safe** — 90% of patients arrive without significant clinical deterioration.`,recommendation:"Emergent transfer to high-volume neurosurgical center for definitive aneurysm repair and neurointensive care",confidence:"definitive",citation:[2,12],treatment:{firstLine:{drug:"Nimodipine",dose:"60 mg",route:"PO (or via NG tube)",frequency:"Every 4 hours",duration:"21 days total",notes:"Start if hemodynamically stable. Continue during and after transfer."},monitoring:"BP management (SBP <160). Secure airway if GCS ≤8. Continuous cardiac monitoring during transfer."}},t={id:"sah-icu",type:"result",module:5,title:"Neuro ICU Admission",body:`**Admit to neurointensive care unit** for:
• Continuous hemodynamic and neuro monitoring
• Definitive aneurysm repair (within 72 hours)
• Vasospasm surveillance (peak risk days 7-10)
• Management of secondary complications

**Ongoing ED management until bed available:**
• BP target SBP <160 with titratable IV agents
• [Nimodipine](#/drug/nimodipine/vasospasm prevention) 60 mg PO q4h
• Serial neuro checks q1h
• NPO status maintained
• Adequate analgesia and antiemetics
• Watch for clinical deterioration — repeat CT immediately if decline

**Prognosis:** In-hospital mortality >30% even at high-volume centers. Aggressive approaches may still be warranted in severe cases (Hunt & Hess 4-5) given improved modern outcomes.`,recommendation:"Neurointensive care admission with definitive aneurysm repair within 72 hours and vasospasm monitoring for 14 days",confidence:"definitive",citation:[2,3,12],treatment:{firstLine:{drug:"Nimodipine",dose:"60 mg",route:"PO (or via NG tube)",frequency:"Every 4 hours",duration:"21 days total",notes:"Continue for vasospasm prevention. Peak risk days 7-10."},alternative:{drug:"Labetalol or Nicardipine",dose:"Labetalol 2-8 mg/min or Nicardipine 5-15 mg/hr",route:"IV infusion",frequency:"Continuous",duration:"Until SBP <160 mmHg sustained",notes:"Titratable IV agents for BP control while awaiting ICU bed."},monitoring:"Serial neuro checks q1h. BP target SBP <160. Watch for clinical deterioration and repeat CT immediately if decline."}},B=[b,g,j,k,m,q,w,x,y,z,J,X,$,l,u,v,Q,Y,Z,c,f,n,o,r,t],F=B.length,K=["Recognition","Diagnostics","Severity","ED Management","Disposition"],W=[{text:"Keep SBP <160 mmHg until aneurysm secured to prevent rebleeding (labetalol or nicardipine IV; avoid nitroprusside)",nodeId:"sah-bp-control"},{text:"Nimodipine 60 mg PO/NG q4h to prevent vasospasm (start within 96 hours)",nodeId:"sah-vasospasm-prev"},{text:"Stat non-contrast head CT (98% sensitive if <6 hours from onset)",nodeId:"sah-ct"},{text:"LP if CT negative and high suspicion (xanthochromia, elevated RBC count)",nodeId:"sah-lp"},{text:"Neurosurgery consult immediately for aneurysm securing (clipping vs coiling)",nodeId:"sah-definitive"},{text:"Prevent Valsalva: stool softeners, antiemetics, adequate analgesia",nodeId:"sah-rebleed-prev"},{text:"If seizure prophylaxis used: levetiracetam 500 mg PO/IV BID, short course <3 days (avoid phenytoin)",nodeId:"sah-seizure-mgmt"},{text:"Maintain euvolemia (avoid hypovolemia which worsens vasospasm)",nodeId:"sah-initial-mgmt"}],e=[{num:1,text:"Godwin SA, Cherkas DS, Panagos PD, et al. Clinical policy: critical issues in the evaluation and management of adult patients presenting to the emergency department with acute headache. Ann Emerg Med. 2019;74(4):e41-e74."},{num:2,text:"Hoh BL, Ko NU, Amin-Hanjani S, et al. 2023 Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2023;54(7):e314-e370. doi:10.1161/STR.0000000000000436"},{num:3,text:"Diringer MN, Bleck TP, Claude Hemphill J 3rd, et al. Critical care management of patients following aneurysmal subarachnoid hemorrhage: recommendations from the Neurocritical Care Society's Multidisciplinary Consensus Conference. Neurocrit Care. 2011;15(2):211-240."},{num:4,text:"Perry JJ, Stiell IG, Sivilotti ML, et al. Clinical decision rules to rule out subarachnoid hemorrhage for acute headache. JAMA. 2013;310(12):1248-1255."},{num:5,text:"Perry JJ, Stiell IG, Sivilotti ML, et al. Sensitivity of computed tomography performed within six hours of onset of headache for diagnosis of subarachnoid haemorrhage: prospective cohort study. BMJ. 2011;343:d4277."},{num:6,text:"Dubosh NM, Bellolio MF, Rabinstein AA, et al. Sensitivity of early brain computed tomography to exclude aneurysmal subarachnoid hemorrhage: a systematic review and meta-analysis. Stroke. 2016;47(3):750-755."},{num:7,text:"Hunt WE, Hess RM. Surgical risk as related to time of intervention in the repair of intracranial aneurysms. J Neurosurg. 1968;28(1):14-20."},{num:8,text:"Frontera JA, Claassen J, Schmidt JM, et al. Prediction of symptomatic vasospasm after subarachnoid hemorrhage: the modified Fisher scale. Neurosurgery. 2006;59(1):21-27."},{num:9,text:"Pickard JD, Murray GD, Illingworth R, et al. Effect of oral nimodipine on cerebral infarction and outcome after subarachnoid haemorrhage: British aneurysm nimodipine trial. BMJ. 1989;298(6674):636-642."},{num:10,text:"Dorhout Mees SM, Rinkel GJ, Feigin VL, et al. Calcium antagonists for aneurysmal subarachnoid haemorrhage. Cochrane Database Syst Rev. 2007(3):CD000277."},{num:11,text:"Molyneux A, Kerr R, Stratton I, et al. International Subarachnoid Aneurysm Trial (ISAT) of neurosurgical clipping versus endovascular coiling in 2143 patients with ruptured intracranial aneurysms: a randomised trial. Lancet. 2002;360(9342):1267-1274."},{num:12,text:"Boogaarts HD, van Amerongen MJ, de Vries J, et al. Caseload as a factor for outcome in aneurysmal subarachnoid hemorrhage: a systematic review and meta-analysis. J Neurosurg. 2014;120(3):605-611."},{num:13,text:"Perry JJ, Spacek A, Forbes M, et al. Is the combination of negative computed tomography result and negative lumbar puncture result sufficient to rule out subarachnoid hemorrhage? Ann Emerg Med. 2008;51(6):707-713."},{num:14,text:"Larsen CC, Astrup J. Rebleeding after aneurysmal subarachnoid hemorrhage: a literature review. World Neurosurg. 2013;79(2):307-312."},{num:15,text:"Perry JJ, Sivilotti MLA, Émond M, et al. Prospective Implementation of the Ottawa Subarachnoid Hemorrhage Rule and 6-Hour Computed Tomography Rule. Stroke. 2020;51(2):424-430."},{num:16,text:"Post R, Germans MR, Tjerkstra MA, et al. Ultra-early tranexamic acid after subarachnoid haemorrhage (ULTRA): a randomised controlled trial. Lancet. 2021;397(10269):112-118. doi:10.1016/S0140-6736(20)32518-6"}];export{F as SAH_NODE_COUNT,B as SAH_NODES,K as SAH_MODULE_LABELS,W as SAH_CRITICAL_ACTIONS,e as SAH_CITATIONS};
