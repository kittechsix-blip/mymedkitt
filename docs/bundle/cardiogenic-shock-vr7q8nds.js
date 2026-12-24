import"./shared-ejajptqh.js";var a=[{text:"Recognize the SHOCK spiral: hypotension worsens coronary perfusion",nodeId:"cs-start"},{text:"Obtain bedside echo to assess EF, wall motion, and valves",nodeId:"cs-hemodynamics"},{text:"Avoid fluid boluses if POCUS shows B-lines or a plethoric IVC with poor LV function",nodeId:"cs-hemodynamics"},{text:"Start inotropes early: dobutamine for true cardiogenic shock",nodeId:"cs-pressors"},{text:"Add vasopressor (norepinephrine) if MAP <65 despite inotropes",nodeId:"cs-pressor-choice"},{text:"Activate cath lab immediately for STEMI-related shock",nodeId:"cs-cath"},{text:"Consider mechanical circulatory support (IABP, Impella, ECMO) early",nodeId:"cs-mcs"},{text:"ICU admission required for all cardiogenic shock patients",nodeId:"cs-disposition"}],b=[{id:"cs-start",type:"info",module:1,title:"Cardiogenic Shock",body:`[A-Line visual procedure](#/tree/arterial-line)

**Definition:** Inadequate tissue perfusion due to primary cardiac dysfunction.

**The SHOCK Spiral (EMCrit):**
> Hypotension → Coronary hypoperfusion → Worsening ischemia → Further pump failure → More hypotension

**Key Concept:** Every minute in shock = myocardial damage. **Time is myocardium.**

**Mortality:** 40-50% even with modern therapy. Early recognition and aggressive intervention are critical. [1][2]

[Image credits](#/info/cs-image-credits)`,citation:[1,2],calculatorLinks:[{id:"ecmo-scai-stages",label:"SCAI Shock Stage"},{id:"shock-index",label:"Shock Index"}],next:"cs-recognize",summary:"Shock spiral: hypotension worsens coronary perfusion"},{id:"cs-recognize",type:"question",module:1,title:"Clinical Recognition",body:`**Classic Presentation:**
| Finding | Significance |
|---------|-------------|
| SBP <90 or MAP <65 | Despite adequate volume |
| Cold extremities | Peripheral vasoconstriction |
| Mottled skin | Poor perfusion |
| Altered mental status | Cerebral hypoperfusion |
| Oliguria | Renal hypoperfusion |
| Elevated lactate | Tissue hypoxia |

**SCAI Shock Staging:**
• **A** - At risk (e.g., large STEMI, no hypotension)
• **B** - Beginning shock (SBP <90 or requiring support)
• **C** - Classic (hypoperfusion + cold/wet)
• **D** - Deteriorating (escalating support)
• **E** - Extremis (refractory, dying) [1][2][3]`,images:[{src:"images/cardiogenic-shock/cardiogenic-shock-cxr.jpg",alt:"Annotated chest radiograph of heart failure showing cardiomegaly, Kerley B lines, vascular redistribution, and pleural effusion",caption:"Heart failure chest radiograph (intermediate-severity CHF, not frank pulmonary edema): cardiomegaly, Kerley B lines, cephalization of vessels, pleural effusion. Image: Mikael Häggström, CC0, via Wikimedia Commons."}],citation:[1,2,3],options:[{label:"SCAI Stage B-C — Early/classic shock",next:"cs-etiology",urgency:"urgent"},{label:"SCAI Stage D-E — Deteriorating/extremis",next:"cs-crash",urgency:"critical"},{label:"SCAI Stage A — At risk, not yet in shock",next:"cs-at-risk"}],summary:"SBP <90, cold, mottled, oliguria, lactate — SCAI staging"},{id:"cs-crash",type:"info",module:1,title:"SCAI D-E: Crashing Patient",body:`**Immediate Actions (EMCrit "Stabilize First"):**

1. **Push-dose pressors** while setting up infusions:
   • [Epinephrine](#/drug/epinephrine/push-dose) 10-20 mcg IV push (1 mL of 10 mcg/mL)
   • [Phenylephrine](#/drug/phenylephrine/push-dose) 100-200 mcg if pure vasodilation

2. **Airway:** Avoid intubation if possible — sedation + PPV will crash them further
   • If must intubate: ketamine + push-dose epi ready

3. **Call for help:** Cardiology, CT surgery, ECMO team

4. **Consider VA-ECMO** if refractory to pressors

**DO NOT** let them sit in hypotensive shock while figuring out the cause. [1][2]`,citation:[1,2],next:"cs-etiology",summary:"Push-dose epi while setting drips — avoid intubation",safetyLevel:"critical"},{id:"cs-at-risk",type:"info",module:1,title:"SCAI Stage A: At Risk",body:`**Patient at risk but not yet in shock:**

• Large anterior STEMI
• Severe LV dysfunction (EF <30%)
• Recent high-risk PCI
• Acute myocarditis

**Proactive Management:**
• Serial lactates q2-4h
• Continuous BP monitoring (arterial line preferred)
• POCUS to track LV function
• Low threshold for early pressors/inotropes
• **Do NOT wait for frank hypotension** [1][2]`,citation:[1,2],next:"cs-etiology",summary:"SCAI A: large STEMI or EF <30% — anticipate decline",skippable:!0},{id:"cs-etiology",type:"question",module:1,title:"Identify the Etiology",body:`**The cause matters — treatment differs:**

| Etiology | Key Features |
|----------|-------------|
| **AMI (most common)** | Chest pain, ECG changes, troponin |
| **Acute decompensated HF** | Chronic HF, volume overload, warm shock initially |
| **Myocarditis** | Younger, viral prodrome, diffuse ST changes |
| **Takotsubo** | Emotional stress, apical ballooning |
| **Valvular emergency** | New murmur, acute MR/AR |
| **Arrhythmia** | Tachy/brady as primary driver |
| **RV failure** | Inferior MI, PE, RV infarct |
| **Post-cardiotomy** | Recent cardiac surgery |

**POCUS is essential** — do it NOW. [1][2][3]`,citation:[1,2,3],options:[{label:"AMI / ACS — likely ischemic",next:"cs-ami",urgency:"critical"},{label:"Acute decompensated heart failure",next:"cs-adhf",urgency:"urgent"},{label:"RV failure (inferior MI, PE, RV infarct)",next:"cs-rv-failure",urgency:"urgent"},{label:"Other / mixed / uncertain",next:"cs-hemodynamics"}],summary:"AMI=cath, ADHF=diuresis, RV=cautious fluids"},{id:"cs-ami",type:"info",module:1,title:"AMI-Related Cardiogenic Shock",body:`**STEMI + Shock = Emergent cath lab**

**Critical Path:**
1. Stabilize hemodynamics (pressors/inotropes)
2. Activate cath lab immediately
3. **PCI is definitive therapy** — every minute of delay = worse outcomes
4. Consider MCS (Impella/IABP) before or during PCI

**Culprit-only PCI** is standard (no multi-vessel in acute setting unless cardiogenic shock precludes identifying culprit)

**Avoid if possible:**
• Thrombolytics (inferior to PCI, contraindicated if MCS planned)
• Excess fluids (they are NOT dry)
• Delaying cath for additional workup [1][2][4]`,citation:[1,2,4],next:"cs-hemodynamics",summary:"STEMI+shock = emergent cath — PCI definitive",safetyLevel:"critical"},{id:"cs-adhf",type:"info",module:1,title:"Acute Decompensated HF with Shock",body:`**Different phenotype than AMI-shock:**

**Warm Shock (early ADHF):**
• May be vasodilated initially
• Treat with diuresis + inotropes
• Avoid vasopressors unless truly hypotensive

**Cold Shock (late/severe):**
• True cardiogenic shock
• Needs inotropes ± vasopressors
• May need MCS as bridge

**Key:** Identify precipitant:
• Medication non-compliance
• Dietary indiscretion
• New arrhythmia (A-fib with RVR common)
• Ischemia
• Infection [1][2]`,citation:[1,2],next:"cs-hemodynamics",summary:"Warm=vasodilated, cold=inotropes — find precipitant"},{id:"cs-rv-failure",type:"info",module:1,title:"RV Failure",body:`**RV failure is a DIFFERENT animal:**

**DO NOT** give aggressive fluids — the RV is preload-dependent but can't handle excess volume.

**Management:**
• **Small fluid boluses** only if clearly hypovolemic (250 mL, reassess)
• [Norepinephrine](#/drug/norepinephrine/vasodilatory shock) to maintain coronary perfusion
• **Inotropes:** Dobutamine or milrinone (careful with milrinone — vasodilation)
• **Reduce RV afterload:** Treat PE if present, optimize ventilation
• **Avoid intubation** if possible — PPV worsens RV failure

**PAPI (PA Pulsatility Index)** <1.0 = severe RV failure

If RV MI: **DO NOT give nitrates** [1][2][5]`,citation:[1,2,5],next:"cs-hemodynamics",summary:"NO aggressive fluids RV — norepinephrine, no nitrates RV MI",safetyLevel:"critical"},{id:"cs-hemodynamics",type:"info",module:2,title:"Hemodynamic Assessment",body:`**EMCrit Approach — Phenotype Your Patient:**

**Use POCUS to determine:**
• LV function (EPSS, visual EF)
• RV size and function
• IVC (preload status)
• Pericardial effusion
• B-lines (pulmonary edema)

**Cardiac Power Output (CPO):**
> CPO = (MAP × CO) / 451

**CPO <0.6 W = severe cardiogenic shock**

**Invasive Monitoring (PA catheter):**
• Consider in refractory shock
• Helps guide therapy when clinical assessment unclear
• CI <2.2, PCWP >18 = classic cardiogenic shock [1][2][3]`,citation:[1,2,3],next:"cs-wet-dry",summary:"POCUS: LV, RV, IVC, B-lines — CPO <0.6W = severe"},{id:"cs-wet-dry",type:"question",module:2,title:"Wet/Dry, Warm/Cold Assessment",body:`**Forrester Classification:**

| | **Dry (PCWP <18)** | **Wet (PCWP >18)** |
|---|---|---|
| **Warm (CI >2.2)** | Normal | Pulmonary edema — diurese |
| **Cold (CI <2.2)** | Hypovolemic — cautious fluids | **Cardiogenic shock** — inotropes |

**Most cardiogenic shock = Cold and Wet**

**Bedside Assessment:**
• Cold = cool extremities, delayed cap refill, mottling
• Wet = JVD, rales, edema, B-lines on US
• Warm = normal extremity temp, adequate perfusion
• Dry = flat IVC, no edema [1][2]`,citation:[1,2],options:[{label:"Cold and Wet — classic cardiogenic shock",next:"cs-initial-rx",urgency:"critical"},{label:"Cold and Dry — may need cautious fluids",next:"cs-cold-dry",urgency:"urgent"},{label:"Warm and Wet — decompensated HF, not shock",next:"cs-warm-wet"}],summary:"Cold+Wet = inotropes — Cold+Dry may need fluids"},{id:"cs-cold-dry",type:"info",module:2,title:"Cold and Dry",body:`**Uncommon in true cardiogenic shock — consider:**

• RV infarct (preload-dependent)
• Hypovolemia + poor cardiac function
• Post-diuresis overshoot

**Management:**
• Small fluid challenge (250 mL NS, reassess)
• If no improvement with fluids → inotropes
• **Do NOT over-resuscitate** — the heart can't handle it [1][2]`,citation:[1,2],next:"cs-initial-rx",summary:"Consider RV infarct — 250mL challenge then reassess"},{id:"cs-warm-wet",type:"info",module:2,title:"Warm and Wet",body:`**This is decompensated HF, not yet cardiogenic shock:**

**Treatment:**
• Aggressive diuresis (IV furosemide)
• Vasodilators if BP tolerates (nitroprusside, nitroglycerin)
• Treat precipitant (A-fib, ischemia, etc.)

**Monitor closely** — can progress to cold and wet (true shock).

If SBP <90 or declining perfusion → transition to cardiogenic shock pathway. [1][2]`,citation:[1,2],next:"cs-initial-rx",summary:"Decompensated HF — diurese, vasodilators if BP OK"},{id:"cs-initial-rx",type:"info",module:3,title:"Initial Stabilization",body:`**EMCrit "Big Picture":**
> Stabilize first, diagnose second, but don't forget the diagnosis.

**Immediate Actions:**
1. **Arterial line** — cuff pressures are unreliable in shock
2. **Central line** — for pressors/inotropes
3. **Foley** — monitor UOP as perfusion marker
4. **Labs:** Lactate, troponin, BNP, CBC, BMP, LFTs, coags
5. **ECG + POCUS** — immediately

**Oxygenation:**
• High-flow nasal cannula preferred over intubation
• If must intubate: ketamine, avoid propofol, have pressors ready
• PPV can worsen hemodynamics [1][2]`,citation:[1,2],next:"cs-pressors",summary:"Art line, central, Foley, ECG + POCUS immediately"},{id:"cs-pressors",type:"info",module:4,title:"Vasopressors and Inotropes",body:`**EMCrit Pressor Selection:**

**First-Line: Norepinephrine**
• Vasopressor + mild inotrope
• Maintains coronary perfusion pressure
• Start 5-10 mcg/min, titrate to MAP >65

**Add Inotrope if CI remains low:**
• **Dobutamine:** 2.5-20 mcg/kg/min (may drop BP — watch for hypotension)
• **Milrinone:** 0.125-0.5 mcg/kg/min (ACC 2025; label range 0.375-0.75). Renally cleared, so reduce the rate in renal impairment (label: 0.43 at CrCl 50, 0.33 at CrCl 30, 0.23 at CrCl 10 mL/min/1.73 m2). Potent vasodilator: only if adequate BP
• **Epinephrine:** Not an equal alternative to norepinephrine. In post-MI shock, OptimaCC (n=57) stopped early: refractory shock in 37% on epinephrine vs 7% on norepinephrine, with more tachycardia and lactic acidosis. If used, 0.01-0.5 mcg/kg/min (ACC 2025) at the lowest effective dose

**Avoid pure vasoconstrictors** (phenylephrine, vasopressin) as monotherapy — increase afterload without helping contractility. [1][2][6]`,citation:[1,2,6],treatment:{firstLine:{drug:"Norepinephrine",dose:"5-30 mcg/min",route:"IV infusion",frequency:"Continuous",duration:"Until stabilized",notes:"First-line vasopressor in cardiogenic shock"},alternative:{drug:"Dobutamine",dose:"2.5-20 mcg/kg/min",route:"IV infusion",frequency:"Continuous",duration:"Until stabilized",notes:"Add for inotropy if CI low despite norepinephrine"},monitoring:"Arterial line, cardiac output monitoring, lactate clearance"},next:"cs-pressor-choice",summary:"Norepi first — dobutamine if CI low, avoid pure vasoconstrictors"},{id:"cs-pressor-choice",type:"question",module:4,title:"Pressor Selection by Phenotype",body:`**Match the drug to the problem:**

| Phenotype | Recommendation |
|-----------|---------------|
| Hypotension + low CO | Norepinephrine + dobutamine or epinephrine |
| Low CO, adequate BP | Dobutamine or milrinone |
| Severe hypotension | Norepinephrine first, then add inotrope |
| RV failure | Norepinephrine ± dobutamine (avoid milrinone) |
| Post-cardiotomy | Epinephrine or milrinone |

**Warning Signs of Failure:**
• Escalating pressor requirements
• Worsening lactate despite pressors
• Multi-organ dysfunction
→ Consider MCS [1][2]`,citation:[1,2],options:[{label:"Responding to pressors/inotropes",next:"cs-optimization"},{label:"Refractory to pharmacologic support",next:"cs-mcs",urgency:"critical"}],summary:"Match drug to phenotype — escalating = consider MCS"},{id:"cs-optimization",type:"info",module:4,title:"Optimization on Medical Therapy",body:`**Once stabilized, optimize:**

**Preload:**
• Avoid excess fluids in LV failure
• Consider gentle diuresis if wet
• Small boluses only if clearly dry

**Afterload:**
• Avoid excessive vasoconstriction
• IABP reduces afterload (if placed)

**Rate/Rhythm:**
• Treat arrhythmias aggressively
• A-fib with RVR → rate control
• Bradycardia → pacing

**Metabolic:**
• Correct acidosis (improves catecholamine responsiveness)
• Correct electrolytes (K+, Mg2+, Ca2+)
• Treat anemia (Hgb <7-8 impairs O2 delivery) [1][2]`,citation:[1,2],next:"cs-mcs-decision",summary:"Optimize preload, afterload, rhythm, acidosis, lytes"},{id:"cs-mcs-decision",type:"question",module:5,title:"Mechanical Support Decision",body:`**When to consider MCS (EMCrit):**

**Early MCS indicators:**
• Escalating pressor requirements
• Lactate not clearing
• SCAI Stage C-D despite medical therapy
• CPO <0.6 W
• Need for PCI but too unstable

**"Doors to Drugs to Devices"** — don't wait for multi-organ failure to consider MCS.

**MCS Options:**
• IABP (intra-aortic balloon pump)
• Impella (percutaneous LVAD)
• VA-ECMO (venoarterial ECMO)
• TandemHeart
• Surgical VAD [1][2][7]`,citation:[1,2,7],options:[{label:"Stable on medical therapy — continue monitoring",next:"cs-disposition"},{label:"Consider MCS — not responding adequately",next:"cs-mcs",urgency:"urgent"}],summary:"MCS early: escalating pressors, lactate, CPO <0.6W"},{id:"cs-mcs",type:"info",module:5,title:"Mechanical Circulatory Support",body:`**MCS Device Selection:**

| Device | Hemodynamic Support | Best For |
|--------|--------------------|---------|
| **IABP** | 0.5-1 L/min | Not for routine use in AMI shock (no survival benefit; ACC/AHA 2025 Class 3: No Benefit). Reasonable as a bridge to surgery for mechanical complications of AMI |
| **Impella CP** | 3-4 L/min | LV unloading, PCI support |
| **Impella 5.0/5.5** | 5+ L/min | Severe LV failure |
| **VA-ECMO** | Full support | Biventricular failure, arrest |
| **TandemHeart** | 4-5 L/min | Alternative to Impella |

**IABP (still has a role):**
• Reduces afterload, increases diastolic coronary flow
• Less hemodynamic support than Impella
• IABP-SHOCK II was negative, but still used as adjunct

**Impella:**
• Direct LV unloading
• Better hemodynamic support than IABP
• Requires femoral artery access [1][2][7]`,citation:[1,2,7],calculatorLinks:[{id:"ecmo-vv-va-selector",label:"VV vs VA ECMO"},{id:"ecmo-ecpr-criteria",label:"ECPR Criteria (arrest)"}],next:"cs-ecmo",summary:"IABP 0.5L, Impella 3-4L, ECMO full — match need"},{id:"cs-ecmo",type:"info",module:5,title:"VA-ECMO Considerations",body:`**VA-ECMO = Full cardiopulmonary support**

**Indications:**
• Refractory cardiogenic shock despite medical + MCS
• Biventricular failure
• Cardiac arrest with suspected reversible cause
• Bridge to transplant/LVAD/recovery

**Contraindications:**
• Irreversible neurologic injury
• Unwitnessed arrest with prolonged downtime
• Terminal illness
• Severe aortic regurgitation (relative)

**Complications:**
• Limb ischemia (monitor distal perfusion)
• LV distension (may need Impella for venting)
• Bleeding, thrombosis
• North-South syndrome (differential hypoxia)

**ECMO is a bridge, not a destination.** [1][2][7]`,citation:[1,2,7],next:"cs-disposition",summary:"VA-ECMO biventricular/refractory — bridge not destination"},{id:"cs-disposition",type:"question",module:6,title:"Disposition",body:`**All cardiogenic shock patients need ICU admission.**

**Disposition Considerations:**
• **CCU/CICU** — standard for cardiogenic shock
• **Cath lab** — if AMI requiring emergent PCI
• **Transfer** — if need MCS not available at your facility

**Transfer Criteria:**
• Need for MCS not available locally
• Need for cardiac surgery
• ECMO candidacy
• Transplant evaluation

**Communicate early** with accepting facility — don't wait until patient is crashing. [1][2]`,citation:[1,2],options:[{label:"Admit to CCU/CICU at current facility",next:"cs-admit"},{label:"Transfer to higher level of care",next:"cs-transfer",urgency:"urgent"},{label:"Emergent cath lab",next:"cs-cath",urgency:"critical"}],summary:"All cardiogenic shock = ICU — transfer if no MCS"},{id:"cs-admit",type:"result",module:6,title:"Admit to CCU/CICU",body:`**ICU Admission Orders:**

• Continuous arterial BP monitoring
• Central venous access for pressors
• Telemetry monitoring
• Foley catheter with hourly I/O
• Serial lactates (q4-6h until clearing)
• Serial troponins
• POCUS reassessment PRN
• Cardiology consultation

**Goals:**
• MAP >65 mmHg
• Lactate clearance
• UOP >0.5 mL/kg/hr
• Improving mental status
• Weaning pressors [1][2]`,recommendation:"Admit to CCU/CICU for continued resuscitation and monitoring. Cardiology consultation required.",confidence:"recommended",citation:[1,2],summary:"CCU art line, central, lactates — MAP >65, clearance"},{id:"cs-transfer",type:"result",module:6,title:"Transfer to Higher Level of Care",body:`**Transfer Checklist:**

• **Stabilize before transport** (pressors running, airway secure)
• **Communicate directly** with accepting physician
• **Send all data:** ECG, labs, imaging, echo
• **Arrange appropriate transport** (critical care transport if on pressors)

**Don't delay transfer** for additional workup that won't change management.

**Information for receiving facility:**
• Current pressor doses
• Hemodynamic status
• Suspected etiology
• Response to therapy
• Code status [1][2]`,recommendation:"Transfer to facility with MCS/ECMO capability. Stabilize hemodynamics before transport.",confidence:"recommended",citation:[1,2],summary:"Stabilize, send data — do not delay for workup"},{id:"cs-cath",type:"result",module:6,title:"Emergent Cardiac Catheterization",body:`**AMI + Cardiogenic Shock = Emergent PCI**

**Before cath lab:**
• Load aspirin 325 mg (if not contraindicated)
• P2Y12 inhibitor per institutional protocol
• Heparin per cath lab protocol
• Continue pressors/inotropes
• Consider MCS placement in cath lab

**In cath lab:**
• PCI to culprit lesion
• Consider Impella placement if hemodynamically unstable
• Avoid contrast nephropathy precautions (don't delay for this)

**Door-to-balloon time matters** even more in cardiogenic shock. [1][2][4]`,recommendation:"Emergent cardiac catheterization for revascularization. Continue hemodynamic support throughout.",confidence:"definitive",citation:[1,2,4],summary:"AMI+shock = emergent PCI — ASA, heparin, pressors"}],c=["Recognition","Hemodynamic Assessment","Initial Stabilization","Pharmacologic Support","Mechanical Support","Disposition"],d=[{num:1,text:"EMCrit IBCC - Cardiogenic Shock. Farkas J. https://emcrit.org/ibcc/cardiogenic-shock/"},{num:2,text:"CV EMCrit Archives - Hemodynamic Management. https://emcrit.org/category/cardiovascular/"},{num:3,text:"SCAI SHOCK Stage Classification Expert Consensus Update. Naidu SS et al. J Am Coll Cardiol. 2022;79(9):933-946. (Updates original: Baran DA et al. Catheter Cardiovasc Interv. 2019;94(1):29-37.)"},{num:4,text:"Hochman JS et al. Early revascularization in acute myocardial infarction complicated by cardiogenic shock. SHOCK Trial. N Engl J Med. 1999;341(9):625-634."},{num:5,text:"Chioncel O, Parissis J, Mebazaa A, et al. Epidemiology, pathophysiology and contemporary management of cardiogenic shock - a position statement from the Heart Failure Association of the European Society of Cardiology. Eur J Heart Fail. 2020;22(8):1315-1341."},{num:6,text:"UpToDate - Inotropic agents in heart failure with reduced ejection fraction. 2024."},{num:7,text:"Basir MB et al. Improved outcomes with early initiation of mechanical circulatory support. J Am Coll Cardiol. 2021;77(9):1125-1136."}];export{b as CARDIOGENIC_SHOCK_NODES,c as CARDIOGENIC_SHOCK_MODULE_LABELS,a as CARDIOGENIC_SHOCK_CRITICAL_ACTIONS,d as CARDIOGENIC_SHOCK_CITATIONS};
