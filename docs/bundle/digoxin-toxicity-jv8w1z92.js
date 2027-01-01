import"./shared-bhdkw3cb.js";var b=[{text:"K+ >5.5 mEq/L in digoxin toxicity = DigiFab indicated immediately",nodeId:"dig-hyperkalemia"},{text:"Avoid cardioversion if possible - can precipitate refractory VF. Use lowest effective energy if absolutely necessary",nodeId:"dig-tachy"},{text:"Magnesium sulfate 2g IV over 2-5 min first-line for ventricular arrhythmias",nodeId:"dig-tachy"},{text:"DigiFab dosing: 10-20 vials empiric (acute) or 3-6 vials (chronic), or calculate based on ingestion/level",nodeId:"dig-fab-dosing"},{text:"Acute ingestion with normal K+ can appear deceptively well before cardiovascular collapse",nodeId:"dig-acute"},{text:"PAT with block and bidirectional VT are pathognomonic for digoxin toxicity",nodeId:"dig-ecg"},{text:"Chronic toxicity can occur at therapeutic levels (1-2 ng/mL) with predisposing factors",nodeId:"dig-chronic"},{text:'Treat digoxin-toxic hyperkalemia with DigiFab, which corrects K+ at the source. The "calcium causes stone heart" rule is not well evidence-based, but calcium is unnecessary when DigiFab is available; reserve it for life-threatening hyperkalemia when DigiFab is delayed/unavailable',nodeId:"dig-hyperkalemia"},{text:"Atropine for bradycardia may not work in severe toxicity - prepare DigiFab",nodeId:"dig-brady"}],a=[{id:"dig-start",type:"question",module:1,title:"Digoxin Toxicity — Initial Assessment",body:`[Digoxin Toxicity Steps Summary](#/info/dig-steps-summary) — quick reference.

Digoxin has a **narrow therapeutic index** — toxicity can occur at therapeutic levels, especially in chronic use with predisposing factors [1][2].

**Classic presentation triad:**
• **GI:** Nausea, vomiting, anorexia (often earliest symptoms)
• **Visual:** Yellow-green halos (xanthopsia), blurred vision, photophobia
• **CNS:** Confusion, fatigue, weakness, delirium

**Mechanism of toxicity:**
• Inhibits Na+/K+-ATPase → increased intracellular Ca²⁺ → enhanced automaticity
• Increased vagal tone → AV nodal blockade
• Result: **any arrhythmia can occur** — "dig can do anything" [2]

Distinguish between acute and chronic toxicity — they have different presentations, prognoses, and treatment approaches.`,citation:[1,2],calculatorLinks:[{id:"dig-fab-dosing",label:"DigiFab Dosing Calculator"},{id:"dig-acute-chronic",label:"Acute vs Chronic Comparison"}],options:[{label:"Acute Ingestion",description:"Intentional OD, suicidal, accidental — known ingestion within 24h",next:"dig-acute"},{label:"Chronic Toxicity",description:"Elderly, renal failure, drug interactions — insidious onset",next:"dig-chronic"},{label:"Unknown / Mixed",description:"Unclear history or acute-on-chronic",next:"dig-unknown"}],summary:"Digoxin toxicity: narrow therapeutic index — classic triad: GI symptoms, visual changes, arrhythmias"},{id:"dig-acute",type:"info",module:1,title:"Acute Digoxin Toxicity",body:`**Acute ingestion** — intentional overdose, suicidal, or accidental (pediatric) [2][4].

**Acute vs Chronic Comparison**

**Characteristics:**
• **High digoxin level** (often >10 ng/mL in significant ingestions)
• **Normal or LOW potassium** initially — Na+/K+-ATPase still functional extracardially
• **Minimal symptoms initially** — may feel fine despite lethal levels
• **Hyperkalemia = DANGER** — indicates Na+/K+-ATPase poisoning, poor prognosis [3][4]

**Key point:** Acute patients may appear deceptively well before sudden cardiovascular collapse.

**Peak effect:** 6-12 hours post-ingestion (longer with sustained-release formulations).

**Volume of distribution:** Large (5-7 L/kg) — hemodialysis is NOT effective [2].`,citation:[2,3,4],next:"dig-ecg",summary:"Acute Digoxin Toxicity — review key clinical information before proceeding",skippable:!0},{id:"dig-chronic",type:"info",module:1,title:"Chronic Digoxin Toxicity",body:`**Chronic toxicity** — insidious onset in patients on maintenance therapy [2][4].

**Acute vs Chronic Comparison**

**Risk factors:**
• **Renal insufficiency** (primary route of elimination)
• **Advanced age** (decreased renal function, decreased Vd)
• **Hypokalemia** (sensitizes myocardium to digoxin)
• **Hypomagnesemia**
• **Hypercalcemia**
• **Hypothyroidism** (decreased clearance)
• **Drug interactions** — amiodarone, verapamil, quinidine, macrolides, azole antifungals [4]

**Characteristics:**
• **Lower digoxin levels** — toxicity can occur at "therapeutic" levels (1-2 ng/mL)
• **More symptomatic** — classic GI/visual/CNS findings
• **Hyperkalemia is common** and indicates worse prognosis
• **Worse overall prognosis** than acute — underlying comorbidities, end-organ sensitization [3][4]

**Common Drug Interactions**`,citation:[2,3,4],calculatorLinks:[{id:"dig-drug-interactions",label:"Drug Interactions Reference"}],next:"dig-ecg",summary:"Chronic Digoxin Toxicity — review key clinical information before proceeding",skippable:!0},{id:"dig-unknown",type:"info",module:1,title:"Unknown or Mixed Presentation",body:`**When history is unclear:**

Treat as **chronic toxicity** if:
• Patient is on maintenance digoxin therapy
• Elderly with renal insufficiency
• Any predisposing factors present

Treat as **acute toxicity** if:
• Evidence of intentional ingestion
• Pediatric accidental ingestion
• Very high digoxin level (>10 ng/mL) in previously non-digitalized patient

**General approach:**
• Labs: digoxin level, K+, Mg²⁺, Ca²⁺, BMP, BNP
• 12-lead ECG immediately
• Continuous cardiac monitoring
• If any concern for significant toxicity → prepare DigiFab

When in doubt, **err on the side of treatment** — digoxin toxicity is highly reversible with DigiFab.`,citation:[2,4],next:"dig-ecg",summary:"Unknown or Mixed Presentation — review key clinical information before proceeding",skippable:!0},{id:"dig-ecg",type:"question",module:2,title:"ECG Assessment",body:`**ECG is critical** — but remember: **"dig can do anything"** [1][2].

**ECG Findings Reference**

**Digoxin EFFECT (therapeutic) vs TOXICITY:**
• **Effect:** "Scooped" ST depression (Salvador Dali mustache), shortened QT — NOT toxicity
• **Toxicity:** Arrhythmias — bradycardias AND tachycardias

**Classic arrhythmias of toxicity:**
• **PAT with block** — paroxysmal atrial tachycardia with AV block (PATHOGNOMONIC) [1][2]
• **Bidirectional VT** — alternating QRS axis (also seen in aconitine poisoning)
• **Accelerated junctional rhythm** — regularized AF with narrow QRS
• **Sinus bradycardia, junctional bradycardia**
• **AV blocks** — 1st, 2nd (Mobitz I or II), 3rd degree
• **Ventricular ectopy** — PVCs, bigeminy, trigeminy

⚠️ **Regularization of atrial fibrillation** in a digitalized patient suggests toxicity (junctional takeover).`,images:[{src:"images/digoxin-toxicity/digoxin-ecg.jpg",alt:"12-lead ECG showing digoxin toxicity with scooped Salvador Dali ST depression pattern",caption:'Digoxin toxicity ECG — scooped "Salvador Dalí mustache" ST depression. Distinguish from toxicity arrhythmias (PAT with block, bidirectional VT). (CC BY-SA 3.0)'}],citation:[1,2],calculatorLinks:[{id:"dig-ecg",label:"ECG Findings Reference"},{id:"dig-arrhythmia",label:"Arrhythmia Management Guide"}],options:[{label:"No significant arrhythmia",description:"Sinus rhythm, possible digoxin effect only",next:"dig-risk-strat"},{label:"Bradyarrhythmia present",description:"Sinus brady, AV block, junctional rhythm",next:"dig-brady",urgency:"urgent"},{label:"Tachyarrhythmia present",description:"PAT with block, bidirectional VT, accelerated junctional",next:"dig-tachy",urgency:"critical"}],summary:"Classic ECG: scooped ST depression (Salvador Dali mustache) — ANY arrhythmia possible, bidirectional VT pathognomonic"},{id:"dig-brady",type:"info",module:2,title:"Bradyarrhythmias in Digoxin Toxicity",body:`**Bradyarrhythmias** — result from enhanced vagal tone and AV nodal suppression [2].

**Arrhythmia Management Guide**

**Common bradyarrhythmias:**
• Sinus bradycardia
• Junctional bradycardia
• 1st degree AV block (prolonged PR)
• 2nd degree AV block — Mobitz I (Wenckebach) or Mobitz II
• 3rd degree (complete) AV block

**Initial management:**
• **[Atropine](#/drug/atropine/bradycardia)** 1 mg IV, repeat every 3-5 min to a maximum of 3 mg (AHA 2020 bradycardia dose) — temporizing measure, may not work in severe toxicity [2]
• **Prepare DigiFab** — definitive treatment if hemodynamically significant
• **Avoid transcutaneous pacing initially** — can precipitate VF in sensitized myocardium

⚠️ **Pacing:** If temporary pacing is needed, use the **lowest capture threshold possible**. Transvenous is preferred over transcutaneous. Some experts recommend avoiding pacing entirely until DigiFab administered [2].

Other causes of a slow pulse: [Bradycardia Hub](#/tree/bradycardia-hub)`,citation:[2],treatment:{firstLine:{drug:"Atropine",dose:"0.5-1 mg",route:"IV",frequency:"May repeat q3-5 min (max 3 mg)",duration:"Until DigiFab takes effect",notes:"Temporizing measure. May be ineffective in severe toxicity. Prepare DigiFab."},monitoring:"Continuous ECG. Prepare for pacing if atropine fails. Have DigiFab ready."},next:"dig-risk-strat",summary:"Bradyarrhythmias in Digoxin Toxicity — review key clinical information before proceeding"},{id:"dig-tachy",type:"info",module:2,title:"Tachyarrhythmias in Digoxin Toxicity",body:`**Tachyarrhythmias** — result from enhanced automaticity due to intracellular calcium overload [2].

**Arrhythmia Management Guide**

**Classic tachyarrhythmias:**
• **PAT with block** — pathognomonic. Atrial rate 150-250 with variable AV block.
• **Bidirectional VT** — alternating RBBB/LBBB morphology. Highly specific.
• **Accelerated junctional rhythm** — "regularized" AF in a dig patient
• **Ventricular ectopy** — frequent PVCs, bigeminy, VT

**Acute management:**
• **[Magnesium Sulfate](#/drug/magnesium-sulfate/digoxin arrhythmia)** 2g IV over 2-5 min — first-line for ventricular arrhythmias [2]
• **[Lidocaine](#/drug/lidocaine/digoxin arrhythmia)** 1-1.5 mg/kg IV — Class IB, does not worsen AV conduction [2]
• **Phenytoin** 15-20 mg/kg IV — historically used, suppresses automaticity while preserving AV conduction. Less commonly used now [1]
• [DigiFab](#/drug/digifab/digoxin toxicity) — definitive treatment for life-threatening arrhythmias

\uD83D\uDEAB **AVOID cardioversion if possible** — can precipitate refractory VF. If absolutely necessary (unstable VT/VF), use **lowest effective energy** and have DigiFab ready [2].`,citation:[1,2],treatment:{firstLine:{drug:"Magnesium Sulfate",dose:"2g",route:"IV over 2-5 min",frequency:"Once, may repeat",duration:"Until arrhythmia controlled or DigiFab given",notes:"First-line for ventricular arrhythmias in digoxin toxicity. Safe and effective."},alternative:{drug:"Lidocaine",dose:"1-1.5 mg/kg IV push, then 1-4 mg/min infusion",route:"IV",frequency:"Bolus then infusion",duration:"Until DigiFab takes effect",notes:"Class IB. Does not worsen AV conduction. Use with or after magnesium."},monitoring:"Continuous ECG. Avoid cardioversion if possible. Prepare DigiFab."},next:"dig-risk-strat",summary:"Tachyarrhythmias in Digoxin Toxicity — review key clinical information before proceeding"},{id:"dig-risk-strat",type:"question",module:3,title:"Risk Stratification",body:`**Key prognostic factors:**

**Potassium level:**
• **Hyperkalemia (K+ >5.5)** = poor prognosis in both acute and chronic [3][4]
• In acute: indicates severe Na+/K+-ATPase poisoning
• In chronic: marker of end-organ toxicity
• Hypokalemia sensitizes to digoxin — correct cautiously

**Digoxin level interpretation:**
• **>2 ng/mL** — concerning in chronic therapy
• **>10 ng/mL** — severe acute ingestion
• **Chronic toxicity can occur at "therapeutic" levels** (1-2 ng/mL) with predisposing factors
• Draw level ≥6 hours post-ingestion for accuracy (redistribution phase) [4]

**Renal function:**
• Digoxin is 70% renally cleared
• Elevated creatinine predicts prolonged toxicity and need for DigiFab

What is the potassium level?`,citation:[3,4],options:[{label:"K+ < 5.0 mEq/L",description:"Normal or low potassium",next:"dig-treatment"},{label:"K+ 5.0-5.5 mEq/L",description:"Mildly elevated — monitor closely",next:"dig-treatment",urgency:"urgent"},{label:"K+ > 5.5 mEq/L",description:"Significant hyperkalemia — DigiFab indicated",next:"dig-hyperkalemia",urgency:"critical"}],summary:"Risk Stratification — assess clinical status to guide next management decision"},{id:"dig-hyperkalemia",type:"info",module:3,title:"Hyperkalemia in Digoxin Toxicity",body:`⚠️ **Hyperkalemia (K+ >5.5) in digoxin toxicity is a CRITICAL finding** [3][4].

In acute toxicity: Indicates severe Na+/K+-ATPase inhibition — potassium cannot enter cells.

Pre-DigiFab mortality with K+ >5.5 was >50%. DigiFab has dramatically improved survival [3].

**Management:**

**DO give:**
• [DigiFab](#/drug/digifab/digoxin toxicity) — definitive treatment, rapidly lowers K+ by restoring pump function
• [Sodium bicarbonate](#/drug/sodium-bicarbonate/hyperkalemia) — shifts K+ intracellularly
• **Insulin/glucose** — shifts K+ intracellularly
• **Albuterol nebulizer** — shifts K+ intracellularly

**Calcium — the "stone heart" question:**
• The old teaching that IV calcium causes irreversible "stone heart" in digoxin toxicity rests on a handful of 1930s-50s case reports. A retrospective cohort (Levine 2011) and a porcine model found **no association** between calcium and death or malignant arrhythmia [5][4].
• EMCrit/IBCC and consensus guidance still **avoid routine calcium** — not because it is proven lethal, but because there is **no proven benefit**: DigiFab corrects the hyperkalemia at its source, so calcium is simply unnecessary [4].
• **Practical rule:** Give DigiFab. Do not reach for calcium first. If hyperkalemia is immediately life-threatening (peaked T waves → widening QRS) and DigiFab is delayed or unavailable, do NOT withhold calcium — give a standard dose slowly. Most of the data involve *chronic* toxicity [5].

**Bottom line:** Give DigiFab promptly — it treats both the digoxin toxicity AND the hyperkalemia.`,citation:[3,4,5],next:"dig-fab",summary:"Hyperkalemia in Digoxin Toxicity — review key clinical information before proceeding"},{id:"dig-treatment",type:"question",module:4,title:"Treatment Overview",body:`**General treatment approach:**

**1. GI Decontamination:**
• [Activated Charcoal](#/drug/activated-charcoal/digoxin) 1 g/kg (max 50g) if within 1-2 hours [2]
• Digoxin has enterohepatic circulation — multidose charcoal may be beneficial in severe cases

**2. Correct electrolyte abnormalities:**
• **Hypokalemia** — correct it: low K+ worsens digoxin toxicity. Maintain serum K+ 4.0-5.5 mmol/L (digoxin prescribing information). Avoid potassium in bradycardia or heart block. Recheck K+ frequently and watch the ECG for peaked T waves, especially in acute poisoning and after DigiFab [2]
• **Hypomagnesemia** — correct aggressively (Mg²⁺ helps stabilize myocardium)

**3. Arrhythmia management:**
• Atropine for symptomatic bradycardia
• Magnesium + lidocaine for ventricular arrhythmias
• Phenytoin (historical, less used)
• Avoid cardioversion if possible

**4. DigiFab** — definitive treatment for severe toxicity

Is DigiFab indicated?`,citation:[2],options:[{label:"Mild toxicity — supportive care",description:"Minor symptoms, no significant arrhythmia, K+ normal",next:"dig-supportive"},{label:"DigiFab indicated",description:"Life-threatening arrhythmia, K+ >5.5, hemodynamic instability, or high level",next:"dig-fab",urgency:"critical"}],summary:"Treatment Overview — assess clinical status to guide next management decision"},{id:"dig-supportive",type:"info",module:4,title:"Supportive Care — Mild Toxicity",body:`**For mild digoxin toxicity:**

**GI decontamination:**
• [Activated Charcoal](#/drug/activated-charcoal/digoxin) 1 g/kg (max 50g) if within 1-2 hours of ingestion [2]

**Electrolyte management:**
• **Correct hypokalemia cautiously** — target low-normal range (3.5-4.0 mEq/L). Overcorrection can cause hyperkalemia as digoxin redistributes [2]
• **Correct hypomagnesemia** — Mg²⁺ 2g IV, helps stabilize myocardium
• Monitor calcium — hypercalcemia potentiates digoxin toxicity

**Hold digoxin** and other AV nodal blocking agents.

**Monitoring:**
• Continuous telemetry
• Serial digoxin levels (note: levels are meaningless post-DigiFab)
• Serial K+, Mg²⁺, renal function
• Repeat ECG with any clinical change

**Poison Control:** 1-800-222-1222`,citation:[2],treatment:{firstLine:{drug:"Activated Charcoal",dose:"1 g/kg (max 50g)",route:"PO",frequency:"Once (consider multidose for severe ingestions)",duration:"Within 1-2 hours of ingestion",notes:"Enterohepatic circulation makes multidose potentially beneficial in severe cases."},monitoring:"Continuous telemetry. Serial K+, Mg2+, digoxin level. Repeat ECG with changes."},next:"dig-dispo",summary:"Avoid all Class Ia/Ic antiarrhythmics — no procainamide; activated charcoal within 1-2h if acute ingestion"},{id:"dig-avoid",type:"info",module:4,title:"Treatments to Avoid",body:`\uD83D\uDEAB **Avoid or use with extreme caution:**

**Cardioversion:**
• Can precipitate **refractory ventricular fibrillation** in digitalis-toxic heart [2]
• If absolutely necessary (hemodynamically unstable VT/VF), use **lowest effective energy**
• Have DigiFab ready before attempting

**Calcium (the "stone heart" myth):**
• Traditional teaching: avoid due to a "stone heart" (irreversible myocardial contraction). This rests on 1930s-50s case reports; a retrospective cohort (Levine 2011) and a porcine model found **no harm** [5][4].
• The reason to avoid routine calcium is **lack of benefit, not proven harm** — DigiFab fixes the hyperkalemia at its source, so calcium is unnecessary [4].
• **Do not withhold calcium** if hyperkalemia is immediately life-threatening (widening QRS, sine wave) and DigiFab is delayed/unavailable. Give a standard dose slowly and get DigiFab.

**Temporary pacing:**
• Can trigger VF in sensitized myocardium
• If needed: transvenous preferred, use lowest capture threshold
• Ideally defer until after DigiFab

**Beta-blockers and calcium channel blockers:**
• Worsen bradycardia and AV block — hold these medications`,citation:[2,4,5],next:"dig-fab",summary:"Treatments to Avoid — review key clinical information before proceeding"},{id:"dig-fab",type:"info",module:5,title:"DigiFab — Indications",body:`[DigiFab Dosing Calculator](#/calculator/dig-fab-dosing)

**Indications for DigiFab (Digoxin Immune Fab):** [2][3]

**Life-threatening criteria:**
• Life-threatening arrhythmia (VT, VF, high-grade AV block, symptomatic bradycardia unresponsive to atropine)
• Hemodynamic instability (hypotension, shock)
• **K+ >5.5 mEq/L** (in setting of digoxin toxicity)

**Level-based criteria:**
• Acute ingestion: digoxin level **>10 ng/mL** [3]
• Chronic toxicity: digoxin level **>6 ng/mL** with symptoms [3]

**Clinical gestalt:**
• Significant ingestion with cardiac symptoms
• Progressive toxicity despite supportive care
• Known massive ingestion (even before symptoms develop)

**Onset of effect:** 30-60 minutes. Clinical improvement may take up to 4 hours [3].

**Half-life:** 15-20 hours (Fab fragments are renally cleared).`,citation:[2,3],calculatorLinks:[{id:"dig-fab-dosing",label:"DigiFab Dosing Calculator"}],next:"dig-fab-dosing",summary:"DigiFab — Indications — review key clinical information before proceeding"},{id:"dig-fab-dosing",type:"question",module:5,title:"DigiFab Dosing",body:`**[Digoxin Immune Fab](#/drug/digifab/digoxin toxicity)** (DigiFab)

**Dosing depends on known information:**

**1. If AMOUNT INGESTED is known (acute):**
Vials = (mg ingested x 0.8) / 0.5
• The 0.8 accounts for ~80% bioavailability
• Each vial binds ~0.5 mg digoxin

**2. If SERUM LEVEL is known:**
Vials = (level ng/mL x weight kg) / 100

**3. EMPIRIC dosing (most common in practice):**
• **Acute poisoning:** 10-20 vials
• **Chronic toxicity:** 3-6 vials
• For chronic toxicity, start low and repeat as needed [3]

Select dosing method:`,citation:[3,6],calculatorLinks:[{id:"dig-fab-dosing",label:"DigiFab Dosing Calculator"}],options:[{label:"Known amount ingested",description:"Calculate: vials = (mg x 0.8) / 0.5",next:"dig-fab-amount"},{label:"Known serum level",description:"Calculate: vials = (level x weight) / 100",next:"dig-fab-level"},{label:"Empiric dosing",description:"Acute: 10-20 vials | Chronic: 3-6 vials",next:"dig-fab-empiric"}]},{id:"dig-fab-amount",type:"info",module:5,title:"DigiFab Dosing — Known Ingestion",body:`**Formula: Vials = (mg ingested x 0.8) / 0.5** [3]

**Example:**
Patient ingested forty 0.25 mg tablets = 10 mg total
Vials = (10 x 0.8) / 0.5 = 16 vials

**Administration:**
• Reconstitute each vial with 4 mL sterile water
• Dilute in 100-250 mL NS
• Infuse IV over 30 minutes
• In cardiac arrest: may give as IV push [3]

**Post-DigiFab:**
• Response in 30-60 minutes (may take up to 4 hours)
• May need repeat dosing — reassess at 1-2 hours
• **Digoxin levels are MEANINGLESS post-Fab** — assay measures bound + free digoxin [3]

Round up in severe toxicity. Better to over-treat than under-treat.`,citation:[3,6],treatment:{firstLine:{drug:"Digoxin Immune Fab (DigiFab)",dose:"Vials = (mg ingested x 0.8) / 0.5",route:"IV infusion over 30 min (IV push if arrest)",frequency:"Once, may repeat at 1-2 hours if no response",duration:"Single dose, redose PRN",notes:"Onset 30-60 min. Round up in severe toxicity. Levels meaningless post-Fab."},monitoring:"Clinical response (arrhythmia resolution, K+ normalization). Do NOT follow digoxin levels."},next:"dig-fab-post",summary:"DigiFab Dosing — Known Ingestion — review key clinical information before proceeding"},{id:"dig-fab-level",type:"info",module:5,title:"DigiFab Dosing — Known Serum Level",body:`**Formula: Vials = (level ng/mL x weight kg) / 100** [3]

**Example:**
70 kg patient with level of 8 ng/mL
Vials = (8 x 70) / 100 = 5.6 → **6 vials**

**Important notes:**
• Level must be at steady state (≥6 hours post-ingestion) for accuracy
• In acute ingestion, level may still be rising — use clinical judgment
• In chronic toxicity, lower levels may cause significant toxicity

**Administration:**
• Reconstitute each vial with 4 mL sterile water
• Dilute in 100-250 mL NS
• Infuse IV over 30 minutes
• In cardiac arrest: may give as IV push [3]

Round up in severe toxicity.`,citation:[3,6],treatment:{firstLine:{drug:"Digoxin Immune Fab (DigiFab)",dose:"Vials = (level ng/mL x weight kg) / 100",route:"IV infusion over 30 min (IV push if arrest)",frequency:"Once, may repeat at 1-2 hours if no response",duration:"Single dose, redose PRN",notes:"Level must be at steady state (≥6h post-ingestion). Round up in severe cases."},monitoring:"Clinical response. K+ normalization. Arrhythmia resolution. Do NOT follow dig levels."},next:"dig-fab-post",summary:"DigiFab Dosing — Known Serum Level — review key clinical information before proceeding"},{id:"dig-fab-empiric",type:"info",module:5,title:"DigiFab Dosing — Empiric",body:`**Empiric dosing when amount and level unknown:** [3]

**Acute poisoning:**
• **10-20 vials** initially
• Use higher end (20 vials) for cardiac arrest or massive ingestion

**Chronic toxicity:**
• **3-6 vials** initially
• Start low — chronic patients often need less
• Redose in 1-2 hours if inadequate response

**Rationale for lower chronic dosing:**
• Smaller total body load in chronic toxicity
• Risk of rapid reversal causing acute heart failure exacerbation or AF with rapid ventricular response (if dig was being used for rate control) [3]

**Administration:**
• Reconstitute each vial with 4 mL sterile water
• Dilute in 100-250 mL NS
• Infuse IV over 30 minutes
• In cardiac arrest: may give as IV push`,citation:[3,6],treatment:{firstLine:{drug:"Digoxin Immune Fab (DigiFab)",dose:"Acute: 10-20 vials | Chronic: 3-6 vials",route:"IV infusion over 30 min (IV push if arrest)",frequency:"Once, may repeat at 1-2 hours",duration:"Until clinical response",notes:"Start low in chronic. Redose if inadequate response at 1-2 hours.",confidence:"critical"},monitoring:"Clinical response. K+ normalization. Watch for rapid reversal in chronic (may unmask underlying arrhythmia)."},next:"dig-fab-post",summary:"DigiFab Dosing — Empiric — review key clinical information before proceeding"},{id:"dig-fab-post",type:"info",module:5,title:"Post-DigiFab Management",body:`**After DigiFab administration:**

**Response timeline:**
• Initial response: 30-60 minutes
• Full effect: may take up to 4 hours
• Duration: 15-20 hour half-life (renal elimination) [3]

**Repeat dosing:**
• May repeat in 1-2 hours if inadequate clinical response
• Consider if: persistent arrhythmia, persistent hyperkalemia, recurrent symptoms

**Digoxin levels post-Fab:**
• **MEANINGLESS** — standard assays measure TOTAL digoxin (bound + free)
• Levels will appear falsely elevated for days
• Follow clinical response, not levels [3]

**Rebinding toxicity:**
• Rare — can occur if Fab is renally cleared faster than digoxin redistributes
• More common with massive ingestions
• May need additional Fab doses

**Allergic reactions:**
• Rare (<1%), can occur in patients with sheep protein allergy or prior Fab exposure
• Have epinephrine available`,citation:[3,6],next:"dig-dispo",summary:"Post-DigiFab Management — review key clinical information before proceeding"},{id:"dig-dispo",type:"question",module:6,title:"Disposition",body:`**Disposition depends on severity:**

**All patients need:**
• Continuous cardiac monitoring
• Serial potassium and renal function
• ECG with any clinical change

**Dialysis is NOT effective** — digoxin has a large volume of distribution (5-7 L/kg). Hemodialysis does not significantly remove digoxin. Fab fragments are renally cleared but not enhanced by dialysis [2].

**Psychiatric evaluation** is mandatory for all intentional ingestions.

What is the disposition?`,citation:[2],options:[{label:"ICU admission",description:"Any significant arrhythmia, DigiFab given, hemodynamic compromise, K+ >5.5",next:"dig-icu",urgency:"critical"},{label:"Telemetry / Step-down",description:"Mild symptoms, stable, normal K+, no significant arrhythmia",next:"dig-tele"}],summary:"Disposition — assess clinical status to guide next management decision"},{id:"dig-icu",type:"result",module:6,title:"ICU Admission",body:`**ICU admission criteria:**
• Any life-threatening arrhythmia (current or resolved)
• DigiFab administered
• Hemodynamic instability
• K+ >5.5 mEq/L
• High digoxin level (>10 acute, >6 chronic with symptoms)
• Altered mental status
• Requiring vasopressor support or pacing

**ICU monitoring:**
• Continuous telemetry — minimum 24 hours after last arrhythmia
• Serial K+, Mg²⁺, BMP q6h initially
• Serial ECGs with any clinical change
• Watch for DigiFab rebinding toxicity in massive ingestions

**Do NOT monitor digoxin levels post-Fab** — they are meaningless.

**Restarting digoxin:**
• Wait minimum 7 days after DigiFab (until Fab fragments cleared)
• Consider alternative rate control if possible
• Address precipitating factors first

**Poison Control:** 1-800-222-1222`,recommendation:"ICU admission with continuous cardiac monitoring for minimum 24 hours. Serial electrolytes. Watch for rebinding toxicity in massive ingestions.",confidence:"definitive",citation:[2,3],summary:"ICU Admission — determine disposition and follow-up plan based on clinical findings"},{id:"dig-tele",type:"result",module:6,title:"Telemetry / Monitored Bed",body:`**Telemetry admission criteria:**
• Mild symptoms (GI, visual changes) without significant arrhythmia
• Stable vital signs
• Normal or near-normal potassium
• Elevated level but no end-organ toxicity

**Monitoring:**
• Continuous telemetry — minimum 12-24 hours
• Serial K+, Mg²⁺, BMP q6-12h
• Repeat ECG q6h and with any clinical change
• Hold digoxin and other AV nodal blocking agents

**Escalation triggers → transfer to ICU:**
• Any new arrhythmia
• Rising potassium
• Hemodynamic instability
• Worsening symptoms

**Discharge criteria:**
• Asymptomatic ≥12-24 hours
• Normal ECG
• Normal or stable electrolytes
• Digoxin level trending down (if not given DigiFab)
• Identified and addressed precipitating cause

**Poison Control:** 1-800-222-1222`,recommendation:"Telemetry admission with continuous monitoring for 12-24 hours. Serial electrolytes. Hold digoxin. Escalate to ICU for any arrhythmia or hemodynamic change.",confidence:"recommended",citation:[2],summary:"Telemetry / Monitored Bed — determine disposition and follow-up plan based on clinical findings"}],c=a.length,d=["Recognition","ECG Findings","Risk Stratification","Treatment","DigiFab (Digoxin Immune Fab)","Disposition"],e=[{num:1,text:"Hauptman PJ, et al. Digitalis. Circulation. 1999;99(9):1265-1270. PMID 10069797"},{num:2,text:"Hack JB. Digoxin. In: Goldfrank's Toxicologic Emergencies, 11th ed. McGraw-Hill. 2019."},{num:3,text:"Lapostolle F, et al. Digoxin-specific Fab fragments as single first-line therapy in digitalis poisoning. Crit Care Med. 2008;36(11):3014-3018. PMID 18824911"},{num:4,text:"Chan BS, Buckley NA. Digoxin-specific antibody fragments in the treatment of digoxin toxicity. Clin Toxicol (Phila). 2014;52(8):824-836. PMID 25089630"},{num:5,text:"Levine M, et al. The effects of intravenous calcium in patients with digoxin toxicity. J Emerg Med. 2011;40(1):41-46. PMID 19201134"},{num:6,text:"DigiFab (digoxin immune fab, ovine) prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c05ee6a5-c98b-45f4-83fd-40781639d653"}];export{c as DIGOXIN_TOXICITY_NODE_COUNT,a as DIGOXIN_TOXICITY_NODES,d as DIGOXIN_TOXICITY_MODULE_LABELS,b as DIGOXIN_TOXICITY_CRITICAL_ACTIONS,e as DIGOXIN_TOXICITY_CITATIONS};
