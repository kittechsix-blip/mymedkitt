import"./shared-5v15kf1h.js";var a=[{text:"Measure core temperature with esophageal or rectal probe",nodeId:"hypo-start"},{text:'Remember: "No one is dead until they are WARM and dead"',nodeId:"hypo-start"},{text:"Remove wet clothing and prevent further heat loss immediately",nodeId:"hypo-moderate-mgmt"},{text:"Give warm IV fluids (40-42°C) via Level 1 or Ranger",nodeId:"hypo-moderate-mgmt"},{text:"Start active rewarming with Bair Hugger, warm blankets, heated humidified O2",nodeId:"hypo-moderate-mgmt"},{text:"Avoid defibrillation if temp <30°C (J-wave VF is refractory)",nodeId:"hypo-arrest-decision"},{text:"Continue CPR during rewarming (may need hours of CPR)",nodeId:"hypo-arrest-cpr"},{text:"Activate ECMO for cardiac arrest with temp <28°C (best survival)",nodeId:"hypo-arrest-ecmo-decision"},{text:"Calculate HOPE score to guide ECMO futility (K+ >12, asphyxia, trauma)",nodeId:"hypo-arrest-ecmo-decision"}],b=[{id:"hypo-start",type:"info",module:1,title:"Accidental Hypothermia",body:`**Definition:** Core temperature <35°C (95°F) due to environmental exposure.

**"No one is dead until they are WARM and dead."**

Remarkable survivals documented:
- Lowest survivor (accidental hypothermia): **11.8°C** (53.2°F) — per ERC 2025
- Lowest survivor (induced hypothermia): **4.0°C**
- Longest CPR with intact neuro survival: **6 hours 52 minutes**

**Key principle:** Hypothermia is PROTECTIVE if it occurs BEFORE cardiac arrest. Cold brain = reduced metabolic demand = prolonged tolerance to ischemia. [1][2][3]`,citation:[1,2,3],calculatorLinks:[{id:"hypo-temp-convert",label:"Temp Converter"},{id:"hypo-key-temps",label:"Key Temperatures"},{id:"hypo-swiss-stage",label:"Swiss Staging"},{id:"hypo-hope-score",label:"HOPE Score"},{id:"hypo-resus-criteria",label:"Resus Criteria"},{id:"hypo-rewarming",label:"Rewarming Guide"},{id:"hypo-ecmo-transport",label:"ECMO Transport"}],next:"hypo-temp-measurement",summary:"Core temp measurement is essential — peripheral thermometers are unreliable in hypothermia",safetyLevel:"warning"},{id:"hypo-temp-measurement",type:"info",module:1,title:"Temperature Measurement",body:`**Accurate core temperature is ESSENTIAL** — guides all decisions.

**Preferred (most accurate):**
- **Esophageal probe** — gold standard in intubated patients
- **Rectal probe** — acceptable, but lags during rapid temp changes
- **Bladder probe** — acceptable

**DO NOT USE:**
- Oral thermometry (unreliable)
- Axillary (unreliable)
- Temporal/forehead (grossly inaccurate)
- Tympanic (may be falsely low if ear frozen)

**If no core temp available:** Use Swiss Staging System based on clinical signs. [1][2][3]`,citation:[1,2,3],next:"hypo-classify",summary:"Esophageal or bladder probe for core temp — rectal temp lags behind core by 15-30 min",skippable:!0},{id:"hypo-classify",type:"question",module:1,title:"Severity Classification",body:`**Temperature-based classification:**

| Severity | Temperature | Features |
|----------|-------------|----------|
| **Mild** | 32-35°C (90-95°F) | Conscious, shivering |
| **Moderate** | 28-32°C (82-90°F) | Altered LOC, shivering stops |
| **Severe** | 24-28°C (75-82°F) | Unconscious, VS present |
| **Profound** | <24°C (<75°F) | No vital signs |

**Key sign:** Shivering typically STOPS below 30-32°C. If patient is shivering → temp likely >30°C.

What is the patient's status? [1][2][3]`,images:[{src:"images/hypothermia/osborn-j-waves.jpg",alt:"ECG strip showing prominent Osborn J waves — positive deflection at the J-point in a hypothermic patient",caption:"Hypothermia ECG — Osborn (J) waves: positive deflection at the J-point. Amplitude correlates with degree of hypothermia. (CC BY 3.0)"}],citation:[1,2,3],options:[{label:"Mild (32-35°C) — alert, shivering",description:"Conscious, shivering present",next:"hypo-mild-mgmt"},{label:"Moderate (28-32°C) — altered, no shivering",description:"Impaired consciousness, bradycardia",next:"hypo-moderate-mgmt",urgency:"urgent"},{label:"Severe/Profound (<28°C) — unconscious",description:"Unresponsive, minimal vital signs",next:"hypo-severe-mgmt",urgency:"critical"},{label:"Cardiac arrest — pulseless",description:"No pulse or other signs of life after a check of up to 1 minute",next:"hypo-arrest-decision",urgency:"critical"}],summary:"Mild 32-35°C, moderate 28-32°C, severe <28°C — management escalates with severity"},{id:"hypo-arrest-decision",type:"info",module:2,title:"Hypothermic Cardiac Arrest",body:`**Check pulse for 30-45 seconds** — pulse may be very slow and difficult to detect.

**Before starting CPR, check for HARD CONTRAINDICATIONS:**

**DO NOT RESUSCITATE if:**
- ❌ Chest wall frozen solid (incompressible)
- ❌ Obvious lethal injuries (decapitation, truncal transection)
- ❌ Decomposition
- ❌ Avalanche burial >35 min WITH airway packed with snow AND asystole
- ❌ Potassium >12 mEq/L (no survivors)

**These are NOT contraindications:**
- ✓ Muscular rigidity
- ✓ Fixed/dilated pupils
- ✓ Prolonged down time
- ✓ Very low temperature [1][2][4]`,citation:[1,2,4],next:"hypo-arrest-contraindications",summary:"Hypothermic arrest: do NOT declare dead until warm and dead (core temp >32°C) — prolonged CPR indicated",safetyLevel:"critical"},{id:"hypo-arrest-contraindications",type:"question",module:2,title:"Resuscitation Decision",body:`**Critical question:** Did hypothermia occur BEFORE or AFTER cardiac arrest?

- **Hypothermia BEFORE arrest** → PROTECTIVE → aggressive resuscitation indicated
- **Arrest BEFORE hypothermia** → NOT protective → standard futility criteria apply

**Potassium thresholds:**
| K+ Level | Action |
|----------|--------|
| <10 mEq/L | Proceed with aggressive resuscitation |
| ≤12 mEq/L | Continue resuscitation; calculate HOPE score for every ECLS candidate (do not triage on K+ alone) |
| >12 mEq/L | **Futile** — no documented survivors |

**Caveat:** Rule out hemolysis artifact before using K+ for termination. [1][2][4][5]`,citation:[1,2,4,5],options:[{label:"No hard contraindications — proceed with resuscitation",description:"No frozen chest, K+ <12, hypothermia-first scenario",next:"hypo-arrest-cpr",urgency:"critical"},{label:"Hard contraindication present",description:"Frozen chest, lethal injury, K+ >12, or avalanche >60 min with snow-packed airway and asystole",next:"hypo-futile"}],summary:"Contraindications to resuscitation: obviously lethal injuries, frozen chest (incompressible), DNR, or K+ >12",safetyLevel:"critical"},{id:"hypo-futile",type:"result",module:2,title:"Resuscitation Not Indicated",body:`**Hard contraindication to resuscitation identified.**

**Criteria met for termination/non-initiation:**
- Chest wall frozen and incompressible, OR
- Obvious lethal injury, OR
- Signs of prolonged death (decomposition), OR
- Avalanche >60 min + snow-packed airway + asystole, OR
- K+ >12 mEq/L (confirmed, non-hemolyzed)

**Documentation:** Document specific contraindication and clinical reasoning.

**Family communication:** Despite remarkable survival stories in hypothermia, specific criteria indicate resuscitation would not be successful in this case.`,recommendation:"Resuscitation not indicated due to confirmed futility criteria.",confidence:"definitive",citation:[1,2,4],summary:"K+ >12 mmol/L is incompatible with life in hypothermia — reasonable to terminate resuscitation",safetyLevel:"critical"},{id:"hypo-arrest-cpr",type:"info",module:3,title:"CPR in Hypothermic Arrest",body:`**Start CPR immediately if no hard contraindications.**

**CPR modifications:**
- Standard compression rate and depth
- **Mechanical CPR strongly preferred** for prolonged resuscitation/transport
- **Intermittent CPR acceptable** if continuous not possible (unique to hypothermia)

**Gentle handling:**
- Physical manipulation can precipitate VF
- Move patient horizontally
- Avoid rough movements

**Rhythm check:**
- VF/VT → Attempt defibrillation (see next)
- Asystole/PEA → Continue CPR, focus on rewarming [1][2][3][4]`,citation:[1,2,3,4],next:"hypo-arrest-defib",summary:"Start CPR; VF/pVT below 30°C: up to 3 shocks, then hold further shocks until core >30°C; withhold epinephrine below 30°C",safetyLevel:"critical"},{id:"hypo-arrest-defib",type:"info",module:3,title:"Defibrillation in Hypothermia",body:`**VF/VT detected → Attempt defibrillation**

**Temperature-based approach:**

| Core Temp | Defibrillation Strategy |
|-----------|------------------------|
| **<30°C** | Attempt 1-3 shocks max, then DEFER until rewarmed |
| **30-35°C** | Resume standard defibrillation attempts |
| **>35°C** | Standard ACLS |

**Why limit shocks below 30°C:**
- Severely hypothermic myocardium is refractory to defibrillation
- Repeated shocks unlikely to convert and may cause myocardial damage
- Energy better spent on rewarming

**European approach:** Maximum 3 shocks below 30°C, then wait for rewarming
**AHA approach:** May be reasonable to continue if no response [1][2][4]`,citation:[1,2,4],next:"hypo-arrest-drugs",summary:"VF/pVT below 30°C: up to 3 shocks, then delay further shocks until core temp >30°C — standard defibrillation above 30°C",safetyLevel:"critical"},{id:"hypo-arrest-drugs",type:"info",module:3,title:"Drug Therapy in Hypothermia",body:`**Drugs accumulate in hypothermia** — hepatic metabolism markedly reduced.

| Core Temp | Drug Strategy |
|-----------|---------------|
| **<30°C** | **WITHHOLD** all vasopressors and antiarrhythmics |
| **30-35°C** | **DOUBLE intervals** — epinephrine q6-10 min (not q3-5 min) |
| **≥35°C** | Standard ACLS dosing |

**Why withhold below 30°C:**
- Effects that last seconds at 37°C can last 5+ minutes at low temps
- Risk of drug toxicity when patient rewarms
- Focus should be on REWARMING, not drugs

**Vasopressors in non-arrest hypothermia:**
- Generally ineffective below 30°C
- Vasoconstriction impairs rewarming [1][2][3][4]`,citation:[1,2,3,4],next:"hypo-arrest-ecmo-decision",summary:"Withhold ACLS drugs until core temp >30°C — drugs accumulate and may cause toxicity",safetyLevel:"critical"},{id:"hypo-arrest-ecmo-decision",type:"question",module:3,title:"ECMO Decision",body:`**ECMO/Extracorporeal rewarming is GOLD STANDARD** for hypothermic cardiac arrest.

**Survival benefit:** no randomized trials. Observational series report 20-100% survival to discharge after ECLS rewarming, most survivors with good neurological outcome (CPC 1-2). Use the HOPE score for the individual estimate.

**ECMO indicated if:**
- Core temp <30-32°C
- No confirmed death BEFORE cooling
- K+ <12 mEq/L
- No unsurvivable injuries
- HOPE score suggests reasonable survival

**Calculate HOPE score before transport decision.**

**Is ECMO available?** [1][2][4][5]`,citation:[1,2,4,5],options:[{label:"ECMO available — initiate transport",description:"ECMO center accessible",next:"hypo-ecmo-transport",urgency:"critical"},{label:"No ECMO — use alternative rewarming",description:"ECMO not available or patient not candidate",next:"hypo-invasive-rewarming",urgency:"critical"}],summary:"ECMO for hypothermic arrest with no signs of life and K+ <12 — best outcomes for rewarming"},{id:"hypo-ecmo-transport",type:"info",module:4,title:"ECMO Transport Protocol",body:`**Transport to ECMO center EVEN IF NOT CLOSEST HOSPITAL.**

**Pre-transport:**
1. Calculate HOPE score (≥10% survival → proceed)
2. Obtain K+ (must be <12 mEq/L)
3. Activate ECMO team at receiving center
4. Apply mechanical CPR device if available

**During transport:**
- **Continuous CPR** — do not stop for loading/unloading
- **Mechanical CPR preferred** — consistent quality during movement
- **Horizontal positioning** — avoid orthostatic stress
- **Gentle handling** — rough movement can precipitate VF
- **Begin rewarming** — warm IV fluids, heated blankets to TRUNK only [1][2][4][5]`,citation:[1,2,4,5],next:"hypo-transport-details",summary:"Transport to ECMO center with continuous CPR — coordinate with receiving center early",safetyLevel:"critical"},{id:"hypo-transport-details",type:"info",module:4,title:"Transport Checklist",body:`**ECMO Transport Checklist:**

☐ **HOPE score calculated** — document survival probability
☐ **K+ confirmed <12 mEq/L** — non-hemolyzed sample
☐ **ECMO team notified** — ETA and patient status
☐ **Mechanical CPR applied** — LUCAS, AutoPulse, or similar
☐ **Core temp probe in place** — continuous monitoring
☐ **Warm IV fluids running** — 40-42°C crystalloid
☐ **Heated blankets to trunk** — avoid extremities (afterdrop risk)
☐ **Patient secured horizontally**
☐ **Team briefed** — continuous CPR, gentle handling

**DO NOT rewarm extremities** — cold blood return causes afterdrop and arrhythmias. [1][2][4][5]`,citation:[1,2,4,5],next:"hypo-transport-continue",summary:"Transport checklist: continuous CPR, warm IV fluids, core temp monitoring, receiving team notified",skippable:!0},{id:"hypo-transport-continue",type:"info",module:4,title:"During Transport",body:`**Continuous CPR is critical** — but intermittent is acceptable if continuous impossible.

**Monitor for:**
- VF conversion (pause briefly to check rhythm)
- ROSC (check pulse q5 min during CPR pauses)
- Core temp changes

**If ROSC during transport:**
- Continue rewarming
- Standard post-arrest care
- Still transport to ECMO center (may need ECMO for rewarming or cardiogenic shock)

**Arriving at ECMO center:**
- Handoff to ECMO team
- Provide HOPE score, K+, down time, CPR quality
- ECMO cannulation proceeds under ongoing CPR [1][2][4][5]`,citation:[1,2,4,5],next:"hypo-ecmo-rewarming",summary:"Continue CPR during transport — mechanical CPR device (LUCAS) preferred for transport",skippable:!0},{id:"hypo-ecmo-rewarming",type:"info",module:4,title:"ECMO Rewarming",body:`**VA-ECMO rewarming protocol:**

**Rewarming rate:** target ≤5°C/hour (slower rewarming, about 2°C/hour, may improve neurologic survival)

**Target:** Core temp 32-34°C initially, then slow to 36-37°C

**During ECMO rewarming:**
- Monitor K+ frequently (shifts out of cells during rewarming)
- Watch for reperfusion injury
- Anticipate coagulopathy correction as temp normalizes
- Gradual weaning as cardiac function recovers

**Post-ECMO:**
- Targeted temperature management per post-arrest protocols
- Neuro-prognostication delayed ≥72 hours
- Many patients recover excellent neurological function [1][4][5]`,citation:[1,4,5],next:"hypo-disposition",summary:"ECMO is gold standard for hypothermic arrest — rewarm at ≤5°C/hour with circulatory support",safetyLevel:"critical"},{id:"hypo-invasive-rewarming",type:"info",module:3,title:"Invasive Rewarming (No ECMO)",body:`**When ECMO unavailable, use aggressive invasive techniques:**

**Thoracic lavage (most effective non-ECMO method):**
- Rewarming rate: 3-6°C/hour
- Bilateral chest tubes
- Instill 300-500 mL warmed (42°C) crystalloid via anterior tube
- Drain via posterolateral tube
- Cycle q15 min or continuous flow

**Peritoneal lavage:**
- Rewarming rate: 3-4°C/hour
- 40-42°C crystalloid
- Continuous or intermittent drainage

**Combine with:**
- Warm IV fluids (40-43°C)
- Heated humidified O2
- Active external warming to TRUNK [1][2][3]`,citation:[1,2,3],next:"hypo-thoracic-lavage",summary:"Invasive rewarming without ECMO: warm IV fluids 42°C, bladder lavage, thoracic lavage",skippable:!0},{id:"hypo-thoracic-lavage",type:"info",module:3,title:"Thoracic Lavage Technique",body:`**Procedure:**

1. **Bilateral chest tube insertion**
   - Anterior tube (2nd-3rd ICS MCL) for INSTILLATION
   - Posterolateral tube (5th ICS MAL) for DRAINAGE

2. **Fluid preparation**
   - Warm crystalloid to 42°C (use fluid warmer or microwave)
   - LR or NS acceptable

3. **Instillation**
   - Infuse 300-500 mL via anterior tube
   - Clamp for 15 minutes
   - Unclamp and drain via posterior tube
   - Repeat cycle

4. **Alternative: continuous flow**
   - Requires two-tube system per hemithorax
   - Higher flow rates possible

**Monitor:** Core temp, chest tube output, lung sounds [1][2][3]`,citation:[1,2,3],next:"hypo-arrest-terminate",summary:"Thoracic lavage: 2 chest tubes in the SAME hemithorax (anterior in, posterolateral out), 42°C crystalloid — rewarming rate variable (about 3°C/h)",skippable:!0},{id:"hypo-arrest-terminate",type:"info",module:3,title:"Termination of Resuscitation",body:`**When to stop resuscitation:**

**Continue CPR until:**
- ROSC achieved, OR
- **Core temp ≥32°C with persistent asystole** = can consider termination, OR
- K+ confirmed >12 mEq/L during resuscitation, OR
- Other contraindication identified

**"Warm and dead" = 32°C minimum**

**Do NOT terminate based on:**
- Prolonged down time alone
- Fixed/dilated pupils
- Muscular rigidity
- Multiple failed defibrillations (while still cold)

**Documentation:** Core temp at termination, total resuscitation time, reason for termination. [1][2][4]`,citation:[1,2,4],next:"hypo-disposition",summary:"Terminate resuscitation if K+ >12, incompressible chest, or obvious lethal injuries",safetyLevel:"critical"},{id:"hypo-mild-mgmt",type:"info",module:6,title:"Mild Hypothermia (32-35°C)",body:`**Swiss Stage HT-I: Alert, shivering**

**Management:**
- Remove wet clothing
- Warm, dry environment
- Warm blankets (passive rewarming)
- Warm oral fluids if alert and protecting airway
- Active external warming if slow progress

**Rewarming rate:** 0.5-2°C/hour with passive measures

**Monitoring:**
- Core temp q30-60 min
- Cardiac monitor (watch for arrhythmias)
- Mental status

**Disposition:** May discharge if rewarmed, stable, and cause addressed. [1][2][3]`,citation:[1,2,3],treatment:{firstLine:{drug:"Passive rewarming",dose:"Warm blankets, warm environment",route:"External",frequency:"Continuous",duration:"Until core temp >35°C",notes:"Add active external warming if not improving in 1-2 hours."},monitoring:"Core temp q30-60 min, cardiac monitoring, serial neuro checks."},next:"hypo-mild-monitoring",summary:"Mild (32-35°C): passive external rewarming, warm blankets, warm environment, warm PO fluids"},{id:"hypo-mild-monitoring",type:"question",module:6,title:"Mild Hypothermia Response",body:`**Assess response to passive rewarming:**

Good response:
- Shivering effective
- Core temp rising 0.5-1°C/hour
- Improving mental status

Poor response:
- Shivering ineffective or absent
- Temp not rising
- Deteriorating mental status
- Developing arrhythmias [1][2][3]`,citation:[1,2,3],options:[{label:"Good response — continue passive rewarming",description:"Temp rising, shivering effective",next:"hypo-mild-dispo"},{label:"Poor response — escalate to active rewarming",description:"Temp not improving, deteriorating",next:"hypo-moderate-mgmt",urgency:"urgent"}],summary:"Monitor during rewarming: serial core temp, ECG, glucose, electrolytes — watch for arrhythmias"},{id:"hypo-mild-dispo",type:"result",module:6,title:"Mild Hypothermia — Discharge Criteria",body:`**May consider discharge if:**
- Core temp normalized (>36°C)
- Mental status normal
- Ambulating safely
- No arrhythmias
- Underlying cause identified and addressed
- Safe environment to return to
- Reliable follow-up

**Admit if:**
- Elderly or comorbid
- Underlying illness (sepsis, intoxication, endocrine)
- Social concerns (homelessness, abuse)
- Unable to rewarm adequately`,recommendation:"Mild hypothermia with good response — may discharge if criteria met.",confidence:"recommended",citation:[1,2,3],summary:"Discharge mild hypothermia if rewarmed >36°C, normal ECG, stable vitals, warm safe environment"},{id:"hypo-moderate-mgmt",type:"info",module:6,title:"Moderate Hypothermia (28-32°C)",body:`**Swiss Stage HT-II: Altered consciousness, shivering stopped**

**HIGH ARRHYTHMIA RISK — handle gently!**

**Management:**
- Remove wet clothing (cut off, avoid excessive movement)
- Horizontal positioning
- Cardiac monitoring (anticipate bradycardia, AF)
- Active external rewarming (forced air warming preferred)
- Warm IV fluids (40-43°C crystalloid)
- Heated humidified O2 via HFNC or ventilator

**Rewarming rate:** 1-3°C/hour

**Avoid:**
- Rough handling
- Cold IV fluids
- Rewarming extremities before trunk [1][2][3]`,citation:[1,2,3],treatment:{firstLine:{drug:"Active external rewarming",dose:"Forced air warming (Bair Hugger) to trunk",route:"External",frequency:"Continuous",duration:"Until core temp >35°C",notes:"Avoid warming extremities — causes afterdrop."},alternatives:{drug:"Warm IV fluids",dose:"40-43°C crystalloid, 500-1000 mL",route:"IV",frequency:"Bolus then maintenance",duration:"Until rewarmed",notes:"Use fluid warmer. Adds ~0.5-1°C/hour rewarming."},monitoring:"Continuous cardiac monitor, core temp q15-30 min, K+."},next:"hypo-moderate-complications",summary:"Moderate (28-32°C): active external rewarming — Bair Hugger, warm IV fluids (42°C), continuous monitoring"},{id:"hypo-moderate-complications",type:"info",module:6,title:"Complications to Anticipate",body:`**ECG changes:**
- Sinus bradycardia (universal)
- Prolonged PR, QRS, QT
- J waves (Osborn waves) — pathognomonic below 32°C
- Atrial fibrillation (common)
- VF risk increases as QRS widens

**Coagulopathy:**
- Platelet dysfunction + enzyme inhibition below 35°C
- Lab PT/aPTT run at 37°C — won't detect hypothermic coagulopathy
- Primary treatment: REWARM

**Electrolytes:**
- Cooling: Hypokalemia (intracellular shift), hyperglycemia
- Rewarming: **HYPERKALEMIA** (K+ shifts back out)
- **Do NOT aggressively replace K+ during hypothermia!** [1][2][3]`,citation:[1,2,3],next:"hypo-moderate-dispo",summary:"Moderate hypothermia complications: afterdrop, rewarming arrhythmias, coagulopathy — handle gently",safetyLevel:"warning"},{id:"hypo-moderate-dispo",type:"result",module:6,title:"Moderate Hypothermia — Disposition",body:`**All moderate hypothermia patients require admission.**

**ICU admission if:**
- Arrhythmias
- Hemodynamic instability
- Requiring invasive rewarming
- Significant comorbidities

**Telemetry admission if:**
- Stable hemodynamics
- Responding to active external rewarming
- No significant arrhythmias

**Workup for underlying cause:**
- Toxicology screen
- TSH, cortisol
- Blood glucose
- Infection workup if indicated
- Social assessment [1][2][3]`,recommendation:"Admit all moderate hypothermia patients. ICU if unstable or arrhythmias.",confidence:"definitive",citation:[1,2,3],summary:"Admit all moderate hypothermia for monitoring — ICU if arrhythmias or complications"},{id:"hypo-severe-mgmt",type:"info",module:6,title:"Severe Hypothermia (<28°C)",body:`**Swiss Stage HT-III: Unconscious, vital signs present**

**EXTREME VF RISK — handle as if "cardiac time bomb"**

**Immediate management:**
- Minimize all movement
- Horizontal positioning only
- Continuous cardiac monitoring
- Secure airway if GCS ≤8 (RSI acceptable, ketamine preferred)
- Active internal rewarming required

**If hemodynamically stable:**
- Warm IV fluids + heated O2 + forced air warming
- Prepare for ECMO if available

**If hemodynamically unstable:**
- ECMO strongly preferred
- If no ECMO: thoracic lavage + peritoneal lavage [1][2][3][4]`,citation:[1,2,3,4],next:"hypo-severe-decision",summary:"Severe (<28°C): active internal rewarming, handle extremely gently — rough movement triggers VF",safetyLevel:"critical"},{id:"hypo-severe-decision",type:"question",module:6,title:"Severe Hypothermia — ECMO Decision",body:`**ECMO provides:**
- Fastest rewarming (6-10°C/hour)
- Circulatory support
- Ability to continue if arrest occurs

**Consider ECMO transfer if:**
- Core temp <28°C
- Hemodynamically unstable
- Not responding to standard rewarming
- High risk of imminent arrest

**ECMO available and patient candidate?** [1][2][4][5]`,citation:[1,2,4,5],options:[{label:"Transfer for ECMO",description:"ECMO available, patient is candidate",next:"hypo-ecmo-transport",urgency:"critical"},{label:"Continue non-ECMO rewarming",description:"ECMO not available or patient not candidate",next:"hypo-invasive-rewarming",urgency:"critical"},{label:"Patient arrested during evaluation",description:"Lost pulse",next:"hypo-arrest-decision",urgency:"critical"}],summary:"ECMO for unstable severe hypothermia — invasive rewarming if ECMO unavailable"},{id:"hypo-disposition",type:"result",module:6,title:"Post-Rewarming Care",body:`**After successful rewarming:**

**ICU admission for:**
- Post-arrest care (TTM protocols)
- Required ECMO/mechanical support
- Significant organ dysfunction
- Persistent arrhythmias

**Monitoring:**
- Delayed neuro-prognostication (≥72 hours post-arrest)
- Serial K+ (rewarming hyperkalemia)
- Coagulation parameters
- Renal function (rhabdo risk)

**Workup underlying cause:**
- Intoxication (EtOH, drugs)
- Infection/sepsis
- Endocrine (hypothyroid, adrenal insufficiency)
- Trauma
- Social factors (homelessness, elder abuse)

**Remarkable recoveries possible** — many hypothermia survivors have excellent neurological outcomes. [1][2][3][4]`,recommendation:"ICU admission for post-rewarming monitoring. Investigate underlying cause. Delayed neuro-prognostication.",confidence:"definitive",citation:[1,2,3,4],summary:"ICU for moderate-severe hypothermia. Discharge mild only if reliable follow-up and warm environment"}],c=["Recognition & Classification","Resuscitation Decisions","Cardiac Arrest Management","ECMO Transport","Non-ECMO Rewarming","Non-Arrest Management"],d=32,e=[{num:1,text:"Paal P, et al. Accidental hypothermia-an update. Scand J Trauma Resusc Emerg Med. 2016;24(1):111. Wilderness Medical Society Practice Guidelines."},{num:2,text:"Brown DJ, et al. Accidental Hypothermia. N Engl J Med. 2012;367:1930-1938."},{num:3,text:"Farkas J. Hypothermia. EMCrit IBCC. 2024. https://emcrit.org/ibcc/hypothermia/"},{num:4,text:"Lott C, et al. European Resuscitation Council Guidelines 2021: Cardiac arrest in special circumstances. Resuscitation. 2021;161:152-219."},{num:5,text:"Pasquier M, et al. Hypothermia outcome prediction after extracorporeal life support for hypothermic cardiac arrest (HOPE). Resuscitation. 2018;126:58-64."}];export{d as HYPOTHERMIA_NODE_COUNT,b as HYPOTHERMIA_NODES,c as HYPOTHERMIA_MODULE_LABELS,a as HYPOTHERMIA_CRITICAL_ACTIONS,e as HYPOTHERMIA_CITATIONS};
