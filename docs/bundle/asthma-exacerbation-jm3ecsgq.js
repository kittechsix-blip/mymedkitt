import"./shared-qab3xfew.js";var a=[{id:"asthma-start",type:"info",module:1,title:"Asthma Exacerbation",body:`**Asthma exacerbation** = acute worsening of symptoms requiring escalation of therapy. [1][2]

**Key Principle:** Maximize medical therapy aggressively before considering intubation. Most patients can avoid intubation with proper management.

**This consult covers:**
• Severity classification
• Maximizing bronchodilator therapy
• BiPAP with appropriate sedation
• Intubation approach (when unavoidable)
• Ventilator settings for obstructive physiology
• PFT-based disposition

**EMCrit Pearl:** "The best treatment for status asthmaticus is to not intubate the patient." [3]`,images:[{src:"images/asthma-exacerbation/asthma-airway-diagram.jpg",alt:"NHLBI diagram comparing normal airway cross-section to asthmatic airway with mucosal edema, bronchospasm, and mucus plugging",caption:"Acute asthma pathophysiology — mucosal edema, bronchospasm, and mucus plugging. Explains why beta-agonists + steroids + magnesium are the triad of treatment. (Public Domain, NHLBI/NIH)"}],citation:[1,2,3],calculatorLinks:[{id:"pef-predicted",label:"PEF % Predicted"},{id:"asthma-severity",label:"Severity Score"}],next:"asthma-severity",summary:"Maximize medical therapy before intubation — most patients can avoid the tube with proper management",skippable:!0},{id:"asthma-severity",type:"question",module:1,title:"Severity Classification",body:`**Classify severity to guide therapy intensity:** [1][2]

**MILD-MODERATE:**
• Can speak in phrases/sentences
• Prefers sitting to lying
• Not agitated
• RR <30, HR <120
• SpO2 90-95%
• PEF >50% predicted

**SEVERE:**
• Speaks only in words
• Sits hunched forward
• Agitated
• RR ≥30, HR ≥120
• SpO2 <90%
• PEF ≤50% predicted

**LIFE-THREATENING:**
• **Silent chest** (no wheezing = no air movement)
• Drowsy, confused, or exhausted
• Bradycardia or hypotension
• SpO2 <90% despite O2
• PEF <25% or unable to perform

**⚠️ Silent chest is a DIRE sign - indicates critically severe obstruction**`,citation:[1,2],options:[{label:"Mild-Moderate",description:"PEF >50%, speaks phrases, SpO2 90-95%",next:"asthma-mild-moderate"},{label:"Severe",description:"PEF ≤50%, speaks words only, SpO2 <90%",next:"asthma-severe-immediate"},{label:"Life-Threatening",description:"Silent chest, AMS, bradycardia, PEF <25%",next:"asthma-critical"}],summary:"Classify severity by speech, RR, HR, SpO2, PEF — silent chest is a DIRE sign of critically severe obstruction",safetyLevel:"warning"},{id:"asthma-mild-moderate",type:"info",module:1,title:"Mild-Moderate Management",body:`**Standard initial treatment:** [1][2][4]

**Immediate Actions:**
1. **SABA**: Albuterol 2.5-5mg nebulized q20min x 3 doses
2. [Ipratropium](#/drug/ipratropium-neb/acute asthma exacerbation): 0.5mg nebulized with first 3 albuterol doses
3. **Steroids**: Prednisone 40-60mg PO or methylpred 125mg IV
4. **Supplemental O2**: Target SpO2 93-95%

**Response Assessment at 60-90 min:**
• Good response (PEF >70%) → Discharge pathway
• Incomplete response (PEF 50-70%) → Continue treatment
• Poor response (PEF <50%) → Escalate to severe protocol

**Key Points:**
• Early steroids reduce admission rates [4]
• Ipratropium adds benefit in first hour only
• Reassess frequently - patients can deteriorate rapidly`,citation:[1,2,4],calculatorLinks:[{id:"pef-predicted",label:"PEF % Predicted"}],next:"asthma-response-assessment",summary:"SABA q20min x3, ipratropium first hour only, steroids early (reduce admissions), reassess at 60-90 min by PEF"},{id:"asthma-response-assessment",type:"question",module:1,title:"Treatment Response",body:`**Reassess at 60-90 minutes:**

Check:
• Symptom improvement
• Respiratory rate
• SpO2 on room air or minimal O2
• **Peak Expiratory Flow (PEF)**

[PEF Calculator](#/calculator/pef-predicted)

What is the PEF response?`,options:[{label:"PEF >70% - Good Response",description:"Symptom resolution, SpO2 ≥94% RA",next:"asthma-disposition-criteria"},{label:"PEF 50-70% - Incomplete",description:"Some improvement, still symptomatic",next:"asthma-continuous-nebs"},{label:"PEF <50% - Poor Response",description:"Minimal improvement despite therapy",next:"asthma-severe-immediate"}],summary:"PEF-guided reassessment at 60-90 min — >70% discharge, 50-70% continue, <50% escalate to severe protocol"},{id:"asthma-severe-immediate",type:"info",module:1,title:"Severe - Immediate Actions",body:`**Severe exacerbation requires AGGRESSIVE therapy:** [1][3][5]

**IMMEDIATE SIMULTANEOUS ACTIONS:**
1. **High-flow O2**: NRB or HFNC to maintain SpO2 ≥92%
2. **Continuous nebs**: Start immediately (not intermittent)
3. **IV steroids**: Methylprednisolone 125mg IV
4. **IV access**: Large bore, draw labs
5. **IV Magnesium**: 2g over 20 minutes

**Labs to Draw:**
• VBG (pH, pCO2 - rising CO2 is ominous)
• BMP (K+ often low from beta-agonists)
• Consider troponin if cardiac history

**Continuous Monitoring:**
• SpO2, RR, ability to speak
• Reassess every 15-30 minutes
• Prepare for escalation if no improvement

**\uD83D\uDEA8 If no improvement in 30-60 min → escalate therapies**`,citation:[1,3,5],next:"asthma-continuous-nebs",summary:"Continuous nebs, methylpred 125mg IV, Mg 2g IV over 20min, VBG for rising CO2 — escalate if no improvement in 30-60min",safetyLevel:"warning"},{id:"asthma-critical",type:"info",module:1,title:"Life-Threatening - Critical",body:`**\uD83D\uDEA8 CRITICAL STATUS - IMPENDING RESPIRATORY FAILURE:** [3][6]

**Immediate Actions:**
1. **Call for help** - anesthesia, ICU, RT
2. **Prepare airway equipment** - but don't intubate yet if possible
3. **Aggressive medical therapy** while preparing
4. **BiPAP with ketamine sedation** only if alert and protecting the airway

**Signs of Impending Arrest:**
• Silent chest
• Altered mental status
• Bradycardia
• Hypotension
• Cyanosis

**If Patient Arrests:**
Proceed immediately to intubation - no time for DSI

**If Patient Alert and Protecting the Airway:**
Try maximum medical therapy + BiPAP with ketamine first.

"Intubation is often the beginning of the end in severe asthma" [3]`,citation:[3,6],next:"asthma-critical-decision",summary:"Impending arrest: silent chest, AMS, bradycardia. BiPAP + ketamine only if alert and protecting the airway",safetyLevel:"critical"},{id:"asthma-critical-decision",type:"question",module:1,title:"Critical - Next Step",body:"What is the patient's current status?",options:[{label:"Alert, protecting airway",description:"Try max medical therapy + BiPAP",next:"asthma-bipap-sedation"},{label:"Altered but still breathing",description:"No BiPAP trial. Intubate now: delayed sequence",next:"asthma-dsi"},{label:"Obtunded, agonal or arresting",description:"Must intubate immediately",next:"asthma-crash-airway"}],summary:"Alert, protecting airway → max therapy + BiPAP; altered → intubate (DSI); obtunded or arresting → intubate immediately"},{id:"asthma-continuous-nebs",type:"info",module:2,title:"Continuous Nebulization",body:`**Continuous nebulization is superior to intermittent for severe asthma:** [7]

**Protocol:**
• [Albuterol](#/drug/albuterol-neb/bronchospasm): 10-15mg/hr continuous (undiluted albuterol in nebulizer)
• [Ipratropium](#/drug/ipratropium-neb/acute asthma exacerbation): Add 0.5mg to first hour only
• Run continuously until patient improves

**How to Set Up:**
1. Attach nebulizer to O2 at 8-10 L/min
2. Add undiluted albuterol 5mg/mL (3-4 mL = 15-20mg)
3. Run until empty, immediately refill
4. Use inline nebulizer if on BiPAP/HFNC

**Evidence:**
• Cochrane review: continuous > intermittent in severe asthma
• Fewer hospitalizations, greater FEV1 improvement
• Safe - monitor for tremor, tachycardia, hypokalemia [7]

**Monitor for Beta-Agonist Side Effects:**
• Tachycardia (usually tolerable)
• Hypokalemia - check q2-4h, replace aggressively
• Tremor
• Lactic acidosis (usually mild)`,citation:[7],next:"asthma-magnesium",summary:"Continuous nebs (10-15mg/hr albuterol) superior to intermittent — monitor K+, tachycardia, lactic acidosis"},{id:"asthma-magnesium",type:"info",module:2,title:"IV Magnesium Sulfate",body:`**Magnesium is a bronchodilator for SEVERE asthma:** [5][8]

**Dosing:**
• **2 grams IV over 20 minutes**
• Can repeat x1 if severe
• Max benefit in severe asthma (PEF <25%)

**Mechanism:**
• Smooth muscle relaxation
• Inhibits calcium-mediated bronchoconstriction
• Decreases inflammatory mediator release

**Evidence:**
• NNT = 4 to prevent hospitalization in severe asthma [8]
• Most benefit when PEF <25% predicted
• Safe with minimal side effects

**Side Effects:**
• Flushing, warmth (common, benign)
• Hypotension (rare at this dose)
• Respiratory depression (very rare)

**⚠️ Less effective in mild-moderate asthma - reserve for severe cases**

Check Mg level only if giving multiple doses or renal impairment`,citation:[5,8],next:"asthma-adjunct-decision",summary:"IV Mg 2g over 20min — NNT 4 to prevent admission in severe asthma (PEF <25%), less effective in mild-moderate"},{id:"asthma-adjunct-decision",type:"question",module:2,title:"Adjunct Therapy",body:`Patient has received continuous nebs and IV magnesium.

What is the response?`,options:[{label:"Improving",description:"Continue monitoring",next:"asthma-disposition-criteria"},{label:"Not Improving - Add Ketamine",description:"Bronchodilatory properties",next:"asthma-ketamine"},{label:"Not Improving - Add Epinephrine",description:"SC/IM or IV for critical",next:"asthma-epinephrine"},{label:"Fatiguing - Need BiPAP",description:"Non-invasive ventilation",next:"asthma-bipap-indications"}],summary:"Assess response after continuous nebs + Mg — route to ketamine, epinephrine, BiPAP, or disposition"},{id:"asthma-ketamine",type:"info",module:2,title:"Ketamine for Bronchospasm",body:`**Ketamine has bronchodilatory properties:** [9]

**Mechanism:**
• Direct smooth muscle relaxation
• Catecholamine release (endogenous epinephrine)
• Inhibits vagal-mediated bronchoconstriction

**Dosing for Bronchospasm (sub-dissociative):**
• **0.1-0.2 mg/kg IV bolus** (10-20mg for typical adult)
• Can repeat q10-15 min as needed
• Or **0.5 mg/kg/hr IV infusion**

**Benefits in Asthma:**
• Does NOT cause respiratory depression at sub-dissociative doses
• Bronchodilation without airway collapse
• Can use as sedation for BiPAP (see next)
• Maintains airway reflexes

**Side Effects:**
• Emergence reaction (rare at low doses)
• Hypersalivation - give glycopyrrolate 0.2mg IV if needed
• Nystagmus, feeling "weird"

**EMCrit Pearl:** "Ketamine is the sedative of choice in severe asthma - it opens airways rather than collapsing them" [9]`,citation:[9],next:"asthma-ketamine-next",summary:"Sub-dissociative ketamine 0.1-0.2 mg/kg — bronchodilatory without respiratory depression, ideal BiPAP sedative"},{id:"asthma-ketamine-next",type:"question",module:2,title:"After Ketamine",body:"What is the next step?",options:[{label:"Use for BiPAP Sedation",description:"Only if alert and protecting the airway",next:"asthma-bipap-sedation"},{label:"Add Epinephrine",description:"Still not improving",next:"asthma-epinephrine"},{label:"Reassess",description:"Check response",next:"asthma-disposition-criteria"}],summary:"Route after ketamine — BiPAP sedation, add epinephrine, or reassess for disposition"},{id:"asthma-epinephrine",type:"info",module:2,title:"Epinephrine",body:`**Epinephrine for severe asthma unresponsive to beta-agonists:** [10][11]

**Routes & Dosing:**

**Subcutaneous/IM:**
• **0.3-0.5 mg (1:1000) IM/SQ q20min x 3 doses**
• Same as anaphylaxis dosing
• Fast-acting, effective for severe asthma

**IV (for critical patients):**
• **Push-dose epi: 10-20 mcg IV q2-3min**
• Or infusion: 1-10 mcg/min
• Reserve for impending arrest

**Nebulized Epinephrine:**
• L-epinephrine 0.5mL of 2.25% (racemic) in 3mL NS
• Or regular epinephrine 3-5mg (3-5mL of 1:1000)
• Add to continuous albuterol

**When to Use:**
• Severe asthma failing SABA
• Young patients without cardiac disease
• Anaphylaxis component suspected

**⚠️ Caution in elderly, cardiac history, hypertension**

**Pearl:** IM epinephrine is safe and underutilized in severe asthma [10]`,citation:[10,11],next:"asthma-epi-next",summary:"IM epi 0.3-0.5mg q20min x3 — safe and underutilized in severe asthma, caution in elderly/cardiac patients",safetyLevel:"warning"},{id:"asthma-epi-next",type:"question",module:2,title:"After Epinephrine",body:"What is the response after epinephrine?",options:[{label:"Improving",description:"Continue monitoring",next:"asthma-disposition-criteria"},{label:"Need BiPAP",description:"Fatiguing, needs support",next:"asthma-bipap-indications"},{label:"Need Intubation",description:"Failing all therapies",next:"asthma-intubation-indications"}],summary:"Assess response after epinephrine — route to disposition, BiPAP, or intubation"},{id:"asthma-bipap-indications",type:"info",module:3,title:"BiPAP - Indications",body:`**BiPAP can prevent intubation in severe asthma:** [12]

**Indications for BiPAP:**
• Severe asthma failing maximal medical therapy
• Fatigue/respiratory distress despite treatment
• Rising pCO2 on VBG
• Patient still alert and cooperative

**Contraindications:**
• Altered mental status
• Inability to protect airway
• Facial trauma/burns
• Uncooperative patient (consider sedation first)
• Hemodynamic instability

**Evidence:**
• Cochrane review shows benefit in acute asthma [12]
• Reduces work of breathing
• Can deliver nebulized meds through circuit
• Bridge to allow medications time to work

**Key Concept:**
BiPAP "buys time" for medications to work. Combine with ketamine sedation if patient is anxious or fighting the mask.`,citation:[12],next:"asthma-bipap-settings",summary:"BiPAP buys time for meds to work — contraindicated with AMS, inability to protect airway, hemodynamic instability"},{id:"asthma-bipap-settings",type:"info",module:3,title:"BiPAP Settings",body:`**Initial BiPAP Settings for Asthma:** [3][12]

**Starting Settings:**
• **EPAP (PEEP): 5 cm H2O** - start LOW
• **IPAP: 10-12 cm H2O** - titrate for comfort
• **Pressure Support = IPAP - EPAP = 5-7 cm H2O**
• **FiO2: Start at 100%, wean to SpO2 92-95%**

**Why LOW PEEP in Asthma?**
• Asthmatics have severe air-trapping (auto-PEEP)
• External PEEP can worsen hyperinflation
• Start low, only increase if needed

**Titration:**
• Increase IPAP by 2 cm q5-10 min for comfort/tidal volume
• Max IPAP usually 15-18 cm H2O
• Keep EPAP low (5-8) unless clear benefit

**Add Inline Nebulizer:**
• Continue continuous albuterol through BiPAP circuit
• Place nebulizer between mask and expiratory port

**Monitoring:**
• Respiratory rate (should decrease)
• Patient comfort
• VBG at 30-60 min (pCO2 should improve)
• SpO2 (target 92-95%)`,citation:[3,12],next:"asthma-bipap-tolerance",summary:"Start LOW PEEP (EPAP 5) — asthmatics have auto-PEEP, external PEEP worsens hyperinflation; add inline nebs"},{id:"asthma-bipap-tolerance",type:"question",module:3,title:"BiPAP Tolerance",body:"Is the patient tolerating BiPAP?",options:[{label:"Yes - Tolerating Well",description:"Continue monitoring",next:"asthma-bipap-success"},{label:"No - Anxious/Fighting",description:"Needs sedation",next:"asthma-bipap-sedation"},{label:"Failing BiPAP",description:"Consider intubation",next:"asthma-intubation-indications"}],summary:"Assess BiPAP tolerance — route to continued monitoring, sedation for compliance, or intubation"},{id:"asthma-bipap-sedation",type:"info",module:3,title:"Sedation for BiPAP",body:`**Only for a patient who is alert and protecting the airway.** If altered, do not sedate onto BiPAP: [intubation decision](#/node/asthma-intubation-indications).

**Ketamine is the IDEAL sedative for BiPAP in asthma:** [9]

**Why Ketamine?**
• Does NOT cause respiratory depression
• Bronchodilatory properties
• Maintains airway reflexes
• Patient remains arousable

**Dosing for BiPAP Tolerance:**
• **Bolus: 0.2-0.3 mg/kg IV** (20-30mg for typical adult)
• **Infusion: 0.5-1 mg/kg/hr** (optional for ongoing sedation)
• Can repeat bolus q10-15 min as needed

**Goal:**
• Patient calm but arousable
• Tolerating mask
• Not fighting BiPAP
• Still breathing spontaneously

**Adjuncts if Needed:**
• **Glycopyrrolate 0.2-0.4mg IV** for hypersalivation
• Small dose **midazolam 0.5-1mg IV** if emergence concern (rare)

**⚠️ AVOID in asthma:**
• Propofol (respiratory depression)
• High-dose benzodiazepines
• Opioids (respiratory depression)

**Pearl:** "A little ketamine goes a long way - start low"`,citation:[9],next:"asthma-bipap-settings",summary:"Ketamine 0.2-0.3 mg/kg IV for BiPAP tolerance — AVOID propofol, high-dose benzos, opioids (respiratory depression)",safetyLevel:"warning"},{id:"asthma-bipap-success",type:"info",module:3,title:"BiPAP Success - Weaning",body:`**Signs BiPAP is Working:**
• Decreased respiratory rate
• Improved patient comfort
• Decreased accessory muscle use
• Improving pCO2 on VBG
• SpO2 improving or stable

**Weaning BiPAP:**
1. Continue for 1-2 hours minimum after improvement
2. Decrease IPAP by 2 cm q30-60 min as tolerated
3. Trial off BiPAP when:
   - IPAP ≤10, EPAP ≤5
   - Comfortable
   - RR <25
   - SpO2 >92% on low FiO2

**After BiPAP:**
• Continue continuous nebs
• Reassess for disposition
• Check post-BiPAP PEF

**If BiPAP Tolerated Well:**
• Most can avoid intubation
• ICU admission for close monitoring
• Continue aggressive medical therapy`,citation:[1,12],next:"asthma-disposition-criteria",summary:"BiPAP working: decreased RR, improved comfort, improving pCO2 — wean IPAP by 2cm q30-60min when stable"},{id:"asthma-intubation-indications",type:"info",module:4,title:"Intubation Decision",body:`**Intubation in asthma is HIGH RISK - avoid if possible:** [3][6]

**Absolute Indications:**
• Respiratory arrest
• Cardiac arrest
• Severe hypoxemia despite maximal therapy
• Obtunded/cannot protect airway

**Relative Indications:**
• Fatigue despite maximal therapy + BiPAP
• Rapidly rising pCO2 with acidosis
• Unable to tolerate BiPAP

**Why Is Intubation Dangerous?**
• Paralysis removes compensatory mechanisms
• Air trapping worsens → breath stacking → hypotension
• Difficult to ventilate
• High mortality in intubated asthmatics

**EMCrit Rule:**
"If you intubate an asthmatic and they arrest, disconnect the ETT and compress the chest manually for 30-60 seconds to relieve air trapping"

**Before Intubating - Ask:**
1. Have I maximized continuous nebs?
2. Have I given IV Mg?
3. Have I tried ketamine?
4. Have I tried epinephrine?
5. Have I tried BiPAP with ketamine sedation?`,citation:[3,6],next:"asthma-intubation-decision",summary:"Intubation is HIGH RISK — paralysis removes compensation, air trapping causes hypotension; exhaust all options first",safetyLevel:"critical"},{id:"asthma-intubation-decision",type:"question",module:4,title:"Intubation Decision",body:"After reviewing all options, what is the best course?",options:[{label:"Return to Medical Therapy",description:"More time for meds to work",next:"asthma-continuous-nebs"},{label:"Try BiPAP + Ketamine",description:"Only if alert and protecting the airway",next:"asthma-bipap-sedation"},{label:"Must Intubate - DSI",description:"Still breathing, alert or altered",next:"asthma-dsi"},{label:"Crash Intubation",description:"Obtunded, agonal or arresting",next:"asthma-crash-airway"}],summary:"Decision point: return to medical therapy, try BiPAP + ketamine, DSI, or crash airway"},{id:"asthma-dsi",type:"info",module:4,title:"Delayed Sequence Intubation",body:`**DSI = preoxygenate BEFORE paralyzing:** [13]

**Why DSI in Asthma?**
• Asthmatics often hypoxemic and hypercapnic
• BiPAP/HFNC for preoxygenation is superior
• Ketamine allows preoxygenation without losing reflexes
• Time to denitrogenate properly

**DSI Protocol:**
1. **Ketamine 1-1.5 mg/kg IV** - dissociate the patient
2. **Apply BiPAP or NRB** for 3-5 minutes
3. **When SpO2 optimal** (ideally >95%), give:
   - Ketamine 1-2 mg/kg IV (induction)
   - Rocuronium 1.2 mg/kg IV
4. **Intubate when paralyzed**

**Why Ketamine for Induction?**
• Bronchodilatory
• Maintains hemodynamic stability
• No histamine release

**Avoid in Asthma Intubation:**
• ~~Propofol~~ - hypotension, no bronchodilation
• ~~Etomidate~~ - no bronchodilation
• ~~Succinylcholine~~ - histamine release

**Tube Selection:**
• Large ETT (7.5-8.0 for women, 8.0-8.5 for men)
• Larger tube = less resistance for air trapping`,citation:[9,13],next:"asthma-vent-settings",summary:"DSI: ketamine 1-1.5 mg/kg → BiPAP preoxygenation 3-5min → roc 1.2 mg/kg; AVOID propofol, etomidate, succinylcholine",safetyLevel:"critical"},{id:"asthma-crash-airway",type:"info",module:4,title:"Crash Airway",body:`**Patient Arresting or Agonal - No Time for DSI:** [3]

**Immediate Actions:**
1. **Bag-mask ventilate** - slow breaths, allow full exhalation
2. **Intubate immediately** - use ketamine 1.5-2 mg/kg if IV available
3. **Skip paralytic** if truly agonal/apneic
4. **Largest ETT possible**

**If Already Intubated and Arrests:**
1. **Disconnect ETT from ventilator**
2. **Manual chest compression** for 30-60 seconds
3. This allows air trapped under pressure to escape
4. Reconnect and ventilate with LOW rate, LONG expiratory time

**Push-Dose Epinephrine:**
• If hypotensive: 10-20 mcg IV q2-3min
• Full arrest: 1mg IV per ACLS

**Post-Intubation:**
• Immediate post-intubation CXR (pneumothorax?)
• Continue continuous nebs through vent circuit
• Very conservative ventilator settings`,citation:[3],next:"asthma-vent-settings",summary:"If intubated and arrests: DISCONNECT ETT, compress chest 30-60s to relieve air trapping, then low rate ventilation",safetyLevel:"critical"},{id:"asthma-vent-settings",type:"info",module:5,title:"Ventilator Settings",body:`**Ventilator strategy: LOW rate, LONG expiratory time:** [14][15]

**Initial Settings:**
| Parameter | Setting | Rationale |
|-----------|---------|----------|
| Mode | Volume Control (AC/VC) | Guaranteed tidal volume |
| Tidal Volume | 6-8 mL/kg IBW | Avoid overdistension |
| Rate | **8-12 breaths/min** | LOW rate! |
| I:E Ratio | **1:4 to 1:5** | Long expiratory time |
| FiO2 | 100% initially | Wean as tolerated |
| PEEP | **0-5 cm H2O** | Start VERY low |

**Why These Settings?**
• **Low rate + long I:E** = time for air to escape
• Air trapping causes:
  - Breath stacking
  - Auto-PEEP
  - Hypotension
  - Pneumothorax

**Monitor for Air Trapping:**
• Plateau pressure >30 (bad)
• Auto-PEEP >10 (very bad)
• Hypotension (disconnect test)
• Worsening oxygenation

**If Hypotensive Post-Intubation:**
→ Disconnect ETT, compress chest, reconnect at lower rate`,citation:[14,15],calculatorLinks:[{id:"ideal-body-weight",label:"IBW Calculator"},{id:"ie-ratio",label:"I:E Ratio"}],next:"asthma-permissive-hypercapnia",summary:"LOW rate 8-12, I:E 1:4-1:5, PEEP 0-5 — if hypotensive post-intubation, disconnect ETT and compress chest",safetyLevel:"critical"},{id:"asthma-permissive-hypercapnia",type:"info",module:5,title:"Permissive Hypercapnia",body:`**Permissive hypercapnia is REQUIRED in severe asthma:** [14][15]

**Concept:**
• Accept elevated pCO2 to avoid dangerous ventilator settings
• Priority: prevent air trapping, not normalize pCO2
• "Lungs are obstructed, not dead - CO2 will normalize later"

**Acceptable Targets:**
• **pH >7.15-7.20** (tolerate lower if stable)
• **pCO2: 60-80 mmHg OK** (even higher if needed)
• **SpO2 >88-90%**

**What NOT to Do:**
• ❌ Don't increase rate to "fix" pCO2
• ❌ Don't increase tidal volume significantly
• ❌ Don't chase normal ABG numbers

**Contraindications to Permissive Hypercapnia:**
• Elevated ICP
• Severe metabolic acidosis (pH already very low)
• Cardiovascular instability

**Evidence:**
• Tuxen DV showed permissive hypercapnia dramatically reduced mortality in status asthmaticus [15]
• Traditional ventilation (normal pCO2) = 38% mortality
• Permissive hypercapnia = 0% mortality in his series`,citation:[14,15],next:"asthma-vent-troubleshoot",summary:"Accept pCO2 60-80+, pH >7.15 — do NOT increase rate to fix pCO2; Tuxen series: 0% mortality with permissive hypercapnia"},{id:"asthma-vent-troubleshoot",type:"info",module:5,title:"Vent Troubleshooting",body:`**Common Problems and Solutions:** [3][14]

**HYPOTENSION Post-Intubation:**
Most common cause = air trapping
1. **Disconnect ETT** from vent for 30-60 sec
2. **Compress chest** to expel trapped air
3. **Reconnect** with LOWER rate, LONGER expiratory time
4. If shock persists, assess for tension pneumothorax: immediate finger thoracostomy by trained clinician; needle fallback if delayed; follow with chest drain. Do not wait for imaging in suspected tension.

**HIGH PLATEAU PRESSURES (>30):**
• Auto-PEEP from air trapping
• Decrease rate further
• Increase expiratory time
• Consider sedation if patient fighting vent

**BREATH STACKING:**
• Patient triggering extra breaths
• Deep sedation with propofol + fentanyl
• May need paralysis (cisatracurium)
• Decrease sensitivity if auto-triggering

**WORSENING OXYGENATION:**
Rule out:
• Pneumothorax (CXR, ultrasound)
• Mucus plugging (suction)
• Right mainstem intubation
• Atelectasis

**BRONCHOSPASM ON VENT:**
• Continue continuous nebs through circuit
• Add ketamine infusion
• Add magnesium if not given`,citation:[3,14,17],next:"asthma-vent-ongoing",summary:"Hypotension = disconnect ETT test; high plateau = lower rate; breath stacking = deep sedation ± paralysis"},{id:"asthma-vent-ongoing",type:"info",module:5,title:"Ongoing Vent Management",body:`**Ongoing Management of Intubated Asthmatic:** [6]

**Sedation:**
• Propofol 25-75 mcg/kg/min + fentanyl 25-100 mcg/hr
• Deep sedation often required initially
• RASS -4 to -5 acceptable initially

**Paralysis:**
• May be needed for severe air trapping
• Cisatracurium 0.15 mg/kg load, then 2-3 mcg/kg/min
• Use train-of-four monitoring
• Wean ASAP (increases ICU complications)

**Continue Bronchodilators:**
• Continuous albuterol via inline nebulizer
• IV magnesium (consider infusion 1-2 g/hr)
• IV methylprednisolone 40-60mg q6h

**Monitoring:**
• VBG/ABG q4-6h initially
• Plateau pressure and auto-PEEP
• CXR daily (pneumothorax)
• Electrolytes (hypokalemia common)

**Liberation:**
• Improve bronchospasm before weaning
• SBT only when airway pressures improved
• High risk for reintubation - be conservative`,citation:[6],next:"asthma-disposition-icu",summary:"Deep sedation (RASS -4/-5), paralysis if needed, continue inline nebs, wean as bronchospasm improves"},{id:"asthma-disposition-criteria",type:"info",module:6,title:"Disposition Criteria",body:`**Use PEF to guide disposition:** [1][2][16]

**Peak Expiratory Flow (PEF) Thresholds:**

| PEF (% predicted or personal best) | Disposition |
|-----------------------------------|-------------|
| **≥70%** | Discharge home |
| **50-69%** | Consider observation or discharge with close follow-up |
| **<50%** | Admission likely |
| **<25%** | ICU admission |

[PEF Calculator](#/calculator/pef-predicted)

**Additional Discharge Criteria:**
• Symptom resolution or significant improvement
• SpO2 ≥94% on room air
• Able to ambulate without distress
• Able to use inhaler correctly
• Has medications or prescription
• Can access follow-up (PCP within 2-7 days)
• No high-risk features

**High-Risk Features Favoring Admission:**
• Prior intubation for asthma
• ICU admission in past year
• ≥2 hospitalizations or ≥3 ED visits in past year
• Recent oral steroid use
• Poor social support
• Psychiatric comorbidity`,citation:[1,2,16],calculatorLinks:[{id:"pef-predicted",label:"PEF % Predicted"}],next:"asthma-dispo-decision",summary:"PEF ≥70% = discharge, 50-69% = observe, <50% = admit, <25% = ICU — prior intubation/ICU favors admission"},{id:"asthma-dispo-decision",type:"question",module:6,title:"Disposition Decision",body:"Based on PEF and clinical assessment, what is the disposition?",options:[{label:"Discharge Home",description:"PEF ≥70%, symptoms resolved",next:"asthma-discharge"},{label:"Observation Unit",description:"PEF 50-69%, improving",next:"asthma-observation"},{label:"Admit to Floor",description:"PEF <50%, needs ongoing therapy",next:"asthma-admit-floor"},{label:"Admit to ICU",description:"BiPAP, severe features, PEF <25%",next:"asthma-disposition-icu"}],summary:"PEF-guided disposition decision: discharge, observation, floor, or ICU based on response to treatment"},{id:"asthma-discharge",type:"result",module:6,title:"Discharge Planning",body:`**Discharge Medications:** [1][2]

**MUST PRESCRIBE:**
1. **Rescue inhaler**: Albuterol MDI 2 puffs q4-6h PRN
2. **Oral steroids**:
   - Prednisone 40-60mg daily x 5-7 days, OR
   - Dexamethasone 16mg single dose (better compliance)
3. **Controller medication**: ICS or ICS-formoterol if not already on

**Prescription Tips:**
• Verify inhaler technique before discharge
• Spacer improves MDI delivery significantly
• ICS-formoterol can be used as both maintenance AND rescue (MART therapy)

**Discharge Instructions:**
• Return immediately if worsening
• Avoid triggers (smoke, allergens, NSAIDs if aspirin-sensitive)
• Follow-up with PCP in 2-7 days
• Follow-up with pulmonology/allergist if recurrent

**Asthma Action Plan:**
• Provide written action plan
• Green/Yellow/Red zone system
• When to increase medications
• When to seek emergency care

**Consider Referral:**
• Allergist for allergy testing/immunotherapy
• Pulmonologist for severe/difficult asthma`,recommendation:"Discharge with rescue inhaler, oral steroids (prednisone 5-7 days or dexamethasone single dose), and controller medication. Verify inhaler technique. PCP follow-up in 2-7 days.",confidence:"recommended",citation:[1,2]},{id:"asthma-observation",type:"info",module:6,title:"Observation Unit",body:`**Observation unit for borderline cases:**

**Ideal Candidates:**
• PEF 50-69% predicted
• Improving but not quite ready for discharge
• Need additional nebulizer treatments
• Social factors requiring observation

**Observation Protocol:**
• Continue nebs q2-4h
• Reassess PEF q4h
• Monitor for deterioration
• Clear discharge criteria

**Discharge from Observation if:**
• PEF improves to ≥70%
• Symptom resolution
• SpO2 ≥94% RA
• Tolerating PO
• 6-12 hours symptom-free

**Convert to Admission if:**
• PEF not improving
• Recurrent symptoms
• Requires continuous nebs
• Unable to wean O2

**Observation is NOT appropriate for:**
• Severe exacerbation
• High-risk patients
• BiPAP requirement
• Prior intubation/ICU`,citation:[1,2],next:"asthma-dispo-decision",summary:"PEF 50-69% observation candidates — reassess PEF q4h, discharge if >70%, admit if not improving"},{id:"asthma-admit-floor",type:"info",module:6,title:"Floor Admission",body:`**Floor Admission Criteria:**

**Admit to Medical Floor if:**
• PEF 25-50% predicted after ED treatment
• Requiring supplemental O2
• Requiring nebs more frequently than q4h
• High-risk features (prior intubation, multiple ED visits)
• Unable to be safely discharged

**Floor Orders:**
• Continuous SpO2 monitoring
• Scheduled albuterol q4h + PRN
• IV or PO steroids
• RT to titrate O2 to SpO2 ≥92%
• Call MD if: RR >30, SpO2 <90%, severe distress

**Monitor For:**
• Need for escalation to ICU
• Worsening despite treatment
• Development of pneumonia
• Mucus plugging

**Expected LOS:**
• Most floor admissions 1-3 days
• Longer if requiring IV steroids
• Can discharge when PEF >70% and off O2`,citation:[1,2],next:"asthma-dispo-decision",summary:"Floor admission for PEF 25-50%, supplemental O2 need, or high-risk features — expected LOS 1-3 days"},{id:"asthma-disposition-icu",type:"result",module:6,title:"ICU Admission",body:`**ICU Admission Criteria:** [3][6]

**Mandatory ICU if:**
• Intubated
• Requiring BiPAP
• Hemodynamically unstable
• Altered mental status
• PEF <25% predicted
• Requiring continuous nebulization
• Rapid deterioration despite ED treatment

**ICU Goals:**
• Avoid intubation if possible
• Aggressive bronchodilation
• Permissive hypercapnia if intubated
• Minimize ventilator-induced lung injury
• Early mobilization when stable

**ICU Orders - Non-Intubated:**
• BiPAP with inline nebulizer
• Continuous albuterol
• IV magnesium
• IV methylprednisolone 125mg then 40mg q6h
• Ketamine infusion 0.5-1 mg/kg/hr PRN
• Intubation equipment at bedside

**ICU Orders - Intubated:**
• Volume control, low rate, long I:E
• Permissive hypercapnia
• Deep sedation ± paralysis
• Continue nebs through vent
• Daily spontaneous breathing trial when improved

**Communication:**
• Clear escalation criteria
• Family meeting regarding prognosis
• Document code status`,recommendation:"Admit to ICU for close monitoring. If on BiPAP: continuous nebs, IV magnesium, IV steroids, ketamine infusion. If intubated: volume control with low rate, long I:E, permissive hypercapnia.",confidence:"recommended",citation:[3,6]}],b=["Initial Assessment & Severity","Maximize Medical Therapy","BiPAP & Sedation","Intubation Approach","Ventilator Management","PFT & Disposition"],c=36,d=[{text:"Severity: silent chest = severe",nodeId:"asthma-severity"},{text:"Continuous nebs > intermittent",nodeId:"asthma-continuous-nebs"},{text:"IV Mg 2g over 20 min for severe",nodeId:"asthma-magnesium"},{text:"Ketamine for bronchospasm",nodeId:"asthma-ketamine"},{text:"BiPAP: EPAP 5, IPAP 10-12 start",nodeId:"asthma-bipap-settings"},{text:"Ketamine sedation for BiPAP",nodeId:"asthma-bipap-sedation"},{text:"DSI: ketamine + preoxygenate",nodeId:"asthma-dsi"},{text:"Vent: low rate, long expiratory time",nodeId:"asthma-vent-settings"},{text:"Permissive hypercapnia OK",nodeId:"asthma-permissive-hypercapnia"},{text:"PEF >70% predicted = discharge",nodeId:"asthma-disposition-criteria"}],e=[{num:1,text:"GINA 2024 Report: Global Strategy for Asthma Management and Prevention. ginasthma.org"},{num:2,text:"UpToDate: Acute severe asthma exacerbation in adults: Treatment. uptodate.com"},{num:3,text:"Weingart SD. EMCrit Podcast 6 - Severe Asthma & Status Asthmaticus. emcrit.org"},{num:4,text:"Rodrigo GJ et al. Early systemic corticosteroids in acute asthma. Chest 2006;129(6):1478-1485."},{num:5,text:"Rowe BH et al. IV magnesium for acute asthma in the ED. Cochrane Database Syst Rev 2017."},{num:6,text:"Corbridge TC, Hall JB. The assessment and management of adults with status asthmaticus. Am J Respir Crit Care Med 1995;151(5):1296-1316."},{num:7,text:"Camargo CA et al. Continuous versus intermittent beta-agonists for acute asthma. Cochrane Database Syst Rev 2003."},{num:8,text:"Kew KM et al. IV magnesium sulfate for treating adults with acute asthma in the ED. Cochrane Database Syst Rev 2014."},{num:9,text:"Weingart SD. EMCrit - Ketamine for Severe Asthma. emcrit.org"},{num:10,text:"Howton JC et al. Randomized, double-blind, placebo-controlled trial of epinephrine in acute asthma. Ann Emerg Med 1993;22(12):1842-1846."},{num:11,text:"Cydulka RK et al. Comparison of single dose epinephrine to albuterol in the treatment of acute asthma. Am J Emerg Med 1993;11(3):235-238."},{num:12,text:"Lim WJ et al. Non-invasive positive pressure ventilation for treatment of respiratory failure due to severe acute exacerbations of asthma. Cochrane Database Syst Rev 2012."},{num:13,text:"Weingart SD. Delayed Sequence Intubation. EMCrit Blog. emcrit.org"},{num:14,text:"Brenner B et al. EMCrit - Ventilator Management in Obstructive Lung Disease. emcrit.org"},{num:15,text:"Tuxen DV, Lane S. The effects of ventilatory pattern on hyperinflation, airway pressures, and circulation in mechanical ventilation of patients with severe air-flow obstruction. Am Rev Respir Dis 1987;136(4):872-879."},{num:16,text:"Gupta D et al. Guidelines for diagnosis and management of bronchial asthma: Joint ICS/NCCP (I) recommendations. Lung India 2015;32(Suppl 1):S3-S42."},{num:17,text:"NICE NG39. Major trauma: assessment and initial management. Recommendations 1.3.4–1.3.6 and 1.4.1–1.4.2. https://www.nice.org.uk/guidance/ng39/chapter/recommendations ; Merck Manual Professional. Tension Pneumothorax. Updated October 2026. https://www.merckmanuals.com/professional/injuries-poisoning/thoracic-trauma/tension-pneumothorax"}];export{c as ASTHMA_EXACERBATION_NODE_COUNT,a as ASTHMA_EXACERBATION_NODES,b as ASTHMA_EXACERBATION_MODULE_LABELS,d as ASTHMA_EXACERBATION_CRITICAL_ACTIONS,e as ASTHMA_EXACERBATION_CITATIONS};
