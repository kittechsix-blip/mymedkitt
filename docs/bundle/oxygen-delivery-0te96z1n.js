import"./shared-948kd5gs.js";var b=[{text:"COPD target SpO2 88-92% (NOT 94-98%) - over-oxygenation worsens hypercapnia via Haldane effect",nodeId:"o2-copd-device"},{text:"Non-rebreather mask requires 10-15 L/min to keep reservoir bag ≥1/3 full - inadequate flow = inadequate O2",nodeId:"o2-nrb-info"},{text:"HFNC ROX Index <3.85 at 2h = high risk of intubation - consider NIV or intubation",nodeId:"o2-titrate-hfnc"},{text:"BiPAP for hypercapnic failure: IPAP 10-12 → titrate up by 2 q5-10 min to max 20-25",nodeId:"o2-bipap-info"},{text:"CPAP for CHF/flash pulmonary edema: Start 5 cmH2O → titrate to 8-12 cmH2O by 2-3 increments",nodeId:"o2-cpap-info"},{text:"Apneic oxygenation during intubation: Nasal cannula 15 L/min or HFNC 60-70 L/min throughout attempt",nodeId:"o2-intubation-bridge"},{text:"Nasal cannula max effective flow 6 L/min (≈44% FiO2) - higher flows do NOT increase FiO2",nodeId:"o2-mild-device"},{text:"Venturi mask provides precise FiO2 regardless of breathing pattern - use for COPD or protocol titration",nodeId:"o2-venturi-info"},{text:"Check ABG at 1-2h on NIV - if pH unchanged/worse → escalate to intubation",nodeId:"o2-titrate-bipap"}],a=[{id:"o2-start",type:"info",module:1,title:"Oxygen Delivery: Initial Assessment",body:`**Goal:** Match oxygen delivery device to patient physiology.

**Key Parameters:**
- **SpO2** — target varies by condition
- **Respiratory rate** — tachypnea suggests work of breathing
- **Work of breathing** — accessory muscle use, retractions, tripoding
- **Mental status** — hypoxemia vs hypercapnia
- **Underlying diagnosis** — Type 1 vs Type 2 respiratory failure

**Type 1 (Hypoxemic):** Low O2, normal/low CO2 → Oxygenation problem
- Pneumonia, ARDS, PE, pulmonary edema

**Type 2 (Hypercapnic):** High CO2 ± low O2 → Ventilation problem
- COPD, asthma, neuromuscular disease, drug overdose

**Important:** Over-oxygenation in COPD can worsen hypercapnia. Target SpO2 88-92% in CO2 retainers. [1][2]`,images:[{src:"images/oxygen-delivery/non-rebreather-mask.jpg",alt:"Non-rebreather mask for high-flow oxygen delivery",caption:"Non-rebreather mask (NRB) — delivers 90–95% FiO₂ at 15 L/min. One step below HFNC/NIV in the escalation ladder for severe hypoxemia. CC BY-SA 4.0, ICUnurses. Wikimedia Commons."}],citation:[1,2],next:"o2-severity",summary:"Match O2 device to physiology — Type 1 (hypoxemic: low O2) vs Type 2 (hypercapnic: high CO2); COPD target 88-92% to avoid worsening hypercapnia"},{id:"o2-severity",type:"question",module:1,title:"Hypoxemia Severity",body:`**Assess current oxygen status:**

**What is the patient's SpO2 on room air (or current O2)?**

If already on oxygen, assess response and trajectory.

**Quick Reference:**
- SpO2 >94% on RA → May not need supplemental O2
- SpO2 88-94% → Mild-moderate hypoxemia
- SpO2 <88% → Severe hypoxemia
- SpO2 <80% → Critical, consider immediate escalation`,citation:[1],summary:"Assess SpO2 and work of breathing: mild 88-94%, moderate 75-88%, severe <75%, COPD/CO2 retainer needs controlled O2 88-92%",options:[{label:"Mild Hypoxemia (SpO2 88-94%)",description:"Stable, minimal work of breathing",next:"o2-mild-device"},{label:"Moderate Hypoxemia (SpO2 75-88%)",description:"Increased work of breathing, tachypnea",next:"o2-moderate-device",urgency:"urgent"},{label:"Severe Hypoxemia (SpO2 <75%)",description:"Critical hypoxemia, accessory muscle use",next:"o2-severe-device",urgency:"critical"},{label:"COPD / CO2 Retainer",description:"Target SpO2 88-92%, avoid over-oxygenation",next:"o2-copd-device"}]},{id:"o2-mild-device",type:"info",module:2,title:"Mild Hypoxemia — Low-Flow Devices",body:`**Recommended: Nasal Cannula**

| Device | Flow | Approx FiO2 | Notes |
|--------|------|-------------|-------|
| **Nasal Cannula** | 1-6 L/min | 24-44% | Comfortable, allows eating/talking |
| Simple Mask | 5-10 L/min | 35-55% | Higher FiO2, less comfortable |

**Nasal Cannula FiO2 Estimation:**
- 1 L/min ≈ 24% FiO2
- 2 L/min ≈ 28% FiO2
- 3 L/min ≈ 32% FiO2
- 4 L/min ≈ 36% FiO2
- 5 L/min ≈ 40% FiO2
- 6 L/min ≈ 44% FiO2

⚠️ **Above 6 L/min:** Nasal cannula becomes uncomfortable and doesn't significantly increase FiO2. Escalate to mask or HFNC.

**Pearl:** FiO2 estimation assumes normal minute ventilation. Fast/deep breathing dilutes inspired O2. [1][3]`,citation:[1,3],calculatorLinks:[{id:"oxygen-settings",label:"Oxygen Settings Calculator"}],next:"o2-settings-info",summary:"Nasal cannula 1-6 L/min (24-44% FiO2) — above 6L/min no significant FiO2 increase; FiO2 estimation assumes normal minute ventilation"},{id:"o2-moderate-device",type:"question",module:2,title:"Moderate Hypoxemia — Device Selection",body:`**Options for SpO2 75-88%:**

| Device | Flow/FiO2 | Best For |
|--------|-----------|----------|
| **Non-Rebreather (NRB)** | 10-15 L/min, 60-90% FiO2 | Acute hypoxemia, bridge to definitive therapy |
| **Venturi Mask** | Set FiO2 (24-60%) | COPD, precise FiO2 needed |
| **HFNC** | 20-70 L/min, 21-100% FiO2 | Type 1 RF, tolerating face device, avoiding intubation |

**Choose based on clinical scenario:**`,citation:[1,2,3],summary:"Moderate hypoxemia: NRB (10-15 L/min, 60-90% FiO2), Venturi (precise FiO2 for COPD), or HFNC (20-70 L/min, physiologic benefits)",options:[{label:"Non-Rebreather Mask",description:"Quick, high FiO2, bridge therapy",next:"o2-nrb-info",urgency:"urgent"},{label:"Venturi Mask",description:"Precise FiO2 control, COPD",next:"o2-venturi-info"},{label:"High-Flow Nasal Cannula (HFNC)",description:"Type 1 respiratory failure, comfort",next:"o2-hfnc-info"}]},{id:"o2-severe-device",type:"question",module:2,title:"Severe Hypoxemia — Escalation",body:`**Critical hypoxemia (SpO2 <75%) requires immediate text:**

**Options:**
1. **HFNC** — If patient alert, tolerating, Type 1 RF
2. **NIV (BiPAP/CPAP)** — If Type 2 RF, CHF, COPD exacerbation
3. **Intubation** — If altered, not protecting airway, refractory

**Red Flags Requiring Intubation:**
- GCS ≤8 or declining mental status
- Unable to protect airway (secretions, vomiting)
- Severe respiratory acidosis (pH <7.20) not improving
- Hemodynamic instability
- Refractory hypoxemia despite maximal non-invasive support

**What is the best approach?**`,citation:[1,2,4],summary:"Severe SpO2 <75%: HFNC if alert, NIV if Type 2/CHF, intubate if GCS≤8, unable to protect airway, pH<7.20 not improving, or refractory",safetyLevel:"critical",options:[{label:"Trial of HFNC",description:"Alert, tolerating, Type 1 RF",next:"o2-hfnc-info",urgency:"urgent"},{label:"NIV (BiPAP or CPAP)",description:"CHF, COPD, hypercapnic failure",next:"o2-niv-selection",urgency:"urgent"},{label:"Proceed to Intubation",description:"Altered, unable to protect airway, refractory",next:"o2-intubation-bridge",urgency:"critical"}]},{id:"o2-copd-device",type:"info",module:2,title:"COPD / CO2 Retainer — Controlled Oxygen",body:`**Target SpO2: 88-92%** (avoid over-oxygenation)

**Why?** Haldane effect + blunted hypoxic drive can worsen hypercapnia.

**Recommended Devices:**

| Device | Setting | Notes |
|--------|---------|-------|
| **Venturi Mask** | 24-28% | Most precise FiO2 control |
| **Nasal Cannula** | 1-2 L/min | Comfortable, less precise |
| **HFNC** | Low flow (20-30 L), low FiO2 | PEEP effect may help |

**Venturi Mask Color Codes:**
- Blue = 24% FiO2 (2-4 L/min)
- Yellow = 28% FiO2 (4-6 L/min)
- White = 31% FiO2 (6-8 L/min)
- Green = 35% FiO2 (8-10 L/min)
- Pink = 40% FiO2 (10-12 L/min)
- Orange = 50% FiO2 (12-15 L/min)

**If hypercapnic (pH <7.35, pCO2 >45):** Consider NIV (BiPAP). [1][2][5]`,citation:[1,2,5],calculatorLinks:[{id:"oxygen-settings",label:"Oxygen Settings Calculator"}],next:"o2-settings-info",summary:"COPD target SpO2 88-92% — Venturi mask most precise (color-coded adapters), NC 1-2 L/min acceptable; consider NIV if hypercapnic (pH<7.35)",safetyLevel:"warning"},{id:"o2-nrb-info",type:"info",module:2,title:"Non-Rebreather Mask",body:`**Non-Rebreather (NRB) Mask**

**Settings:**
- Flow: **10-15 L/min** (must keep reservoir bag inflated)
- FiO2: **60-90%** (theoretical max ~90%)

**Setup:**
1. Attach reservoir bag to mask
2. Occlude mask opening, flush bag with O2 until full
3. Place on patient, adjust flow to keep bag ≥1/3 full during inspiration
4. Typical starting flow: **15 L/min**

**Critical Point:** If reservoir bag deflates during inspiration, patient is not getting adequate O2. Increase flow or check connections.

**Limitations:**
- Cannot eat/drink/speak easily
- Maximum ~90% FiO2 due to room air entrainment
- Short-term bridge — not definitive therapy

**If SpO2 not improving on NRB:** Escalate to HFNC or NIV. [1][3]`,citation:[1,3],calculatorLinks:[{id:"oxygen-settings",label:"Oxygen Settings Calculator"}],next:"o2-settings-info",summary:"NRB 10-15 L/min (60-90% FiO2) — reservoir bag must stay ≥1/3 full; if deflating during inspiration, patient not getting adequate O2; short-term bridge"},{id:"o2-venturi-info",type:"info",module:2,title:"Venturi Mask — Precise FiO2",body:`**Venturi Mask (Air Entrainment Mask)**

**Key Feature:** Delivers precise, fixed FiO2 regardless of patient's breathing pattern.

**How It Works:** Jet of O2 entrains room air through calibrated ports. Total flow exceeds patient demand → reliable FiO2.

**Color-Coded Adapters:**

| Color | FiO2 | O2 Flow | Total Flow |
|-------|------|---------|------------|
| Blue | 24% | 2-4 L/min | ~50 L/min |
| Yellow | 28% | 4-6 L/min | ~45 L/min |
| White | 31% | 6-8 L/min | ~40 L/min |
| Green | 35% | 8-10 L/min | ~35 L/min |
| Pink | 40% | 10-12 L/min | ~30 L/min |
| Orange | 50-60% | 12-15 L/min | ~25 L/min |

**Best For:**
- COPD (precise low FiO2)
- Weaning from high-flow O2
- When accurate FiO2 documentation needed [1][3]`,citation:[1,3],calculatorLinks:[{id:"oxygen-settings",label:"Oxygen Settings Calculator"}],next:"o2-settings-info",summary:"Venturi delivers precise fixed FiO2 regardless of breathing pattern — color-coded adapters 24-60%; best for COPD and when accurate FiO2 documentation needed"},{id:"o2-hfnc-info",type:"info",module:2,title:"High-Flow Nasal Cannula (HFNC)",body:`**High-Flow Nasal Cannula (HFNC)**

**Settings:**
- **Flow:** 20-70 L/min (start 40-50 L/min)
- **FiO2:** 21-100% (start at level to achieve SpO2 target)
- **Temperature:** 31-37°C (usually 37°C)

**Physiologic Benefits:**
1. **Meets inspiratory demand** — Flow matches/exceeds patient's peak inspiratory flow
2. **Dead space washout** — Flushes nasopharyngeal dead space
3. **PEEP effect** — ~1 cmH2O per 10 L/min flow (mouth closed)
4. **Humidification** — Improves mucociliary clearance, comfort
5. **Reduced work of breathing**

**Initial Settings:**
- Flow: **40-50 L/min**
- FiO2: Titrate to SpO2 92-96% (88-92% in COPD)
- Temperature: **37°C**

**ROX Index** — Predicts HFNC failure:
- ROX = (SpO2/FiO2) / RR
- ROX ≥4.88 at 2, 6, 12h → Low risk of intubation
- ROX <3.85 → High risk of intubation [2][4][6]`,citation:[2,4,6],calculatorLinks:[{id:"oxygen-settings",label:"Oxygen Settings Calculator"},{id:"rox-index",label:"ROX Index Calculator"}],next:"o2-settings-info",summary:"HFNC 40-50 L/min start, 21-100% FiO2, ~1cmH2O PEEP per 10L; ROX Index predicts failure: ≥4.88 low risk, <3.85 high risk of intubation"},{id:"o2-niv-selection",type:"question",module:2,title:"NIV: CPAP vs BiPAP",body:`**Non-Invasive Ventilation Options:**

| Mode | Pressures | Best For |
|------|-----------|----------|
| **CPAP** | Single pressure (PEEP only) | CHF/pulmonary edema, OSA, atelectasis |
| **BiPAP** | IPAP + EPAP | COPD, hypercapnic failure, Type 2 RF |

**CPAP:**
- Delivers continuous positive airway pressure
- Recruits alveoli, reduces preload/afterload
- No ventilatory support (patient controls all breaths)

**BiPAP:**
- IPAP (inspiratory) + EPAP (expiratory) pressures
- Pressure support = IPAP - EPAP
- Augments ventilation → clears CO2
- Can set backup rate for apnea

**Which does this patient need?**`,citation:[2,5,7],summary:"CPAP (single pressure) for CHF/pulmonary edema/OSA; BiPAP (IPAP+EPAP) for COPD/hypercapnic failure — pressure support = IPAP minus EPAP",options:[{label:"CPAP",description:"CHF/flash pulmonary edema, OSA",next:"o2-cpap-info",urgency:"urgent"},{label:"BiPAP",description:"COPD, hypercapnic respiratory failure",next:"o2-bipap-info",urgency:"urgent"}]},{id:"o2-cpap-info",type:"info",module:2,title:"CPAP Settings",body:`**Continuous Positive Airway Pressure (CPAP)**

**Mechanism:**
- Single continuous pressure throughout respiratory cycle
- Recruits collapsed alveoli
- Reduces venous return (decreases preload)
- Decreases LV afterload → improves cardiac output in CHF

**Initial Settings:**
- **Pressure:** 5-10 cmH2O (start 5, titrate up)
- **FiO2:** Titrate to SpO2 ≥92%

**Typical CHF Protocol:**
1. Start CPAP 5 cmH2O, FiO2 100%
2. Titrate CPAP up by 2-3 cmH2O q5-10 min as tolerated
3. Typical effective range: 8-12 cmH2O
4. Wean FiO2 as SpO2 improves
5. Reassess q15-30 min

**Signs of Response:**
- Decreased RR, improved SpO2
- Decreased work of breathing
- Improved mental status
- Diuresis (if given diuretics)

**Stop/Intubate If:**
- Worsening mental status
- Unable to tolerate mask
- Hemodynamic instability
- No improvement after 1-2 hours [5][7]`,citation:[5,7],calculatorLinks:[{id:"oxygen-settings",label:"Oxygen Settings Calculator"}],next:"o2-settings-info",summary:"CPAP for CHF: start 5cmH2O, titrate up 2-3 q5-10min to 8-12; reduces preload/afterload; stop if worsening AMS, intolerance, or no improvement after 1-2h"},{id:"o2-bipap-info",type:"info",module:2,title:"BiPAP Settings",body:`**Bilevel Positive Airway Pressure (BiPAP)**

**Settings:**
- **IPAP:** Inspiratory pressure (10-20 cmH2O)
- **EPAP:** Expiratory pressure (5-10 cmH2O)
- **Pressure Support** = IPAP - EPAP (drives ventilation)
- **FiO2:** Titrate to target SpO2
- **Backup Rate:** 8-12/min (for apnea)

**Initial Settings (COPD Exacerbation):**
| Parameter | Start | Titrate |
|-----------|-------|--------|
| IPAP | 10-12 cmH2O | ↑ by 2 q5-10 min to max 20-25 |
| EPAP | 5 cmH2O | ↑ if not oxygenating |
| FiO2 | 100% (then wean) | Target SpO2 88-92% |
| Backup Rate | 10/min | Adjust for comfort |

**Titration Principles:**
- **Increase IPAP** → Better ventilation (↓ CO2)
- **Increase EPAP** → Better oxygenation (↑ PEEP/recruitment)
- **Increase FiO2** → Better oxygenation

**Goals:**
- Decreased RR (<25/min)
- Improved tidal volumes
- Improved pH/pCO2 on ABG
- Decreased work of breathing [2][5][7]`,citation:[2,5,7],calculatorLinks:[{id:"oxygen-settings",label:"Oxygen Settings Calculator"}],next:"o2-settings-info",summary:"BiPAP for COPD: IPAP 10-12 titrate up by 2 q5-10min (max 20-25), EPAP 5; increase IPAP for CO2, increase EPAP for O2; check ABG at 1-2h"},{id:"o2-intubation-bridge",type:"info",module:2,title:"Preoxygenation Before Intubation",body:`**Optimizing Oxygenation Before RSI:**

**Goal:** Maximize oxygen reserve to extend safe apnea time.

**Preoxygenation Options:**

| Method | Duration | Expected SpO2 |
|--------|----------|---------------|
| NRB 15 L/min | 3-5 min | ~100% |
| BVM with PEEP valve | 3-5 min | ~100% |
| HFNC 60-70 L/min, 100% FiO2 | 3-5 min | ~100% |
| NIV (if tolerated) | 3-5 min | ~100% |

**During Apnea (Apneic Oxygenation):**
- **Nasal cannula 15 L/min** OR
- **HFNC 60-70 L/min** throughout intubation attempt
- Provides passive oxygenation during apnea
- Can extend safe apnea time by 2-3+ minutes

**NODESAT Protocol:**
- **N**asal cannula at 15 L/min (or HFNC)
- **O**ral preoxygenation (NRB or BVM-PEEP)
- **D**ead space washout
- **E**levate head of bed 20-30°
- **S**aturation target 100%
- **A**void prolonged attempts
- **T**ake your time [8]`,citation:[8],next:"o2-escalation"},{id:"o2-settings-info",type:"info",module:3,title:"Configure Device Settings",body:`**Use the Oxygen Settings Calculator to configure your device:**

**Select a device, then adjust settings with the sliders.**

**Quick Reference:**

| Device | Flow/Pressure | FiO2 Range |
|--------|---------------|------------|
| Nasal Cannula | 1-6 L/min | 24-44% |
| Simple Mask | 5-10 L/min | 35-55% |
| Non-Rebreather | 10-15 L/min | 60-90% |
| Venturi Mask | 2-15 L/min | 24-60% (set) |
| HFNC | 20-70 L/min | 21-100% |
| CPAP | 5-20 cmH2O | 21-100% |
| BiPAP | IPAP 10-30 / EPAP 5-15 | 21-100% |

**Open the calculator to configure settings interactively.** [1][2][3]`,citation:[1,2,3],calculatorLinks:[{id:"oxygen-settings",label:"Oxygen Settings Calculator"}],next:"o2-titration",summary:"Quick reference for all device settings: NC 1-6L, simple mask 5-10L, NRB 10-15L, Venturi 2-15L, HFNC 20-70L, CPAP 5-20, BiPAP IPAP 10-30",skippable:!0},{id:"o2-titration",type:"question",module:4,title:"Titration Strategy",body:`**Titration depends on the device and clinical response.**

Which device are you titrating?`,citation:[1,2],summary:"Select device being titrated — each has specific titration protocol targeting SpO2, work of breathing, and underlying physiology",options:[{label:"Low-Flow (NC, Mask, NRB)",description:"Titrate flow to SpO2 target",next:"o2-titrate-lowflow"},{label:"HFNC",description:"Titrate flow and FiO2",next:"o2-titrate-hfnc"},{label:"CPAP",description:"Titrate pressure and FiO2",next:"o2-titrate-cpap"},{label:"BiPAP",description:"Titrate IPAP, EPAP, FiO2",next:"o2-titrate-bipap"}]},{id:"o2-titrate-lowflow",type:"info",module:4,title:"Titrating Low-Flow Oxygen",body:`**Low-Flow Device Titration:**

**Nasal Cannula:**
- Start 2 L/min, increase by 1 L/min q5 min
- Target SpO2 92-96% (88-92% in COPD)
- Max effective: 6 L/min
- If need >6 L/min → escalate to mask or HFNC

**Simple Mask:**
- Minimum flow: 5 L/min (to prevent CO2 rebreathing)
- Titrate 5-10 L/min to SpO2 target
- If need >10 L/min → escalate to NRB or HFNC

**Non-Rebreather:**
- Always set to 10-15 L/min
- Keep reservoir bag ≥1/3 full
- If SpO2 still inadequate on 15 L/min → escalate to HFNC or NIV

**Weaning:**
- Stable SpO2 for 1-2 hours → trial lower flow
- NC 2 L/min with SpO2 ≥92% on room air → discontinue [1][3]`,citation:[1,3],next:"o2-monitoring",summary:"NC: start 2L increase by 1L q5min, max 6L; simple mask min 5L; NRB always 10-15L keep bag inflated; escalate if inadequate on max"},{id:"o2-titrate-hfnc",type:"info",module:4,title:"Titrating HFNC",body:`**HFNC Titration Protocol:**

**Initial Settings:**
- Flow: 40-50 L/min
- FiO2: Start 60-100%, titrate down
- Temperature: 37°C

**Titration Principles:**

**Oxygenation (SpO2):**
- ↑ FiO2 if SpO2 below target
- ↓ FiO2 once SpO2 stable at target

**Comfort/Work of Breathing:**
- ↑ Flow if patient appears hungry for air
- ↓ Flow if patient uncomfortable with high flow
- Most patients tolerate 50-60 L/min

**Weaning Strategy:**
1. First, wean FiO2 to ≤40%
2. Then, wean flow by 5-10 L/min q1-2h
3. When flow <20 L/min and FiO2 <40% → trial NC

**Escalation Triggers:**
- ROX Index <3.85 at 2h or decreasing
- RR >30 despite optimization
- Accessory muscle use increasing
- SpO2 <88% on FiO2 100% [2][4][6]`,citation:[2,4,6],calculatorLinks:[{id:"rox-index",label:"ROX Index Calculator"}],next:"o2-monitoring",summary:"HFNC: wean FiO2 first, then flow by 5-10L q1-2h; escalate if ROX<3.85 at 2h, RR>30, or increasing accessory muscle use despite optimization"},{id:"o2-titrate-cpap",type:"info",module:4,title:"Titrating CPAP",body:`**CPAP Titration (CHF/Pulmonary Edema):**

**Initial:**
- CPAP: 5 cmH2O
- FiO2: 100%

**Titration:**
1. Increase CPAP by 2-3 cmH2O q5-10 min
2. Typical effective range: 8-12 cmH2O
3. Max: 15-20 cmH2O (higher may cause discomfort)

**Oxygenation:**
- Once SpO2 >94%, begin weaning FiO2
- Target SpO2 92-96%

**Signs of Response (expect within 30-60 min):**
- Decreased RR (<25/min)
- Improved SpO2
- Decreased accessory muscle use
- Patient reports improved breathing
- Diuresis (if diuretics given)

**Weaning Protocol:**
1. Once stable x1-2h: ↓ CPAP by 2 cmH2O q30 min
2. When CPAP 5 cmH2O, FiO2 <40%, SpO2 >92% → trial off NIV
3. Apply NC 2-4 L/min, observe x30 min

**Failure/Intubation Criteria:**
- No improvement after 1-2 hours
- Worsening mental status
- Hemodynamic instability [5][7]`,citation:[5,7],next:"o2-monitoring",summary:"CPAP CHF: start 5, titrate to 8-12 by 2-3 q5-10min; expect response in 30-60min; wean when stable 1-2h; intubate if no improvement after 1-2h"},{id:"o2-titrate-bipap",type:"info",module:4,title:"Titrating BiPAP",body:`**BiPAP Titration (COPD/Hypercapnic Failure):**

**Initial Settings:**
- IPAP: 10-12 cmH2O
- EPAP: 5 cmH2O
- FiO2: Start high, wean to SpO2 88-92%
- Backup Rate: 10/min

**Titration by Problem:**

**Hypercapnia (pCO2 >45, pH <7.35):**
- ↑ IPAP by 2 cmH2O q5-10 min
- Goal: Increase tidal volume → blow off CO2
- Max IPAP: 20-25 cmH2O

**Hypoxemia (SpO2 <88%):**
- ↑ FiO2 first
- ↑ EPAP by 2 cmH2O (increases PEEP, recruits alveoli)
- Max EPAP: 10-12 cmH2O

**Patient-Ventilator Dyssynchrony:**
- Adjust trigger sensitivity
- Adjust rise time
- Consider different mask fit

**Check ABG at 1-2 hours:**
- pH improving → continue current settings
- pH worsening or unchanged → reassess, consider intubation

**Weaning:**
- Wean IPAP before EPAP
- When IPAP ≤12, EPAP 5, FiO2 <40% → trial off [2][5][7]`,citation:[2,5,7],next:"o2-monitoring",summary:"BiPAP COPD: increase IPAP by 2 q5-10min for hypercapnia, increase EPAP for hypoxemia; check ABG 1-2h — pH worsening = consider intubation"},{id:"o2-monitoring",type:"info",module:5,title:"Monitoring & Assessment",body:`**Continuous Monitoring:**

**All Patients:**
- SpO2 (continuous)
- Respiratory rate q15-30 min
- Work of breathing assessment
- Mental status

**HFNC — ROX Index:**
- ROX = (SpO2/FiO2) / RR
- Calculate at 2h, 6h, 12h
- ROX ≥4.88 → Low risk of intubation
- ROX <3.85 → High risk, consider escalation
- ROX 3.85-4.88 → Intermediate, close monitoring

**NIV — ABG Monitoring:**
- Check ABG at 1-2 hours after initiation
- If pH improving → continue
- If pH unchanged/worse → escalate

**Signs of Failure:**
- Worsening tachypnea (RR >30-35)
- Increasing FiO2 requirements
- Declining mental status
- Hemodynamic instability
- Patient fatigue/exhaustion
- ROX Index declining [2][4][6]`,citation:[2,4,6],calculatorLinks:[{id:"rox-index",label:"ROX Index Calculator"},{id:"oxygen-settings",label:"Oxygen Settings Calculator"}],next:"o2-spo2-targets",summary:"Continuous SpO2, RR q15-30min, WOB, mental status; ROX Index at 2/6/12h for HFNC; ABG at 1-2h on NIV — failure signs: declining mental status, fatigue"},{id:"o2-spo2-targets",type:"info",module:5,title:"SpO2 Targets by Condition",body:`**Condition-Specific SpO2 Targets:**

| Condition | Target SpO2 | Rationale |
|-----------|-------------|----------|
| **General hypoxemia** | 92-96% | Adequate oxygenation without hyperoxia |
| **COPD / CO2 retainer** | 88-92% | Avoid suppressing hypoxic drive, Haldane effect |
| **ARDS** | 88-95% | Permissive hypoxemia, avoid hyperoxia |
| **MI / ACS** | 90-94% | Avoid hyperoxia (may worsen outcomes) |
| **Stroke** | 94-98% | Adequate perfusion, avoid hypoxia |
| **Pregnancy** | >95% | Fetal oxygenation |
| **Post-cardiac arrest** | 94-98% | Avoid hypoxia and hyperoxia |
| **COVID-19 / ARDS** | 88-92% | Permissive hypoxemia per protocols |

**Hyperoxia Harm:**
- Absorptive atelectasis
- Oxygen free radical damage
- Coronary/cerebral vasoconstriction
- Worse outcomes in MI, stroke, cardiac arrest [1][9]`,citation:[1,9],next:"o2-escalation",summary:"Condition-specific targets: general 92-96%, COPD 88-92%, ARDS 88-95%, MI 90-94%, pregnancy >95%; hyperoxia causes atelectasis and vasoconstriction",safetyLevel:"warning"},{id:"o2-escalation",type:"question",module:6,title:"Escalation Decision",body:`**Current device failing — what's next?**

**Escalation Ladder:**
1. NC → Mask → NRB
2. NRB → HFNC or NIV
3. HFNC → NIV or Intubation
4. NIV → Intubation

**Current status?**`,citation:[1,2],summary:"Escalation ladder: NC → mask → NRB → HFNC or NIV → intubation; early controlled intubation is better than late crash intubation",options:[{label:"Stable — Ready for Disposition",description:"Improving on current therapy",next:"o2-disposition"},{label:"Failing Low-Flow → Escalate to HFNC",description:"Need higher support",next:"o2-hfnc-info",urgency:"urgent"},{label:"Failing HFNC → Trial NIV",description:"Type 2 component or HFNC not enough",next:"o2-niv-selection",urgency:"urgent"},{label:"Failing NIV → Intubation",description:"Refractory hypoxemia/hypercapnia",next:"o2-intubation-criteria",urgency:"critical"}]},{id:"o2-intubation-criteria",type:"info",module:6,title:"Intubation Criteria",body:`**Indications for Intubation:**

**Absolute:**
- Cardiac or respiratory arrest
- GCS ≤8 or rapidly declining
- Unable to protect airway (secretions, vomiting)
- Upper airway obstruction

**Strong Indications:**
- Refractory hypoxemia (SpO2 <88% despite maximal NIV/HFNC)
- Severe respiratory acidosis (pH <7.20) not improving on NIV
- Respiratory fatigue/exhaustion
- Hemodynamic instability
- High work of breathing despite optimization
- Anticipated deterioration (e.g., proceeding to OR)

**Delayed Intubation Harm:**
- Crash intubation = higher complication rate
- Hypoxic arrest during intubation
- Aspiration risk

**Remember:** Intubation is a procedure, not a failure. Early controlled intubation > late emergent intubation. [8]`,citation:[8],next:"o2-disposition",summary:"Intubate for: GCS≤8, unable to protect airway, refractory SpO2<88% on max support, pH<7.20 not improving, respiratory exhaustion",safetyLevel:"critical"},{id:"o2-disposition",type:"result",module:6,title:"Oxygen Delivery — Disposition",body:`**Disposition Based on O2 Requirements:**

| O2 Device | Typical Disposition |
|-----------|--------------------|
| NC ≤4 L/min | Floor bed, monitor SpO2 |
| NC 5-6 L/min | Step-down or tele bed |
| High-flow mask / NRB | ICU or step-down |
| HFNC | ICU |
| NIV (CPAP/BiPAP) | ICU |
| Intubated | ICU |

**Discharge Criteria (if applicable):**
- SpO2 ≥92% on ≤2 L/min NC (or baseline)
- Stable vitals for 2-4 hours
- Ambulate without significant desaturation
- Underlying cause treated/controlled
- Follow-up arranged

**Documentation:**
- Device and settings at time of disposition
- SpO2 on current therapy
- Trend (improving, stable, or worsening)
- ROX Index (if HFNC)
- ABG results (if obtained)`,recommendation:"Match disposition to oxygen requirements. HFNC and NIV require ICU-level monitoring. Ensure SpO2 targets are documented and communicated at handoff.",confidence:"recommended",citation:[1,2],calculatorLinks:[{id:"oxygen-settings",label:"Oxygen Settings Calculator"},{id:"rox-index",label:"ROX Index Calculator"}]}],c=a.length,d=["Assessment","Device Selection","Settings","Titration","Monitoring","Escalation"],e=[{num:1,text:"UpToDate. Oxygen Delivery Systems and Devices. 2025."},{num:2,text:"Farkas J. IBCC: Oxygen Therapy & High-Flow Nasal Cannula. 2024."},{num:3,text:"Kallstrom TJ. AARC Clinical Practice Guideline: Oxygen Therapy for Adults. Respir Care. 2002;47(6):717-720."},{num:4,text:"Roca O, et al. High-Flow Oxygen Therapy in Acute Respiratory Failure. Crit Care Med. 2016;44(10):1766-1773."},{num:5,text:"Rochwerg B, et al. Official ERS/ATS Clinical Practice Guidelines: Noninvasive Ventilation for Acute Respiratory Failure. Eur Respir J. 2017;50(2):1602426."},{num:6,text:"Roca O, Caralt B, Messika J, et al. An Index Combining Respiratory Rate and Oxygenation to Predict Outcome of Nasal High-Flow Therapy (ROX index). Am J Respir Crit Care Med. 2019;199(11):1368-1376. PMID: 30576221"},{num:7,text:"Masip J, et al. Non-invasive Ventilation in Acute Cardiogenic Pulmonary Edema. Intensive Care Med. 2005;31(7):882-891."},{num:8,text:"Weingart SD, Levitan RM. Preoxygenation and Prevention of Desaturation During Emergency Airway Management. Ann Emerg Med. 2012;59(3):165-175."},{num:9,text:"Chu DK, et al. Mortality and Morbidity in Acutely Ill Adults Treated with Liberal versus Conservative Oxygen Therapy: A Systematic Review and Meta-analysis. Lancet. 2018;391(10131):1693-1705."}];export{c as OXYGEN_DELIVERY_NODE_COUNT,a as OXYGEN_DELIVERY_NODES,d as OXYGEN_DELIVERY_MODULE_LABELS,b as OXYGEN_DELIVERY_CRITICAL_ACTIONS,e as OXYGEN_DELIVERY_CITATIONS};
