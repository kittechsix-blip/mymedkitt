import"./shared-j3pt7ce0.js";var a=[{id:"anaph-start",type:"info",module:1,title:"Anaphylaxis Management",body:`[Anaphylaxis Steps Summary](#/info/anaph-summary)

**[Epinephrine](#/drug/epinephrine/anaphylaxis) is the ONLY first-line treatment for anaphylaxis.** There are NO absolute contraindications to epinephrine in anaphylaxis — the risk of NOT giving it always exceeds the risk of giving it.

**Causes of anaphylaxis:**
• Medications — 34%
• Food — 31%
• Insect stings — 20%
• Environmental — 7.5%
• Exercise — 1.2%
• Idiopathic — 11% [1][3]`,citation:[1,3],calculatorLinks:[{id:"anaphylaxis-criteria",label:"Anaphylaxis Criteria"},{id:"epi-infusion",label:"Epi Infusion Calculator"}],next:"anaph-diagnosis",summary:"Epinephrine is the ONLY first-line treatment — NO absolute contraindications; risk of NOT giving always exceeds risk of giving",safetyLevel:"critical"},{id:"anaph-diagnosis",type:"question",module:1,title:"Does This Meet Anaphylaxis Criteria?",body:`**WAO 2020 Diagnostic Criteria — either criterion:**

**Criterion 1:** Skin/mucosal involvement (urticaria, flushing, angioedema) PLUS at least one of:
• Respiratory compromise (dyspnea, wheeze, stridor, hypoxemia)
• Hypotension or end-organ dysfunction (syncope, incontinence, collapse)
• Severe GI symptoms (crampy abdominal pain, repetitive vomiting)

**Criterion 2:** Acute onset of **hypotension OR bronchospasm OR laryngeal involvement** (stridor, voice change, odynophagia) after exposure to a **known or highly probable allergen** for that patient (minutes to several hours), **even without typical skin involvement**

[Differential Diagnosis](#/info/anaph-ddx)

Recurrent nighttime reactions? Ask about mammalian meat 2–6 hours earlier and tick bites. After stabilization, see [Alpha-gal Syndrome](#/tree/alpha-gal-syndrome). [14]

**Onset timing:** IV medications <30 min, insect stings ~15 min, food minutes to hours. [1][3][9]

Flushing during a vancomycin infusion? See [Vancomycin Infusion Reaction](#/info/vanc-infusion-reaction).

Related: [Delayed vomiting without hives: FPIES](#/tree/fpies)`,citation:[1,3,9,14],images:[{src:"images/anaphylaxis/anaphylaxis-signs.png",alt:"Signs and symptoms of anaphylaxis body diagram",caption:"Anaphylaxis recognition: multi-system involvement required — skin (urticaria/angioedema) + respiratory or cardiovascular compromise (Wikimedia Commons, CC BY-SA 3.0)"}],options:[{label:"Yes — Anaphylaxis criteria met",next:"anaph-source-control",urgency:"critical"},{label:"Isolated urticaria / mild allergic reaction",next:"anaph-mild"},{label:"Uncertain — monitor and reassess",next:"anaph-uncertain"}],summary:"WAO criteria: skin+respiratory/CV/GI involvement, OR 2+ systems after known allergen exposure"},{id:"anaph-mild",type:"result",module:1,title:"Mild Allergic Reaction — Not Anaphylaxis",body:`Isolated urticaria without respiratory compromise, hypotension, or multi-organ involvement.

**Treatment:**
• [Diphenhydramine](#/drug/diphenhydramine/anaphylaxis) 25-50 mg PO/IV
• [Famotidine](#/drug/famotidine/anaphylaxis) 20 mg PO/IV
• Observe 2-4 hours

**LOW threshold to give epinephrine** — if any concern for progression, treat as anaphylaxis. [1][3]

Flushing during a vancomycin infusion? See [Vancomycin Infusion Reaction](#/info/vanc-infusion-reaction).`,recommendation:"Mild allergic reaction. Treat with antihistamines, observe 2-4 hours. Reclassify if symptoms progress.",confidence:"recommended",citation:[1,3],treatment:{firstLine:{drug:"Diphenhydramine",dose:"25-50 mg",route:"PO or IV",frequency:"Once",duration:"Single dose",notes:"H1 blocker for urticaria/pruritus"},alternative:{drug:"Famotidine",dose:"20 mg",route:"PO or IV",frequency:"Once",duration:"Single dose",notes:"H2 blocker, use in combination with H1 blocker"},monitoring:"Observe 2-4 hours for progression to anaphylaxis"}},{id:"anaph-uncertain",type:"info",module:1,title:"Uncertain — Active Monitoring",body:`Aggressive monitoring with low threshold to treat:

• Establish IV access immediately
• Have [Epinephrine](#/drug/epinephrine/anaphylaxis im) drawn up at bedside (0.5 mL of 1 mg/mL)
• Reassess every 5-10 minutes
• Monitor for progression to multi-organ involvement
• **Low threshold to treat as anaphylaxis** — early epinephrine improves outcomes [1][3]`,citation:[1,3],next:"anaph-source-control",summary:"IV access, epi drawn up at bedside, reassess q5-10min — low threshold to treat as anaphylaxis"},{id:"anaph-source-control",type:"info",module:2,title:"Source Control & IM Epinephrine",body:`**SIMULTANEOUS actions:**

**Source control:**
• Stop all infusions/transfusions
• Remove insect stinger (scrape, do not squeeze)
• Rocuronium-induced: sugammadex is NOT established treatment (case reports only; not a labeled use; sugammadex itself can cause anaphylaxis). Do not delay epinephrine for it

**IM Epinephrine — FIRST LINE:**
• [Epinephrine](#/drug/epinephrine/anaphylaxis im) **0.5 mg IM** (0.5 mL of 1 mg/mL) into **anterolateral thigh**
• Pediatric: **0.01 mg/kg IM** (max 0.5 mg)
• Repeat every 5 minutes, up to 3 doses

**Do NOT delay for:**
• IV access
• Antihistamines
• Steroids

Anterolateral thigh achieves faster peak levels than deltoid or subcutaneous injection (Simons 2001). A 2026 study confirmed adults receiving 0.5 mg IM were less likely to need further intervention than those receiving 0.3 mg. [1][2][3][4][7][13]`,citation:[1,2,3,4,7,13],next:"anaph-epi-response",summary:"Stop trigger, epi 0.5mg IM anterolateral thigh — repeat q5min up to 3 doses; do NOT delay for IV/antihistamines/steroids",safetyLevel:"critical",treatment:{firstLine:{drug:"Epinephrine",dose:"0.5 mg (0.5 mL of 1 mg/mL)",route:"IM anterolateral thigh",frequency:"Every 5 minutes",duration:"Up to 3 doses",notes:"Pediatric: 0.01 mg/kg IM (max 0.5 mg). Do NOT delay for IV access."},monitoring:"Assess response 5 minutes after each dose. Monitor BP, respiratory status, skin perfusion."}},{id:"anaph-epi-response",type:"question",module:2,title:"Response After IM Epinephrine?",body:`Assess 5 minutes after each dose.

**Good response:** Improved blood pressure, reduced wheeze/stridor, improved skin perfusion.
**Poor response:** Persistent hypotension, worsening respiratory distress, no clinical improvement.

Up to 3 IM doses before escalating to IV epinephrine. [1][4]`,citation:[1,4],options:[{label:"Good response after IM epi",next:"anaph-post-epi-stable"},{label:"Partial response — still symptomatic",next:"anaph-iv-access",urgency:"urgent"},{label:"No response / worsening after 2-3 doses",next:"anaph-iv-access",urgency:"critical"},{label:"Peri-arrest / cardiovascular collapse",next:"anaph-peri-arrest",urgency:"critical"}],summary:"Assess 5min after each IM dose — up to 3 IM doses before escalating to IV epinephrine infusion"},{id:"anaph-post-epi-stable",type:"info",module:2,title:"Good Response to IM Epinephrine",body:`Continue monitoring — patient responding to IM epinephrine.

• Continuous cardiac monitoring + SpO2
• Vitals every 5-15 minutes
• Maintain IV access
• Proceed to adjunctive therapies now that epinephrine has been given [1][3]`,citation:[1,3],next:"anaph-fluids",summary:"Good response to IM epi — continue monitoring, maintain IV access, proceed to adjunctive therapies"},{id:"anaph-iv-access",type:"question",module:2,title:"IV Access for Epinephrine Infusion",body:`IM epinephrine inadequate after 2-3 doses — escalate to **IV epinephrine infusion**.

[IV Epi PK Rationale](#/info/anaph-iv-epi-pk)

Confirm IV access (large bore or central line, IO if needed).

**CRITICAL SAFETY:** Do NOT give cardiac arrest dose (1 mg IV push) to a patient with a pulse — IV bolus epinephrine carried a far higher risk of overdose than IM dosing (13.3% vs 0% of doses; OR 61.3) and more cardiovascular adverse events (10% vs 1.3%; OR 8.7) (Campbell 2015). IV bolus epinephrine in non-arrest patients causes hypertensive crisis, arrhythmias, and death. [2][3][4]`,citation:[2,3,4],options:[{label:"IV/IO established — start infusion",next:"anaph-epi-infusion",urgency:"critical"},{label:"No IV access — continue IM + IO attempt",next:"anaph-source-control",urgency:"critical"}],summary:"NEVER give cardiac arrest dose (1mg IV push) to patient with pulse — 61-fold dosing error causing hypertensive crisis",safetyLevel:"critical"},{id:"anaph-epi-infusion",type:"info",module:2,title:"IV Epinephrine Infusion",body:`[Epinephrine](#/drug/epinephrine/anaphylaxis iv infusion) infusion protocol (PulmCrit approach): [4]

**Mixing:** 1 mg epinephrine in 100 mL NS = **10 mcg/mL**

**Protocol:**
1. **Loading:** 20 mcg/min x 2 minutes (~40 mcg total)
2. **Maintenance:** 10 mcg/min (= 60 mL/hr)
3. **Titrate** up or down based on clinical response
4. **AGGRESSIVELY WEAN** after resolution

Brown et al 2004: 19 patients treated with 5-15 mcg/min IV epinephrine — all responded within 5 minutes. [10]

**Peri-arrest:** [Epinephrine](#/drug/epinephrine/anaphylaxis push dose) 20-50 mcg IV push (push-dose epi).

Stop infusion ~30 minutes after symptom resolution. [1][3][4]`,citation:[1,3,4,10],calculatorLinks:[{id:"epi-infusion",label:"Epi Infusion Calculator"}],next:"anaph-fluids",summary:"1mg in 100mL NS (10mcg/mL): load 20mcg/min x2min, maintain 10mcg/min — aggressively wean after resolution",treatment:{firstLine:{drug:"Epinephrine IV infusion",dose:"1 mg in 100 mL NS (10 mcg/mL)",route:"IV infusion",frequency:"Loading: 20 mcg/min x 2 min, then 10 mcg/min maintenance",duration:"Until symptom resolution, then wean over ~30 minutes",notes:"Titrate based on clinical response. Aggressively wean after resolution."},alternative:{drug:"Epinephrine push-dose",dose:"20-50 mcg IV push",route:"IV push",frequency:"Every 1-2 minutes PRN",duration:"Until infusion started or patient stabilized",notes:"For peri-arrest only. Bridge to infusion."},monitoring:"Continuous cardiac monitoring, BP every 2-5 minutes during titration"}},{id:"anaph-peri-arrest",type:"info",module:3,title:"Peri-Arrest / Cardiovascular Collapse",body:`[Epinephrine](#/drug/epinephrine/anaphylaxis push dose) **20-50 mcg IV push**, repeat every 1-2 minutes.

If no IV access: IM 0.5 mg every 5 minutes + emergent IO access.

**Position:** Lay flat, elevate legs — up to **35% of plasma volume** extravasates within minutes during anaphylaxis. [1]

**If cardiac arrest:**
• Standard ACLS with epinephrine 1 mg IV every 3-5 minutes
• **Prolonged resuscitation** — this is a reversible pathology
• Consider VA-ECMO if available [1][2][12]`,citation:[1,2,4,12],next:"anaph-fluids",summary:"Push-dose epi 20-50mcg IV q1-2min; lay flat + elevate legs (35% plasma extravasates); prolonged resuscitation warranted",safetyLevel:"critical",treatment:{firstLine:{drug:"Epinephrine push-dose",dose:"20-50 mcg IV push",route:"IV push",frequency:"Every 1-2 minutes",duration:"Until hemodynamic stability",notes:"If no IV: IM 0.5 mg every 5 minutes + emergent IO access"},alternative:{drug:"Epinephrine (cardiac arrest dose)",dose:"1 mg IV push",route:"IV/IO",frequency:"Every 3-5 minutes",duration:"Standard ACLS",notes:"ONLY if pulseless. Prolonged resuscitation warranted - reversible pathology."},monitoring:"Continuous cardiac monitoring, consider VA-ECMO if available"}},{id:"anaph-fluids",type:"info",module:3,title:"IV Fluid Resuscitation",body:`**Distributive shock** — up to 35% of intravascular volume extravasates within minutes. [1]

**Adults:**
• 500-1000 mL NS/LR bolus, repeat aggressively
• May need several liters in first hour [3]

**Pediatrics:**
• 10-20 mL/kg crystalloid bolus (RCUK 2021 and WAO 2020 specify 10 mL/kg), reassess after each bolus and repeat according to response
• IO access if no IV [2]

**POCUS-guided fluid management:**
• IVC collapse = volume responsive → more fluid
• Hyperdynamic + empty chambers = more fluid
• Adequate filling + persistent hypotension = uptitrate epinephrine

LR preferred for large-volume resuscitation. [1]`,citation:[1,2,3],next:"anaph-airway",summary:"Up to 35% intravascular volume extravasates — aggressive NS/LR boluses, POCUS-guided; may need liters in first hour",treatment:{firstLine:{drug:"Normal saline or Lactated Ringer",dose:"500-1000 mL bolus (adult) / 20-30 mL/kg (pediatric)",route:"IV/IO",frequency:"Repeat aggressively",duration:"May need several liters in first hour",notes:"LR preferred for large-volume resuscitation. Pediatric: repeat to 60 mL/kg+"},monitoring:"POCUS-guided: IVC collapse = more fluid; adequate filling + persistent hypotension = uptitrate epinephrine"}},{id:"anaph-airway",type:"question",module:3,title:"Airway Assessment",body:`Airway edema can progress rapidly in anaphylaxis.

**Signs of upper airway involvement:**
• Stridor, hoarseness, voice change
• Tongue/lip swelling
• Drooling, difficulty swallowing
• Accessory muscle use

**Angioedema WITHOUT urticaria** → consider:
• ACE-inhibitor angioedema (bradykinin-mediated — epinephrine ineffective)
• Hereditary angioedema (C1-esterase inhibitor deficiency) [3]`,citation:[1,3],options:[{label:"Airway stable — no upper airway signs",next:"anaph-adjunctive-start"},{label:"Wheezing / bronchospasm only",next:"anaph-bronchospasm",urgency:"urgent"},{label:"Stridor / upper airway edema",next:"anaph-airway-critical",urgency:"critical"}],summary:"Assess for stridor, hoarseness, tongue swelling — angioedema without urticaria suggests ACEi or HAE (epi ineffective)"},{id:"anaph-airway-critical",type:"info",module:3,title:"Critical Airway — Intubation Preparation",body:`**Prepare for difficult airway** — call anesthesia/ENT early.

**Equipment:**
• Video laryngoscopy (first attempt)
• Smaller ETT than usual (edema narrows the airway)
• Surgical airway kit at bedside

**Temporizing:** Nebulized epinephrine — [racemic epinephrine](#/drug/racemic-epinephrine/anaphylaxis) 0.5 mL of 2.25% in 4.5 mL NS OR L-epinephrine 5 mL of 1:1000 (1 mg/mL). [1]

**Do NOT delay intubation** if patient is deteriorating — airway edema worsens rapidly.

**Post-intubation:** Continue epinephrine infusion, IV fluids, and adjunctive therapies. [1]`,citation:[1],next:"anaph-adjunctive-start",treatment:{firstLine:{drug:"Racemic epinephrine nebulized",dose:"0.5 mL of 2.25% in 4.5 mL NS",route:"Nebulized",frequency:"PRN",duration:"Temporizing measure until definitive airway",notes:"Temporizing only. Do NOT delay intubation if deteriorating."},alternative:{drug:"L-epinephrine nebulized",dose:"5 mL of 1:1000 (1 mg/mL)",route:"Nebulized",frequency:"PRN",duration:"Temporizing measure until definitive airway",notes:"Alternative to racemic epinephrine"},monitoring:"Continuous SpO2, prepare for surgical airway if intubation fails"},summary:"Difficult airway — video laryngoscopy, smaller ETT, surgical airway kit; nebulized epi temporizes; do NOT delay intubation",safetyLevel:"critical"},{id:"anaph-adjunctive-start",type:"question",module:4,title:"Refractory or Special Population?",body:`Before standard adjunctive therapies, identify refractory anaphylaxis or special populations requiring modified management.

**Refractory anaphylaxis:** <0.5% of cases — persistent hemodynamic instability or respiratory compromise despite adequate epinephrine + IV fluids. [1]`,citation:[1,3],options:[{label:"Responding to treatment — standard adjuncts",next:"anaph-antihistamines"},{label:"Beta-blocker patient — poor epi response",next:"anaph-beta-blocked",urgency:"critical"},{label:"Refractory despite adequate epi + fluids",next:"anaph-refractory",urgency:"critical"},{label:"Isolated bronchospasm despite epi",next:"anaph-bronchospasm",urgency:"urgent"}],summary:"Identify refractory anaphylaxis (<0.5%), beta-blocked patients, or persistent bronchospasm requiring escalation"},{id:"anaph-beta-blocked",type:"info",module:4,title:"Beta-Blocked Patient",body:`Blunted epinephrine response due to beta-adrenergic blockade. [1][3]

**Management:**
• Higher epinephrine doses (may need more frequent/larger IM doses)
• Additional beta-2 agonism: [Albuterol](#/drug/albuterol-neb/anaphylaxis) nebulizer + [Terbutaline](#/drug/terbutaline/anaphylaxis) 0.25 mg SQ
• [Methylene Blue](#/drug/methylene-blue/anaphylaxis) 1-2 mg/kg IV over 5-10 min (guanylate cyclase inhibitor — blocks NO-mediated vasodilation) [1]

**Glucagon — DISCOURAGED by Farkas:**
• Weak evidence, only bypasses beta-1 (not beta-2 — does not help bronchospasm)
• Causes emesis (aspiration risk)
• [Glucagon](#/drug/glucagon/anaphylaxis) — last resort only [1][2]`,citation:[1,2,3],next:"anaph-antihistamines",treatment:{firstLine:{drug:"Methylene blue",dose:"1-2 mg/kg IV",route:"IV over 5-10 minutes",frequency:"Once",duration:"Single dose",notes:"Guanylate cyclase inhibitor - blocks NO-mediated vasodilation. Use with higher epi doses."},alternative:{drug:"Glucagon",dose:"1-5 mg IV",route:"IV over 5 minutes",frequency:"May repeat in 5 minutes",duration:"PRN",notes:"DISCOURAGED - weak evidence, only bypasses beta-1 (not beta-2), causes emesis. Last resort only."},monitoring:"Continuous cardiac monitoring. Watch for emesis/aspiration risk with glucagon."},summary:"Methylene blue 1-2mg/kg IV blocks NO vasodilation; glucagon discouraged (weak evidence, causes emesis, only bypasses beta-1)",safetyLevel:"warning"},{id:"anaph-refractory",type:"info",module:4,title:"Refractory Anaphylaxis",body:`Persistent despite adequate epinephrine + IV fluids (<0.5% of cases). [1]

**Escalation ladder:**
1. Maximize epinephrine infusion rate
2. Aggressive POCUS-guided volume resuscitation
3. [Methylene Blue](#/drug/methylene-blue/anaphylaxis) 1-2 mg/kg IV (blocks NO-mediated vasodilation — case reports only) [1][11]
4. Vasopressin infusion
5. VA-ECMO

**Re-evaluate the diagnosis:**
• Is this truly anaphylaxis? [Differential Diagnosis](#/info/anaph-ddx)
• Missed ongoing exposure?
• Underlying mastocytosis?
• Serum tryptase level (peak ~90 min, draw within 3 hours) [3]`,citation:[1,3,11],next:"anaph-antihistamines",treatment:{firstLine:{drug:"Methylene blue",dose:"1-2 mg/kg IV",route:"IV",frequency:"Once",duration:"Single dose",notes:"Blocks NO-mediated vasodilation. Case reports only. Use after maximizing epi + fluids."},alternative:{drug:"Vasopressin",dose:"0.01-0.04 units/min infusion",route:"IV infusion",frequency:"Continuous",duration:"Until hemodynamic stability",notes:"Escalation option after methylene blue. Consider VA-ECMO if available."},monitoring:"Continuous cardiac monitoring, POCUS-guided resuscitation, serum tryptase"},summary:"Maximize epi + fluids → methylene blue → vasopressin → VA-ECMO; re-evaluate diagnosis if not responding",safetyLevel:"critical"},{id:"anaph-bronchospasm",type:"info",module:4,title:"Bronchospasm Management",body:`Persistent wheezing despite adequate epinephrine — especially in patients with asthma overlap. [1]

• [Albuterol](#/drug/albuterol-neb/anaphylaxis) 2.5-5 mg nebulizer, continuous if severe
• [Terbutaline](#/drug/terbutaline/anaphylaxis) 0.25 mg SQ (systemic beta-2 agonist)
• Nebulized epinephrine for combined upper + lower airway symptoms
• Ensure adequate epinephrine infusion (epinephrine is a bronchodilator via beta-2 receptors) [1][2]`,citation:[1,2],next:"anaph-antihistamines",treatment:{firstLine:{drug:"Albuterol",dose:"2.5-5 mg nebulizer",route:"Nebulized",frequency:"Every 20 minutes or continuous if severe",duration:"Until bronchospasm resolves",notes:"First-line for persistent wheezing despite adequate epinephrine"},alternative:{drug:"Terbutaline",dose:"0.25 mg",route:"Subcutaneous",frequency:"May repeat in 15-30 minutes",duration:"PRN",notes:"Systemic beta-2 agonist for severe/refractory bronchospasm"},monitoring:"SpO2, respiratory status, peak flow if able"},summary:"Albuterol 2.5-5mg neb (continuous if severe) + terbutaline 0.25mg SQ for persistent wheezing despite adequate epi"},{id:"anaph-exercise",type:"info",module:4,title:"Exercise-Induced Anaphylaxis",body:`**Food-dependent exercise-induced anaphylaxis (FDEIA):**
• Triggered by exercise within 1-4 hours of eating specific foods (wheat, celery most common)
• Neither food NOR exercise alone causes symptoms
• Often misdiagnosed [3]

**ED management:** Same as standard anaphylaxis protocol.

**Discharge counseling:**
• Avoid exercise 4-6 hours after eating trigger food
• Carry EpiPen at all times during exercise
• Allergist referral mandatory [3]`,citation:[3],next:"anaph-disposition-assess",summary:"Food-dependent exercise-induced anaphylaxis — neither food nor exercise alone triggers; avoid exercise 4-6h after trigger food",skippable:!0},{id:"anaph-antihistamines",type:"info",module:5,title:"Antihistamines (H1 + H2)",body:`**Second-line only — NEVER delay epinephrine for antihistamines.** [1][3]

**H1 blocker:** [Diphenhydramine](#/drug/diphenhydramine/anaphylaxis) 50 mg IV every 6 hours
**H2 blocker:** [Famotidine](#/drug/famotidine/anaphylaxis) 20 mg IV every 12 hours

H1 + H2 combination is superior to H1 alone for cutaneous symptoms. [2][3]

**What antihistamines DO:**
• Reduce urticaria, flushing, pruritus
• May reduce mucosal edema

**What antihistamines do NOT do:**
• Treat hypotension
• Treat bronchospasm
• Prevent biphasic reactions

Antihistamines are primarily cosmetic. [1]`,citation:[1,2,3],next:"anaph-steroids",summary:"H1+H2 antihistamines are second-line ONLY — reduce urticaria/pruritus but do NOT treat hypotension or bronchospasm",skippable:!0,treatment:{firstLine:{drug:"Diphenhydramine",dose:"50 mg",route:"IV",frequency:"Every 6 hours",duration:"While hospitalized",notes:"H1 blocker. Second-line only - NEVER delay epinephrine. Primarily cosmetic."},alternative:{drug:"Famotidine",dose:"20 mg",route:"IV",frequency:"Every 12 hours",duration:"While hospitalized",notes:"H2 blocker. H1 + H2 combination superior to H1 alone for cutaneous symptoms."},monitoring:"Monitor for sedation with diphenhydramine"}},{id:"anaph-steroids",type:"info",module:5,title:"Corticosteroids",body:`**Controversial — no randomized controlled trials.** [1][2][3][6]

**If giving (pick one):**
• [Dexamethasone](#/drug/dexamethasone/anaphylaxis) 10 mg IV x1
• [Methylprednisolone](#/drug/methylprednisolone/anaphylaxis) 60 mg IV x1

**Consider if:**
• Refractory to 2+ IM epinephrine doses
• Known asthma
• History of biphasic reactions [1]

**Evidence:**
• Do NOT prevent biphasic reactions [2]
• May reduce length of stay in hospitalized patients [2]
• No benefit on acute symptoms (onset 4-6 hours)
• **NOT needed for discharge** [1]`,citation:[1,2,3,6],next:"anaph-tryptase",summary:"Controversial — no RCTs; does NOT prevent biphasic reactions; NOT needed for discharge; consider if refractory or asthma",skippable:!0,treatment:{firstLine:{drug:"Dexamethasone",dose:"10 mg",route:"IV",frequency:"Once",duration:"Single dose",notes:"Controversial - no RCTs. Consider if refractory to 2+ IM epi, asthma, or history of biphasic reactions."},alternative:{drug:"Methylprednisolone",dose:"60 mg",route:"IV",frequency:"Once",duration:"Single dose",notes:"Alternative to dexamethasone. Does NOT prevent biphasic reactions. NOT needed for discharge."},monitoring:"Blood glucose if diabetic"}},{id:"anaph-tryptase",type:"info",module:5,title:"Tryptase & Diagnostics",body:`**Serum tryptase:**
• Peak ~90 minutes after onset, draw within 3 hours
• Less useful for food-triggered anaphylaxis (may be normal) [3]
• Elevated level supports anaphylaxis diagnosis
• Persistently elevated baseline → suspect mastocytosis

**Other labs:**
• CBC, BMP, lactate (shock assessment)
• Troponin if hemodynamic compromise (Kounis syndrome — allergic coronary spasm)

**Tryptase is NOT required** to diagnose or treat anaphylaxis — it is confirmatory and prognostic. [3]`,citation:[3],next:"anaph-disposition-assess",summary:"Tryptase peaks ~90min, draw within 3h — less useful for food-triggered; elevated baseline suggests mastocytosis",skippable:!0},{id:"anaph-monitoring",type:"info",module:5,title:"Monitoring & Weaning",body:`**Epinephrine infusion weaning:**
• After symptom resolution, begin weaning over ~30 minutes
• **AGGRESSIVELY WEAN** — reluctance to stop the infusion is the greatest weakness [4]
• If symptoms recur during wean, uptitrate and try again in 1-2 hours

**Monitoring parameters:**
• Continuous cardiac monitoring + SpO2
• Vitals every 15 minutes for first hour, then every 30 minutes

[Biphasic Reaction Risk Factors](#/info/anaph-biphasic) [1][2][3][4]`,citation:[1,2,3,4],next:"anaph-disposition-assess",summary:"Aggressively wean epi infusion after resolution (~30min); vitals q15min x1h then q30min; watch for biphasic reaction"},{id:"anaph-disposition-assess",type:"question",module:6,title:"Disposition Assessment",body:`[Biphasic Reaction Risk Factors](#/info/anaph-biphasic)

**Biphasic reactions:** ~5% of cases (pooled 4.6%; older estimates up to 20%). Median onset ~11 hours (range 0.2-72 h), so about half occur later than 11 hours after the initial reaction. [1][2][3][5][6]

**Risk factors for biphasic reaction:**
• Multiple epinephrine doses required
• IV fluid bolus needed
• Delayed initial epinephrine
• Inhaled beta-agonist required
• Unknown trigger
• Initial hypotension
• Severe initial presentation [2]`,citation:[1,2,3,5],options:[{label:"Mild, rapid response to 1 IM epi dose",next:"anaph-dispo-4hr"},{label:"Required multiple epi doses or IV epi",next:"anaph-dispo-admit",urgency:"urgent"},{label:"Required intubation / ICU-level care",next:"anaph-dispo-icu",urgency:"critical"}],summary:"Biphasic reactions 5-20%, mostly within 8-10h — risk factors: multiple epi doses, IV fluids needed, delayed initial epi"},{id:"anaph-dispo-4hr",type:"result",module:6,title:"Observe 4-6 Hours — Discharge",body:`**Standard observation:** 4-6 hours from peak reaction. [1][2][3]

[Discharge Instructions](#/info/anaph-discharge)

**Requirements before discharge:**
• Symptom-free for minimum 4 hours
• Tolerating oral intake
• Understands EpiPen use and return indications [8]`,recommendation:"Observe 4-6 hours post peak reaction. Discharge with EpiPen prescription, allergen avoidance education, and allergist referral.",confidence:"recommended",citation:[1,2,3,8]},{id:"anaph-dispo-admit",type:"result",module:6,title:"Admit — Observation/Telemetry",body:`Admit when biphasic risk factors present or delayed/incomplete response. [1]

**Admission criteria:**
• Required >1 dose epinephrine
• Severe initial reaction
• History of asthma
• Late evening presentation
• Unknown trigger

**Monitoring:**
• Telemetry
• Vitals every 1-2 hours
• Anaphylaxis kit at bedside

[Discharge Instructions](#/info/anaph-discharge) at hospital discharge.`,recommendation:"Admit for extended observation (12-24h). Multiple risk factors for biphasic reaction.",confidence:"recommended",citation:[1,2,3]},{id:"anaph-dispo-icu",type:"result",module:6,title:"ICU Admission",body:`**ICU criteria:**
• IV epinephrine infusion required
• [Glucagon](#/drug/glucagon/anaphylaxis) or methylene blue administered
• Intubation or surgical airway
• Stridor with ACE-inhibitor angioedema
• Persistent hemodynamic instability
• Refractory anaphylaxis (>4 hours) [1][3]

**ICU management:**
• Continue epinephrine infusion with aggressive weaning
• POCUS-guided fluid resuscitation
• Monitor for biphasic reaction
• Serum tryptase
• Allergist consult`,recommendation:"ICU admission for ongoing vasopressor support, airway management, or refractory anaphylaxis.",confidence:"recommended",citation:[1,3]},{id:"anaph-discharge-rx",type:"info",module:6,title:"Discharge Prescriptions & Education",body:`[Discharge Instructions](#/info/anaph-discharge)

**Mandatory:**
• **EpiPen x2** (prescribe — ensure patient demonstrates use)
• Allergist referral within 2-4 weeks [2][3]
• Allergen avoidance education
• Medical ID bracelet recommended

**Optional short-course (symptomatic relief):**
• [Diphenhydramine](#/drug/diphenhydramine/angioedema) 25-50 mg PO every 6 hours PRN x 3-5 days
• [Famotidine](#/drug/famotidine/angioedema) 20 mg PO BID x 3-5 days

**Steroids NOT needed for discharge** — no evidence supports outpatient steroid taper. [1] EB Medicine adult review notes optional 3-5 day course, no taper needed. [3]

**Return precautions:** Any symptom recurrence → use EpiPen immediately + call 911. [2][3]`,citation:[1,2,3],summary:"EpiPen x2 mandatory, allergist referral within 2-4 weeks — steroids NOT needed for discharge",treatment:{firstLine:{drug:"Epinephrine auto-injector (EpiPen)",dose:"0.3 mg per injection",route:"IM auto-injector",frequency:"PRN for symptom recurrence",duration:"Carry at all times",notes:"Prescribe x2. Ensure patient demonstrates proper use before discharge."},alternative:{drug:"Diphenhydramine",dose:"25-50 mg",route:"PO",frequency:"Every 6 hours PRN",duration:"3-5 days",notes:"Optional for symptomatic relief. Add Famotidine 20 mg PO BID x 3-5 days."},monitoring:"Return immediately if any symptom recurrence. Allergist referral within 2-4 weeks."}}],b=["Recognition & Diagnosis","Epinephrine","Resuscitation","Refractory & Special Populations","Adjunctive Therapies","Disposition & Discharge"],c=[{text:"IM Epinephrine 0.5 mg (0.5 mL of 1:1000) into anterolateral thigh within 5 minutes of recognition",nodeId:"anaph-source-control"},{text:"Repeat IM epinephrine every 5 minutes if no response, up to 3 doses before escalating to IV",nodeId:"anaph-epi-response"},{text:"IV epinephrine infusion if refractory to 2-3 IM doses: 1 mg in 100 mL NS at 10 mcg/min",nodeId:"anaph-epi-infusion"},{text:"Aggressive IV fluid resuscitation: 500-1000 mL NS bolus (adults), 20-30 mL/kg (peds)",nodeId:"anaph-fluids"},{text:"Upper airway edema: nebulized racemic epinephrine (0.5 mL 2.25% in 4.5 mL NS) as temporizing measure - do NOT delay intubation if deteriorating",nodeId:"anaph-airway-critical"},{text:"Secure airway if stridor or upper airway edema - prepare for difficult airway with video laryngoscopy",nodeId:"anaph-airway-critical"},{text:"Methylene blue 1-2 mg/kg IV for beta-blocked patients with blunted epinephrine response",nodeId:"anaph-beta-blocked"},{text:"Push-dose epinephrine 20-50 mcg IV for peri-arrest presentations",nodeId:"anaph-peri-arrest"},{text:"Continuous albuterol nebulizer for persistent bronchospasm despite adequate epinephrine",nodeId:"anaph-bronchospasm"},{text:"Discharge only after symptom-free ×4 hours minimum with EpiPen ×2 prescription",nodeId:"anaph-dispo-4hr"}],d=[{num:1,text:"Farkas J. Anaphylaxis. Internet Book of Critical Care (IBCC). September 15, 2025."},{num:2,text:"Nunez J, Santillanes G. Anaphylaxis in Pediatric Patients: Early Recognition and Treatment Are Critical for Best Outcomes. Pediatric Emergency Medicine Practice (EB Medicine). 2019;16(6):1-24."},{num:3,text:"Singer E, Zodda D. Allergy and Anaphylaxis: Principles of Acute Emergency Management. Emergency Medicine Practice (EB Medicine). 2015;17(8):1-24."},{num:4,text:"Farkas J. PulmCrit — How to use IV epinephrine for anaphylaxis. EMCrit/PulmCrit. August 26, 2019."},{num:5,text:"Golden DBK, Wang J, et al. Anaphylaxis: A 2023 Practice Parameter Update. Ann Allergy Asthma Immunol. 2024;132(2):124-176."},{num:6,text:"Dodd A, Hughes A, Sargant N, et al. Evidence update for the treatment of anaphylaxis. Resuscitation. 2021;163:86-96."},{num:7,text:"McHugh K, Repanshek Z. Anaphylaxis: Emergency Department Treatment. Emerg Med Clin North Am. 2022;40(1):19-32."},{num:8,text:"Gorham NP. Anaphylaxis: After the Emergency Department. Emerg Med Clin North Am. 2022;40(1):33-37."},{num:9,text:"Long B, Gottlieb M. Emergency medicine updates: Anaphylaxis. Am J Emerg Med. 2021;49:35-39."},{num:10,text:"Brown SGA, Blackman KE, Stenlake V, Heddle R. Insect sting anaphylaxis; prospective evaluation of treatment with intravenous adrenaline and volume resuscitation. Emerg Med J. 2004;21(2):149-154."},{num:11,text:"Krishnaswamy G. Critical Care Management of the Patient With Anaphylaxis: A Concise Definitive Review. Crit Care Med. 2021;49(5):838-857."},{num:12,text:"Pumphrey RS. Lessons for management of anaphylaxis from a study of fatal reactions. Clin Exp Allergy. 2000;30(8):1144-50."},{num:13,text:"Jackson CA, et al. Retrospective comparison between 0.3 mg and 0.5 mg dosing of intramuscular epinephrine for anaphylaxis. Am J Emerg Med. Jan 2026. doi:10.1016/j.ajem.2025.10.020."},{num:14,text:"CDC. Symptoms of Alpha-gal Syndrome. https://www.cdc.gov/alpha-gal-syndrome/signs-symptoms/index.html"}];export{a as ANAPHYLAXIS_NODES,b as ANAPHYLAXIS_MODULE_LABELS,c as ANAPHYLAXIS_CRITICAL_ACTIONS,d as ANAPHYLAXIS_CITATIONS};
