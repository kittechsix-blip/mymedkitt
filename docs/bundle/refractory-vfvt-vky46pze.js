import"./shared-qab3xfew.js";var a=[{text:"After 3 failed shocks. Second defibrillator ready: double sequential now. If not, change pad position to AP.",nodeId:"rvf-dsd-decision"},{text:"Amiodarone 300 mg IV or lidocaine 1-1.5 mg/kg",nodeId:"rvf-antiarrhythmic-dose"},{text:"Esmolol 500 mcg/kg if refractory after standard therapy",nodeId:"rvf-esmolol-dose"},{text:"Activate ECPR if criteria met (<60 min to flow)",nodeId:"rvf-ecpr-activate"},{text:"Treat reversible causes: hyperK, toxins, PE",nodeId:"rvf-hs-ts"},{text:"Epinephrine 1 mg IV/IO every 3-5 minutes",nodeId:"rvf-epi-timing"}],b=[{id:"rvf-start",type:"info",module:1,title:"Refractory VF/VT",body:`**Definition:** VF or pulseless VT persisting after:
• 3+ defibrillation attempts with 2-minute CPR cycles
• Standard ACLS interventions (epi, antiarrhythmic)

**2025 AHA terminology:** "Persisting VF/pVT" (preferred when mechanism unclear) [1][2]

**Subtypes:**
| Type | Definition |
|------|------------|
| True shock-refractory | VF never terminates |
| Recurrent VF | VF terminates but refibrillates <5 sec |
| Electrical storm | 3+ sustained VT/VF in 24h |

**Incidence:** 10-25% of OHCA; survival only 2-12% with standard care [1]

→ [Post-ROSC Management](#/node/rvf-post-rosc) once circulation returns`,images:[{src:"images/refractory-vfvt/vf-ecg-tracing.png",alt:"ECG tracing showing ventricular fibrillation",caption:"Ventricular fibrillation: chaotic, disorganized waveform with no discernible QRS complexes. Refractory VF persists after 3+ defibrillation attempts — requires escalation beyond standard ACLS. CC BY-SA 3.0 Wikimedia Commons."}],citation:[1,2],calculatorLinks:[{id:"ecpr-criteria",label:"ECPR Criteria Checklist"},{id:"vf-dsd",label:"DSD Setup Guide",kind:"info"},{id:"esmolol-calc",label:"Esmolol Calculator"}],next:"rvf-optimize",summary:"VF/pVT persisting after 3+ shocks and ACLS — 10-25% of OHCA, only 2-12% survival with standard care",skippable:!0},{id:"rvf-optimize",type:"info",module:2,title:"Optimize Basics (Before Escalation)",body:`**Pad Placement Check:**
• Standard: Anterolateral (AL) — right infraclavicular + left lateral chest
• Vector change: Anterior-Posterior (AP) — left parasternal + left infrascapular
• **After 3 failed shocks.** Second defibrillator ready: double sequential now. If not, change pad position to AP. [1][3]

**CPR Quality:**
• Rate: 100-120/min
• Depth: ≥2 inches (5 cm)
• Full chest recoil
• Minimize interruptions (<10 sec for shocks)
• Consider mechanical CPR (LUCAS, AutoPulse) for prolonged resuscitation [2]`,citation:[1,2,3],next:"rvf-epi-timing",summary:"After 3 failed shocks. Second defibrillator ready: double sequential now. If not, change pad position to AP. CPR 100-120/min, full recoil"},{id:"rvf-epi-timing",type:"info",module:2,title:"Epinephrine Timing (2025 AHA)",body:`| Rhythm | When to Give |
|--------|-------------|
| VF/pVT | After 2nd shock (not immediately) |
| Asystole/PEA | ASAP |
| Maintenance | 1 mg IV/IO every 3-5 min |

**KEY:** Do NOT use high-dose epinephrine routinely (Class 3: No Benefit) [2]

**Standard dosing:**
• [Epinephrine](#/drug/epinephrine/acls) 1 mg IV/IO push every 3-5 minutes
• Continue throughout resuscitation`,citation:[2],next:"rvf-hs-ts",treatment:{firstLine:{drug:"Epinephrine",dose:"1 mg IV/IO push",route:"IV/IO",frequency:"Every 3-5 minutes",duration:"Throughout resuscitation",notes:"In VF/pVT, give after 2nd shock. High-dose NOT recommended."},monitoring:"Continuous rhythm, ETCO2, pulse checks"},summary:"Epi 1mg IV/IO q3-5min — give after 2nd shock in VF/pVT, ASAP in asystole/PEA, no high-dose"},{id:"rvf-hs-ts",type:"question",module:2,title:"Reversible Causes — H's and T's",body:`**Search for and treat reversible causes:**

**The H's:**
• Hypoxia
• Hypovolemia
• Hydrogen ion (acidosis)
• Hypo/Hyperkalemia
• Hypothermia
• Hypoglycemia

**The T's:**
• Tension pneumothorax
• Tamponade (cardiac)
• Toxins
• Thrombosis — Coronary (MI)
• Thrombosis — Pulmonary (PE)

Any reversible cause identified?`,citation:[2],options:[{label:"Hyperkalemia suspected",next:"rvf-hyperK",urgency:"critical"},{label:"Toxin/overdose suspected",next:"rvf-toxin",urgency:"critical"},{label:"PE suspected",next:"rvf-pe",urgency:"critical"},{label:"No clear reversible cause — escalate",next:"rvf-dsd-decision"}],summary:"Systematically search Hs and Ts — hyperK, toxins, PE are treatable causes of refractory VF"},{id:"rvf-hyperK",type:"info",module:2,title:"Hyperkalemia Treatment Stack",body:`**During cardiac arrest:**

1. **[Calcium chloride](#/drug/calcium-chloride/hyperK)** 1g IV (or Calcium gluconate 3g IV) — membrane stabilization
2. **[Regular insulin](#/drug/regular-insulin/hyperK)** + **D50** 50 mL (25 g dextrose) IV unless glucose >250 mg/dL — intracellular shift
  - **5 units** (or 0.1 units/kg, max 10) — eGFR <60, dialysis-dependent, pre-treatment glucose <150 mg/dL, weight <60 kg, or no diabetes
  - **10 units** — normal renal function AND adequate glucose
  - Check glucose at 30, 60, 120 and 240 min after the dose
3. **[Albuterol](#/drug/albuterol-neb/hyperK)** 10-20 mg nebulized — intracellular shift
4. **[Sodium bicarbonate](#/drug/sodium-bicarbonate/hyperK)** 50-100 mEq IV if acidotic
5. **Dialysis** if refractory

**Continue ACLS** while treating hyperkalemia [2]`,citation:[2],next:"rvf-dsd-decision",treatment:{firstLine:{drug:"Calcium chloride",dose:"1g (10 mL of 10%) IV",route:"IV push",frequency:"Once",duration:"Single dose",notes:"Membrane stabilization. Alternative: Calcium gluconate 3g IV."},alternative:{drug:"Insulin + D50",dose:"Regular insulin 5 units (10 units if normal renal function) + D50 50 mL (25 g dextrose)",route:"IV",frequency:"Once",duration:"Single dose",notes:"Intracellular K shift. Add albuterol 10-20 mg neb."},monitoring:"Continue ACLS, check K when ROSC. Check glucose at 30, 60, 120 and 240 min after insulin."},summary:"Calcium chloride 1g IV for membrane stabilization, then insulin/D50 and albuterol for K shift",safetyLevel:"critical"},{id:"rvf-toxin",type:"info",module:2,title:"Toxin-Induced VF/VT",body:`**Key antidotes during arrest:**

| Toxin | Treatment |
|-------|----------|
| TCA | [NaHCO₃](#/drug/sodium-bicarbonate/tca) 1-2 mEq/kg IV, target pH 7.5 |
| Beta-blocker | [Glucagon](#/drug/glucagon/bb) 5-10 mg IV, high-dose insulin |
| CCB | [Calcium chloride](#/drug/calcium-chloride/ccb) 1-3g IV, high-dose insulin |
| Digoxin | [DigiFab](#/drug/digifab/dig) |
| Local anesthetic (LAST) | [Intralipid](#/drug/lipid-emulsion/last) 20% 1.5 mL/kg bolus |
| Cocaine | Benzodiazepines, avoid beta-blockers |

**Continue ACLS** while administering antidotes [2]`,citation:[2],next:"rvf-dsd-decision",summary:"Match antidote to toxin — NaHCO3 for TCA, glucagon for BB, calcium for CCB, Intralipid for LAST",safetyLevel:"critical"},{id:"rvf-pe",type:"info",module:2,title:"PE-Induced Cardiac Arrest",body:`**Massive PE with arrest:**

• **[tPA](#/drug/alteplase/pe)** 50 mg IV bolus (half the systemic lysis dose)
• Continue CPR for 60-90 minutes after thrombolytic
• Consider ECPR if available

**Relative contraindications may be overridden** in arrest setting — PE is a reversible cause [2]

**Alternative:** Mechanical thrombectomy if ECMO available`,citation:[2],next:"rvf-dsd-decision",treatment:{firstLine:{drug:"Alteplase (tPA)",dose:"50 mg IV bolus",route:"IV push",frequency:"Once",duration:"Single dose",notes:"Continue CPR 60-90 min post-lytic. Half the standard systemic dose."},monitoring:"Continue ACLS, watch for ROSC"},summary:"tPA 50mg IV bolus for PE arrest — continue CPR 60-90min post-lytic, consider ECPR",safetyLevel:"critical"},{id:"rvf-dsd-decision",type:"question",module:3,title:"After 3 Failed Shocks: DSD or Pad Change",body:`**After 3 failed shocks.** Second defibrillator ready: double sequential now. If not, change pad position to AP.

**DOSE-VF Trial:** DSD showed 30.4% survival to discharge (vs 13.3% standard) [3]

**2025 AHA: Class 2b.** The usefulness of DSD and of vector change after ≥3 consecutive shocks has not been established. Consider them; do not delay CPR, standard shocks or drugs [2]

**Setup requires:**
• Two defibrillators
• Four defibrillation pads
• Two operators (for near-simultaneous shock)`,citation:[3],options:[{label:"Second defibrillator ready: double sequential now",next:"rvf-dsd-setup",urgency:"critical"},{label:"No second defibrillator: change pads to AP",next:"rvf-vector-change"}],summary:"Second defibrillator ready: double sequential now. If not, change pad position to AP. AHA 2025 (Class 2b): usefulness of both not established; do not delay CPR, standard shocks or drugs"},{id:"rvf-dsd-setup",type:"info",module:3,title:"DSD Setup & Technique",body:`**Pad Placement:**
\`\`\`
Defib 1: Right infraclavicular + Left lateral (standard AL)
Defib 2: Left parasternal + Left posterior (AP)
\`\`\`

**Technique:**
1. Charge both defibrillators
2. Shocks delivered <1 second apart (near-simultaneous)
3. One operator per defibrillator
4. Verbal countdown coordination

**Energy:** Use maximum energy on both devices [3]`,citation:[3],next:"rvf-amio-lido",summary:"Defib 1 in AL position, Defib 2 in AP — max energy, shocks <1 second apart with countdown"},{id:"rvf-vector-change",type:"question",module:3,title:"Vector Change Defibrillation",body:`**After 3 failed standard shocks → change vector:**

Move pads to **AP position:**
• Anterior: left parasternal
• Posterior: left infrascapular

**DOSE-VF Trial evidence:**
• Vector change alone: 21.7% survival (vs 13.3% standard) [3]`,citation:[3],options:[{label:"Continue to antiarrhythmic",next:"rvf-amio-lido"},{label:"Second defibrillator now ready: double sequential",next:"rvf-dsd-setup",urgency:"critical"}],summary:"No second defibrillator ready: change pad position to AP — DOSE-VF showed 21.7% vs 13.3% survival"},{id:"rvf-amio-lido",type:"question",module:4,title:"Antiarrhythmic Selection",body:`**First-line antiarrhythmics (either is acceptable per AHA):**

**[Amiodarone](#/drug/amiodarone/acls):**
• First bolus: 300 mg IV/IO
• Second bolus: 150 mg IV/IO

**[Lidocaine](#/drug/lidocaine/acls):**
• First bolus: 1-1.5 mg/kg IV/IO
• Second bolus: 0.5-0.75 mg/kg

**2025 AHA:** Either drug may be considered (Class 2b); data are insufficient to distinguish lidocaine from amiodarone [2]

Which antiarrhythmic has been given?`,citation:[2],options:[{label:"Amiodarone 300 mg given",next:"rvf-esmolol-consider"},{label:"Lidocaine given",next:"rvf-esmolol-consider"},{label:"Neither — give antiarrhythmic now",next:"rvf-antiarrhythmic-dose"}],summary:"Choose amiodarone 300mg or lidocaine 1-1.5mg/kg — both acceptable per AHA, lidocaine may have higher prehospital ROSC"},{id:"rvf-antiarrhythmic-dose",type:"info",module:4,title:"Antiarrhythmic Dosing",body:`**[Amiodarone](#/drug/amiodarone/acls):**
| Dose | Amount |
|------|--------|
| First bolus | 300 mg IV/IO |
| Second bolus | 150 mg IV/IO |
| Post-ROSC infusion | 1 mg/min x 6h, then 0.5 mg/min |
| Max 24h | ~2.2 g |

**[Lidocaine](#/drug/lidocaine/acls):**
| Dose | Amount |
|------|--------|
| First bolus | 1-1.5 mg/kg IV/IO |
| Second bolus | 0.5-0.75 mg/kg |
| Infusion | 1-4 mg/min |
| Max | 3 mg/kg total |`,citation:[2],next:"rvf-other-agents",treatment:{firstLine:{drug:"Amiodarone",dose:"300 mg IV/IO bolus",route:"IV/IO",frequency:"May repeat 150 mg",duration:"Post-ROSC: 1 mg/min x 6h",notes:"Max ~2.2g in 24h"},alternative:{drug:"Lidocaine",dose:"1-1.5 mg/kg IV/IO",route:"IV/IO",frequency:"May repeat 0.5-0.75 mg/kg",duration:"Infusion: 1-4 mg/min",notes:"Max 3 mg/kg total"},monitoring:"Continuous rhythm monitoring"},summary:"Amiodarone 300mg then 150mg, or lidocaine 1-1.5mg/kg then 0.5-0.75mg/kg — post-ROSC infusion details"},{id:"rvf-esmolol-consider",type:"question",module:4,title:"Esmolol — Sympatholytic Strategy",body:`**Consider esmolol if:**
• Still in VF after 3 shocks + 3 mg epi + 300 mg amiodarone [4]

**Rationale:** Excessive catecholamines impair defibrillation; esmolol increases fibrillation threshold.

**DOSING:**
| Parameter | Dose |
|-----------|------|
| Bolus | 500 mcg/kg IV (or fixed 40 mg) |
| Infusion | 50-100 mcg/kg/min |

Has standard therapy failed?`,citation:[4],options:[{label:"Yes — give esmolol",next:"rvf-esmolol-dose",urgency:"critical"},{label:"Continue standard ACLS",next:"rvf-ecpr-assess"}],summary:"Consider esmolol 500mcg/kg bolus if still VF after 3 shocks + epi + amiodarone — counters catecholamine excess"},{id:"rvf-esmolol-dose",type:"info",module:4,title:"Esmolol Protocol",body:`**[Esmolol](#/drug/esmolol/vfvt) dosing:**

**Bolus:** 500 mcg/kg IV (~40 mg for 80 kg patient)
**Infusion:** Start 50 mcg/kg/min, titrate to 100 mcg/kg/min

**Practical tips:**
• Can give as fixed 40 mg bolus if weight unknown
• Very short half-life (~9 min) — effect wears off quickly if ROSC
• Continue CPR during administration

**Evidence:** Very limited. Two small retrospective studies (22 esmolol patients in total) reported more sustained ROSC but no significant survival benefit. 2025 AHA: β-blockers for VF/pVT unresponsive to defibrillation are of uncertain benefit (Class 2b) [2]`,citation:[4],next:"rvf-ecpr-assess",treatment:{firstLine:{drug:"Esmolol",dose:"500 mcg/kg IV bolus (or fixed 40 mg)",route:"IV",frequency:"Once, then infusion",duration:"Infusion 50-100 mcg/kg/min",notes:"Short half-life ~9 min. Consider after 3 shocks + epi + amio."},monitoring:"Continuous rhythm monitoring"},summary:"Esmolol 500mcg/kg bolus (~40mg fixed), infuse 50-100mcg/kg/min — short t1/2 ~9min, continue CPR",safetyLevel:"warning"},{id:"rvf-other-agents",type:"info",module:4,title:"Other Pharmacologic Options",body:`**Magnesium Sulfate:**
• **Torsades de Pointes:** [Magnesium](#/drug/magnesium-sulfate/torsades) 2g IV over 2 min, repeat 2g at 5-15 min if it persists, then a continuous infusion
• **Routine refractory VF:** NOT recommended [2]

**Sodium Bicarbonate:**
• Severe acidosis (pH <7.2): 1 mEq/kg IV
• Hyperkalemia: 50-100 mEq IV
• TCA overdose: 1-2 mEq/kg IV
• **Routine use:** NOT recommended [2]

**Procainamide:**
• 20 mg/min up to 17 mg/kg
• Used for stable VT, uncertain in arrest`,citation:[2],next:"rvf-esmolol-consider",summary:"MgSO4 only for torsades, NaHCO3 only for acidosis/hyperK/TCA — neither for routine refractory VF"},{id:"rvf-ecpr-assess",type:"question",module:5,title:"ECPR Assessment",body:`**ELSO Criteria for ECPR:**

✓ Witnessed arrest
✓ Initial shockable rhythm
✓ Bystander CPR initiated
✓ Age <70 years
✓ Presumed reversible cause (MI, PE, hypothermia, toxin)
✓ Refractory to standard ACLS 10-20 min

**Time targets:**
• Decision to cannulate: by 10-15 min of refractory arrest
• Collapse to ECMO flow: <60 minutes
• No-flow time: <5 minutes [5]`,citation:[5],options:[{label:"ECPR criteria met — activate team",next:"rvf-ecpr-activate",urgency:"critical"},{label:"ECPR contraindicated or unavailable",next:"rvf-emerging"}],summary:"ELSO criteria: witnessed, shockable, bystander CPR, age <70, reversible cause, collapse-to-flow <60min"},{id:"rvf-ecpr-activate",type:"info",module:5,title:"ECPR Activation",body:`**ECPR Contraindications:**
• Known severe neurologic impairment pre-arrest
• Metastatic malignancy or terminal illness
• No-flow >5 minutes (no bystander CPR)
• Prolonged low-flow (>60 min in non-hypothermic)
• Irreversible primary disease
• Severe sepsis or hemorrhagic shock [5]

**If proceeding:**
1. Continue high-quality CPR
2. ECMO team cannulates (typically femoral VA)
3. Target ECMO flow: 3-4 L/min
4. Identify and treat underlying cause once on ECMO

**ELSO Registry:** 29% survival to discharge with ECPR [5]`,citation:[5],next:"rvf-emerging",summary:"ECPR contraindications: no-flow >5min, >60min low-flow, terminal illness — ELSO 29% survival to discharge"},{id:"rvf-emerging",type:"question",module:6,title:"Emerging Therapies",body:`**Advanced options for truly refractory VF:**

1. **Stellate ganglion block** — interrupts sympathetic outflow to heart
2. **Overdrive pacing** — suppresses PVCs, shortens vulnerable period
3. **Emergency catheter ablation** — if on ECMO with ongoing storm

Are any of these available?`,citation:[6,7],options:[{label:"Stellate ganglion block available",next:"rvf-sgb"},{label:"Overdrive pacing possible",next:"rvf-pacing"},{label:"None available — continue ACLS",next:"rvf-termination"}],summary:"Stellate ganglion block, overdrive pacing, or catheter ablation — last-resort options for truly refractory VF"},{id:"rvf-sgb",type:"info",module:6,title:"Stellate Ganglion Block (SGB)",body:`**Mechanism:** Interrupts sympathetic outflow to myocardium

**STAR Study (2024):** 131 patients, 19 centers [6]
• 92% arrhythmia suppression
• Major complications: 0.5% (1 of 184 procedures)
• Population: refractory electrical storm; only 8.4% were in cardiac arrest at enrolment
• Periprocedural mortality: <1%

**Technique:**
1. Ultrasound-guided at C6 (Chassaignac's tubercle)
2. **Left-sided** block preferred (more cardiac autonomic regulation)
3. Inject 10 mL of 1% lidocaine
4. Success marker: Ipsilateral Horner's syndrome (not required)

**Consider when:** Refractory to intubation, sedation, antiarrhythmics; no VA-ECMO available`,citation:[6],next:"rvf-termination",summary:"US-guided left C6 block with 10mL 1% lidocaine — STAR study: 92% arrhythmia suppression, 1% complications"},{id:"rvf-pacing",type:"info",module:6,title:"Overdrive Pacing",body:`**NOT a treatment for ongoing VF arrest.** Use only after an organized rhythm returns, to prevent recurrent VF/polymorphic VT (electrical storm).

**Mechanism:** Pacing started about 40% above the baseline rate, then increased until it suppresses the triggering PVCs

**Indications:**
• Brady-dependent R-on-T phenomenon
• Pause-dependent polymorphic VT
• Drug-refractory electrical storm

**Protocol:**
1. Temporary transvenous pacing
2. Start at 110-120 bpm
3. Continue 24-48 hours as bridge to definitive therapy
4. Titrate rate until PVCs/VT disappear

**Evidence:** French multicenter study showed immediate arrhythmia control in majority of post-MI VF storms [7]`,citation:[7],next:"rvf-termination",summary:"Pace 40% above baseline rate to suppress PVCs — transvenous at 110-120bpm for 24-48h bridge"},{id:"rvf-termination",type:"result",module:6,title:"Resuscitation Termination Considerations",body:`**No universal criteria** — consider termination when:

• Prolonged arrest (>60 min in non-hypothermic)
• No ROSC despite all interventions
• No reversible cause identified
• ECPR not available or contraindicated
• Irreversible comorbidities

**Continue resuscitation if:**
• Reversible cause still being treated
• ECPR in progress or available
• Hypothermic cardiac arrest (warm and dead)
• Drug overdose (may require prolonged CPR)

**Document** all interventions and reasoning for termination decision.`,recommendation:"Consider termination after prolonged arrest with no reversible cause and no ECPR. Continue if reversible cause, hypothermia, or toxin.",confidence:"consider",citation:[2]},{id:"rvf-post-rosc",type:"result",module:6,title:"Post-ROSC Management",body:`**Immediate post-ROSC:**

1. **Antiarrhythmic infusion:** Continue amiodarone or lidocaine drip
2. **Target hemodynamics:** SBP >90, MAP >65
3. **Sedation:** Propofol or dexmedetomidine (sympatholytic)
4. **Temperature control:** Actively prevent fever — continuous core temp monitoring, treat any temp >37.5°C. Target 32-36°C is acceptable if active TTM employed; maintain control for ~36h (2025 AHA)
5. **Cardiology consult:** Emergent cath if STEMI or high suspicion ACS
6. **Electrolytes:** Correct K, Mg

→ [Full Post-Cardiac Arrest Care Protocol](#/tree/post-rosc)

**Disposition:** ICU with continuous telemetry

← [Return to Cardiac Arrest Hub](#/tree/cardiac-arrest)`,recommendation:"Antiarrhythmic infusion, targeted temperature management, emergent cath if indicated, ICU admission.",confidence:"definitive",citation:[2],treatment:{firstLine:{drug:"Amiodarone infusion",dose:"1 mg/min x 6 hours, then 0.5 mg/min",route:"IV",frequency:"Continuous",duration:"24 hours total",notes:"Or lidocaine 1-4 mg/min. Continue antiarrhythmic post-ROSC."},monitoring:"ICU, telemetry, TTM, emergent cath consideration"}}],c=["Recognition","Optimize Basics","Advanced Defibrillation","Pharmacology","ECPR","Emerging Therapies"],d=[{num:1,text:"Farkas J. Ventricular Arrhythmias (Electrical Storm). Internet Book of Critical Care (IBCC). 2024."},{num:2,text:"AHA. 2025 Adult Advanced Life Support Guidelines. Circulation. 2025;151:e1-e103."},{num:3,text:"Cheskes S, et al. DOSE-VF Trial: Defibrillation Strategies for Refractory VF. NEJM. 2022;387:1947-1956."},{num:4,text:"EM Cases. Esmolol in Refractory Ventricular Fibrillation. Emergency Medicine Cases. 2023."},{num:5,text:"ELSO. ECPR Guidelines. Extracorporeal Life Support Organization. 2023."},{num:6,text:"STAR Study Investigators. Stellate Ganglion Block for VT/VF. Eur Heart J. 2024;45:823-830."},{num:7,text:"European Heart Journal. Overdrive Pacing for VF Storm. 2024;45:4968-4975."}];export{b as REFRACTORY_VFVT_NODES,c as REFRACTORY_VFVT_MODULE_LABELS,a as REFRACTORY_VFVT_CRITICAL_ACTIONS,d as REFRACTORY_VFVT_CITATIONS};
