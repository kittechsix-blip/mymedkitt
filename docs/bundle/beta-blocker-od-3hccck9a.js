import"./shared-bhdkw3cb.js";var a=[{id:"bb-start",type:"question",module:1,title:"Beta-Blocker Overdose — Initial Assessment",body:`[Beta-Blocker OD Steps Summary](#/info/bb-steps-summary) — quick reference.

Beta-blocker toxicity causes **bradycardia, hypotension, and hypoglycemia** (the classic triad). Hypoglycemia is especially common in children [1][2].

**Agent characteristics matter:**
• **Lipophilic** (propranolol, metoprolol, carvedilol) — cross BBB → CNS depression, seizures
• **Hydrophilic** (atenolol, nadolol) — less CNS effects, dialyzable
• **Propranolol** — sodium channel blockade → QRS widening (treat like TCA with sodium bicarb)
• **Sotalol** — QT prolongation, Torsades risk (Class III antiarrhythmic effect)
• **Carvedilol** — alpha blockade → more profound hypotension

**Agent-Specific Guide** — propranolol, sotalol, carvedilol highlighted.

Other causes of a slow pulse: [Bradycardia Hub](#/tree/bradycardia-hub)

What is the patient's current clinical status?`,images:[{src:"images/beta-blocker-od/first-degree-avblock.jpg",alt:"12-lead ECG showing first-degree AV block with prolonged PR interval >300ms characteristic of beta-blocker toxicity",caption:"Beta-blocker toxicity ECG — first-degree AV block (PR >300 ms). Progressive findings: PR prolongation → sinus bradycardia → junctional escape → QRS widening (propranolol adds Na⁺ channel blockade → treat like TCA). (CC BY-SA 4.0, James Heilman MD)"}],citation:[1,2],calculatorLinks:[{id:"bb-agent-guide",label:"Agent-Specific Guide"}],options:[{label:"Mild — asymptomatic or mild bradycardia",description:"Alert, HR 50-60, BP normal. No CNS depression.",next:"bb-mild"},{label:"Moderate — symptomatic bradycardia/hypotension",description:"HR <50 or SBP <90, but no seizures or cardiac arrest.",next:"bb-stabilize"},{label:"Severe / Critical",description:"Seizure, cardiac arrest, profound shock, or QRS widening.",next:"bb-stabilize",urgency:"critical"}],summary:"Classic triad: bradycardia + hypotension + hypoglycemia — propranolol causes QRS widening, sotalol causes QT prolongation",safetyLevel:"warning"},{id:"bb-mild",type:"info",module:1,title:"Mild Toxicity — Monitoring",body:`**Mild beta-blocker toxicity:**
• Sinus bradycardia (HR 50-60)
• Normal blood pressure
• Alert mental status
• No hypoglycemia

**Still requires close monitoring:**
• Continuous cardiac monitoring
• IV access
• Baseline ECG — check for QRS widening (propranolol) or QT prolongation (sotalol)
• Fingerstick glucose q1-2h (especially children)
• Serial vitals q15-30 min

**Extended-release formulations** can cause delayed and prolonged toxicity — observe for 24-48 hours [1][3].

Proceed to initial stabilization measures.`,citation:[1,3],next:"bb-stabilize",summary:"Mild toxicity still needs continuous monitoring — extended-release formulations cause delayed toxicity for 24-48h"},{id:"bb-agent-specific",type:"info",module:1,title:"Agent-Specific Considerations",body:`**PROPRANOLOL** — The Dangerous One:
• Most lipophilic — crosses BBB easily
• **Sodium channel blockade** → QRS widening (like TCA)
• Seizures common
• **Treat QRS >100ms with [Sodium Bicarbonate](#/drug/sodium-bicarbonate/propranolol) 1-2 mEq/kg** [1][2]

**SOTALOL** — The Arrhythmogenic One:
• Class III antiarrhythmic effect (K+ channel blockade)
• **QT prolongation** → Torsades de pointes risk
• Monitor QTc closely
• Have [Magnesium Sulfate](#/drug/magnesium-sulfate/torsades) 2g IV ready [1]
• May require overdrive pacing for Torsades

**CARVEDILOL** — The Hypotensive One:
• Combined alpha + beta blockade
• More profound hypotension due to alpha-1 blockade
• May need higher vasopressor doses [1]

**ATENOLOL/NADOLOL** — Hydrophilic:
• Less CNS effects
• Small volume of distribution
• **Dialyzable** — consider hemodialysis in severe cases [1][3]`,citation:[1,2,3],calculatorLinks:[{id:"bb-agent-guide",label:"Agent-Specific Guide"}],next:"bb-stabilize",summary:"Propranolol: QRS widening → NaHCO3; Sotalol: QT/Torsades → Mg + pacing; Carvedilol: alpha block → worse hypotension",safetyLevel:"critical"},{id:"bb-stabilize",type:"info",module:2,title:"Initial Stabilization",body:`**Initiate immediately:**
• ABCs — airway management if CNS depression
• Two large-bore IVs
• Continuous cardiac monitoring
• 12-lead ECG — look for QRS widening (propranolol) or QT prolongation (sotalol)
• Fingerstick glucose — treat hypoglycemia (D50 if needed)
• BMP, lactate, blood gas

**GI Decontamination:**
• [Activated Charcoal](#/drug/activated-charcoal/beta blocker) 1 g/kg (max 50g) if ingestion within 1-2 hours and airway protected [1]
• Consider whole bowel irrigation for sustained-release formulations [1]

**First-line intervention:**
• [Atropine](#/drug/atropine/beta blocker bradycardia) 0.5-1mg IV — usually ineffective but try first [1][2]
• Expect minimal response — beta-blockers work downstream of muscarinic receptors`,citation:[1,2],next:"bb-atropine",summary:"ABCs, cardiac monitoring, ECG for QRS/QT, glucose, charcoal if <2h — atropine first but usually ineffective"},{id:"bb-atropine",type:"question",module:2,title:"Atropine Response",body:`**[Atropine](#/drug/atropine/beta blocker bradycardia)** 0.5-1mg IV
• May repeat q3-5 min to max 3mg total
• **Usually ineffective** in beta-blocker toxicity because it acts on muscarinic receptors, NOT beta receptors [1][2]
• Worth trying as first step — occasionally helps

Did atropine improve heart rate and blood pressure?`,citation:[1,2],options:[{label:"Yes — improved",description:"Monitor closely, may need additional therapy",next:"bb-glucagon"},{label:"No response — still bradycardic/hypotensive",description:"Escalate to glucagon and calcium",next:"bb-glucagon",urgency:"urgent"},{label:"Cardiac arrest or pulseless",description:"ACLS with modifications",next:"bb-arrest",urgency:"critical"}],summary:"Atropine 0.5-1mg IV — usually ineffective (acts on muscarinic, not beta receptors); escalate to glucagon + calcium"},{id:"bb-glucagon",type:"info",module:2,title:"Glucagon — First-Line Therapy",body:`**[Glucagon](#/drug/glucagon/beta blocker overdose)** bypasses the blocked beta receptor and activates adenylate cyclase directly → increases cAMP → positive inotropic and chronotropic effects [1][2][4].

**Dosing:**
• **Bolus:** 3-5 mg IV over 1-2 minutes
• May repeat bolus up to **10 mg total** if no response [1][2]
• **Infusion:** 2-10 mg/hr once response achieved [1][4]

**Practical tips:**
• Onset: 1-3 minutes
• Duration: ~15 minutes (hence need for infusion)
• **Nausea/vomiting common** — pretreat with [Ondansetron](#/drug/ondansetron/nausea) if patient is alert
• Reconstitute with supplied diluent or sterile water
• Large doses may deplete hospital supply — call pharmacy early

**Calcium** should be given simultaneously for additional inotropic support.`,citation:[1,2,4],calculatorLinks:[{id:"bb-glucagon",label:"Glucagon Dosing"}],treatment:{firstLine:{drug:"Glucagon",dose:"3-5 mg IV bolus",route:"IV over 1-2 min",frequency:"May repeat up to 10 mg total",duration:"Then 2-10 mg/hr infusion",notes:"Bypasses beta receptor. Causes nausea — pretreat with antiemetic."},monitoring:"HR, BP q5 min during boluses. Glucose (can cause hyperglycemia). Vomiting precautions."},next:"bb-calcium",summary:"Glucagon 3-5mg IV bolus (up to 10mg) then 2-10mg/hr infusion — bypasses blocked beta receptor via adenylate cyclase",safetyLevel:"warning"},{id:"bb-calcium",type:"info",module:2,title:"Calcium — Inotropic Support",body:`**Calcium** improves myocardial contractility by increasing intracellular calcium availability [1][4].

**Dosing (choose one):**
• **[Calcium Gluconate](#/drug/calcium-gluconate/beta blocker)** 3g (30 mL of 10%) IV over 10-20 min
• **[Calcium Chloride](#/drug/calcium-chloride/beta blocker)** 1g (10 mL of 10%) IV over 10-20 min — 3x more elemental Ca²⁺ but caustic (central line preferred)

**May repeat** q10-20 min as needed [4].

**Infusion:** 10% calcium gluconate 0.6-1.2 mL/kg/hr, or 10% calcium chloride 0.2-0.4 mL/kg/hr (central line), once response achieved.

**Monitoring:**
• Ionized calcium — target 2x normal (~2.0-2.5 mmol/L)
• Watch for hypercalcemia symptoms (confusion, arrhythmias)
• Check magnesium (often depleted)`,citation:[1,4],treatment:{firstLine:{drug:"Calcium Gluconate 10%",dose:"3g (30 mL)",route:"IV over 10-20 min",frequency:"Repeat q10-20 min PRN",duration:"Then infusion 0.6-1.5 mEq/kg/hr",notes:"Safer peripherally. Target iCa 2x normal."},alternative:{drug:"Calcium Chloride 10%",dose:"1g (10 mL)",route:"IV over 10-20 min (central line preferred)",frequency:"Repeat q10-20 min PRN",duration:"Then infusion",notes:"3x more elemental Ca. Caustic — central line preferred."},monitoring:"Ionized calcium. ECG for hypercalcemia (short QT). Magnesium level."},next:"bb-pacing",summary:"Ca gluconate 3g or CaCl 1g IV — improves contractility; target iCa 2x normal, give simultaneously with glucagon"},{id:"bb-pacing",type:"question",module:2,title:"Pacing Consideration",body:`**External (transcutaneous) pacing** may be needed if bradycardia is refractory to atropine, glucagon, and calcium [1][2].

**Key points:**
• May not achieve electrical capture in severe toxicity — myocardium is "poisoned"
• Even with capture, mechanical response may be poor
• Bridge to other therapies, NOT definitive treatment
• Consider transvenous pacing if transcutaneous capture difficult

**Hemodynamic status after initial interventions?**`,citation:[1,2],options:[{label:"Still hypotensive despite glucagon/calcium",description:"Escalate to high-dose insulin",next:"bb-hiet",urgency:"urgent"},{label:"Improved — HR and BP responding",description:"Continue current therapy, close monitoring",next:"bb-monitor"},{label:"Cardiac arrest",description:"ACLS with modifications",next:"bb-arrest",urgency:"critical"}],summary:"Pacing may not capture in severe toxicity — bridge to other therapies, assess for HIET escalation or arrest"},{id:"bb-hiet",type:"info",module:3,title:"High-Dose Insulin Euglycemia Therapy (HIET)",body:`**HIET** is a cornerstone of beta-blocker and calcium channel blocker toxicity management [1][4].

**Mechanism:**
• In toxic/shock states, the heart switches from fatty acid to glucose metabolism
• High-dose insulin enhances cardiac glucose uptake → **positive inotropy**
• Also improves vascular resistance via NO-mediated effects [4]

**This is NOT DKA dosing — doses are much higher!**

**Evidence:**
• Multiple case series show hemodynamic improvement [1][4]
• AACT Position Statement recommends HIET for CCB/BB toxicity [4]
• Onset of hemodynamic effect: **15-60 minutes** (be patient) [4]`,citation:[1,4],calculatorLinks:[{id:"bb-hiet",label:"HIET Protocol"}],next:"bb-hiet-dosing",summary:"HIET cornerstone of BB/CCB toxicity — enhances cardiac glucose uptake → positive inotropy; onset 15-60min, be patient",skippable:!0},{id:"bb-hiet-dosing",type:"info",module:3,title:"HIET Dosing Protocol",body:`**[Regular Insulin](#/drug/insulin-regular/hyperkalemia) Protocol:**

**Bolus:** 1 unit/kg IV push

**Infusion:** Start at 1 unit/kg/hr
• Titrate up to **10 units/kg/hr** based on hemodynamic response [1][4]
• Some cases have used even higher doses

**MUST co-administer:**

1. **Dextrose:**
   • D25 or D50 bolus to achieve glucose 150-250 mg/dL
   • D10 or D25 infusion to maintain euglycemia
   • May need 25-50g dextrose/hr [4]

2. **Potassium:**
   • Target K+ 3.5-4.5 mEq/L
   • Insulin drives K+ intracellularly
   • Replace aggressively (10-40 mEq/hr may be needed) [4]`,citation:[1,4],calculatorLinks:[{id:"bb-hiet",label:"HIET Calculator"}],treatment:{firstLine:{drug:"Regular Insulin",dose:"1 unit/kg bolus, then 1-10 units/kg/hr",route:"IV",frequency:"Continuous infusion",duration:"Until hemodynamically stable",notes:"MUCH higher than DKA dosing. Onset 15-60 min. Be patient."},monitoring:"Glucose q15-30 min initially, then q1h. K+ q1h. Target glucose 150-250, K+ 3.5-4.5."},next:"bb-hiet-monitoring",summary:"Insulin 1 unit/kg bolus → 1-10 units/kg/hr; MUST co-administer D10/D25 + aggressive K+ repletion (10-40 mEq/hr)",safetyLevel:"critical"},{id:"bb-hiet-monitoring",type:"info",module:3,title:"HIET Monitoring",body:`**Monitoring during HIET:**

**Glucose:**
• Check q15-30 min initially, then q1h once stable
• Target: 150-250 mg/dL
• Hypoglycemia is the main risk — have D50 at bedside

**Potassium:**
• Check q1h
• Target: 3.5-4.5 mEq/L
• Aggressive repletion often needed (10-40 mEq/hr IV)

**Hemodynamics:**
• Expect improvement in 15-60 minutes [4]
• Can take longer — be patient before declaring failure
• Arterial line recommended for continuous BP monitoring

**Lactate:**
• Trend lactate clearance as marker of perfusion

**Duration:**
• Continue until patient hemodynamically stable for 12-24 hours
• Wean gradually (halve rate q2-4h while monitoring)`,citation:[4],next:"bb-hiet-response",summary:"Glucose q15-30min (target 150-250), K+ q1h (target 3.5-4.5) — hypoglycemia is main risk, D50 at bedside",safetyLevel:"warning"},{id:"bb-hiet-response",type:"question",module:3,title:"HIET Response Assessment",body:`**HIET can be used with vasopressors** — they are complementary, not mutually exclusive [1][4].

Assess hemodynamic response after 30-60 minutes of HIET.`,citation:[1,4],options:[{label:"Improving",description:"BP and perfusion improving",next:"bb-monitor"},{label:"Still hypotensive",description:"Add or escalate vasopressors",next:"bb-pressors",urgency:"urgent"},{label:"Refractory shock",description:"Consider lipid emulsion and rescue therapies",next:"bb-lipid",urgency:"critical"}],summary:"Assess HIET response at 30-60min — complementary with vasopressors, escalate to lipid emulsion if refractory"},{id:"bb-pressors",type:"info",module:4,title:"Vasopressor Therapy",body:`**Vasopressors** are often needed as bridge therapy while waiting for HIET onset or as adjunct [1][2].

**Key concept:** Beta receptors are blocked → standard doses may be insufficient. **HIGH DOSES** often required [1][2].

**First-line: [Norepinephrine](#/drug/norepinephrine/beta blocker shock)**
• Alpha > beta effects
• Start at 0.1 mcg/kg/min, titrate to MAP ≥65
• May need **0.5-3 mcg/kg/min** — much higher than sepsis dosing [1][2]

**If cardiogenic component: [Epinephrine](#/drug/epinephrine/beta blocker shock)**
• Combined alpha + beta agonism
• Start 0.1 mcg/kg/min, titrate to effect
• Beta effects partially overcome receptor blockade at high doses`,citation:[1,2],calculatorLinks:[{id:"bb-pressors",label:"High-Dose Pressor Guide"}],treatment:{firstLine:{drug:"Norepinephrine",dose:"0.1-3 mcg/kg/min",route:"IV infusion (central line)",frequency:"Continuous",duration:"Until hemodynamically stable",notes:"Higher doses than sepsis. Titrate to MAP ≥65."},alternative:{drug:"Epinephrine",dose:"0.1-1 mcg/kg/min",route:"IV infusion",frequency:"Continuous",duration:"Until hemodynamically stable",notes:"Add for cardiogenic component. Combined alpha + beta effects."},monitoring:"Arterial line for continuous BP. Urine output. Lactate clearance. End-organ perfusion."},next:"bb-pressors-adjunct",summary:"HIGH-DOSE norepi 0.1-3 mcg/kg/min needed — standard doses insufficient when beta receptors blocked; add epi for cardiogenic",safetyLevel:"warning"},{id:"bb-pressors-adjunct",type:"info",module:4,title:"Adjunct Vasopressors",body:`**[Vasopressin](#/drug/vasopressin/beta blocker shock)**
• 0.04 units/min (fixed dose)
• Bypasses adrenergic receptors entirely — V1 receptor agonist
• Add to norepinephrine for refractory hypotension [1][2]

**Dopamine:**
• Less effective — beta-2 effects blocked
• Not recommended as first-line [1]

**Dobutamine:**
• Pure beta agonist — ineffective when beta receptors are blocked
• Avoid [1]

**Phenylephrine:**
• Pure alpha agonist
• May worsen bradycardia by reflex
• Adds no inotropy or chronotropy; not a preferred agent in beta-blocker poisoning. Use norepinephrine or epinephrine with high-dose insulin instead

**Key principle:** Multiple vasopressors often needed simultaneously. This is a toxicological emergency — don't be afraid to escalate rapidly.`,citation:[1,2],next:"bb-pressors-response",summary:"Vasopressin 0.04 units/min bypasses adrenergic receptors — AVOID dobutamine (beta blocked) and dopamine (less effective)"},{id:"bb-pressors-response",type:"question",module:4,title:"Vasopressor Response",body:"Assess hemodynamic response to vasopressor therapy.",options:[{label:"Responding — MAP ≥65",description:"Continue current therapy",next:"bb-monitor"},{label:"Refractory shock",description:"Escalate to lipid emulsion therapy",next:"bb-lipid",urgency:"critical"}],summary:"Assess vasopressor response — MAP ≥65 continue, refractory escalate to lipid emulsion therapy"},{id:"bb-lipid",type:"info",module:5,title:"Lipid Emulsion Therapy (ILE/Intralipid)",body:`**[Intralipid 20%](#/drug/lipid-emulsion/beta blocker)** — rescue therapy for refractory toxicity, especially with **lipophilic agents** (propranolol, metoprolol, carvedilol) [1][5].

**Proposed mechanisms:**
• **Lipid sink** — sequesters lipophilic drug away from target tissues
• Improved cardiac metabolism via fatty acid supply
• Direct positive inotropic effect [5]

**Best evidence:** Lipophilic beta-blockers (propranolol) and local anesthetic toxicity. Less evidence for hydrophilic agents (atenolol) [1][5].

**When to use:**
• Cardiac arrest
• Refractory shock despite glucagon + calcium + HIET + vasopressors
• Life-threatening toxicity from lipophilic agent`,citation:[1,5],calculatorLinks:[{id:"bb-intralipid",label:"Intralipid Dosing"}],next:"bb-lipid-dosing",summary:"Intralipid 20% rescue for refractory toxicity — lipid sink for propranolol/metoprolol/carvedilol; less evidence for hydrophilic agents"},{id:"bb-lipid-dosing",type:"info",module:5,title:"Lipid Emulsion Dosing",body:`**[Intralipid 20%](#/drug/lipid-emulsion/beta blocker) Protocol:**

**Bolus:** 1.5 mL/kg IV over 1 minute
• May repeat bolus x2 if needed (q5 min) [1][5]

**Infusion:** 0.25-0.5 mL/kg/min for 30-60 min

**Maximum dose:** 10-12 mL/kg over the first hour [5]

**Practical tips:**
• Use 20% lipid emulsion (Intralipid, Liposyn)
• Standard bag is 500 mL
• For 70kg adult: bolus ~105 mL, infusion ~1L+ over first hour
• Can give through peripheral or central line

**Side effects:**
• Lipemia — interferes with lab assays
• Pancreatitis (rare)
• Fat embolism (theoretical)`,citation:[1,5],calculatorLinks:[{id:"bb-intralipid",label:"Intralipid Calculator"}],treatment:{firstLine:{drug:"Intralipid 20%",dose:"1.5 mL/kg bolus over 1 min",route:"IV",frequency:"May repeat bolus x2 q5 min",duration:"Then 0.25-0.5 mL/kg/min x30-60 min",notes:"Max 10-12 mL/kg in first hour. Best for lipophilic agents."},monitoring:"Hemodynamics. Lipemia (interferes with labs). Triglycerides."},next:"bb-rescue",summary:"Intralipid 1.5 mL/kg bolus (repeat x2), then 0.25-0.5 mL/kg/min x30-60min — max 10-12 mL/kg first hour"},{id:"bb-rescue",type:"question",module:6,title:"Rescue Therapies",body:`**Additional rescue options** based on agent and clinical scenario [1][2][3].

Which clinical scenario applies?`,citation:[1,2,3],options:[{label:"Propranolol with QRS widening",description:"Sodium channel blockade — treat like TCA",next:"bb-propranolol",urgency:"critical"},{label:"Sotalol with QT prolongation/Torsades",description:"Magnesium and pacing",next:"bb-sotalol",urgency:"critical"},{label:"Refractory shock — ECMO candidate",description:"Consider VA-ECMO",next:"bb-ecmo",urgency:"critical"},{label:"Atenolol/Nadolol — dialysis candidate",description:"Hydrophilic agent, small Vd",next:"bb-dialysis"},{label:"Refractory vasoplegia",description:"Methylene blue consideration",next:"bb-methylene"},{label:"Stable — proceed to disposition",description:"No rescue therapies needed",next:"bb-disposition"}],summary:"Route to agent-specific rescue: propranolol QRS→NaHCO3, sotalol QT→Mg, ECMO, dialysis, or methylene blue for vasoplegia"},{id:"bb-propranolol",type:"info",module:6,title:"Propranolol — Sodium Channel Blockade",body:`**Propranolol** has unique sodium channel blocking properties (like TCAs) [1][2].

**If QRS > 100 ms:**
• **[Sodium Bicarbonate](#/drug/sodium-bicarbonate/propranolol)** 1-2 mEq/kg IV push
• Repeat q3-5 min until QRS narrows
• Target pH 7.50-7.55
• Same protocol as TCA toxicity

**Seizure management:**
• Propranolol is highly lipophilic — seizures common
• **[Lorazepam](#/drug/lorazepam/seizure)** 0.1 mg/kg IV (max 4 mg) first-line
• Avoid phenytoin (sodium channel blocker)

See [TCA Toxidrome Tree](#/tree/tca-toxidrome) for detailed sodium bicarbonate protocol.`,citation:[1,2],treatment:{firstLine:{drug:"Sodium Bicarbonate 8.4%",dose:"1-2 mEq/kg",route:"IV push",frequency:"Repeat q3-5 min until QRS narrows",duration:"Until QRS <100 ms",notes:"Same as TCA protocol. Target pH 7.50-7.55."},monitoring:"Serial ECGs q15 min. ABG. Na (keep <155). K+ (replete)."},next:"bb-disposition",summary:"Propranolol QRS >100ms: NaHCO3 1-2 mEq/kg IV push → target pH 7.50-7.55; avoid phenytoin for seizures",safetyLevel:"critical"},{id:"bb-sotalol",type:"info",module:6,title:"Sotalol — QT Prolongation & Torsades",body:`**Sotalol** has Class III antiarrhythmic effects (K+ channel blockade) [1].

**Unique risks:**
• QT prolongation
• Torsades de pointes
• Delayed arrhythmias (may occur hours after ingestion)

**Management:**
• **[Magnesium Sulfate](#/drug/magnesium-sulfate/torsades)** 2g IV over 2-5 min — give prophylactically if QTc prolonged
• For Torsades: Mag 2g IV push, repeat 2g at 5-15 min if it persists, then a continuous infusion (a bolus alone wears off) + **overdrive pacing** (set rate 100-120 bpm to suppress)
• Isoproterenol infusion to increase heart rate if pacing unavailable
• **Avoid amiodarone** — further QT prolongation

**Monitoring:**
• Extended observation (24-48h) — delayed arrhythmias possible
• Continuous telemetry essential`,citation:[1],treatment:{firstLine:{drug:"Magnesium Sulfate",dose:"2g",route:"IV over 2-5 min",frequency:"Repeat PRN, then 1-2g/hr infusion",duration:"Until QTc normalizes",notes:"Give prophylactically if QTc prolonged. Overdrive pace for Torsades."},monitoring:"Continuous telemetry. QTc on serial ECGs. Mg level."},next:"bb-disposition",summary:"Sotalol: Mg 2g IV prophylactically if QTc prolonged + overdrive pacing for Torsades — AVOID amiodarone (further QT prolongation)",safetyLevel:"critical"},{id:"bb-dialysis",type:"info",module:6,title:"Hemodialysis — Hydrophilic Agents",body:`**Hemodialysis** is effective for hydrophilic beta-blockers with small volumes of distribution [1][3]:

**Dialyzable agents:**
• **Atenolol** — most dialyzable, Vd 1 L/kg
• **Nadolol** — small Vd, renally cleared
• **Sotalol** — dialyzable (but prolonged monitoring still needed for arrhythmias)
• **Acebutolol** — partially dialyzable

**NOT dialyzable (lipophilic, large Vd):**
• Propranolol
• Metoprolol
• Carvedilol
• Labetalol

**Indications for dialysis [3]:**
• Severe toxicity from dialyzable agent
• Refractory to standard therapy
• Renal failure limiting drug clearance`,citation:[1,3],next:"bb-disposition",summary:"Atenolol/nadolol are dialyzable (small Vd, hydrophilic) — propranolol/metoprolol/carvedilol are NOT dialyzable"},{id:"bb-methylene",type:"info",module:6,title:"Methylene Blue — Refractory Vasoplegia",body:`**[Methylene Blue](#/drug/methylene-blue/vasoplegia)** — experimental but used in refractory vasodilatory shock [2].

**Mechanism:**
• Inhibits nitric oxide synthase and guanylate cyclase
• Counteracts pathological vasodilation
• Improves vascular tone independent of adrenergic receptors

**Dosing:**
• 1-2 mg/kg IV over 15-30 min
• May repeat or start infusion 0.5-1 mg/kg/hr

**Cautions:**
• Contraindicated with serotonergic drugs (serotonin syndrome risk)
• G6PD deficiency — can cause hemolysis
• Interferes with pulse oximetry (falsely low SpO2)

**Evidence:** Case reports only in BB/CCB toxicity. Consider when everything else has failed.`,citation:[2],treatment:{firstLine:{drug:"Methylene Blue",dose:"1-2 mg/kg",route:"IV over 15-30 min",frequency:"May repeat or infusion 0.5-1 mg/kg/hr",duration:"Until vasoplegia resolves",notes:"Experimental. Avoid if on serotonergics or G6PD deficient."},monitoring:"BP. SpO2 may read falsely low. Hemolysis if G6PD deficient."},next:"bb-disposition",summary:"Methylene blue 1-2 mg/kg IV for refractory vasoplegia — contraindicated with serotonergics (serotonin syndrome) and G6PD",safetyLevel:"warning"},{id:"bb-ecmo",type:"info",module:6,title:"VA-ECMO — Rescue for Refractory Shock",body:`**VA-ECMO** is the last resort for refractory cardiogenic shock or cardiac arrest [1][2].

**Key principle:** Beta-blocker toxicity is **potentially REVERSIBLE** — aggressive bridge therapy can lead to full neurologic recovery.

**When to consider:**
• Cardiac arrest refractory to all pharmacological therapies
• Refractory shock despite maximum support (glucagon + calcium + HIET + high-dose pressors + lipid)
• Young patient with reversible cause

**Actions:**
• Contact cardiac surgery/ECMO team EARLY if trajectory suggests need
• Continue full resuscitation while arranging
• Bridge therapy until drug metabolized/eliminated

**Prognosis:** Case reports document full recovery after prolonged ECMO support for BB/CCB toxicity.`,citation:[1,2],next:"bb-disposition",summary:"VA-ECMO last resort — BB toxicity is REVERSIBLE, aggressive bridge therapy can lead to full neurologic recovery"},{id:"bb-arrest",type:"info",module:6,title:"Cardiac Arrest — Modified ACLS",body:`**Cardiac arrest from beta-blocker toxicity requires modified ACLS [1][2]:**

**During CPR give ALL of these:**
• **[Epinephrine](#/drug/epinephrine/cardiac arrest)** — high-dose (standard 1mg may be inadequate when beta-blocked)
• **[Glucagon](#/drug/glucagon/beta blocker arrest)** 5-10mg IV bolus
• **[Calcium Chloride](#/drug/calcium-chloride/beta blocker arrest)** 1-3g IV
• **[Intralipid 20%](#/drug/lipid-emulsion/beta blocker arrest)** 1.5 mL/kg bolus, may repeat

**Prolonged resuscitation:**
• Toxicological arrests are potentially reversible
• Continue CPR longer than typical (30-60+ min reasonable)
• Consider ECMO if available and appropriate candidate

**If ROSC:**
• Start HIET immediately
• Continue glucagon infusion
• Vasopressor infusions
• ICU with continuous monitoring`,citation:[1,2],next:"bb-disposition",summary:"Cardiac arrest: give ALL — high-dose epi, glucagon 5-10mg, CaCl 1-3g, Intralipid; CPR 30-60+ min, consider ECMO",safetyLevel:"critical"},{id:"bb-monitor",type:"info",module:6,title:"Ongoing Monitoring",body:`**Monitoring during treatment:**

• Continuous cardiac telemetry
• Arterial line for continuous BP if on vasopressors
• Fingerstick glucose q1h (HIET) or q2h (without HIET)
• BMP q4-6h (K+, glucose, renal function)
• Lactate q4-6h to assess perfusion
• Serial ECGs for propranolol (QRS) or sotalol (QT)

**Wean therapies gradually:**
• Glucagon infusion: halve rate q2h while monitoring
• HIET: halve rate q2-4h, may need dextrose for 12-24h after stopping
• Vasopressors: wean by 10-20% q30-60 min

**Watch for rebound:**
• Extended-release formulations: toxicity may recur
• Continue monitoring 24-48h for sustained-release ingestions`,citation:[1,3],next:"bb-disposition",summary:"Wean therapies gradually — extended-release toxicity may recur, continue monitoring 24-48h for sustained-release"},{id:"bb-disposition",type:"question",module:7,title:"Disposition",body:`**Psychiatric evaluation is MANDATORY** for all intentional ingestions after medical clearance [1].

**Extended-release formulations** require prolonged observation (24-48h) due to delayed absorption and prolonged effects [1][3].

What is the patient's current clinical status?`,citation:[1,3],options:[{label:"ICU admission",description:"Any hemodynamic instability, arrhythmias, or requiring infusions",next:"bb-icu",urgency:"critical"},{label:"Monitored bed",description:"Stable but requires observation",next:"bb-monitored"},{label:"Discharge candidate",description:"Asymptomatic, immediate-release, 6+ hours observation",next:"bb-discharge"}],summary:"Psych eval MANDATORY for intentional ingestion — extended-release requires 24-48h observation due to delayed effects",safetyLevel:"warning"},{id:"bb-icu",type:"result",module:7,title:"ICU Admission",body:`**ICU admission criteria:**
• Any hemodynamic instability (bradycardia, hypotension)
• Required glucagon, calcium, HIET, or vasopressors
• Cardiac arrhythmias
• QRS widening (propranolol) or QT prolongation (sotalol)
• Altered mental status or seizures
• Hypoglycemia requiring treatment

**In the ICU:**
• Continuous telemetry
• Serial ECGs q4-6h
• Monitor glucose and K+ frequently if on HIET
• Extended-release: observe minimum 24-48 hours [1][3]
• Sotalol: watch for delayed arrhythmias

**Poison Control:** 1-800-222-1222`,recommendation:"ICU admission with continuous cardiac monitoring. Continue glucagon/HIET/pressors as needed. Observe 24-48h for extended-release ingestions.",confidence:"definitive",citation:[1,3]},{id:"bb-monitored",type:"result",module:7,title:"Monitored Bed — Observation",body:`**Monitored bed criteria:**
• Asymptomatic or mildly symptomatic
• Normal or near-normal vital signs
• Normal ECG
• Immediate-release formulation

**Monitoring protocol:**
• Continuous telemetry
• Vitals q1h x4, then q2h
• Fingerstick glucose q2-4h
• Serial ECGs if concerning agent (propranolol, sotalol)
• Minimum 6h observation for immediate-release [1]
• Minimum 24h for extended-release [1][3]

**Poison Control:** 1-800-222-1222`,recommendation:"Telemetry observation. Minimum 6h for immediate-release, 24h for extended-release. Escalate to ICU if any deterioration.",confidence:"recommended",citation:[1,3]},{id:"bb-discharge",type:"result",module:7,title:"Discharge Criteria",body:`**Safe for discharge ONLY if ALL criteria met [1]:**
• Asymptomatic for ≥6 hours
• Normal vital signs throughout observation
• Normal ECG
• Normal glucose
• **Immediate-release formulation only** — extended-release requires longer observation
• **Psychiatric clearance obtained** (MANDATORY for intentional ingestions)

**Before discharge:**
• Document lethal means counseling
• Counsel family/caregivers to secure medications
• Ensure psychiatric follow-up arranged
• Return precautions for bradycardia, dizziness, syncope

**Poison Control:** 1-800-222-1222`,recommendation:"Discharge with psychiatric clearance after 6+ hours of asymptomatic observation (immediate-release only).",confidence:"recommended",citation:[1]}],b=a.length,c=["Recognition & Agent Identification","Initial Stabilization","High-Dose Insulin (HIET)","Vasopressor Therapy","Lipid Emulsion Therapy","Rescue Therapies","Disposition"],d=[{text:"Glucagon 3-10 mg IV bolus, then 2-10 mg/hr infusion (bypasses blocked beta receptor)",nodeId:"bb-glucagon"},{text:"Calcium chloride 1g IV or calcium gluconate 3g IV for inotropic support",nodeId:"bb-calcium"},{text:"High-dose insulin euglycemia therapy (HIET): 1 unit/kg bolus, then 1-10 units/kg/hr infusion",nodeId:"bb-hiet-dosing"},{text:"Co-administer dextrose (D10/D25 infusion) and monitor glucose q15-30 min during HIET",nodeId:"bb-hiet-monitoring"},{text:"Aggressive potassium repletion during HIET (target K+ 3.5-4.5, may need 10-40 mEq/hr)",nodeId:"bb-hiet-monitoring"},{text:"High-dose vasopressors often required (norepinephrine 0.5-3 mcg/kg/min, epinephrine)",nodeId:"bb-pressors"},{text:"Intralipid 20%: 1.5 mL/kg bolus for refractory shock from lipophilic agents (propranolol, carvedilol)",nodeId:"bb-lipid"},{text:"Sodium bicarbonate 1-2 mEq/kg IV for propranolol with QRS >100ms (treat like TCA)",nodeId:"bb-propranolol"},{text:"Magnesium 2g IV for sotalol-induced QT prolongation/Torsades + overdrive pacing",nodeId:"bb-sotalol"},{text:"Consider hemodialysis for atenolol/nadolol (hydrophilic, dialyzable)",nodeId:"bb-dialysis"}],e=[{num:1,text:"Graudins A, Lee HM, Druda D. Calcium channel antagonist and beta-blocker overdose: antidotes and adjunct therapies. Br J Clin Pharmacol. 2016;81(3):453-461. doi:10.1111/bcp.12763"},{num:2,text:"Levine M, Hoffman RS, Lavergne V, et al. Systematic review of the effect of intravenous lipid emulsion therapy for non-local anesthetic toxicity. Clin Toxicol. 2016;54(3):194-221."},{num:3,text:"Love JN, Howell JM, Litovitz TL, Klein-Schwartz W. Acute beta blocker overdose: factors associated with the development of cardiovascular morbidity. J Toxicol Clin Toxicol. 2000;38(3):275-281."},{num:4,text:"St-Onge M, Anseeuw K, Cantrell FL, et al. Experts Consensus Recommendations for the Management of Calcium Channel Blocker Poisoning in Adults. Crit Care Med. 2017;45(3):e306-e315."},{num:5,text:"Cave G, Harvey M. Intravenous lipid emulsion as antidote beyond local anesthetic toxicity: a systematic review. Acad Emerg Med. 2009;16(9):815-824."}];export{b as BETA_BLOCKER_OD_NODE_COUNT,a as BETA_BLOCKER_OD_NODES,c as BETA_BLOCKER_OD_MODULE_LABELS,d as BETA_BLOCKER_OD_CRITICAL_ACTIONS,e as BETA_BLOCKER_OD_CITATIONS};
