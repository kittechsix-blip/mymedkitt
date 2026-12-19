import"./shared-qbsgwmgy.js";var b=[{text:"Check accucheck on every altered or seizing child",nodeId:"pee-triage"},{text:"Symptomatic hyponatremia (seizure/AMS) → 3% saline 3-5 mL/kg bolus (max 100 mL)",nodeId:"pee-hypo-na-symptomatic"},{text:"Limit Na correction to ≤8-10 mEq/L per 24h (ODS risk)",nodeId:"pee-hypo-na-correction-rule"},{text:"Limit hypernatremia correction to ≤10-12 mEq/L per 24h (cerebral edema risk)",nodeId:"pee-hyper-na"},{text:"Hyperkalemia with ECG changes → calcium gluconate 60 mg/kg IV first",nodeId:"pee-hyper-k-treatment"},{text:"Hypokalemia: peripheral IV max 0.5 mEq/kg/hr; check Mg",nodeId:"pee-hypo-k-treatment"},{text:"Symptomatic hypocalcemia (tetany/seizure) → calcium gluconate 50-100 mg/kg IV slow",nodeId:"pee-hypo-ca"},{text:"Hypoglycemia: D10 2-5 mL/kg in infants, D25 2 mL/kg in older kids",nodeId:"pee-hypoglycemia"},{text:"Use balanced crystalloid (LR/Plasmalyte) over 0.9% NS to avoid hyperchloremic acidosis",nodeId:"pee-fluid-choice"}],a=[{id:"pee-start",type:"info",module:1,title:"Pediatric Electrolyte Emergencies Overview",body:`See [Steps Summary](#/node/pee-steps-summary) for the rapid-action checklist.

**Why kids are different:** [1,2,3]
- Higher total body water (75% in neonates vs 60% in adults) → larger fluid shifts with disturbance
- Lower renal concentrating ability in infants → faster dehydration and electrolyte derangement
- Cerebral autoregulation immature → faster brain edema with rapid Na shifts
- Smaller margin of error in dosing — mg/kg matters

**Most common ED presentations:** [1,3]
- **Hyponatremia:** gastroenteritis given hypotonic fluids, water intoxication in infants, SIADH
- **Hypernatremia:** dehydration from gastroenteritis, breastfeeding failure neonates, diabetes insipidus
- **Hyperkalemia:** AKI, hemolysis (spurious vs real), CAH in neonates, drug-induced
- **Hypokalemia:** vomiting/diarrhea, DKA refeeding, diuretics
- **Hypocalcemia:** vit D deficiency, hypoparathyroidism, citrate from blood, rhabdo
- **Hypoglycemia:** sepsis, fasting infants, accidental insulin/sulfonylurea, inborn errors

**Red flags requiring immediate action:** [2,4]
- Seizure, AMS, lethargy → check glucose AND Na immediately
- Wide QRS, peaked T → check K immediately
- Tetany, carpopedal spasm → check Ca and Mg
- Severe dehydration with shock → balanced crystalloid bolus + electrolyte panel`,citation:[1,2,3,4],next:"pee-triage",summary:"Peds = larger fluid shifts, immature cerebral autoregulation, smaller margin of error; check accucheck + BMP on every altered/seizing child."},{id:"pee-steps-summary",type:"info",module:1,title:"Steps Summary",body:`**Rapid action checklist for suspected pediatric electrolyte emergency:** [1,2,3,4]

1. **ABCs + glucose** — accucheck on every altered, seizing, or critically ill child
2. **BMP + iCal + Mg + VBG** — single-stick "electrolyte panel" early
3. **Identify the disturbance** — match clinical syndrome to lab
4. **Symptomatic vs asymptomatic** — drives speed of correction
5. **Pick the right fluid:**
   - Balanced crystalloid (LR, Plasmalyte) preferred for resuscitation [5]
   - 3% saline 3-5 mL/kg for symptomatic hyponatremia
   - D10 2-5 mL/kg for hypoglycemia infants; D25 2 mL/kg older
6. **Respect correction limits:**
   - Na low (hyponatremia): raise ≤8-10 mEq/L per 24h
   - Na high (hypernatremia): lower ≤10-12 mEq/L per 24h (≤0.5 mEq/L/hr)
   - K: peripheral IV ≤0.5 mEq/kg/hr without central
7. **Find the cause** — gastroenteritis, AKI, CAH, ingestion, endocrine
8. **Disposition** — ICU for symptomatic disturbances, drips, or refractory cases`,citation:[1,2,3,4],next:"pee-triage",skippable:!0},{id:"pee-triage",type:"info",module:1,title:"Triage & Bedside Assessment",body:`**Immediate bedside actions for any suspected electrolyte emergency:** [1,4]

**Vitals + glucose + IV access:**
- HR, BP (correct cuff size), RR, SpO2, temp
- **Accucheck FIRST** in any altered or seizing child — hypoglycemia mimics everything
- Two IVs if unstable; consider IO if access difficult

**Focused exam:**
- **Hydration:** mucous membranes, cap refill, tears, fontanelle, skin turgor, UOP
- **Neuro:** mental status, tone, reflexes, seizure activity, focal signs
- **Cardiac:** rate/rhythm, perfusion, gallop, edema
- **Tetany signs:** Chvostek (facial twitch with tap), Trousseau (carpopedal spasm with BP cuff)

**Labs to send (single stick):** [1,3]
- **BMP** (Na, K, Cl, HCO3, BUN, Cr, glucose)
- **iCal + Mg + Phos**
- **VBG** with lactate (rapid pH and K)
- **CBC** (hemolysis vs leukocytosis)
- **Urinalysis** (specific gravity, ketones, glucose)
- Consider: ammonia, cortisol if shock + hypoglycemia (adrenal crisis), TSH, drug screen, lipase

**Empiric resuscitation for shock:** [5]
- Balanced crystalloid (LR, Plasmalyte-A) 10-20 mL/kg bolus, reassess
- **Avoid 0.9% NS in large volumes** — causes hyperchloremic metabolic acidosis, worsens AKI risk`,citation:[1,3,4,5],next:"pee-fluid-choice",summary:"Accucheck first; BMP + iCal + Mg + VBG single-stick; balanced crystalloid (LR/Plasmalyte) preferred over 0.9% NS for resuscitation.",safetyLevel:"warning"},{id:"pee-fluid-choice",type:"info",module:1,title:"Fluid Choice — Balanced > 0.9% NS",body:`**Default to balanced crystalloid for pediatric resuscitation.** [5,6]

**Why NOT 0.9% NS (in large volumes):** [5]
- Cl 154 mEq/L (supraphysiologic) → hyperchloremic metabolic acidosis
- Worsens AKI risk in critically ill kids
- Strong ion difference of zero → acidifying
- Older "isotonic" myth — sodium content sometimes drives iatrogenic hypernatremia

**Balanced options:** [5,6]
- **Lactated Ringer (LR):** Na 130, K 4, Ca 3, Cl 109, lactate 28 — closest to plasma
- **Plasmalyte-A:** Na 140, K 5, Mg 3, Cl 98, gluconate 23, acetate 27
- **Normosol-R:** similar to Plasmalyte

**When 0.9% NS IS appropriate:** [3]
- Hyponatremic patient where you want to RAISE Na
- Hypochloremic metabolic alkalosis (pyloric stenosis)
- TBI with cerebral edema (osmolar therapy)
- Hyperkalemia (avoid LR's small K load — though clinically usually inconsequential)

**Maintenance fluids:** [7]
- AAP 2018: **isotonic IVF for maintenance** (D5LR, D5 0.9% NS, or D5 Plasmalyte)
- Do NOT use 0.45% NS or 0.2% NS for maintenance — causes iatrogenic hyponatremia
- Holliday-Segar (4-2-1 rule) for rate; consider 2/3 maintenance in SIADH/CHF

Related: [Pyloric Stenosis consult](#/tree/pyloric-stenosis)`,citation:[3,5,6,7],next:"pee-identify",summary:"Balanced crystalloid (LR/Plasmalyte) for resuscitation; isotonic IVF for maintenance per AAP 2018; avoid 0.45% NS maintenance (iatrogenic hyponatremia)."},{id:"pee-identify",type:"question",module:2,title:"Identify the Disturbance",body:`Based on labs and clinical picture, select the dominant electrolyte emergency: [1,2,3]

*Multiple disturbances often coexist (e.g., DKA with K and Na changes). Treat the most life-threatening first — usually hyperkalemia with ECG changes or symptomatic hyponatremia.*`,citation:[1,2,3],options:[{label:"Hyponatremia (Na <135)",description:"AMS, seizure, vomiting; gastroenteritis with hypotonic fluids, SIADH, water intoxication, adrenal crisis",next:"pee-hypo-na",urgency:"critical"},{label:"Hypernatremia (Na >150)",description:"Severe dehydration, irritability, doughy skin; gastroenteritis, DI, salt poisoning, breastfeeding failure",next:"pee-hyper-na",urgency:"urgent"},{label:"Hyperkalemia (K >6.0)",description:"Peaked T, wide QRS, weakness, arrhythmia; AKI, hemolysis, CAH, drugs",next:"pee-hyper-k",urgency:"critical"},{label:"Hypokalemia (K <3.0)",description:"U waves, prolonged QT, weakness; vomiting, diarrhea, DKA, diuretics",next:"pee-hypo-k",urgency:"urgent"},{label:"Hypocalcemia (iCa <1.0 / Ca <8.0)",description:"Tetany, Chvostek/Trousseau, seizure, prolonged QT; vit D deficiency, hypoparathyroidism, citrate, rhabdo",next:"pee-hypo-ca",urgency:"urgent"},{label:"Hypercalcemia (Ca >12)",description:"Polyuria, dehydration, AMS; hyperparathyroidism, malignancy, vit D toxicity, immobilization",next:"pee-hyper-ca"},{label:"Hypoglycemia (<60 older / <40 neonate)",description:"Jitteriness, lethargy, seizure, coma; sepsis, fasting, insulin/sulfonylurea, inborn errors",next:"pee-hypoglycemia",urgency:"critical"}]},{id:"pee-hypo-na",type:"info",module:3,title:"Hyponatremia — Workup & Severity",body:`**Hyponatremia (Na <135) is the most common pediatric electrolyte abnormality.** [1,3,8]

**Severity:** [3,8]
- **Mild:** Na 130-134
- **Moderate:** Na 125-129
- **Severe:** Na <125 (high risk of cerebral edema, seizure, herniation)

**Symptomatic vs asymptomatic determines speed of correction, not the number alone.** [8,9]
- **Symptomatic:** seizure, AMS, vomiting, lethargy, herniation signs (Cushing triad, posturing)
- **Asymptomatic:** found incidentally, mild headache only

**Common pediatric causes:** [1,3,8]
- **Hypotonic fluid replacement** during gastroenteritis (most common iatrogenic cause)
- **Acute water intoxication** in infants (diluted formula, water for "constipation")
- **SIADH** — pneumonia, meningitis, post-op, head injury, certain meds
- **Adrenal insufficiency** (CAH in neonates) — hyperK + hypoNa + hypoglycemia + shock
- **Renal salt wasting** — CKD, tubulopathies
- **Pseudohyponatremia** — severe hypertriglyceridemia, hyperproteinemia (rare in kids)

**Workup:** [3,8]
- Urine osmolality, urine Na (volume status discrimination)
- Serum osmolality (rule out pseudohyponatremia / hyperglycemic hyponatremia)
- Cortisol, TSH if no clear cause
- 17-OHP if neonate with shock + hyperK + hyponatremia (CAH)

**Correction calculation:** Use the [Corrected Sodium Calculator](#/calculator/corrected-na) for hyperglycemic hyponatremia screening. Replacement formula: Na deficit = 0.6 × wt × [target Na − current Na]. The number guides planning, NOT speed.`,citation:[1,3,8,9],calculatorLinks:[{id:"corrected-na",label:"Corrected Sodium Calculator"}],next:"pee-hypo-na-symptomatic",summary:"Severity by number; symptomatic vs asymptomatic drives speed; most common cause is hypotonic fluid during gastroenteritis; check cortisol if no cause."},{id:"pee-hypo-na-symptomatic",type:"info",module:3,title:"Symptomatic Hyponatremia — 3% Saline",body:`**Severe symptomatic hyponatremia (seizure, AMS, herniation signs) → 3% saline IMMEDIATELY.** [8,9,10]

**Dose:**
- **3% NaCl: 3-5 mL/kg IV over 10-15 min** (max 100 mL per bolus)
- May repeat ×2 if seizure persists or symptoms unchanged
- Goal of bolus: raise Na by **4-6 mEq/L acutely** — enough to reverse herniation, not enough to cause ODS

**Why 3% saline (not 0.9% NS):**
- 0.9% NS is hypertonic relative to plasma in severe hyponatremia, but the Na rise is unpredictable and too slow for symptomatic patients
- 3% saline gives a controlled, rapid bump

**Access:**
- 3% saline can be given peripherally for boluses; central line preferred for sustained infusions
- Document and monitor IV site (extravasation risk)

**Adjuncts:**
- Treat seizure with benzodiazepine if active
- Secure airway if obtunded
- Once symptoms resolve, transition to slower correction (see [Correction Rule](#/node/pee-hypo-na-correction-rule))

**Check Na 1-2 hours after bolus** to gauge response.`,citation:[8,9,10],next:"pee-hypo-na-correction-rule",summary:"3% NaCl 3-5 mL/kg over 10-15 min (max 100 mL); raise Na ~4-6 mEq/L acutely to reverse herniation; recheck Na at 1-2h.",safetyLevel:"critical"},{id:"pee-hypo-na-correction-rule",type:"info",module:3,title:"The 8-10 Rule — Avoiding ODS",body:`**Osmotic demyelination syndrome (ODS) is irreversible and devastating.** Respect the correction limit. [8,9,11]

**Rule:**
- Correct Na by **≤8-10 mEq/L per 24 hours**
- For chronic hyponatremia (>48h or unknown duration) → even slower, **≤6-8 mEq/L per 24h**
- Acute hyponatremia (<48h, clearly known) — can correct faster but still cap at 10-12 mEq/L per 24h

**Why slow:**
- Brain cells adapt to chronic hyponatremia by extruding solutes
- Rapid correction → osmotic shrinkage of brain → demyelination of pons (central pontine myelinolysis)
- Children may be more resilient than adults but the rule still applies

**If you over-shoot (Na rising too fast):** [11]
- STOP hypertonic
- Give D5W 3 mL/kg IV bolus to "relower" Na
- Consider DDAVP 1-2 mcg IV (clamps free water excretion)
- Recheck Na q1-2h

**Maintenance after acute correction:**
- Once symptoms resolved and Na rising, switch to 0.9% NS or balanced crystalloid at maintenance
- Treat the underlying cause (stop offending fluid, restrict water, replace cortisol, etc.)

**SIADH-specific:**
- Fluid restriction (50-66% maintenance)
- Hypertonic saline + furosemide if symptomatic
- Tolvaptan rarely used in peds (off-label)`,citation:[8,9,11],next:"pee-hyper-na",summary:"≤8-10 mEq/L per 24h (or ≤6-8 if chronic); over-shoot rescue = D5W 3 mL/kg + DDAVP; ODS is irreversible.",safetyLevel:"critical"},{id:"pee-hyper-na",type:"info",module:3,title:"Hypernatremia — Slow Rehydration Over 48-72h",body:`**Hypernatremia (Na >150) — the danger is cerebral edema from rapid correction.** [3,12]

**Severity:** [12]
- Mild: 146-150
- Moderate: 151-160
- Severe: >160 (high risk of seizure, ICH, venous sinus thrombosis)

**Common pediatric causes:** [1,3,12]
- **Hypertonic dehydration from gastroenteritis** (most common — water loss > Na loss)
- **Breastfeeding failure neonates** (insufficient intake, weight loss >10%)
- **Diabetes insipidus** (central or nephrogenic) — large dilute urine output
- **Salt poisoning** (accidental or NAT — concentrated formula, soy sauce ingestion)
- **Inadequate water access** (developmentally delayed, neglected)

**Workup:** [3,12]
- Weight loss, hydration assessment
- Urine osmolality + urine Na (DI: U-osm low despite hyperNa; salt poisoning: U-Na high)
- BUN:Cr ratio (volume status)
- If DI suspected: water deprivation test (inpatient), DDAVP trial

**Treatment:** [3,12]

**Initial resuscitation if shock:**
- 20 mL/kg balanced crystalloid (LR or Plasmalyte) over 20-30 min
- Repeat if perfusion still poor
- Even in hypernatremia, restoring perfusion is the first priority

**Rehydration phase:**
- Calculate **free water deficit:** FWD (L) = 0.6 × wt (kg) × ([current Na / 140] − 1)
- Use the [Free Water Deficit Calculator](#/calculator/fwd) to plan
- Replace deficit + maintenance over **48-72 hours** (NOT 24h)
- Use D5 0.45% NS or D5 0.225% NS depending on Na level — choose tonicity to lower Na ≤10-12 mEq/L per 24h
- Recheck Na q4-6h

**Correction rule:**
- **≤10-12 mEq/L per 24h** (≤0.5 mEq/L per hour)
- Cerebral edema, seizures, herniation if dropped faster
- If Na drops too fast → switch to more isotonic fluid, recalculate

**Diabetes insipidus specific:**
- Central DI: DDAVP IN/IV; restrict free water as DDAVP takes effect
- Nephrogenic DI: thiazide + low-solute diet; treat underlying cause`,citation:[1,3,12],calculatorLinks:[{id:"fwd",label:"Free Water Deficit Calculator"}],next:"pee-hyper-k",summary:"Free water deficit replaced over 48-72h (not 24h); cap correction at 10-12 mEq/L per 24h; resuscitate shock with balanced crystalloid first.",safetyLevel:"critical"},{id:"pee-hyper-k",type:"info",module:3,title:"Hyperkalemia — Confirm + ECG First",body:`**Hyperkalemia (K >6.0) — the ECG drives urgency more than the number.** [1,13,14]

**Severity by number AND ECG:** [13]
- **Mild:** K 5.5-6.0, normal ECG
- **Moderate:** K 6.1-7.0, peaked T waves
- **Severe:** K >7.0 OR any wide QRS, sine wave, arrhythmia, arrest

**ECG progression:** [13,14]
1. Peaked, narrow T waves
2. PR prolongation, P wave flattening
3. QRS widening
4. Sine wave (T merges with QRS)
5. Asystole / VF / PEA

**Confirm before treating (if stable):**
- **Spurious causes** — hemolysis from poor draw (very common in peds), prolonged tourniquet, fist clenching, thrombocytosis, leukocytosis
- Send a **STAT recheck via different site**, or a VBG/iSTAT K — VBG K is the fastest TRUE potassium
- **Never delay treatment** if ECG changes — treat empirically while recheck is pending

**Common pediatric causes:** [1,13]
- **AKI** (HUS, sepsis, dehydration)
- **Hemolysis** (intravascular: G6PD, transfusion reaction)
- **CAH (21-hydroxylase deficiency)** in neonate — hyperK + hyponatremia + hypoglycemia + shock
- **Rhabdo, tumor lysis, crush injury**
- **Drugs:** spironolactone, ACE-I, succinylcholine in burn/denervation, β-blocker overdose
- **Pseudohyperkalemia** — leukemia with very high WBC, severe thrombocytosis`,citation:[1,13,14],next:"pee-hyper-k-treatment",summary:"ECG drives urgency more than number; peaked T → wide QRS → sine wave → arrest; always rule out hemolysis (poor draw) but never delay treatment if ECG abnormal.",safetyLevel:"critical"},{id:"pee-hyper-k-treatment",type:"info",module:3,title:"Hyperkalemia Treatment Cocktail",body:`**Treat in this order (ECG changes = treat empirically, in parallel):** [13,14,15]

**1. STABILIZE THE MEMBRANE (FIRST, if any ECG change):**
- **[Calcium gluconate 10%](#/drug/calcium-gluconate) 60 mg/kg IV** (= 0.6 mL/kg of 10%) over 5-10 min
  - Max single dose 3 g (30 mL of 10%)
  - Onset 1-3 min, duration 30-60 min — REDOSE if ECG still abnormal
- **Calcium chloride 10%** 20 mg/kg IV (= 0.2 mL/kg) — 3× the elemental Ca of gluconate; central line preferred (extravasation = tissue necrosis)
- Does NOT lower K, only protects myocardium

**2. SHIFT K INTRACELLULARLY:**
- **Insulin 0.1 U/kg IV (max 10 U) + D25W 0.5 g/kg IV** (= 2 mL/kg of D25)
  - Use D10 in infants/neonates (D25 is hyperosmolar; vein damage)
  - Onset 10-20 min, duration 4-6 hours
  - Check glucose at 30 min, 1h, 2h, 4h — late hypoglycemia common
- **Albuterol nebulized:** [13]
  - <25 kg: 2.5 mg neb
  - ≥25 kg: 5-10 mg neb (can use 4× standard dose)
  - Onset 30 min, duration 2-4h; works synergistically with insulin
- **Sodium bicarbonate 1-2 mEq/kg IV** — only if metabolic acidosis is the driver; effect modest in non-acidotic

**3. REMOVE K FROM BODY (slower):**
- **Loop diuretic** (furosemide 1 mg/kg IV) — if making urine
- **Kayexalate 1 g/kg PO/PR** — **controversial in peds**, especially neonates (necrotizing enterocolitis risk, contraindicated in <1 mo)
- **Patiromer / sodium zirconium** — newer K binders, less peds data
- **Dialysis** for: refractory, AKI, oligo/anuric, severe acidosis, sustained K >7 despite treatment

**Address the cause:**
- Stop K-sparing drugs, K supplements
- Treat dehydration, AKI
- CAH workup if neonate (17-OHP, cortisol, ACTH) — hydrocortisone 25 mg IV if suspected

**Disposition:**
- Any treated hyperK + ECG changes → admit, telemetry
- Severe hyperK or AKI → PICU
- Asymptomatic mild hyperK with reversible cause → ED observation, recheck`,citation:[13,14,15],next:"pee-hypo-k",summary:"Calcium gluconate 60 mg/kg first if ECG changes; insulin 0.1 U/kg + D25 0.5 g/kg shifts K; albuterol synergistic; dialysis if refractory; kayexalate controversial in peds.",safetyLevel:"critical"},{id:"pee-hypo-k",type:"info",module:3,title:"Hypokalemia — Identify Cause + Replace",body:`**Hypokalemia (K <3.0) — replace, but slowly via peripheral IV.** [1,16]

**Severity:** [16]
- Mild: K 3.0-3.4
- Moderate: K 2.5-2.9
- Severe: K <2.5 (arrhythmia risk)

**ECG findings:** [14,16]
- U waves (after T wave)
- T wave flattening or inversion
- Prolonged QT (proarrhythmic)
- PVCs, torsades, atrial arrhythmias

**Common pediatric causes:** [1,16]
- **GI losses:** vomiting (pyloric stenosis classic), diarrhea, NG suction
- **Renal losses:** diuretics, RTA, Bartter/Gitelman syndromes
- **Intracellular shift:** DKA insulin therapy, refeeding, alkalosis, β-agonists
- **Magnesium deficiency** (frequently coexisting — replace BOTH)
- **Mineralocorticoid excess:** Cushing, primary hyperaldo, licorice abuse

**Always check Mg** — hypoMg causes refractory hypoK via renal K wasting. [16]

**Workup:**
- BMP, Mg, Phos
- VBG (alkalosis vs acidosis)
- Urine K and Cl (if loss site unclear)
- ECG

Related: [Pyloric Stenosis consult](#/tree/pyloric-stenosis)`,citation:[1,14,16],next:"pee-hypo-k-treatment",summary:"U waves, prolonged QT, arrhythmias; always check Mg (refractory hypoK without Mg replacement); causes: GI losses, diuretics, DKA refeeding, alkalosis."},{id:"pee-hypo-k-treatment",type:"info",module:3,title:"Hypokalemia Replacement",body:`**Oral preferred when possible. IV peripheral has strict rate limits.** [16,17]

**Oral KCl (preferred for mild-moderate, asymptomatic):**
- 1-2 mEq/kg/day divided BID-TID
- Onset hours; safer than IV; no rate limit concerns
- Hold if signs of obstruction, ileus, oliguria

**IV potassium chloride:** [16,17]
- **Peripheral max:** 0.5 mEq/kg/hr (max 10 mEq/hr) — burns the vein at higher concentrations
- **Central line:** up to 1 mEq/kg/hr (max 20 mEq/hr) — requires continuous cardiac monitoring
- **Concentration:** ≤40 mEq/L peripheral, ≤80 mEq/L central
- **Dose:** 0.5-1 mEq/kg IV at ≤0.5 mEq/kg/hr (max 10 mEq/hr) peripherally: 0.5 mEq/kg over at least 1 hour, 1 mEq/kg over at least 2 hours. Faster rates (up to 1 mEq/kg/hr, max 20 mEq/hr) only by central line with continuous ECG. Recheck K at end

**Critical safety rules:** [17]
- **NEVER IV push potassium** — fatal arrhythmia
- Continuous ECG monitoring during IV replacement, especially central or rate >0.5 mEq/kg/hr
- Recheck K every 1-2h during active replacement
- See the [Potassium Infusion Protocol](#/tree/potassium-infusion) for full details

**Replace magnesium FIRST or concurrently:** [16]
- MgSO4 25-50 mg/kg IV over 1-2h (max 2 g) if low Mg
- Hypomagnesemia causes refractory hypokalemia — K will keep dropping until Mg is replaced

**Treat the cause:**
- Stop offending diuretics (or use K-sparing alternative)
- Replace volume (saline if dehydrated)
- DKA: K replacement starts when K <5.5 once insulin running

**Watch for over-correction:**
- Most kids over-corrected acutely will normalize as they re-equilibrate
- Stop replacement at K ~4.0`,citation:[16,17],next:"pee-hypo-ca",summary:"Oral preferred; IV peripheral max 0.5 mEq/kg/hr; NEVER IV push; replace Mg concurrently; recheck K q1-2h.",safetyLevel:"critical"},{id:"pee-hypo-ca",type:"info",module:3,title:"Hypocalcemia — Tetany & QT Prolongation",body:`**Hypocalcemia (iCa <1.0 mmol/L or total Ca <8.0 mg/dL) — replace if symptomatic or severe.** [1,18]

**Always check IONIZED calcium** — total Ca is unreliable with low albumin or acid-base shifts. Use the [Corrected Calcium Calculator](#/calculator/corrected-calcium) only as a screening adjunct. [18]

**Symptoms:**
- **Tetany:** carpopedal spasm, perioral numbness, paresthesias
- **Chvostek sign:** facial twitch with tap over facial nerve (CN VII)
- **Trousseau sign:** carpal spasm with BP cuff inflated above SBP for 3 min
- **Severe:** laryngospasm, seizure, prolonged QT, decreased contractility

**Common pediatric causes:** [1,18]
- **Vitamin D deficiency** (most common globally — exclusive breastfeeding without supplementation, dark skin, latitude)
- **Hypoparathyroidism** (post-thyroidectomy, autoimmune, DiGeorge in neonates)
- **Citrate toxicity from massive transfusion** (citrate binds Ca)
- **Pancreatitis, sepsis, rhabdomyolysis** (Ca sequestered)
- **Hyperphosphatemia** (tumor lysis, CKD)
- **Hypomagnesemia** (impairs PTH release)

**Treatment:** [18]

**Symptomatic (tetany, seizure, QT prolongation):**
- **Calcium gluconate 10%: 50-100 mg/kg IV over 5-10 min** (= 0.5-1 mL/kg of 10%)
  - Max single dose 2 g
  - Continuous cardiac monitoring (bradycardia/asystole if pushed too fast)
  - Gluconate preferred peripherally; chloride only via central (3× elemental Ca but extravasation = tissue necrosis)
- Recheck iCal at 15-30 min; redose if persistent symptoms
- Continuous infusion: 0.5-1.5 mg/kg/hr (elemental Ca) if recurrent

**Asymptomatic mild:**
- Oral calcium carbonate/citrate 30-75 mg/kg/day elemental Ca divided
- Vitamin D replacement (ergocalciferol or cholecalciferol)

**Always check and replace Mg:**
- Hypomagnesemia causes refractory hypocalcemia via impaired PTH release
- MgSO4 25-50 mg/kg IV over 1-2 hours

**Cardiac safety:**
- Hold IV calcium if on digoxin (precipitates digitalis toxicity)
- ECG monitoring during infusion`,citation:[1,18],calculatorLinks:[{id:"corrected-calcium",label:"Corrected Calcium Calculator"}],next:"pee-hyper-ca",summary:"Use ionized Ca; symptomatic → calcium gluconate 50-100 mg/kg IV over 5-10 min; replace Mg concurrently; hold IV Ca if on digoxin.",safetyLevel:"critical"},{id:"pee-hyper-ca",type:"info",module:3,title:"Hypercalcemia — Hydrate First",body:`**Hypercalcemia (Ca >12) — uncommon in kids; usually points to a serious underlying cause.** [1,18,19]

**Severity:** [19]
- Mild: 10.5-12 mg/dL
- Moderate: 12-14 mg/dL
- **Severe / crisis:** >14 mg/dL or symptomatic (AMS, arrhythmia)

**Symptoms — "stones, bones, groans, psychiatric overtones":**
- Polyuria, polydipsia, dehydration
- Anorexia, nausea, vomiting, constipation
- AMS, lethargy, weakness, hyporeflexia
- Short QT, bradycardia
- Renal stones, nephrocalcinosis (chronic)

**Common pediatric causes:** [1,18,19]
- **Malignancy** — leukemia/lymphoma with PTHrP secretion, bone metastases
- **Vitamin D toxicity** — accidental high-dose supplements
- **Hyperparathyroidism** — MEN syndromes, primary
- **Williams syndrome** (infantile hypercalcemia)
- **Immobilization** in adolescents with high bone turnover (e.g., post-spinal injury)
- **Granulomatous disease** (sarcoid, TB) — 1-alpha-hydroxylase activity

**Treatment:** [19]

**1. Aggressive isotonic hydration (foundation):**
- 0.9% NS 20 mL/kg bolus, then 2-3× maintenance
- Goal UOP >2 mL/kg/hr
- Avoid LR (contains calcium)

**2. Forced calciuresis:**
- Furosemide 1 mg/kg IV q6h **AFTER** patient is volume-replete
- Loop diuretic before adequate hydration → worsens dehydration and Ca

**3. Reduce bone resorption:**
- **Calcitonin** 4 IU/kg SC/IM q12h — onset hours, tachyphylaxis in 2-3 days
- **Bisphosphonates** (pamidronate 0.5-1 mg/kg IV, zoledronate) — for malignancy; onset 1-2 days; consult heme/onc
- **Glucocorticoids** — for vit D toxicity, granulomatous, hematologic malignancy

**4. Dialysis:**
- For severe (>18 mg/dL), AKI, CHF

**5. Treat underlying cause:**
- Stop vit D, calcium supplements
- Onc workup if malignancy suspected
- Parathyroidectomy if primary hyperparathyroidism`,citation:[1,18,19],next:"pee-hypoglycemia",summary:"Hydrate first (0.9% NS 2-3× maintenance), then furosemide; calcitonin for acute; bisphosphonates for malignancy; dialysis if severe/AKI."},{id:"pee-hypoglycemia",type:"info",module:3,title:"Hypoglycemia — Age-Specific Dextrose",body:`**Hypoglycemia is reversible brain injury. Treat in minutes, not hours.** [4,20]

**Thresholds:** [4,20]
- **Neonate:** <40 mg/dL (some references use <45-50)
- **Infant/child:** <60 mg/dL
- **Symptomatic at any level → treat**

**Symptoms by age:** [4,20]
- **Neonate/infant:** jitteriness, lethargy, poor feeding, hypotonia, apnea, hypothermia, seizure
- **Older child:** sweating, tremor, hunger, irritability, confusion, seizure, coma

**Treatment — "Rule of 50s":** dextrose % × mL/kg = 50 [4,20]

| Age | Dextrose | Dose |
|-----|----------|------|
| **Neonate** | D10W | **2-5 mL/kg IV** (max 25 mL initial) |
| **Infant (1-12 mo)** | D10W | **2-5 mL/kg IV** |
| **Child (>1 yr)** | D25W | **2 mL/kg IV** (max 50 mL) |
| **Adolescent** | D50W | **1 mL/kg IV** (max 50 mL) |

**Why age-specific concentration:**
- D25 and D50 are hyperosmolar — cause vein damage and IVH in neonates
- Neonates need D10 (safer for fragile vasculature, prevents rebound hypoglycemia)

**No IV access:**
- **Glucagon 0.5 mg IM if <25 kg, 1 mg IM if ≥25 kg**
- Works only if glycogen stores present (fails in starvation, alcohol, sulfonylurea)
- Onset 5-15 min

**Maintenance after bolus:**
- Start D10 IVF at maintenance + 50% (or GIR 6-8 mg/kg/min initially)
- Recheck glucose q15-30 min until stable >70, then q1-2h

**Find and treat the cause:** [4,20]
- **Sepsis** (most common in unwell child) — full sepsis workup
- **Fasting / decreased intake** (infants vulnerable; check feeding history)
- **Insulin/sulfonylurea ingestion** (accidental or medical child abuse) — admit, prolonged monitoring (sulfonylureas → octreotide)
- **Adrenal insufficiency** (cortisol low, ACTH high in primary; bronze skin if Addison): give hydrocortisone IV stress dose by age: 25 mg infant/preschool, 50 mg school-age, 100 mg adolescent/adult
- **Inborn errors of metabolism** (especially recurrent or family history) — send "critical sample" before D-glucose (insulin, C-peptide, cortisol, GH, lactate, NH3, urine ketones/organic acids)
- **Alcohol or salicylate ingestion**
- **Hypoadrenalism / hypopituitarism**

**Critical sample (draw at the time of hypoglycemia, with IV placement if possible; do NOT delay dextrose to obtain it):**
- Plasma glucose, insulin, C-peptide, β-hydroxybutyrate, cortisol, GH, ACTH, lactate, ammonia, free fatty acids
- Urine: ketones, reducing substances, organic acids
- Saves you from a missed metabolic diagnosis`,citation:[4,20],next:"pee-disposition",summary:"Rule of 50s: D10 2-5 mL/kg neonate, D25 2 mL/kg child, D50 1 mL/kg adolescent; glucagon if no IV; send critical sample if IEM/hypopit suspected.",safetyLevel:"critical"},{id:"pee-disposition",type:"question",module:4,title:"Disposition",body:"Determine appropriate disposition based on severity, response to treatment, and underlying cause: [1,2,3]",citation:[1,2,3],options:[{label:"PICU admission",description:"Symptomatic severe disturbance, hypertonic drip, refractory hyperK, dialysis-eligible, AMS or seizure",next:"pee-picu",urgency:"critical"},{label:"Inpatient floor / step-down",description:"Stable after ED treatment, requires telemetry or serial labs, ongoing IV replacement",next:"pee-floor"},{label:"ED observation / discharge",description:"Mild asymptomatic, reversible cause (gastroenteritis fluid-corrected), normalized labs, reliable family",next:"pee-discharge"}]},{id:"pee-picu",type:"result",module:4,title:"PICU Admission",body:`**PICU criteria:** [1,2,4]
- Any symptomatic severe disturbance (seizure, AMS, herniation signs, arrhythmia)
- Hypertonic saline infusion required for ongoing correction
- Hyperkalemia with ECG changes after initial treatment
- AKI requiring dialysis
- Adrenal crisis / suspected CAH in neonate
- Persistent hypoglycemia needing high-GIR drip (>10 mg/kg/min)
- Refractory or recurrent seizures

**PICU management:**
- Continuous cardiac monitoring; arterial line if on drips
- Hourly neuro checks if Na disturbance or AMS
- Serial labs q2-4h until stable, then q6h
- Strict I/O, daily weights
- Pediatric endocrine, nephrology, or genetics consult as indicated
- Identify and treat underlying cause (gastroenteritis, sepsis, AKI, CAH, IEM, ingestion)

**Transition plan:**
- Wean drips once labs stable for 12-24h
- Transition to oral replacement or maintenance fluids
- Outpatient follow-up with relevant subspecialty`,recommendation:"Admit to PICU with continuous cardiac monitoring, hourly neuro checks, serial labs q2-4h, and subspecialty consult per cause.",confidence:"definitive",citation:[1,2,4]},{id:"pee-floor",type:"result",module:4,title:"Floor / Step-Down Admission",body:`**Floor criteria:** [1,3,16]
- Mild-moderate disturbance, asymptomatic or symptoms resolved after ED treatment
- Stable on oral or low-rate IV electrolyte replacement
- Telemetry indicated (post-hyperK, post-hypoK, QT prolongation)
- Awaiting workup for underlying cause (endocrine, renal, GI)
- Recurrent hypoglycemia in young child needing observation through feeds

**Floor management:**
- Telemetry if K/Ca abnormality with prior ECG changes
- Serial labs q6-8h
- Scheduled oral or IV replacement
- Pediatric subspecialty consult as appropriate
- Hydration and nutrition support

**Escalation criteria → PICU:**
- Worsening symptoms or labs
- New arrhythmia or AMS
- Inadequate response to replacement

**Discharge planning:**
- Stable labs for 24h without IV replacement
- Tolerating PO and adequate UOP
- Identified cause with treatment plan in place`,recommendation:"Admit to floor with telemetry (if K/Ca abnormality), serial labs q6-8h, and subspecialty consult per cause.",confidence:"recommended",citation:[1,3,16]},{id:"pee-discharge",type:"result",module:4,title:"ED Observation / Discharge",body:`**Discharge criteria (highly selected):** [1,3,16]
- Mild, asymptomatic, single disturbance with clear reversible cause (e.g., mild hyponatremia from gastroenteritis corrected with ORT in ED)
- Labs normalized or trending appropriately
- Tolerating PO; adequate hydration
- Reliable family with transportation and ability to return
- Confirmed PCP follow-up within 24-48h
- No drug toxicity or NAT concern

**ED observation (≤6-12h):**
- For borderline cases: mild hypoNa post-fluids, mild hypoK post-replacement, mild hypoglycemia after one feed cycle
- Repeat BMP before discharge
- Document tolerating PO, normal vital signs, and reassuring exam

**Discharge instructions:**
- Continue oral electrolyte replacement as appropriate (oral KCl, oral Ca, ORT solutions)
- Specific return precautions: AMS, seizure, vomiting, lethargy, poor feeding, decreased UOP, weakness
- Avoid hypotonic fluids (plain water, dilute juices) in infants; use age-appropriate ORS
- Follow-up labs at PCP within 24-48h
- Educate caregivers about correct formula mixing (never dilute) and not giving plain water to infants <6 mo

**Cases that should NOT be discharged:**
- Any neonate with electrolyte abnormality without clear benign cause
- Any disturbance with unclear etiology
- Any prior seizure or AMS in this episode
- Inability to keep follow-up`,recommendation:"Discharge only for mild, asymptomatic, reversible cases with reliable family and confirmed follow-up. Most pediatric electrolyte emergencies warrant admission.",confidence:"consider",citation:[1,3,16]}],c=a.length,d=["Triage","Identify","Branch Pathways","Disposition"],e=[{num:1,text:"Somers MJ, Traum AZ. Pediatric Electrolyte Emergencies. Emergency Medicine Practice (EB Medicine). 2023. + Greenbaum LA. Pathophysiology of Body Fluids and Fluid Therapy. In: Kliegman RM, Nelson Textbook of Pediatrics. 21st ed. Elsevier; 2020."},{num:2,text:"American Heart Association. Pediatric Advanced Life Support (PALS) Provider Manual. 2020 Update."},{num:3,text:"Hoorn EJ, Zietse R. Diagnosis and Treatment of Hyponatremia: Compilation of the Guidelines. J Am Soc Nephrol. 2017;28(5):1340-1349."},{num:4,text:"Thompson-Branch A, Havranek T. Neonatal Hypoglycemia. Pediatr Rev. 2017;38(4):147-157. + Thornton PS, et al. Recommendations from the Pediatric Endocrine Society for Evaluation and Management of Persistent Hypoglycemia in Neonates, Infants, and Children. J Pediatr. 2015;167(2):238-245."},{num:5,text:"Semler MW, Self WH, Wanderer JP, et al. Balanced Crystalloids versus Saline in Critically Ill Adults (SMART trial). N Engl J Med. 2018;378(9):829-839. + Weiss SL, et al. Surviving Sepsis Campaign International Guidelines for the Management of Septic Shock and Sepsis-Associated Organ Dysfunction in Children. Pediatr Crit Care Med. 2020;21(2):e52-e106."},{num:6,text:"Emrath ET, Fortenberry JD, Travers C, et al. Resuscitation with Balanced Fluids is Associated with Improved Survival in Pediatric Severe Sepsis. Crit Care Med. 2017;45(7):1177-1183."},{num:7,text:"Feld LG, Neuspiel DR, Foster BA, et al. Clinical Practice Guideline: Maintenance Intravenous Fluids in Children. Pediatrics. 2018;142(6):e20183083."},{num:8,text:"Moritz ML, Ayus JC. Maintenance Intravenous Fluids in Acutely Ill Patients. N Engl J Med. 2015;373(14):1350-1360. + Moritz ML, Ayus JC. New aspects in the pathogenesis, prevention, and treatment of hyponatremic encephalopathy in children. Pediatr Nephrol. 2010;25(7):1225-1238."},{num:9,text:"Verbalis JG, Goldsmith SR, Greenberg A, et al. Diagnosis, Evaluation, and Treatment of Hyponatremia: Expert Panel Recommendations. Am J Med. 2013;126(10 Suppl 1):S1-S42. doi:10.1016/j.amjmed.2013.07.006. PMID: 24074529."},{num:10,text:"Adrogue HJ, Madias NE. Hyponatremia. N Engl J Med. 2000;342(21):1581-1589."},{num:11,text:"Sterns RH. Disorders of Plasma Sodium — Causes, Consequences, and Correction. N Engl J Med. 2015;372(1):55-65."},{num:12,text:"Adrogue HJ, Madias NE. Hypernatremia. N Engl J Med. 2000;342(20):1493-1499. + Greenbaum LA. Electrolyte and Acid-Base Disorders. In: Kliegman RM, Nelson Textbook of Pediatrics. 21st ed."},{num:13,text:"Lehnhardt A, Kemper MJ. Pathogenesis, diagnosis and management of hyperkalemia. Pediatr Nephrol. 2011;26(3):377-384."},{num:14,text:"Diercks DB, Shumaik GM, Harrigan RA, et al. Electrocardiographic manifestations: electrolyte abnormalities. J Emerg Med. 2004;27(2):153-160."},{num:15,text:"Lindner G, Burdmann EA, Clase CM, et al. Acute hyperkalemia in the emergency department: a summary from a Kidney Disease: Improving Global Outcomes conference. Eur J Emerg Med. 2020;27(5):329-337."},{num:16,text:"Daly K, Farrington E. Hypokalemia and hyperkalemia in infants and children: pathophysiology and treatment. J Pediatr Health Care. 2013;27(6):486-496."},{num:17,text:"Cohn JN, Kowey PR, Whelton PK, Prisant LM. New guidelines for potassium replacement in clinical practice. Arch Intern Med. 2000;160(16):2429-2436."},{num:18,text:"Cooper MS, Gittoes NJ. Diagnosis and management of hypocalcaemia. BMJ. 2008;336(7656):1298-1302. + Lietman SA, Germain-Lee EL, Levine MA. Hypercalcemia in children and adolescents. Curr Opin Pediatr. 2010;22(4):508-515."},{num:19,text:"Davies JH, Shaw NJ. Investigation and management of hypercalcaemia in children. Arch Dis Child. 2012;97(6):533-538."},{num:20,text:"Adamkin DH, Committee on Fetus and Newborn. Postnatal Glucose Homeostasis in Late-Preterm and Term Infants. Pediatrics. 2011;127(3):575-579. + Pediatric Endocrine Society. Recommendations for Evaluation and Management of Persistent Hypoglycemia. 2015."}];export{c as PEDS_ELECTROLYTE_NODE_COUNT,a as PEDS_ELECTROLYTE_NODES,d as PEDS_ELECTROLYTE_MODULE_LABELS,b as PEDS_ELECTROLYTE_CRITICAL_ACTIONS,e as PEDS_ELECTROLYTE_CITATIONS};
