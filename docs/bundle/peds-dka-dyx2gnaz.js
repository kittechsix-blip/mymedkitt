import"./shared-747pq79z.js";var b=[{text:"Diagnose: glucose >200 + venous pH <7.30 OR HCO3 <18 + ketonemia/ketonuria (ISPAD)",nodeId:"peds-dka-recognize"},{text:"Severity: Mild pH 7.20-7.29 / Moderate 7.10-7.19 / Severe <7.10",nodeId:"peds-dka-severity"},{text:"Bolus only if hemodynamically unstable: 10 mL/kg 0.9% NS over 20-30 min, reassess",nodeId:"peds-dka-fluids"},{text:"Maintenance + deficit over 24-48h; per PECARN, fluid rate and Na content do NOT change neurologic outcome",nodeId:"peds-dka-deficit"},{text:"START INSULIN AFTER 1 hour of fluids — 0.05-0.1 U/kg/hr IV infusion, NO bolus",nodeId:"peds-dka-insulin"},{text:"Add dextrose (D5/D10) when glucose <250-300; do NOT stop insulin until anion gap closes",nodeId:"peds-dka-dextrose"},{text:"Muir criteria: 1 diagnostic OR 2 major OR 1 major + 2 minor = cerebral edema — treat immediately",nodeId:"peds-dka-ce-recognize"},{text:"Cerebral edema: HOB 30°, MANNITOL 0.5-1 g/kg over 10-15 min OR 3% NaCl 5-10 mL/kg over 30 min; intubate if GCS <8",nodeId:"peds-dka-ce-treat"},{text:"Resolution: pH >7.30, HCO3 ≥18, anion gap <12, tolerating PO; overlap SC long-acting 30-60 min before stopping IV",nodeId:"peds-dka-resolution"}],a=[{id:"peds-dka-start",type:"info",module:1,title:"Pediatric DKA with Cerebral Edema Protocol",body:`See [Steps Summary](#/node/peds-dka-steps) for the rapid-action checklist.

**Why peds DKA is different from adult DKA:** [1,2,3]
- **Cerebral edema** is the #1 cause of DKA mortality in children (0.5-0.9% of episodes, 20-25% mortality, 10-25% permanent neuro deficit)
- Children compensate then crash — the "looking better" child who then deteriorates 4-12h into treatment is the classic cerebral edema phenotype
- Insulin is started AFTER fluids, not concurrently (UK national study: insulin within first hour associated with higher CE risk)
- The **PECARN FLUID trial** (Kuppermann NEJM 2018, n=1389) overturned old dogma: neither **fluid rate** (fast vs slow) nor **NaCl content** (0.45 vs 0.9%) changed neurologic outcomes [2]

**This consult covers:** [1,3]
1. ISPAD diagnostic criteria + severity stratification
2. Fluid resuscitation (PECARN-updated, no bolus dogma)
3. Insulin therapy timing and dosing
4. **Cerebral edema recognition (Muir criteria) and emergent treatment**
5. Resolution criteria and SC insulin transition
6. [Mimics, complications, and pitfalls](#/node/peds-dka-mimics)

**High-risk for cerebral edema** (consider PICU-level monitoring from the start): [1,5]
- Age <5 years
- New-onset diabetes (~30-40% of peds DKA)
- pH <7.10, pCO2 <21 mmHg, BUN >20 mg/dL
- Long duration of symptoms before presentation
- Depressed level of consciousness on arrival`,citation:[1,2,3,5],calculatorLinks:[{id:"peds-dka-fluid-calc",label:"DKA Fluid Calculator"},{id:"muir-cerebral-edema",label:"Muir CE Criteria"},{id:"peds-dose",label:"Peds Dose Calculator"},{id:"corrected-na",label:"Corrected Na"}],next:"peds-dka-recognize",summary:"Peds DKA differs from adult: cerebral edema is the #1 killer; insulin starts AFTER 1h of fluids; PECARN showed fluid rate/Na content do not drive CE.",skippable:!0},{id:"peds-dka-steps",type:"info",module:1,title:"Steps Summary",body:`**Rapid-action checklist for suspected pediatric DKA:** [1,2,3]

1. **Diagnose (ISPAD):** glucose >200 mg/dL + venous pH <7.30 OR HCO3 <18 + ketonemia/ketonuria
2. **Severity:** Mild pH 7.20-7.29 / Moderate 7.10-7.19 / Severe <7.10
3. **Labs:** VBG, BMP, glucose, β-hydroxybutyrate, UA, Mg/Phos/iCa, CBC, lactate; HbA1c if new-onset
4. **Fluids (PECARN-updated):**
   - Only **10 mL/kg 0.9% NS bolus over 20-30 min IF hemodynamically unstable**, then reassess
   - Maintenance + deficit (5-10%) over **24-48h** using [DKA Fluid Calculator](#/calculator/peds-dka-fluid-calc)
   - 0.9% NS vs 0.45% NS — PECARN showed equivalent neuro outcomes; ISPAD favors 0.9% NS first 4-6h
5. **Potassium:** add 20-40 mEq/L KCl once K <5.5 AND urine output established; hold insulin if K <3.3
6. **Insulin — start at HOUR 1, not zero:**
   - **0.05-0.1 U/kg/hr IV infusion** (NO bolus)
   - Target glucose drop 50-75 mg/dL/hr (faster = CE risk)
   - Add D5/D10 when glucose <250-300 mg/dL — do NOT stop insulin until AG closes
7. **Watch for cerebral edema (most often 4-12h in):** apply [Muir Criteria](#/calculator/muir-cerebral-edema)
   - 1 diagnostic OR 2 major OR 1 major + 2 minor = CE diagnosis
   - Treat IMMEDIATELY (do not wait for imaging): HOB 30°, **[mannitol](#/drug/mannitol/cerebral-edema) 0.5-1 g/kg over 10-15 min** OR **[3% NaCl](#/drug/hypertonic-saline/cerebral-edema) 5-10 mL/kg over 30 min**, intubate if GCS <8, then head CT and PICU
8. **Resolution:** pH >7.30, HCO3 ≥18, anion gap <12, tolerating PO → overlap SC long-acting 30-60 min before stopping IV insulin
9. **Disposition:** PICU for severe DKA, age <5, AMS, refractory, or any cerebral edema`,citation:[1,2,3],next:"peds-dka-recognize",skippable:!0},{id:"peds-dka-recognize",type:"info",module:1,title:"Recognition & Diagnostic Criteria (ISPAD 2022)",body:`**ISPAD 2022 biochemical criteria** (all three required): [1]
- **Hyperglycemia** — blood glucose >200 mg/dL (11.1 mmol/L)
- **Venous pH <7.30 OR serum HCO3 <18 mEq/L**
- **Ketonemia (β-hydroxybutyrate ≥3 mmol/L) OR moderate-to-large urine ketones**

**Common precipitants:** [1,3]
- **New-onset type 1 diabetes** — ~30-40% of peds DKA episodes (especially <5yo, lower socioeconomic status)
- **Missed insulin** — adolescents, pump disconnection, intentional omission
- **Infection** — viral URI, gastroenteritis, UTI; check temp, exam carefully
- **Pump failure** — kinked cannula, occluded set, dead battery, infusion site infiltrate
- **Surgical/medical stress** — appendicitis presenting as DKA is a classic trap

**Initial labs (single stick if possible):** [1,3]
- **VBG** with lactate (pH, pCO2, HCO3)
- **BMP** — Na (calculate [corrected Na](#/calculator/corrected-na) for hyperglycemia), K, Cl, BUN, Cr, glucose
- **β-hydroxybutyrate** if available (most accurate ketone measure) OR urine ketones
- **Mg, Phos, iCa** (depletion common, repletion needed)
- **CBC** (leukocytosis common in DKA itself, but consider infection)
- **UA** (ketones, glucose, signs of UTI)
- **HbA1c** if new-onset diagnosis suspected
- **Beta-hCG** in adolescent females
- Consider: lipase if abdominal pain, blood/urine cultures if febrile, CXR/ECG only if indicated`,citation:[1,3],next:"peds-dka-severity",summary:"ISPAD: glucose >200 + pH <7.30 OR HCO3 <18 + ketones; new-onset is ~30-40%; always check corrected Na, β-OHB, Mg/Phos.",safetyLevel:"warning"},{id:"peds-dka-severity",type:"question",module:1,title:"Severity Stratification",body:`Per ISPAD 2022, severity is based on the venous pH on initial blood gas. Severity drives disposition and intensity of monitoring (not necessarily different fluids/insulin rates). [1]

Apply **clinical gestalt** over biochemistry alone — a child with pH 7.15 who is mentating well + perfusing well behaves differently than the same pH with AMS and shock.`,citation:[1],options:[{label:"Severe (pH <7.10) OR any AMS / shock / high-risk",description:"Includes age <5, pCO2 <21, BUN >20, new-onset with long symptoms — PICU-level monitoring; cerebral edema risk elevated",next:"peds-dka-fluids",urgency:"critical"},{label:"Moderate (pH 7.10-7.19)",description:"Floor/intermediate care with q1-2h vitals, hourly glucose, q2-4h electrolytes; PICU if any deterioration",next:"peds-dka-fluids",urgency:"urgent"},{label:"Mild (pH 7.20-7.29) — and tolerating PO?",description:"Consider SC insulin protocol (NEJM 2023 SQuID trial in adolescents) if no AMS, mild dehydration, tolerating PO; otherwise standard pathway",next:"peds-dka-fluids",urgency:"routine"}]},{id:"peds-dka-fluids",type:"info",module:2,title:"Fluid Resuscitation — PECARN-Updated",body:`**The PECARN FLUID trial (Kuppermann NEJM 2018, n=1389) showed that neither fluid rate (fast vs slow) nor NaCl content (0.45% vs 0.9%) significantly changed neurologic outcomes.** This overturned decades of slow-rehydration dogma. [2]

**Initial volume expansion (ISPAD 2022):** [1,2]
- **Volume depleted, not in shock:** **10-20 mL/kg 0.9% NS over 20-30 minutes**, then reassess; may repeat. Use **20 mL/kg** if tissue perfusion is poor
- **Shock (rare):** **20 mL/kg 0.9% NS boluses as fast as possible** through a large-bore cannula; reassess circulation after each bolus
- Persistent shock after repeated boluses → escalate to PICU + consider sepsis/cardiogenic shock
- Subtract bolus volume from the deficit calculation; do not restrict fluid when clinical signs call for volume expansion (PECARN FLUID)

**Replacement strategy:** [1,2]
- **Maintenance + estimated deficit over 24-48 hours**
- Use the [DKA Fluid Calculator](#/calculator/peds-dka-fluid-calc) for weight-based deficit + maintenance + drip rate
- **Typical deficit:** 5-7% in moderate DKA, 7-10% in severe DKA (don't use clinical exam alone — kids look more dehydrated than they are in DKA)
- **Fluid choice (first 4-6h):** 0.9% NS preferred per ISPAD; switch to 0.45% NS + 20-40 mEq/L KCl after K replete and corrected Na trending up
- **Add KCl 20-40 mEq/L** once K <5.5 AND urine output established
- **Hold insulin** if initial K <3.3 mEq/L — give K alone first`,citation:[1,2],calculatorLinks:[{id:"peds-dka-fluid-calc",label:"DKA Fluid Calculator"},{id:"corrected-na",label:"Corrected Na"}],next:"peds-dka-deficit",summary:"PECARN: fluid rate and Na content do NOT change neuro outcomes; bolus only if unstable (10 mL/kg); deficit + maintenance over 24-48h.",safetyLevel:"critical"},{id:"peds-dka-deficit",type:"info",module:2,title:"Deficit Calculation & Drip Rate",body:`**Use the [DKA Fluid Calculator](#/calculator/peds-dka-fluid-calc)** for the full computation. Manual reference: [1,2]

**Step 1 — Maintenance (Holliday-Segar 4-2-1):**
- 4 mL/kg/hr for first 10 kg
- 2 mL/kg/hr for next 10 kg
- 1 mL/kg/hr for each kg >20 kg
- Example (30 kg child): 4×10 + 2×10 + 1×10 = 70 mL/hr maintenance

**Step 2 — Deficit:**
- Mild DKA: 5%
- Moderate: 7%
- Severe: 10%
- Deficit volume (mL) = weight (kg) × % × 10
- Example (30 kg, 7% deficit): 30 × 7 × 10 = 2100 mL

**Step 3 — Drip rate:**
- Total = maintenance + deficit, **delivered over 24-48 hours**
- Subtract any initial boluses already given
- PECARN slow arm = 48h evenly; fast arm = half deficit in 12h + remainder 24h. **Both were equivalent for neuro outcomes** — pick based on local protocol and severity
- Example (30 kg, 7% deficit, 24h): (70 × 24 + 2100) / 24 = ~158 mL/hr after subtracting boluses

**Step 4 — Monitor:**
- Strict I/O every hour
- Reassess corrected Na (should rise as glucose falls)
- If corrected Na **fails to rise** or **falls** as glucose drops → red flag for cerebral edema risk
- Re-evaluate fluid plan if urine output >5 mL/kg/hr (over-replacing) or <1 mL/kg/hr (under-replacing)`,citation:[1,2],calculatorLinks:[{id:"peds-dka-fluid-calc",label:"DKA Fluid Calculator"}],next:"peds-dka-potassium",summary:"Maintenance (Holliday-Segar) + deficit (5/7/10%) over 24-48h; monitor corrected Na trend — failure to rise is a CE warning."},{id:"peds-dka-potassium",type:"info",module:2,title:"Potassium Management",body:`**Total body K is depleted in every DKA patient** despite normal/high serum K at presentation. Insulin + acidosis correction will drive K intracellular fast. [1,3]

**Initial K and what to do:** [1]
| Serum K | Action |
|---------|--------|
| **<3.5** | **HOLD INSULIN**: start IV KCl at no more than 0.5 mEq/kg/hr (max 40 mEq/hr) on a cardiac monitor, via a separate infusion alongside initial volume expansion; recheck K hourly and correct before starting insulin |
| **3.3-5.5** | Add **20-40 mEq/L KCl** to fluids once **urine output established** |
| **>5.5** | No K replacement yet; recheck in 1-2h; start insulin |

**Practical fluid composition (most kids):** [1]
- Half as KCl + half as K-phosphate (covers phosphate depletion too)
- 20 mEq/L of each = 40 mEq/L total K
- Avoid >0.5 mEq/kg/hr peripheral K — burns and arrhythmia risk

**Monitor K every 2 hours** during active insulin infusion. Replace **aggressively as glucose falls** — falling K + insulin running = arrhythmia risk.

**Phosphate:** [1]
- ISPAD 2022 recommends routine phosphate repletion in severe DKA if available
- Treat severe hypoPO4 (<1 mg/dL) — may need to pause insulin until corrected
- Don't over-replace — hypocalcemia from PO4 binding is a real complication`,citation:[1,3],next:"peds-dka-insulin",summary:"K<3.3 = HOLD insulin + give K first; K 3.3-5.5 = 20-40 mEq/L in fluids w/ UOP; check q2h; phosphate repletion if available in severe DKA.",safetyLevel:"warning"},{id:"peds-dka-insulin",type:"info",module:3,title:"Insulin Therapy — Start AFTER 1 Hour of Fluids",body:`**Key change from adult DKA:** Start insulin AT or AFTER 1 hour of fluid resuscitation, NOT concurrently. UK national study showed greater cerebral edema risk when insulin given in the first hour. ISPAD 2022 reinforces this. [1,3]

**Insulin protocol:** [1,3]
- **[Insulin regular](#/drug/insulin-regular/dka-pediatric) 0.05-0.1 U/kg/hr IV continuous infusion**
- **NO IV bolus** (cerebral edema concern, no efficacy benefit in peds)
- Start with **0.05 U/kg/hr** in children <5yo or severe DKA with HHS overlap (lower CE risk)
- Start with **0.1 U/kg/hr** in most other pediatric DKA

**Target glucose drop:** [1]
- **50-75 mg/dL/hr** is ideal
- **>100 mg/dL/hr is too fast** → cerebral edema risk; reduce insulin
- **<50 mg/dL/hr** → check insulin tubing, line, glucose accuracy; may need to increase

**When glucose drops to ~250-300 mg/dL:** see [Add Dextrose](#/node/peds-dka-dextrose) — do NOT stop insulin until anion gap closes.

**Monitoring during insulin infusion:** [1]
- **Hourly glucose** by point-of-care
- **Q2h electrolytes** (K, Na, HCO3, anion gap)
- **Q1-2h neuro exam** (mental status, headache, vomiting, vitals trend)
- **Continuous cardiac monitoring** while K is repleting
- **Strict I/O hourly**`,citation:[1,3],next:"peds-dka-dextrose",summary:"Insulin starts AFTER 1h fluids — 0.05-0.1 U/kg/hr IV, NO bolus; target glucose drop 50-75 mg/dL/hr; faster = CE risk.",safetyLevel:"critical"},{id:"peds-dka-dextrose",type:"info",module:3,title:"Adding Dextrose — Two-Bag System",body:`**Once glucose reaches 250-300 mg/dL, add dextrose. Do NOT stop insulin** — the anion gap, not the glucose, drives when you stop insulin. [1,3]

**Two-bag system (preferred in most peds protocols):** [1,3]
- **Bag A:** 0.45% NS + 20-40 mEq/L KCl (or per K plan), NO dextrose
- **Bag B:** 0.45% NS + 20-40 mEq/L KCl + D10 (or D5)
- Both run through same IV at the same total rate; vary the ratio to deliver D2.5 → D10 effective concentration as needed

**Dextrose targets:** [1]
| Glucose | Action |
|---------|--------|
| >300 | All Bag A (no dextrose) |
| 250-300 | Start dextrose (D5 effective) |
| 200-250 | Increase to D7.5 |
| 150-200 | Increase to D10 |
| <150 | Hold off-target — increase dextrose further OR slow insulin to 0.05 U/kg/hr (not below) |

**Why not stop insulin:** [1]
- The acidosis is from ketones, not glucose
- Stopping insulin → ketogenesis restarts → anion gap reopens
- Goal: keep insulin running until pH >7.30, HCO3 ≥18, **anion gap <12**, then transition

**[Insulin regular](#/drug/insulin-regular/dka-pediatric) dosing reference card.**`,citation:[1,3],next:"peds-dka-ce-recognize",summary:"Add dextrose when glucose 250-300; two-bag system; do NOT stop insulin until anion gap closes — it's the ketones, not the glucose."},{id:"peds-dka-ce-recognize",type:"info",module:4,title:"Cerebral Edema Recognition (Muir Criteria)",body:`**Cerebral edema is the #1 killer in pediatric DKA.** Mortality 20-25%, permanent neuro deficit in 10-25% of survivors. Most cases occur **4-12 hours into treatment** — the child who is "looking better" then suddenly deteriorates. [4,5]

**Muir/Glaser bedside criteria (Diabetes Care 2004) — 92% sens, 96% spec:** [4]

**DIAGNOSTIC (any 1 = diagnose):**
- Abnormal motor or verbal response to pain
- Decorticate or decerebrate posturing
- Cranial nerve palsy (esp III, IV, VI)
- Abnormal neurogenic respiratory pattern (grunting, tachypnea, Cheyne-Stokes, apneusis)

**MAJOR (any 2 = diagnose):**
- Altered mentation / fluctuating LOC
- **Sustained HR deceleration >20 bpm** (not from improved volume or sleep)
- Age-inappropriate incontinence

**MINOR (1 major + 2 minor = diagnose):**
- Vomiting (recurrence after initial improvement)
- Headache
- Lethargy / difficult to arouse
- Diastolic BP >90 mmHg
- Age <5 years

**Use the [Muir CE Criteria Calculator](#/calculator/muir-cerebral-edema) at the bedside.**

**Clinical context:** [4,5]
- The diagnosis is **clinical** — ~40% of initial head CTs in CE are NORMAL
- GCS alone is NOT sensitive enough — Muir criteria detect CE earlier
- A child whose mentation **worsens** during treatment has CE until proven otherwise
- **Risk factors:** age <5, new-onset, pH <7.10, pCO2 <21, BUN >20, bicarbonate administration, rapid Na decline, slow corrected-Na rise during treatment
- **Bicarbonate increases CE risk and is not recommended** except for life-threatening hyperkalemia or pH <6.9 with myocardial dysfunction`,citation:[4,5],calculatorLinks:[{id:"muir-cerebral-edema",label:"Muir CE Criteria"}],next:"peds-dka-ce-decide",summary:"CE = #1 killer; 4-12h into tx; Muir criteria 92/96 sens/spec; clinical dx (~40% initial CT normal); risk factors: <5yo, new-onset, severe acidosis, bicarb use.",safetyLevel:"critical"},{id:"peds-dka-ce-decide",type:"question",module:4,title:"Cerebral Edema — Treat Now?",body:"Use the [Muir CE Criteria](#/calculator/muir-cerebral-edema). If criteria met, treat IMMEDIATELY without waiting for imaging — overtreatment risk is much lower than delayed treatment risk. [4,5]",citation:[4,5],options:[{label:"YES — Muir criteria met OR strong clinical suspicion",description:"Diagnostic criterion present, OR 2 major, OR 1 major + 2 minor, OR sudden neuro decline regardless of score → emergent treatment",next:"peds-dka-ce-treat",urgency:"critical"},{label:"NO — criteria not met, continue current protocol",description:"Continue insulin + fluids, q1-2h neuro checks, lower threshold to retreat if any minor criteria emerge",next:"peds-dka-resolution",urgency:"routine"}]},{id:"peds-dka-ce-treat",type:"result",module:4,title:"Cerebral Edema — Emergent Treatment",body:`**Act in this order. Do NOT wait for imaging — most initial CTs are normal in CE.** [1,4,5]

**1. Airway and head positioning (within seconds):**
- **Elevate head of bed to 30°** (or reverse Trendelenburg)
- Avoid neck flexion / jugular compression
- **Avoid intubation if possible.** Secure the airway by RSI only if the child is unconscious or severely obtunded without protective airway reflexes, or has impending respiratory failure. **After intubation, keep pCO2 at the level predicted for the metabolic acidosis (the child's pre-intubation pCO2, often well below 30 mmHg); do NOT let it rise to 30-35.** Hyperventilate below that level only to treat clinically overt raised ICP
- Avoid hypoxia, hypotension, hypercapnia, hyperthermia (all worsen ICP)

**2. Osmotic therapy (first-line, choose ONE):** [1,4]
- **[Mannitol](#/drug/mannitol/cerebral-edema) 0.5-1 g/kg IV over 10-15 minutes** — fastest onset, requires intact volume status, in-line filter (crystallizes)
- **[3% NaCl (hypertonic saline)](#/drug/hypertonic-saline/cerebral-edema) 2.5-5 mL/kg IV over 10-15 minutes**: alternative to mannitol, or add it if there is no response to mannitol within 15-30 minutes; preferred when hypotensive/hypovolemic (mannitol diuresis can worsen perfusion)
- Can repeat osmotic dose in 30 min if no response

**3. Reduce IV fluid rate by 1/3** while continuing insulin (don't turn off insulin — ketosis is still active)

**4. After stabilization:**
- Head **CT without contrast** to rule out hemorrhage, infarct, herniation
- **PICU transfer** mandatory
- Neurosurgery consult for any midline shift, hemorrhage, or fixed dilated pupil
- Continuous neuro monitoring, ICP monitoring case-by-case

**5. Don't do these (worsen CE):** [1,5]
- **Bicarbonate** — increases paradoxical CSF acidosis and CE risk
- **Rapid free water shifts** — keep corrected Na rising slowly
- **Aggressive boluses** unless overt shock
- **Stopping insulin completely** — ketogenesis worsens`,recommendation:"HOB 30°, intubate if GCS <8. Mannitol 0.5-1 g/kg over 10-15 min OR 3% NaCl 5-10 mL/kg over 30 min. Reduce fluid rate 1/3. Head CT after stabilization. PICU + neurosurgery consult.",confidence:"definitive",citation:[1,4,5]},{id:"peds-dka-resolution",type:"info",module:5,title:"Resolution Criteria & SC Insulin Transition",body:`**Resolution criteria (ALL required) per ISPAD 2022:** [1,3]
- **pH >7.30**
- **Serum HCO3 ≥18 mEq/L**
- **Anion gap <12 mEq/L** — the most important marker; pH/HCO3 can normalize from hyperchloremia while ketosis persists
- **Tolerating PO** without nausea/vomiting
- Clinically improved, eating, ambulating (age-appropriate)

**Transition to SC insulin (overlap is critical):** [1,3]
- Give the **first SC long-acting dose** ([insulin glargine](#/drug/insulin-regular/dka-pediatric) or detemir) **30-60 minutes BEFORE stopping the IV infusion**
- For new-onset: typical glargine starting dose 0.25-0.5 U/kg/day SC daily
- Established patients: resume home long-acting at usual dose
- Add rapid-acting SC ([insulin lispro/aspart](#/drug/insulin-regular/dka-pediatric)) with first meal
- **Stopping IV insulin without SC overlap → DKA recurs within hours**

**Discharge bundle (for established T1D in mild DKA who didn't admit):** [1,3]
- Endocrine follow-up within 1-2 weeks
- Glucagon emergency kit prescription verified
- Sick day rules reviewed (more frequent BG checks, ketone checks, when to call)
- CGM/pump troubleshooting if relevant
- Diabetes educator referral if any gaps in self-management

**For new-onset diabetes:**
- Admit for diabetes education + endocrine team
- HbA1c, thyroid antibodies, celiac panel as outpatient workup
- Family education before discharge: glucagon, insulin, BG monitoring, ketone testing, sick day rules`,citation:[1,3],next:"peds-dka-disposition",summary:"Resolution: pH >7.30 + HCO3 ≥18 + AG <12 + tolerating PO; give first SC long-acting 30-60 min BEFORE stopping IV insulin or DKA recurs."},{id:"peds-dka-disposition",type:"question",module:5,title:"Disposition",body:"Disposition is driven by severity, monitoring needs, social factors, and whether new-onset vs established T1D. [1,3]",citation:[1,3],options:[{label:"PICU",description:"Severe DKA (pH <7.10), age <5, AMS, any cerebral edema, refractory acidosis, hemodynamic instability, intubated",next:"peds-dka-picu",urgency:"critical"},{label:"Pediatric floor / step-down",description:"Moderate DKA improving on protocol, no AMS, no CE concern, off bolus, stable on continuous infusion",next:"peds-dka-floor",urgency:"urgent"},{label:"Discharge (mild DKA, established T1D, SC protocol)",description:"pH 7.20-7.29, tolerating PO, anion gap closed in ED, established patient with reliable follow-up — increasingly used in adolescents (SQuID II trial)",next:"peds-dka-discharge",urgency:"routine"}]},{id:"peds-dka-picu",type:"result",module:5,title:"PICU Admission",body:`**PICU criteria:** [1,3]
- pH <7.10 (severe DKA)
- Age <5 with moderate-severe DKA
- Any cerebral edema (current or recent)
- AMS / GCS <14
- Hemodynamic instability or refractory acidosis
- Intubated or NIV
- Comorbid sepsis, AKI, or other organ dysfunction

**PICU orders:** [1,3]
- Continuous cardiac + SpO2 + ETCO2 monitoring
- Hourly glucose POC, q2h BMP/VBG, q4h Mg/Phos/iCa
- Hourly strict I/O
- Hourly neuro checks with Muir criteria documented
- Continuous [insulin regular](#/drug/insulin-regular/dka-pediatric) infusion per protocol; two-bag dextrose system
- Bedside [mannitol](#/drug/mannitol/cerebral-edema) and [3% NaCl](#/drug/hypertonic-saline/cerebral-edema) drawn up and ready
- Endocrine + neuro consults
- Diabetes educator engaged once stable`,recommendation:"PICU admit. Hourly glucose + neuro checks (Muir). q2h BMP/VBG. Two-bag dextrose system. Mannitol/3% NaCl drawn at bedside. Endocrine + neuro on board.",confidence:"definitive",citation:[1,3]},{id:"peds-dka-floor",type:"result",module:5,title:"Pediatric Floor Admission",body:`**Floor admission criteria:** [1,3]
- Mild-to-moderate DKA, pH ≥7.10
- Mentation intact, no Muir criteria
- Stable hemodynamics
- On standard insulin infusion with smooth glucose decline
- No new-onset complications

**Floor orders:** [1,3]
- q1-2h vital signs and neuro checks (Muir documented)
- Hourly POC glucose
- q2-4h BMP/VBG until AG closing, then q4-6h
- Strict I/O
- Continue [insulin regular](#/drug/insulin-regular/dka-pediatric) infusion + two-bag dextrose system
- Endocrine consult + diabetes educator if new-onset or care gap
- **Escalation criteria → PICU:** any Muir criterion, GCS drop, sustained HR drop >20, recurrence of vomiting, headache + minor criteria`,recommendation:"Pediatric floor admit. q1-2h vitals + neuro (Muir). Hourly glucose. q2-4h BMP. Endocrine + diabetes educator. Clear PICU escalation triggers.",confidence:"recommended",citation:[1,3]},{id:"peds-dka-discharge",type:"result",module:5,title:"ED Discharge (Mild DKA Protocol)",body:`**Emerging evidence (SQuID II trial 2023; ISPAD acknowledges):** Carefully selected mild DKA in adolescents with established T1D can be managed with SC insulin protocols and discharged from the ED. [1,6]

**Eligibility (ALL required):** [1,6]
- Established T1D (NOT new-onset)
- pH 7.20-7.29, mild DKA only
- Mentation fully intact, no Muir criteria
- Tolerating PO without vomiting
- Anion gap closed (<12) in ED before discharge
- Glucose <250 on serial checks
- Reliable caregiver, transportation, phone
- Endocrine follow-up arranged within 24-48h
- No infection, pump failure unresolved, or social red flags

**SC insulin protocol (institutional dependent):** [6]
- [Insulin lispro or aspart](#/drug/insulin-lispro) 0.15 U/kg SC every 2 h, starting 1 h after IV fluids begin; if glucose keeps falling fast despite added dextrose, reduce to 0.1 U/kg every 2 h. Continue until AG closes and glucose stable
- Resume home long-acting at usual dose if it has been >12h since last dose
- PO fluids encouraged once nausea resolves

**Discharge instructions:**
- Resume home insulin regimen with sick-day adjustments
- Check BG q2-4h next 24h + ketones q4h if BG >250
- Return for vomiting, AMS, headache, recurrent ketosis, or inability to keep down fluids
- Endocrine appointment confirmed before walking out`,recommendation:"Mild DKA, established T1D, AG closed in ED, mentation intact, tolerating PO, reliable follow-up → discharge with SC protocol + endocrine f/u in 24-48h.",confidence:"consider",citation:[1,6]},{id:"peds-dka-mimics",type:"info",module:6,title:"Mimics & Common Complications",body:`**Not every acidotic peds patient is DKA — and DKA has signature iatrogenic pitfalls.** [1,3,7]

**Mimics to consider:** [3,7]
- **Hyperglycemic Hyperosmolar State (HHS):** Glucose >600, minimal/no ketosis, profound dehydration, effective osmolality >320. Rare in peds (more in adolescents with T2D, obesity). **Needs MORE fluid than DKA:** 0.9% NS bolus ≥20 mL/kg, repeat until perfusion is restored; assume 12-15% deficit, replace over 24-48h with 0.45-0.75% NaCl AND replace urine output. **Delay insulin** until glucose stops falling by at least 50 mg/dL/hr (3 mmol/L/hr) on fluids alone, then 0.025-0.05 U/kg/hr, no bolus. Watch for rhabdo (CK q2-3h), venous thrombosis and DIC.
- **Mixed DKA/HHS:** Meets DKA criteria + glucose >600 and effective osmolality >320. Fluid needs usually EXCEED typical DKA; start insulin 0.05-0.1 U/kg/hr only after initial boluses and once circulation is stable. Monitor K and phosphate closely.
- **Alcoholic ketoacidosis (AKA):** Older adolescents, eating disorder, malnutrition; glucose often normal/low; treat with dextrose + thiamine + fluids.
- **Salicylate toxicity:** Tachypnea, tinnitus, mixed respiratory alkalosis + metabolic acidosis; check level.
- **Sepsis with appendicitis:** New-onset DKA can present with abdominal pain — but persistent RLQ pain after fluids/insulin should prompt imaging for appendicitis (classic miss).
- **Inborn errors of metabolism:** Infants with profound acidosis, hyperammonemia, family history; consult metabolics.
- **Toxic ingestion:** Metformin (in older sib's med cabinet), methanol/ethylene glycol — check osmolar gap if anion gap is unexplained.

**Common iatrogenic complications:** [1,3,7]
- **Cerebral edema** — covered in Module 4
- **Hypokalemia** — most common; check K q2h, replace aggressively
- **Hypoglycemia** — usually from delayed dextrose addition or stopping insulin abruptly; treat with D10 2-5 mL/kg + restart insulin lower rate, NOT stop
- **Hypophosphatemia** — replete if severe; can cause rhabdo, hemolysis
- **Hyperchloremic metabolic acidosis** — from 0.9% NS; normal anion gap; usually self-resolves; not the same as ongoing ketoacidosis
- **Recurrent DKA same admission** — almost always from stopping IV insulin without SC overlap OR resuming usual diet/insulin too early
- **Aspiration pneumonia** — vomiting + AMS; consider NG decompression in severe DKA with persistent vomiting
- **Venous thrombosis** — femoral central lines in severe DKA have high DVT rates; use peripheral access when possible`,citation:[1,3,7],next:"peds-dka-pearls",summary:"Mimics: HHS, AKA, salicylate tox, appendicitis, inborn errors, ingestion. Complications: CE, hypoK, hypoglycemia (don't stop insulin), hyperchloremic acidosis, recurrence from missed SC overlap.",skippable:!0},{id:"peds-dka-pearls",type:"info",module:6,title:"Pearls & Pitfalls",body:`**High-yield teaching points:** [1,2,3,4,5]

1. **Insulin starts at HOUR 1, not zero.** UK national data, ISPAD reinforces. The "old way" of starting insulin and fluids simultaneously is associated with higher CE risk.

2. **PECARN means stop arguing about fluid rate/Na content.** Neither matters for neurologic outcomes. Give adequate volume to perfuse, don't over-bolus, don't under-resuscitate from fear.

3. **The "improving" child who deteriorates 4-12h in has cerebral edema until proven otherwise.** Apply [Muir criteria](#/calculator/muir-cerebral-edema) at every neuro check.

4. **Bicarbonate is almost never indicated.** It worsens CE risk and provides no clinical benefit except life-threatening hyperkalemia or pH <6.9 with cardiac dysfunction.

5. **Don't stop the insulin when glucose drops — add dextrose.** The acidosis is from ketones; only the closed anion gap means you can transition off the drip.

6. **Always check corrected sodium.** A "normal" measured Na in DKA is actually low; failure of corrected Na to rise as glucose falls is a CE warning sign.

7. **New-onset accounts for ~30-40% of peds DKA.** These kids and families need diabetes education, glucagon kit, sick day rules, and close endocrine follow-up before discharge.

8. **Bedside [mannitol](#/drug/mannitol/cerebral-edema) and [3% NaCl](#/drug/hypertonic-saline/cerebral-edema) should be drawn up at induction in any severe peds DKA** — when CE happens, you cannot afford the 10-minute pharmacy delay.

9. **Appendicitis can present as DKA.** Persistent abdominal pain or RLQ tenderness after metabolic correction → image.

10. **DKA recurs same admission if you stop IV insulin before giving SC long-acting.** Overlap 30-60 minutes is non-negotiable.`,citation:[1,2,3,4,5],summary:"Pearls: insulin at hour 1, PECARN settles fluid debate, bicarb almost never, dextrose (not stopping insulin) for low glucose, draw mannitol/3% NaCl up early, overlap SC before stopping IV.",skippable:!0}],c=a.length,d=["Recognition & Diagnosis","Fluid Resuscitation (PECARN)","Insulin Therapy","Cerebral Edema","Resolution & Disposition","Mimics & Pearls"],e=[{num:1,text:"Glaser N, Fritsch M, Priyambada L, et al. ISPAD Clinical Practice Consensus Guidelines 2022: Diabetic ketoacidosis and hyperglycemic hyperosmolar state. Pediatr Diabetes. 2022;23(7):835-856. doi:10.1111/pedi.13406"},{num:2,text:"Kuppermann N, Ghetti S, Schunk JE, et al. Clinical Trial of Fluid Infusion Rates for Pediatric Diabetic Ketoacidosis (PECARN FLUID Trial). N Engl J Med. 2018;378(24):2275-2287. doi:10.1056/NEJMoa1716816"},{num:3,text:"EB Medicine. Pediatric Diabetic Ketoacidosis: Evidence-Based Management in the Emergency Department. Pediatric Emergency Medicine Practice. Current edition. https://www.ebmedicine.net/topics/endocrine/pediatric-dka"},{num:4,text:"Muir AB, Quisling RG, Yang MC, Rosenbloom AL. Cerebral edema in childhood diabetic ketoacidosis: natural history, radiographic findings, and early identification. Diabetes Care. 2004;27(7):1541-1546. doi:10.2337/diacare.27.7.1541"},{num:5,text:"Glaser N, Barnett P, McCaslin I, et al. Risk factors for cerebral edema in children with diabetic ketoacidosis. NEJM. 2001;344(4):264-269. doi:10.1056/NEJM200101253440404"},{num:6,text:"Griffey RT, et al. The SQuID protocol (subcutaneous insulin in diabetic ketoacidosis): Impacts on ED operational metrics. Acad Emerg Med. 2023. (Adult study. No pediatric SQuID trial was found; it does not establish pediatric ED discharge.)"},{num:7,text:"Wolfsdorf JI, Allgrove J, Craig ME, et al. A position statement of the International Society for Pediatric and Adolescent Diabetes. Pediatr Diabetes 2014;15(Suppl 20):154-179. (Foundational ISPAD framework still cited by 2022 update.)"}];export{c as PEDS_DKA_NODE_COUNT,a as PEDS_DKA_NODES,d as PEDS_DKA_MODULE_LABELS,b as PEDS_DKA_CRITICAL_ACTIONS,e as PEDS_DKA_CITATIONS};
