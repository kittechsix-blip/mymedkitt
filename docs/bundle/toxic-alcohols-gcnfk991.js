import"./shared-j3pt7ce0.js";var a=[{id:"tox-alc-start",type:"question",module:1,title:"Toxic Alcohols — Initial Assessment",body:`**The toxic alcohols are:**
• **Methanol** — windshield washer fluid, paint thinner, moonshine
• **Ethylene glycol** — antifreeze (sweet taste), brake fluid
• **Isopropyl alcohol** — rubbing alcohol, hand sanitizer
• **Propylene glycol** — IV drug diluent (lorazepam, phenytoin, esmolol)

**Key clinical concept:**
The parent compounds cause intoxication. The **metabolites** cause organ damage [1][2].
• Methanol → **formic acid** → retinal/optic nerve toxicity, blindness
• Ethylene glycol → **glycolic/oxalic acid** → renal failure, Ca-oxalate crystals
• Isopropyl alcohol → **acetone** → minimal end-organ toxicity

**Treatment goals:** Block alcohol dehydrogenase to prevent toxic metabolite formation.

What is the patient's current clinical status?`,citation:[1,2],calculatorLinks:[{id:"tox-alc-osmolar",label:"Osmolar Gap Calculator"}],options:[{label:"Suspected ingestion — asymptomatic",description:"History of ingestion, no symptoms yet",next:"tox-alc-identify"},{label:"Inebriated with unknown ingestion",description:"CNS depression, unclear what was ingested",next:"tox-alc-identify"},{label:"Anion gap metabolic acidosis",description:"Known or suspected toxic alcohol with acidosis",next:"tox-alc-severe",urgency:"urgent"},{label:"Vision changes or seizures",description:"Likely methanol toxicity — emergent treatment",next:"tox-alc-methanol-severe",urgency:"critical"},{label:"Renal failure + acidosis",description:"Likely ethylene glycol — emergent treatment",next:"tox-alc-eg-severe",urgency:"critical"}],summary:"Parent compounds cause intoxication; metabolites cause organ damage — methanol→blindness, EG→renal failure",safetyLevel:"warning"},{id:"tox-alc-identify",type:"question",module:2,title:"Identify the Toxic Alcohol",body:`**Clinical clues to identify the toxic alcohol:**

| Feature | Methanol | Ethylene Glycol | Isopropanol |
|---------|----------|-----------------|-------------|
| **Classic source** | Windshield washer | Antifreeze | Rubbing alcohol |
| **Key finding** | Visual symptoms | Renal failure | Ketosis w/o acidosis |
| **Anion gap** | YES (severe) | YES (severe) | NO |
| **Osmolar gap** | Elevated early | Elevated early | Elevated |
| **Timeline** | Biphasic (12-24h) | Biphasic (12-48h) | Rapid (<6h) |

**The osmolar gap helps early, anion gap helps late** [1][2]:
• **Early (0-6h):** Parent compound present → ↑ osmolar gap, normal anion gap
• **Late (12+h):** Metabolites accumulate → ↓ osmolar gap, ↑ anion gap

What clinical pattern do you see?`,citation:[1,2],calculatorLinks:[{id:"tox-alc-osmolar",label:"Osmolar Gap"},{id:"tox-alc-which",label:"Which Alcohol?"}],options:[{label:"Visual symptoms (blurred, snowstorm, photophobia)",description:"Strongly suggests METHANOL",next:"tox-alc-methanol",urgency:"critical"},{label:"Renal failure + hypocalcemia + crystaluria",description:"Strongly suggests ETHYLENE GLYCOL",next:"tox-alc-eg",urgency:"critical"},{label:"Ketosis WITHOUT acidosis (fruity breath)",description:"Suggests ISOPROPANOL",next:"tox-alc-isopropanol"},{label:"ICU patient on IV drips + lactic acidosis",description:"Consider PROPYLENE GLYCOL",next:"tox-alc-propylene"},{label:"Unknown — just elevated osmolar gap",description:"Empiric treatment while identifying",next:"tox-alc-empiric"}],summary:"Visual symptoms→methanol; renal failure→EG; ketosis without acidosis→isopropanol; ICU drips+lactic→propylene glycol"},{id:"tox-alc-methanol",type:"info",module:2,title:"Methanol Toxicity",body:`**Methanol** → formaldehyde → **formic acid** (toxic metabolite) [1][3]

**Sources:** Windshield washer fluid (30-50%), paint thinner, moonshine, industrial solvents

**Classic presentation:**
• **Visual symptoms** — blurred vision, "snowstorm" appearance, photophobia, blindness
• Headache, dizziness, abdominal pain
• **Biphasic course:** Early CNS depression, then delayed severe acidosis (12-24h)

**Examination findings:**
• Optic disc hyperemia (early) → optic nerve atrophy (late)
• Kussmaul respirations
• Mydriasis with sluggish pupils

**Labs:**
• Severe anion gap metabolic acidosis (pH often <7.0 in severe cases)
• Osmolar gap elevated early, decreases as methanol metabolized
• Serum methanol level if available

**Lethal dose:** As little as 30 mL can cause blindness; 100-250 mL often fatal [3].`,citation:[1,3],calculatorLinks:[{id:"tox-alc-lethal",label:"Lethal Dose Guide"}],next:"tox-alc-workup",summary:"Methanol→formic acid→retinal toxicity; visual symptoms pathognomonic; as little as 30mL can cause blindness",safetyLevel:"critical"},{id:"tox-alc-methanol-severe",type:"info",module:2,title:"Severe Methanol Toxicity — Emergent Treatment",body:`**CRITICAL: Vision changes indicate formic acid accumulation — irreversible damage occurring NOW**

**Immediate actions (do all simultaneously):**
1. **[Fomepizole](#/drug/fomepizole/methanol)** 15 mg/kg IV loading dose — blocks alcohol dehydrogenase [1][4]
2. **Nephrology consult for urgent hemodialysis** — removes methanol AND formic acid [1][4]
3. **Folic acid** 50 mg IV Q4-6H — enhances formic acid metabolism [1][3]
4. **Sodium bicarbonate** if pH <7.3 — maintain pH >7.3 to reduce formate toxicity

**Dialysis indications for methanol [EXTRIP]:**
• Methanol >70 mg/dL (or >50 mg/dL with severe acidosis)
• Vision changes
• Coma or seizures
• Severe metabolic acidosis despite treatment
• Renal dysfunction

**Goal:** Stop metabolite production and remove formic acid before permanent blindness.`,citation:[1,3,4],calculatorLinks:[{id:"tox-alc-fomepizole",label:"Fomepizole Dosing"}],next:"tox-alc-fomepizole",summary:"Vision changes = formic acid damage NOW; fomepizole + urgent HD + folic acid; dialysis if methanol >50-70 mg/dL or vision symptoms",safetyLevel:"critical"},{id:"tox-alc-eg",type:"info",module:2,title:"Ethylene Glycol Toxicity",body:`**Ethylene glycol** → glycolaldehyde → **glycolic acid** → glyoxylic acid → **oxalic acid** [1][2]

**Sources:** Antifreeze (95-100%, sweet taste), brake fluid, industrial coolants

**Classic three-phase presentation:**

**Phase 1 (0.5-12h) — CNS:**
• Resembles ethanol intoxication
• Ataxia, nausea, vomiting
• May appear "drunk" without alcohol on breath

**Phase 2 (4-12h) — Cardiopulmonary:**
• Tachycardia, hypertension
• Pulmonary edema, chest pain
• Heart failure

**Phase 3 (12-48h) — Renal:**
• Severe anion gap metabolic acidosis
• Acute kidney injury (flank pain, oliguria)
• **Hypocalcemia** (oxalate binds calcium)
• **Calcium-oxalate crystals** on urinalysis (monohydrate=needle, dihydrate=envelope)

**Lethal dose:** 1-1.5 mL/kg (~100 mL in adults) [2].`,citation:[1,2],calculatorLinks:[{id:"tox-alc-lethal",label:"Lethal Dose Guide"}],next:"tox-alc-workup",summary:"EG→glycolic/oxalic acid; three phases: CNS→cardiopulmonary→renal failure; hypocalcemia + Ca-oxalate crystals pathognomonic",safetyLevel:"critical"},{id:"tox-alc-eg-severe",type:"info",module:2,title:"Severe Ethylene Glycol Toxicity — Emergent Treatment",body:`**CRITICAL: Renal failure indicates oxalic acid precipitation — ongoing nephrotoxicity**

**Immediate actions (do all simultaneously):**
1. **[Fomepizole](#/drug/fomepizole/eg)** 15 mg/kg IV loading dose — blocks alcohol dehydrogenase [1][4]
2. **Nephrology consult for urgent hemodialysis** — removes EG AND glycolic acid [1][4]
3. **[Thiamine](#/drug/thiamine/eg)** 100 mg IV Q6H + **[Pyridoxine](#/drug/pyridoxine/eg)** 100 mg IV Q6H — shunt glyoxylic acid away from oxalate [1][2]
4. **Check ionized calcium** — replace if symptomatic hypocalcemia

**Dialysis indications for ethylene glycol [EXTRIP]:**
• EG level >310 mg/dL (even with fomepizole)
• Severe metabolic acidosis
• Renal dysfunction
• End-organ damage

**Note:** Without renal dysfunction and minimal acidosis, fomepizole alone may suffice.`,citation:[1,2,4],calculatorLinks:[{id:"tox-alc-fomepizole",label:"Fomepizole Dosing"}],next:"tox-alc-fomepizole",summary:"Renal failure = oxalate precipitation; fomepizole + HD + thiamine/pyridoxine; check/replace calcium; HD if EG >310 or AKI",safetyLevel:"critical"},{id:"tox-alc-isopropanol",type:"info",module:2,title:"Isopropyl Alcohol Toxicity",body:`**Isopropyl alcohol** → **acetone** (not highly toxic) [1][5]

**Sources:** Rubbing alcohol (70%), some hand sanitizers, cleaning solvents

**Key differentiator:** **Ketosis WITHOUT acidosis** [1][5]
• Acetone produces ketonemia/ketonuria
• But acetone is NOT an acid — no metabolic acidosis
• If acidosis present, look for another cause (co-ingestion, lactate from shock)

**Clinical presentation:**
• 2-3× more potent CNS depressant than ethanol
• Rapid onset (30-60 min), peak within hours
• Hemorrhagic gastritis (nausea, vomiting, hematemesis)
• Hypotension, tachycardia
• Fruity breath (acetone)

**Labs:**
• Elevated osmolar gap
• Ketones positive (serum and urine)
• **Normal anion gap** (unless shock)
• Falsely elevated creatinine on some assays

**Rarely lethal** — supportive care usually sufficient [5].`,citation:[1,5],next:"tox-alc-isopropanol-tx",summary:"Isopropanol→acetone (not toxic); KETOSIS WITHOUT ACIDOSIS; GI symptoms, CNS depression; rarely lethal, supportive care"},{id:"tox-alc-isopropanol-tx",type:"info",module:2,title:"Isopropanol Treatment",body:`**Isopropanol is the "benign" toxic alcohol** — no toxic metabolites [1][5]

**Treatment is supportive:**
• IV fluids for hypotension
• Antiemetics for GI symptoms
• Glucose monitoring
• Airway protection if severe CNS depression

**Fomepizole is NOT indicated** [1][5]
• Acetone is not toxic — no benefit to blocking ADH
• Would just prolong isopropanol half-life

**Dialysis rarely indicated:**
• Consider only if: persistent hypotension, lactic acidosis, serum level >500 mg/dL
• Most patients recover with supportive care alone

**Observation:**
• Minimum 4-6 hours if asymptomatic
• Admit if altered mental status, hypotension, or significant ingestion (>200 mL)

**Lethal dose:** 2-4 mL/kg (240 mL in adults) — but survival documented with >1L ingestion [5].`,citation:[1,5],next:"tox-alc-dispo",summary:"Isopropanol: supportive care only; fomepizole NOT indicated (acetone not toxic); dialysis rarely needed"},{id:"tox-alc-propylene",type:"info",module:2,title:"Propylene Glycol Toxicity",body:`**Propylene glycol** → **lactic acid** (via alcohol dehydrogenase) [6]

**Sources:** IV drug diluent — lorazepam, diazepam, phenytoin, esmolol, nitroglycerin

**Risk factors for accumulation:**
• High-dose continuous IV infusions (especially lorazepam >1 mg/kg/day)
• Renal dysfunction
• Children <4 years (immature metabolism)
• Hepatic dysfunction
• Disulfiram or metronidazole use (inhibit ADH)

**Clinical presentation:**
• Often mimics sepsis — fever, tachycardia, hypotension
• Anion gap metabolic acidosis (lactic acidosis)
• Elevated osmolar gap
• AKI, CNS depression
• Hemolysis (rare)

**Diagnosis:**
• **Osmolar gap >10 mOsm/kg** + lactic acidosis + IV drip use
• Propylene glycol levels available at some labs (>18 mg/dL concerning)

**Key:** This is iatrogenic — suspect in ICU patients on high-dose benzodiazepine drips.`,citation:[6],next:"tox-alc-propylene-tx",summary:"Propylene glycol: iatrogenic from IV drips (lorazepam); causes lactic acidosis, mimics sepsis; check osmolar gap in ICU patients"},{id:"tox-alc-propylene-tx",type:"info",module:2,title:"Propylene Glycol Treatment",body:`**Treatment for propylene glycol toxicity:**

**1. Stop the offending agent**
• Discontinue lorazepam/diazepam drip
• Switch to non-propylene glycol alternatives:
  - Midazolam (no propylene glycol)
  - Dexmedetomidine
  - Propofol

**2. Supportive care**
• IV fluids for hypotension
• Bicarbonate for severe acidosis if needed

**3. Fomepizole consideration**
• May block conversion to lactate [6]
• Limited evidence, but reasonable in severe toxicity
• Dose: 15 mg/kg load, then 10 mg/kg Q12H

**4. Hemodialysis**
• Effective for removing propylene glycol
• Consider if severe acidosis and clinical deterioration

**Prognosis:** Usually resolves within 24-48 hours after stopping the offending drug.`,citation:[6],next:"tox-alc-dispo",summary:"Stop the drip (switch to midazolam); supportive care; fomepizole reasonable; dialysis for severe cases"},{id:"tox-alc-empiric",type:"info",module:2,title:"Empiric Treatment — Unknown Toxic Alcohol",body:`**When you suspect toxic alcohol but can't identify which:**

**Start fomepizole empirically if [1][4]:**
• History of toxic alcohol ingestion
• Osmolar gap >10 mOsm/kg without explanation
• Anion gap metabolic acidosis without clear cause
• Altered mental status + metabolic derangement

**Simultaneous workup:**
• Send serum methanol and ethylene glycol levels (if available)
• Check lactate, ketones, glucose
• Urinalysis for calcium-oxalate crystals (envelope or needle shapes)
• Visual acuity testing if alert
• ABG/VBG with electrolytes

**Clinical differentiation:**
• Visual symptoms → METHANOL (treat as methanol)
• Renal failure + hypocalcemia + crystals → ETHYLENE GLYCOL
• Ketones + normal anion gap → ISOPROPANOL (stop fomepizole)

**The cost of fomepizole is high (~$1500/dose), but the cost of blindness or renal failure is higher.**`,citation:[1,4],calculatorLinks:[{id:"tox-alc-fomepizole",label:"Fomepizole Dosing"}],next:"tox-alc-workup",summary:"Start fomepizole empirically for osmolar gap >10 + acidosis — differentiate later based on clinical findings and levels",safetyLevel:"warning"},{id:"tox-alc-workup",type:"info",module:3,title:"Diagnostic Workup",body:`**Order these labs immediately:**

**Gap calculations:**
• **Osmolar gap** = Measured osmolality - Calculated osmolality
• Calculated = 2[Na] + glucose/18 + BUN/2.8 + EtOH/4.6
• Normal <10 mOsm/kg; >10 suggests exogenous osmoles [1][2]
• **Anion gap** = Na - (Cl + HCO3); normal 8-12

**Specific labs:**
• Serum methanol and ethylene glycol levels (if available)
• Serum ethanol level (co-ingestion common, also therapeutic)
• ABG or VBG
• BMP (check HCO3, creatinine, calcium)
• Lactate
• Serum ketones
• Serum osmolality (measured)
• Urinalysis (look for Ca-oxalate crystals)

**Clinical tests:**
• Visual acuity + fundoscopic exam (optic disc for methanol)
• ECG (QTc for hypocalcemia in EG)

**Important:** The **inverse relationship** between osmolar and anion gap helps with timing [1]:
• Early: ↑ osmolar gap, ↓ anion gap (parent compound)
• Late: ↓ osmolar gap, ↑ anion gap (metabolites)`,citation:[1,2],calculatorLinks:[{id:"tox-alc-osmolar",label:"Osmolar Gap"},{id:"anion-gap",label:"Anion Gap"}],next:"tox-alc-severe",summary:"Osmolar gap early (parent), anion gap late (metabolites) — get levels, VBG, BMP, lactate, ketones, UA for crystals"},{id:"tox-alc-severe",type:"question",module:3,title:"Severity Assessment",body:`**Assess severity to guide treatment intensity:**

**Severe toxicity (any of):**
• pH <7.3
• Anion gap >20
• Visual symptoms (methanol)
• Renal failure (ethylene glycol)
• Altered mental status
• Hemodynamic instability

**Moderate toxicity:**
• Osmolar gap >10 without significant acidosis
• Normal vision and renal function
• Alert mental status

**Treatment thresholds [AACT guidelines]:**
• Methanol ≥20 mg/dL — treat [1][3]
• Ethylene glycol ≥20-25 mg/dL — treat [1][2]

What is the patient's severity?`,citation:[1,2,3],calculatorLinks:[{id:"tox-alc-lethal",label:"Lethal Doses"}],options:[{label:"Severe — acidosis, vision/renal, AMS",description:"pH <7.3, end-organ damage, or unstable",next:"tox-alc-fomepizole",urgency:"critical"},{label:"Moderate — elevated osmolar gap, stable",description:"Osmolar gap >10 but no severe features",next:"tox-alc-fomepizole",urgency:"urgent"},{label:"Isopropanol confirmed",description:"Ketosis without acidosis",next:"tox-alc-isopropanol-tx"}],summary:"Severe = pH <7.3, visual symptoms, renal failure, AMS; treat methanol ≥20 mg/dL, EG ≥20-25 mg/dL",safetyLevel:"warning"},{id:"tox-alc-fomepizole",type:"info",module:4,title:"Fomepizole — First-Line Antidote",body:`**[Fomepizole (Antizol)](#/drug/fomepizole/toxic alcohol)** — competitive inhibitor of alcohol dehydrogenase [1][4]

**Mechanism:** 8000× higher affinity for ADH than ethanol → prevents conversion of methanol/EG to toxic metabolites.

**Indications:**
• Documented methanol or EG ingestion
• Osmolar gap >10 with metabolic acidosis
• Suspected toxic alcohol pending confirmation

**Standard Dosing:**
• **Loading dose:** 15 mg/kg IV over 30 minutes
• **Maintenance:** 10 mg/kg IV Q12H × 4 doses
• Then 15 mg/kg IV Q12H thereafter (auto-induction)

**Continue until:**
• Toxic alcohol level undetectable or <20 mg/dL AND
• Patient asymptomatic with normal pH [1][4]

**No dose adjustment** needed for renal or hepatic dysfunction.

**Side effects:** Headache, nausea, dizziness, transient LFT/WBC elevation — generally well tolerated.`,citation:[1,4],calculatorLinks:[{id:"tox-alc-fomepizole",label:"Fomepizole Calculator"}],treatment:{firstLine:{drug:"Fomepizole",dose:"15 mg/kg loading dose",route:"IV over 30 min",frequency:"10 mg/kg Q12H × 4 doses, then 15 mg/kg Q12H",duration:"Until toxic alcohol <20 mg/dL and pH normal",notes:"8000× affinity for ADH vs ethanol. No renal/hepatic adjustment."},monitoring:"Toxic alcohol levels Q12H until undetectable. pH/bicarbonate Q4-6H."},next:"tox-alc-fome-dialysis",summary:"Fomepizole 15 mg/kg load, 10 mg/kg Q12H × 4, then 15 mg/kg Q12H — blocks ADH with 8000× affinity vs ethanol",safetyLevel:"warning"},{id:"tox-alc-fome-dialysis",type:"info",module:4,title:"Fomepizole During Hemodialysis",body:`**Fomepizole is dialyzed** — dosing changes during HD [1][4]:

**During hemodialysis:**
• Give doses **Q4H** instead of Q12H (fomepizole induces its own metabolism)
• If last dose was >6 hours ago, give supplemental dose at HD start

**Alternative continuous infusion during HD:**
• 1-1.5 mg/kg/hr continuous IV infusion during dialysis
• European protocol, simpler than intermittent dosing

**After dialysis ends:**
• If <1 hour since last dose → next dose in 12 hours
• If 1-3 hours since last dose → next dose in 12 hours
• If >3 hours since last dose → give dose immediately

**Hemodialysis dramatically shortens half-lives:**
• Methanol: 71 hours → 2.5 hours with HD
• Ethylene glycol: 16 hours → 2.7 hours with HD

These agents are highly dialyzable — HD removes both parent compound AND toxic metabolites.`,citation:[1,4],calculatorLinks:[{id:"tox-alc-fomepizole",label:"Fomepizole Calculator"}],next:"tox-alc-ethanol",summary:"During HD: fomepizole Q4H (auto-induces metabolism) or 1-1.5 mg/kg/hr infusion; HD cuts methanol half-life 71h→2.5h"},{id:"tox-alc-ethanol",type:"info",module:4,title:"Ethanol — Alternative Antidote",body:`**IV or oral ethanol** — competitive substrate for alcohol dehydrogenase [1][4]

**Use when fomepizole unavailable or delayed.**

**Target serum ethanol:** 100-150 mg/dL [1]

**Dosing (IV preferred):**
• **Loading:** 0.8 g/kg ethanol (dilute 10% ethanol in D5W)
• **Maintenance:** 66-130 mg/kg/hr (higher in chronic drinkers)
• Titrate to ethanol level 100-150 mg/dL

**Oral dosing (emergency backup):**
• 80-proof liquor (40% ethanol)
• Loading: ~2 mL/kg orally (3-4 standard drinks for 70 kg adult)
• Maintain with ~0.3 mL/kg/hr

**Problems with ethanol:**
• Difficult to titrate — levels vary widely
• CNS depression, hypoglycemia
• Aspiration risk if altered
• Higher medication error rate (19% vs 7% with fomepizole)
• Higher adverse events (57% vs 12% with fomepizole) [4]

**If patient is already drunk:** Target that level — it's already providing ADH inhibition.`,citation:[1,4],treatment:{firstLine:{drug:"Ethanol",dose:"0.8 g/kg loading",route:"IV (10% ethanol in D5W) or PO (80-proof liquor)",frequency:"66-130 mg/kg/hr infusion",duration:"Target ethanol 100-150 mg/dL",notes:"Alternative when fomepizole unavailable. Difficult to titrate. Higher error/adverse event rate."},monitoring:"Ethanol level Q1H initially, then Q2-4H once stable. Glucose Q2H."},next:"tox-alc-dialysis",summary:"Ethanol alternative if fomepizole unavailable — 0.8 g/kg load, target 100-150 mg/dL; harder to manage, more adverse events",safetyLevel:"warning"},{id:"tox-alc-dialysis",type:"question",module:5,title:"Hemodialysis Indications",body:`**EXTRIP guidelines for hemodialysis [1][4]:**

**METHANOL — Dialysis recommended if:**
• Methanol >70 mg/dL (or >50 mg/dL with severe acidosis)
• Vision changes
• Coma or seizures
• Renal dysfunction
• Severe metabolic acidosis despite treatment

**ETHYLENE GLYCOL — use the newest EXTRIP criteria:**
• **Recommend ECTR if glycolate >12 mmol/L or anion gap >27 mmol/L** when there is credible EG exposure
• **Suggest ECTR if glycolate is 8-12 mmol/L or anion gap is 23-27 mmol/L**
• **Recommend ECTR for coma, seizures, or KDIGO stage 2-3 AKI**, regardless of the parent EG level
• EG >310 mg/dL remains a valid concentration trigger when fomepizole is being used, but do not wait for an EG level when glycolate, anion gap, or severe clinical features meet criteria

**ISOPROPANOL:**
• Generally NOT indicated (acetone not toxic)
• Consider only if: persistent hypotension, serum level >500 mg/dL

**Dialysis modality:**
• Intermittent HD preferred (more efficient)
• CRRT acceptable if hemodynamically unstable
• Use high-flux, large surface area dialyzer

Does the patient meet dialysis criteria?`,citation:[1,4,7],calculatorLinks:[{id:"tox-alc-dialysis-criteria",label:"Dialysis Criteria"}],options:[{label:"Yes — meets dialysis criteria",description:"Consult nephrology urgently",next:"tox-alc-dialysis-info",urgency:"critical"},{label:"No — fomepizole alone may suffice",description:"Continue fomepizole, close monitoring",next:"tox-alc-cofactors"},{label:"Borderline — unsure",description:"Consult toxicology and/or nephrology",next:"tox-alc-dialysis-info",urgency:"urgent"}],summary:"HD for methanol >50-70 mg/dL or vision/coma; EG: glycolate/anion-gap or severe-feature criteria plus EG level; isopropanol rarely needs HD",safetyLevel:"warning"},{id:"tox-alc-dialysis-info",type:"info",module:5,title:"Hemodialysis Protocol",body:`**Dialysis setup:**
• High-flux dialyzer with surface area >2.1 m²
• Blood flow 300-400 mL/min
• Dialysate flow 500-800 mL/min
• Bicarbonate dialysate for acidosis

**Duration:**
• Continue until toxic alcohol level undetectable
• Minimum 4-6 hours typically needed
• Methanol especially requires prolonged HD (formate removal)

**Monitoring during HD:**
• Toxic alcohol level Q2-4H during dialysis
• pH/bicarbonate Q2-4H
• Adjust fomepizole dosing (see previous node)

**Endpoints:**
• Toxic alcohol undetectable or <10 mg/dL
• pH normalized
• Symptoms resolving

**Post-dialysis rebound:**
• May see level increase 4-6 hours after HD (redistribution)
• Check level 2-4 hours post-HD
• May need additional HD session`,citation:[1,4],next:"tox-alc-cofactors",summary:"High-flux HD 4-6+ hours until level undetectable; watch for post-HD rebound; check level 2-4h after completion"},{id:"tox-alc-cofactors",type:"info",module:6,title:"Cofactor Therapy",body:`**Cofactors enhance metabolism of toxic metabolites:**

**METHANOL:**
• **Folic acid** 50 mg IV Q4-6H (max 50 mg/dose)
• OR **Folinic acid (leucovorin)** 50-100 mg IV Q4H (preferred over folic acid when available; EMCrit IBCC 2025)
• **Mechanism:** Enhances formate → CO₂ + H₂O conversion via tetrahydrofolate pathway [1][3]
• Continue until methanol <20 mg/dL

**ETHYLENE GLYCOL:**
• **[Thiamine](#/drug/thiamine/eg)** 100 mg IV Q6H
• **[Pyridoxine (B6)](#/drug/pyridoxine/eg)** 100 mg IV Q6H
• **Mechanism:** Shunt glyoxylic acid away from oxalic acid toward glycine and alpha-hydroxy-beta-ketoadipate [1][2]
• Reduces nephrotoxicity from calcium-oxalate precipitation

**ALCOHOLIC PATIENTS (risk of Wernicke):**
• High-dose thiamine: 200-500 mg IV Q8H × 72+ hours
• Give before or with glucose (risk of precipitating Wernicke); never delay dextrose for hypoglycemia`,citation:[1,2,3],treatment:{firstLine:{drug:"Folic Acid (methanol)",dose:"50 mg",route:"IV",frequency:"Q4-6H",duration:"Until methanol <20 mg/dL",notes:"Enhances formate metabolism. Use for methanol specifically."},alternative:{drug:"Thiamine + Pyridoxine (EG)",dose:"100 mg each",route:"IV",frequency:"Q6H",duration:"Until EG cleared",notes:"Shunts glyoxylic acid away from oxalate formation."},monitoring:"Toxic alcohol levels. Renal function for EG."},next:"tox-alc-bicarb",summary:"Methanol: folic acid 50mg IV Q4-6H; EG: thiamine 100mg + pyridoxine 100mg IV Q6H; alcoholics: high-dose thiamine 200-500mg Q8H"},{id:"tox-alc-bicarb",type:"info",module:6,title:"Sodium Bicarbonate Therapy",body:`**Sodium bicarbonate** for severe metabolic acidosis [1]:

**Indications:**
• pH <7.3 (especially <7.1)
• Severe symptomatic acidosis
• Bridging therapy while awaiting dialysis

**Rationale:**
• **Formic acid** (methanol metabolite) is more toxic in acidic environment
• Alkalinization increases proportion of ionized formate (less CNS penetration)
• May be neuroprotective in methanol toxicity [1][3]

**Dosing:**
• 1-2 mEq/kg IV bolus for pH <7.1
• Infusion: 150 mEq NaHCO₃ in 1L D5W at maintenance rate
• Target pH >7.3 (some suggest >7.45 for methanol)

**Monitoring:**
• ABG/VBG Q2-4H
• Serum sodium (avoid >155)
• Serum potassium (bicarbonate shifts K+ intracellularly)

**Caution:** Bicarbonate alone does not treat the underlying toxicity — it's supportive.`,citation:[1,3],next:"tox-alc-monitoring",summary:"Bicarbonate for pH <7.3; target pH >7.3-7.45; alkalinization reduces formic acid CNS penetration in methanol"},{id:"tox-alc-monitoring",type:"info",module:7,title:"Ongoing Monitoring",body:`**Monitoring during treatment:**

**Labs:**
• Toxic alcohol levels Q4-6H (Q2H during dialysis)
• ABG/VBG Q4-6H (Q2H if severely acidotic)
• BMP Q4-6H (creatinine for EG, bicarbonate)
• Ionized calcium Q6H (if EG)
• Osmolality Q6H (track osmolar gap closure)

**Clinical monitoring:**
• Visual acuity Q4-6H if methanol
• Fundoscopic exam Q12H if methanol
• Urine output (AKI marker in EG)
• Mental status
• Hemodynamics

**Treatment endpoints:**
• Toxic alcohol level undetectable or <20 mg/dL
• Normal pH (>7.35)
• No end-organ symptoms
• Closing osmolar and anion gaps

**When to stop fomepizole:**
• Above criteria met AND
• Patient asymptomatic for 12-24 hours`,citation:[1,4],next:"tox-alc-response",summary:"Levels Q4-6H, VBG Q4-6H, visual acuity Q4-6H for methanol; endpoints: level <20, pH normal, no symptoms"},{id:"tox-alc-response",type:"question",module:7,title:"Treatment Response",body:`**Assess response to treatment:**

**Good response:**
• pH improving or normalized
• Toxic alcohol level decreasing
• No new or worsening symptoms
• Osmolar gap closing

**Poor response / Complications:**
• Persistent or worsening acidosis
• New vision changes (methanol)
• Developing renal failure (EG)
• Hemodynamic instability

How is the patient responding?`,citation:[1,4],options:[{label:"Good response — improving",description:"Continue current therapy",next:"tox-alc-dispo"},{label:"Poor response — worsening",description:"Escalate therapy or consult toxicology",next:"tox-alc-escalate",urgency:"critical"},{label:"Methanol — new vision changes",description:"Urgent ophthalmology + maximize therapy",next:"tox-alc-vision",urgency:"critical"}],summary:"Good response: pH improving, levels decreasing; poor response: persistent acidosis, new vision/renal symptoms"},{id:"tox-alc-vision",type:"info",module:7,title:"Vision Changes — Emergent Ophthalmology",body:`**New or worsening vision changes indicate active formate toxicity to retina/optic nerve**

**Immediate actions:**
1. **Urgent ophthalmology consult** — document visual acuity, fundoscopic exam
2. **Maximize dialysis** — if not already on HD, start immediately
3. **Confirm fomepizole dosing** adequate (Q4H during HD)
4. **Push pH >7.45** with bicarbonate — reduces formate toxicity
5. **Maximize folic acid** — ensure receiving 50 mg Q4-6H

**Findings on fundoscopy:**
• **Early:** Optic disc hyperemia, blurred disc margins
• **Late:** Optic disc pallor, atrophy (irreversible)

**Prognosis:**
• Visual recovery possible if treatment initiated before irreversible damage
• Poor prognostic signs: pH <7.0, GCS <8, formate level >2.3 mmol/L [3]

**Document baseline and serial visual acuity** — medicolegal importance.`,citation:[3],next:"tox-alc-dispo",summary:"Vision changes = active retinal toxicity; urgent ophthalmology, maximize HD, push pH >7.45, max folic acid",safetyLevel:"critical"},{id:"tox-alc-escalate",type:"info",module:7,title:"Escalation for Poor Response",body:`**If patient not responding to standard therapy:**

**Check the basics:**
• Is fomepizole dosing adequate? (Q12H normally, Q4H during HD)
• Is dialysis effective? (check clearance, blood flow)
• Any co-ingestions? (check ethanol, aspirin, acetaminophen)

**Escalation options:**
1. **Continuous renal replacement therapy (CRRT)** if hemodynamically unstable
2. **Prolonged dialysis** — some patients need 12+ hours
3. **ICU admission** if not already
4. **Toxicology consultation** if not already involved

**Consult toxicology (Poison Control: 1-800-222-1222):**
• Regional poison center available 24/7
• Can guide complex cases
• May have access to drug levels not available locally

**Poor prognostic factors:**
• Presentation >24h after ingestion
• pH <7.0 on arrival
• Coma or seizures
• Very high formate level (methanol)`,citation:[1,4],next:"tox-alc-dispo",summary:"Check fomepizole dosing and dialysis adequacy; consider CRRT if unstable; call Poison Control 1-800-222-1222",safetyLevel:"warning"},{id:"tox-alc-dispo",type:"question",module:8,title:"Disposition",body:`**Psychiatric evaluation is MANDATORY** for all intentional ingestions after medical clearance.

**Key considerations:**
• **Methanol and EG:** Always admit — even asymptomatic patients can deteriorate (biphasic toxicity)
• **Isopropanol:** May observe and discharge if asymptomatic 6+ hours, mild ingestion
• **Propylene glycol:** ICU admission typically (iatrogenic, already critical)

What is the patient's disposition?`,citation:[1],options:[{label:"ICU admission",description:"Any dialysis, acidosis, end-organ damage, or instability",next:"tox-alc-icu",urgency:"critical"},{label:"Monitored bed",description:"Stable but requires ongoing observation/fomepizole",next:"tox-alc-monitored"},{label:"Discharge candidate",description:"Isopropanol only, asymptomatic 6+ hours",next:"tox-alc-discharge"}],summary:"Always admit methanol/EG (biphasic); isopropanol may observe 6h; psych eval mandatory for intentional",safetyLevel:"warning"},{id:"tox-alc-icu",type:"result",module:8,title:"ICU Admission",body:`**ICU admission criteria:**
• Any hemodialysis requirement
• Severe metabolic acidosis (pH <7.25)
• Altered mental status
• Hemodynamic instability
• Visual symptoms (methanol)
• Renal failure (ethylene glycol)
• On fomepizole infusion

**ICU monitoring:**
• Continuous telemetry
• Arterial line if hemodynamically unstable
• Serial toxic alcohol levels Q4-6H
• ABG/VBG Q4-6H until normalized
• Visual acuity checks Q4-6H (methanol)
• Strict I/Os

**Continue until:**
• Toxic alcohol undetectable
• pH normalized >24 hours
• No residual end-organ dysfunction
• Psych cleared (if intentional)

**Poison Control:** 1-800-222-1222`,recommendation:"ICU admission with continuous monitoring. Continue fomepizole ± dialysis until toxic alcohol undetectable and pH normal.",confidence:"definitive",citation:[1]},{id:"tox-alc-monitored",type:"result",module:8,title:"Monitored Bed — Observation",body:`**Monitored bed criteria:**
• Stable hemodynamics
• Mild/moderate acidosis (pH >7.25)
• On fomepizole but no dialysis needed
• Improving trend

**Monitoring protocol:**
• Continuous telemetry
• Vitals Q2H
• Toxic alcohol levels Q6H
• ABG/VBG Q6H
• Visual acuity Q6H (if methanol)
• BMP Q12H

**Escalate to ICU if:**
• Worsening acidosis
• New visual symptoms
• Developing renal failure
• Hemodynamic instability

**Duration:**
• Minimum 24-48 hours
• Until toxic alcohol undetectable and clinically stable

**Poison Control:** 1-800-222-1222`,recommendation:"Monitored bed with telemetry. Serial labs. Escalate to ICU if any deterioration.",confidence:"recommended",citation:[1]},{id:"tox-alc-discharge",type:"result",module:8,title:"Discharge Criteria (Isopropanol Only)",body:`**Safe for discharge ONLY if ALL criteria met:**

**Applies to ISOPROPANOL only** — never discharge methanol or EG [1][5]

• Confirmed isopropanol (not methanol/EG)
• Asymptomatic for ≥6 hours
• Normal vital signs
• Normal mental status (back to baseline)
• Normal anion gap (ketosis ok, acidosis not)
• Tolerating PO
• Safe social situation
• Psychiatric clearance (if intentional ingestion)

**Before discharge:**
• Document lethal means counseling
• Counsel on securing household chemicals
• Ensure psychiatric follow-up arranged (intentional)
• Return precautions for altered mental status, respiratory difficulty

**NEVER discharge methanol or ethylene glycol from ED** — biphasic toxicity means they can look fine then deteriorate.

**Poison Control:** 1-800-222-1222`,recommendation:"Discharge with psychiatric clearance after 6+ hours asymptomatic observation. Isopropanol ONLY — never discharge methanol/EG.",confidence:"consider",citation:[1,5]}],b=a.length,c=["Recognition & Initial Assessment","Identification — Which Toxic Alcohol?","Diagnostic Workup","Antidote Therapy","Hemodialysis","Cofactor Therapy","Monitoring & Response","Disposition"],d=[{text:"Calculate osmolar gap: Measured - (2[Na] + glucose/18 + BUN/2.8 + EtOH/4.6); >10 suggests toxic alcohol",nodeId:"tox-alc-workup"},{text:"Fomepizole 15 mg/kg IV load for methanol or EG — blocks alcohol dehydrogenase",nodeId:"tox-alc-fomepizole"},{text:"Fomepizole Q4H during hemodialysis (auto-induces metabolism)",nodeId:"tox-alc-fome-dialysis"},{text:"Dialysis for methanol >50-70 mg/dL, vision changes, or severe acidosis",nodeId:"tox-alc-dialysis"},{text:"EG dialysis: glycolate >12 or anion gap >27 (recommend); 8-12 or 23-27 (suggest); coma, seizures, or stage 2-3 AKI (recommend)",nodeId:"tox-alc-dialysis"},{text:"Folic acid 50 mg IV Q4-6H for methanol (enhances formate metabolism)",nodeId:"tox-alc-cofactors"},{text:"Thiamine 100 mg + Pyridoxine 100 mg IV Q6H for ethylene glycol (reduces oxalate)",nodeId:"tox-alc-cofactors"},{text:"Isopropanol: supportive care only — fomepizole NOT indicated (acetone not toxic)",nodeId:"tox-alc-isopropanol-tx"},{text:"Bicarbonate for pH <7.3; push pH >7.45 for methanol (reduces formate toxicity)",nodeId:"tox-alc-bicarb"},{text:"Visual symptoms = active formate toxicity — urgent ophthalmology + maximize dialysis",nodeId:"tox-alc-vision"},{text:"NEVER discharge methanol or EG — biphasic toxicity, can deteriorate after looking well",nodeId:"tox-alc-discharge"}],e=[{num:1,text:"Kraut JA, Kurtz I. Toxic alcohol ingestions: clinical features, diagnosis, and management. Clin J Am Soc Nephrol. 2008;3(1):208-225."},{num:2,text:"Barceloux DG, Krenzelok EP, Olson K, Watson W. American Academy of Clinical Toxicology practice guidelines on the treatment of ethylene glycol poisoning. J Toxicol Clin Toxicol. 1999;37(5):537-560."},{num:3,text:"Barceloux DG, Bond GR, Krenzelok EP, et al. American Academy of Clinical Toxicology practice guidelines on the treatment of methanol poisoning. J Toxicol Clin Toxicol. 2002;40(4):415-446."},{num:4,text:"Brent J, McMartin K, Phillips S, et al. Fomepizole for the treatment of ethylene glycol poisoning. N Engl J Med. 1999;340(11):832-838."},{num:5,text:"Slaughter RJ, Mason RW, Beasley DM, et al. Isopropanol poisoning. Clin Toxicol. 2014;52(5):470-478."},{num:6,text:"Zar T, Graeber C, Perazella MA. Recognition, treatment, and prevention of propylene glycol toxicity. Semin Dial. 2007;20(3):217-219."},{num:7,text:"Ghannoum M et al. Extracorporeal treatment for ethylene glycol poisoning: systematic review and recommendations from the EXTRIP workgroup. Crit Care. 2023;27:56. doi:10.1186/s13054-022-04227-2."}];export{b as TOXIC_ALCOHOLS_NODE_COUNT,a as TOXIC_ALCOHOLS_NODES,c as TOXIC_ALCOHOLS_MODULE_LABELS,d as TOXIC_ALCOHOLS_CRITICAL_ACTIONS,e as TOXIC_ALCOHOLS_CITATIONS};
