import"./shared-5v15kf1h.js";var a=[{text:"Push-dose epi preferred over phenylephrine for most scenarios",nodeId:"pdp-start"},{text:"Epinephrine: 10 mcg (1 mL of 10 mcg/mL) IV push q2-5min",nodeId:"pdp-epi-dose"},{text:"Phenylephrine: 100 mcg (1 mL of 100 mcg/mL) IV push q2-5min",nodeId:"pdp-phenyl-dose"},{text:"Mix 1 mL cardiac epi (1:10,000) + 9 mL NS = 100 mcg/10 mL",nodeId:"pdp-epi-prep"},{text:"Do NOT give 1 mg epi to patient with pulse",nodeId:"pdp-start"},{text:"Label syringes clearly to prevent dosing errors",nodeId:"pdp-epi-safety"},{text:"Bridge to continuous infusion within 10-15 minutes",nodeId:"pdp-troubleshoot"}],b=[{id:"pdp-start",type:"question",module:1,title:"Push-Dose Pressors - Indications",body:`**Push-Dose Pressors Summary**

**Definition:** Vasopressors administered as IV bolus doses for immediate blood pressure support, bridging to continuous infusion.

**Key principle:** Push-dose pressors provide immediate hemodynamic support when continuous infusions cannot be established within 5-8 minutes. [1][2]

**Epinephrine has won:** Dr. Weingart now recommends push-dose epinephrine over phenylephrine for most situations due to its combined inotropic and vasopressor effects. [1][6]

**CRITICAL SAFETY:** These are NOT cardiac arrest doses. Do NOT give 1 mg IV epinephrine to a patient with a pulse. [1][2][3]

What is the clinical scenario?`,citation:[1,2,3,6],calculatorLinks:[{id:"map-calculator",label:"MAP Calculator"},{id:"pdp-epi-quick",label:"Epi Quick Card"},{id:"pdp-phenyl-quick",label:"Phenyl Quick Card"}],options:[{label:"Peri-Intubation Hypotension",description:"RSI in critically ill patient, anticipated or actual post-induction hypotension",next:"pdp-peri-intubation",urgency:"critical"},{label:"Septic Shock - Bridge to Infusion",description:"Hypotensive patient awaiting vasopressor drip from pharmacy",next:"pdp-sepsis-bridge",urgency:"urgent"},{label:"Anaphylaxis - Refractory to IM Epi",description:"No response after 2-3 doses of IM epinephrine",next:"pdp-anaphylaxis",urgency:"critical"},{label:"Bradycardia with Hypotension",description:"Symptomatic bradycardia requiring immediate chronotropic support",next:"pdp-bradycardia",urgency:"urgent"},{label:"Procedural Hypotension",description:"Sedation-induced, post-cardioversion, or procedure-related",next:"pdp-procedural"}],summary:"Push-dose pressors bridge immediate hemodynamic support — epinephrine preferred over phenylephrine, NEVER give 1mg arrest dose to patient with pulse",safetyLevel:"critical"},{id:"pdp-peri-intubation",type:"info",module:1,title:"Peri-Intubation Hypotension",body:`**Hypotension affects ~40% of critically ill patients undergoing emergency intubation** and is independently associated with increased mortality. [4][7]

**Mechanism:** Multifactorial - loss of sympathetic drive, induction agent vasodilation, apnea worsening acidosis, reduced venous return after positive pressure ventilation. [4][7]

**Prevention strategy:** [7]
1. Optimize preload with IV fluids BEFORE induction
2. Have push-dose pressor drawn up and at bedside
3. Start vasopressor infusion peripherally if time permits
4. Use hemodynamically stable induction agent (ketamine, etomidate)
5. Use reduced sedative doses in shocked patients

**Evidence:** In one case series of 11 patients receiving PDPs, mean SBP increased 41.3%, DBP 44.3%, and MAP 35.1% with no adverse events. [4]

**Agent selection:** Epinephrine preferred (provides both alpha and beta effects). Phenylephrine may decrease cardiac output due to pure vasoconstriction. [4][7]`,citation:[4,7],next:"pdp-epi-prep",summary:"Peri-intubation hypotension in ~40% of critically ill — optimize preload, have push-dose pressor drawn up before induction, epinephrine preferred",skippable:!0},{id:"pdp-sepsis-bridge",type:"info",module:1,title:"Septic Shock - Bridge to Infusion",body:`**The problem:** Pharmacy-mixed vasopressor drips take 10-15 minutes minimum. Untreated hypotension kills. [1][2]

**Bridge indication:** Push-dose pressors bridge the gap while waiting for continuous infusion or central line placement. [2][3]

**Key points:**
- Start peripheral vasopressors immediately (SSC 2021: peripheral NE is safe for <6 hours) [9]
- Push-dose pressors provide temporary support, NOT definitive treatment
- Continue aggressive volume resuscitation
- Target MAP >=65 mmHg

**Diastolic BP <40 mmHg** strongly suggests profound vasoplegia - vasopressor needed immediately. [9]

**Agent selection:** 
- **Epinephrine preferred** (inotrope + pressor, especially if cardiac output may be impaired) [1]
- [Phenylephrine](#/drug/phenylephrine/sepsis push dose vasopressor) for pure vasodilatory shock with adequate cardiac output and tachycardia [1][3]`,citation:[1,2,3,9],next:"pdp-agent-select",summary:"Bridge to infusion while awaiting pharmacy drip — peripheral NE safe <6h per SSC 2021, diastolic <40 suggests severe vasoplegia",skippable:!0},{id:"pdp-anaphylaxis",type:"info",module:1,title:"Anaphylaxis - Refractory to IM Epinephrine",body:`**Refractory anaphylaxis:** Persistent symptoms despite 2-3 doses of IM epinephrine. Occurs in <1% of cases. [5][10]

**CRITICAL:** Do NOT give cardiac arrest dose (1 mg IV) to patient with a pulse. In one ED cohort, IV bolus epinephrine carried about 61-fold higher odds of overdose than IM dosing (OR 61.3; 4 of 30 IV bolus doses vs 0 of 316 IM doses; Campbell 2015).

**IV Epinephrine Protocol (PulmCrit approach):** [5][10]
1. Mix 1 mg epinephrine in 100 mL NS = **10 mcg/mL**
2. Loading: 20 mcg/min x 2 minutes (~40 mcg total)
3. Maintenance: 10 mcg/min (= 60 mL/hr)
4. Titrate based on response
5. **AGGRESSIVELY WEAN** after symptom resolution

**Brown et al 2004:** 19 patients with bee sting anaphylaxis treated with 5-15 mcg/min IV epinephrine - all responded within 5 minutes. [10]

**Peri-arrest:** Push-dose epinephrine 20-50 mcg IV push, repeat every 1-2 minutes. [5]

[Anaphylaxis Consult](#/tree/anaphylaxis)`,citation:[5,10],next:"pdp-epi-prep",summary:"Refractory anaphylaxis: IV epi 10-20mcg/min NOT cardiac arrest dose — 61-fold dosing error giving 1mg to patient with pulse",safetyLevel:"critical"},{id:"pdp-bradycardia",type:"info",module:1,title:"Bradycardia with Hypotension",body:`**Push-dose epinephrine for symptomatic bradycardia** provides immediate chronotropic and inotropic support. [1][2]

**Indications:**
- Symptomatic bradycardia with hypotension
- Bradycardia not responsive to atropine
- Bridge to transcutaneous or transvenous pacing
- Beta-blocker or calcium channel blocker toxicity

**Why epinephrine?** Beta-1 agonism provides chronotropy (increased heart rate) AND inotropy (increased contractility). [1]

**Dosing:** Push-dose epinephrine 10-20 mcg IV every 1-5 minutes, titrate to effect. [1][2]

**Phenylephrine is NOT appropriate here** - pure alpha agonist may worsen bradycardia via reflex parasympathetic response. [1][3]

**Definitive treatment:** Transcutaneous pacing, transvenous pacing, epinephrine infusion, or treatment of underlying cause.`,citation:[1,2,3],next:"pdp-epi-prep",summary:"Push-dose epi for symptomatic bradycardia — beta-1 provides chronotropy + inotropy, phenylephrine is NOT appropriate (worsens bradycardia)"},{id:"pdp-procedural",type:"info",module:1,title:"Procedural Hypotension",body:`**Common scenarios:**
- Post-propofol hypotension (propofol causes vasodilation + negative inotropy)
- Post-cardioversion transient hypotension
- Sedation for procedures in hemodynamically fragile patients

**Key principle:** Anticipated transient hypotension can often be managed with a single push-dose, avoiding the need for continuous infusion. [2][3]

**Agent selection:**
- **Epinephrine:** Preferred for most situations, provides both chronotropy and vasoconstriction [1]
- **Phenylephrine:** Reasonable for vasodilation with preserved cardiac function and tachycardia [3]

**Prevention:**
- Pre-hydrate with 250-500 mL crystalloid
- Use reduced sedation doses
- Have push-dose pressor drawn up before procedure
- Consider ketamine for induction (hemodynamically stable)`,citation:[1,2,3],next:"pdp-agent-select",summary:"Procedural hypotension often manageable with single push-dose — pre-hydrate, have pressor drawn up, use hemodynamically stable induction agent",skippable:!0},{id:"pdp-agent-select",type:"question",module:1,title:"Agent Selection",body:`**Choose the appropriate agent based on clinical scenario:**

**Epinephrine (PREFERRED for most situations):** [1][6]
- Combined alpha + beta agonist (inopressor)
- Increases cardiac output AND vasoconstriction
- Works in all circumstances
- Safer to mix than phenylephrine (cardiac amp is 1:10,000)

**Phenylephrine:** [1][3]
- Pure alpha-1 agonist (pure vasoconstrictor)
- NO cardiac output increase (may decrease it)
- Best indication: hypotension with rapid AF or tachycardia where you want to avoid further HR increase
- May cause reflex bradycardia

**Norepinephrine:** [8]
- Predominantly alpha-1 with some beta-1
- Traditional first-line continuous infusion
- Push-dose use emerging but less common than epi/phenyl`,citation:[1,3,6,8],options:[{label:"Push-Dose Epinephrine",description:"Preferred for most situations (inopressor)",next:"pdp-epi-prep"},{label:"Push-Dose Phenylephrine",description:"Pure vasodilation with tachycardia, or patient already on beta-blockers",next:"pdp-phenyl-prep"},{label:"Push-Dose Norepinephrine",description:"Less common; consider if already using NE infusion",next:"pdp-norepi-prep"}],summary:"Epi preferred (inopressor for most), phenylephrine for tachycardia + pure vasodilation, NE emerging but primarily anesthesia"},{id:"pdp-epi-prep",type:"info",module:2,title:"Push-Dose Epinephrine - Preparation",body:`**EXACT DILUTION (EMCrit Method):** [1][2]

**Step 1:** Take a 10 mL syringe filled with 9 mL of normal saline

**Step 2:** Draw up 1 mL from the **cardiac epinephrine amp** (NOT the anaphylaxis amp)
- Cardiac amp = 1:10,000 = 100 mcg/mL (0.1 mg/mL)
- Contains 10 mL at 100 mcg/mL

**Step 3:** Mix well (shake syringe)

**Result:** 10 mL of epinephrine at **10 mcg/mL** (1:100,000)

**Memory aid:** This is the same concentration as lidocaine with epinephrine (1:100,000) - very safe for extravasation. [2]

**SAFETY:** Do NOT use pre-filled saline flush syringes - FDA prohibits using these to reconstitute medications (device classification issue). [6]

**Pre-mixed syringes:** If your pharmacy provides pre-mixed epinephrine 10 mcg/mL syringes, use these preferentially to eliminate mixing errors. [6]`,citation:[1,2,6],next:"pdp-epi-dose",summary:"1mL cardiac epi (1:10,000) + 9mL NS = 10mcg/mL — same concentration as lido with epi, safe peripherally, LABEL syringe clearly",safetyLevel:"critical",treatment:{firstLine:{drug:"Epinephrine (push-dose)",dose:"1 mL cardiac amp + 9 mL NS",route:"Syringe preparation",frequency:"Make fresh for each patient",duration:"Single patient use",notes:"Cardiac amp is 1:10,000 (100 mcg/mL). Final concentration: 10 mcg/mL (1:100,000)"},monitoring:"LABEL SYRINGE CLEARLY. Double-check concentration before each dose."}},{id:"pdp-epi-dose",type:"info",module:2,title:"Push-Dose Epinephrine - Dosing",body:`**Dosing (from 10 mcg/mL syringe):** [1][2][3]

**Standard dose:** 0.5-2 mL (5-20 mcg) IV push every 1-5 minutes

**Typical starting dose:** 10-20 mcg (1-2 mL)

**Pharmacokinetics:**
- **Onset:** <1 minute
- **Duration:** 5-10 minutes (usually effects gone within 5 min)
- Redose as needed every 2-5 minutes

**Titration:**
- Start with 10 mcg if not in extremis
- May increase to 20 mcg per push if inadequate response
- Can give every 1-2 minutes in crashing patient

**Bridge to infusion:**
- Push-dose is temporary - prepare continuous infusion simultaneously
- Typical transition: once stable for 5-10 minutes, wean push-dose as infusion takes effect

**Monitoring:**
- Continuous BP (cycle q2-3 min during acute phase)
- Continuous cardiac monitoring (watch for tachyarrhythmias)
- Reassess MAP after each push`,citation:[1,2,3],calculatorLinks:[{id:"epi-infusion",label:"Epi Infusion Calculator"}],next:"pdp-epi-safety",summary:"5-20mcg (0.5-2mL) IV push q1-5min, onset <1min, duration 5-10min — bridge to continuous infusion, reassess MAP after each push",treatment:{firstLine:{drug:"Epinephrine",dose:"5-20 mcg (0.5-2 mL of 10 mcg/mL)",route:"IV push",frequency:"Every 1-5 minutes",duration:"Until stable or infusion established",notes:"Onset <1 min, duration 5-10 min. Typical starting dose 10-20 mcg.",confidence:"standard"},monitoring:"BP q2-3 min during titration, continuous cardiac monitoring, watch for tachyarrhythmias."}},{id:"pdp-epi-safety",type:"info",module:2,title:"Push-Dose Epinephrine - Safety",body:`**CRITICAL SAFETY - The 1 mg Error:** [1][2][5]

Giving a full cardiac amp (1 mg = 1000 mcg) to a patient with a pulse can cause:
- Malignant hypertension
- Tachyarrhythmias (VT, VF)
- Myocardial ischemia
- Intracranial hemorrhage
- Death

**Prevention:**
1. ALWAYS dilute the cardiac amp
2. ALWAYS label the syringe clearly
3. ALWAYS double-check concentration before each dose
4. Use pre-mixed syringes when available
5. Pharmacy oversight of protocols when feasible

**Human error data:** Medication errors occurred in 19% of patients receiving push-dose pressors in one study. One reported case: 50 mg phenylephrine given instead of 50 mcg (1000x overdose). [6]

**Peripheral IV safety:** Push-dose epinephrine at 10 mcg/mL is safe peripherally. This is the same concentration as lidocaine with epinephrine - extravasation is NOT a major concern. [1][2]`,citation:[1,2,5,6],next:"pdp-epi-efficacy",summary:"Full cardiac amp (1mg=1000mcg) to patient with pulse causes malignant HTN, VT/VF, ICH, death — ALWAYS dilute, ALWAYS label",safetyLevel:"critical"},{id:"pdp-epi-efficacy",type:"info",module:2,title:"Push-Dose Epinephrine - Efficacy",body:`**Evidence for push-dose epinephrine:** [3][6][11]

**Response rates:**
- 71.8% of patients achieved >25% SBP increase with push-dose epinephrine [11]
- Mean SBP increase 41.3%, DBP 44.3%, MAP 35.1% in peri-intubation case series [4]

**Predictors of response:** [11]
- History of CHF associated with better response (OR 11.889)
- Likely due to inotropic effects beneficial in low-output states

**Advantages over phenylephrine:** [1][6]
- Provides both alpha AND beta effects (inopressor)
- Increases cardiac output
- Drugs circulate faster due to increased CO
- Safer to mix (cardiac amp is already diluted)
- Works in bradycardic patients (phenyl may worsen)

**Adverse events:**
- No serious adverse events in epinephrine cohort in large study [11]
- Tachycardia (>30% HR increase) may occur
- Monitor for dysrhythmias`,citation:[1,3,4,6,11],next:"pdp-troubleshoot",summary:"71.8% achieve >25% SBP increase — CHF patients respond better (inotropic effect), advantages over phenylephrine: alpha + beta effects",skippable:!0},{id:"pdp-phenyl-prep",type:"info",module:3,title:"Push-Dose Phenylephrine - Preparation",body:`**EXACT DILUTION (EMCrit Method):** [1][2]

**Step 1:** Draw up 1 mL of phenylephrine from the vial
- Vial concentration: 10 mg/mL
- This equals 10 mg (10,000 mcg)

**Step 2:** Inject into a 100 mL bag of normal saline

**Step 3:** Mix well by inverting bag several times

**Result:** 100 mL of phenylephrine at **100 mcg/mL**

**Step 4:** Draw up into syringe for administration
- Each 1 mL = 100 mcg

**CAUTION:** Phenylephrine mixing requires more manipulation and has higher error potential than epinephrine. [1][6]

**Pre-mixed syringes:** If your pharmacy provides pre-mixed phenylephrine 100 mcg/mL syringes, use these preferentially. [6]

**Alternative preparation:** Some EDs stock pre-diluted phenylephrine vials (0.1 mg/mL = 100 mcg/mL). Check your formulary.`,citation:[1,2,6],next:"pdp-phenyl-dose",summary:"1mL phenylephrine (10mg/mL) in 100mL NS = 100mcg/mL — higher error potential than epi, use pre-mixed syringes when available",safetyLevel:"warning",treatment:{firstLine:{drug:"Phenylephrine (push-dose)",dose:"1 mL of 10 mg/mL + 100 mL NS",route:"Bag preparation",frequency:"Make fresh for each patient",duration:"Single patient use",notes:"Final concentration: 100 mcg/mL. Each 1 mL = 100 mcg."},monitoring:"LABEL BAG AND SYRINGE CLEARLY. Higher error potential than epinephrine preparation."}},{id:"pdp-phenyl-dose",type:"info",module:3,title:"Push-Dose Phenylephrine - Dosing",body:`**Dosing (from 100 mcg/mL syringe):** [1][2][3]

**Standard dose:** 0.5-2 mL (50-200 mcg) IV push every 3-5 minutes

**Typical starting dose:** 50-100 mcg (0.5-1 mL)

**Pharmacokinetics:**
- **Onset:** <1 minute
- **Duration:** 5-20 minutes (usually effects gone within 5 min)
- Longer duration than epinephrine in some cases

**Titration:**
- Start with 100 mcg
- May increase to 200 mcg if inadequate response
- Redose every 3-5 minutes as needed

**Clinical context for phenylephrine:** [1][3]
- Pure alpha-1 agonist (vasoconstriction only)
- NO chronotropy, NO inotropy
- May cause reflex bradycardia
- Best for: vasodilated patient with adequate cardiac output and tachycardia
- Avoid if: bradycardia, cardiogenic component, impaired contractility

**Response rate:** 55.9% achieved >25% SBP increase (vs 71.8% for epinephrine) [11]`,citation:[1,2,3,11],next:"pdp-phenyl-safety",summary:"50-200mcg (0.5-2mL) IV push q3-5min — pure alpha agonist, no inotropy, may cause reflex bradycardia, 55.9% response rate",treatment:{firstLine:{drug:"Phenylephrine",dose:"50-200 mcg (0.5-2 mL of 100 mcg/mL)",route:"IV push",frequency:"Every 3-5 minutes",duration:"Until stable or infusion established",notes:"Onset <1 min, duration 5-20 min. Pure alpha agonist - may cause reflex bradycardia.",confidence:"caution"},monitoring:"BP q3-5 min, watch for reflex bradycardia, ensure adequate cardiac output."}},{id:"pdp-phenyl-safety",type:"info",module:3,title:"Push-Dose Phenylephrine - Safety",body:`**Peripheral IV safety:** [1][2]

Current FDA-approved phenylephrine injection labels are for intravenous use only and warn that extravasation can cause necrosis or sloughing of tissue. Give push doses at 100 mcg/mL through a confirmed, free-flowing IV and check the site.

**Potential adverse effects:**
- **Reflex bradycardia** - pure alpha agonism triggers baroreceptor-mediated parasympathetic response
- **Decreased cardiac output** - increased afterload without inotropy can reduce stroke volume
- **Hypertension** - overcorrection possible, especially in elderly

**When to AVOID phenylephrine:** [1]
- Bradycardia (may worsen)
- Suspected low cardiac output / cardiogenic component
- Impaired contractility (CHF, cardiomyopathy)
- When chronotropy is desired

**Medication error risk:** [6]
Higher error potential than epinephrine:
- Stock vial is HIGHLY concentrated (10 mg/mL)
- Requires more dilution steps
- Case report: 50 mg given instead of 50 mcg (1000x error)
- Use pre-mixed syringes when available`,citation:[1,2,6],next:"pdp-phenyl-indications",summary:"Avoid phenylephrine in bradycardia, low CO, or impaired contractility — case report of 1000x overdose (50mg vs 50mcg), use pre-mixed",safetyLevel:"warning"},{id:"pdp-phenyl-indications",type:"info",module:3,title:"Push-Dose Phenylephrine - Best Indications",body:`**Best indications for phenylephrine over epinephrine:** [1][3]

**1. Hypotension with tachyarrhythmia:**
- Rapid atrial fibrillation with hypotension
- SVT with hypotension
- Sinus tachycardia >130 where additional chronotropy is undesirable

**2. Pure vasodilatory state with preserved cardiac function:**
- Post-spinal anesthesia hypotension
- Drug-induced vasodilation (propofol, sedatives)
- Distributive shock with hyperdynamic circulation

**3. Patient on beta-blockers:**
- Beta receptors already blocked
- Alpha-mediated vasoconstriction still effective
- (Though methylene blue may be better for refractory cases)

**Clinical Pearl:** Even in these scenarios, epinephrine remains a reasonable choice - its beta effects are beneficial in most shock states. Weingart now prefers epinephrine for almost all situations. [1][6]

**When phenylephrine fails:** Consider that cardiac output may be inadequate. Switch to epinephrine or add dobutamine. [1]`,citation:[1,3,6],next:"pdp-troubleshoot",summary:"Best for: tachyarrhythmia with hypotension, pure vasodilation with preserved CO, patient on beta-blockers — Weingart now prefers epi for almost all",skippable:!0},{id:"pdp-norepi-prep",type:"info",module:4,title:"Push-Dose Norepinephrine - Overview",body:`**Push-dose norepinephrine is LESS COMMON** than push-dose epinephrine or phenylephrine, but emerging evidence supports its safety and efficacy. [8][12]

**Why less common?**
- Norepinephrine is primarily alpha-1 (like phenylephrine) with some beta-1
- Epinephrine provides more robust beta effects
- Mixing is similar complexity to phenylephrine
- Historical concerns about extravasation (though peripheral use is now accepted)

**Evidence base:** [8][12]
- Scoping review (2024): 7 RCTs comparing NE to phenylephrine in cesarean section spinal hypotension
- NE showed LESS bradycardia than phenylephrine
- Fewer boluses needed to correct hypotension
- Higher cardiac output and stroke volume maintained
- No safety concerns with peripheral use at diluted concentrations

**SSC 2021 supports peripheral norepinephrine** for up to 6 hours while central access is obtained. [9]`,citation:[8,9,12],next:"pdp-norepi-dose",summary:"Push-dose NE emerging but less common — less bradycardia than phenylephrine, maintains CO better, peripheral NE safe <6h per SSC 2021",skippable:!0},{id:"pdp-norepi-dose",type:"info",module:4,title:"Push-Dose Norepinephrine - Preparation & Dosing",body:`**Preparation (if using push-dose NE):**

Norepinephrine stock: typically 4 mg/4 mL (1 mg/mL) or 4 mg/250 mL (16 mcg/mL premix)

**For push-dose use:**
1. Use a pre-diluted concentration of **16 mcg/mL** or similar
2. Alternatively: Draw 1 mL of 1 mg/mL NE + 99 mL NS = 10 mcg/mL

**Dosing:**
- Typical push-dose: 4-8 mcg IV push
- Cesarean section studies used 4-8 mcg boluses [8][12]
- May repeat every 1-2 minutes as needed

**Peripheral IV safety:** [8][9][12]
- Surviving Sepsis Campaign 2021: Peripheral NE is safe for limited duration (<6 hours)
- Cleveland Clinic study: 51.6% of patients never needed central line
- Incidence of extravasation complications is LOW at diluted concentrations
- Have phentolamine available for extravasation management

**Note:** For most ED scenarios, push-dose epinephrine is simpler and equally effective. Push-dose NE is primarily used in anesthesia settings.`,citation:[8,9,12],next:"pdp-norepi-peripheral",summary:"4-8mcg IV push q1-2min, use diluted concentration (10-16mcg/mL) — primarily anesthesia settings, epi simpler for most ED scenarios",treatment:{firstLine:{drug:"Norepinephrine (push-dose)",dose:"4-8 mcg IV push",route:"IV push",frequency:"Every 1-2 minutes PRN",duration:"Until stable or infusion established",notes:"Less common than epi/phenyl. Use diluted concentration (10-16 mcg/mL)."},monitoring:"Continuous BP and cardiac monitoring. Watch IV site for extravasation."}},{id:"pdp-norepi-peripheral",type:"info",module:4,title:"Peripheral Norepinephrine - Safety Evidence",body:`**2024-2025 Evidence supports peripheral norepinephrine:** [8][9][12]

**Cleveland Clinic Prospective Study (CHEST 2024):**
- Implementing peripheral NE protocol avoided 1 CVC day per patient
- 51.6% of patients never required central line insertion
- Safe, feasible, and associated with decreased CVC utilization

**2025 Follow-up data:**
- No safe maximum duration is established: SSC 2026 found insufficient data to recommend a duration, dose, or access site. In the Cleveland Clinic cohort the median peripheral infusion was 5.8 h (about 20% ran >24 h), with extravasation in 5.5% of patients and none needing surgery. Reassess the need for central access early and often
- Extravasation occurs primarily in the first 24 hours
- Concentration matters: 16-32 mcg/mL is safer than higher concentrations
- Supports SSC guideline that vasopressors should start peripherally rather than delaying for central access

**Systematic Review (2025):**
- 83 articles reviewed
- Noradrenaline CAN be administered peripherally
- Complications (thrombophlebitis, cellulitis, tissue necrosis) are possible but incidence is LOW
- Phentolamine is first-line for extravasation

**Practical guidance:**
- Use large-bore IV in proximal location (antecubital preferred)
- Monitor IV site every 1-2 hours
- Have phentolamine ready (5-10 mg diluted in 10 mL NS for local infiltration)
- Transition to central line when stable and practical`,citation:[8,9,12],next:"pdp-troubleshoot",summary:"Peripheral NE safe up to 48h per 2024-25 data — 51.6% never needed central line, use large-bore proximal IV, have phentolamine ready",skippable:!0},{id:"pdp-troubleshoot",type:"question",module:5,title:"Troubleshooting - Poor Response",body:`**If push-dose pressors are not achieving adequate MAP:**

Reassess the situation systematically.

**Common issues:**
1. **Hypovolemia** - pressors work poorly in empty tank
2. **Inadequate dose** - may need more frequent or larger doses
3. **Wrong agent** - switch from phenyl to epi if cardiac output low
4. **Ongoing hemorrhage** - source control + transfusion
5. **Acidosis** - severe acidosis impairs pressor response
6. **Tension pneumothorax** - decompress immediately
7. **Cardiac tamponade** - pericardiocentesis
8. **Adrenal insufficiency** - stress-dose steroids

What is the current clinical situation?`,citation:[1,3,9],options:[{label:"Suspected hypovolemia - needs more fluid",description:"Empty tank, IVC collapsed, volume responsive",next:"pdp-hypovolemia"},{label:"Phenylephrine not working - switch agents",description:"Possible low cardiac output or beta-blockade",next:"pdp-switch-agent"},{label:"Refractory despite adequate push-dose",description:"Multiple agents, high doses, still hypotensive",next:"pdp-refractory",urgency:"critical"},{label:"Ready to transition to continuous infusion",description:"Patient stabilizing, infusion now available",next:"pdp-transition"}],summary:"Systematic troubleshooting: hypovolemia (empty tank), wrong agent (phenyl failing = try epi), acidosis, obstructive causes"},{id:"pdp-hypovolemia",type:"info",module:5,title:"Hypovolemia - Volume First",body:`**Pressors work poorly in an empty tank.** [9]

**POCUS assessment:**
- IVC collapse on inspiration suggests volume responsiveness
- Hyperdynamic, empty-appearing LV
- Passive leg raise increases stroke volume

**Volume resuscitation:**
- Crystalloid: 500-1000 mL bolus, reassess
- Blood products if hemorrhagic shock
- LR preferred for large-volume resuscitation

**Evidence from PRESSURE study:** [4]
Patients who received >30 mL/kg fluids before phenylephrine required fewer and lower cumulative pressor doses.

**Balance:**
- Initial resuscitation: 30 mL/kg for sepsis (SSC 2021)
- After initial resuscitation: be restrictive [9]
- Most crystalloid extravasates (~95% leaves vasculature)
- Track net fluid balance - avoid >4-5L net positive

**Key insight:** Adequate preload + vasopressor is more effective than vasopressor alone.`,citation:[4,9],next:"pdp-troubleshoot",summary:"Pressors work poorly in empty tank — POCUS IVC, give 500-1000mL crystalloid, >30mL/kg initial sepsis resuscitation then restrict"},{id:"pdp-switch-agent",type:"info",module:5,title:"Switch Agents - Phenylephrine to Epinephrine",body:`**When phenylephrine fails, consider switching to epinephrine.** [1][11]

**Reasons phenylephrine may fail:**
1. **Low cardiac output** - phenylephrine increases afterload without inotropy, can worsen CO
2. **Bradycardia** - phenylephrine may cause reflex bradycardia
3. **Septic cardiomyopathy** - needs inotropic support
4. **Beta-blocker toxicity** - may benefit from combined approach

**Epinephrine advantages:** [1][6]
- Provides alpha (vasoconstriction) AND beta (inotropy, chronotropy)
- Increases cardiac output AND perfusion pressure
- Better response rate: 71.8% vs 55.9% for phenyl [11]

**If epinephrine also failing:**
- Consider vasopressin (non-catecholamine mechanism)
- Stress-dose steroids for refractory shock
- Methylene blue for NO-mediated vasodilation
- Reassess diagnosis (sepsis mimic? cardiogenic? obstructive?)

[Sepsis Consult](#/tree/sepsis)`,citation:[1,6,11],next:"pdp-troubleshoot",summary:"Phenylephrine failing: likely low CO — epi has 71.8% vs 55.9% response rate, consider vasopressin or methylene blue if refractory"},{id:"pdp-refractory",type:"info",module:5,title:"Refractory Shock",body:`**If shock persists despite adequate push-dose pressors + fluids:** [9]

**Reassess diagnosis:**
- Is this truly distributive shock?
- Rule out obstructive causes (PE, tamponade, tension PTX)
- Consider cardiogenic component
- Sepsis mimics (adrenal crisis, thyroid storm)

**Escalation ladder:**
1. **Maximize push-dose pressor** (more frequent dosing)
2. **Start continuous norepinephrine infusion** (can be peripheral)
3. **Add vasopressin** 0.03 units/min (usual fixed dose; FDA label range 0.01-0.07 units/min in septic shock, titrated by 0.005 units/min every 10-15 min)
4. **Stress-dose hydrocortisone** 50 mg IV q6h or 200 mg/day
5. **Consider methylene blue** 100 mg IV infusion over 6 h once daily x 3 doses (Ibarra-Estrada 2023 regimen, started within 24 h of norepinephrine) for NO-mediated vasodilation
6. **VA-ECMO** for refractory cardiogenic/mixed shock

**Methylene Blue:** [9]
- Ibarra-Estrada 2023 RCT: Shorter time to vasopressor discontinuation
- Inhibits NO synthase, restores vascular tone
- Consider when on multiple vasopressors + steroids

[Sepsis Consult - Refractory Shock](#/tree/sepsis)`,citation:[9],next:"pdp-transition",summary:"Refractory shock: escalation ladder — maximize pressor, add vasopressin, stress-dose hydrocortisone, methylene blue, consider VA-ECMO",safetyLevel:"critical"},{id:"pdp-transition",type:"info",module:5,title:"Transition to Continuous Infusion",body:`**Bridge to infusion - the goal of push-dose pressors.** [1][2]

**Timing:**
- Push-dose is temporary (5-15 minutes max duration as primary therapy)
- Continuous infusion should be prepared SIMULTANEOUSLY with push-dose administration
- Once infusion available, transition promptly

**Norepinephrine infusion (first-line for most shock):** [9]
- Start 0.05 mcg/kg/min (4-6 mcg/min)
- Titrate by 0.02-0.05 mcg/kg/min to MAP >=65
- Can start peripherally for up to 6 hours (SSC 2021)

**Epinephrine infusion (for bradycardia/low CO):**
- Start 0.01-0.05 mcg/kg/min
- Titrate to effect
- Increases lactate (expected, often positive prognostic sign)

**Transition technique:**
1. Start continuous infusion at low rate
2. Wait 5-10 minutes for steady state
3. Wean push-dose as infusion takes effect
4. Up-titrate infusion as needed
5. Monitor closely during transition period`,citation:[1,2,9],next:"pdp-summary",summary:"Push-dose is 5-15min bridge — prepare continuous infusion simultaneously, start low rate, wait 5-10min, wean push-dose as infusion takes effect"},{id:"pdp-summary",type:"result",module:5,title:"Push-Dose Pressors - Summary",body:`**Key takeaways:**

**Agent Selection:**
- [Epinephrine](#/drug/epinephrine/anaphylaxis push dose) - preferred for most situations (inopressor)
- [Phenylephrine](#/drug/phenylephrine/sepsis push dose vasopressor) - reserved for tachycardia with pure vasodilation
- [Norepinephrine](#/drug/norepinephrine/septic vasodilatory shock) - emerging push-dose use, primarily anesthesia settings

**Preparation:**
- Epi: 1 mL cardiac amp + 9 mL NS = 10 mcg/mL
- Phenyl: 1 mL (10 mg) + 100 mL NS = 100 mcg/mL
- LABEL SYRINGES CLEARLY

**Dosing:**
- Epi: 5-20 mcg IV push q1-5 min
- Phenyl: 50-200 mcg IV push q3-5 min

**Safety:**
- NEVER give cardiac arrest dose (1 mg epi) to patient with pulse
- Both safe peripherally at these concentrations
- Use pre-mixed syringes when available

**Transition:**
- Push-dose is a BRIDGE - prepare infusion simultaneously
- Once stable, transition to continuous norepinephrine or epinephrine infusion`,recommendation:"Push-dose pressors bridge the critical gap while continuous infusions are prepared. Epinephrine is preferred for most situations. ALWAYS dilute properly and label syringes. Transition to continuous infusion as soon as practical.",confidence:"definitive",citation:[1,2,3,6,9]}],c=["Indications & Patient Selection","Push-Dose Epinephrine","Push-Dose Phenylephrine","Push-Dose Norepinephrine","Troubleshooting & Escalation"],d=24,e=[{num:1,text:"Weingart S. EMCrit Podcast 6 - Push-Dose Pressors. EMCrit. Updated 2023."},{num:2,text:"Weingart S. EMCrit Podcast 205 - Push-Dose Pressors Update. EMCrit. 2018."},{num:3,text:"Acquisto NM, Bodkin RP, Goyette RE. Push-Dose Pressors in the Emergency Department. ACEP Now. 2021."},{num:4,text:"Panchal AR, Satyanarayan A, Baird JS, et al. Push-Dose Pressors During Peri-intubation Hypotension in the Emergency Department: A Case Series. West J Emerg Med. 2021;22(6):1304-1308."},{num:5,text:"Farkas J. PulmCrit - How to use IV epinephrine for anaphylaxis. EMCrit. Aug 2019."},{num:6,text:"Seybert AL, Sweeney BP. Push-Dose Vasopressors: Safety and Efficacy in Critically Ill Adults. REBEL EM. 2023."},{num:7,text:"Heffner AC, Swords DS, Neale MN, Jones AE. Incidence and factors associated with cardiac arrest complicating emergency airway management. Resuscitation. 2013;84(11):1500-1504."},{num:8,text:"Multiple Authors. Scoping Review: Is Push-Dose Norepinephrine a Better Choice? PMC. 2024."},{num:9,text:"Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021. Crit Care Med. 2021;49(11):e1063-e1143."},{num:10,text:"Brown SGA, Blackman KE, Stenlake V, Heddle R. Insect sting anaphylaxis; prospective evaluation of treatment with intravenous adrenaline and volume resuscitation. Emerg Med J. 2004;21(2):149-154."},{num:11,text:"Rotando A, Picard L, Bhatt S, et al. The Safety and Efficacy of Push Dose Vasopressors in Critically Ill Adults. Ann Pharmacother. 2023;57(4):413-421."},{num:12,text:"Loubani OM, Green RS. A Systematic Review of Extravasation and Local Tissue Injury from Administration of Vasopressors Through Peripheral Intravenous Catheters. J Crit Care. 2015;30(3):653.e9-653.e17."}];export{d as PUSH_DOSE_PRESSORS_NODE_COUNT,b as PUSH_DOSE_PRESSORS_NODES,c as PUSH_DOSE_PRESSORS_MODULE_LABELS,a as PUSH_DOSE_PRESSORS_CRITICAL_ACTIONS,e as PUSH_DOSE_PRESSORS_CITATIONS};
