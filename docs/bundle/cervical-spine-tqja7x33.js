import"./shared-y27br542.js";var a=[{text:"Assume C-spine injury until cleared in all trauma patients — immobilize early",nodeId:"cspine-start"},{text:"CCR > NEXUS for clinical clearance — head-to-head sensitivity 99.4% vs 90.7%",nodeId:"cspine-ccr"},{text:"MAP 75-95 mmHg for 3-7 days (2024 AO Spine) — vasopressor choice is consensus, not evidence",nodeId:"cspine-sci-resuscitation"},{text:"NO STEROIDS — methylprednisolone is STRONGLY discouraged for acute SCI",nodeId:"cspine-steroids"},{text:"Hangman's Type IIa: NO TRACTION — flexion injury worsens with distraction",nodeId:"cspine-hangman"},{text:"Central cord syndrome has BEST prognosis — upper extremity > lower extremity weakness",nodeId:"cspine-central-cord"}],b=[{id:"cspine-start",type:"question",module:1,title:"Cervical Spine Injury Assessment",body:`**ATLS Principle:**
Assume cervical spine injury until cleared in ALL trauma patients.

**High-Risk Mechanisms:**
• Falls ≥3 ft or 5 stairs
• Axial load (diving, falling object)
• MVC >100 km/hr, rollover, ejection
• Motorized recreation collision
• Bicycle vs vehicle or ejection

**Red Flags:**
• Midline cervical tenderness
• Neurologic deficit
• Altered mental status
• Intoxication
• Painful distracting injury

⚠️ **Secondary injury from hypotension/hypoxemia may exceed primary injury** — prioritize ABCs [1][2]

Related: [ATLS: NEXUS and the Canadian rule side by side](#/tree/atls/node/atls-cspine).`,options:[{label:"Alert, cooperative patient",description:"Apply clinical decision rules",next:"cspine-cdr-choice",urgency:"routine"},{label:"Obtunded or unreliable patient",description:"Cannot apply clinical rules",next:"cspine-obtunded",urgency:"urgent"},{label:"Known neurologic deficit",description:"Spinal cord injury suspected",next:"cspine-sci-syndromes",urgency:"critical"},{label:"Pediatric patient (<18 years)",description:"PECARN pediatric rules",next:"cspine-pediatric"}],citation:[1,2],calculatorLinks:[{id:"cspine-nexus",label:"NEXUS Criteria"},{id:"cspine-ccr",label:"Canadian C-Spine Rule"}],summary:"Assume c-spine injury until cleared — secondary injury from hypotension/hypoxemia may exceed primary"},{id:"cspine-cdr-choice",type:"question",module:2,title:"Clinical Decision Rules",body:`**Which Rule to Use?**

**Canadian C-Spine Rule (CCR)**
• Sensitivity: **99-100%**
• Includes mechanism assessment
• Works in intoxicated if alert
• Age ≥65 mandates imaging

**NEXUS Criteria**
• Sensitivity: **90.7%** vs 99.4% for CCR in the head-to-head study (99.0% in the original NEXUS validation)
• Simpler, 5 criteria
• No age cutoffs
• Less sensitive in elderly

**Bottom Line:**
✅ **CCR is preferred over NEXUS** — higher sensitivity, fewer missed injuries [3][4][5]`,options:[{label:"Apply Canadian C-Spine Rule",description:"Preferred — higher sensitivity",next:"cspine-ccr"},{label:"Apply NEXUS Criteria",description:"Alternative — simpler",next:"cspine-nexus"}],citation:[3,4,5],summary:"CCR preferred over NEXUS — sensitivity 99.4% vs 90.7% head-to-head, fewer missed injuries"},{id:"cspine-ccr",type:"question",module:2,title:"Canadian C-Spine Rule",body:`**Step 1: Any HIGH-RISK Factor?**
(Mandates radiography)

| High-Risk Factor | Points |
|-----------------|--------|
| Age ≥65 years | Yes |
| Dangerous mechanism | Yes |
| Paresthesias in extremities | Yes |

**Dangerous Mechanisms:**
• Fall ≥3 ft / 5 stairs
• Axial load to head
• MVC >100 km/hr, rollover, ejection
• Motorized recreation collision
• Bicycle collision

**If YES to any → Imaging required**

If NO high-risk factors, proceed to low-risk assessment: [3]`,options:[{label:"HIGH-RISK present",description:"Imaging required",next:"cspine-imaging",urgency:"urgent"},{label:"No high-risk factors",description:"Check for low-risk factors",next:"cspine-ccr-lowrisk"}],citation:[3],calculatorLinks:[{id:"cspine-ccr",label:"CCR Calculator"}]},{id:"cspine-ccr-lowrisk",type:"question",module:2,title:"CCR — Low-Risk Assessment",body:`**Step 2: Any LOW-RISK Factor?**
(Allows ROM assessment)

| Low-Risk Factor |
|-----------------|
| Simple rear-end MVC |
| Sitting position in ED |
| Ambulatory at any time |
| Delayed onset of neck pain |
| No midline cervical tenderness |

**If YES to any low-risk factor:**
Patient can attempt active range of motion

**If NO low-risk factors:**
Imaging required [3]`,options:[{label:"Low-risk factor present",description:"Can assess ROM",next:"cspine-ccr-rom"},{label:"No low-risk factors",description:"Imaging required",next:"cspine-imaging",urgency:"urgent"}],citation:[3],summary:"Low-risk factor present allows ROM assessment — simple rear-end MVC, ambulatory, delayed pain"},{id:"cspine-ccr-rom",type:"question",module:2,title:"CCR — Range of Motion",body:`**Step 3: Active Range of Motion**

Patient ACTIVELY rotates neck:
• 45° to the LEFT
• 45° to the RIGHT

⚠️ **Patient must perform this actively** — do not passively manipulate the neck.

**Result:**`,options:[{label:"Full ROM — 45° both directions",description:"No imaging required",next:"cspine-cleared"},{label:"Unable to rotate 45°",description:"Imaging required",next:"cspine-imaging",urgency:"urgent"}],citation:[3],summary:"Patient ACTIVELY rotates 45° each direction — do NOT passively manipulate the neck"},{id:"cspine-nexus",type:"question",module:2,title:"NEXUS Criteria",body:`**NEXUS Criteria for C-Spine Clearance**

**ALL 5 criteria must be met to clear clinically:**

| Criterion | Present? |
|-----------|----------|
| No midline cervical tenderness | □ |
| No focal neurologic deficit | □ |
| Normal alertness | □ |
| No intoxication | □ |
| No painful distracting injury | □ |

**If ALL 5 met:** Clinical clearance possible
**If ANY not met:** Imaging required

⚠️ **NEXUS was less sensitive than CCR head-to-head (90.7% vs 99.4%)** [5]; NEXUS alone reported 99.0% sensitivity [4] — may miss injuries, especially in elderly`,options:[{label:"All 5 criteria met",description:"Clinical clearance",next:"cspine-cleared"},{label:"Any criterion NOT met",description:"Imaging required",next:"cspine-imaging",urgency:"urgent"}],citation:[4,5],calculatorLinks:[{id:"cspine-nexus",label:"NEXUS Calculator"}]},{id:"cspine-cleared",type:"info",module:2,title:"C-Spine Clinically Cleared",body:`**C-Spine Cleared by Clinical Decision Rule**

✅ No imaging required
✅ Remove cervical collar

**Document:**
• Which rule used (CCR preferred)
• All criteria assessed
• ROM if applicable

**Discharge Instructions:**
• Return if symptoms worsen
• New numbness, tingling, weakness = return immediately
• Ibuprofen/acetaminophen for pain
• Activity as tolerated [3][4]`,citation:[3,4],next:void 0,summary:"Clinically cleared — remove collar, document which rule used, discharge with precautions"},{id:"cspine-imaging",type:"question",module:3,title:"C-Spine Imaging Strategy",body:`**CT C-Spine is the Primary Modality**

**CT Protocol:**
• Axial images from occiput to T1
• Sagittal and coronal reconstructions
• ~98% sensitivity for fractures

**Plain films:** No longer first-line for screening

**If injury identified:**
• Image full thoracolumbar spine (occult injuries in 20%)
• Consider CTA for vertebral artery dissection

**MRI Indications:**
• Neurologic deficit with negative CT
• Persistent symptoms/neck pain with negative CT
• Ligamentous injury suspected
• SCI evaluation — ideally within 72 hours [5][6]`,options:[{label:"CT negative — no symptoms",description:"Clear and remove collar",next:"cspine-cleared"},{label:"CT negative — persistent pain",description:"Consider MRI",next:"cspine-persistent-pain"},{label:"CT shows upper C-spine injury",description:"C0-C2 injuries",next:"cspine-upper-overview"},{label:"CT shows subaxial injury",description:"C3-C7 injuries",next:"cspine-subaxial"},{label:"CT negative — neurologic deficit",description:"Get MRI urgently",next:"cspine-sci-syndromes",urgency:"critical"}],citation:[5,6],summary:"CT c-spine is primary modality — if injury found, image full thoracolumbar spine"},{id:"cspine-persistent-pain",type:"info",module:3,title:"Persistent Pain — Negative CT",body:`**CT Negative with Persistent Pain**

**Options:**

1. **Continue collar + repeat exam**
   - Reassess in 24-48 hours
   - If resolves → clear

2. **MRI within 72 hours**
   - Most sensitive for ligamentous injury
   - Shows abnormalities in ~25% with negative CT
   - More useful after initial inflammation

3. **Flexion-extension films**
   - Only if cooperative and no neurologic symptoms
   - Can identify dynamic instability

**EAST Recommendation:**
In low-risk patients with isolated neck pain and negative CT, clinical clearance is reasonable with close follow-up [6]`,citation:[6],next:void 0,summary:"Negative CT with persistent pain — MRI within 72h shows abnormalities in 25%"},{id:"cspine-obtunded",type:"info",module:3,title:"Obtunded Patient — Clearance",body:`**C-Spine Clearance in Obtunded Patient**

**EAST 2022 Guidelines:**

✅ **High-quality negative CT alone is sufficient for collar removal**

**Rationale:**
• CT has very high NPV for unstable injuries
• MRI adds mostly low-significance findings
• Transport risks for MRI often outweigh benefits
• **Collar complications increase 66% per day**

**When to consider MRI:**
• Focal neurologic deficit present
• Concerning mechanism with high suspicion
• Unable to obtain adequate CT

**Protocol:**
1. High-quality CT C-spine with reconstructions
2. No focal neurologic deficit on exam
3. → Remove collar [6]`,citation:[6],next:"cspine-imaging",summary:"EAST 2022: high-quality negative CT alone sufficient for collar removal in obtunded patients",skippable:!0,safetyLevel:"warning"},{id:"cspine-upper-overview",type:"question",module:4,title:"Upper C-Spine Injuries (C0-C2)",body:`**Upper Cervical Spine Injuries**

50% of all cervical fractures occur at C1-C2.

**Injury Patterns:**

| Injury | Key Feature |
|--------|-------------|
| **Atlanto-Occipital Dislocation** | Often fatal |
| **Jefferson Fracture (C1)** | Burst fracture of atlas |
| **Odontoid Fracture (C2)** | Most common in elderly |
| **Hangman's Fracture (C2)** | Pars interarticularis |

⚠️ **50% of C1 fractures have associated C2 injuries** — always look for both [7]`,options:[{label:"Odontoid (dens) fracture",description:"C2 — most common type",next:"cspine-odontoid"},{label:"Jefferson fracture",description:"C1 burst fracture",next:"cspine-jefferson"},{label:"Hangman's fracture",description:"C2 pars fracture",next:"cspine-hangman"},{label:"Atlanto-occipital dislocation",description:"Often fatal",next:"cspine-aod"}],citation:[7],summary:"50% of cervical fractures at C1-C2 — always check both levels when one is injured"},{id:"cspine-odontoid",type:"info",module:4,title:"Odontoid (Dens) Fracture",body:`**Anderson-D'Alonzo Classification:**

| Type | Description | Treatment |
|------|-------------|----------|
| **I** | Tip avulsion (above transverse ligament) | Rigid collar — usually stable |
| **II** | Base of dens (most common) | See below — highest nonunion |
| **IIA** | Comminuted base | Usually surgical |
| **III** | Extends into C2 body | Usually collar — stable |

**Type II Management:**
• Non-displaced: Collar or halo
• **Surgical if:**
  - Displacement >5mm
  - Angulation >10°
  - Gap >2mm

**Elderly Pearl:**
\uD83D\uDD34 Odontoid fractures are the **most common C-spine fracture in patients >65**
• Type II: 22% mortality at 2 years in elderly
• Lower threshold for surgical fixation [8]`,citation:[8],calculatorLinks:[{id:"cspine-odontoid-class",label:"Odontoid Classification"}],next:"cspine-disposition",summary:"Most common c-spine fracture in elderly — Type II has 22% 2-year mortality in elderly"},{id:"cspine-jefferson",type:"info",module:4,title:"Jefferson Fracture (C1)",body:`**Jefferson Fracture — C1 Burst**

Axial loading injury causing burst of the atlas ring.

**Gehweiler Classification:**

| Type | Description |
|------|-------------|
| 1 | Anterior arch fracture |
| 2 | Posterior arch fracture |
| 3 | Both arches (classic Jefferson) |
| 4 | Lateral mass fracture |
| 5 | Transverse process fracture |

**Stability Assessment:**
• **Stable:** Lateral mass displacement <7mm, transverse ligament intact
• **Unstable:** Lateral mass displacement ≥7mm OR transverse ligament disruption

**Treatment:**
• Stable → Rigid collar 8-12 weeks
• Unstable → Halo or surgical fixation

⚠️ **50% have associated C2 fractures** — always check odontoid [7][9]`,citation:[7,9],next:"cspine-disposition",summary:"C1 burst: lateral mass displacement ≥7mm = unstable — 50% have associated C2 fractures",skippable:!0},{id:"cspine-hangman",type:"info",module:4,title:"Hangman's Fracture",body:`**Hangman's Fracture — C2 Pars Interarticularis**

**Levine-Edwards Classification:**

| Type | Description | Treatment |
|------|-------------|----------|
| **I** | <3mm subluxation, intact disc | Rigid collar 6-12 weeks |
| **II** | >4mm subluxation, >11° angulation, disc disruption | Traction reduction, halo vs surgery |
| **IIa** | Minimal translation, significant angulation, FLEXION | ⚠️ **NO TRACTION** — halo |
| **III** | Bilateral facet dislocation with C2-C3 | Surgical fixation |

\uD83D\uDD34 **Type IIa Critical Point:**
**DO NOT apply traction** — this is a flexion injury
Traction will worsen displacement
Treat with halo immobilization

**Prognosis:**
Type I/II = 90% fusion rate with conservative treatment [10]`,citation:[10],calculatorLinks:[{id:"cspine-hangman-class",label:"Levine-Edwards Class"}],next:"cspine-disposition",summary:"Type IIa: DO NOT apply traction — flexion injury worsened by distraction",safetyLevel:"critical"},{id:"cspine-aod",type:"info",module:4,title:"Atlanto-Occipital Dislocation",body:`**Atlanto-Occipital Dislocation (AOD)**

**Often fatal** — survivors have severe neurologic injury.

**Diagnosis:**
• Powers ratio (CT)
• Basion-dental interval
• Harris lines

**Immediate Management:**
1. Rigid immobilization
2. Avoid neck manipulation
3. **EMERGENCY spine surgery consultation**

**Treatment:**
Surgical occipitocervical fusion required

**Prognosis:**
Very poor — most fatal at scene. Survivors usually have significant permanent deficit [7]`,citation:[7],next:"cspine-disposition",summary:"Atlanto-occipital dislocation — often fatal, emergency surgical fusion if survived",safetyLevel:"critical"},{id:"cspine-subaxial",type:"info",module:5,title:"Subaxial Injuries (C3-C7)",body:`**SLIC Score — Subaxial Injury Classification**

**Morphology:**
| Finding | Points |
|---------|--------|
| No abnormality | 0 |
| Compression | 1 |
| Burst | 2 |
| Distraction | 3 |
| Rotation/Translation | 4 |

**Disco-Ligamentous Complex (DLC):**
| Status | Points |
|--------|--------|
| Intact | 0 |
| Indeterminate | 1 |
| Disrupted | 2 |

**Neurologic Status:**
| Finding | Points |
|---------|--------|
| Intact | 0 |
| Root injury | 1 |
| Complete cord injury | 2 |
| Incomplete cord injury | 3 |
| +Continuous cord compression | +1 |

**Treatment Decision:**
| Score | Recommendation |
|-------|---------------|
| 1-3 | Conservative (collar) |
| 4 | Surgeon discretion |
| **≥5** | **Surgical stabilization** | [11]`,citation:[11],calculatorLinks:[{id:"cspine-slic",label:"SLIC Calculator"}],next:"cspine-disposition",summary:"SLIC score ≥5 = surgical stabilization — assess morphology, ligaments, neuro status",skippable:!0},{id:"cspine-sci-syndromes",type:"question",module:6,title:"Spinal Cord Injury Syndromes",body:`**Identify the SCI Pattern:**

Exam findings determine syndrome and prognosis.

**Key Findings:**
• Motor weakness distribution
• Sensory level and pattern
• Rectal tone, priapism
• Complete vs incomplete [12][13]`,options:[{label:"Complete loss below level",description:"Complete cord transection",next:"cspine-complete-sci"},{label:"UE weakness > LE weakness",description:"Central cord syndrome",next:"cspine-central-cord"},{label:"Motor loss + pain/temp loss",description:"Anterior cord syndrome",next:"cspine-anterior-cord"},{label:"Ipsilateral motor + contralateral sensory",description:"Brown-Séquard syndrome",next:"cspine-brown-sequard"},{label:"Proprioception/vibration loss only",description:"Posterior cord syndrome",next:"cspine-posterior-cord"}],citation:[12,13],summary:"Identify SCI pattern by motor/sensory distribution — determines prognosis and management"},{id:"cspine-complete-sci",type:"info",module:6,title:"Complete Spinal Cord Injury",body:`**Complete Cord Transection**

**Findings:**
• Total loss of motor function below level
• Total loss of sensory function below level
• Absent rectal tone
• Flaccid paralysis initially (spinal shock)

**Spinal Shock:**
• Lasts hours to weeks
• Areflexia below lesion
• Resolution: Return of bulbocavernosus reflex
• After shock resolves → spasticity develops

**Prognosis:**
• Poor for functional recovery
• <5% regain meaningful motor function
• Focus on rehabilitation and complication prevention [12][13]`,citation:[12,13],next:"cspine-sci-resuscitation",summary:"Complete cord: total loss below level — <5% regain meaningful motor, focus on rehab"},{id:"cspine-central-cord",type:"info",module:6,title:"Central Cord Syndrome",body:`**Central Cord Syndrome — Most Common Incomplete SCI**

**Classic Presentation:**
• **Upper extremity weakness > lower extremity**
• Cape distribution sensory loss
• Bladder dysfunction (retention > incontinence)
• Variable motor/sensory patterns

**Mechanism:**
Hyperextension in elderly with pre-existing cervical stenosis or spondylosis

**Pathophysiology:**
Central cord (arm fibers) more affected than lateral (leg fibers)

**Prognosis:**
✅ **Most favorable of incomplete injuries**
• Recovery sequence: Legs → Proximal arms → Hands → Bladder
• Younger patients have better outcomes
• 75% regain some ambulatory function

**Treatment:**
• Early surgery (≤24 hours) may improve outcomes
• Conservative if no compression/instability [12][13][14]`,citation:[12,13,14],next:"cspine-sci-resuscitation",summary:"Central cord: UE weakness > LE — BEST incomplete prognosis, 75% regain ambulation"},{id:"cspine-anterior-cord",type:"info",module:6,title:"Anterior Cord Syndrome",body:`**Anterior Cord Syndrome — Worst Prognosis of Incomplete**

**Findings:**
• **Motor paralysis** (corticospinal tracts)
• **Loss of pain and temperature** (spinothalamic tracts)
• **Preserved proprioception and vibration** (dorsal columns intact)

**Causes:**
• Anterior spinal artery occlusion
• Burst fracture with anterior cord compression
• Aortic surgery complication
• Disc herniation

**Prognosis:**
❌ **Worst of incomplete injuries**
• Only 10-20% recover functional motor
• Even with good sensory recovery, motor often poor [12][13]`,citation:[12,13],next:"cspine-sci-resuscitation",summary:"Anterior cord: motor + pain/temp loss, preserved proprioception — WORST incomplete prognosis",skippable:!0},{id:"cspine-brown-sequard",type:"info",module:6,title:"Brown-Séquard Syndrome",body:`**Brown-Séquard Syndrome — Best Prognosis**

Cord hemisection.

**Findings:**

**Ipsilateral (same side as lesion):**
• Motor paralysis
• Loss of proprioception and vibration

**Contralateral (opposite side):**
• Loss of pain and temperature (1-2 levels below injury)

**Causes:**
• Penetrating trauma (knife, bullet)
• Lateral mass fracture with cord compression
• Tumor, epidural hematoma

**Prognosis:**
✅ **Best prognosis of all incomplete injuries**
• 75-90% regain ambulatory function
• Recovery continues up to 2 years
• Most recover bladder/bowel function [12][13]`,citation:[12,13],next:"cspine-sci-resuscitation",summary:"Hemisection: ipsilateral motor, contralateral pain/temp — BEST overall prognosis, 75-90% ambulatory",skippable:!0},{id:"cspine-posterior-cord",type:"info",module:6,title:"Posterior Cord Syndrome",body:`**Posterior Cord Syndrome — Rare**

**Findings:**
• **Loss of proprioception and vibration** (dorsal columns)
• Motor preserved
• Pain and temperature preserved
• Sensory ataxia

**Causes:**
• Posterior spinal artery infarct
• Tabes dorsalis (syphilis)
• B12 deficiency (subacute combined degeneration)
• Multiple sclerosis

**Clinical:**
• Patients can't sense position in space
• Romberg positive
• Wide-based gait

Rare as pure syndrome from trauma [12]`,citation:[12],next:"cspine-sci-resuscitation",summary:"Rare: proprioception/vibration loss only — sensory ataxia, Romberg positive"},{id:"cspine-sci-resuscitation",type:"info",module:7,title:"SCI Resuscitation",body:`**Spinal Cord Injury Resuscitation**

**Blood Pressure Targets:**

| Parameter | Target | Duration |
|-----------|--------|----------|
| **MAP lower limit** | **at least 75-80 mmHg** | 3-7 days |
| MAP upper limit | do not actively augment above 90-95 mmHg | 3-7 days |

**Evidence:** 2024 AO Spine/Praxis CPG *suggests* 75-95 mmHg for 3-7 days — a deliberately WIDER window than the 2013 AANS/CNS 85-90 mmHg figure, which was Level III and practically unmaintainable. Evidence is observational only; both MAP <75 and MAP >95 associate with worse outcomes. Treat a MAP of 82 as on target, not a failure. Evidence was insufficient for any SCPP target. See MAP Goals for the full 2013-vs-2024 comparison [20].

**Vasopressor:**
⚠️ **Norepinephrine is the consensus choice** (α + β activity) — but NO study in the 2024 guideline evaluated norepinephrine for safety or effectiveness in SCI. This is expert practice, not guideline-supported evidence.

**Neurogenic Shock:**
• Hypotension + bradycardia (distinguish from hypovolemic)
• Initial: IV fluids (often sufficient)
• ❌ **Avoid phenylephrine alone** (pure α1 → reflex bradycardia worsens)
• For bradycardia: Atropine or glycopyrrolate

**Airway:**
• C2-C4 injuries: High risk for respiratory failure
• Monitor for delayed deterioration (edema peaks days 3-6)
• Consider early tracheostomy [1][15]`,citation:[1,15,20],calculatorLinks:[{id:"sci-map-goals",label:"MAP Goals",kind:"info"}],next:"cspine-steroids",summary:"MAP 75-95 mmHg for 3-7 days (2024) — NE by consensus, AVOID phenylephrine alone",safetyLevel:"warning"},{id:"cspine-steroids",type:"info",module:7,title:"Steroids in SCI — NOT Recommended",body:`**Methylprednisolone in Acute SCI**

\uD83D\uDD34 **NOT RECOMMENDED — STRONGLY DISCOURAGED**

**Evidence:**
• No Level I/II evidence of benefit
• NASCIS trials heavily criticized
• No FDA approval for this indication

**AANS/CNS Guidelines:**
> "Administration of methylprednisolone for the treatment of acute spinal cord injury is not recommended."

**Risks:**
• Increased infection
• Wound complications
• GI bleeding
• Possible increased mortality

**Bottom Line:**
Do not give steroids for acute traumatic SCI. If asked by consulting service, cite AANS/CNS guidelines. [1][16]`,citation:[1,16],next:"cspine-sci-surgery",summary:"Methylprednisolone STRONGLY DISCOURAGED for acute SCI — no benefit, increased complications",skippable:!0,safetyLevel:"critical"},{id:"cspine-sci-surgery",type:"info",module:7,title:"Surgical Timing",body:`**Surgical Decompression Timing**

**Early Surgery (<24 hours):**
• Associated with improved neurologic outcomes
• Especially for incomplete injuries
• STASCIS trial: 2-grade improvement more likely

**Indications for Urgent Surgery:**
• Progressive neurologic deterioration
• Unstable fractures
• Persistent cord compression
• Incomplete injury with compression

**Consult Neurosurgery/Spine Immediately:**
• Any spinal cord injury
• Unstable fractures
• Uncertain stability

**DVT Prophylaxis:**
• Initiate within 72 hours (24h post-op if surgery)
• Chemical + mechanical
• 15% VTE rate despite prophylaxis
• Prophylactic IVC filters NOT recommended [1][17]`,citation:[1,17],next:"cspine-disposition",summary:"Early decompression <24h improves outcomes — DVT prophylaxis within 72h mandatory"},{id:"cspine-pediatric",type:"info",module:8,title:"Pediatric C-Spine Assessment",body:`**PECARN 2024 — Pediatric C-Spine Rule**

**High Risk (warrant CT):**
• GCS 3-8 or AVPU = U
• Abnormal airway/breathing/circulation
• Focal neurologic deficit
→ CSI rate: 12.1%

**Intermediate Risk (warrant X-ray):**
• Altered mental status (GCS 9-14)
• Self-reported neck pain
• Substantial torso or head injury
• Posterior midline tenderness
→ CSI rate: 2.8%

**Low Risk (clinical clearance):**
• None of above
→ CSI rate: 0.2% (NPV 99.9%)

**SCIWORA:**
(Spinal Cord Injury Without Radiographic Abnormality)
• More common in children <8 years
• CT and X-ray normal; MRI may show cord abnormality
• **52% have delayed onset up to 4 days**
• MRI-negative: 100% complete recovery
• Treatment: Collar immobilization [18][19]`,citation:[18,19],calculatorLinks:[{id:"cspine-pecarn",label:"PECARN C-Spine"}],next:"cspine-start",summary:"PECARN 2024: GCS 3-8 = CT, altered mental status = x-ray, none = clinical clearance",safetyLevel:"warning"},{id:"cspine-disposition",type:"question",module:8,title:"Disposition",body:`**Disposition Planning**

**Consult Spine Surgery For:**
• Any unstable injury
• Neurologic deficit
• Progressive symptoms
• Uncertain stability
• Type II odontoid
• Hangman's Type IIa/III
• SLIC ≥5

**Admit to ICU:**
• Spinal cord injury (MAP monitoring)
• High cervical injury (C2-C4)
• Neurogenic shock
• Need for mechanical ventilation [1]`,options:[{label:"ICU admission needed",description:"SCI, high cervical, shock",next:"cspine-icu-checklist",urgency:"critical"},{label:"Floor admission — stable",description:"Stable fracture, observation",next:"cspine-floor-checklist"},{label:"Discharge with collar",description:"Stable, outpatient follow-up",next:"cspine-discharge"}],citation:[1],summary:"SCI/high cervical: ICU for MAP monitoring; stable fracture: floor; cleared: discharge with collar"},{id:"cspine-icu-checklist",type:"info",module:8,title:"ICU Admission Checklist",body:`**ICU Admission for C-Spine/SCI**

**Orders:**
□ Continuous arterial line monitoring
□ MAP goal 75-95 mmHg
□ Norepinephrine infusion PRN
□ Foley catheter (neurogenic bladder)
□ NG tube if high cervical (ileus common)
□ DVT prophylaxis within 72 hours
□ Respiratory monitoring (PFTs if C2-C4)
□ Q1h neuro checks

**Consults:**
□ Neurosurgery or Orthopedic Spine
□ PM&R for rehab planning
□ Respiratory therapy

**Avoid:**
❌ Phenylephrine alone (worsens bradycardia)
❌ Steroids
❌ Excessive fluids (pulmonary edema)`,citation:[1],next:void 0,summary:"Arterial line, MAP 75-95, NE infusion, Foley, NG tube, DVT prophylaxis, q1h neuro checks"},{id:"cspine-floor-checklist",type:"info",module:8,title:"Floor Admission Checklist",body:`**Floor Admission for Stable C-Spine Injury**

**Orders:**
□ Hard cervical collar at all times
□ Log-roll precautions for repositioning
□ Neuro checks Q4h
□ DVT prophylaxis
□ Pain management
□ Stool softener (avoid straining)

**Consults:**
□ Spine surgery for operative planning
□ PT/OT evaluation

**Education:**
□ Do not remove collar
□ Report any new weakness, numbness, or changes`,citation:[1],next:void 0,summary:"Hard collar at all times, log-roll, neuro checks q4h, DVT prophylaxis, pain management"},{id:"cspine-discharge",type:"info",module:8,title:"Discharge with Collar",body:`**Discharge Instructions — Stable C-Spine Fracture**

**Collar:**
• Wear rigid collar at ALL times except brief showers
• Keep collar on while sleeping
• Follow-up in 1-2 weeks with spine surgery

**Activity:**
• No heavy lifting (>10 lbs)
• No contact sports
• Limit neck rotation
• May work if sedentary job

**Return IMMEDIATELY if:**
• New numbness or tingling
• New weakness in arms or legs
• Loss of bladder/bowel control
• Worsening pain despite medication
• Difficulty breathing

**Follow-up:**
□ Spine surgery: 1-2 weeks
□ Repeat imaging as directed
□ Primary care for wound check if applicable`,citation:[1],next:void 0,summary:"Rigid collar at ALL times, no heavy lifting, return for new numbness/weakness/incontinence"}],c=["Initial Assessment","Decision Rules","Imaging","Upper C-Spine","Subaxial Injuries","SCI Syndromes","SCI Management","Disposition"],d=[{num:1,text:"Farkas J. Traumatic Spinal Cord Injury. IBCC/EMCrit. https://emcrit.org/ibcc/sci/. 2025."},{num:2,text:"American College of Surgeons. ATLS Advanced Trauma Life Support. 10th ed. 2018."},{num:3,text:"Stiell IG, et al. The Canadian C-Spine Rule for Radiography in Alert and Stable Trauma Patients. JAMA. 2001;286(15):1841-8."},{num:4,text:"Hoffman JR, et al. Validity of a Set of Clinical Criteria to Rule Out Injury to the Cervical Spine (NEXUS). NEJM. 2000;343(2):94-9."},{num:5,text:"Stiell IG, et al. The Canadian C-Spine Rule versus the NEXUS Low-Risk Criteria in Patients with Trauma. NEJM. 2003;349(26):2510-8."},{num:6,text:"EAST Practice Management Guidelines. Cervical Spine Collar Clearance in the Obtunded Patient. 2022."},{num:7,text:"WikEM. Cervical Spine Injuries. https://wikem.org/wiki/Cervical_spine_injuries. 2024."},{num:8,text:"Schroeder GD, et al. Odontoid Fractures. StatPearls. 2024."},{num:9,text:"Kakarla UK, et al. Atlas Fractures. StatPearls. 2024."},{num:10,text:"Mulligan RP, et al. Hangman's Fractures. StatPearls. 2024."},{num:11,text:"Vaccaro AR, et al. The Subaxial Cervical Spine Injury Classification System (SLIC). Spine. 2007;32(21):2365-74."},{num:12,text:"Kirshblum SC, et al. Spinal Cord Injury Syndromes. StatPearls. 2024."},{num:13,text:"WikEM. Spinal Cord Injury. https://wikem.org/wiki/Spinal_cord_injury. 2024."},{num:14,text:"Harrop JS, et al. Central Cord Syndrome. StatPearls. 2024."},{num:15,text:"Ryken TC, et al. Blood Pressure Management After Acute Spinal Cord Injury. Neurosurgery. 2013;72 Suppl 2:228-36."},{num:16,text:"Hurlbert RJ, et al. Pharmacological Therapy for Acute Spinal Cord Injury. Neurosurgery. 2013;72 Suppl 2:93-105."},{num:17,text:"Fehlings MG, et al. Early versus Delayed Decompression for Traumatic Cervical SCI. PLOS ONE. 2012;7(2):e32037."},{num:18,text:"Leonard JC, et al. PECARN Cervical Spine Injury Prediction Rule. Lancet Child Adolesc Health. 2024."},{num:19,text:"Pang D. Spinal Cord Injury Without Radiographic Abnormality (SCIWORA). Childs Nerv Syst. 2004;20(11-12):765-86."},{num:20,text:"Kwon BK, Tetreault LA, Martin AR, et al. A Clinical Practice Guideline for the Management of Patients With Acute Spinal Cord Injury: Recommendations on Hemodynamic Management. Global Spine J. 2024;14(3_suppl):187S-211S. PMID 38526923."}];export{b as CERVICAL_SPINE_NODES,c as CERVICAL_SPINE_MODULE_LABELS,a as CERVICAL_SPINE_CRITICAL_ACTIONS,d as CERVICAL_SPINE_CITATIONS};
