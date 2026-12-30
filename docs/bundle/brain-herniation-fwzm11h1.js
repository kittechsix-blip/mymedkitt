import"./shared-yfkerqfw.js";var a=[{text:"Anisocoria + altered consciousness = ASSUME HERNIATION — treat immediately, do not wait for CT",nodeId:"hern-start"},{text:"Mannitol 20% 0.25 to 1 g/kg IV over 15-20 min OR Hypertonic saline 3% 2 to 5 mL/kg (often 150 to 250 mL) over 10 to 20 min — either is first-line; in TBI hypertonic saline is suggested over mannitol",nodeId:"hern-osmolar"},{text:"Head of bed 30°, midline head position — simple interventions that reduce ICP",nodeId:"hern-positioning"},{text:"Hyperventilation is a TEMPORIZING bridge only — avoid prolonged prophylactic hyperventilation to PaCO2 25 mmHg or below, and avoid it in the first 24 hours after injury except as a brief bridge for active herniation; wean once osmotherapy or surgery takes effect",nodeId:"hern-hypervent"},{text:"Midline shift >5 mm on CT = CALL NEUROSURGERY STAT — threshold for surgical evacuation",nodeId:"hern-imaging-findings"},{text:"Cushing triad (HTN + bradycardia + irregular respirations) = IMMINENT HERNIATION — act NOW",nodeId:"hern-tonsillar"}],b=[{id:"hern-start",type:"question",module:1,title:"Brain Herniation — Recognition",body:`**Herniation = brain tissue displacement through rigid intracranial compartments.**

**Immediately Concerning Signs:**

| Finding | Significance |
|---------|-------------|
| \uD83D\uDC41️ **Anisocoria** | CN III compression (uncal herniation) |
| \uD83D\uDCAA **Posturing** | Brainstem involvement |
| \uD83D\uDCC9 **Declining GCS** | Progressing herniation |
| \uD83E\uDEC0 **Cushing triad** | Imminent/active herniation |

**Cushing Triad (late, ominous):**
1. Hypertension (often SBP >200)
2. Bradycardia
3. Irregular respirations

⚠️ **Do NOT wait for CT** if clinical signs present — start treatment immediately! [1][2]

Related: [Head Trauma consult](#/tree/head-trauma)`,options:[{label:"Clinical herniation signs",description:"Anisocoria, posturing, declining GCS, Cushing triad",next:"hern-emergency",urgency:"critical"},{label:"CT shows mass effect",description:"Midline shift, hematoma, edema on imaging",next:"hern-imaging-findings"},{label:"Review herniation types",description:"Understand the different syndromes",next:"hern-types"}],citation:[1,2],calculatorLinks:[{id:"hern-icp",label:"ICP Calc"}],summary:"Anisocoria + altered consciousness = assume herniation — treat before CT",safetyLevel:"critical"},{id:"hern-emergency",type:"info",module:1,title:"\uD83D\uDEA8 EMERGENCY — Treat Herniation NOW",body:`**Immediate Actions (parallel, not sequential):**

**1. AIRWAY**
• Intubate if GCS ≤8
• Avoid hypoxia (SaO2 >95%)
• Avoid hypotension during RSI

**2. HYPEROSMOLAR THERAPY (choose one)**
• [Mannitol 20%](#/drug/mannitol/herniation) 0.25 to 1 g/kg IV over 15-20 min (1 g/kg is the top of the BTF range) [6]
• [Hypertonic saline 3%](#/drug/hypertonic-saline/herniation) 2 to 5 mL/kg IV, often 150 to 250 mL, over 10 to 20 min [11]

**3. POSITIONING**
• Head of bed **30 degrees**
• Head **midline** (no rotation)
• Loosen cervical collar if present

**4. HYPERVENTILATION (temporizing)**
• Temporizing bridge only — bridge to definitive therapy [6]
• Avoid prolonged prophylactic hyperventilation to PaCO2 25 mmHg or below [6]
• Avoid it in the first 24 hours after injury except as a brief bridge for active herniation; wean once osmotherapy or surgery takes effect [6]

**5. CALL NEUROSURGERY STAT**
• While doing above interventions
• Prep for emergent CT and possible OR

**6. BLOOD PRESSURE**
• Target SBP >100-110 mmHg
• Avoid hypotension aggressively [1][3][4]`,citation:[1,3,4,6,11],next:"hern-osmolar",summary:"Parallel: intubate, osmolar therapy, HOB 30, hyperventilate, call neurosurgery",safetyLevel:"critical"},{id:"hern-types",type:"question",module:2,title:"Herniation Syndromes — Types",body:`**Five Major Types:**

| Type | Mechanism | Key Finding |
|------|-----------|-------------|
| **Uncal** | Temporal lobe → tentorial notch | Ipsilateral pupil dilation |
| **Central** | Bilateral → diencephalon descent | Bilateral small pupils |
| **Subfalcine** | Cingulate → under falx | Often precedes others |
| **Tonsillar** | Cerebellum → foramen magnum | Cushing triad |
| **Upward** | Posterior fossa → upward | Altered consciousness |

**Most Common in Trauma:**
• Uncal (epidural/subdural hematoma)
• Central (diffuse cerebral edema)

**Most Rapidly Fatal:**
• Tonsillar (medullary compression)`,options:[{label:"Uncal herniation",description:'Ipsilateral dilated pupil, "down and out" eye',next:"hern-uncal"},{label:"Central herniation",description:"Bilateral small pupils, symmetric posturing",next:"hern-central"},{label:"Tonsillar herniation",description:"Cushing triad, respiratory failure",next:"hern-tonsillar"},{label:"Proceed to management",description:"Skip to treatment",next:"hern-osmolar"}],citation:[1,2],summary:"Five herniation types — uncal most common trauma, tonsillar most fatal",skippable:!0},{id:"hern-uncal",type:"info",module:2,title:"Uncal Herniation",body:`**Most Common Herniation Type**

**Mechanism:**
• Temporal lobe uncus herniates through tentorial notch
• Compresses CN III and midbrain

**Classic Progression:**

**Stage 1 — Early:**
• Ipsilateral pupil dilation (CN III compression)
• May be subtle initially
• Consciousness may be preserved

**Stage 2 — Progressive:**
• Pupil becomes fixed and dilated
• "Down and out" eye position
• Ptosis
• Contralateral hemiparesis

**Stage 3 — Late:**
• Bilateral pupil dilation
• Decerebrate posturing
• Loss of consciousness
• Respiratory failure

**Kernohan Notch Phenomenon:**
• Ipsilateral hemiparesis (false localizing sign)
• Contralateral cerebral peduncle compressed against opposite tentorial edge

**Common Causes:**
• Epidural hematoma
• Subdural hematoma
• Temporal lobe mass/hemorrhage [1][2]`,citation:[1,2],next:"hern-osmolar",summary:"Ipsilateral dilated pupil to bilateral — Kernohan notch false localizing",skippable:!0},{id:"hern-central",type:"info",module:2,title:"Central (Transtentorial) Herniation",body:`**Bilateral Descent Through Tentorial Notch**

**Mechanism:**
• Diffuse bilateral cerebral edema
• Bilateral mass effect
• Diencephalon/midbrain descends centrally

**Classic Progression:**

**Early (Diencephalic):**
• Altered consciousness
• Small, reactive pupils (bilateral)
• Cheyne-Stokes respirations
• Decorticate posturing

**Late (Midbrain/Pons):**
• Midposition, fixed pupils
• Decerebrate posturing
• Central neurogenic hyperventilation

**Terminal (Medullary):**
• Dilated, fixed pupils
• Flaccid paralysis
• Ataxic/agonal respirations
• Cardiovascular collapse

**Duret Hemorrhage:**
• Pontine artery rupture from downward pressure
• Usually fatal
• Appears as midbrain/pons hemorrhage on CT

**Common Causes:**
• Diffuse cerebral edema
• Large frontal/parietal masses
• Hydrocephalus [1][2]`,citation:[1,2],next:"hern-osmolar",summary:"Bilateral small pupils then midposition fixed — Duret hemorrhage fatal",skippable:!0},{id:"hern-tonsillar",type:"info",module:2,title:"Tonsillar (Foramen Magnum) Herniation",body:`**Cerebellar Tonsils Through Foramen Magnum**

**Mechanism:**
• Posterior fossa mass or edema
• Cerebellar tonsils compress medulla
• CSF outflow obstruction

**Clinical Features:**

**Early:**
• Severe headache
• Neck stiffness/pain
• Head tilt
• Vomiting

**Progressive:**
• **Cushing Triad:**
  - Hypertension (often severe, SBP >200)
  - Bradycardia
  - Irregular respirations
• Altered consciousness
• Lower cranial nerve palsies

**Late:**
• Flaccid quadriplegia
• Respiratory arrest
• Cardiac arrest

⚠️ **Most Rapidly Fatal Herniation**
• Medullary compression = respiratory/cardiac failure
• Requires immediate intervention

**Common Causes:**
• Cerebellar hemorrhage
• Cerebellar infarction with edema
• Posterior fossa tumor
• Chiari malformation (acute decompensation) [1][2]`,citation:[1,2],calculatorLinks:[{id:"hern-cushing",label:"Cushing Check"}],next:"hern-osmolar",summary:"Cushing triad = imminent medullary compression — HTN + brady + irregular resp",safetyLevel:"critical"},{id:"hern-imaging",type:"info",module:3,title:"CT Imaging — Critical Findings",body:`**Non-contrast CT Head is First-Line**

**Midline Shift (MLS):**

| Shift | Significance |
|-------|-------------|
| 0-3 mm | Normal/minimal |
| 3-5 mm | Concerning — close monitoring |
| **>5 mm** | **CRITICAL — emergent neurosurgery** |
| >11 mm (at IVF) | Strongest predictor of herniation (OR 10) |

**Other Critical CT Signs:**

| Finding | Implication |
|---------|-------------|
| Basal cistern effacement | ICP critically elevated |
| Hematoma >60 mL | High herniation risk |
| Hydrocephalus | May need emergent EVD |
| Sulcal effacement | Diffuse edema |
| Uncal displacement | Active uncal herniation |
| Tonsils below FM | Tonsillar herniation |
| Duret hemorrhage | Often fatal — midbrain bleed |

**Caveat:** ~1 in 1500 neurologically normal patients have imaging signs of herniation. Always correlate with clinical exam! [5][6]`,citation:[5,6],next:"hern-imaging-findings",summary:"Midline shift >5mm CT = neurosurgery stat for emergent evacuation",skippable:!0,safetyLevel:"critical"},{id:"hern-imaging-findings",type:"question",module:3,title:"CT Findings — Decision Point",body:`**Based on CT results:**

**Emergent Surgical Indications:**
• Midline shift >5 mm
• Epidural hematoma with mass effect
• Subdural hematoma >10 mm thick or MLS >5 mm
• Cerebellar hemorrhage with neurological deterioration, brainstem compression, hydrocephalus from ventricular obstruction, or volume ≥15 mL
• Obstructive hydrocephalus

**Medical Management + Monitoring:**
• Mass effect without surgical lesion
• Diffuse edema
• Small hematomas
• Contusions without significant mass effect`,options:[{label:"Surgical lesion",description:"MLS >5mm, large hematoma, obstructive hydrocephalus",next:"hern-surgery",urgency:"critical"},{label:"Mass effect, no surgical lesion",description:"Edema, contusions, small hematoma",next:"hern-osmolar"},{label:"Minimal/no mass effect",description:"Reassuring CT",next:"hern-monitoring"}],citation:[5,6],summary:"CT surgical vs medical — MLS >5mm or hematoma >60mL needs OR"},{id:"hern-osmolar",type:"question",module:4,title:"Hyperosmolar Therapy — First-Line",body:`**Choose ONE — Both Are Effective:**

**[Mannitol 20%](#/drug/mannitol/herniation)**
• Dose: 0.25 to 1 g/kg IV over 15-20 min (BTF 3rd edition dose range, restated in the 4th edition as not supported by evidence meeting current standards) [6]
• Onset: 15-30 minutes
• Duration: ~90 minutes
• ⚠️ Diuretic effect — can drop BP

**[Hypertonic Saline 3%](#/drug/hypertonic-saline/herniation)**
• Dose: 2 to 5 mL/kg IV, often 150 to 250 mL, over 10 to 20 min [11]
• Onset: 10-20 minutes
• Duration: 60+ minutes (more sustained than mannitol)
• May be preferred if hypotensive
• Less rebound edema

**Which to Choose?**

| Prefer Mannitol | Prefer HTS |
|-----------------|------------|
| Euvolemic patient | Hypotensive |
| No hypernatremia | Need sustained effect |
| Renal function OK | Renal concerns |

**In TBI, hypertonic saline is suggested over mannitol** for initial management of raised ICP (Cook 2020, conditional recommendation) [3].

**Monitoring limits (Cook 2020) [3]:**
• No recommended cutoff for the osmolar gap
• Clinicians commonly use a serum osmolality of 320 mOsm/kg or an osmolar gap of 20 to 55 to estimate kidney-injury risk with mannitol
• An upper serum sodium of 155 to 160 mEq/L may be reasonable with hypertonic saline
• These are commonly used values, not guideline cutoffs`,options:[{label:"Give Mannitol",description:"20% Mannitol 0.25 to 1 g/kg IV",next:"hern-mannitol"},{label:"Give Hypertonic Saline",description:"3% HTS 2 to 5 mL/kg IV (often 150 to 250 mL)",next:"hern-hts"},{label:"Already given — next steps",description:"Positioning, hyperventilation, surgery",next:"hern-positioning"}],citation:[3,4,6,11],calculatorLinks:[{id:"hern-mannitol-dose",label:"Mannitol Dose"},{id:"hern-hts-dose",label:"HTS Dose"}],summary:"Mannitol 0.25-1 g/kg or 3% HTS 2-5 mL/kg (often 150-250 mL) — HTS suggested over mannitol in TBI and preferred if hypotensive"},{id:"hern-mannitol",type:"result",module:4,title:"Mannitol 20% Administration",body:`**Dosing:**
• 0.25 to 1 g/kg IV over 15-20 minutes (1 g/kg is the top of the BTF range) [6]
• Example: 70 kg patient at 1 g/kg → 350 mL of 20% mannitol
• Can repeat 0.25-0.5 g/kg q6-8h as needed (FDA label: 0.25 g/kg over at least 30 min, q6-8h)
• Give through a set with a final in-line filter (mannitol crystals)
• Label contraindications: anuria, severe hypovolemia, pre-existing pulmonary congestion or pulmonary edema; label also lists active intracranial bleeding except during craniotomy, so weigh against herniation risk with neurosurgery

**Monitoring:**
• Serum osmolality and osmolar gap — no recommended cutoff for the gap; clinicians commonly use 320 mOsm/kg or a gap of 20 to 55 [3]
• Urine output (expect diuresis)
• Blood pressure (may drop)
• Renal function

**Onset:** 15-30 minutes
**Peak effect:** 20-60 minutes
**Duration:** ~90 minutes (variable)

**Cautions:**
• Avoid in hypovolemia — can worsen hypotension
• Hypertonic saline is suggested over mannitol in TBI [3]
• Slower infusion (20 min) = less rebound edema
• Nephrotoxic at high cumulative doses
• May worsen rebound edema in traumatic BBB disruption

**Reassess in 15-30 minutes:**
• Pupil response
• Motor exam
• Vital signs

[Drug details](#/drug/mannitol/herniation)`,recommendation:"Mannitol 20% 0.25 to 1 g/kg IV over 15-20 min. Monitor osmolality/osmolar gap, BP, urine output. Reassess pupils/motor in 15-30 min. May repeat 0.25-0.5 g/kg q6h.",citation:[3,4,6],treatment:{firstLine:{drug:"Mannitol 20%",dose:"0.25 to 1 g/kg (1.25 to 5 mL/kg of 20%)",route:"IV",frequency:"Over 15-20 minutes",duration:"Single dose; may repeat q6h",notes:"No recommended osmolar gap cutoff (Cook 2020); osmolality 320 or gap 20-55 commonly used. Expect diuresis. Hold if hypotensive."},monitoring:"Osmolality and osmolar gap, urine output, BP, pupils/motor exam q15-30min. No hard cutoff: osmolality 320 or gap 20-55 are commonly used values."},next:"hern-positioning",summary:"Mannitol 0.25-1 g/kg IV 15-20min — no hard osm/gap cutoff (320 or gap 20-55 commonly used); hold if hypotensive"},{id:"hern-hts",type:"result",module:4,title:"Hypertonic Saline 3% Administration",body:`**Dosing Options:**
• 3% NaCl: 2-5 mL/kg IV bolus, often 150-250 mL, over 10-20 min [11]
• **23.4% NaCl: 30 mL** via central line (more concentrated)

**Monitoring:**
• Serum sodium (goal 145-155 mEq/L for ICP control)
• Central line for concentrations >3% (peripheral OK for 3%)
• Avoid rapid correction if chronic hyponatremia

**Onset:** 10-20 minutes
**Duration:** 60+ minutes (more sustained than mannitol)

**Advantages Over Mannitol:**
• No diuretic effect — better for hypotensive patients
• More sustained ICP reduction
• Less rebound edema
• Can repeat, but cumulative sodium and chloride load matters: severe hypernatremia and hyperchloremia are associated with acute kidney injury; upper limits of sodium 155-160 mEq/L and chloride 110-115 mEq/L may be reasonable [3]

**Cautions:**
• Monitor for central pontine myelinolysis (rare, chronic hyponatremia)
• May cause hyperchloremic acidosis with repeated doses

**Reassess in 15-30 minutes:**
• Pupil response
• Motor exam
• Vital signs

[Drug details](#/drug/hypertonic-saline/herniation)`,recommendation:"Hypertonic saline 3% 2-5 mL/kg IV (often 150-250 mL) over 10-20 min. Target Na 145-155 for ICP control. Reassess pupils/motor in 15-30 min. May repeat.",citation:[3,4,11],treatment:{firstLine:{drug:"Hypertonic Saline 3%",dose:"2-5 mL/kg (often 150-250 mL)",route:"IV",frequency:"Bolus over 10-20 min",duration:"Single dose; may repeat",notes:"Target Na 145-155. Peripheral OK for 3%. Central line for 23.4%."},monitoring:"Serum Na q2-4h (target 145-155), pupils/motor exam q15-30min. Watch for hyperchloremic acidosis with repeated doses."},next:"hern-positioning",summary:"3% HTS 2-5 mL/kg (often 150-250 mL) over 10-20 min — target Na 145-155 for ICP control"},{id:"hern-positioning",type:"info",module:4,title:"Positioning & Basic Measures",body:`**Simple Interventions That Reduce ICP:**

**Head Position:**
• **Head of bed 30 degrees** — improves venous drainage
• **Head midline** — avoid neck rotation (compresses jugular)
• Loosen cervical collar if present (impedes venous outflow)

**Oxygenation:**
• Maintain **SaO2 >95%**
• Target **PaO2 >80 mmHg**
• Hypoxia worsens cerebral edema

**Ventilation:**
• **Normocapnia** (PaCO2 35-45) when stable
• Hyperventilation only for acute herniation (see next)

**Temperature:**
• Treat fever aggressively
• Target normothermia (36-37°C)
• Hyperthermia increases metabolic demand

**Sedation (if intubated):**
• Adequate sedation/analgesia
• Avoid coughing, straining
• Consider paralysis if ICP refractory

**Blood Pressure:**
• Avoid hypotension
• Target SBP >100-110 mmHg
• CPP = MAP - ICP (goal CPP >60) [3][7]`,citation:[3,7],next:"hern-hypervent",summary:"HOB 30, head midline, loosen C-collar — simple interventions reduce ICP"},{id:"hern-hypervent",type:"info",module:4,title:"⚠️ Hyperventilation — Use With Caution",body:`**TEMPORIZING MEASURE ONLY**

**When to Use:**
• Acute herniation with clinical signs
• Bridge to surgery or osmolar therapy
• Impending herniation despite other interventions

**BTF 4th edition [6]:**
• Recommended only as a temporizing measure for raised ICP
• Avoid prolonged prophylactic hyperventilation to PaCO2 25 mmHg or below
• Avoid it in the first 24 hours after injury except as a brief bridge for active herniation; wean once osmotherapy or surgery takes effect [6]
• If used, monitor oxygen delivery (SjO2 or BtpO2)

**Why It's Dangerous Long-Term:**
• Causes cerebral vasoconstriction
• Reduces cerebral blood flow
• Leads to cerebral **ischemia** if prolonged
• Effect wanes as brain adapts (rebound ICP elevation)

**When NOT to Use:**
• Prophylactically
• First 24 hours post-injury (unless herniation)
• As primary/sustained therapy

**Key Point:**
• Hyperventilation is a **BRIDGE** — not a destination
• Must be weaned once definitive therapy initiated [3][7][8]`,citation:[3,6,7,8],next:"hern-bp-targets",summary:"Temporizing BRIDGE ONLY — avoid prolonged prophylactic hyperventilation to PaCO2 25 or below; avoid in first 24 h except as brief herniation bridge",safetyLevel:"warning"},{id:"hern-bp-targets",type:"info",module:4,title:"Blood Pressure & CPP Targets",body:`**Avoid Hypotension — It Kills Brain Cells**

**Emergency Phase (ED) Targets:**

| Age | Minimum SBP |
|-----|-------------|
| 15-49 years | >110 mmHg |
| 50-69 years | >100 mmHg |
| >70 years | >110 mmHg |

**ICU Phase (with ICP monitoring):**
• Target **CPP 60-70 mmHg**
• CPP = MAP - ICP
• If ICP unknown, use MAP >80 mmHg

**Why BP Matters:**
• Single episode of SBP <90 = doubles mortality
• Cerebral autoregulation impaired in TBI
• Brain perfusion depends on adequate MAP

**Vasopressors if Needed:**
• [Norepinephrine](#/drug/norepinephrine/neuro) preferred
• Avoid pure α-agonists if bradycardic
• Target MAP, not just SBP

**Caution:**
• Don't overcorrect — HTN may be Cushing response
• Treat underlying cause (herniation) rather than just lowering BP [7][9]`,citation:[7,9],next:"hern-surgery",summary:"Single SBP <90 doubles mortality — maintain MAP >80, CPP >60",safetyLevel:"warning"},{id:"hern-surgery",type:"result",module:5,title:"Neurosurgical Intervention",body:`**CALL NEUROSURGERY STAT For:**

**Imaging Indications:**
• Midline shift >5 mm
• Epidural hematoma with any mass effect
• Subdural hematoma >10 mm or MLS >5 mm
• Cerebellar hemorrhage >3 cm
• Obstructive hydrocephalus (may need EVD)
• Depressed skull fracture

**Clinical Indications:**
• Anisocoria + altered consciousness
• Cushing triad
• New/progressive posturing
• Rapid neurological decline
• GCS ≤8 with surgical lesion

**Surgical Options:**

| Procedure | Indication |
|-----------|------------|
| **Craniotomy** | Hematoma evacuation |
| **EVD** | Hydrocephalus, ICP monitoring |
| **Decompressive craniectomy** | Refractory ICP, malignant edema |

**Decompressive Craniectomy Criteria:**
• Refractory ICP >40 mmHg despite maximal medical therapy
• Age <60 (better outcomes)
• Within 24-48h of injury for best results
• Team decision — reduces mortality but may not improve function [6][10]`,recommendation:"Emergent neurosurgery consultation. Prep for OR. Continue ICP management while awaiting surgery. EVD if hydrocephalus.",citation:[6,10],summary:"MLS >5mm, EDH mass effect, SDH >10mm, cerebellar >3cm = OR"},{id:"hern-monitoring",type:"info",module:6,title:"ICP Monitoring Indications",body:`**When to Place ICP Monitor/EVD:**

**GCS ≤8 + Abnormal CT:**
• Hematoma, contusion, edema
• Herniation signs
• Basal cistern compression

**GCS ≤8 + Normal CT if ≥2 of:**
• Age >40 years
• Motor posturing
• SBP <90 mmHg

**Other Indications:**
• Hydrocephalus (EVD for drainage + monitoring)
• SAH with poor grade
• ICH with intraventricular extension
• Post-craniotomy with swelling

**Treatment Thresholds:**

| ICP | Action |
|-----|--------|
| >20-22 mmHg | Initiate tier 1 therapy |
| >25-30 mmHg | Escalate therapy |
| >40 mmHg | Consider decompressive craniectomy |

**CPP Goal:** >60 mmHg (60-70 optimal) [7][9]`,citation:[7,9],next:"hern-reassess",summary:"ICP monitor GCS <=8 + abnormal CT — treat >20-22, craniectomy >40"},{id:"hern-reassess",type:"info",module:6,title:"Reassessment Protocol",body:`**After Each Intervention, Reassess in 15-30 min:**

**Pupillary Exam:**
• Size, reactivity
• Anisocoria improving or worsening?
• Document with pupillometer if available

**Motor Response:**
• GCS motor component
• Posturing type (decorticate → decerebrate = worsening)
• Laterality changes

**Vital Signs:**
• BP trend (Cushing response?)
• Heart rate
• Respiratory pattern

**ICP (if monitored):**
• Absolute value
• Trend
• Waveform (A-waves = bad)
• CPP calculation

**Repeat Imaging If:**
• Clinical deterioration
• No improvement with treatment
• New neurological findings
• Pre-operative planning

**Document Everything:**
• Time of exam
• Pupil size/reactivity
• GCS breakdown
• Interventions given and timing [1][7]`,citation:[1,7],next:"hern-prognosis",summary:"Pupils and motor q15-30min after each intervention — document trend",skippable:!0},{id:"hern-prognosis",type:"info",module:6,title:"Prognosis & Goals of Care",body:`**Poor Prognostic Signs:**
• Bilateral fixed and dilated pupils
• GCS 3 with loss of brainstem reflexes
• Duret hemorrhage on CT
• Age >65 with severe TBI
• Refractory ICP despite maximal therapy

**When to Discuss Goals:**
• Persistent herniation despite treatment
• Brainstem reflexes absent
• Family present and stable

**Brain Death Evaluation:**
• Clinical exam for brainstem reflexes
• Apnea test
• Confirmatory testing if needed
• Follow institutional protocol

**Key Points:**
• Early aggressive treatment = best chance
• Age and initial GCS are strong predictors
• Decompressive craniectomy saves lives but may not restore function
• Family communication is critical
• Involve palliative care early if prognosis poor [1][10]`,citation:[1,10],next:"hern-start",summary:"Bilateral fixed + GCS 3 + lost brainstem reflexes = poor prognosis",skippable:!0}],c=["Recognition","Herniation Types","Imaging","Medical Management","Surgical Management","Monitoring & Prognosis"],d=[{num:1,text:"StatPearls. Brain Herniation. NCBI Bookshelf. 2024."},{num:2,text:"LITFL. Brain Herniation. Critical Care Compendium. 2024."},{num:3,text:"Cook AM, et al. Guidelines for the Acute Treatment of Cerebral Edema in Neurocritical Care Patients. Neurocrit Care. 2020;32(3):647-666."},{num:4,text:"Shi J, et al. Hypertonic saline and mannitol in patients with traumatic brain injury: A systematic review and meta-analysis. Medicine. 2020;99(35):e21655."},{num:5,text:"Johnson PL, et al. MDCT imaging of traumatic brain injury. AJR Am J Roentgenol. 2016;207(2):398-409."},{num:6,text:"Carney N, et al. Guidelines for the Management of Severe Traumatic Brain Injury. Brain Trauma Foundation. 4th Ed. 2016."},{num:7,text:"Stocchetti N, et al. Intracranial Pressure Monitoring and Treatment Thresholds. J Neurotrauma. 2023."},{num:8,text:"Coles JP, et al. Hyperventilation therapy for control of posttraumatic intracranial hypertension. Crit Care Med. 2007;35(1):S589-S596."},{num:9,text:"Donnelly J, et al. Cerebral perfusion pressure targets after traumatic brain injury: a reappraisal. Crit Care. 2025;29(1):82."},{num:10,text:"Bor-Seng-Shu E, et al. Decompressive craniectomy in severe traumatic brain injury. J Clin Med. 2022;11(1):22."},{num:11,text:"myMedKitt drug cards: Hypertonic Saline (3% and 23.4% dosing). Dose copied from the app's drug card (also used in the Head Trauma consult); the card cites Cook 2020, which itself gives no dose."}];export{b as BRAIN_HERNIATION_NODES,c as BRAIN_HERNIATION_MODULE_LABELS,a as BRAIN_HERNIATION_CRITICAL_ACTIONS,d as BRAIN_HERNIATION_CITATIONS};
