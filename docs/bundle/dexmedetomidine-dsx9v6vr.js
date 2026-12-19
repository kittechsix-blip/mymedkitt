import"./shared-701rcm59.js";var a=[{text:"Skip the loading dose in non-airway patients (30% hypotension rate)",nodeId:"dex-loading"},{text:"Maintenance: 0.2-0.7 mcg/kg/hr IV, titrate q15-30min to RASS -1 to -2",nodeId:"dex-maintenance"},{text:"Bradycardia <50 + symptomatic: hold dose, atropine 0.5 mg IV",nodeId:"dex-bradycardia"},{text:"Hypotension: optimize volume + push-dose pressor BEFORE reducing dex rate",nodeId:"dex-hypotension"},{text:"NOT monotherapy for alcohol withdrawal - must add benzos for seizure prophylaxis",nodeId:"dex-etoh-withdrawal"},{text:"Taper by 50% q12h after >24h use to prevent rebound HTN/agitation/tachycardia",nodeId:"dex-wean"},{text:"No reversal agent exists - stop infusion (t1/2 = 2h) and provide supportive care",nodeId:"dex-reversal"}],b=[{id:"dex-start",type:"question",module:1,title:"Dexmedetomidine (Precedex) - Indications",body:`**Dexmedetomidine Summary**

**Class:** Selective central α2-adrenergic agonist (8x more selective for α2 vs α1 than clonidine).

**Mechanism:** Reduces presynaptic norepinephrine release in the locus coeruleus → sedation, anxiolysis, and analgesia WITHOUT respiratory depression. [1][2]

**Key advantages over propofol/midazolam:** [1][3]
- Minimal respiratory depression at recommended doses; usable in non-intubated patients with continuous monitoring. Hypoventilation, hypoxia and apnea are reported, especially with opioids or other sedatives
- Patient remains arousable and cooperative (RASS 0 to -3)
- Some intrinsic analgesic effect (reduces opioid requirement ~30%)
- Reduces delirium incidence vs benzodiazepines (PADIS 2018, SPICE III 2019)

**Key disadvantages:** [1][2]
- HYPOTENSION (25% ICU sedation, 54% procedural sedation) and BRADYCARDIA (5% ICU, 14% procedural) are the dose-limiting toxicities (FDA label)
- Slow onset (~15 min) — NOT a first-line agent for crashing/agitated patients
- No reversal agent (atipamezole is veterinary-only)
- Expensive compared to propofol/midazolam

What is the clinical scenario?`,citation:[1,2,3],options:[{label:"ICU sedation post-intubation",description:"Light sedation (RASS 0 to -2) in mechanically ventilated patient",next:"dex-icu-sedation"},{label:"Alcohol/benzo withdrawal adjunct",description:"CIWA >15 despite benzos, autonomic hyperactivity",next:"dex-etoh-withdrawal",urgency:"urgent"},{label:"Procedural sedation (cooperative adult)",description:"Awake fiberoptic, MRI, mild procedure in fragile patient",next:"dex-procedural"},{label:"Pediatric procedural sedation",description:"IN or IV for non-painful procedures",next:"dex-pediatric"},{label:"Ventilator wean / pre-extubation",description:"Transition from propofol while preserving respiratory drive",next:"dex-vent-wean"}],summary:"Selective α2 agonist — sedation without respiratory depression but watch for HOTN (30%) and brady (14%)",safetyLevel:"warning"},{id:"dex-icu-sedation",type:"info",module:1,title:"ICU Sedation - Mechanically Ventilated",body:`**Evidence:** [3][4]
- **MIDEX/PRODEX (Jakob 2012, JAMA):** Dexmedetomidine non-inferior to midazolam and propofol for light sedation, with shorter time to extubation and reduced delirium.
- **SPICE III (Shehabi 2019, NEJM) [11]:** Early dexmedetomidine vs usual care (propofol, midazolam or other sedatives) in 4,000 ventilated adults: 90-day mortality identical (29.1% vs 29.1%). Dex patients often needed supplemental sedation (mostly propofol) and had more bradycardia and hypotension.
- **PADIS 2018 (SCCM):** Suggests dexmedetomidine OR propofol over benzodiazepines for ventilated adults.

**Best ICU indication:** [1][3]
- Target RASS 0 to -2 (light sedation, arousable)
- Cardiac surgery patients (preserves hemodynamics in low-output states)
- Delirium-prone patients (elderly, history of delirium)
- Anticipated extubation within 24h

**Avoid as primary sedative in:** [1]
- Crashing/agitated patient needing rapid deep sedation (use propofol first)
- Profound shock requiring high-dose vasopressors
- Severe bradycardia or AV block at baseline

**Dosing approach:** Skip loading, start maintenance 0.2 mcg/kg/hr, titrate slowly.`,citation:[1,3,4],next:"dex-loading",summary:"PADIS 2018 + SPICE III: dex over benzos for ventilated adults, target RASS 0 to -2, reduces delirium and extubation time",skippable:!0},{id:"dex-etoh-withdrawal",type:"info",module:1,title:"Alcohol Withdrawal - ADJUNCT Only",body:`**CRITICAL: Dexmedetomidine is NEVER monotherapy for alcohol withdrawal.** [5][6]

**Why:** Dex suppresses sympathetic outflow (tremor, tachycardia, hypertension) but does NOT prevent withdrawal seizures or delirium tremens. Benzos remain first-line for seizure prophylaxis. [5]

**Evidence:**
- **DahLIA trial (Reade 2016, JAMA):** ventilated ICU patients with agitated delirium (NOT an alcohol-withdrawal trial). Dexmedetomidine added to standard care increased ventilator-free hours at 7 days (median 144.8 vs 127.5 h).
- **Mueller 2014 (Crit Care Med) [6]:** randomized, double-blind, placebo-controlled dose-range study of dexmedetomidine as adjunctive therapy for alcohol withdrawal.
- Multiple cohorts show dex reduces benzo requirements ~50% but does NOT replace them.

**When to add dex to benzo regimen:** [5][6]
- CIWA-Ar >15 despite escalating benzo doses
- Persistent tachycardia/HTN/diaphoresis on adequate benzos
- Need to avoid further benzo-induced respiratory depression
- Benzo-refractory agitation

**Dosing for alcohol withdrawal:** [5]
- Start 0.2 mcg/kg/hr, titrate to RASS -1 to 0
- Continue concurrent benzo per CIWA protocol
- Do NOT load (worsens hypotension in volume-depleted patients)

**Watch for:** Profound bradycardia in volume-depleted alcoholic patients. Resuscitate first.`,citation:[5,6],next:"dex-loading",summary:"ADJUNCT ONLY for EtOH withdrawal — never replaces benzos, reduces benzo req ~50%, start 0.2 mcg/kg/hr",safetyLevel:"critical"},{id:"dex-procedural",type:"info",module:1,title:"Procedural Sedation - Cooperative Adult",body:`**Best procedural indications:** [7][8]
- **Awake fiberoptic intubation** (gold standard — preserves airway reflexes and respiratory drive)
- MRI in claustrophobic/anxious adults
- Sedation for non-painful procedures in hemodynamically fragile patients
- Bridge sedation in agitated patient awaiting CT/MRI clearance for definitive sedation

**Why dex for these:** [7]
- Patient remains arousable and cooperative
- No respiratory depression (huge for awake fiberoptic)
- Reduces opioid requirement during the procedure

**LIMITATIONS for ED procedural sedation:** [7][8]
- Slow onset (10-15 min loading + 15-30 min maintenance titration)
- NOT appropriate for painful procedures alone (limited analgesia — add opioids)
- NOT first-line for short procedures (laceration, abscess I&D, joint reduction) — ketamine/propofol faster
- Cumulative hypotension/bradycardia with each redose

**Procedural dosing:**
- Loading dose: 1 mcg/kg IV over 10 minutes
- Maintenance: start 0.6 mcg/kg/hr, titrate 0.2-1 mcg/kg/hr to effect; awake fiberoptic intubation: 0.7 mcg/kg/hr until the endotracheal tube is secured
- Pre-treat with 250-500 mL crystalloid to mitigate hypotension`,citation:[7,8],next:"dex-loading",summary:"Awake fiberoptic = gold standard indication; SLOW for short ED procedures, NOT good analgesia alone",skippable:!0},{id:"dex-pediatric",type:"info",module:1,title:"Pediatric Procedural Sedation",body:`**FDA-approved adult only — pediatric use is OFF-LABEL** but widely supported by evidence. [9][10]

**Intranasal (IN) dexmedetomidine:** [9]
- **Dose:** 2-4 mcg/kg IN (divide between nostrils)
- **Onset:** 15-25 minutes
- **Duration:** 60-90 minutes
- **Best indications:** MRI, CT, echo, EEG, non-painful procedures
- **Evidence:** Mason et al, Pediatric Anesthesia 2011 — 92% success rate for MRI sedation
- **Bioavailability:** ~65% in adults (range 35-93%), ~84% in children by atomizer (vs ~16% PO)

**IV pediatric dosing:** [10]
- Loading: 0.5-1 mcg/kg over 10 min
- Maintenance: 0.2-0.7 mcg/kg/hr
- Bradycardia and hypotension more common than adults at equivalent weight-based doses

**Buccal/sublingual:**
- Dose 1-2 mcg/kg, onset 30 min — useful when IN tolerance poor

**Pediatric advantages:** [9][10]
- No respiratory depression — major safety advantage for non-intubated kids
- Easier than IM ketamine (no needle for IN route)
- Less paradoxical agitation than midazolam
- Reduces emergence delirium when combined with anesthesia

**Pediatric red flags:**
- Congenital heart disease with depressed contractility
- Active beta-blocker therapy
- Age <1 month (limited data, hemodynamic vulnerability)`,citation:[9,10],next:"dex-loading",summary:"IN 2-4 mcg/kg for kids = MRI/CT gold standard, 92% success, no resp depression — avoid in CHD with low CO",skippable:!0,treatment:{firstLine:{drug:"Dexmedetomidine (pediatric)",dose:"IN 2-4 mcg/kg, divided between nostrils",route:"Intranasal",frequency:"Single dose",duration:"60-90 min sedation",notes:"IV alternative: 0.5-1 mcg/kg load + 0.2-0.7 mcg/kg/hr maintenance",confidence:"standard"},monitoring:"Continuous SpO2, BP, HR. Watch for bradycardia (more common in peds)."}},{id:"dex-vent-wean",type:"info",module:1,title:"Ventilator Wean / Pre-Extubation",body:`**Excellent indication for dex.** [3][11]

**Why dex during wean:**
- Preserves respiratory drive (no resp depression)
- Allows light sedation while patient breathes spontaneously on PSV/CPAP
- Reduces delirium during the wean period
- Faster extubation vs midazolam (MIDEX trial)

**Transition protocol from propofol or midazolam:** [3][11]
1. Start dex at 0.4 mcg/kg/hr (no load)
2. Wait 30 minutes for steady-state effect
3. Reduce primary sedative by 25-50%
4. Titrate dex up by 0.1-0.2 mcg/kg/hr q15-30min until target RASS
5. Discontinue primary sedative when dex at therapeutic rate
6. Continue dex through extubation and 4-6h after

**Post-extubation:** [3]
- Continuing dex 4-6h post-extubation reduces re-intubation in select patients
- Allows patient to remain calm, oriented, cooperative
- Particularly useful in cardiac surgery, head trauma, anxious patients

**Wean dex itself:**
- After patient stable post-extubation: reduce by 0.1 mcg/kg/hr q2h
- Stop when patient calm without sedation
- See Module 5 for full wean protocol`,citation:[3,11],next:"dex-loading",summary:"Bridge from propofol/midazolam to extubation — preserves resp drive, continue 4-6h post-extub in fragile patients",skippable:!0},{id:"dex-loading",type:"question",module:2,title:"Loading Dose - To Load or Not to Load",body:`**FDA label says load. ED reality often says skip.** [1][2][12]

**FDA-labeled loading dose:**
- **1 mcg/kg IV over 10 minutes**
- Reaches steady-state plasma concentration in ~15 minutes
- Theoretical rationale: faster sedation onset

**The problem with loading:** [1][12]
- **30% incidence of hypotension** during the load (vs 15% with maintenance-only)
- **14% bradycardia**, can be severe (HR <40)
- **Paradoxical hypertension** during the load (α1 activation at high concentrations) — particularly worrying in older patients with vascular disease
- The "fast onset" benefit is usually irrelevant in the ED setting

**When IS loading appropriate:** [7][12]
- **Awake fiberoptic intubation** — need rapid onset to prevent gag/cough during airway manipulation
- **Procedural sedation** where 15-20 min of onset matters (MRI cooperation in 5 min vs 30 min)
- Hemodynamically robust patient with anticipated short procedure

**When to SKIP loading (most ED uses):** [1][12]
- ICU sedation (no rush — start maintenance)
- Alcohol withdrawal adjunct (volume-depleted patient)
- Any patient with baseline hypotension, bradycardia, or significant cardiac disease
- Elderly (>65) — slower titration always wins

What is your clinical scenario?`,citation:[1,2,7,12],options:[{label:"Awake fiberoptic intubation - LOAD",description:"Need rapid onset for airway manipulation",next:"dex-load-yes"},{label:"ICU/alcohol withdrawal - SKIP LOAD",description:"Start maintenance only - avoid hemodynamic hit",next:"dex-maintenance"},{label:"Procedural sedation - REDUCED LOAD",description:"Half the standard load (0.5 mcg/kg) over 10 min",next:"dex-load-reduced"}],summary:"FDA says load 1 mcg/kg over 10min — ED reality: skip for ICU/EtOH, half-load for procedures, full only for awake fiberoptic",safetyLevel:"warning"},{id:"dex-load-yes",type:"info",module:2,title:"Full Loading Dose Protocol",body:`**Standard loading dose:** [1][2]

**1 mcg/kg IV over 10 minutes**

**Preparation:**
- Dexmedetomidine stock: 100 mcg/mL (200 mcg/2 mL vial)
- Standard dilution: 200 mcg in 50 mL NS = **4 mcg/mL**
- For 70 kg patient: 70 mcg load = 17.5 mL of 4 mcg/mL over 10 min (105 mL/hr pump rate)

**During the load (continuous monitoring):**
- BP cycle q1-2 minutes
- Continuous cardiac monitor
- Continuous SpO2
- Have atropine 0.5 mg + IV fluids at bedside

**Stop the load and re-evaluate if:**
- HR drops below 50 (or 20% below baseline)
- SBP drops below 90 (or 30% below baseline)
- MAP drops below 65
- Paradoxical HTN with SBP >180 or MAP >120 (slow the rate)

**Pre-load fluid bolus:** [12]
- Give 500 mL crystalloid prior to loading dose
- Reduces hypotension incidence by ~50% in fluid-responsive patients
- POCUS-guided if uncertain volume status

**Onset:**
- Sedative effect: 5-10 minutes after start of load
- Peak effect: 15-20 minutes (5-10 min post-load completion)`,citation:[1,2,12],next:"dex-maintenance",summary:"Full load = 1 mcg/kg over 10 min, pre-treat with 500mL crystalloid, monitor BP q1-2min, atropine ready",safetyLevel:"warning",treatment:{firstLine:{drug:"Dexmedetomidine (loading)",dose:"1 mcg/kg IV over 10 minutes",route:"IV infusion",frequency:"Single dose",duration:"10 minutes",notes:"Standard dilution 4 mcg/mL. Pre-treat with 500mL crystalloid.",confidence:"caution"},monitoring:"Continuous BP q1-2min, cardiac monitor, SpO2. Atropine 0.5mg + IV fluids at bedside. STOP if HR<50, SBP<90, or MAP<65."}},{id:"dex-load-reduced",type:"info",module:2,title:"Reduced Loading Dose (0.5 mcg/kg)",body:`**For procedural sedation in fragile patients or elderly.** [7][12]

**Dose:** 0.5 mcg/kg IV over 10 minutes

**Rationale:**
- Half the hypotension risk of full load
- Still achieves clinically useful 10-15 min onset
- Particularly useful in elderly (>65), small adults, mild cardiac disease

**Preparation (70 kg patient):**
- 35 mcg load = 8.75 mL of 4 mcg/mL over 10 min (52.5 mL/hr pump rate)

**Monitoring during load:**
- Same vigilance as full load (BP q1-2 min, cardiac monitor)
- Lower threshold to stop and switch to maintenance-only

**After reduced load:**
- Start maintenance 0.2-0.4 mcg/kg/hr
- Titrate slowly q15-30 minutes
- May need slightly longer procedural window than full-load protocol

**Alternative: NO load + early maintenance:**
- Skip load entirely
- Start maintenance at 0.7 mcg/kg/hr
- Reduce to 0.4-0.5 mcg/kg/hr once at target
- Trades 10 min of additional onset time for avoided hemodynamic hit`,citation:[7,12],next:"dex-maintenance",summary:"Reduced load 0.5 mcg/kg = half HOTN risk, still 10-15 min onset — best for elderly/fragile procedural patients"},{id:"dex-maintenance",type:"info",module:3,title:"Maintenance Infusion - Starting Rate",body:`**Standard maintenance dose:** [1][2]

**0.2-0.7 mcg/kg/hr IV continuous infusion**

**Starting rate by scenario:** [1][3][5]
- **Light ICU sedation (RASS 0 to -1):** Start 0.2 mcg/kg/hr
- **Standard ICU sedation (RASS -1 to -2):** Start 0.4 mcg/kg/hr
- **Deep sedation needs (RASS -2 to -3):** Start 0.4 mcg/kg/hr (max effect at 0.7-1.5)
- **Alcohol withdrawal:** Start 0.2 mcg/kg/hr
- **Pediatric:** Start 0.2-0.3 mcg/kg/hr

**Pharmacokinetics:** [1][2]
- **Onset (no load):** 15-30 minutes to therapeutic effect
- **Steady state:** 60-90 minutes without load, 15-20 minutes with load
- **Elimination half-life:** 2-3 hours
- **Hepatic metabolism (CYP450 + glucuronidation)** — reduce dose 50% in severe hepatic impairment

**Standard concentration:** 4 mcg/mL (200 mcg in 50 mL NS)
- For 70 kg patient at 0.4 mcg/kg/hr: 28 mcg/hr = **7 mL/hr** pump rate

**Off-label upper range:**
- Up to 1.5 mcg/kg/hr in tolerant patients (chronic ICU, alcohol withdrawal)
- Higher rates linearly increase hypotension/bradycardia risk
- If patient needs >1.5 mcg/kg/hr to maintain target RASS, ADD adjunct sedation rather than push dex higher`,citation:[1,2,3,5],next:"dex-titration",summary:"Start 0.2-0.4 mcg/kg/hr (no load), titrate q15-30min, max practical 1.5 mcg/kg/hr — add adjunct rather than push higher",treatment:{firstLine:{drug:"Dexmedetomidine (maintenance)",dose:"0.2-0.7 mcg/kg/hr IV continuous",route:"IV continuous infusion",frequency:"Continuous",duration:"24h FDA label; real-world up to 7d safe",notes:"Standard concentration 4 mcg/mL. Onset 15-30 min without load. T1/2 = 2-3h.",confidence:"standard"},monitoring:"Continuous BP and cardiac monitor. RASS q1h. Reduce dose 50% in severe hepatic impairment."}},{id:"dex-titration",type:"info",module:3,title:"Titration Strategy",body:`**Titrate by 0.1-0.2 mcg/kg/hr every 15-30 minutes.** [1][2]

**Titration rules:**
1. **Assess RASS q1h** (more frequently during active titration)
2. **Increase by 0.1 mcg/kg/hr** if RASS above target by 1
3. **Increase by 0.2 mcg/kg/hr** if RASS above target by 2+
4. **Decrease by 0.1-0.2 mcg/kg/hr** if RASS below target (over-sedated)
5. **Wait 15-30 min** between adjustments — earlier changes do not reflect steady state

**Target RASS by scenario:**
- **Light ICU sedation:** 0 to -1
- **Standard ICU sedation:** -1 to -2
- **Pre-extubation wean:** 0 to -1
- **Procedural sedation:** -1 to -2
- **Alcohol withdrawal:** 0 to -1 (or per CIWA target)

**When titration is failing:** [1][13]
- If at 1.5 mcg/kg/hr and patient still agitated → ADD adjunct (propofol, low-dose midazolam, scheduled fentanyl)
- Do NOT push dex above 1.5 mcg/kg/hr — diminishing return, increasing toxicity
- Consider tachyphylaxis after 5-7 days of continuous use — may require dose escalation or sedation rotation

**Sedation rotation strategy:** [13]
- Day 1-3: Dex monotherapy at therapeutic rate
- Day 4+: Tachyphylaxis emerges, consider adding propofol or rotating to propofol entirely
- Returns to dex sensitivity after 24-48h drug holiday

**Compatibility (Y-site):** Compatible with most ICU drugs. INCOMPATIBLE with: amphotericin B, diazepam, phenytoin.`,citation:[1,2,13],next:"dex-duration",summary:"Titrate 0.1-0.2 mcg/kg/hr q15-30min — cap at 1.5 mcg/kg/hr, then add adjunct; tachyphylaxis after 5-7d"},{id:"dex-duration",type:"info",module:3,title:"Duration of Therapy",body:`**FDA label:** Approved for sedation up to 24 hours. [1]

**Real-world practice:** Routinely used 5-7 days, with growing evidence supporting longer durations. [3][13]

**Evidence for extended duration:** [3][13]
- **MIDEX (2012):** Used dex up to 14 days, no safety signal
- **SPICE III (2019):** Early dex for up to 28 days in ventilated patients, no increase in mortality
- **Pediatric series:** Up to 14 days with appropriate wean

**Considerations for extended use:** [13]
- **Tachyphylaxis** emerges after 5-7 days — dose may need to escalate or rotate
- **Withdrawal syndrome** after >24h continuous use — see Module 5 wean protocol
- **Cumulative bradycardia risk** — daily check of HR baseline trend
- **Cost** — significantly more expensive than propofol for extended use

**When to consider transitioning OFF dex (back to propofol/midazolam):** [13]
- Need for deep sedation (RASS -3 to -4)
- Dose escalation to >1.5 mcg/kg/hr without effect
- Cumulative bradycardia (HR <55 sustained)
- Cost considerations >7 days
- Patient stable, transitioning to standard ICU sedation protocol

**Do NOT abruptly stop after >24h use** — see wean protocol Module 5.`,citation:[1,3,13],next:"dex-hypotension",summary:"FDA <24h but routine 5-7d safe — tachyphylaxis emerges day 5-7, requires wean after >24h use",skippable:!0},{id:"dex-hypotension",type:"info",module:4,title:"Hypotension Management (30% incidence)",body:`**Hypotension is the MOST COMMON adverse event with dex.** [1][2][12]

**Pathophysiology:** Central sympatholysis (decreased norepinephrine release) → vasodilation and reduced cardiac output. Worsened by volume depletion.

**Definition + thresholds:**
- **Mild:** SBP 90-100 OR MAP 60-65 — observe, optimize volume
- **Moderate:** SBP 80-89 OR MAP 55-59 — fluid bolus, reduce dex rate
- **Severe:** SBP <80 OR MAP <55 — fluids + push-dose pressor + hold dex

**Management algorithm (in order):** [1][12]

**Step 1: Optimize volume FIRST**
- 500-1000 mL crystalloid bolus if fluid-responsive (POCUS, passive leg raise)
- Most dex hypotension is volume-responsive
- Do NOT reduce dex first if patient is dry — fix the volume, then assess

**Step 2: Push-dose pressor if volume optimized but MAP still <65**
- [Push-dose epinephrine](#/tree/push-dose-pressors): 10-20 mcg IV q1-5 min
- Or push-dose phenylephrine: 40-100 mcg IV q1-2 min as needed, ONLY if not bradycardic (reflex bradycardia; if HR is low use epinephrine)
- Bridges to fluid response or rate reduction

**Step 3: Reduce or stop the dex infusion early, in parallel with Steps 1-2 (do not wait for fluids and pressors to fail)**
- Reduce by 0.1-0.2 mcg/kg/hr
- Continue if RASS within target despite reduction
- If patient still agitated AND hypotensive: switch to propofol (lower cumulative HOTN profile in volume-depleted)

**When to STOP dex:**
- Persistent MAP <55 despite fluids + push-dose pressor
- Need for continuous norepinephrine infusion to maintain MAP
- Profound bradycardia + hypotension (HR <50, SBP <85)

**Prevention:**
- 500 mL crystalloid pre-load before starting dex (especially with loading dose)
- Skip the loading dose in volume-depleted patients
- Start at lower rate (0.2 mcg/kg/hr) in elderly or cardiac patients`,citation:[1,2,12],calculatorLinks:[{id:"map-calculator",label:"MAP Calc"}],next:"dex-bradycardia",summary:"30% HOTN — volume FIRST (most responds), then push-dose pressor, reduce dex LAST. STOP if needs NE drip",safetyLevel:"critical",treatment:{firstLine:{drug:"Crystalloid bolus + push-dose epinephrine",dose:"500-1000 mL NS/LR; epi 10-20 mcg IV q1-5 min PRN",route:"IV",frequency:"PRN",duration:"Until MAP >65",notes:"Volume first, pressor second, reduce dex rate LAST."},monitoring:"Cycle BP q2-3 min during active hypotension. POCUS for volume status if uncertain."}},{id:"dex-bradycardia",type:"info",module:4,title:"Bradycardia Management (14% incidence)",body:`**Bradycardia is the second most common adverse event.** [1][2][14]

**Pathophysiology:** Reduced sympathetic outflow + increased baroreceptor reflex sensitivity → slower HR. Can be profound (HR <40) in vagally-toned patients (athletes, beta-blocked patients).

**Definition + thresholds:**
- **Mild (asymptomatic):** HR 50-59 OR HR drop 10-20% from baseline
- **Moderate (asymptomatic):** HR 40-49 OR HR drop 20-30% from baseline
- **Severe or symptomatic:** HR <40 OR symptomatic (hypotension, syncope, dizziness)

**Management algorithm:** [1][2][14]

**Mild bradycardia (HR 50-59, asymptomatic):**
- Continue current rate, monitor
- No intervention needed if MAP >65 and patient asymptomatic

**Moderate bradycardia (HR 40-49, asymptomatic):**
- Reduce dex rate by 0.1 mcg/kg/hr
- Recheck HR + BP at 15 min
- If HR not improving: hold dex, transition to propofol if sedation still needed

**Severe or symptomatic bradycardia (HR <40 OR symptomatic):**
- **HOLD dex immediately**
- **Atropine 0.5 mg IV** push (may repeat to total 3 mg)
- If atropine fails: glycopyrrolate 0.2 mg IV (longer-acting, less tachycardia)
- If persistent: transcutaneous pacing, epinephrine infusion
- Look for contributing causes: hypoxia, beta-blocker effect, MI, electrolytes

**Special situations:** [14]
- **Patient on beta-blockers:** Dex bradycardia is additive — reduce dex starting dose by 25-50%, monitor closely
- **Cardiac surgery patient:** Bradycardia common postop, may need temporary pacing
- **Pediatric:** Lower threshold to hold (age-based bradycardia definitions)
- **Recurrent bradycardia despite hold + atropine:** Glycopyrrolate scheduled q6h while on dex, OR switch to propofol

**Do NOT use phenylephrine for dex-induced bradycardia** — pure alpha agonism can paradoxically worsen bradycardia via baroreceptor reflex.`,citation:[1,2,14],next:"dex-htn",summary:"HR <40 or symptomatic = HOLD dex + atropine 0.5mg IV, glycopyrrolate if recurrent — NOT phenylephrine (worsens via baroreflex)",safetyLevel:"critical",treatment:{firstLine:{drug:"Atropine",dose:"0.5 mg IV push, may repeat to total 3 mg",route:"IV",frequency:"PRN bradycardia",duration:"Until HR >50 and symptoms resolve",notes:"Hold dex first, then atropine. Glycopyrrolate 0.2 mg IV if recurrent.",confidence:"standard"},monitoring:"Continuous cardiac monitor. Look for contributing causes (hypoxia, MI, electrolytes, BB)."}},{id:"dex-htn",type:"info",module:4,title:"Paradoxical Hypertension During Load",body:`**Paradoxical hypertension occurs in ~10% of patients receiving loading dose.** [1][12]

**Pathophysiology:** At high plasma concentrations (during loading), dex activates peripheral α1 receptors before central α2 sympatholysis predominates. Net effect = transient vasoconstriction.

**Clinical features:**
- SBP elevation 20-40 mmHg above baseline
- Occurs during or immediately after loading dose
- Self-limited — resolves within 15-30 min of load completion
- More common in: older patients with baseline HTN, vascular disease, baseline SBP >150

**Management:** [1][12]

**Mild (SBP <180, MAP <120):**
- Continue load at slower rate (extend to 20 min instead of 10)
- Monitor closely — usually resolves spontaneously
- No specific antihypertensive needed

**Severe (SBP >180 OR MAP >120):**
- STOP the load
- Resume as maintenance-only at 0.2-0.4 mcg/kg/hr
- Pressure usually self-resolves within 30 min
- Avoid IV antihypertensives — can precipitate severe hypotension as the α2 effect kicks in

**Critical context:**
- This is NOT a contraindication to continuing dex
- Maintenance dosing alone (no further bolus) typically avoids recurrence
- Document the event and starting dose modifications

**Prevention:**
- Skip the load in patients with: baseline SBP >160, known severe vascular disease, age >75
- Use reduced load (0.5 mcg/kg) over slower duration (20 min) in moderate-risk patients
- Some institutional protocols extend ALL loading doses to 20 min to reduce paradoxical HTN incidence`,citation:[1,12],next:"dex-bradycardia",summary:"Paradoxical HTN 10% during load (α1 at high concentrations) — slow load to 20min, or stop and resume as maintenance only",skippable:!0},{id:"dex-comparison",type:"info",module:5,title:"Dex vs Other Sedatives - Comparison",body:`**Choosing between sedatives:** [1][3][15]

| Agent | Onset | Resp Depression | Hemodynamics | Delirium Risk | Cost |
|-------|-------|-----------------|--------------|----------------|------|
| **Dexmedetomidine** | 15-30 min | None | HOTN/brady | LOW | $$$$ |
| **Propofol** | 30 sec | YES (severe) | HOTN | MEDIUM | $ |
| **Midazolam** | 2-5 min | YES (severe) | Mild HOTN | HIGH | $ |
| **Ketamine** | 30 sec | None (low dose) | HTN/tachy | LOW | $$ |

**Best agent by scenario:** [1][3][15]

**Crashing/agitated patient needing rapid deep sedation:**
- 1st: Propofol (fastest onset, deepest sedation)
- 2nd: Midazolam (if hemodynamically fragile and resp depression OK)
- NOT dex (too slow)

**ICU sedation, anticipated extubation <24h:**
- 1st: Dexmedetomidine (delirium reduction, easier wean)
- 2nd: Propofol (cheaper, faster titration)
- 3rd: Midazolam (only if dex/propofol contraindicated)

**Awake fiberoptic intubation:**
- 1st: Dexmedetomidine (preserves resp drive, arousable)
- 2nd: Ketamine (alternative, preserves airway reflexes)

**Alcohol withdrawal:**
- 1st: Benzos (lorazepam/diazepam) for seizure prophylaxis
- 2nd: ADD dex if CIWA >15 despite benzos
- NOT propofol/ketamine alone (no seizure prophylaxis)

**Pediatric MRI/CT sedation:**
- 1st: IN dexmedetomidine (no IV, no resp depression)
- 2nd: IV midazolam + IV ketamine combo

**Cardiac surgery post-op:**
- 1st: Dexmedetomidine (preserves hemodynamics in low-output states, reduces delirium)
- 2nd: Propofol (faster wean if extubating soon)`,citation:[1,3,15],next:"dex-wean",summary:"Dex slow (15-30 min) but no resp depression + low delirium — propofol/midazolam for crashing patients, dex for ICU light sedation",skippable:!0},{id:"dex-wean",type:"info",module:5,title:"Wean Protocol (after >24h continuous use)",body:`**Abrupt discontinuation after prolonged dex (>24h, especially at high doses) can cause a withdrawal syndrome.** The FDA label reports withdrawal-related events in 5% within 24h and 3% at 24-48h after infusions up to 7 days (mostly nausea, vomiting, agitation); a 42-patient pilot found withdrawal signs in 64%, linked to peak dose >0.8 mcg/kg/hr. No validated taper schedule exists; the schedule below is expert practice, not a guideline. [1][13][16]

**Withdrawal syndrome features:** [13][16]
- Rebound hypertension (sometimes severe)
- Rebound tachycardia
- Agitation, anxiety, restlessness
- Diaphoresis
- Insomnia
- Onset: 6-24h after abrupt stop
- Duration: 24-72h
- Mechanism: Sympathetic rebound from chronic α2 receptor down-regulation

**Risk factors for severe withdrawal:** [13]
- Duration >7 days
- Maximum rate >1.0 mcg/kg/hr
- Baseline HTN
- Concurrent opioid wean

**Wean protocol (after >24h use):** [13][16]

**Step 1: Decrease rate by 50% q12h until off**
Example: 0.6 mcg/kg/hr → 0.3 mcg/kg/hr (12h) → 0.15 mcg/kg/hr (12h) → off

**Step 2: For prolonged use (>7 days), slower wean:**
- Decrease by 25% q12h
- Total wean time 3-5 days

**Step 3: Bridge with oral clonidine for severe cases:**
- Clonidine 0.1-0.2 mg PO q8h while weaning dex
- Tapers slowly over 5-7 days after dex stopped
- Particularly useful in chronic ICU patients

**Step 4: Monitor for breakthrough withdrawal:**
- HR/BP q1h during active wean
- If rebound HTN >180/110 or HR >120: pause wean, return to prior rate
- Restart wean at slower pace 24h later

**Patients who can be stopped abruptly:**
- Duration <24h
- Use confined to single procedural sedation
- Use as bridge to extubation (continuing pre-extubation 4-6h then stopping is fine)

**Common error:** Stopping dex abruptly at extubation after 5+ days of continuous use → rebound HTN crisis. Wean BEFORE extubation in these cases.`,citation:[13,16],next:"dex-reversal",summary:"After >24h: 50% q12h wean, after >7d: 25% q12h — bridge with PO clonidine, NEVER abrupt stop after extended use",safetyLevel:"warning",treatment:{firstLine:{drug:"Dexmedetomidine wean",dose:"Decrease 50% q12h (or 25% q12h if >7 days use)",route:"IV taper",frequency:"q12h titration",duration:"24-72h taper for standard use; 3-5d for extended",notes:"Add PO clonidine 0.1-0.2 mg q8h for severe/prolonged cases.",confidence:"standard"},monitoring:"HR/BP q1h during wean. If rebound HTN >180/110 or HR >120: pause, return to prior rate, restart slower in 24h."}},{id:"dex-reversal",type:"result",module:5,title:'Dexmedetomidine - Summary & "Reversal"',body:`**There is NO clinically available reversal agent for dexmedetomidine.** [1][2]

**Atipamezole** is a selective α2 antagonist that reverses dex effects rapidly, but it is **veterinary-only** in the US. Limited human data. Not available for clinical use.

**If patient is over-sedated or hemodynamically unstable:**
1. **STOP the infusion** — elimination half-life is 2-3 hours, effects resolve within 4-6 hours
2. **Support hemodynamics:**
   - Fluids for hypotension
   - Atropine 0.5 mg IV for bradycardia (may repeat)
   - Push-dose epinephrine for severe hypotension
3. **Support airway/breathing:**
   - Dex does NOT cause respiratory depression
   - If patient is apneic/obtunded: look for OTHER causes (concurrent opioids, propofol, primary CNS event)
4. **Time-based recovery:** Patient should be more arousable within 2-4 hours of stopping

**Key Takeaways:**

**Dosing:**
- Skip load in most ED scenarios (30% HOTN risk)
- Start maintenance 0.2-0.4 mcg/kg/hr
- Titrate by 0.1-0.2 mcg/kg/hr q15-30 min
- Cap at 1.5 mcg/kg/hr — add adjunct rather than push higher

**Adverse events:**
- HOTN (30%): volume FIRST, push-dose pressor, reduce dex LAST
- Brady (14%): hold + atropine 0.5 mg IV, glycopyrrolate if recurrent
- Paradoxical HTN (10% during load): slow the load or skip it

**Wean:**
- After >24h: 50% q12h
- After >7d: 25% q12h
- Bridge with PO clonidine if severe

**Best uses:** ICU light sedation, awake fiberoptic, EtOH withdrawal adjunct, pediatric MRI sedation, ventilator wean.

**Avoid:** Crashing/agitated patient needing rapid deep sedation (too slow), severe shock on multiple pressors, severe bradycardia or AV block at baseline.`,recommendation:"Dexmedetomidine is a uniquely useful α2 agonist for light sedation without respiratory depression. The dose-limiting toxicities (hypotension 30%, bradycardia 14%) are predictable and manageable with the right setup: volume optimization, atropine + push-dose pressors at bedside, and slow titration. Skip the loading dose in most ED scenarios. Always wean after >24h use to prevent rebound HTN crisis.",confidence:"definitive",citation:[1,2,13],summary:"No reversal — stop infusion, t1/2 = 2-3h, support hemodynamics with fluids + atropine + push-dose pressors"}],c=["Indications & Patient Selection","Loading Dose & Bolus Strategy","Maintenance Infusion & Titration","Adverse Events & Hemodynamics","Special Populations & Wean"],d=18,e=[{num:1,text:"Hospira/Pfizer. Precedex (dexmedetomidine HCl) Prescribing Information. Updated 2024."},{num:2,text:"Weerink MAS, Struys MMRF, Hannivoort LN, et al. Clinical Pharmacokinetics and Pharmacodynamics of Dexmedetomidine. Clin Pharmacokinet. 2017;56(8):893-913."},{num:3,text:"Devlin JW, Skrobik Y, Gélinas C, et al. Clinical Practice Guidelines for the Prevention and Management of Pain, Agitation/Sedation, Delirium, Immobility, and Sleep Disruption in Adult Patients in the ICU (PADIS 2018). Crit Care Med. 2018;46(9):e825-e873. SCCM 2025 update in press."},{num:4,text:"Jakob SM, Ruokonen E, Grounds RM, et al. Dexmedetomidine vs Midazolam or Propofol for Sedation During Prolonged Mechanical Ventilation: Two Randomized Controlled Trials (MIDEX/PRODEX). JAMA. 2012;307(11):1151-1160."},{num:5,text:"Reade MC, Eastwood GM, Bellomo R, et al. Effect of Dexmedetomidine Added to Standard Care on Ventilator-Free Time in Patients With Agitated Delirium: The DahLIA Randomized Clinical Trial. JAMA. 2016;315(14):1460-1468."},{num:6,text:"Mueller SW, Preslaski CR, Kiser TH, et al. A Randomized, Double-Blind, Placebo-Controlled Dose Range Study of Dexmedetomidine as Adjunctive Therapy for Alcohol Withdrawal. Crit Care Med. 2014;42(5):1131-1139."},{num:7,text:"Weingart S. EMCrit Podcast — Dexmedetomidine for Awake Fiberoptic Intubation. EMCrit. Updated 2023."},{num:8,text:"Tobias JD. Dexmedetomidine for Sedation Outside the Operating Room. Curr Opin Anaesthesiol. 2020;33(4):559-565."},{num:9,text:"Tug A, Hanci A, Turk HS, et al. Comparison of Two Different Intranasal Doses of Dexmedetomidine in Children for Magnetic Resonance Imaging Sedation. Paediatr Drugs. 2015 Dec. PMID: 26323489."},{num:10,text:"Plambech MZ, Afshari A. Dexmedetomidine in the Pediatric Population: A Review. Minerva Anestesiol. 2015;81(3):320-332."},{num:11,text:"Shehabi Y, Howe BD, Bellomo R, et al. Early Sedation with Dexmedetomidine in Critically Ill Patients (SPICE III). N Engl J Med. 2019;380(26):2506-2517."},{num:12,text:"Ice CJ, Personett HA, Frazee EN, et al. Risk Factors for Dexmedetomidine-Associated Hemodynamic Instability in Critically Ill Patients. Ann Pharmacother. 2016;50(8):624-630."},{num:13,text:"Farkas J. PulmCrit — Dexmedetomidine Withdrawal and Tachyphylaxis. EMCrit. 2022."},{num:14,text:"Gerresheim G, Schwemmer U. Dexmedetomidin. Anaesthesist. 2013;62(8):661-674. (Bradycardia management review)"},{num:15,text:"Riker RR, Shehabi Y, Bokesch PM, et al. Dexmedetomidine vs Midazolam for Sedation of Critically Ill Patients: A Randomized Trial (SEDCOM). JAMA. 2009;301(5):489-499."},{num:16,text:"Bouajram RH, Bhatt K, Croci R, et al. Incidence of Dexmedetomidine Withdrawal in Adult Critically Ill Patients: A Pilot Study. Crit Care Explor. 2019;1(8):e0035."}];export{d as DEXMEDETOMIDINE_NODE_COUNT,b as DEXMEDETOMIDINE_NODES,c as DEXMEDETOMIDINE_MODULE_LABELS,a as DEXMEDETOMIDINE_CRITICAL_ACTIONS,e as DEXMEDETOMIDINE_CITATIONS};
