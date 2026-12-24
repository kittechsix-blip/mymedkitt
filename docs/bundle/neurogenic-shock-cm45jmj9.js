import"./shared-qab3xfew.js";var a=[{text:"Neurogenic shock is a DIAGNOSIS OF EXCLUSION — rule out hemorrhage FIRST",nodeId:"neuro-shock-rule-out"},{text:"Norepinephrine is FIRST-LINE — has both α and β activity for BP AND heart rate",nodeId:"neuro-shock-vasopressors"},{text:"AVOID phenylephrine monotherapy — pure α causes reflex bradycardia, worsens existing bradycardia",nodeId:"neuro-shock-avoid-phenyl"},{text:"MAP target per 2024 guideline: lower limit 75-80, upper 90-95 mmHg for 3-7 days (≥85 common in practice); priority is avoiding hypotension",nodeId:"neuro-shock-map-targets"},{text:"Spinal shock ≠ neurogenic shock: spinal shock is areflexia (neurologic), neurogenic shock is hypotension (hemodynamic)",nodeId:"spinal-shock-definition"}],b=[{id:"neuro-shock-start",type:"question",module:1,title:"Neurogenic Shock vs Spinal Shock",body:`**These are DIFFERENT entities that can coexist:**

| Term | Type | Definition |
|------|------|------------|
| **Neurogenic Shock** | Hemodynamic | Distributive shock from loss of sympathetic tone |
| **Spinal Shock** | Neurologic | Transient loss of all function below lesion |

**Neurogenic Shock Classic Triad:**
1. ❤️ **Hypotension** — peripheral vasodilation, ↓SVR
2. \uD83E\uDEC0 **Bradycardia** — unopposed vagal tone
3. \uD83C\uDF21️ **Hypothermia** — loss of thermoregulation

⚠️ **Usually requires lesion at T6 or ABOVE**, and it is uncommon at presentation: about 19% of cervical and 7% of thoracic cord injuries have neurogenic shock in the ED (Guly 2008). Hypotension is hemorrhage until proven otherwise.

Related: [Autonomic Dysreflexia](#/tree/autonomic-dysreflexia)

Related: [ATLS: neurogenic shock vs spinal shock](#/tree/atls/node/atls-ns-vs-ss).`,options:[{label:"Hypotension + bradycardia in spinal injury",description:"Suspected neurogenic shock",next:"neuro-shock-rule-out",urgency:"critical"},{label:"Flaccid paralysis + areflexia",description:"Spinal shock (neurologic)",next:"spinal-shock-definition"},{label:"Review pathophysiology",description:"Understanding the mechanisms",next:"neuro-shock-patho"}],citation:[1,2],calculatorLinks:[{id:"neuro-shock-ddx",label:"Shock DDx"}],summary:"Differentiate neurogenic (hemodynamic: hypotension + bradycardia + hypothermia, T6+) from spinal shock (neurologic: areflexia)"},{id:"neuro-shock-patho",type:"info",module:1,title:"Neurogenic Shock Pathophysiology",body:`**Sympathetic Nervous System Disruption**

**Anatomy:**
• Preganglionic sympathetic neurons: **T1-L2**
• Cardiac sympathetic innervation: **T1-T5**
• Injuries at/above **T6** cause neurogenic shock

**Mechanism:**
1. Loss of descending sympathetic tracts
2. Peripheral vasodilation (↓SVR)
3. Venous pooling → ↓venous return → ↓cardiac output
4. Unopposed vagal tone → bradycardia
5. Loss of cutaneous vasoconstriction → hypothermia

**Clinical Presentation:**

| Feature | Neurogenic | Hypovolemic |
|---------|------------|-------------|
| Heart rate | ↓ Bradycardia | ↑ Tachycardia |
| Skin | Warm, dry, pink | Cool, pale, clammy |
| SVR | ↓ Low | ↑ High |
| Cap refill | Normal/brisk | Delayed |

**Key:** Warm extremities + bradycardia = think neurogenic [1][2]`,citation:[1,2],next:"neuro-shock-start",summary:"Loss of sympathetic T1-L2 tracts causes vasodilation, venous pooling, unopposed vagal bradycardia, and hypothermia",skippable:!0},{id:"neuro-shock-rule-out",type:"info",module:2,title:"⚠️ Rule Out Hemorrhage FIRST",body:`**NEUROGENIC SHOCK IS A DIAGNOSIS OF EXCLUSION**

\uD83D\uDD34 **The most dangerous mistake:** Missing hemorrhage masked by neurogenic shock.

**Why it's dangerous:**
• Trauma patients often have BOTH spinal injury AND hemorrhage
• Neurogenic shock masks tachycardia — no "warning sign" of bleeding
• Hypotension + bradycardia does NOT rule out hemorrhage

**Required workup BEFORE attributing to neurogenic shock:**

| Study | Looking For |
|-------|-------------|
| **E-FAST** | Intra-abdominal/pericardial blood |
| **Pelvic XR** | Pelvic fracture with hemorrhage |
| **CXR** | Hemothorax |
| **Physical exam** | Long bone fractures, external bleeding |
| **Labs** | Hgb, lactate, base deficit |

**Only after excluding hemorrhage → proceed with neurogenic shock management** [1][3]`,citation:[1,3],calculatorLinks:[{id:"neuro-shock-hemorrhage-check",label:"Hemorrhage Checklist"}],next:"neuro-shock-fluid",summary:"Neurogenic shock is diagnosis of EXCLUSION — complete E-FAST, pelvic XR, CXR, exam, and labs before attributing to neurogenic",safetyLevel:"critical"},{id:"neuro-shock-fluid",type:"info",module:3,title:"Fluid Resuscitation — Be Cautious",body:`**Patients are VASODILATED, not volume depleted**

**Approach:**
• **Small boluses:** 250-500 mL NS with reassessment
• **Maximum initial:** 1-2 L before vasopressors
• **UOP goal:** >30 mL/hr

**Avoid:**
❌ Hypotonic fluids (D5W, 0.45% NS)
❌ Aggressive crystalloid resuscitation

**Why not aggressive fluids?**
• Risk of pulmonary edema
• Risk of worsening spinal cord edema
• Dilutional anemia/coagulopathy in polytrauma
• Does NOT fix the underlying vasodilation

**Key:** If hypotension persists after 1-2L → **START VASOPRESSORS EARLY** [1][4]`,citation:[1,4],next:"neuro-shock-vasopressors",summary:"Patients are vasodilated not volume-depleted — limit crystalloid to 1-2L then start vasopressors early",safetyLevel:"warning"},{id:"neuro-shock-vasopressors",type:"info",module:3,title:"Vasopressor Selection",body:`**FIRST LINE: NOREPINEPHRINE** ✅

**Why preferred:**
• Combined **α₁** (vasoconstriction) + **β₁** (chronotropic)
• Addresses BOTH hypotension AND bradycardia
• Best evidence for improved spinal cord perfusion

**Dosing:**
| Parameter | Value |
|-----------|-------|
| Start | 0.05-0.1 mcg/kg/min |
| Titrate | Every 5-15 min |
| Range | 0.05-2 mcg/kg/min |
| Target | MAP at least 75-80 mmHg, not above 90-95 [6] |

**SECOND LINE OPTIONS:**

[Epinephrine](#/drug/epinephrine/symptomatic bradycardia) — if prominent bradycardia
• Better chronotropic effect
• Push-dose: 10-20 mcg IV for profound hypotension

[Dopamine](#/drug/dopamine/cardiogenic shock) — if NE unavailable
• 5-20 mcg/kg/min
• Less effective, higher complication rate

[Vasopressin](#/drug/vasopressin/refractory shock) — adjunct for refractory cases
• 0.03-0.04 units/min
• Pure vasoconstrictor (no chronotropic effect) [1][4][5]`,citation:[1,4,5,6],calculatorLinks:[{id:"neuro-shock-pressor-calc",label:"Pressor Dosing"}],next:"neuro-shock-avoid-phenyl",summary:"Norepinephrine first-line (alpha + beta for BP and HR) — start 0.05-0.1 mcg/kg/min, MAP at least 75-80 (2024)"},{id:"neuro-shock-avoid-phenyl",type:"info",module:3,title:"\uD83D\uDEAB AVOID Phenylephrine Monotherapy",body:`**Phenylephrine is CONTRAINDICATED as sole agent**

**Why:**
• Pure **α₁ agonist** — NO β activity
• Causes **reflex bradycardia** (baroreceptor-mediated)
• **WORSENS** the already-present bradycardia

**The problem:**
↑ BP from α → baroreceptors sense hypertension → reflex ↓HR → patient more bradycardic

**When phenylephrine might be acceptable:**
• Lower thoracic injuries (below T6) where bradycardia is less prominent
• MUST co-administer atropine to maintain HR 60-100
• Even then, norepinephrine is preferred

**Bottom Line:**
\uD83D\uDEAB Phenylephrine monotherapy
✅ Norepinephrine first-line [1][4]`,citation:[1,4],next:"neuro-shock-bradycardia",summary:"Phenylephrine pure alpha causes reflex bradycardia — WORSENS existing bradycardia in neurogenic shock",safetyLevel:"critical"},{id:"neuro-shock-bradycardia",type:"info",module:4,title:"Bradycardia Management",body:`**Target HR:** >60 bpm with adequate perfusion

**FIRST LINE: Anticholinergics**

**Atropine:**
• **Dose:** 1 mg IV bolus, repeat q3-5 min for symptomatic bradycardia
• **Max:** 3 mg total
• Often inadequate in neurogenic shock

**Glycopyrrolate:**
• Alternative to atropine
• 0.1-0.2 mg IV
• Less CNS penetration

**SECOND LINE (Refractory):**

**Methylxanthines:**
• Aminophylline IV for acute management
• Theophylline PO for ongoing
• For atropine-refractory bradycardia

**Isoproterenol:**
• Pure β-agonist
• Targeted chronotropic effect
• 2-10 mcg/min IV infusion

**Pacing:**
• Transcutaneous for immediate stabilization
• Transvenous for sustained symptomatic bradycardia [1][5]`,citation:[1,5,10],calculatorLinks:[{id:"neuro-shock-brady-protocol",label:"Brady Protocol"}],next:"neuro-shock-map-targets",summary:"Atropine 1 mg IV q3-5 min (max 3 mg) first-line for bradycardia — aminophylline or isoproterenol if refractory, pacing for sustained"},{id:"neuro-shock-map-targets",type:"info",module:5,title:"MAP Targets — Critical for Outcomes",body:`**2024 AO Spine / Praxis Guideline (Kwon et al.) — Hemodynamic Targets:**

| Parameter | Target | Duration |
|-----------|--------|----------|
| **MAP lower limit** | **75-80 mmHg** | 3-7 days |
| **MAP upper limit** | **90-95 mmHg** | 3-7 days |

**What changed:** The old 2013 AANS/CNS target was a narrow **85-90 mmHg** for 7 days. The 2024 GRADE update **broadened the range** (lower 75-80, upper 90-95) for **3-7 days** because the narrow 5-mmHg band was impractical and the supporting evidence is very-low quality (weak recommendation). Many centers default to **MAP ≥85** in practice.

**Why this matters:**
• Avoiding hypotension is the priority — even transient MAP dips in the first 72h are associated with worse neurologic recovery
• Secondary injury from hypoperfusion is PREVENTABLE

**Vasopressor choice:** The 2024 guideline made **no formal vasopressor recommendation** (evidence gap). Norepinephrine remains the common practical first-line; dopamine carries higher complication rates, especially in the elderly.

**Monitoring:**
• Arterial line for continuous MAP monitoring
• Hourly neuro checks
• UOP >30 mL/hr
• Lactate trending

**Duration:** augment for **3-7 days** post-injury (strongest signal in first 72h) [1][6]`,citation:[1,6],calculatorLinks:[{id:"neuro-shock-map-calc",label:"MAP Calculator"}],next:"neuro-shock-ancillary",summary:"MAP target (2024 AO Spine/Praxis): at least 75-80 mmHg, no higher than 90-95 mmHg, for 3-7 days. Avoid hypotension, use arterial line",safetyLevel:"critical"},{id:"neuro-shock-ancillary",type:"info",module:5,title:"Ancillary Management",body:`**Temperature Management:**
• Poikilothermia common — cannot regulate temperature
• Active rewarming for hypothermia
• Temperature-sensing Foley for monitoring
• Avoid hyperthermia (worsens secondary injury)

**VTE Prophylaxis:**
• Up to **40% DVT risk** in SCI
• LMWH or UFH within 72 hours (24h post-op if surgery)
• SCDs/compression stockings
• IVC filters NOT routinely recommended

**Steroids:**
\uD83D\uDEAB **NOT RECOMMENDED**
• No Level I/II evidence of benefit
• Increased complications (infection, GI bleed)
• AANS/CNS: "strongly discouraged"

**Spine Immobilization:**
• Rigid collar (Miami J)
• Log-roll precautions
• Backboard removal ASAP (pressure injury risk)

**See also:** [Cervical Spine Injuries](/consult/cervical-spine) for imaging, clearance, and injury classification [1][7]`,citation:[1,7],next:"spinal-shock-definition",summary:"VTE prophylaxis within 72h (40% DVT risk), active rewarming, NO steroids (strongly discouraged), spine immobilization"},{id:"spinal-shock-definition",type:"info",module:6,title:"Spinal Shock — Neurologic Phenomenon",body:`**Definition:**
Transient loss of ALL spinal cord function below the level of injury:
• Motor function → **flaccid paralysis**
• Sensory function → **anesthesia**
• Reflex activity → **areflexia**
• Autonomic function → **loss of bladder/bowel/vascular tone**

⚠️ **NOT a circulatory shock state** — different from neurogenic shock

**Duration:** Days to weeks (average 4-12 weeks)

**Clinical Features:**
• Flaccid (not spastic) paralysis
• Absent deep tendon reflexes
• Absent Babinski
• Absent bulbocavernosus reflex
• Urinary retention
• Paralytic ileus [2][8]`,citation:[2,8],next:"spinal-shock-phases",summary:"Spinal shock is transient loss of ALL cord function below lesion — flaccid paralysis, areflexia, not circulatory shock",skippable:!0},{id:"spinal-shock-phases",type:"info",module:6,title:"Four Phases of Spinal Shock",body:`**Evolution of Spinal Shock:**

| Phase | Timing | Characteristics |
|-------|--------|----------------|
| **1** | 0-24 hours | Areflexia; motor neuron hyperpolarization |
| **2** | 1-3 days | Initial reflex return; denervation supersensitivity |
| **3** | 4 days - 1 month | DTRs return; Babinski may appear |
| **4** | 1-12 months | Hyperreflexia, spasticity; autonomic dysreflexia |

**Pattern of Reflex Return:**
1. Delayed plantar reflex (DPR) — first
2. **Bulbocavernosus reflex (BCR)** — typically 1-3 days
3. Cremasteric reflex
4. Ankle jerk, knee jerk — later (weeks)

**Bulbocavernosus Reflex:**
• Squeeze glans/clitoris or tug Foley → anal sphincter contracts
• Return indicates end of spinal shock phase
• ⚠️ **No prognostic value** for neurologic recovery (2023 NACTN data) [2][8][9]`,citation:[2,8,9],next:"spinal-shock-prognosis",summary:"Four phases over weeks-months — BCR returns 1-3 days marking end of spinal shock, NO prognostic value for recovery",skippable:!0},{id:"spinal-shock-prognosis",type:"info",module:6,title:"Spinal Shock & Prognosis",body:`**Why Spinal Shock Matters for Prognosis:**

**During spinal shock:**
• Cannot reliably determine permanent vs temporary deficits
• Must wait for resolution to assess true injury extent

**After spinal shock resolves:**

**SACRAL SPARING = INCOMPLETE INJURY = Better Prognosis**

Look for:
• Preserved perianal sensation
• Voluntary toe flexion
• Rectal tone present

**Complete Injury (no sacral sparing):**
• Poor prognosis for motor recovery below level
• <5% regain meaningful function

**Incomplete Injury (sacral sparing present):**
• Better prognosis
• May recover significant function
• Central cord syndrome best prognosis

**See also:** [Cervical Spine Injuries](/consult/cervical-spine) → SCI Syndromes module for detailed syndrome descriptions [2][8]`,citation:[2,8],next:"neuro-shock-disposition",summary:"Sacral sparing (perianal sensation, toe flexion, rectal tone) = incomplete injury = better prognosis; cannot assess during spinal shock"},{id:"neuro-shock-disposition",type:"question",module:7,title:"Disposition",body:`**All patients with neurogenic shock require ICU admission**

**ICU Criteria:**
• Vasopressor requirement
• MAP augmentation protocol
• High cervical injury (C2-C4) — respiratory monitoring
• Continuous cardiac monitoring (arrhythmia risk)
• Potential for decompensation

**Consults:**
□ Neurosurgery or Orthopedic Spine — EMERGENT
□ PM&R for rehab planning
□ Respiratory therapy (C2-C4 injuries) [1]`,options:[{label:"ICU admission checklist",description:"Orders and monitoring",next:"neuro-shock-icu-checklist"},{label:"Review C-spine injury management",description:"Link to cervical spine consult",next:"neuro-shock-cspine-link"}],citation:[1],summary:"All neurogenic shock requires ICU — vasopressors, MAP protocol, high C-spine respiratory monitoring, emergent spine consult"},{id:"neuro-shock-icu-checklist",type:"info",module:7,title:"ICU Admission Checklist",body:`**Orders for Neurogenic Shock ICU Admission:**

**Monitoring:**
□ Continuous arterial line (MAP monitoring)
□ Continuous telemetry
□ Temperature probe Foley
□ Q1h neuro checks
□ Strict I/Os

**Hemodynamics:**
□ MAP goal at least 75-80 mmHg, no higher than 90-95 mmHg (2024 guideline) [6]
□ Norepinephrine infusion (first-line)
□ Atropine 1 mg IV q3-5 min PRN for symptomatic bradycardia, max 3 mg [10]
□ Push-dose epi at bedside

**General:**
□ Foley catheter (neurogenic bladder)
□ NG tube (paralytic ileus common)
□ DVT prophylaxis within 72h
□ Bowel regimen
□ Log-roll precautions
□ Pressure injury prevention (turn Q2h)

**Avoid:**
❌ Phenylephrine monotherapy
❌ Steroids
❌ Excessive fluid resuscitation

**Consults:**
□ Neurosurgery/Spine — STAT
□ PM&R`,citation:[1,6,10],next:void 0,summary:"ICU orders: arterial line MAP 75-80 to 90-95, NE infusion, atropine PRN, DVT prophylaxis, Foley, NG tube, avoid phenylephrine/steroids"},{id:"neuro-shock-cspine-link",type:"info",module:7,title:"Related: Cervical Spine Injuries",body:`**For comprehensive C-spine injury management, see:**

\uD83D\uDCCB **[Cervical Spine Injuries Consult](/consult/cervical-spine)**

**Covers:**
• Clinical decision rules (CCR, NEXUS)
• Imaging strategy (CT, MRI)
• Upper C-spine injuries (Jefferson, odontoid, hangman's)
• Subaxial injuries (SLIC score)
• **Spinal cord syndromes** (central cord, Brown-Séquard, etc.)
• C-spine clearance protocols
• Pediatric considerations (PECARN, SCIWORA)

**Quick Links Within C-Spine Consult:**
• SCI Syndromes module
• SCI Management module (steroids controversy, surgical timing)
• SLIC calculator for subaxial injuries`,citation:[1],next:void 0,summary:"Link to C-spine consult covering decision rules, imaging, SCI syndromes, clearance protocols, and pediatric considerations",skippable:!0},{id:"neuro-shock-pitfalls",type:"info",module:7,title:"Critical Pitfalls",body:`**Pitfall #1: MISSING HEMORRHAGE**
• Neurogenic shock is diagnosis of EXCLUSION
• Always complete FAST, pelvic XR, long bone assessment
• Bradycardia masks usual tachycardic response to bleeding

**Pitfall #2: FLUID OVERLOADING**
• Patients are vasodilated, NOT hypovolemic
• Max 1-2L crystalloid before vasopressors
• Aggressive fluids → pulmonary edema, spinal cord edema

**Pitfall #3: PHENYLEPHRINE MONOTHERAPY**
• Pure α causes reflex bradycardia
• WORSENS existing bradycardia
• Always use norepinephrine first-line

**Pitfall #4: INADEQUATE MAP TARGETS**
• Small differences (2-3 mmHg) affect outcomes
• Target at least 75-80 mmHg, no higher than 90-95 mmHg, for 3-7 days [6]
• Use arterial line for accurate monitoring

**Pitfall #5: ATTRIBUTING ALL HYPOTENSION TO NEUROGENIC**
• Not all hypotension in spinal injury is neurogenic
• Consider: hemorrhage, tension PTX, tamponade, medications
• Usually requires lesion at T6 or above [1][3]`,citation:[1,3,6],next:"neuro-shock-start",summary:"Five pitfalls: missing hemorrhage, fluid overload, phenylephrine monotherapy, inadequate MAP targets, assuming all hypotension is neurogenic",safetyLevel:"critical"}],c=["Recognition","Rule Out Hemorrhage","Fluids & Vasopressors","Bradycardia","MAP Targets","Spinal Shock","Disposition"],d=[{num:1,text:"Farkas J. Traumatic Spinal Cord Injury. IBCC/EMCrit. https://emcrit.org/ibcc/sci/. 2025."},{num:2,text:"StatPearls. Spinal Shock. https://www.ncbi.nlm.nih.gov/books/NBK448163/. 2024."},{num:3,text:"WikEM. Neurogenic Shock. https://wikem.org/wiki/Neurogenic_shock. 2024."},{num:4,text:"StatPearls. Neurogenic Shock. https://www.ncbi.nlm.nih.gov/books/NBK459361/. 2024."},{num:5,text:"emDocs. Neurogenic Shock Definition, Identification, and Management in the ED. 2023."},{num:6,text:"Kwon BK, Tetreault LA, Martin AR, et al. A Clinical Practice Guideline for the Management of Patients With Acute Spinal Cord Injury: Recommendations on Hemodynamic Management. Global Spine J. 2024;14(3_suppl):187S-211S. doi:10.1177/21925682231202348. (MAP lower 75-80, upper 90-95 mmHg, 3-7 days; weak recommendation, very-low evidence; no vasopressor recommendation.)"},{num:7,text:"Hurlbert RJ, et al. Pharmacological Therapy for Acute SCI. Neurosurgery. 2013;72 Suppl 2:93-105."},{num:8,text:"Ditunno JF, et al. Spinal Shock Revisited. Spinal Cord. 2004;42(7):383-95."},{num:9,text:"Ali M, et al. Bulbocavernosus Reflex Has No Prognostic Features During the Acute Evaluation of Spinal Cord Injuries. J Neurotrauma. 2023;40(17-18):1970-1975. doi:10.1089/neu.2022.0412."},{num:10,text:"Panchal AR, Bartos JA, Cabanas JG, et al. Part 3: Adult Basic and Advanced Life Support: 2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2020;142(16_suppl_2):S366-S468. doi:10.1161/CIR.0000000000000916. PMID 33081529 (Adult Bradycardia With a Pulse Algorithm: atropine first dose 1 mg, repeat every 3-5 min, maximum 3 mg)"}];export{b as NEUROGENIC_SHOCK_NODES,c as NEUROGENIC_SHOCK_MODULE_LABELS,a as NEUROGENIC_SHOCK_CRITICAL_ACTIONS,d as NEUROGENIC_SHOCK_CITATIONS};
