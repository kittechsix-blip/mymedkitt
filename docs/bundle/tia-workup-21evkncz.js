import"./shared-747pq79z.js";var b=[{text:"Fingerstick glucose immediately (rule out hypoglycemia mimic)",nodeId:"tia-workup-intro"},{text:"12-lead ECG ASAP (detect atrial fibrillation in ~7%)",nodeId:"tia-workup-intro"},{text:"MRI with DWI when feasible (distinguish TIA from minor stroke)",nodeId:"tia-brain-imaging"},{text:"CTA head/neck to identify large vessel stenosis/dissection",nodeId:"tia-vascular-imaging"},{text:"Load DAPT if non-cardioembolic (ASA 162-325 mg + clopidogrel 300-600 mg)",nodeId:"tia-dapt-treatment"},{text:"Start high-intensity statin immediately (atorvastatin 80 mg)",nodeId:"tia-statin-treatment"},{text:"Symptomatic carotid stenosis ≥50% requires CEA/CAS within 2 weeks",nodeId:"tia-large-artery"},{text:"Atrial fibrillation requires anticoagulation (NOT DAPT)",nodeId:"tia-cardioembolic"},{text:"DAPT x 21 days then transition to aspirin monotherapy",nodeId:"tia-dapt-treatment"},{text:"Do NOT delay treatment - 90-day stroke risk up to 17.8%, 50% in first 2 days",nodeId:"tia-start"}],a=[{id:"tia-start",type:"info",module:1,title:"TIA Workup: Overview",body:`**Transient Ischemic Attack (TIA)** is an acute neurovascular syndrome with transient focal neurologic dysfunction attributable to a specific vascular territory, with rapid resolution and **no evidence of infarction on DWI-MRI**.

**Critical points:**
- Resolved symptoms + Positive DWI = **Ischemic Stroke** (not TIA)
- Resolved symptoms + Negative DWI = **True TIA**
- 90-day stroke risk up to 17.8%, with ~50% in first 2 days
- Up to 60% of TIA clinic referrals are mimics

**This consult covers:**
1. Presentation and TIA mimics
2. Risk stratification (ABCD2, Canadian TIA Score)
3. ED workup (labs, imaging, cardiac)
4. Etiology (TOAST classification)
5. Treatment (DAPT, statin, BP)
6. Disposition (admit vs discharge criteria)

**Goal:** Rapid risk-stratified evaluation to prevent early stroke. [1][2]`,citation:[1,2],calculatorLinks:[{id:"tia-abcd2",label:"ABCD2 Score"},{id:"tia-canadian-score",label:"Canadian TIA Score"}],next:"tia-definition",summary:"Resolved focal neuro + negative DWI = true TIA; 90-day stroke risk up to 17.8%, 50% in first 2 days"},{id:"tia-definition",type:"info",module:1,title:"TIA Definition: Tissue vs Time",body:`**Modern Tissue-Based Definition (AHA 2009, reaffirmed 2023):**
- Acute focal neurologic dysfunction
- Symptoms attributable to a single vascular territory
- Rapid resolution
- **No infarction on diffusion-weighted MRI (DWI)**

**Time-Based (Legacy):**
- Symptoms resolve within 24 hours
- Limitation: ~30-50% of "TIAs" by time criteria have infarct on MRI

**Clinical Reality:**
- Most true TIAs last <1 hour (often <15 minutes)
- Duration >1 hour significantly increases likelihood of DWI positivity
- If MRI unavailable, reasonable to diagnose TIA clinically with negative CT and symptom resolution <24h

**Epidemiology:**
- Incidence: 240,000-500,000/year in US
- 2-day stroke risk: 4-8%
- 7-day stroke risk: 5-12%
- 90-day stroke risk: up to 17.8% [1][2]`,images:[{src:"images/tia-workup/dwi-acute-infarct.png",alt:"Axial brain DWI (left) showing bright signal and ADC map (right) showing dark match indicating acute ischemic infarction",caption:'DWI MRI: restricted diffusion in acute ischemic stroke — the same sequence distinguishing DWI-positive TIA from true TIA (no infarct). ~30-50% of "TIAs" by time criteria are DWI-positive. (CC BY 4.0)'}],citation:[1,2],next:"tia-classic-presentation",summary:'Tissue-based definition: no infarct on DWI MRI — 30-50% of time-based "TIAs" are actually strokes',skippable:!0},{id:"tia-classic-presentation",type:"info",module:1,title:"Classic TIA Presentation",body:`**Red Flags FOR TIA (Against Mimics):**

**Symptom Quality:**
- **Sudden onset** (maximal at onset, "like a switch")
- **Negative symptoms** (weakness, numbness, vision loss)
- **Definite focal deficits** in single vascular territory

**Typical TIA Symptoms:**
- Unilateral motor weakness
- Unilateral sensory loss
- Speech disturbance (aphasia, dysarthria)
- Monocular vision loss (amaurosis fugax)
- Hemianopia
- Ataxia, vertigo with other posterior circulation signs

**Timing:**
- Duration <1 hour (most <15 minutes)
- Complete resolution by time of evaluation

**Risk Factors:**
- Hypertension
- Diabetes
- Atrial fibrillation
- Prior stroke/TIA
- Carotid stenosis
- Coronary artery disease [1][3]`,citation:[1,3],next:"tia-vascular-territories",summary:"Sudden onset, negative symptoms, focal deficit in single vascular territory, duration <1h, risk factors",skippable:!0},{id:"tia-vascular-territories",type:"info",module:1,title:"Vascular Territory Patterns",body:`**Anterior Circulation (Carotid):**

**MCA Territory:**
- Contralateral face/arm > leg weakness
- Contralateral sensory loss
- Aphasia (dominant hemisphere)
- Neglect (non-dominant hemisphere)

**ACA Territory:**
- Contralateral leg > arm weakness
- Personality changes, abulia

**Ophthalmic Artery:**
- Amaurosis fugax (monocular vision loss)
- "Curtain coming down" description

**Posterior Circulation (Vertebrobasilar):**
- Diplopia, dysarthria, dysphagia
- Crossed deficits (ipsilateral face + contralateral body)
- Ataxia, vertigo with other brainstem signs
- Bilateral visual loss

**Key Point:** Symptoms must fit a single vascular territory. Non-anatomic symptoms suggest mimic. [1]`,citation:[1],next:"tia-mimics",summary:"MCA (face/arm > leg), ACA (leg > arm), ophthalmic (amaurosis), posterior (crossed deficits, diplopia)",skippable:!0},{id:"tia-mimics",type:"info",module:1,title:"TIA Mimics (Up to 60% of Referrals)",body:`**Common Mimics:**

| Mimic | Key Differentiating Features |
|-------|------------------------------|
| **Migraine with aura** | Gradual spread (5-20 min), positive phenomena (scintillations, tingling), headache follows |
| **Seizure/Todd's** | Convulsive activity, tongue bite, postictal confusion, gradual recovery |
| **Hypoglycemia** | Rapidly correctable, autonomic symptoms, altered consciousness |
| **Syncope** | Loss of consciousness, diffuse (not focal), prodrome, rapid recovery |
| **Vestibular** | Isolated vertigo, positional, Dix-Hallpike positive, no other neuro signs |
| **TGA** | Isolated memory dysfunction, repetitive questioning, no motor deficits |
| **Anxiety/panic** | Bilateral symptoms, hyperventilation, prolonged duration |

**Red Flags AGAINST TIA:**
- Gradual onset or spread
- Positive phenomena (tingling, scintillations)
- Loss of consciousness
- Bilateral symptoms
- Headache preceding symptoms
- Non-anatomic distribution [1][3]`,citation:[1,3],next:"tia-mimic-question",summary:"Up to 60% of TIA referrals are mimics — migraine, seizure, hypoglycemia, syncope, vestibular, TGA"},{id:"tia-mimic-question",type:"question",module:1,title:"Clinical Presentation Assessment",body:`**Assess the presentation:**

Does the history suggest true TIA or a potential mimic?

**Favors TIA:**
- Sudden onset, maximal immediately
- Negative symptoms (weakness, numbness, vision loss)
- Single vascular territory
- Duration <1 hour
- Vascular risk factors present

**Favors Mimic:**
- Gradual onset or spread
- Positive phenomena
- Non-anatomic distribution
- Loss of consciousness
- Preceding headache

What is your clinical assessment?`,citation:[1,3],options:[{label:"Likely TIA",description:"Typical presentation, proceed with workup",next:"tia-risk-strat-intro"},{label:"Possible TIA, uncertain",description:"Atypical features, still warrants workup",next:"tia-risk-strat-intro"},{label:"Likely mimic",description:"Features more consistent with mimic",next:"tia-mimic-workup"}],summary:"Sudden onset + negative symptoms + single territory favors TIA; gradual/positive phenomena favors mimic"},{id:"tia-mimic-workup",type:"info",module:1,title:"When TIA Mimic Suspected",body:`**Even if mimic suspected, consider:**

**Still perform basic TIA workup if:**
- Any vascular risk factors present
- Cannot definitively confirm mimic diagnosis
- First episode (no prior similar events)
- Patient/family concerned about stroke

**Minimum evaluation:**
- Fingerstick glucose
- ECG (rule out afib)
- Basic neuro exam
- CT head if any red flags

**Specific mimic workups:**
- **Migraine:** History, triggers, prior similar events
- **Seizure:** Witnesses, tongue bite, postictal state, EEG
- **Hypoglycemia:** Glucose, response to correction
- **Vestibular:** HINTS exam, Dix-Hallpike
- **Syncope:** Orthostatics, ECG, cardiac workup

**When in doubt, treat as TIA.** The consequences of missing a TIA far outweigh over-evaluation. [1][2]`,citation:[1,2],next:"tia-risk-strat-intro",summary:"Even if mimic suspected, perform basic workup if any risk factors — consequences of missing TIA outweigh over-evaluation"},{id:"tia-risk-strat-intro",type:"info",module:2,title:"Risk Stratification Overview",body:`**Goal:** Identify patients at highest risk for early stroke.

**Available Tools:**

1. **ABCD2 Score** (Classic but limited)
   - Simple 7-point scale
   - ACEP 2016: Do NOT use alone to identify safe discharges
   - Poor sensitivity for low-risk, poor specificity for high-risk

2. **Canadian TIA Score** (Preferred, validated 2021)
   - 13 variables including imaging findings
   - Superior discrimination (AUC 0.70 vs 0.60)
   - Better risk stratification across all categories

3. **High-Risk Features** (Absolute indications)
   - Override any score
   - Mandate admission or urgent intervention

**Best Practice:** Use Canadian TIA Score when possible, but always identify high-risk features regardless of score. [2][4]`,citation:[2,4],calculatorLinks:[{id:"tia-abcd2",label:"ABCD2 Calculator"},{id:"tia-canadian-score",label:"Canadian TIA Score"}],next:"tia-abcd2-score",summary:"Canadian TIA Score preferred (AUC 0.70 vs 0.60), but always identify high-risk features regardless of score"},{id:"tia-abcd2-score",type:"info",module:2,title:"ABCD2 Score",body:`**Components:**

| Variable | Criteria | Points |
|----------|----------|--------|
| **A**ge | >=60 years | 1 |
| **B**lood Pressure | SBP >=140 or DBP >=90 | 1 |
| **C**linical Features | Unilateral weakness | 2 |
| | Speech disturbance (no weakness) | 1 |
| **D**uration | >=60 minutes | 2 |
| | 10-59 minutes | 1 |
| **D**iabetes | Present | 1 |

**Total: 0-7 points**

**Risk Stratification:**

| Score | Risk | 2-Day Stroke | 7-Day Stroke |
|-------|------|--------------|---------------|
| 0-3 | Low | ~1% | ~1.2% |
| 4-5 | Moderate | ~4% | ~5.9% |
| 6-7 | High | ~8% | ~11.7% |

**ACEP 2016 Level B:** Do NOT rely on ABCD2 alone to identify patients safe for discharge. Does not account for mechanism (large vessel, cardioembolic). [2][4]`,citation:[2,4],calculatorLinks:[{id:"tia-abcd2",label:"ABCD2 Calculator"}],next:"tia-canadian-score",summary:"ABCD2 0-7: do NOT rely alone for safe discharge (ACEP Level B) — does not account for mechanism",skippable:!0},{id:"tia-canadian-score",type:"info",module:2,title:"Canadian TIA Score (Preferred)",body:`**13 Variables - Superior to ABCD2**

**Clinical (9):**
| Variable | Points |
|----------|--------|
| First TIA ever | +2 |
| Duration >=10 min | +2 |
| History of carotid stenosis | +2 |
| On antiplatelet therapy | +3 |
| Gait disturbance | +1 |
| Unilateral weakness | +1 |
| History of vertigo | -3 |
| DBP >=110 mmHg | +3 |
| Dysarthria or aphasia | +1 |

**Investigation (4):**
| Variable | Points |
|----------|--------|
| Afib on ECG | +2 |
| Infarction on CT | +1 |
| Platelets >=400 | +2 |
| Glucose >=270 mg/dL | +3 |

**7-Day Risk:**
| Category | Score | Risk |
|----------|-------|------|
| Low | <=3 | 0.5% |
| Medium | 4-8 | 2.3% |
| High | >=9 | 5.9% |

**Validation:** AUC 0.70 vs ABCD2 0.60 (p<0.001) in 7,607 patients. [4]`,citation:[4],calculatorLinks:[{id:"tia-canadian-score",label:"Canadian TIA Calculator"}],next:"tia-high-risk-features",summary:"13-variable score with investigation findings — superior to ABCD2, 5 risk tiers from minimal to critical",skippable:!0},{id:"tia-high-risk-features",type:"info",module:2,title:"High-Risk Features (Override Scores)",body:`**Admit regardless of risk score if ANY present:**

1. **Crescendo TIA**
   - >1 TIA within 7 days
   - Indicates unstable plaque or ongoing embolization

2. **Large Vessel Stenosis >=50%**
   - Carotid or intracranial
   - May need urgent intervention

3. **Atrial Fibrillation**
   - New or known, requires anticoagulation
   - Cannot safely start DOAC without observation

4. **Acute Infarct on Imaging**
   - DWI positive = stroke, not TIA
   - Higher risk even if symptoms resolved

5. **Known Hypercoagulable State**
   - May need specialized anticoagulation

6. **Cardioembolic Source**
   - LV thrombus, valvular disease

7. **Fluctuating/Stuttering Symptoms**
   - Ongoing ischemia concern

8. **Cannot Complete Outpatient Workup <48-72h**
   - No rapid TIA clinic access [1][2]`,citation:[1,2],next:"tia-risk-question",summary:"Admit regardless of score: crescendo TIA, stenosis >=50%, afib, DWI+, hypercoagulable, fluctuating symptoms",safetyLevel:"warning"},{id:"tia-risk-question",type:"question",module:2,title:"Risk Assessment",body:`**Based on your assessment:**

- Review ABCD2 and/or Canadian TIA Score
- Check for high-risk features
- Consider ability to complete outpatient workup

What is the patient's risk category?`,citation:[1,2,4],options:[{label:"High-risk features present",description:"Admission indicated",next:"tia-workup-intro",urgency:"critical"},{label:"Moderate-high risk score (no high-risk features)",description:"Consider observation or admission",next:"tia-workup-intro",urgency:"urgent"},{label:"Low risk (score AND features)",description:"May be discharge candidate with rapid follow-up",next:"tia-workup-intro"}],summary:"Combine risk score + high-risk features + outpatient workup access for disposition decision"},{id:"tia-workup-intro",type:"info",module:3,title:"ED Workup Overview",body:`**Immediate Assessment (STAT):**
- Fingerstick glucose (rule out hypoglycemia mimic)
- Vital signs including BP in both arms
- Focused neuro exam (document any deficits)
- 12-lead ECG (detect afib - found in ~7%)

**The workup serves dual purposes:**
1. Identify treatable etiology
2. Risk stratify for disposition

**Required Elements:**
- Laboratory studies
- Brain imaging (CT, ideally MRI)
- Vascular imaging (CTA)
- Cardiac evaluation (ECG, consider echo)

**ACEP 2016 Recommendations:**
- Level B: Obtain MRI with DWI when feasible
- Level B: Obtain cervical vascular imaging (CTA, MRA, or US) [1][2]`,citation:[1,2],calculatorLinks:[{id:"tia-workup-checklist",label:"Workup Checklist"}],next:"tia-labs",summary:"STAT glucose + ECG, then labs, brain imaging (CT/MRI), vascular imaging (CTA), cardiac eval"},{id:"tia-labs",type:"info",module:3,title:"Laboratory Studies",body:`**Required Labs:**

| Test | Rationale |
|------|-----------|
| **Fingerstick glucose** | Hypoglycemia mimic |
| **CBC** | Anemia, thrombocytosis, polycythemia |
| **BMP/CMP** | Electrolytes, renal function (for contrast) |
| **PT/INR, PTT** | Baseline before anticoagulation |
| **Lipid panel** | Guides statin therapy |
| **HbA1c** | Undiagnosed diabetes |

**Consider:**
| Test | When |
|------|------|
| **Troponin** | Cardiac symptoms, concern for MI |
| **TSH** | Afib detected |
| **Hypercoagulable panel** | Young patient, no risk factors, cryptogenic |

**Key Finding for Canadian TIA Score:**
- Glucose >=270 mg/dL = +3 points
- Platelets >=400 = +2 points [1][2]`,citation:[1,2],next:"tia-brain-imaging",summary:"Glucose, CBC, BMP, coags, lipids, HbA1c — glucose >=270 and platelets >=400 affect Canadian TIA score",skippable:!0},{id:"tia-brain-imaging",type:"info",module:3,title:"Brain Imaging",body:`**Non-Contrast CT Head:**
- **Role:** Rule out hemorrhage, mass, large established stroke
- **Limitation:** Low sensitivity for acute ischemic infarct (~16-30%)
- **Obtain:** Immediately in ED

**MRI with DWI (Preferred):**
- **Role:** Distinguish true TIA (negative) from minor stroke (positive)
- **Sensitivity:** ~80-90% for acute infarct in first 24h
- **Critical Finding:** ~30-50% of clinical "TIAs" have infarct = stroke
- **Timing:** Ideally within 24 hours of symptom onset

**If DWI Positive:**
- Patient has had a stroke, not TIA
- Higher recurrent stroke risk
- Same treatment approach but changes risk stratification

**AHA 2023:** "When MRI cannot be obtained acutely, it remains reasonable to make a clinical diagnosis of TIA based on negative NCCT and symptom resolution within 24 hours." [1][2]`,citation:[1,2],next:"tia-vascular-imaging",summary:"MRI DWI preferred — 30-50% of clinical TIAs have infarct; CT alone has only 16-30% sensitivity"},{id:"tia-vascular-imaging",type:"info",module:3,title:"Vascular Imaging",body:`**CTA Head and Neck (Preferred in ED):**
- Identifies large vessel stenosis, occlusion, dissection
- ~50% of TIA patients have abnormal cerebrovascular imaging
- Fast, widely available, high accuracy

**Critical Findings:**
- Carotid stenosis >=50% (may need urgent intervention)
- Intracranial stenosis
- Arterial dissection

**Alternatives:**

| Modality | Pros | Cons |
|----------|------|------|
| **Carotid Doppler US** | No contrast, bedside | Limited intracranial view |
| **MRA** | No radiation, good accuracy | May overestimate stenosis |
| **Conventional angiography** | Gold standard | Invasive, reserved for discordant results |

**Stenosis Grading (NASCET):**
- <50%: Medical management
- 50-69%: Consider CEA/CAS
- >=70%: CEA/CAS recommended [1][2]`,citation:[1,2],next:"tia-cardiac-workup",summary:"CTA head/neck to identify stenosis >=50%, dissection — 50% of TIA patients have abnormal vascular imaging"},{id:"tia-cardiac-workup",type:"info",module:3,title:"Cardiac Evaluation",body:`**ECG (Required):**
- Detect atrial fibrillation/flutter (~7% of TIA/stroke)
- Evidence of prior MI, LVH
- Obtain ASAP, ideally before disposition

**Echocardiography:**

| Type | When | Detects |
|------|------|---------||
| **TTE** | All patients eventually | LV thrombus, valvular disease, wall motion abnormalities |
| **TEE** | Suspected cardioembolic, young patient, no clear etiology | PFO, LA appendage thrombus, aortic arch atheroma |
| **Bubble study** | Cryptogenic in younger patient | Right-to-left shunt (PFO) |

**Can defer echo to outpatient if:**
- Low-risk features
- Rapid follow-up available
- No afib on ECG

**Extended Cardiac Monitoring:**
- 24-48h Holter if high clinical suspicion
- Extended monitoring (14-30 days) if cryptogenic
- AF detected in additional 5-15% vs ED ECG alone [1][2]`,citation:[1,2],next:"tia-workup-complete-question",summary:"ECG detects afib in ~7%; extended monitoring finds 5-15% more; TTE/TEE for cardioembolic source"},{id:"tia-workup-complete-question",type:"question",module:3,title:"Workup Status",body:`**Based on completed workup, what did you find?**

Review:
- CT/MRI findings
- CTA results (stenosis?)
- ECG (afib?)
- Labs (glucose, platelets)

What are the key findings?`,citation:[1,2],options:[{label:"Significant stenosis (>=50%) identified",description:"May need urgent intervention",next:"tia-large-artery",urgency:"critical"},{label:"Atrial fibrillation detected",description:"Cardioembolic source",next:"tia-cardioembolic",urgency:"urgent"},{label:"Infarct on imaging (DWI positive)",description:"This is a stroke, not TIA",next:"tia-dwi-positive",urgency:"urgent"},{label:"Workup negative/non-specific",description:"Consider other etiologies",next:"tia-etiology-intro"}],summary:"Route by key finding: significant stenosis, afib, DWI+ infarct, or negative workup"},{id:"tia-etiology-intro",type:"info",module:4,title:"TIA Etiology (TOAST Classification)",body:`**Understanding etiology guides treatment:**

| Category | Prevalence | Key Features |
|----------|------------|---------------|
| **Large artery atherosclerosis** | 15-25% | Carotid/intracranial stenosis >=50% |
| **Cardioembolism** | 20-30% | Afib, LV thrombus, valve disease |
| **Small vessel (lacunar)** | 20-25% | HTN/DM, subcortical location |
| **Other determined** | 5% | Dissection, hypercoagulable, vasculitis |
| **Cryptogenic** | 25-40% | No clear etiology after workup |

**Treatment implications:**
- Large artery: Consider revascularization
- Cardioembolic: Anticoagulation, not DAPT
- Small vessel/cryptogenic: DAPT pathway
- Other: Treat specific cause

**Cryptogenic workup:**
- Extended cardiac monitoring
- TEE with bubble study
- Hypercoagulable panel if young [1][5]`,citation:[1,5],next:"tia-etiology-question",summary:"TOAST classification guides treatment — large artery, cardioembolic, small vessel, other, cryptogenic (25-40%)",skippable:!0},{id:"tia-etiology-question",type:"question",module:4,title:"Identified Etiology",body:`**Based on workup, what is the suspected etiology?**

Select the most likely mechanism:`,citation:[1,5],options:[{label:"Large artery atherosclerosis",description:"Carotid or intracranial stenosis",next:"tia-large-artery"},{label:"Cardioembolic (Afib)",description:"Atrial fibrillation identified",next:"tia-cardioembolic"},{label:"Cardioembolic (other source)",description:"PFO, LV thrombus, valve",next:"tia-cardioembolic-other"},{label:"Small vessel/lacunar",description:"HTN/DM, subcortical pattern",next:"tia-small-vessel"},{label:"Dissection suspected",description:"Neck pain, trauma, young patient",next:"tia-dissection"},{label:"Cryptogenic/unknown",description:"No clear etiology identified",next:"tia-cryptogenic"}],summary:"Select most likely mechanism to determine treatment pathway"},{id:"tia-large-artery",type:"info",module:4,title:"Large Artery Atherosclerosis",body:`**Carotid Stenosis Management:**

| Stenosis | Management |
|----------|------------|
| <50% | Medical management only |
| 50-69% | Consider CEA/CAS, medical reasonable |
| >=70% | CEA/CAS recommended if life expectancy >5 years |

**Timing is Critical:**
- **Within 2 weeks** of TIA for symptomatic stenosis >=50%
- **CEA preferred over CAS** if within 7 days (lower stroke risk)
- NNT = 5 if CEA performed within 2 weeks of symptom onset
- NNT = 125 if delayed beyond 12 weeks

**CEA vs CAS:**
| | CEA | CAS |
|---|-----|-----|
| **Preferred if** | Within 2 weeks, age >70 | High surgical risk, radiation, prior CEA |
| **Early stroke risk** | 1.4% if within 2 weeks | 8.3% if within first week |

**Intracranial Stenosis:**
- Medical management preferred (SAMMPRIS trial)
- Consider intervention only if refractory [1][5]`,citation:[1,5],next:"tia-treatment-intro",summary:"Symptomatic stenosis >=50% needs CEA/CAS within 2 weeks — NNT=3 if done within 2 weeks"},{id:"tia-cardioembolic",type:"info",module:4,title:"Cardioembolic: Atrial Fibrillation",body:`**Afib is the most common cardioembolic source.**

**Requires anticoagulation, NOT DAPT:**

| Agent | Dose | Notes |
|-------|------|-------|
| [Apixaban](#/drug/apixaban/atrial fibrillation) (preferred) | 5 mg BID | Lowest bleeding risk |
| [Rivaroxaban](#/drug/rivaroxaban/atrial fibrillation) | 20 mg daily with food | Once daily |
| [Dabigatran](#/drug/dabigatran/pe dvt) | 150 mg BID | Reversible with idarucizumab |
| [Warfarin](#/drug/warfarin/atrial fibrillation) | INR 2-3 | If DOAC contraindicated, mechanical valve |

**Dose reductions (apixaban):**
>=2 of: age >=80, weight <=60 kg, Cr >=1.5 -> 2.5 mg BID

**Timing of Anticoagulation Start:**
- TIA (no infarct): Can start immediately
- Minor stroke: 1-3 days
- Moderate stroke: 3-6 days
- Large stroke: 12-14 days

**"1-2-3-4 Day Rule"** for DOACs after stroke based on infarct size. [1][5]`,citation:[1,5],next:"tia-disposition-intro",summary:"Afib requires anticoagulation NOT DAPT — apixaban preferred, start immediately for TIA without infarct",safetyLevel:"warning"},{id:"tia-cardioembolic-other",type:"info",module:4,title:"Cardioembolic: Other Sources",body:`**Patent Foramen Ovale (PFO):**

**When to evaluate:**
- Cryptogenic stroke/TIA
- Age <60 years (primary guideline recommendation)
- Consider in older patients with high-risk PFO features

**High-risk PFO features:**
- Atrial septal aneurysm
- Large shunt (>20 microbubbles)
- Hypermobile septum

**PFO Closure Evidence (REDUCE, CLOSE, DEFENSE-PFO):**
- HR 0.41 for stroke recurrence vs medical therapy
- ARR 3.4% at 5 years
- Greatest benefit in patients <60 with high-risk features

**Other Cardioembolic Sources:**
- LV thrombus (recent MI, cardiomyopathy) - anticoagulation
- Mechanical valve - warfarin
- Infective endocarditis - treat infection, avoid anticoagulation
- Atrial myxoma - surgical excision [1][5]`,citation:[1,5],next:"tia-treatment-intro",summary:"PFO closure reduces stroke recurrence HR 0.41 in patients <60 with high-risk features",skippable:!0},{id:"tia-small-vessel",type:"info",module:4,title:"Small Vessel Disease (Lacunar)",body:`**Typical features:**
- HTN, diabetes as primary risk factors
- Subcortical or brainstem location on imaging
- Typical lacunar syndromes:
  - Pure motor hemiparesis
  - Pure sensory stroke
  - Ataxic hemiparesis
  - Dysarthria-clumsy hand
  - Sensorimotor stroke

**Treatment:**
- DAPT pathway (same as large artery without significant stenosis)
- Aggressive risk factor control:
  - BP target <130/80
  - HbA1c target <7%
  - High-intensity statin

**No benefit from revascularization**

**Prognosis:**
- Generally lower early recurrence risk than large artery
- Cumulative white matter disease increases dementia risk [1][5]`,citation:[1,5],next:"tia-treatment-intro",summary:"HTN/DM subcortical pattern — DAPT pathway, aggressive BP <130/80 and HbA1c <7%, no revascularization",skippable:!0},{id:"tia-dissection",type:"info",module:4,title:"Cervical Artery Dissection",body:`**When to Suspect:**
- Younger patient (<55)
- Recent trauma or neck manipulation
- Neck pain or headache
- Horner's syndrome (carotid dissection)
- CN deficits (vertebral dissection)

**Imaging:**
- CTA or MRA neck with fat-saturated sequences
- Look for intramural hematoma, string sign, pseudoaneurysm

**Treatment:**
- Antiplatelet vs anticoagulation
- CADISS trial: No difference between ASA and anticoagulation
- Most centers use antiplatelet therapy
- Duration: 3-6 months then reassess

**Contraindications to anticoagulation:**
- Large infarct
- Intracranial extension
- Pseudoaneurysm (relative)

**Follow-up imaging** at 3-6 months to assess healing. [1][5]`,citation:[1,5],next:"tia-treatment-intro",summary:"Young patient, neck pain, Horner syndrome — antiplatelet preferred per CADISS trial, 3-6 months"},{id:"tia-cryptogenic",type:"info",module:4,title:"Cryptogenic TIA",body:`**No clear etiology after routine workup (25-40%)**

**Extended Workup:**

1. **Prolonged cardiac monitoring**
   - 14-30 day event monitor
   - Implantable loop recorder (highest yield)
   - Detects occult afib in 5-15% additional patients

2. **TEE with bubble study**
   - PFO evaluation
   - LA appendage thrombus
   - Aortic arch atheroma

3. **Hypercoagulable workup** (if indicated)
   - Factor V Leiden
   - Prothrombin G20210A
   - Protein C/S, Antithrombin III
   - Antiphospholipid antibodies

**Indications for hypercoagulable workup:**
- Age <55 without traditional risk factors
- History of VTE or recurrent pregnancy loss
- Family history of thrombosis

**Treatment:** DAPT pathway while awaiting extended workup. [1][5]`,citation:[1,5],next:"tia-treatment-intro",summary:"25-40% cryptogenic — extended cardiac monitoring, TEE with bubble study, hypercoagulable panel if indicated",skippable:!0},{id:"tia-dwi-positive",type:"info",module:4,title:"DWI Positive: This is a Stroke",body:`**If DWI shows acute infarct, this is an ischemic stroke, not TIA.**

**Implications:**
- Higher recurrent stroke risk than true TIA
- Same acute treatment approach
- May influence anticoagulation timing if cardioembolic

**For Minor Stroke (NIHSS 0-3):**
- DAPT pathway still appropriate
- Same CHANCE/POINT protocols apply
- 21 days of DAPT then aspirin monotherapy

**Differences from TIA:**
- Document as "minor ischemic stroke" not TIA
- May warrant longer observation
- If cardioembolic: delay anticoagulation per 1-2-3-4 rule

**Continue with treatment pathway below.** [1][5]`,citation:[1,5],next:"tia-treatment-intro",summary:"DWI positive = ischemic stroke not TIA — higher recurrence risk, same acute treatment, document as stroke",safetyLevel:"warning"},{id:"tia-treatment-intro",type:"info",module:5,title:"Treatment Overview",body:`**Acute treatment goals:**
1. Prevent early stroke (DAPT if non-cardioembolic)
2. Initiate secondary prevention (statin, BP)
3. Arrange appropriate disposition

**Treatment depends on etiology:**

| Etiology | Treatment |
|----------|----------|
| Non-cardioembolic | DAPT (POINT/CHANCE) |
| Cardioembolic (Afib) | Anticoagulation |
| Large vessel stenosis | DAPT + revascularization eval |
| Dissection | Antiplatelet (or anticoagulation) |

**Universal treatments:**
- High-intensity statin
- Blood pressure management
- Risk factor modification [1][6]`,citation:[1,6],calculatorLinks:[{id:"tia-dapt-protocol",label:"DAPT Protocol Calculator"}],next:"tia-dapt-treatment",summary:"Non-cardioembolic = DAPT, cardioembolic = anticoagulation; all get statin + BP management"},{id:"tia-dapt-treatment",type:"info",module:5,title:"DAPT: POINT/CHANCE Protocol",body:`**Indication:** High-risk TIA (ABCD2 >=4) or minor stroke (NIHSS <=3), non-cardioembolic.

**Based on CHANCE and POINT Trials:**

**LOADING:**
- Aspirin 162-325 mg (if not already on)
- Clopidogrel 300-600 mg loading dose

**MAINTENANCE:**
- Aspirin 81 mg daily
- Clopidogrel 75 mg daily

**DURATION:**
- 21 days of DAPT (optimal per pooled analysis)
- Then transition to aspirin monotherapy

**TIMING:**
- Ideally within 12-24 hours of symptom onset
- May consider up to 7 days after onset

**Who NOT to give DAPT:**
- Cardioembolic TIA (needs anticoagulation)
- Moderate-severe stroke (NIHSS >3)
- High bleeding risk
- Already on anticoagulation [6][7][8]`,citation:[6,7,8],treatment:{firstLine:{drug:"Clopidogrel",dose:"300-600 mg loading, then 75 mg daily",route:"PO",frequency:"Daily after load",duration:"21 days",notes:"Give with aspirin 81 mg daily. Load both if not already on aspirin."},alternative:{drug:"Aspirin",dose:"162-325 mg loading, then 81 mg daily",route:"PO",frequency:"Daily",duration:"Long-term after 21 days of DAPT",notes:"Continue aspirin monotherapy indefinitely after DAPT period."},monitoring:"Monitor for bleeding. Reassess at 21 days for transition to aspirin monotherapy."},calculatorLinks:[{id:"tia-dapt-protocol",label:"DAPT Dosing Calculator"}],next:"tia-statin-treatment",summary:"ASA 162-325mg + clopidogrel 300-600mg load, then 81mg + 75mg daily x 21 days, then ASA monotherapy"},{id:"tia-statin-treatment",type:"info",module:5,title:"High-Intensity Statin",body:`**Based on SPARCL Trial:**
- Atorvastatin 80 mg reduced stroke recurrence by 16%
- Reduced fatal stroke by 43%

**Protocol:**

**PREFERRED:**
- Atorvastatin 40-80 mg daily
- OR Rosuvastatin 20-40 mg daily

**TARGET:**
- LDL <70 mg/dL (some guidelines <55 mg/dL for very high risk)
- OR >=50% reduction from baseline

**TIMING:**
- Start immediately in ED if not contraindicated
- Do NOT wait for lipid panel results

**Contraindications:**
- Active liver disease
- Known intolerance
- Pregnancy

**Consider adding ezetimibe** if LDL not at goal on high-intensity statin. [1][6]`,citation:[1,6],treatment:{firstLine:{drug:"Atorvastatin",dose:"80 mg",route:"PO",frequency:"Daily",duration:"Long-term",notes:"Start immediately. Target LDL <70 mg/dL."},monitoring:"LFTs at baseline if risk factors. Recheck lipid panel at 4-12 weeks."},next:"tia-bp-treatment",summary:"Atorvastatin 80mg daily — start immediately, do NOT wait for lipid panel, reduces stroke recurrence 16%"},{id:"tia-bp-treatment",type:"info",module:5,title:"Blood Pressure Management",body:`**Acute Phase (First 24-48 hours):**

**Permissive hypertension** - Do not aggressively lower unless:
- SBP >220 mmHg or DBP >120 mmHg
- Hypertensive emergency with end-organ damage
- Receiving thrombolytics (target <185/110)

**For TIA:** Less concern for penumbra, so can treat elevated BP more aggressively than stroke.

**Long-Term Target:**
- <130/80 mmHg (AHA/ASA 2021)
- Initiate/resume antihypertensives before discharge

**Preferred agents:**
- ACE inhibitor or ARB
- Thiazide diuretic
- Combination often needed

**Glucose Management:**
- Target 140-180 mg/dL acutely
- Avoid hypoglycemia
- HbA1c target <7% long-term [1][6]`,citation:[1,6],next:"tia-treatment-summary",summary:"Permissive HTN acutely (unless >220/120), long-term target <130/80, avoid hypoglycemia"},{id:"tia-treatment-summary",type:"info",module:5,title:"Treatment Summary by Etiology",body:`**Non-Cardioembolic (Large artery, small vessel, cryptogenic):**
- DAPT x 21 days then aspirin monotherapy
- High-intensity statin
- BP management (<130/80)
- Revascularization if symptomatic stenosis >=50%

**Cardioembolic (Afib):**
- Anticoagulation (DOAC preferred)
- No DAPT (increased bleeding without benefit)
- Rate/rhythm control
- High-intensity statin, BP management

**Dissection:**
- Antiplatelet (aspirin) for 3-6 months
- Some centers use anticoagulation
- Follow-up imaging at 3-6 months

**All patients:**
- Smoking cessation
- Weight management
- Exercise counseling
- Diabetes control [1][6]`,citation:[1,6],next:"tia-disposition-intro",summary:"Non-cardioembolic = DAPT x 21d; afib = DOAC; dissection = antiplatelet 3-6mo; all get statin + BP control",skippable:!0},{id:"tia-disposition-intro",type:"info",module:6,title:"Disposition Overview",body:`**Disposition Options:**

1. **Admit** - For high-risk features or incomplete workup

2. **ED Observation (23-hour)** - Moderate risk, can complete workup

3. **Discharge with rapid follow-up** - Low risk with complete workup

**Key Questions:**
- Are high-risk features present?
- Is workup complete (or can it be completed rapidly)?
- Is rapid TIA clinic available (<48 hours)?
- Can patient recognize warning signs and return?

**EXPRESS Trial Lesson:**
- Rapid assessment (<1 day) vs delayed (3 days)
- 80% reduction in 90-day stroke risk (2.1% vs 10.3%)
- Speed matters more than setting [1][2][9]`,citation:[1,2,9],calculatorLinks:[{id:"tia-disposition",label:"Disposition Calculator"}],next:"tia-admission-criteria",summary:"EXPRESS trial: rapid assessment (<1 day) = 80% reduction in 90-day stroke risk — speed matters more than setting"},{id:"tia-admission-criteria",type:"info",module:6,title:"Admission Criteria",body:`**Admit if ANY of the following:**

**High-risk features:**
- Crescendo TIA (>1 in 7 days)
- Atrial fibrillation requiring anticoagulation initiation
- Symptomatic carotid stenosis >=50%
- Acute infarct on DWI
- Known hypercoagulable state
- Cardioembolic source identified

**Clinical instability:**
- Fluctuating or recurrent symptoms
- Hypertensive emergency
- Medical comorbidities requiring inpatient management
- New onset afib with RVR

**Workup/follow-up barriers:**
- Cannot complete outpatient workup within 48-72 hours
- No rapid TIA clinic access
- Patient unable to return promptly
- ABCD2 2-7 AND workup cannot be completed within 7 days [1][2]`,citation:[1,2],next:"tia-observation-criteria",summary:"Admit for crescendo TIA, afib, stenosis >=50%, DWI+, fluctuating symptoms, or no rapid follow-up"},{id:"tia-observation-criteria",type:"info",module:6,title:"ED Observation Unit Criteria",body:`**Consider 23-hour observation if:**

- Moderate risk (ABCD2 3-5 or Canadian TIA medium risk)
- All imaging/workup can be completed in observation period
- Neurology consultation available
- No high-risk features

**Observation Unit Protocol:**

| Action | Timing |
|--------|---------|
| CTA head/neck | Complete |
| MRI brain with DWI | If available |
| Continuous telemetry | Ongoing |
| Echo (TTE) | During obs |
| Neurology consultation | During obs |
| Initiate secondary prevention | Immediately |

**Goals during observation:**
- Complete vascular imaging
- 24-hour cardiac monitoring
- Initiate DAPT/anticoagulation per etiology
- Arrange close outpatient follow-up [1][2]`,citation:[1,2],next:"tia-discharge-criteria",summary:"23-hour obs for moderate risk — complete CTA, MRI, telemetry, echo, neurology consult during stay",skippable:!0},{id:"tia-discharge-criteria",type:"info",module:6,title:"Discharge Criteria",body:`**May discharge from ED if ALL of the following:**

1. **Low-risk score**
   - ABCD2 0-2 AND Canadian TIA minimal/low risk

2. **No high-risk features on history/exam**

3. **Imaging complete and reassuring:**
   - CT head negative for hemorrhage/mass
   - CTA shows no significant stenosis (<50%)

4. **ECG shows no atrial fibrillation**

5. **Reliable rapid outpatient follow-up within 24-48 hours**

6. **Patient can recognize warning signs and return immediately**

7. **Secondary prevention initiated:**
   - DAPT loaded (ASA + clopidogrel)
   - Statin started

**Document:**
- Risk stratification performed
- Workup completed
- Follow-up arranged
- Discharge instructions given [1][2]`,citation:[1,2],next:"tia-rapid-clinic",summary:"Discharge if: low-risk score + no high-risk features + CTA <50% + no afib + DAPT loaded + follow-up <48h"},{id:"tia-rapid-clinic",type:"info",module:6,title:"Rapid TIA Clinic Requirements",body:`**For Safe Outpatient Management:**

**TIMING:** Seen within 24-48 hours (ideally <24 hours)

**WORKUP COMPLETED:**
- MRI brain with DWI
- Vascular imaging (if not done in ED)
- Echocardiogram (TTE, consider TEE if indicated)
- Extended cardiac monitoring if no AF on ECG
- Hypercoagulable workup if indicated

**TREATMENT INITIATED:**
- DAPT or anticoagulation (per etiology)
- High-intensity statin
- BP management plan
- Risk factor modification

**FOLLOW-UP ARRANGED:**
- Neurology follow-up
- Vascular surgery if significant stenosis
- Cardiology if cardiac source
- PCP for risk factor management

**If rapid TIA clinic NOT available within 48h, admit or observe.** [1][2]`,citation:[1,2],next:"tia-return-precautions",summary:"TIA clinic within 24-48h — if unavailable, admit or observe; complete MRI, vascular imaging, echo, cardiac monitoring"},{id:"tia-return-precautions",type:"info",module:6,title:"Return Precautions",body:`**Instruct patient to return IMMEDIATELY if:**

**New or worsening symptoms:**
- Weakness or numbness (especially one-sided)
- Speech difficulty
- Vision changes
- Severe headache
- Dizziness or loss of balance
- Confusion

**Stroke warning signs (BE FAST):**
- **B**alance - sudden dizziness, loss of coordination
- **E**yes - sudden vision changes
- **F**ace - facial droop
- **A**rms - arm weakness
- **S**peech - slurred speech, difficulty speaking
- **T**ime - call 911 immediately

**Other concerns:**
- Symptoms return or worsen
- Bleeding on antiplatelet therapy
- Unable to take medications
- Missed follow-up appointment

**Provide written instructions** with stroke warning signs. [1][2]`,citation:[1,2],next:"tia-neuro-consult",summary:"BE FAST stroke warning signs — return immediately for any new weakness, speech, vision, or balance changes"},{id:"tia-neuro-consult",type:"info",module:6,title:"When to Consult Neurology",body:`**Consult in ED:**
- Uncertain diagnosis (TIA vs mimic)
- Fluctuating or recurrent symptoms
- Significant large vessel stenosis
- Consideration for thrombolysis (if symptoms ongoing)
- Any admission consideration
- Complex etiology or treatment decisions

**Arrange Outpatient Follow-up:**
- All TIA patients should see neurology
- Ideally within 48 hours, maximum 1 week
- Sooner if any concerning features

**Stroke Center Transfer Criteria:**
- Symptomatic carotid stenosis requiring urgent intervention
- Consideration for endovascular intervention
- Need for TEE or advanced workup not available
- Neurology expertise not available locally
- Complex etiology requiring subspecialty evaluation [1][2]`,citation:[1,2],next:"tia-disposition-question",summary:"Consult neurology in ED for uncertain diagnosis, fluctuating symptoms, stenosis, or admission consideration",skippable:!0},{id:"tia-disposition-question",type:"question",module:6,title:"Disposition Decision",body:`**Based on risk stratification and workup, select disposition:**

Consider:
- Risk score (ABCD2, Canadian TIA)
- High-risk features
- Workup completion status
- Follow-up availability`,citation:[1,2],options:[{label:"Admit to hospital",description:"High-risk features, incomplete workup, or no rapid follow-up",next:"tia-admit-orders",urgency:"critical"},{label:"ED observation (23-hour)",description:"Moderate risk, can complete workup during obs",next:"tia-obs-orders",urgency:"urgent"},{label:"Discharge with rapid TIA clinic",description:"Low risk, workup complete, follow-up <48h",next:"tia-discharge-orders"}],summary:"Final disposition based on risk stratification, workup completion, and follow-up availability"},{id:"tia-admit-orders",type:"result",module:6,title:"Admission Orders",body:`**Admit to stroke/neurology service:**

**Monitoring:**
- Telemetry (continuous cardiac monitoring)
- Neuro checks q4h
- Stroke/TIA pathway

**Workup to complete:**
- MRI brain with DWI if not done
- CTA head/neck if not done
- TTE (consider TEE if indicated)
- Extended cardiac monitoring

**Treatment:**
- DAPT: ASA 81 mg + Clopidogrel 75 mg daily (if loaded)
- High-intensity statin (atorvastatin 80 mg)
- BP management per protocol
- DVT prophylaxis (unless on anticoagulation)

**Consultations:**
- Neurology
- Vascular surgery if stenosis >=50%
- Cardiology if afib or cardiac source

**Discharge criteria:**
- Workup complete
- Treatment optimized
- Follow-up arranged`,recommendation:"Admit for TIA workup and monitoring. Initiate secondary prevention. Complete vascular and cardiac evaluation. Arrange appropriate specialty follow-up.",confidence:"recommended",citation:[1,2]},{id:"tia-obs-orders",type:"result",module:6,title:"Observation Unit Orders",body:`**23-Hour Observation Protocol:**

**Monitoring:**
- Continuous telemetry
- Neuro checks q4h
- Call MD for any new symptoms

**Complete during observation:**
- CTA head/neck (if not done)
- MRI brain with DWI (if available)
- TTE
- Labs: CBC, BMP, coags, lipid panel, HbA1c

**Treatment initiated:**
- DAPT loaded: ASA 325 mg + Clopidogrel 300-600 mg
- Maintenance: ASA 81 mg + Clopidogrel 75 mg daily
- Atorvastatin 80 mg daily

**Consultations:**
- Neurology consultation during observation
- Vascular surgery if significant stenosis identified

**Discharge from obs if:**
- 24h telemetry no afib
- Imaging reassuring
- Treatment initiated
- Rapid TIA clinic follow-up arranged (<48h)`,recommendation:"Place in ED observation unit. Complete TIA workup and initiate secondary prevention. Discharge with rapid follow-up if workup reassuring.",confidence:"recommended",citation:[1,2]},{id:"tia-discharge-orders",type:"result",module:6,title:"Discharge Orders",body:`**Discharge with Rapid TIA Clinic Follow-up:**

**Prescriptions:**
- Aspirin 81 mg daily (load 325 mg now if not done)
- Clopidogrel 75 mg daily x 21 days (load 300-600 mg now)
- Atorvastatin 80 mg daily
- Continue or adjust home BP medications

**Follow-up:**
- Rapid TIA clinic within 24-48 hours
- Neurology appointment
- PCP within 1 week

**Instructions given:**
- BE FAST stroke warning signs
- Return immediately if any new symptoms
- Continue all medications as prescribed
- No driving until cleared by neurology
- Medication compliance critical

**Documentation:**
- Risk stratification performed (include ABCD2/Canadian score)
- Workup completed with results
- Low-risk criteria met
- Patient verbalized understanding of return precautions

**After 21 days:** Stop clopidogrel, continue aspirin alone.`,recommendation:"Discharge with DAPT loaded, high-intensity statin, and rapid TIA clinic follow-up within 48 hours. Patient educated on stroke warning signs and return precautions.",confidence:"recommended",citation:[1,2]}],c=a.length,d=["Presentation & Mimics","Risk Stratification","ED Workup","Etiology","Treatment","Disposition"],e=[{num:1,text:"AHA/ASA 2021 Guideline for the Prevention of Stroke in Patients With Stroke and Transient Ischemic Attack. Stroke. 2021;52:e364-e467. PMID: 34024117"},{num:2,text:"AHA 2023 Scientific Statement: Diagnosis, Workup, Risk Reduction of Transient Ischemic Attack in the Emergency Department Setting. Stroke. 2023;54:e109-e121. PMID: 36602831"},{num:3,text:"ACEP Clinical Policy 2016: Critical Issues in the Evaluation of Adult Patients With Suspected Transient Ischemic Attack in the Emergency Department. Ann Emerg Med. 2016;68:354-370. PMID: 27568419"},{num:4,text:"Perry JJ, et al. Prospective validation of Canadian TIA Score and comparison with ABCD2 and ABCD2i for subsequent stroke risk after TIA. BMJ. 2021;372:n49. PMID: 33504525"},{num:5,text:"Adams HP Jr, et al. Classification of subtype of acute ischemic stroke (TOAST). Stroke. 1993;24(1):35-41. PMID: 7678184"},{num:6,text:"SPARCL Investigators. High-Dose Atorvastatin after Stroke or Transient Ischemic Attack. N Engl J Med. 2006;355:549-559. PMID: 16899775"},{num:7,text:"Johnston SC, et al. Clopidogrel and Aspirin in Acute Ischemic Stroke and High-Risk TIA (POINT Trial). N Engl J Med. 2018;379:215-225. PMID: 29766750"},{num:8,text:"Wang Y, et al. Clopidogrel with Aspirin in Acute Minor Stroke or Transient Ischemic Attack (CHANCE Trial). N Engl J Med. 2013;369:11-19. PMID: 23803136"},{num:9,text:"Rothwell PM, et al. Effect of urgent treatment of transient ischaemic attack and minor stroke on early recurrent stroke (EXPRESS study). Lancet. 2007;370:1432-1442. PMID: 17928046"}];export{c as TIA_WORKUP_NODE_COUNT,a as TIA_WORKUP_NODES,d as TIA_WORKUP_MODULE_LABELS,b as TIA_WORKUP_CRITICAL_ACTIONS,e as TIA_WORKUP_CITATIONS};
