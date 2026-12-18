import"./shared-y27br542.js";var a=["Recognition","Ocular Assessment","Diagnosis","Medical Management","Escalation","Disposition"],b=[{id:"iih-start",type:"info",module:1,title:"Idiopathic Intracranial Hypertension (IIH)",body:`**Also known as:** Pseudotumor Cerebri

**Definition:** Elevated ICP (>25 cm H₂O) without identifiable cause, normal CSF composition, and normal neuroimaging.

**Classic Patient:**
• Obese woman of childbearing age (90%)
• Incidence 20/100,000 in obese women vs 1/100,000 general population

**Cardinal Symptoms:**

| Symptom | Frequency |
|---------|-----------|
| **Headache** | 90% — often positional, worse AM |
| **Pulsatile tinnitus** | 60% — "whooshing" with heartbeat |
| **Transient visual obscurations** | 70% — seconds, with posture change |
| **Diplopia** | 30% — CN VI palsy |
| **Visual loss** | Variable — can be permanent |

⚠️ **Vision loss is the major morbidity** — can be irreversible if untreated`,citation:[1,2],next:"iih-red-flags",summary:"IIH = elevated ICP without cause. Classic: obese woman with headache, pulsatile tinnitus, transient visual obscurations. Vision loss is main morbidity.",skippable:!0},{id:"iih-red-flags",type:"question",module:1,title:"Red Flags — Exclude Secondary Causes",body:`**Before diagnosing IIH, exclude secondary causes:**

\uD83D\uDEA8 **Emergent Etiologies:**
• Cerebral venous sinus thrombosis (CVST)
• Intracranial mass/tumor
• Meningitis/encephalitis
• Hydrocephalus

**Risk Factors for CVST:**
• Pregnancy/postpartum
• Oral contraceptives
• Hypercoagulable state
• Recent head trauma
• Infection (otitis, mastoiditis)

**Medications Causing Elevated ICP:**
• Vitamin A / retinoids
• Tetracyclines (doxycycline, minocycline)
• Growth hormone
• Lithium
• Corticosteroid withdrawal

Are red flags present?`,citation:[1,3],options:[{label:"Yes — Red Flags Present",next:"iih-secondary-workup",description:"Need urgent imaging/workup",urgency:"urgent"},{label:"No — Classic IIH Presentation",next:"iih-ocular-assessment",description:"Proceed to ocular assessment"}],summary:"Exclude CVST, mass, meningitis. Check medications (vitamin A, tetracyclines, steroids). CVST risk: OCP, pregnancy, hypercoagulable."},{id:"iih-secondary-workup",type:"result",module:1,title:"Secondary Cause Workup",body:`**Urgent Imaging Required:**

• **CT Head without contrast** — rule out mass, hydrocephalus, hemorrhage
• **MRV (or CTV)** — rule out cerebral venous sinus thrombosis
• **MRI Brain with contrast** — if mass suspected

**If CVST Confirmed:**
• Anticoagulation (even with hemorrhage in most cases)
• Neurology/neurosurgery consult
• ICU admission

**If Medication-Induced:**
• Stop offending agent
• Still needs ophthalmology evaluation
• May need bridge treatment for ICP

**Laboratory Workup:**
• CBC, CMP, coagulation studies
• Consider hypercoagulability panel if CVST`,recommendation:"Order CT Head + MRV to rule out secondary causes. If CVST confirmed, anticoagulate and admit. Neurology consult.",confidence:"definitive",citation:[1,3]},{id:"iih-ocular-assessment",type:"info",module:2,title:"Ocular Assessment — POCUS First",body:`**ACEP Core Application: Ocular Ultrasound**

Ocular POCUS is a core emergency ultrasound competency per ACEP 2023 guidelines.

**Two Key Findings:**

1. **Optic Nerve Sheath Diameter (ONSD)**
   • Measures elevated ICP non-invasively
   • Precedes papilledema by hours to days

2. **Optic Disc Elevation (ODE)**
   • Visualizes papilledema directly
   • ≥0.6 mm elevation = significant

**Advantages of POCUS:**
• Rapid (2-3 minutes)
• Non-invasive
• Can be done before CT/LP
• Real-time assessment
• Earlier detection than fundoscopy

**When to Use:**
• Suspected elevated ICP
• Headache with visual symptoms
• Unable to visualize fundus (small pupil, cataract)`,citation:[4,5,6],next:"iih-onsd-technique",summary:"Ocular POCUS is ACEP core competency. Measures ONSD (elevated ICP) and ODE (papilledema). Faster than fundoscopy, precedes papilledema.",skippable:!0},{id:"iih-onsd-technique",type:"info",module:2,title:"ONSD Measurement Technique",body:`**Equipment:**
• High-frequency linear probe (7.5-12 MHz)
• Tegaderm over closed eye (optional)
• Generous ultrasound gel

**Technique — "Remember 3×5":**

1. Patient supine, eyes closed, looking straight ahead
2. Place probe gently on closed eyelid (transverse)
3. Identify optic nerve as hypoechoic stripe behind globe
4. Measure **3 mm posterior** to the globe
5. Measure inner edge to inner edge of sheath
6. Repeat in **both eyes**, take **average**

**Interpretation:**

| ONSD | Interpretation |
|------|----------------|
| **<5 mm** | Normal |
| **5-6 mm** | Indeterminate — correlate clinically |
| **>6 mm** | Elevated ICP (>20 mmHg) |

**Diagnostic Accuracy (ONSD >5 mm):**
• Sensitivity: 88-100%
• Specificity: 63-95%

⚠️ **Measure both eyes** — unilateral findings may be artifact`,citation:[5,6,7],next:"iih-onsd-result",summary:"ONSD technique: 3mm behind globe, measure inner to inner. <5mm normal, 5-6mm indeterminate, >6mm elevated ICP. Check both eyes.",skippable:!0},{id:"iih-onsd-result",type:"question",module:2,title:"ONSD Measurement Result",body:`**Enter bilateral ONSD measurements:**

**Interpretation:**

| Average ONSD | Significance |
|--------------|--------------|
| **<5 mm** | Normal — low probability of elevated ICP |
| **5-6 mm** | Indeterminate — clinical correlation needed |
| **>6 mm** | Elevated — correlates with ICP >20 mmHg |

**Also assess for:**
• **Optic disc elevation** (ODE) ≥0.6 mm
• **Crescent sign** — fluid around optic nerve

**Note:** ONSD dilates before papilledema develops on fundoscopy.

What is the average ONSD?`,citation:[5,6],options:[{label:"ONSD >6 mm — Elevated",next:"iih-fundoscopy",description:"High probability elevated ICP",urgency:"urgent"},{label:"ONSD 5-6 mm — Indeterminate",next:"iih-fundoscopy",description:"Proceed to fundoscopy"},{label:"ONSD <5 mm — Normal",next:"iih-low-suspicion",description:"Low probability elevated ICP"}],summary:"ONSD >6mm = elevated ICP. 5-6mm indeterminate. <5mm normal. Always correlate with clinical picture."},{id:"iih-low-suspicion",type:"info",module:2,title:"Low Suspicion for Elevated ICP",body:`**ONSD <5 mm suggests normal ICP**

However, **ONSD has limitations:**
• Sensitivity 88-100% (not perfect)
• Prior optic nerve pathology may affect baseline
• Chronic elevated ICP may have normal ONSD

**Still Consider IIH if:**
• Classic symptoms (positional headache, pulsatile tinnitus)
• Transient visual obscurations
• Typical demographics (obese woman of childbearing age)

**Next Steps:**
• Fundoscopic exam if symptoms concerning
• Consider MRI/MRV to rule out secondary causes
• Outpatient neurology/ophthalmology follow-up if low suspicion

**Alternative Diagnoses to Consider:**
• Migraine (especially vestibular migraine)
• Tension-type headache
• Medication overuse headache
• Cervicogenic headache`,citation:[5,6],next:"iih-fundoscopy-optional",summary:"ONSD <5mm suggests normal ICP but not perfect. Consider fundoscopy if classic symptoms. Rule out other headache disorders.",skippable:!0},{id:"iih-fundoscopy-optional",type:"question",module:2,title:"Fundoscopic Examination",body:`**Fundoscopy remains gold standard for papilledema detection**

**Perform if:**
• Symptoms concerning despite normal ONSD
• Need to document baseline optic disc appearance
• Cannot perform adequate POCUS

**Papilledema Grading (Frisén Scale):**

| Grade | Findings |
|-------|----------|
| 0 | Normal |
| 1 | C-shaped halo, temporal blurring |
| 2 | Circumferential halo |
| 3 | Obscuration of vessels at disc |
| 4 | Total obscuration of vessels |
| 5 | Dome-shaped protrusion, obliteration of cup |

Fundoscopy result?`,citation:[1,8],options:[{label:"Papilledema Present",next:"iih-diagnosis",description:"Confirms elevated ICP"},{label:"Normal Fundoscopy",next:"iih-alternative-dx",description:"Consider other diagnoses"},{label:"Unable to Visualize",next:"iih-ophtho-consult",description:"Need ophthalmology for formal exam"}],summary:"Fundoscopy for papilledema grading. Frisén scale 0-5. Gold standard but requires expertise."},{id:"iih-fundoscopy",type:"info",module:2,title:"Fundoscopic Examination",body:`**ONSD elevated — now confirm with fundoscopy**

**Papilledema Features:**
• Blurred disc margins (starts nasal, progresses circumferentially)
• Elevated optic disc
• Obscuration of blood vessels at disc margin
• Venous engorgement
• Loss of spontaneous venous pulsations
• Peripapillary hemorrhages (later stage)

**Frisén Grading Scale:**

| Grade | Description |
|-------|-------------|
| 0 | Normal disc |
| 1 | C-shaped halo, temporal preserved |
| 2 | Circumferential halo, no obscuration |
| 3 | Partial vessel obscuration |
| 4 | Total vessel obscuration at disc |
| 5 | Dome-shaped, obliterated cup |

**Note:** Papilledema may lag behind ICP elevation by hours to days — ONSD is earlier marker.`,citation:[1,8],next:"iih-papilledema-result",summary:"Papilledema: blurred margins, elevated disc, venous engorgement. Frisén scale 0-5. ONSD rises before papilledema develops.",skippable:!0},{id:"iih-papilledema-result",type:"question",module:2,title:"Papilledema Status",body:`**Fundoscopy findings:**

Papilledema is present if ANY of:
• Blurred disc margins
• Elevated optic disc
• Obscured vessels at disc margin
• Peripapillary hemorrhages

**Important:** Absence of papilledema does NOT rule out IIH
• "IIH without papilledema" (IIHWOP) is recognized
• ONSD elevation may precede papilledema
• ~5% of IIH patients lack papilledema

Papilledema present?`,citation:[1,2],options:[{label:"Yes — Papilledema Confirmed",next:"iih-diagnosis",description:"Proceed to formal diagnosis"},{label:"No — But ONSD Elevated",next:"iih-diagnosis",description:"Still concerning — proceed to diagnosis"},{label:"Uncertain — Need Expert Review",next:"iih-ophtho-consult",description:"Ophthalmology consult for formal evaluation"}],summary:"Papilledema confirms elevated ICP. Absence does not rule out IIH (IIHWOP exists). If ONSD elevated, proceed to diagnosis."},{id:"iih-ophtho-consult",type:"info",module:2,title:"Ophthalmology Consultation",body:`**Indications for Urgent Ophthalmology:**

• Cannot adequately visualize fundus
• Uncertain papilledema findings
• Need formal visual field testing
• Severe papilledema (Frisén 4-5)
• Rapid visual decline

**Ophthalmology Will Provide:**
• Dilated fundoscopic exam
• Formal papilledema grading
• Visual field testing (Humphrey perimetry)
• Optic nerve photography for baseline
• OCT if available

**Visual Fields are Critical:**
• Perimetric mean deviation (PMD) guides treatment intensity
• PMD determines mild vs moderate vs severe visual loss
• Serial testing monitors treatment response

**Timeline:**
• Severe vision loss → same-day ophthalmology
• Moderate concerns → within 24-48 hours
• Mild concerns → within 1 week`,citation:[1,9],next:"iih-diagnosis",summary:"Ophthalmology for formal fundus exam, visual fields, OCT. Visual field PMD guides treatment. Urgent if severe vision loss.",skippable:!0},{id:"iih-alternative-dx",type:"result",module:2,title:"Alternative Diagnosis",body:`**Normal ONSD + Normal Fundoscopy = IIH Unlikely**

**Consider Alternative Diagnoses:**

| Diagnosis | Features |
|-----------|----------|
| **Migraine** | Unilateral, throbbing, photo/phonophobia, nausea |
| **Tension headache** | Bilateral, band-like, non-pulsatile |
| **Medication overuse** | >15 days/month analgesic use |
| **Cervicogenic** | Neck-related, unilateral, occipital |
| **Cluster headache** | Unilateral, periorbital, autonomic features |
| **Low CSF pressure** | Positional (worse upright), may have leak history |

**Pulsatile Tinnitus DDx:**
• Venous hum (benign)
• AV fistula/malformation
• Glomus tumor
• Carotid stenosis/dissection

**If Symptoms Persist:**
• Consider outpatient MRI/MRV
• Neurology referral
• May need LP to definitively rule out elevated ICP`,recommendation:"IIH unlikely with normal ONSD and fundoscopy. Consider alternative headache diagnoses. Outpatient neurology follow-up if symptoms persist.",confidence:"recommended",citation:[1,2]},{id:"iih-diagnosis",type:"info",module:3,title:"Diagnostic Criteria — Modified Dandy/Friedman",body:`**IIH Diagnostic Criteria (Friedman 2013):**

**DEFINITE IIH — All Required:**

1. ✓ **Papilledema present**
2. ✓ **Normal neurologic exam** (except CN VI palsy)
3. ✓ **Normal neuroimaging** (MRI preferred, with MRV)
4. ✓ **Normal CSF composition**
5. ✓ **Elevated opening pressure:**
   • Adults: >25 cm H₂O
   • Children: >28 cm H₂O

**PROBABLE IIH:**
• Meets criteria 1-4 but OP 20-25 cm H₂O

**IIH WITHOUT PAPILLEDEMA (IIHWOP):**
• Meets criteria 2-5
• No papilledema BUT has CN VI palsy
• Requires additional supporting features:
   - Empty sella on MRI
   - Optic nerve sheath distension on MRI
   - Transverse sinus stenosis on MRV`,citation:[2,3],next:"iih-imaging",summary:"Definite IIH: papilledema + normal exam + normal MRI/MRV + normal CSF + OP >25 cmH₂O. IIHWOP requires additional MRI findings.",skippable:!0},{id:"iih-imaging",type:"info",module:3,title:"Neuroimaging",body:`**Required Before LP:**

**MRI Brain with MRV (preferred)** or CT/CTV:

**Purpose:**
• Rule out mass, hydrocephalus
• Rule out cerebral venous sinus thrombosis (CVST)
• Identify IIH-associated findings

**IIH Findings on MRI:**

| Finding | Sensitivity |
|---------|-------------|
| **Empty sella** | 70% |
| **Optic nerve sheath distension** | 45% |
| **Flattening of posterior globe** | 80% |
| **Transverse sinus stenosis** | 90% |
| **Tortuosity of optic nerve** | Variable |

**Note:** These findings SUPPORT but do not CONFIRM IIH — LP still required.

**If MRI Unavailable:**
• CT Head without contrast + CTV/CT venogram
• Less sensitive for IIH-associated findings
• Adequate for ruling out mass/CVST`,citation:[1,3],next:"iih-lp",summary:"MRI + MRV preferred. IIH findings: empty sella, ONSD on MRI, posterior globe flattening, transverse sinus stenosis. Rule out CVST.",skippable:!0},{id:"iih-lp",type:"info",module:3,title:"Lumbar Puncture",body:`**LP is Required for Definitive Diagnosis**

**Technique:**
• Patient in lateral decubitus position (most accurate OP)
• Legs extended (flexion falsely elevates OP)
• Measure opening pressure before removing fluid

**Opening Pressure Interpretation:**

| OP (cm H₂O) | Interpretation |
|-------------|----------------|
| <20 | Normal |
| 20-25 | Borderline (probable IIH if symptomatic) |
| **>25** | **Elevated (adult)** |
| >28 | Elevated (children) |

**CSF Analysis (must be normal for IIH):**
• Protein: normal
• Glucose: normal
• Cell count: normal
• Gram stain/culture: negative

**Therapeutic LP:**
• Remove 20-30 mL CSF
• Provides temporary symptom relief
• Can be diagnostic + therapeutic

⚠️ **If CSF abnormal** — not IIH, consider meningitis, carcinomatosis, etc.`,citation:[1,2],next:"iih-lp-result",summary:"LP confirms diagnosis: OP >25 cmH₂O with normal CSF composition. Therapeutic removal of 20-30mL for symptom relief.",skippable:!0},{id:"iih-lp-result",type:"question",module:3,title:"LP Results",body:`**Opening Pressure and CSF Results:**

**IIH Confirmed if:**
• OP >25 cm H₂O (adult) or >28 cm H₂O (child)
• Normal CSF composition (protein, glucose, cells)

**Opening Pressure Result:**`,citation:[2],options:[{label:"OP >25 + Normal CSF — IIH Confirmed",next:"iih-severity",description:"Proceed to severity assessment"},{label:"OP 20-25 + Normal CSF — Probable IIH",next:"iih-severity",description:"Borderline elevation, clinical correlation"},{label:"OP Normal or CSF Abnormal",next:"iih-not-iih",description:"IIH ruled out"}],summary:"OP >25 cmH₂O + normal CSF = definite IIH. OP 20-25 = probable IIH. Abnormal CSF = not IIH."},{id:"iih-not-iih",type:"result",module:3,title:"IIH Ruled Out",body:`**Diagnosis is NOT IIH**

**If CSF Abnormal:**
• Elevated protein → inflammatory, infectious, neoplastic
• Pleocytosis → meningitis, carcinomatosis
• Low glucose → bacterial/fungal meningitis, carcinomatosis

**If OP Normal with Papilledema:**
• Consider pseudopapilledema (optic disc drusen)
• Prior LP may have temporarily normalized pressure
• Repeat LP after recovery period

**Alternative Diagnoses:**
• CVST (should have been ruled out on MRV)
• Chronic meningitis
• Leptomeningeal carcinomatosis
• Sarcoidosis
• Optic disc drusen (pseudopapilledema)`,recommendation:"IIH ruled out. If CSF abnormal, evaluate for meningitis, carcinomatosis, or inflammatory process. Neurology consult for further workup.",confidence:"definitive",citation:[1,2]},{id:"iih-severity",type:"question",module:3,title:"Visual Severity Assessment",body:`**Visual function determines treatment urgency**

**Visual Field Testing (if available):**
• Perimetric Mean Deviation (PMD) from Humphrey VF

**Severity Classification:**

| Severity | PMD | Features |
|----------|-----|----------|
| **Mild** | -2 to -3.5 dB | Minimal visual field loss, low-grade papilledema |
| **Moderate** | -3.5 to -7 dB | Moderate VF loss, papilledema grade 2-3 |
| **Severe** | <-7 dB | Significant VF loss, high-grade papilledema |
| **Fulminant** | Rapid decline | Visual acuity loss, rapidly progressive |

**If Visual Fields Not Available:**
• Use visual acuity, papilledema grade, symptom severity
• Err on side of caution

What is the visual severity?`,citation:[9,10],options:[{label:"Mild Visual Loss",next:"iih-medical-mild",description:"PMD -2 to -3.5 dB or low-grade papilledema"},{label:"Moderate Visual Loss",next:"iih-medical-moderate",description:"PMD -3.5 to -7 dB or moderate papilledema"},{label:"Severe/Fulminant",next:"iih-escalation",description:"PMD <-7 dB, VA loss, or rapid decline",urgency:"critical"}],summary:"Visual severity guides treatment: mild = acetazolamide + weight loss, moderate = aggressive medical, severe/fulminant = urgent surgery."},{id:"iih-medical-mild",type:"info",module:4,title:"Medical Management — Mild Visual Loss",body:`**IIHTT Trial-Based Treatment:**

**1. Acetazolamide**

| Parameter | Recommendation |
|-----------|----------------|
| **Starting dose** | 500 mg PO BID (1 g/day) |
| **Target dose** | 2-4 g/day as tolerated |
| **IIHTT mean dose** | 2.5 g/day at 6 months |
| **Max dose** | 4 g/day |

**Common Side Effects:**
• Paresthesias (tingling hands/feet) — expected
• Fatigue
• Dysgeusia (metallic taste, carbonation tastes flat)
• GI upset, anorexia
• Hypokalemia — check BMP periodically

**2. Weight Loss**
• Target: 5-10% body weight reduction
• Low-sodium diet (reduces CSF production)
• IIHTT required lifestyle modification in all patients

**3. Headache Management**
• Topiramate 25-100 mg BID (alternative to acetazolamide, promotes weight loss)
• Avoid NSAIDs long-term (rebound)`,citation:[9,10,11],next:"iih-acetazolamide-dosing",summary:"Mild IIH: Acetazolamide 500mg BID, titrate to 2-4g/day. Weight loss 5-10%. IIHTT showed benefit with mean dose 2.5g/day.",skippable:!0},{id:"iih-acetazolamide-dosing",type:"info",module:4,title:"Acetazolamide Dosing Protocol",body:`**Starting & Titration:**

**Week 1:** 500 mg PO BID (1 g/day)
**Week 2:** Increase to 750 mg BID (1.5 g/day) if tolerated
**Week 3-4:** Increase to 1 g BID (2 g/day)
**Beyond:** Increase by 250-500 mg/week to max 4 g/day

**IIHTT Tolerability:**
• 89.5% tolerated ≥1 g/day
• 44% tolerated max dose (4 g/day)
• Mean tolerated dose: 2.5 g/day

**Contraindications:**
❌ Sulfonamide allergy (cross-reactivity possible)
❌ Severe hepatic/renal disease
❌ Hypokalemia (uncorrected)
❌ Adrenal insufficiency

**Monitoring:**
• BMP at 2-4 weeks (potassium, bicarb)
• Replete potassium as needed
• Watch for metabolic acidosis

**Alternatives:**
• Topiramate 25-100 mg BID (also causes weight loss)
• Furosemide 20-40 mg daily (less effective)`,citation:[10,11],calculatorLinks:[{id:"iih-acetazolamide-guide",label:"Acetazolamide Dosing",kind:"info"}],next:"iih-discharge-mild",summary:"Start 500mg BID, titrate by 250-500mg/week to 2-4g/day. Check BMP in 2-4 weeks. 89% tolerate ≥1g/day per IIHTT.",skippable:!0},{id:"iih-medical-moderate",type:"info",module:4,title:"Medical Management — Moderate Visual Loss",body:`**More Aggressive Approach Required:**

**1. Acetazolamide — Higher Doses**
• Start 500 mg PO QID (2 g/day) or 1 g BID
• Titrate rapidly to 3-4 g/day
• Consider IV acetazolamide 500 mg if severe symptoms

**2. Serial Therapeutic LPs**
• Remove 20-30 mL CSF per session
• Temporary relief, buys time for medications to work
• Can be done q1-3 days in acute setting

**3. Weight Loss Counseling**
• Dietary consultation
• Consider bariatric surgery referral if BMI >40

**4. Close Follow-Up**
• Visual fields within 1-2 weeks
• Ophthalmology follow-up within 1 week
• Neurology co-management

**If No Improvement in 2-4 Weeks:**
• Escalate to surgical intervention
• Consider optic nerve sheath fenestration
• Consider CSF shunting`,citation:[1,9,10],next:"iih-disposition-moderate",summary:"Moderate: Higher acetazolamide doses (2-4g/day), serial therapeutic LPs, close follow-up. Consider surgery if no improvement in 2-4 weeks.",skippable:!0},{id:"iih-escalation",type:"info",module:5,title:"Severe/Fulminant IIH — Urgent Intervention",body:`**Fulminant IIH is an Emergency**

**Definition:**
• Rapid visual decline over days to weeks
• Severe visual field loss (PMD <-7 dB)
• Visual acuity loss
• High-grade papilledema (Frisén 4-5)

**Immediate Actions:**

1. **Emergent Ophthalmology Consult**
2. **Emergent Neurosurgery Consult**
3. **IV Acetazolamide** 500 mg
4. **Therapeutic LP** — remove 30-40 mL CSF
5. **Admit to hospital**

**Surgical Options:**

| Procedure | Indication |
|-----------|------------|
| **Optic Nerve Sheath Fenestration (ONSF)** | Primarily visual symptoms, rapid vision loss |
| **VP/LP Shunt** | Primarily headache symptoms, failed ONSF |
| **Venous Sinus Stenting** | Transverse sinus stenosis with pressure gradient |

**ONSF:**
• Creates window in optic nerve sheath
• Immediate decompression of optic nerve
• ~90% stabilization/improvement of vision`,citation:[1,9,12],next:"iih-admit-severe",summary:"Fulminant IIH: emergent ophthalmology + neurosurgery. IV acetazolamide, therapeutic LP, admit. Surgical options: ONSF, VP shunt, venous stenting.",skippable:!0},{id:"iih-admit-severe",type:"result",module:5,title:"Admission — Severe/Fulminant IIH",body:`**Admission Required:**

**Admission Criteria:**
• Severe or rapidly progressive visual loss
• Visual acuity involvement
• High-grade papilledema (Frisén 4-5)
• Need for serial therapeutic LPs
• Surgical intervention planned

**Admission Orders:**
• Neuro checks q4h (visual acuity, pupil exam)
• Acetazolamide IV 500 mg q6h (or PO if tolerating)
• Therapeutic LP if not recently done
• Strict I/Os, daily weights
• Low-sodium diet
• Ophthalmology consult (urgent)
• Neurosurgery consult (if surgical candidate)

**Monitoring:**
• Daily visual acuity checks
• Visual field testing when able
• Serial fundoscopic exams

**Surgical Planning:**
• ONSF if vision primarily affected
• VP/LP shunt if headache predominant
• Venous stenting if gradient >8 mmHg on venogram`,recommendation:"ADMIT for severe/fulminant IIH. IV acetazolamide, therapeutic LP, urgent ophthalmology and neurosurgery consults. Consider emergent ONSF or shunting.",confidence:"definitive",citation:[1,9,12]},{id:"iih-discharge-mild",type:"result",module:6,title:"Discharge — Mild IIH",body:`**Discharge Criteria:**
✓ Mild visual loss only
✓ Stable symptoms
✓ Able to tolerate oral medications
✓ Close follow-up arranged
✓ Understands return precautions

**Discharge Medications:**
• Acetazolamide 500 mg PO BID (titrate to 2-4 g/day)
• Potassium supplementation PRN (20-40 mEq/day)

**Follow-Up:**
• Ophthalmology: 1-2 weeks (visual fields, fundus exam)
• Neurology: 2-4 weeks
• PCP: 1-2 weeks (BMP check, weight monitoring)

**Patient Education:**
• Weight loss is critical — 5-10% reduction target
• Low-sodium diet
• Expected side effects: tingling, taste changes, fatigue
• Stop carbonated beverages (taste flat)

**Return Immediately If:**
• Vision changes (blurring, field loss, double vision)
• Severe headache not relieved by medication
• Nausea/vomiting
• Weakness or numbness`,recommendation:"DISCHARGE with acetazolamide 500mg BID. Close ophthalmology (1-2 weeks) and neurology (2-4 weeks) follow-up. Weight loss counseling. Return for vision changes.",confidence:"definitive",citation:[1,9,10],calculatorLinks:[{id:"iih-acetazolamide-guide",label:"Acetazolamide Dosing",kind:"info"}]},{id:"iih-disposition-moderate",type:"question",module:6,title:"Disposition — Moderate Visual Loss",body:`**Moderate IIH — Disposition Decision**

**Consider Admission if:**
• Unable to arrange rapid follow-up
• Needs serial therapeutic LPs
• Not tolerating oral medications
• Concern for progression
• Social factors limiting compliance

**Discharge Possible if:**
• Stable symptoms after therapeutic LP
• Tolerating medications
• Ophthalmology follow-up within 3-5 days
• Reliable patient with good social support
• Clear return precautions understood

Disposition:`,citation:[1,9],options:[{label:"Admit — Close Monitoring Needed",next:"iih-admit-moderate",description:"Serial LPs, medication titration, close monitoring"},{label:"Discharge — Close Follow-Up Arranged",next:"iih-discharge-moderate",description:"Stable, reliable, follow-up in 3-5 days"}],summary:"Moderate IIH: consider admit if rapid follow-up unavailable or needs serial LPs. Discharge if stable with 3-5 day ophthalmology follow-up."},{id:"iih-admit-moderate",type:"result",module:6,title:"Admission — Moderate IIH",body:`**Admission for Observation and Treatment:**

**Indication:**
• Moderate visual loss requiring close monitoring
• Need for serial therapeutic LPs
• Medication titration
• Cannot arrange close outpatient follow-up

**Admission Orders:**
• Acetazolamide 500 mg PO QID (2 g/day) — titrate as tolerated
• Daily visual acuity and pupil checks
• Therapeutic LP q1-2 days PRN headache/symptoms
• BMP daily (monitor potassium, bicarb)
• Dietary consult — low-sodium, weight loss
• Ophthalmology consult for visual fields
• Neurology co-management

**Discharge Criteria:**
• Visual function stable or improving
• Tolerating oral acetazolamide ≥2 g/day
• Follow-up appointments confirmed
• Patient educated on return precautions`,recommendation:"ADMIT for moderate IIH. Acetazolamide 2 g/day, serial therapeutic LPs, daily visual checks. Ophthalmology and neurology consults. Discharge when stable.",confidence:"recommended",citation:[1,9]},{id:"iih-discharge-moderate",type:"result",module:6,title:"Discharge — Moderate IIH (Close Follow-Up)",body:`**Discharge with Very Close Follow-Up:**

**Discharge Medications:**
• Acetazolamide 500 mg PO TID-QID (1.5-2 g/day)
• Potassium 20-40 mEq PO daily

**CRITICAL Follow-Up:**
• Ophthalmology: **within 3-5 days** (visual fields mandatory)
• Neurology: within 1 week
• PCP: within 1 week (BMP, weight)

**Patient Contract:**
• Patient verbally confirms understanding of severity
• Clear return precautions documented
• Emergency contact information provided
• Family/support person aware of situation

**Return IMMEDIATELY If:**
• ANY vision changes (blurring, field loss, double vision, flashes)
• Severe headache not relieved by medication
• Vomiting
• Confusion or mental status changes
• Unable to take medications

**Low Threshold for Re-evaluation:**
• If ANY concern, return to ED`,recommendation:"DISCHARGE with acetazolamide 1.5-2 g/day. CRITICAL: Ophthalmology within 3-5 days. Low threshold for return. Document patient understanding of severity.",confidence:"recommended",citation:[1,9,10]}],c=[{num:1,text:"Friedman DI, et al. Diagnostic criteria for idiopathic intracranial hypertension. Neurology. 2013;81(13):1159-1165."},{num:2,text:"Markey KA, et al. Idiopathic intracranial hypertension: Update on diagnosis and management. PMC. 2020."},{num:3,text:"Mollan SP, et al. Idiopathic intracranial hypertension: consensus guidelines on management. J Neurol Neurosurg Psychiatry. 2018;89(10):1088-1100."},{num:4,text:"ACEP. Ultrasound Guidelines: Emergency, Point-of-care, and Clinical Ultrasound Guidelines in Medicine. 2023."},{num:5,text:"Ohle R, et al. Sonography of the Optic Nerve Sheath Diameter for Detection of Raised Intracranial Pressure. Ann Emerg Med. 2015;66(6):625-632."},{num:6,text:"StatPearls. Optic Nerve Sheath Ultrasound. NCBI Bookshelf. 2024."},{num:7,text:"Wilson JW, et al. Novice emergency physician ultrasonography of optic nerve sheath diameter compared to ophthalmologist fundoscopic evaluation for papilledema. JACEP Open. 2021;2(1):e12355."},{num:8,text:"Frisén L. Swelling of the optic nerve head: a staging scheme. J Neurol Neurosurg Psychiatry. 1982;45(1):13-18."},{num:9,text:"Wall M, et al. Effect of Acetazolamide on Visual Function in Patients With IIH and Mild Visual Loss: The IIHTT. JAMA. 2014;311(16):1641-1651."},{num:10,text:"Wall M, et al. The Idiopathic Intracranial Hypertension Treatment Trial: A Review of the Outcomes. Headache. 2017;57(8):1303-1310."},{num:11,text:"Shah DJ, et al. Safety and Tolerability of Acetazolamide in the IIHTT. J Neuroophthalmol. 2016;36(1):13-19."},{num:12,text:"Kalyvas A, et al. Stenting for Venous Sinus Stenosis in IIH: A Systematic Review. Neurosurgery. 2024."}],d=[{text:"ONSD >6mm = elevated ICP — ACEP core ocular POCUS application, measure 3mm behind globe",nodeId:"iih-onsd-technique"},{text:"Rule out CVST before diagnosing IIH — MRV mandatory, especially with risk factors",nodeId:"iih-red-flags"},{text:"Vision loss is the major morbidity — visual fields guide treatment intensity",nodeId:"iih-severity"},{text:"Acetazolamide 500mg BID to start, titrate to 2-4g/day per IIHTT",nodeId:"iih-acetazolamide-dosing"},{text:"Fulminant IIH = emergency — IV acetazolamide, therapeutic LP, emergent surgery consult",nodeId:"iih-escalation"},{text:"Weight loss 5-10% is critical adjunct — all IIH patients need lifestyle modification",nodeId:"iih-medical-mild"}];export{b as IIH_NODES,a as IIH_MODULE_LABELS,d as IIH_CRITICAL_ACTIONS,c as IIH_CITATIONS};
