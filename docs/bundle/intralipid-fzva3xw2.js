import"./shared-wvd4rcy7.js";var a=[{id:"ile-start",type:"info",module:1,title:"Lipid Emulsion Therapy",body:`[ILE Steps Summary](#/info/ile-summary) - quick reference.

**Intravenous Lipid Emulsion (ILE)** is rescue therapy for local anesthetic systemic toxicity (LAST) and other lipophilic drug overdoses. [1][2]

**Key points:**
- Standard formulation: 20% [Lipid Emulsion](#/drug/lipid-emulsion/LAST)
- Acts as a "lipid sink" absorbing lipophilic drugs from cardiac tissue
- May have direct cardiotonic effects independent of drug sequestration [3]
- ASRA recommended for LAST since 2010; endorsed by AHA 2023 [1][4]

**When to use:**
- Local anesthetic systemic toxicity (LAST) - any severity
- Refractory lipophilic drug overdose (BB, CCB, TCAs)
- Cardiac arrest from lipophilic agents unresponsive to ACLS

**Critical concept:** ILE is NOT first-line for most overdoses. Use as adjunct when conventional therapy fails.`,citation:[1,2,3,4],calculatorLinks:[{id:"ile-dosing",label:"ILE Dose Calculator"}],next:"ile-mechanism",summary:"Intralipid (ILE) for lipophilic drug toxicity with cardiovascular collapse — rescue therapy",safetyLevel:"critical"},{id:"ile-mechanism",type:"info",module:1,title:"Mechanism of Action",body:`**Three proposed mechanisms:** [3][5]

**1. Lipid Sink (Partitioning)**
- Lipid emulsion creates an expanded lipid compartment in plasma
- Lipophilic drugs redistribute from tissues (heart, brain) into this compartment
- Most supported for highly lipophilic agents (log P > 2): bupivacaine, amitriptyline, verapamil

**2. Metabolic/Energetic Effect**
- Provides fatty acids as alternative fuel source for myocardium
- May restore mitochondrial function impaired by local anesthetics
- Explains cardiotonic effects seen even without measurable drug sequestration

**3. Direct Cardiotonic**
- Increases intracellular calcium in cardiomyocytes
- Independent positive inotropic effect
- May work synergistically with catecholamines

**Lipophilicity determines response:**
| Drug | Log P | Expected ILE Response |
|------|-------|----------------------|
| Bupivacaine | 3.4 | Excellent |
| Amitriptyline | 4.9 | Good |
| Verapamil | 3.8 | Good |
| Metoprolol | 1.9 | Modest |
| Atenolol | 0.2 | Poor |`,citation:[3,5],next:"ile-indications-question",summary:'ILE creates "lipid sink" absorbing lipophilic drugs + provides energy substrate to myocardium',skippable:!0},{id:"ile-indications-question",type:"question",module:2,title:"Clinical Indication",body:`**Select the clinical scenario:**

ILE is indicated for LAST (primary indication) and considered for refractory lipophilic drug toxicity. [1][2][6]

**LAST is the ONLY well-established indication with high-quality evidence.** Other uses are extrapolated from case reports and animal models.`,citation:[1,2,6],options:[{label:"Local Anesthetic Systemic Toxicity (LAST)",description:"Seizures, arrhythmias, or cardiac arrest after LA injection",next:"ile-last",urgency:"critical"},{label:"Calcium Channel Blocker Overdose",description:"Refractory shock despite HIET and vasopressors",next:"ile-ccb",urgency:"urgent"},{label:"Beta-Blocker Overdose",description:"Refractory bradycardia/hypotension despite glucagon and HIET",next:"ile-bb",urgency:"urgent"},{label:"TCA Overdose",description:"Cardiac arrest or refractory arrhythmias despite bicarbonate",next:"ile-tca",urgency:"critical"},{label:"Other Lipophilic Drug Toxicity",description:"Diphenhydramine, bupropion, clomipramine, etc.",next:"ile-other"}],summary:"Strongest evidence: local anesthetic systemic toxicity (LAST). Consider for CCB, BB, TCA toxicity"},{id:"ile-last",type:"info",module:2,title:"LAST - Local Anesthetic Systemic Toxicity",body:`**ILE is the standard of care for LAST** per ASRA and AHA guidelines. [1][4]

**Recognition:**
- **CNS toxicity (early):** Perioral numbness, metallic taste, tinnitus, agitation, confusion, seizures
- **Cardiovascular toxicity:** Hypotension, bradycardia, wide QRS, VT/VF, asystole
- May progress rapidly from CNS to CV collapse
- Bupivacaine is most cardiotoxic; lidocaine has higher CNS:CV toxicity ratio

**When to give ILE:**
- **At first signs of severe toxicity:** Do NOT wait for cardiac arrest
- Seizures refractory to benzodiazepines
- Significant hemodynamic instability
- Any cardiac arrhythmia
- Cardiac arrest

**ASRA checklist:** [1]
1. Stop LA injection immediately
2. Call for help and ILE
3. Airway management (100% O2)
4. [Midazolam](#/drug/midazolam/seizure) for seizures (avoid propofol initially)
5. Begin ILE per protocol
6. If arrest: start CPR, may need prolonged resuscitation

[LAST Treatment Checklist](https://asra.com/docs/default-source/guidelines-articles/local-anesthetic-systemic-toxicity-rgb.pdf)`,citation:[1,4],next:"ile-dosing-protocol",summary:"LAST (bupivacaine, lidocaine toxicity): ILE is first-line alongside standard ACLS — start immediately",safetyLevel:"critical"},{id:"ile-ccb",type:"info",module:2,title:"Calcium Channel Blocker Overdose",body:`**ILE for refractory CCB toxicity** - use AFTER standard therapies. [6][7]

**First-line treatments (do these first):**
1. Aggressive IV fluids
2. IV calcium (calcium chloride 1-2 g or gluconate 3-6 g)
3. High-dose insulin-euglycemic therapy (HIET) - see [CCB Overdose](#/tree/ccb-od)
4. Vasopressors (norepinephrine, epinephrine)
5. Glucagon if concurrent beta-blocker

**When to add ILE:**
- Shock refractory to fluids + calcium + HIET + vasopressors
- Cardiac arrest
- PEA arrest unresponsive to standard ACLS

**Evidence:** [7][8]
- Case reports and animal models support use
- One 3-year retrospective: 80% response rate in CCB/BB toxicity treated with ILE
- No RCTs exist - expert consensus only

**Highly lipophilic CCBs (better ILE candidates):**
- Verapamil (log P 3.8)
- Diltiazem (log P 2.8)
- Amlodipine (log P 3.0)

**ACMT position:** ILE is reasonable for serious instability from highly lipophilic agents.`,citation:[6,7,8],next:"ile-dosing-protocol",summary:"CCB overdose with shock: ILE as adjunct to HIET, vasopressors, and calcium — not first-line"},{id:"ile-bb",type:"info",module:2,title:"Beta-Blocker Overdose",body:`**ILE for refractory beta-blocker toxicity** - use AFTER standard therapies. [6][9]

**First-line treatments (do these first):**
1. IV fluids for preload optimization
2. Glucagon 3-10 mg IV bolus, then infusion 2-5 mg/hr
3. Calcium (calcium chloride or gluconate)
4. High-dose insulin-euglycemic therapy (HIET)
5. Vasopressors (epinephrine preferred for inotropy)
6. Transcutaneous pacing if bradycardia

See [Beta-Blocker Overdose](#/tree/beta-blocker-od)

**When to add ILE:**
- Shock refractory to glucagon + HIET + vasopressors
- Cardiac arrest
- Do NOT move ILE earlier for lipophilic agents (propranolol): AHA 2023 states ILE is not likely to be beneficial for life-threatening beta-blocker poisoning (Class 3, LOE C-LD)

**Evidence:** [9]
- Animal models and case reports support efficacy
- Best evidence for propranolol (most lipophilic, log P 3.5)
- Less clear benefit for hydrophilic agents (atenolol, sotalol)

**Lipophilic beta-blockers (better ILE candidates):**
- Propranolol (log P 3.5)
- Labetalol (log P 2.3)
- Carvedilol (log P 4.2)

**Hydrophilic beta-blockers (unlikely to benefit):**
- Atenolol (log P 0.2)
- Sotalol (log P -0.6)`,citation:[6,9],next:"ile-dosing-protocol",summary:"Beta-blocker overdose: ILE for propranolol and other lipophilic BB — use after glucagon and HIET fail"},{id:"ile-tca",type:"info",module:2,title:"TCA Overdose",body:`**ILE for refractory TCA toxicity** - controversial, use after bicarbonate. [6][10]

**First-line treatment is sodium bicarbonate:**
- Titrate to QRS narrowing and resolution of hypotension; do NOT let serum pH exceed 7.50-7.55 or sodium exceed 150-155 mEq/L (these are ceilings, not targets)
- QRS narrowing is the treatment endpoint
- Bolus 1-2 mEq/kg, then infusion
- See [TCA Overdose](#/tree/tca-toxidrome)

**When to consider ILE:**
- Cardiac arrest refractory to bicarbonate
- Hemodynamic collapse despite maximal therapy
- Wide QRS with refractory hypotension

**Evidence is mixed:** [10][11]
- One swine model showed ILE equivalent to bicarbonate (not superior)
- Case reports of ROSC with ILE in refractory TCA arrest
- No proven benefit over bicarbonate as first-line

**TCAs are highly lipophilic (log P 4-5):**
- Amitriptyline (log P 4.9)
- Nortriptyline (log P 4.5)
- Desipramine (log P 4.0)

**ACMT position:** [6]
"ILE is reasonable to consider in cardiac arrest from TCA overdose when sodium bicarbonate has been administered."`,citation:[6,10,11],next:"ile-dosing-protocol",summary:"TCA overdose: sodium bicarbonate remains first-line — ILE as rescue for refractory cardiovascular collapse",skippable:!0},{id:"ile-other",type:"info",module:2,title:"Other Lipophilic Drug Toxicity",body:`**Case reports support ILE use for various lipophilic agents:** [6][12]

**Reported successes:**
- Diphenhydramine (cardiac arrest)
- Bupropion (refractory seizures, cardiac arrest)
- Clomipramine
- Quetiapine
- Cocaine (with concurrent local anesthetic effects)
- Flecainide
- Lamotrigine

**General principle:**
Consider ILE when:
1. Agent is highly lipophilic (log P > 2)
2. Life-threatening toxicity present
3. Standard antidotes have failed or are unavailable
4. Cardiac arrest has occurred

**ACMT position statement:** [6]
"In circumstances where there is serious hemodynamic, or other, instability from a xenobiotic with a high degree of lipid solubility, lipid resuscitation therapy is viewed as a reasonable consideration for therapy, even if the patient is not in cardiac arrest."

**What ILE is NOT indicated for:**
- Routine overdose without hemodynamic compromise
- Hydrophilic drug toxicity (digoxin, lithium, salicylates)
- As alternative to specific antidotes (e.g., DigiFab for digoxin)`,citation:[6,12],next:"ile-dosing-protocol",summary:"Other lipophilic agents: consider ILE for diphenhydramine, bupropion, clomipramine toxicity as rescue",skippable:!0},{id:"ile-dosing-protocol",type:"info",module:3,title:"ILE Dosing Protocol",body:`**Standard ILE Protocol (ASRA 2020 checklist):** [1]

Use **20% [Lipid Emulsion](#/drug/lipid-emulsion/LAST)** (Intralipid, Liposyn)

**BOLUS:**
- **1.5 mL/kg** IV (lean body mass) over 2-3 minutes
- For 70 kg patient: ~100 mL

**INFUSION:**
- **0.25 mL/kg/min** continuous
- May double to 0.5 mL/kg/min if circulatory stability not attained
- Continue for at least 10-15 minutes after hemodynamic stability

**If cardiac arrest or recurrent instability:**
- Repeat bolus 1-2 times at 5-minute intervals
- Double infusion rate to 0.5 mL/kg/min

**MAXIMUM DOSE:**
- **~10 mL/kg over the first 30 minutes** (ASRA 2020 upper limit)
- For 70 kg patient: ~700 mL

**Practical tip:** For patients >70 kg, start with ~100 mL bolus. For patients <40 kg or children, use a pump and calculate precisely.`,citation:[1],calculatorLinks:[{id:"ile-dosing",label:"ILE Dose Calculator"}],next:"ile-admin-details",treatment:{firstLine:{drug:"Lipid Emulsion 20%",dose:"1.5 mL/kg bolus, then 0.25 mL/kg/min infusion",route:"IV",frequency:"Bolus over 2-3 min, continuous infusion",duration:"Until stable for 10+ minutes",notes:"May repeat bolus x2 at 5 min intervals if unstable. Max ~10 mL/kg in 30 min."},monitoring:"Hemodynamics (BP, HR, rhythm), clinical response, triglycerides if prolonged use."},summary:"Bolus 1.5 mL/kg 20% lipid over 2-3 min, then infusion 0.25 mL/kg/min — may repeat bolus x2",safetyLevel:"critical"},{id:"ile-admin-details",type:"info",module:3,title:"Administration Details",body:`**Practical considerations:** [1][2]

**IV Access:**
- Peripheral IV is acceptable (20% lipid emulsion is safe peripherally)
- Central line preferred if available but DO NOT delay for access
- Large bore (18G or larger) recommended for rapid bolus

**Administration:**
- Draw up in large syringes (60 mL) for bolus
- Use IV tubing (not a pump) for initial bolus to ensure rapid delivery
- Switch to pump for infusion phase
- Bolus should be given over 2-3 minutes (lean body mass) — push it, do not run as a slow drip

**Compatible lines:**
- Can run through same line as crystalloids
- Avoid mixing with other medications if possible
- Flush line before/after if alternating with pressors

**Storage:**
- Room temperature or refrigerated
- Protect from light if stored long-term
- Check expiration date
- Should be available in OR, ED, procedural areas

**Standard supply:** Most hospitals stock 500 mL bags of 20% lipid emulsion in OR and pharmacy.`,citation:[1,2],next:"ile-cpr-modifications",summary:"Use 20% lipid emulsion via large-bore IV — can give via peripheral or central line",skippable:!0},{id:"ile-cpr-modifications",type:"info",module:3,title:"CPR Modifications for LAST",body:`**LAST-associated cardiac arrest has unique considerations:** [1][4]

**Epinephrine dosing:**
- Use **smaller doses** than standard ACLS (<1 mcg/kg)
- Start with 10-100 mcg IV, NOT 1 mg
- High-dose epinephrine may worsen arrhythmias and reduce ILE efficacy
- ASRA: "Avoid epinephrine doses >1 mcg/kg"

**Avoid:**
- [Vasopressin](#/drug/vasopressin/refractory shock) - may worsen outcomes in LA toxicity
- **Calcium channel blockers** - contraindicated
- **Beta-blockers** - contraindicated
- **Lidocaine or local anesthetics** - will worsen toxicity
- [Propofol](#/drug/propofol/refractory se) for seizures initially (lipid vehicle, cardiac depression)

**Prolonged resuscitation:**
- LAST patients may have ROSC after 60+ minutes of CPR
- ILE provides ongoing drug sequestration
- Continue CPR longer than usual before terminating
- Consider ECMO/ECPR if available

**Defibrillation:**
- Standard joules for VF/VT
- May require multiple shocks as ILE takes effect
- ILE does not interfere with defibrillation`,citation:[1,4],next:"ile-monitoring",summary:"During cardiac arrest: continue CPR, give ILE bolus, avoid vasopressin (impairs lipid distribution)",safetyLevel:"warning"},{id:"ile-monitoring",type:"info",module:4,title:"Monitoring During ILE",body:`**Real-time monitoring:** [1][2]

**Hemodynamics:**
- Continuous cardiac monitoring (rhythm, rate)
- Arterial line if available (BP, waveform)
- Pulse oximetry
- Capnography (ROSC detection, ventilation)

**Clinical response markers:**
- ROSC (in arrest)
- Blood pressure improvement (MAP >65)
- Heart rate normalization
- QRS narrowing (if widened)
- Resolution of seizures
- Improved mentation

**When to repeat bolus:**
- Persistent hemodynamic instability
- Recurrent arrhythmias
- No response after 5 minutes
- May repeat 1-2 additional times

**Duration:**
- Continue infusion for **at least 10-15 minutes** after stability achieved
- Some sources recommend up to 60 minutes post-stability
- Lipophilic drugs may redistribute from lipid compartment as ILE is metabolized
- Watch for "recrudescence" - return of toxicity after ILE stopped`,citation:[1,2],next:"ile-endpoints",summary:"Monitor BP, HR, ECG, and mental status — expect improvement within 15-30 min of bolus",skippable:!0},{id:"ile-endpoints",type:"info",module:4,title:"Treatment Endpoints",body:`**When to stop ILE:** [1][2]

**Clinical stability achieved:**
- Stable blood pressure (MAP >65) for 10+ minutes
- Stable heart rate and rhythm
- Resolution of neurologic symptoms
- No recurrence of toxicity

**Maximum dose reached:**
- ~10 mL/kg in first 30 minutes
- Continuing beyond this increases adverse effect risk
- If still unstable: consider ECMO, other rescue therapies

**Weaning protocol:**
- Once stable 10-15 minutes, decrease infusion rate by 50%
- Observe for recurrence
- Stop if remains stable for additional 15 minutes
- Monitor for 4-6 hours minimum after discontinuation

**Recrudescence:**
- Toxicity may return as ILE metabolized (6-12 hours)
- Particularly with long-acting agents (bupivacaine, extended-release CCB)
- Consider restarting ILE if symptoms recur
- Admit to monitored setting`,citation:[1,2],next:"ile-lab-interference",summary:"Stop infusion when hemodynamically stable — max total dose 10 mL/kg over first 30 minutes",safetyLevel:"warning"},{id:"ile-lab-interference",type:"info",module:4,title:"Laboratory Interference",body:`**ILE causes significant lab interference:** [2][13]

**Lipemia affects these assays:**
- Electrolytes (falsely elevated or decreased)
- Troponin (may be falsely elevated)
- Liver enzymes
- Lipase
- Drug levels (may be undetectable or falsely low)
- Glucose (variable)
- Magnesium

**Practical approach:**
- Draw labs BEFORE ILE if possible
- Note on lab orders that patient received ILE
- Use point-of-care testing for glucose if available
- Labs typically normalize 12-24 hours after ILE stopped
- Triglyceride levels will be markedly elevated

**Monitoring despite interference:**
- Clinical assessment takes priority
- Trend values rather than absolute numbers
- VBG/ABG pH and lactate less affected
- Repeat labs in 12-24 hours once lipemia clears

**Triglycerides:**
- Expected to be markedly elevated (>1000 mg/dL)
- Not a contraindication to additional ILE if clinically needed
- Check before discharge to ensure clearing`,citation:[2,13],next:"ile-complications",summary:"ILE causes lipemia interfering with BMP, LFTs, coags, troponin — send labs BEFORE or wait 2-4h",safetyLevel:"warning"},{id:"ile-complications",type:"info",module:5,title:"Complications & Adverse Effects",body:`**ILE is generally safe in acute use, but complications can occur:** [2][6][13]

**Reported adverse effects:**

**Pulmonary:**
- ARDS (rare, typically with massive doses)
- Fat embolism syndrome (very rare)
- Impaired oxygenation

**Metabolic:**
- Hypertriglyceridemia (expected, usually transient)
- Acute pancreatitis (rare, dose-related)
- Hyperglycemia

**Hematologic:**
- Fat overload syndrome (hepatosplenomegaly, coagulopathy, seizures)
- Only reported with prolonged infusions >12 mL/kg

**Drug interactions:**
- May interfere with vasopressor efficacy
- Propofol is also a lipid emulsion (avoid concurrent use if possible)
- May affect drug clearance and half-lives

**Contraindications are RELATIVE in cardiac arrest:**
- Egg/soy allergy - theoretical, NOT contraindication in arrest
- Severe hyperlipidemia (TG >400) - relative contraindication
- Proceed with ILE in life-threatening toxicity regardless`,citation:[2,6,13],next:"ile-special-pops",summary:"Complications: lipemia, pancreatitis (rare), ARDS (very rare), lab interference — generally well-tolerated",skippable:!0},{id:"ile-special-pops",type:"info",module:5,title:"Special Populations",body:`**Pediatrics:** [1][14]
- Same dosing: 1.5 mL/kg bolus, 0.25 mL/kg/min infusion
- Use pump for precise dosing in small children
- Maximum dose ~10 mL/kg over first 30 min applies
- LAST can occur in children receiving nerve blocks

**Pregnancy:** [1]
- ILE is indicated for maternal LAST
- Treat mother first (fetal survival depends on maternal resuscitation)
- No specific dose adjustments
- Consider early cesarean if near term and maternal arrest

**Obesity:**
- Use ideal body weight or lean body mass for dosing
- Actual body weight may lead to overdosing
- For cardiac arrest, may use actual weight initially

**Renal/Hepatic impairment:**
- No dose adjustment needed for acute rescue
- Lipid clearance may be delayed
- Monitor triglycerides if prolonged infusion needed

**Elderly:**
- No specific dose adjustment
- May have delayed lipid clearance
- Higher risk of fat overload with prolonged use`,citation:[1,14],next:"ile-disposition",summary:"Pediatric dosing same mL/kg as adult. Pregnancy: ILE is safe. Soy allergy: theoretical risk, give anyway in arrest",skippable:!0},{id:"ile-disposition",type:"question",module:5,title:"Post-ILE Disposition",body:`**All patients receiving ILE require monitored observation:** [1][2]

**Key considerations:**
- Risk of recrudescence (toxicity recurrence) as ILE metabolized
- Lab interference resolves over 12-24 hours
- Ongoing assessment for complications
- Address underlying cause (needle placement, overdose, etc.)

What is the clinical status?`,citation:[1,2],options:[{label:"Stable - ROSC achieved, hemodynamically stable",description:"BP stable, rhythm stable, awake/arousable",next:"ile-dispo-stable"},{label:"Still requiring vasopressors",description:"Hemodynamics improved but dependent on support",next:"ile-dispo-icu",urgency:"urgent"},{label:"Refractory/No response to ILE",description:"Persistent arrest or shock despite max ILE",next:"ile-dispo-refractory",urgency:"critical"}],summary:"Determine disposition based on clinical response and underlying toxicity"},{id:"ile-dispo-stable",type:"result",module:5,title:"Stable - ICU Admission",body:`**Admit to ICU or monitored setting for minimum 4-6 hours observation.** [1]

**Monitoring:**
- Continuous cardiac monitoring
- Frequent vital signs
- Neuro checks (if LAST from procedure)
- Watch for recrudescence

**Labs:**
- Repeat BMP, troponin, LFTs in 12-24 hours
- Triglycerides to confirm clearance
- Drug levels if applicable

**Reporting:**
- Report all LAST cases to www.lipidrescue.org
- Quality improvement review if procedural LAST

**Discharge criteria:**
- 6+ hours observation without recurrence
- Normal mentation
- Stable hemodynamics
- Labs clearing
- Outpatient follow-up arranged`,recommendation:"ICU or monitored admission for minimum 4-6 hours. Watch for recrudescence as ILE is metabolized. Discharge once clinically stable and labs clearing.",confidence:"definitive",citation:[1],summary:"Stable after ILE: ICU admission for observation, repeat labs in 4-6h when lipemia clears"},{id:"ile-dispo-icu",type:"result",module:5,title:"Vasopressor-Dependent - ICU Admission",body:`**ICU admission required for ongoing hemodynamic support.** [1][2]

**Management:**
- Continue vasopressors as needed
- Wean as tolerated
- May continue low-dose ILE infusion if recurrent instability
- Optimize volume status
- Serial labs (despite lipemia)

**Consider:**
- Toxicology consultation
- Source control (remove depot LA if applicable)
- Hemodialysis NOT helpful for lipophilic drugs
- ECMO if refractory and available

**Prognosis:**
- Most LAST patients recover completely if ROSC achieved
- Neurologic outcome depends on duration of arrest
- BB/CCB overdose may require days of support`,recommendation:"ICU admission with continued hemodynamic support. Continue vasopressors, consider ongoing ILE infusion. Toxicology consultation recommended.",confidence:"definitive",citation:[1,2],summary:"ICU for ongoing vasopressor requirement or persistent toxicity — may need repeat ILE dosing"},{id:"ile-dispo-refractory",type:"result",module:5,title:"Refractory - Consider ECMO",body:`**If ILE + standard measures have failed:** [4][15]

**VA-ECMO/ECPR:**
- Consider early ECMO cannulation for refractory LAST arrest
- May provide cardiac support while drug clears
- Best outcomes when initiated early
- Contact ECMO center immediately if not on-site

**Continued CPR:**
- LAST patients may have delayed ROSC (60+ minutes reported)
- Continue high-quality CPR while arranging ECMO
- Continue ILE during CPR (at infusion rate)

**Transport:**
- If ECMO not available, consider transport with ongoing CPR
- Mechanical CPR device helpful for transport

**Prognosis:**
- Without ECMO, refractory LAST arrest has poor prognosis
- With ECMO, case reports of full neurologic recovery
- Earlier ECMO cannulation associated with better outcomes`,recommendation:"Consider VA-ECMO/ECPR for refractory LAST arrest. Continue CPR and ILE while arranging ECMO. Early cannulation associated with better outcomes.",confidence:"recommended",citation:[4,15],treatment:{firstLine:{drug:"VA-ECMO",dose:"Per ECMO protocol",route:"Cannulation",frequency:"Continuous",duration:"Until cardiac recovery",notes:"Consider early if refractory to ILE + ACLS"},monitoring:"ECMO flows, oxygenation, anticoagulation per protocol."},summary:"Refractory cardiovascular collapse: consider ECMO if available — ILE buys time for definitive care",safetyLevel:"critical"},{id:"ile-summary",type:"info",module:1,title:"ILE Quick Reference",body:`**LIPID EMULSION 20% (Intralipid) PROTOCOL**

**BOLUS:**
1.5 mL/kg IV (lean body mass) over 2-3 minutes
- 70 kg patient: ~100 mL
- May repeat x2 at 5-minute intervals

**INFUSION:**
0.25 mL/kg/min (15 mL/kg/hr)
- 70 kg patient: ~17.5 mL/min or ~1050 mL/hr
- Double rate to 0.5 mL/kg/min if unstable

**MAXIMUM:**
~10 mL/kg in first 30 minutes (ASRA 2020 upper limit)
- 70 kg patient: ~700 mL max

**DURATION:**
Continue infusion 10-15 minutes after hemodynamic stability

**CPR MODIFICATIONS:**
- Low-dose epinephrine (<1 mcg/kg)
- Avoid vasopressin, lidocaine, calcium blockers
- Prolonged resuscitation may be needed

**INDICATIONS:**
- LAST (primary)
- Refractory BB/CCB/TCA toxicity
- Cardiac arrest from lipophilic agents`,citation:[1],calculatorLinks:[{id:"ile-dosing",label:"ILE Dose Calculator"}],summary:"ILE: 1.5 mL/kg bolus over 2-3 min → 0.25 mL/kg/min infusion, max 10 mL/kg in 30 min — strongest for LAST"}],b=["Overview","Indications","Dosing Protocol","Monitoring & Endpoints","Complications & Disposition"],c=21,d=[{text:"Intralipid 20% bolus: 1.5 mL/kg IV (lean body mass) over 2-3 minutes (may repeat x2 at 5-min intervals)",nodeId:"ile-dosing-protocol"},{text:"Intralipid 20% infusion: 0.25 mL/kg/min continuous (double to 0.5 if unstable)",nodeId:"ile-dosing-protocol"},{text:"Maximum dose: ~10 mL/kg in first 30 minutes (~700 mL for 70 kg patient)",nodeId:"ile-dosing-protocol"},{text:"Continue infusion 10-15 minutes after hemodynamic stability achieved",nodeId:"ile-endpoints"},{text:"Modified CPR for LAST: use small-dose epinephrine (<1 mcg/kg), avoid vasopressin and propofol",nodeId:"ile-cpr-modifications"},{text:"Best evidence for LAST (standard of care per ASRA/AHA), also used for lipophilic drug OD (BB/CCB/TCA)",nodeId:"ile-indications-question"},{text:"Stop local anesthetic injection immediately at first signs of toxicity",nodeId:"ile-last"},{text:"Prolonged CPR may be needed (60+ min) - ILE provides ongoing drug sequestration",nodeId:"ile-cpr-modifications"},{text:"Consider VA-ECMO for refractory LAST arrest (early cannulation improves outcomes)",nodeId:"ile-dispo-refractory"},{text:"Monitor for recrudescence 4-6 hours after stopping ILE (toxicity may return as ILE metabolized)",nodeId:"ile-endpoints"}],e=[{num:1,text:"Neal JM, Neal EJ, Weinberg GL. American Society of Regional Anesthesia and Pain Medicine Local Anesthetic Systemic Toxicity checklist: 2020 version. Reg Anesth Pain Med. 2021;46(1):81-82. (updates the 2018 ASRA Third Practice Advisory; upper-limit lipid dose ~10 mL/kg over first 30 min)"},{num:2,text:"Fettiplace MR, Weinberg G. The Mechanisms Underlying Lipid Resuscitation Therapy. Reg Anesth Pain Med. 2018;43(2):138-149."},{num:3,text:"Weinberg GL. Lipid Emulsion Infusion: Resuscitation for Local Anesthetic and Other Drug Overdose. Anesthesiology. 2012;117(1):180-187."},{num:4,text:"Panchal AR, Bartos JA, Cabanas JG, et al. Part 3: Adult Basic and Advanced Life Support: 2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2020;142(16_suppl_2):S366-S468."},{num:5,text:"Fettiplace MR, Akpa BS, Rubinstein I, Bhattaram VK, et al. Redistribution vs. Metabolic Augmentation: Which is the Dominant Mechanism of ILE? Reg Anesth Pain Med. 2015;40(6):563-567."},{num:6,text:"American College of Medical Toxicology. ACMT Position Statement: Interim Guidance for the Use of Lipid Resuscitation Therapy. J Med Toxicol. 2017;13(1):123-126."},{num:7,text:"Levine M, Hoffman RS, Lavergne V, et al. Systematic Review of the Effect of Intravenous Lipid Emulsion Therapy for Non-Local Anesthetic Toxicity. Clin Toxicol. 2016;54(3):194-221."},{num:8,text:"Geib AJ, Liebelt E, Manini AF, et al. Role of ILE in the Management of CCB and BB Overdose: 3 Years Experience. J Med Toxicol. 2015;11(3):346-352."},{num:9,text:"Rotella JA, Greene SL, Koutsogiannis Z, et al. Treatment for beta-blocker poisoning: a systematic review. Clin Toxicol (Phila). 2020;58:943-983."},{num:10,text:"Varney SM, Bebarta VS, Vargas TE, Boudreau S, Castaneda M. Intravenous lipid emulsion therapy does not improve hypotension compared to sodium bicarbonate for tricyclic antidepressant toxicity: a randomized, controlled pilot study in a swine model. Acad Emerg Med. 2014;21:1212-1219."},{num:11,text:"Harvey M, Cave G. Intralipid Outperforms Sodium Bicarbonate in a Rabbit Model of Clomipramine Toxicity. Ann Emerg Med. 2007;49(2):178-185."},{num:12,text:"Gosselin S, Hoegberg LC, Hoffman RS, et al. Evidence-Based Recommendations on the Use of Intravenous Lipid Emulsion Therapy. Clin Toxicol. 2016;54(10):899-923."},{num:13,text:"Grunbaum AM, Gilfix BM, Gosselin S, Blank DW. Analytical interferences resulting from intravenous lipid emulsion. Clin Toxicol (Phila). 2012;50(9):812-817."},{num:14,text:"Walker BJ, Long JB, Sathyamoorthy M, et al. Complications in pediatric regional anesthesia: an analysis of more than 100,000 blocks from the Pediatric Regional Anesthesia Network. Anesthesiology. 2018;129(4):721-732."},{num:15,text:"Mirtallo JM, Dasta JF, Kleinschmidt KC, Varon J. State of the Art Review: Intravenous Fat Emulsions: Current Applications, Safety Profile, and Clinical Implications. Ann Pharmacother. 2010;44(4):688-700."}];export{c as INTRALIPID_NODE_COUNT,a as INTRALIPID_NODES,b as INTRALIPID_MODULE_LABELS,d as INTRALIPID_CRITICAL_ACTIONS,e as INTRALIPID_CITATIONS};
