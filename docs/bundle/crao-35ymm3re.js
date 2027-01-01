import"./shared-bhdkw3cb.js";var a=[{text:"Document precise time of symptom onset (last known well)",nodeId:"crao-start"},{text:"Confirm afferent pupillary defect (APD) with swinging flashlight test",nodeId:"crao-exam"},{text:"Perform fundoscopy looking for cherry-red spot and pale retina",nodeId:"crao-fundoscopy"},{text:"Rule out GCA in all patients ≥50 (ESR, CRP, symptoms)",nodeId:"crao-age-check"},{text:"Give IV methylprednisolone 1000mg if GCA suspected (do NOT wait for biopsy)",nodeId:"crao-gca-treatment"},{text:"Activate stroke protocol for non-arteritic CRAO",nodeId:"crao-stroke-protocol"},{text:"Consider IV tPA 0.9mg/kg if <4.5 hours and no contraindications (benefit uncertain; shared decision)",nodeId:"crao-tpa-treatment"},{text:"Admit ALL CRAO patients for stroke workup (MRI, carotid US, echo)",nodeId:"crao-dispo"},{text:"Initiate secondary prevention: aspirin, statin, BP control",nodeId:"crao-secondary-prevention"}],b=[{id:"crao-start",type:"info",module:1,title:"CRAO: Stroke of the Eye",body:`**Central Retinal Artery Occlusion = CNS Infarction (Stroke)**

Per AHA/ASA, CRAO is classified as a central nervous system stroke.

**Why This Matters:**
- 30%+ have concurrent cerebral ischemia
- Risk of cerebral stroke peaks 1-7 days post-CRAO
- Same embolic sources as stroke (carotid, cardiac)
- Same time-critical treatment window

**Classic Presentation:**
- **Painless** (pain = think GCA)
- **Sudden** (seconds to minutes)
- **Monocular** vision loss

**Time Windows:**

| Window | Significance |
|--------|-------------|
| **90-100 min** | Irreversible retinal damage begins |
| **4.5 hours** | IV tPA treatment window |
| **12+ hours** | Treatment benefit unlikely |

[tPA Window Tool](#/calculator/crao-window) [1][2]`,citation:[1,2],calculatorLinks:[{id:"crao-window",label:"tPA Window"}],next:"crao-symptom-onset",summary:"CRAO is a CNS stroke — 30%+ have concurrent cerebral ischemia, stroke risk peaks days 1-7",safetyLevel:"warning"},{id:"crao-symptom-onset",type:"question",module:1,title:"Symptom Onset",body:`**When did vision loss begin?**

Precise timing is critical for treatment decisions.

If patient woke with symptoms, use "last known well" time.`,citation:[1,2],options:[{label:"< 4.5 Hours",description:"Within tPA treatment window",next:"crao-exam",urgency:"critical"},{label:"4.5-12 Hours",description:"Outside IV tPA window, HBO may help",next:"crao-exam"},{label:"> 12 Hours",description:"Unlikely to benefit from reperfusion",next:"crao-exam"},{label:"Unknown / Wake-Up",description:"Use last known well time",next:"crao-exam"}],summary:"Document precise onset time — retinal damage irreversible at 90-100 min, tPA window 4.5h"},{id:"crao-exam",type:"info",module:2,title:"Key Examination",body:`**1. Visual Acuity:**
- Often counting fingers (CF) or hand motion (HM)
- May be light perception (LP) or no light perception (NLP)
- Document in affected and unaffected eye

**2. Pupil Exam (CRITICAL):**

**Afferent Pupillary Defect (APD) / Marcus Gunn:**
- Swinging flashlight test
- Affected pupil DILATES when light swings to it
- **92-98% sensitive** for asymmetric afferent pathway disease

**Key Point:** If NO APD with "complete" vision loss, reconsider diagnosis.

**3. Visual Fields:**
- Usually dense central/total field loss
- If peripheral sparing, may have cilioretinal artery preservation

**4. External Eye:**
- Usually normal
- No injection, no pain [1][2][3]`,citation:[1,2,3],next:"crao-fundoscopy",summary:"APD present in 92-98% — if NO APD with complete vision loss, reconsider the diagnosis"},{id:"crao-fundoscopy",type:"info",module:2,title:"Fundoscopic Findings",body:`**Classic CRAO Findings:**

| Finding | Description | Frequency |
|---------|-------------|------------|
| **Cherry-red spot** | Red fovea, pale surrounding retina | 90% |
| **Pale/white retina** | Ischemic swelling | 58% |
| **Boxcarring** | Segmented blood columns in arteries | 19% |
| **Attenuated arteries** | Thin, thread-like | 32% |
| **Disc pallor** | Late finding | 39% |

**Cherry-Red Spot Explained:**
The fovea has no inner retinal layers. You see the red choroid through the thin fovea, surrounded by pale, edematous, ischemic retina.

**Emboli Types:**

| Type | Appearance | Source |
|------|------------|--------|
| Cholesterol (Hollenhorst) | Orange/refractile | Carotid |
| Calcific | White | Cardiac valves |
| Platelet-fibrin | Dull white | Atherosclerotic plaques |

[Fundus Findings Tool](#/calculator/crao-fundus) [1][2][3]`,citation:[1,2,3],images:[{src:"images/crao/crao-fluorescein.jpg",alt:"Fluorescein angiogram showing CRAO with poor retinal perfusion",caption:"CRAO on FA: absent/delayed arterial filling with segmental perfusion — fundoscopy shows pale retina + cherry-red spot at fovea. Time-critical: treat within 4.5h (Wikimedia Commons, CC BY-SA 4.0)"}],calculatorLinks:[{id:"crao-fundus",label:"Fundus Findings"}],next:"crao-confirm-dx",summary:"Cherry-red spot in 90% — pale retina from ischemic swelling, fovea visible through thin retinal layers"},{id:"crao-confirm-dx",type:"question",module:2,title:"Confirm Diagnosis",body:`**Does exam support CRAO?**

**Required:**
- APD present
- Fundoscopic findings consistent
- Painless, sudden, monocular`,citation:[1,2],options:[{label:"Classic CRAO",description:"APD + cherry-red spot + sudden painless loss",next:"crao-age-check",urgency:"critical"},{label:"BRAO (Branch RAO)",description:"Partial field loss, sectoral findings",next:"crao-brao"},{label:"Findings Not Consistent",description:"Consider alternative diagnosis",next:"crao-differential"}],summary:"APD + cherry-red spot + sudden painless monocular loss = classic CRAO — proceed to GCA evaluation"},{id:"crao-differential",type:"info",module:2,title:"Differential Diagnosis",body:`**CRAO Mimics:**

| Condition | Key Differentiators |
|-----------|---------------------|
| **CRVO** | "Blood and thunder" - hemorrhages, dilated tortuous veins |
| **Optic neuritis** | **PAINFUL** (especially with EOM), younger patients |
| **Retinal detachment** | "Curtain" field loss, floaters, flashes |
| **GCA/AION** | May look similar; check GCA symptoms |
| **Vitreous hemorrhage** | No fundus view, diabetes/trauma history |
| **Cortical stroke** | Bilateral, homonymous defect |

**Key Questions:**
- Is there pain? (CRAO = painless)
- Is it monocular? (CRAO = one eye)
- Was onset sudden? (CRAO = seconds)

If CRAO features absent, pursue alternative workup. [1][3]`,citation:[1,3],next:"crao-age-check",summary:"CRAO is painless — pain suggests GCA or optic neuritis; bilateral suggests cortical stroke"},{id:"crao-brao",type:"info",module:2,title:"Branch Retinal Artery Occlusion",body:`**BRAO — Partial Vision Loss:**

**Presentation:**
- Altitudinal or sectoral field defect
- May be asymptomatic if small area
- Less severe vision loss than CRAO

**Fundoscopy:**
- Whitening along distribution of occluded branch
- May see embolus at bifurcation
- Cherry-red spot usually absent

**Management:**
- Less emergent than CRAO
- Still requires stroke workup
- Same embolic sources
- Same admission criteria

**Prognosis:**
- Better visual recovery than CRAO
- 80% recover to 20/40 or better

**Still warrants:** GCA evaluation, stroke workup, admission. [1][2]`,citation:[1,2],next:"crao-age-check",summary:"Branch RAO: partial field loss, 80% recover to 20/40 — still requires stroke workup and admission"},{id:"crao-age-check",type:"question",module:3,title:"GCA Risk Assessment",body:`**Is the patient ≥50 years old?**

Giant Cell Arteritis (GCA) can cause CRAO via arteritic mechanism. GCA-CRAO requires steroids, NOT tPA.

**Must rule out GCA in ALL patients ≥50.**`,citation:[1,4],options:[{label:"Age ≥50",description:"Must evaluate for GCA",next:"crao-gca-symptoms"},{label:"Age <50",description:"GCA unlikely, proceed to treatment",next:"crao-stroke-protocol"}],summary:"Must rule out GCA in ALL patients ≥50 — arteritic CRAO needs steroids, NOT tPA",safetyLevel:"warning"},{id:"crao-gca-symptoms",type:"info",module:3,title:"GCA Symptom Evaluation",body:`**GCA Symptoms to Ask About:**

| Symptom | Sensitivity |
|---------|-------------|
| Headache (new) | 76% |
| Scalp tenderness | 34% |
| Jaw claudication | 50% |
| Temporal artery abnormality | 65% |
| Polymyalgia symptoms | 40% |
| Constitutional (fever, weight loss, fatigue) | 40% |

**Jaw Claudication:**
- Pain/fatigue with chewing
- **Most specific symptom (LR+ = 4.2)**

**Key Exam:**
- Palpate temporal arteries
- Look for tenderness, nodularity, decreased pulse

**GCA Labs:**
- **ESR** (usually >50, can be >100)
- **CRP** (more sensitive than ESR; 87% to 97.5% in biopsy-proven series, so a normal CRP does not exclude GCA)
- **Platelets** (thrombocytosis >400k more specific)

**ESR and CRP sent together: about 96-99% sensitive. Only 1-4% of biopsy-proven GCA has BOTH normal, so one normal test does not exclude GCA** [1][4]`,citation:[1,4],next:"crao-gca-decision",summary:"Jaw claudication most specific (LR+ 4.2) — both ESR + CRP elevated = 99% sensitive for GCA"},{id:"crao-gca-decision",type:"question",module:3,title:"GCA Suspicion",body:`**Is there clinical suspicion for GCA?**

**High suspicion if:**
- Jaw claudication present
- Temporal artery abnormality
- PMR symptoms
- Constitutional symptoms + headache
- ESR/CRP markedly elevated`,citation:[1,4],options:[{label:"GCA Suspected",description:"Treat as arteritic CRAO",next:"crao-gca-treatment",urgency:"critical"},{label:"GCA Unlikely",description:"No symptoms, labs negative/pending",next:"crao-stroke-protocol"},{label:"Uncertain",description:"Some features present",next:"crao-gca-uncertain"}],summary:"If GCA suspected, start IV methylprednisolone 1000mg immediately — do NOT wait for biopsy"},{id:"crao-gca-treatment",type:"info",module:3,title:"Arteritic CRAO (GCA)",body:`**⚠️ GCA-CRAO: START STEROIDS IMMEDIATELY ⚠️**

**Do NOT give tPA for arteritic CRAO.**

**High-Dose IV Methylprednisolone:**
- 1000 mg IV daily × 3-5 days
- Then transition to oral prednisone 1 mg/kg/day

**Why Immediate Treatment?**
- Fellow eye at risk (25-50% bilateral within days-weeks)
- Steroids prevent fellow eye involvement
- DO NOT wait for biopsy to start treatment

**Temporal Artery Biopsy:**
- Should be done within 2 weeks of starting steroids
- Steroids don't affect biopsy for 2+ weeks
- Arrange as inpatient

**Consults:**
- Rheumatology
- Ophthalmology

**Admission:** Required for steroid initiation and monitoring. [1][4]`,citation:[1,4],treatment:{firstLine:{drug:"Methylprednisolone",dose:"1000 mg",route:"IV",frequency:"Daily",duration:"3-5 days",notes:"Start immediately. Do NOT wait for biopsy. Transition to oral prednisone 1 mg/kg/day after IV course."},alternative:{drug:"Prednisone",dose:"1 mg/kg",route:"PO",frequency:"Daily",duration:"Months (rheumatology-guided taper)",notes:"Oral maintenance after IV pulse. Typical starting dose 60-80 mg daily."},monitoring:"Blood glucose, blood pressure, electrolytes. Watch for steroid-induced hyperglycemia. Rheumatology follow-up for taper guidance."},next:"crao-dispo",summary:"IV methylpred 1000mg daily x 3-5d — fellow eye at risk (25-50% bilateral within days-weeks)",safetyLevel:"critical"},{id:"crao-gca-uncertain",type:"info",module:3,title:"GCA Uncertain",body:`**If uncertain about GCA:**

**Labs to Send:**
- ESR (stat)
- CRP (stat)
- CBC with platelets

**Consider starting steroids if:**
- ESR significantly elevated (>50)
- Clinical features suggestive
- Risk of fellow eye involvement high

**Can give steroids AND tPA?**
- Controversial
- If GCA ruled out, tPA within 4.5h may be considered for disabling visual loss, but benefit is uncertain (2026 AHA/ASA Class 2b); use shared decision-making
- If GCA confirmed, tPA not indicated (inflammatory, not embolic)

**When in doubt:**
- Start IV methylprednisolone
- Consult ophthalmology urgently
- Rheumatology consultation

**Document reasoning clearly.** [1][4]`,citation:[1,4],treatment:{firstLine:{drug:"Methylprednisolone",dose:"1000 mg",route:"IV",frequency:"Daily",duration:"3-5 days",notes:"Start empirically if GCA suspicion moderate-high. Risk of fellow eye loss outweighs steroid risks."},monitoring:"ESR, CRP trending. Blood glucose. Arrange temporal artery biopsy within 2 weeks."},next:"crao-stroke-protocol",summary:"When uncertain: start steroids empirically — risk of fellow eye loss outweighs steroid risks",safetyLevel:"warning"},{id:"crao-stroke-protocol",type:"info",module:4,title:"Activate Stroke Protocol",body:`**CRAO = Stroke Emergency**

**Immediate Actions:**

1. **Stroke Alert** — Activate code stroke

2. **CT Head** — Rule out hemorrhage before tPA

3. **Labs:**
- CBC, BMP, coags, glucose
- ESR, CRP, platelets (GCA screen if ≥50)

4. **ECG** — AFib screening

5. **IV Access** — For potential tPA

**Consults:**
- Neurology/Stroke team (primary)
- Ophthalmology (diagnosis confirmation)

**Do NOT Delay for:**
- Ocular massage
- Eye drops
- Paracentesis

**Do before any tPA decision (2026 AHA/ASA):**
- Pupil check for a relative afferent pupillary defect
- Fundus exam (dilated, or non-mydriatic fundus camera) to exclude vitreous hemorrhage, retinal detachment or other eye disease

[tPA Window Tool](#/calculator/crao-window) [1][2]`,citation:[1,2],calculatorLinks:[{id:"crao-window",label:"tPA Window"}],next:"crao-tpa-decision",summary:"Activate code stroke — CT head, labs, ECG; do NOT delay for ocular massage or eye drops"},{id:"crao-tpa-decision",type:"question",module:4,title:"tPA Decision",body:`**Is patient a candidate for IV tPA?**

**Requirements:**
- Symptom onset ≤4.5 hours
- GCA ruled out (non-arteritic CRAO)
- No contraindications to tPA
- CT head negative for hemorrhage

**Note:** Same contraindications as stroke tPA.`,citation:[1,2],options:[{label:"≤4.5 Hours + No Contraindications",description:"tPA candidate",next:"crao-tpa-treatment",urgency:"critical"},{label:">4.5 Hours or Contraindicated",description:"tPA not indicated",next:"crao-other-treatments"},{label:"GCA Suspected",description:"Steroids, not tPA",next:"crao-gca-treatment"}],summary:"tPA candidate if ≤4.5h, non-arteritic, no contraindications, CT negative — same as stroke protocol"},{id:"crao-tpa-treatment",type:"info",module:4,title:"IV tPA for CRAO",body:`**IV Alteplase (tPA) for Non-Arteritic CRAO:**

**Dose:** Same as stroke protocol
- 0.9 mg/kg (max 90 mg)
- 10% as bolus over 1 minute
- 90% as infusion over 60 minutes

**Evidence (UPDATED 2026):**
- **2026 AHA/ASA: IV thrombolysis within 4.5h is Class 2b / C-LD** — benefit uncertain (weak rec, low-quality data)
- **THEIA (Lancet Neurol 2025;24:909-919, n=70):** alteplase vs aspirin 300 mg, VA gain 66% vs 48%, p=0.95, not significant, no safety signal
- **TenCRAOS (NEJM 2026;394:442-450, n=78):** tenecteplase vs aspirin, vision recovery 20% vs 24%, more adverse events incl. one fatal ICH
- **REVISION (IV alteplase vs placebo)** was stopped after a prespecified interim analysis for futility (ClinicalTrials.gov NCT04965038; 127 enrolled, no results posted)
- Earlier observational "NNT=4 / 50% recovery" claims are not supported by the completed RCTs
- Aspirin 300 mg PO was the comparator in both trials; no guideline endorses either as standard.

**If giving tPA (shared decision-making, document equipoise):**
- Must be ≤4.5h from onset, GCA excluded, CT head negative, no standard stroke contraindications
- Same post-tPA monitoring as stroke: neuro checks q15min × 2h → q30min × 6h → q1h × 16h
- BP goal <180/105; no antiplatelet/anticoagulant × 24h

**IA tPA (Interventional):**
- Some centers offer intra-arterial approach (window up to ~6 hours)
- Not widely available; same equipoise applies [1][2][5]`,citation:[1,2],treatment:{firstLine:{drug:"Alteplase (tPA)",dose:"0.9 mg/kg (max 90 mg)",route:"IV",frequency:"Once (10% bolus over 1 min, 90% infusion over 60 min)",duration:"Single dose",notes:"Must be within 4.5 hours of symptom onset. Same contraindications as stroke tPA. GCA must be ruled out."},alternative:{drug:"Tenecteplase",dose:"0.25 mg/kg (max 25 mg)",route:"IV bolus",frequency:"Once",duration:"Single dose",notes:"Some centers use tenecteplase as alternative. Single bolus administration. Check institutional protocol."},monitoring:"Neuro checks q15min x 2h, then q30min x 6h, then q1h x 16h. BP goal <180/105. No antiplatelet/anticoagulant x 24h. Monitor for signs of ICH."},next:"crao-workup",summary:"tPA 0.9 mg/kg (max 90mg) within 4.5h — 2026 AHA/ASA Class 2b/C-LD (uncertain benefit); THEIA + TenCRAOS RCTs negative; aspirin 300 mg PO was the comparator, not a proven standard",skippable:!0,safetyLevel:"critical"},{id:"crao-other-treatments",type:"info",module:4,title:"Other Treatment Options",body:`**Traditional Treatments (Limited/No Evidence):**

| Treatment | Evidence |
|-----------|----------|
| Ocular massage | **No proven benefit** |
| Anterior chamber paracentesis | **No proven benefit** |
| Carbogen inhalation | **No proven benefit** |
| IOP-lowering drops | **No proven benefit** |

**2009 Cochrane Review:** None of these "conservative" treatments showed benefit over observation.

**Hyperbaric Oxygen (HBO):**
- May help if <12 hours (best if <2 hours)
- Protocol: 2-2.5 atm × 90 minutes
- Mixed evidence, limited availability
- Consider if within window and available

**Focus on:**
1. Secondary prevention (stroke risk high)
2. Embolic source workup
3. Risk factor modification [1][2]`,citation:[1,2],next:"crao-workup",summary:"Ocular massage, paracentesis, IOP drops have NO proven benefit — focus on secondary prevention",skippable:!0},{id:"crao-workup",type:"info",module:4,title:"Inpatient Workup",body:`**All CRAO Patients Need Stroke Workup:**

**Imaging:**
- [ ] **MRI brain with DWI** — 20-32% have concurrent brain infarcts
- [ ] **Carotid ultrasound/doppler** — stenosis, plaque
- [ ] **MRA head/neck** — comprehensive vascular assessment

**Cardiac:**
- [ ] **Echocardiogram** (TTE, consider TEE)
- [ ] **Telemetry** — continuous monitoring
- [ ] **Holter monitor** — paroxysmal AFib detection

**Labs:**
- CBC, BMP, lipid panel, HbA1c
- ESR, CRP (if not done)
- Hypercoagulable workup (if young or recurrent)

**Why Admit?**
- 30%+ have concurrent cerebral ischemia
- High stroke/MI risk in days following CRAO
- Need comprehensive embolic workup [1][2]`,citation:[1,2],next:"crao-dispo",summary:"All CRAO need MRI brain (20-32% have concurrent infarcts), carotid US, echo, telemetry for AFib"},{id:"crao-dispo",type:"info",module:5,title:"Disposition",body:`**ALL CRAO Patients Should Be Admitted.**

**Rationale:**
- 20-32% have concurrent cerebral infarcts
- Stroke/MI risk peaks days 1-7
- Need comprehensive embolic workup
- Secondary prevention initiation

**Admission Location:**
- Stroke unit/Neurology service (primary)
- Telemetry for AFib monitoring

**Consults:**
- Neurology/Stroke team (primary service)
- Ophthalmology (diagnosis, follow-up)
- Cardiology (if cardiac source suspected)
- Rheumatology (if GCA)

**Outpatient is NOT Appropriate:**
- These patients are extremely high-risk
- Do not discharge from ED

[Disposition Tool](#/calculator/crao-dispo) [1][2]`,citation:[1,2],calculatorLinks:[{id:"crao-dispo",label:"Disposition Tool"}],next:"crao-secondary-prevention",summary:"ALL CRAO patients should be admitted — stroke unit for embolic workup and secondary prevention",skippable:!0},{id:"crao-secondary-prevention",type:"info",module:5,title:"Secondary Prevention",body:`**Initiate During Admission:**

**Antithrombotic:**
- Aspirin 81-325 mg daily (if not on anticoagulation)
- Anticoagulation if AFib confirmed

**Statin:**
- High-intensity statin (atorvastatin 40-80 mg)
- Regardless of baseline LDL

**Blood Pressure:**
- Goal <130/80 mmHg
- Avoid aggressive lowering acutely

**Glycemic Control:**
- HbA1c goal <7% (individualized)

**Carotid Stenosis:**
- If >70% stenosis → vascular surgery consult
- CEA/stenting consideration

**Lifestyle:**
- Smoking cessation
- Diet modification
- Exercise counseling [1][2]`,citation:[1,2],treatment:{firstLine:{drug:"Aspirin",dose:"81-325 mg",route:"PO",frequency:"Daily",duration:"Indefinite",notes:"Unless on anticoagulation for AFib. Start after tPA window (24h post-tPA if given)."},alternative:{drug:"Atorvastatin",dose:"40-80 mg",route:"PO",frequency:"Daily (at bedtime)",duration:"Indefinite",notes:"High-intensity statin regardless of baseline LDL. For statin intolerance, consider rosuvastatin 20-40 mg or ezetimibe."},monitoring:"LDL goal <70 mg/dL. Check LFTs at baseline and 4-12 weeks. Monitor for myalgias. BP goal <130/80."},next:"crao-prognosis",summary:"Aspirin 81-325mg daily + high-intensity statin — anticoagulation if AFib confirmed"},{id:"crao-prognosis",type:"info",module:5,title:"Prognosis",body:`**Visual Prognosis:**

| Presentation | VA Outcome |
|--------------|------------|
| CRAO (untreated) | 93% remain ≤20/400 |
| CRAO with tPA <4.5h | Older observational data suggested ~50% improve; THEIA/TenCRAOS RCTs did not confirm a difference vs aspirin |
| CRAO with cilioretinal sparing | Better central vision |
| BRAO | 80% recover to 20/40+ |

**Systemic Prognosis:**
- 5-year mortality: 40% (higher than age-matched)
- Stroke risk highest in first week
- MI risk elevated for months

**Follow-Up:**
- Ophthalmology: 1-2 weeks
- Neurology: per stroke protocol
- PCP: ongoing risk factor management

**Key Takeaway:**
Treat the eye, but remember this is a systemic vascular disease. The CRAO is a warning of worse events to come. [1][2][5]`,citation:[1,2],options:[{label:"Complete — Return to Start",next:"crao-start"}],summary:"Untreated: 93% remain ≤20/400; tPA benefit not shown in THEIA/TenCRAOS; 5-year mortality 40%",skippable:!0}],c=["Recognition","Exam/Fundoscopy","GCA Evaluation","Treatment","Disposition"],d=[{num:1,text:"AHA Scientific Statement. Management of CRAO. Stroke. 2021."},{num:2,text:"StatPearls. Central Retinal Artery Occlusion. 2024."},{num:3,text:"EyeWiki. Retinal Artery Occlusion. 2024."},{num:4,text:"OpenEvidence. Giant Cell Arteritis ED Management. 2024."},{num:5,text:"2026 AHA/ASA Guideline: IV thrombolysis for acute CRAO within 4.5h is Class 2b / C-LD (uncertain benefit). Trials: THEIA (alteplase vs ASA, n=70, Lancet Neurol 2025;24:909-919, not significant); TenCRAOS (tenecteplase vs ASA, n=78, NEJM 2026;394:442-450, no benefit, more adverse events); REVISION (alteplase vs placebo, NCT04965038) stopped for futility at interim analysis. See also: Updates in Central Retinal Artery Occlusion. J Neuro-Ophthalmol. 2026 Mar."}];export{b as CRAO_NODES,c as CRAO_MODULE_LABELS,a as CRAO_CRITICAL_ACTIONS,d as CRAO_CITATIONS};
