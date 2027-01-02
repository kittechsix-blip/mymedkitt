import"./shared-bhdkw3cb.js";var a=[{id:"hfnc-start",type:"question",module:1,title:"High-Flow Nasal Cannula: Initial Assessment",body:`**High-Flow Nasal Cannula (HFNC)** delivers warmed, humidified gas at flow rates up to 60-70 L/min via nasal prongs. [1][2]

**Key Physiological Benefits:** [1][3]
- **High FiO2 delivery:** Near 100% at max settings (vs NRB ~60-70%)
- **PEEP effect:** 3-5 cm H2O at 50-60 L/min (mouth closed)
- **Dead space washout:** Reduces anatomic dead space, improves CO2 clearance
- **Reduced work of breathing:** Even if SpO2 adequate, higher flow reduces WOB
- **Patient comfort:** Allows eating, talking, prolonged use without nasal ulceration

**Why abandon the NRB?** Standard NRB delivers only 10-15 L/min - insufficient for patients with elevated minute ventilation. Room air entrainment occurs, reducing actual FiO2 to 60-70%. [4]

[ROX Index Calculator](#/calculator/rox-index)

What is the clinical indication?`,citation:[1,2,3,4],calculatorLinks:[{id:"rox-index",label:"ROX Index Calculator"}],options:[{label:"Hypoxemic Respiratory Failure",description:"PaO2/FiO2 <300, pneumonia, ARDS, COVID-19",next:"hfnc-hypoxemic"},{label:"Post-Extubation Support",description:"Preventing reintubation after planned extubation",next:"hfnc-post-extubation"},{label:"Pre-Oxygenation / Apneic Oxygenation",description:"RSI preparation, procedural sedation",next:"hfnc-preoxygenation"},{label:"CHF / Pulmonary Edema",description:"Cardiogenic pulmonary edema, SCAPE",next:"hfnc-chf"},{label:"Immunocompromised Patient",description:"Hematologic malignancy, transplant, HIV",next:"hfnc-immunocompromised"}],summary:"HFNC for hypoxemic respiratory failure, post-extubation, pre-oxygenation — select indication"},{id:"hfnc-hypoxemic",type:"info",module:1,title:"HFNC for Hypoxemic Respiratory Failure",body:`**FLORALI Trial Evidence (Frat 2015):** [5]
- 310 patients with acute hypoxemic respiratory failure (PaO2/FiO2 <300)
- HFNC vs NIV vs standard O2
- **No difference in intubation rate overall**
- **Post hoc subgroup PaO2/FiO2 ≤200:** lower intubation with HFNC (35% vs 53% standard O2 vs 58% NIV, P=0.009); hypothesis-generating only
- **90-day mortality:** HFNC 12% vs standard O2 23% vs NIV 28%

**Why HFNC > NRB for severe hypoxemia:** [1][4]
- NRB maxes at 10-15 L/min - patients with high minute ventilation entrain room air
- HFNC at 60 L/min meets or exceeds patient inspiratory demand
- Dead space washout improves ventilatory efficiency
- PEEP effect recruits atelectatic lung

**Key Principle:** HFNC is arguably **front-line therapy** for parenchymal lung disease (pneumonia, ARDS). The FLORALI trial showed superiority over NIV in acute lung injury. [1][5]`,citation:[1,4,5],next:"hfnc-setup",summary:"HFNC vs conventional O2 for hypoxemic respiratory failure: no mortality benefit (SOHO 2026: 14.6% vs 14.6% at day 28), modestly fewer intubations (42.4% vs 48.4%). FLORALI intubation difference was not significant",skippable:!0},{id:"hfnc-post-extubation",type:"info",module:1,title:"HFNC for Post-Extubation Support",body:`**Evidence for Post-Extubation HFNC:** [6][7]

**Hernandez 2016 (High-Risk Patients):**
- HFNC vs NIV in high-risk extubation patients
- Non-inferior for reintubation at 72h (22.8% vs 19.1%)
- Better tolerated, fewer complications

**Maggiore 2014:**
- HFNC at 50 L/min vs standard O2 post-extubation
- Better oxygenation at all time points
- Lower reintubation rate (4% vs 21%)

**Current Practice:** [1][7]
- HFNC preferred over standard O2 for most post-extubation patients
- Consider NIV only for hypercapnic respiratory failure (COPD)
- Start at 50-60 L/min immediately post-extubation
- Wean flow as tolerated

**Titration:** Increase flow rate as high as patient tolerates - higher flow = more dead space washout = less work of breathing.`,citation:[1,6,7],next:"hfnc-setup",summary:"HFNC non-inferior to NIV for post-extubation support in high-risk patients",skippable:!0},{id:"hfnc-preoxygenation",type:"info",module:1,title:"HFNC for Pre-Oxygenation & Apneic Oxygenation",body:`**Pre-Oxygenation for RSI:** [8][9]
- Preferred when feasible, especially PaO2/FiO2 <150: NIV with FiO2 100% for 3-5 minutes (PREOXI: hypoxemia during intubation 9.1% vs 18.5% with oxygen mask). NRB or BVM for 3-5 minutes if NIV is contraindicated or unavailable
- **HFNC advantage:** 60 L/min flow maintains high FiO2, washes out nitrogen
- Can continue during laryngoscopy (apneic oxygenation)

**Apneic Oxygenation:** [8]
- Leave nasal cannula at 15-60 L/min during intubation attempt
- Has not been shown to extend safe apnea time in critically ill patients (pooled RCTs: about 10 seconds, not significant); do not count on extra time
- Particularly valuable in difficult airways

**Evidence is Mixed:** [9]
- FELLOW trial (2017): No difference in lowest SpO2 during intubation
- However, sicker patients and those requiring multiple attempts may benefit

**Practical Approach:**
- Use standard NC at 15 L/min or HFNC at 60 L/min during laryngoscopy
- Ensure head-up positioning (20-30 degrees)
- Continue oxygen flow throughout attempt
- Benefit most pronounced in patients with limited oxygen reserves`,citation:[8,9],next:"hfnc-setup",summary:"HFNC during RSI provides apneic oxygenation — continue during laryngoscopy at 60 L/min",skippable:!0},{id:"hfnc-chf",type:"info",module:1,title:"HFNC in CHF / Pulmonary Edema",body:`**HFNC vs CPAP/BiPAP in Cardiogenic Pulmonary Edema:**

**Key Consideration:** CPAP/BiPAP provides higher PEEP (~10-15 cm H2O) vs HFNC (~3-5 cm H2O). For **SCAPE (Sympathetic Crashing Acute Pulmonary Edema)**, BiPAP remains first-line. [10]

**When to Consider HFNC in CHF:**
- Mild-moderate pulmonary edema (not SCAPE)
- BiPAP intolerance (claustrophobia, facial trauma)
- Post-diuresis maintenance
- Bridge while setting up BiPAP

**HFNC Settings for CHF:**
- Start 40-60 L/min
- FiO2 titrate to SpO2 92-96%
- Monitor for improvement vs escalation need

**Escalation Criteria:**
- Persistent RR >30 despite HFNC
- SpO2 <90% on HFNC 60 L/min, FiO2 100%
- Worsening work of breathing
- Accessory muscle use, tripoding

**Transition to BiPAP** if not improving within 15-30 minutes. [10]

[CHF Exacerbation Consult](#/tree/chf-exacerbation)`,citation:[10],next:"hfnc-setup",summary:"NIV (BiPAP) is first-line for CHF exacerbation — HFNC if NIV intolerance",skippable:!0},{id:"hfnc-immunocompromised",type:"info",module:1,title:"HFNC in Immunocompromised Patients",body:`**Meta-Analysis Evidence (Azoulay 2010, Frat 2015):** [5][11]
- Immunocompromised patients with ARF have high mortality
- Intubation associated with increased mortality risk
- Avoiding intubation improves outcomes

**HFNC Advantages:** [11][12]
- Intubation vs standard O2: pooled data suggest a modest reduction (OR 0.74), but the largest RCT (HIGH, n=776) found no significant difference in intubation (38.7% vs 43.8%) or 28-day mortality. No proven advantage over NIV (RENOVATE: intubation or death 57.1% HFNC vs 36.4% NIV, small group stopped for futility)
- Better tolerated for prolonged periods
- Allows oral intake and communication
- Lower infection risk than NIV (no rebreathing)

**Specific Populations:**
- **Hematologic malignancy:** HFNC may delay or prevent intubation
- **Post-transplant:** Consider infection control precautions
- **HIV/AIDS:** Same indications as immunocompetent

**COVID-19:** [12]
- HFNC successful in ~53% of hospitalized COVID patients
- ROX index predictive of success (>4.88 at 12h = good prognosis)
- Mortality lower in HFNC responders
- Aerosol generation concerns led some centers to avoid HFNC early in the pandemic. This was not a guideline preference for NIV: Surviving Sepsis COVID-19 2020 suggested HFNC over NIPPV

**Caution:** Close monitoring essential - delayed intubation associated with worse outcomes.`,citation:[5,11,12],next:"hfnc-setup",summary:"HFNC reduces intubation rate in immunocompromised patients with respiratory failure",skippable:!0},{id:"hfnc-setup",type:"info",module:2,title:"HFNC Device Setup & Initial Settings",body:`**Equipment Components:** [1][2]
- Air/oxygen blender (21-100% FiO2)
- Heated humidifier (37C, 100% relative humidity)
- Single heated-wire circuit
- Large-bore nasal cannula (sized appropriately)

**Initial Settings:**

| Parameter | Starting Value | Titration |
|-----------|---------------|------------|
| Flow Rate | 30-40 L/min | Titrate to WOB (up to 60-70 L/min) |
| FiO2 | 50-60% | Titrate to SpO2 92-96% |
| Temperature | 37C | Can decrease to 34C if uncomfortable |

**Flow Rate Principle:** [1]
- Flow is titrated against **work of breathing** (respiratory rate, accessory muscle use)
- Higher flow = more dead space washout = reduced ventilatory demand
- Even if SpO2 adequate, increasing flow reduces WOB
- For severe ARF: start at 60 L/min and titrate down

**FiO2 Principle:**
- Titrate against SpO2 via pulse oximetry
- ABG not needed just to titrate FiO2 when the SpO2 trace is reliable, but SpO2 does not assess ventilation: get a blood gas (pH, PaCO2) if COPD or other hypercapnia risk, drowsiness, or rising work of breathing
- Target SpO2 92-96% (88-92% in COPD with chronic hypercapnia)

**Nasal Cannula Fit:** Prongs should not occlude nares completely - allows for exhalation.`,citation:[1,2],calculatorLinks:[{id:"hfnc-settings",label:"Initial Settings Guide"}],next:"hfnc-titration",summary:"Start flow 30-40 L/min, FiO2 to maintain SpO2 >92%, temp 37°C — titrate up to 60 L/min"},{id:"hfnc-titration",type:"info",module:2,title:"HFNC Titration Strategy",body:`**Flow Rate Titration:** [1][2]

**Increasing Flow (20 -> 60 L/min):**
- Primary benefit: Dead space washout, reduced WOB
- Secondary benefit: Modest PEEP increase (~1 cm H2O per 10 L/min)
- Oxygenation benefit minimal above baseline matching inspiratory demand

**When to Increase Flow:**
- RR >25 despite adequate SpO2
- Accessory muscle use
- Patient reports dyspnea
- Speaking in short sentences

**FiO2 Titration:**
- Start 50-60% for moderate hypoxemia
- Start 100% for severe hypoxemia, titrate down as able
- Target SpO2 92-96% (avoid hyperoxia)

**Temperature:**
- 37C is the default for full humidification; it is not the most comfortable setting (comfort was higher at 31C than at 37C at equal flow, Mauri 2018)
- 34C if patient reports discomfort
- Lower temperatures reduce humidification effectiveness

**Weaning Parameters:** [1]
Patient ready for standard NC when tolerating:
- Flow 20 L/min
- FiO2 50%
- RR <25
- No accessory muscle use

Trial standard NC at 6 L/min (~40% FiO2).`,citation:[1,2],next:"hfnc-comparison",summary:"Titrate flow first for work of breathing, then FiO2 for oxygenation target",skippable:!0},{id:"hfnc-comparison",type:"info",module:2,title:"HFNC vs NRB vs NIV Comparison",body:`**Comparison of Oxygen Delivery Devices:** [1][4]

| Feature | Standard NC | NRB | HFNC | NIV |
|---------|------------|-----|------|-----|
| Max Flow | 6 L/min | 15 L/min | 60-70 L/min | N/A |
| FiO2 | ~40% | ~60-70% | ~100% | ~100% |
| PEEP | None | None | 3-5 cm H2O | 5-15 cm H2O |
| Dead Space Washout | No | No | Yes | Variable |
| Humidification | No | No | Yes (heated) | Yes |
| Tolerability | Good | Fair | Good | Poor |
| Eating/Talking | Yes | No | Yes | No |

**Why NRB Should Be Abandoned:** [4]
- Flow rate (10-15 L/min) insufficient for patients with high minute ventilation
- Room air entrainment reduces actual FiO2 to 60-70%
- Risk of CO2 rebreathing at low flow rates
- Covers face, interferes with communication
- Aspiration risk, pressure injury potential
- **If patient needs NRB, they likely need HFNC or higher level of care**

**Key Concept:** HFNC bridges the gap between standard O2 and NIV. For parenchymal lung disease (pneumonia, ARDS), HFNC may be superior to NIV.`,citation:[1,4],next:"hfnc-rox-monitoring",summary:"HFNC vs NIV vs conventional O2: HFNC provides 3-5 cmH2O PEEP at 60 L/min flow",skippable:!0},{id:"hfnc-rox-monitoring",type:"info",module:3,title:"Monitoring on HFNC & ROX Index",body:`**Continuous Monitoring Parameters:** [1][13]
- SpO2 (continuous pulse oximetry)
- Respiratory rate
- Heart rate
- Work of breathing (accessory muscle use, nasal flaring)
- Mental status
- Ability to speak in sentences

**The ROX Index:** [13][14]
Developed to predict HFNC failure and need for intubation.

**Formula:**
\`\`\`
ROX = (SpO2/FiO2) / Respiratory Rate
\`\`\`

**Example:** SpO2 95%, FiO2 60% (0.60), RR 24
- ROX = (95/60) / 24 = 1.58 / 24 = 0.066... Wait, that's wrong.
- ROX = (SpO2/FiO2) / RR = (95/0.60) / 24 = 158.3 / 24 = **6.6**

**Interpretation (at 12 hours):** [13][14]
- **ROX ≥4.88:** Low risk of HFNC failure (~80% PPV for success)
- **ROX <3.85:** High risk of HFNC failure (consider escalation)
- **ROX 3.85-4.88:** Gray zone, close monitoring required

[ROX Index Calculator](#/calculator/rox-index)`,citation:[1,13,14],calculatorLinks:[{id:"rox-index",label:"ROX Index Calculator"}],next:"hfnc-rox-timing",summary:"ROX index = (SpO2/FiO2)/RR — monitor at 2h, 6h, 12h to predict HFNC success vs failure",safetyLevel:"warning"},{id:"hfnc-rox-timing",type:"question",module:3,title:"ROX Index: Timing & Interpretation",body:`**ROX Index Timing:** [13][14]

| Time Point | Failure Threshold | Success Threshold |
|------------|-------------------|-------------------|
| 2 hours | <2.85 | ≥4.88 |
| 6 hours | <3.47 | ≥4.88 |
| 12 hours | <3.85 | ≥4.88 |

**Key Findings from ROX Validation:** [13]
- Validated in FLORALI cohort
- At 12-20 hours: PPV for success >80% if ROX ≥4.88
- Gray zone (3.85-4.88) at 12h: only 11% of patients, 33% ultimately intubated

**ROX-HR (Modified):** [15]
Some centers incorporate heart rate:
- ROX-HR = (ROX / HR) x 100
- May improve predictive accuracy

**Clinical Integration:**
- Calculate ROX at 2, 6, and 12 hours
- Trend is as important as absolute value
- Declining ROX = concerning even if above threshold
- ROX should not replace clinical judgment

What is the current ROX index?`,citation:[13,14,15],calculatorLinks:[{id:"rox-index",label:"ROX Index Calculator"}],options:[{label:"ROX ≥4.88 (Low Risk)",description:"Continue HFNC, monitor for improvement",next:"hfnc-success"},{label:"ROX 3.85-4.88 (Gray Zone)",description:"Close monitoring, reassess in 1-2 hours",next:"hfnc-grayzone"},{label:"ROX <3.85 (High Risk)",description:"High risk of failure, consider escalation",next:"hfnc-failure-criteria",urgency:"urgent"}],summary:"ROX ≥4.88 at 2, 6 or 12h = low intubation risk. Failure cut-offs are time-specific: <2.85 at 2h, <3.47 at 6h, <3.85 at 12h",safetyLevel:"warning"},{id:"hfnc-success",type:"info",module:3,title:"HFNC Success - Continue & Wean",body:`**ROX ≥4.88 indicates low risk of HFNC failure** [13][14]

**Continue Current Therapy:**
- Maintain HFNC at current settings
- Reassess ROX every 4-6 hours
- Monitor for improvement vs stability

**Signs of Improvement:**
- RR decreasing (<25)
- Able to speak in full sentences
- Reduced accessory muscle use
- SpO2 maintained on lower FiO2
- Patient reports comfort

**Weaning Strategy:** [1]
1. **Wean FiO2 first** - target SpO2 92-96%
2. **Then wean flow** - decrease by 10 L/min increments
3. **Ready for standard NC when:** FiO2 ≤40% with SpO2 ≥92% and RR <25 (no validated flow cut-off; reduce flow per local protocol)
4. **Trial standard NC** at 6 L/min
5. **If tolerated 2-4 hours** - continue standard O2 or room air

**Caution:** Do not wean too aggressively. HFNC failure after initial success associated with worse outcomes.`,citation:[1,13,14],next:"hfnc-disposition",summary:"HFNC success: improved RR, reduced WOB, rising ROX index, stable SpO2 on lower FiO2"},{id:"hfnc-grayzone",type:"info",module:3,title:"ROX Gray Zone - Close Monitoring",body:`**ROX 3.85-4.88 = Indeterminate Risk** [13]

At 12 hours, only 11% of patients fall in this zone. Among them, 33% ultimately required intubation.

**Management:**
1. **Optimize HFNC settings:**
   - Increase flow to 60 L/min if not already
   - Ensure FiO2 appropriate for target SpO2
   - Check nasal cannula fit

2. **Address reversible factors:**
   - Secretion clearance
   - Positioning (head of bed elevation)
   - Treat underlying cause (antibiotics, bronchodilators)
   - Ensure adequate analgesia if pain limiting breathing

3. **Reassess in 1-2 hours:**
   - Recalculate ROX
   - Assess trend (improving vs worsening)
   - Evaluate work of breathing

4. **Escalation discussion:**
   - Early ICU consult if not already in ICU
   - Discuss intubation plan with patient/family
   - Have NIV available as bridge if needed

**Key Principle:** Gray zone patients require vigilance. Trend matters more than single value.`,citation:[13],next:"hfnc-rox-timing",summary:"ROX 3.85-4.88: grey zone — reassess hourly, prepare for escalation if declining trend"},{id:"hfnc-failure-criteria",type:"info",module:4,title:"HFNC Failure Criteria",body:`**Clinical Signs of HFNC Failure:** [1][13][14]

**ROX Index:**
- ROX <2.85 at 2 hours
- ROX <3.47 at 6 hours
- ROX <3.85 at 12 hours
- Declining ROX despite optimization

**Clinical Indicators:**
- **RR >35** despite maximal HFNC
- **SpO2 ≤92%** (≤88% in COPD with chronic hypercapnia) despite FiO2 60% or higher at maximal flow
- **Accessory muscle use** - sternocleidomastoid recruitment
- **Paradoxical abdominal breathing**
- **Altered mental status** - confusion, agitation, somnolence
- **Inability to speak** in sentences
- **Hemodynamic instability** - requiring vasopressors
- **Copious secretions** patient cannot clear

**Risk of Delayed Intubation:** [16]
- Prolonged HFNC trial before intubation associated with worse outcomes
- HFNC success/failure usually apparent within 24-48 hours
- Escalate as soon as ROX or clinical failure criteria are met at the 2, 6 or 12 hour checks; do not wait 24-48 hours (intubation after 48 hours of HFNC: ICU mortality 66.7% vs 39.2%)

**Key Message:** HFNC failure is not a failure of the modality - it is recognition that the patient needs more support. Early recognition prevents adverse outcomes.`,citation:[1,13,14,16],calculatorLinks:[{id:"hfnc-escalation",label:"Failure Criteria Checker"}],next:"hfnc-escalation-options",summary:"HFNC failure: ROX declining, RR >35, persistent accessory muscle use, worsening ABG — do NOT delay intubation",safetyLevel:"critical"},{id:"hfnc-escalation-options",type:"question",module:4,title:"Escalation Options",body:`**When HFNC Fails, Options Include:** [1][2]

**1. Non-Invasive Ventilation (NIV/BiPAP):**
- Higher PEEP (10-15 cm H2O vs 3-5 cm H2O)
- Pressure support reduces WOB further
- Best for: COPD, CHF, mild-moderate ARDS
- Caution: May delay necessary intubation

**2. Intubation & Mechanical Ventilation:**
- Definitive airway protection
- Full ventilatory support
- Required for: altered mental status, inability to protect airway, refractory hypoxemia, hemodynamic instability

**ERS Guidelines Recommendation:** [2]
- HFNC suggested over NIV for acute hypoxemic respiratory failure (weak recommendation)
- NIV suggested over HFNC for acute hypercapnic respiratory failure (COPD)

**Decision Framework:**
- If failure due to hypoxemia alone (pneumonia, ARDS): intubate without delay. ERS/ATS 2017 makes no recommendation for NIV in de novo hypoxemic failure; the main risk is delaying a needed intubation. NIV trial only in carefully selected patients (no AMS, shock or multiorgan failure), in the ICU with an experienced team, reassessed early and intubated promptly if not improving
- If failure with altered mental status or hemodynamic instability: Intubate
- If failure with hypercapnia (COPD): NIV preferred

Select escalation pathway:`,citation:[1,2],options:[{label:"Trial NIV/BiPAP",description:"Protecting airway, no hemodynamic instability",next:"hfnc-niv-trial"},{label:"Proceed to Intubation",description:"AMS, hemodynamic instability, or NIV failure",next:"hfnc-intubation",urgency:"critical"}],summary:"Escalation: NIV trial (if appropriate) or intubation — delayed intubation increases mortality",safetyLevel:"critical"},{id:"hfnc-niv-trial",type:"info",module:4,title:"Transition to NIV",body:`**NIV Settings After HFNC Failure:** [1][2]

**Initial BiPAP Settings:**
- IPAP: 12-16 cm H2O
- EPAP: 8-10 cm H2O
- FiO2: 100% initially, titrate down
- Rise time: 150-200 ms

**CPAP (for CHF):**
- Start 8-10 cm H2O
- Titrate up to 15-20 cm H2O as needed
- FiO2 to maintain SpO2 92-96%

**Monitoring on NIV:**
- Reassess within 1-2 hours
- If no improvement, proceed to intubation
- Do not delay intubation for prolonged NIV trial

**Contraindications to NIV:**
- Altered mental status (GCS <10)
- Hemodynamic instability
- Copious secretions
- Facial trauma or surgery
- High aspiration risk
- Inability to cooperate

**Failure of NIV:** If no improvement within 1-2 hours or any contraindication develops, proceed to intubation immediately.`,citation:[1,2],next:"hfnc-disposition",summary:"NIV trial appropriate for COPD or CHF — if no improvement in 1-2h, proceed to intubation",skippable:!0},{id:"hfnc-intubation",type:"info",module:4,title:"Intubation After HFNC Failure",body:`**Intubation Considerations:** [1][8]

**Pre-Intubation Optimization:**
- Continue HFNC during preparation (apneic oxygenation benefit)
- Head-up positioning 20-30 degrees
- Preoxygenate 3-5 minutes: if severely hypoxemic (PaO2/FiO2 <150) and no NIV contraindication (vomiting, unprotected airway, facial trauma), use noninvasive ventilation at FiO2 100%; otherwise max HFNC settings (60 L/min, FiO2 100%)
- Have vasopressors ready (push-dose epinephrine or norepinephrine)

**Induction Agent Selection:**
- **Ketamine:** 1-2 mg/kg IV - bronchodilation; does not protect against hypotension (RSI trial 2025: cardiovascular collapse 22.1% vs 17.0% with etomidate, no difference in 28-day mortality)
- **Etomidate:** 0.3 mg/kg IV - hemodynamically neutral
- **Propofol:** 1-1.5 mg/kg IV, titrated (label dose for elderly, debilitated or ASA III-IV patients) - caution with hypotension

**Apneic Oxygenation:** [8]
- Leave nasal cannula (standard or HFNC) at 15-60 L/min during attempt
- Extends safe apnea time

**Post-Intubation:**
- Lung-protective ventilation (6-8 mL/kg IBW)
- PEEP titration per ARDSNet or driving pressure
- Target SpO2 92-96%, avoid hyperoxia
- Early sedation optimization

[Push-Dose Pressors](#/tree/push-dose-pressors)`,citation:[1,8],next:"hfnc-disposition",summary:"Continue HFNC at 60 L/min during intubation for apneic oxygenation — do not disconnect"},{id:"hfnc-copd",type:"info",module:5,title:"HFNC in COPD",body:`**COPD Considerations:** [2][17]

**Traditional Teaching:** NIV is first-line for COPD exacerbation with hypercapnia.

**Emerging Role of HFNC in COPD:**
- May be effective for mild-moderate exacerbations
- Better tolerated than NIV for prolonged use
- Dead space washout improves CO2 clearance
- Less effective than NIV for severe hypercapnia (pH <7.25)

**ROX Index in COPD:** [17]
- ROX index was developed in pneumonia patients
- Predictive value less clear in COPD
- Use clinical judgment alongside ROX

**When to Use HFNC in COPD:**
- Mild hypercapnia (pH >7.35, PCO2 45-55)
- NIV intolerance
- Stable COPD with hypoxemia
- Weaning from NIV

**When to Use NIV in COPD:**
- Acute respiratory acidosis (pH ≤7.35 with PaCO2 >45 mmHg), especially with RR >20-24 despite standard medical therapy
- COPD-CHF overlap with pulmonary edema
- Prior successful NIV use

**Key Point:** Do not use HFNC as substitute for NIV in severe hypercapnic respiratory failure.`,citation:[2,17],next:"hfnc-disposition",summary:"COPD: NIV (BiPAP) remains first-line — HFNC as alternative if NIV-intolerant",skippable:!0},{id:"hfnc-obesity",type:"info",module:5,title:"HFNC in Obesity",body:`**Obese Patients Present Unique Challenges:** [1][2]

**Physiological Considerations:**
- Reduced FRC due to abdominal pressure on diaphragm
- Increased atelectasis, especially when supine
- Higher oxygen consumption
- Difficult airway risk if intubation needed

**HFNC Benefits in Obesity:**
- PEEP effect helps recruit atelectatic lung
- Better tolerated than NIV mask on obese face
- Continuous O2 delivery during apneic periods

**Positioning:** [1]
- **Reverse Trendelenburg** or sitting upright essential
- Supine position worsens atelectasis and hypoxemia
- 30-45 degree head elevation minimum

**HFNC Settings:**
- Higher flow rates often needed (50-70 L/min)
- FiO2 titrate to SpO2 92-96%

**Escalation Threshold:**
- Lower threshold for NIV trial due to atelectasis component
- BiPAP may recruit lung more effectively
- Early intubation if needed - difficult airway anticipated

**Key Point:** Positioning is critical in obese patients. Reverse Trendelenburg dramatically improves oxygenation.`,citation:[1,2],next:"hfnc-disposition",summary:"Obese patients may need higher flows (60 L/min) and elevated HOB for adequate PEEP effect",skippable:!0},{id:"hfnc-pediatrics",type:"info",module:5,title:"HFNC in Pediatric Patients",body:`**Pediatric HFNC Applications:** [18]

**Bronchiolitis:**
- Most studied pediatric indication
- HFNC reduces need for ICU admission
- May prevent intubation in moderate-severe bronchiolitis

**Flow Rate by Age:**
| Age | Starting Flow | Max Flow |
|-----|--------------|----------|
| Infant | 2 L/kg/min | 2 L/kg/min (max 25 L/min in the PARIS trial; do not exceed the cannula's rated flow) |
| 1-5 years | 1-2 L/kg/min | Up to 20-25 L/min |
| >5 years | 1 L/kg/min | Up to 50 L/min |

**Pediatric Considerations:**
- Smaller nasal cannula sizes available
- Temperature tolerance varies (may need 34C)
- Close monitoring essential (children decompensate quickly)
- Family anxiety - explain device and expected sounds

**Failure Indicators:**
- Increasing RR or WOB after 1-2 hours
- Declining mental status
- Poor feeding
- Apnea

**Note:** Pediatric ROX index not well validated - use clinical judgment.`,citation:[18],next:"hfnc-disposition",summary:"Pediatric flows: 2 L/kg/min max — bronchiolitis has strongest evidence for pediatric HFNC",skippable:!0},{id:"hfnc-dnr-comfort",type:"info",module:5,title:"HFNC in DNR/Comfort Care",body:`**HFNC as Comfort Measure:** [1]

**Advantages for Comfort Care:**
- Reduces dyspnea without invasive intervention
- Allows communication with family
- Permits oral intake
- More comfortable than NRB mask
- Maintains dignity

**Settings for Comfort:**
- Titrate to patient comfort, not SpO2 goals
- Lower flow rates may be sufficient
- Humidity provides comfort for dry airways

**Goals of Care Discussion:**
- HFNC is **not** life-sustaining in same way as intubation
- Can be consistent with comfort-focused care
- Clarify that HFNC does not prevent natural death from respiratory failure
- Can be discontinued if patient declines further

**Family Expectations:**
- Explain device will ease breathing but not cure disease
- Patient can still speak, eat, interact
- May provide time for family presence
- Death from respiratory failure will still occur if that is disease trajectory

**Documentation:** Clearly document goals of care, HFNC rationale, and that this is consistent with comfort-focused approach.`,citation:[1],next:"hfnc-disposition",summary:"HFNC appropriate for comfort care in DNR/DNI patients — reduces dyspnea without intubation",skippable:!0},{id:"hfnc-disposition",type:"result",module:6,title:"HFNC Disposition Recommendations",body:`**ICU Admission Criteria:** [1][2]
- HFNC flow >40 L/min + FiO2 >50%
- ROX <4.88 at any time point
- Concern for impending respiratory failure
- Hemodynamic instability
- Need for frequent reassessment
- Post-intubation care

**Step-Down/Telemetry:**
- Stable on HFNC ≤40 L/min, FiO2 ≤50%
- ROX >4.88 and stable/improving
- No hemodynamic concerns
- Underlying cause being treated

**Floor (if HFNC available):**
- Weaning HFNC with plan for standard O2
- Low risk for deterioration
- Some hospitals have floor HFNC protocols

**Discharge Considerations:**
- Rarely discharged directly from ED on HFNC
- Home HFNC exists but requires careful patient selection
- Ensure standard O2 needs can be met at home
- Follow-up with pulmonology within 1 week`,recommendation:"Disposition based on HFNC settings, ROX index, hemodynamic stability, and trajectory. ICU for high FiO2/flow requirements or ROX <4.88. Step-down for stable patients with improving trajectory. Ensure monitoring capability matches patient acuity.",confidence:"recommended",citation:[1,2],calculatorLinks:[{id:"rox-index",label:"ROX Index Calculator"}],summary:"ICU admission for HFNC — requires continuous monitoring and rapid escalation capability"},{id:"hfnc-summary",type:"info",module:6,title:"HFNC Quick Reference",body:`**HFNC Key Points Summary:**

**Indications:**
- Hypoxemic respiratory failure (PaO2/FiO2 <300)
- Post-extubation support
- Pre-oxygenation/apneic oxygenation
- Immunocompromised with ARF
- NIV intolerance

**Initial Settings:**
- Flow: 30-60 L/min (titrate to WOB)
- FiO2: 50-100% (titrate to SpO2 92-96%)
- Temperature: 37C (decrease if uncomfortable)

**ROX Index:**
- Formula: (SpO2/FiO2) / RR
- Success: ≥4.88 at 2, 6, or 12 hours
- Failure: <2.85 (2h), <3.47 (6h), <3.85 (12h)

**When to Escalate:**
- ROX below thresholds
- RR >35 despite max HFNC
- SpO2 <88% on max settings
- Altered mental status
- Hemodynamic instability

**Key Principle:** HFNC is front-line for parenchymal lung disease. Higher flow = less work of breathing, even if SpO2 is adequate. Abandon the NRB.`,citation:[1,2,4,5,13],calculatorLinks:[{id:"rox-index",label:"ROX Index Calculator"}],summary:"HFNC: start 30-40 L/min, titrate to 60, monitor ROX index, escalate early if failing"}],b=["Indications & Assessment","Device Settings","Monitoring & ROX Index","Escalation Criteria","Special Populations","Disposition"],c=23,d=[{text:"Starting flow: 30-60 LPM (start at 40 LPM, titrate to comfort)",nodeId:"hfnc-setup"},{text:"FiO₂: start at minimum needed for SpO₂ 92-96% (avoid excessive oxygen)",nodeId:"hfnc-setup"},{text:"ROX Index q2h: (SpO₂/FiO₂) / RR. ROX <3.85 at 2-6h predicts HFNC failure",nodeId:"hfnc-rox-monitoring"},{text:"Escalate to NIV/intubation if ROX declining, RR >30, work of breathing worsening, or pH <7.25",nodeId:"hfnc-escalation-options"},{text:"Best evidence for hypoxemic respiratory failure (COVID, pneumonia, ARDS)",nodeId:"hfnc-hypoxemic"},{text:"Avoid in pure hypercarbic respiratory failure (COPD, obesity hypoventilation) - use NIV instead",nodeId:"hfnc-copd"},{text:"Monitor for aerosol generation risk - use airborne precautions for COVID/TB",nodeId:"hfnc-setup"},{text:"Wean by decreasing FiO₂ first, then flow (wean to 30 LPM before transitioning to NC)",nodeId:"hfnc-disposition"},{text:'Early intubation for impending respiratory arrest - do NOT delay for "HFNC trial"',nodeId:"hfnc-intubation"},{text:"ROX Index >4.88 at 12h predicts HFNC success",nodeId:"hfnc-success"}],e=[{num:1,text:"Farkas J. Noninvasive Respiratory Support. Internet Book of Critical Care (IBCC). EMCrit. 2025."},{num:2,text:"Oczkowski S, Ergan B, Bos L, et al. ERS Clinical Practice Guidelines: High-Flow Nasal Cannula in Acute Respiratory Failure. Eur Respir J. 2022;59(4):2101574."},{num:3,text:"Nishimura M. High-Flow Nasal Cannula Oxygen Therapy in Adults: Physiological Benefits, Indication, Clinical Benefits, and Adverse Effects. Respir Care. 2016;61(4):529-541."},{num:4,text:"Weingart SD. Why the Nonrebreather Should Be Abandoned. ACEP Now. 2024."},{num:5,text:"Frat JP, Thille AW, Mercat A, et al. High-Flow Oxygen Through Nasal Cannula in Acute Hypoxemic Respiratory Failure (FLORALI). N Engl J Med. 2015;372(23):2185-2196."},{num:6,text:"Hernandez G, Vaquero C, Colinas L, et al. Effect of Postextubation High-Flow Nasal Cannula vs Noninvasive Ventilation on Reintubation and Postextubation Respiratory Failure in High-Risk Patients. JAMA. 2016;316(15):1565-1574."},{num:7,text:"Maggiore SM, Idone FA, Vaschetto R, et al. Nasal High-Flow versus Venturi Mask Oxygen Therapy After Extubation. Am J Respir Crit Care Med. 2014;190(3):282-288."},{num:8,text:"Weingart SD. High-Flow Nasal Cannula for Apneic Oxygenation. PulmCrit (EMCrit). 2015."},{num:9,text:"Semler MW, Janz DR, Lentz RJ, et al. Randomized Trial of Apneic Oxygenation During Endotracheal Intubation of the Critically Ill (FELLOW). Am J Respir Crit Care Med. 2016;193(3):273-280."},{num:10,text:"Weingart SD. EMCrit IBCC: Sympathetic Crashing Acute Pulmonary Edema (SCAPE). emcrit.org/ibcc/scape. 2024."},{num:11,text:"Cortegiani A, Crimi C, Sanfilippo F, et al. High Flow Nasal Therapy in Immunocompromised Patients with Acute Respiratory Failure: A Systematic Review and Meta-Analysis. J Crit Care. 2019;50:250-256."},{num:12,text:"Davis MD. 2023 Year in Review: High-Flow Nasal Cannula for COVID-19. Respir Care. 2024;69(12):1599-1608."},{num:13,text:"Roca O, Caralt B, Messika J, et al. An Index Combining Respiratory Rate and Oxygenation to Predict Outcome of Nasal High-Flow Therapy. Am J Respir Crit Care Med. 2019;199(11):1368-1376."},{num:14,text:"Roca O, Messika J, Caralt B, et al. Predicting Success of High-Flow Nasal Cannula in Pneumonia Patients with Hypoxemic Respiratory Failure: The Utility of the ROX Index. J Crit Care. 2016;35:200-205."},{num:15,text:"Goh KJ, Chai HZ, Ong TH, et al. Early Prediction of High Flow Nasal Cannula Therapy Outcomes Using a Modified ROX Index Incorporating Heart Rate. PLoS One. 2020;15(8):e0236629."},{num:16,text:"Kang BJ, Koh Y, Lim CM, et al. Failure of High-Flow Nasal Cannula Therapy May Delay Intubation and Increase Mortality. Intensive Care Med. 2015;41(4):623-632."},{num:17,text:"Schaeffer BZ, Fazio SA, Stocking JC, et al. Using the ROX Index to Predict Treatment Outcome for High-Flow Nasal Cannula and/or Noninvasive Ventilation in Patients With COPD Exacerbations. Respir Care. 2024;69(12):1599-1608."},{num:18,text:"Milesi C, Boubal M, Jacquot A, et al. High-Flow Nasal Cannula: Recommendations for Daily Practice in Pediatrics. Ann Intensive Care. 2014;4:29."}];export{c as HFNC_NODE_COUNT,a as HFNC_NODES,b as HFNC_MODULE_LABELS,d as HFNC_CRITICAL_ACTIONS,e as HFNC_CITATIONS};
