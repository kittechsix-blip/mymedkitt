import"./shared-948kd5gs.js";var a=[{id:"pn-start",type:"question",module:1,title:"Peripheral Neuropathy — ED Evaluation",body:`[Steps Summary](#/info/pn-steps)

**ED Role in Peripheral Neuropathy:**
1. Identify emergencies (GBS, cord compression, vasculitis)
2. Rule out dangerous mimics
3. Determine workup urgency
4. Initiate symptomatic treatment

**Presentation Patterns:**
• **Symmetric distal** — most common, "stocking-glove"
• **Asymmetric/multifocal** — vasculitis, mononeuritis multiplex
• **Proximal weakness** — GBS, CIDP, myopathy

**First Question:** Are RED FLAGS present? [1][2]`,options:[{label:"Red flags present",description:"Acute, rapidly progressive, motor-predominant, autonomic",next:"pn-red-flags",urgency:"critical"},{label:"Subacute/chronic symptoms",description:"Gradual onset, sensory-predominant, stable",next:"pn-classification"},{label:"Uncertain — need more info",description:"Characterize the neuropathy first",next:"pn-classification"}],citation:[1,2],calculatorLinks:[{id:"gbs-fvc-nif",label:"FVC/NIF Calculator"},{id:"gbs-variants",label:"GBS Variants"}]},{id:"pn-red-flags",type:"info",module:1,title:"Red Flags — Emergent Workup Required",body:`**RED FLAGS requiring emergent evaluation:**

| Red Flag | Concern |
|----------|----------|
| **Acute onset** (<4 weeks) | GBS, cord compression, vasculitis |
| **Rapid progression** | GBS, malignancy, toxic |
| **Motor > sensory** | GBS, motor neuron disease |
| **Asymmetric pattern** | Vasculitis, radiculopathy, mononeuritis multiplex |
| **Autonomic symptoms** | GBS, diabetic autonomic, porphyria |
| **Respiratory symptoms** | GBS crisis — check FVC/NIF |
| **Bulbar symptoms** | GBS variants, botulism |
| **Bowel/bladder dysfunction** | Cord lesion, cauda equina |

**If ANY red flag present:**
• Admit or observe
• Neurology consult
• Consider LP, EMG/NCS
• Monitor respiratory function

**Respiratory Monitoring Thresholds:**
• FVC <20 mL/kg → high intubation risk
• NIF worse than −30 cmH2O → impending failure
• 20-30-40 Rule: FVC <20, NIF <30, decline >40% [2][3]`,citation:[2,3],next:"pn-emergent-workup",safetyLevel:"critical"},{id:"pn-classification",type:"question",module:2,title:"Classification — Pattern Recognition",body:`**Classify the neuropathy by:**

**1. Anatomic Distribution:**
• **Focal** — single nerve (carpal tunnel, peroneal)
• **Multifocal** — multiple nerves, asymmetric (vasculitis, DM)
• **Symmetric distal** — stocking-glove (most common)
• **Symmetric proximal** — GBS, CIDP, myopathy

**2. Fiber Type:**
• **Large fiber** — weakness, vibration/proprioception loss, areflexia
• **Small fiber** — pain, temperature loss, autonomic dysfunction
• **Mixed** — most common

**3. Tempo:**
• **Acute** — <4 weeks (GBS, toxic, porphyria)
• **Subacute** — 4-8 weeks (inflammatory, paraneoplastic)
• **Chronic** — >8 weeks (DM, hereditary, idiopathic)

**What is the dominant pattern?** [1]`,options:[{label:"Acute + motor-predominant",description:"Suspect GBS or mimic",next:"pn-gbs-pathway",urgency:"critical"},{label:"Symmetric distal sensory",description:"Classic polyneuropathy pattern",next:"pn-standard-workup"},{label:"Asymmetric / multifocal",description:"Vasculitis, radiculopathy, mononeuritis",next:"pn-asymmetric"},{label:"Small fiber predominant",description:"Pain/burning, normal strength/reflexes",next:"pn-small-fiber"}],citation:[1]},{id:"pn-asymmetric",type:"info",module:2,title:"Asymmetric / Multifocal Neuropathy",body:`**Asymmetric patterns suggest specific etiologies:**

**Mononeuropathy (single nerve):**
• Carpal tunnel (median)
• Ulnar neuropathy (elbow)
• Peroneal palsy (fibular head)
• Radiculopathy (dermatomal)

**Mononeuritis Multiplex (multiple nerves, asymmetric):**
• **Vasculitis** — PAN, RA, granulomatosis with polyangiitis
• **Diabetes** — diabetic amyotrophy
• **Infections** — Lyme, leprosy, HIV, HCV
• **Sarcoidosis**
• **Malignancy** — direct invasion, paraneoplastic

**Key Workup:**
• ESR, CRP (inflammation)
• ANCA, RF, ANA (vasculitis)
• HIV, Lyme, HCV serologies
• Glucose/HbA1c
• Consider nerve biopsy if vasculitis suspected

**Urgent neurology referral** — vasculitic neuropathy can progress rapidly and requires immunosuppression [1][4]`,citation:[1,4],next:"pn-standard-workup",safetyLevel:"warning"},{id:"pn-small-fiber",type:"info",module:2,title:"Small Fiber Neuropathy",body:`**Small Fiber Neuropathy (SFN):**

Affects Aδ and C fibers — pain/temperature sensation and autonomic function.

**Clinical Features:**
• Burning pain, allodynia, "pins and needles"
• Length-dependent (feet → hands)
• **Normal strength and reflexes**
• **Normal EMG/NCS** (tests large fibers only)
• Autonomic: sweating abnormalities, orthostatic intolerance, GI dysmotility

**Common Causes:**
• Diabetes/prediabetes (most common)
• Idiopathic (30-50%)
• Autoimmune (Sjögren, celiac, sarcoid)
• Infectious (HIV, HCV)
• Hereditary (Fabry disease, amyloidosis)
• Toxic (alcohol, chemotherapy)

**Diagnosis:**
• Skin biopsy (intraepidermal nerve fiber density) — gold standard
• Autonomic testing (QSART, tilt table)
• Standard EMG/NCS usually normal

**ED Role:**
• Initiate symptomatic treatment
• Outpatient neurology referral
• Screen for treatable causes (glucose, B12, TSH) [1][5]`,citation:[1,5],next:"pn-standard-workup"},{id:"pn-standard-workup",type:"info",module:3,title:"Standard ED Workup",body:`**Initial Laboratory Evaluation:**

**Tier 1 — Order on ALL patients:**
• CBC with differential
• Comprehensive metabolic panel
• **Fasting glucose** or **HbA1c**
• **TSH**
• **Vitamin B12**

**Tier 2 — If Tier 1 unrevealing:**
• SPEP with immunofixation (paraproteinemia)
• HIV
• Hepatitis B and C
• ESR/CRP
• RPR/VDRL

**Tier 3 — Specialist-guided:**
• Anti-ganglioside antibodies (GBS variants)
• Paraneoplastic panel
• Genetic testing (CMT, Fabry)
• Heavy metals (arsenic, lead, thallium)

**Diagnostic Yield (AAFP 2020):**
| Test | Yield |
|------|-------|
| Glucose abnormality | 11% |
| Abnormal SPEP | 9% |
| Low B12 | 3.6% |
| Abnormal TSH | 2% |

**25-46% remain idiopathic** after full workup [1]`,citation:[1],next:"pn-emg-decision"},{id:"pn-emg-decision",type:"question",module:3,title:"EMG/NCS — When to Order?",body:`**Electrodiagnostic Studies (EMG/NCS):**

Not routinely needed in ED, but consider urgent referral if:

**Indications for URGENT EMG/NCS:**
• Acute/rapidly progressive weakness
• Motor-predominant symptoms
• Suspicion for GBS or CIDP
• Asymmetric presentation
• Normal initial workup with persistent symptoms

**What EMG/NCS Tells You:**
• **Axonal vs demyelinating** — helps narrow differential
• **Severity and distribution** — confirms clinical pattern
• **Prognosis** — axonal worse than demyelinating

**Timing:**
• GBS: May be normal first 1-2 weeks
• Chronic neuropathy: Can schedule outpatient

**Does patient need urgent EMG/NCS?** [1][3]`,options:[{label:"Yes — acute/motor symptoms",description:"Arrange urgent neurology consult",next:"pn-emergent-workup"},{label:"No — chronic/sensory pattern",description:"Outpatient EMG acceptable",next:"pn-treatment"}],citation:[1,3]},{id:"pn-emergent-workup",type:"info",module:3,title:"Emergent Workup — Acute Neuropathy",body:`**Emergent Evaluation for Acute Neuropathy:**

**Bedside Respiratory Assessment:**
• **FVC** (Forced Vital Capacity) — most useful
  - <20 mL/kg or <1 L = high intubation risk
  - Decline >30% from baseline = concerning
• **NIF** (Negative Inspiratory Force)
  - Worse than −30 cmH2O = impending failure
• Check q4h if GBS suspected

**Lumbar Puncture:**
• **Classic GBS finding:** Albuminocytologic dissociation
  - Elevated protein (>45 mg/dL)
  - Normal cell count (<10 cells)
• May be normal in first week
• Also rules out infectious/malignant meningitis

**Labs:**
• Standard workup PLUS:
• Anti-ganglioside antibodies (GM1, GD1a, GQ1b)
• Consider stool for botulinum toxin
• Lyme serologies in endemic areas

**Imaging:**
• MRI spine if cord compression suspected
• CXR (aspiration risk, pulmonary function)

**Consults:**
• Neurology — emergent
• ICU if respiratory compromise [2][3][6]`,citation:[2,3,6],calculatorLinks:[{id:"gbs-fvc-nif",label:"FVC/NIF Calculator"},{id:"gbs-lp-interp",label:"LP Interpreter"},{id:"gbs-intubation",label:"Intubation Decision"}],next:"pn-gbs-pathway",safetyLevel:"critical"},{id:"pn-gbs-pathway",type:"question",module:4,title:"GBS vs Mimics — Critical Differentiation",body:`**Guillain-Barré Syndrome Features:**
• Acute ascending weakness (<4 weeks to nadir)
• Areflexia or hyporeflexia
• Symmetric involvement
• Recent infection (Campylobacter, CMV, EBV)
• Autonomic instability (HR, BP fluctuations)

**Key GBS Mimics to Exclude:**

| Mimic | Distinguishing Features |
|-------|-------------------------|
| **Transverse myelitis** | Sensory level, sphincter early |
| **Cord compression** | Back pain, sensory level, MRI+ |
| **Botulism** | Descending, pupil involvement |
| **Tick paralysis** | Look for tick, rapid reversal |
| **Hypokalemia** | Check K+, resolves with repletion |
| **Porphyria** | Abdominal pain, psychiatric, urine |
| **Myasthenia gravis** | Fatigable, ocular, no sensory |
| **Critical illness poly** | ICU setting, sepsis history |

**Does this fit GBS criteria?** [2][6]`,options:[{label:"Likely GBS",description:"Ascending, areflexic, symmetric",next:"pn-gbs-management",urgency:"critical"},{label:"Mimic suspected",description:"Features don't fit GBS",next:"pn-mimic-workup"},{label:"Uncertain",description:"Need more evaluation",next:"pn-emergent-workup"}],citation:[2,6],calculatorLinks:[{id:"gbs-egris",label:"EGRIS Score"},{id:"bot-ddx",label:"Botulism DDx"},{id:"mg-ice-test",label:"Ice Test (MG)"}]},{id:"pn-mimic-workup",type:"info",module:4,title:"GBS Mimic Workup",body:`**Targeted Workup by Suspected Mimic:**

**Spinal Cord Lesion:**
• MRI spine with contrast
• Look for sensory level on exam
• Cord compression = surgical emergency

**Botulism:**
• Descending paralysis (cranial → limbs)
• Dilated, poorly reactive pupils
• Dry mouth, constipation
• Stool for botulinum toxin
• Contact public health

**Tick Paralysis:**
• Ascending paralysis mimics GBS
• **Look for tick** — scalp, hairline, axilla, groin
• Rapid reversal (hours) after tick removal
• No sensory involvement typically

**Hypokalemia:**
• Check K+ — if <2.5, can cause weakness
• Resolves with potassium repletion
• ECG changes often present

**Porphyria:**
• Abdominal pain, psychiatric symptoms
• Urine porphyrins (spot and 24h)
• Autonomic instability

**Myasthenia Gravis:**
• Fatigable weakness
• Ptosis, diplopia, bulbar symptoms
• Ice pack test, AChR antibodies
• See [MG Consult](#/tree/myasthenia-gravis) [6]`,citation:[6],next:"pn-disposition"},{id:"pn-gbs-management",type:"result",module:4,title:"GBS — ED Management",body:`**Suspected GBS — Immediate Actions:**

**1. Airway/Respiratory Monitoring:**
• Serial FVC and NIF q4h minimum
• Intubation thresholds:
  - FVC <20 mL/kg or <1 L
  - NIF worse than −30 cmH2O
  - Rapid decline (>30% in hours)
  - Bulbar dysfunction with aspiration risk
• Early intubation preferred — RSI okay

**2. Autonomic Monitoring:**
• Continuous cardiac monitoring
• Watch for HR/BP lability
• Avoid medications that worsen dysautonomia

**3. Definitive Treatment (neurology-directed):**
• **IVIG** 0.4 g/kg/day × 5 days, OR
• **Plasmapheresis** (PLEX) 5 exchanges over 1-2 weeks
• Equally effective — IVIG more practical in most settings
• Steroids NOT effective in GBS

**4. Supportive Care:**
• DVT prophylaxis
• Pain management (neuropathic pain common)
• PT/OT early

**Disposition:** ICU admission for respiratory monitoring.

➡️ For detailed GBS management: [GBS Consult](#/tree/guillain-barre) [2][3][6]`,recommendation:"Admit to ICU. Serial respiratory monitoring (FVC/NIF q4h). Neurology consult for IVIG or plasmapheresis. Continuous cardiac monitoring for autonomic instability.",citation:[2,3,6],calculatorLinks:[{id:"gbs-ivig-plex",label:"IVIG vs PLEX"},{id:"gbs-fvc-nif",label:"FVC/NIF"},{id:"gbs-intubation",label:"Intubation Decision"}],safetyLevel:"critical"},{id:"pn-treatment",type:"info",module:5,title:"Symptomatic Treatment — Neuropathic Pain",body:`**First-Line Agents (all have similar efficacy):**

**Gabapentinoids:**
• [Gabapentin](#/drug/gabapentin/neuropathic-pain) 300 mg TID, titrate to 900-3600 mg/day
• [Pregabalin](#/drug/pregabalin/neuropathic-pain) 75 mg BID, titrate to 150-600 mg/day
• Onset: 1-2 weeks for full effect
• Adjust for renal function

**SNRIs:**
• Duloxetine 30-60 mg daily
• Venlafaxine ER 75-225 mg daily
• Also treats comorbid depression/anxiety

**TCAs:**
• Amitriptyline 10-25 mg qHS, titrate to 75-150 mg
• Nortriptyline preferred in elderly (less anticholinergic)
• Caution: cardiac effects, urinary retention

**Topical Options:**
• Lidocaine 5% patch (localized areas)
• Capsaicin 8% patch (specialist application)

**Second-Line:**
• Tramadol (weak opioid + SNRI)
• Opioids — LAST RESORT only [1][5]`,citation:[1,5],next:"pn-treat-cause"},{id:"pn-treat-cause",type:"info",module:5,title:"Treat Underlying Cause",body:`**Reversible Causes — Treat in ED if Identified:**

**B12 Deficiency:**
• Cyanocobalamin 1000 mcg IM × 1, then daily × 1 week
• Or high-dose oral (1000-2000 mcg daily)
• Recovery may take months

**Thiamine Deficiency:**
• [Thiamine](#/drug/thiamine/deficiency) 100-500 mg IV/IM
• Especially if alcohol use disorder
• Can mimic GBS (dry beriberi)

**Hypothyroidism:**
• Start levothyroxine (outpatient usually)
• Neuropathy improves slowly with treatment

**Diabetes/Prediabetes:**
• Tight glycemic control slows progression
• Does not reverse existing damage
• Screen ALL neuropathy patients for DM

**Toxic Exposure:**
• Remove offending agent
• Alcohol cessation
• Chemotherapy — often dose-limiting
• Heavy metals — chelation (specialist)

**Inflammatory/Autoimmune:**
• CIDP — IVIG, steroids, plasmapheresis
• Vasculitic — steroids, immunosuppression
• Neurology-directed treatment [1][4]`,citation:[1,4],next:"pn-disposition"},{id:"pn-disposition",type:"question",module:6,title:"Disposition Decision",body:`**Admission Criteria:**

**ICU Admission:**
• Respiratory compromise (FVC <20, declining)
• Autonomic instability
• GBS or suspected GBS
• Bulbar dysfunction with aspiration risk

**Floor Admission:**
• Unable to ambulate safely
• Rapid symptom progression
• Needs IV treatment
• Unreliable follow-up

**Observation:**
• Diagnostic uncertainty
• Pending LP results
• Serial neuro exams needed

**Discharge:**
• Chronic/stable symptoms
• Ambulatory
• Reliable follow-up arranged
• No red flags`,options:[{label:"ICU admission",description:"Respiratory risk, GBS, autonomic instability",next:"pn-admit-icu",urgency:"critical"},{label:"Floor admission",description:"Progressive symptoms, needs workup",next:"pn-admit-floor"},{label:"Discharge",description:"Stable, chronic, follow-up arranged",next:"pn-discharge"}],citation:[1,2]},{id:"pn-admit-icu",type:"result",module:6,title:"ICU Admission",body:`**ICU Admission Protocol:**

**Monitoring:**
• Serial FVC/NIF q4h (or more frequently if declining)
• Continuous cardiac monitoring
• Frequent neuro checks
• Swallow evaluation before PO intake

**Treatments:**
• DVT prophylaxis (mechanical + pharmacologic)
• PPI for stress ulcer prophylaxis
• Pain management
• Early PT/OT consult

**Intubation Preparation:**
• Have equipment ready
• RSI is safe in GBS
• Avoid succinylcholine (hyperkalemia risk)
• Rocuronium preferred

**Consults:**
• Neurology (emergent)
• Pulmonology/critical care
• Consider IR for PLEX access`,recommendation:"Admit to ICU with continuous monitoring. Serial respiratory assessments q4h. Neurology consult for IVIG or PLEX. DVT prophylaxis. Intubation equipment at bedside.",citation:[2,3]},{id:"pn-admit-floor",type:"result",module:6,title:"Floor Admission",body:`**Floor Admission Protocol:**

**Workup to Complete:**
• Tier 1 and Tier 2 labs if not done
• Consider LP if inflammatory cause suspected
• EMG/NCS during admission
• MRI if structural lesion suspected

**Monitoring:**
• Neuro checks q4-6h
• Fall precautions
• PT/OT evaluation

**Symptomatic Treatment:**
• Initiate neuropathic pain medication
• Treat identified deficiencies (B12, thiamine)

**Consults:**
• Neurology (routine or urgent based on acuity)
• PM&R for rehabilitation planning

**Escalation Criteria:**
• Transfer to ICU if:
  - FVC declining
  - New respiratory symptoms
  - Autonomic instability
  - Progression of weakness`,recommendation:"Admit to floor with fall precautions. Complete workup (labs, consider LP/EMG). Neurology consult. Initiate symptomatic treatment. Clear escalation criteria to nursing.",citation:[1,2]},{id:"pn-discharge",type:"result",module:6,title:"Discharge — Outpatient Management",body:`**Discharge Criteria (ALL must be met):**
• ✅ No red flags (acute, progressive, motor, autonomic)
• ✅ Able to ambulate safely
• ✅ Chronic/stable symptoms
• ✅ Follow-up arranged

**Discharge Instructions:**

**Medications to Start:**
• Gabapentin 300 mg TID (titrate weekly)
• OR pregabalin 75 mg BID
• Prescribe short course only — needs follow-up

**Labs to Order (outpatient):**
• Fasting glucose or HbA1c
• TSH, B12
• SPEP with immunofixation
• Consider HIV, Lyme, HCV based on risk

**Follow-up:**
• PCP within 1-2 weeks
• Neurology referral (routine, 2-4 weeks)
• EMG/NCS outpatient if indicated

\uD83D\uDEA8 **Return Precautions:**
• Weakness spreading or worsening
• Difficulty breathing or swallowing
• Unable to walk
• Loss of bladder/bowel control
• Any rapid change in symptoms`,recommendation:"Discharge with gabapentin or pregabalin. Order outpatient labs (glucose, TSH, B12, SPEP). PCP follow-up 1-2 weeks. Neurology referral. Written return precautions.",citation:[1]}],b=["Recognition & Red Flags","Classification","Workup","Differential & Mimics","Treatment","Disposition"],c=[{num:1,text:"Castelli G, Desai KM, Cantone RE. Peripheral Neuropathy: Evaluation and Differential Diagnosis. Am Fam Physician. 2020;102(12):732-739."},{num:2,text:"Farkas J. Neuromuscular Disorders. Internet Book of Critical Care (IBCC). EMCrit. 2024."},{num:3,text:"Leonhard SE, Mandarakas MR, Gondim FAA, et al. Diagnosis and management of Guillain-Barré syndrome in ten steps. Nat Rev Neurol. 2019;15(11):671-683."},{num:4,text:"Collins MP, Hadden RD. The nonsystemic vasculitic neuropathies. Nat Rev Neurol. 2017;13(5):302-316."},{num:5,text:"National Institute of Neurological Disorders and Stroke. Peripheral Neuropathy Fact Sheet. NINDS. 2025."},{num:6,text:"Willison HJ, Jacobs BC, van Doorn PA. Guillain-Barré syndrome. Lancet. 2016;388(10045):717-727."}],d=a.length;export{d as PERIPHERAL_NEUROPATHY_NODE_COUNT,a as PERIPHERAL_NEUROPATHY_NODES,b as PERIPHERAL_NEUROPATHY_MODULE_LABELS,c as PERIPHERAL_NEUROPATHY_CITATIONS};
