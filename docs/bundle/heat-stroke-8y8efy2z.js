import"./shared-701rcm59.js";var a=[{id:"hs-start",type:"info",module:1,title:"Heat Stroke Management",body:`**Heat stroke is a TRUE EMERGENCY** — mortality 10-50% without rapid cooling. Every minute of delay increases mortality.

**Definition:** Core temperature >40°C (104°F) + CNS dysfunction (altered mental status, seizures, coma).

**Two types:**
• **Classic (non-exertional):** Elderly, chronic illness, medications, heat waves
• **Exertional:** Young healthy athletes, laborers, military [1][2][3][6]`,citation:[1,2,3,6],calculatorLinks:[{id:"heat-index",label:"Heat Index Calculator"},{id:"cooling-rate",label:"Cooling Rate Monitor"},{id:"rhabdo-risk",label:"Rhabdo Risk Score"},{id:"fluid-calculator",label:"Fluid Calculator"}],next:"hs-recognize",summary:"Heat stroke: core temp >40°C + AMS — COOL FIRST, then workup. Every minute of delay increases mortality",safetyLevel:"critical"},{id:"hs-recognize",type:"question",module:1,title:"Heat Illness Classification",body:`**Heat stroke criteria (BOTH required):**
• Core temp >40°C (104°F) — use rectal or esophageal thermometry
• CNS dysfunction (confusion, delirium, seizures, coma)

**Heat exhaustion:**
• Core temp <40°C
• May have symptoms (headache, nausea, weakness) but **normal mentation**

**CRITICAL:** Oral, axillary, and temporal thermometry are UNRELIABLE in heat illness — use rectal temp. [1][2][3]`,images:[{src:"images/heat-stroke/heat-exhaustion-vs-stroke.png",alt:"Side-by-side comparison of heat exhaustion vs heat stroke symptoms, mental status, skin findings, and temperature thresholds",caption:"Heat exhaustion vs heat stroke — AMS + temp >40°C = stroke. Differentiation drives immediate cooling decision. (Public domain)"}],citation:[1,2,3],options:[{label:"Heat stroke — temp >40°C + AMS",next:"hs-cooling-start",urgency:"critical"},{label:"Heat exhaustion — temp <40°C, normal mentation",next:"hs-exhaustion"},{label:"Uncertain — borderline temp or subtle AMS",next:"hs-cooling-start",urgency:"urgent"}],summary:"Distinguish heat stroke (temp >40°C + AMS) from heat exhaustion (temp <40°C, no AMS)"},{id:"hs-exhaustion",type:"result",module:1,title:"Heat Exhaustion Management",body:`**Heat exhaustion is NOT heat stroke** — but can progress rapidly.

**Treatment:**
• Move to cool environment
• Remove excess clothing
• Oral rehydration if tolerating PO
• IV NS if unable to tolerate PO or severely symptomatic
• External cooling (cool water misting, fans)

**Monitor closely:** Any mental status change → reclassify as heat stroke. [2][3]`,recommendation:"Heat exhaustion — supportive care with cooling and rehydration. Close monitoring for progression.",confidence:"recommended",citation:[2,3],treatment:{firstLine:{drug:"Oral rehydration",dose:"1-2 L over 1-2 hours",route:"PO",frequency:"As tolerated",duration:"Until symptoms resolve",notes:"Electrolyte solution preferred. IV NS if unable to tolerate PO."},monitoring:"Serial temp checks, mental status assessment every 15-30 minutes"},next:"hs-discharge-criteria",summary:"Heat exhaustion (temp <40°C, no AMS): oral rehydration, cool environment, observe for progression",skippable:!0},{id:"hs-discharge-criteria",type:"info",module:1,title:"Safe Discharge Criteria — Environmental Hyperthermia",body:`**ALL of the following criteria must be met for safe ED discharge:** [2][3][4]

**Clinical Criteria:**
• **Core temperature <38°C (100.4°F)** after cooling and observation
• **Normal mental status** — alert, oriented, appropriate
• **Hemodynamically stable** — HR <100, BP normal, orthostatics negative
• **Tolerating oral fluids** — able to drink without nausea/vomiting
• **Symptoms resolved or improving** — no weakness, dizziness, headache

**Laboratory Criteria (if obtained):**
• **Normal electrolytes** — Na, K, Cl within normal limits
• **Normal renal function** — Cr at baseline
• **CK <1000 U/L** — no significant rhabdomyolysis

**Social Criteria:**
• **Safe environment to return to** — air conditioning or cool living space
• **Reliable follow-up** — able to return or seek care if worsening
• **No high-risk comorbidities** — elderly, cardiac disease, living alone

**Observation Period:**
• Minimum 2-4 hours post-cooling with stable vitals
• Documented temperature normalization (<38°C) × 2 readings 30 minutes apart

**⚠️ ADMIT if:**
• Persistent tachycardia or orthostatic hypotension
• Unable to tolerate PO
• Temperature rebound >38°C
• High-risk social situation (elderly, homeless, heat wave, no A/C)
• Abnormal labs (AKI, hyperkalemia, elevated CK)
• Any concern for progression to heat stroke [2][3][4]`,citation:[2,3,4],calculatorLinks:[{id:"heat-discharge-safe",label:"Discharge Safety Checklist"}],next:"hs-cooling-start",summary:"Heat exhaustion discharge: normal vitals, tolerating PO, AMS resolved, reliable environment",skippable:!0},{id:"hs-cooling-start",type:"info",module:2,title:"Immediate Cooling — TIME IS CRITICAL",body:`**"Cool first, transport second"** — begin cooling IMMEDIATELY. [1]

**Target:** Core temp <39°C (102.2°F) within 30 minutes.
• Mortality near-zero if cooled within 30 min
• Mortality >50% if cooling delayed >2 hours [1][2]

**Remove all clothing** and begin aggressive cooling while simultaneously establishing IV access and monitoring.

**Do NOT delay cooling for:**
• IV access
• Labs
• Imaging
• Transport [1][3]`,citation:[1,2,3],next:"hs-cooling-method",summary:"Start cooling IMMEDIATELY — every minute above 40°C increases organ damage and mortality",safetyLevel:"critical"},{id:"hs-cooling-method",type:"question",module:2,title:"Cooling Method Selection",body:`**Cold water immersion (CWI) is GOLD STANDARD** — cooling rate 0.2°C/min (fastest). [1][2]

**Ice water immersion:** Patient submerged in ice water bath up to neck.
• Best for exertional heat stroke
• May be difficult in elderly or obese

**Evaporative cooling:** Continuous water misting + high-flow fans.
• More practical in ED setting
• Cooling rate 0.1°C/min

**What resources are available?** [1][2][3]`,citation:[1,2,3],options:[{label:"Ice water immersion available",next:"hs-immersion",urgency:"critical"},{label:"Evaporative cooling (mist + fans)",next:"hs-evaporative",urgency:"critical"},{label:"Limited resources — ice packs only",next:"hs-ice-packs",urgency:"urgent"}],summary:"Select cooling method: ice water immersion (gold standard) > evaporative > ice packs"},{id:"hs-immersion",type:"info",module:2,title:"Ice Water Immersion Protocol",body:`**GOLD STANDARD — cooling rate 0.2°C/min** [1][2]

**Setup:**
• Large tub/tank filled with ice water (1-17°C / 34-63°F)
• Submerge patient to neck level
• Continuous agitation of water (prevents thermal boundary layer)
• Assign staff to hold patient's head above water

**Monitoring during immersion:**
• Continuous rectal temperature probe
• **Stop immersion at 39°C (102.2°F)** — temp will continue to drift down
• Cardiac monitoring (waterproof leads or pause briefly for rhythm check)

**Shivering is NOT a contraindication** — shivering generates heat but CWI cooling rate still exceeds heat generation. [1]

Cold water immersion is the established gold standard for exertional heatstroke. [5]`,citation:[1,2,5],next:"hs-cooling-endpoint",treatment:{firstLine:{drug:"Ice water immersion",dose:"Submerge to neck in 1-17°C water",route:"External",frequency:"Continuous with agitation",duration:"Until core temp reaches 39°C",notes:"Stop at 39°C — temp will continue to drift down. Assign staff for head support."},monitoring:"Continuous rectal temp probe, cardiac monitoring. Target: <39°C within 30 min."},summary:"Ice water immersion: whole body in ice water bath — cooling rate 0.2°C/min, most effective method",safetyLevel:"critical"},{id:"hs-evaporative",type:"info",module:2,title:"Evaporative Cooling Protocol",body:`**Second-line if immersion unavailable — cooling rate ~0.1°C/min** [2][3]

**Setup:**
• Undress patient completely
• Continuously spray lukewarm water (not ice cold) over entire body
• High-flow fans directed at patient
• Keep skin WET at all times

**Physics:** Evaporation of water removes heat. Lukewarm water evaporates faster than ice-cold water.

**Adjuncts:**
• Ice packs to axillae, groin, neck (large vessels)
• Cold IV fluids (4°C NS) — helpful but not primary cooling
• Cooling blankets [2][3]`,citation:[2,3],next:"hs-cooling-endpoint",treatment:{firstLine:{drug:"Evaporative cooling",dose:"Continuous lukewarm water spray + fans",route:"External",frequency:"Continuous",duration:"Until core temp reaches 39°C",notes:"Keep skin wet at all times. Add ice packs to axillae, groin, neck."},alternative:{drug:"Cold IV saline",dose:"4°C NS 500-1000 mL bolus",route:"IV",frequency:"PRN",duration:"Adjunct to external cooling",notes:"Helpful adjunct but NOT sufficient as sole cooling method."},monitoring:"Continuous rectal temp. Target: <39°C within 30 min."},summary:"Evaporative cooling: undress, mist with tepid water, high-flow fans — if immersion not available",skippable:!0},{id:"hs-ice-packs",type:"info",module:2,title:"Ice Pack Cooling (Suboptimal)",body:`**LEAST effective method — cooling rate ~0.05°C/min** [2]

**If this is all you have:**
• Place ice packs to axillae, groin, neck, and entire torso
• Wet sheets over patient + fans
• Cold IV fluids (4°C NS)
• Rotate ice packs frequently (they warm up)

**Consider transfer** to facility with immersion or evaporative capability if cooling is inadequate.

**Avoid:**
• Cooling blankets alone (too slow)
• Antipyretics ([Acetaminophen](#/drug/acetaminophen/fever) and NSAIDs are USELESS — thermoregulatory setpoint is normal) [1][2]`,citation:[1,2],next:"hs-cooling-endpoint",treatment:{firstLine:{drug:"Ice packs",dose:"To axillae, groin, neck, entire torso",route:"External",frequency:"Rotate frequently as they warm",duration:"Until core temp reaches 39°C",notes:"Least effective method. Consider transfer if inadequate cooling."},monitoring:"Continuous rectal temp. Target: <39°C within 30 min — may not be achievable with this method."},summary:"Ice packs to neck, axillae, groin as adjunct — least effective alone, use with other methods",skippable:!0},{id:"hs-cooling-endpoint",type:"info",module:2,title:"Cooling Endpoint & Overshoot Prevention",body:`**Stop active cooling at core temp 39°C (102.2°F)** [1][2]

**Why 39°C?**
• Temperature will continue to drift down after cooling stops (afterdrop)
• Overcooling → shivering → heat generation → rebound hyperthermia
• Hypothermia (<35°C) causes coagulopathy and arrhythmias

**After reaching 39°C:**
• Remove from ice bath / stop misting
• Dry patient
• Cover with light sheet
• Continue rectal temp monitoring every 5-15 min

**If temp rebounds >39°C:** Resume cooling. [1]`,citation:[1,2],next:"hs-resuscitation",summary:"Stop cooling at 38.5-39°C to prevent overshoot hypothermia — continue core temp monitoring",safetyLevel:"warning"},{id:"hs-resuscitation",type:"info",module:3,title:"Fluid Resuscitation",body:`**Heat stroke causes SIGNIFICANT volume depletion** — hypovolemia, vasodilation, and third-spacing. [2][3]

**Initial resuscitation:**
• NS or LR 1-2 L bolus (adult)
• Pediatric: 20 mL/kg bolus
• Avoid dextrose-containing fluids initially

**Goal:** MAP >65 mmHg, UOP >0.5 mL/kg/hr

**Caution:**
• Pulmonary edema can occur with aggressive fluids + capillary leak
• POCUS-guided resuscitation preferred
• If hypotensive despite 2-3 L fluids → consider vasopressors [2][3]`,citation:[2,3],next:"hs-airway",treatment:{firstLine:{drug:"Normal saline or Lactated Ringer",dose:"1-2 L bolus (adult) / 20 mL/kg (pediatric)",route:"IV",frequency:"Repeat PRN for hypotension",duration:"Until euvolemic",notes:"POCUS-guided. Caution with aggressive fluids — risk of pulmonary edema."},monitoring:"MAP >65, UOP >0.5 mL/kg/hr. POCUS for fluid responsiveness."},summary:"IV isotonic crystalloid 1-2 L (peds 20 mL/kg), POCUS-guided, watch for pulmonary edema. Cold IV fluids are an adjunct only, not a primary cooling method",skippable:!0},{id:"hs-airway",type:"question",module:3,title:"Airway & Ventilation",body:`**Indications for intubation:**
• GCS ≤8 or unable to protect airway
• Refractory seizures
• Severe agitation requiring deep sedation
• Respiratory failure

**Considerations:**
• RSI drugs: Avoid succinylcholine if rhabdomyolysis suspected (hyperkalemia risk)
• Use rocuronium for paralysis
• Cooling MUST continue during/after intubation [2]`,citation:[2],options:[{label:"Airway intact — GCS >8, protecting airway",next:"hs-seizures"},{label:"Needs intubation",next:"hs-intubation",urgency:"critical"}],summary:"Assess airway in severe AMS — intubate for GCS <8 or inability to protect airway"},{id:"hs-intubation",type:"info",module:3,title:"Intubation Considerations",body:`**RSI for heat stroke:**

**Induction:** [Ketamine](#/drug/ketamine/RSI induction) 1-2 mg/kg IV or [Propofol](#/drug/propofol/RSI induction) 1-2 mg/kg IV

**Paralysis:** [Rocuronium](#/drug/rocuronium/RSI intubation) 1.2 mg/kg IV
• **AVOID succinylcholine** — hyperkalemia risk with rhabdomyolysis

**Post-intubation:**
• Continue active cooling
• Target normocapnia (avoid hyperventilation)
• Sedation: propofol or midazolam + fentanyl [2]`,citation:[2],next:"hs-seizures",treatment:{firstLine:{drug:"Rocuronium",dose:"1.2 mg/kg",route:"IV",frequency:"Once for RSI",duration:"Single dose",notes:"AVOID succinylcholine — hyperkalemia risk with rhabdomyolysis."},monitoring:"Continue active cooling post-intubation. Target normocapnia."},summary:"Intubate for airway protection in severe AMS — continue cooling after intubation"},{id:"hs-seizures",type:"question",module:3,title:"Seizure Management",body:`**Seizures are common in heat stroke** — direct thermal brain injury + metabolic derangements.

Seizures generate heat and worsen hyperthermia — must be controlled rapidly. [2][3]`,citation:[2,3],options:[{label:"No seizures",next:"hs-complications"},{label:"Active seizures",next:"hs-seizure-rx",urgency:"critical"}],summary:"Benzodiazepines first-line for heat stroke seizures — seizure activity generates more heat",safetyLevel:"warning"},{id:"hs-seizure-rx",type:"info",module:3,title:"Seizure Treatment",body:`**First-line:** [Midazolam](#/drug/midazolam/status epilepticus) 0.2 mg/kg IV or IM (max 10 mg)

**Alternative:** [Lorazepam](#/drug/lorazepam/status epilepticus) 0.1 mg/kg IV (max 4 mg)

**If refractory:**
• [Propofol](#/drug/propofol/refractory se) infusion or
• [Phenobarbital](#/drug/phenobarbital/status epilepticus) 20 mg/kg IV

**Avoid phenytoin/fosphenytoin** — may worsen hyperthermia and is less effective for toxin-induced seizures.

**Continue aggressive cooling** — seizures generate significant heat. [2][3]`,citation:[2,3],next:"hs-complications",treatment:{firstLine:{drug:"Midazolam",dose:"0.2 mg/kg IV or IM (max 10 mg)",route:"IV or IM",frequency:"May repeat in 5 minutes",duration:"Until seizures controlled",notes:"IM route useful if no IV access. Continue cooling."},alternative:{drug:"Lorazepam",dose:"0.1 mg/kg IV (max 4 mg)",route:"IV",frequency:"May repeat in 5 minutes",duration:"Until seizures controlled",notes:"Alternative to midazolam. Avoid phenytoin."},monitoring:"Respiratory status, continue cooling. EEG if refractory."},summary:"Benzodiazepines first-line for heat stroke seizures — seizure activity generates more heat",safetyLevel:"warning"},{id:"hs-complications",type:"info",module:4,title:"Heat Stroke Complications",body:`**Multi-organ dysfunction is common** — heat stroke is a systemic inflammatory response. [1][2][3]

**Common complications:**
• **Rhabdomyolysis** — CK >5x normal, especially exertional
• **AKI** — from hypovolemia, rhabdomyolysis, direct thermal injury
• **DIC** — coagulopathy, bleeding
• **Hepatic failure** — can be delayed 24-72 hours
• **ARDS** — from capillary leak
• **Cardiac dysfunction** — arrhythmias, myocardial injury

**Labs to order:**
• CBC, CMP, LFTs, coags, lactate
• CK (repeat q6-12h if elevated)
• UA with myoglobin
• ABG/VBG [2][3]`,citation:[1,2,3],next:"hs-rhabdo",summary:"Heat stroke complications: rhabdo, DIC, hepatic failure (peaks 48-72h), AKI, ARDS",safetyLevel:"warning"},{id:"hs-rhabdo",type:"question",module:4,title:"Rhabdomyolysis Assessment",body:`**Rhabdomyolysis is common in EXERTIONAL heat stroke** — less common in classic.

**Risk factors:**
• Exertional heat stroke (military, athletes)
• Prolonged hyperthermia
• Seizures
• Agitation requiring restraint

**CK thresholds:**
• >5x ULN (>1000 U/L) = rhabdomyolysis
• >10,000 U/L = high risk for AKI
• >40,000 U/L = very high risk [2][3]`,citation:[2,3],options:[{label:"CK <5000 — lower AKI risk (CK >1000 is still rhabdo)",next:"hs-coags"},{label:"CK 5000-40,000 — moderate rhabdo",next:"hs-rhabdo-rx",urgency:"urgent"},{label:"CK >40,000 — severe rhabdo",next:"hs-rhabdo-severe",urgency:"critical"}],summary:"CK >5000 = significant rhabdomyolysis — aggressive IV fluids targeting UOP 200-300 mL/hr",safetyLevel:"warning"},{id:"hs-rhabdo-rx",type:"info",module:4,title:"Rhabdomyolysis Treatment",body:`**Goal: Prevent myoglobin-induced AKI** [2][3]

**IV fluids:**
• Aggressive NS or LR — target UOP 200-300 mL/hr
• May need 10-20 L/day in severe cases
• POCUS-guided to avoid overload

**Urine alkalinization:**
• Controversial — consider if urine pH <6.5
• NaHCO3 150 mEq in 1L D5W at 200 mL/hr
• Target urine pH >6.5

**Monitor:**
• CK every 6-12 hours until trending down
• Creatinine, potassium (hyperkalemia risk)
• Compartment syndrome in extremities [2][3]`,citation:[2,3],next:"hs-coags",treatment:{firstLine:{drug:"Crystalloid (NS or LR)",dose:"Target UOP 200-300 mL/hr",route:"IV",frequency:"Continuous",duration:"Until CK trending down",notes:"May need 10-20 L/day in severe cases. POCUS-guided."},alternative:{drug:"Sodium bicarbonate",dose:"150 mEq in 1L D5W",route:"IV at 200 mL/hr",frequency:"Titrate to urine pH >6.5",duration:"Until urine pH >6.5",notes:"Controversial. Consider if urine pH <6.5."},monitoring:"CK q6-12h, Cr, K+. Watch for compartment syndrome."},summary:"CK >5000: aggressive IV fluids targeting UOP 200-300 mL/hr — bicarb controversial",safetyLevel:"warning"},{id:"hs-rhabdo-severe",type:"info",module:4,title:"Severe Rhabdomyolysis",body:`**CK >40,000 — high risk for AKI and dialysis** [2]

**Management:**
• Same as moderate rhabdo but more aggressive fluids
• Early nephrology consult
• Consider dialysis if:
  - Refractory hyperkalemia (K+ >6.5)
  - Severe metabolic acidosis
  - Volume overload despite diuresis
  - Anuria

**Monitor for compartment syndrome:**
• Pain out of proportion
• Pain with passive stretch
• Tense compartments
• → Emergent fasciotomy if present [2]`,citation:[2],next:"hs-coags",treatment:{firstLine:{drug:"Aggressive crystalloid",dose:"Target UOP 200-300 mL/hr",route:"IV",frequency:"Continuous",duration:"Until CK trending down or dialysis initiated",notes:"Early nephrology consult. May need emergent dialysis."},monitoring:"CK q6h, Cr, K+, ABG. Continuous cardiac monitoring for hyperkalemia."},summary:"CK >40,000: continuous IV fluids, monitor for compartment syndrome and AKI",safetyLevel:"critical"},{id:"hs-coags",type:"info",module:4,title:"Coagulopathy & DIC",body:`**DIC is common in severe heat stroke** — direct thermal injury to endothelium + systemic inflammation. [2][3]

**Labs:**
• PT/INR, PTT, fibrinogen, D-dimer
• Platelet count

**Treatment:**
• Supportive — treat underlying heat stroke
• FFP if INR >2 AND bleeding
• Platelets if <50,000 AND bleeding
• Cryoprecipitate if fibrinogen <100 AND bleeding
• TXA: generally AVOID in DIC (risk of microvascular thrombosis). Consider 1 g IV only for severe bleeding with documented hyperfibrinolysis, with hematology input

**Do NOT give platelets or FFP prophylactically** without active bleeding. [2]`,citation:[2,3],next:"hs-disposition",summary:"DIC: transfuse products as needed — coagulopathy typically resolves with temperature correction",skippable:!0},{id:"hs-disposition",type:"question",module:5,title:"Disposition",body:`**ALL heat stroke patients require admission** — multi-organ dysfunction can be delayed 24-72 hours. [2][3]

Assess severity to determine level of care.`,citation:[2,3],options:[{label:"Rapid cooling achieved, stable, mild organ dysfunction",next:"hs-admit-floor"},{label:"Ongoing hypotension, significant organ dysfunction",next:"hs-admit-icu",urgency:"urgent"},{label:"Intubated, vasopressors, or refractory",next:"hs-admit-icu",urgency:"critical"}],summary:"ALL heat stroke patients require admission — mild/stable to floor, unstable/organ dysfunction to ICU"},{id:"hs-admit-floor",type:"result",module:5,title:"Admit — Monitored Bed",body:`**Telemetry/step-down admission criteria:**
• Cooled to <39°C within 30 minutes
• Hemodynamically stable off vasopressors
• GCS returned to baseline
• No significant rhabdomyolysis (CK <10,000)
• No active seizures

**Monitoring:**
• Continuous temp monitoring x 24h
• Serial labs: CMP, LFTs, CK q12h
• Neuro checks q4h
• Watch for delayed hepatic failure (24-72h) [2][3]`,recommendation:"Admit to telemetry/step-down unit. Continue monitoring for delayed complications.",confidence:"recommended",citation:[2,3],summary:"Floor admission for mild heat stroke: resolved AMS, normal labs, observation for delayed complications"},{id:"hs-admit-icu",type:"result",module:5,title:"ICU Admission",body:`**ICU admission criteria:**
• Intubated or requiring airway protection
• Vasopressor requirement
• Severe rhabdomyolysis (CK >40,000)
• DIC with active bleeding
• Persistent altered mental status
• Refractory hyperthermia
• Multi-organ failure

**ICU management:**
• Continue temp monitoring (may have rebound hyperthermia)
• Aggressive fluid resuscitation
• Serial labs q6h: CMP, LFTs, CK, coags, lactate
• Nephrology consult if AKI progressing
• Consider targeted temperature management if refractory [2][3]`,recommendation:"ICU admission for ongoing critical care. High risk for multi-organ dysfunction.",confidence:"definitive",citation:[2,3],summary:"ICU for severe heat stroke: persistent AMS, rhabdo, DIC, organ failure, or cooling failure"}],b=a.length,c=["Recognition","Rapid Cooling","Resuscitation","Complications","Disposition"],d=[{text:"Aggressive cooling: target core temp <39°C within 30 min (prevents end-organ damage)",nodeId:"hs-cooling-endpoint"},{text:"Evaporative cooling: mist + fans (practical ED method if immersion unavailable, ~0.1°C/min)",nodeId:"hs-evaporative"},{text:"Ice water immersion if available (gold standard, ~0.2°C/min) - stop at 38.5-39°C",nodeId:"hs-immersion"},{text:"Cold IV saline 500-1000 mL (4°C) + ice packs to groin/axillae/neck",nodeId:"hs-ice-packs"},{text:"Benzodiazepines for seizures (lorazepam 0.1 mg/kg IV, max 4 mg)",nodeId:"hs-seizure-rx"},{text:"Avoid antipyretics (acetaminophen/NSAIDs) - ineffective, thermoregulatory setpoint is normal",nodeId:"hs-ice-packs"},{text:"Monitor for rhabdomyolysis: CK, myoglobin, aggressive IVF if CK >5000",nodeId:"hs-rhabdo"},{text:"Check DIC labs: PT/INR, fibrinogen, platelets (common complication)",nodeId:"hs-coags"}],e=[{num:1,text:"Farkas J. Heat stroke. Internet Book of Critical Care (EMCrit/IBCC). September 2024."},{num:2,text:"Lipman GS, Gaudio FG, et al. Wilderness Medical Society Clinical Practice Guidelines for the Prevention and Treatment of Heat Illness: 2019 Update. Wilderness Environ Med. 2019;30(4S):S33-S46."},{num:3,text:"Leon LR, Bouchama A. Heat stroke. Compr Physiol. 2015;5(2):611-647."},{num:4,text:"Epstein Y, Yanovich R. Heatstroke. N Engl J Med. 2019;380(25):2449-2459."},{num:5,text:"Casa DJ, McDermott BP, Lee EC, et al. Cold water immersion: the gold standard for exertional heatstroke treatment. Exerc Sport Sci Rev. 2007;35(3):141-149."},{num:6,text:"Bouchama A, Knochel JP. Heat stroke. N Engl J Med. 2002;346(25):1978-1988."}];export{b as HEAT_STROKE_NODE_COUNT,a as HEAT_STROKE_NODES,c as HEAT_STROKE_MODULE_LABELS,d as HEAT_STROKE_CRITICAL_ACTIONS,e as HEAT_STROKE_CITATIONS};
