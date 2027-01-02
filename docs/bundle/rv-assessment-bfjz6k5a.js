import"./shared-5v15kf1h.js";var a=[{text:"If RV > LV on echo, patient is at EXTREME risk of peri-intubation arrest",nodeId:"rv-pocus-findings"},{text:"Target SBP >> PASP before intubation — RV is perfused when systolic BP exceeds PA pressure",nodeId:"rv-hemodynamic-targets"},{text:"Have a vasopressor infusion running BEFORE induction — push-dose pressors are a rescue and lack proven benefit over infusions (Lentz 2020)",nodeId:"rv-push-dose"},{text:"Avoid aggressive bagging post-intubation — increases intrathoracic pressure and worsens RV",nodeId:"rv-post-intubation"},{text:"Have inhaled pulmonary vasodilator ready (iNO, epoprostenol, or nebulized milrinone)",nodeId:"rv-pulm-vasodilators"},{text:"Consider awake/spontaneously breathing intubation for severe pulmonary hypertension",nodeId:"rv-awake-option"}],b=[{id:"rv-start",type:"question",module:1,title:"Pre-Intubation RV Assessment",body:`**Why Assess RV Before Intubation?**

Patients with RV dysfunction are at **extreme risk of cardiovascular collapse** during intubation.

**The Problem:**
• Sedation causes vasodilation → drops preload
• Positive pressure ventilation (PPV) → ↑ intrathoracic pressure → ↓ venous return
• PPV → ↑ pulmonary vascular resistance → ↑ RV afterload
• Hypoxia/hypercapnia during intubation → pulmonary vasoconstriction

**The Result:**
The thin-walled RV cannot cope → **RV Death Spiral** → Cardiac Arrest

**Who's at Risk?**
• Massive/submassive PE
• Pulmonary hypertension
• RV infarction
• Severe COPD/ARDS
• Cardiomyopathy with RV involvement

⚠️ **A significant number of peri-intubation arrests occur in unrecognized RV failure** [1][2]

Related: [Pulmonary Hypertension consult](#/tree/pulmonary-hypertension)`,options:[{label:"Assess for RV dysfunction",description:"Clinical signs + POCUS",next:"rv-clinical-signs",urgency:"urgent"},{label:"Already know RV dysfunction present",description:"Skip to optimization",next:"rv-optimization-overview"},{label:"Learn about RV death spiral",description:"Understand the physiology",next:"rv-death-spiral"}],citation:[1,2],calculatorLinks:[{id:"rv-risk-assessment",label:"RV Risk Assessment"}],summary:"RV dysfunction patients at extreme risk of peri-intubation arrest — PPV increases RV afterload, sedation drops preload, triggers death spiral",safetyLevel:"critical"},{id:"rv-death-spiral",type:"info",module:1,title:"The RV Death Spiral",body:`**The Mechanism of Peri-Intubation Arrest in RV Failure:**

**Step 1:** PPV increases RV afterload
• ↑ Intrathoracic pressure → ↑ pulmonary vascular resistance
• When airway pressure > PA pressure, pulmonary vessels collapse

**Step 2:** RV dilates
• Thin-walled RV cannot generate enough pressure
• Volume backs up → RV enlarges

**Step 3:** Septal shift (D-sign)
• Dilated RV pushes septum into LV
• LV becomes "D-shaped" instead of round
• LV compliance and filling decrease

**Step 4:** LV stroke volume falls
• Less LV filling → less cardiac output
• Systemic hypotension develops

**Step 5:** RV ischemia
• **Critical:** RV is perfused when SBP > PASP
• When SBP drops below PA pressure, RV becomes ischemic
• RV ischemia → worse RV function → worsening spiral

**Step 6:** Cardiac arrest
• Often PEA — the problem is obstructive, not electrical
• CPR is often futile because the underlying physiology isn't fixed [1][2][3]`,citation:[1,2,3],next:"rv-clinical-signs",summary:"RV death spiral: PPV increases afterload, RV dilates, septum shifts into LV (D-sign), CO falls, SBP drops below PASP, RV ischemia, PEA arrest",skippable:!0},{id:"rv-clinical-signs",type:"info",module:2,title:"Clinical Signs of RV Dysfunction",body:`**Physical Exam — Signs of Right Heart Failure:**

| Sign | Significance |
|------|-------------|
| **JVD** | Elevated RA pressure |
| **Peripheral edema** | Systemic venous congestion |
| **Hepatomegaly / RUQ tenderness** | Congestive hepatopathy |
| **Ascites** | Advanced RV failure |
| **Cool extremities** | Poor cardiac output |
| **Hypotension** | Cardiogenic shock |
| **Oliguria** | Congestive nephropathy |

**Early Warning Signs:**
• **Delirium/encephalopathy** — appears EARLIER in RV failure than LV failure
• Asterixis, myoclonus (congestive encephalopathy)

**ECG Findings:**
• Right axis deviation
• RBBB
• rSR' in V1
• S1Q3T3 (classic but not sensitive)
• ST depression/TWI in right precordial leads

⚠️ **If ANY of these present, perform POCUS before intubation** [1][4]`,citation:[1,4],next:"rv-pocus-overview",summary:"Clinical signs: JVD, peripheral edema, hepatomegaly, hypotension — delirium appears EARLIER in RV than LV failure, ECG shows RAD/RBBB/S1Q3T3",skippable:!0},{id:"rv-pocus-overview",type:"question",module:2,title:"POCUS Assessment — Overview",body:`**Rapid RV Assessment by POCUS**

Bedside echo takes **60-90 seconds** and can identify patients at extreme risk.

**3-View Protocol:**

1. **Subcostal** — RV:LV ratio, wall thickness, IVC
2. **Apical 4-Chamber** — RV:LV ratio, TAPSE, McConnell's sign
3. **Parasternal Short Axis** — D-sign (septal flattening)

**Key Questions to Answer:**

✓ Is there RV dilation? (RV:LV >0.6)
✓ Is there RV dysfunction? (TAPSE <17mm, wall hypokinesis)
✓ Is this acute or chronic? (wall thickness, pressures)
✓ What is the volume status? (IVC, septal position)

**Red Flags on POCUS:**
\uD83D\uDEA8 RV > LV
\uD83D\uDEA8 TAPSE <10mm
\uD83D\uDEA8 Severe D-sign
\uD83D\uDEA8 McConnell's sign (acute PE)

Proceed to specific views:`,options:[{label:"Apical 4-Chamber view",description:"RV:LV ratio, TAPSE, McConnell's",next:"rv-a4c-view"},{label:"Parasternal Short Axis view",description:"D-sign assessment",next:"rv-psax-view"},{label:"Subcostal view",description:"RV wall thickness, IVC",next:"rv-subcostal-view"},{label:"I've completed POCUS",description:"Interpret findings",next:"rv-pocus-findings"}],citation:[4,5],calculatorLinks:[{id:"rv-echo-interpreter",label:"Echo Interpreter"}],summary:"60-90 second POCUS: subcostal (wall thickness/IVC), A4C (RV:LV ratio/TAPSE), PSAX (D-sign) — red flags: RV>LV, TAPSE <10, severe D-sign"},{id:"rv-a4c-view",type:"info",module:2,title:"Apical 4-Chamber View",body:`**Apical 4-Chamber (A4C) — Best for RV:LV Ratio and TAPSE**

**Probe Position:**
• 4th-5th intercostal space, left lateral chest
• Patient in left lateral decubitus position
• Screen marker on the left; probe marker toward the patient's right (about 9 o'clock)

**What to Assess:**

**1. RV:LV Ratio (Eyeball Method):**
• Normal: RV is 2/3 or less of LV size
• Abnormal: RV approaching or larger than LV
• **RV > LV = SEVERE dilation**

**2. TAPSE (Tricuspid Annular Plane Systolic Excursion):**
• Place M-mode cursor through lateral tricuspid annulus
• Measure vertical distance annulus moves during systole
• **Normal:** >17mm
• **Abnormal:** 10-17mm = mild-moderate dysfunction
• **Severe:** <10mm

**3. McConnell's Sign:**
• RV free wall akinesis with apical sparing
• "Trampoline" — apex bounces while mid-wall is still
• **Sensitivity 22%, Specificity 97%** for acute PE [4][5][6]`,citation:[4,5,6],calculatorLinks:[{id:"rv-tapse",label:"TAPSE Guide"}],next:"rv-pocus-overview",summary:"A4C: RV:LV ratio (normal <0.6, severe >1.0), TAPSE (normal >17mm, severe <10mm), McConnell sign (22% sens, 97% spec for acute PE)",skippable:!0},{id:"rv-psax-view",type:"info",module:2,title:"Parasternal Short Axis — D-Sign",body:`**PSAX View — Best for D-Sign Assessment**

**Probe Position:**
• Left parasternal border, 3rd-4th intercostal space
• Rotate 90° from PLAX (screen marker on the left; probe marker toward the patient's right hip, about 8 o'clock)
• Level: Papillary muscles (mid-ventricle)

**Normal Appearance:**
• LV is circular (round like a donut)
• Septum curves toward RV
• RV is crescent-shaped, smaller than LV

**D-Sign (Septal Flattening):**
• Septum flattens or bows INTO the LV
• LV becomes "D-shaped" instead of "O-shaped"
• RV pressure pushing septum leftward

**Timing Differentiates Cause:**

| Timing | Cause |
|--------|-------|
| **Diastole only** | Volume overload |
| **Systole AND diastole** | Pressure overload |

**Eccentricity Index:**
• D2 (parallel to septum) / D1 (perpendicular)
• Normal = 1.0
• >1.0 = Septal displacement from RV overload [4][5]`,citation:[4,5],next:"rv-pocus-overview",summary:"PSAX D-sign: septum flattening into LV — diastole only = volume overload, systole AND diastole = pressure overload (worse prognosis)",skippable:!0},{id:"rv-subcostal-view",type:"info",module:2,title:"Subcostal View",body:`**Subcostal View — RV Wall Thickness + IVC**

**Probe Position:**
• Subxiphoid, angled toward left shoulder
• Liver as acoustic window
• Works well in obese/COPD patients and during CPR

**What to Assess:**

**1. RV Wall Thickness:**
• Measure free wall in diastole
• **Normal:** 3-5 mm
• **Thickened (>5mm):** CHRONIC RV pressure overload (PAH, CTEPH)
• **Normal thickness + dilated:** ACUTE overload (PE)

**This differentiates ACUTE vs CHRONIC:**

| Feature | Acute (PE) | Chronic (PAH) |
|---------|------------|---------------|
| RV wall | ≤5 mm | >5 mm |
| PASP | <60 mmHg | >60 mmHg |
| RA size | = LA | RA > LA |

**2. IVC Assessment:**
• Diameter and respiratory variation
• >2.1 cm with <50% collapse = elevated RA pressure

⚠️ **IVC unreliable in:** PPV, intra-abdominal HTN, heart failure. Use in context. [4][5]`,citation:[4,5],next:"rv-pocus-overview",summary:"Subcostal: RV wall >5mm = chronic overload (PAH), normal + dilated = acute (PE) — IVC >2.1cm with <50% collapse = elevated RA pressure",skippable:!0},{id:"rv-pocus-findings",type:"question",module:2,title:"POCUS Findings — Interpretation",body:`**Interpret Your POCUS Findings:**

**RV:LV Ratio:**

| Ratio | Interpretation |
|-------|----------------|
| <0.6 | Normal |
| 0.6-1.0 | RV dilation |
| **>1.0** | **SEVERE — RV larger than LV** |

**TAPSE:**

| Value | Interpretation |
|-------|----------------|
| >17 mm | Normal RV systolic function |
| 10-17 mm | Mild-moderate RV dysfunction |
| **<10 mm** | **Severe RV dysfunction** |

**D-Sign:**
• Present = RV pressure/volume overload
• Systolic flattening = pressure overload (worse)

**Based on your findings:**`,options:[{label:"RV > LV or TAPSE <10mm",description:"SEVERE — extreme peri-intubation risk",next:"rv-severe-dysfunction",urgency:"critical"},{label:"RV dilated, TAPSE 10-17mm",description:"Moderate — significant risk",next:"rv-moderate-dysfunction",urgency:"urgent"},{label:"Normal RV",description:"Standard intubation approach",next:"rv-normal-rv"}],citation:[4,5,6],calculatorLinks:[{id:"rv-echo-interpreter",label:"Echo Interpreter"}],summary:"Interpret POCUS findings: RV>LV or TAPSE <10 = severe/extreme risk, RV dilated + TAPSE 10-17 = moderate risk, normal = standard approach"},{id:"rv-severe-dysfunction",type:"info",module:2,title:"SEVERE RV Dysfunction",body:`**\uD83D\uDEA8 EXTREME PERI-INTUBATION RISK**

**Your Findings Indicate:**
• RV larger than LV, OR
• TAPSE <10mm, OR
• Severe D-sign with systolic flattening

**This Patient Is At Very High Risk of:**
• Peri-intubation cardiac arrest
• PEA arrest that is refractory to standard ACLS
• Death

**Critical Question:**
**Do you NEED to intubate this patient right now?**

**Options to Consider:**

1. **BiPAP** — Can you avoid intubation?
   - Allows gradual transition to positive pressure
   - Reversible if hemodynamics worsen
   - PREOXI trial: BiPAP reduced cardiac arrest 0.2% vs 1.1%

2. **Awake intubation** — Preserves spontaneous breathing
   - Ketamine sedation + topicalization
   - Less hemodynamic perturbation
   - Strongly consider for known severe PAH

3. **Fully optimized RSI** — If must intubate
   - Extensive pre-optimization required
   - Have inhaled pulmonary vasodilator ready
   - Accept higher risk [1][2][7]`,citation:[1,2,7],next:"rv-optimization-overview",summary:"SEVERE RV: consider BiPAP to avoid intubation, awake intubation for severe PAH, or fully optimized RSI — all options carry high risk",safetyLevel:"critical"},{id:"rv-moderate-dysfunction",type:"info",module:2,title:"Moderate RV Dysfunction",body:`**⚠️ SIGNIFICANT PERI-INTUBATION RISK**

**Your Findings Indicate:**
• RV dilated but not > LV
• TAPSE 10-17mm
• Some D-sign present

**This Patient Is At Elevated Risk of:**
• Hemodynamic instability during intubation
• Hypotension requiring escalating vasopressors
• Potential arrest if not optimized

**Approach:**

1. **Pre-optimization is ESSENTIAL**
   - Do not rush to intubation
   - Every minute of preparation reduces risk

2. **Standard RSI with modifications:**
   - Vasopressor infusion running before induction (push-dose pressors are a rescue only) [11]
   - BiPAP preoxygenation
   - Lung-protective ventilation post-intubation
   - Close hemodynamic monitoring

3. **Have backup plans ready:**
   - Inhaled pulmonary vasodilator
   - Escalation pathway (dobutamine, epinephrine infusion)
   - ECMO evaluation criteria known [1][2]`,citation:[1,2,11],next:"rv-optimization-overview",summary:"Moderate RV: pre-optimization essential, standard RSI with vasopressor support + BiPAP preox + lung-protective vent, have backup plans"},{id:"rv-normal-rv",type:"info",module:2,title:"Normal RV — Standard Approach",body:`**RV Appears Normal**

**Your Findings:**
• RV:LV ratio <0.6
• TAPSE >17mm
• No D-sign
• Normal RV wall thickness

**Interpretation:**
RV function is preserved. Standard intubation approach is appropriate.

**Still Consider:**
• Other causes of physiologically difficult airway (HOP killers)
• Hypotension
• Severe hypoxemia
• Metabolic acidosis
• Elevated ICP

**Standard Approach:**
• Preoxygenate (BiPAP or HFNC preferred)
• RSI with hemodynamically appropriate agents
• Have vasopressors available (always good practice)
• Lung-protective ventilation [1]`,citation:[1],next:void 0,summary:"Normal RV: standard intubation approach — still consider other HOP killers (hypotension, hypoxemia, acidosis, elevated ICP)",skippable:!0},{id:"rv-optimization-overview",type:"info",module:3,title:"Pre-Intubation Optimization",body:`**The Goal: Optimize BEFORE Induction**

Every minute spent optimizing reduces peri-intubation risk.

**Optimization Checklist:**

**□ Hemodynamics**
• Target SBP 120-130 mmHg (anticipate drop)
• Target MAP ~80 mmHg
• **SBP must exceed PASP** (prevents RV ischemia)

**□ Vasopressors**
• Vasopressor infusion (e.g., norepinephrine) running BEFORE induction [11]
• Push-dose pressors at bedside as a rescue only — they lack proven benefit over infusions [11]

**□ Oxygenation**
• BiPAP with 100% FiO₂ for preoxygenation
• Gradual increase in settings
• Monitor hemodynamics as you increase pressure

**□ Pulmonary Vasodilators**
• Have inhaled agent ready for immediate post-intubation
• iNO, epoprostenol, or nebulized milrinone

**□ Arterial Line**
• Insert before intubation if time permits
• Real-time BP during critical period

**□ Volume Status**
• Do NOT aggressively fluid bolus
• Small bolus (250mL) OK, large volumes worsen spiral [1][2][8]`,citation:[1,2,8,11],next:"rv-hemodynamic-targets",summary:"Optimization checklist: SBP 120-130 (>PASP), vasopressor infusion running before induction, BiPAP preoxygenation, pulmonary vasodilator ready, arterial line, small volume only"},{id:"rv-hemodynamic-targets",type:"info",module:3,title:"Hemodynamic Targets",body:`**Target Hemodynamics Before Induction:**

| Parameter | Target | Rationale |
|-----------|--------|----------|
| **SBP** | 120-130 mmHg | Anticipate 20-30% drop |
| **MAP** | ~80 mmHg | Ensure adequate perfusion |
| **SBP > PASP** | Critical | RV perfusion requires SBP >> PA pressure |
| **MAP > (60 + CVP)** | Goal | Ensures perfusion pressure |

**Why SBP Must Exceed PASP:**

The RV myocardium is perfused in BOTH systole and diastole (unlike LV which is mostly diastole).

When SBP drops below PA systolic pressure:
• Coronary perfusion to RV stops
• RV becomes ischemic
• RV function deteriorates
• Death spiral accelerates

**If Patient Is Already Hypotensive:**

⚠️ **Do NOT intubate until BP is optimized**
• Start a vasopressor infusion FIRST [11]
• Push-dose pressors only as a rescue while the infusion is started
• Achieve targets, THEN intubate [1][2]`,citation:[1,2,11],calculatorLinks:[{id:"rv-hemodynamic-calc",label:"Hemodynamic Goals"}],next:"rv-vasopressors",summary:"SBP must exceed PASP for RV coronary perfusion — do NOT intubate until BP optimized, anticipate 20-30% drop during induction",safetyLevel:"critical"},{id:"rv-vasopressors",type:"info",module:3,title:"Vasopressor Selection",body:`**Vasopressor Selection for RV Failure:**

| Agent | Mechanism | Role | Notes |
|-------|-----------|------|-------|
| [Norepinephrine](#/drug/norepinephrine/vasodilatory shock) | α > β | First-line | Safe peripherally; improves RV coronary perfusion |
| [Vasopressin](#/drug/vasopressin/vasodilatory shock) | V1 receptor | First-line alt | ↑ SVR, may ↓ PVR; hard to titrate |
| [Epinephrine](#/drug/epinephrine/septic shock infusion) | β + α | Inotropy needed | β effects dilate pulm vessels; ↑ lactate |
| [Dobutamine](#/drug/dobutamine/septic shock inotrope) | β agonist | Inotropy | Start 2 mcg/kg/min; causes hypotension — need vasopressor |

⚠️ **AVOID Phenylephrine**
• Pure alpha agonist
• Increases pulmonary vascular resistance
• Worsens RV afterload
• Can precipitate RV failure

**Practical Approach:**
1. Start norepinephrine infusion
2. Add vasopressin if needed
3. Add epinephrine or dobutamine if inotropic support needed
4. Have push-dose at bedside as backup [1][2][8]`,citation:[1,2,8],next:"rv-push-dose",summary:"NE first-line, vasopressin alternative (may decrease PVR), epi for inotropy — AVOID phenylephrine (increases PVR, worsens RV afterload)",safetyLevel:"critical"},{id:"rv-push-dose",type:"info",module:3,title:"Push-Dose Pressors",body:`**Push-Dose Pressors — Have At Bedside**

**Push-Dose Epinephrine:**

**Preparation:**
1. Draw 1 mL from cardiac epi amp (100 mcg/mL or 1:10,000)
2. Add to 9 mL normal saline
3. Final concentration: **10 mcg/mL** (1:100,000)

**Dosing:**
• **5-20 mcg (0.5-2 mL) IV push**
• Every 1-5 minutes PRN
• Onset <1 minute
• Duration 5-10 minutes

---

**Push-Dose Vasopressin:**
• **1-2 units IV push**
• Onset <1 minute
• Longer duration than epinephrine

---

**Place in the Plan:**

✅ Have a vasopressor **infusion running before induction**

Push-dose pressors are a **rescue**: bolus or push-dose vasopressors risk dosing errors and lack a proven benefit over vasopressor infusions (Lentz 2020). Keep them ready for a hypotensive episode during or after induction. [1][8][11]`,citation:[1,8,11],calculatorLinks:[{id:"rv-push-dose-calc",label:"Push-Dose Prep"}],next:"rv-preoxygenation",summary:"Have a vasopressor infusion running before induction — push-dose pressors are a rescue only (dosing errors, no proven benefit over infusions)"},{id:"rv-preoxygenation",type:"info",module:3,title:"Preoxygenation Strategy",body:`**Preoxygenation for RV Failure:**

**Why BiPAP Is Preferred:**
• Allows gradual transition to positive pressure
• Can monitor hemodynamic response as you increase settings
• REVERSIBLE if patient decompensates
• PREOXI trial: BiPAP reduced hypoxemia (9.1% vs 18.5%) and cardiac arrest (0.2% vs 1.1%)

**Technique:**

1. **Start BiPAP:**
   - FiO₂ 100%
   - Initial settings: 10/5 or 12/8

2. **Gradually increase:**
   - Target 18/12 or higher if tolerated
   - Watch hemodynamics as you increase

3. **Monitor for decompensation:**
   - If BP drops with increased pressure, back off
   - This tells you patient is preload-dependent

4. **During apneic period:**
   - Leave BiPAP mask on during sedation onset
   - Provides apneic ventilation
   - Add HFNC under mask for apneic oxygenation during laryngoscopy

**Minimum:** 3 minutes preoxygenation [7]`,citation:[7],next:"rv-pulm-vasodilators",summary:"BiPAP preferred for preoxygenation — allows gradual transition to positive pressure, PREOXI trial showed reduced cardiac arrest (0.2% vs 1.1%)",skippable:!0},{id:"rv-pulm-vasodilators",type:"info",module:3,title:"Pulmonary Vasodilators",body:`**Have Inhaled Pulmonary Vasodilator Ready**

Start immediately post-intubation — reduces RV afterload.

**Inhaled Agents (Preferred):**

| Agent | Dose | Notes |
|-------|------|-------|
| **Inhaled Nitric Oxide** | 20-40 ppm | Gold standard; expensive |
| **Inhaled Epoprostenol** | 10-50 ng/kg/min | Cost-effective alternative |
| **Nebulized Milrinone** | 4-5 mg | Fast to set up |
| **Nebulized Nitroglycerin** | 5 mg | Emergency option; fastest |

**Why Inhaled?**
• Delivered to ventilated lung units
• Improves V/Q matching
• Minimal systemic hypotension
• Reduces PVR without dropping SVR

**Systemic Options (Adjunct):**
• Nitroglycerin infusion: 0.5-3 mcg/kg/min
• Sildenafil: 20 mg PO q8h (if able to take)

**Setup:**
• Coordinate with RT
• Have setup at bedside BEFORE intubation
• Start at maximal dose immediately post-intubation [1][2]`,citation:[1,2,9],next:"rv-intubation-approach",summary:"Have inhaled pulmonary vasodilator at bedside — iNO (gold standard), epoprostenol (cost-effective), nebulized milrinone or nitro (fastest setup)"},{id:"rv-intubation-approach",type:"question",module:4,title:"Intubation Approach",body:`**Choose Your Approach:**

**Option 1: Optimized RSI**
• Standard RSI with full optimization
• Ketamine or etomidate
• Vasopressor support
• Rapid sequence

**Option 2: Awake/Spontaneously Breathing**
• Preserves spontaneous breathing
• Less hemodynamic perturbation
• Ketamine sedation + topicalization
• **Strongly consider for severe PAH**

**Decision Factors:**

| Factor | Favors RSI | Favors Awake |
|--------|-----------|---------------|
| Severity | Moderate RV | Severe RV / known PAH |
| Cooperation | Agitated | Can cooperate |
| Airway | Easy | Easy-moderate |
| Expertise | Standard | Awake experience |
| Time | Urgent | Some time available |

Which approach?`,options:[{label:"Optimized RSI",description:"Full pre-optimization then RSI",next:"rv-rsi-drugs"},{label:"Awake intubation",description:"Preserves spontaneous breathing",next:"rv-awake-option"}],citation:[1,2],summary:"Choose optimized RSI (full pre-optimization, fast) vs awake intubation (preserves spontaneous breathing, less hemodynamic perturbation)"},{id:"rv-rsi-drugs",type:"info",module:4,title:"RSI Drug Selection",body:`**Induction Agent Selection:**

| Agent | Dose | Advantages | Disadvantages |
|-------|------|------------|---------------|
| [Ketamine](#/drug/ketamine/rsi induction) | 1-2 mg/kg | Sympathomimetic, bronchodilator | RSI trial: 22% cardiovascular collapse vs 17% etomidate; catecholamine-depleted patients may not respond |
| [Etomidate](#/drug/etomidate/rsi induction) | 0.2-0.3 mg/kg | Hemodynamically stable | Adrenal suppression (likely not significant for single dose) |

**Bottom Line:**
• Both are reasonable
• Neither has mortality benefit over the other
• **Reduce dose in shock states**
• Individual patient factors matter more than drug choice

**Paralytic:**

✅ **Rocuronium 1.2 mg/kg** (label RSI range 0.6-1.2 mg/kg; ≥1.4 mg/kg is off-label, supported only by observational registry data)
• Higher dose ensures rapid, complete paralysis
• Allows optimal intubating conditions

❌ Avoid succinylcholine if potassium is high or a labelled risk is present: skeletal muscle myopathy, malignant hyperthermia susceptibility, or after the acute phase of major burns, multiple trauma, extensive denervation or upper motor neuron injury (severe hyperkalemia, cardiac arrest)

**Key Point:**
Drug choice matters less than optimization. A well-optimized patient tolerates any reasonable induction agent. [7][10]`,citation:[7,10],next:"rv-rsi-technique",summary:"Ketamine or etomidate both reasonable — reduce dose in shock, rocuronium 1.2-1.6mg/kg, optimization matters more than drug choice",skippable:!0},{id:"rv-rsi-technique",type:"info",module:4,title:"RSI Technique",body:`**RSI Sequence for RV Failure:**

**1. Pre-oxygenate with BiPAP** (minimum 3 minutes, FiO₂ 100%)

**2. Confirm optimization:**
• SBP >120, MAP ~80
• Vasopressor infusion running
• Inhaled pulmonary vasodilator at bedside

**3. Vasopressor infusion already running** — push-dose pressors are a rescue only, not a substitute [11]

**4. Induce:**
• Ketamine 1-2 mg/kg (reduced dose 1 mg/kg in shock) OR etomidate 0.2-0.3 mg/kg (reduced dose 0.2 mg/kg in shock)
• Rocuronium 1.2-1.6 mg/kg

**5. Maintain oxygenation:**
• BiPAP provides apneic ventilation as sedation takes effect
• HFNC for apneic oxygenation during laryngoscopy

**6. Intubate rapidly** — minimize apnea time

**7. Connect to ventilator immediately**
• Do NOT aggressively bag
• Hand-bagging increases intrathoracic pressure

**8. Start inhaled pulmonary vasodilator** at maximal dose

**9. Titrate vasopressors** to maintain targets [1][2][7]`,citation:[1,2,7,11],next:"rv-post-intubation",summary:"RSI sequence: BiPAP preox, confirm optimization, vasopressor infusion already running, induce, intubate rapidly, start inhaled vasodilator"},{id:"rv-awake-option",type:"info",module:4,title:"Awake Intubation Option",body:`**Awake/Spontaneously Breathing Intubation:**

**When to Consider:**
• Severe RV dysfunction (RV > LV, TAPSE <10mm)
• Known severe pulmonary hypertension
• Previous peri-intubation arrest or near-arrest
• Cooperative patient with reasonable airway

**Advantages:**
• Preserves spontaneous ventilation
• Maintains negative intrathoracic pressure longer
• Less hemodynamic perturbation
• Gradual transition to PPV

**Technique:**

**1. Sedation:**
• Ketamine 0.5-1 mg/kg (dissociative dose)
• Maintains respiratory drive
• Can repeat 0.25-0.5 mg/kg PRN

**2. Topical anesthesia:**
• Atomized lidocaine to oropharynx/hypopharynx
• Consider nerve blocks (glossopharyngeal, SLN)

**3. Intubation:**
• Video laryngoscopy
• Pass tube while patient still breathing
• Confirm placement

**4. Then sedate fully** if needed

**Have backup plan** — if awake fails, convert to RSI [1][2]`,citation:[1,2],next:"rv-post-intubation",summary:"Awake intubation: ketamine 0.5-1mg/kg dissociative dose + topical lidocaine, preserves spontaneous ventilation and negative intrathoracic pressure"},{id:"rv-post-intubation",type:"info",module:5,title:"Post-Intubation Management",body:`**The Critical 15-30 Minutes**

This is when patients "insidiously slip into an RV death spiral." Monitor intensively.

**Immediate Actions:**

1. **Connect to ventilator immediately**
   - Do NOT bag aggressively
   - Each squeeze increases intrathoracic pressure

2. **Start inhaled pulmonary vasodilator** at maximal dose

3. **Titrate vasopressors** to targets

4. **Set protective ventilation:**

| Parameter | Target | Rationale |
|-----------|--------|----------|
| Vt | 6-8 mL/kg IBW | Avoid overdistension |
| Plateau pressure | <30 cm H₂O | Minimize PVR increase |
| PEEP | Adequate (avoid atelect) | Recruits lung |
| FiO₂ | Generous | Avoid hypoxia (vasoconstrictor) |
| Minute vent | Avoid hypercapnia | CO₂ is pulmonary vasoconstrictor |

**Monitor for:**
• Declining BP (need more vasopressor)
• Rising CVP (worsening RV function)
• Declining SpO₂
• EtCO₂ dropping (falling cardiac output) [1][2][3]`,citation:[1,2,3],next:"rv-ongoing-management",summary:"Critical 15-30min: do NOT bag aggressively, connect to vent immediately, start inhaled vasodilator, Vt 6-8mL/kg, avoid hypoxia and hypercapnia",safetyLevel:"critical"},{id:"rv-ongoing-management",type:"info",module:5,title:"Ongoing Hemodynamic Support",body:`**Hemodynamic Targets:**

| Parameter | Target |
|-----------|--------|
| MAP | >65 mmHg minimum; higher if CVP elevated |
| SBP | >> PASP (maintain RV coronary perfusion) |
| CVP | 8-12 mmHg (moderate filling) |
| Perfusion pressure | MAP > (60 + CVP) |

**Inotropic Support:**

**Dobutamine:**
• Start 2 mcg/kg/min, titrate to 10 mcg/kg/min max
• Easy to titrate
• Watch for hypotension — have vasopressor ready

**Epinephrine:**
• If need inotropy + vasopressor
• Dilates pulmonary vessels (beta effect)

**Milrinone IV:**
• If tolerated (avoid in severe hypotension)
• Inotrope + pulmonary vasodilator

**Volume Management:**
• POCUS reassessment of RV, IVC
• Generally DIURESE in chronic RV failure
• Avoid large volume resuscitation
• Small boluses (250 mL) only if clearly hypovolemic [1][2]`,citation:[1,2],next:"rv-ecmo-consideration",summary:"MAP >65, SBP >> PASP for RV perfusion — dobutamine for inotropy (watch for hypotension), generally DIURESE in chronic RV failure"},{id:"rv-ecmo-consideration",type:"info",module:5,title:"ECMO Consideration",body:`**When to Consider ECMO:**

**Indications for ECMO Evaluation:**
• Cardiac index <2.2 L/min/m²
• PAPI (PA pulsatility index) <1.0
• Cardiac power output <0.6 W
• Refractory shock despite optimization

**VA-ECMO for RV Failure:**
• Provides circulatory support
• Allows RV rest
• Bridge to recovery or definitive therapy

**Early Consultation:**
• If available, involve ECMO team early
• Don't wait until arrest
• Better outcomes with planned cannulation

**PE-Specific:**
• Consider catheter-directed therapy
• Surgical embolectomy
• ECMO as bridge to intervention

**Prognosis:**
Patients who arrest with RV failure have very poor outcomes with conventional CPR due to obstructive physiology. Early escalation to ECMO may be only option. [1][2]`,citation:[1,2],next:void 0,summary:"ECMO evaluation if CI <2.2, PAPI <1.0, refractory shock — better outcomes with planned cannulation, do not wait until arrest"}],c=["Why RV Matters","Clinical Assessment","Pre-Optimization","Intubation","Post-Intubation"],d=[{num:1,text:"Farkas J. Right Ventricular Failure. IBCC/EMCrit. https://emcrit.org/ibcc/rv/. 2025."},{num:2,text:"Morgenstern J. Pulmonary Hypertension and RV Failure. First10EM. https://first10em.com/pulmonaryhtn/. 2023."},{num:3,text:"Resus.com.au. The Right Ventricular Spiral of Death. 2023."},{num:4,text:"POCUS 101. Cardiac Ultrasound Made Easy. https://www.pocus101.com/cardiac-ultrasound-echocardiography-made-easy/. 2024."},{num:5,text:"POCUS 101. The D Sign: Right Heart Strain from Pressure vs Volume Overload. 2024."},{num:6,text:"McConnell MV, et al. Regional right ventricular dysfunction detected by echocardiography in acute pulmonary embolism. Am J Cardiol. 1996;78(4):469-73."},{num:7,text:"Gibbs KW, et al. Noninvasive Ventilation for Preoxygenation during Emergency Intubation (PREOXI). N Engl J Med. 2024;390:2165-2177. https://www.nejm.org/doi/full/10.1056/NEJMoa2313680"},{num:8,text:"Weingart S. Push-Dose Pressors. EMCrit. https://emcrit.org/emcrit/push-dose-pressors/. 2023."},{num:9,text:"Farkas J. Inhaled Pulmonary Vasodilators. IBCC. https://emcrit.org/ibcc/pulmvaso/. 2024."},{num:10,text:"Casey JD, Seitz KP, et al. Ketamine or Etomidate for Tracheal Intubation of Critically Ill Adults (RSI). N Engl J Med. 2025. doi:10.1056/NEJMoa2511420. https://pubmed.ncbi.nlm.nih.gov/41369227/"},{num:11,text:"Lentz S, Grossman A, Koyfman A, Long B. High-risk airway management in the emergency department. Part I: diseases and approaches. J Emerg Med. 2020;59(1):84-95. PMID 32563613. PMC7214321. First 100k of 143k characters read. States that bolus or push-dose vasopressors risk dosing errors and lack a proven benefit over vasopressor infusions."}];export{b as RV_ASSESSMENT_NODES,c as RV_ASSESSMENT_MODULE_LABELS,a as RV_ASSESSMENT_CRITICAL_ACTIONS,d as RV_ASSESSMENT_CITATIONS};
