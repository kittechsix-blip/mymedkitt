import"./shared-bhdkw3cb.js";var b=[{text:"VV-ECMO provides oxygenation ONLY (no hemodynamic support) - patient must have adequate cardiac function",nodeId:"ecmo-start"},{text:"VA-ECMO provides oxygenation AND circulatory support - for cardiogenic shock and cardiac arrest",nodeId:"ecmo-start"},{text:"When in doubt between VV and VA, go VA - VA can support both heart and lungs, VV cannot support failing heart",nodeId:"ecmo-selection-decision"},{text:"VV-ECMO: EOLIA trial criteria (P/F <50 for >3 h, P/F <80 for >6 h, pH <7.25 with PaCO2 >=60 for >6 h) are enrollment rules. The ELSO 2021 referral trigger is PaO2/FiO2 <80 after optimal management including a prone trial. See the ARDS consult for the same two statements",nodeId:"ecmo-vv-indications"},{text:"VA-ECMO indication: lactate >4 and rising + CI <2.0 + MAP <65 despite high-dose pressors",nodeId:"ecmo-va-indications"},{text:"ECPR (cardiac arrest): CPR <60 min, witnessed arrest, bystander CPR, shockable rhythm best outcomes",nodeId:"ecmo-ecpr"},{text:"Absolute contraindication: severe aortic regurgitation for VA-ECMO (worsens with retrograde flow)",nodeId:"ecmo-contraindications"},{text:"RESP score >3 predicts 75% survival on VV-ECMO | <-2 predicts 18% survival - use for triage",nodeId:"ecmo-scores"},{text:"Harlequin syndrome in VA-ECMO: upper body cyanosis + lower body pink = left ventricular failure with mixing",nodeId:"ecmo-va-harlequin"}],a=[{id:"ecmo-start",type:"question",module:1,title:"ECMO — Initial Assessment",body:`[ECMO Steps Summary](#/info/ecmo-steps-summary) — quick reference.

**ECMO = Extracorporeal Membrane Oxygenation**

A form of prolonged cardiopulmonary bypass that provides temporary support for refractory respiratory and/or cardiac failure [1][2].

**Two primary configurations:**

**VV-ECMO (Veno-Venous):**
• Provides **oxygenation and CO₂ removal ONLY**
• No hemodynamic support
• Patient must have adequate cardiac function
• Bridge to lung recovery or transplant

**VA-ECMO (Veno-Arterial):**
• Provides **oxygenation AND circulatory support**
• Bypasses both heart and lungs
• For cardiogenic shock, cardiac arrest (ECPR)
• Bridge to recovery, LVAD, or transplant

**Key question:** What is failing — the lungs, the heart, or both?`,citation:[1,2],calculatorLinks:[{id:"ecmo-vv-va-selector",label:"VV vs VA Selector"},{id:"ecmo-resp-score",label:"RESP Score (VV)"},{id:"ecmo-save-score",label:"SAVE Score (VA)"}],options:[{label:"Respiratory Failure (Lungs)",description:"ARDS, refractory hypoxemia, severe hypercapnia — heart function preserved",next:"ecmo-vv-indications"},{label:"Cardiogenic Shock (Heart)",description:"Refractory cardiogenic shock, post-MI, myocarditis — needs circulatory support",next:"ecmo-va-indications",urgency:"urgent"},{label:"Cardiac Arrest (ECPR)",description:"Refractory arrest — extracorporeal CPR consideration",next:"ecmo-ecpr",urgency:"critical"},{label:"Both / Unclear",description:"Combined cardiopulmonary failure or diagnostic uncertainty",next:"ecmo-selection-decision"}],summary:"VV-ECMO = oxygenation only (needs good heart), VA-ECMO = oxygenation + circulatory support"},{id:"ecmo-selection-decision",type:"question",module:2,title:"VV vs VA ECMO Selection",body:`[VV vs VA Decision Tool](#/calculator/ecmo-vv-va-selector)

**The fundamental question:** Does the patient need circulatory support?

**Choose VV-ECMO if:**
• Isolated respiratory failure
• Adequate cardiac output (CI >2.2 L/min/m²)
• No significant vasopressor requirement
• MAP maintained without high-dose pressors
• Cardiac function adequate on echo

**Choose VA-ECMO if:**
• Cardiogenic shock (any cause)
• Refractory arrest
• Combined cardiopulmonary failure
• High vasopressor requirements
• Evidence of inadequate cardiac output

**If unsure:** VA-ECMO can support both heart and lungs. VV-ECMO cannot support a failing heart. **When in doubt, go VA** [1][3].

What is the primary failure?`,citation:[1,3],options:[{label:"Isolated Respiratory Failure → VV-ECMO",description:"Adequate cardiac function, isolated lung disease",next:"ecmo-vv-indications"},{label:"Cardiogenic Component → VA-ECMO",description:"Shock, high pressors, poor cardiac function",next:"ecmo-va-indications",urgency:"urgent"},{label:"Cannot Determine",description:"Need echo, hemodynamic assessment",next:"ecmo-assessment"}],summary:"When in doubt between VV and VA, go VA — VA supports both heart and lungs",safetyLevel:"warning"},{id:"ecmo-assessment",type:"info",module:2,title:"Hemodynamic Assessment for ECMO Selection",body:`**Rapid bedside assessment to determine VV vs VA:**

**ECHO findings favoring VV-ECMO:**
• LVEF >35-40%
• No significant RV dilation/dysfunction
• Normal or near-normal cardiac output
• No significant valvular disease

**ECHO findings favoring VA-ECMO:**
• LVEF <25-30%
• Severe RV dysfunction
• Global hypokinesis
• Severe MR/AR (relative contraindication)

**Hemodynamic parameters:**
| Parameter | VV Candidate | VA Candidate |
|-----------|--------------|---------------|
| MAP | >65 on low pressors | <65 or high pressors |
| CI | >2.2 L/min/m² | <2.0 L/min/m² |
| ScvO₂ | >70% | <60% |
| Lactate | <4 | >4, rising |

**Clinical gestalt:**
• If the patient "looks shocky" and has multiorgan failure → lean VA
• If only lungs are failing → VV`,citation:[1,3,4],next:"ecmo-selection-decision",summary:"Echo: LVEF >35% + CI >2.2 + low pressors = VV candidate; LVEF <25% + high pressors = VA",skippable:!0},{id:"ecmo-vv-indications",type:"info",module:3,title:"VV-ECMO Indications",body:`[RESP Score Calculator](#/calculator/ecmo-resp-score) — VV-ECMO survival prediction.

**VV-ECMO is indicated for severe, potentially REVERSIBLE respiratory failure** [1][2][5].

**Classic indications:**

**Hypoxemic respiratory failure: two statements, kept separate.**

**EOLIA trial enrollment criteria** (any one, despite optimal ventilation) [5]:
• P/F ratio <50 for >3 hours
• P/F ratio <80 for >6 hours
• pH <7.25 with PaCO₂ ≥60 mmHg for >6 hours

**ELSO 2021 referral trigger** [11]:
• PaO₂/FiO₂ <80 mmHg after optimal medical management, including a trial of prone positioning

The trial criteria describe who was enrolled in EOLIA. The referral trigger describes when to call. They are not the same rule. The [ARDS consult](#/tree/ards) shows the same two statements side by side.

**Hypercapnic respiratory failure:**
• pH <7.25 with PaCO₂ ≥60 mmHg
• Despite optimal ventilation and rescue therapies

**Common etiologies:**
• ARDS (viral, bacterial pneumonia)
• COVID-19 ARDS
• Aspiration pneumonitis
• Trauma/contusion
• Status asthmaticus (refractory)
• Drowning/near-drowning
• Massive air leak syndrome
• Bridge to lung transplant

**KEY: The lungs must be recoverable or the patient must be a transplant candidate** [2][5].`,citation:[1,2,5],calculatorLinks:[{id:"ecmo-resp-score",label:"RESP Score"},{id:"ecmo-murray-score",label:"Murray Lung Injury Score"}],next:"ecmo-vv-timing",summary:"VV-ECMO: EOLIA trial criteria (enrollment) and the ELSO 2021 P/F <80 referral trigger, kept separate — lungs must be recoverable"},{id:"ecmo-vv-timing",type:"info",module:3,title:"VV-ECMO — When to Call",body:`**CALL THE ECMO CENTER EARLY** — don't wait until the patient is moribund [2][6].

**Dr. Augustin's guidance (CV-EMCrit):**

**Call for referral when:**
• Young patient with single organ failure
• Reversible cause of respiratory failure
• Failing conventional management
• Mechanical ventilation <7 days (ideally)

**ELSO 2021 referral trigger:** P/F below 80 after optimal management including a prone trial [11]

**Trial enrollment criteria, not referral rules** (see the [ARDS consult](#/tree/ards)):
• EOLIA [5]: P/F <50 for >3 h, P/F <80 for >6 h, or pH <7.25 with PaCO₂ ≥60 mmHg for >6 h
• CESAR: Murray score above 3

**Mortality increases with:**
• Longer mechanical ventilation before ECMO: ELSO 2021 notes that increasing duration of ventilation before ECMO is associated with worse mortality after ECMO [11]
• Pplat >30 + FiO₂ >90% for >7 days
• Multi-organ failure

**What to optimize before calling:**
• Prone positioning (if not contraindicated)
• Neuromuscular blockade
• Conservative fluid management
• Lung-protective ventilation

**DON'T delay the call waiting for everything to fail.**`,citation:[2,5,6,11],next:"ecmo-vv-flow",summary:"Call ECMO center EARLY — longer ventilation before ECMO is associated with worse mortality",safetyLevel:"warning"},{id:"ecmo-vv-flow",type:"info",module:3,title:"VV-ECMO — Circuit Basics",body:`**VV-ECMO Circuit Visualization**

**How VV-ECMO works:**

**Blood flow:**
1. Deoxygenated blood **drained** from venous system (usually femoral vein → IVC)
2. Passes through **membrane oxygenator** (adds O₂, removes CO₂)
3. **Returned** to venous system (usually IJ → SVC/RA junction)
4. Oxygenated blood flows through native heart → lungs → systemic circulation

**The heart still does ALL the pumping** — VV-ECMO only provides gas exchange.

**Typical cannulation (Femorojugular):**
• **Drainage cannula:** Femoral vein, tip at IVC/RA junction (near hepatic veins)
• **Return cannula:** Right IJ, tip at SVC/RA junction
• **Optimal separation:** 8-15 cm to minimize recirculation [1]

**Alternative: Dual-lumen Avalon cannula**
• Single IJ cannula
• Drains from SVC and IVC, returns to RA directed at tricuspid valve
• Technically challenging, requires fluoroscopy/TEE

**Initial flow target:** BSA × 1.8 L/min/m² (typically ~5 L/min)`,citation:[1,2],next:"ecmo-vv-settings",summary:"VV circuit: femoral drain to IVC/RA, return via IJ — heart still does ALL the pumping",skippable:!0},{id:"ecmo-vv-settings",type:"info",module:3,title:"VV-ECMO — Initial Settings & Lung Rest",body:`**ECMO circuit settings:**

**Flow:** Start at predicted flow (BSA × 1.8 L/min/m²), then titrate
• Typical adult: 4-6 L/min
• Target: SpO₂ >88-92% (don't need 100%)

**Sweep gas (CO₂ removal):**
• Start 1:1 ratio with blood flow (e.g., 4 L/min flow → 4 L/min sweep)
• Titrate to PaCO₂ goal (typically 35-45)
• Increasing sweep = more CO₂ removal

**FiO₂ on circuit:** Start 100%, wean as able

---

**LUNG REST ventilator settings:**

The goal is to rest the injured lungs while ECMO handles gas exchange [1][2].

| Parameter | Target |
|-----------|--------|
| PEEP | ≥10 cm (maintain recruitment) |
| Pplat | <25 cm H₂O |
| RR | 5-10 breaths/min |
| Vt | ~4 cc/kg IBW |
| FiO₂ | 30-50% |

**Anticoagulation:**
• Target PTT 50-70 seconds, OR
• Anti-Xa 0.3-0.5 IU/mL
• Adjust based on bleeding risk

**Monitoring thresholds:**
• P venous: >-100 mmHg (drainage)
• P arterial: <300 mmHg (return)
• Transmembrane pressure: <60 mmHg`,citation:[1,2],treatment:{firstLine:{drug:"Heparin anticoagulation",dose:"Target PTT 50-70 sec OR anti-Xa 0.3-0.5 IU/mL",route:"IV infusion",frequency:"Continuous",duration:"Duration of ECMO support",notes:"Adjust intensity based on bleeding risk. Some centers use bivalirudin for HIT."},monitoring:"PTT or anti-Xa q6h until stable. Daily fibrinogen, platelets, Hgb. Monitor for circuit thrombosis."},next:"ecmo-vv-recirculation",summary:"Rest lungs: PEEP ≥10, Pplat <25, RR 5-10, Vt ~4cc/kg — ECMO handles gas exchange"},{id:"ecmo-vv-recirculation",type:"info",module:3,title:"VV-ECMO — Recirculation",body:`**Recirculation Troubleshooting**

**Recirculation** = oxygenated blood returns to the circuit before reaching the systemic circulation [1][7].

**Problem:** ECMO is oxygenating its own output, not the patient's blood.

**Signs of significant recirculation:**
• Poor systemic oxygenation despite high ECMO flow/FiO₂
• Pre-membrane saturation (SpreO₂) >75-80%
• Post-membrane saturation normal (SpostO₂ ~100%)
• Patient saturation remains low

**Calculating recirculation:**

\`\`\`
Recirculation = (SpreO₂ - SvO₂) / (SpostO₂ - SvO₂) × 100%
\`\`\`

**Causes:**
• Cannulas too close together (<8 cm)
• Excessive ECMO flow relative to cardiac output
• Cannula malposition (return directed at drainage)

**Fixes:**
• Reposition cannulas (increase separation)
• Decrease ECMO flow (if tolerated)
• Increase native cardiac output (reduce sedation, add inotrope)
• Consider dual-lumen cannula (Avalon) or reconfigure

**Acceptable recirculation:** <10-15%`,citation:[1,7],next:"ecmo-contraindications",summary:"Poor patient SpO2 despite good ECMO flows — check cannula separation and recirculation",skippable:!0},{id:"ecmo-va-indications",type:"info",module:4,title:"VA-ECMO Indications",body:`[SAVE Score Calculator](#/calculator/ecmo-save-score) — VA-ECMO survival prediction.

**VA-ECMO provides BOTH oxygenation AND circulatory support** [1][3][4].

**Primary indications:**

**Cardiogenic shock (refractory):**
• Acute MI with shock (SCAI Stage C-E)
• Acute decompensated heart failure
• Fulminant myocarditis
• Post-cardiotomy shock (failed to wean from bypass)
• Sepsis-induced cardiomyopathy
• [Hantavirus pulmonary syndrome](#/tree/hantavirus-pulmonary-syndrome): rodent exposure, then pulmonary edema and shock; call early [12][13]

**Massive pulmonary embolism:**
• Hemodynamically unstable PE
• Failed or contraindicated thrombolysis
• Bridge to embolectomy

**Refractory arrhythmias:**
• Electrical storm
• VT/VF storm not responding to medical therapy

**Cardiotoxic drug overdose:**
• Beta-blocker, calcium channel blocker, TCA overdose
• Failing HIET and pressors

**Cardiac arrest (ECPR):**
• Refractory arrest with presumed reversible cause
• Witnessed, shockable rhythm, short downtime

**Bridge strategies:**
• Bridge to cardiac recovery
• Bridge to LVAD
• Bridge to heart transplant
• Bridge to decision`,citation:[1,3,4,12,13],calculatorLinks:[{id:"ecmo-save-score",label:"SAVE Score"},{id:"ecmo-scai-stages",label:"SCAI Shock Stages"}],next:"ecmo-va-timing",summary:"VA-ECMO for refractory cardiogenic shock, massive PE, electrical storm, or toxic OD"},{id:"ecmo-va-timing",type:"info",module:4,title:"VA-ECMO — Timing Matters",body:`**Early initiation improves outcomes** [3][4][8].

**Key timing data:**
• Each 12-hour delay from admission to VA-ECMO initiation increases adjusted in-hospital mortality by **6%** [8]
• Initiation after 24 hours associated with worse outcomes
• Don't wait until all other options have failed

**When to consider VA-ECMO:**

**SCAI Shock Stage C (Classic):**
• Hypotension requiring vasopressors
• Signs of hypoperfusion (lactate 2-4, Cr rising)
• May still respond to escalating support

**SCAI Shock Stage D (Deteriorating):**
• Failing to respond to initial interventions
• Requiring multiple/escalating pressors
• Lactate >4 and rising
• **THIS IS THE TIME TO CALL**

**SCAI Shock Stage E (Extremis):**
• Near-arrest or arrest
• Refractory to maximal support
• May be too late — but VA-ECMO can still be attempted

**Call the ECMO team at Stage D, not Stage E.**`,citation:[3,4,8],next:"ecmo-va-flow",summary:"Each 12h delay increases mortality 6% — call ECMO team at SCAI Stage D, not Stage E",safetyLevel:"critical"},{id:"ecmo-va-flow",type:"info",module:4,title:"VA-ECMO — Circuit Basics",body:`**VA-ECMO Circuit Visualization**

**How VA-ECMO works:**

**Blood flow:**
1. Deoxygenated blood **drained** from venous system (femoral vein → IVC/RA)
2. Passes through **centrifugal pump** (provides forward flow)
3. Passes through **membrane oxygenator** (gas exchange)
4. **Returned** to arterial system (femoral artery → aorta)
5. ECMO flow is **retrograde** in peripheral VA-ECMO

**The ECMO circuit does the work of the heart AND lungs.**

**Peripheral cannulation (Femoral-Femoral):**
• **Drainage:** Femoral vein, tip at IVC/RA junction
• **Return:** Femoral artery, tip in common iliac or distal aorta
• **Distal perfusion cannula:** ESSENTIAL to prevent limb ischemia

**Central cannulation (surgical):**
• Direct aortic and right atrial cannulation
• Essentially cardiopulmonary bypass
• Used post-cardiotomy or when peripheral access not possible
• Nearly all central VA-ECMO patients get LV vent

**Initial flow target:** BSA × 2.4 L/min/m² (typically ~4-5 L/min)`,citation:[1,3],next:"ecmo-va-settings",summary:"VA circuit: femoral vein drain, femoral artery return — MUST place distal perfusion cannula",safetyLevel:"warning"},{id:"ecmo-va-settings",type:"info",module:4,title:"VA-ECMO — Initial Settings",body:`**ECMO circuit settings:**

**Flow:** Start at BSA × 2.4 L/min/m²
• Typical adult: 4-5 L/min
• Target: MAP >65, lactate clearing, adequate perfusion
• May need 80-100% of cardiac output initially

**Sweep gas:** Similar to VV — titrate to PaCO₂ goal

**FiO₂ on circuit:** 100% initially

---

**Ventilator settings during VA-ECMO:**

Unlike VV-ECMO, the native lungs still receive blood flow from the recovering heart.

| Parameter | Target |
|-----------|--------|
| PEEP | 8-10 cm |
| RR | 10-12/min |
| Vt | 6-8 cc/kg |
| FiO₂ | Titrate to SpO₂ |

**Anticoagulation:** Same as VV — PTT 50-70 or anti-Xa 0.3-0.5

---

**Critical VA-ECMO monitoring:**

• **Right radial arterial line** — monitor for differential hypoxemia
• **Pulse oximeter on RIGHT hand/ear** — cerebral/coronary oxygenation
• **Distal limb perfusion** — check hourly, NIRS if available
• **LV distension** — echo for aortic valve opening, MR, LV thrombus`,citation:[1,3,4],next:"ecmo-va-harlequin",summary:"Right radial arterial line mandatory for VA-ECMO — monitors for differential hypoxemia",safetyLevel:"warning"},{id:"ecmo-va-harlequin",type:"info",module:4,title:"Harlequin Syndrome (North-South)",body:`**Harlequin Syndrome Management**

**Harlequin Syndrome = Differential Hypoxemia** [7][9]

Also called North-South Syndrome or dual-circulation syndrome.

**What happens:**
In peripheral (femoral) VA-ECMO, as the native heart recovers:
• Heart ejects **deoxygenated blood** (if lungs still failing) → goes to **upper body** (coronaries, brain)
• ECMO returns **oxygenated blood** retrograde → goes to **lower body**
• **Mixing zone** in descending aorta

**Result:** Upper body hypoxia, lower body well-oxygenated.

**Clinical recognition:**
• Right hand SpO₂ <90% (upper body)
• Left foot SpO₂ normal (lower body)
• Cerebral NIRS low
• Upper body appears cyanotic, lower body pink

**Dangers:**
• **Coronary hypoxia** → ischemia, arrhythmia
• **Cerebral hypoxia** → stroke, encephalopathy

**Management options:**
1. **Optimize native lung function** (recruitment, FiO₂, PEEP)
2. **Increase ECMO flow** (push mixing zone proximally)
3. **Convert to VAV-ECMO** — add venous return cannula to RA via IJ
4. **Central cannulation** (surgical)
5. **Dual circuit VA + VV** (resource-intensive)

**Prevention:** Early recognition, right radial arterial line.`,citation:[7,9],next:"ecmo-va-lv-distension",summary:"Upper body cyanosis + lower body pink = Harlequin syndrome — coronary/cerebral hypoxia risk",safetyLevel:"critical"},{id:"ecmo-va-lv-distension",type:"info",module:4,title:"LV Distension on VA-ECMO",body:`**LV distension is a serious VA-ECMO complication** [1][3].

**Mechanism:**
• VA-ECMO increases afterload (retrograde arterial flow)
• Failing LV cannot eject against increased afterload
• Blood accumulates in LV → distension → pulmonary edema
• Aortic valve may not open → stasis → LV thrombus

**Signs of LV distension:**
• Pulmonary edema on CXR (worsening)
• Aortic valve not opening on echo
• Severe MR
• Rising pulmonary artery pressures
• Blood-tinged secretions from ETT

**Management options:**

**1. Optimize inotropy:**
• Low-dose dobutamine or milrinone
• Help LV eject, open aortic valve

**2. Reduce ECMO flow:**
• Allow more native cardiac output
• Only if patient tolerates

**3. LV venting (interventional/surgical):**
• **Impella** (percutaneous LV → aorta)
• **Intra-aortic balloon pump** (modest effect)
• **Surgical LV vent** (direct LV cannula)
• **Atrial septostomy** (decompress LA)

**Prevention:** Echo daily, monitor for aortic valve opening.

**If AV not opening >24-48h → high risk of LV thrombus.**`,citation:[1,3],next:"ecmo-contraindications",summary:"LV distension: aortic valve not opening on echo — may need Impella or surgical LV vent",safetyLevel:"critical"},{id:"ecmo-ecpr",type:"info",module:5,title:"ECPR — Extracorporeal CPR",body:`**ECPR = VA-ECMO during cardiac arrest** [3][4][8].

**Rationale:** Conventional CPR provides only 20-30% of normal cardiac output. ECMO provides full circulatory support, allowing time for treatment of reversible cause.

**Evidence:**
• Belohlavek RCT: 31.5% survived to 180 days with good neuro outcomes (ECPR) vs 22% (conventional CPR) [8]
• Observational data: 15-50% survival with ECPR vs 10-20% with conventional CPR

**Ideal ECPR candidate:**
• Witnessed arrest
• Initial shockable rhythm (VF/pVT)
• Age <65-70 years
• Short low-flow time (<60 min ideal, <90 min max)
• High-quality CPR ongoing
• Presumed REVERSIBLE cause
• No severe comorbidities
• Signs of life during CPR (ETCO₂ >10, pupil reactivity)

**Reversible causes:**
• Acute MI (→ ECMO + PCI)
• Massive PE (→ ECMO + embolectomy/thrombolysis)
• Hypothermia
• Refractory VT/VF
• Drug toxicity
• Myocarditis

**Poor ECPR candidates:**
• Unwitnessed arrest
• Asystole as initial rhythm
• Prolonged downtime (>60-90 min)
• Non-reversible cause
• Severe comorbidities
• Known poor baseline function`,citation:[3,4,8],calculatorLinks:[{id:"ecmo-ecpr-criteria",label:"ECPR Candidacy Checklist"}],next:"ecmo-ecpr-logistics",summary:"ECPR for witnessed arrest, shockable rhythm, <60min CPR, reversible cause — 31.5% good neuro outcomes"},{id:"ecmo-ecpr-logistics",type:"info",module:5,title:"ECPR — Logistics",body:`**ECPR requires preparation and rapid deployment** [8].

**Time is critical:**
• Every 10 min of CPR without ECMO = worse outcomes
• Target: cannulation within 60 minutes of arrest
• Have team pre-notified if considering ECPR

**Cannulation during CPR:**
• Continue chest compressions during cannulation
• Mechanical CPR device (LUCAS) helpful
• Femoral-femoral cannulation (percutaneous or cut-down)
• Ultrasound-guided access

**Immediate post-cannulation:**
• Confirm flows (target 4-5 L/min)
• Check perfusion (lactate, ETCO₂ improving)
• Arterial line if not already
• Address cause: cath lab for STEMI, CT for PE, etc.

**Temperature management:**
• Circuit allows precise temperature control
• Target 33-36°C for post-arrest care
• Avoid hyperthermia

**Prognostication:**
• Do NOT prognosticate in first 72 hours
• Allow rewarming and sedation washout
• Serial neuro exams, EEG, imaging

**Withdrawal decision:**
• If no neurologic recovery after adequate assessment
• If underlying cause non-recoverable
• Family involvement essential`,citation:[3,8],next:"ecmo-contraindications",summary:"Target cannulation within 60min of arrest — continue mechanical CPR during cannulation"},{id:"ecmo-contraindications",type:"info",module:6,title:"ECMO Contraindications",body:`**Patient selection is critical** — inappropriate candidacy is a leading cause of poor ECMO outcomes [1][2][6].

**ABSOLUTE CONTRAINDICATIONS:**

• **Irreversible underlying disease** — no recovery possible, not a transplant candidate
• **Advanced malignancy** with poor prognosis
• **Severe irreversible neurologic injury** (massive stroke, anoxic brain injury)
• **Unwitnessed arrest** with prolonged downtime and no signs of life
• **Uncontrolled bleeding** or absolute contraindication to anticoagulation

**RELATIVE CONTRAINDICATIONS:**

**VV-ECMO specific:**
• Mechanical ventilation >7-10 days with Pplat >30 + FiO₂ >90%
• Multi-organ failure (high SOFA score)
• Severe immunosuppression (varies by etiology)
• Pulmonary hypertension (mPAP >50) — consider VA instead

**VA-ECMO specific:**
• Severe aortic regurgitation (LV distension risk)
• Severe peripheral vascular disease (cannulation difficulty)
• Aortic dissection (type A with branch involvement)

**GENERAL relative contraindications:**
• Advanced age (>70-75, institution-dependent)
• Frailty (Clinical Frailty Scale ≥4)
• Pre-existing organ dysfunction (cirrhosis, ESRD without transplant plan)
• Prolonged CPR without ROSC
• Morbid obesity (technical difficulty)`,citation:[1,2,6],next:"ecmo-cannulation",summary:"Absolute: irreversible disease, severe neuro injury. VA-specific: severe aortic regurgitation",safetyLevel:"critical"},{id:"ecmo-cannulation",type:"question",module:7,title:"Cannulation Strategies",body:`[Cannula Size Calculator](#/calculator/ecmo-cannula-size)

**Cannulation configurations vary by ECMO type and clinical situation.**

**VV-ECMO options:**
• **Femorojugular:** Femoral drainage + IJ return (most common)
• **Dual-lumen (Avalon):** Single IJ cannula (technically challenging)
• **Femoral-femoral:** Both via femoral (higher recirculation risk)

**VA-ECMO options:**
• **Peripheral femoral-femoral:** Femoral vein + femoral artery (most common)
• **Central:** Direct RA + aortic (surgical, post-cardiotomy)
• **Subclavian artery return:** Avoids limb ischemia, upper body perfusion

Select configuration to review:`,citation:[1,2],options:[{label:"VV-ECMO Cannulation",description:"Femorojugular, dual-lumen, or femoral-femoral",next:"ecmo-vv-cannulation"},{label:"VA-ECMO Cannulation",description:"Peripheral or central, limb perfusion",next:"ecmo-va-cannulation"},{label:"Skip to Complications",description:"Review common ECMO complications",next:"ecmo-complications"}],summary:"Select VV vs VA cannulation configuration based on clinical scenario"},{id:"ecmo-vv-cannulation",type:"info",module:7,title:"VV-ECMO Cannulation",body:`**Femorojugular (most common):**

**Drainage cannula (femoral vein):**
• Size: 21-25 Fr (based on patient size)
• Tip position: IVC/RA junction, near hepatic veins
• Multi-stage design for better drainage

**Return cannula (right IJ):**
• Size: 17-21 Fr
• Tip position: SVC/RA junction
• Must be 8-15 cm from drainage cannula to minimize recirculation

**Confirmation:**
• CXR: verify tip positions
• Echo: confirm cannula placement, rule out complications

---

**Dual-lumen (Avalon/Crescent):**

• Single cannula via right IJ
• Drains from both SVC and IVC
• Returns oxygenated blood directed at tricuspid valve
• Size: 27-31 Fr
• **Advantages:** Single access site, mobilization easier
• **Disadvantages:** Technically challenging insertion, requires fluoroscopy/TEE, malposition risk

---

**Femoral-femoral VV:**
• Both cannulas via femoral veins
• Higher recirculation risk
• Reserve for when IJ not accessible`,citation:[1,2],next:"ecmo-complications",summary:"Femorojugular most common for VV — maintain 8-15cm separation to minimize recirculation",skippable:!0},{id:"ecmo-va-cannulation",type:"info",module:7,title:"VA-ECMO Cannulation",body:`**Peripheral femoral-femoral (most common):**

**Drainage cannula (femoral vein):**
• Size: 21-25 Fr
• Tip: IVC/RA junction

**Return cannula (femoral artery):**
• Size: 15-19 Fr (smaller to reduce vascular injury)
• Tip: Common iliac artery or distal aorta

**⚠️ DISTAL PERFUSION CANNULA — ESSENTIAL:**
• 6-8 Fr sheath placed in SFA distal to arterial cannula
• Spliced into arterial return line
• Prevents limb ischemia (compartment syndrome, amputation)
• Check distal pulses, NIRS monitoring

---

**Central cannulation (surgical):**

• Direct RA drainage, aortic return
• Requires sternotomy/thoracotomy
• Used post-cardiotomy, when peripheral access impossible
• LV vent typically placed simultaneously

---

**Subclavian/axillary artery return:**

• Alternative to femoral arterial return
• Provides antegrade flow to brain/coronaries
• Avoids limb ischemia and differential hypoxemia
• Technically more challenging, higher stroke risk

**Hybrid configurations (VAV, VV-A):** For combined support needs.`,citation:[1,3],next:"ecmo-complications",summary:"Femoral-femoral for VA — distal perfusion cannula ESSENTIAL to prevent limb ischemia",safetyLevel:"critical"},{id:"ecmo-complications",type:"info",module:8,title:"ECMO Complications",body:`**ECMO Troubleshooting Guide**

**ECMO is life-saving but high-risk** — complications are common [1][2].

**BLEEDING (30-50%):**
• Anticoagulation + acquired vWF deficiency + platelet consumption
• Cannulation sites, GI, intracranial, pulmonary
• Management: reduce anticoagulation, transfuse, consider TXA

**THROMBOSIS (10-20%):**
• Circuit clots (oxygenator, pump head)
• Patient clots (DVT, PE, stroke, limb)
• Balance anticoagulation carefully

**LIMB ISCHEMIA (VA-ECMO, 10-20%):**
• Femoral artery cannula obstructs flow
• **Distal perfusion cannula is essential**
• Monitor: pulses, NIRS, compartment checks

**HEMOLYSIS:**
• Pump shear stress, kinking, high RPM
• Monitor: LDH, plasma-free Hgb, haptoglobin

**INFECTION (10-30%):**
• Cannula site infections, bacteremia
• Monitor daily, low threshold for cultures

**NEUROLOGIC (10-15%):**
• Stroke (ischemic or hemorrhagic)
• Hypoxic injury (differential hypoxemia in VA)
• Seizures

**AIR EMBOLISM:**
• Rare but catastrophic
• Circuit breach, access disconnection

**RENAL FAILURE:**
• Often pre-existing, worsened by ECMO
• CRRT can be integrated into circuit`,citation:[1,2],next:"ecmo-scores",summary:"Bleeding 30-50%, thrombosis 10-20%, limb ischemia 10-20%, neurologic 10-15%",skippable:!0},{id:"ecmo-scores",type:"info",module:9,title:"ECMO Survival Prediction Scores",body:`**Scores aid decision-making but should NOT solely determine candidacy** [1][2][10].

---

**RESP Score (VV-ECMO):**
[Calculate RESP Score](#/calculator/ecmo-resp-score)

• 12 pre-ECMO variables
• Developed from ELSO registry (n=2,355)
• Risk classes I-V with survival 92%, 76%, 57%, 33%, 18%
• **Limitation:** Poor predictor for COVID-19 ARDS [10]

**Key variables:** Age, immunocompromised status, MV duration, diagnosis, CNS dysfunction, pre-ECMO arrest, NMB use, nitric oxide, bicarb infusion, PaCO₂, PIP

---

**SAVE Score (VA-ECMO):**
[Calculate SAVE Score](#/calculator/ecmo-save-score)

• 13 pre-ECMO variables
• Developed from ELSO registry (n=3,846)
• Overall survival to discharge: 42%
• **Limitation:** May underestimate survival in contemporary cohorts

**Protective factors:** Young age, acute myocarditis, refractory VT/VF, higher DBP
**Risk factors:** CKD, prolonged ventilation, pre-ECMO arrest, low HCO₃

---

**Murray Score (Lung Injury):**
[Calculate Murray Score](#/calculator/ecmo-murray-score)

• 4 variables: P/F ratio, PEEP, compliance, CXR quadrants
• Score ≥3.0 = severe ARDS, ECMO consideration
• Used in CESAR trial criteria`,citation:[1,2,10],calculatorLinks:[{id:"ecmo-resp-score",label:"RESP Score"},{id:"ecmo-save-score",label:"SAVE Score"},{id:"ecmo-murray-score",label:"Murray Score"}],next:"ecmo-communication",summary:"RESP score predicts VV survival, SAVE score predicts VA survival — aid but do not determine candidacy",skippable:!0},{id:"ecmo-communication",type:"info",module:10,title:"Communicating with CV Surgery/ECMO Team",body:`**When calling for ECMO consultation, have this information ready:**

**Patient basics:**
• Age, weight, height (for BSA)
• Chief complaint, timeline of deterioration
• Comorbidities (especially vascular disease, bleeding risk, frailty)

**Respiratory parameters (if VV):**
• P/F ratio, FiO₂, PEEP, Pplat
• Vent settings and duration of mechanical ventilation
• ABG: pH, PaCO₂, PaO₂
• Prone positioning attempted? Response?
• Chest imaging findings

**Hemodynamic parameters (if VA):**
• MAP, HR, rhythm
• Vasopressor doses (norepi, epi, vaso, etc.)
• Lactate and trend
• ScvO₂ or SvO₂ if available
• ECHO findings (EF, RV function, valves)
• SCAI shock stage

**Reversibility assessment:**
• What is the underlying cause?
• Is it potentially reversible?
• What is the exit strategy? (recovery, LVAD, transplant, comfort)

**Scores (if calculated):**
• RESP score (VV)
• SAVE score (VA)
• Murray score

**Access assessment:**
• Vascular access (existing lines, peripheral pulses)
• Any contraindications to anticoagulation`,citation:[1,6],next:"ecmo-disposition",summary:"Have P/F ratio, pressor doses, lactate trend, echo findings, and exit strategy ready for ECMO call",skippable:!0},{id:"ecmo-disposition",type:"question",module:10,title:"Disposition",body:`**ECMO patients require specialized ICU care with experienced teams.**

Disposition depends on ECMO availability and patient stability.`,citation:[1],options:[{label:"ECMO center — initiate here or transfer",description:"Patient meets criteria, ECMO team available or being mobilized",next:"ecmo-dispo-initiate",urgency:"critical"},{label:"Not an ECMO candidate",description:"Contraindications or goals not aligned with ECMO",next:"ecmo-dispo-not-candidate"},{label:"Transfer for ECMO evaluation",description:"ECMO not available locally, patient may be candidate",next:"ecmo-dispo-transfer",urgency:"urgent"}],summary:"ECMO patients require specialized ICU — arrange transfer if not available locally"},{id:"ecmo-dispo-initiate",type:"result",module:10,title:"Initiate ECMO",body:`**ECMO initiation — ICU admission with ECMO support.**

**Pre-cannulation checklist:**
• Consent obtained (if possible) or emergency consent
• Blood products available (PRBCs, FFP, platelets, cryo)
• Type and screen/crossmatch
• Access assessed (ultrasound, pulses)
• Anticoagulation plan
• Goals of care discussed with family

**Immediate post-cannulation:**
• Confirm flows and pressures
• CXR for cannula positions
• Echo: rule out complications, assess function
• Arterial line (right radial for VA)
• Send labs: ABG, lactate, CBC, BMP, coags, fibrinogen, LDH

**Ongoing care:**
• ECMO specialist at bedside
• Daily echo
• Neurologic monitoring
• Assess for complications
• Daily reassess recovery and goals

**Remember:** ECMO is a bridge, not a destination. Have an exit strategy.`,recommendation:"Proceed with ECMO cannulation per institutional protocol. ICU admission with ECMO team management.",confidence:"definitive",citation:[1,2],summary:"Pre-cannulation: consent, blood products ready, anticoagulation plan, goals of care discussed"},{id:"ecmo-dispo-not-candidate",type:"result",module:10,title:"Not an ECMO Candidate",body:`**Patient does not meet ECMO criteria or has contraindications.**

**Document clearly:**
• Specific contraindications (irreversible disease, prolonged arrest, etc.)
• Discussion with ECMO team if consulted
• Goals of care discussion with family

**Continue aggressive conventional care:**
• Optimize ventilation (lung-protective, prone positioning)
• Maximize medical hemodynamic support
• Consider other rescue therapies if appropriate:
  - Inhaled pulmonary vasodilators
  - HFOV (controversial)
  - Impella (if RV adequate, VA-ECMO not appropriate)
  - IABP

**If goals transition to comfort:**
• Palliative care consultation
• Family support
• Symptom management

**This is a difficult conversation** — document thoroughly and involve the team.`,recommendation:"Not an ECMO candidate. Continue conventional management or transition to comfort care based on goals of care discussion.",confidence:"definitive",citation:[1,2],summary:"Document contraindications, ECMO team discussion, and goals of care — continue max conventional therapy"},{id:"ecmo-dispo-transfer",type:"result",module:10,title:"Transfer for ECMO",body:`**Patient may be an ECMO candidate — arrange transfer to ECMO center.**

**Contact ECMO center EARLY:**
• Don't wait until patient is crashing
• Provide all relevant data (see Communication module)
• They may send a mobile ECMO team

**Mobile ECMO (ECMO retrieval):**
• Some centers can cannulate at referring hospital
• Patient travels on ECMO support
• Discuss logistics: distance, weather, staffing

**Pre-transfer optimization:**
• Maximize conventional support
• Secure airway
• Adequate IV access
• Blood products if needed
• Vasopressors running
• Documentation prepared

**Transfer considerations:**
• Air vs ground (distance, stability, weather)
• Transport team capabilities
• Time to ECMO center

**Critical:** If patient is in arrest or near-arrest, ECMO must be initiated locally or patient is unlikely to survive transfer.`,recommendation:"Transfer to ECMO center after discussion with receiving team. Optimize patient for transport. Consider mobile ECMO if available.",confidence:"definitive",citation:[1,6],summary:"Contact ECMO center early — mobile ECMO teams can cannulate at referring hospital"}],c=a.length,d=["Initial Assessment","VV vs VA Selection","VV-ECMO","VA-ECMO","ECPR","Contraindications","Cannulation","Complications","Prediction Scores","Communication & Disposition"],e=[{num:1,text:"Farkas J. ECMO Manual. EMCrit IBCC. https://emcrit.org/ibcc/ecmo/"},{num:2,text:"ELSO Guidelines for Adult Respiratory Failure. Extracorporeal Life Support Organization. 2017. Superseded by ELSO 2021 [11]."},{num:3,text:"Lorusso R, et al. ELSO Interim Guidelines for Venoarterial Extracorporeal Membrane Oxygenation in Adult Cardiac Patients. ASAIO J. 2021;67(8):827-844."},{num:4,text:"Guglin M, et al. Venoarterial ECMO for Adults: JACC Scientific Expert Panel. J Am Coll Cardiol. 2019;73(6):698-716."},{num:5,text:"Combes A, et al. Extracorporeal Membrane Oxygenation for Severe Acute Respiratory Distress Syndrome (EOLIA). N Engl J Med. 2018;378(21):1965-1975."},{num:6,text:"Augustin K. Who to Refer for VV ECMO — Patient Selection and When to Call for Help. CV-EMCrit, EMCrit. 2023."},{num:7,text:"Rao P, et al. Venoarterial ECMO Hemodynamics. StatPearls. NCBI Bookshelf. 2024."},{num:8,text:"Belohlavek J, et al. Effect of Intra-arrest Transport, Extracorporeal Cardiopulmonary Resuscitation, and Immediate Invasive Assessment and Treatment on Functional Neurologic Outcome in Refractory Out-of-Hospital Cardiac Arrest (PRAGUE OHCA). JAMA. 2022;327(8):737-747."},{num:9,text:"Wilson J, et al. Managing Harlequin Syndrome in VA-ECMO — Do Not Forget the Right Ventricle. Perfusion. 2022;37(4):380-385."},{num:10,text:"Schmidt M, et al. Predicting Survival After ECMO for Severe Acute Respiratory Failure: The Respiratory ECMO Survival Prediction (RESP) Score. Am J Respir Crit Care Med. 2014;189(11):1374-1382."},{num:11,text:"Tonna JE, Abrams D, Brodie D, et al. Management of Adult Patients Supported with Venovenous Extracorporeal Membrane Oxygenation (VV ECMO): Guideline from the Extracorporeal Life Support Organization (ELSO). ASAIO J. 2021;67(6):601-610. doi:10.1097/MAT.0000000000001432. PMID: 33965970."},{num:12,text:"CDC. Clinician Brief: Hantavirus Pulmonary Syndrome. https://www.cdc.gov/hantavirus/hcp/clinical-overview/hps.html"},{num:13,text:"PAHO. Clinical management of hantavirus infection, including Andes virus disease. 2026. https://www.paho.org/sites/default/files/2026/05/updatedhantavirusguideclinical-managepaho.pdf"}];export{c as ECMO_NODE_COUNT,a as ECMO_NODES,d as ECMO_MODULE_LABELS,b as ECMO_CRITICAL_ACTIONS,e as ECMO_CITATIONS};
