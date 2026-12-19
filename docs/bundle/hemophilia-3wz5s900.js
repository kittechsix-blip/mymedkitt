import"./shared-747pq79z.js";var b=[{text:"Factor VIII or IX to 100% BEFORE imaging for head trauma/ICH - do NOT delay",nodeId:"hemo-ich-factor"},{text:"ICH mortality 20% in hemophilia - Factor FVIII 50 U/kg or FIX 100 U/kg STAT",nodeId:"hemo-ich-factor"},{text:"Hemophilia A dosing: 1 U/kg raises FVIII by 2% | Hemophilia B: 1 U/kg raises FIX by 1%",nodeId:"hemo-factor-dosing"},{text:"Iliopsoas hemorrhage: 80% factor level × 3 days, then >50% - strict bed rest, MRI imaging",nodeId:"hemo-iliopsoas"},{text:"Antifibrinolytics (aminocaproic acid/TXA) CONTRAINDICATED with hematuria - risk of renal thrombi",nodeId:"hemo-hematuria"},{text:"High-titer inhibitor (≥5 BU/mL): factor will NOT work - use FEIBA or rFVIIa bypassing agents",nodeId:"hemo-high-inhibitor"},{text:"FEIBA max 200 units/kg/day (thrombotic risk) | rFVIIa 90 mcg/kg q2-3h",nodeId:"hemo-high-inhibitor"},{text:"30% of hemophilia cases are de novo mutations with no family history",nodeId:"hemo-neonates"},{text:"DDAVP for mild hemophilia A only (raises FVIII 2-6 fold) - NOT effective for hemophilia B",nodeId:"hemo-mild-a"}],a=[{id:"hemo-start",type:"info",module:1,title:"Hemophilia & Von Willebrand Disease",body:`[Hemophilia Steps Summary](#/info/hemo-summary) — quick reference.

Hemophilia A (factor VIII deficiency) and B (factor IX deficiency) are X-linked bleeding disorders. Combined incidence: 1 per 5000 male births. Hemophilia A is 4× more common than B. [1]

von Willebrand disease (vWD) is the most common inherited bleeding disorder, affecting up to 1% of the population. Unlike hemophilia, vWD affects both sexes equally. [3]

**30% of hemophilia cases are de novo mutations with no family history.** [1]

• Hemophilia: spontaneous joint/muscle bleeds, ICH, post-surgical hemorrhage
• vWD: mucosal bleeding, epistaxis, menorrhagia, post-surgical bleeding`,citation:[1,3,10],next:"hemo-dx-status",summary:"Treat FIRST, test later — give factor replacement before imaging or definitive diagnosis",safetyLevel:"critical"},{id:"hemo-dx-status",type:"question",module:1,title:"Diagnosis Status",body:"Does the patient have a known bleeding disorder diagnosis?",citation:[1,6],options:[{label:"Known hemophilia A or B",description:"Proceed to bleed-specific management",next:"hemo-bleed-type"},{label:"Known von Willebrand disease",description:"Proceed to vWD management",next:"hemo-vwd"},{label:"Suspected bleeding disorder",description:"New presentation — workup needed",next:"hemo-workup"}],summary:"Determine if known hemophilia or new suspected bleeding disorder — treatment first, diagnosis second"},{id:"hemo-workup",type:"info",module:1,title:"ED Workup for Suspected Bleeding Disorder",body:`**Initial screening labs:**
• CBC with platelet count
• PT (prothrombin time)
• PTT (partial thromboplastin time)
• Fibrinogen level

[Differential Diagnosis by Lab Pattern](#/info/hemo-coag-cascade)

**If isolated prolonged PTT** → order factor VIII and IX levels
**If PTT normal + mucosal bleeding** → consider vWD panel (vWF:Ag, vWF:RCo, factor VIII)

**Caution:** vWF is an acute phase reactant — false negatives are common during acute illness. Repeat testing outpatient if suspicion remains high despite negative ED labs. [3][10]`,citation:[1,3,10],next:"hemo-workup-results",summary:"CBC, PT/INR, PTT, fibrinogen — hemophilia: prolonged PTT with normal PT, correct with mixing study",skippable:!0},{id:"hemo-workup-results",type:"question",module:1,title:"Lab Results Pattern",body:"What is the screening lab pattern?",citation:[1,10],options:[{label:"Isolated prolonged PTT",description:"Normal PT, normal platelets → hemophilia likely",next:"hemo-severity"},{label:"Normal PTT + mucosal bleeding",description:"Consider vWD — send vWF panel",next:"hemo-vwd"},{label:"Prolonged PT and PTT",description:"Rare factor deficiency or combined defect",next:"hemo-rare"}],summary:"Isolated prolonged PTT: hemophilia A or B. PTT + PT prolonged: DIC, liver disease, or severe deficiency"},{id:"hemo-severity",type:"info",module:1,title:"Hemophilia Severity Classification",body:`**Severity is defined by baseline clotting factor activity level:**

• **Severe (<1%)** — spontaneous bleeds, multiple per month, joints and soft tissue. 35% of hemophilia A, 60% of hemophilia B. [5]
• **Moderate (1–5%)** — bleeds with mild trauma, 4–6 per year [5]
• **Mild (5–40%)** — bleeds with surgery/significant trauma only. May not be diagnosed until adulthood. [10]

**If severity is unknown, assume severe for the purpose of factor dosing.** [10]

Proceed to bleed-specific management.`,citation:[5,10],next:"hemo-bleed-type",summary:"Severity by factor level: severe <1%, moderate 1-5%, mild 5-40% — guides replacement dosing"},{id:"hemo-bleed-type",type:"question",module:2,title:"Type of Bleeding",body:`What is the presenting bleed type?

[Factor Products Reference](#/info/hemo-factor-products)`,citation:[2,10],options:[{label:"Hemarthrosis",description:"Joint bleed — most common",next:"hemo-hemarthrosis"},{label:"Muscle / soft tissue",description:"Including iliopsoas",next:"hemo-muscle"},{label:"Head trauma / ICH",description:"Life-threatening — factor BEFORE imaging",next:"hemo-ich",urgency:"critical"},{label:"Mucosal bleeding",description:"Oral, epistaxis, post-dental",next:"hemo-mucosal"},{label:"Other bleed types",description:"GI hemorrhage, hematuria, major trauma, special populations",next:"hemo-bleed-type-2"}],summary:"Classify bleed severity: life-threatening (ICH, neck), major (hemarthrosis, muscle), or mucosal/minor"},{id:"hemo-bleed-type-2",type:"question",module:2,title:"Type of Bleeding (continued)",body:"Additional bleed types:",citation:[2,10],options:[{label:"GI hemorrhage",description:"Upper or lower GI bleeding",next:"hemo-gi"},{label:"Hematuria",description:"Renal tract bleeding",next:"hemo-hematuria"},{label:"Major trauma",description:"Significant mechanism of injury",next:"hemo-trauma",urgency:"critical"},{label:"Special populations",description:"Inhibitors, mild hemophilia A, neonates",next:"hemo-special"}],summary:"Additional bleed types: GI hemorrhage, hematuria, trauma — each requires specific factor targets"},{id:"hemo-hemarthrosis",type:"result",module:2,title:"Hemarthrosis Management",body:`**Target factor level: 40–60%** [2][8]

**Factor dosing:**
• Hemophilia A: [Factor VIII](#/drug/factor-viii/hemarthrosis) 25–30 units/kg
• Hemophilia B: [Factor IX](#/drug/factor-ix/hemarthrosis) 40–60 units/kg

**Supportive care:**
• Immobilize affected joint (crutches for weight-bearing joints)
• Ice 15 min every 2–3 hours
• [Acetaminophen](#/drug/acetaminophen/mild pain) for pain — **avoid NSAIDs** (antiplatelet effects)
• Compression bandage

**Single dose often sufficient.** Repeat q12–24h if symptoms persist. [8]

**Do NOT perform arthrocentesis** — not recommended for hemarthrotic joints. [2]

Ankles, knees, and elbows most commonly affected. Recurrent bleeding into a single joint → "target joint" → risk of hemophilic arthropathy. [8]`,recommendation:"Factor replacement to 40–60%, RICE, acetaminophen. Single dose usually adequate. Outpatient if reliable family.",confidence:"recommended",citation:[2,8,10],calculatorLinks:[{id:"factor-dosing",label:"Factor Dosing Calculator"}],treatment:{firstLine:{drug:"Factor VIII (Hemophilia A) or Factor IX (Hemophilia B)",dose:"Factor VIII: 25-30 units/kg | Factor IX: 40-60 units/kg",route:"IV",frequency:"Once, repeat q12-24h if symptoms persist",duration:"Single dose often sufficient",notes:"Target factor level 40-60%. Round dose up to nearest whole vial."},monitoring:"Check factor levels 30-60 min post-infusion for major bleeds. Monitor for rebleeding."},summary:"Hemarthrosis: factor to 30-50%, ice, immobilize — do NOT aspirate unless ruling out septic joint"},{id:"hemo-muscle",type:"question",module:2,title:"Muscle / Soft Tissue Bleed",body:"Is the muscle bleed in the iliopsoas?",citation:[2,10],options:[{label:"Iliopsoas hemorrhage",description:"Hip flexion contracture, groin/thigh pain, femoral paresthesia",next:"hemo-iliopsoas",urgency:"urgent"},{label:"Other muscle / soft tissue",description:"Extremity, trunk, superficial",next:"hemo-muscle-tx"}],summary:"Classify muscle bleed: superficial vs deep (iliopsoas, forearm compartment) — deep = emergent"},{id:"hemo-muscle-tx",type:"result",module:2,title:"Muscle / Soft Tissue Bleed Management",body:`**Target factor level: 40–60%** [2]

**Factor dosing:**
• Hemophilia A: [Factor VIII](#/drug/factor-viii/muscle bleed) 25–30 units/kg
• Hemophilia B: [Factor IX](#/drug/factor-ix/muscle bleed) 40–60 units/kg

Repeat doses q12–24h × 2–3 days often required.

**Monitor for:**
• Compartment syndrome
• Nerve compression
• Significant blood loss (check hemoglobin)

Physical therapy may be needed but can precipitate rebleeding — coordinate with hematology. [2]`,recommendation:"Factor replacement to 40–60%. Monitor for compartment syndrome. Often requires 2–3 days of repeat dosing.",confidence:"recommended",citation:[2,10],calculatorLinks:[{id:"factor-dosing",label:"Factor Dosing Calculator"}],treatment:{firstLine:{drug:"Factor VIII (Hemophilia A) or Factor IX (Hemophilia B)",dose:"Factor VIII: 25-30 units/kg | Factor IX: 40-60 units/kg",route:"IV",frequency:"q12-24h",duration:"2-3 days",notes:"Target factor level 40-60%. Round dose up to nearest whole vial."},monitoring:"Monitor for compartment syndrome, nerve compression, hemoglobin. Check factor levels for major bleeds."},summary:"Muscle bleed: factor to 40-60%, ice, rest — monitor for compartment syndrome if extremity",safetyLevel:"warning"},{id:"hemo-iliopsoas",type:"result",module:2,title:"Iliopsoas Hemorrhage",body:`**Target factor level: 80% × 3 days, then >50% for remaining treatment** [2]

**Factor dosing:**
• Hemophilia A: [Factor VIII](#/drug/factor-viii/iliopsoas) 40–50 units/kg
• Hemophilia B: [Factor IX](#/drug/factor-ix/iliopsoas) 80–100 units/kg

**Classic presentation:**
• Hip, thigh, abdomen, and/or groin pain
• **Hip flexion contracture** (present in 93% of cases)
• **Femoral nerve paresthesia** (present in 57%)
• Average 3.8 days of symptoms before presentation [10]

**Management:**
• **Admit to hospital — strict bed rest**
• Imaging: MRI preferred, CT or US acceptable
• Treatment duration 7–14 days
• Monitor hemoglobin — significant blood loss possible
• Potential for massive hemorrhage — this is a life-threatening bleed [2]`,recommendation:"Admit. Factor replacement to 80%. Strict bed rest. MRI. Treatment 7–14 days. Life-threatening bleed potential.",confidence:"recommended",citation:[2,10],calculatorLinks:[{id:"factor-dosing",label:"Factor Dosing Calculator"}],treatment:{firstLine:{drug:"Factor VIII (Hemophilia A) or Factor IX (Hemophilia B)",dose:"Factor VIII: 40-50 units/kg | Factor IX: 80-100 units/kg",route:"IV",frequency:"q8-12h (Factor VIII) or q18-24h (Factor IX)",duration:"7-14 days total: 80% target x 3 days, then >50% for remainder",notes:"Life-threatening bleed. Admit with strict bed rest. MRI preferred for imaging."},monitoring:"Check factor levels q12-24h. Monitor hemoglobin for occult blood loss. Daily clinical assessment."},summary:"Iliopsoas hemorrhage: factor to 80-100%, CT confirmation, may need ICU — mimics appendicitis",safetyLevel:"critical"},{id:"hemo-ich",type:"question",module:2,title:"Intracranial Hemorrhage — Inhibitor Status?",body:`**⚠️ LIFE-THREATENING BLEED — ACT NOW**

**FIRST: Does this patient have INHIBITORS?**

**How to identify inhibitor patients:**
1. **ASK the patient/family:** "Do you have inhibitors?" "Has factor replacement worked before?"
2. **Check medications:** FEIBA or NovoSeven at home? → INHIBITORS. Emicizumab (Hemlibra) alone does NOT mean inhibitors (it is used with or without inhibitors) → ask about inhibitor history; if no inhibitor, give factor VIII at the standard dose
3. **Check for ID card/treatment letter** — most patients carry these
4. **If unknown and crashing:** Treat AS IF inhibitors present → give rFVIIa (works either way)

**⚠️ If inhibitor status unknown + life-threatening bleed:**
→ Give rFVIIa 90 mcg/kg while determining status
→ rFVIIa works whether inhibitors present or not [9][12]`,citation:[2,9,10,12],options:[{label:"NO inhibitors — give factor",description:"Standard factor replacement",next:"hemo-ich-factor",urgency:"critical"},{label:"HAS inhibitors — bypassing agents",description:"FEIBA or rFVIIa required",next:"hemo-ich-inhibitor",urgency:"critical"},{label:"UNKNOWN + crashing — give rFVIIa",description:"Safest empiric choice",next:"hemo-ich-inhibitor",urgency:"critical"}],summary:"ICH: FIRST determine inhibitor status — changes treatment completely",safetyLevel:"critical"},{id:"hemo-ich-factor",type:"result",module:2,title:"ICH — Standard Factor Replacement",body:`**Target factor level: 100% — ADMINISTER IMMEDIATELY** [2][11]

**⚠️ Factor replacement BEFORE imaging — do not delay for CT/MRI** [2]

**Factor dosing:**
• Hemophilia A: [Factor VIII](#/drug/factor-viii/intracranial hemorrhage) 50 units/kg
• Hemophilia B: [Factor IX](#/drug/factor-ix/intracranial hemorrhage) 100 units/kg

**Key facts:**
• ICH mortality: 20% overall (lower in pediatrics) [10]
• ICH is 20–50× more frequent in males with hemophilia [10]
• Factor administration within 6 hours of head trauma reduces ICH risk and mortality [10]
• Most patients with hemophilia + ICH report only **minor trauma** [10]
• **44% had no abnormalities on physical exam** in one series [10]
• Only consistent predictor of ICH: change in mental status [10]

**Imaging:** CT head (MRI preferred if available — better posterior fossa visualization). Liberal imaging threshold for severe hemophilia, infants, and patients with inhibitors. [7]

**Admit ICU.** Factor 100% × 7 days, then 50% × 7 days. Neurosurgical consultation. [2]`,recommendation:"Factor to 100% STAT — before imaging. Admit ICU. Neurosurgery consult. 20% mortality.",confidence:"definitive",citation:[2,7,10,11],calculatorLinks:[{id:"factor-dosing",label:"Factor Dosing Calculator"}],treatment:{firstLine:{drug:"Factor VIII (Hemophilia A) or Factor IX (Hemophilia B)",dose:"Factor VIII: 50 units/kg | Factor IX: 100 units/kg",route:"IV",frequency:"q8-12h (Factor VIII) or q18-24h (Factor IX) to maintain levels",duration:"100% target x 7 days, then 50% x 7 days",notes:"ADMINISTER BEFORE IMAGING. Do not delay. 20% mortality rate."},monitoring:"Check factor levels 30-60 min post-infusion, then q12-24h. ICU admission. Neurosurgery consult."},summary:"ICH in hemophilia: factor to 100% BEFORE CT — intracranial hemorrhage until proven otherwise",safetyLevel:"critical"},{id:"hemo-ich-inhibitor",type:"result",module:2,title:"ICH + Inhibitors — Bypassing Agents",body:`**⚠️ FACTOR WILL NOT WORK — USE BYPASSING AGENTS** [9][10]

**PREFERRED: rFVIIa (NovoSeven)** — especially if on emicizumab
• [rFVIIa](#/drug/rfviia/ich inhibitor) **90 mcg/kg IV q2-3h** × 3 doses minimum
• OR single high dose: **270 mcg/kg** (subsequent doses q6h+)
• No maximum daily dose
• **Safe with emicizumab** [11]

**ALTERNATIVE: FEIBA**
• [FEIBA](#/drug/feiba/ich inhibitor) **100 units/kg IV** (life-threatening dose)
• Repeat q8-12h as needed
• **⚠️ MAX 200 units/kg/day** (thrombotic risk)

---

**\uD83D\uDEA8 EMICIZUMAB (HEMLIBRA) WARNING:**

**If patient is on emicizumab prophylaxis:**
• **USE rFVIIa preferentially** — safe combination
• **AVOID FEIBA if possible** — FDA black box warning for thrombotic microangiopathy (TMA)
• If FEIBA must be used: **<50 U/kg/dose, <100 U/kg/day** [11]
• Watch for TMA: thrombocytopenia, hemolysis, renal dysfunction

---

**Administer BEFORE imaging.** Admit ICU. Neurosurgery consult. [2][9]`,recommendation:"rFVIIa 90 mcg/kg q2-3h PREFERRED. FEIBA 100 U/kg alternative (max 200 U/kg/day). Avoid FEIBA if on emicizumab.",confidence:"definitive",citation:[2,9,10,11,12],treatment:{firstLine:{drug:"Recombinant Factor VIIa (NovoSeven)",dose:"90 mcg/kg OR single high dose 270 mcg/kg",route:"IV",frequency:"q2-3h (standard dose) OR q6h+ (high dose)",duration:"Minimum 3 doses, continue until bleeding controlled",notes:"PREFERRED for life-threatening bleeds. Safe with emicizumab. No daily maximum."},alternative:{drug:"FEIBA (Factor Eight Inhibitor Bypassing Activity)",dose:"100 units/kg (life-threatening bleed dose)",route:"IV",frequency:"q8-12h",duration:"Until bleeding controlled",notes:"⚠️ MAX 200 U/kg/day. AVOID if on emicizumab (TMA risk). If must use with emicizumab: <50 U/kg/dose, <100 U/kg/day."},monitoring:"Clinical response. ICU admission. Neurosurgery consult. If on emicizumab + FEIBA: watch for TMA (thrombocytopenia, hemolysis, AKI)."},summary:"ICH + inhibitors: rFVIIa 90 mcg/kg q2-3h PREFERRED — FEIBA max 200 U/kg/day, avoid with emicizumab",safetyLevel:"critical"},{id:"hemo-mucosal",type:"result",module:2,title:"Mucosal Bleeding Management",body:`**Factor replacement PLUS antifibrinolytic therapy** [2][10]

**Factor dosing:**
• Hemophilia A: [Factor VIII](#/drug/factor-viii/mucosal bleeding) 15–25 units/kg (target 30–50%)
• Hemophilia B: [Factor IX](#/drug/factor-ix/mucosal bleeding) 30–50 units/kg (target 30–50%)

**Antifibrinolytics (particularly useful for oral bleeding — high fibrinolytic activity):**
• [Aminocaproic Acid](#/drug/aminocaproic-acid/hemophilia mucosal) 50–60 mg/kg PO/IV q6h (max 5 g/dose) × 5–7 days
• OR [Tranexamic Acid](#/drug/tranexamic-acid/hemophilia mucosal) 25 mg/kg PO 3–4 times daily, or 10 mg/kg IV q8h. Reduce the dose in renal impairment [2]

**⚠️ Check urinalysis before starting antifibrinolytics** — contraindicated with hematuria (risk of renal thrombi). [3]`,recommendation:"Factor replacement to 30–50% plus antifibrinolytics. Aminocaproic acid or TXA for 5–7 days.",confidence:"recommended",citation:[2,3,10],calculatorLinks:[{id:"factor-dosing",label:"Factor Dosing Calculator"}],treatment:{firstLine:{drug:"Factor VIII (Hemophilia A) or Factor IX (Hemophilia B)",dose:"Factor VIII: 15-25 units/kg | Factor IX: 30-50 units/kg",route:"IV",frequency:"Once, repeat as needed",duration:"Until bleeding controlled",notes:"Target factor level 30-50%. Combine with antifibrinolytic therapy."},alternative:{drug:"Aminocaproic Acid",dose:"50-60 mg/kg (max 5 g/dose)",route:"PO or IV",frequency:"q6h",duration:"5-7 days",notes:"Check urinalysis first - contraindicated with hematuria (risk of renal thrombi)."},otherOption:{drug:"Tranexamic Acid",dose:"10-15 mg/kg",route:"PO or IV",frequency:"q8-12h",duration:"5-7 days",notes:"Alternative antifibrinolytic. Same hematuria contraindication."},monitoring:"Monitor for continued bleeding. Check urinalysis before antifibrinolytics."},summary:"Mucosal bleeding: factor to 30-50% + TXA — epistaxis, oral, GU bleeding often respond well"},{id:"hemo-gi",type:"result",module:2,title:"GI Hemorrhage Management",body:`**Target factor level: 80–100% × 1–6 days, then 50% × 7–14 days** [2]

**Factor dosing:**
• Hemophilia A: [Factor VIII](#/drug/factor-viii/gi hemorrhage) 40–50 units/kg
• Hemophilia B: [Factor IX](#/drug/factor-ix/gi hemorrhage) 80–100 units/kg

**Management:**
• Gastroenterology consultation to identify source
• Type and crossmatch, CBC
• Standard GI hemorrhage resuscitation
• May represent comorbid GI disease

Admit for factor level monitoring and GI workup. [2]`,recommendation:"Factor to 80–100%. GI consult for source identification. Admit for monitoring.",confidence:"recommended",citation:[2,10],calculatorLinks:[{id:"factor-dosing",label:"Factor Dosing Calculator"}],treatment:{firstLine:{drug:"Factor VIII (Hemophilia A) or Factor IX (Hemophilia B)",dose:"Factor VIII: 40-50 units/kg | Factor IX: 80-100 units/kg",route:"IV",frequency:"q8-12h (Factor VIII) or q18-24h (Factor IX) to maintain levels",duration:"80-100% target x 1-6 days, then 50% x 7-14 days",notes:"Standard GI hemorrhage resuscitation. Type and crossmatch, CBC."},monitoring:"Factor levels q12-24h. GI consult for source identification. Monitor hemoglobin."},summary:"GI hemorrhage: factor to 80-100% + standard GI bleed workup — endoscopy after factor replacement"},{id:"hemo-hematuria",type:"result",module:2,title:"Hematuria Management",body:`**Target factor level: 50% × 3–5 days** [2]

**Factor dosing:**
• Hemophilia A: [Factor VIII](#/drug/factor-viii/hematuria) 25 units/kg
• Hemophilia B: [Factor IX](#/drug/factor-ix/hematuria) 50 units/kg

**Key management:**
• **Vigorous hydration at 1.5× maintenance × 48 hours** [2]
• Urology consultation

**⚠️ Antifibrinolytics (aminocaproic acid, TXA) are CONTRAINDICATED** — can precipitate thrombi within the kidneys. [2]`,recommendation:"Factor to 50%. Vigorous hydration 1.5× maintenance. Antifibrinolytics CONTRAINDICATED. Urology consult.",confidence:"recommended",citation:[2,10],calculatorLinks:[{id:"factor-dosing",label:"Factor Dosing Calculator"}],treatment:{firstLine:{drug:"Factor VIII (Hemophilia A) or Factor IX (Hemophilia B)",dose:"Factor VIII: 25 units/kg | Factor IX: 50 units/kg",route:"IV",frequency:"q12-24h as needed",duration:"3-5 days",notes:"Target factor level 50%. ANTIFIBRINOLYTICS CONTRAINDICATED - risk of renal thrombi."},monitoring:"Vigorous hydration 1.5x maintenance x 48h. Urology consult. Monitor urine output and hemoglobin."},summary:"Hematuria: factor to 50%, IV fluids, avoid TXA (risk of ureteral clot obstruction)",safetyLevel:"warning"},{id:"hemo-trauma",type:"question",module:2,title:"Major Trauma — Inhibitor Status?",body:`**⚠️ LIFE-THREATENING BLEED — ACT NOW**

**FIRST: Does this patient have INHIBITORS?**

**How to identify inhibitor patients:**
1. **ASK the patient/family:** "Do you have inhibitors?" "Has factor replacement worked before?"
2. **Check medications:** FEIBA or NovoSeven at home? → INHIBITORS. Emicizumab (Hemlibra) alone does NOT mean inhibitors (it is used with or without inhibitors) → ask about inhibitor history; if no inhibitor, give factor VIII at the standard dose
3. **Check for ID card/treatment letter** — most patients carry these
4. **If unknown and crashing:** Treat AS IF inhibitors present → give rFVIIa (works either way)

**⚠️ If inhibitor status unknown + life-threatening bleed:**
→ Give rFVIIa 90 mcg/kg while determining status
→ rFVIIa works whether inhibitors present or not [9][12]`,citation:[2,9,10,12],options:[{label:"NO inhibitors — give factor",description:"Standard factor replacement",next:"hemo-trauma-factor",urgency:"critical"},{label:"HAS inhibitors — bypassing agents",description:"FEIBA or rFVIIa required",next:"hemo-trauma-inhibitor",urgency:"critical"},{label:"UNKNOWN + crashing — give rFVIIa",description:"Safest empiric choice",next:"hemo-trauma-inhibitor",urgency:"critical"}],summary:"Trauma: FIRST determine inhibitor status — changes treatment completely",safetyLevel:"critical"},{id:"hemo-trauma-factor",type:"result",module:2,title:"Major Trauma — Standard Factor Replacement",body:`**Target factor level: 100% — ADMINISTER IMMEDIATELY** [2]

**Factor dosing:**
• Hemophilia A: [Factor VIII](#/drug/factor-viii/major trauma) 50 units/kg
• Hemophilia B: [Factor IX](#/drug/factor-ix/major trauma) 100 units/kg

**Key principles:**
• **Do NOT delay factor for imaging** [2]
• Standard trauma resuscitation takes precedence
• Any hemophilia patient with peritoneal signs → suspect bleeding regardless of trauma history [2]
• Type and crossmatch, CBC, coagulation studies

**Post-stabilization factor goals:**
• Days 1–7: maintain factor level 80–100%
• Days 8–14: maintain 50%
• Taper based on clinical response [2]

Admit. Hematology and trauma surgery consultation.`,recommendation:"Factor to 100% STAT. Do not delay for imaging. Standard trauma resuscitation. Admit.",confidence:"definitive",citation:[2,10,11],calculatorLinks:[{id:"factor-dosing",label:"Factor Dosing Calculator"}],treatment:{firstLine:{drug:"Factor VIII (Hemophilia A) or Factor IX (Hemophilia B)",dose:"Factor VIII: 50 units/kg | Factor IX: 100 units/kg",route:"IV",frequency:"q8-12h (Factor VIII) or q18-24h (Factor IX) to maintain levels",duration:"Days 1-7: 80-100% target | Days 8-14: 50% target",notes:"ADMINISTER BEFORE IMAGING. Standard trauma resuscitation takes precedence."},monitoring:"Factor levels 30-60 min post-infusion, then q12-24h. Type and crossmatch, CBC, coags. Hematology + trauma surgery consult."},summary:"Trauma in hemophilia: factor to 100% immediately — standard trauma workup, activate MTP if needed",safetyLevel:"critical"},{id:"hemo-trauma-inhibitor",type:"result",module:2,title:"Major Trauma + Inhibitors — Bypassing Agents",body:`**⚠️ FACTOR WILL NOT WORK — USE BYPASSING AGENTS** [9][10]

**PREFERRED: rFVIIa (NovoSeven)** — especially if on emicizumab
• [rFVIIa](#/drug/rfviia/trauma inhibitor) **90 mcg/kg IV q2-3h** × 3 doses minimum
• OR single high dose: **270 mcg/kg** (subsequent doses q6h+)
• No maximum daily dose
• **Safe with emicizumab** [11]

**ALTERNATIVE: FEIBA**
• [FEIBA](#/drug/feiba/trauma inhibitor) **100 units/kg IV** (life-threatening dose)
• Repeat q8-12h as needed
• **⚠️ MAX 200 units/kg/day** (thrombotic risk)

---

**\uD83D\uDEA8 EMICIZUMAB (HEMLIBRA) WARNING:**

**If patient is on emicizumab prophylaxis:**
• **USE rFVIIa preferentially** — safe combination
• **AVOID FEIBA if possible** — FDA black box warning for thrombotic microangiopathy (TMA)
• If FEIBA must be used: **<50 U/kg/dose, <100 U/kg/day** [11]
• Watch for TMA: thrombocytopenia, hemolysis, renal dysfunction

---

**Standard trauma resuscitation takes precedence.** Admit. Hematology + trauma surgery consultation. [2][9]`,recommendation:"rFVIIa 90 mcg/kg q2-3h PREFERRED. FEIBA 100 U/kg alternative (max 200 U/kg/day). Avoid FEIBA if on emicizumab.",confidence:"definitive",citation:[2,9,10,11,12],treatment:{firstLine:{drug:"Recombinant Factor VIIa (NovoSeven)",dose:"90 mcg/kg OR single high dose 270 mcg/kg",route:"IV",frequency:"q2-3h (standard dose) OR q6h+ (high dose)",duration:"Minimum 3 doses, continue until bleeding controlled",notes:"PREFERRED for life-threatening bleeds. Safe with emicizumab. No daily maximum."},alternative:{drug:"FEIBA (Factor Eight Inhibitor Bypassing Activity)",dose:"100 units/kg (life-threatening bleed dose)",route:"IV",frequency:"q8-12h",duration:"Until bleeding controlled",notes:"⚠️ MAX 200 U/kg/day. AVOID if on emicizumab (TMA risk). If must use with emicizumab: <50 U/kg/dose, <100 U/kg/day."},monitoring:"Clinical response. Type and crossmatch, CBC, coags. Hematology + trauma surgery consult. If on emicizumab + FEIBA: watch for TMA."},summary:"Trauma + inhibitors: rFVIIa 90 mcg/kg q2-3h PREFERRED — FEIBA max 200 U/kg/day, avoid with emicizumab",safetyLevel:"critical"},{id:"hemo-factor-dosing",type:"info",module:3,title:"Factor Replacement Dosing Principles",body:`[Factor Products Reference](#/info/hemo-factor-products)

**Two types of factor concentrates:** [10]
1. **Recombinant** (manufactured in cell culture) — preferred
2. **Plasma-derived** (pooled human donor plasma) — acceptable alternative

Both are highly effective: **≥90% hemostasis rate after 1–2 doses** for typical bleeds. [10]

**Dosing formulas:**
• **Factor VIII:** 1 unit/kg → raises plasma level by **2%** (0.02 IU/mL)
• **Factor IX:** 1 unit/kg → raises plasma level by **~1%** (0.01 IU/mL) as a rule of thumb, but only **~0.8%** (age ≥12) or **~0.7%** (age <12) with recombinant factor IX (BeneFIX): multiply the calculated dose by 1.3 (age ≥12) or 1.4 (age <12). Severe/life-threatening bleed: 100–140 units/kg

**Round dose UP to the nearest whole vial.** Factor vials vary in unit content. [2]

Check peak factor levels 30–60 minutes after infusion for major/life-threatening bleeds. If little increase → suspect inhibitor. [10]

**⚠️ On emicizumab (Hemlibra):** aPTT, one-stage (clot-based) factor VIII assays and clot-based Bethesda titers are unreliable. Request a chromogenic factor VIII assay with bovine reagents (and a chromogenic Bethesda assay for inhibitors) and judge response clinically. [12]`,citation:[2,10,11],next:"hemo-factor-type",calculatorLinks:[{id:"factor-dosing",label:"Factor Dosing Calculator"}],summary:"Factor VIII: dose = weight × desired rise × 0.5. Factor IX: weight × desired rise × 1.0"},{id:"hemo-factor-type",type:"question",module:3,title:"Factor Type",body:"Which hemophilia type?",options:[{label:"Hemophilia A (Factor VIII deficiency)",next:"hemo-fviii-dosing"},{label:"Hemophilia B (Factor IX deficiency)",next:"hemo-fix-dosing"}],summary:"Determine factor type: VIII (hemophilia A, 80%) vs IX (hemophilia B, 20%) — different dosing"},{id:"hemo-fviii-dosing",type:"info",module:3,title:"Factor VIII Dosing",body:`**Formula:** Dose (units) = (Target% − Baseline%) ÷ 2 × Weight (kg)

**1 unit/kg raises factor VIII by ~2%** [2]

**Examples at 70 kg (assuming baseline 0%):**
• Target 50% → 1,750 units
• Target 80% → 2,800 units
• Target 100% → 3,500 units

**Half-life: 8–12 hours** — redose q8–12h for sustained coverage [2]

**Products:** [Factor VIII](#/drug/factor-viii/hemophilia a)
• Recombinant: Advate, Xyntha, Eloctate (extended half-life), Jivi, Adynovate
• Plasma-derived: Humate-P (also contains vWF), Koate-DVI

**Switching brands is acceptable in emergencies** — no clear evidence that switching increases inhibitor risk. [10]`,citation:[2,10,11],next:"hemo-products",summary:"Factor VIII: 1 IU/kg raises level ~2%. Half-life 8-12h. Dose = weight × target rise × 0.5",skippable:!0},{id:"hemo-fix-dosing",type:"info",module:3,title:"Factor IX Dosing",body:`**Formula:** Dose (units) = (Target% − Baseline%) × Weight (kg)

**1 unit/kg raises factor IX by ~1%** [2]

**Examples at 70 kg (assuming baseline 0%):**
• Target 50% → 3,500 units
• Target 80% → 5,600 units
• Target 100% → 7,000 units

**Half-life: 18–24 hours** — redose q18–24h [2]

**Products:** [Factor IX](#/drug/factor-ix/hemophilia b)
• Recombinant: BeneFIX, Alprolix (extended half-life), Rixubis, Rebinyn, Idelvion
• Plasma-derived: AlphaNine SD, Mononine

**Switching brands is acceptable in emergencies.** [10]`,citation:[2,10,11],next:"hemo-products",summary:"Factor IX: 1 IU/kg raises level ~1%. Half-life 18-24h. Dose = weight × target rise × 1.0",skippable:!0},{id:"hemo-products",type:"info",module:3,title:"Product Switching & Resource-Limited Settings",body:`**Product switching:**
No clear evidence that switching factor brands increases inhibitor risk. In emergencies where the patient's specific brand is unavailable, use an alternative brand. Prefer recombinant over plasma-derived when switching. [10]

**Resource-limited settings (no factor concentrate available):** [10]
• **Hemophilia A:** Cryoprecipitate — 1 bag per 6 kg body weight (max 10 bags). Contains high levels of factor VIII and vWF.
• **Hemophilia B:** Fresh frozen plasma (FFP) — 15 mL/kg initial dose.
• **Severe vWD:** Cryoprecipitate at same dosing as hemophilia A.

**Extended half-life products:** [11]
• Eloctate (factor VIII-Fc fusion) — ~1.5× longer half-life
• Alprolix (factor IX-Fc fusion) — ~3× longer half-life
• Patients on these may have different prophylaxis schedules

**Emicizumab (Hemlibra):** Bispecific antibody for hemophilia A prophylaxis. Does NOT treat acute bleeds — still requires factor VIII or bypassing agents for acute hemorrhage. [11]`,citation:[2,10,11],next:"hemo-dispo",summary:"Use recombinant products when available — plasma-derived as alternative, cryoprecipitate for FVIII only",skippable:!0},{id:"hemo-special",type:"question",module:4,title:"Special Populations",body:`Select the applicable special consideration:

[Inhibitor Management Guide](#/info/hemo-inhibitor-guide)`,citation:[2,10],options:[{label:"Suspected or known inhibitors",description:"~33% of hemophilia A, ~6.5% of hemophilia B",next:"hemo-inhibitor-assess",urgency:"urgent"},{label:"Mild hemophilia A",description:"Factor VIII 5–40% — DDAVP may suffice",next:"hemo-mild-a"},{label:"Neonate with suspected hemophilia",description:"New presentation, circumcision bleeding, ICH",next:"hemo-neonates"},{label:"Return to bleed management",description:"No special consideration",next:"hemo-bleed-type"}],summary:"Special populations: inhibitors, mild hemophilia A (DDAVP option), neonates, vWD"},{id:"hemo-inhibitor-assess",type:"question",module:4,title:"Inhibitor Titer Assessment",body:`**Inhibitors** are antibodies against infused factor that neutralize its activity. [10]

• **Low titer (<5 BU/mL):** Can sometimes be overcome with higher-dose factor
• **High titer (≥5 BU/mL):** Factor replacement is ineffective — requires bypassing agents

Inhibitor titers are not useful acutely (results not available in ED). If suspected, check post-infusion factor levels at 30–60 min — little increase suggests inhibitor. [10]`,citation:[2,10],options:[{label:"Low titer (<5 BU/mL)",description:"Low-responding inhibitor",next:"hemo-low-inhibitor"},{label:"High titer (≥5 BU/mL)",description:"Requires bypassing agents",next:"hemo-high-inhibitor",urgency:"urgent"},{label:"Unknown — treat as high titer",description:"Safer assumption when titer unknown",next:"hemo-high-inhibitor",urgency:"urgent"}],summary:"Poor response to factor replacement? Check for inhibitor antibody — changes management completely",safetyLevel:"critical"},{id:"hemo-low-inhibitor",type:"result",module:4,title:"Low-Titer Inhibitor Management",body:`**Patients with low-titer, low-responding inhibitors (<5 BU/mL) can still be treated with factor concentrates at higher doses.** [10]

**Loading dose formula to neutralize inhibitor:** [10]
[Body weight (kg) × 80 × (1 − hematocrit) × antibody titer (BU/mL)]
+ additional 50 units/kg above the calculated loading dose

**Then:** Check post-infusion factor level at 30–60 minutes to confirm adequate response.

If factor level does not rise adequately → reclassify as high-titer and switch to bypassing agents.

Consult hematology for all patients with inhibitors.`,recommendation:"Higher-dose factor with loading dose to neutralize inhibitor. Check post-infusion levels. Hematology consult.",confidence:"recommended",citation:[2,10],treatment:{firstLine:{drug:"Factor VIII or Factor IX (higher dose)",dose:"[Weight(kg) x 80 x (1-Hct) x titer(BU/mL)] + 50 units/kg",route:"IV",frequency:"Per clinical need",duration:"Until bleeding controlled",notes:"Loading dose to neutralize inhibitor. If inadequate response, switch to bypassing agents."},alternative:{drug:"FEIBA or rFVIIa",dose:"FEIBA 50-100 units/kg | rFVIIa 90 mcg/kg",route:"IV",frequency:"FEIBA q12h | rFVIIa q2-3h",duration:"Until bleeding controlled",notes:"Use if factor does not achieve adequate response."},monitoring:"Check post-infusion factor level at 30-60 min. Hematology consult mandatory."},summary:"Low-titer inhibitor (<5 BU): can use high-dose factor to overwhelm antibody — monitor response"},{id:"hemo-high-inhibitor",type:"result",module:4,title:"High-Titer Inhibitor — Bypassing Agents",body:`**Factor replacement will NOT work. Use a bypassing agent:** [9][10]

**Option 1: [FEIBA](#/drug/feiba/high titer inhibitor)**
• Joint bleeds: 50–75 units/kg
• Life-threatening bleeds: 100 units/kg
• Repeat q12h as needed
• **⚠️ Do NOT exceed 200 units/kg/day** (thrombotic risk) [10]

**Option 2: [Recombinant Factor VIIa (NovoSeven)](#/drug/rfviia/high titer inhibitor)**
• Standard: 90 mcg/kg q2–3h × 3 doses
• OR single high dose: 270 mcg/kg
• If 270 mcg/kg used, subsequent doses separated by ≥6 hours [10]

**FEIBA vs rFVIIa:** Equally efficacious (FENOC trial). Some patients respond better to one vs the other. rFVIIa preferred for factor IX deficiency with inhibitors (allergic reaction risk to FIX). [9]

**⚠️ Emicizumab (Hemlibra) + FEIBA warning:** Patients on emicizumab prophylaxis who need bypassing agents should receive rFVIIa preferentially. FEIBA + emicizumab carries FDA black box warning for thrombotic microangiopathy. If FEIBA must be used, limit to <50 U/kg and <100 U/kg/day. [11]

**Refractory bleeds (10–20% of cases):** Sequential alternating FEIBA and rFVIIa q6h. Reserve for life/limb-threatening bleeds with hematology guidance. [10]

Administer within 1 hour of bleeding onset when possible. [10]`,recommendation:"FEIBA or rFVIIa. Equally efficacious. Do not exceed FEIBA 200 u/kg/day. Hematology consult mandatory.",confidence:"recommended",citation:[2,9,10,11],treatment:{firstLine:{drug:"FEIBA (Factor Eight Inhibitor Bypassing Activity)",dose:"Joint bleeds: 50-75 units/kg | Life-threatening: 100 units/kg",route:"IV",frequency:"q12h as needed",duration:"Until bleeding controlled",notes:"MAX 200 units/kg/day (thrombotic risk). Administer within 1h of bleed onset."},alternative:{drug:"Recombinant Factor VIIa (NovoSeven)",dose:"90 mcg/kg x 3 doses OR single dose 270 mcg/kg",route:"IV",frequency:"q2-3h (standard) OR q6h+ (if 270 mcg/kg used)",duration:"Until bleeding controlled",notes:"Preferred for Factor IX inhibitors (allergic risk to FIX). Equally efficacious to FEIBA (FENOC trial)."},monitoring:"Clinical response. Hematology consult mandatory. For refractory bleeds, sequential alternating FEIBA + rFVIIa q6h."},summary:"High-titer inhibitor (≥5 BU): bypassing agents required — FEIBA 50-100 U/kg or rFVIIa 90 mcg/kg",safetyLevel:"critical"},{id:"hemo-mild-a",type:"result",module:4,title:"Mild Hemophilia A — Desmopressin Option",body:`**For patients with mild hemophilia A (factor VIII 5–40%), [Desmopressin (DDAVP)](#/drug/desmopressin/hemophilia) can be used in lieu of factor concentrate.** [10]

**Dosing:**
• IV: 0.3 mcg/kg (dilute in 50 mL NS, infuse over 20–30 min)
• Intranasal: 150 mcg (<50 kg) or 300 mcg (≥50 kg)
• **Use the HIGH-CONCENTRATION nasal spray** (150 mcg/spray — NOT the lower dose used for enuresis) [10]

**Raises factor VIII 2- to 6-fold from baseline** — generally adequate for simple bleeds. [10]

**Precautions:**
• **Documented prior desmopressin challenge response is required** before relying on this therapy [3]
• Limit fluid intake to maintenance for 24 hours (water retention risk)
• Use normal saline if giving IV fluids
• Maximum 2–3 doses (tachyphylaxis as stores deplete)
• Monitor electrolytes if multiple doses

**NOT effective for hemophilia B** — virtually no evidence for desmopressin in factor IX deficiency. [10]`,recommendation:"DDAVP 0.3 mcg/kg IV or intranasal. Requires prior documented response. Max 2–3 doses. Not for hemophilia B.",confidence:"recommended",citation:[3,10,11],treatment:{firstLine:{drug:"Desmopressin (DDAVP)",dose:"IV: 0.3 mcg/kg | Intranasal: 150 mcg (<50kg) or 300 mcg (>=50kg)",route:"IV (dilute in 50mL NS, infuse over 20-30 min) or Intranasal",frequency:"Once, may repeat up to 2-3 doses total",duration:"Single dose often sufficient",notes:"Use HIGH-CONCENTRATION nasal spray (Stimate 150mcg/spray). Raises FVIII 2-6 fold. NOT for hemophilia B."},alternative:{drug:"Factor VIII concentrate",dose:"Per target level and bleed severity",route:"IV",frequency:"Per clinical need",duration:"Per bleed severity",notes:"Use if DDAVP response inadequate or not previously documented."},monitoring:"Restrict fluids to maintenance x24h (water retention risk). Monitor electrolytes with multiple doses. Use NS if IV fluids needed."},summary:"DDAVP for mild hemophilia A: releases stored FVIII — test dose response. No effect in hemophilia B"},{id:"hemo-neonates",type:"result",module:4,title:"Neonatal Hemophilia",body:`**30% of hemophilia is caused by de novo mutations — no family history.** [10]

**Key considerations:**
• Maintain high index of suspicion for ICH in neonates with unusual intracranial hemorrhage
• Consider screening imaging (ultrasound or CT) for all newborns with family history of hemophilia + instrument-assisted delivery [10]
• Average age of diagnosis for severe hemophilia A: 1.2 years [10]
• Average age of diagnosis for mild hemophilia with no family history: 5.3 years [10]

**Circumcision bleeding:**
• 50% of boys with severe hemophilia A have uncomplicated circumcision [10]
• Significant circumcision bleeding should prompt screening

**Initial presentation patterns in infants:** [10]
• Hematomas (17–40% of infants with hemophilia)
• Large soft-tissue bleeds with minimal trauma
• Slow-resolving bruising

**If hemophilia suspected:** CBC, PT/PTT, factor VIII and IX levels. Consult hematology.`,recommendation:"High suspicion in neonates with unusual bleeding. 30% have no family history. Screen with CBC, PT/PTT, factor levels.",confidence:"recommended",citation:[10],summary:"Neonatal hemophilia: ICH from delivery, circumcision bleeding — factor replacement same principles",safetyLevel:"warning"},{id:"hemo-vwd",type:"info",module:5,title:"Von Willebrand Disease Overview",body:`[vWF Dosing Reference](#/info/hemo-vwf-dosing)

**Most common inherited bleeding disorder** — prevalence up to 1%, but only ~10% are symptomatic. [3]

**vWF functions:** [10]
1. Platelet adhesion to injured vessel wall (GPIb/IX binding)
2. Platelet aggregation (GPIIb/IIIa interaction)
3. Stabilizes factor VIII in circulation (prevents degradation by protein C)

**Types:**
• **Type 1 (80%)** — quantitative deficiency, vWF:Ag <30–40%
• **Type 2A (10%)** — qualitative defect, can't form HMW multimers
• **Type 2B** — gain-of-function, excess platelet binding → thrombocytopenia
• **Type 2M** — structural defects
• **Type 2N** — can't bind factor VIII → mimics hemophilia A
• **Type 3 (<1 in 1M)** — undetectable vWF, severe bleeding like hemophilia

**Testing:** vWF:Ag, vWF:RCo, factor VIII level. **Caution:** vWF is an acute phase reactant — false negatives common during acute illness. [3]`,citation:[3,4,10],next:"hemo-vwd-bleed",summary:"Von Willebrand disease: most common inherited bleeding disorder — autosomal dominant, types 1-3"},{id:"hemo-vwd-bleed",type:"question",module:5,title:"vWD Bleeding Severity",body:"What is the bleeding severity?",citation:[3,4],options:[{label:"Minor bleed",description:"Mucosal, epistaxis, minor procedure",next:"hemo-vwd-minor"},{label:"Major bleed or surgery",description:"Significant hemorrhage, operative",next:"hemo-vwd-major"},{label:"Menorrhagia",description:"Heavy menstrual bleeding",next:"hemo-vwd-menorrhagia"}],summary:"Classify vWD bleed severity: minor (mucosal) vs major (surgical, ICH) — guides treatment intensity"},{id:"hemo-vwd-minor",type:"question",module:5,title:"Minor Bleed — DDAVP Responsiveness",body:`Does this patient have a **documented prior response** to desmopressin? [3]

A desmopressin challenge test must have been performed previously showing adequate vWF rise.

**⚠️ Do NOT rely on desmopressin without prior documented response.** [4]`,citation:[3,4],options:[{label:"Yes — known DDAVP responder",description:"Documented response",next:"hemo-vwd-ddavp"},{label:"No / unknown / Type 2B or 3",description:"Use vWF concentrate",next:"hemo-vwd-concentrate-minor"}],summary:"Minor vWD bleed: determine if DDAVP-responsive (Type 1 usually yes, Type 2B/3 contraindicated)"},{id:"hemo-vwd-ddavp",type:"result",module:5,title:"vWD Minor Bleed — Desmopressin",body:`**[Desmopressin (DDAVP)](#/drug/desmopressin/von willebrand):** [4]
• IV: 0.3 mcg/kg (dilute in 50 mL NS, infuse over 20–30 min)
• Intranasal: one 150-mcg spray (<50 kg) or two 150-mcg sprays = 300 mcg (≥50 kg)
• **Use HIGH-CONCENTRATION spray** (Stimate® 150 mcg/spray — NOT the lower dose for enuresis) [4]

**Precautions:**
• Restrict fluid intake to maintenance × 24 hours
• If giving IV fluids → use normal saline only
• Maximum 2–3 doses (tachyphylaxis as endothelial vWF stores deplete)
• Monitor serum electrolytes with multiple doses
• Side effects: facial swelling, headache, water retention

**Contraindicated in Type 2B vWD** — can worsen thrombocytopenia by releasing abnormal vWF. [4]

If inadequate response → switch to vWF-containing concentrate.`,recommendation:"DDAVP 0.3 mcg/kg IV or 150/300 mcg intranasal. Max 2–3 doses. Restrict fluids. Contraindicated in Type 2B.",confidence:"recommended",citation:[3,4,10],treatment:{firstLine:{drug:"Desmopressin (DDAVP)",dose:"IV: 0.3 mcg/kg | Intranasal: 150 mcg (<50kg) or 300 mcg (>=50kg)",route:"IV (dilute in 50mL NS, infuse over 20-30 min) or Intranasal",frequency:"Once, may repeat up to 2-3 doses total",duration:"Until bleeding controlled",notes:"Use HIGH-CONCENTRATION spray (Stimate 150mcg/spray). CONTRAINDICATED in Type 2B vWD."},alternative:{drug:"vWF/FVIII Concentrate (Humate-P)",dose:"30-60 RCo units/kg loading, then 20-40 RCo units/kg",route:"IV",frequency:"q12-48h",duration:"Maintain levels >50 IU/dL x 3-5 days",notes:"Use if DDAVP response inadequate."},monitoring:"Restrict fluids to maintenance x24h. Monitor serum electrolytes with multiple doses. Use NS if IV fluids needed."},summary:"DDAVP 0.3 mcg/kg IV/SQ for vWD Type 1 minor bleeds — releases stored vWF and FVIII"},{id:"hemo-vwd-concentrate-minor",type:"result",module:5,title:"vWD Minor Bleed — vWF Concentrate",body:`**[vWF/FVIII Concentrate (Humate-P)](#/drug/vwf-concentrate/minor bleed):** [3][4]

• **Loading dose:** 30–60 RCo units/kg
• **Maintenance:** 20–40 RCo units/kg q12–48h
• **Maintain** vWF:RCo and factor VIII >50 IU/dL × 3–5 days [3]

Monitor daily trough vWF:RCo and factor VIII levels.

**Watch for excessive factor VIII accumulation** over multiple days of treatment — can increase thrombotic risk. [4]`,recommendation:"vWF concentrate 30–60 RCo U/kg loading, then 20–40 U/kg maintenance. Maintain levels >50 IU/dL × 3–5 days.",confidence:"recommended",citation:[3,4],treatment:{firstLine:{drug:"vWF/FVIII Concentrate (Humate-P)",dose:"Loading: 30-60 RCo units/kg | Maintenance: 20-40 RCo units/kg",route:"IV",frequency:"Loading once, then q12-48h maintenance",duration:"3-5 days (maintain vWF:RCo and FVIII >50 IU/dL)",notes:"Watch for FVIII accumulation over multiple days - thrombotic risk."},monitoring:"Daily trough vWF:RCo and factor VIII levels. Monitor for thrombotic complications with prolonged therapy."},summary:"vWF concentrate (Humate-P) for DDAVP-unresponsive minor bleeds — dose 40-60 IU/kg",skippable:!0},{id:"hemo-vwd-major",type:"result",module:5,title:"vWD Major Bleed — vWF Concentrate",body:`**[vWF/FVIII Concentrate (Humate-P)](#/drug/vwf-concentrate/major bleed):** [3][4]

• **Loading dose:** 40–60 RCo units/kg
• **Maintenance:** 20–40 RCo units/kg q8–24h
• **Maintain** vWF:RCo and factor VIII >50 IU/dL × **at least 7 days** [3]

Monitor daily trough levels.

**Avoid excessively high factor VIII levels** — can accumulate over time with repeated dosing. [4]

Admit for level monitoring and ongoing factor administration.`,recommendation:"vWF concentrate 40–60 RCo U/kg loading, then 20–40 U/kg maintenance. Maintain >50 IU/dL × 7+ days. Admit.",confidence:"recommended",citation:[3,4],treatment:{firstLine:{drug:"vWF/FVIII Concentrate (Humate-P)",dose:"Loading: 40-60 RCo units/kg | Maintenance: 20-40 RCo units/kg",route:"IV",frequency:"Loading once, then q8-24h maintenance",duration:"At least 7 days (maintain vWF:RCo and FVIII >50 IU/dL)",notes:"Admit for level monitoring. Avoid excessively high FVIII levels - thrombotic risk."},monitoring:"Daily trough vWF:RCo and factor VIII levels. Monitor for thrombotic complications. Admission required."},summary:"Major vWD bleed: vWF concentrate 60-80 IU/kg, maintain through levels >50% for 7-14 days",safetyLevel:"warning"},{id:"hemo-vwd-menorrhagia",type:"result",module:5,title:"vWD Menorrhagia Management",body:`**First-line:** Hormonal contraceptives (oral contraceptive pills) [3]

**Adjunctive therapies:**
• [Desmopressin (DDAVP)](#/drug/desmopressin/von willebrand) — if documented responder
• [Aminocaproic Acid](#/drug/aminocaproic-acid/hemophilia mucosal) 50–60 mg/kg q6h (max 5 g) × 5–7 days
• OR [Tranexamic Acid](#/drug/tranexamic-acid/hemophilia mucosal) 10–15 mg/kg PO q8–12h

**⚠️ Check urinalysis before starting antifibrinolytics** — contraindicated with hematuria. [3]

**Menorrhagia definition:** Bleeding >7 days OR >80 mL blood loss per cycle. [10]

Menorrhagia may be the first or only sign of vWD in adolescent females. [1]

**Family screening:** Consider testing family members for bleeding disorders given autosomal inheritance. [3]`,recommendation:"Hormonal contraceptives first-line. Add DDAVP and/or antifibrinolytics as adjuncts. Screen family members.",confidence:"recommended",citation:[1,3,4,10],treatment:{firstLine:{drug:"Hormonal Contraceptives (OCPs)",dose:"Standard oral contraceptive regimen",route:"PO",frequency:"Daily (per OCP regimen)",duration:"Ongoing",notes:"First-line therapy for vWD menorrhagia. May be only sign of vWD in adolescent females."},alternative:{drug:"Aminocaproic Acid",dose:"50-60 mg/kg (max 5 g/dose)",route:"PO",frequency:"q6h",duration:"5-7 days during menses",notes:"Check urinalysis first - contraindicated with hematuria."},otherOption:{drug:"Tranexamic Acid",dose:"10-15 mg/kg",route:"PO",frequency:"q8-12h",duration:"5-7 days during menses",notes:"Alternative antifibrinolytic. Same hematuria contraindication."},monitoring:"Check urinalysis before antifibrinolytics. Consider DDAVP if documented responder. Screen family members."},summary:"vWD menorrhagia: TXA + OCP first-line, DDAVP or vWF concentrate for severe cases",skippable:!0},{id:"hemo-dispo",type:"question",module:6,title:"Disposition",body:"Disposition depends on bleed type and severity. [2]",citation:[2,10],options:[{label:"Minor bleed — consider discharge",description:"Hemarthrosis, minor mucosal, hematuria (resolved)",next:"hemo-discharge"},{label:"Moderate-severe bleed — admit",description:"ICH, iliopsoas, GI, major trauma, muscle with complications",next:"hemo-admit"}],summary:"Disposition based on bleed severity and factor response — discharge minor, admit major"},{id:"hemo-discharge",type:"result",module:6,title:"Discharge Criteria",body:`**Discharge is appropriate for:** [2][10]
• Hemarthrosis (after factor administration)
• Minor mucosal bleeding (controlled)
• Hematuria (responding to hydration)

**Requirements for safe discharge:**
• Bleeding controlled after factor administration
• Reliable family comfortable with monitoring
• Home factor infusion capability (if available)
• **Clear hematologist contact established** — critical for safe discharge [10]
• Follow-up within 24–48 hours
• Return precautions provided: worsening pain, swelling, new bleeding, headache, altered mental status

**Caveat:** Families with no prior experience managing significant bleeds may need inpatient monitoring even for hemarthrosis. [10]`,recommendation:"Discharge if bleeding controlled, reliable family, hematologist contact, follow-up in 24–48h.",confidence:"recommended",citation:[2,10],summary:"Discharge minor bleeds with factor access confirmed, hematology follow-up within 24-48h"},{id:"hemo-admit",type:"result",module:6,title:"Admission Criteria",body:`**Admit for:** [2][10]
• **ICH** → ICU + neurosurgery consult
• **Iliopsoas hemorrhage** → floor with strict bed rest
• **GI hemorrhage** → floor + GI consult
• **Major trauma** → per trauma team
• **Muscle bleed with concern for compartment syndrome**
• **Unreliable family or follow-up**
• **New diagnosis requiring further workup**
• **Patients with inhibitors and significant bleeding**

**Hematology consult for ALL admitted patients.**

**Factor monitoring:** Check levels q12–24h for severe bleeds. Adjust dosing to maintain target levels per bleed type.`,recommendation:"Admit for ICH (ICU), iliopsoas, GI bleed, major trauma, inhibitor patients, or unreliable follow-up. Hematology consult.",confidence:"recommended",citation:[2,10],summary:"Admit life-threatening bleeds, inhibitor patients, and bleeds requiring serial factor dosing"},{id:"hemo-rare",type:"result",module:1,title:"Rare Bleeding Disorder",body:`**Prolongation of both PT and PTT suggests:** [10]
• Factor V deficiency
• Factor X deficiency
• Fibrinogen deficiency
• Prothrombin (factor II) deficiency
• Combined factor deficiencies

These **rare bleeding disorders** collectively represent only **3% of all inherited bleeding disorders**, each occurring with a prevalence of ~1 in 500,000. [10]

**Management:**
• Hematology consultation urgently
• Specific factor assays
• If active bleeding: consider FFP 15 mL/kg as initial empiric therapy
• Type and crossmatch`,recommendation:"Rare bleeding disorder — hematology consult. FFP as empiric therapy. Specific factor assays.",confidence:"consider",citation:[10],treatment:{firstLine:{drug:"Fresh Frozen Plasma (FFP)",dose:"15 mL/kg",route:"IV",frequency:"Once, repeat as needed based on bleeding",duration:"Until specific factor identified and targeted therapy started",notes:"Empiric therapy for active bleeding. Contains all clotting factors."},monitoring:"Hematology consult urgently. Specific factor assays. Type and crossmatch. Monitor PT/PTT response."},summary:"Rare bleeding disorders (factor XI, XIII, etc.): hematology consult, FFP or specific concentrate",skippable:!0}],c=a.length,d=["Initial Assessment","Bleed Management","Factor Dosing","Special Populations","Von Willebrand Disease","Disposition"],e=[{num:1,text:"Singleton T, Kruse-Jarres R, Leissinger C. Emergency department care for patients with hemophilia and von Willebrand disease. J Emerg Med. 2010;39(2):158-165."},{num:2,text:"Srivastava A, Santagostino E, Dougall A, et al. WFH Guidelines for the Management of Hemophilia, 3rd edition. Haemophilia. 2020;26(Suppl 6):1-158. doi:10.1111/hae.14046"},{num:3,text:"Nichols WL, Hultin MB, James AH, et al. The diagnosis, evaluation and management of von Willebrand disease. National Heart Lung and Blood Institute. NIH Publication No. 08-5832. 2012."},{num:4,text:"Mannucci PM. Treatment of von Willebrand's disease. N Engl J Med. 2004;351(7):683-694."},{num:5,text:"Josephson N. The hemophilias and their clinical management. Hematology Am Soc Hematol Educ Program. 2013;2013:261-267."},{num:6,text:"Fowler H, Lacey R, Keaney J, et al. Emergency and out of hours care of patients with inherited bleeding disorders. Haemophilia. 2012;18(3):e126-e131."},{num:7,text:"Witmer CM, Raffini LJ, Manno CS. Utility of computed tomography of the head following head trauma in boys with haemophilia. Haemophilia. 2007;13(5):560-566."},{num:8,text:"Hermans C, De Moerloose P, Fisher K, et al. Management of acute haemarthrosis in haemophilia A without inhibitors: literature review, European survey and recommendations. Haemophilia. 2011;17(3):383-392."},{num:9,text:"Astermark J, Donfield SM, Di Michele DM, et al. A randomized comparison of bypassing agents in hemophilia complicated by an inhibitor: the FEIBA NovoSeven Comparative (FENOC) Study. Blood. 2007;109(2):546-551."},{num:10,text:"Schwartz KR, Rubinstein M. Hemophilia and von Willebrand disease in children: emergency department evaluation and management. Pediatric Emergency Medicine Practice. 2015;12(9):1-24."},{num:11,text:"Lewandowska MD. Acute treatment of bleeding and surgery in hemophilia A and B. UpToDate. 2024. Accessed March 2026."},{num:12,text:"MASAC Document #268. Recommendation on the use and management of emicizumab-kxwh (Hemlibra) for hemophilia A with and without inhibitors. National Bleeding Disorders Foundation. 2022."}];export{c as HEMOPHILIA_NODE_COUNT,a as HEMOPHILIA_NODES,d as HEMOPHILIA_MODULE_LABELS,b as HEMOPHILIA_CRITICAL_ACTIONS,e as HEMOPHILIA_CITATIONS};
