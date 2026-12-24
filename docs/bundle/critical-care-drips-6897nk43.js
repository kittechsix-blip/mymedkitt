import"./shared-qab3xfew.js";var a=[{text:"Norepinephrine is FIRST-LINE vasopressor for septic shock (SSC 2021/2026)",nodeId:"ccd-norepinephrine"},{text:"MAP target: 65 mmHg (younger) vs 60-65 mmHg (elderly >65 years) per SSC 2026",nodeId:"ccd-norepinephrine"},{text:"Vasopressin 0.04 U/min is FIXED dose - do NOT titrate",nodeId:"ccd-vasopressin"},{text:"Propofol infusion syndrome (PRIS): keep <50 mcg/kg/min (safe threshold; literature 67-83 is higher risk)",nodeId:"ccd-propofol"},{text:"Aortic dissection: esmolol FIRST (target HR <60, SBP <120), then add vasodilator",nodeId:"ccd-dissection"},{text:"DKA insulin: do NOT stop when glucose reaches 250 - reduce rate and add dextrose",nodeId:"ccd-insulin-dka"},{text:"Amiodarone max 2.2g/24h; lidocaine max 4.5 mg/kg (toxicity threshold)",nodeId:"ccd-amiodarone"}],b=["Overview & Selection","Vasopressors","Inotropes","Hypertensive Emergency","Sedation","Analgesia","Endocrine","Antiarrhythmics","Rate Control","Quick Reference"],c=[{id:"ccd-start",type:"question",module:1,title:"Critical Care Drips",body:`**Comprehensive ICU/ED Infusion Guide**

Evidence-based dosing for critically ill patients. Select the clinical scenario:

**Shock States:**
- Vasopressors (septic, distributive, hypovolemic)
- Inotropes (cardiogenic, RV failure)

**Hypertensive Emergencies:**
- Stroke, dissection, eclampsia, ACS protocols

**Sedation/Analgesia:**
- Propofol, dexmedetomidine, ketamine, opioids

**Endocrine:**
- DKA/HHS insulin, adrenal crisis, variceal bleeding

**Antiarrhythmics:**
- Amiodarone, lidocaine, rate control`,citation:[1,2],options:[{label:"Vasopressors (Shock)",next:"ccd-vasopressor-overview"},{label:"Inotropes (Low Output)",next:"ccd-inotrope-overview"},{label:"Hypertensive Emergency",next:"ccd-htn-overview"},{label:"Sedation",next:"ccd-sedation-overview"},{label:"Analgesia",next:"ccd-analgesia-overview"},{label:"Endocrine Emergencies",next:"ccd-endocrine-overview"},{label:"Antiarrhythmics",next:"ccd-antiarrhythmic-overview"},{label:"Quick Reference Table",next:"ccd-quick-reference"}],summary:"Comprehensive critical care drip guide: vasopressors, inotropes, sedation, analgesia, HTN, endocrine, antiarrhythmics"},{id:"ccd-vasopressor-overview",type:"question",module:2,title:"Vasopressor Selection",body:`**SSC 2021/2026 Guidelines for Septic Shock:**

**First-Line: Norepinephrine**
- Alpha-1 dominant + beta-1 moderate
- Fewer arrhythmias than dopamine
- Target MAP ≥65 mmHg (or 60-65 in elderly >65y per SSC 2026)

**SSC 2026 Updates:**
- Peripheral vasopressors OK to start (don't delay for central access)
- Septic shock + cardiac dysfunction: norepi OR epi as first-line

**Second-Line Options:**
- **Vasopressin 0.04 U/min** - catecholamine-sparing, fixed dose
- **Epinephrine** - if refractory to norepi + vasopressin

**Special Situations:**
- **Phenylephrine** - pure alpha, use if arrhythmias on norepi
- **Dopamine** - only if bradycardic hypotension

Select agent:`,citation:[1,2,3,16],options:[{label:"Norepinephrine (First-Line)",next:"ccd-norepinephrine"},{label:"Vasopressin (Adjunct)",next:"ccd-vasopressin"},{label:"Epinephrine (Refractory)",next:"ccd-epinephrine"},{label:"Phenylephrine (Pure Alpha)",next:"ccd-phenylephrine"},{label:"Dopamine (Bradycardic)",next:"ccd-dopamine"}],summary:"Norepinephrine first-line for septic shock; vasopressin adjunct; epinephrine for refractory"},{id:"ccd-norepinephrine",type:"info",module:2,title:"Norepinephrine (Levophed)",body:`**FIRST-LINE VASOPRESSOR - SEPTIC SHOCK**

**Mechanism:**
- Alpha-1 dominant (vasoconstriction)
- Beta-1 moderate (inotropy)
- Minimal beta-2 effects

**Dosing:**
- **Start:** 2-5 mcg/min (0.01-0.03 mcg/kg/min)
- **Titrate:** +2-5 mcg/min every 5-10 min
- **Target:** MAP ≥65 mmHg (or **60-65 mmHg in elderly >65y** per SSC 2026)
- **No absolute max** (refractory shock may need higher)

**Administration (SSC 2026):**
- **Peripheral OK to start** - don't delay for central access
- Peripheral acceptable at <20 mcg/min via antecubital or larger vein
- Central line preferred for prolonged/high-dose use
- Typical concentration: 16-128 mcg/mL

**Titration Protocol:**
- Check BP every 2-3 min during initial titration
- Once stable, check every 5 min
- If MAP remains below target despite escalating norepinephrine, add vasopressin rather than continuing to increase norepinephrine

**Advantages:**
- Fewer dysrhythmias vs dopamine
- Better outcomes than dopamine in septic shock`,citation:[1,2,3,16],options:[{label:"Add Vasopressin (Refractory)",next:"ccd-vasopressin"},{label:"Switch to Epinephrine",next:"ccd-epinephrine"},{label:"Back to Vasopressor Selection",next:"ccd-vasopressor-overview"}],summary:"Norepi: start 2-5 mcg/min, titrate by 2-5 q5-10min to MAP ≥65 (60-65 elderly); first-line septic shock"},{id:"ccd-vasopressin",type:"info",module:2,title:"Vasopressin (ADH)",body:`**CATECHOLAMINE-SPARING ADJUNCT**

**Mechanism:**
- V1 receptor agonist (vascular smooth muscle)
- Increases SVR without increasing PVR
- NO direct inotropy
- Non-catecholamine - works when catecholamines failing

**Dosing:**
- **FIXED DOSE: 0.04 U/min**
- **DO NOT TITRATE**
- Weight-independent
- Septic shock: limited data above 0.07 U/min (FDA label); the 0.1 U/min ceiling applies to post-cardiotomy shock only (monitor for ischemia)

**When to Add:**
- Patient on high-dose norepinephrine
- Goal: reduce norepinephrine requirement
- Vasodilation is primary problem

**Cautions:**
- Mesenteric ischemia
- Coronary vasoconstriction
- Digital ischemia (more than catecholamines)
- NO reversal agent for extravasation
- Prefer central line

**Key Point:** Add to norepi, don't replace`,citation:[2,3],options:[{label:"Add Epinephrine (Still Refractory)",next:"ccd-epinephrine"},{label:"Back to Vasopressor Selection",next:"ccd-vasopressor-overview"}],summary:"Vasopressin: FIXED 0.04 U/min - do NOT titrate; add to norepi as catecholamine-sparing agent"},{id:"ccd-epinephrine",type:"info",module:2,title:"Epinephrine (Adrenaline)",body:`**REFRACTORY SHOCK / ANAPHYLAXIS**

**Mechanism:** Dose-dependent receptor effects
- **Low dose (1-4 mcg/min):** Beta effects dominate (↑CO, ↓SVR)
- **Medium (5-10 mcg/min):** Mixed alpha/beta
- **High (>10 mcg/min):** Alpha effects dominate (↑SVR)

**Dosing:**
- **Start:** 1-4 mcg/min (0.01-0.04 mcg/kg/min)
- **Titrate:** +1-2 mcg/min every 20 min
- **Typical range:** 2-10 mcg/min
- **Max:** 0.5 mcg/kg/min

**Half-life:** ~2 minutes (extremely rapid)

**Indications:**
- **Anaphylaxis** (after IM epi)
- **Cardiac arrest** (VF/pVT/asystole)
- **Refractory shock** on max norepi + vasopressin
- **Severe bradycardia** with hypotension

**Cautions:**
- High doses increase myocardial O2 demand
- Worsens post-resuscitation myocardial dysfunction
- Arrhythmogenic at high doses`,citation:[1,2],options:[{label:"Back to Vasopressor Selection",next:"ccd-vasopressor-overview"},{label:"Consider Inotropes",next:"ccd-inotrope-overview"}],summary:"Epinephrine: start 1-4 mcg/min, titrate +1-2 q20min; dose-dependent alpha/beta effects"},{id:"ccd-phenylephrine",type:"info",module:2,title:"Phenylephrine (Neosynephrine)",body:`**PURE ALPHA-1 AGONIST**

**Mechanism:**
- Exclusively alpha-1 adrenergic
- Pure vasoconstriction, no direct inotropy
- NO beta effects

**Dosing:**
- **Start:** 0.5 mcg/kg/min (about 35 mcg/min for 70 kg), no bolus
- **Range:** 0.5-6 mcg/kg/min, titrate to MAP goal
- **Max:** 6 mcg/kg/min (no significant further BP rise above this)
- **Maintenance:** 40-80 mcg/min (taper once BP controlled)
- **Push-dose:** 100 mcg boluses PRN

**Indications:**
- Norepinephrine-induced arrhythmias
- High cardiac output + hypotension (pure distributive)
- Adjunct to vasopressin/inotropes

**Cautions:**
- **Reflex bradycardia** - can decrease CO
- Mesenteric/renal/coronary ischemia risk
- Peripheral tissue necrosis (central line preferred)

**When to Use:**
- Patient tachycardic on norepinephrine
- Arrhythmias limiting norepi dose
- Pure vasodilation without cardiac dysfunction`,citation:[2],options:[{label:"Back to Vasopressor Selection",next:"ccd-vasopressor-overview"}],summary:"Phenylephrine: pure alpha-1; start 100-200 mcg/min, maintain 40-80 mcg/min; causes reflex bradycardia"},{id:"ccd-dopamine",type:"info",module:2,title:"Dopamine",body:`**DOSE-DEPENDENT EFFECTS - NOT FIRST-LINE**

**SCCM 2021: Recommends AGAINST dopamine as first-line** (more arrhythmogenic than norepi)

**Mechanism:** Dose-dependent receptors
- **Low (2-5 mcg/kg/min):** DA effects (splanchnic vasodilation)
- **Medium (5-10 mcg/kg/min):** Beta-1 (↑CO, ↑HR, ↑SVR)
- **High (>15 mcg/kg/min):** Alpha-1 (pure vasoconstriction)

**Dosing:**
- **Start:** 2-5 mcg/kg/min
- **Titrate:** q5-10 min as needed
- **Max:** 20 mcg/kg/min

**Limited Indications:**
- **Bradycardic hypotension** (best use case)
- When arrhythmias are not a concern

**Why Avoid:**
- More arrhythmogenic than norepinephrine
- Worse outcomes in septic shock trials
- "Renal-dose dopamine" is a myth - no benefit proven`,citation:[1,2],options:[{label:"Use Norepinephrine Instead",next:"ccd-norepinephrine"},{label:"Back to Vasopressor Selection",next:"ccd-vasopressor-overview"}],summary:"Dopamine: NOT first-line (more arrhythmias); reserve for bradycardic hypotension only"},{id:"ccd-inotrope-overview",type:"question",module:3,title:"Inotrope Selection",body:`**For Cardiogenic Shock / Low Output States**

**Dobutamine:**
- Beta-1/beta-2 agonist
- ↑Contractility, ↑HR, causes vasodilation
- Risk: hypotension, tachycardia

**Milrinone:**
- PDE-3 inhibitor ("inodilator")
- ↑Contractility + vasodilation
- Better for RV failure, pulmonary HTN
- Fewer arrhythmias than dobutamine

**Key Difference:**
- Milrinone: 32.8% significant arrhythmias
- Dobutamine: 62.9% significant arrhythmias

Select agent:`,citation:[4,5],options:[{label:"Dobutamine",next:"ccd-dobutamine"},{label:"Milrinone",next:"ccd-milrinone"},{label:"Back to Overview",next:"ccd-start"}],summary:"Cardiogenic shock inotropes: dobutamine (beta agonist) vs milrinone (PDE-3 inhibitor, fewer arrhythmias)"},{id:"ccd-dobutamine",type:"info",module:3,title:"Dobutamine",body:`**BETA-1/BETA-2 AGONIST INOTROPE**

**Mechanism:**
- Beta-1 dominant (↑contractility, ↑HR, ↑CO)
- Beta-2 secondary (peripheral vasodilation)
- Minimal alpha effects

**Dosing:**
- **Start:** 2.5-5 mcg/kg/min
- **Titrate:** +2.5 mcg/kg/min increments
- **Max:** 20+ mcg/kg/min (titrate to effect)

**Indications:**
- Cardiogenic shock (with hypotension)
- Low output heart failure
- When norepinephrine alone insufficient

**Cautions:**
- Tachycardia and arrhythmias (especially >10 mcg/kg/min)
- Worsens myocardial ischemia in CAD
- Peripheral vasodilation may worsen hypotension
- Often needs norepinephrine alongside

**Clinical Pearl:**
- If patient becomes MORE hypotensive, switch to milrinone or add vasopressor`,citation:[4,5],options:[{label:"Switch to Milrinone",next:"ccd-milrinone"},{label:"Add Vasopressor",next:"ccd-vasopressor-overview"},{label:"Back to Inotrope Selection",next:"ccd-inotrope-overview"}],summary:"Dobutamine: start 2.5-5 mcg/kg/min, max 20; beta agonist causes tachycardia and hypotension"},{id:"ccd-milrinone",type:"info",module:3,title:"Milrinone (Primacor)",body:`**PDE-3 INHIBITOR - "INODILATOR"**

**Mechanism:**
- Phosphodiesterase-3 inhibitor
- ↑Inotropy (independent of adrenergic receptors)
- ↑Lusitropy (diastolic function)
- Peripheral vasodilation (↓afterload/PVR)

**Dosing:**
- **NO loading dose** (hypotension risk)
- **Start:** 0.25 mcg/kg/min
- **Titrate:** +0.125-0.25 mcg/kg/min every 5-15 min
- **Range:** 0.25-0.75 mcg/kg/min
- **Max:** 1.13 mcg/kg/min

**Indications:**
- Cardiogenic shock with elevated SVR
- Acute heart failure with elevated afterload
- **RV dysfunction / pulmonary HTN** (preferred)
- Septic shock (not first-line)

**Advantages vs Dobutamine:**
- Fewer arrhythmias (32.8% vs 62.9%)
- Better for pulmonary hypertension
- No increase in myocardial O2 demand

**Caution:** More hypotension than dobutamine`,citation:[4,5],options:[{label:"Add Vasopressor",next:"ccd-vasopressor-overview"},{label:"Back to Inotrope Selection",next:"ccd-inotrope-overview"}],summary:"Milrinone: start 0.25 mcg/kg/min (no bolus), max 0.75; fewer arrhythmias, good for RV/pulm HTN"},{id:"ccd-htn-overview",type:"question",module:4,title:"Hypertensive Emergency",body:`**General Principle:** Reduce MAP by 20-25% over first hour using short-acting, titratable IV agents.

**Condition-Specific Targets:**

**Aortic Dissection:**
- SBP <120, HR <60 ASAP
- Esmolol FIRST, then vasodilator

**Acute Ischemic Stroke (tPA candidate):**
- SBP <185, DBP <110
- Nicardipine or labetalol

**Eclampsia/Preeclampsia:**
- SBP <160, DBP <110
- Labetalol or hydralazine

**ACS with Hypertension:**
- Reduce afterload, preserve coronary flow
- Nicardipine or nitroglycerin

Select clinical scenario:`,citation:[6,7],options:[{label:"Aortic Dissection",next:"ccd-dissection"},{label:"Stroke (tPA candidate)",next:"ccd-stroke-htn"},{label:"Eclampsia",next:"ccd-eclampsia"},{label:"ACS with HTN",next:"ccd-acs-htn"},{label:"General HTN Emergency",next:"ccd-htn-agents"}],summary:"HTN emergency: reduce MAP 20-25% over 1h; specific targets for dissection, stroke, eclampsia"},{id:"ccd-dissection",type:"info",module:4,title:"Aortic Dissection Protocol",body:`**TARGET: SBP <120 mmHg (or lowest BP that maintains end-organ perfusion), HR 60-80 bpm ASAP**

Goal: Reduce dP/dt (aortic shear stress)

**STEP 1: BETA-BLOCKER FIRST**

**Esmolol (preferred - ultra-short acting):**
- Load: 500-1000 mcg/kg over 1 min
- Infusion: 50 mcg/kg/min, titrate to 200-300 mcg/kg/min
- Onset: 60 seconds
- Duration: 10-20 min (if problems, wears off fast)

**Labetalol (alternative):**
- 20 mg IV bolus, then 20-80 mg q10min (max 300mg)
- OR infusion 1-3 mg/min

**STEP 2: ADD VASODILATOR IF BP STILL ELEVATED**

**After HR controlled (<60):**
- Nicardipine 5-15 mg/hr OR
- Nitroprusside 0.3-2 mcg/kg/min (with beta-blocker!)

**CRITICAL:** Never give vasodilator alone (reflex tachycardia worsens dissection)`,citation:[6,7],options:[{label:"Esmolol Details",next:"ccd-esmolol"},{label:"Nicardipine Details",next:"ccd-nicardipine"},{label:"Back to HTN Overview",next:"ccd-htn-overview"}],summary:"Dissection: esmolol FIRST (HR <60), then add nicardipine/nitroprusside; NEVER vasodilator alone"},{id:"ccd-stroke-htn",type:"info",module:4,title:"Stroke HTN Management",body:`**tPA CANDIDATE: SBP <185, DBP <110**

**First-Line: Nicardipine**
- Start: 5 mg/hr
- Titrate: +2.5 mg/hr every 5 min
- Max: 15 mg/hr
- 91.7% reach target in 30 min

**Alternative: Labetalol**
- 10-20 mg IV push over 1-2 min
- Can repeat or start infusion
- 82.5% reach target in 30 min

**Post-tPA Goals:**
- Maintain BP <180/105 for 24 hours
- Avoid excessive reduction (worsens ischemia)

**Non-tPA Candidate:**
- Only treat if BP >220/120
- Or with end-organ damage
- Reduce by 15% over 24 hours

**WARNING:** Do NOT over-correct BP in stroke (worsens penumbral perfusion)`,citation:[6,7],options:[{label:"Nicardipine Details",next:"ccd-nicardipine"},{label:"Labetalol Details",next:"ccd-labetalol"},{label:"Back to HTN Overview",next:"ccd-htn-overview"}],summary:"Stroke tPA: SBP <185, DBP <110; nicardipine preferred (faster to goal); avoid over-correction"},{id:"ccd-eclampsia",type:"info",module:4,title:"Eclampsia/Preeclampsia",body:`**TARGET: SBP <160, DBP <110**
(Less aggressive than other HTN emergencies)

**First-Line: Labetalol**
- 20 mg IV bolus
- Then 20-80 mg q10min (max 300 mg cumulative)
- OR infusion 1-2 mg/min
- Safe in pregnancy

**Alternative: Hydralazine**
- 5-10 mg IV q20-30min
- Onset 10-20 min (less predictable)
- Max cumulative 20 mg IV; if BP still severe, switch to labetalol or nifedipine
- Traditional choice but slower onset

**Second-Line: Nifedipine (oral)**
- 10-20 mg PO q20-30min
- Immediate-release formulation
- Can use if IV access difficult

**AVOID in Pregnancy:**
- ACE inhibitors, ARBs (fetal toxicity)
- Nitroprusside (cyanide crosses placenta)

**Don't forget:** Magnesium sulfate for seizure prophylaxis`,citation:[6,7],options:[{label:"Labetalol Details",next:"ccd-labetalol"},{label:"Back to HTN Overview",next:"ccd-htn-overview"}],summary:"Eclampsia: SBP <160, DBP <110; labetalol or hydralazine; AVOID ACE-I, ARBs, nitroprusside"},{id:"ccd-acs-htn",type:"info",module:4,title:"ACS with Hypertension",body:`**GOAL: Reduce afterload while preserving coronary perfusion**

**Preferred Agents:**

**Nicardipine:**
- Preserves/increases coronary blood flow
- Start 5 mg/hr, titrate to 15 mg/hr
- No reflex tachycardia

**Nitroglycerin:**
- Increases coronary blood flow
- Reduces preload (helpful if pulmonary edema)
- Start 5-10 mcg/min, titrate to effect
- Tolerance develops >12-24h continuous

**Esmolol (if tachycardic):**
- Negative inotrope = beneficial in ACS
- Load 500 mcg/kg, then 50-200 mcg/kg/min

**AVOID:**
- Hydralazine (reflex tachycardia worsens ischemia)
- Nitroprusside (coronary steal phenomenon)`,citation:[6,7],options:[{label:"Nicardipine Details",next:"ccd-nicardipine"},{label:"Nitroglycerin Details",next:"ccd-nitroglycerin"},{label:"Back to HTN Overview",next:"ccd-htn-overview"}],summary:"ACS HTN: nicardipine or nitroglycerin (preserve coronary flow); avoid hydralazine, nitroprusside"},{id:"ccd-htn-agents",type:"question",module:4,title:"HTN Emergency Agents",body:`**Titratable IV Antihypertensives**

**Fastest to Goal:**
- **Nicardipine:** 91.7% at target in 30 min
- **Labetalol:** 82.5% at target in 30 min

**Ultra-Short Acting:**
- **Clevidipine:** Onset 1-4 min, offset 5-15 min
- **Esmolol:** Onset 60 sec, offset 10-20 min

**Traditional:**
- **Nitroprusside:** Potent but cyanide toxicity risk
- **Nitroglycerin:** Best for pulmonary edema/ACS
- **Hydralazine:** Pregnancy, unpredictable

Select agent for details:`,citation:[6,7],options:[{label:"Nicardipine",next:"ccd-nicardipine"},{label:"Labetalol",next:"ccd-labetalol"},{label:"Esmolol",next:"ccd-esmolol"},{label:"Clevidipine",next:"ccd-clevidipine"},{label:"Nitroprusside",next:"ccd-nitroprusside"},{label:"Nitroglycerin",next:"ccd-nitroglycerin"}],summary:"HTN agents: nicardipine fastest to goal; clevidipine/esmolol ultra-short; nitroprusside has toxicity"},{id:"ccd-nicardipine",type:"info",module:4,title:"Nicardipine (Cardene)",body:`**DIHYDROPYRIDINE CCB - MOST COMMONLY RECOMMENDED**

**Mechanism:** Selective arteriolar vasodilation, reduces SVR/afterload

**Dosing:**
- **Start:** 5 mg/hr IV infusion
- **Titrate:** +2.5 mg/hr every 5 minutes
- **Range:** 5-15 mg/hr
- **Max:** 15 mg/hr
- **Onset:** 10-15 min
- **Duration:** 3-8 hours

**Advantages:**
- **Fastest to goal** (91.7% at target in 30 min)
- Preserves/increases coronary blood flow
- No reflex tachycardia
- Safe in MI, heart failure

**Cautions:**
- Avoid in severe LV dysfunction (aggressive afterload reduction)

**Clinical Pearl:** Start at 5, bump to 7.5 after 5 min, then 10 if needed. Most patients controlled at 10-15 mg/hr.`,citation:[6,7],options:[{label:"Back to HTN Agents",next:"ccd-htn-agents"},{label:"Back to HTN Overview",next:"ccd-htn-overview"}],summary:"Nicardipine: start 5 mg/hr, titrate +2.5 q5min, max 15; fastest to goal, preserves coronary flow"},{id:"ccd-labetalol",type:"info",module:4,title:"Labetalol (Normodyne)",body:`**COMBINED ALPHA/BETA BLOCKER**

**Mechanism:** Beta-blockade (HR/CO control) + alpha-blockade (vasodilation)

**IV Push Dosing:**
- **Start:** 20 mg IV over 2 min
- **Repeat:** 20-80 mg q10min
- **Max cumulative:** 300 mg
- **Onset:** 2-5 min, peak 5-15 min
- **Duration:** 2-4 hours

**IV Infusion:**
- 1-2 mg/min, titrate to effect
- Range: 1-3 mg/min
- Max: 3 mg/kg/h

**Best Uses:**
- Aortic dissection (dual alpha/beta = reduces dP/dt)
- Eclampsia/pregnancy (safe)
- HTN with tachycardia

**Avoid:**
- Asthma/COPD (beta-blockade)
- Severe bradycardia/heart block
- Acute MI with cardiogenic shock`,citation:[6,7],options:[{label:"Back to HTN Agents",next:"ccd-htn-agents"},{label:"Back to HTN Overview",next:"ccd-htn-overview"}],summary:"Labetalol: 20mg IV bolus, repeat q10min (max 300mg); OR infusion 1-3 mg/min; safe in pregnancy"},{id:"ccd-esmolol",type:"info",module:4,title:"Esmolol (Brevibloc)",body:`**ULTRA-SHORT ACTING BETA-1 BLOCKER**

**Mechanism:** Rapid beta-1 blockade (reduces HR, contractility, dP/dt)

**Dosing:**
- **Load:** 500-1000 mcg/kg over 1 min
- **Infusion:** 50 mcg/kg/min, titrate up
- **Range:** 50-300 mcg/kg/min
- **Onset:** 60 seconds
- **Duration:** 10-20 min (esterase metabolism)

**Best Uses:**
- **Aortic dissection** (DRUG OF CHOICE)
- Perioperative HTN/tachycardia
- ACS with HTN/tachycardia
- Thyroid storm

**Key Advantage:**
- Ultra-short half-life allows rapid titration
- If complications occur, wears off in 10-20 min
- No accumulation even with prolonged infusion

**Avoid:**
- Asthma/severe COPD
- Severe bradycardia/AV block`,citation:[6,7],options:[{label:"Back to HTN Agents",next:"ccd-htn-agents"},{label:"Aortic Dissection Protocol",next:"ccd-dissection"}],summary:"Esmolol: load 500-1000 mcg/kg, infuse 50-300 mcg/kg/min; ultra-short acting, ideal for dissection"},{id:"ccd-clevidipine",type:"info",module:4,title:"Clevidipine (Cleviprex)",body:`**ULTRA-SHORT ACTING CCB**

**Mechanism:** Rapid arteriolar vasodilation (selective vascular smooth muscle)

**Dosing:**
- **Start:** 1-2 mg/hr
- **Titrate:** DOUBLE every 90 seconds until approaching goal
- **Maintenance:** 4-6 mg/hr typical
- **Max:** 32 mg/hr (rarely needed)
- **Onset:** 1-4 minutes
- **Offset:** 5-15 minutes

**Advantages:**
- **Fastest onset/offset** of all IV agents
- No cyanide/thiocyanate toxicity
- Better BP control than nitroglycerin
- Lower mortality than nitroprusside

**Cautions:**
- Lipid emulsion formulation (pancreatitis if TG >1000)
- **Contraindicated:** Egg/soy allergy; defective lipid metabolism (pathologic hyperlipemia, lipoid nephrosis, acute pancreatitis with hyperlipidemia); severe aortic stenosis
- **Lipid load limit:** no more than 1000 mL (average 21 mg/hr) per 24 h; most patients need 16 mg/hr or less
- More expensive than alternatives

**Clinical Pearl:** Great rescue agent when other drugs failing - can double dose every 90 sec`,citation:[6,7],options:[{label:"Back to HTN Agents",next:"ccd-htn-agents"}],summary:"Clevidipine: start 1-2 mg/hr, double q90sec; ultra-fast onset/offset; lipid formulation (egg allergy CI)"},{id:"ccd-nitroprusside",type:"info",module:4,title:"Nitroprusside (Nipride)",body:`**DIRECT VASODILATOR - CYANIDE TOXICITY RISK**

**Mechanism:** Releases NO, causing arterial + venous dilation

**Dosing:**
- **Start:** 0.3-0.5 mcg/kg/min
- **Titrate:** +0.5 mcg/kg/min q2-3 min
- **Range:** 0.5-2 mcg/kg/min
- **Max:** 10 mcg/kg/min
- **Onset:** <1 minute
- **Offset:** 1-3 minutes

**TOXICITY - CRITICAL:**
- **Cyanide toxicity:** accumulates at any rate above ~2 mcg/kg/min; there is no safe time window. Buffering is exhausted after ~500 mcg/kg total (under 1 hour at 10 mcg/kg/min). Never run 10 mcg/kg/min for more than 10 minutes; if BP is not controlled by then, stop and switch agents
- **Thiocyanate toxicity:** Prolonged use (>1 week) or renal failure
- **Signs:** Agitation, seizures, tachycardia, metabolic acidosis

**Limited Indications:**
- Acute decompensated HF with HTN
- Hypertensive encephalopathy
- Dissection (ONLY with beta-blocker!)

**Many institutions phasing out** in favor of nicardipine/clevidipine`,citation:[6,7],options:[{label:"Use Nicardipine Instead",next:"ccd-nicardipine"},{label:"Back to HTN Agents",next:"ccd-htn-agents"}],summary:"Nitroprusside: start 0.3 mcg/kg/min, max 10; CYANIDE TOXICITY >2 mcg/kg/min x 4h; avoid if possible"},{id:"ccd-nitroglycerin",type:"info",module:4,title:"Nitroglycerin (IV)",body:`**ORGANIC NITRATE - BEST FOR ACS/PULM EDEMA**

**Mechanism:**
- Primarily venous dilation (↓preload)
- Higher doses: arteriolar dilation
- Preserves/increases coronary blood flow

**Dosing:**
- **Start:** 5-10 mcg/min
- **Titrate:** +5-10 mcg/min q3-5 min
- **Range:** 20-50 mcg/min typical
- **Max:** 100+ mcg/min possible
- **Onset:** 1-3 min
- **Duration:** 5-10 min

**Best Uses:**
- HTN with acute pulmonary edema
- Acute MI with HTN/ischemia
- Acute heart failure with HTN

**Limitations:**
- Tolerance develops with continuous >12-24h
- Variable response (some nitrate-resistant)
- Less effective for pure afterload reduction vs nicardipine

**Caution:** Avoid if recent PDE-5 inhibitor (sildenafil, etc.) - severe hypotension`,citation:[6,7],options:[{label:"Back to HTN Agents",next:"ccd-htn-agents"}],summary:"Nitroglycerin: start 5-10 mcg/min, titrate q3-5min; best for ACS/pulm edema; tolerance >12-24h"},{id:"ccd-sedation-overview",type:"question",module:5,title:"ICU Sedation",body:`**Modern Approach: Light Sedation Preferred**

Target RASS -1 to 0 (unless paralyzed/specific indication)

**Agent Selection:**

**Propofol:**
- Rapid on/off, allows neuro checks
- Risk: PRIS if >50 mcg/kg/min or >4-7 days
- Hypotension common

**Dexmedetomidine:**
- NO respiratory depression
- Can continue through extubation
- Lower delirium than propofol
- Limit to 5 days (tachyphylaxis)

**Ketamine:**
- Preserves BP (hemodynamically unstable)
- Preserves respiratory drive
- Good for sepsis/shock

**Midazolam:**
- Falling out of favor (metabolite accumulation)
- Reserve when others unavailable

Select agent:`,citation:[8,9,10],options:[{label:"Propofol",next:"ccd-propofol"},{label:"Dexmedetomidine",next:"ccd-dexmedetomidine"},{label:"Ketamine",next:"ccd-ketamine"},{label:"Midazolam",next:"ccd-midazolam"}],summary:"ICU sedation: propofol (rapid on/off), dex (no resp depression), ketamine (preserves BP), avoid midazolam"},{id:"ccd-propofol",type:"info",module:5,title:"Propofol (Diprivan)",body:`**GABA-A AGONIST - RAPID ON/OFF**

**Dosing:**
- **Start:** 5 mcg/kg/min
- **Titrate:** +5 mcg/kg/min q5-10 min to target RASS
- **Range:** 5-50 mcg/kg/min
- **MAX:** 50 mcg/kg/min (SAFE THRESHOLD)
- **Onset:** <60 sec
- **Offset:** 5-15 min

**Advantages:**
- Rapid wake-up for neuro checks
- Anticonvulsant properties
- Anti-inflammatory

**PROPOFOL INFUSION SYNDROME (PRIS):**
- **Literature threshold:** 67-83 mcg/kg/min
- **Safe practice threshold:** <50 mcg/kg/min (more conservative)
- **Duration:** Risk increases >48h; limit to <4-7 days
- Can occur at lower doses with prolonged use (case reports at 1.3 mg/kg/hr)
- Signs: Severe metabolic acidosis, rhabdo, hyperkalemia, arrhythmias, cardiac collapse
- Mortality up to 85%
- **Prevention:** Stay <50 mcg/kg/min + limit duration <48-72h when possible

**Cautions:**
- Hypotension (direct myocardial depression)
- Hypertriglyceridemia (lipid emulsion: 0.1 g fat/mL = 1.1 kcal/mL)
- Egg lecithin (egg allergy contraindicated)`,citation:[8,9],options:[{label:"Switch to Dexmedetomidine",next:"ccd-dexmedetomidine"},{label:"Switch to Ketamine",next:"ccd-ketamine"},{label:"Back to Sedation Overview",next:"ccd-sedation-overview"}],summary:"Propofol: 5-50 mcg/kg/min (safe threshold); PRIS risk >48h duration; rapid on/off but hypotension"},{id:"ccd-dexmedetomidine",type:"info",module:5,title:"Dexmedetomidine (Precedex)",body:`**ALPHA-2 AGONIST - NO RESPIRATORY DEPRESSION**

**Dosing:**
- **Loading:** 0.5-1 mcg/kg over 10 min (optional - causes hypotension)
- **Better:** Start infusion at 1-1.4 mcg/kg/hr, titrate down
- **Range:** 0.3-1.4 mcg/kg/hr
- **Onset:** 5-15 min
- **Max duration:** 5 days (delirium risk if prolonged)

**Advantages:**
- **NO respiratory depression** (ideal for neuro checks)
- Maintains airway reflexes, patient arousable
- Analgesic properties (opioid-sparing)
- **Can continue through extubation**
- Lower delirium vs propofol

**Cautions:**
- Hypotension and bradycardia (especially with bolus)
- **Skip bolus in unstable patients**
- Hypertension possible at high rates (biphasic)
- Tachyphylaxis with prolonged use
- Limit to 5 days for maintenance

**Clinical Pearl:** Start high, titrate down (avoids bolus hypotension)`,citation:[8,9,10],options:[{label:"Back to Sedation Overview",next:"ccd-sedation-overview"}],summary:"Dexmedetomidine: 0.3-1.4 mcg/kg/hr (skip bolus if unstable); NO respiratory depression; limit 5 days"},{id:"ccd-ketamine",type:"info",module:5,title:"Ketamine (Ketalar)",body:`**NMDA ANTAGONIST - PRESERVES BP**

**Mechanism:**
- NMDA receptor antagonist
- Maintains catecholamine levels (sympathomimetic)
- Unique preserved hemodynamics

**Dosing:**
- **Low-dose sedation:** 0.1-0.3 mg/kg/hr
- **Standard range:** 1-2 mg/kg/hr
- **High-dose/refractory:** 1-5 mg/kg/hr
- **Onset:** <1 min
- **Duration:** 15-30 min per dose

**Advantages:**
- **PRESERVES/INCREASES BP** (unlike propofol/dex)
- **Preserves respiratory drive**
- Analgesia + sedation (opioid-sparing)
- Less hypotension: 34.6% vs 63.5% (propofol/dex)
- Excellent for hemodynamically unstable/septic patients

**Cautions:**
- Dissociation/hallucinations
- Increased salivation (may need antisialagogue)
- Avoid in ACS (increased catecholamines)
- ICP may increase (use cautiously in head injury)

**Combinations:**
- **Ketofol:** Ketamine + propofol 1:1 (hemodynamic stability)
- **Ketamine + Dex:** Reduces dissociative effects`,citation:[8,9,10],options:[{label:"Back to Sedation Overview",next:"ccd-sedation-overview"}],summary:"Ketamine: 0.1-2 mg/kg/hr; PRESERVES BP and respiratory drive; ideal for sepsis/shock sedation"},{id:"ccd-midazolam",type:"info",module:5,title:"Midazolam (Versed)",body:`**BENZODIAZEPINE - FALLING OUT OF FAVOR**

**Dosing:**
- **Load:** 10-50 mcg/kg (optional)
- **Infusion:** 0.02-0.1 mg/kg/hr (usual 1-7 mg/hr)
- **Onset:** 1-3 min
- **Duration:** 15-80 min (highly variable)

**Why Avoid as First-Line:**
- **Metabolite accumulation** in renal failure (half-life 7.6-13h in ARF)
- Delayed emergence with prolonged infusions
- Tolerance develops rapidly
- Withdrawal possible with abrupt stop
- Active metabolites prolong effects

**Advantages:**
- Reversible with flumazenil
- Anxiolytic
- Relatively cheap

**Modern Use:**
- Reserve for propofol/dex unavailable or contraindicated
- Avoid in acute renal failure
- Avoid for prolonged sedation (>24-48h)

**Reversal:** Flumazenil 0.2 mg IV over 15 sec, repeat 0.2 mg q1min to max 1 mg total; if resedation, may repeat q20min (max 1 mg at a time, 3 mg in any 1 hr). Seizure risk after long-term benzodiazepine sedation: avoid routine reversal after prolonged infusion.`,citation:[8,9],options:[{label:"Use Dexmedetomidine Instead",next:"ccd-dexmedetomidine"},{label:"Back to Sedation Overview",next:"ccd-sedation-overview"}],summary:"Midazolam: 1-7 mg/hr; avoid as first-line (metabolite accumulation, delayed emergence); reversible"},{id:"ccd-analgesia-overview",type:"question",module:6,title:"ICU Analgesia",body:`**Analgesia-First Approach**

Start with PRN analgesia, reserve infusions for refractory pain.

**Agent Selection:**

**Fentanyl (preferred):**
- Fastest onset (<1 min)
- NO active metabolites (renal-safe)
- Most commonly used (83.7% of vented patients)

**Hydromorphone:**
- Alternative to fentanyl
- No active metabolites
- Slower onset (10-15 min)

**Morphine:**
- AVOID in renal failure (active metabolites)
- AVOID continuous infusions
- Histamine release → hypotension

**Equianalgesic:**
100 mcg fentanyl = 10 mg morphine = 1.5 mg hydromorphone

Select agent:`,citation:[8,9],options:[{label:"Fentanyl",next:"ccd-fentanyl"},{label:"Hydromorphone",next:"ccd-hydromorphone"},{label:"Back to Overview",next:"ccd-start"}],summary:"ICU analgesia: fentanyl preferred (fast, renal-safe); avoid morphine infusions (metabolite toxicity)"},{id:"ccd-fentanyl",type:"info",module:6,title:"Fentanyl Infusion",body:`**SYNTHETIC OPIOID - ICU PREFERRED**

**Potency:** 80-100x morphine
100 mcg fentanyl = 10 mg morphine IV

**Dosing:**
- **PRN bolus:** 25-200 mcg IV q30-60min
- **Infusion:** 50-150 mcg/hr (typical range)
- **Onset:** <1 minute
- **Duration:** 30-60 min per bolus

**Advantages:**
- **Fastest onset** of opioids
- **NO active metabolites** (safe in renal failure)
- Minimal histamine release
- No accumulation even with prolonged infusion
- Preferred in renal failure

**Cautions:**
- Not for opioid-naive (start with bolus, assess)
- Respiratory depression (requires vent or close monitoring)
- Bradycardia (mu-opioid effect)
- Tolerance develops with prolonged use

**Clinical Pearl:** 83.7% of mechanically ventilated patients receive fentanyl`,citation:[8,9],options:[{label:"Back to Analgesia Overview",next:"ccd-analgesia-overview"}],summary:"Fentanyl: 50-150 mcg/hr infusion; fastest onset, NO active metabolites, safe in renal failure"},{id:"ccd-hydromorphone",type:"info",module:6,title:"Hydromorphone (Dilaudid)",body:`**SYNTHETIC OPIOID - FENTANYL ALTERNATIVE**

**Potency:** 5-7x morphine
1.5 mg hydromorphone = 10 mg morphine = 100 mcg fentanyl

**Dosing:**
- **PRN bolus:** 0.3-2 mg IV q1-2h
- **Infusion:** 0.2-1 mg/hr
- **Onset:** 10-15 min (slower than fentanyl)
- **Duration:** 3-4 hours

**Advantages:**
- Excellent analgesia
- NO active metabolites (safe in renal failure)
- Can substitute for fentanyl allergy

**Cautions:**
- Slower onset than fentanyl (10-15 min vs <1 min)
- Respiratory depression
- Tolerance develops

**Comparison to Fentanyl:**
- No demonstrated advantage in reducing vent days
- No difference in ICU length of stay
- Use based on preference or fentanyl intolerance`,citation:[8,9],options:[{label:"Back to Analgesia Overview",next:"ccd-analgesia-overview"}],summary:"Hydromorphone: 0.2-1 mg/hr infusion; fentanyl alternative, slower onset, no active metabolites"},{id:"ccd-endocrine-overview",type:"question",module:7,title:"Endocrine Emergencies",body:`**Critical Care Endocrine Drips**

**DKA/HHS:**
- Insulin infusion protocols
- When to reduce rate (glucose 250)
- Transition to subcutaneous

**Adrenal Crisis:**
- Hydrocortisone 100 mg IV bolus
- 200 mg/24h replacement

**Variceal Bleeding:**
- Octreotide infusion
- Reduces splanchnic blood flow

Select condition:`,citation:[11,12],options:[{label:"DKA/HHS Insulin Protocol",next:"ccd-insulin-dka"},{label:"Adrenal Crisis",next:"ccd-adrenal-crisis"},{label:"Variceal Bleeding (Octreotide)",next:"ccd-octreotide"}],summary:"Endocrine emergencies: DKA insulin drip, adrenal crisis hydrocortisone, variceal octreotide"},{id:"ccd-insulin-dka",type:"info",module:7,title:"DKA Insulin Protocol",body:`**DIABETIC KETOACIDOSIS INSULIN DRIP**

**Starting:**
- Bolus: 0.1 U/kg IV (optional, can omit)
- **Infusion: 0.1 U/kg/hr** (range 0.07-0.14)
- Max for nursing: 15 U/hr (notify provider if higher needed)

**Titration Goal:**
- Glucose drop: 50-70 mg/dL/hr
- Too fast → reduce rate
- Not dropping → increase q1-2h

**WHEN GLUCOSE REACHES 250:**
- **DO NOT STOP INSULIN** (need to clear ketoacidosis)
- Reduce rate to 0.05 U/kg/hr
- Add D5-1/2 NS at 150 mL/hr

**DKA Resolution Criteria:**
- pH >7.3
- Anion gap ≤12
- Bicarb ≥18 mEq/L OR BHB <0.6 mmol/L

**Transition to SQ:**
- Estimate: (current U/hr) x 24 = daily SQ dose
- Give first SQ dose, continue drip 1-2h overlap
- Stop drip 2h after SQ given

**CRITICAL - POTASSIUM (2024 ADA consensus):**
- **HOLD insulin if K ≤3.5 mmol/L** — give KCl 10 mmol/hr first, start insulin only once K is above 3.5 (insulin drives K intracellularly → fatal hypokalemia/arrhythmia)
- Start K replacement once serum K <5.0 mmol/L; target 4-5 mmol/L
- Recheck K at baseline, 2h after insulin, then q4h
- Total-body K deficit 3-6 mmol/kg even when serum K looks normal/high`,citation:[11],options:[{label:"Back to Endocrine Overview",next:"ccd-endocrine-overview"}],summary:"DKA: insulin 0.1 U/kg/hr; at glucose 250 REDUCE rate (don't stop) + add dextrose; HOLD insulin if K ≤3.5 (2024 ADA), KCl first"},{id:"ccd-adrenal-crisis",type:"info",module:7,title:"Adrenal Crisis",body:`**ACUTE ADRENAL INSUFFICIENCY**

**Emergency Treatment - DO NOT DELAY:**

**Hydrocortisone:**
- **Initial:** 100 mg IV/IM IMMEDIATELY
- **24h replacement:** 200 mg total
  - Option 1: 100 mg infusion over 24h + 50 mg q6h boluses
  - Option 2: 100 mg in 100 mL NS at 10-12 mL/hr
- **Repeat** 100 mg in first few hours if needed

**Fluid Resuscitation:**
- 1 L 0.9% NaCl IV over 30 min
- Continue aggressive fluids
- Add vasopressors as needed

**After Stabilization (Days 2-3):**
- Reduce to 100-150 mg/day
- Taper over 4-5 days to maintenance (15-20 mg/day)
- No separate mineralocorticoid if hydrocortisone ≥100 mg/day

**Alternative if No Hydrocortisone:**
- Methylprednisolone 40 mg IV daily
- Less mineralocorticoid activity

**Response:** BP improvement expected within 4-6 hours`,citation:[12],options:[{label:"Back to Endocrine Overview",next:"ccd-endocrine-overview"}],summary:"Adrenal crisis: hydrocortisone 100 mg IV immediately, then 200 mg/24h; aggressive fluids; taper after stabilization"},{id:"ccd-octreotide",type:"info",module:7,title:"Octreotide (Variceal Bleeding)",body:`**SOMATOSTATIN ANALOG - VARICEAL HEMORRHAGE**

**Mechanism:**
- Decreases splanchnic blood flow
- Reduces portal pressure
- Safer than vasopressin

**Dosing:**
- **Bolus:** 50-100 mcg IV
- **Infusion:** 50 mcg/hr for 3-5 days
- Alternative: 25 mcg/hr (also effective, cheaper)

**When to Start:**
- **IMMEDIATELY** upon clinical suspicion
- Do NOT wait for endoscopy confirmation

**Duration:** Continue 3-5 days
- Paired with endoscopic therapy
- NOT a replacement for sclerotherapy/banding

**Efficacy:** Controls bleeding in ~80% of variceal hemorrhage

**Combine With:**
- Antibiotics (ceftriaxone 1g IV daily)
- PPI
- Endoscopic therapy

**Advantages over Vasopressin:**
- Fewer complications
- Better outcomes
- No need for nitrate co-administration`,citation:[12],options:[{label:"Back to Endocrine Overview",next:"ccd-endocrine-overview"}],summary:"Octreotide: 50 mcg bolus then 50 mcg/hr x 3-5 days; start immediately for suspected varices; safer than vasopressin"},{id:"ccd-antiarrhythmic-overview",type:"question",module:8,title:"Antiarrhythmics",body:`**Life-Threatening Arrhythmia Management**

**VF/pVT (Cardiac Arrest):**
- Amiodarone 300 mg IV or Lidocaine 1-1.5 mg/kg
- Either acceptable per AHA 2018

**Wide-Complex Tachycardia (Stable):**
- Amiodarone or procainamide

**Amiodarone:**
- Max 2.2 g/24h
- Multiple class effects (I, II, III, IV)
- Long half-life (15-100 days)

**Lidocaine:**
- Max 4.5 mg/kg (toxicity threshold)
- Faster onset than amiodarone
- Shorter duration (10-20 min)

Select agent:`,citation:[13,14],options:[{label:"Amiodarone",next:"ccd-amiodarone"},{label:"Lidocaine",next:"ccd-lidocaine"},{label:"Rate Control (AFib)",next:"ccd-rate-control-overview"}],summary:"Antiarrhythmics: amiodarone or lidocaine for VF/pVT; either acceptable per AHA 2018"},{id:"ccd-amiodarone",type:"info",module:8,title:"Amiodarone",body:`**CLASS III ANTIARRHYTHMIC (+ I, II, IV properties)**

**ACLS Dosing (VF/pVT):**
- **First dose:** 300 mg IV/IO bolus
- **Second dose:** 150 mg if VF persists
- **Max 24h:** 2.2 g

**ICU Infusion Protocol:**
- **Bolus:** 150 mg IV over 10 min
- **Phase 1:** 1 mg/min for 6 hours (360 mg)
- **Phase 2:** 0.5 mg/min for 18+ hours
- Repeat 150 mg bolus q10-30 min for breakthrough

**Onset:** 15-30 min (slower than lidocaine)
**Half-life:** 15-100 days (very long!)

**Adverse Effects:**
- Bradycardia, heart block (2-5%)
- Hypotension (especially IV bolus)
- QT prolongation (torsades risk 2-5%)
- Thyroid dysfunction (long-term)
- Pulmonary toxicity (long-term)
- Phlebitis (use central line if possible)

**Avoid if:** Baseline QT prolongation`,citation:[13,14],options:[{label:"Use Lidocaine Instead",next:"ccd-lidocaine"},{label:"Back to Antiarrhythmic Overview",next:"ccd-antiarrhythmic-overview"}],summary:"Amiodarone: 300 mg VF/pVT, then 150 mg over 10min + 1 mg/min x 6h + 0.5 mg/min; max 2.2 g/24h"},{id:"ccd-lidocaine",type:"info",module:8,title:"Lidocaine",body:`**CLASS IB ANTIARRHYTHMIC**

**ACLS Dosing (VF/pVT):**
- **First dose:** 1-1.5 mg/kg IV bolus
- **Repeat:** 0.5-0.75 mg/kg q5-10 min
- **MAX CUMULATIVE:** 4.5 mg/kg (toxicity threshold)

**Example (70 kg):**
- First: 70-105 mg
- Repeat: 35-52 mg
- Max total: 315 mg

**ICU Infusion:**
- Load: 1-1.5 mg/kg
- Maintenance: 1-4 mg/min
- Max: 3 mg/min in heart disease/elderly/liver failure

**Onset:** <1 minute (FASTER than amiodarone)
**Duration:** 10-20 min (short, allows rapid titration)

**Toxicity Signs (dose-dependent):**
- 5-10 mcg/mL: Drowsiness, paresthesias
- 10-15 mcg/mL: Tremors, confusion, tinnitus
- 15-25 mcg/mL: Seizures, LOC
- >25 mcg/mL: Cardiovascular collapse

**Management:** Stop drug, benzos for seizures, lipid emulsion if severe`,citation:[13,14],options:[{label:"Use Amiodarone Instead",next:"ccd-amiodarone"},{label:"Back to Antiarrhythmic Overview",next:"ccd-antiarrhythmic-overview"}],summary:"Lidocaine: 1-1.5 mg/kg bolus, max 4.5 mg/kg total; infusion 1-4 mg/min; faster onset than amio"},{id:"ccd-rate-control-overview",type:"question",module:9,title:"Rate Control (AFib/Flutter)",body:`**For Stable AFib/Aflutter with RVR**

**Diltiazem:**
- Non-dihydropyridine CCB
- 30% HR reduction by 30 min
- First-line in COPD/asthma (vs beta-blockers)

**Esmolol:**
- Ultra-short acting beta-blocker
- Onset 60 sec, offset 10-20 min
- Preferred in ACS

**Both agents:**
- Avoid in decompensated heart failure
- Avoid if WPW with AF (use procainamide)

Select agent:`,citation:[15],options:[{label:"Diltiazem",next:"ccd-diltiazem"},{label:"Esmolol",next:"ccd-esmolol-rate"}],summary:"Rate control: diltiazem (OK in COPD) vs esmolol (ultra-short, preferred in ACS)"},{id:"ccd-diltiazem",type:"info",module:9,title:"Diltiazem (Rate Control)",body:`**NON-DIHYDROPYRIDINE CCB - AV NODAL BLOCKER**

**IV Bolus Dosing:**
- **First:** 0.25 mg/kg over 2 min (e.g., 17.5 mg for 70 kg)
- **Second (if needed):** 0.35 mg/kg after 15 min (~24.5 mg)
- **Max single bolus:** 30 mg

**IV Infusion:**
- Start after bolus controls rate
- **Range:** 5-15 mg/hr
- **Typical:** 10 mg/hr

**Onset:** 2-3 min
**Duration:** 30 min to 2 hours

**Advantages:**
- First-line in COPD/asthma (vs beta-blockers)
- ~30% HR reduction by 30 min

**Avoid:**
- Decompensated heart failure
- SBP <90
- Severe bradycardia/AV block
- WPW with AF (use procainamide)

**Alternative Protocol:**
- IV diltiazem bolus + PO diltiazem 60 mg
- Avoids continuous infusion`,citation:[15],options:[{label:"Use Esmolol Instead",next:"ccd-esmolol-rate"},{label:"Back to Rate Control Overview",next:"ccd-rate-control-overview"}],summary:"Diltiazem: 0.25 mg/kg bolus, then infusion 5-15 mg/hr; first-line in COPD; avoid in HF/WPW"},{id:"ccd-esmolol-rate",type:"info",module:9,title:"Esmolol (Rate Control)",body:`**ULTRA-SHORT ACTING BETA-1 BLOCKER**

**Dosing:**
- **Load:** 0.25-0.5 mg/kg IV bolus (lower than HTN dosing)
- **Infusion:** 50 mcg/kg/min, titrate up q5 min
- **Range:** 50-300 mcg/kg/min
- **Max:** 300 mcg/kg/min

**Onset:** 60 seconds
**Offset:** 10-20 min (esterase metabolism)

**Best Uses:**
- AFib/flutter with RVR in ACS
- Perioperative tachycardia
- When rapid titration needed
- When complications from beta-blockade are a concern

**Key Advantage:**
- If hypotension/bradycardia occurs, wears off in 10-20 min
- No accumulation with prolonged use

**Avoid:**
- Asthma/severe COPD
- Decompensated heart failure
- Severe bradycardia/AV block
- WPW with AF`,citation:[15],options:[{label:"Use Diltiazem Instead",next:"ccd-diltiazem"},{label:"Back to Rate Control Overview",next:"ccd-rate-control-overview"}],summary:"Esmolol rate control: load 0.25-0.5 mg/kg, infuse 50-300 mcg/kg/min; ultra-short, ideal for ACS"},{id:"ccd-quick-reference",type:"info",module:10,title:"Quick Reference Table",body:`**VASOPRESSORS:**
| Agent | Start | Range | Max |
|-------|-------|-------|-----|
| Norepinephrine | 2-5 mcg/min | 2-20 mcg/min | No limit |
| Vasopressin | 0.04 U/min | FIXED | 0.1 U/min |
| Epinephrine | 1-4 mcg/min | 2-10 mcg/min | 0.5 mcg/kg/min |
| Phenylephrine | 100-200 mcg/min | 40-80 mcg/min | Titrate |

**INOTROPES:**
| Agent | Start | Max |
|-------|-------|-----|
| Dobutamine | 2.5-5 mcg/kg/min | 20 mcg/kg/min |
| Milrinone | 0.25 mcg/kg/min | 0.75 mcg/kg/min |

**HTN EMERGENCY:**
| Agent | Start | Max |
|-------|-------|-----|
| Nicardipine | 5 mg/hr | 15 mg/hr |
| Esmolol | 50 mcg/kg/min | 300 mcg/kg/min |
| Labetalol | 20 mg bolus | 300 mg cumulative |

**SEDATION:**
| Agent | Range | Limit |
|-------|-------|-------|
| Propofol | 5-50 mcg/kg/min | <50 (PRIS) |
| Dexmed | 0.3-1.4 mcg/kg/hr | 5 days |
| Ketamine | 0.1-2 mg/kg/hr | 5 mg/kg/hr |`,citation:[1,2,6,8],options:[{label:"Back to Overview",next:"ccd-start"}],summary:"Quick reference: vasopressor, inotrope, HTN, sedation dosing tables"}],d=[{num:1,text:"SCCM 2021 Surviving Sepsis Campaign Guidelines. Critical Care Medicine 2021."},{num:2,text:"EMCrit Project. Shock & Vasoactive Medications. emcrit.org/ibcc/shock"},{num:3,text:"Khanna A, et al. Angiotensin II for Vasodilatory Shock. NEJM 2017;377:419-430."},{num:4,text:"Mathew R, et al. Milrinone vs Dobutamine in Cardiogenic Shock. NEJM 2021;385:516-525."},{num:5,text:"De Backer D, et al. Comparison of Dopamine and Norepinephrine. NEJM 2010;362:779-789."},{num:6,text:"EMCrit Project. Hypertensive Emergency Management. emcrit.org/ibcc/htn"},{num:7,text:"Peacock WF, et al. CLUE: a randomized comparative effectiveness trial of IV nicardipine versus labetalol use in the emergency department. Crit Care 2011;15(3):R157."},{num:8,text:"EMCrit Project. Analgesia and Sedation for Critically Ill. emcrit.org/ibcc/pain"},{num:9,text:"Hughes CG, et al. Dexmedetomidine vs Propofol in Sepsis. NEJM 2021;385:2302-2311."},{num:10,text:"Perbet S, et al. Ketamine in the ICU: Hemodynamic Effects. Anaesthesia 2011;66:368-377."},{num:11,text:"Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic Crises in Adults With Diabetes: A Consensus Report. Diabetes Care. 2024;47(8):1257-1275. (Holds insulin if K ≤3.5 mmol/L, KCl 10 mmol/hr first; start K replacement when K <5.0, target 4-5.)"},{num:12,text:"Bornstein SR, et al. Adrenal Crisis Management. JCEM 2016;101:364-389."},{num:13,text:"Link MS, et al. 2018 AHA Focused Update on ACLS. Circulation 2018;138:e731-e739."},{num:14,text:"Kudenchuk PJ, et al. Amiodarone vs Lidocaine in Cardiac Arrest. NEJM 2016;374:1711-1722."},{num:15,text:"January CT, et al. 2019 AHA/ACC/HRS AF Guidelines Update. Circulation 2019;140:e125-e151."},{num:16,text:"Evans L, et al. SSC 2026 Surviving Sepsis Campaign Guidelines. Critical Care Medicine 2026."}];export{c as CRITICAL_CARE_DRIPS_NODES,b as CRITICAL_CARE_DRIPS_MODULE_LABELS,a as CRITICAL_CARE_DRIPS_CRITICAL_ACTIONS,d as CRITICAL_CARE_DRIPS_CITATIONS};
