import"./shared-qab3xfew.js";var a=[{text:"CT BEFORE LP if: age >60, immunocompromised, CNS disease, seizure, altered mental status, focal deficits, or papilledema",nodeId:"lp-ct-criteria"},{text:"Coag thresholds: PLT >40,000 (safe), INR <1.5 — spinal hematoma is RARE even with mild coagulopathy",nodeId:"lp-coag-check"},{text:"Use ATRAUMATIC (pencil-point) needles — PDPH 4% vs 15-30% with cutting needles",nodeId:"lp-needle-selection"},{text:"Opening pressure MUST be measured in LATERAL DECUBITUS with legs extended — sitting position is INACCURATE",nodeId:"lp-op-technique"},{text:"Paramedian approach has 30-40% higher first-attempt success than midline; consider for elderly, degenerative spine or failed midline",nodeId:"lp-paramedian-start"},{text:"Xanthochromia with BILIRUBIN = definitive SAH (requires >9-10h to develop) — RBC clearing alone is UNRELIABLE",nodeId:"lp-traumatic-vs-sah"},{text:"PDPH treatment: Conservative first → Epidural blood patch (15-20 mL) is definitive (75-95% effective)",nodeId:"lp-pdph-management"},{text:"DO NOT delay antibiotics for CT or LP in suspected bacterial meningitis — give empiric abx FIRST",nodeId:"lp-ct-criteria"}],b=[{id:"lp-start",type:"info",module:1,title:"Lumbar Puncture — Indications",body:`[LP Quick Procedure Guide](#/info/lp-midline-steps) | [LP Do NOT — Contraindications](#/info/lp-stop)

Lumbar puncture is a bedside procedure to obtain cerebrospinal fluid (CSF) for diagnosis or to measure/reduce intracranial pressure.

**DIAGNOSTIC Indications:**
• **Infectious:** Bacterial/viral/TB/fungal meningitis, encephalitis, neurosyphilis
• **Vascular:** SAH (CT-negative but high clinical suspicion)
• **Inflammatory:** MS (oligoclonal bands), GBS (albuminocytologic dissociation), autoimmune encephalitis
• **Neoplastic:** Leptomeningeal carcinomatosis, CNS lymphoma
• **Other:** Idiopathic intracranial hypertension (IIH), normal pressure hydrocephalus (NPH)

**THERAPEUTIC Indications:**
• **IIH:** High-volume tap (30-50 mL) for immediate symptom relief
• **NPH:** "Tap test" — remove 40-50 mL, assess gait/cognition improvement
• **Intrathecal medications:** Chemotherapy, antibiotics, baclofen

**Conus medullaris ends at L1** — LP performed at **L3-L4 or L4-L5** interspace to avoid cord injury. [1][2]`,citation:[1,2],images:[{src:"images/lumbar-puncture/lp-midline-anatomy.png",alt:"Lumbar puncture in the lateral recumbent and sitting positions, with an inset of the needle between the spinous processes",caption:"Lumbar puncture in the lateral recumbent and sitting positions; the inset shows the needle passing between the spinous processes. (BruceBlaus / Blausen Medical, CC BY 3.0, Wikimedia Commons)"}],calculatorLinks:[{id:"lp-lab-interpreter",label:"CSF Lab Interpreter"},{id:"lp-ct-criteria-calc",label:"CT Before LP Criteria"}],next:"lp-indication-type",summary:"LP indications: suspected meningitis, SAH workup, IIH diagnosis — do NOT delay abx for LP",safetyLevel:"critical"},{id:"lp-indication-type",type:"question",module:1,title:"LP Indication",body:`What is the primary indication for LP?

This determines urgency and whether imaging is needed first.`,options:[{label:"Suspected meningitis/encephalitis",description:"Fever, headache, neck stiffness, altered mental status",next:"lp-meningitis-urgency",urgency:"urgent"},{label:"CT-negative SAH workup",description:"Thunderclap headache, CT head negative, LP for xanthochromia",next:"lp-sah-workup"},{label:"Pseudotumor / IIH",description:"Headache, papilledema, suspected elevated ICP",next:"lp-iih-indication"},{label:"Other diagnostic",description:"MS, GBS, NPH tap test, neoplastic workup",next:"lp-ct-criteria"}],summary:"Determine LP indication to guide urgency, CT need, and CSF testing priorities"},{id:"lp-meningitis-urgency",type:"info",module:1,title:"Meningitis — Time-Critical Management",body:`**BACTERIAL MENINGITIS IS A TIME-CRITICAL EMERGENCY**

⚠️ **DO NOT delay antibiotics for CT or LP**

**Order of operations:**
1. Blood cultures × 2
2. **Empiric antibiotics IMMEDIATELY** (within 60 minutes of presentation)
3. CT head (if indicated — see criteria)
4. LP (when safe)
5. Adjust antibiotics based on CSF results

**Empiric Antibiotics (adults):**
• [Ceftriaxone](#/drug/ceftriaxone/meningitis) 2g IV q12h
• PLUS [Vancomycin](#/drug/vancomycin/meningitic adult) 15-20 mg/kg IV q8-12h
• PLUS [Dexamethasone](#/drug/dexamethasone/meningitis) 0.15 mg/kg IV q6h × 4 days (give 15-20 min BEFORE or with first antibiotic dose)

**Add [Ampicillin](#/drug/ampicillin/meningitis) 2g IV q4h if:**
• Age >50 years
• Immunocompromised
• Alcoholism
(covers Listeria monocytogenes)

**Door-to-antibiotic <60 minutes** reduces mortality. [3][4]`,citation:[3,4],treatment:{firstLine:{drug:"Ceftriaxone + Vancomycin + Dexamethasone",dose:"Ceftriaxone 2g, Vancomycin 15-20 mg/kg, Dexa 0.15 mg/kg",route:"IV",frequency:"Ceftriaxone q12h, Vanc q8-12h, Dexa q6h",duration:"Until CSF results available; adjust based on culture",notes:"Give dexamethasone 15-20 min BEFORE or WITH first antibiotic dose. Add Ampicillin if age >50, immunocompromised, or alcoholism.",confidence:"critical"},monitoring:"Blood cultures, CSF cultures, glucose. Adjust abx based on Gram stain and sensitivities."},next:"lp-ct-criteria",summary:"Suspected meningitis: give antibiotics FIRST, then CT if needed, then LP — never delay abx for LP",safetyLevel:"critical"},{id:"lp-sah-workup",type:"info",module:1,title:"SAH Workup — CT-Negative",body:`**LP for SAH when CT head is NEGATIVE but clinical suspicion remains high**

**When is LP indicated?**
• Thunderclap headache (peak intensity <1 minute)
• "Worst headache of life"
• CT head negative or non-diagnostic
• Timing: LP most useful **>12 hours** after headache onset (allows xanthochromia to develop)

**CT Sensitivity for SAH:**
| Time from headache | CT sensitivity |
|-------------------|----------------|
| <6 hours | 98-100% |
| 6-12 hours | 95-98% |
| 12-24 hours | 93% |
| 2-5 days | 75-85% |
| >5 days | <50% |

**Modern approach (per AHA):**
• High-resolution CT + experienced neuroradiologist within 6 hours = near 100% sensitive
• Some centers skip LP if CT negative <6 hours
• Clinical judgment required — if ANY doubt, do the LP

**LP Timing for Xanthochromia:**
• **Bilirubin (definitive SAH):** Requires >9-10 hours post-hemorrhage
• **Oxyhemoglobin:** Detectable at 2-4 hours but can occur with traumatic tap
• **Ideal LP timing:** 12+ hours after headache onset [5][6]`,citation:[5,6],next:"lp-ct-criteria",summary:"SAH workup: LP only if CT negative and <6h from onset (CTA may replace LP in modern practice)"},{id:"lp-iih-indication",type:"info",module:1,title:"IIH / Pseudotumor Cerebri",body:`**Idiopathic Intracranial Hypertension (IIH)**

LP is both DIAGNOSTIC and THERAPEUTIC in IIH.

**Diagnostic Criteria (Modified Dandy):**
1. Signs/symptoms of elevated ICP (headache, papilledema, pulsatile tinnitus, visual obscurations)
2. No localizing neurological signs (except VI nerve palsy)
3. Normal neuroimaging (MRI preferred; venous imaging to exclude CVST)
4. **Opening pressure ≥25 cm H₂O** (adults), ≥28 cm H₂O (children)
5. Normal CSF composition

**Therapeutic LP in IIH:**
• High-volume tap: Remove **30-50 mL CSF**
• Target closing pressure: 10-15 cm H₂O
• Provides IMMEDIATE symptom relief (headache, vision)
• Temporary measure — recurs without medical management (acetazolamide) or shunting

**MUST exclude mass lesion before LP in suspected IIH**

Proceed to pre-procedure assessment. [7]`,citation:[7],next:"lp-ct-criteria",summary:"IIH: measure opening pressure in lateral decubitus — elevated if >25 cmH2O in adults",skippable:!0},{id:"lp-ct-criteria",type:"info",module:2,title:"CT Head BEFORE LP — Who Needs It?",body:`**IDSA/ACEP Criteria — CT indicated if ANY of the following:** [3][8]

| Criterion | Rationale |
|-----------|----------|
| **Age >60 years** | Higher risk of mass lesion |
| **Immunocompromised** | HIV, transplant, immunosuppressive Rx, malignancy |
| **History of CNS disease** | Prior stroke, mass, focal infection, shunt |
| **New-onset seizure** | Within past week |
| **Altered mental status** | GCS <15 |
| **Focal neurological deficit** | New focal findings on exam |
| **Papilledema** | On fundoscopic exam |

**If NONE of these criteria are present:**
• LP can proceed WITHOUT CT (97% negative predictive value)
• Do NOT delay antibiotics while awaiting imaging

**Important caveats:**
• A **normal CT does NOT guarantee safety** — clinical judgment essential
• CT sensitivity for mass/shift is excellent, but some pathology can be missed
• If clinical concern for elevated ICP despite normal CT, proceed with extreme caution

**DO NOT delay antibiotics for CT in suspected bacterial meningitis** [3][8]`,citation:[3,8],calculatorLinks:[{id:"lp-ct-criteria-calc",label:"CT Before LP Calculator"}],next:"lp-ct-decision",summary:"CT before LP if: immunocompromised, CNS disease, new seizure, papilledema, focal deficit, GCS <15",safetyLevel:"warning"},{id:"lp-ct-decision",type:"question",module:2,title:"CT Before LP?",body:`Does the patient meet ANY criteria requiring CT head before LP?

**CT indicated if:**
• Age >60
• Immunocompromised
• History of CNS disease
• New seizure (past week)
• Altered mental status (GCS <15)
• Focal neurological deficit
• Papilledema`,options:[{label:"CT indicated",description:"One or more criteria present — obtain CT first",next:"lp-ct-obtain"},{label:"CT NOT required",description:"No criteria present — safe to proceed with LP",next:"lp-coag-check"},{label:"Unsure / borderline",description:"Clinical judgment favors imaging",next:"lp-ct-obtain"}],summary:"No CT criteria met: proceed directly to LP — do not delay for unnecessary imaging"},{id:"lp-ct-obtain",type:"info",module:2,title:"CT Head — Proceed with Imaging",body:`**Order CT Head WITHOUT Contrast**

**Look for:**
• Mass lesion with midline shift
• Obstructive hydrocephalus
• Loss of basal cisterns
• Posterior fossa mass
• Cerebral edema
• SAH (if indicated)

**Absolute contraindications to LP on CT:**
• Significant midline shift (>5mm)
• Loss of suprachiasmatic or quadrigeminal cisterns
• Posterior fossa mass
• Obstructive hydrocephalus

**If CT shows any of the above:**
• **DO NOT perform LP** — risk of herniation
• Neurosurgery consult
• Empiric treatment based on clinical syndrome

**If CT is NORMAL or shows only diffuse edema:**
• LP can proceed with caution
• Clinical judgment still required
• Consider smaller gauge needle, minimal CSF removal

⚠️ **Remember: CT should NOT delay empiric antibiotics in suspected bacterial meningitis** [3][8]`,citation:[3,8],next:"lp-coag-check",summary:"Give antibiotics BEFORE CT — CT is to rule out mass effect/herniation risk, not to diagnose meningitis",safetyLevel:"critical"},{id:"lp-coag-check",type:"info",module:2,title:"Coagulation Assessment",body:`**Coagulation Thresholds for LP** [9][10]

| Parameter | Traditional | Evidence-Based |
|-----------|------------|----------------|
| **Platelets** | >50,000/mm³ | **>40,000 safe**; >20,000 per 2025 AABB |
| **INR** | <1.5 | <1.4 per ASRA |
| **PTT** | <40 sec | <39 sec |

**Key evidence:**
• Study of 900 LPs: PLT <50,000 did NOT show higher adverse events
• Pediatric study (199 children, PLT ~20,000): NO epidural hematomas
• Spinal hematoma remains **extremely rare** even with mild-moderate coagulopathy

**Anticoagulant Management:**

| Agent | Wait Time |
|-------|----------|
| Warfarin | Hold 5 days; target INR <1.4 |
| Dabigatran | 72h (96-120h if CrCl <50) |
| Rivaroxaban/Apixaban | 72h |
| UFH | 4-6 hours; check aPTT |
| LMWH (therapeutic) | 24 hours |
| LMWH (prophylactic) | 12 hours |
| Aspirin alone | No delay required |
| Clopidogrel | Hold 5-7 days if possible |

**In suspected bacterial meningitis:** Risk-benefit may favor LP even with mild coagulopathy — discuss with attending. [9][10]`,citation:[9,10],next:"lp-coag-decision",summary:"Check INR and platelets — INR >1.5 or platelets <50K are relative contraindications"},{id:"lp-coag-decision",type:"question",module:2,title:"Coagulation Status",body:`Is the patient's coagulation acceptable for LP?

**Safe thresholds:**
• Platelets >40,000/mm³
• INR <1.5
• No active anticoagulation (or appropriately held)

**Consider reversal or delay if:**
• Platelets <40,000
• INR ≥1.5
• DOAC within 72 hours`,options:[{label:"Coagulation acceptable",description:"PLT >40k, INR <1.5, no active anticoagulation",next:"lp-consent-prep"},{label:"Mild coagulopathy",description:"PLT 20-40k or INR 1.5-2.0 — proceed with caution",next:"lp-coag-mild",urgency:"urgent"},{label:"Severe coagulopathy",description:"PLT <20k, INR >2.0, active anticoagulation",next:"lp-coag-severe",urgency:"critical"}],summary:"Determine if coagulopathy needs correction before LP vs proceeding with caution"},{id:"lp-coag-mild",type:"info",module:2,title:"Mild Coagulopathy — Proceed with Caution",body:`**PLT 20,000-40,000 or INR 1.5-2.0**

**Risk-benefit assessment:**
• Spinal hematoma is rare even in this range
• Suspected bacterial meningitis: benefit likely outweighs risk
• Elective LP: consider correction first

**Risk reduction strategies:**
• Use smallest gauge needle practical (22-25G)
• Single attempt if possible (avoid multiple passes)
• Atraumatic (pencil-point) needle preferred
• Avoid antiplatelet/anticoagulant post-procedure for 24h

**Platelet transfusion thresholds:**
• AABB 2025: PLT >20,000 may be sufficient for diagnostic LP
• Traditional: Transfuse to >50,000 if time allows
• In meningitis: Do NOT delay LP for platelet transfusion

**Post-procedure monitoring:**
• Monitor for back pain, leg weakness, urinary retention
• Low threshold for MRI spine if symptoms develop`,citation:[9,10],next:"lp-consent-prep",summary:"Mild coagulopathy (INR 1.5-2, plt 20-40k): proceed with smallest needle, apply pressure after",skippable:!0},{id:"lp-coag-severe",type:"info",module:2,title:"Severe Coagulopathy — High Risk",body:`**PLT <20,000, INR >2.0, or Active Anticoagulation**

**Options:**

1. **Correct coagulopathy first (if time allows):**
   • Platelet transfusion (target >50,000)
   • Vitamin K + PCC for warfarin (FFP slower)
   • Idarucizumab for dabigatran
   • 4F-PCC for Factor Xa inhibitors (andexanet alfa no longer marketed in the US)
   • Wait for DOAC clearance (72h+)

2. **Proceed despite risk (bacterial meningitis):**
   • Discuss with attending
   • Document risk-benefit discussion
   • Use smallest needle, single attempt
   • Close monitoring post-procedure

3. **Empiric treatment without LP:**
   • Treat based on clinical syndrome
   • Blood cultures often yield organism
   • LP when coagulation corrected

**⚠️ In suspected bacterial meningitis:**
• Mortality from untreated meningitis >> risk of spinal hematoma
• Err on the side of treatment
• Some experts proceed regardless of coagulation status [9][10]`,citation:[9,10],next:"lp-consent-prep",summary:"Severe coagulopathy: correct before LP — vit K + PCC for warfarin, platelets for thrombocytopenia, hold/reverse anticoagulants",safetyLevel:"warning"},{id:"lp-consent-prep",type:"info",module:2,title:"Consent & Preparation",body:`**Informed Consent — Discuss:**
• Indication for procedure
• Alternative options
• Risks: PDPH (10-30%), back pain (35%), bleeding, infection, nerve injury, herniation (rare)
• Benefits: Diagnosis and/or treatment

**Equipment Checklist:**
☐ LP tray (commercially prepared or assembled)
☐ Sterile gloves, drapes, prep solution
☐ **Spinal needle** (22-25G atraumatic preferred)
☐ Local anesthetic (1% lidocaine, 25G needle for infiltration)
☐ Manometer with 3-way stopcock (for opening pressure)
☐ Collection tubes (4 tubes, labeled 1-4)
☐ Sterile gauze, bandage
☐ Face mask (operator and assistant)

**Standard LP Collection:**
• Tube 1: Cell count and differential (1-2 mL)
• Tube 2: Protein, glucose (1-2 mL)
• Tube 3: Gram stain, culture, other (2-3 mL)
• Tube 4: Cell count (1-2 mL) — compare to tube 1 for traumatic tap
• Additional: Cryptococcal Ag, oligoclonal bands, cytology as indicated`,next:"lp-position-choice",summary:"Consent, position, and prepare equipment — atraumatic needle reduces post-LP headache by 50%"},{id:"lp-position-choice",type:"question",module:3,title:"Patient Positioning",body:`**Choose patient position based on clinical needs:**

**Lateral Decubitus:**
✓ REQUIRED for accurate opening pressure measurement
✓ Standard for most diagnostic LPs
✓ Patient lies on side, knees to chest, neck flexed

**Sitting Position:**
✓ Wider interspinous spaces — higher success rate
✓ Better for obese patients
✗ CANNOT accurately measure opening pressure
✗ Opening pressure falsely elevated in sitting

**Prone (Fluoroscopy):**
• Used for fluoroscopy-guided procedures
• Opening pressure 32% higher than lateral

Which position will you use?`,options:[{label:"Lateral decubitus",description:"Standard position — required for opening pressure",next:"lp-lateral-position"},{label:"Sitting",description:"For difficult landmarks, obesity — cannot measure OP accurately",next:"lp-sitting-position"}],summary:"Lateral decubitus for opening pressure measurement; sitting for easier access in obese patients"},{id:"lp-lateral-position",type:"info",module:3,title:"Lateral Decubitus Positioning",body:`**Lateral Decubitus Position — Setup:** [1][2]

1. Patient lies on side (traditionally left lateral)
2. **Spine parallel** to bed edge, perpendicular to floor
3. Knees drawn toward chest (fetal position)
4. Neck flexed (chin toward chest)
5. **Ensure spine is NOT rotated** — shoulders and hips stacked
6. Place pillow between knees for comfort
7. Assistant holds position steady

**For Opening Pressure Measurement:**
• Patient MUST be relaxed (no straining)
• **Legs extended** (not flexed to chest) — reduces intra-abdominal pressure
• Head in neutral position
• Bed completely flat
• Measure BEFORE withdrawing CSF

**Common errors:**
• Spine rotation (misaligns interspinous spaces)
• Over-flexion causing airway compromise
• Patient straining (falsely elevates OP)
• Head-up bed position (falsely elevates OP)`,citation:[1,2],next:"lp-needle-selection",summary:"Lateral decubitus: fetal position, line up shoulders and hips — back at edge of bed, perpendicular",skippable:!0},{id:"lp-sitting-position",type:"info",module:3,title:"Sitting Position",body:`**Sitting Position — Setup:** [1][2]

1. Patient sits on bed edge, feet supported on stool
2. Leans forward over bedside table with pillow
3. "Cat stretch" — arches lower back outward
4. Head flexed, chin to chest
5. Arms resting on table or pillow

**Advantages:**
• Wider interspinous spaces (gravity-assisted)
• Higher first-attempt success rate
• Better for obese patients (landmarks more palpable)
• Patient often more comfortable

**Disadvantages:**
• **CANNOT accurately measure opening pressure**
• Venous pooling may cause syncope in some patients
• Requires patient cooperation

⚠️ **If opening pressure measurement is needed:**
• Must use lateral decubitus position
• Or: obtain CSF in sitting, then reposition for manometry (less reliable)`,citation:[1,2],next:"lp-needle-selection",summary:"Sitting: patient hunched forward hugging pillow — easier landmark identification but no OP measurement",skippable:!0},{id:"lp-needle-selection",type:"info",module:3,title:"Spinal Needle Selection",body:`**Needle Types:** [1][11]

| Type | Tip | PDPH Rate | Notes |
|------|-----|-----------|-------|
| **Quincke** | Cutting/beveled | 15-30% | Tactile "dura click"; easier insertion |
| **Whitacre** | Pencil-point (blunt) | ~4% | Atraumatic; side port; spreads fibers |
| **Sprotte** | Pencil-point | ~4% | Atraumatic; larger side port |

**⚠️ USE ATRAUMATIC (pencil-point) NEEDLES when available**
• Dramatically reduces PDPH (4% vs 15-30%)
• Whitacre or Sprotte preferred

**Gauge Selection:**

| Gauge | PDPH Risk | Use |
|-------|-----------|-----|
| 20G | Higher | Therapeutic drainage, fluoroscopy |
| **22G** | Moderate | **Standard diagnostic LP** |
| 25G | Lower | If skill allows; diagnostic |
| 27G | Lowest (~1.7%) | Obstetric anesthesia |

**Length:**
• Standard: 3.5 inches (8.9 cm) — most patients
• Long: 5-6 inches — **obese patients**

**Depth to subarachnoid space:**
• Normal BMI: ~44 mm
• Overweight: ~51 mm
• Obese: ~64 mm

**Bevel Orientation (Quincke):**
• Position bevel **PARALLEL** to longitudinal dural fibers (perpendicular to spine)
• Reduces PDPH by spreading rather than cutting fibers [1][11]`,citation:[1,11],next:"lp-landmark-id",summary:"Use atraumatic (Sprotte/Whitacre) needle 22G — reduces PDPH from 12% to 6% vs cutting needle",safetyLevel:"warning"},{id:"lp-landmark-id",type:"info",module:3,title:"Landmark Identification",body:`**Surface Landmarks:** [1][2]

**Tuffier's Line (Intercristal Line):**
• Line connecting superior aspects of **iliac crests**
• Crosses spine at **L4 vertebral body** or **L4-L5 interspace**
• Palpate spinous processes to confirm level

⚠️ **Landmark accuracy is poor in ~30% of patients**
• Consider ultrasound for difficult landmarks
• Obese patients: landmarks palpable in only 32%

**Target Interspaces:**
• **L3-L4** (preferred) or **L4-L5**
• Below conus medullaris (ends at L1 in adults)
• Cauda equina (mobile nerve roots) — lower injury risk

**Palpation Technique:**
1. Place hand over iliac crest, thumb toward spine
2. Find intercristal line (L4 level)
3. Palpate spinous processes above and below
4. Identify interspinous space (soft depression)
5. Mark insertion point with skin indentation or marker

**If landmarks unclear:**
• Consider **ultrasound guidance** (87% vs 50% first-attempt success)
• Consider **paramedian approach** (avoids midline structures)
• Consider sitting position (opens interspaces)`,citation:[1,2],next:"lp-approach-choice",summary:"Tuffier line (iliac crests) = L4 spinous process — enter at L3-4 or L4-5 interspace"},{id:"lp-approach-choice",type:"question",module:3,title:"LP Approach Selection",body:`**Choose your approach:** [1][2][12]

**MIDLINE Approach:**
• Standard technique
• Needle through interspinous ligaments
• Requires good spine flexion

**PARAMEDIAN Approach:**
• **30-40% higher first-attempt success** than midline
• Avoids supraspinous/interspinous ligaments
• Does NOT require full spine flexion
• Better for: elderly (calcified ligaments), kyphosis/scoliosis, failed midline
• Lower PDPH incidence

**Consider PARAMEDIAN if:**
• Failed midline attempts
• Calcified ligaments (age >50)
• Severe degenerative changes
• Cannot flex spine adequately
• Kyphosis or scoliosis

Predicted difficult anatomy (obesity, nonpalpable landmarks) or prior failed attempts: [Ultrasound-guided technique](#/info/lp-ultrasound) to mark midline, level, and depth.

Which approach will you use?`,options:[{label:"Midline approach",description:"Standard technique — through interspinous space",next:"lp-midline-start"},{label:"Paramedian approach",description:"30-40% higher success — avoids ligaments. Opens 3-step visual guide.",next:"lp-paramedian-steps"}],summary:"Midline approach is standard; paramedian for elderly or difficult anatomy (calcified ligaments)"},{id:"lp-midline-start",type:"info",module:4,title:"Midline Approach — Technique",body:`[Midline LP Step-by-Step Guide](#/info/lp-midline-steps)

**Preparation:**
1. Position patient (lateral decubitus or sitting)
2. Identify landmarks, mark insertion site
3. Sterile prep — wide area with chlorhexidine or povidone-iodine
4. Drape with sterile fenestrated drape
5. Don sterile gloves

**Local Anesthesia:**
1. Raise skin wheal with **1% lidocaine** using 25G needle
2. Infiltrate deeper tissues along planned needle path
3. Use up to 5-10 mL lidocaine
4. Wait 1-2 minutes for effect

**Layers traversed (midline):**
1. Skin
2. Subcutaneous tissue
3. **Supraspinous ligament**
4. **Interspinous ligament**
5. **Ligamentum flavum** (distinct "pop")
6. Epidural space
7. **Dura mater** (second "pop")
8. Arachnoid mater
9. **Subarachnoid space** (CSF) ✓ [1][2]`,images:[{src:"images/lumbar-puncture/lp-midline-anatomy.png",alt:"Lumbar puncture midline approach showing needle trajectory through interspinous space into subarachnoid space",caption:"Midline approach: Needle enters through interspinous ligaments, traverses ligamentum flavum and dura to reach subarachnoid space containing CSF. (BruceBlaus / Blausen Medical, CC BY 3.0, Wikimedia Commons)"}],citation:[1,2],next:"lp-midline-insertion",summary:"Midline: anesthetize skin and subcutaneous tissue, then advance needle with stylet",skippable:!0},{id:"lp-midline-insertion",type:"info",module:4,title:"Midline — Needle Insertion",body:`**Needle Insertion:** [1][2]

1. **Entry point:** Midway between spinous processes, at superior aspect of inferior spinous process
2. **Angle:** Direct needle **15 degrees cephalad** (toward umbilicus)
3. **Bevel orientation:** Parallel to longitudinal dural fibers (Quincke)
4. **Advance slowly** — feel for resistance changes

**Tactile Feedback:**
• Initial increased resistance: ligaments
• **"Pop" or "give":** Ligamentum flavum → epidural space
• **Second "pop":** Dura → subarachnoid space
• With pencil-point needles: "give" may be subtle

**Depth Estimates:**
• Normal BMI: 4-5 cm (1.5-2 inches)
• Overweight: 5-6 cm
• Obese: 6-8+ cm

**If bone encountered:**
• Withdraw to subcutaneous tissue
• Redirect more cephalad or caudad
• Ensure midline position (not lateral)
• Consider paramedian approach if multiple failures`,citation:[1,2],next:"lp-csf-obtained",summary:"Advance toward umbilicus with slight cephalad angle — feel pop through ligamentum flavum and dura",skippable:!0},{id:"lp-paramedian-start",type:"info",module:5,title:"Paramedian Approach — Technique",body:`**Why paramedian?** [2][12][16]
• Midline route crosses the supraspinous and interspinous ligaments, which are frequently ossified, with osteophytes, in elderly patients and those with spine pathology
• Paramedian route passes through paraspinal soft tissue and reaches the interlaminar window lateral to those ligaments
• **30-40% higher first-attempt success** than midline in trial data [12]
• Does not require full spinal flexion; works in lateral decubitus or sitting
• L5-S1 is usually the largest interlaminar space and often the most accessible in older patients [16]

**Best for:**
• Age >50 or known degenerative spine disease
• Failed midline attempts
• Kyphosis or scoliosis
• Limited ability to flex

**Use caution:** severe obesity (longer, less predictable path).

**Layers traversed (paramedian):**
1. Skin
2. Subcutaneous tissue
3. Paraspinal muscles
4. Ligamentum flavum
5. Epidural space
6. Dura mater
7. Subarachnoid space

**Needle feel differs from midline:** there is no ligamentous loss of resistance. Often the only distinct give is the dural puncture. [16]`,citation:[2,12,16],next:"lp-paramedian-insertion",summary:"Paramedian: target L4-L5 or L5-S1; enter 2 cm lateral and 2 cm caudal; aim 30-45° cephalomedial",skippable:!0},{id:"lp-paramedian-steps",type:"info",module:5,title:"Paramedian LP — Step-by-Step Guide",body:`[Why and when](#/node/lp-paramedian-start) | [Insertion detail and troubleshooting](#/node/lp-paramedian-insertion)

**Technique per Hadzic (NYSORA).** [16]

---

**STEP 1: LOCATE THE TARGET INTERSPACE**
• Straighten the patient first; correct any lean if scoliosis is present
• Keep one hand on the **iliac crest** and your thumb on the **midline spinous processes** throughout
• Intercristal (Tuffier) line crosses at about **L4-L5** in most, not all, patients
• Whatever palpation suggests, stay in the **lower third of the lumbar spine**: target **L4-L5 or L5-S1**. L5-S1 is usually the largest interlaminar space

---

**STEP 2: MARK THE ENTRY POINT**
From the center of the target interspace:
• **2 cm lateral** to midline
• **2 cm caudal**
• Infiltrate local anesthetic into skin, subcutaneous tissue and paraspinal muscle along the planned track

---

**STEP 3: TRAJECTORY AND CONFIRMATION**
• Direct the needle **30-45° cephalad and medially**, toward the interspace
• **Expect no ligamentous loss of resistance.** The needle crosses soft tissue only; the first distinct give is usually the dura
• Advance in small steps and check the hub for CSF frequently
• Bone (lamina): withdraw to subcutaneous tissue, redirect more cephalad and walk off the superior lamina edge`,citation:[12,16],images:[{src:"images/lumbar-puncture/lp-paramedian-step1-landmarks.svg",alt:"Step 1: landmarks. Hand on iliac crest, thumb on midline; intercristal line near L4-L5; target L4-L5 or L5-S1",caption:"Step 1: Hand on the iliac crest, thumb on the midline. The intercristal line crosses near L4-L5; stay in the lower lumbar spine (L4-L5 or L5-S1)."},{src:"images/lumbar-puncture/lp-paramedian-entry-photo.jpg",alt:"Skeleton model of the lower lumbar spine and pelvis with the entry point marked 2 cm lateral and 2 cm caudal",caption:"Step 2: Entry point 2 cm lateral to midline and 2 cm caudal to the center of the target interspace."},{src:"images/lumbar-puncture/lp-paramedian-step3-trajectory.svg",alt:"Step 3: needle trajectory 30-45 degrees cephalad and medial into the interlaminar window, posterior and sagittal views",caption:"Step 3: Trajectory 30-45° cephalad and medial. Soft tissue only; the first distinct give is usually the dura."}],next:"lp-paramedian-insertion",summary:"Paramedian 3-step: L4-L5 or L5-S1 → entry 2 cm lateral + 2 cm caudal → 30-45° cephalomedial, no ligament LOR",skippable:!0},{id:"lp-paramedian-insertion",type:"info",module:5,title:"Paramedian — Needle Insertion",body:`**Entry point:** [16]
• **2 cm lateral and 2 cm caudal** to the center of the target interspace (L4-L5 or L5-S1)
• Iliac crest hand and midline thumb stay on the landmarks until the needle is placed

**Needle trajectory:**
1. Introduce through the anesthetized skin wheal
2. Angle **30-45° cephalad and medially**, toward the interlaminar window
3. The track crosses paraspinal muscle, then ligamentum flavum, then dura

**Depth:** typically 4-8 cm; the oblique track is longer than midline

**Tactile feedback:**
• No supraspinous or interspinous ligament pops
• Ligamentum flavum is often subtle; the **dural puncture may be the only distinct loss of resistance** [16]
• Withdraw the stylet frequently once near expected depth

**If bone (lamina) is contacted:**
• Note depth (lamina sits just superficial to the interlaminar window)
• Withdraw to subcutaneous tissue
• Redirect more cephalad and walk off the superior edge of the lamina
• If repeated contact, adjust the medial angle; consider ultrasound to mark the interlaminar window

**Opening pressure:** measure in lateral decubitus with legs extended after CSF return.`,citation:[2,12,16],next:"lp-csf-obtained",summary:"Paramedian avoids supraspinous and interspinous ligaments — useful in elderly with calcification",skippable:!0},{id:"lp-csf-obtained",type:"question",module:6,title:"CSF Obtained",body:`**CSF Flow:**

Once CSF flows:
1. Remove stylet
2. Observe CSF appearance (clear, cloudy, bloody)
3. Allow CSF to drip passively

**If no CSF flow:**
• Rotate needle 90° (bevel may be against nerve root)
• Advance 1-2 mm
• Replace stylet, advance, then remove
• Aspirate gently (may cause nerve root injury)

**Opening Pressure Measurement:**
Do you need to measure opening pressure?`,options:[{label:"Yes — measure opening pressure",description:"IIH, SAH, meningitis — OP is diagnostic",next:"lp-op-technique"},{label:"No — collect CSF only",description:"MS workup, GBS, etc. — OP not critical",next:"lp-csf-collection"}],summary:"CSF obtained: measure opening pressure first, then collect tubes in order (1-4)"},{id:"lp-op-technique",type:"info",module:6,title:"Opening Pressure Measurement",body:`[How to Measure Opening Pressure](#/info/lp-op-guide)

**Technique:** [1][13]

1. **BEFORE** withdrawing any CSF
2. Attach **3-way stopcock** to needle hub
3. Connect **manometer column** (marked in cm H₂O)
4. Open stopcock to allow CSF to rise in column

**Patient Requirements for Accurate OP:**
• **Lateral decubitus position** (NOT sitting)
• Patient completely **relaxed** (no straining, no Valsalva)
• **Legs extended** (not flexed to chest) — reduces intra-abdominal pressure
• Head in **neutral position**
• Bed completely **flat**

**Reading:**
• Wait for fluid column to stop oscillating with respirations
• Read at meniscus
• Normal: **6-25 cm H₂O** (adults), <28 cm H₂O (children)

**Factors that FALSELY ELEVATE OP:**
• Patient straining/Valsalva
• Knees flexed to chest
• Anxiety, crying
• Head-up bed position
• Sitting position
• Obesity
• Prone position (+32%) [1][13]`,citation:[1,13],calculatorLinks:[{id:"lp-op-interpreter",label:"Opening Pressure Interpreter"}],next:"lp-op-interpretation",summary:"Opening pressure: patient relaxed in lateral decubitus, legs extended after needle placed",skippable:!0},{id:"lp-op-interpretation",type:"info",module:6,title:"Opening Pressure — Interpretation",body:`**Normal Opening Pressure:** [1][13]

| Population | Normal Range |
|------------|-------------|
| Adults | 6-25 cm H₂O |
| Children | <28 cm H₂O |
| Population mean | ~18 cm H₂O |

**Elevated OP (>25 cm H₂O):**
• Idiopathic intracranial hypertension (IIH)
• Meningitis (bacterial, fungal, TB)
• SAH (elevated in ~60%)
• Cerebral venous sinus thrombosis
• Mass lesion/tumor
• Hydrocephalus
• Hypertensive/hepatic encephalopathy

**Low OP (<6 cm H₂O):**
• CSF leak (post-LP, traumatic, spontaneous)
• Dehydration/hypovolemia
• Intracranial hypotension syndrome

**Therapeutic Drainage (IIH):**
• Remove 30-50 mL CSF
• Target closing pressure: 10-15 cm H₂O
• Provides immediate symptom relief [1][13]`,citation:[1,13],next:"lp-csf-collection",summary:"Normal OP: 6-25 cmH2O in adults. >25 cmH2O elevated (IIH, meningitis). <6 cmH2O suggests CSF leak",skippable:!0},{id:"lp-csf-collection",type:"info",module:6,title:"CSF Collection",body:`**Standard Collection:**

| Tube | Contents | Volume | Tests |
|------|----------|--------|-------|
| **1** | First CSF | 1-2 mL | Cell count, differential |
| **2** | | 1-2 mL | Protein, glucose |
| **3** | | 2-3 mL | Gram stain, culture, PCR |
| **4** | Last CSF | 1-2 mL | Cell count (compare to tube 1) |

**Additional tests as indicated:**
• Cryptococcal antigen (fungal meningitis)
• Oligoclonal bands, IgG index (MS)
• Cytology (leptomeningeal carcinomatosis)
• VDRL (neurosyphilis)
• AFB smear/culture (TB meningitis)
• Adenosine deaminase (ADA) — TB
• Viral PCR panel (HSV, enterovirus)

**Routine Collection Volume:**
• Diagnostic LP: 8-15 mL total
• CSF regenerates ~20 mL/hour
• Safe to remove up to 30-40 mL (adults)

**Closing the Procedure:**
1. **Replace stylet** before withdrawing needle (reduces PDPH)
2. Withdraw needle smoothly
3. Apply pressure with sterile gauze
4. Small bandage over site
5. Patient may lie flat or ambulante (bed rest NOT proven to prevent PDPH)`,next:"lp-csf-analysis-intro",summary:"Tube 1: cell count + diff. Tube 2: glucose + protein. Tube 3: special studies. Tube 4: repeat cell count"},{id:"lp-csf-analysis-intro",type:"info",module:7,title:"CSF Analysis — Interpretation",body:`[CSF Lab Interpreter Tool](#/calculator/lp-lab-interpreter)

**Normal CSF Values (Adults):**

| Parameter | Normal |
|-----------|---------|
| Appearance | Clear, colorless |
| WBC | 0-5 cells/µL |
| RBC | 0 cells/µL |
| Protein | 15-45 mg/dL |
| Glucose | 40-85 mg/dL |
| CSF:Serum glucose | >0.6 |
| Lactate | <25 mg/dL |

**Rapid Assessment:**
• **Clear CSF:** Likely viral or early bacterial
• **Cloudy/turbid:** WBC >200/µL — bacterial until proven otherwise
• **Xanthochromic (yellow):** SAH or old blood
• **Bloody:** Traumatic tap vs SAH

**High-Certainty Bacterial Meningitis (>99% specificity):**
Any ONE of:
• Glucose <34 mg/dL
• Protein >220 mg/dL
• WBC >2,000/µL
• Neutrophils >1,180/µL [4][14]`,citation:[4,14],calculatorLinks:[{id:"lp-lab-interpreter",label:"CSF Lab Interpreter"}],next:"lp-csf-patterns",summary:"CSF interpretation: WBC count, protein, glucose, Gram stain — pattern differentiates bacterial vs viral"},{id:"lp-csf-patterns",type:"info",module:7,title:"CSF Patterns by Disease",body:`**CSF Patterns:** [4][14]

| Condition | WBC | Type | Protein | Glucose |
|-----------|-----|------|---------|--------|
| **Bacterial** | 100-10,000+ | PMN | 100-500+ | <40 (low) |
| **Viral** | 5-1000 | Lymph | Normal-150 | Normal |
| **TB** | 100-500 | Lymph | 100-500 | <45 (low) |
| **Fungal** | 20-500 | Lymph | 50-500 | Low |
| **SAH** | Variable | RBC+WBC | Elevated | Normal |
| **GBS** | 0-10 | — | 45-200+ | Normal |
| **MS** | 0-50 | Lymph | Normal-100 | Normal |

**Bacterial Meningitis Clues:**
• CSF:blood glucose ratio <0.36
• Lactate >35 mg/dL
• Gram stain positive in 60-90%

**TB Meningitis Clues:**
• ADA >10 IU/L
• Lymphocyte predominance
• Low glucose (ratio <0.5)
• AFB smear often negative (20-40% sensitive)

**GBS (Albuminocytologic Dissociation):**
• Elevated protein with normal or near-normal WBC
• Classic finding, though not always present early [4][14]`,citation:[4,14],next:"lp-traumatic-vs-sah",summary:"Bacterial: high WBC (PMNs), low glucose, high protein. Viral: lymphocytes, normal glucose, mild protein elevation",safetyLevel:"warning"},{id:"lp-traumatic-vs-sah",type:"info",module:7,title:"Traumatic Tap vs True SAH",body:`**Distinguishing Traumatic LP from SAH:** [5][6]

**Classic Teaching (Tube 1 vs Tube 4):**
• Traumatic tap: RBC decreases tube 1 → tube 4
• True SAH: RBC count remains constant

⚠️ **Reality: RBC clearing is UNRELIABLE**
• Clearing to zero/near-zero = strong evidence for traumatic tap
• Partial clearing (25% reduction) occurs in BOTH traumatic tap AND SAH
• Stable RBC count = concerning for SAH

**XANTHOCHROMIA is the KEY:**

| Finding | Interpretation |
|---------|---------------|
| **Bilirubin present** | DEFINITIVE SAH (requires >9-10h to develop) |
| Oxyhemoglobin only | Non-specific (occurs 2-4h post-bleed or traumatic) |
| No xanthochromia | SAH unlikely if LP >12h after headache |

**Best Approach:**
• <2000 RBC/µL + NO xanthochromia = SAH excluded (100% sensitive)
• <5 RBC in final tube = SAH clearly excluded
• Xanthochromia present (LP >12h post-headache) = SAH confirmed
• Erythrophagocytosis or hemosiderin macrophages = SAH

**CSF Correction Formulas (Traumatic Tap):**
• Corrected WBC = Observed WBC − (Blood WBC × CSF RBC / Blood RBC)
• Simplified: Subtract 1 WBC per 500-1000 RBC
• Protein: Subtract 1 mg/dL per 1000 RBC [5][6]`,citation:[5,6],next:"lp-complications-intro",summary:"Traumatic tap: RBCs decrease tube 1 to 4. SAH: RBCs same all tubes + xanthochromia after 12h",safetyLevel:"warning"},{id:"lp-complications-intro",type:"question",module:8,title:"Post-Procedure",body:`**Post-LP Care:**

• **Bed rest:** NOT proven to prevent PDPH — patient may ambulate
• **Hydration:** Encourage fluids (not proven but generally recommended)
• **Analgesia:** PRN for back discomfort
• **Activity:** Resume normal activity

**Return precautions — Seek care for:**
• Severe headache (especially positional)
• Back pain with leg weakness
• Numbness or tingling in legs
• Urinary retention or incontinence
• Fever

**Expected:**
• Mild back soreness (35%) — transient
• Small amount of local bleeding

Did any complications occur?`,options:[{label:"No complications",description:"Successful LP, routine post-procedure care",next:"lp-disposition"},{label:"Post-dural puncture headache (PDPH)",description:"Positional headache, worse upright",next:"lp-pdph-management"},{label:"Failed LP",description:"Unable to obtain CSF",next:"lp-failed"},{label:"Other complication",description:"Bleeding, nerve symptoms, infection concern",next:"lp-other-complications"}],summary:"Post-LP complications: headache (most common), infection, bleeding, nerve injury, herniation (rare)"},{id:"lp-pdph-management",type:"info",module:8,title:"Post-Dural Puncture Headache (PDPH)",body:`**PDPH Characteristics:** [11][15]
• Bilateral frontal or occipital headache
• **POSITIONAL:** Worse upright, better supine
• Onset: Usually within 5 days of LP
• Associated: Nausea, neck stiffness, photophobia, tinnitus

**Incidence:**
• Cutting needles (Quincke): 15-30%
• Atraumatic needles (Whitacre): ~4%
• Risk factors: Female, young (18-40), low BMI, pregnancy, history of headaches

**Treatment:**

**1. Conservative (first-line):**
• Bed rest (symptom relief)
• Hydration
• **Caffeine** 300-500 mg PO (or caffeine sodium benzoate 500 mg IV)
• Analgesics (NSAIDs, acetaminophen)
• Usually resolves in 1-2 weeks

**2. Pharmacologic (adjuncts):**
• Pregabalin
• Hydrocortisone
• Aminophylline IV

**3. Epidural Blood Patch (definitive):**
• Gold standard for severe/refractory PDPH
• Inject **15-20 mL autologous blood** into epidural space
• Success rate: **75-95%**
• 20-30% require second patch
• Usually performed by anesthesia [11][15]`,citation:[11,15],next:"lp-disposition",summary:"Post-dural puncture headache: positional (worse upright), caffeine, analgesics — blood patch if refractory"},{id:"lp-failed",type:"info",module:8,title:"Failed LP — Next Steps",body:`**Failed LP — Options:**

**1. Reassess technique:**
• Confirm landmarks (consider US; see [Ultrasound-guided technique](#/info/lp-ultrasound))
• Try different interspace (L3-L4 vs L4-L5)
• Optimize positioning (more flexion)
• Try sitting position if in lateral

**2. Try PARAMEDIAN approach:**
• 30-40% higher success than midline
• Especially useful if calcified ligaments

**3. Ultrasound guidance** ([technique](#/info/lp-ultrasound)):
• Mark midline, level, and depth
• First-attempt success: 87% (US) vs 50% (landmark)
• Especially useful in obese patients

**4. Fluoroscopy-guided LP:**
• Performed by interventional radiology
• Gold standard for difficult anatomy
• Indicated after failed bedside attempts

**5. Alternative diagnosis:**
• If meningitis suspected: Treat empirically, try LP later
• Blood cultures may yield organism
• Consider empiric treatment based on clinical syndrome

**Maximum attempts:**
• No strict rule, but multiple attempts increase PDPH risk
• Consider stopping after 3-4 failed attempts
• Consult IR or anesthesia for assistance [1]`,citation:[1],next:"lp-disposition",summary:"Failed LP: reposition, try one level up/down, use ultrasound guidance, or paramedian approach"},{id:"lp-other-complications",type:"info",module:8,title:"LP Complications",body:`**Rare but Serious Complications:** [1][9]

**Epidural/Spinal Hematoma:**
• Incidence: 0.20-0.23% (very rare)
• Symptoms: Back pain, progressive weakness, sensory changes, urinary retention
• Diagnosis: **MRI spine URGENT**
• Treatment: Emergent neurosurgery consult, surgical decompression if deficit

**Brain Herniation:**
• Risk: Mass lesion, elevated ICP
• Prevention: Follow CT criteria
• Signs: Rapid deterioration, pupil changes, posturing
• Management: Emergent neurosurgery, ICP management

**Infection (Iatrogenic Meningitis):**
• Usually from operator's oral flora (streptococci)
• Prevention: Sterile technique, face mask
• If suspected: Re-LP, cultures, empiric antibiotics

**Nerve Root Irritation:**
• Radicular pain/paresthesias during procedure
• Usually transient
• Withdraw needle slightly, redirect

**Subdural Hematoma (Rare):**
• Can occur with significant CSF leak
• Presents with headache, altered mental status
• CT head diagnostic [1][9]`,citation:[1,9],next:"lp-disposition",summary:"Epidural hematoma, infection, nerve root injury — all rare but require awareness and documentation",skippable:!0},{id:"lp-disposition",type:"result",module:8,title:"LP Complete — Disposition",body:`**Post-LP Disposition:**

**Based on CSF Results:**
• **Bacterial meningitis:** ICU admission, IV antibiotics, dexamethasone
• **Viral meningitis:** Usually supportive care, may discharge stable patients
• **SAH confirmed:** Neurosurgery consult, angiography, ICU
• **IIH:** Neurology follow-up, acetazolamide, weight loss counseling
• **MS/GBS workup:** Neurology admission for further evaluation

**Discharge Instructions (Uncomplicated LP):**
• Return for: Severe headache (positional), leg weakness, numbness, urinary issues, fever
• May resume normal activity
• Hydration encouraged
• Mild back soreness expected (35%)

**PDPH Management if Develops:**
• Conservative: Caffeine, rest, hydration
• If severe/persistent (>48h): Consider epidural blood patch

**Follow-up:**
• CSF culture results: 24-72 hours
• Cytology: 2-3 days
• Subspecialty follow-up as indicated`,recommendation:"LP complete. Disposition based on clinical indication and CSF results. Educate patient on return precautions including positional headache, leg weakness, and urinary symptoms.",summary:"Disposition based on indication and CSF results — admit meningitis, discharge SAH rule-out if negative"}],c=["Indications","Pre-procedure","Positioning & Equipment","Midline Technique","Paramedian Technique","Opening Pressure","CSF Analysis","Complications"],d=[{num:1,text:"Roberts JR, et al. Roberts and Hedges' Clinical Procedures in Emergency Medicine and Acute Care. 7th ed. Elsevier; 2019. Chapter 60: Lumbar Puncture."},{num:2,text:"Hadzic A, et al. NYSORA Textbook of Regional Anesthesia and Acute Pain Management. 2nd ed. McGraw-Hill; 2017. Chapter: Spinal Anesthesia."},{num:3,text:"Tunkel AR, et al. Practice Guidelines for Bacterial Meningitis. IDSA/ACEP. Clin Infect Dis. 2004;39(9):1267-1284."},{num:4,text:"van de Beek D, et al. Clinical features and prognostic factors in adults with bacterial meningitis. N Engl J Med. 2004;351(18):1849-1859."},{num:5,text:"Perry JJ, et al. Differentiation between traumatic tap and subarachnoid hemorrhage: prospective cohort study. BMJ. 2015;350:h568."},{num:6,text:"Edlow JA, Caplan LR. Avoiding pitfalls in the diagnosis of subarachnoid hemorrhage. N Engl J Med. 2000;342(1):29-36."},{num:7,text:"Friedman DI, et al. Revised diagnostic criteria for idiopathic intracranial hypertension (IIH). Neurology. 2013;81(13):1159-1165."},{num:8,text:"Hasbun R, et al. Computed tomography of the head before lumbar puncture in adults with suspected meningitis. N Engl J Med. 2001;345(24):1727-1733."},{num:9,text:"Horlocker TT, et al. Regional Anesthesia in the Patient Receiving Antithrombotic or Thrombolytic Therapy: ASRA Guidelines. Reg Anesth Pain Med. 2021;46:28-51."},{num:10,text:"Estcourt LJ, et al. Platelet transfusion thresholds for lumbar puncture. AABB Transfusion Guidelines. 2025."},{num:11,text:"Arevalo-Rodriguez I, et al. Needle gauge and tip designs for preventing PDPH: Cochrane Review. Cochrane Database Syst Rev. 2017;4:CD007858."},{num:12,text:"Seeberger MD, et al. Paramedian approach for spinal anesthesia: a prospective randomized trial. Anesth Analg. 2002;95(2):379-382."},{num:13,text:"Lee SCM, et al. Opening pressure measurement in lumbar puncture: systematic review. J Neurol. 2019;266(12):3095-3106."},{num:14,text:"Spanos A, et al. Differential diagnosis of bacterial meningitis: a meta-analysis. JAMA. 1989;262(19):2700-2707."},{num:15,text:"Gaiser RR. Post-dural puncture headache: A clinical review. Anesthesiology. 2017;126:1000-1017."},{num:16,text:"Hadzic A. Become a superstar in the OR with the paramedian technique (video). NYSORA. https://nysora.com/general/become-a-superstar-in-the-or-with-the-paramedian-technique/"}];export{b as LUMBAR_PUNCTURE_NODES,c as LUMBAR_PUNCTURE_MODULE_LABELS,a as LUMBAR_PUNCTURE_CRITICAL_ACTIONS,d as LUMBAR_PUNCTURE_CITATIONS};
