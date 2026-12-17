import"./shared-wxh6z97e.js";var b=[{text:"ICH in CVST is NOT a contraindication to anticoagulation - proceed with LMWH",nodeId:"cvst-ich-anticoag"},{text:"Enoxaparin 1 mg/kg SC q12h immediately - do NOT delay",nodeId:"cvst-treatment"},{text:"MRI+MRV gold standard, but CT+CTV acceptable (79% sensitivity, 90% specificity)",nodeId:"cvst-diagnosis"},{text:"D-dimer NPV 95-99.8%, but 10% CVST have normal D-dimer - do NOT rely alone",nodeId:"cvst-diagnosis"},{text:"No seizure prophylaxis unless seizure already occurred",nodeId:"cvst-seizure-management"},{text:"Pregnant/postpartum: LMWH throughout (DOACs contraindicated)",nodeId:"cvst-pregnancy"},{text:"Decompressive craniectomy if herniation signs or midline shift ≥5 mm",nodeId:"cvst-craniectomy"},{text:"Duration: 3 months (transient) to indefinite (severe thrombophilia)",nodeId:"cvst-duration"}],a=[{id:"cvst-start",type:"info",module:1,title:"Cerebral Venous Sinus Thrombosis",body:`[CVST Steps Summary](#/info/cvst-summary) — diagnostic and treatment pathway.

**CVST accounts for 0.5-3% of all strokes**, primarily affecting young adults and women of reproductive age (3:1 female predominance).

**Classic presentation:**
• **Headache** — >90% of cases, often severe, progressive
• **Seizures** — 20-40%
• **Focal neurologic deficits** — 20-50%
• **Altered consciousness** — variable
• **Papilledema** — suggests elevated ICP

**High-risk populations:**
• Pregnancy/puerperium (9 per 100,000 deliveries)
• Oral contraceptive users (OR 7.59)
• Prothrombotic conditions
• Malignancy (~6% of cases)`,citation:[1,2],calculatorLinks:[{id:"cvt-gs",label:"CVT-GS Score"},{id:"iscvt-rs",label:"ISCVT Risk Score"}],next:"cvst-clinical-syndrome",summary:"CVST: 0.5-3% of all strokes — primarily young women, headache in >90%, seizures in 20-40%"},{id:"cvst-clinical-syndrome",type:"question",module:1,title:"Clinical Syndrome",body:`**Identify the dominant clinical presentation:**

**Isolated intracranial hypertension:**
• Severe headache, papilledema, visual changes
• No focal deficits, no encephalopathy

**Focal syndrome:**
• Hemiparesis, aphasia, hemisensory loss
• May mimic arterial stroke

**Encephalopathy:**
• Altered mental status, confusion, stupor, coma
• Bilateral deficits, multifocal signs

**Seizure presentation:**
• New-onset seizures with or without other features
• May be focal or generalized`,citation:[1],options:[{label:"Isolated intracranial hypertension",description:"Headache, papilledema, no focal deficits",next:"cvst-diagnosis"},{label:"Focal neurologic syndrome",description:"Hemiparesis, aphasia, hemisensory",next:"cvst-diagnosis"},{label:"Encephalopathy/Altered mental status",description:"Confusion, stupor, bilateral signs",next:"cvst-diagnosis",urgency:"critical"},{label:"Seizure presentation",description:"New-onset seizures ± other features",next:"cvst-seizure-management"}],summary:"Identify dominant syndrome: isolated intracranial HTN, focal deficit, encephalopathy, or seizure"},{id:"cvst-seizure-management",type:"info",module:1,title:"Seizure Management in CVST",body:`**Acute seizure treatment:**
• Standard seizure protocol — [Lorazepam](#/drug/lorazepam/seizure) 4mg IV, then load AED
• [Levetiracetam](#/drug/levetiracetam/seizure) 60mg/kg IV (max 4500mg) preferred

**Key points on seizure prophylaxis:** [1,5]

**Primary prophylaxis (no prior seizures): NOT RECOMMENDED**
• Weak evidence, potential harm
• Canadian Stroke Best Practices: strong recommendation against

**After first seizure:**
• Initiate anti-seizure medication
• Continue for patients with supratentorial lesions

**Seizure risk factors:**
• Supratentorial lesions
• Motor deficits
• Superior sagittal sinus involvement
• Cortical vein thrombosis
• Hemorrhagic transformation`,citation:[1,5],next:"cvst-diagnosis",summary:"No seizure prophylaxis unless seizure already occurred — levetiracetam preferred after first seizure"},{id:"cvst-diagnosis",type:"info",module:2,title:"Diagnostic Approach",body:`**D-dimer role:** [2,3]
• Sensitivity: 83-97.8%
• NPV: 95-99.8%
• **Measure BEFORE imaging UNLESS:**
  — Isolated headache presentation
  — Symptoms >1 week (higher false-negative rate)

**Critical limitation:** Up to 10% of CVST patients have normal D-dimer

**Imaging modalities (ranked):**

**1. MRI + MRV (Gold Standard)**
• Most sensitive for CVT diagnosis
• TOF-MRV does not require contrast
• GRE/SWI detects cortical vein thrombosis

**2. CT + CTV**
• Reliable alternative when MRI unavailable
• Sensitivity 79% | Specificity 90%
• **Empty delta sign:** contrast outlines thrombosed SSS

**3. DSA** — reserved for inconclusive non-invasive imaging`,citation:[2,3],next:"cvst-imaging-findings",summary:"D-dimer NPV 95-99.8% but 10% of CVST have normal D-dimer — MRI+MRV gold standard, CT+CTV acceptable",safetyLevel:"warning"},{id:"cvst-imaging-findings",type:"info",module:2,title:"Imaging Findings by Phase",body:`**MRI signal changes by thrombus age:**

| Phase | Time | T1 | T2 |
|-------|------|----|----|  
| **Acute** | Days 1-7 | Isointense | Hypointense |
| **Subacute** | Weeks 1-2 | Hyperintense | Hyperintense |
| **Chronic** | >2 weeks | Variable | Variable |

**CT findings:**
• **Dense vein sign** — hyperdense cortical vein/sinus (non-contrast)
• **Cord sign** — hyperdense cortical vein
• **Empty delta sign** — contrast surrounds thrombus in SSS

**Parenchymal findings:**
• Venous infarction (often hemorrhagic)
• Edema disproportionate to infarct size
• Bilateral or parasagittal distribution (suggests SSS thrombosis)`,images:[{src:"images/cvst/cvst-mri.jpg",alt:"MRI showing cerebral venous sinus thrombosis with absent flow void in superior sagittal sinus",caption:"CVST MRI — loss of normal flow void in the superior sagittal sinus indicating thrombus (subacute phase: T1 hyperintense). (Public domain)"}],citation:[2],next:"cvst-confirmed",summary:"Acute: T1 iso/T2 hypo; subacute: T1/T2 hyperintense — CT empty delta sign in SSS thrombosis"},{id:"cvst-confirmed",type:"question",module:2,title:"CVST Confirmed",body:`**Imaging confirms CVST.**

Before proceeding to treatment, assess:

**1. Location of thrombosis:**
• Superior sagittal sinus (most common)
• Transverse/sigmoid sinus
• Deep venous system (worse prognosis)
• Cortical veins

**2. Parenchymal involvement:**
• Venous infarction present?
• Hemorrhagic transformation?

**3. Clinical severity:**
• Mental status (GCS)
• Focal deficits

Is there **intracranial hemorrhage** on imaging?`,citation:[1,2],options:[{label:"Yes — ICH present",description:"Hemorrhagic venous infarction or parenchymal bleeding",next:"cvst-ich-anticoag"},{label:"No — No hemorrhage",description:"Thrombosis without parenchymal bleeding",next:"cvst-risk-stratification"}],summary:"CVST confirmed — assess location, parenchymal involvement, and hemorrhage before starting treatment"},{id:"cvst-ich-anticoag",type:"info",module:2,title:"ICH Does NOT Contraindicate Anticoagulation",body:`**CRITICAL CONCEPT:** [1,2,4]

**Intracranial hemorrhage secondary to CVST is NOT a contraindication to anticoagulation.**

**Rationale:**
• ICH in CVST is a consequence of venous congestion, not the cause
• Anticoagulation treats the underlying thrombosis
• Hemorrhage extension risk is lower than risk of untreated CVST

**Evidence:**
• ISCVT study: No difference in hemorrhage extension with anticoagulation
• Multiple observational studies support safety
• AHA/ASA and ESO guidelines: Strong recommendation FOR anticoagulation despite ICH

**Proceed to anticoagulation** — do not withhold based on ICH presence.`,citation:[1,2,4],next:"cvst-risk-stratification",summary:"ICH in CVST is NOT a contraindication to anticoagulation — hemorrhage is consequence of venous congestion",safetyLevel:"critical"},{id:"cvst-risk-stratification",type:"info",module:3,title:"Risk Stratification",body:`**Use validated scoring systems to assess prognosis:**

**CVT-GS (30-day mortality prediction):** [4]
Calculates based on:
• Parenchymal lesion >6 cm (+3)
• Bilateral Babinski signs (+3)
• Coma (+3)
• Male sex (+2)
• Parenchymal hemorrhage (+2)
• Stupor (+2)
• Somnolence (+1)

**Score interpretation:**
• Mild (0-2): 1.1% mortality
• Moderate (3-7): 19.6% mortality
• Severe (8-13): 61.4% mortality

**ISCVT-RS (poor outcome prediction):** [4]
• Malignancy (+2)
• Coma (+2)
• Deep venous thrombosis (+2)
• Mental status disturbance (+1)
• Male gender (+1)
• Intracranial hemorrhage (+1)

**High risk: ≥3 points**`,citation:[4],calculatorLinks:[{id:"cvt-gs",label:"CVT-GS Score"},{id:"iscvt-rs",label:"ISCVT Risk Score"}],next:"cvst-treatment",summary:"CVT-GS score: mild 0-2 (1.1% mortality), moderate 3-7 (19.6%), severe 8-13 (61.4%)",skippable:!0},{id:"cvst-treatment",type:"info",module:4,title:"Anticoagulation — First-Line",body:`**Initiate anticoagulation IMMEDIATELY** [1,2,3]

**Preferred: LMWH**
• [Enoxaparin](#/drug/enoxaparin/cvst) 1 mg/kg SC q12h
• More predictable anticoagulation
• Lower HIT risk than UFH
• No monitoring required

**Alternative: UFH**
• Weight-based IV infusion
• aPTT goal: 1.5-2.5× control
• Use if:
  — Renal impairment (CrCl <30)
  — Need for rapid reversal (surgery pending)
  — Concern for deterioration requiring intervention

**Key point:** Start anticoagulation even with ICH present`,citation:[1,2,3],treatment:{firstLine:{drug:"Enoxaparin",dose:"1 mg/kg",route:"SC",frequency:"q12h",duration:"Until transition to oral anticoagulation",notes:"Preferred over UFH for most patients"},alternative:{drug:"Unfractionated Heparin",dose:"Weight-based protocol",route:"IV",frequency:"Continuous infusion",duration:"aPTT goal 1.5-2.5× control",notes:"Use if renal impairment or need for rapid reversal"},monitoring:"Clinical neuro checks q1-2h initially. Daily CBC for HIT surveillance. Anti-Xa levels if using LMWH in renal impairment."},next:"cvst-oral-anticoag",summary:"Enoxaparin 1 mg/kg SC q12h immediately — do NOT delay, even with ICH present"},{id:"cvst-oral-anticoag",type:"info",module:4,title:"Transition to Oral Anticoagulation",body:`**Timing:** After 5-15 days of parenteral therapy [1,3]

**Options:**

**DOACs (increasingly favored):**
• Better safety profile than warfarin
• No INR monitoring required
• [Rivaroxaban](#/drug/rivaroxaban/cvst) 20mg daily with food
• [Apixaban](#/drug/apixaban/cvst) 5mg BID

**Warfarin:**
• INR target: 2-3
• Requires bridging with LMWH/UFH
• Use when DOACs contraindicated

**DOAC Contraindications:**
• **Pregnancy** (teratogenic, crosses placenta)
• **Antiphospholipid syndrome** (inferior efficacy)
• **Severe renal impairment**`,citation:[1,3],next:"cvst-duration",summary:"Transition to DOAC (rivaroxaban/apixaban) after 5-15 days — contraindicated in pregnancy and APS"},{id:"cvst-duration",type:"info",module:4,title:"Duration of Anticoagulation",body:`**Duration depends on etiology:** [1,3]

| Scenario | Duration |
|----------|----------|
| **Transient/reversible risk factor** | 3 months |
| **Idiopathic or mild thrombophilia** | 6-12 months |
| **Severe thrombophilia** | Indefinite |
| **Recurrent CVST** | Indefinite |
| **Active malignancy** | Duration of active disease |

**Transient risk factors:**
• OCP use (discontinue and reassess)
• Pregnancy/puerperium
• Recent surgery/trauma
• Acute infection
• Dehydration

**Severe thrombophilia:**
• Antiphospholipid syndrome
• Homozygous Factor V Leiden
• Protein C/S deficiency
• Antithrombin III deficiency`,citation:[1,3],next:"cvst-escalation",summary:"Transient risk factor: 3 months; idiopathic: 6-12 months; severe thrombophilia: indefinite"},{id:"cvst-escalation",type:"question",module:4,title:"Assess for Escalation",body:`**Monitor for deterioration despite anticoagulation:**

**Signs requiring escalation:**
• Progressive neurologic decline
• Worsening mental status
• New or expanding hemorrhage
• Signs of herniation

**Escalation options:**
• Endovascular therapy (thrombectomy/thrombolysis)
• Decompressive craniectomy

Is the patient deteriorating despite adequate anticoagulation?`,citation:[1,2],options:[{label:"Stable — Continue anticoagulation",description:"No neurologic decline",next:"cvst-special-populations"},{label:"Deteriorating — Consider escalation",description:"Progressive decline despite therapy",next:"cvst-endovascular",urgency:"critical"}],summary:"Monitor for deterioration despite anticoagulation — endovascular or craniectomy if declining"},{id:"cvst-endovascular",type:"info",module:4,title:"Endovascular Therapy",body:`**Reserved for:** [1,2]
1. Neurological deterioration despite adequate anticoagulation
2. Absolute contraindication to anticoagulation
3. Extensive thrombosis with severe deficit
4. Deep venous system involvement with altered mental status

**Modalities:**
• Catheter-directed thrombolysis
• Mechanical thrombectomy
• Combined approach

**Evidence:** Very low quality — ESO states "cannot provide a recommendation"

**Consider if:**
• Multiple sinuses involved
• Deep venous system thrombosis
• Rapid clinical deterioration
• Poor response to anticoagulation`,citation:[1,2],next:"cvst-craniectomy",summary:"Reserved for neurologic deterioration despite adequate anticoagulation — very low quality evidence"},{id:"cvst-craniectomy",type:"info",module:4,title:"Decompressive Craniectomy",body:`**Life-saving intervention for malignant CVST:** [6]

**Indications:**
• Clinical signs of herniation (3rd nerve palsy, GCS decline)
• CT showing:
  — Midline shift ≥5 mm
  — Effacement of basal cisterns
  — Significant mass effect from hemorrhagic venous infarction

**Outcomes:**
• >50% favorable outcomes
• ~20% mortality
• Better than medical management alone for malignant course

**Post-operative anticoagulation:**
• Resume heparin 12 hours post-op at **half-dose**
• Full dose at 24 hours
• Continue anticoagulation per standard CVST protocol`,citation:[6],next:"cvst-special-populations",summary:"Decompressive craniectomy if herniation or midline shift ≥5mm — >50% favorable outcomes",safetyLevel:"critical"},{id:"cvst-special-populations",type:"question",module:5,title:"Special Populations",body:`**Does the patient belong to a special population requiring modified management?**

• **Pregnancy/postpartum** — LMWH throughout, DOAC contraindicated
• **Malignancy** — prolonged anticoagulation, LMWH preferred
• **OCP user** — discontinue estrogen-containing contraceptives`,citation:[1,7,8],options:[{label:"Pregnant or postpartum",next:"cvst-pregnancy"},{label:"Active malignancy",next:"cvst-malignancy"},{label:"OCP/estrogen user",next:"cvst-ocp"},{label:"None — Standard management",next:"cvst-disposition"}],summary:"Pregnancy: LMWH only (DOACs teratogenic); malignancy: LMWH preferred; OCP: discontinue estrogen"},{id:"cvst-pregnancy",type:"info",module:5,title:"CVST in Pregnancy",body:`**Anticoagulation:** [7]
• **LMWH throughout pregnancy** (does not cross placenta)
• [Enoxaparin](#/drug/enoxaparin/pregnancy) 1 mg/kg SC q12h
• Continue ≥6 weeks postpartum (minimum 3 months total)

**CONTRAINDICATED:**
• **DOACs** — teratogenic, excreted in breast milk
• [Warfarin](#/drug/warfarin/atrial fibrillation) — first trimester teratogenicity (nasal hypoplasia, stippled epiphyses)

**Delivery considerations:**
• Vaginal delivery is safe if facilitated by responsive team
• C-section not routinely required
• Neuraxial anesthesia: Contraindicated if herniation risk
  — Timing depends on anticoagulation (hold LMWH 24h prior)

**Future pregnancies:**
• CVST alone is NOT a contraindication to future pregnancy
• Prophylactic LMWH during pregnancy and 6 weeks postpartum
• Avoid estrogen-containing contraceptives`,citation:[7],next:"cvst-disposition",summary:"LMWH throughout pregnancy + ≥6 weeks postpartum — DOACs and warfarin contraindicated in pregnancy",safetyLevel:"warning"},{id:"cvst-malignancy",type:"info",module:5,title:"CVST with Malignancy",body:`**~6% of CVST cases have coexisting malignancy** [8]

**Treatment:**
• **LMWH preferred** for initial and long-term therapy
• Used in 71-74% of cancer-associated CVST cases
• DOACs: Insufficient evidence in malignancy-related CVST

**Duration:**
• Minimum 3 months
• Duration of active malignancy
• Consider indefinite if high recurrence risk

**Prognosis considerations:**
• Higher intracranial hemorrhage risk (13-fold in brain cancer)
• Prior CVST does NOT negatively impact cancer survival
• Treat underlying malignancy concurrently`,citation:[8],next:"cvst-disposition",summary:"LMWH preferred for cancer-associated CVST — continue for duration of active malignancy",skippable:!0},{id:"cvst-ocp",type:"info",module:5,title:"OCP and Contraception",body:`**OCP-associated CVST risk:** [1,7]
• OR 7.59 (95% CI 3.82-15.09) vs non-users
• Third-generation pills (desogestrel, gestodene): Highest risk

**Post-CVST contraception:**

**DISCONTINUE:**
• All estrogen-containing contraceptives
• Combined OCPs
• Estrogen patches/rings

**SAFE ALTERNATIVES:**
• **Progestin-only methods:**
  — Levonorgestrel IUD (Mirena)
  — Progestin-only pills (norethindrone)
  — Depo-Provera (medroxyprogesterone)
• **Non-hormonal:**
  — Copper IUD
  — Barrier methods

**Counsel on:** Risk of future pregnancies (safe with prophylaxis), importance of thrombophilia workup`,citation:[1,7],next:"cvst-disposition",summary:"Discontinue ALL estrogen-containing contraceptives — safe alternatives: progestin-only or copper IUD"},{id:"cvst-disposition",type:"result",module:6,title:"Admission and Follow-up",body:`**All CVST patients require admission:**

**ICU admission if:**
• Altered mental status / encephalopathy
• Deep venous system involvement
• Large hemorrhagic infarction
• High CVT-GS score (≥3)
• Concerns for herniation

**Step-down/Neuro unit if:**
• Stable neurologic exam
• Isolated intracranial hypertension
• Low CVT-GS score (0-2)

**Monitoring:**
• Neuro checks q1-2h initially
• Serial imaging if deterioration
• Daily platelet count for HIT surveillance

**Discharge planning:**
• Transition to oral anticoagulation
• Thrombophilia workup (defer 4-6 weeks)
• Neurology follow-up
• Contraception counseling if applicable`,recommendation:"Admit to ICU or neuro unit based on severity. Continue anticoagulation. Plan transition to oral therapy and outpatient follow-up.",confidence:"definitive",citation:[1,2],calculatorLinks:[{id:"cvt-gs",label:"CVT-GS Score"}],summary:"All CVST patients require admission — ICU if AMS or high CVT-GS; neuro unit if stable"}],c=a.length,d=["Presentation","Diagnosis","Risk Stratification","Treatment","Special Populations","Disposition"],e=[{num:1,text:"Saposnik G, Bushnell C, Coutinho JM, et al. Diagnosis and management of cerebral venous thrombosis: A scientific statement from the American Heart Association. Stroke. 2024;55(3):e77-e90. doi:10.1161/STR.0000000000000456"},{num:2,text:"Ferro JM, Bousser MG, Canhao P, et al. European Stroke Organization guideline for the diagnosis and treatment of cerebral venous thrombosis. Eur J Neurol. 2017;24(10):1203-1213. doi:10.1111/ene.13381"},{num:3,text:"Stevens SM, Woller SC, Baumann Kreuziger L, et al. Executive summary: Antithrombotic therapy for VTE disease: Second update of the CHEST Guideline. Chest. 2021;160(6):2247-2259. doi:10.1016/j.chest.2021.07.056"},{num:4,text:"Aguiar de Sousa D, Canhao P, Ferro JM, et al. A practical score for prediction of outcome after cerebral venous thrombosis. Front Neurol. 2018;9:882. doi:10.3389/fneur.2018.00882"},{num:5,text:"Canadian Stroke Best Practices: Cerebral Venous Thrombosis. Heart and Stroke Foundation. 2024. https://www.strokebestpractices.ca/recommendations/cerebral-venous-thrombosis"},{num:6,text:"Ferro JM, Crassard I, Coutinho JM, et al. Decompressive surgery in cerebrovenous thrombosis: A multicenter registry and a systematic review of individual patient data. Stroke. 2011;42(10):2825-2831."},{num:7,text:"Silvis SM, Lindgren E, Engelen M, et al. Pregnancy-associated cerebral venous thrombosis. Front Neurol. 2023;14:1167757. doi:10.3389/fneur.2023.1167757"},{num:8,text:"Silvis SM, Hiltunen S, Engelen M, et al. Cancer and risk of cerebral venous thrombosis: A case-control study. J Thromb Haemost. 2018;16(1):90-95."}],f=["ICH in CVST is NOT a contraindication to anticoagulation — it is a consequence of venous congestion","LMWH is preferred over UFH for most patients","DOACs are reasonable alternatives to warfarin except in pregnancy and antiphospholipid syndrome","No seizure prophylaxis unless seizure has already occurred","Duration of anticoagulation depends on etiology: 3 months (transient) to indefinite (severe thrombophilia)"];export{c as CVST_NODE_COUNT,a as CVST_NODES,d as CVST_MODULE_LABELS,b as CVST_CRITICAL_ACTIONS,f as CVST_CLINICAL_NOTES,e as CVST_CITATIONS};
