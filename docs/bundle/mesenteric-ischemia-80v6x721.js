import"./shared-747pq79z.js";var a=[{text:"Pain out of proportion to exam = AMI until proven otherwise",nodeId:"ami-start"},{text:"CTA immediately — do NOT wait for labs; 14% mortality if treated <12h vs 80-100% if delayed >24h",nodeId:"ami-imaging"},{text:"Normal lactate does NOT rule out AMI — lactate rises late",nodeId:"ami-labs"},{text:"Heparin 100 U/kg bolus → 18 U/kg/hr infusion — start before surgery",nodeId:"ami-anticoag"},{text:"Pip-tazo 4.5g IV q6h — broad gut coverage immediately",nodeId:"ami-abx"},{text:"Avoid vasopressors — worsen mesenteric ischemia; use norepi + dobutamine if required",nodeId:"ami-resus"},{text:"Peritonitis = immediate laparotomy regardless of type",nodeId:"ami-peritonitis"}],b=[{id:"ami-start",type:"info",module:1,title:"Acute Mesenteric Ischemia",body:`[AMI Decision Summary](#/info/ami-summary)

**Definition:** Life-threatening abdominal emergency from inadequate intestinal blood flow.

**Mortality:**
• 14% if treated within 12 hours
• 80-100% if delayed >24 hours

**The Classic Presentation:**
**Severe abdominal pain OUT OF PROPORTION to physical exam**

Patient appears in extreme distress; abdomen is soft with minimal tenderness.

⚠️ **WSES:** "Severe pain out of proportion should be assumed AMI until proven otherwise"`,citation:[1,2],next:"ami-types",summary:"AMI = inadequate gut blood flow. 14% mortality if treated <12h; 80-100% if >24h. Pain out of proportion is classic.",skippable:!0},{id:"ami-types",type:"info",module:1,title:"The 4 Types of AMI",body:`**Type determines treatment:**

| Type | % | Mechanism | Classic Patient |
|------|---|-----------|----------------|
| **AMAE** (Arterial Embolism) | 40-50% | Cardiogenic embolus to SMA | AFib, recent MI, valvular disease |
| **AMAT** (Arterial Thrombosis) | 25-30% | Atherosclerotic plaque rupture | Known PVD, chronic mesenteric angina |
| **MVT** (Venous Thrombosis) | 10-15% | Venous occlusion | Younger, hypercoagulable state |
| **NOMI** (Non-Occlusive) | 20% | Vasospasm/low-flow | ICU patient on vasopressors |`,citation:[2,3],next:"ami-risk-factors",summary:"AMAE (40-50%, embolism), AMAT (25-30%, thrombosis), MVT (10-15%, venous), NOMI (20%, ICU/vasopressors)."},{id:"ami-risk-factors",type:"question",module:1,title:"Risk Factor Assessment",body:`Which risk factors are present?

**High-risk for AMI:**
• AFib or recent MI
• Age >60 + unexplained severe abdominal pain
• Known vascular disease (PVD, CAD)
• Hypercoagulable state
• ICU patient on vasopressors
• History of postprandial pain / "food fear"`,options:[{label:"High-risk features present",description:"AFib, vascular disease, vasopressors, age >60",next:"ami-exam",urgency:"urgent"},{label:"No high-risk features",description:"Still consider if pain out of proportion",next:"ami-exam"}],summary:"High-risk: AFib, age >60, PVD, vasopressors, hypercoagulable. Low threshold for CTA in these patients."},{id:"ami-exam",type:"question",module:1,title:"Physical Exam Findings",body:`**Classic triad:**
1. Severe abdominal pain
2. Minimal tenderness on exam
3. Rapid clinical deterioration

**Late findings (necrosis):**
• Peritonitis / rebound
• Bloody diarrhea
• Shock

Is peritonitis present?`,options:[{label:"Yes — peritonitis / rebound",description:"Suggests necrosis → emergent surgery",next:"ami-peritonitis",urgency:"critical"},{label:"No — soft abdomen, pain out of proportion",description:"Classic early presentation",next:"ami-imaging"},{label:"Shock without clear source",description:"Consider AMI in differential",next:"ami-imaging"}],summary:"Pain out of proportion = soft abdomen + severe pain. Peritonitis = late/necrosis → emergent surgery.",safetyLevel:"critical"},{id:"ami-peritonitis",type:"info",module:1,title:"Peritonitis — Emergent Laparotomy",body:`\uD83D\uDED1 **Peritonitis = immediate laparotomy regardless of type**

**Do not delay for CTA if:**
• Clear peritonitis
• Free air on imaging
• Hemodynamic instability with obvious acute abdomen

**Surgical goals:**
• Assess bowel viability
• Resect necrotic segments
• Revascularize if possible
• Plan second-look laparotomy at 24-48h

**Call:**
• Vascular Surgery
• General Surgery
• OR / Anesthesia STAT`,citation:[2,4],next:"ami-resus",summary:"Peritonitis = immediate laparotomy. Resect necrotic bowel, revascularize, plan second-look at 24-48h.",safetyLevel:"critical"},{id:"ami-imaging",type:"info",module:2,title:"CTA — The Gold Standard",body:`**CT Angiography: Sensitivity 93-100%, Specificity 94-100%**

\uD83D\uDED1 **Do NOT wait for labs — go straight to CTA**

**Protocol:** Biphasic CTA (arterial + venous phase)
• Arterial phase: SMA/celiac occlusion, emboli
• Venous phase: MVT, bowel wall enhancement

**CT Findings — Ischemia:**
• Filling defect in SMA
• Bowel wall thickening >3mm
• Absent bowel wall enhancement
• "Target sign" / halo appearance
• Mesenteric fat stranding

[CT Findings Atlas](#/info/ami-ct-findings)`,citation:[1,2,3],next:"ami-ct-necrosis",summary:"CTA = gold standard (93-100% sens). Biphasic protocol. Do NOT wait for labs. Look for SMA occlusion, wall thickening."},{id:"ami-ct-necrosis",type:"info",module:2,title:"CT Findings — Necrosis",body:`**Late/severe findings indicating NECROSIS:**

| Finding | Specificity |
|---------|-------------|
| Pneumatosis intestinalis (bowel wall gas) | 97-100% |
| Portal venous gas | 94-100% |
| Free intraperitoneal air | Perforation |
| Loss of bowel wall enhancement | Transmural |

⚠️ **Pneumatosis + portal venous gas = transmural necrosis in 78-81%**

This is a **surgical emergency** — go directly to OR.`,citation:[2,3],next:"ami-labs",summary:"Pneumatosis + portal venous gas = transmural necrosis (78-81%). Surgical emergency.",safetyLevel:"critical"},{id:"ami-labs",type:"info",module:2,title:"Laboratory Studies",body:`**Order but do NOT delay imaging:**

| Test | Finding | Significance |
|------|---------|-------------|
| Lactate | >2 mmol/L | Irreversible ischemia (HR 4.1) |
| Lactate | >3.8 mmol/L | Predicts mortality |
| WBC | Leukocytosis | >90% but nonspecific |
| D-dimer | >0.9 mg/L | 82% specificity, 60% sensitivity |
| BMP | Metabolic acidosis | Late finding |
| Amylase | Elevated ~50% | Risk of pancreatitis misdiagnosis |

\uD83D\uDED1 **CRITICAL: Normal lactate does NOT rule out AMI**

Lactate rises LATE when necrosis has occurred. WSES and ESVS recommend AGAINST using a single biomarker to confirm or exclude AMI.`,citation:[2,4],next:"ami-cta-result",summary:"Lactate >2 suggests irreversibility; >3.8 predicts mortality. BUT normal lactate does NOT rule out AMI."},{id:"ami-cta-result",type:"question",module:2,title:"CTA Result",body:"What does the CTA show?",options:[{label:"SMA embolism (filling defect)",description:"AMAE — arterial embolism",next:"ami-amae"},{label:"SMA thrombosis with atherosclerosis",description:"AMAT — arterial thrombosis",next:"ami-amat"},{label:"SMV/portal vein thrombosis",description:"MVT — venous thrombosis",next:"ami-mvt"},{label:"No occlusion but bowel wall changes",description:"NOMI — non-occlusive",next:"ami-nomi"},{label:"Signs of necrosis (pneumatosis, portal gas)",description:"Transmural necrosis — OR now",next:"ami-peritonitis",urgency:"critical"}],summary:"CTA determines type: AMAE (embolism), AMAT (thrombosis), MVT (venous), NOMI (non-occlusive), or necrosis → OR."},{id:"ami-resus",type:"info",module:3,title:"Resuscitation — The 11 As",body:`[The 11 As Checklist](#/info/ami-11as)

**Start immediately while awaiting definitive treatment:**

1. **Aggressive fluids** — LR boluses, blood products PRN
2. **Address metabolic derangements** — correct acidosis, K+, Mg2+
3. **Antibiotics** — [Pip-tazo 4.5g IV q6h](#/drug/piperacillin-tazobactam/ami)
4. **Anticoagulation** — [Heparin](#/drug/ufh/ami) 100 U/kg bolus → 18 U/kg/hr (use local protocol for maximum and monitoring adjustments)
5. **Analgesia** — IV opioids (do NOT withhold)
6. **Avoid vasopressors** — worsen ischemia
7. **Alleviate distension** — NG tube
8. **Avoid hyperoxia** — target SpO2 96-99%
9. **Advance directives** — discuss GOC early
10. **Abdominal compartment syndrome** — monitor bladder pressures
11. **All the help** — Vascular, General Surgery, IR, ICU`,citation:[2,4,5],next:"ami-anticoag",summary:"The 11 As: Aggressive fluids, Antibiotics, Anticoagulation, Analgesia, Avoid vasopressors, consults."},{id:"ami-anticoag",type:"info",module:3,title:"Anticoagulation — Start Early",body:`**Unfractionated Heparin (preferred):**

• **Bolus:** [Heparin](#/drug/ufh/ami) **100 U/kg IV** when AMI is suspected (use local protocol for maximum and adjustments)
• **Infusion:** 18 U/kg/hr
• **Goal aPTT:** 40-60 seconds

**Why heparin:**
• Can be rapidly reversed with protamine if surgery needed
• Early anticoagulation improves survival
• Prevents clot propagation

\uD83D\uDED1 **Do NOT delay anticoagulation waiting for surgery**

Start immediately; it can be reversed if OR needed urgently.`,citation:[2,4],next:"ami-abx",summary:"Heparin 100 U/kg bolus → 18 U/kg/hr, goal aPTT 40-60. Start immediately — can reverse with protamine if needed."},{id:"ami-abx",type:"info",module:3,title:"Antibiotics — Immediate",body:`**First-line: Piperacillin-Tazobactam**

• [Pip-tazo](#/drug/piperacillin-tazobactam/ami) 4.5g IV q6h
• Consider extended infusion (3-4 hours) for better tissue penetration
• Excellent gut flora coverage (aerobic + anaerobic)

**Alternative:** [Meropenem](#/drug/meropenem/ami) 1g IV q8h (if ESBL concern)

**Rationale:**
• Bacterial translocation occurs early in ischemia
• Gut flora includes anaerobes, gram-negatives, enterococci
• Delay worsens sepsis and mortality`,citation:[2,8],next:"ami-vasopressors",summary:"Pip-tazo 4.5g IV q6h (or meropenem 1g q8h). Covers gut flora. Start immediately for bacterial translocation."},{id:"ami-vasopressors",type:"info",module:3,title:"Avoid Vasopressors",body:`\uD83D\uDED1 **Vasopressors worsen mesenteric ischemia**

**If absolutely required:**
• **Norepinephrine + Dobutamine** combination
• Dobutamine provides inotropic support, may offset norepi vasoconstriction
• Minimize dose and duration

❌ **Avoid vasopressin** — direct splanchnic vasoconstriction

**NOMI patients:**
• Already on vasopressors = the cause
• Optimize cardiac output
• Wean pressors as able
• Consider papaverine infusion`,citation:[2,5],next:"ami-type-branch",summary:"Vasopressors worsen AMI. If required: norepi + dobutamine combo. Avoid vasopressin. Minimize dose.",safetyLevel:"critical"},{id:"ami-type-branch",type:"question",module:4,title:"Type-Specific Treatment",body:`Select the confirmed or suspected AMI type:

(Based on CTA findings and clinical presentation)`,options:[{label:"AMAE — Arterial Embolism",description:"SMA embolus, AFib history",next:"ami-amae"},{label:"AMAT — Arterial Thrombosis",description:"Atherosclerosis, chronic symptoms",next:"ami-amat"},{label:"MVT — Venous Thrombosis",description:"SMV/portal vein clot",next:"ami-mvt"},{label:"NOMI — Non-Occlusive",description:"ICU patient, no occlusion on CTA",next:"ami-nomi"}],summary:"Treatment differs by type: AMAE/AMAT (revascularization), MVT (anticoagulation), NOMI (treat underlying cause)."},{id:"ami-amae",type:"info",module:4,title:"AMAE — Arterial Embolism",body:`**No peritonitis → Endovascular first (if expertise available)**

**Aspiration embolectomy:**
• 88% technical success
• 26% in-hospital mortality
• 38% still require subsequent laparotomy

**Surgical option:**
• Fogarty catheter embolectomy via SMA arteriotomy
• Observe bowel viability 10-15 min post-revascularization

**Post-procedure:**
• Anticoagulation (continue heparin)
• Plan second-look laparotomy if any viability concern

**With peritonitis:**
→ Immediate laparotomy with simultaneous revascularization`,citation:[2,4],next:"ami-surgery",summary:"AMAE: Endovascular aspiration embolectomy (88% success) or surgical Fogarty embolectomy. 38% need laparotomy."},{id:"ami-amat",type:"info",module:4,title:"AMAT — Arterial Thrombosis",body:`**No peritonitis → Endovascular preferred**

**Angioplasty and stenting:**
• 30-day mortality 17% (vs 38% open surgery)
• Lower morbidity than open approach

**Surgical options:**
• Antegrade aortomesenteric bypass (preferred)
• Autogenous saphenous vein if bowel perforation present
• Transaortic endarterectomy

**Hybrid approach (ROMS):**
• Retrograde open mesenteric stenting
• Combines laparotomy with endovascular
• Patency rates 76-88%

**With peritonitis:**
→ Laparotomy + revascularization simultaneously`,citation:[2,4],next:"ami-surgery",summary:"AMAT: Endovascular stenting (17% mortality) > open surgery (38%). Hybrid ROMS for complex cases."},{id:"ami-mvt",type:"info",module:4,title:"MVT — Venous Thrombosis",body:`**Primary treatment: Anticoagulation**

**Unfractionated heparin:**
• Continuous infusion
• Early heparin improves survival

**Surgery only if peritonitis develops**

**Duration:**
• Minimum 6 months anticoagulation
• Lifelong if underlying hypercoagulability identified

**Thrombolytics:**
• Rarely indicated
• SMA thrombolysis ineffective with increased bleeding risk

**Workup:**
• Hypercoagulability panel
• Malignancy screening (CT chest/abd/pelvis)`,citation:[2,4],next:"ami-disposition",summary:"MVT: Anticoagulation is primary treatment. Surgery only if peritonitis. 6 months minimum, lifelong if hypercoagulable."},{id:"ami-nomi",type:"info",module:4,title:"NOMI — Non-Occlusive",body:`**Primary treatment: Correct the underlying cause**

**The cause is usually:**
• Vasopressor use (norepi, vasopressin)
• Cardiogenic shock
• Severe sepsis
• Post-cardiac surgery

**Management:**
• Optimize cardiac output
• Aggressive fluid resuscitation
• STOP or minimize vasopressors
• Systemic heparin

**Papaverine infusion:**
• [Papaverine](#/drug/papaverine/nomi) 30-60 mg/hr into SMA catheter
• Continue ≥24 hours
• Associated with lower mortality and reduced surgery need
• ⚠️ Incompatible with heparin in same line

**Mortality: 70-90%** — even with optimal treatment`,citation:[2,5],next:"ami-disposition",summary:"NOMI: Treat underlying cause (reduce vasopressors, optimize CO). Papaverine 30-60 mg/hr into SMA. Mortality 70-90%."},{id:"ami-surgery",type:"info",module:5,title:"Surgical Considerations",body:`**Intraoperative bowel viability assessment:**

• Visual inspection: Pink/healthy vs red/edematous vs black/necrotic
• Peristalsis assessment
• Doppler flow
• Fluorescein angiography: 1g IV, Wood lamp (viable bowel fluoresces)

**Damage control surgery if:**
• Severe physiologic compromise
• Extensive intestinal resection
• Severe abdominal sepsis

**Anastomosis:**
• Hand-sewn preferred (bowel edema increases stapler leak risk)
• Consider delayed anastomosis if viability uncertain`,citation:[2,4],next:"ami-second-look",summary:"Assess viability: visual, Doppler, fluorescein. Damage control if unstable. Hand-sewn anastomosis preferred."},{id:"ami-second-look",type:"info",module:5,title:"Second-Look Laparotomy",body:`**Timing:** 24-48 hours after initial surgery

**Indications:**
• Questionable bowel viability at initial surgery
• Extensive involvement
• MVT with significant mesenteric involvement

**Purpose:**
• Reassess viability after revascularization
• Resect additional necrotic segments (occurs in 53%)
• Avoid unnecessary resection of potentially viable bowel

⚠️ **Do NOT skip second-look** if any viability concern at initial surgery`,citation:[2,4],next:"ami-disposition",summary:"Second-look at 24-48h if viability uncertain. 53% require additional resection. Do not skip if any concern."},{id:"ami-disposition",type:"info",module:6,title:"Disposition",body:`**ALL patients with confirmed AMI → ICU admission**

**Post-operative monitoring:**
• Serial lactate clearance
• Central venous oxygen saturation
• Hemodynamics

**Continue:**
• Heparin infusion (aPTT 40-60)
• Broad-spectrum antibiotics (minimum 4 days)
• Enteral nutrition when tolerated`,citation:[2],next:"ami-longterm",summary:"All AMI patients to ICU. Monitor lactate clearance, CVP. Continue heparin and antibiotics."},{id:"ami-longterm",type:"info",module:6,title:"Long-Term Management",body:`**Anticoagulation duration:**

| Indication | Duration |
|------------|----------|
| Post-stent | Clopidogrel 6 months + lifelong ASA |
| MVT | Minimum 6 months; lifelong if hypercoagulable |
| AFib | Lifelong anticoagulation |

**Follow-up:**
• CTA or duplex within 6 months, then annually
• Cardiac evaluation
• Carotid duplex if diffuse atherosclerosis

**Prognosis:**
• 30-day mortality: 17-51% depending on approach
• Short bowel syndrome risk if extensive resection
• Teduglutide (GLP-2 analog) can reduce TPN dependence`,citation:[2,4],next:"ami-end",summary:"Long-term anticoag based on type. CTA/duplex follow-up. 30-day mortality 17-51%. Short bowel syndrome risk."},{id:"ami-end",type:"info",module:6,title:"AMI Management Complete",body:`**Key Takeaways:**

1. **Pain out of proportion = AMI until proven otherwise**
2. **CTA immediately** — do NOT wait for labs
3. **Normal lactate does NOT rule out AMI**
4. **Start heparin and antibiotics immediately**
5. **Avoid vasopressors** — worsen ischemia
6. **Peritonitis = OR immediately**
7. **Type determines treatment**: AMAE/AMAT (revascularize), MVT (anticoag), NOMI (treat cause)

[AMI Stop Page](#/info/mesenteric-ischemia-stop)`,citation:[1,2],summary:"AMI complete. Pain out of proportion, CTA now, heparin + abx, avoid pressors, type-specific treatment."}],c=["Recognition","Diagnostic Workup","Resuscitation","Type-Specific Treatment","Surgical Considerations","Disposition"],d={defaultTools:["ufh","piperacillin-tazobactam","ami-11as","ami-ct-findings","lactate-clearance"],contextualTools:{"ami-nomi":["papaverine"],"ami-anticoag":["ufh"]}},e=[{num:1,text:"EB Medicine: Diagnosis and Management of Acute Mesenteric Ischemia in the ED. Dec 2024."},{num:2,text:"WSES 2022 Updated Guidelines: Acute Mesenteric Ischemia. World J Emerg Surg. PMC9580452."},{num:3,text:"StatPearls: Acute Mesenteric Ischemia. NCBI Bookshelf NBK431068."},{num:4,text:"ESVS 2025 Clinical Practice Guidelines: Mesenteric and Renal Artery Disease."},{num:5,text:"Medscape: Acute Mesenteric Ischemia Treatment & Management."},{num:6,text:"AHRQ PSNet: Delayed Diagnosis of Mesenteric Ischemia. Patient Safety Case Study."},{num:7,text:"SAEM Mesenteric Ischemia Teaching Module."},{num:8,text:"Thrombosis J: Antibiotic Use in Acute Mesenteric Ischemia. PMC10088293."}];export{d as MESENTERIC_ISCHEMIA_TOOLBAR_CONFIG,b as MESENTERIC_ISCHEMIA_NODES,c as MESENTERIC_ISCHEMIA_MODULE_LABELS,a as MESENTERIC_ISCHEMIA_CRITICAL_ACTIONS,e as MESENTERIC_ISCHEMIA_CITATIONS};
