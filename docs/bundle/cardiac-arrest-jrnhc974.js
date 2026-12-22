import"./shared-j3pt7ce0.js";var a=[{text:"Confirm arrest in ≤10 sec → CPR immediately",nodeId:"ca-confirm"},{text:"ETCO2 waveform capnography after airway secured — target at least 10 mmHg, ideally 20 or higher",nodeId:"ca-universal"},{text:"IO access if no IV within 60 seconds",nodeId:"ca-access"},{text:"Identify and treat reversible cause at every pulse check with POCUS",nodeId:"ca-hs-ts"},{text:"Rhythm check every 2 minutes — minimize interruptions <10 sec",nodeId:"ca-rhythm-check"},{text:"Epi 1mg IV/IO: non-shockable ASAP (as soon as IV/IO access, do not wait for a CPR cycle); shockable after 2nd shock",nodeId:"ca-epi"},{text:"POCUS only during pulse checks — do not interrupt CPR",nodeId:"ca-pocus-arrest"},{text:"TOR: never on ETCO2 alone; no cutoff if not intubated. Needs adequate CPR + no reversible cause",nodeId:"ca-tor-criteria"}],b=[{id:"ca-start",type:"question",module:1,title:"Cardiac Arrest — Scene Assessment",body:`[Cardiac Arrest Steps Summary](#/info/ca-steps-summary)

**Scene assessment:** Are there obvious signs of death present that preclude resuscitation?

• Decapitation
• Hemicorporectomy
• Dependent lividity
• Rigor mortis
• Decomposition
• Valid DNAR
• Obviously non-survivable traumatic injury

Related: [End-Tidal CO2: what the trace tells you in arrest](#/tree/etco2/node/etco2-arrest).`,citation:[5,6],options:[{label:"Yes — obvious death signs",next:"ca-no-cpr"},{label:"No — proceed",next:"ca-confirm"}],summary:"Check obvious death — lividity, rigor, decomposition, DNAR"},{id:"ca-no-cpr",type:"result",module:1,title:"Do NOT Initiate CPR",body:`**Do NOT initiate resuscitation** when any of the following are present:

• **Decapitation**
• **Hemicorporectomy** (transection of the torso)
• **Dependent lividity** (non-blanching discoloration in dependent areas)
• **Rigor mortis** (stiffening of joints and muscles)
• **Decomposition**
• **Valid DNAR/POLST** — verify document, confirm identity
• **Obviously non-survivable traumatic injury** (e.g., massive cranial destruction)

[When NOT to Initiate CPR](#/info/ca-no-cpr-criteria)

**Document** findings and time of death. Notify family. Consider organ/tissue donation if applicable.`,recommendation:"Document signs of obvious death. Do not initiate CPR. Time of death = time of discovery.",confidence:"definitive",citation:[5,7],summary:"Document obvious death — do not initiate CPR"},{id:"ca-confirm",type:"info",module:1,title:"Confirm Cardiac Arrest",body:`**Confirm arrest in ≤10 seconds:**
• No pulse (carotid)
• No breathing or only agonal gasps

**Begin CPR immediately.** Do not delay for equipment.

**Quick pulse check:** ≤10 seconds. If unsure — start CPR. It is better to perform CPR on a patient with a pulse than to withhold it from a patient without one.

**Activate the team:**
• Call for defibrillator/AED
• Assign roles: compressor, airway, timer, medications, recorder
• Designate a team leader`,citation:[5,6],next:"ca-cpr-start",summary:"Confirm <=10sec — unsure = start CPR",safetyLevel:"critical"},{id:"ca-cpr-start",type:"info",module:2,title:"CPR — First 2 Minutes",body:`**High-quality CPR checklist:**
• **Rate:** 100-120 compressions/min
• **Depth:** 2-2.4 inches (5-6 cm) in adults
• **Full recoil** — allow complete chest recoil between compressions
• **Minimize interruptions** — <10 sec for rhythm checks and shocks
• **Rotate compressor** every 2 minutes (or sooner if fatigued)

**Monitoring:**
• Attach waveform **ETCO2 immediately** after airway secured
• ETCO2 target: at least 10 mmHg, ideally 20 or higher [1]

**Access:**
• Attempt large-bore peripheral IV
• **IO within 60 sec** if no IV — tibial plateau preferred in adults`,citation:[1,5,8],next:"ca-airway",summary:"100-120/min, 5-6cm, full recoil — ETCO2 at least 10, ideally 20+",safetyLevel:"critical"},{id:"ca-airway",type:"info",module:2,title:"Airway Strategy",body:`**Initial airway:**
• **BVM first** — adequate oxygenation without interrupting compressions
• Defer intubation early in the resuscitation — CPR quality is the priority
• OPA/NPA adjuncts as needed

**Advanced airway (when ready):**
• If intubated → attach **waveform capnography** immediately
• **Continuous compressions** with advanced airway — no 30:2 cycles
• Ventilate every 6 seconds (10 breaths/min)
• Avoid hyperventilation — increases intrathoracic pressure, decreases venous return

**Supraglottic airway** (iGel, King LT) is an acceptable alternative to ETT during CPR [5][6]`,citation:[5,6],next:"ca-rhythm-check",summary:"BVM first — defer intubation, continuous with advanced airway"},{id:"ca-rhythm-check",type:"question",module:2,title:"First Rhythm Check",body:`**As soon as the defibrillator is attached:** pause compressions briefly (<10 sec) to analyze the rhythm, then check again every 2 minutes.

**Is the rhythm shockable or non-shockable?**

• **Shockable:** VF (chaotic, no organized QRS) or pulseless VT (wide, regular, fast)
• **Non-shockable:** PEA (organized rhythm, no pulse) or asystole (flatline — confirm in 2 leads)`,citation:[5],images:[{src:"images/cardiac-arrest/vf-ecg.png",alt:"Twelve-lead ECG showing ventricular fibrillation",caption:"VF: chaotic irregular waveform — SHOCKABLE. Defibrillate immediately, minimize interruptions. ECG: Jer5150 (courtesy of Jason E. Roediger, CCT, CRAT), CC BY-SA 3.0, via Wikimedia Commons."}],options:[{label:"Shockable (VF/pVT)",next:"ca-shockable-branch",urgency:"critical"},{label:"Non-shockable (PEA/Asystole)",next:"ca-nonshockable-branch"}],summary:"<10sec pause at 2min — shockable vs non-shockable"},{id:"ca-shockable-branch",type:"question",module:2,title:"Shockable Rhythm — Which Pattern?",body:`**Differentiate the shockable rhythm:**

• **VF / Refractory VF:** Chaotic, disorganized electrical activity. No discernible QRS complexes.
• **Pulseless VT:** Wide-complex, regular, rapid rhythm without a pulse.
• **Polymorphic VT / Torsades:** Twisting QRS axis, often with prolonged QTc. **Do NOT give amiodarone.**`,citation:[5,12,16],options:[{label:"VF / Refractory VF",next:"ca-vf-link"},{label:"Pulseless VT",next:"ca-pvt-link"},{label:"Polymorphic VT / Torsades",next:"ca-tdp-link"}],summary:"VF vs pVT vs TdP — NO amiodarone for Torsades"},{id:"ca-vf-link",type:"info",module:3,title:"VF Identified",body:`VF identified → proceed to VF/VT Arrest Protocol for shock-first approach, antiarrhythmics, DSD, and ECPR.

[VF/VT Arrest Protocol](#/tree/refractory-vfvt)`,citation:[5,12,16],next:"ca-universal",summary:"VF — VF/VT protocol for shock-first approach"},{id:"ca-pvt-link",type:"info",module:3,title:"Pulseless VT Identified",body:`Pulseless VT → check for polymorphic features and QTc.

[Ventricular Tachycardia Protocol](#/tree/ventricular-tachycardia)`,citation:[5],next:"ca-universal",summary:"Pulseless VT — check polymorphic and QTc first"},{id:"ca-tdp-link",type:"info",module:3,title:"Torsades de Pointes Identified",body:`Polymorphic VT with prolonged QTc = Torsades de Pointes.

**⚠️ Do NOT give amiodarone** — it prolongs QT and will worsen TdP.

[Torsades de Pointes Protocol](#/tree/torsades-de-pointes)`,citation:[5,16],next:"ca-universal",summary:"Torsades: Mg 2g IV then infusion — amiodarone CONTRAINDICATED",safetyLevel:"critical"},{id:"ca-nonshockable-branch",type:"question",module:3,title:"Non-Shockable Rhythm — PEA or Asystole?",body:`**Differentiate the non-shockable rhythm:**

• **PEA:** Organized electrical activity on the monitor, but **no palpable pulse**. May have narrow or wide QRS. POCUS at first pulse check is critical — look for cardiac activity and reversible causes.
• **Asystole / Extreme bradycardia:** Flatline (confirm in 2 leads, check connections) or profoundly slow rate progressing to arrest.`,citation:[5,9],options:[{label:"PEA — organized rhythm, no pulse",next:"ca-pea-link"},{label:"Asystole / Bradycardic arrest",next:"ca-brady-link"}],summary:"PEA needs POCUS — asystole confirm 2 leads"},{id:"ca-pea-link",type:"info",module:3,title:"PEA Identified",body:`PEA identified → POCUS at first pulse check is critical. Look for cardiac activity, tamponade, RV dilation, and other reversible causes.

[PEA Arrest Protocol](#/tree/pea-arrest)`,citation:[2,9],next:"ca-universal",summary:"PEA: POCUS — tamponade, RV dilation, absent sliding"},{id:"ca-brady-link",type:"info",module:3,title:"Bradycardic Arrest / Asystole",body:`Extreme bradycardia or asystole → pacing FIRST.

Confirm asystole in 2 leads. Check lead connections. If any organized activity present, consider transcutaneous pacing.

[Bradycardic Arrest Protocol](#/tree/bradycardic-arrest)`,citation:[5,6],images:[{src:"images/cardiac-arrest/asystole-ecg.svg",alt:"Asystole ECG — flatline rhythm strip",caption:"Asystole: no electrical activity — NON-SHOCKABLE. Continue CPR, treat reversible causes (H's and T's). ECG: Rocuronium Bromide, CC0, via Wikimedia Commons."}],next:"ca-universal",summary:"Asystole: confirm 2 leads — consider pacing"},{id:"ca-universal",type:"info",module:4,title:"Universal Resuscitation Principles",body:`**ETCO2 targets (waveform capnography):**
• **CPR target:** at least 10 mmHg, ideally 20 or higher
• **Intubated, not above 10 mmHg after 20 min of ALS:** may be one part of the decision to stop, never the only reason
• **Not intubated:** do not use any ETCO2 cutoff to stop
• **Abrupt, sustained rise** (typically 40 mmHg or higher): think ROSC. A rise over 10 may indicate it; no set cutoff. Do not stop compressions early; confirm at the next rhythm and pulse check

**CPR quality optimization:**
• Use compression feedback device if available
• Rotate compressor every 2 minutes
• Minimize interruptions — all pauses <10 sec
• Real-time ETCO2 as compression quality metric [1][5]

[ETCO₂ in Cardiac Arrest](#/info/ca-etco2-guide)`,citation:[1,5,8,20],next:"ca-access",summary:"ETCO2 target 10+, ideally 20+. Never stop on ETCO2 alone. Abrupt sustained rise: think ROSC"},{id:"ca-access",type:"info",module:4,title:"Vascular Access",body:`**Access priority (do not delay CPR):**
1. **Large-bore peripheral IV** — antecubital preferred, follow with 20 mL flush
2. **External jugular (EJ)** — if peripheral access fails
3. **IO** — if no IV within 60 seconds

**IO sites:**
• **Proximal tibia** (tibial plateau) — preferred in adults
• **Proximal humerus** — alternative, faster drug delivery to central circulation
• **Distal tibia** — pediatric alternative

**Key:** IO drug delivery is equivalent to IV in cardiac arrest. Do not delay medications for central line placement [5][8].`,citation:[5,8],next:"ca-epi",summary:"IO 60sec if no IV — tibial preferred, equals IV"},{id:"ca-epi",type:"info",module:4,title:"Epinephrine Dosing",body:`**[Epinephrine](#/drug/epinephrine/cardiac arrest) 1 mg IV/IO every 3-5 minutes**

**Timing by rhythm:**
| Rhythm | When to Give |
|--------|-------------|
| Non-shockable (PEA/asystole) | After 1st cycle — **give ASAP** |
| Shockable (VF/pVT) | After 2nd shock |

**Key points:**
• Follow each dose with 20 mL NS flush
• **Do NOT use high-dose epinephrine** (Class 3: No Benefit) [5][15]
• Earlier epi in non-shockable rhythms associated with improved outcomes [15]
• Continue throughout resuscitation until ROSC or termination`,citation:[5,15],next:"ca-hs-ts",treatment:{firstLine:{drug:"Epinephrine",dose:"1 mg IV/IO push",route:"IV/IO",frequency:"Every 3-5 minutes",duration:"Throughout resuscitation",notes:"Non-shockable: after 1st cycle. Shockable: after 2nd shock. High-dose NOT recommended."},monitoring:"Continuous rhythm, ETCO2, pulse checks every 2 min"},summary:"1mg q3-5min: non-shockable 1st cycle, shockable after 2nd",safetyLevel:"critical"},{id:"ca-hs-ts",type:"info",module:5,title:"H's & T's — Reversible Causes",body:`**Search for reversible causes at EVERY pulse check.**

**The 5 H's:**
• **Hypoxia** — POCUS: lung sliding, B-lines. Rx: secure airway, FiO2 100%
• **Hypovolemia** — POCUS: flat IVC, no cardiac activity. Rx: volume, blood
• **H+ (Acidosis)** — wide QRS, prolonged arrest. Rx: NaHCO3 1-2 mEq/kg
• **Hypo/HyperK** — peaked T's, sine wave (hyperK); flat T's, U waves (hypoK). Rx hyperK: calcium, sodium bicarbonate, insulin/dextrose. Rx hypoK: IV potassium + magnesium (NO insulin)
• **Hypothermia** — core temp <30°C. Rx: active rewarming, prolonged resuscitation

**The 5 T's:**
• **Tension PTX** — clinical tension, supported by POCUS; absent sliding alone is not diagnostic. Rx: finger thoracostomy by trained clinician → chest drain; needle fallback if delayed
• **Tamponade** — POCUS: pericardial effusion + RV collapse. Rx: pericardiocentesis
• **Thrombosis (PE)** — POCUS: RV dilation, McConnell's sign. Rx: tPA, surgical/catheter embolectomy
• **Thrombosis (MI)** — consider emergent cath. Rx: PCI if available
• **Toxins** — wide QRS (TCA/Na-channel), bradycardia (beta/CCB). Rx: specific antidotes

[H's & T's Quick Reference](#/info/ca-hs-ts-table)`,citation:[1,4,5,11,19],next:"ca-pocus-arrest",summary:"Reversible causes EVERY check — hyperK and tension PTX priority",safetyLevel:"critical"},{id:"ca-pocus-arrest",type:"info",module:5,title:"POCUS in Cardiac Arrest",body:`**POCUS during pulse checks ONLY** — do NOT interrupt compressions.

**Timing:** <10 seconds during scheduled pulse/rhythm checks.

**RUSH Exam targets:**
• **Cardiac activity** — any wall motion? (prognostic)
• **Tamponade** — pericardial effusion + RV diastolic collapse
• **RV dilation** — RV:LV >1:1 suggests massive PE
• **Absent lung sliding** — tension pneumothorax
• **IVC** — flat/empty suggests hypovolemia

**Prognostic value:**
• **No cardiac activity** after adequate resuscitation = strong futility signal [4][10][11]
• Cardiac standstill on initial POCUS: survival <2% in OHCA
• Cardiac activity on POCUS (PEA/asystole): 3.8% survival to discharge, 28.9% to admission (REASON)`,citation:[4,10,11],next:"ca-special-meds",summary:"POCUS checks ONLY <10sec — no activity = futility signal"},{id:"ca-special-meds",type:"info",module:5,title:"Situation-Specific Medications",body:`**Beyond epinephrine — give when indicated:**

• [Sodium bicarbonate](#/drug/sodium-bicarbonate/hyperkalemia) 1-2 mEq/kg IV:
  Wide QRS / TCA toxicity, known hyperkalemia, prolonged arrest, pre-existing metabolic acidosis

• **Calcium** (1g calcium chloride or 3g calcium gluconate IV):
  Hyperkalemia, calcium channel blocker OD, hypermagnesemia

• [Magnesium sulfate](#/drug/magnesium-sulfate/torsades) 2g IV over 1-2 min (torsades: repeat 2g at 5-15 min if it persists, then start a continuous infusion — a bolus alone wears off and TdP recurs):
  Torsades de pointes only (polymorphic VT + long QT). Not for refractory VF: routine magnesium in cardiac arrest is Class 3: No Benefit (AHA 2025)

• **Lipid emulsion 20%** 1.5 mL/kg bolus:
  Local anesthetic systemic toxicity (LAST)

**Do NOT routinely give NaHCO3 or calcium** — only for specific indications above [5][8].`,citation:[5,8],next:"ca-rosc",summary:"NaHCO3 wide QRS, Ca CCB, Mg TdP, Intralipid LAST"},{id:"ca-rosc",type:"result",module:6,title:"ROSC Achieved",body:`**ROSC achieved — immediate priorities:**

1. **12-lead ECG** immediately — STEMI? New arrhythmia?
2. **Avoid hypoxia** — titrate FiO2 to SpO2 92-98% (do not hyperoxgenate)
3. **Avoid hypotension** — target SBP >90, MAP >65. Vasopressors as needed.
4. **Waveform capnography** — confirm ETT placement, monitor ventilation
5. **Targeted temperature management** — initiate per protocol
6. **Electrolytes** — check and correct K+, Mg2+, Ca2+

**Disposition:** ICU with continuous monitoring.

[Post-Cardiac Arrest Care](#/tree/post-rosc)`,recommendation:"Immediate 12-lead ECG, avoid hypoxia and hypotension, initiate TTM, emergent cath if STEMI. ICU admission.",confidence:"definitive",citation:[5,14,17,18],summary:"12-lead, SpO2 92-98%, SBP >90, TTM, electrolytes"},{id:"ca-tor-criteria",type:"info",module:6,title:"Termination of Resuscitation Criteria",body:`**EMS field rules: adult out-of-hospital arrest only.** Not validated for in-hospital, trauma or overdose arrest. In the ED they inform the decision; they do not make it [5][20][21][22].

**BLS / Universal rule (all must be present):**
• Arrest not witnessed by EMS
• No ROSC before transport
• No AED shock delivered

**ALS rule (all must be present):**
• Arrest not witnessed by a bystander or EMS
• No bystander CPR
• No ROSC before transport
• No shock delivered before transport

**ETCO2 Guidance:**
• **Intubated:** failure to get above 10 mmHg after 20 min of ALS may be one part of the decision, never the only reason (Class 2b) [5][20]
• **Not intubated:** do not use any ETCO2 cutoff to stop (Class 3: Harm) [20]

**These are guidelines, not mandates.** Clinical judgment supersedes. Consider prolonging resuscitation for: hypothermia, toxin ingestion, young patients, PE (may respond to tPA).

[Termination of Resuscitation](#/info/ca-tor-rules)`,citation:[1,3,5,13,20,21,22],next:"ca-no-activity",summary:"EMS field rules, out-of-hospital only. Never stop on ETCO2 alone. Not intubated: no cutoff",safetyLevel:"warning"},{id:"ca-no-activity",type:"info",module:6,title:"No Cardiac Activity on POCUS",body:`**No cardiac activity on POCUS after adequate resuscitation = strong futility signal.**

In intubated patients, failure to reach ETCO2 >10 mmHg on waveform capnography after 20 minutes of ALS may be considered as one component of a multimodal decision to stop, never alone (AHA 2025, Class 2b). Do not use an ETCO2 cutoff in nonintubated patients (Class 3: Harm). POCUS for prognostication is not well established (Class 2b); absent cardiac activity is not a stand-alone reason to stop [5].

**Before termination, confirm:**
• Adequate CPR quality maintained (depth, rate, recoil, few pauses, tube position checked)
• All reversible causes considered and treated
• No hypothermia (warm the patient before declaring death)
• No toxin ingestion requiring prolonged resuscitation
• ECPR not available or not indicated

If all criteria met and team consensus → proceed to termination.`,citation:[1,4,11],next:"ca-code-called",summary:"Adequate CPR confirmed, causes treated, no hypothermia"},{id:"ca-code-called",type:"result",module:6,title:"Code Called — Termination of Resuscitation",body:`**Document the resuscitation thoroughly:**

• **Time of arrest** (witnessed or estimated)
• **Time CPR initiated**
• **All interventions:** shocks, medications (doses + times), airway management
• **ETCO2 values** throughout resuscitation
• **POCUS findings** at each pulse check
• **Reversible causes** considered and treated
• **Reasoning for termination**
• **Time of death**

**Post-termination:**
• Family notification — in person, with empathy
• Organ/tissue donation consideration — contact OPO
• Team debrief — immediate or scheduled
• Staff wellness check`,recommendation:"Document all interventions, ETCO2 values, and reasoning for termination.",confidence:"definitive",citation:[5,7,13],summary:"Document time, interventions, ETCO2, TOR reasoning"}],c=["Scene Assessment","First 2 Minutes","Rhythm Routing","Universal Principles","Reversible Causes","Termination / ROSC"],d=[{num:1,text:"EMCrit (Josh Farkas). ACLS protocols, ETCO2-guided resuscitation. emcrit.org."},{num:2,text:"IBCC (Internet Book of Critical Care). PEA, post-cardiac arrest care. emcrit.org/ibcc."},{num:3,text:"First10EM (Justin Morgenstern). Cardiac arrest pearls. first10em.com."},{num:4,text:"Taming the SRU. POCUS in arrest, RUSH exam. tamingthesru.com."},{num:5,text:"American Heart Association. 2025 AHA Guidelines for CPR and ECC: Adult Advanced Life Support. Circulation. 2025."},{num:6,text:"Soar J et al. ERC Guidelines 2021: Advanced Life Support. Resuscitation. 2021;161:115-151."},{num:7,text:"Perkins GD et al. ERC Guidelines 2021: Executive Summary. Resuscitation. 2021;161:1-60."},{num:8,text:"Neumar RW et al. Part 8: Adult ACLS. Circulation. 2010."},{num:9,text:"Littmann L et al. Simplified Teaching Tool for PEA. Med Princ Pract. 2014."},{num:10,text:"Breitkreutz R et al. Focused Echo in Life Support. Resuscitation. 2010."},{num:11,text:"Driver BE et al. Treatable Causes of Cardiac Arrest by Ultrasound. Resuscitation. 2017."},{num:12,text:"Myerburg RJ et al. DSD for Refractory VF. J Am Coll Cardiol. 2019."},{num:13,text:"Deakin CD et al. ALS Training and Outcomes. Resuscitation. 2010."},{num:14,text:"Dumas F et al. Routine Post-Resuscitation ECG. JACC. 2012."},{num:15,text:"Donnino MW et al. Time to administration of epinephrine and outcome after in-hospital cardiac arrest with non-shockable rhythms. BMJ. 2014;348:g3028. https://www.bmj.com/content/348/bmj.g3028"},{num:16,text:"Kudenchuk PJ et al. Amiodarone, Lidocaine, or Placebo (ALPS). NEJM. 2016."},{num:17,text:"Nielsen N et al. TTM at 33°C vs 36°C. NEJM. 2013."},{num:18,text:"Dankiewicz J et al. TTM2 Trial. NEJM. 2021."},{num:19,text:"NICE NG39. Major trauma: assessment and initial management. Recommendations 1.3.4–1.3.6 and 1.4.1–1.4.2. https://www.nice.org.uk/guidance/ng39/chapter/recommendations ; Merck Manual Professional. Tension Pneumothorax. Updated October 2026. https://www.merckmanuals.com/professional/injuries-poisoning/thoracic-trauma/tension-pneumothorax"},{num:20,text:"Panchal AR et al. Part 3: Adult Basic and Advanced Life Support: 2020 AHA Guidelines for CPR and ECC. Circulation. 2020;142(16 Suppl 2):S366-S468. PMID: 33081529."},{num:21,text:"Morrison LJ, et al. Validation of a rule for termination of resuscitation in out-of-hospital cardiac arrest. N Engl J Med. 2006;355(5):478-487. PMID 16885551"},{num:22,text:"Morrison LJ, et al. Derivation and evaluation of a termination of resuscitation clinical prediction rule for advanced life support providers. Resuscitation. 2007;74(2):266-275. PMID 17383072"}];export{b as CARDIAC_ARREST_NODES,c as CARDIAC_ARREST_MODULE_LABELS,a as CARDIAC_ARREST_CRITICAL_ACTIONS,d as CARDIAC_ARREST_CITATIONS};
