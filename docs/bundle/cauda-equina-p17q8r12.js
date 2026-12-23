import"./shared-j3pt7ce0.js";var a=[{text:"Ask EVERY back pain patient about bladder, bowel, and saddle sensation — CES is easily missed",nodeId:"ces-start"},{text:"Post-void residual >500 mL + bilateral sciatica = 48x odds of CES — get MRI STAT",nodeId:"ces-pvr"},{text:"Bulbocavernosus reflex INTACT = CES excluded (100% sensitivity) — if absent, workup required",nodeId:"ces-exam"},{text:"MRI within 4 hours of suspected CES — call neurosurgery PARALLEL with imaging, not sequential",nodeId:"ces-imaging"},{text:"CES-Incomplete (still voiding) = true emergency — surgery <24h prevents progression to CES-Retention",nodeId:"ces-incomplete"},{text:"Normal post-void residual does NOT exclude CES — 50% of CES-Incomplete have PVR <200 mL",nodeId:"ces-pvr"}],b=[{id:"ces-start",type:"question",module:1,title:"Cauda Equina Syndrome — Recognition",body:`**CES is compression of the cauda equina nerve roots causing a surgical emergency.**

**Classic Triad (when present = high suspicion):**
1. \uD83E\uDDB5 **Bilateral leg pain/weakness** or sciatica
2. \uD83E\uDE72 **Saddle anesthesia** (S3-S5: perineum, genitals, inner thighs)
3. \uD83D\uDEBD **Bladder/bowel dysfunction** (retention, incontinence)

⚠️ **No single symptom is pathognomonic** — CES is a clinical constellation.

**Key Risk Factors:**
• Large central disc herniation (most common cause)
• Trauma with vertebral fracture
• Epidural abscess or hematoma
• Spinal tumor/metastasis
• Post-surgical complication

**ED Imperative:** Screen EVERY back pain patient for red flags! [1][2]

Fever, bacteremia or injection drug use: [Spinal Epidural Abscess](#/tree/spinal-epidural-abscess)`,options:[{label:"Red flags present",description:"Bilateral symptoms + any saddle/bladder/bowel complaint",next:"ces-red-flags",urgency:"critical"},{label:"Unilateral sciatica only",description:"No red flags, intact exam",next:"ces-low-suspicion"},{label:"Perform detailed exam",description:"Check for subtle findings",next:"ces-exam"}],citation:[1,2],calculatorLinks:[{id:"ces-screening",label:"CES Screen"}],summary:"Ask EVERY back pain: bladder, bowel, saddle — easily missed"},{id:"ces-red-flags",type:"info",module:1,title:"\uD83D\uDEA8 CES Red Flags — Mandatory Screening",body:`**Ask EVERY back pain patient these questions:**

**Bladder:**
• "Any trouble starting or stopping urination?"
• "Feeling like you can't fully empty?"
• "Any loss of bladder control?"

**Bowel:**
• "Any loss of bowel control?"
• "Can you feel when your rectum is full?"

**Sensation:**
• "Any numbness around your genitals or bottom?"
• "Can you feel yourself wipe after using the bathroom?"

**Motor:**
• "Any weakness in both legs?"
• "Difficulty walking?" (new gait disturbance)

**Sexual (if appropriate):**
• "Any new loss of sensation during intimacy?"

| Finding | Odds Ratio for CES |
|---------|-------------------|
| Severe bilateral neuro deficit | **15x** |
| Loss of rectal fullness sensation | **>10x** |
| PVR >500 mL + bilateral sciatica | **48x** |
| Absent bilateral ankle reflexes | **High** |

**If ANY positive → immediate workup** [1][3]`,citation:[1,3],next:"ces-exam",summary:"PVR >500 + bilateral = 48x CES odds — any pos = workup",safetyLevel:"critical"},{id:"ces-exam",type:"info",module:2,title:"CES Physical Examination",body:`**Exam Technique & Diagnostic Value:**

**1. Saddle Sensation (S3-S5)**
• Test perineum, inner thighs, genitals with light touch/pinprick
• Sensitivity: 60% | Specificity: 68%
• Low sensitivity but MUST document

**2. Rectal Tone**
• Digital rectal exam for sphincter tone
• Sensitivity: 80% | Specificity: 86% | NPV: 96-100%
• Reduced tone is specific but misses 20% of cases

**3. Bulbocavernosus Reflex (BCR)**
• Stroke perineal skin at midline → watch/feel for anal sphincter contraction
• **Sensitivity: 100% | Specificity: 100%**
• ✅ **If BCR intact = CES EXCLUDED**
• ❌ If BCR absent = requires full workup

**4. Post-Void Residual (PVR)**
• Bedside bladder ultrasound after patient voids
• <100 mL: Normal
• <200 mL: NPV 97% (but 50% of CES-I still have low PVR!)
• >200 mL: 43% probability of CES
• >500 mL: Very high probability with other findings

**5. Bilateral Ankle Reflexes**
• Absent bilaterally = increased CES likelihood [3][4]`,citation:[3,4],calculatorLinks:[{id:"ces-pvr",label:"PVR Interpretation"}],next:"ces-exam-decision",summary:"BCR intact = CES excluded 100% sens — absent = workup",safetyLevel:"warning"},{id:"ces-exam-decision",type:"question",module:2,title:"Exam Findings — Decision Point",body:`**Synthesize your clinical findings:**

**HIGH SUSPICION (emergent MRI):**
• Bilateral neuro deficit + ANY red flag
• Absent BCR
• Reduced rectal tone + urinary symptoms
• PVR >500 mL with bilateral sciatica

**INTERMEDIATE SUSPICION (urgent MRI):**
• Isolated perianal sensory loss
• Borderline PVR (200-500 mL)
• Unilateral symptoms with ANY bladder complaint

**LOW SUSPICION (outpatient):**
• Unilateral leg pain only
• Intact exam including BCR
• Normal PVR
• No bladder/bowel/saddle symptoms`,options:[{label:"High suspicion",description:"Bilateral deficits + red flags",next:"ces-imaging",urgency:"critical"},{label:"Intermediate suspicion",description:"Some findings, not classic triad",next:"ces-intermediate"},{label:"Low suspicion",description:"Unilateral, intact exam, no red flags",next:"ces-low-suspicion"}],citation:[1,4],summary:"Synthesize BCR, tone, PVR, bilateral — high = emergent MRI"},{id:"ces-pvr",type:"info",module:2,title:"Post-Void Residual — Interpretation",body:`**Bedside Bladder Ultrasound Protocol:**

1. Have patient void (attempt to empty completely)
2. Scan bladder within 10 minutes
3. Measure in 3 dimensions, calculate volume

**Interpretation:**

| PVR Volume | Interpretation | Action |
|------------|----------------|--------|
| <100 mL | Normal | Reassuring if exam otherwise normal |
| 100-200 mL | Borderline | NPV 97% — consider other findings |
| 200-500 mL | Elevated | 43% probability CES — urgent imaging |
| >500 mL | Retention | With bilateral sciatica: 48x odds of CES |

**⚠️ CRITICAL CAVEAT:**
**50% of CES-Incomplete (CES-I) have PVR <200 mL!**

Do NOT use low PVR alone to exclude CES if:
• Patient has bilateral symptoms
• Saddle anesthesia present
• Bowel symptoms present
• BCR is absent

**PVR is helpful when POSITIVE, less reliable when negative** [4][5]`,citation:[4,5],next:"ces-exam-decision",summary:"PVR >500 high prob — but 50% CES-I have <200",skippable:!0,safetyLevel:"warning"},{id:"ces-imaging",type:"info",module:3,title:"Imaging Strategy — MRI vs CT",body:`**MRI is the Gold Standard**

**Timing per GIRFT Pathway:**
• Suspected CES → MRI within **4 hours**
• Do NOT defer to "next day"

**MRI Protocol:**
• T1/T2 sagittal and axial lumbar spine
• Key findings: Central disc herniation, epidural mass, compression

**When CT is Acceptable (if MRI unavailable 24/7):**
• 2024 data: CT achieves **97% sensitivity/specificity** for disc pathology
• Use optimized lumbar protocol with thin-cut reconstructions
• Thecal sac effacement <50% reliably rules out CES (NPV 99%)

**CT Limitations:**
• Less soft tissue detail than MRI
• Can miss non-discal causes (abscess, tumor)
• If CT negative but high clinical suspicion → transfer for MRI

**Parallel Process:**
• Call neurosurgery WHILE imaging is being obtained
• Do NOT wait for MRI result before consultation [1][5]`,citation:[1,5],calculatorLinks:[{id:"ces-timing",label:"Surgery Timing"}],next:"ces-imaging-result",summary:"MRI 4hrs — neurosurgery PARALLEL not sequential",safetyLevel:"critical"},{id:"ces-imaging-result",type:"question",module:3,title:"Imaging Result",body:`**MRI/CT Findings:**

**Positive for CES:**
• Large central disc herniation compressing cauda equina
• Epidural abscess with cord/root compression
• Epidural hematoma
• Tumor/metastasis causing compression
• Fracture fragments in spinal canal

**Negative Imaging:**
• No compression visible
• May be false negative if:
  - Small disc herniation with severe symptoms
  - Dynamic compression (positional)
  - Imaging performed after spontaneous decompression`,options:[{label:"Compression confirmed",description:"Cauda equina compression on imaging",next:"ces-surgery",urgency:"critical"},{label:"Negative imaging, high suspicion",description:"Clinical picture concerning despite negative MRI",next:"ces-negative-mri"},{label:"Negative imaging, low suspicion",description:"Reassuring imaging matches reassuring exam",next:"ces-low-suspicion"}],citation:[1,5],summary:"Compression = surgery — negative + suspicion = do not DC"},{id:"ces-negative-mri",type:"info",module:3,title:"Negative MRI with High Clinical Suspicion",body:`**When imaging doesn't match clinical picture:**

**Consider:**
1. **Repeat imaging** — dynamic compression may need flexion/extension views
2. **Spinal infarction** — may not show on initial MRI; DWI sequences helpful
3. **Conus medullaris syndrome** — higher lesion, different imaging plane needed
4. **Aortic dissection** — can present with leg weakness; consider CT angio
5. **Guillain-Barré** — ascending weakness; CSF analysis, nerve conduction

**Management:**
• Admit for observation
• Serial neuro exams q4-6h
• Neurology consultation
• Consider repeat MRI in 24-48h if symptoms persist
• Low threshold for LP if infection suspected

**Do NOT discharge** patients with bilateral neuro deficits and bladder symptoms just because MRI is negative [1][6]`,citation:[1,6],next:"ces-disposition",summary:"Neg MRI + bilateral + bladder = admit, repeat MRI"},{id:"ces-incomplete",type:"info",module:4,title:"CES Classification — I vs R",body:`**Two Types with Different Urgency:**

**CES-Incomplete (CES-I) — TRUE EMERGENCY**
• Altered urinary sensation
• Difficulty voiding, weak stream
• **But CAN still void** (even if difficult)
• ~40% of presentations
• **Better prognosis if treated urgently**
• **Goal:** Prevent progression to CES-R
• **Surgery timing:** <24 hours strongly recommended

**CES-Retention (CES-R) — LESS TIME-SENSITIVE**
• **Painless urinary retention**
• Overflow incontinence
• Complete loss of bladder control
• ~60% of presentations
• **More guarded prognosis** — damage often permanent
• **Surgery:** Still indicated, but not as time-critical

**Key Concept:**
• CES-I → CES-R is **irreversible progression**
• Operating on CES-I before it becomes CES-R = best outcomes
• Bladder function at time of surgery = strongest predictor of recovery [2][6]`,citation:[2,6],next:"ces-surgery",summary:"CES-I TRUE emergency — surgery <24hrs prevents Retention",safetyLevel:"critical"},{id:"ces-surgery",type:"result",module:4,title:"Neurosurgical Management",body:`**Surgical Decompression is Definitive Treatment**

**Timing Evidence:**

| Timing | Outcome Data |
|--------|-------------|
| <24 hours | Superior outcomes (NISC database) |
| 24-48 hours | Acceptable but inferior to <24h |
| >48 hours | 9.6x mortality, 2.4x non-routine discharge |

**Pre-Surgical Management:**
1. **Foley catheter** — document PVR, sensation to insertion, catheter tug test
2. **Steroids** (if inflammatory cause suspected):
   • [Dexamethasone](#/drug/dexamethasone/CES) 10-16 mg IV at diagnosis
   • Strongest evidence in abscess, tumor; weak in disc herniation
3. **NPO** — prepare for OR
4. **Pain control** — multimodal, avoid excessive opioids affecting neuro exam

**Surgical Procedure:**
• Laminectomy with discectomy (most common for disc herniation)
• Abscess drainage if infectious cause
• Tumor resection/debulking if malignancy

**Post-op Monitoring:**
• Serial neuro exams
• Bladder function recovery may take weeks-months
• Some patients have permanent deficits despite timely surgery [2][6][7]`,recommendation:"Emergent neurosurgery consultation. Surgery within 24 hours for CES-I, as soon as feasible for CES-R. Foley placement with documented sensation. Consider steroids for inflammatory causes.",citation:[2,6,7],summary:">48hrs: 9.6x mortality — Foley, sensation, steroids"},{id:"ces-intermediate",type:"info",module:5,title:"Intermediate Suspicion — Approach",body:`**When findings are concerning but not classic:**

**Examples:**
• Isolated perianal numbness, otherwise normal exam
• Borderline PVR (200-400 mL) without bilateral symptoms
• Unilateral sciatica with vague bladder symptoms
• BCR equivocal or unable to assess

**Management:**
1. **Urgent MRI** — within 4-6 hours (same day)
2. **Serial exams** — q2-4h while awaiting imaging
3. **Neurology or neurosurgery consultation** — low threshold
4. **Document carefully** — CES is high medicolegal risk

**If MRI negative:**
• Observation 6-12 hours with serial exams
• Clear discharge instructions with red flags
• Return precautions in writing
• Follow-up with spine specialist within 1 week

**If ANY worsening** → upgrade to emergent workup [1][3]`,citation:[1,3],next:"ces-disposition",summary:"Urgent MRI 4-6hrs, exams q2-4h — upgrade if worse"},{id:"ces-low-suspicion",type:"result",module:5,title:"Low Suspicion — Outpatient Management",body:`**Low suspicion criteria (ALL must be present):**
• ✅ Unilateral leg pain only
• ✅ Normal rectal tone
• ✅ Intact BCR (if tested)
• ✅ Normal PVR (<100-200 mL)
• ✅ No saddle anesthesia
• ✅ No bladder/bowel symptoms
• ✅ Able to ambulate

**Outpatient Management:**
• NSAIDs / acetaminophen for pain
• Activity as tolerated
• Physical therapy referral
• Spine clinic follow-up if symptoms persist >4-6 weeks

**MUST PROVIDE WRITTEN RETURN PRECAUTIONS:**

\uD83D\uDEA8 **Return immediately if:**
• Numbness around genitals or bottom (saddle area)
• Difficulty urinating or loss of bladder control
• Loss of bowel control
• Weakness in BOTH legs
• Worsening or new symptoms

**Document that patient understands** and received written instructions [1]`,recommendation:"Discharge with strict return precautions. Written red flag instructions mandatory. Spine clinic follow-up if persistent symptoms.",citation:[1],summary:"Unilateral + intact + normal PVR = outpatient + written precautions"},{id:"ces-disposition",type:"question",module:6,title:"Disposition Planning",body:"**Disposition based on workup results:**",options:[{label:"CES confirmed — surgery",description:"Compression on imaging, neurosurgery consulted",next:"ces-surgery",urgency:"critical"},{label:"Admit for observation",description:"Negative imaging but concerning exam",next:"ces-observation"},{label:"Discharge with precautions",description:"Low suspicion, reassuring exam and imaging",next:"ces-low-suspicion"},{label:"Transfer",description:"No neurosurgery capability at this facility",next:"ces-transfer"}],citation:[1],summary:"Confirmed=surgery, concerning=admit, low=written precautions"},{id:"ces-observation",type:"result",module:6,title:"Admission for Observation",body:`**Indications for observation despite negative imaging:**
• High clinical suspicion with negative MRI
• Equivocal exam findings
• Unable to obtain MRI (CT only available)
• Patient unreliable for return precautions

**Observation Protocol:**
• Serial neuro exams q4-6h
• Strict I/O with bladder scans
• Low threshold for repeat imaging
• Neurology consultation
• Upgrade to emergent workup if ANY deterioration

**Duration:**
• Minimum 12-24 hours
• Until confident CES excluded or alternative diagnosis made`,recommendation:"Admit to monitored bed. Serial neuro exams q4-6h. Bladder scans. Low threshold for repeat MRI. Neurology consult.",citation:[1,6],summary:"Neuro q4-6h, bladder scans, repeat MRI threshold low"},{id:"ces-transfer",type:"result",module:6,title:"Transfer to Neurosurgical Center",body:`**When to transfer:**
• CES confirmed or highly suspected
• No neurosurgery at this facility
• No MRI available and high clinical suspicion

**Pre-transfer:**
1. Stabilize patient
2. Place Foley catheter (document sensation)
3. Start steroids if indicated
4. Pain control
5. NPO for potential surgery
6. Send all imaging with patient

**Communication:**
• Direct physician-to-physician handoff
• Emphasize time-sensitivity (surgery <24h goal)
• Confirm accepting neurosurgeon

**Do NOT delay transfer** for additional workup if CES is suspected and no surgical capability [7]`,recommendation:"Emergent transfer to neurosurgical center. Foley placed, steroids given if indicated, imaging sent. Direct MD-to-MD handoff.",citation:[7],summary:"Transfer no neurosurg — Foley, steroids, MD handoff"},{id:"ces-pitfalls",type:"info",module:6,title:"Common ED Pitfalls",body:`**How CES Gets Missed:**

| Pitfall | Solution |
|---------|----------|
| Don't ask about bladder/bowel | Mandatory screening ALL back pain |
| Miss saddle anesthesia | Always test perineal sensation |
| Rely on normal PVR | 50% of CES-I have PVR <200 mL |
| "Just chronic back pain" | Escalate NEW symptoms in chronic patients |
| Wait for MRI result to call surgery | Parallel process — call while imaging |
| Negative exam = no CES | Symptoms trump exam; no single finding excludes |
| Discharge without written precautions | Always document red flags given |

**Medicolegal Reality:**
• CES is one of the most common causes of spinal malpractice suits
• Documentation of screening questions is protective
• "I asked and patient denied" is better than nothing documented
• Low threshold for imaging in equivocal cases [1][3]`,citation:[1,3],next:"ces-start",summary:"Not asking bladder/bowel = top spinal malpractice cause",skippable:!0}],c=["Recognition & Red Flags","Physical Examination","Imaging","Classification & Surgery","Intermediate/Low Suspicion","Disposition & Pitfalls"],d=[{num:1,text:"GIRFT (Getting It Right First Time) Cauda Equina Syndrome Pathway. NHS England. 2023."},{num:2,text:"Todd NV. Guidelines for cauda equina syndrome. Red flags and white flags. Systematic review and implications for triage. Br J Neurosurg. 2017;31(3):336-339."},{num:3,text:"Woodfield J, et al. Diagnosis and management of suspected cauda equina syndrome: Assessment and early investigation systematic review. Eur Spine J. 2025."},{num:4,text:"Fairbank J, et al. Physical examination predictive value for cauda equina syndrome. PMC. 2022."},{num:5,text:"Karsy M, et al. Optimized CT protocol for cauda equina syndrome triage. AJNR. 2024."},{num:6,text:"Korse NS, et al. Characteristics of 256 patients with cauda equina syndrome. Eur Spine J. 2023."},{num:7,text:"EMDocs. Cauda equina syndrome: Why do we miss it? How to improve. emDocs.net. 2024."}];export{b as CAUDA_EQUINA_NODES,c as CAUDA_EQUINA_MODULE_LABELS,a as CAUDA_EQUINA_CRITICAL_ACTIONS,d as CAUDA_EQUINA_CITATIONS};
