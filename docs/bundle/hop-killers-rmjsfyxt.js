import"./shared-wvd4rcy7.js";var b=[{text:"Screen all critical intubations for HOp killers",nodeId:"hop-screen"},{text:"Hypotension: push-dose pressors + ketamine induction",nodeId:"hop-hypotension-intro"},{text:"Hypoxemia: preoxygenate with PEEP, consider awake intubation",nodeId:"hop-hypoxia-intro"},{text:"Severe acidosis: delay intubation if possible, correct first",nodeId:"hop-acidosis-intro"},{text:"RV failure: avoid PPV, maintain preload and BP",nodeId:"hop-rv-intro"},{text:"Hyperkalemia: avoid sux, treat before intubation",nodeId:"hop-metabolic-intro"},{text:"Elevated ICP: head up, normocarbia, prevent hypotension",nodeId:"hop-icp-intro"},{text:"Prepare for arrest in all physiologically difficult airways",nodeId:"hop-start"}],a=[{id:"hop-start",type:"info",module:1,title:"HOP Killers: Pre-Intubation Assessment",body:`**Physiologically Difficult Airway:** Standard RSI can kill patients with unstable physiology.

**The Original HOp Triad (Weingart):**
- **H**ypotension
- **O**xygenation failure (hypoxemia)
- **p**H (severe acidosis)

**Expanded Killers:**
- Right Heart Failure (PE, pulmonary HTN)
- Metabolic (hyperkalemia)
- Elevated ICP

**Why Standard RSI Kills:**
1. Sedatives drop SVR and sympathetic tone
2. PPV drops preload and cardiac output
3. Apnea loses respiratory compensation
4. Paralysis prevents self-rescue

**Key stat:** 40% of ED/ICU intubations complicated by hypoxemia, hypotension, or arrest. [1]`,citation:[1],calculatorLinks:[{id:"hop-hypotensive-intubation",label:"Hypotensive Intubation Guide"}],next:"hop-screen",summary:"Screen for 6 peri-intubation killers BEFORE RSI: hypotension, hypoxia, acidosis, RV failure, metabolic, ICP",safetyLevel:"critical"},{id:"hop-screen",type:"question",module:1,title:"Screen for Killers",body:`**Before any high-risk intubation, screen systematically:**

| Question | Threshold | Killer |
|----------|-----------|--------|
| What is the SBP? | < 100 mmHg | Hypotension |
| What is the SpO2? | < 93% on O2 | Hypoxemia |
| What is the pH? | < 7.2 | Severe Acidosis |
| Signs of RV failure? | JVD + hypotension | RV Failure |
| What is the K+? | > 5.5 mEq/L | Metabolic |
| Concern for elevated ICP? | TBI, herniation | Elevated ICP |

**Which killer(s) are present?**

*Note: Many critically ill patients have MULTIPLE killers. Address all.*`,citation:[1,2],options:[{label:"Hypotension (SBP < 100)",description:"Shock state, on pressors, volume depleted",next:"hop-hypotension-intro",urgency:"urgent"},{label:"Hypoxemia (SpO2 < 93% on O2)",description:"ARDS, pneumonia, shunt physiology",next:"hop-hypoxia-intro",urgency:"urgent"},{label:"Severe Acidosis (pH < 7.2)",description:"DKA, sepsis, toxic ingestion",next:"hop-acidosis-intro",urgency:"urgent"},{label:"Right Heart Failure",description:"PE, pulmonary hypertension, cor pulmonale",next:"hop-rv-intro",urgency:"critical"},{label:"Metabolic (K+ > 5.5)",description:"Renal failure, rhabdo, crush injury",next:"hop-metabolic-intro",urgency:"urgent"},{label:"Elevated ICP",description:"TBI, ICH, herniation signs",next:"hop-icp-intro",urgency:"urgent"},{label:"Multiple Killers Present",description:"More than one physiologic derangement",next:"hop-multi-killer",urgency:"critical"}],summary:"Systematic assessment: BP, SpO2, pH, RV function, K+/Ca2+, ICP signs — fix BEFORE paralysis",safetyLevel:"critical"},{id:"hop-multi-killer",type:"info",module:1,title:"Multiple Simultaneous Killers",body:`**Common Multi-Killer Scenarios:**

| Scenario | Killers | Key Approach |
|----------|---------|-------------|
| **Septic shock + ARDS** | Hypotension + Hypoxia | ROCKETamine + DSI + push pressors |
| **DKA + respiratory failure** | Acidosis + Hypoxia | VAPOX + high RR vent settings |
| **Massive PE** | Hypoxia + RV + Hypotension | Awake if possible, pressors, low PEEP |
| **TBI + hemorrhage** | ICP + Hypotension | Ketamine, aggressive BP support |
| **Renal failure + pneumonia** | Metabolic + Hypoxia + Acidosis | Rocuronium only, treat K+ first |

**Prioritization:**
1. Address immediate life threats
2. Stabilize hemodynamics (push pressors ready)
3. Optimize oxygenation (DSI if needed)
4. Address metabolic derangements
5. Then proceed to modified RSI

**Use toolbar calculators for each specific killer.**`,citation:[1],calculatorLinks:[{id:"hop-hypotensive-intubation",label:"Hypotensive Guide"},{id:"hop-hypoxic-intubation",label:"Hypoxic Guide"},{id:"hop-acidotic-intubation",label:"Acidotic Guide"}],next:"hop-screen",summary:"Multiple killers present = highest risk — address each systematically before induction",safetyLevel:"critical"},{id:"hop-hypotension-intro",type:"info",module:2,title:"Killer #1: Hypotension",body:`**Why RSI Kills the Hypotensive Patient:**

1. **Sedatives drop SVR** - Even ketamine can cause hypotension in catecholamine-depleted patients
2. **PPV drops preload** - Positive pressure reduces venous return
3. **Loss of sympathetic drive** - Critically ill patients rely on endogenous catecholamines

**High-Risk Patients:**
- Septic shock (vasodilated, preload-dependent)
- Hemorrhagic shock (hypovolemic)
- Cardiogenic shock (pump failure)
- Neurogenic shock (loss of sympathetic tone)
- Already on vasopressors

**Key Stat:** Cardiac arrest 12% vs 3% in hypotensive vs normotensive intubations (p < 0.002). [2]`,citation:[2],calculatorLinks:[{id:"hop-hypotensive-intubation",label:"Hypotensive Intubation Calculator"}],next:"hop-hypotension-prep",summary:"Hypotension + induction agents = cardiac arrest risk — volume resuscitate and start pressors BEFORE RSI",safetyLevel:"critical"},{id:"hop-hypotension-prep",type:"info",module:2,title:"Pre-Intubation Resuscitation",body:`**Optimize BEFORE Intubation:**

| Target | Goal | Why |
|--------|------|-----|
| **MAP** | > 65 mmHg (ideally > 75) | Buffer for post-induction drop |
| **SBP** | > 140 mmHg | Provides hemodynamic reserve |
| **Volume** | 1-2L crystalloid if hypovolemic | Optimize preload |
| **Access** | 2 large-bore proximal IVs | Rapid fluid/pressor access |
| **Pressors** | Running BEFORE induction | Already infusing, not scrambling |

**IVC Collapsibility Index:**
- > 40-45% predicts post-induction hypotension
- High suspicion for preload dependence

**Never intubate unprepared - have push-dose pressors drawn and ready.**`,citation:[2,3],next:"hop-hypotension-rocketamine",summary:"Push-dose epinephrine ready, norepinephrine running, 500mL fluid bolus before blade touches lip",safetyLevel:"critical"},{id:"hop-hypotension-rocketamine",type:"info",module:2,title:"ROCKETamine Protocol",body:`**Shock Dose RSI: Dose sedatives LOW, paralytics HIGH**

| Medication | Standard Dose | Shock Dose | Notes |
|------------|---------------|------------|-------|
| [Ketamine](#/drug/ketamine/RSI induction) | 1-2 mg/kg | **0.5 mg/kg** | Add 0.5 mg/kg PRN until sedated |
| [Rocuronium](#/drug/rocuronium/RSI) | 1.0-1.2 mg/kg | **1.6 mg/kg** | Higher dose = faster onset, longer safe apnea |

**Why Ketamine?**
- Least cardio-depressant induction agent
- Maintains SVR via sympathetic stimulation
- BUT: In catecholamine-depleted patients, even ketamine can drop BP
- Reduce dose and have push-dose pressors ready

**Co-administer with induction:**
- Push-dose epinephrine 5 mcg IV with ketamine`,citation:[2,3],calculatorLinks:[{id:"hop-hypotensive-intubation",label:"Calculate Doses"}],next:"hop-hypotension-pressors",summary:"Rocketamine (ketamine + rocuronium) preserves hemodynamics — avoid propofol in hypotension",safetyLevel:"critical"},{id:"hop-hypotension-pressors",type:"info",module:2,title:"Push-Dose Pressors",body:`**Epinephrine (Preferred):**

**Preparation:**
1. Draw 1 mL cardiac epinephrine (1:10,000 = 100 mcg/mL)
2. Add to 9 mL NS in 10 mL syringe
3. Mix thoroughly
4. Final concentration: **10 mcg/mL**

**Dosing:**
- 0.5-2 mL (5-20 mcg) IV push q2-5 min PRN
- Prophylactic: 5 mcg (0.5 mL) with induction meds
- Onset: < 1 min | Duration: ~5 min

**Phenylephrine (if tachycardia a concern):**
- 1 mL (10 mg/mL) + 99 mL NS = 100 mcg/mL
- Dose: 50-200 mcg IV push q2-5 min

**NEVER give code-dose epinephrine (1 mg) to patients with a pulse!**`,citation:[2,3],next:"hop-hypotension-post",summary:"Push-dose epi 10-20 mcg q2-5min for post-induction hypotension — have vasopressor infusion ready",safetyLevel:"critical"},{id:"hop-hypotension-post",type:"result",module:2,title:"Post-Intubation Hypotension",body:`**Immediate Actions:**

1. **Start norepinephrine infusion immediately**
   - Can run peripherally via proximal IV up to 4 hours
   - Start 5-10 mcg/min, titrate to MAP > 65

2. **Continue push-dose pressors** as bridge while infusion takes effect

3. **Expedite central line** but do not delay vasopressors

4. **Consider volume** if truly hypovolemic (avoid in cardiogenic shock)

**Awake Intubation Alternative:**
- Consider for profound shock where any sedation may be fatal
- Topicalize with lidocaine (10 mL 4% spray oropharynx)
- Preserves endogenous catecholamines and spontaneous ventilation`,recommendation:"ROCKETamine (ketamine 0.5 mg/kg + rocuronium 1.6 mg/kg), push-dose epinephrine with induction, have vasopressor infusion primed.",confidence:"recommended",citation:[2,3],calculatorLinks:[{id:"hop-hypotensive-intubation",label:"Hypotensive Intubation Guide"}],summary:"Post-intubation MAP target ≥65 — immediate vasopressor bolus if BP drops after induction",safetyLevel:"critical"},{id:"hop-hypoxia-intro",type:"info",module:3,title:"Killer #2: Hypoxemia",body:`**Why RSI Kills the Hypoxic Patient:**

1. **Cannot tolerate apnea** - Shunt physiology (ARDS, pneumonia) = desaturation in seconds
2. **Cannot preoxygenate adequately** - Agitated hypoxic patients fight masks
3. **Desaturation during laryngoscopy** - Even brief attempts cause critical hypoxemia

**High-Risk Patients:**
- ARDS
- Severe pneumonia
- Pulmonary edema
- Morbid obesity
- Pulmonary embolism
- Any SpO2 < 93% despite supplemental O2

**Key Intervention:** Delayed Sequence Intubation (DSI)`,citation:[1,4],calculatorLinks:[{id:"hop-hypoxic-intubation",label:"NODESAT & DSI Calculator"}],next:"hop-hypoxia-nodesat",summary:"Desaturation during apneic period is the most common peri-intubation emergency",safetyLevel:"critical"},{id:"hop-hypoxia-nodesat",type:"info",module:3,title:"NODESAT Protocol",body:`**N-O-D-E-S-A-T:**

| Letter | Intervention | Details |
|--------|--------------|--------|
| **N** | Nasal O2 | 15 lpm NC or HFNC 60 lpm |
| **O** | Optimal positioning | Head elevated, ramped |
| **D** | Delayed Sequence Intubation | If patient won't cooperate |
| **E** | End-tidal CO2 | Baseline before paralysis |
| **S** | Suction ready | At hand, tested |
| **A** | Apneic oxygenation | NC stays on during laryngoscopy |
| **T** | Two-person BVM | For rescue ventilation |

**Rule of 15s (Preoxygenation):**
- NC at 15 lpm + NRB at 15 lpm
- OR NC at 15 lpm + CPAP/BiPAP up to 15 cmH2O
- Minimum 3 minutes preoxygenation if stable`,citation:[4,5],next:"hop-hypoxia-dsi",summary:"Preoxygenate for 3-5 min: NRB 15L + NC 15L (dual oxygenation) — target SpO2 >95% before paralysis",safetyLevel:"critical"},{id:"hop-hypoxia-dsi",type:"info",module:3,title:"Delayed Sequence Intubation (DSI)",body:`**Concept:** Procedural sedation for preoxygenation. The "procedure" IS effective preoxygenation.

**Indications:**
- Agitated/delirious hypoxic patient unable to tolerate mask
- SpO2 < 93% despite maximal preoxygenation attempts
- Patient fighting NIV/mask

**DSI Protocol:**
1. Push **ketamine 1-2 mg/kg IV** (or dexmedetomidine 1 mcg/kg over 10 min)
2. Wait 30-60 seconds for dissociation
3. Apply preoxygenation (NRB, CPAP, or NIV)
4. Continue for 2-3 minutes until SpO2 > 95%
5. Document baseline ETCO2
6. THEN push paralytic
7. Intubate after 45-60 seconds

**Key:** Often after sedation + NIV, parameters improve so much intubation can be AVOIDED.`,citation:[4,5],calculatorLinks:[{id:"hop-hypoxic-intubation",label:"DSI Protocol Calculator"}],next:"hop-hypoxia-apneic",summary:"Delayed sequence intubation: ketamine dissociation first, then preoxygenate the compliant patient"},{id:"hop-hypoxia-apneic",type:"info",module:3,title:"Apneic Oxygenation",body:`**Keep NC in place during laryngoscopy - this is the key intervention.**

| Method | Flow Rate | Evidence |
|--------|-----------|----------|
| Standard NC | 15 lpm | Effective, widely available |
| HFNC | 60 lpm | Longer safe apnea (11 vs 7 min), no superiority for preventing desaturation |

**HFNC Settings (if available):**
- Flow: 60 lpm
- FiO2: 100%
- Provides moderate PEEP + dead space washout

**Evidence for DSI:**
- RCT: Peri-intubation hypoxemia 8% (DSI) vs 35% (standard RSI), p < 0.001
- First-pass success: 83% vs 69%, p = 0.02
- Adjusted OR for hypoxemia with standard RSI: 6.8 (95% CI 2.8-16.5)`,citation:[4,5],next:"hop-hypoxia-result",summary:"NC at 15 L/min during apnea — extends safe apnea time by 3-5 minutes",skippable:!0},{id:"hop-hypoxia-result",type:"result",module:3,title:"Hypoxic Intubation Summary",body:`**NODESAT + DSI Summary:**

1. **Nasal cannula 15 lpm** - Leave on throughout
2. **Position head-up 20-30 degrees**
3. **DSI with ketamine** if patient not cooperating
4. **Preoxygenate 3+ minutes** to SpO2 > 95%
5. **Document ETCO2** before paralysis
6. **Push paralytic** only when adequately preoxygenated
7. **Apneic oxygenation** - NC stays on during attempt

**Post-Intubation:**
- Confirm with ETCO2
- Lung-protective ventilation (TV 6-8 mL/kg IBW)
- Titrate FiO2 to SpO2 92-96%

**If SpO2 drops during attempt:** Stop, BVM with PEEP, reoxygenate, then retry.`,recommendation:"DSI with ketamine, NODESAT protocol, apneic oxygenation with NC 15 lpm during laryngoscopy.",confidence:"recommended",citation:[4,5],calculatorLinks:[{id:"hop-hypoxic-intubation",label:"NODESAT Calculator"}],summary:"If SpO2 <93% during attempt: BVM ventilate, reposition, reattempt — abort if cannot ventilate",safetyLevel:"critical"},{id:"hop-acidosis-intro",type:"info",module:4,title:"Killer #3: Severe Acidosis",body:`**Why RSI Kills the Acidotic Patient:**

1. **Respiratory compensation lost during apnea** - CO2 rises 3-6 mmHg/min, pH crashes
2. **Even brief apnea is dangerous** - Seconds can worsen pH enough to cause dysrhythmias
3. **Post-intubation vent mismanagement** - Standard settings (RR 12, TV 500) do not maintain needed minute ventilation

**High-Risk Patients:**
- DKA (especially pH < 7.1)
- Sepsis with severe lactic acidosis
- Toxic ingestions (salicylates, methanol, ethylene glycol)
- Renal failure with metabolic acidosis
- Metformin-associated lactic acidosis

**pH Thresholds:**
- 7.2-7.3: Moderate risk
- 7.1-7.2: High risk - consider avoiding intubation
- < 7.1: Critical - intubation may be fatal`,citation:[1,6],calculatorLinks:[{id:"hop-acidotic-intubation",label:"Acidotic Intubation Calculator"}],next:"hop-acidosis-winters",summary:"Severe metabolic acidosis + apnea = lethal cardiac arrest — match pre-intubation minute ventilation",safetyLevel:"critical"},{id:"hop-acidosis-winters",type:"info",module:4,title:"Winter's Formula & Target MV",body:`**Calculate Expected Compensatory PaCO2:**

**Winter's Equation:**
\`\`\`
Expected PaCO2 = (1.5 x HCO3) + 8 (+/- 2)
\`\`\`

**Example: pH 6.9, HCO3 5 mEq/L**
- Expected PaCO2 = (1.5 x 5) + 8 = 15.5 mmHg
- Patient must maintain PaCO2 of 13-18 to compensate
- Standard vent settings (PaCO2 ~40) would be catastrophic

**Key Principle:**
Before intubating, know what PaCO2 the patient is maintaining and what minute ventilation you need to match it.

**TRY TO AVOID INTUBATION:**
- Even a short trial of NIV while treating underlying cause
- Many DKA patients improve dramatically within 1-2 hours`,citation:[1,6],calculatorLinks:[{id:"hop-acidotic-intubation",label:"Winter's Calculator"}],next:"hop-acidosis-vapox",summary:"Calculate expected PaCO2 with Winter's formula — post-intubation ventilator must match this",safetyLevel:"critical"},{id:"hop-acidosis-vapox",type:"info",module:4,title:"VAPOX Technique",body:`**Ventilator-Assisted Pre-Oxygenation:**

**Equipment:**
- ICU ventilator at bedside (NOT a BiPAP machine)
- NIV mask
- Someone who can adjust vent in real time

**Pre-Intubation Settings (Pseudo-NIV Phase):**

| Parameter | Setting | Rationale |
|-----------|---------|----------|
| Mode | SIMV | Allows spontaneous breaths |
| TV | 550 mL (8 mL/kg IBW) | Standard |
| FiO2 | 100% | Maximize oxygenation |
| Flow Rate | 30 lpm | Slow to prevent gastric insufflation |
| PSV | 5-15 cmH2O | Augments spontaneous breaths |
| PEEP | 5 cmH2O (↑ to 15 if SpO2 stable) | Maintain oxygenation |
| RR | **0** | Patient breathing spontaneously |

**Attach ETCO2 monitoring - document baseline value.**`,citation:[6],next:"hop-acidosis-induction",summary:"VAPOX: Vent to Avoid Peri-intubation Oxygen Desaturation and X-tra CO2 retention",skippable:!0},{id:"hop-acidosis-induction",type:"info",module:4,title:"During RSI - Apneic Phase",body:`**After pushing induction + paralytic:**

1. **Increase RR to 12** on ventilator
2. **Perform jaw thrust** to maintain airway
3. **Wait 45 seconds** for medication onset
4. **The ventilator is breathing for the patient** through the NIV mask during apneic window

**This is the key innovation:** You're not truly apneic because the vent is providing breaths through the mask while you wait for paralytic onset.

**Once intubated, immediately:**
- Increase RR to match pre-intubation hyperventilation
- Target ETCO2 at least as low as it was before intubation`,citation:[6],next:"hop-acidosis-vent",summary:"Ketamine preferred — avoid propofol (vasodilation worsens acidosis hemodynamics)"},{id:"hop-acidosis-vent",type:"result",module:4,title:"Post-Intubation Vent Settings",body:`**Immediately after tube placement:**

| Parameter | Setting | Notes |
|-----------|---------|-------|
| **RR** | **30 breaths/min** | Match pre-intubation hyperventilation |
| **TV** | 8 mL/kg IBW | Standard |
| **Flow Rate** | 60 lpm | Standard intubated setting |
| **FiO2** | 100% initially | Wean as tolerated |

**Target:** ETCO2 at least as low as it was before intubation

**GET ABG URGENTLY post-intubation** - Do not wait!

**Sodium Bicarbonate - Generally NOT Recommended:**
- Generates CO2 when buffering acid
- Patient cannot blow off additional CO2
- May worsen intracellular acidosis`,recommendation:"VAPOX technique, post-intubation RR 30, match pre-intubation ETCO2, urgent ABG.",confidence:"recommended",citation:[6],calculatorLinks:[{id:"hop-acidotic-intubation",label:"Vent Settings Calculator"}],summary:"Set RR 20-30 to match pre-intubation compensatory minute ventilation — never start at RR 12",safetyLevel:"critical"},{id:"hop-rv-intro",type:"info",module:5,title:"Killer #4: Right Heart Failure",body:`**Why RSI Kills the RV Failure Patient:**

1. **PPV increases RV afterload** - Positive intrathoracic pressure transmitted to pulmonary vasculature
2. **PPV drops RV preload** - Reduced venous return to already struggling RV
3. **Sedatives drop SVR** - RV perfusion depends on systemic pressure

**The RV Death Spiral:**
↑ RV afterload → RV dilation → Septal shift → ↓ LV filling → ↓ Cardiac output → ↓ Coronary perfusion → RV ischemia → Further RV dysfunction → Death

**High-Risk Patients:**
- Massive pulmonary embolism
- Known pulmonary hypertension
- Cor pulmonale
- Severe COPD with RV strain
- RV infarction`,citation:[1,7],calculatorLinks:[{id:"hop-rv-failure-intubation",label:"RV Failure Intubation Guide"}],next:"hop-rv-avoid",summary:"RV failure + positive pressure ventilation = cardiac arrest — minimize PEEP and intrathoracic pressure",safetyLevel:"critical"},{id:"hop-rv-avoid",type:"info",module:5,title:"Avoid Intubation If Possible",body:`**AVOID INTUBATION IF AT ALL POSSIBLE**

Intubation is truly a last resort in RV failure patients.

**First, try:**
- NIV/CPAP
- Basic airway maneuvers
- Treat underlying cause (thrombolytics for PE, diuresis)

**Avoid These (Worsen RV Failure):**

| Avoid | Why |
|-------|-----|
| **Hypoxia** | Pulmonary vasoconstriction |
| **Hypercarbia** | Pulmonary vasoconstriction |
| **Acidosis** | Pulmonary vasoconstriction |
| [Propofol](#/drug/propofol/RSI induction) | Drops SVR dramatically |
| **Excessive fluid** | Worsens RV distension |
| **High PEEP** | Increases RV afterload |

**Consider awake intubation** - Maintains spontaneous ventilation and endogenous catecholamines.`,citation:[7],next:"hop-rv-prep",summary:"Avoid hyperinflation, high PEEP, hypoxia, and acidosis — all worsen PVR and crash the RV",safetyLevel:"critical"},{id:"hop-rv-prep",type:"info",module:5,title:"Pre-Intubation Stabilization",body:`**If intubation unavoidable, stabilize first:**

| Intervention | Details | Rationale |
|--------------|---------|----------|
| **Vasopressors running** | Norepinephrine or epinephrine infusion | Maintain systemic pressure > pulmonary |
| **Push-dose pressors ready** | Epinephrine 10 mcg/mL syringes | Immediate hemodynamic support |
| **Avoid fluid boluses** | Most RV failure patients are volume OVERLOADED | Fluid may worsen RV distension |
| **Consider diuresis** | Paradoxically, removing fluid may improve output | Reduces septal bowing |
| **Correct hypoxia** | Supplemental O2 is a pulmonary vasodilator | Reduces PVR |
| **Correct acidosis** | BiPAP if needed | Acidosis increases PVR |

**Massive PE-Specific:** Consider thrombolytics BEFORE intubation if shock.`,citation:[7],calculatorLinks:[{id:"hop-rv-failure-intubation",label:"RV Failure Calculator"}],next:"hop-rv-induction",summary:"Start vasopressors before intubation, have push-dose epi ready, gentle BVM ventilation",safetyLevel:"critical"},{id:"hop-rv-induction",type:"info",module:5,title:"Induction Strategy",body:`**Awake Intubation Probably Preferred** - Maintains spontaneous ventilation and endogenous catecholamines.

**If RSI Required:**
- **Ketamine 0.5 mg/kg** (maintains SVR)
- **Vasopressors infusing BEFORE induction**
- **Push-dose epinephrine WITH induction meds**

**Pulmonary Vasodilators (consider immediately post-intubation):**

| Agent | Route | Dose | Notes |
|-------|-------|------|-------|
| **Inhaled nitric oxide** | Via ventilator | 20-40 ppm | Expensive but effective |
| **Inhaled epoprostenol** | Via ventilator | 50 ng/kg/min | Alternative to NO |
| **IV nitroglycerin** | Infusion | 0.5-3 mcg/kg/min, titrate | Systemic venodilator. ONLY if CVP is high AND MAP/SVR are adequate AND no severe hypoxemia. Do NOT start, and stop it, if hypotensive or vasopressor needs are rising. Never with sildenafil |`,citation:[7],next:"hop-rv-vent",summary:"Ketamine for RV failure — maintain SVR, avoid myocardial depression"},{id:"hop-rv-vent",type:"result",module:5,title:"Post-Intubation Ventilator Strategy",body:`**RV-Protective Ventilator Settings:**

| Parameter | Target | Rationale |
|-----------|--------|----------|
| **PEEP** | Low (5-8 cmH2O) | Minimize RV afterload increase |
| **TV** | 6-8 mL/kg | Avoid over-distension |
| **Pplat** | < 30 cmH2O | Minimize transpulmonary pressure |
| **FiO2** | 100% initially | Oxygen is original pulmonary vasodilator |
| **RR** | Adequate to avoid hypercarbia | CO2 is pulmonary vasoconstrictor |

**Massive PE Considerations:**
- Thrombolytics may be needed emergently
- ECMO conversation early
- Catheter-directed therapy if available

**Key:** Maintain systemic pressure, minimize RV afterload, avoid hypercarbia and hypoxia.`,recommendation:"Awake intubation if possible. If RSI: ketamine, vasopressors running, low PEEP post-intubation.",confidence:"recommended",citation:[7],calculatorLinks:[{id:"hop-rv-failure-intubation",label:"RV Failure Intubation Guide"}],summary:"Low PEEP (5-8), Vt 6-8 mL/kg, Pplat <30, avoid breath-stacking. Avoid hypercarbia and hypoxia: both raise PVR",safetyLevel:"critical"},{id:"hop-metabolic-intro",type:"info",module:6,title:"Killer #5: Metabolic (Hyperkalemia)",body:`**Why RSI Kills the Hyperkalemic Patient:**

**Succinylcholine raises K+ ~0.5 mEq/L** - In borderline patients, this can trigger fatal arrhythmias.

**Succinylcholine-Induced Cardiac Arrest:** Well documented in patients with unrecognized hyperkalemia.

**AVOID SUCCINYLCHOLINE in:**

| Condition | Time Frame | Why |
|-----------|------------|-----|
| **Hyperkalemia (K+ > 5.5)** | Current | Additional K+ may be fatal |
| **Burns** | > 24-72 hours | Upregulated ACh receptors |
| **Crush injury** | > 24-72 hours | Upregulated ACh receptors |
| **Spinal cord injury** | > 24 hours to 2 years | Upregulated ACh receptors |
| **Prolonged immobilization** | > 1 week | Upregulated ACh receptors |
| **Muscular dystrophy** | Always | Rhabdomyolysis risk |`,citation:[1,8],calculatorLinks:[{id:"hop-metabolic-intubation",label:"Metabolic Intubation Calculator"}],next:"hop-metabolic-treatment",summary:"Hyperkalemia + succinylcholine = lethal — always use rocuronium if K+ elevated",safetyLevel:"critical"},{id:"hop-metabolic-treatment",type:"info",module:6,title:"Pre-Intubation Hyperkalemia Treatment",body:`**Stabilize the membrane and shift K+ BEFORE intubation:**

| Intervention | Dose | Onset | Duration | Mechanism |
|--------------|------|-------|----------|----------|
| [Calcium gluconate](#/drug/calcium-gluconate/hyperkalemia) | 3 g IV over 10 min | 1-3 min | 30-60 min | Membrane stabilization |
| [Calcium chloride](#/drug/calcium-chloride/hyperkalemia) | 1 g IV (central line) | 1-3 min | 30-60 min | 3x more elemental Ca |
| [Regular insulin](#/drug/insulin-regular/severe hyperkalemia) | 5 units IV (10 units if normal renal function AND adequate glucose) | 15-30 min | 4-6 hours | Intracellular K+ shift |
| **Dextrose 50%** | 50 mL (25g) IV | -- | -- | Prevent hypoglycemia |
| [Albuterol](#/drug/albuterol-neb/hyperkalemia) | 10-20 mg nebulized | 15-30 min | 2-4 hours | Intracellular K+ shift |

**Calcium FIRST** - Stabilizes myocardium within minutes while other therapies take effect.

**Insulin dose by hypoglycemia risk** - Give 5 units (or 0.1 units/kg, max 10) if eGFR <60, dialysis-dependent, pre-treatment glucose <150 mg/dL, weight <60 kg, or no diabetes. Give 10 units only with normal renal function AND adequate glucose. Always pair with 25 g dextrose (D50 50 mL) unless glucose >250 mg/dL.

**Check glucose at 30, 60, 120 and 240 min** - hypoglycemia is the main iatrogenic harm.`,citation:[8],next:"hop-metabolic-paralytic",summary:"Calcium, insulin/dextrose, bicarb BEFORE induction if severe hyperkalemia — correct hypocalcemia too",safetyLevel:"critical"},{id:"hop-metabolic-paralytic",type:"result",module:6,title:"Paralytic Selection",body:`**Use Rocuronium, Not Succinylcholine:**

| Agent | Dose | Onset | Notes |
|-------|------|-------|-------|
| [Rocuronium](#/drug/rocuronium/RSI) | 1.2 mg/kg | 60 seconds | No K+ release, safe in hyperkalemia |
| **Rocuronium** | 1.6 mg/kg | 45 seconds | Higher dose for faster onset (shock) |

**Rocuronium 1.2 mg/kg has equivalent onset to succinylcholine with longer duration.**

**Key Points:**
- Rocuronium is the default paralytic for any patient with suspected hyperkalemia
- Risk peaks at 7-10 days post-injury due to receptor upregulation
- Risk persists up to 2 years after denervation injuries`,recommendation:"Treat hyperkalemia first (calcium, insulin/glucose), use rocuronium 1.2-1.6 mg/kg instead of succinylcholine.",confidence:"recommended",citation:[8],calculatorLinks:[{id:"hop-metabolic-intubation",label:"Metabolic Intubation Guide"}],summary:"Rocuronium 1.2 mg/kg — NEVER succinylcholine in hyperkalemia, burns, crush, or neuromuscular disease",safetyLevel:"critical"},{id:"hop-icp-intro",type:"info",module:6,title:"Killer #6: Elevated ICP",body:`**Why RSI Kills the Elevated ICP Patient:**

1. **Laryngoscopy raises ICP** - Sympathetic response to airway manipulation
2. **Hypotension drops CPP** - CPP = MAP - ICP. If MAP drops while ICP elevated, brain suffers
3. **Hypoxia worsens secondary injury** - Injured brain is exquisitely sensitive
4. **Hypercarbia increases ICP** - CO2 is a cerebral vasodilator

**High-Risk Patients:**
- Traumatic brain injury (TBI)
- Stroke with mass effect
- Intracranial hemorrhage (ICH)
- Brain tumor with edema
- Herniation signs

**Key Goals:**
- SBP ≥ 110 mmHg (TBI, age 15-49 or >70); ≥ 100 mmHg (age 50-69)
- MAP > 80 mmHg
- SpO2 > 95%
- PaCO2 35-40 mmHg`,citation:[1,9],calculatorLinks:[{id:"hop-elevated-icp-intubation",label:"Elevated ICP Calculator"}],next:"hop-icp-ketamine",summary:"Elevated ICP: prevent secondary brain injury during intubation — avoid hypotension and hypoxia",safetyLevel:"critical"},{id:"hop-icp-ketamine",type:"info",module:6,title:"Ketamine in Elevated ICP: Dogma Debunked",body:`**Traditional Teaching:** Ketamine raises ICP and is contraindicated in TBI.

**Current Evidence:** This is NOT supported by modern studies.

| Finding | Source |
|---------|--------|
| Ketamine does NOT increase ICP | Zeiler et al. systematic review |
| Safe in intubated AND non-intubated TBI | Multiple studies |
| May be neuroprotective | NMDA receptor antagonism |
| Maintains hemodynamic stability | Critical for CPP |

**2024-2025 Evidence:**
- Meta-analysis: Ketamine does NOT increase ICP (RR 0.67, 95% CI 0.45-1.01)
- Ketamine gaining recognition for neuroprotection via NMDA antagonism
- Inhibits spreading depolarizations

**In hypotensive TBI patient:** Ketamine is PREFERRED (maintains BP = maintains CPP).`,citation:[9],next:"hop-icp-induction",summary:"Ketamine is safe in elevated ICP (debunked myth) — maintains hemodynamics and cerebral perfusion"},{id:"hop-icp-induction",type:"info",module:6,title:"Induction Agent Selection",body:`**Agent Options:**

| Agent | Dose | Considerations |
|-------|------|----------------|
| [Etomidate](#/drug/etomidate/RSI induction) | 0.3 mg/kg | Traditional choice, minimal hemodynamic effect |
| [Ketamine](#/drug/ketamine/RSI induction) | 0.5-1 mg/kg | Safe in TBI, maintains hemodynamics |
| [Propofol](#/drug/propofol/RSI induction) | 1-2 mg/kg | Reduces ICP but causes hypotension |
| **Propofol/Ketamine** | 75%/25% | Balanced approach |

**Pretreatment:**
- **Fentanyl 3-5 mcg/kg IV** 3-5 minutes before laryngoscopy (blunts sympathetic response)
- Have push-dose pressors ready (hypotension risk)

**Lidocaine 1.5 mg/kg IV:**
- Evidence for benefit is LIMITED
- Not routinely recommended

**Paralytic:** Both rocuronium and succinylcholine acceptable. Transient ICP rise from succinylcholine is NOT clinically significant.`,citation:[9],next:"hop-icp-post",summary:"Blunt sympathetic response: lidocaine 1.5mg/kg or fentanyl 3mcg/kg before laryngoscopy"},{id:"hop-icp-post",type:"result",module:6,title:"Post-Intubation ICP Management",body:`**Post-Intubation Targets:**

| Parameter | Target | Notes |
|-----------|--------|-------|
| **Head of bed** | 30-45 degrees | Promotes venous drainage |
| **SpO2** | > 95% | Avoid hypoxia |
| **PEEP** | Minimize (only as needed) | High PEEP can impair venous drainage |
| **ETCO2** | 35 mmHg | Then get ABG for PaCO2 |
| **PaCO2** | 35-40 mmHg | AVOID hyperventilation unless herniating |
| **Sedation** | Propofol + fentanyl | Propofol reduces CMRO2 |

**AVOID routine hyperventilation** - Causes cerebral vasoconstriction, may worsen ischemia.

**Exception - Signs of Active Herniation:**
- Unilateral/bilateral pupil dilation
- Posturing
- Cushing's triad
- **Temporarily hyperventilate to PaCO2 30-35** while giving mannitol/hypertonic saline and calling neurosurgery.`,recommendation:"Ketamine safe in TBI, maintain MAP > 80, avoid hyperventilation (target PaCO2 35-40), head of bed 30 degrees.",confidence:"recommended",citation:[9],calculatorLinks:[{id:"hop-elevated-icp-intubation",label:"Elevated ICP Intubation Guide"}],summary:"Post-intubation: HOB 30 degrees, midline head, target PaCO2 35-40, MAP >80",safetyLevel:"warning"},{id:"hop-summary",type:"result",module:1,title:"HOP Killers: Pre-Intubation Checklist",body:`**Before ANY high-risk intubation, systematically assess:**

| Killer | Screen | If Present |
|--------|--------|------------|
| **Hypotension** | SBP < 100? On pressors? | ROCKETamine + push pressors |
| **Hypoxemia** | SpO2 < 93%? | DSI + apneic oxygenation |
| **Acidosis** | pH < 7.2? | VAPOX + high RR vent settings |
| **RV Failure** | JVD? PE? Pulm HTN? | Awake intubation, low PEEP |
| **Metabolic** | K+ > 5.5? | Rocuronium only, treat K+ first |
| **Elevated ICP** | TBI? Herniation signs? | Maintain MAP, ketamine OK, PaCO2 35-40 |

**Then:** Optimize, preoxygenate, modified RSI with condition-specific drugs/doses, post-intubation management tailored to physiology.`,recommendation:"Identify all physiologic derangements before intubation. Address each killer with specific modifications to RSI technique.",confidence:"recommended",citation:[1,2,3,4,5,6,7,8,9],calculatorLinks:[{id:"hop-hypotensive-intubation",label:"Hypotensive"},{id:"hop-hypoxic-intubation",label:"Hypoxic"},{id:"hop-acidotic-intubation",label:"Acidotic"},{id:"hop-rv-failure-intubation",label:"RV Failure"},{id:"hop-metabolic-intubation",label:"Metabolic"},{id:"hop-elevated-icp-intubation",label:"Elevated ICP"}],summary:"Fix killers BEFORE paralysis — hypotension, hypoxia, acidosis, RV failure, metabolic, ICP"}],c=a.length,d=["Assessment","Hypotension","Hypoxia","Severe Acidosis","RV Failure","Metabolic & ICP"],e=[{num:1,text:"Weingart SD. EMCrit LAMW Series: The Physiologically Difficult Airway. EMCrit.org."},{num:2,text:"Heffner AC, et al. Predictors of post-intubation hypotension. J Crit Care. 2012;27(6):587-593."},{num:3,text:"Weingart S. Push-dose pressors for immediate blood pressure control. Clin Exp Emerg Med. 2015;2(2):131-132. doi:10.15441/ceem.15.010"},{num:4,text:"Weingart SD, et al. Delayed sequence intubation. Ann Emerg Med. 2015;65(4):349-355."},{num:5,text:"Weingart SD, Levitan RM. Preoxygenation and prevention of desaturation. Ann Emerg Med. 2012;59(3):165-175."},{num:6,text:"Farkas J. IBCC: Ventilatory management of severe metabolic acidosis. EMCrit.org."},{num:7,text:"Farkas J. IBCC: RV failure and pulmonary hypertension. EMCrit.org."},{num:8,text:"Martyn JAJ, et al. Succinylcholine-induced hyperkalemia. Anesthesiology. 2006;104(1):158-169."},{num:9,text:"Zeiler FA, Teitelbaum J, West M, Gillman LM. The ketamine effect on ICP in traumatic brain injury. Neurocrit Care. 2014;21(1):163-173. doi:10.1007/s12028-013-9950-y"}];export{c as HOP_KILLERS_NODE_COUNT,a as HOP_KILLERS_NODES,d as HOP_KILLERS_MODULE_LABELS,b as HOP_KILLERS_CRITICAL_ACTIONS,e as HOP_KILLERS_CITATIONS};
