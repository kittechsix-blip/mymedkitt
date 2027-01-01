import"./shared-bhdkw3cb.js";var a=[{text:"Massive Transfusion Protocol (MTP): ABC score ≥2 or Shock Index ≥1.0; 1:1:1 ratio (PRBC:FFP:platelets)",nodeId:"bt-mtp-protocol"},{text:"TXA (Tranexamic Acid) within 3 hours of injury: 1g bolus over 10 min, then 1g over 8h (max benefit <1h)",nodeId:"bt-txa"},{text:"Calcium replacement: 1 g calcium during or right after the first unit of blood product, then after every 4 units; give calcium if ionized Ca <1.2 mmol/L",nodeId:"bt-calcium"},{text:"Acute hemolytic reaction: STOP transfusion, verify ID, fluids + bicarb for renal protection",nodeId:"bt-ahtr"},{text:"TACO (Circulatory Overload) vs TRALI (Lung Injury): BNP elevated = TACO (diuretics work); BNP normal = TRALI (supportive only)",nodeId:"bt-taco-trali"},{text:"Hypocalcemia impairs coagulation cascade - must be repleted during massive transfusion",nodeId:"bt-calcium"}],b=["Overview & Indications","Massive Transfusion Protocol","Component Therapy","Complications","TACO vs TRALI","Special Situations","Adjuncts","Quick Reference"],c=[{id:"bt-start",type:"question",module:1,title:"Blood Transfusions",body:`**Comprehensive Transfusion Medicine Guide**

Evidence-based protocols for emergency and critical care.

**Key Topics:**

**Massive Transfusion Protocol:**
- Activation criteria (ABC score, Shock Index)
- 1:1:1 ratio, cooler contents

**Component Therapy:**
- PRBCs, FFP, platelets, cryoprecipitate
- Restrictive vs liberal thresholds

**Complications:**
- TACO, TRALI, hemolytic reactions
- Hypocalcemia, hyperkalemia, hypothermia

**Adjuncts:**
- TXA, calcium replacement, PCC

Select topic:`,citation:[1,2],options:[{label:"Massive Transfusion Protocol",next:"bt-mtp-overview"},{label:"Component Therapy",next:"bt-component-overview"},{label:"Transfusion Complications",next:"bt-complications-overview"},{label:"TACO vs TRALI",next:"bt-taco-trali"},{label:"Special Situations",next:"bt-special-overview"},{label:"Adjuncts (TXA, Calcium, PCC)",next:"bt-adjuncts-overview"},{label:"Quick Reference",next:"bt-quick-reference"}],summary:"Transfusion guide: MTP, components, complications, TACO/TRALI, special situations, adjuncts"},{id:"bt-mtp-overview",type:"question",module:2,title:"Massive Transfusion Protocol",body:`**When to Activate MTP**

**ABC Score (Assessment of Blood Consumption):**
- 1 point each:
  - HR ≥120 bpm
  - SBP ≤90 mmHg
  - Penetrating torso injury
  - Positive FAST exam
- **Score ≥2:** 75% sensitivity, 86% specificity for MT need

**Shock Index (SI = HR/SBP):**
- **SI ≥1.0:** Stronger predictor than ABC
- AUROC 0.83, Sens 67.7%, Spec 81.3%

**Clinical Triggers:**
- Ongoing hemorrhagic shock despite 2L crystalloid
- Persistent SBP <90 despite fluids
- Visible ongoing hemorrhage + hemodynamic instability

Select topic:`,citation:[1,2,3],options:[{label:"MTP Protocol Details",next:"bt-mtp-protocol"},{label:"Product Ratios & Cooler",next:"bt-mtp-cooler"},{label:"Deactivation Criteria",next:"bt-mtp-deactivate"},{label:"Back to Overview",next:"bt-start"}],summary:"MTP activation: ABC score ≥2 or SI ≥1.0; ongoing hemorrhagic shock despite resuscitation"},{id:"bt-mtp-protocol",type:"info",module:2,title:"MTP Protocol",body:`**MASSIVE TRANSFUSION PROTOCOL**

**Definition:** ≥10 units PRBCs in 24h OR ≥4 units in 1 hour with ongoing bleeding

**1:1:1 Ratio (Standard MTP):**
- 1 PRBC : 1 FFP : 1 platelet unit
- Approximates whole blood composition
- Evidence supports survival benefit

**Activation Steps:**
1. Call blood bank: "Activate MTP"
2. Provide patient location, 2 identifiers
3. First cooler arrives in ~10 min
4. Send type & screen (don't delay transfusion)

**Initial Resuscitation:**
- O negative PRBCs (uncrossmatched)
- Limit crystalloid (increases coagulopathy)
- Warm all products
- Give TXA within 3 hours
- Calcium replacement every 4 units

**Monitoring:**
- Labs q30-60 min: CBC, PT/INR, fibrinogen, iCa, lactate
- TEG/ROTEM if available (goal-directed)

**Target thresholds during MTP:**
- Fibrinogen >150-200 mg/dL
- Platelets >50k (>100k if CNS bleed)
- INR <1.5
- iCa >1.1 mmol/L`,citation:[1,2,3],options:[{label:"Cooler Contents",next:"bt-mtp-cooler"},{label:"TXA Protocol",next:"bt-txa"},{label:"Calcium Protocol",next:"bt-calcium"},{label:"Back to MTP Overview",next:"bt-mtp-overview"}],summary:"MTP: 1:1:1 ratio (PRBC:FFP:plt); O neg first; TXA + calcium; labs q30-60min; target fib >150, plt >50k"},{id:"bt-mtp-cooler",type:"info",module:2,title:"MTP Cooler Contents",body:`**TYPICAL MTP COOLER CONTENTS**

**First Cooler (Emergency Release):**
- 4 units O negative PRBCs (uncrossmatched)
- 2 units FFP (thawed or liquid plasma)
- 1 unit platelet concentrate (pooled)
- TXA 1g preloaded (some institutions)

**Subsequent Coolers:**
- 4-6 units type-specific PRBCs
- 4 units FFP
- 1-2 units platelets
- 10 units cryoprecipitate (if fibrinogen low)

**Whole Blood (If Available):**
- Approximates 1:1:1 naturally
- Lower citrate burden
- Reduces transfusion volume
- Not widely available in US

**Important Notes:**
- FFP takes 20-30 min to thaw (have bank start early)
- Platelets stored at room temp (bacterial risk higher)
- Warm all products (prevent hypothermia)
- Each cooler arrival = reassess bleeding status`,citation:[1,2],options:[{label:"Back to MTP Protocol",next:"bt-mtp-protocol"},{label:"Deactivation Criteria",next:"bt-mtp-deactivate"}],summary:"MTP cooler: 4 O neg PRBCs, 2 FFP, 1 plt unit; FFP takes 20-30 min to thaw; warm all products"},{id:"bt-mtp-deactivate",type:"info",module:2,title:"MTP Deactivation",body:`**WHEN TO DEACTIVATE MTP**

**Deactivation Criteria:**
- Hemorrhage controlled (surgery, IR, direct pressure)
- Hemodynamic stability achieved
- No ongoing massive transfusion requirement
- Coagulopathy corrected (INR normalized, fibrinogen adequate)
- No further transfusions anticipated in next 4 hours

**Transition to Standard Transfusion:**
- Switch to type-specific blood
- Continue monitoring labs
- Maintain restrictive thresholds

**Post-MTP Monitoring:**
- Watch for delayed complications:
  - TACO (circulatory overload)
  - TRALI (lung injury)
  - Delayed hemolytic reaction (3-10 days)
- Check fibrinogen, platelets, calcium
- Reassess need for additional products

**Communication:**
- Notify blood bank: "Deactivate MTP"
- Return unused products promptly
- Document total products given`,citation:[1,2],options:[{label:"Back to MTP Overview",next:"bt-mtp-overview"},{label:"Complications Overview",next:"bt-complications-overview"}],summary:"Deactivate MTP when: hemorrhage controlled, hemodynamically stable, coagulopathy corrected, no further MT needed"},{id:"bt-component-overview",type:"question",module:3,title:"Component Therapy",body:`**Blood Component Selection**

**PRBCs:**
- Restrictive threshold: Hgb <7 g/dL (stable)
- Acute MI: Hgb <10 g/dL. Stable heart disease: Hgb <8 g/dL. Hemorrhagic shock: treat the bleeding, not the number
- 1 unit = ↑Hgb ~1 g/dL

**FFP:**
- PT/aPTT >1.5x normal with bleeding
- Fibrinogen <1.0 g/L with bleeding
- Dose: 10-15 mL/kg

**Platelets:**
- Active bleed + plt <50k
- Procedure: plt >50k needed
- 1 transfusion = ↑plt 5-10k

**Cryoprecipitate:**
- Fibrinogen <1.0-1.5 g/L with bleeding
- 10 units ↑fibrinogen ~75 mg/dL

Select component:`,citation:[4,5],options:[{label:"PRBCs (Red Cells)",next:"bt-prbc"},{label:"FFP (Plasma)",next:"bt-ffp"},{label:"Platelets",next:"bt-platelets"},{label:"Cryoprecipitate",next:"bt-cryo"},{label:"Back to Overview",next:"bt-start"}],summary:"Component therapy: PRBCs (Hgb <7 restrictive), FFP (PT >1.5x), platelets (<50k + bleed), cryo (fib <1.0)"},{id:"bt-prbc",type:"info",module:3,title:"PRBCs (Packed Red Blood Cells)",body:`**PACKED RED BLOOD CELLS**

**Indications:**
- Acute hemorrhage requiring O2-carrying capacity
- Symptomatic anemia
- Cause not yet known: [Before the first unit](#/tree/anemia-workup/node/anemia-labs)

**Hemoglobin Thresholds:**

**Restrictive (Stable Patients):**
- Transfuse if Hgb <7 g/dL
- Outcomes equivalent or better than liberal
- Use in most ICU, surgical, GI bleed patients

**Higher Thresholds (Specific Indications):**
- Acute MI: under 10 g/dL (AABB 2025, low certainty) [16]
- Stable heart disease: under 8 g/dL (AABB 2023) [17]
- Hemorrhagic shock: treat the bleeding, not the number

**Dosing:**
- 1 unit PRBC = ~300-400 mL (additive-solution units, the most common type; 225-350 mL without additive solution)
- 1 unit increases Hgb ~1 g/dL (or Hct 3%)
- **Pediatric:** 10-20 mL/kg (5-10 mL/kg ↑Hgb 10 g/L)

**Administration:**
- Use blood warmer for rapid transfusion
- Standard rate: 2-4 hours per unit
- Emergency: wide open (minutes)
- Never add medications to blood`,citation:[4,5,16,17],options:[{label:"Back to Component Overview",next:"bt-component-overview"}],summary:"PRBCs: restrictive Hgb <7 (stable), <10 acute MI, <8 stable heart disease; 1 unit ↑Hgb 1 g/dL; peds 10-20 mL/kg"},{id:"bt-ffp",type:"info",module:3,title:"Fresh Frozen Plasma (FFP)",body:`**FRESH FROZEN PLASMA**

**Indications:**
- PT >1.5x normal with active bleeding
- aPTT >1.5x normal with active bleeding
- Fibrinogen <1.0 g/L with bleeding
- Warfarin reversal (when PCC unavailable)
- Massive transfusion (MTP component)
- TTP (therapeutic plasma exchange)

**Dosing:**
- **Standard:** 10-15 mL/kg (3-4 units adult)
- Achieves ~30% factor replacement
- **Warfarin reversal:** 5-8 mL/kg (10% factor replacement acceptable)

**Important Notes:**
- Takes 20-30 min to thaw
- Order early if anticipating need
- Liquid plasma (never frozen) faster if available

**NOT Indicated For:**
- Volume expansion (use crystalloid)
- Heparin reversal (use protamine)
- DOAC reversal (use specific antidotes or PCC)
- Routine post-cardiac bypass`,citation:[4,5],options:[{label:"PCC for Warfarin Reversal",next:"bt-pcc"},{label:"Back to Component Overview",next:"bt-component-overview"}],summary:"FFP: PT/aPTT >1.5x with bleed; dose 10-15 mL/kg; takes 20-30 min to thaw; NOT for volume expansion"},{id:"bt-platelets",type:"info",module:3,title:"Platelet Transfusion",body:`**PLATELET CONCENTRATE**

**Transfusion Thresholds:**

**Active Bleeding:**
- Platelet count <50k + bleeding → transfuse
- Diffuse microvascular bleeding → maintain >100k
- CNS hemorrhage → maintain >100k

**Prophylaxis (No Bleeding):**
- Bone marrow failure: <10k (no risk factors)
- Bone marrow failure: <20k (with risk factors)
- Before invasive procedure: >50k needed
- Before neuraxial procedure: >80k
- Before neurosurgery: >100k

**Dosing:**
- 1 transfusion = 6-10 individual units pooled
- OR 1 apheresis unit (single donor)
- Each adult dose (1 apheresis unit or 1 pool) ↑platelets ~30-60k/µL in a 70 kg adult (a single whole-blood-derived unit ↑ ~5-10k/µL)
- **Pediatric:** 10 mL/kg

**Important Notes:**
- Stored at room temperature (higher bacterial risk)
- Check expiration (5-day shelf life)
- Avoid in HIT (heparin-induced thrombocytopenia)
- ABO-compatible preferred but not required`,citation:[4,5],options:[{label:"Back to Component Overview",next:"bt-component-overview"}],summary:"Platelets: <50k + bleed → transfuse; microvascular/CNS bleed → maintain >100k; 1 transfusion ↑5-10k"},{id:"bt-cryo",type:"info",module:3,title:"Cryoprecipitate",body:`**CRYOPRECIPITATE**

**Contents (per unit):**
- Fibrinogen ~250-366 mg
- Factor VIII ~100 AHU
- Factor XIII
- von Willebrand Factor
- Fibronectin

**Indications:**
- Fibrinogen <1.0 g/L with bleeding
- Fibrinogen <1.5 g/L in massive transfusion
- DIC with hypofibrinogenemia
- Dysfibrinogenemia

**Dosing:**
- **Generic:** 1 unit per 10 kg body weight
- **Standard adult:** 10 units (pooled)
- 10 units increases fibrinogen ~75 mg/dL
- Each unit adds ~50 mg fibrinogen per patient

**Target Fibrinogen:**
- >150-200 mg/dL in trauma/massive transfusion
- >100 mg/dL maintenance

**Alternative:**
- Fibrinogen concentrate (if available)
- More precise dosing, faster reconstitution
- Higher cost`,citation:[4,5],options:[{label:"Back to Component Overview",next:"bt-component-overview"}],summary:"Cryo: fib <1.0 with bleed; 1 unit/10 kg (10 units adult); 10 units ↑fib ~75 mg/dL; target fib >150-200"},{id:"bt-complications-overview",type:"question",module:4,title:"Transfusion Complications",body:`**TRANSFUSION REACTIONS**

**Pulmonary (Both cause dyspnea + hypoxia during/after transfusion):**
- **TACO** (Transfusion-Associated Circulatory Overload): Volume overload → cardiogenic pulmonary edema
- **TRALI** (Transfusion-Related Acute Lung Injury): Immune reaction → non-cardiogenic pulmonary edema

**Immunologic:**
- **Acute hemolytic:** ABO incompatibility (emergency)
- **Febrile non-hemolytic:** Most common reaction
- **Allergic:** Urticaria to anaphylaxis
- **Delayed hemolytic:** 3-10 days post-transfusion

**Metabolic:**
- **Hypocalcemia:** Citrate toxicity
- **Hyperkalemia:** Especially pediatrics, irradiated blood
- **Hypothermia:** Cold blood products

Select complication:

[Transfusion Reaction Checklist](#/info/bt-reaction-checklist)`,citation:[6,7,8],options:[{label:"TACO vs TRALI",next:"bt-taco-trali"},{label:"Acute Hemolytic Reaction",next:"bt-ahtr"},{label:"Febrile Non-Hemolytic",next:"bt-fnhtr"},{label:"Allergic Reactions",next:"bt-allergic"},{label:"Hypocalcemia/Hyperkalemia",next:"bt-metabolic"},{label:"Back to Overview",next:"bt-start"}],summary:"Transfusion complications: TACO/TRALI (pulmonary), hemolytic, febrile, allergic, metabolic"},{id:"bt-taco-trali",type:"info",module:5,title:"TACO vs TRALI",body:`**Both Present Similarly:** Dyspnea, hypoxia, bilateral infiltrates during or shortly after transfusion. The critical difference is the underlying mechanism.

---

**TACO (Transfusion-Associated Circulatory Overload)**
*Volume overload → heart can't handle the extra fluid*

- **Mechanism:** Too much volume for the heart/kidneys to handle
- **Think:** Flash pulmonary edema from CHF exacerbation
- **Timing:** During transfusion or within 12 hours
- **Key findings:** JVD present, hypertensive, elevated BNP
- **Treatment:** Diuretics WORK (Lasix 20-40 mg IV)

---

**TRALI (Transfusion-Related Acute Lung Injury)**
*Immune reaction → lung capillaries leak*

- **Mechanism:** Donor antibodies activate recipient neutrophils → lung injury
- **Think:** ARDS-like picture, non-cardiogenic edema
- **Timing:** During transfusion or within 6 hours
- **Key findings:** NO JVD, often hypotensive, normal BNP
- **Treatment:** Supportive only. Diuretics DO NOT help.

---

**The Key Differentiator: BNP (B-type Natriuretic Peptide)**
- BNP elevated → TACO (heart is stretched)
- BNP normal/low → TRALI (heart is fine, lungs are injured)
- BNP ratio post/pre transfusion >1.5 strongly suggests TACO

[Transfusion Reaction Checklist](#/info/bt-reaction-checklist)`,citation:[6,7],options:[{label:"TACO Details",next:"bt-taco"},{label:"TRALI Details",next:"bt-trali"},{label:"Back to Complications",next:"bt-complications-overview"}],summary:"TACO = volume overload (BNP high, diuretics work); TRALI = lung injury (BNP normal, supportive care only)"},{id:"bt-taco",type:"info",module:5,title:"TACO (Circulatory Overload)",body:`**TACO = Transfusion-Associated Circulatory Overload**

**What is it?**
Volume overload causing cardiogenic pulmonary edema. Think of it like giving too much IV fluid to a CHF patient.

**Mechanism:**
- Patient has underlying cardiac or renal dysfunction
- Transfusion adds volume the heart can't handle
- Result: Elevated hydrostatic pressure → fluid leaks into lungs

**Diagnosis (3+ within 12h of transfusion):**
- Dyspnea, orthopnea, cough
- Hypoxemia (O2 sat <90% on room air)
- Hypertension, tachycardia, peripheral edema
- **Elevated BNP** (B-type natriuretic peptide) or NT-proBNP
- Abnormal echo (low EF, dilated ventricles)

**Treatment:**
1. **STOP transfusion** immediately
2. Sit patient upright
3. Supplemental O2 or ventilation
4. **Furosemide 20-40 mg IV** for diuresis
5. Monitor urine output
6. Vasodilator (nitroglycerin) if hypertensive

**Prevention:**
- Slow transfusion rate (<1 mL/kg/hour in high-risk)
- Consider concurrent diuretic if heart failure/renal disease
- Single-unit transfusion strategy in elderly`,citation:[6,7],options:[{label:"Back to TACO vs TRALI",next:"bt-taco-trali"}],summary:"TACO: volume overload → cardiogenic edema; BNP elevated; treat with diuretics, O2, upright positioning"},{id:"bt-trali",type:"info",module:5,title:"TRALI (Acute Lung Injury)",body:`**TRALI = Transfusion-Related Acute Lung Injury**

**What is it?**
An immune reaction that damages the lung capillaries, causing non-cardiogenic pulmonary edema. The heart is fine, but the lungs are leaking.

**Mechanism:**
- **Immune (80-85%):** Donor plasma contains antibodies (anti-HLA or anti-HNA) that activate the recipient's neutrophils
- Activated neutrophils sequester in pulmonary capillaries → release toxic mediators → capillary leak
- Result: Protein-rich fluid floods alveoli (like ARDS)

**Diagnosis:**
- **Timing:** During or within 6 hours of transfusion
- Sudden dyspnea, severe hypoxemia
- Fever, hypotension (not hypertension like TACO), tachycardia
- Bilateral infiltrates on CXR
- **NO JVD** (heart is not overloaded)
- **Normal BNP** (heart is fine)
- Normal LV function on echo

**Treatment:**
1. **STOP transfusion**
2. Supportive care only
3. O2, mechanical ventilation if needed
4. **DO NOT give diuretics** (won't help, may cause harm)
5. Usually resolves 48-96 hours

**Mortality:** 6-12%

**Prevention:**
- Male-only plasma programs (females with prior pregnancies have more HLA antibodies)
- Leukoreduction of products`,citation:[6,7],options:[{label:"Back to TACO vs TRALI",next:"bt-taco-trali"}],summary:"TRALI: immune lung injury → non-cardiogenic edema; BNP normal, no JVD; supportive care only; resolves 48-96h"},{id:"bt-ahtr",type:"info",module:4,title:"Acute Hemolytic Reaction",body:`**ACUTE HEMOLYTIC TRANSFUSION REACTION**

**Mechanism:**
- ABO incompatibility (most common cause)
- Host antibodies bind donor RBCs → intravascular hemolysis
- Can occur with just a few milliliters of blood

**Classic Triad (rarely all present):**
- Fever
- Flank/back pain
- Dark red/brown urine (hemoglobinuria)

**Other Signs:**
- Anxiety, chest pain, dyspnea
- Hypotension (under anesthesia may be only sign)
- Uncontrolled bleeding (DIC = disseminated intravascular coagulation)
- Pain at infusion site

**Labs:**
- **DAT (Direct Antiglobulin Test, also called Direct Coombs) = POSITIVE**
  - This test detects antibodies attached to red blood cells
- Free hemoglobin in plasma/urine
- Low haptoglobin
- Elevated LDH, indirect bilirubin

**EMERGENCY TREATMENT:**
1. **STOP TRANSFUSION IMMEDIATELY**
2. Maintain IV access (new line)
3. Verify patient ID vs blood product
4. **Aggressive crystalloid** (maintain urine output >200 mL/hr)
5. **Sodium bicarbonate** 250-500 mg IV (alkalinize urine, protect kidneys)
6. Furosemide or mannitol for diuresis
7. Treat DIC: FFP, cryo, platelets
8. Notify blood bank, repeat type & screen

**Prognosis:** Survivable with aggressive support; depends on degree of kidney injury

[Transfusion Reaction Checklist](#/info/bt-reaction-checklist)`,citation:[8],options:[{label:"Back to Complications",next:"bt-complications-overview"}],summary:"Acute hemolytic: STOP transfusion, verify ID, aggressive fluids + bicarb for renal protection; Direct Coombs positive"},{id:"bt-fnhtr",type:"info",module:4,title:"Febrile Non-Hemolytic Reaction",body:`**FEBRILE NON-HEMOLYTIC TRANSFUSION REACTION (FNHTR)**

**Most common transfusion reaction**

**Mechanism:**
- Cytokine accumulation during storage (especially platelets)
- OR recipient HLA alloantibodies reacting against donor white blood cells

**Diagnosis (this is a diagnosis of exclusion):**
- **Fever:** ≥38°C OR rise ≥1°C from baseline within 4h
- Moderate/severe: ≥39°C OR rise ≥1.5°C, chills/rigors
- **DAT (Direct Antiglobulin Test/Direct Coombs) = NEGATIVE**
  - This rules out hemolytic reaction
- Hemolysis labs normal (LDH, bilirubin, haptoglobin)
- Must rule out: Hemolytic reaction, TRALI, sepsis

**Treatment:**
1. Pause transfusion, assess patient
2. Antipyretic (acetaminophen)
3. If no other serious reaction → can resume transfusion
4. Only ~10% have recurrent episodes

**Prevention:**
- Prestorage leukoreduction (removes white blood cells, reduces cytokines)
- Use fresher blood when possible
- Premedicate with antipyretic in high-risk patients

**Key Point:** Must rule out hemolytic reaction (check DAT) and TRALI before diagnosing FNHTR

[Transfusion Reaction Checklist](#/info/bt-reaction-checklist)`,citation:[6],options:[{label:"Back to Complications",next:"bt-complications-overview"}],summary:"FNHTR: most common reaction; fever + Direct Coombs negative; treat with antipyretic; can resume if no other reaction"},{id:"bt-allergic",type:"info",module:4,title:"Allergic Reactions",body:`**ALLERGIC TRANSFUSION REACTIONS**

**MILD ALLERGIC:**
- Itching, urticaria, localized swelling
- **Treatment:**
  - Pause transfusion
  - Diphenhydramine 25-50 mg IV
  - Can resume if symptoms resolve

**MODERATE ALLERGIC:**
- Pruritus, urticaria, flushing
- Angioedema (non-airway)
- **Treatment:**
  - Antihistamine
  - Consider corticosteroid
  - May resume if symptoms resolve

**SEVERE/ANAPHYLAXIS:**
- Airway edema, bronchospasm
- Hypotension, cardiovascular collapse
- **Treatment:**
  1. **STOP transfusion immediately**
  2. **Epinephrine 0.3-0.5 mg IM** (1:1000)
  3. Airway management
  4. IV access, fluids
  5. IV antihistamine + corticosteroid
  6. Consider IgA deficiency if recurrent

**IgA Deficiency:**
- Rare but important cause of severe reactions
- Patients make anti-IgA antibodies
- **Prevention:** Use IgA-deficient or washed products

[Transfusion Reaction Checklist](#/info/bt-reaction-checklist)`,citation:[6],options:[{label:"Back to Complications",next:"bt-complications-overview"}],summary:"Allergic: mild (antihistamine, resume), moderate (steroids), severe/anaphylaxis (epi, stop transfusion, airway)"},{id:"bt-metabolic",type:"info",module:4,title:"Metabolic Complications",body:`**METABOLIC COMPLICATIONS OF TRANSFUSION**

**HYPOCALCEMIA (Citrate Toxicity):**
- Citrate anticoagulant chelates ionized calcium
- Risk factors: Massive transfusion, liver dysfunction
- iCa <1.1 mmol/L associated with mortality

**Effects of hypocalcemia:**
- Impairs coagulation cascade (factors need Ca2+)
- Impairs platelet function
- Cardiac depression (QT prolongation, arrhythmias)

**Treatment:**
- See Calcium Protocol (button below)

---

**HYPERKALEMIA:**
- Stored RBCs leak K+ into plasma
- Irradiation accelerates K+ leak
- **Pediatric risk highest** (smaller volume distribution)

**Treatment:**
- Dextrose 0.5-1 g/kg + insulin 0.1 units/kg IV
- Adult: insulin 5 units IV (or 0.1 units/kg, max 10) if eGFR <60, dialysis-dependent, pre-treatment glucose <150 mg/dL, weight <60 kg, or no diabetes
- Adult: insulin 10 units IV only if normal renal function AND adequate glucose
- Give WITH 25 g dextrose (D50 50 mL) unless glucose >250 mg/dL
- Check glucose at 30, 60, 120 and 240 min
- Monitor ECG (peaked T-waves, wide QRS)
- Consider calcium for cardiac protection

---

**HYPOTHERMIA:**
- Cold blood products drop core temp
- Hypothermia worsens coagulopathy
**Prevention:** Warm all products during massive transfusion`,citation:[9,10],options:[{label:"Calcium Protocol",next:"bt-calcium"},{label:"Back to Complications",next:"bt-complications-overview"}],summary:"Metabolic: hypocalcemia (citrate) → impairs clotting/cardiac; hyperkalemia (esp peds); hypothermia worsens coagulopathy"},{id:"bt-special-overview",type:"question",module:6,title:"Special Situations",body:`**Special Transfusion Scenarios**

**Emergency Release:**
- O negative (universal donor)
- When type unknown, can't wait

**Autoimmune Hemolytic Anemia:**
- All blood "incompatible"
- Can still transfuse if life-threatening

**Jehovah's Witness:**
- Blood alternatives, cell salvage
- Varies by individual preference

**Pediatric Considerations:**
- Weight-based dosing
- Hyperkalemia risk higher

Select topic:`,citation:[11,12],options:[{label:"Emergency Release (O Neg)",next:"bt-emergency-release"},{label:"Autoimmune Hemolytic Anemia",next:"bt-aiha"},{label:"Jehovah's Witness",next:"bt-jehovah"},{label:"Pediatric Dosing",next:"bt-pediatric"},{label:"Back to Overview",next:"bt-start"}],summary:"Special situations: emergency release O neg, AIHA, Jehovah's Witness alternatives, pediatric dosing"},{id:"bt-emergency-release",type:"info",module:6,title:"Emergency Release (O Negative)",body:`**EMERGENCY RELEASE BLOOD**

**Indications:**
- Acute hemorrhage requiring immediate transfusion
- Type unknown
- Pretransfusion testing too slow

**Protocol:**
1. Physician authorization required
2. Provide patient name/location, 2 identifiers
3. Blood available in ~10 minutes
4. Send type & screen (don't delay transfusion)

**Product Selection:**

**O Negative:**
- Safest universal donor
- Use for all females of childbearing age
- Use when type truly unknown

**O Positive Acceptable For:**
- Males >16 years
- Females >50 years (past childbearing)
- Risk of Rh immunization lower than death risk

**Risk of Hemolysis:**
- ~0.1% overall with O neg blood
- Higher if previously transfused or pregnant (may have alloantibodies)

**Transition to Type-Specific:**
- Once type & screen results available
- Switch to patient's own blood type
- Reduces inventory strain on O neg supply`,citation:[11],options:[{label:"Back to Special Situations",next:"bt-special-overview"}],summary:"Emergency release: O neg safest; O pos OK for males >16, females >50; ~0.1% hemolysis risk"},{id:"bt-aiha",type:"info",module:6,title:"Autoimmune Hemolytic Anemia",body:`**AIHA TRANSFUSION MANAGEMENT**

**Challenge:**
- Patient's autoantibodies react with ALL normal RBCs
- All crossmatches will be "incompatible"
- May mask underlying alloantibodies

**Key Principle:**
**Most AIHA patients tolerate "incompatible" RBCs without significant increase in hemolysis**

**Emergency Transfusion (Life-Threatening Anemia):**
- Use O negative blood if type unknown
- Avoiding hemodynamic collapse > hemolysis risk
- Transfuse if symptomatic despite Hgb level

**Elective Transfusion (If Time Permits):**
- Select "least incompatible" unit
- Extended phenotyping to detect alloantibodies
- Complex adsorption procedures by blood bank

**Transfusion Triggers:**
- Symptomatic anemia (elderly, CAD, cardiac risk)
- Restrictive threshold: Hgb <7 g/dL (asymptomatic)
- Clinical status guides decision, not lab values

**First-Line Medical Treatment:**
- Corticosteroids (70-85% effective)
- Rituximab (80-90% effective)
- Splenectomy (2/3 effective for refractory)`,citation:[12],options:[{label:"Back to Special Situations",next:"bt-special-overview"}],summary:'AIHA: can transfuse "incompatible" blood in emergency; autoantibodies react with all RBCs; clinical status guides'},{id:"bt-jehovah",type:"info",module:6,title:"Jehovah's Witness",body:`**JEHOVAH'S WITNESS TRANSFUSION ALTERNATIVES**

**Preferences Vary by Individual - Always Discuss**

**Generally Acceptable:**
- Cell salvage (blood in continuous circuit with body)
- Recombinant erythropoietin (EPO)
- Clotting factors, fibrinogen concentrate
- Albumin, immunoglobulins
- Cardiopulmonary bypass
- IV iron preparations

**Generally NOT Acceptable:**
- Whole blood from blood bank
- PRBCs, FFP, platelets (stored separately)

**Clinical Strategies:**
- Aggressive preoperative optimization (IV iron + EPO)
- TXA for bleeding reduction
- Factor concentrates for coagulopathy
- Cell saver for surgery
- Minimize phlebotomy (pediatric tubes)
- Permissive hypotension

**Resources:**
- ~200 hospitals offer bloodless medicine programs
- 108,000+ physicians participate
- Document patient preferences clearly
- Involve ethics if conflict arises`,citation:[12],options:[{label:"Back to Special Situations",next:"bt-special-overview"}],summary:"Jehovah's Witness: preferences vary - ask; cell salvage, EPO, factors often OK; avoid stored bank products"},{id:"bt-pediatric",type:"info",module:6,title:"Pediatric Transfusion Dosing",body:`**PEDIATRIC TRANSFUSION DOSING**

**PRBCs:**
- **Dose:** 10-20 mL/kg
- 5-10 mL/kg increases Hgb ~10 g/L
- Max: 4 units per transfusion event

**FFP:**
- **Dose:** 10-15 mL/kg

**Platelets:**
- **Dose:** 10 mL/kg (pooled)

**Cryoprecipitate:**
- **Dose:** 0.1 unit/kg (or 1 unit per 5-10 kg)

**TXA:**
- **Loading:** 20 mg/kg over 10 min
- **Maintenance:** 10 mg/kg/hr for 8 hours

**Calcium:**
- **Calcium gluconate:** 50 mg/kg
- **Calcium chloride:** 10 mg/kg (central line only)

**HYPERKALEMIA RISK:**
- Neonates and small children at highest risk
- Smaller volume of distribution
- Irradiated blood has higher K+ content
- Consider washed RBCs for neonatal ECMO

**Treatment of Hyperkalemia:**
- Dextrose 0.5-1 g/kg + insulin 0.1 units/kg`,citation:[10],options:[{label:"Back to Special Situations",next:"bt-special-overview"}],summary:"Pediatric dosing: PRBCs 10-20 mL/kg, FFP 10-15 mL/kg, plt 10 mL/kg; higher hyperkalemia risk"},{id:"bt-adjuncts-overview",type:"question",module:7,title:"Transfusion Adjuncts",body:`**Adjuncts to Blood Transfusion**

**TXA (Tranexamic Acid):**
- Reduces blood loss by ~1/3
- Must give within 3 hours (best <1 hour)

**Calcium Replacement:**
- Citrate chelates calcium
- Give 1g every 4 units PRBCs
- Target iCa >1.1 mmol/L

**PCC (Prothrombin Complex Concentrate):**
- Warfarin reversal (preferred over FFP)
- Factors II, VII, IX, X

**Fibrinogen Concentrate:**
- Alternative to cryoprecipitate
- More precise dosing

Select adjunct:`,citation:[13,14],options:[{label:"TXA Protocol",next:"bt-txa"},{label:"Calcium Replacement",next:"bt-calcium"},{label:"PCC (Warfarin Reversal)",next:"bt-pcc"},{label:"Back to Overview",next:"bt-start"}],summary:"Adjuncts: TXA (within 3h), calcium (q4 units), PCC (warfarin reversal), fibrinogen concentrate"},{id:"bt-txa",type:"info",module:7,title:"Tranexamic Acid (TXA)",body:`**TRANEXAMIC ACID - ANTIFIBRINOLYTIC**

**Mechanism:**
- Lysine analog blocks plasminogen binding sites
- Inhibits fibrinolysis → prevents clot breakdown
- Reduces blood loss by ~1/3

**Adult Dosing:**
- **Loading:** 1 g IV bolus in 100 mL NS over 10 min
  - (Slow infusion prevents hypotension)
- **Maintenance:** 1 g over next 8 hours
- **Maximum:** 2 g total

**TIMING IS CRITICAL:**
- **<1 hour from injury:** 32% mortality reduction
- **1-3 hours:** 21% mortality reduction
- **>3 hours:** May INCREASE death risk (NOT recommended)

**Pediatric Dosing:**
- Loading: 20 mg/kg IV over 10 min
- Maintenance: 10 mg/kg/hr for 8 hours

**Indications:**
- Trauma with active bleeding or MT risk
- Severe perioperative bleeding
- Heavy menstrual bleeding
- Post-partum hemorrhage

**Safety:**
- 30,000+ patients: NO increased VTE or adverse events
- Can use safely with aggressive resuscitation`,citation:[13],options:[{label:"Back to Adjuncts",next:"bt-adjuncts-overview"},{label:"MTP Protocol",next:"bt-mtp-protocol"}],summary:"TXA: 1g bolus over 10 min, then 1g over 8h; MUST give <3h (best <1h); 32% mortality reduction"},{id:"bt-calcium",type:"info",module:7,title:"Calcium Replacement Protocol",body:`**CALCIUM REPLACEMENT IN MASSIVE TRANSFUSION**

**Why Calcium Matters:**
- Citrate anticoagulant chelates ionized calcium
- iCa <1.1 mmol/L associated with mortality
- Calcium required for:
  - Coagulation cascade (factors II, VII, IX, X)
  - Platelet activation
  - Cardiac contractility

**Dosing (Joint Trauma System):**

**Calcium Gluconate (Peripheral IV OK):**
- **1 g** (30 mL of 10%) = 3 mmol Ca2+
- Give with first unit of blood
- Repeat every 4 units PRBCs

**Calcium Chloride (Central Line Only):**
- **1 g** (10 mL of 10%) = 10 mmol Ca2+
- More effective but causes tissue necrosis if extravasation
- Use ONLY with confirmed central access

**Monitoring:**
- Check ionized calcium every 30-60 min
- OR after each transfusion cooler
- **Target: iCa >1.1 mmol/L**

**Special Considerations:**
- Liver dysfunction: Citrate metabolized by liver → higher accumulation
- Monitor more frequently in liver failure`,citation:[9],options:[{label:"Back to Adjuncts",next:"bt-adjuncts-overview"},{label:"MTP Protocol",next:"bt-mtp-protocol"}],summary:"Calcium: 1g gluconate (peripheral) or chloride (central) q4 units PRBCs; target iCa >1.1 mmol/L"},{id:"bt-pcc",type:"info",module:7,title:"PCC (Prothrombin Complex Concentrate)",body:`**PROTHROMBIN COMPLEX CONCENTRATE**

**Contents:**
- **4-factor PCC (Kcentra):** Factors II, VII, IX, X (preferred)
- **3-factor PCC:** Factors II, IX, X (± VII)

**FDA Indication:**
- Warfarin reversal with acute bleeding or urgent procedure

**Off-Label Uses:**
- DOAC reversal (if specific antidotes unavailable)
- Bleeding in factor deficiency
- Trauma coagulopathy (adjunct)

**Dosing (Warfarin Reversal):**
- Expressed in units of Factor IX
- **INR-tiered weight-based dosing (Kcentra label, standard).** Fixed dose 1000 IU is an institutional-protocol option for non-intracranial bleeding only: PROPER3 [15] did not demonstrate noninferiority (effective hemostasis 87.3% vs 89.9%) and excluded intracranial hemorrhage. Label doses:
- **25 IU/kg** for INR 2-3.9 (max 2500 IU)
- **35 IU/kg** for INR 4-6 (max 3500 IU)
- **50 IU/kg** for INR >6 (max 5000 IU)
- **Dose by actual body weight up to 100 kg max** (Kcentra package insert)

**Administration:**
- IV infusion over 10-15 min
- Vitamin K 10 mg IV should accompany (sustains effect)
- Faster than FFP (no thawing)

**Advantages over FFP:**
- Faster administration
- Lower volume (no fluid overload)
- More complete reversal

**Cautions:**
- Contains heparin (avoid in HIT)
- Thromboembolism risk with high doses`,citation:[14,15],options:[{label:"Back to Adjuncts",next:"bt-adjuncts-overview"},{label:"FFP Details",next:"bt-ffp"}],summary:"PCC: 4-factor preferred; warfarin reversal fixed 1000 IU (PROPER-3) or institutional INR-tiered 25-50 IU/kg; faster than FFP, lower volume"},{id:"bt-quick-reference",type:"info",module:8,title:"Quick Reference Table",body:`**COMPONENT DOSING:**
| Product | Dose | Effect |
|---------|------|--------|
| PRBC | 1 unit | ↑Hgb 1 g/dL |
| FFP | 10-15 mL/kg | 30% factor replacement |
| Platelets | 1 transfusion | ↑plt 5-10k |
| Cryo | 10 units | ↑fib 75 mg/dL |

**THRESHOLDS:**
| Parameter | Restrictive | Liberal/Trauma |
|-----------|-------------|----------------|
| Hgb | <7 g/dL | <10 g/dL acute MI; <8 g/dL stable heart disease |
| Platelets | <50k + bleed | >100k (CNS) |
| Fibrinogen | <1.0 g/L | >150-200 mg/dL |
| INR | >1.5 + bleed | <1.5 (target) |
| iCa | - | >1.1 mmol/L |

**MTP ACTIVATION:**
- ABC score ≥2
- Shock Index ≥1.0
- Ongoing hemorrhagic shock despite 2L crystalloid

**ADJUNCT DOSING:**
| Agent | Dose |
|-------|------|
| TXA | 1g bolus → 1g over 8h (<3h from injury) |
| Calcium | 1g q4 units PRBC |
| PCC | 25-50 IU/kg (warfarin) |

**COMPLICATIONS:**
- TACO: BNP ↑, responds to diuretics
- TRALI: BNP normal, supportive only
- Hemolytic: STOP, fluids + bicarb`,citation:[1,4,6,13],options:[{label:"Back to Overview",next:"bt-start"}],summary:"Quick reference: component dosing, thresholds, MTP activation, adjuncts, complications"}],d=[{num:1,text:"Holcomb JB, et al. PROPPR Trial: Transfusion Ratios in Trauma. JAMA 2015;313:471-482."},{num:2,text:"EMCrit Project. Massive Transfusion Protocols. emcrit.org/ibcc/transfusion"},{num:3,text:"Nunez TC, et al. ABC Score for Massive Transfusion. J Trauma 2009;66:346-352."},{num:4,text:"Carson JL, et al. Red Blood Cell Transfusion Guidelines. JAMA 2016;316:2025-2035."},{num:5,text:"AABB Clinical Practice Guidelines: Component Therapy. Transfusion 2016."},{num:6,text:"Semple JW, et al. Transfusion-Associated Circulatory Overload and TRALI. Blood 2019;133:1831-1839."},{num:7,text:"Roubinian NH, et al. TACO and TRALI: Diagnosis and Management. Hematology 2018;2018:585-592."},{num:8,text:"Delaney M, et al. Transfusion Reactions: Prevention, Diagnosis, and Treatment. Lancet 2016;388:2825-2836."},{num:9,text:"Giancarelli A, et al. Hypocalcemia in Trauma: Joint Trauma System Guidelines. J Trauma 2016;80:602-607."},{num:10,text:"Fasano R, et al. Pediatric Transfusion Medicine. Pediatr Clin North Am 2013;60:1547-1565."},{num:11,text:"Yazer MH, et al. Emergency Release of Uncrossmatched Blood. Transfusion 2019;59:1794-1801."},{num:12,text:"Petz LD. Emergency Transfusion in AIHA. Transfusion 2014;54:2948-2952."},{num:13,text:"CRASH-2 Trial. TXA in Bleeding Trauma Patients. Lancet 2010;376:23-32."},{num:14,text:"Sarode R, et al. PCC for Urgent Warfarin Reversal. Circulation 2013;128:1234-1243."},{num:15,text:"PROPER-3 trial: fixed-dose (1,000 IU) 4-factor PCC vs variable-dose (weight- and INR-based) 4-factor PCC for vitamin K antagonist-related bleeding. Intracranial hemorrhage excluded from the trial."},{num:16,text:"AABB guideline: red cell transfusion in acute myocardial infarction. Ann Intern Med. 2025. doi:10.7326/annals-25-00706"},{num:17,text:"Carson JL, et al. Red Blood Cell Transfusion: 2023 AABB International Guidelines. JAMA. 2023. doi:10.1001/jama.2023.12914"}];export{c as BLOOD_TRANSFUSIONS_NODES,b as BLOOD_TRANSFUSIONS_MODULE_LABELS,a as BLOOD_TRANSFUSIONS_CRITICAL_ACTIONS,d as BLOOD_TRANSFUSIONS_CITATIONS};
