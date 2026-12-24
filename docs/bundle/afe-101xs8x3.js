import"./shared-qab3xfew.js";var b=[{text:"Call CODE: OB, anesthesia, critical care, NICU, blood bank — activate MTP now",nodeId:"afe-call"},{text:"Manual left uterine displacement if fundus ≥ umbilicus",nodeId:"afe-lud"},{text:"High-quality CPR with pregnancy-modified ACLS — standard hand position, standard joules",nodeId:"afe-acls"},{text:"Resuscitative hysterotomy at 4 min of arrest if ≥20 wk / fundus ≥ umbilicus (AHA 2025) — 4-min is a prompt, not a rigid deadline",nodeId:"afe-pmcd"},{text:"A-O-K NOT recommended (Pacheco 2025, harm risk) — mainstay is supportive care",nodeId:"afe-pharm-branch"},{text:"Activate MTP 1:1:1 — keep fibrinogen >150–200 mg/dL",nodeId:"afe-mtp"},{text:"TXA 1 g IV over 10 min — repeat once in 30 min if bleeding (<3 h from onset)",nodeId:"afe-txa"},{text:"Consider VA-ECMO early — survival 60–80% vs ~30% without",nodeId:"afe-ecmo"}],a=[{id:"afe-start",type:"question",module:1,title:"Suspected Amniotic Fluid Embolism",body:`[AFE Steps Summary](#/info/afe-steps-summary) — first-2-minutes checklist.

**Amniotic Fluid Embolism is a clinical diagnosis of exclusion.** Classic triad: **hypoxia + hypotension + coagulopathy** in labor or within 30 min postpartum. Mortality 20–60%; neurologically intact survival depends on minutes, not hours. [1][2][3]

**Prodrome in ~30%:** agitation, "sense of doom," restlessness, shivering, paresthesias, metallic taste — **precedes collapse by seconds to minutes.** [5]

Is the patient in labor, C-section, D&E, or within 30 min postpartum AND experiencing sudden cardiopulmonary collapse (SBP <90, SpO₂ <90, dyspnea, cyanosis, or arrest)?`,citation:[1,2,3,5],options:[{label:"Yes — peripartum + sudden collapse",next:"afe-call",urgency:"critical"},{label:"No — consider other diagnoses",description:"PE, anaphylaxis, sepsis, MI, eclampsia, hemorrhagic shock",next:"afe-ddx"}],summary:"Peripartum sudden collapse + hypoxia + DIC — clinical dx of exclusion, ~30% have prodrome",safetyLevel:"critical"},{id:"afe-ddx",type:"info",module:1,title:"Differential Diagnosis",body:`**Before committing to Amniotic Fluid Embolism, rule out treatable mimics:** [1][6]

• **Pulmonary embolism** — bedside echo: RV strain without the fibrinolytic DIC pattern
• **Anaphylaxis** — urticaria, bronchospasm, clear trigger; responds to epinephrine alone
• **Septic shock** — fever, leukocytosis, source; slower onset
• **Myocardial infarction** — ECG changes, troponin; rare peripartum but possible
• **Eclampsia** — seizure, proteinuria, HTN (Amniotic Fluid Embolism typically hypotensive)
• **Hemorrhagic shock** — identifiable bleeding source + responsive to volume; DIC is late
• **Peripartum cardiomyopathy** — subacute onset, LV dysfunction, no DIC
• **Air embolism / Local anesthetic toxicity** — context-specific (C-section, epidural placement)

**[SMFM / Clark Diagnostic Criteria](#/info/afe-criteria)** — research-standard definition; do not wait for confirmation to treat empirically.`,citation:[1,6],next:"afe-call",summary:"Rule out PE, anaphylaxis, sepsis, MI, eclampsia, hemorrhage, PPCM, air/LAST — treat empirically"},{id:"afe-call",type:"info",module:2,title:"Call for Help — Activate Team",body:`**Announce the diagnosis out loud.** Call every resource simultaneously: [2]

• **OB (senior)** — bedside for perimortem C/S if arrest
• **Anesthesia** — airway + hemodynamics + massive transfusion support
• **Critical care / ICU** — ECMO eligibility, post-arrest care
• **NICU / Peds** — neonatal resuscitation team to bedside NOW
• **Blood bank — activate Massive Transfusion Protocol (MTP) immediately**
• **Perfusion / ECMO team** — page during the resuscitation, not after
• **Runner / Recorder** — time-stamp every intervention (arrest time, drugs, shocks)

**Do NOT transport** to OR — bring the OR to the patient. Resuscitative hysterotomy is a bedside procedure.`,citation:[2],next:"afe-acls",summary:"Call OB, anesthesia, ICU, NICU, blood bank (MTP), ECMO — bring OR to patient",safetyLevel:"critical"},{id:"afe-acls",type:"question",module:2,title:"Cardiac Arrest?",body:`**Check pulse (≤10 sec). If no pulse, begin high-quality CPR immediately.** [Pregnancy-Modified ACLS](#/info/afe-acls-pregnancy)

**Key pregnancy modifications (AHA 2015):** [9]

• **Hand position:** standard — center of sternum (NOT higher; older teaching was wrong)
• **Manual left uterine displacement (LUD)** — two-handed push-to-left preferred over tilt (see below)
• **Defibrillation:** standard joules, standard pad placement — remove fetal monitors first
• **IV access:** above the diaphragm (IVC compression below)
• **Airway:** early intubation (higher aspiration risk, difficult airway); smaller ETT 6.0–7.0
• **Drugs:** standard ACLS doses — epinephrine 1 mg q3–5 min

Is the patient in cardiac arrest (no pulse)?`,citation:[9],options:[{label:"Yes — arrest",description:"Begin CPR + prepare for perimortem C/S at 4 min",next:"afe-lud",urgency:"critical"},{label:"No — shock but pulse present",description:"Severe hypotension + hypoxemia without arrest",next:"afe-airway"}],summary:"CPR if no pulse — standard hand position, standard joules, LUD, above-diaphragm IV",safetyLevel:"critical"},{id:"afe-lud",type:"info",module:2,title:"Manual Left Uterine Displacement (LUD)",body:`**Mandatory if fundus ≥ umbilicus (≈ ≥20 weeks).** IVC compression by the gravid uterus can reduce venous return by up to 30% — CPR is ineffective without LUD. [9]

**Preferred: Two-handed push-to-left technique**
• Dedicated provider stands on patient's left
• Both hands cup the uterus and push it up and to the patient's LEFT
• Continuous throughout CPR — do not stop for rhythm checks

**Tilt is inferior** — quality of compressions drops ~30% on any tilt. Use tilt only if LUD cannot be maintained.

**Do NOT delay compressions** to achieve LUD. CPR first, then add LUD as soon as a provider is available.`,citation:[9],next:"afe-airway",summary:"Two-handed push-to-left > tilt — continuous throughout CPR, do not delay compressions",safetyLevel:"critical"},{id:"afe-airway",type:"info",module:2,title:"Airway & Oxygenation",body:`**Immediate intubation** — all Amniotic Fluid Embolism patients need a definitive airway. [1][2]

• **100% FiO₂** — maximize oxygenation
• **Smaller ETT (6.0–7.0)** — airway mucosal edema in pregnancy
• **Rapid sequence** — etomidate 0.3 mg/kg or ketamine 1–2 mg/kg; avoid propofol (hypotension)
• **PEEP 5–10 cm H₂O** initially, titrate up for hypoxemia
• **Waveform capnography** immediately after intubation — ETCO₂ target during CPR at least 10 mmHg, ideally 20 or higher
• **Aspiration risk is high** — keep suction ready. Cricoid pressure is not routinely recommended (AHA 2015, Class III): it can impede ventilation and laryngoscopy. If used, adjust or release it when ventilation is difficult or the view is poor

**Difficult airway expected** — full-term pregnancy, airway edema, breast tissue, laryngeal edema from resuscitation.`,citation:[1,2],next:"afe-access",summary:"Intubate immediately, 100% FiO2, ETT 6.0-7.0, ETCO2 10+ in CPR, ideally 20+ — expect difficult airway"},{id:"afe-access",type:"info",module:2,title:"Access & Monitoring",body:`**Establish rapidly (do not delay CPR):** [2]

• **2× large-bore peripheral IVs (16-18 g)** — above the diaphragm
• **Arterial line** — as soon as feasible (accurate MAP, serial labs)
• **Central line** — IJ or subclavian once ROSC or for ECMO cannulation
• **IO access** — tibial or humeral if no IV within 60 sec; above-diaphragm humeral preferred
• **Foley with urometer** — trend urine output

**Labs (draw with first access):**
• ABG, lactate
• **Fibrinogen, platelets, PT/INR, aPTT** — obstetric DIC criteria (Erez/Clark score)
• TEG/ROTEM if available — FIBTEM A5 <12 mm triggers fibrinogen replacement
• CBC, CMP, troponin, BNP
• Type and crossmatch 6 units PRBC (if not already)`,citation:[2],next:"afe-pmcd-decision",summary:"2x large-bore IV above diaphragm, A-line, central + IO backup — fibrinogen + TEG are critical labs"},{id:"afe-pmcd-decision",type:"question",module:3,title:"Perimortem C-Section Decision",body:`**Is the patient in cardiac arrest AND at ≥20 weeks gestation (or fundus ≥ umbilicus)?**

**Timing (AHA 2025):** start preparing for resuscitative hysterotomy **as soon as arrest is recognized, with the goal of completing delivery by 5 minutes.** The older AHA 2015 statement advised strongly considering it after about 4 minutes without ROSC. The 4-minute mark is a *prompt to act*, not a rigid deadline — hysterotomy still benefits maternal resuscitation beyond that window, and earlier delivery-from-arrest = better outcomes. Prepare at the moment of arrest. [7][8][9]

**Why it works:**
• Relieves aortocaval compression → improves maternal venous return and CPR effectiveness
• Cardiac output in pregnancy CPR is only ~30% of non-pregnant; emptying the uterus restores it
• **The primary goal is maternal survival** — not fetal rescue

**Where:** at bedside. Do NOT transport to OR.
**How:** midline vertical skin + vertical uterine incision; no anesthesia (patient in arrest); continue CPR throughout.

→ Full procedural walkthrough: **[Resuscitative Hysterotomy consult](#/tree/resuscitative-hysterotomy)**`,citation:[7,8,9],options:[{label:"Arrest + ≥20 wk — perform hysterotomy",next:"afe-pmcd",urgency:"critical"},{label:"Shock without arrest — continue resuscitation",description:"Defer hysterotomy unless deterioration",next:"afe-pharm-branch"},{label:"<20 wk or no fundus palpable",description:"Hysterotomy not indicated — standard adult ACLS",next:"afe-pharm-branch"}],summary:"4-min rule (AHA 2025): arrest + ≥20 wk = start hysterotomy, deliver by 5 min — at bedside; 4-min is a prompt, benefit extends beyond",safetyLevel:"critical"},{id:"afe-pmcd",type:"info",module:3,title:"Start Resuscitative Hysterotomy NOW",body:`**Action — start immediately, do not wait for equipment beyond a scalpel:** [7][8]

1. **Continue CPR + LUD** throughout the procedure
2. **Midline vertical skin incision** — xiphoid to pubis
3. **Vertical uterine incision** — avoid placenta if visible
4. **Deliver fetus** — clamp and cut cord, hand to neonatal team
5. **Deliver placenta** — manual extraction, uterine massage
6. **Pack uterus** — do not attempt definitive closure during arrest
7. **Close abdomen** only after ROSC or on transport to OR

**Do NOT wait for:**
• Anesthesia (patient is in arrest — no anesthesia needed)
• Formal OR setup
• Sterile prep beyond splash of Betadine
• Fetal viability assessment

**Einav 2015** — Maternal survival reported up to 15 min after arrest, neonatal survival up to 30 min. If ROSC not achieved, hysterotomy at any time is still reasonable. [8]

→ **[Resuscitative Hysterotomy procedural consult](#/tree/resuscitative-hysterotomy)** for full step-by-step.`,citation:[7,8],next:"afe-pharm-branch",summary:"Bedside midline vertical, no anesthesia, CPR continuous — maternal survival to 15 min, neonate to 30 min",safetyLevel:"critical"},{id:"afe-pharm-branch",type:"info",module:4,title:"Pharmacologic Adjuncts — A-O-K",body:`**A-O-K protocol** (Rezai 2017) — proposed to block three pulmonary vasoconstriction/platelet pathways simultaneously.

**⚠️ NOT recommended as of 2025.** Pacheco et al. (Obstet Gynecol 2025;147:780-784) reviewed the evidence — case reports only — and **cautions AGAINST A-O-K** for suspected AFE, citing potential harms: worsening coagulopathy/bleeding (ketorolac antiplatelet effect in a DIC-prone patient), kidney injury, and cardiac complications. AWHONN 2025 concurs: no proposed pharmacologic therapy is evidence-supported.

**Mainstay remains supportive:** high-quality CPR, oxygenation, BP support, RV/heart-failure management, and coagulopathy correction.

If A-O-K is used at all (individual clinician judgment in a refractory case), the originally described doses are **Atropine 1 mg + Ondansetron 8 mg + Ketorolac 30 mg IV** — do NOT let it delay or substitute for ACLS, MTP, pressors, or hysterotomy. [4][13]

**Alternative: "50-50-500"** (older anaphylactoid hypothesis, equally low evidence):
• [Diphenhydramine](#/drug/diphenhydramine/amniotic fluid embolism) 50 mg IV
• [Famotidine](#/drug/famotidine/amniotic fluid embolism) 50 mg IV (or 20 mg — hospital formulary)
• [Hydrocortisone](#/drug/hydrocortisone/amniotic fluid embolism) 500 mg IV

**These are adjuncts — do not substitute for ACLS, MTP, pressors, or hysterotomy.**`,citation:[4,13],next:"afe-hemo",summary:"A-O-K NOT recommended (Pacheco 2025, case-reports only, harm risk) — mainstay is supportive: CPR, O2, BP, RV support, coagulopathy correction"},{id:"afe-hemo",type:"info",module:5,title:"Hemodynamic Support — RV-First Strategy",body:`**Amniotic Fluid Embolism shock = acute RV failure from pulmonary HTN.** Fluid overload worsens RV distension and septal shift. [1][3]

**Vasopressors (first-line — start early, titrate aggressively):**
• **[Norepinephrine](#/drug/norepinephrine/amniotic fluid embolism)** 0.05–0.5 mcg/kg/min — first choice (α > β)
• **[Vasopressin](#/drug/vasopressin/amniotic fluid embolism)** 0.04 U/min — spares pulmonary vasculature, synergistic with norepi
• **[Epinephrine](#/drug/epinephrine/amniotic fluid embolism)** 0.05–0.5 mcg/kg/min — if arrest or mixed shock

**Inotropes (for RV failure with preserved SBP):**
• **[Milrinone](#/drug/milrinone/amniotic fluid embolism)** 0.25–0.75 mcg/kg/min (NO bolus — drops SBP)
• **[Dobutamine](#/drug/dobutamine/amniotic fluid embolism)** 2.5–10 mcg/kg/min

**Pulmonary vasodilators (selective — will not drop SBP):**
• **Inhaled nitric oxide** 20–40 ppm (max 80)
• **Inhaled epoprostenol (Flolan)** 50 ng/kg/min nebulized
• **Inhaled milrinone** 5 mg nebulized

**Fluids:** crystalloid 500 mL bolus MAX during initial resuscitation; after that, blood products preferred. CVP >12 or RV dilation on bedside echo = STOP fluids.`,citation:[1,3],next:"afe-mtp",summary:"RV failure physiology — pressors first (norepi + vaso), inotropes (milrinone no bolus), iNO — limit crystalloid"},{id:"afe-mtp",type:"question",module:5,title:"DIC / Massive Transfusion",body:`**Activate MTP at diagnosis — do not wait for labs.** Amniotic Fluid Embolism coagulopathy is often fibrinolytic PLUS consumptive. [10][12]

**[MTP + DIC Targets](#/info/afe-mtp)** — full transfusion table.

**Initial orders:**
• **PRBC : FFP : Platelets = 1:1:1** (standard MTP pack)
• **Fibrinogen target ≥150–200 mg/dL** (obstetric threshold higher than trauma)
• **[Cryoprecipitate](#/drug/cryoprecipitate/amniotic fluid embolism)** 10 units (or 2 pooled bags) — raises fibrinogen ~70–100 mg/dL
• **Fibrinogen concentrate** 2–4 g IV (if available — faster than cryo, volume-sparing)
• [Platelets](#/drug/platelets/massive transfusion) — keep >50 ×10⁹/L (>75 if ongoing bleeding)

**TEG/ROTEM-guided resuscitation:**
• FIBTEM A5 <12 mm → fibrinogen
• EXTEM CT prolonged → FFP or PCC
• LY30 >3% → TXA

Is there active hemorrhage (vaginal bleeding, oozing from IV sites, surgical field bleeding)?`,citation:[10,12],options:[{label:"Yes — active bleeding + coagulopathy",next:"afe-txa",urgency:"critical"},{label:"No bleeding yet — trend labs",description:"Monitor fibrinogen, platelets, PT/PTT q30-60 min",next:"afe-ecmo"}],summary:"MTP 1:1:1 + fibrinogen >150-200 — activate at dx, do not wait for labs",safetyLevel:"critical"},{id:"afe-txa",type:"info",module:5,title:"TXA + Antifibrinolytics",body:`**[Tranexamic Acid (TXA)](#/drug/tranexamic-acid/amniotic fluid embolism) 1 g IV over 10 min → repeat 1 g IV over 10 min at 30 min if bleeding continues.** [10]

**WOMAN trial (Lancet 2017):** TXA within 3 h of postpartum hemorrhage onset reduces death from bleeding. NNT 267. No increase in thromboembolic events. Give early — effect diminishes after 3 h.

**Avoid rFVIIa** — Leighton 2011 systematic review showed increased thrombotic death in Amniotic Fluid Embolism patients who received rFVIIa. Reserve only for refractory bleeding AFTER maximal standard MTP has failed and surgical bleeding is controlled. [11]

**Surgical/procedural hemostasis:**
• Bakri balloon or uterine packing for uterine atony
• [Oxytocin](#/drug/oxytocin/amniotic fluid embolism) 20 units in 1 L NS at 250 mL/hr + methylergonovine + carboprost if not contraindicated
• Consider hysterectomy if refractory — do not delay for dying patient

**Trend labs q30–60 min:** fibrinogen, platelets, PT/PTT, TEG.`,citation:[10,11],next:"afe-ecmo",summary:"TXA 1g IV over 10 min x 2 doses <3h — avoid rFVIIa (thrombotic death in Amniotic Fluid Embolism)"},{id:"afe-ecmo",type:"question",module:5,title:"ECMO / Mechanical Circulatory Support",body:`**Consider VA-ECMO early — case series show survival 60–80% with ECMO vs ~30% without.** [1][12]

**Indications — call ECMO team DURING the resuscitation, not after:**
• Prolonged CPR (>10 min) without ROSC
• Refractory RV failure despite pressors + inotropes + pulmonary vasodilators
• Refractory hypoxemia (PaO₂/FiO₂ <100) despite optimal ventilation
• Patient is a reasonable candidate (not pre-existing irreversible multi-organ failure)

**Alternatives if ECMO unavailable or delayed:**
• **Impella RP** — percutaneous RV assist
• **RVAD** — surgical RV assist
• **Intra-aortic balloon pump (IABP)** — limited utility in RV-predominant Amniotic Fluid Embolism shock

**Logistics:**
• Peripheral VA-ECMO (femoral artery + vein) is fastest
• If post-hysterotomy, central cannulation may be feasible during surgical exposure
• Transfer to ECMO-capable center if not on site — do not delay

Has the patient achieved ROSC AND stabilized hemodynamically?`,citation:[1,12],options:[{label:"Yes — ROSC + stabilizing",next:"afe-postrosc",urgency:"critical"},{label:"No — refractory arrest or shock",description:"Continue ACLS + ECMO cannulation",next:"afe-refractory"}],summary:"ECMO survival 60-80% vs 30% — call team during resus, not after; Impella RP / RVAD alternatives",safetyLevel:"critical"},{id:"afe-refractory",type:"info",module:5,title:"Refractory Arrest — Extended Resuscitation",body:`**Amniotic Fluid Embolism is one of the few arrest scenarios where extended CPR and "futile-appearing" resuscitation can still produce neurologically intact survivors.** Do not terminate early without team consensus. [7][8][12]

**Optimize every domain:**
• **CPR quality** — rotate compressors q2 min, ETCO₂ at least 10 mmHg, ideally 20 or higher, mechanical CPR device if available
• **LUD** — confirm ongoing, two-handed push-to-left
• **Hysterotomy** — if not yet performed and ≥20 wk, do it NOW (relieves aortocaval compression)
• **ECMO cannulation** — continue CPR during cannulation; ROSC after ECMO start is acceptable
• **Product replacement** — continue MTP 1:1:1 + cryo + TXA
• **Pressors/inotropes** — push-dose epi/phenylephrine between ACLS rounds if IV infusions not tolerated

**Reversible causes checklist (Hs and Ts, pregnancy-modified):**
• Hypoxia — airway, FiO₂ 100%, PEEP
• Hypovolemia — blood products, not crystalloid
• Hyper/hypo-K — especially if extensive product replacement
• H+ (acidosis) — bicarb for pH <7.1 with hemodynamic instability
• Suspected tension PTX — immediate finger thoracostomy by a trained clinician; needle fallback if open decompression would be delayed; then chest drain
• Tamponade — bedside echo
• Thrombosis — Amniotic Fluid Embolism itself; also true PE in this population
• Toxins — magnesium in eclampsia (calcium gluconate 1 g IV reverses)

**Termination criteria:** senior OB + EM + CCM consensus; in an intubated patient, ETCO₂ not above 10 mmHg after 30+ min of optimized CPR (one part of the decision, never the only reason; not intubated, use no ETCO₂ cutoff); no reversible cause remaining. Document thoroughly.`,citation:[7,8,12,14,15,16],next:"afe-postrosc",summary:"Extended CPR warranted in Amniotic Fluid Embolism — optimize every domain, consider ECMO, do not terminate early",safetyLevel:"critical"},{id:"afe-postrosc",type:"info",module:6,title:"Post-Resuscitation Care",body:`**Transfer to ICU immediately after initial stabilization.** [1][2][12]

**Neuroprotection:**
• **Temperature control 32–37.5°C for at least 36 h** if unresponsive to verbal commands post-ROSC (AHA 2025)
• Continuous EEG if persistent unresponsiveness — subclinical seizures common
• Neuro exam formally at 72 h for prognosis (after rewarming, off sedation)

**Ongoing support:**
• Lung-protective ventilation (TV 6 mL/kg IBW, plateau <30, PEEP titrated)
• Hemodynamic monitoring — arterial line, CVP/ScvO₂, bedside echo q6–12 h
• **Trend fibrinogen, platelets, TEG, lactate q1–2 h** until stable
• Urine output >0.5 mL/kg/hr target

**Watch for delayed complications:**
• **AKI** (shock + transfusion + myoglobinuria from CPR)
• **ARDS**
• **Ischemic hepatopathy**
• **Sheehan syndrome** — pituitary necrosis from hemorrhagic shock (monitor cortisol, prolactin, TSH)
• **Cardiomyopathy** — follow-up echo in 2–4 weeks
• **Delayed DIC** — can recur; keep MTP products nearby for 24 h

**Psychosocial:**
• Neonatal status — update family as soon as feasible
• **Maternal PTSD is common** — psychiatry consult before discharge
• Debrief the code team

**[Report to the AFE Registry](https://www.afesupport.org)** — AFE Foundation maintains international registry for research and family support.`,citation:[1,2,12],next:"afe-complete",summary:"ICU + TTM 32-36 x 24h if comatose, trend fibrinogen/TEG, watch AKI/ARDS/Sheehan, report to AFE Registry"},{id:"afe-complete",type:"result",module:6,title:"Amniotic Fluid Embolism Resuscitation Complete",body:`**Resuscitation goals achieved. Transition to ICU care.** [1][2]

**Before handoff, confirm:**
✓ Definitive airway secured, appropriate ventilator settings
✓ Hemodynamics stable on documented pressor regimen
✓ MTP products given — documented ratios, fibrinogen >150, platelets >50
✓ TXA dosed ×1 (±repeat), hemostasis achieved
✓ Uterus firm or packed; Foley in place; bladder not distended
✓ Neonatal team has infant — APGAR documented, disposition clear
✓ Imaging post-stabilization: CXR (ETT position, ARDS), bedside echo (RV/LV function)
✓ ICU bed, ECMO status if on support, continuous EEG if comatose
✓ **Code team debrief scheduled**
✓ **Family updated — both mother and infant status**

**Document clearly:**
• Time of symptom onset, arrest, ROSC, hysterotomy
• All drugs, doses, times
• All blood products (PRBC, FFP, platelets, cryo, fibrinogen)
• Decision points and team consensus moments
• **Report case to AFE Foundation registry** — improves epidemiology and future care`,recommendation:"Transfer to ICU. TTM 32–36 °C × 24 h if comatose. Trend labs q1–2 h. Watch AKI/ARDS/Sheehan/delayed DIC. Maternal psychiatry consult before discharge. Report to AFE Registry.",confidence:"definitive",citation:[1,2,3,12],summary:"ICU transition with complete handoff, registry report, family/team debrief"}],c=a.length,d=["Recognition","Resuscitation","Perimortem C/S","Pharmacologic Rx","Hemodynamic + DIC","Post-ROSC"],e=[{num:1,text:"Pacheco LD, Saade G, Hankins GDV, Clark SL. SMFM Clinical Guideline #9: Amniotic fluid embolism — diagnosis and management. Am J Obstet Gynecol. 2016;215(2):B16-24. PMID: 26987420. https://pubmed.ncbi.nlm.nih.gov/26987420/"},{num:2,text:"Combs CA, Montgomery DM, Toner LE, Dildy GA. SMFM Special Statement: Checklist for initial management of amniotic fluid embolism. Am J Obstet Gynecol. 2021;224(4):B29-32. PMID: 33417901. https://pubmed.ncbi.nlm.nih.gov/33417901/"},{num:3,text:"Pacheco LD, Clark SL, Klassen M, Hankins GDV. Amniotic fluid embolism: principles of early clinical management. Am J Obstet Gynecol. 2020;222(1):48-52. PMID: 31376394. https://pubmed.ncbi.nlm.nih.gov/31376394/"},{num:4,text:"Rezai S, Hughes AC, Larsen TB, et al. Atypical amniotic fluid embolism managed with a novel therapeutic regimen (A-O-K: atropine, ondansetron, ketorolac). Case Rep Obstet Gynecol. 2017;2017:8458375. PMID: 29430313. https://pubmed.ncbi.nlm.nih.gov/29430313/"},{num:5,text:"Clark SL, Hankins GDV, Dudley DA, Dildy GA, Porter TF. Amniotic fluid embolism: analysis of the national registry. Am J Obstet Gynecol. 1995;172(4 Pt 1):1158-69. PMID: 7726251."},{num:6,text:"Clark SL, Romero R, Dildy GA, et al. Proposed diagnostic criteria for the case definition of amniotic fluid embolism in research studies. Am J Obstet Gynecol. 2016;215(4):408-12. PMID: 27372270. https://pubmed.ncbi.nlm.nih.gov/27372270/"},{num:7,text:"Einav S, Kaufman N, Sela HY. Maternal cardiac arrest and perimortem caesarean delivery: evidence or expert-based? Resuscitation. 2012;83(10):1191-200. PMID: 22613275."},{num:8,text:"Rose CH, Faksh A, Traynor KD, Cabrera D, Arendt KW, Brost BC. Challenging the 4- to 5-minute rule: from perimortem cesarean to resuscitative hysterotomy. Am J Obstet Gynecol. 2015;213(5):653-6. PMID: 26212180. https://pubmed.ncbi.nlm.nih.gov/26212180/"},{num:9,text:"Jeejeebhoy FM, Zelop CM, Lipman S, et al. Cardiac Arrest in Pregnancy: AHA Scientific Statement. Circulation. 2015;132(18):1747-73. PMID: 26443610. https://pubmed.ncbi.nlm.nih.gov/26443610/"},{num:10,text:"WOMAN Trial Collaborators. Effect of early tranexamic acid administration on mortality, hysterectomy, and other morbidities in women with post-partum haemorrhage (WOMAN): an international, randomised, double-blind, placebo-controlled trial. Lancet. 2017;389(10084):2105-16. PMID: 28456509."},{num:11,text:"Leighton BL, Wall MH, Lockhart EM, Phillips LE, Zatta AJ. Use of recombinant factor VIIa in patients with amniotic fluid embolism: a systematic review of case reports. Anesthesiology. 2011;115(6):1201-8. PMID: 22037642."},{num:12,text:"Andonotopo W, Bachnas MA, et al. Amniotic fluid embolism: comprehensive review of diagnosis and management. J Perinat Med. 2025. PMID: 40842297. https://pubmed.ncbi.nlm.nih.gov/40842297/"},{num:13,text:"Pacheco LD, Clark SM, Bauer ME, Clark SL. Use of Atropine, Ondansetron, and Ketorolac in Suspected Amniotic Fluid Embolism. Obstet Gynecol. 2025;147(6):780-784. Cautions AGAINST A-O-K (case-report evidence only; risk of worsening coagulopathy, kidney injury, cardiac complications). DOI: 10.1097/AOG.0000000000006095."},{num:14,text:"NICE NG39. Major trauma: assessment and initial management. Recommendations 1.3.4–1.3.6 and 1.4.1–1.4.2. https://www.nice.org.uk/guidance/ng39/chapter/recommendations"},{num:15,text:"Panchal AR et al. Part 3: Adult Basic and Advanced Life Support: 2020 AHA Guidelines for CPR and ECC. Circulation. 2020;142(16 Suppl 2):S366-S468. PMID: 33081529."},{num:16,text:"Wigginton JG et al. Part 9: Adult Advanced Life Support: 2025 AHA Guidelines for CPR and ECC. Circulation. 2025;152(16 Suppl 2):S538-S577. PMID: 41122884."}];export{c as AFE_NODE_COUNT,a as AFE_NODES,d as AFE_MODULE_LABELS,b as AFE_CRITICAL_ACTIONS,e as AFE_CITATIONS};
