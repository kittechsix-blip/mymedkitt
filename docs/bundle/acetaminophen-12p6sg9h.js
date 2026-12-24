import"./shared-qab3xfew.js";var a=[{id:"apap-start",type:"question",module:1,title:"Acetaminophen Overdose — Initial Assessment",body:`[APAP Overdose Steps Summary](#/info/apap-summary)

Acetaminophen is the **most common cause of acute liver failure** in the US and UK. Found in >600 OTC and prescription products (Tylenol, Percocet, Vicodin, NyQuil, Excedrin, Fioricet). [1][3]

**Therapeutic dose:** 10-15 mg/kg per dose (max 4g/day; 2g/day in chronic alcoholics)
**Toxic dose:** >150 mg/kg (single ingestion) or >7.5g total in adults [1]

**Mechanism:** Normal metabolism: 90% glucuronidation/sulfation → nontoxic. ~5% oxidized by CYP2E1 → **NAPQI** (toxic metabolite) → detoxified by glutathione. In overdose: conjugation saturated → excess NAPQI → glutathione depletion → **hepatocellular necrosis**. [1][3]

**N-acetylcysteine (NAC)** is a glutathione precursor — nearly **100% effective** when given within 8 hours of ingestion. [2]

Determine the ingestion pattern:`,images:[{src:"images/acetaminophen/napqi-metabolism.jpg",alt:"Diagram showing acetaminophen hepatic metabolism pathways: glucuronidation and sulfation producing nontoxic conjugates, and CYP2E1-mediated oxidation producing toxic NAPQI with glutathione neutralization",caption:"APAP hepatotoxicity — NAPQI accumulates when overdose saturates conjugation and depletes glutathione. Risk factors: fasting, chronic alcohol use, CYP inducers (rifampin, carbamazepine). NAC replenishes glutathione and provides alternate sulfation. Samir, Wikimedia Commons, CC BY-SA 3.0.",sourceUrl:"https://commons.wikimedia.org/wiki/File:Acetaminophen_metabolism.jpg",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}],citation:[1,2,3],calculatorLinks:[{id:"rumack-matthew",label:"Rumack-Matthew Nomogram"},{id:"nac-dosing",label:"NAC IV Dosing"},{id:"kings-college",label:"King's College Criteria"},{id:"alt-apap-product",label:"(ALT)(APAP) Product"}],options:[{label:"Acute Single Ingestion",description:"Known or suspected single ingestion within 24 hours",next:"apap-acute-hx"},{label:"Repeated Supratherapeutic",description:"Multiple ingestions spanning >24 hours (including chronic use)",next:"apap-chronic-hx"},{label:"Unknown / Unreliable History",description:"Conflicting statements, unknown timing, or insufficient detail",next:"apap-unknown"}],summary:"NAC is most protective when started within 8h (hepatotoxicity 6.1% if started within 10h vs 26.4% at 10-24h); determine ingestion pattern to guide risk stratification",safetyLevel:"critical"},{id:"apap-acute-hx",type:"info",module:1,title:"Acute Ingestion — History & Risk Factors",body:`**Gather critical history elements:**

• **Dose** — Potentially toxic: >150 mg/kg or >7.5g total (>10g per IBCC). How many pills? What strength?
• **Timing** — When did the ingestion occur? Single ingestion within <24h?
• **Formulation** — Immediate-release or extended-release?
• **Coingestants** — Opioids/anticholinergics delay absorption → delayed peak APAP level
• **Intent** — Intentional vs unintentional (affects disposition — psych eval required for intentional) [6]

[Risk Factors for Enhanced Toxicity](#/info/apap-risk-factors)

**Risk factors for enhanced toxicity (lower threshold for treatment):**
• **CYP2E1 inducers:** Isoniazid, rifampin, phenobarbital, carbamazepine, phenytoin, chronic alcohol
• **Glutathione depletion:** Chronic alcohol, malnutrition/fasting, chronic APAP use, chronic liver disease
• **Decreased glucuronidation:** Gilbert disease, zidovudine, TMP-SMX [4][12]

**Is the history reliable?** History is unreliable if: insufficient detail for dose/time, conflicting statements, or symptoms/labs inconsistent with stated history. When in doubt, treat as unreliable. [6]`,citation:[4,6,12],next:"apap-acute-strat",summary:"Gather dose, timing, formulation, coingestants — CYP2E1 inducers and fasting lower toxicity threshold",skippable:!0},{id:"apap-chronic-hx",type:"info",module:1,title:"Repeated Supratherapeutic Ingestion",body:`[Chronic/Repeated Supratherapeutic Ingestion](#/info/apap-chronic-ingestion)

Repeated supratherapeutic ingestion = **multiple ingestions spanning >24 hours** (including acute-on-chronic use). More common than acute OD in clinical practice. [6][17]

**The Rumack-Matthew nomogram does NOT apply** — there is no single "time of ingestion" to plot.

Presents with hepatotoxicity **without** early Stage 1 symptoms (nausea/vomiting). Patients may present directly with RUQ pain and elevated transaminases.

**"Alcohol-Tylenol Syndrome":** Chronic alcohol use + chronic acetaminophen = hepatotoxicity at doses generally considered safe (<4g/day). Double mechanism: CYP2E1 induction + glutathione depletion. [17]

**Inadvertent overdose** is especially dangerous — subacute glutathione depletion may not trigger alarm until significant hepatic injury has occurred.`,citation:[6,17],next:"apap-chronic-eval",summary:"Nomogram does NOT apply to repeated ingestion — presents with hepatotoxicity without early symptoms",safetyLevel:"warning"},{id:"apap-unknown",type:"info",module:1,title:"Unknown Ingestion Pattern",body:`**Unreliable history — cannot apply nomogram.**

Criteria for unreliable history: [6]
• Insufficient detail to establish dose and time
• Conflicting statements
• Symptoms, signs, or lab values inconsistent with stated history

**Immediate actions:**
• Draw APAP level + AST/ALT + INR + BMP + lactate NOW
• Salicylate level (coingestion screening)
• If APAP detectable OR ALT elevated → **start NAC empirically**
• If massive ingestion suspected (AMS, early lactic acidosis) → treat as high-risk

**When in doubt → give NAC.** Minimal side effects, potentially life-saving. [2]`,citation:[2,6],next:"apap-empiric-nac",summary:"Unreliable history — draw APAP + ALT now, start NAC empirically if either abnormal",safetyLevel:"warning"},{id:"apap-acute-strat",type:"question",module:2,title:"Acute Ingestion — APAP Level & Timing",body:`**Draw serum APAP level at 4 hours post-ingestion** (or immediately if >4 hours since ingestion). Plot on the Rumack-Matthew nomogram. [4][6][18]

[Rumack-Matthew Nomogram Guide](#/info/apap-nomogram)

**Treatment line:** 150 mcg/mL at 4h (US uses this line; original Rumack line was 200) [4][18]
**High-risk line:** 300 mcg/mL at 4h (indicates massive overdose)

If level drawn <4h: An undetectable concentration after >2h typically excludes significant ingestion, but repeat at ≥4h to confirm. [6]

**Labs to order:** APAP level, AST/ALT, INR/PT, BMP (Cr, glucose, bicarb), lipase, bilirubin, CBC, salicylate level, lactate, VBG/ABG. [1]`,citation:[1,4,6,18],calculatorLinks:[{id:"rumack-matthew",label:"Rumack-Matthew Nomogram"}],options:[{label:"Below Treatment Line (150)",description:"APAP level below 150 mcg/mL at 4h (or below line at later time)",next:"apap-below-line"},{label:"Above Treatment Line (150-300)",description:"Between treatment and high-risk lines — start NAC",next:"apap-above-line",urgency:"urgent"},{label:"Above High-Risk Line (>300)",description:">300 mcg/mL at 4h — massive overdose protocol",next:"apap-high-risk",urgency:"critical"},{label:"Extended-Release or Coingestant",description:"ER formulation or opioid/anticholinergic coingestant",next:"apap-er-coingest"}],summary:"Draw APAP level at 4h post-ingestion — plot on Rumack-Matthew nomogram at 150 line"},{id:"apap-er-coingest",type:"question",module:2,title:"Extended-Release / Coingestant Considerations",body:`**Extended-release tablets or opioid/anticholinergic coingestants** may delay peak APAP absorption, making a single level unreliable. [6][13]

**If APAP level at 4-12h is above the treatment line** → treatment is indicated regardless.

**If APAP level at 4-24h is <10 mcg/mL** → no further levels needed, no treatment.

**If APAP level at 4-12h is below treatment line but >10 mcg/mL** → redraw in 4-6 hours. If second level is above the line at its corresponding time point → treat. [6]

⚠️ Modified-release tablets (available outside the US) are more problematic and unpredictable — consult local toxicologists.`,citation:[6,13],options:[{label:"Level Above Treatment Line",description:"Start NAC — treatment indicated",next:"apap-above-line",urgency:"urgent"},{label:"Level <10 mcg/mL",description:"No further levels or treatment needed",next:"apap-observe"},{label:"Below Line but >10 mcg/mL",description:"Redraw in 4-6 hours — delayed absorption possible",next:"apap-below-line"}],summary:"ER or coingestant delays peak — redraw in 4-6h if below line but >10 mcg/mL"},{id:"apap-chronic-eval",type:"question",module:2,title:"Chronic Ingestion — Lab Evaluation",body:`**Rumack-Matthew nomogram does NOT apply to repeated supratherapeutic ingestion.** [6]

Order: APAP level, AST/ALT, INR, BMP, lactate.

Use the **(ALT)(APAP) product** to assess hepatotoxicity risk: [17]
• **>10,000 mcg/mL × IU/L** = strongly associated with hepatotoxicity
• **<1,500 mcg/mL × IU/L** = hepatotoxicity very unlikely

Treat if **any** of the following:
• ALT elevated above normal
• APAP level detectable
• (ALT)(APAP) product >10,000
• Clinical concern despite labs (risk factors present)`,citation:[6,17],calculatorLinks:[{id:"alt-apap-product",label:"(ALT)(APAP) Product"}],options:[{label:"ALT Elevated or APAP Detectable",description:"Start NAC — hepatotoxicity risk",next:"apap-chronic-treat",urgency:"urgent"},{label:"Normal Labs, Low (ALT)(APAP) Product",description:"ALT normal, APAP undetectable, product <1,500",next:"apap-chronic-discharge"}],summary:"Nomogram does NOT apply — use (ALT)(APAP) product; treat if ALT elevated or APAP detectable"},{id:"apap-chronic-treat",type:"info",module:2,title:"Chronic Ingestion — Start NAC",body:`**Initiate IV NAC** — chronic/repeated supratherapeutic ingestion with evidence of hepatotoxicity or ongoing APAP exposure.

Use standard 3-bag IV protocol. Consult toxicology/poison control — these cases are complex. [6]

Serial labs q6h: APAP level, AST/ALT, INR, BMP. Recalculate (ALT)(APAP) product with each set to track trajectory.

Stopping criteria are the same as for acute ingestion: APAP <10 mcg/mL + INR <2 + AST/ALT improving + clinically well.`,citation:[6],next:"apap-nac-iv",summary:"Start IV NAC for chronic ingestion with hepatotoxicity — same stopping criteria as acute"},{id:"apap-chronic-discharge",type:"result",module:2,title:"Chronic Ingestion — Low Risk",body:`**Low risk of hepatotoxicity.**

ALT is normal, APAP is undetectable, and (ALT)(APAP) product <1,500. The <1,500 mcg/mL × IU/L cut-point derives from the paracetamol-aminotransferase product literature, not from the Rumack-Matthew nomogram. [6][17]

• Counsel on safe acetaminophen use: max 4g/day (2g/day with chronic alcohol use)
• Avoid combining multiple APAP-containing products
• If risk factors present (chronic alcohol, malnutrition), consider lower observation threshold
• **Poison Control: 1-800-222-1222**

Consult toxicology if any clinical uncertainty.`,recommendation:"Low-risk chronic ingestion — consider discharge after counseling on safe APAP use",confidence:"recommended",citation:[6,17],summary:"Low-risk chronic ingestion — normal ALT, undetectable APAP, (ALT)(APAP) <1500"},{id:"apap-below-line",type:"question",module:2,title:"Below Treatment Line",body:`APAP level is **below the treatment line** on the Rumack-Matthew nomogram. Low risk of hepatotoxicity **if this is a reliable acute single ingestion**. [4][6][18]

**However, consider:**
• Extended-release or coingestant → serial levels needed (see above)
• Risk factors (CYP2E1 inducers, alcoholism, malnutrition) → lower threshold to treat
• Any doubt about history reliability → empiric NAC

If <4 hours since ingestion, GI decontamination with activated charcoal may still be beneficial.

**If any doubt → give NAC.** It is extremely safe. [2]`,citation:[2,4,6,18],options:[{label:"Confident in Low Risk",description:"Reliable history, no risk factors, no coingestants",next:"apap-observe"},{label:"Within 4 Hours — Give Charcoal",description:"Ingestion <4h ago, patient alert with protected airway",next:"apap-gi-decon"}],summary:"Below treatment line — low risk if reliable history; if any doubt, give NAC anyway"},{id:"apap-gi-decon",type:"info",module:3,title:"GI Decontamination — Activated Charcoal",body:`[Activated Charcoal](#/drug/activated-charcoal/acetaminophen toxicity) **1 g/kg PO (max 50g)**

**Timing:** Within **4 hours** of ingestion (2023 US/Canada consensus extends traditional 1-2h window). [6]

**Massive ingestion (>30g):** Consider activated charcoal even **>4 hours** post-ingestion — greatest benefit in massive poisoning where standard NAC may be inadequate. [9]

**Extended-release formulations:** May benefit beyond 4h if evidence of ongoing absorption (rising APAP levels). [6]

**Contraindications:**
• Unprotected airway or altered mental status (aspiration risk)
• Caustic coingestant
• GI perforation or obstruction

⚠️ **Do NOT delay NAC** for charcoal administration. Give charcoal and start NAC concurrently if indicated. [6]

**Evidence note:** A Cochrane review of paracetamol-overdose interventions found activated charcoal reduces absorption but is supported by limited-quality trial evidence; the 4-hour window reflects consensus rather than randomised outcome data. [21]`,citation:[6,9,21],treatment:{firstLine:{drug:"Activated Charcoal",dose:"1 g/kg (max 50g)",route:"PO",frequency:"Once",duration:"Single dose",notes:"Within 4 hours of ingestion. Consider beyond 4h for massive ingestion (>30g). Requires protected airway."},monitoring:"Monitor for vomiting and aspiration. Do NOT delay NAC for charcoal administration."},next:"apap-nac-choice",summary:"Activated charcoal 1 g/kg within 4h — do NOT delay NAC for charcoal; give concurrently"},{id:"apap-nac-choice",type:"question",module:3,title:"NAC — Route Selection",body:`**N-Acetylcysteine (NAC)** is the definitive antidote. [2][3]

[NAC Protocol Comparison](#/info/apap-nac-comparison)

**Indications for NAC:**
• APAP level above treatment line on nomogram
• Time of ingestion unknown and APAP level detectable
• Elevated transaminases with history of APAP ingestion
• Ingestion >150 mg/kg and level won't be available within 8 hours
• **Any doubt → give NAC** (minimal side effects, potentially life-saving) [6]

**Pregnancy is NOT a contraindication** — NAC is safe and beneficial. Delayed treatment increases risk of miscarriage/fetal death. IV preferred in pregnancy. [6][24]

Select route:`,citation:[2,3,6,24],calculatorLinks:[{id:"nac-dosing",label:"NAC IV Dosing Calculator"}],options:[{label:"IV NAC — 21-Hour Protocol (Preferred)",description:"100% bioavailability, faster, avoids emesis",next:"apap-nac-iv"},{label:"Oral NAC — 72-Hour Protocol",description:"No IV access or patient preference",next:"apap-nac-oral"},{label:"Two-Bag Modified Prescott",description:"Lower anaphylactoid rate, used in Australia/NZ",next:"apap-nac-twobag"}],summary:"NAC is the definitive antidote — IV preferred (21h); pregnancy is NOT a contraindication"},{id:"apap-nac-iv",type:"info",module:3,title:"IV NAC — 21-Hour Protocol (Preferred)",body:`[N-Acetylcysteine](#/drug/n-acetylcysteine/acetaminophen iv)

**Standard 3-Bag IV Protocol:**

**Bag 1 (Loading):** 150 mg/kg IV in 200 mL D5W over **60 minutes**
**Bag 2:** 50 mg/kg IV in 500 mL D5W over **4 hours** (12.5 mg/kg/hr)
**Bag 3:** 100 mg/kg IV in 1000 mL D5W over **16 hours** (6.25 mg/kg/hr)

**Total: 300 mg/kg over 21 hours** [3][6][19]

**Cap dose at 100 kg** for morbid obesity. [6]

**Anaphylactoid reactions** (flushing, urticaria, bronchospasm) most common during Bag 1. These are histamine-mediated (NOT IgE allergy). Slow or pause infusion; treat with antihistamines. **Do NOT permanently stop NAC.** [11][20]

Extending treatment beyond 21 hours by repeating Bag 3 when stopping criteria are not met is an explicit position of the American College of Medical Toxicology. [25]

NAC itself may cause mild INR prolongation — do not confuse with hepatic synthetic failure.`,citation:[3,6,11,19,20,25],treatment:{firstLine:{drug:"N-Acetylcysteine (NAC)",dose:"Bag 1: 150 mg/kg in 200 mL D5W; Bag 2: 50 mg/kg in 500 mL D5W; Bag 3: 100 mg/kg in 1000 mL D5W",route:"IV",frequency:"Bag 1 over 60 min, Bag 2 over 4h, Bag 3 over 16h",duration:"21 hours total (300 mg/kg)",notes:"Cap dose at 100 kg for morbid obesity. Continue Bag 3 indefinitely if stopping criteria not met."},monitoring:"APAP level q4-6h, AST/ALT, INR, BMP. Watch for anaphylactoid reactions during Bag 1. Stop criteria: APAP <10, INR <2, ALT improving, clinically well."},next:"apap-nac-anaphylactoid",summary:"3-bag IV NAC: 150 mg/kg over 1h, 50 mg/kg over 4h, 100 mg/kg over 16h — cap at 100 kg"},{id:"apap-nac-oral",type:"info",module:3,title:"Oral NAC — 72-Hour Protocol",body:`[N-Acetylcysteine](#/drug/n-acetylcysteine/acetaminophen oral)

**Oral NAC Protocol:** [2]

**Loading:** 140 mg/kg PO
**Maintenance:** 70 mg/kg PO every 4 hours × 17 additional doses
**Total: 1,330 mg/kg over 72 hours**

Mix with **cola or juice** to improve palatability (oral NAC has a terrible smell and taste).
If patient **vomits within 1 hour** of dose → repeat the dose.
Consider [Ondansetron](#/drug/ondansetron/nausea) 30 minutes prior to reduce vomiting. [6]

**Advantages:** No IV access needed, no anaphylactoid risk, higher hepatic first-pass delivery.
**Disadvantages:** 72-hour duration, vomiting, low systemic bioavailability (4-10%). Activated charcoal may reduce oral NAC absorption — IV preferred when both are given. [6]

A Cochrane systematic review found no clear difference in outcome between oral and intravenous acetylcysteine; route selection is driven by access, tolerance, and local protocol. [21]`,citation:[2,6,21],treatment:{firstLine:{drug:"N-Acetylcysteine (NAC)",dose:"Loading: 140 mg/kg; Maintenance: 70 mg/kg × 17 doses",route:"PO",frequency:"Loading once, then q4h × 17 doses",duration:"72 hours total (1,330 mg/kg)",notes:"Mix with cola or juice. Repeat dose if vomiting within 1 hour. Consider ondansetron 30 min prior."},monitoring:"APAP level, AST/ALT, INR, BMP q6-12h. Stop criteria: APAP <10, INR <2, ALT improving, clinically well."},next:"apap-nac-stop",summary:"Oral NAC 72h protocol: 140 mg/kg load then 70 mg/kg q4h x17 — mix with cola for palatability",skippable:!0},{id:"apap-nac-twobag",type:"info",module:3,title:"Two-Bag Modified Prescott Protocol",body:`**Simplified 2-bag regimen** (used in Australia/New Zealand): [7][13][22]

**Bag 1:** 200 mg/kg IV in D5W over **4 hours**
**Bag 2:** 100 mg/kg IV in D5W over **16 hours**
**Total: 300 mg/kg over 20 hours**

**Lower rate of anaphylactoid reactions** compared to the standard 3-bag protocol — the slower initial infusion rate reduces histamine release. [7][22]

**Evidence base:** Wong & Graudins found fewer adverse drug reactions after simplifying the 3-bag regimen [7]; the 2NAC study reported the same signal prospectively [22]; a systematic review of 2-bag regimens found consistently fewer adverse reactions with no evidence of reduced efficacy, though the underlying studies are observational [23].

Same total dose as the standard protocol. To avoid dosing errors, use the protocol your pharmacy is familiar with.

[NAC Protocol Comparison](#/info/apap-nac-comparison)`,citation:[7,13,22,23],treatment:{firstLine:{drug:"N-Acetylcysteine (NAC)",dose:"Bag 1: 200 mg/kg in D5W; Bag 2: 100 mg/kg in D5W",route:"IV",frequency:"Bag 1 over 4h, Bag 2 over 16h",duration:"20 hours total (300 mg/kg)",notes:"Lower anaphylactoid rate than 3-bag protocol. Use protocol your pharmacy is familiar with."},monitoring:"APAP level, AST/ALT, INR, BMP q6-12h. Stop criteria: APAP <10, INR <2, ALT improving, clinically well."},next:"apap-nac-stop",summary:"2-bag protocol: 200 mg/kg over 4h then 100 mg/kg over 16h — lower anaphylactoid rate",skippable:!0},{id:"apap-nac-anaphylactoid",type:"info",module:3,title:"Anaphylactoid Reaction Management",body:`[NAC Anaphylactoid Reaction Management](#/info/apap-anaphylactoid)

**NOT a true allergy** — histamine-mediated, not IgE. Usually within first 2 hours, almost always within 6 hours. In a Canadian cohort of **6,455 NAC treatment courses**, an anaphylactoid reaction was documented in 528 (8.2%), 75.4% were purely cutaneous, and 95.4% occurred within the first 5 hours; no deaths were attributed to anaphylactoid reactions. [11]

**Graded response** (Bailey & McGuigan severity-tiered approach): [20]

**Flushing only** → Continue NAC, monitor closely

**Urticaria** → [Diphenhydramine](#/drug/diphenhydramine/angioedema) 1 mg/kg IV (max 50 mg). Consider steroid. **Continue NAC.**

**Angioedema** → Diphenhydramine + steroid. **Hold NAC for 1 hour**, then resume at slower rate.

**Respiratory symptoms or hypotension** → Diphenhydramine + steroid + [Epinephrine](#/drug/epinephrine/anaphylaxis) IM. Hold NAC for 1 hour, then resume.

⚠️ **NEVER permanently discontinue NAC.** Liver failure from stopping NAC is far more dangerous than the anaphylactoid reaction. Previous reaction is NOT a contraindication to future use — can pre-treat with antihistamines. [11][20]`,citation:[11,20],treatment:{firstLine:{drug:"Diphenhydramine",dose:"1 mg/kg (max 50 mg)",route:"IV",frequency:"Once, may repeat",duration:"PRN for urticaria/angioedema",notes:"For urticaria or angioedema during NAC infusion. Continue NAC - do NOT permanently discontinue."},alternative:{drug:"Epinephrine",dose:"0.3-0.5 mg (1:1000)",route:"IM",frequency:"Once, may repeat q5-15 min",duration:"PRN for respiratory symptoms or hypotension",notes:"Add to diphenhydramine for severe reaction. Hold NAC 1 hour, then resume at slower rate."},monitoring:"Vitals q5 min during reaction. Resume NAC after 1 hour hold. NEVER permanently stop NAC."},next:"apap-nac-stop",summary:"NEVER permanently stop NAC — anaphylactoid reactions are histamine-mediated, not true allergy",safetyLevel:"critical"},{id:"apap-nac-stop",type:"question",module:3,title:"When to Stop NAC",body:`**Continue NAC until ALL stopping criteria are met:** [6][13]

✅ **1.** APAP level <10 mcg/mL (undetectable)
✅ **2.** INR <2
✅ **3.** AST/ALT meets ONE of:
   • Normal
   • At patient's baseline
   • Decreased **>25-50% from peak** value
✅ **4.** Clinically well

**Note:** Small fluctuations in ALT (±20 IU/L or ±10%) are common and do not necessarily indicate ongoing injury, especially if the ALT level is low. [13]

If criteria are NOT met → continue NAC by **repeating the 3rd bag** (100 mg/kg over 16 hours) indefinitely. [6][25]`,citation:[6,13,25],options:[{label:"Criteria Met — Stop NAC",description:"APAP undetectable, INR <2, AST/ALT improving, clinically well",next:"apap-dispo-admit"},{label:"Criteria NOT Met — Continue NAC",description:"Repeat Bag 3 (100 mg/kg over 16h) indefinitely",next:"apap-hepatic-failure",urgency:"urgent"}],summary:"Stop NAC only when: APAP <10 + INR <2 + ALT improving + clinically well — all four required"},{id:"apap-above-line",type:"info",module:4,title:"Above Treatment Line — Start NAC",body:`**APAP level is above the treatment line (150 mcg/mL at 4h).** Start NAC immediately. [4][6]

NAC is nearly **100% effective** when given within 8 hours of ingestion. Efficacy decreases with delay but still provides benefit even after hepatic failure is established. [2]

**Concurrent actions:**
• GI decontamination with [Activated Charcoal](#/drug/activated-charcoal/acetaminophen toxicity) if within 4 hours
• Labs: APAP level q4-6h, AST/ALT, INR, BMP, lactate
• Salicylate level (coingestion screen)

If the level is **below** the 300 line → standard NAC protocol.
If the level is **above** the 300 line → massive overdose protocol (high-dose NAC).`,citation:[2,4,6],next:"apap-nac-choice"},{id:"apap-high-risk",type:"question",module:4,title:"High-Risk (Massive) Overdose",body:`[High-Dose NAC & Massive Overdose](#/info/apap-massive-od)

**Definition of massive overdose:** [8][14]
• >30 grams ingested (or >0.5 g/kg if <60 kg)
• APAP level above the **300 line** on the nomogram

**Clinical presentation:** Early **lactic acidosis** + **altered mental status** within 12 hours — due to mitochondrial dysfunction, **BEFORE liver damage occurs**. Other symptoms during Stage 1 (within 24h) suggest massive ingestion or coingestant. [8][16]

**Standard NAC may be INADEQUATE** — NAC neutralizes NAPQI in a 1:1 molar ratio, so the dose must scale with the amount of acetaminophen. [8]

**Consider the following interventions (with toxicology):**`,citation:[8,14,16],options:[{label:"High-Dose NAC Protocol",description:"Hendrickson dosing — increase Bag 3 rate based on severity",next:"apap-high-nac",urgency:"critical"},{label:"Fomepizole",description:"CYP2E1 inhibitor — blocks NAPQI formation",next:"apap-fomepizole",urgency:"urgent"},{label:"Hemodialysis Evaluation",description:"EXTRIP criteria — removes APAP and NAPQI",next:"apap-dialysis",urgency:"urgent"}]},{id:"apap-high-nac",type:"info",module:4,title:"High-Dose NAC — Hendrickson Protocol",body:`[N-Acetylcysteine](#/drug/n-acetylcysteine/massive acetaminophen)

**Hendrickson 2019:** Keep Bag 1 + Bag 2 standard. **INCREASE Bag 3 infusion rate** based on severity: [8]

• **Above 300 line:** 12.5 mg/kg/hr (**2× standard**)
• **Above 450 line:** 18.75 mg/kg/hr (**3× standard**)
• **Above 600 line:** 25 mg/kg/hr (**4× standard**)

**During hemodialysis:** Double whatever rate you would otherwise use. HD removes ~50% of NAC. Minimum rate during HD: 12.5 mg/kg/hr. Maximum: 25 mg/kg/hr. [6][9]

⚠️ **Doubling the rate** is increasingly accepted. Tripling/quadrupling remains more controversial — **consult toxicology/poison control.** [14]

**Activated charcoal:** Give even if >4 hours post-ingestion for massive overdose. [6][9]

**Also give:** Activated charcoal (even >4h) + fomepizole + evaluate for hemodialysis.`,citation:[6,8,9,14],treatment:{firstLine:{drug:"N-Acetylcysteine (NAC) - High Dose",dose:"Bag 1-2 standard; Bag 3: 12.5-25 mg/kg/hr based on level (2-4× standard rate)",route:"IV",frequency:">300 line: 12.5 mg/kg/hr; >450 line: 18.75 mg/kg/hr; >600 line: 25 mg/kg/hr",duration:"Continue until APAP undetectable and stopping criteria met",notes:"Double rate during hemodialysis (HD removes 50% of NAC). Consult toxicology for 3-4× dosing."},monitoring:"APAP level q4h, AST/ALT, INR, lactate, pH. Serial reassessment for HD criteria. Stop: APAP <10, INR <2, ALT improving."},next:"apap-fomepizole"},{id:"apap-fomepizole",type:"info",module:4,title:"Fomepizole — CYP2E1 Inhibition",body:`[Fomepizole](#/drug/fomepizole/massive acetaminophen)

**Mechanism:** Inhibits CYP2E1 → **prevents conversion of acetaminophen to toxic NAPQI**. Complementary to NAC (which detoxifies NAPQI after it forms). [15]

**Dosing:** 15 mg/kg IV over 30 minutes (loading) → 10 mg/kg IV q12h for 48 hours or until APAP level is undetectable. [6][15]

⚠️ **Basis disclosure:** Fomepizole is **off-label** for acetaminophen poisoning. There is no randomised outcome trial. The dosing above is extrapolated from the FDA-approved toxic-alcohol regimen. The 2023 US/Canada consensus panel reviewed adding fomepizole and concluded that the available data did not support a standard recommendation; give it only on the advice of a poison center or clinical toxicologist. [6]

Fomepizole has shown benefit in animal models, primary human hepatocytes, and a human volunteer study (reduced toxic metabolite generation). [15]

**Generally safe.** Main drawback is cost. Headache, nausea, dizziness are common but mild. Transient transaminase elevation in ~20%.

**Indications:** Established high-risk/massive acetaminophen ingestion. Use alongside high-dose NAC. [14][15]

Consult toxicology/poison control for all massive ingestions.`,citation:[6,14,15],treatment:{firstLine:{drug:"Fomepizole",dose:"Loading: 15 mg/kg; Maintenance: 10 mg/kg",route:"IV",frequency:"Loading over 30 min, then q12h",duration:"48 hours or until APAP undetectable",notes:"CYP2E1 inhibitor. Use alongside high-dose NAC for massive ingestion. Expensive but safe."},monitoring:"APAP level, AST/ALT. Mild transaminase elevation in ~20% is expected. Continue until APAP undetectable."},next:"apap-dialysis"},{id:"apap-dialysis",type:"info",module:4,title:"Hemodialysis — EXTRIP Guidelines",body:`Hemodialysis removes both **APAP and toxic NAPQI metabolites**. May be beneficial in massive poisoning where NAC alone is inadequate. [9]

**EXTRIP criteria for extracorporeal treatment (ECTR):** [9]
• APAP **>1000 mg/L** (6620 µmol/L) and NAC **not** given
• Altered mental status + metabolic acidosis + elevated lactate, with APAP **>700 mg/L** (4630 µmol/L) and NAC **not** given
• Altered mental status + metabolic acidosis + elevated lactate, with APAP **>900 mg/L** (5960 µmol/L) **even if NAC given**
• NOT recommended on reported dose alone, or on APAP level alone when NAC has been given
• Intermittent HD preferred; continue until sustained clinical improvement; continue NAC during ECTR at an increased rate

⚠️ **Hemodialysis is NOT a substitute for NAC.** Patients on dialysis require **HIGHER NAC doses** because HD removes ~50% of NAC. Minimum 12.5 mg/kg/hr during intermittent HD. [6][9]

**Coordinate with nephrology early** for massive ingestions. Continuous renal replacement therapy (CRRT) is an alternative if hemodynamically unstable.

⚠️ **Basis disclosure — read the source before acting.** EXTRIP grades these **1D or 2D (very low quality evidence)**; the general ECTR suggestion in severe poisoning is 2D, derived from 24 articles (1 RCT, 1 observational study, 2 PK studies, 20 case reports/series). EXTRIP's concentration thresholds are explicitly conditioned on whether NAC has been given and on the presence of mitochondrial dysfunction: >1000 mg/L if NAC not administered; >700 mg/L with signs of mitochondrial dysfunction if NAC not administered; >900 mg/L with signs of mitochondrial dysfunction if NAC is administered. Intermittent hemodialysis is the preferred modality. Confirm the applicable threshold against citation 9 and discuss with toxicology/poison control before initiating ECTR. [9]`,citation:[6,9],next:"apap-hepatic-failure"},{id:"apap-hepatic-failure",type:"info",module:5,title:"Established Hepatic Failure — Management",body:`[Four Stages of Acetaminophen Toxicity](#/info/apap-stages)

[N-Acetylcysteine](#/drug/n-acetylcysteine/hepatic failure)

**Continue IV NAC indefinitely** — repeat Bag 3 (100 mg/kg over 16 hours) until the patient recovers or dies. [5][10]

NAC provides benefit **even in established hepatic failure** — proven **28% mortality benefit** in an RCT of patients with acetaminophen-induced fulminant hepatic failure (Keays 1991). [10]

*Source detail:* Keays randomised 50 patients with paracetamol-induced fulminant hepatic failure. Survival was 48% (12/25) with acetylcysteine versus 20% (5/25) with 5% dextrose (p = 0.037; 95% CI for the difference 3% to 53%) — a 28-percentage-point absolute survival difference. The acetylcysteine arm also had less cerebral oedema (40% vs 68%) and less inotrope-requiring hypotension (48% vs 80%). The infusion was continued until recovery from encephalopathy or death. [10][25]

⚠️ **Do NOT allow the NAC infusion to stop** until the liver is clearly improving AND the APAP level is zero.

**Assess for transplant referral immediately:**`,citation:[5,10,25],calculatorLinks:[{id:"kings-college",label:"King's College Criteria"}],next:"apap-kings"},{id:"apap-kings",type:"info",module:5,title:"King's College Criteria — Transplant Referral",body:`**APAP-induced acute liver failure — transplant referral criteria:** [5]

**pH <7.30** after adequate fluid resuscitation (regardless of encephalopathy grade) — **alone is sufficient**

**OR all three:**
• INR **>6.5** (PT >100 sec)
• Creatinine **>3.4 mg/dL**
• Grade **III-IV** hepatic encephalopathy

**Additional poor prognostic markers** (not part of the original O'Grady criteria — later additions): [12]
• Lactate >3.5 mmol/L after resuscitation
• Phosphate >3.75 mg/dL at 48-96 hours

**Contact transplant center EARLY** — do not wait for full criteria to be met. Patients with severe liver injury (encephalopathy, pH <7.3, INR >3, renal failure) should be discussed with a transplant team. [5]

Patients with acute hepatic failure **CAN be transplant candidates** even after recent suicidal ingestion.`,citation:[5,12],calculatorLinks:[{id:"kings-college",label:"King's College Criteria"}],next:"apap-hepatic-support"},{id:"apap-hepatic-support",type:"info",module:5,title:"Supportive Care — Complications",body:`**Manage complications of hepatic failure:** [1][12][16]

**Coagulopathy:**
• FFP only if **ACTIVE bleeding** — FFP obscures INR trending, which is the single best prognostic marker
• Vitamin K may be given but rarely helps in acute liver failure

**Cerebral edema** (greatest risk of death in Stage 3):
• Elevate HOB 30°
• Hypertonic saline 23.4% for herniation
• Mannitol 0.5-1 g/kg
• Avoid stimulation, maintain normothermia

**Hypoglycemia:**
• D10W continuous infusion
• Frequent glucose monitoring (q1-2h)

**Renal failure** (occurs in 10-25% of patients, >50% with hepatic failure):
• Supportive care, dialysis PRN
• Hepatorenal syndrome management if applicable
• Renal recovery generally occurs if patient survives [12]

**Infection:**
• Low threshold for broad-spectrum antibiotics — hepatic failure patients are immunocompromised`,citation:[1,12,16],next:"apap-dispo-icu"},{id:"apap-empiric-nac",type:"info",module:5,title:"Empiric NAC — Unknown Ingestion",body:`**Start NAC empirically** when:
• History is unreliable AND APAP is detectable
• History is unreliable AND ALT is elevated
• Ingestion >150 mg/kg and level won't be available within 8 hours
• Any clinical doubt

**When in doubt → give NAC.** [2][6]

Minimal side effects. Potentially life-saving. NAC has no absolute contraindications for acetaminophen toxicity.

Draw labs now: APAP level, AST/ALT, INR, BMP, lactate, salicylate level. Results will guide further management while NAC is already running.`,citation:[2,6],next:"apap-nac-iv"},{id:"apap-dispo-admit",type:"result",module:6,title:"Admit — Ward Level Care",body:`**Admit to medical floor if:**
• NAC initiated (continue per protocol)
• Elevated transaminases (AST/ALT monitoring q6-12h)
• Altered mental status
• Significant coingestant requiring monitoring
• Unreliable history with ongoing concern

**Continue monitoring:**
• APAP level, AST/ALT, INR, BMP q6-12h
• Reassess NAC stopping criteria at each lab check
• Serial clinical assessments

Escalate to ICU if evidence of hepatic failure (coagulopathy, encephalopathy, acidosis, renal failure).

**Psychiatric evaluation** for all intentional ingestions — can be completed during admission.`,recommendation:"Admit for NAC completion and serial lab monitoring. Escalate to ICU if signs of hepatic failure.",confidence:"recommended",citation:[1,6]},{id:"apap-dispo-icu",type:"result",module:6,title:"Admit — ICU Level Care",body:`**ICU admission for:**
• Evidence of hepatic failure: coagulopathy (INR >3), encephalopathy, acidosis (pH <7.3), renal failure
• Massive ingestion with early lactic acidosis or altered mental status
• King's College Criteria met — transfer to transplant center
• Hemodialysis required
• Hemodynamic instability

**ICU management:**
• Continue IV NAC indefinitely (repeat Bag 3)
• Serial labs q6h: APAP, AST/ALT, INR, BMP, lactate, glucose
• Cerebral edema monitoring and management
• Early transplant center discussion
• D10W infusion for hypoglycemia
• Low threshold for antibiotics

**Poison Control: 1-800-222-1222**`,recommendation:"ICU admission for hepatic failure management. Continue NAC indefinitely. Contact transplant center early.",confidence:"definitive",citation:[1,5,6]},{id:"apap-observe",type:"info",module:6,title:"Observation & Monitoring",body:`**Observation period: 4-6 hours** from time of ingestion with repeat labs before disposition. [1][6]

Recheck at end of observation:
• APAP level (should be trending down if detectable)
• AST/ALT (any elevation warrants NAC regardless of APAP level)
• INR
• Creatinine

**Reassess for:**
• Delayed absorption (extended-release, coingestants)
• Late-rising APAP levels
• New symptoms

If all labs remain normal and patient is asymptomatic → proceed to discharge evaluation.`,citation:[1,6],next:"apap-dispo-discharge"},{id:"apap-dispo-discharge",type:"result",module:6,title:"Discharge Criteria",body:`**Safe to discharge if ALL of the following are met:** [1][6]

✅ APAP level below treatment line at ≥4 hours post-ingestion [18]
✅ Normal AST/ALT
✅ Normal INR
✅ Normal creatinine
✅ 4-6 hour observation complete
✅ Asymptomatic

⚠️ **Psychiatric evaluation is MANDATORY for ALL intentional ingestions** before discharge. [1]

**Discharge counseling:**
• Safe acetaminophen use: max 4g/day (2g/day with chronic alcohol use or liver disease)
• Avoid combining multiple APAP-containing products
• Read labels — APAP is in >600 products
• Return for: RUQ pain, nausea/vomiting, jaundice, dark urine, confusion

**Poison Control: 1-800-222-1222**`,recommendation:"Discharge after observation if all labs normal, asymptomatic, and psychiatric clearance obtained for intentional ingestions.",confidence:"definitive",citation:[1,6,18]}],b=a.length,c=["Initial Assessment","Risk Stratification","NAC Protocol","Massive Overdose","Hepatic Failure","Disposition"],d=[{text:"N-acetylcysteine (NAC) within 8 hours for APAP level >150 mcg/mL at 4h (nearly 100% effective)",nodeId:"apap-above-line"},{text:"Activated charcoal 1 g/kg PO (max 50 g) if <4 hours since ingestion",nodeId:"apap-gi-decon"},{text:"NAC IV protocol: Bag 1: 150 mg/kg over 1h, Bag 2: 50 mg/kg over 4h, Bag 3: 100 mg/kg over 16h",nodeId:"apap-nac-iv"},{text:"Check APAP level at 4 hours post-ingestion and plot on Rumack-Matthew nomogram",nodeId:"apap-acute-strat"},{text:"High-dose NAC for massive OD: double/triple Bag 3 rate (12.5-25 mg/kg/hr)",nodeId:"apap-high-nac"},{text:"Fomepizole 15 mg/kg IV for massive ingestion (>30g or level >300 line)",nodeId:"apap-fomepizole"},{text:"Hemodialysis (continue NAC at an increased rate) if APAP ≥900 mcg/mL WITH acidosis or altered mental status due to acetaminophen; consult toxicology",nodeId:"apap-dialysis"},{text:"Continue NAC indefinitely until APAP <10 + INR <2 + ALT improving",nodeId:"apap-nac-stop"},{text:"King's College Criteria: pH <7.3 or (INR >6.5 + Cr >3.4 + grade III encephalopathy) → transplant referral",nodeId:"apap-kings"}],e=[{num:1,text:"WikEM: Acetaminophen Toxicity. Last edited March 22, 2026. https://wikem.org/wiki/Acetaminophen_toxicity"},{num:2,text:"Smilkstein MJ, et al. Efficacy of oral N-acetylcysteine in the treatment of acetaminophen overdose. N Engl J Med. 1988;319(24):1557-1562. PMID 3059186"},{num:3,text:"Heard KJ. Acetylcysteine for acetaminophen poisoning. N Engl J Med. 2008;359(3):285-292. PMID 18635433"},{num:4,text:"Rumack BH. Acetaminophen hepatotoxicity: the first 35 years. J Toxicol Clin Toxicol. 2002;40(1):3-20. PMID 11990202"},{num:5,text:"O'Grady JG, et al. Early indicators of prognosis in fulminant hepatic failure. Gastroenterology. 1989;97(2):439-445. PMID 2490426"},{num:6,text:"Dart RC, et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open. 2023;6(8):e2327739. PMID 37552484"},{num:7,text:"Wong A, Graudins A. Simplification of the standard three-bag intravenous acetylcysteine regimen for paracetamol poisoning results in a lower incidence of adverse drug reactions. Clin Toxicol (Phila). 2016;54(2):115-119. PMID 26594846"},{num:8,text:"Hendrickson RG. What is the most appropriate dose of N-acetylcysteine after massive acetaminophen overdose? Clin Toxicol. 2019;57(8):686-691. PMID 30777470"},{num:9,text:"Gosselin S, et al. Extracorporeal treatment for acetaminophen poisoning: recommendations from the EXTRIP workgroup. Clin Toxicol. 2014;52(8):856-867. PMID 25133498"},{num:10,text:"Keays R, et al. Intravenous acetylcysteine in paracetamol induced fulminant hepatic failure: a prospective controlled trial. BMJ. 1991;303(6809):1026-1029. PMID 1954453"},{num:11,text:"Yarema M, et al. Anaphylactoid Reactions to Intravenous N-Acetylcysteine during Treatment for Acetaminophen Poisoning. J Med Toxicol. 2018;14(2):120-127. PMID 29423816"},{num:12,text:"Bunchorntavakul C, Reddy KR. Acetaminophen (APAP or N-Acetyl-p-Aminophenol) and Acute Liver Failure. Clin Liver Dis. 2018;22(2):325-346. PMID 29605069"},{num:13,text:"Chiew AL, et al. Updated guidelines for the management of paracetamol poisoning in Australia and New Zealand. Med J Aust. 2020;212(4):175-183. PMID 31786822"},{num:14,text:"Chiew AL, Buckley NA. Acetaminophen Poisoning. Crit Care Clin. 2021;37(3):543-561. PMID 34053705"},{num:15,text:"Kang AM, et al. The effect of 4-methylpyrazole on oxidative metabolism of acetaminophen in human volunteers. J Med Toxicol. 2020;16(2):169-176. PMID 31768936"},{num:16,text:"Fisher ES, Curry SC. Evaluation and treatment of acetaminophen toxicity. Adv Pharmacol. 2019;85:263-272. PMID 31307590"},{num:17,text:"Chidiac AS, et al. Paracetamol (acetaminophen) overdose and hepatotoxicity: mechanism, treatment, prevention measures, and estimates of burden of disease. Expert Opin Drug Metab Toxicol. 2023;19(5):297-317. PMID 37436926"},{num:18,text:"Rumack BH, Matthew H. Acetaminophen poisoning and toxicity. Pediatrics. 1975;55(6):871-876. PMID 1134886"},{num:19,text:"Prescott LF, Park J, Ballantyne A, Adriaenssens P, Proudfoot AT. Treatment of paracetamol (acetaminophen) poisoning with N-acetylcysteine. Lancet. 1977;2(8035):432-434. PMID 70646"},{num:20,text:"Bailey B, McGuigan MA. Management of anaphylactoid reactions to intravenous N-acetylcysteine. Ann Emerg Med. 1998;31(6):710-715. PMID 9624310"},{num:21,text:"Chiew AL, Gluud C, Brok J, Buckley NA. Interventions for paracetamol (acetaminophen) overdose. Cochrane Database Syst Rev. 2018;2(2):CD003328. PMID 29473717"},{num:22,text:"Wong A, Isbister G, McNulty R, et al. Efficacy of a two bag acetylcysteine regimen to treat paracetamol overdose (2NAC study). EClinicalMedicine. 2020;20:100288. PMID 32211597"},{num:23,text:"Cole JB, Oakland CL, Lee SC, et al. Is Two Better Than Three? A Systematic Review of Two-bag Intravenous N-acetylcysteine Regimens for Acetaminophen Poisoning. West J Emerg Med. 2023;24(6):1131-1145. PMID 38165196"},{num:24,text:"Riggs BS, Bronstein AC, Kulig K, Hebert PR, Rumack BH. Acute acetaminophen overdose during pregnancy. Obstet Gynecol. 1989;74(2):247-253. PMID 2748061"},{num:25,text:"American College of Medical Toxicology. ACMT Position Statement: Duration of Intravenous Acetylcysteine Therapy Following Acetaminophen Overdose. J Med Toxicol. 2017;13(1):126-127. PMID 26957510"}];export{b as ACETAMINOPHEN_OD_NODE_COUNT,a as ACETAMINOPHEN_OD_NODES,c as ACETAMINOPHEN_OD_MODULE_LABELS,d as ACETAMINOPHEN_OD_CRITICAL_ACTIONS,e as ACETAMINOPHEN_OD_CITATIONS};
