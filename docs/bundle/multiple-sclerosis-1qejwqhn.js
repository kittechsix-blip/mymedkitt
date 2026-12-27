import"./shared-qab3xfew.js";var a=[{text:"Check UA, CBC, CXR in ALL MS patients with worsening — UTI is the #1 cause of pseudoexacerbation",nodeId:"ms-pseudoexacerbation"},{text:"NEVER give oral prednisone ALONE for optic neuritis — doubles recurrence risk (ONTT trial)",nodeId:"ms-on-treatment"},{text:"Get MRI BEFORE steroids if any concern for cord compression or alternative diagnosis",nodeId:"ms-mri-indications"},{text:"Baclofen withdrawal is LIFE-THREATENING — hyperthermia, rigidity, AMS = restore baclofen immediately",nodeId:"ms-baclofen-withdrawal"},{text:"PML risk with natalizumab — new progressive deficits (not typical relapse) = hold steroids, urgent MRI + LP for JCV",nodeId:"ms-pml"},{text:"NMOSD and MOG-Ab disease require DIFFERENT treatment — some MS DMTs worsen these conditions",nodeId:"ms-nmosd-vs-ms"},{text:"Postpartum MS patients are HIGH-RISK for severe relapses (especially first 3 months)",nodeId:"ms-pregnancy"},{text:"Respiratory failure can occur with brainstem/high cervical lesions — low threshold for intubation",nodeId:"ms-respiratory"}],b=[{id:"ms-start",type:"info",module:1,title:"Multiple Sclerosis — ED Approach",body:`[MS Do NOT — Critical Pitfalls](#/info/ms-stop)

**Multiple Sclerosis** is an autoimmune demyelinating disease of the CNS. The ED encounters MS in three scenarios:

1. **New-onset presentation** suspicious for MS
2. **Acute relapse** in known MS patient
3. **Complications** (infections, DMT side effects, spasticity crisis)

**Key ED Role:**
• Distinguish TRUE relapse vs PSEUDOEXACERBATION
• Rule out mimics and emergencies
• Initiate appropriate therapy
• Arrange neurology follow-up

**MS Demographics:**
• Peak onset: 20-40 years
• Female:Male = 2-3:1
• New-onset unlikely <16 or >50 years

**Classic MS Presentations:**
• **Optic neuritis** (most common first presentation)
• **Transverse myelitis** (sensory level, weakness, bladder)
• **Brainstem syndromes** (INO, diplopia, vertigo)
• **Long tract signs** (spastic paraplegia, Lhermitte sign) [1][2]`,citation:[1,2],calculatorLinks:[{id:"ms-relapse-vs-pseudo",label:"Relapse vs Pseudo"},{id:"ms-mcdonald",label:"McDonald Criteria"}],next:"ms-presentation-type",summary:"New-onset, relapse, or complication — relapse vs pseudo"},{id:"ms-presentation-type",type:"question",module:1,title:"Clinical Scenario",body:`What is the clinical scenario?

This determines the ED approach and urgency.`,options:[{label:"Known MS with new/worsening symptoms",description:"Established diagnosis, symptom change",next:"ms-known-assessment",urgency:"routine"},{label:"Suspected new-onset MS",description:"No prior diagnosis, symptoms suggestive of demyelination",next:"ms-new-onset"},{label:"Optic neuritis",description:"Painful vision loss, RAPD, dyschromatopsia",next:"ms-on-start",urgency:"urgent"},{label:"Transverse myelitis / cord symptoms",description:"Sensory level, weakness, bladder dysfunction",next:"ms-tm-start",urgency:"critical"},{label:"MS complication / DMT concern",description:"Infection, baclofen issues, DMT side effects",next:"ms-complications-menu"}],summary:"Scenario determines urgency and approach"},{id:"ms-new-onset",type:"info",module:1,title:"Suspected New-Onset MS",body:`**Clues to MS in the ED:**

• Young adult with unexplained neurological symptoms
• Symptoms that "don't fit" traditional neuro patterns
• History of prior unexplained neuro episodes (even if resolved)
• Symptoms that wax and wane
• Family history of MS

**Common First Presentations:**
• **Optic neuritis** (25%)
• Sensory symptoms (numbness, paresthesias)
• Motor symptoms (weakness, clumsiness)
• Brainstem/cerebellar (diplopia, ataxia, vertigo)
• Lhermitte sign (electric shock down spine with neck flexion)

⚠️ **ED Pitfalls:**
• **Don't diagnose MS in the ED** — requires neurology workup
• **Don't assume symptoms are MS** without excluding emergencies
• **Don't miss cord compression** — MRI before steroids

**ED Action:**
1. Rule out emergencies (cord compression, stroke, infection)
2. MRI brain ± spine with gadolinium
3. Neurology consultation
4. Usually requires admission for workup [1][3]`,citation:[1,3],next:"ms-mri-indications",summary:"No MS Dx in ED — emergencies first, MRI, neuro consult"},{id:"ms-known-assessment",type:"info",module:2,title:"Known MS — Initial Assessment",body:`**First Priority: Rule out PSEUDOEXACERBATION**

Pseudoexacerbation = temporary worsening of EXISTING deficits triggered by physiological stressors. NOT a true relapse.

**Check for triggers:**
• **Infection** (especially UTI — #1 cause)
• **Fever** (even low-grade)
• **Heat exposure** (Uhthoff phenomenon)
• **Metabolic derangements**
• **Medication changes**

**Initial Workup for ALL MS patients with symptom worsening:**
• UA + urine culture
• CBC with differential
• BMP
• Temperature
• CXR if respiratory symptoms

**Also consider:**
• Recent DMT changes (rebound with fingolimod/natalizumab discontinuation)
• Baclofen pump issues (withdrawal is life-threatening)
• New medications that could worsen MS [4][5]`,citation:[4,5],calculatorLinks:[{id:"ms-relapse-vs-pseudo",label:"Relapse vs Pseudo"}],next:"ms-pseudoexacerbation",summary:"UA CBC CXR ALL worsening — UTI #1 pseudo cause"},{id:"ms-pseudoexacerbation",type:"question",module:2,title:"Relapse vs Pseudoexacerbation",body:`**Distinguishing Features:**

| Feature | TRUE Relapse | Pseudoexacerbation |
|---------|--------------|--------------------|
| Duration | >24 hours | <24h (resolves when trigger removed) |
| Symptoms | NEW deficits | Worsening of EXISTING deficits |
| Fever/infection | Absent | Often present |
| Response | Requires steroids | Treat underlying cause |

**Uhthoff Phenomenon:**
Heat-induced temporary worsening (hot showers, exercise, fever). Resolves with cooling. NOT a true relapse.

Is there evidence of infection, fever, or other trigger?`,options:[{label:"Yes — infection/fever/trigger present",description:"Likely pseudoexacerbation",next:"ms-pseudo-management"},{label:"No — no trigger identified",description:"Evaluate for true relapse",next:"ms-true-relapse-eval"},{label:"Unsure — need workup",description:"Check UA, labs, temperature",next:"ms-known-assessment"}],summary:"Pseudo: EXISTING worse + trigger — relapse: NEW >24hrs"},{id:"ms-pseudo-management",type:"info",module:2,title:"Pseudoexacerbation Management",body:`**Management of Pseudoexacerbation:**

**1. Treat the Underlying Trigger:**
• **UTI:** Empiric antibiotics (consider resistance patterns)
• **Fever:** Antipyretics, identify source
• **Heat exposure:** Cooling measures, avoid triggers
• **Metabolic:** Correct abnormalities

**2. Reassess After Trigger Resolved:**
• Neurological deficits should improve within 24-48 hours
• If deficits PERSIST after fever/infection resolved → likely true relapse

**3. Steroids:**
• **NOT indicated** for pseudoexacerbation
• Wait until trigger treated and symptoms reassessed
• Consider steroids if deficits persist 24-48h after infection treated

**4. Disposition:**
• Mild infection + stable neuro status → may discharge with close follow-up
• Significant infection or uncertain → admission
• Arrange neurology follow-up within 1-2 weeks [4][5]`,citation:[4,5],next:"ms-disposition",summary:"Treat trigger — steroids NOT for pseudo"},{id:"ms-true-relapse-eval",type:"info",module:2,title:"True MS Relapse Evaluation",body:`**Definition of MS Relapse:**

New or worsening neurological symptoms lasting **>24 hours** in the **absence of fever or infection**.

**Relapse Characteristics:**
• Symptoms develop over hours to days
• Peak within 2-4 weeks
• Gradual improvement over weeks to months
• May leave residual deficits

**Symptoms Suggesting True Relapse:**
• NEW focal neurological deficit
• Not explained by infection or metabolic cause
• Consistent with CNS demyelination

**When to Get MRI:**
• New or atypical symptoms
• First relapse in >1 year
• Concern for cord involvement
• Diagnostic uncertainty
• Before starting PLEX

**Note:** Routine MRI not required for every relapse in patients with established MS and typical symptoms [1][6]`,citation:[1,6],next:"ms-relapse-severity",summary:"New deficit >24hrs no infection = relapse — MRI first"},{id:"ms-relapse-severity",type:"question",module:2,title:"Relapse Severity",body:`**Assess Functional Impact:**

Severity determines need for admission and urgency of treatment.

**Mild Relapse:**
• Sensory symptoms only
• Minor weakness not affecting function
• Patient ambulatory and independent

**Moderate Relapse:**
• Motor weakness affecting function
• Balance/gait impairment
• Able to care for self with difficulty

**Severe Relapse:**
• Unable to ambulate safely
• Bladder retention
• Brainstem involvement
• Visual loss affecting function
• Respiratory symptoms

What is the relapse severity?`,options:[{label:"Mild relapse",description:"Sensory only, preserved function",next:"ms-mild-relapse"},{label:"Moderate relapse",description:"Functional impairment, ambulatory with difficulty",next:"ms-steroid-protocol"},{label:"Severe relapse",description:"Unable to ambulate, bladder issues, brainstem/respiratory",next:"ms-severe-relapse"}],summary:"Mild=sensory, mod=impaired, severe=no ambulation"},{id:"ms-mild-relapse",type:"info",module:3,title:"Mild Relapse Management",body:`**Mild MS Relapse:**

**Key Point:** Steroids speed recovery but do NOT improve long-term outcome or prevent future relapses.

**Options:**

**1. Observation + Follow-up:**
• Acceptable for purely sensory relapses
• Many mild relapses resolve spontaneously
• Close neurology follow-up within 1-2 weeks

**2. Outpatient Steroids:**
• If patient prefers treatment or symptoms bothersome
• Oral methylprednisolone 1250 mg daily × 3 days (COPOUSEP trial showed non-inferiority to IV)

**Discharge Criteria:**
• Mild symptoms not affecting ADLs
• Safe home environment
• Able to take oral medications
• Reliable follow-up arranged
• Return precautions understood

**Return Precautions:**
• Worsening symptoms
• New weakness or numbness
• Vision changes
• Bladder dysfunction
• Difficulty walking [6][7]`,citation:[6,7],treatment:{firstLine:{drug:"Methylprednisolone (oral)",dose:"1250 mg",route:"PO",frequency:"Daily",duration:"3 days",notes:"Non-inferior to IV per COPOUSEP trial. Take with food. No taper needed for short course.",confidence:"standard"},monitoring:"Blood glucose if diabetic. Watch for insomnia, mood changes."},next:"ms-disposition",summary:"Sensory may observe — oral methylpred option",skippable:!0},{id:"ms-steroid-protocol",type:"info",module:3,title:"High-Dose Steroid Protocol",body:`**Standard IV Methylprednisolone Protocol:**

**Dosing:**
• [Methylprednisolone](#/drug/methylprednisolone/ms-relapse) **1000 mg IV daily × 3-5 days**
• Infuse over 1-2 hours
• No taper required for short courses

**Optional oral taper:**
• Prednisone 1 mg/kg/day × 11 days, then 4-day taper
• Not clearly beneficial; often omitted

**Oral Alternative (COPOUSEP Trial):**
• Methylprednisolone **1250 mg PO daily × 3 days**
• Non-inferior to IV in RCT
• Useful when IV access problematic or outpatient preferred

**Evidence:**
• Shortens relapse duration by ~13 days on average
• Does NOT improve long-term disability outcomes
• Does NOT prevent future relapses
• Works best when started <14 days from relapse onset

**Pre-Treatment Checklist:**
• Check glucose (especially diabetics)
• Screen for active infection
• Review psych history
• GI ulcer history (consider PPI) [6][7]`,citation:[6,7],treatment:{firstLine:{drug:"Methylprednisolone",dose:"1000 mg",route:"IV",frequency:"Daily",duration:"3-5 days",notes:"Infuse over 1-2 hours. No taper required. Monitor glucose.",confidence:"standard"},monitoring:"Blood glucose BID-TID. Mood/sleep monitoring. GI symptoms."},next:"ms-steroid-precautions",summary:"IV methylpred 1000mg 3-5d — speeds recovery not prevention"},{id:"ms-steroid-precautions",type:"info",module:3,title:"Steroid Precautions & Side Effects",body:`**Contraindications/Cautions:**

**Relative Contraindications:**
• Uncontrolled diabetes (may still use with glucose monitoring)
• Active infection (treat infection first)
• Psychiatric history (steroids can trigger psychosis/mania)
• GI ulcer disease (add PPI)
• Uncontrolled hypertension

**Common Side Effects (short-term):**
• Insomnia (very common)
• Hyperglycemia
• Mood changes (euphoria, irritability, anxiety)
• Metallic taste during infusion
• Facial flushing
• Fluid retention

**Serious Side Effects (rare with short course):**
• Psychosis
• Avascular necrosis (with repeated courses)
• Infection

**Management Tips:**
• Give morning dose to minimize insomnia
• Check fingerstick glucose BID-TID
• Sliding scale insulin PRN
• PPI if GI risk factors
• Warn patient about mood/sleep effects`,next:"ms-steroid-response",summary:"Glucose, infection screen, psych — morning dosing",skippable:!0},{id:"ms-severe-relapse",type:"info",module:3,title:"Severe MS Relapse",body:`**Severe Relapse Management:**

**Admission Criteria:**
• Unable to ambulate safely
• Bladder retention (check PVR, Foley PRN)
• Brainstem involvement (dysphagia, respiratory)
• Severe visual loss
• Concern for cord compression
• Unable to care for self

**Treatment:**
1. **IV Methylprednisolone 1000 mg daily × 5 days**
2. MRI brain ± spine (if not recent)
3. Neurology consult
4. PT/OT evaluation
5. Monitor for complications

**If Steroid-Refractory:**
Consider **plasmapheresis (PLEX)** if no improvement after 3-5 days of IV steroids.

**ICU Considerations:**
• Brainstem lesions with dysphagia → aspiration risk
• High cervical lesions → respiratory monitoring
• Severe bulbar symptoms → airway protection [6][8]`,citation:[6,8],next:"ms-plex",summary:"Admit: no ambulate, bladder, brainstem — 5d then PLEX"},{id:"ms-steroid-response",type:"question",module:3,title:"Response to Steroids",body:`**Typical Steroid Response:**

• Improvement usually begins within 3-5 days
• Maximum benefit by 2-3 weeks
• Some patients continue to improve for months

**No Response After 3-5 Days?**
• Consider alternative diagnosis
• Consider plasmapheresis
• Ensure no underlying infection

What is the response to steroid therapy?`,options:[{label:"Improving",description:"Clinical improvement after steroids",next:"ms-disposition"},{label:"No improvement / refractory",description:"Persistent deficits despite 3-5 days steroids",next:"ms-plex"},{label:"Worsening",description:"Getting worse despite treatment",next:"ms-plex"}],summary:"3-5d improvement, max 2-3wk — no response = PLEX"},{id:"ms-plex",type:"info",module:3,title:"Plasmapheresis (PLEX)",body:`**Plasmapheresis for MS Relapse:**

**Indications:**
• Steroid-refractory relapse (no improvement after 3-5 days IV methylprednisolone)
• Severe/fulminant relapse
• Contraindication to high-dose steroids

**Protocol:**
• 5-7 exchanges over 10-14 days
• 1-1.5 plasma volumes per exchange
• Albumin or FFP as replacement fluid

**Evidence:**
• AAN 2011: "Probably effective" for steroid-refractory relapses (Level B)
• Response rates: 40-90%
• Better outcomes with earlier initiation

**Predictors of PLEX Response:**
• Younger age
• Female sex
• Earlier initiation
• Preserved reflexes
• Less severe at baseline

**Logistics:**
• Requires vascular access (central line or large-bore PIV)
• Usually inpatient
• Neurology + apheresis/hematology consultation [8]`,citation:[8],next:"ms-disposition",summary:"5-7 exchanges refractory — earlier = better",skippable:!0},{id:"ms-on-start",type:"info",module:4,title:"Optic Neuritis — Evaluation",body:`**Classic Optic Neuritis Presentation:**

**Triad:**
1. **Painful vision loss** — pain with eye movement (90%)
2. **RAPD** (relative afferent pupillary defect) — Marcus Gunn pupil
3. **Dyschromatopsia** — red desaturation, color vision deficits

**Other Features:**
• Usually **unilateral**
• Vision loss develops over hours to days
• Visual acuity ranges from 20/20 to NLP
• Central scotoma most common visual field defect
• **Optic disc:** Normal (65%) or swollen (35%)
• Phosphenes (flashing lights with eye movement)

**ED Eye Exam:**
• Visual acuity each eye (with correction)
• Color vision (red desaturation test)
• Visual fields (confrontation)
• Pupil exam (RAPD — swinging flashlight test)
• Fundoscopy (optic disc appearance) [9][10]`,citation:[9,10],calculatorLinks:[{id:"ms-ontt-risk",label:"ON → MS Risk"}],next:"ms-on-workup",summary:"Painful vision + RAPD + dyschromatopsia — check color/pupils"},{id:"ms-on-workup",type:"info",module:4,title:"Optic Neuritis — Workup",body:`**ED Workup for Optic Neuritis:**

**1. MRI Brain with and without Gadolinium:**
• Evaluate for demyelinating lesions
• Optic nerve enhancement
• Predicts MS conversion risk

**MRI Findings and MS Risk (ONTT 15-year follow-up):**

| Baseline Brain MRI | 15-Year MS Risk |
|-------------------|-----------------|
| Normal (0 lesions) | **25%** |
| ≥1 lesion | **72%** |

**2. Additional Studies (based on presentation):**
• AQP4 antibody (NMO workup)
• MOG antibody
• LP if atypical features
• ESR, ANA, ACE (if atypical)

**Features Suggesting Alternative Diagnosis:**
• Bilateral simultaneous
• No pain
• Severe disc edema with hemorrhages
• No recovery after 4 weeks
• Progression beyond 2 weeks
• Age >50 or <15 [9][10]`,citation:[9,10],next:"ms-on-treatment",summary:"MRI >=1 lesion = 72% MS risk vs 25% normal"},{id:"ms-on-treatment",type:"info",module:4,title:"Optic Neuritis — Treatment",body:`**ONTT Trial Protocol:**

**IV Steroids:**
• [Methylprednisolone](#/drug/methylprednisolone/optic-neuritis) **250 mg IV q6h × 3 days** (1000 mg/day)
• THEN: Oral prednisone 1 mg/kg/day × 11 days
• THEN: 4-day taper

**ONTT Key Findings:**
• IV steroids **speed visual recovery** but do NOT improve final visual outcome
• **95% achieve 20/40 or better** regardless of treatment
• IV steroids temporarily reduced MS conversion at 2 years (but not 3 years)

⚠️ **CRITICAL: ORAL PREDNISONE ALONE IS CONTRAINDICATED**
• ONTT showed oral prednisone alone **DOUBLED** the recurrence risk
• If treating, must use IV steroids first or not at all

**Treatment Decision:**
• **Mild symptoms, good acuity:** Can observe without treatment
• **Significant vision loss or desire for faster recovery:** IV steroids
• **NEVER oral prednisone monotherapy** [9][10]`,citation:[9,10],treatment:{firstLine:{drug:"Methylprednisolone",dose:"250 mg",route:"IV",frequency:"q6h",duration:"3 days, then oral prednisone 1 mg/kg/day × 11 days with taper",notes:"NEVER use oral prednisone alone (doubles recurrence risk per ONTT). Speeds recovery but does not change final visual outcome.",confidence:"standard"},monitoring:"Visual acuity daily during treatment. Blood glucose monitoring (steroid-induced hyperglycemia). Ophthalmology follow-up within 24-48h, neurology within 1-2 weeks."},next:"ms-on-disposition",summary:"NEVER oral pred ALONE — doubles recurrence per ONTT",safetyLevel:"critical"},{id:"ms-on-disposition",type:"info",module:4,title:"Optic Neuritis — Disposition",body:`**Disposition:**

**Admit if:**
• Severe vision loss (NLP or light perception only)
• Bilateral optic neuritis (atypical — consider NMO)
• Concern for alternative diagnosis
• Unable to arrange outpatient IV steroids
• New MS diagnosis requiring workup

**Discharge with Close Follow-up if:**
• Typical presentation
• Mild-moderate vision loss
• Can receive outpatient IV steroids (infusion center)
• Reliable follow-up with ophthalmology AND neurology

**Consultations:**
• **Ophthalmology** — urgent (within 24-48h)
• **Neurology** — within 1-2 weeks for MS workup

**Prognosis:**
• Visual recovery typically begins within 2-3 weeks
• Maximum recovery by 6-12 months
• 95% achieve 20/40 or better
• Recurrence in same or other eye: 28% at 5 years`,next:"ms-disposition",summary:"Admit severe/bilateral — outpatient IV if typical"},{id:"ms-tm-start",type:"info",module:5,title:"Transverse Myelitis — Evaluation",body:`⚠️ **EMERGENT MRI SPINE REQUIRED**

Must rule out **cord compression** before treating.

**Classic Presentation:**
• **Sensory level** — numbness/tingling below dermatomal level
• **Weakness** — paraparesis or paraplegia
• **Bladder dysfunction** — retention or incontinence
• **Back pain** at level of lesion
• Develops over hours to days

**Exam Findings:**
• Bilateral (often asymmetric) weakness
• Hyperreflexia below lesion (may be areflexia initially = spinal shock)
• Sensory level to pinprick/temperature
• Positive Babinski
• Check post-void residual (bladder scan)

**Differential Diagnosis:**
• **Cord compression** (tumor, abscess, hematoma)
• **MS** (partial myelitis, <2 segments)
• **NMOSD** (longitudinally extensive, ≥3 segments)
• **ADEM** (post-infectious, children)
• **MOG-antibody disease**
• **Infarct** (anterior spinal artery)
• **Infectious** (viral, bacterial, TB) [11][12]`,citation:[11,12],next:"ms-tm-mri",summary:"EMERGENT MRI spine — exclude compression before treating",safetyLevel:"critical"},{id:"ms-tm-mri",type:"info",module:5,title:"Transverse Myelitis — MRI",body:`**STAT MRI Spine (entire spine) + Brain:**

**Order:**
• MRI cervical, thoracic, lumbar spine WITH gadolinium
• MRI brain with gadolinium (evaluate for MS lesions)

**MRI Findings Distinguish Causes:**

| Condition | MRI Findings |
|-----------|-------------|
| **MS** | Partial myelitis (<2 segments), peripheral/asymmetric, brain lesions |
| **NMOSD** | Longitudinally extensive (≥3 segments), central cord, AQP4+ |
| **ADEM** | Diffuse, bilateral large lesions, children, monophasic |
| **MOG-Ab** | Conus involvement, bilateral ON, longitudinal |
| **Cord compression** | Mass effect, requires urgent surgery |
| **Infarct** | Anterior 2/3 of cord, owl eyes on axial |

**MS vs NMOSD is CRITICAL:**
Some MS DMTs (interferon-beta, fingolimod) can **WORSEN** NMOSD. Do not start DMTs until diagnosis clarified. [11][12]`,citation:[11,12],next:"ms-tm-workup",summary:"MS <2seg, NMOSD >=3 longitudinal — critical distinction"},{id:"ms-tm-workup",type:"info",module:5,title:"Transverse Myelitis — Additional Workup",body:`**Laboratory Workup:**

**Essential:**
• AQP4 antibody (aquaporin-4, NMO-IgG)
• MOG antibody
• CBC, BMP, LFTs
• B12, folate
• HIV, RPR
• ESR, CRP

**Lumbar Puncture:**
• Cell count with differential
• Protein, glucose
• Oligoclonal bands, IgG index
• Cytology if concern for malignancy
• Viral PCR panel if infectious concern

**CSF Patterns:**

| Condition | CSF Profile |
|-----------|------------|
| **MS** | OCBs present, mild pleocytosis (<50), mildly elevated protein |
| **NMOSD** | Often no OCBs, can have high pleocytosis (>50), elevated protein |
| **Infectious** | Pleocytosis, may have low glucose |
| **GBS** | Albuminocytologic dissociation (high protein, normal cells) |`,next:"ms-tm-treatment",summary:"AQP4 MOG antibodies — determines safe DMT choices"},{id:"ms-tm-treatment",type:"info",module:5,title:"Transverse Myelitis — Treatment",body:`**Initial Treatment (after excluding cord compression):**

**High-Dose IV Steroids:**
• [Methylprednisolone](#/drug/methylprednisolone/transverse-myelitis) **1000 mg IV daily × 3-5 days**

**If Steroid-Refractory or Severe:**
• **Plasmapheresis** — 5-7 exchanges
• Earlier initiation = better outcomes

**If NMOSD Suspected:**
• Steroids + PLEX often combined
• Avoid interferon-beta, fingolimod (can worsen)
• Neurology/neuroimmunology consult essential

**Supportive Care:**
• Bladder management (Foley if retention)
• DVT prophylaxis
• Pain management
• Early PT/OT
• Respiratory monitoring if cervical lesion

**Disposition:**
• **Admit all patients** with acute transverse myelitis
• Neurology consultation
• Monitor for progression [11][12]`,citation:[11,12],treatment:{firstLine:{drug:"Methylprednisolone",dose:"1000 mg",route:"IV",frequency:"Daily",duration:"3-5 days",notes:"Start after MRI excludes cord compression. Add PLEX if refractory or NMOSD suspected.",confidence:"standard"},monitoring:"Neurological exam q4-6h for progression. Monitor respiratory function if cervical lesion. Serial bladder scans if retention concern."},next:"ms-nmosd-vs-ms",summary:"Methylpred after MRI clear — PLEX if severe/refractory"},{id:"ms-nmosd-vs-ms",type:"info",module:5,title:"NMOSD vs MS — Critical Distinction",body:`**Why This Matters:**

Some MS DMTs can **WORSEN** NMOSD:
• Interferon-beta
• Fingolimod
• Natalizumab (uncertain)

**Key Differentiating Features:**

| Feature | MS | NMOSD |
|---------|-----|-------|
| Cord lesions | Short (<2 segments) | Long (≥3 segments) |
| Cord location | Peripheral, asymmetric | Central cord |
| Brain lesions | Periventricular | Less common, or in AQP4-rich areas |
| Optic neuritis | Usually unilateral | Often bilateral, severe |
| OCBs in CSF | Present (95%) | Often absent |
| AQP4 antibody | Negative | Positive (70-80%) |
| Recovery | Usually good | Often poor |

**ED Action:**
• Order AQP4 and MOG antibodies
• Consult neurology before starting DMT
• Steroids are safe for both conditions acutely
• Document uncertainty in chart [13]`,citation:[13],next:"ms-disposition",summary:"Interferon/fingolimod WORSEN NMOSD — clarify Dx first",safetyLevel:"critical"},{id:"ms-complications-menu",type:"question",module:6,title:"MS Complications",body:`What complication is present?

Select the primary concern:`,options:[{label:"Infection / UTI",description:"Most common trigger of pseudoexacerbation",next:"ms-infection"},{label:"Baclofen pump / withdrawal",description:"Life-threatening if abrupt discontinuation",next:"ms-baclofen-withdrawal",urgency:"critical"},{label:"Respiratory symptoms",description:"Dyspnea, weakness, aspiration concern",next:"ms-respiratory",urgency:"critical"},{label:"DMT side effects / PML concern",description:"Natalizumab, fingolimod, other DMT issues",next:"ms-dmt-menu"},{label:"Spasticity / pain crisis",description:"Severe spasms, neuropathic pain",next:"ms-spasticity"}],summary:"UTI pseudo, baclofen withdrawal, resp failure, DMTs"},{id:"ms-infection",type:"info",module:6,title:"Infection in MS Patients",body:`**UTI is the #1 Cause of Pseudoexacerbation**

**Why MS Patients are at Risk:**
• Neurogenic bladder (retention, incomplete emptying)
• Chronic catheterization
• Immunosuppression from DMTs

**ED Approach:**
1. Check UA + urine culture in ALL MS patients with symptom worsening
2. Treat UTI aggressively
3. Reassess neuro status after fever resolves
4. Only attribute to MS relapse if deficits persist 24-48h after infection treated

**Lymphopenia Risk:**
Many DMTs cause lymphopenia (fingolimod, dimethyl fumarate, cladribine, ocrelizumab).

**If ALC <500:**
• Increased infection risk
• Lower threshold for broad-spectrum antibiotics
• Consider opportunistic infections
• Contact prescribing neurologist [5][14]`,citation:[5,14],next:"ms-pseudo-management",summary:"UTI #1 trigger — ALC <500 = broad abx"},{id:"ms-baclofen-withdrawal",type:"info",module:6,title:"Baclofen Withdrawal — EMERGENCY",body:`⚠️ **LIFE-THREATENING EMERGENCY**

**Causes:**
• Abrupt discontinuation of oral baclofen
• Intrathecal pump malfunction/catheter issue
• Empty pump reservoir
• Medication error

**Clinical Features:**
• Severe rebound spasticity
• **Hyperthermia** (can be >40°C)
• Altered mental status, delirium
• Tachycardia, hypertension or hypotension
• **Seizures**
• Rhabdomyolysis
• Multi-organ failure

**Mimics:** Sepsis, meningitis, NMS, malignant hyperthermia, autonomic dysreflexia

**TREATMENT:**
1. **Restore baclofen IMMEDIATELY**
   • Oral: Resume or start 10-20 mg PO q8h
   • IV: Not available in US; use oral/NG
   • Intrathecal: Urgent neurosurgery consult
2. **Benzodiazepines** (adjunct for spasticity/seizures)
3. **ICU admission**
4. Supportive: Cooling, IV fluids, monitoring
5. If intrathecal pump: Evaluate for malfunction [15]

Related: [Autonomic Dysreflexia](#/tree/autonomic-dysreflexia)`,citation:[15],treatment:{firstLine:{drug:"Baclofen",dose:"10-20 mg",route:"PO/NG",frequency:"q8h",duration:"Ongoing — do not stop abruptly",notes:"Restore baclofen IMMEDIATELY. Add benzodiazepines as adjunct. ICU admission required.",confidence:"critical"},secondLine:{drug:"Diazepam or Lorazepam",dose:"Diazepam 5-10 mg IV or Lorazepam 2-4 mg IV",route:"IV",frequency:"q4-6h PRN",duration:"Until spasticity controlled",notes:"Adjunct for spasticity and seizure prevention."},monitoring:"ICU monitoring. Core temperature q1h. CPK q6h (rhabdomyolysis). Mental status checks. If intrathecal pump — neurosurgery consult for pump evaluation."},next:"ms-disposition",summary:"Life-threatening: hyperthermia, rigidity — restore + ICU",safetyLevel:"critical"},{id:"ms-respiratory",type:"info",module:6,title:"Respiratory Complications",body:`**Respiratory Failure in MS:**

Rare but serious — accounts for ~47% of MS deaths.

**Causes:**
• Acute brainstem demyelinating plaque
• High cervical cord lesion (C3-C5 = phrenic nerve)
• Diaphragmatic weakness
• Aspiration (bulbar dysfunction)
• Central sleep apnea (brainstem lesions)

**Clinical Features:**
• Rapid shallow breathing
• Abdominal paradox (paradoxical inward movement on inspiration)
• Dyspnea, orthopnea
• Confusion (from hypercarbia)
• Weak cough

**ED Management:**
1. ABG — look for hypercarbia
2. Bedside spirometry if available (FVC <20 mL/kg = concerning)
3. **Low threshold for intubation** if respiratory muscle weakness
4. High-dose IV methylprednisolone
5. Consider plasmapheresis for fulminant cases
6. **ICU admission**
7. Neurology and pulmonology consult [16]`,citation:[16],next:"ms-disposition",summary:"Brainstem/cervical = resp failure — low intubation threshold",safetyLevel:"critical"},{id:"ms-spasticity",type:"info",module:6,title:"Spasticity / Pain Crisis",body:`**Spasticity Management:**

**Acute Management:**
• [Baclofen](#/drug/baclofen/spasticity) 5-10 mg PO TID (start low, titrate)
• [Tizanidine](#/drug/tizanidine/spasticity) 2-4 mg PO TID (watch for hypotension, sedation)
• [Diazepam](#/drug/diazepam/spasticity) 2-5 mg PO/IV TID (for acute relief)

**For Severe Spasticity Crisis:**
• Benzodiazepines IV
• Rule out baclofen withdrawal
• Look for trigger (UTI, constipation, skin issue)
• Neurology consult

**Neuropathic Pain:**
• Gabapentin 100-300 mg TID (titrate)
• Pregabalin 50-75 mg BID (titrate)
• TCAs (amitriptyline, nortriptyline)
• Carbamazepine (for trigeminal neuralgia)

**Paroxysmal Symptoms (brief, stereotyped):**
• Tonic spasms, Lhermitte sign, paroxysmal dysarthria
• Respond to carbamazepine or oxcarbazepine`,next:"ms-disposition",summary:"Baclofen mainstay — NEVER stop abruptly"},{id:"ms-dmt-menu",type:"question",module:7,title:"DMT Side Effects",body:`**Common DMTs and ED-Relevant Issues:**

| DMT | Key ED Concern |
|-----|----------------|
| Natalizumab (Tysabri) | **PML**, infusion reactions |
| Fingolimod (Gilenya) | First-dose bradycardia, lymphopenia |
| Dimethyl fumarate (Tecfidera) | Lymphopenia → PML risk |
| Ocrelizumab (Ocrevus) | Infusion reactions, infections |
| Interferon-beta | Flu-like symptoms, depression |
| Alemtuzumab (Lemtrada) | Autoimmune disorders (thyroid, ITP) |

What is the concern?`,options:[{label:"PML concern (natalizumab or other)",description:"Progressive deficits, not typical relapse pattern",next:"ms-pml",urgency:"critical"},{label:"Fingolimod cardiac effects",description:"Bradycardia, usually first dose",next:"ms-fingolimod-cardiac"},{label:"Infusion reaction",description:"During or after DMT infusion",next:"ms-infusion-reaction"},{label:"Rebound after stopping DMT",description:"Severe relapse after stopping fingolimod/natalizumab",next:"ms-rebound"},{label:"Other DMT concern",description:"General DMT side effects",next:"ms-dmt-general"}],summary:"PML natalizumab = urgent MRI + JCV PCR"},{id:"ms-pml",type:"info",module:7,title:"PML — Progressive Multifocal Leukoencephalopathy",body:`⚠️ **HOLD STEROIDS IF PML SUSPECTED**

**What is PML?**
Fatal opportunistic brain infection caused by JC virus reactivation in immunocompromised patients.

**Risk by DMT:**
• **Natalizumab:** 1/100 to 1/1000 (HIGHEST risk)
• Fingolimod: ~1/18,000
• Dimethyl fumarate: ~1/50,000 (if prolonged lymphopenia)
• Ocrelizumab: Rare case reports

**Risk Factors (Natalizumab):**
• JCV antibody positive (especially high index)
• Prior immunosuppressant use
• Duration >2 years

**Clinical Presentation:**
• Subacute neurological deficits (NOT like typical MS relapse)
• **Progressive over weeks** (vs hours-days for relapse)
• Cognitive decline, confusion
• Visual field defects
• Ataxia, hemiparesis
• Seizures

**ED Action:**
1. **Do NOT give steroids** (can worsen PML)
2. Urgent MRI brain
3. LP for JCV PCR
4. Neurology consult STAT
5. Stop DMT [17]`,citation:[17],next:"ms-disposition",summary:"Progressive unlike relapse — hold steroids, MRI+JCV stat",safetyLevel:"critical"},{id:"ms-fingolimod-cardiac",type:"info",module:7,title:"Fingolimod Cardiac Effects",body:`**Fingolimod First-Dose Bradycardia:**

**Mechanism:**
S1P receptor modulation causes transient bradycardia and AV block.

**First-Dose Observation (FDO) Protocol:**
• HR, BP monitoring hourly × 6 hours
• ECG at baseline and 6 hours
• Extended monitoring if:
  - HR <45 bpm
  - New AV block
  - QTc prolongation

**ED Presentation:**
• Patient presents after first dose with symptomatic bradycardia
• Dizziness, pre-syncope, syncope
• Usually self-limiting

**Treatment:**
• Atropine for symptomatic bradycardia
• Continuous monitoring
• Rarely requires temporary pacing
• Usually resolves within 24 hours

**Note:** Can recur if fingolimod restarted after >14 days off therapy. [18]`,citation:[18],next:"ms-disposition"},{id:"ms-infusion-reaction",type:"info",module:7,title:"DMT Infusion Reactions",body:`**Infusion Reactions with Monoclonal Antibodies:**

**Common with:** Natalizumab, Ocrelizumab, Alemtuzumab

**Symptoms:**
• Flushing, pruritus, urticaria
• Throat tightness, dyspnea
• Nausea, headache
• Hypotension or hypertension
• Fever, chills (especially ocrelizumab)

**Anaphylaxis (rare but serious):**
• Hypotension, bronchospasm, angioedema
• More common with natalizumab

**Treatment:**
**Mild:**
• Slow or pause infusion
• Diphenhydramine 25-50 mg IV
• Acetaminophen

**Moderate:**
• Stop infusion
• Diphenhydramine + methylprednisolone 125 mg IV

**Anaphylaxis:**
• Stop infusion immediately
• Epinephrine 0.3-0.5 mg IM
• IV fluids, airway management
• Do NOT rechallenge`,next:"ms-disposition"},{id:"ms-rebound",type:"info",module:7,title:"Rebound Disease Activity",body:`**Rebound After Stopping Fingolimod or Natalizumab:**

**Risk:**
Stopping these DMTs can trigger severe rebound MS activity.

**Timeline:**
• Usually 2-6 months after discontinuation
• Fingolimod: Rebound within 4-16 weeks
• Natalizumab: Rebound within 3-6 months

**Clinical Presentation:**
• Severe, multi-focal relapses
• Sometimes worse than pre-treatment baseline
• Can be tumefactive (large, mass-like lesions)

**ED Relevance:**
• Ask about recent DMT changes in severe relapses
• These patients need aggressive treatment
• Neurology consult
• May need PLEX

**Prevention:**
Bridging to another DMT, rather than stopping without transition, reduces rebound risk.`,next:"ms-disposition"},{id:"ms-dmt-general",type:"info",module:7,title:"DMT Side Effects — General Reference",body:`**DMT Quick Reference:**

| DMT | Route | ED-Relevant Side Effects |
|-----|-------|--------------------------|
| **Interferons** | IM/SC | Flu-like sx, injection site, depression |
| **Glatiramer** | SC | Injection site, post-injection systemic reaction |
| **Dimethyl fumarate** | Oral | GI upset, flushing, lymphopenia |
| **Teriflunomide** | Oral | Hepatotoxicity, teratogenic |
| **Fingolimod** | Oral | Bradycardia, macular edema, lymphopenia |
| **Natalizumab** | IV | PML, infusion reactions, hepatotoxicity |
| **Ocrelizumab** | IV | Infusion reactions, infections |
| **Alemtuzumab** | IV | Autoimmune (thyroid, ITP, nephritis) |
| **Cladribine** | Oral | Lymphopenia, herpes zoster |

**General Principles:**
• Check lymphocyte count in patients on lymphopenia-causing DMTs
• Lower threshold for workup of opportunistic infections
• Contact prescribing neurologist with concerns
• Document DMT in chart`,next:"ms-disposition"},{id:"ms-pregnancy",type:"info",module:8,title:"MS and Pregnancy",body:`**Relapse Risk Pattern:**

| Period | Relapse Rate |
|--------|-------------|
| Pre-pregnancy | Baseline |
| Pregnancy | **Decreased** (protective) |
| 1st trimester | ↓↓ |
| 3rd trimester | ↓↓↓ |
| **Postpartum (0-3 mo)** | **↑↑ REBOUND** |

**Key Points:**
• Pregnancy is relatively protective
• **Postpartum period is HIGH-RISK** (first 3 months)
• ~37% relapse within 6 months postpartum
• Exclusive breastfeeding may be protective

**Treatment Considerations:**
• Steroids: Category C but generally acceptable for severe relapses
• MRI: Avoid gadolinium if possible; non-contrast OK
• DMTs: Most stopped before conception
  - Glatiramer: May continue
  - Interferon-beta: Possibly safe
  - Others: Stop before conception

**Consult:**
• Neurology + OB/maternal-fetal medicine [19]`,citation:[19],next:"ms-disposition",summary:"Postpartum 3mo highest relapse — DMTs contraindicated"},{id:"ms-mri-indications",type:"info",module:2,title:"MRI Indications in MS",body:`**When to Order MRI in the ED:**

**ALWAYS (emergent):**
• Concern for cord compression
• New sensory level or paraparesis
• Rapidly progressive symptoms
• Atypical presentation

**Recommended:**
• New-onset symptoms suspicious for MS
• First relapse in >1 year
• New neurological deficit not seen before
• Before PLEX
• Uncertainty about diagnosis

**NOT Routinely Needed:**
• Typical relapse in established MS patient
• Similar symptoms to prior relapses
• Pseudoexacerbation with clear trigger

**MRI Protocol:**
• Brain: T1, T2/FLAIR, DWI, gadolinium
• Spine: If cord symptoms (entire spine)

**MS-Specific Findings:**
• Dawson fingers (periventricular lesions perpendicular to ventricles)
• Ovoid lesions >3mm
• Gadolinium enhancement = active inflammation
• Black holes (T1 hypointense) = axonal loss`,next:"ms-known-assessment",summary:"MRI before steroids if compression or alt Dx concern"},{id:"ms-disposition",type:"result",module:8,title:"MS Disposition",body:`**Admission Criteria:**
• Severe functional impairment (unable to ambulate)
• New diagnosis requiring workup
• IV steroid therapy needed (if outpatient not available)
• Brainstem involvement or respiratory concern
• Bladder retention requiring catheterization
• Cord symptoms requiring emergent MRI
• Unable to exclude cord compression
• Baclofen withdrawal or pump malfunction
• Social factors preventing safe discharge

**Discharge Criteria:**
• Mild relapse with preserved function
• Established diagnosis with typical pattern
• Can receive oral steroids or outpatient IV
• Safe home environment
• Reliable follow-up arranged

**Follow-up:**
• Neurology: Within 1-2 weeks for relapse; urgent if new diagnosis
• Ophthalmology: Within 24-48h for optic neuritis
• PCP: Steroid side effect monitoring

**Return Precautions:**
• Worsening weakness or numbness
• New vision changes
• Difficulty walking or balance problems
• Bladder dysfunction
• Difficulty breathing or swallowing
• High fever`,recommendation:"Disposition based on relapse severity, functional status, and ability to arrange outpatient treatment. All new MS diagnoses and severe relapses require admission. Mild relapses in established patients may be managed outpatient with close neurology follow-up.",summary:"Admit: severe, cord, respiratory, baclofen withdrawal"}],c=["Presentation","Assessment","Acute Relapse","Optic Neuritis","Transverse Myelitis","Complications","DMT Issues","Disposition"],d=[{num:1,text:"Thompson AJ, et al. Diagnosis of multiple sclerosis: 2017 revisions of the McDonald criteria. Lancet Neurol. 2018;17(2):162-173."},{num:2,text:"Filippi M, et al. Multiple sclerosis. Nat Rev Dis Primers. 2018;4(1):43."},{num:3,text:"Miller DH, et al. Clinically isolated syndromes. Lancet Neurol. 2012;11(2):157-169."},{num:4,text:"Panitch HS. Influence of infection on exacerbations of multiple sclerosis. Ann Neurol. 1994;36 Suppl:S25-8."},{num:5,text:"Marrodan M, et al. The role of infections in multiple sclerosis. Mult Scler. 2019;25(7):891-901."},{num:6,text:"Le Page E, et al. Oral versus intravenous high-dose methylprednisolone for treatment of relapses in patients with multiple sclerosis (COPOUSEP): a randomised, controlled, double-blind, non-inferiority trial. Lancet. 2015;386(9997):974-981."},{num:7,text:"Berkovich R. Treatment of acute relapses in multiple sclerosis. Neurotherapeutics. 2013;10(1):97-105."},{num:8,text:"Llufriu S, et al. Plasma exchange for acute attacks of CNS demyelination: predictors of improvement at 6 months. Neurology. 2009;73(12):949-953."},{num:9,text:"Beck RW, et al. The Optic Neuritis Treatment Trial: three-year follow-up results. Arch Ophthalmol. 1995;113(2):136-137."},{num:10,text:"Optic Neuritis Study Group. Visual function 15 years after optic neuritis. Ophthalmology. 2008;115(6):1079-1082."},{num:11,text:"Transverse Myelitis Consortium Working Group. Proposed diagnostic criteria and nosology of acute transverse myelitis. Neurology. 2002;59(4):499-505."},{num:12,text:"Beh SC, et al. Transverse myelitis. Neurol Clin. 2013;31(1):79-138."},{num:13,text:"Wingerchuk DM, et al. International consensus diagnostic criteria for neuromyelitis optica spectrum disorders. Neurology. 2015;85(2):177-189."},{num:14,text:"Wijnands JM, et al. Infection-related health care utilization among people with and without multiple sclerosis. Mult Scler. 2017;23(11):1506-1516."},{num:15,text:"Coffey RJ, et al. Intrathecal baclofen withdrawal syndrome. Neuromodulation. 2002;5(2):111-114."},{num:16,text:"Gosselink R, et al. Respiratory muscle weakness and respiratory muscle training in severely disabled multiple sclerosis patients. Arch Phys Med Rehabil. 2000;81(6):747-751."},{num:17,text:"Berger JR, et al. PML diagnostic criteria: consensus statement from the AAN Neuroinfectious Disease Section. Neurology. 2013;80(15):1430-1438."},{num:18,text:"Gold R, et al. Placebo-controlled phase 3 study of oral BG-12 for relapsing multiple sclerosis. N Engl J Med. 2012;367(12):1098-1107."},{num:19,text:"Confavreux C, et al. Rate of pregnancy-related relapse in multiple sclerosis. N Engl J Med. 1998;339(5):285-291."}];export{b as MULTIPLE_SCLEROSIS_NODES,c as MULTIPLE_SCLEROSIS_MODULE_LABELS,a as MULTIPLE_SCLEROSIS_CRITICAL_ACTIONS,d as MULTIPLE_SCLEROSIS_CITATIONS};
