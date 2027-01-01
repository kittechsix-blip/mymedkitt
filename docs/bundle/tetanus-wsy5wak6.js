import"./shared-bhdkw3cb.js";var a=[{text:"TIG must be given at a DIFFERENT injection site than Td/Tdap — do not mix",nodeId:"tet-tig-admin"},{text:"Active tetanus requires 3000-6000 units TIG IM (NOT the 250 unit prophylaxis dose)",nodeId:"tet-active-treatment"},{text:"Metronidazole is preferred over penicillin for active tetanus — penicillin is a GABA antagonist",nodeId:"tet-antibiotics"},{text:"Benzodiazepines are first-line for spasm control — may need MASSIVE doses (100s of mg diazepam/day)",nodeId:"tet-spasm-control"},{text:"Intubate EARLY for generalized tetanus — laryngospasm can be sudden and fatal",nodeId:"tet-airway"},{text:"Autonomic instability is the major cause of death in ICU — avoid beta-blockers (can cause asystole)",nodeId:"tet-autonomic"},{text:"Vaccination does NOT provide immunity — even recovered patients need full vaccination series",nodeId:"tet-post-recovery"},{text:'IVDU patients: even "clean" injection sites can cause tetanus — lower threshold for TIG',nodeId:"tet-ivdu"}],b=[{id:"tet-start",type:"question",module:1,title:"Tetanus — ED Approach",body:`**Tetanus** is caused by *Clostridium tetani* neurotoxin (tetanospasmin). The toxin irreversibly binds spinal cord inhibitory interneurons → unopposed muscle contraction.

**Why It Matters:**
• Mortality 10-20% even with modern ICU care
• Higher mortality in elderly and neonates
• Completely preventable with vaccination
• Toxin binding is IRREVERSIBLE — recovery requires new synapse formation (weeks-months)

**Two ED Scenarios:**
1. **Prophylaxis** — wound management, vaccination decisions
2. **Active tetanus** — clinical disease requiring ICU

What is the clinical scenario?`,options:[{label:"Wound — need prophylaxis decision",description:"Patient has wound, need to decide Tdap/TIG",next:"tet-wound-type",urgency:"routine"},{label:"Suspected active tetanus",description:"Trismus, spasms, rigidity",next:"tet-clinical-assessment",urgency:"critical"},{label:"Special population",description:"Pregnancy, neonate, IVDU, immunocompromised",next:"tet-special-populations"}],calculatorLinks:[{id:"tet-prophylaxis",label:"Prophylaxis Decision"}],summary:"Two scenarios: wound prophylaxis (Tdap/TIG decision) vs active tetanus (ICU); toxin binding is IRREVERSIBLE"},{id:"tet-wound-type",type:"question",module:2,title:"Wound Classification",body:`**Tetanus-Prone Wounds:**
• Puncture wounds
• Contaminated with dirt, feces, soil, saliva
• Crush injuries, avulsions
• Burns (any degree)
• Frostbite
• Wounds >6 hours old
• Devitalized tissue
• Missile injuries (gunshot, shrapnel)
• Compound fractures
• IVDU injection sites

**Clean, Minor Wounds:**
• Clean lacerations <6 hours old
• Superficial abrasions
• No devitalized tissue
• No contamination

Classify the wound:`,options:[{label:"Clean, minor wound",description:"Superficial, <6 hours, uncontaminated",next:"tet-clean-wound"},{label:"Tetanus-prone wound",description:"Puncture, dirty, >6h, burns, crush, contaminated",next:"tet-prone-wound"},{label:"Animal/human bite",description:"Special consideration",next:"tet-bite-wound"}],calculatorLinks:[{id:"tet-prophylaxis",label:"Prophylaxis Decision"}],summary:"Classify wound: clean/minor vs tetanus-prone (puncture, dirty, >6h, burns, crush, contaminated)"},{id:"tet-clean-wound",type:"question",module:2,title:"Clean Wound — Vaccination History",body:`**For Clean, Minor Wounds:**

TIG is NOT indicated regardless of vaccination status.

Vaccine (Td or Tdap) is indicated based on:
• Number of prior doses
• Time since last booster

**Tdap vs Td:**
• **Tdap** (with pertussis) preferred if never received Tdap as adult
• **Td** acceptable if prior Tdap received

What is the vaccination history?`,options:[{label:"Unknown or <3 doses",description:"Incomplete primary series",next:"tet-clean-incomplete"},{label:"≥3 doses, last >10 years ago",description:"Needs booster",next:"tet-clean-booster"},{label:"≥3 doses, last ≤10 years",description:"No vaccine needed",next:"tet-clean-protected"}],summary:"Clean wounds: TIG never needed; vaccine based on prior doses and time since booster (10-year interval)"},{id:"tet-clean-incomplete",type:"info",module:2,title:"Clean Wound — Incomplete Vaccination",body:`**Clean wound + <3 prior doses or unknown:**

✅ **Give Tdap (or Td) today**
❌ **TIG NOT needed**

**Important:**
• Patient needs to complete primary series (3-dose total)
• Refer to PCP for remaining doses:
  - Dose 2: 4-8 weeks after dose 1
  - Dose 3: 6-12 months after dose 2

**Tdap Preference:**
• If never received Tdap as adult, give Tdap
• Can use Td if Tdap unavailable

**Documentation:**
• Provide immunization record to patient
• Document in chart that series incomplete
• Arrange PCP follow-up for series completion [1][2]`,citation:[1,2],treatment:{firstLine:{drug:"Tdap",dose:"0.5 mL",route:"IM",frequency:"Once",duration:"Single dose",notes:"Deltoid preferred. Can give same visit as other vaccines.",confidence:"standard"},monitoring:"Observe 15 min for anaphylaxis. Common: injection site soreness, mild fever."},next:"tet-discharge",summary:"Clean wound + <3 doses: give Tdap today, no TIG needed; refer PCP for series completion"},{id:"tet-clean-booster",type:"info",module:2,title:"Clean Wound — Booster Needed",body:`**Clean wound + ≥3 doses + last booster >10 years ago:**

✅ **Give Tdap (or Td) booster**
❌ **TIG NOT needed**

**Rationale:**
• Protective antibodies decline over time
• Booster restores immunity rapidly
• 10-year interval standard for clean wounds

**Tdap vs Td:**
• Tdap preferred if never received as adult (pertussis protection)
• Td acceptable if prior Tdap received [1][2]`,citation:[1,2],treatment:{firstLine:{drug:"Tdap",dose:"0.5 mL",route:"IM",frequency:"Once",duration:"Single dose",notes:"Deltoid preferred. Tdap preferred over Td for pertussis coverage.",confidence:"standard"},monitoring:"Observe 15 min. Mild local reaction common."},next:"tet-discharge",summary:"Clean wound + ≥3 doses + >10 years: give Tdap booster, no TIG"},{id:"tet-clean-protected",type:"info",module:2,title:"Clean Wound — Protected",body:`**Clean wound + ≥3 doses + last booster ≤10 years:**

❌ **No Tdap/Td needed**
❌ **No TIG needed**

Patient is adequately protected.

**Standard wound care only:**
• Clean and irrigate wound
• Debride devitalized tissue if present
• Primary closure if appropriate
• Standard discharge instructions [1][2]`,citation:[1,2],next:"tet-discharge",summary:"Clean wound + ≥3 doses + ≤10 years: adequately protected, standard wound care only",skippable:!0},{id:"tet-prone-wound",type:"question",module:2,title:"Tetanus-Prone Wound — Vaccination History",body:`**For Tetanus-Prone Wounds:**

Both vaccine AND TIG may be indicated.

**Key Decision Points:**
1. Is primary series complete (≥3 doses)?
2. When was last booster?

**TIG Indications (tetanus-prone wounds):**
• <3 doses or unknown vaccination history
• HIV infection or severe immunodeficiency with a contaminated wound (including minor wounds): give TIG regardless of vaccination history

What is the vaccination history?`,options:[{label:"Unknown or <3 doses",description:"TIG + vaccine needed",next:"tet-prone-incomplete"},{label:"≥3 doses, last ≥5 years ago",description:"Vaccine needed, no TIG",next:"tet-prone-booster"},{label:"≥3 doses, last ≤5 years",description:"Protected, consider wound care",next:"tet-prone-protected"}],calculatorLinks:[{id:"tet-prophylaxis",label:"Prophylaxis Decision"}],summary:"Tetanus-prone: 5-year booster interval (vs 10 for clean); TIG if <3 doses or unknown vaccination"},{id:"tet-prone-incomplete",type:"info",module:2,title:"Tetanus-Prone — TIG + Vaccine Required",body:`**Tetanus-prone wound + <3 doses or unknown:**

✅ **Give BOTH:**

**1. Tetanus Immune Globulin (TIG)**
• **TIG** **250 units IM**
• Provides immediate passive immunity
• Lasts ~4 weeks

**2. Tdap (or Td)**
• **0.5 mL IM**
• Starts active immunity

⚠️ **CRITICAL: Different Injection Sites**
• TIG and Tdap must be given at DIFFERENT anatomic sites
• Use opposite deltoids, or deltoid + anterolateral thigh
• NEVER mix in same syringe

**Why Both?**
• TIG provides immediate protection (passive)
• Vaccine provides long-term protection (active)

**Complete the Series:**
• Patient needs remaining doses for full immunity
• Refer to PCP for doses 2 and 3 [1][2][3]`,citation:[1,2,3],treatment:{firstLine:{drug:"Tetanus Immune Globulin (TIG)",dose:"250 units",route:"IM",frequency:"Once",duration:"Single dose",notes:"MUST be different site than Tdap. Can infiltrate part of dose around wound.",confidence:"standard"},secondLine:{drug:"Tdap",dose:"0.5 mL",route:"IM",frequency:"Once",duration:"Single dose",notes:"Different injection site than TIG. Opposite arm preferred.",confidence:"standard"},monitoring:"Observe 15 min for anaphylaxis after each injection."},next:"tet-tig-admin",summary:"Tetanus-prone + <3 doses: give BOTH TIG 250 units IM AND Tdap — DIFFERENT injection sites, NEVER mix",safetyLevel:"critical"},{id:"tet-tig-admin",type:"info",module:2,title:"TIG Administration Details",body:`**Tetanus Immune Globulin (TIG) — Prophylaxis:**

**Dose:** 250 units IM (standard prophylaxis dose)

**Administration:**
• Deltoid or anterolateral thigh
• **DIFFERENT site than Td/Tdap**
• Some experts: infiltrate portion around wound edges

**For Large/Contaminated Wounds:**
• Some authorities recommend 500 units
• Can infiltrate up to half the dose locally

**Do NOT Give TIG If:**
• History of severe allergic reaction to human Ig products
• IgA deficiency with anti-IgA antibodies (rare)

**Availability:**
• US product: HyperTET (tetanus immune globulin [human])
• May need to check pharmacy stock — not always readily available
• If unavailable: IVIG can be substituted (check with pharmacy)

**Duration of Protection:**
• Passive immunity lasts ~4 weeks
• Active immunization still required [1][3]`,citation:[1,3],next:"tet-wound-care",summary:"TIG 250 units IM at different site than Tdap — passive immunity lasts ~4 weeks; check pharmacy stock"},{id:"tet-prone-booster",type:"info",module:2,title:"Tetanus-Prone — Booster Needed",body:`**Tetanus-prone wound + ≥3 doses + last >5 years:**

✅ **Give Tdap (or Td) booster**
❌ **TIG NOT needed**

**Note the 5-year interval:**
• Tetanus-PRONE wounds: booster if >5 years
• CLEAN wounds: booster if >10 years
• More aggressive threshold for dirty wounds

**Rationale:**
• Antibody levels may be suboptimal after 5 years
• Higher-risk wound warrants earlier booster [1][2]`,citation:[1,2],treatment:{firstLine:{drug:"Tdap",dose:"0.5 mL",route:"IM",frequency:"Once",duration:"Single dose",notes:"Deltoid preferred. Tdap preferred over Td.",confidence:"standard"},monitoring:"Observe 15 min. Local soreness common."},next:"tet-wound-care",summary:"Tetanus-prone + ≥3 doses + >5 years: Tdap booster only, no TIG needed"},{id:"tet-prone-protected",type:"info",module:2,title:"Tetanus-Prone — Protected",body:`**Tetanus-prone wound + ≥3 doses + last <5 years:**

❌ **No Tdap/Td needed**
❌ **No TIG needed**

Patient has adequate immunity from recent vaccination.

**Focus on Wound Care:**
• Thorough irrigation
• Debridement of devitalized tissue (critical for tetanus prevention)
• Consider delayed primary closure for contaminated wounds
• Antibiotic prophylaxis per wound type

**Tetanus Spores:**
• Killed by debridement and oxygen exposure
• Anaerobic environment allows germination
• Clean wound bed prevents tetanus even without prophylaxis [1][2]`,citation:[1,2],next:"tet-wound-care",summary:"Tetanus-prone + ≥3 doses + ≤5 years: adequately protected, focus on wound care",skippable:!0},{id:"tet-bite-wound",type:"info",module:2,title:"Bite Wounds — Tetanus Consideration",body:`**Animal and Human Bites:**

Bite wounds are considered **tetanus-prone** due to:
• Contamination with oral flora
• Puncture component
• Crush injury
• Devitalized tissue

**Apply Standard Tetanus-Prone Guidelines:**
• <3 doses or unknown: TIG + Tdap
• ≥3 doses, ≥5 years: Tdap booster
• ≥3 doses, <5 years: No tetanus prophylaxis needed

**Remember Other Bite Considerations:**
• Rabies prophylaxis (animal bites)
• Antibiotic prophylaxis (most bites)
• Wound management (usually no primary closure)
• Refer to specific bite consult for full management

**C. tetani** can be present in animal mouths, especially herbivores [1][4]`,citation:[1,4],next:"tet-prone-wound",summary:"Bite wounds are tetanus-prone — apply standard tetanus-prone guidelines; also consider rabies and antibiotics",skippable:!0},{id:"tet-wound-care",type:"info",module:2,title:"Wound Care for Tetanus Prevention",body:`**Wound Care is Critical:**

Proper wound care is as important as prophylaxis.

**Debridement:**
• Remove ALL devitalized tissue
• Spores survive in necrotic tissue
• Aerobic wound bed prevents spore germination

**Irrigation:**
• Copious irrigation with saline or water
• High pressure for contaminated wounds
• Reduces bacterial/spore load

**Closure:**
• Clean wounds: primary closure OK
• Contaminated wounds: consider delayed closure
• Puncture wounds: leave open

**Antibiotics:**
• NOT routinely required for tetanus prevention
• Consider based on wound type, not tetanus risk
• Antibiotics do NOT replace TIG

**Foreign Bodies:**
• Remove if possible
• Retained FB increases tetanus risk
• Consider imaging if concerned [4][5]`,citation:[4,5],next:"tet-discharge",summary:"Debride ALL devitalized tissue — aerobic wound bed prevents spore germination; antibiotics do NOT replace TIG"},{id:"tet-clinical-assessment",type:"question",module:3,title:"Suspected Active Tetanus — Assessment",body:`**Clinical Tetanus is a CLINICAL DIAGNOSIS**

No confirmatory lab test. Culture rarely positive.

**Classic Presentation:**
• **Trismus** (lockjaw) — often first symptom
• **Risus sardonicus** — sardonic smile from facial muscle spasm
• **Opisthotonus** — arched back from paraspinal spasm
• **Dysphagia** — difficulty swallowing
• **Muscle rigidity** — diffuse, especially abdomen
• **Reflex spasms** — triggered by stimuli

**Incubation Period:**
• Typically 3-21 days (range: 1 day to months)
• Shorter incubation → worse prognosis

**Types of Tetanus:**

Select the presentation:`,options:[{label:"Generalized tetanus",description:"Diffuse rigidity, trismus, spasms — most common",next:"tet-generalized",urgency:"critical"},{label:"Localized tetanus",description:"Rigidity confined to wound region",next:"tet-localized"},{label:"Cephalic tetanus",description:"Head/neck wounds, cranial nerve involvement",next:"tet-cephalic",urgency:"critical"},{label:"Neonatal tetanus",description:"Umbilical stump infection in newborn",next:"tet-neonatal",urgency:"critical"}],calculatorLinks:[{id:"tet-spatula",label:"Spatula Test"},{id:"tet-severity",label:"Severity Score"}],summary:"Clinical diagnosis — trismus, risus sardonicus, opisthotonus; shorter incubation = worse prognosis"},{id:"tet-generalized",type:"info",module:3,title:"Generalized Tetanus",body:`**Generalized Tetanus** (80% of cases)

**Progression:**
1. **Trismus** (lockjaw) — earliest sign
2. **Neck stiffness** and dysphagia
3. **Risus sardonicus** — facial muscle spasm
4. **Opisthotonus** — severe back arching
5. **Board-like abdomen** — can mimic acute abdomen
6. **Reflex spasms** — triggered by any stimuli (noise, light, touch)
7. **Autonomic instability** (later) — BP swings, tachycardia, arrhythmias

**Spatula Test:**
• Touch posterior pharynx with spatula
• Positive: Reflex JAW SPASM (bites spatula)
• Negative: Normal gag reflex
• Sensitivity 94%, Specificity 100%

**Differential Diagnosis:**
• Dystonic drug reaction (acute, responds to anticholinergics)
• Strychnine poisoning (no trismus, retained consciousness)
• Hypocalcemic tetany (Chvostek/Trousseau signs)
• Meningitis (fever, headache, neck stiffness different quality)
• Rabies (hydrophobia, encephalopathy)
• Stiff person syndrome (chronic) [6][7]`,citation:[6,7],calculatorLinks:[{id:"tet-spatula",label:"Spatula Test"},{id:"tet-severity",label:"Severity Score"}],next:"tet-active-treatment",summary:"Generalized tetanus: spatula test 94%/100% sensitivity/specificity; progresses from trismus to opisthotonus to autonomic instability"},{id:"tet-localized",type:"info",module:3,title:"Localized Tetanus",body:`**Localized Tetanus:**

Muscle rigidity confined to the region of the wound.

**Features:**
• Continuous muscle contraction near wound
• May have local spasms
• No trismus or generalized symptoms
• Often seen in partially immune patients

**Prognosis:**
• Generally milder than generalized
• Mortality ~1% (vs 10-20% generalized)
• **Can progress to generalized tetanus** — requires close monitoring

**Management:**
• Same principles as generalized (TIG, antibiotics, wound care)
• May not require ICU initially
• Observe for progression
• Lower threshold for ICU if any proximal spread

⚠️ **Don't be fooled:**
Localized tetanus can rapidly become generalized — treat seriously [6]`,citation:[6],next:"tet-active-treatment",summary:"Localized: rigidity near wound, 1% mortality — can rapidly progress to generalized, treat seriously"},{id:"tet-cephalic",type:"info",module:3,title:"Cephalic Tetanus",body:`**Cephalic Tetanus:**

Rare form following head/face wounds or otitis media.

**Features:**
• Cranial nerve palsies (especially VII)
• Trismus common
• Dysphagia
• Facial weakness or spasm
• Often follows otitis media or facial wounds

**Incubation:**
• Often shorter (1-2 days)
• Shorter incubation = worse prognosis

**Danger:**
• **High mortality** (15-30%)
• **Frequently progresses to generalized tetanus**
• Airway at risk from pharyngeal muscle involvement

**Management:**
• ICU admission required
• Early airway control
• Same treatment as generalized tetanus
• May require ENT if otogenic source [6][7]`,citation:[6,7],next:"tet-airway",summary:"Cephalic tetanus: CN palsies, 15-30% mortality, frequently progresses to generalized — ICU required",safetyLevel:"critical"},{id:"tet-active-treatment",type:"info",module:4,title:"Active Tetanus — Treatment Overview",body:`**Treatment Priorities (in order):**

**1. AIRWAY** — Early intubation for generalized tetanus

**2. NEUTRALIZE UNBOUND TOXIN — TIG**
• **TIG** **500 units IM** (single dose)
• Does NOT reverse bound toxin
• Give ASAP — toxin binding is irreversible

**3. ELIMINATE SOURCE — Antibiotics + Wound**
• Metronidazole preferred
• Aggressive wound debridement

**4. CONTROL SPASMS — Benzodiazepines**
• Diazepam or midazolam
• May need MASSIVE doses

**5. MANAGE AUTONOMIC INSTABILITY**
• Magnesium sulfate infusion
• Avoid beta-blockers

**6. SUPPORTIVE CARE**
• ICU admission
• Nutrition, DVT prophylaxis, positioning

**ICU is MANDATORY for generalized tetanus** [6][7][8]`,citation:[6,7,8],calculatorLinks:[{id:"tet-management",label:"Management Checklist"}],next:"tet-airway",summary:"Priority: airway → TIG 3000-6000 units → metronidazole → BZDs for spasms → MgSO4 for autonomic instability",safetyLevel:"critical"},{id:"tet-airway",type:"info",module:4,title:"Airway Management in Tetanus",body:`**Intubation in Tetanus:**

⚠️ **Intubate EARLY** — do not wait for respiratory failure

**Indications for Immediate Intubation:**
• Generalized tetanus with severe spasms
• Laryngospasm or stridor
• Inability to handle secretions
• Respiratory muscle involvement
• Cephalic tetanus

**Challenges:**
• Trismus limits mouth opening
• Spasms during intubation
• Laryngospasm can be sudden and fatal

**Approach:**
• RSI with neuromuscular blocker
• Succinylcholine OK (no K+ release like in burns)
• Consider awake fiberoptic if severe trismus
• Have surgical airway backup ready
• Cricothyrotomy may be needed

**Tracheostomy:**
• Consider early if prolonged ventilation expected
• Generalized tetanus = weeks of ventilation
• Trach decreases sedation needs [6][8]`,citation:[6,8],next:"tet-tig-therapeutic",summary:"Intubate EARLY — laryngospasm can be sudden and fatal; trismus limits access, have surgical airway backup",safetyLevel:"critical"},{id:"tet-tig-therapeutic",type:"info",module:4,title:"TIG — Therapeutic Dosing",body:`**Tetanus Immune Globulin — Active Disease:**

**Dose:** **TIG** **500 units IM** (single dose)
• Much higher than prophylaxis (250 units)
• Some give 500 units intrathecally (controversial, not FDA approved)

**Timing:**
• Give immediately — don't delay for wound care
• Only neutralizes UNBOUND toxin
• Toxin already bound to neurons is irreversible

**Administration:**
• Large IM dose — may need to divide into multiple sites
• Intrathecal use is not recommended: US TIG products are not licensed or formulated for intrathecal use, and a 2022 randomized trial found no overall benefit when added to IM antitoxin

**Duration:**
• Half-life ~3-4 weeks
• Single dose sufficient

**If TIG Unavailable:**
• IVIG can be substituted
• Dose: 200-400 mg/kg
• Contains tetanus antibodies from pooled donors [6][7]`,citation:[6,7],treatment:{firstLine:{drug:"Tetanus Immune Globulin (TIG)",dose:"3000-6000 units",route:"IM",frequency:"Once",duration:"Single dose",notes:"Therapeutic dose for active tetanus. Divide into multiple IM sites. Give immediately.",confidence:"standard"},monitoring:"Monitor for allergic reaction. No dose adjustment needed for renal/hepatic dysfunction."},next:"tet-antibiotics",summary:"Therapeutic TIG 3000-6000 units IM (NOT 250 unit prophylaxis dose) — only neutralizes UNBOUND toxin, give ASAP",safetyLevel:"critical"},{id:"tet-antibiotics",type:"info",module:4,title:"Antibiotics in Active Tetanus",body:`**Antibiotic Choice:**

✅ **Metronidazole (PREFERRED)**
• [Metronidazole](#/drug/metronidazole/tetanus) **500 mg IV q6-8h × 7-10 days**
• Excellent anaerobic coverage
• Achieves high tissue levels

⚠️ **Penicillin (AVOID if possible)**
• Historically used but NOT preferred
• Penicillin is a GABA antagonist → may worsen spasms
• Use only if metronidazole unavailable

**Why Antibiotics?**
• Kills vegetative C. tetani at wound site
• Stops further toxin production
• Does NOT neutralize existing toxin

**Wound Debridement:**
• Aggressive debridement essential
• Wait until after TIG given (avoid toxin release)
• Remove all necrotic tissue
• Foreign body removal if present [6][7][8]`,citation:[6,7,8],treatment:{firstLine:{drug:"Metronidazole",dose:"500 mg",route:"IV",frequency:"Every 6-8 hours",duration:"7-10 days",notes:"Preferred over penicillin. Penicillin is GABA antagonist and may worsen spasms.",confidence:"standard"},monitoring:"Standard IV antibiotic monitoring. Watch for peripheral neuropathy with prolonged use."},next:"tet-spasm-control",summary:"Metronidazole preferred — penicillin is a GABA antagonist and may worsen spasms; aggressive wound debridement",safetyLevel:"warning"},{id:"tet-spasm-control",type:"info",module:4,title:"Spasm Control — Benzodiazepines",body:`**Benzodiazepines are First-Line:**

**Mechanism:** Enhance GABA (counteracts toxin effect)

**Diazepam:**
• **10-40 mg IV q1-8h PRN** (can titrate higher)
• Severe cases: **continuous infusion 5-15 mg/hr**
• May need 100s of mg per day in severe cases

**Midazolam:**
• **5-15 mg/hr infusion**
• Shorter acting, easier to titrate
• Preferred for infusion

**Lorazepam:**
• **2-10 mg IV q2-6h** or infusion
• Alternative if propylene glycol toxicity concern (diazepam)

⚠️ **Expect MASSIVE doses:**
• Patients may require 500+ mg diazepam equivalents/day
• Tolerance develops rapidly
• Do not be afraid to escalate

**If Benzodiazepines Inadequate:**
• Add propofol infusion
• Consider dantrolene (direct muscle relaxant)
• NMB + continuous sedation as last resort [6][7]`,citation:[6,7],treatment:{firstLine:{drug:"Diazepam",dose:"10-40 mg IV; infusion 5-15 mg/hr",route:"IV",frequency:"PRN or continuous",duration:"Duration of active tetanus (weeks)",notes:"May need 100s of mg/day. Titrate to spasm control. Watch propylene glycol toxicity.",confidence:"standard"},monitoring:"Respiratory status. Sedation level. Propylene glycol gap if prolonged diazepam."},next:"tet-autonomic",summary:"BZDs first-line for spasms — may need MASSIVE doses (100s of mg diazepam/day); tolerance develops rapidly",safetyLevel:"warning"},{id:"tet-autonomic",type:"info",module:4,title:"Autonomic Instability",body:`**Autonomic Dysfunction:**

Major cause of death in ICU-managed tetanus.

**Manifestations:**
• Labile blood pressure (hypertensive crises → hypotension)
• Tachycardia, bradycardia, arrhythmias
• Diaphoresis
• Hyperpyrexia
• Cardiac arrest

**Management:**

✅ **Magnesium Sulfate (FIRST-LINE)**
• Loading: **5g IV over 20 min**
• Infusion: **1-3 g/hr** (titrate to effect)
• Target Mg level: 3.5-5.5 mEq/L
• Also helps with spasm control

⚠️ **AVOID Beta-Blockers:**
• Can cause severe hypotension or asystole
• Unopposed alpha stimulation problematic
• Case reports of sudden death with propranolol

**Other Options:**
• Morphine (sympatholytic effect)
• Clonidine
• Labetalol (if beta-blocker needed, combined alpha/beta better than pure beta)
• Epidural anesthesia [6][7][8]`,citation:[6,7,8],treatment:{firstLine:{drug:"Magnesium Sulfate",dose:"5g IV load, then 1-3 g/hr infusion",route:"IV",frequency:"Continuous",duration:"Duration of autonomic instability",notes:"Target Mg 3.5-5.5 mEq/L. Helps both spasms and autonomic dysfunction.",confidence:"standard"},monitoring:"Magnesium levels q6h. Deep tendon reflexes. Respiratory depression at high levels."},next:"tet-icu-supportive",summary:"MgSO4 first-line for autonomic instability — AVOID beta-blockers (can cause asystole); target Mg 3.5-5.5",safetyLevel:"critical"},{id:"tet-icu-supportive",type:"info",module:4,title:"ICU Supportive Care",body:`**Supportive Care in Tetanus:**

**Environment:**
• Dark, quiet room
• Minimize stimulation (triggers spasms)
• Limit procedures, cluster care

**Nutrition:**
• Early enteral nutrition
• High caloric needs (hypermetabolic state)
• May need NG/PEG if prolonged

**DVT Prophylaxis:**
• LMWH or heparin
• SCDs
• High risk due to immobility

**Pressure Ulcer Prevention:**
• Frequent repositioning
• Specialized mattress

**Duration:**
• Generalized tetanus: 3-6 weeks ICU course
• Recovery requires new synapse formation
• Prolonged rehabilitation often needed

**Vaccination After Recovery:**
• Natural infection does NOT confer immunity
• Patient must complete full vaccination series
• Start Tdap before discharge or at first follow-up [6][7]`,citation:[6,7],next:"tet-post-recovery",summary:"Dark quiet room, minimize stimulation; early enteral nutrition; 3-6 week ICU course for generalized tetanus"},{id:"tet-post-recovery",type:"info",module:4,title:"Post-Recovery Vaccination",body:`**Critical Point:**

⚠️ **Tetanus infection does NOT confer immunity**

The toxin dose causing disease is too small to trigger immune response.

**After Recovery from Tetanus:**
• Complete full 3-dose primary series
• Start Td/Tdap before discharge or at first follow-up
• Follow standard schedule:
  - Dose 1: Now
  - Dose 2: 4-8 weeks later
  - Dose 3: 6-12 months after dose 2

**Document and Communicate:**
• Clear documentation in discharge summary
• Follow-up appointment for series completion
• Patient education about need for full series

**Recovered patients can get tetanus again** if not vaccinated [1][6]`,citation:[1,6],next:"tet-disposition",summary:"Tetanus infection does NOT confer immunity — must complete full 3-dose vaccination series after recovery",safetyLevel:"warning"},{id:"tet-special-populations",type:"question",module:5,title:"Special Populations",body:"Select the special population:",options:[{label:"Pregnancy",description:"Tetanus prophylaxis in pregnant patient",next:"tet-pregnancy"},{label:"Neonate",description:"Neonatal tetanus from umbilical infection",next:"tet-neonatal",urgency:"critical"},{label:"IVDU",description:"Injection drug user",next:"tet-ivdu"},{label:"Immunocompromised",description:"HIV, transplant, chemotherapy",next:"tet-immunocompromised"}],summary:"Select special population for modified tetanus management — pregnancy, neonate, IVDU, immunocompromised"},{id:"tet-pregnancy",type:"info",module:5,title:"Tetanus in Pregnancy",body:`**Tdap in Pregnancy:**

**Routine Recommendation:**
• Tdap recommended for ALL pregnant women
• Optimal timing: **27-36 weeks gestation**
• Protects newborn via passive antibody transfer

**Wound Prophylaxis in Pregnancy:**
• Same guidelines as non-pregnant
• Tdap and TIG are both SAFE in pregnancy
• Do not withhold due to pregnancy

**Maternal Tetanus:**
• Rare in developed countries
• High mortality for mother and fetus
• Aggressive treatment same as non-pregnant

**Preventing Neonatal Tetanus:**
• Maternal vaccination → passive immunity to neonate
• Key global health intervention
• Two doses at least 4 weeks apart if no prior vaccination [1][2][9]`,citation:[1,2,9],treatment:{firstLine:{drug:"Tdap",dose:"0.5 mL",route:"IM",frequency:"Once per pregnancy",duration:"Single dose (27-36 weeks preferred)",notes:"Safe in pregnancy. Also protects newborn via passive antibody transfer.",confidence:"standard"},monitoring:"Standard post-vaccine monitoring. No special pregnancy considerations."},next:"tet-discharge",summary:"Tdap recommended 27-36 weeks all pregnancies — Tdap and TIG both safe in pregnancy; protects newborn passively"},{id:"tet-neonatal",type:"info",module:5,title:"Neonatal Tetanus",body:`**Neonatal Tetanus:**

Usually from contaminated umbilical stump.

**Risk Factors:**
• Unvaccinated mother
• Unclean delivery conditions
• Traditional umbilical stump treatments (ash, dung)
• Home births without sterile technique

**Presentation:**
• Onset typically day 3-14 of life
• Inability to suck (first sign)
• Rigidity, opisthotonus
• Spasms triggered by handling
• High-pitched cry

**Prognosis:**
• Mortality **60-80%** even with treatment
• Survivors often have neurological sequelae

**Treatment:**
• NICU admission mandatory
• TIG: 3000-6000 units IM (or 250 units intrathecal — controversial)
• Metronidazole IV
• Umbilical stump care
• Aggressive spasm control
• Mechanical ventilation often required

**Prevention:**
• Maternal vaccination is key [6][9]`,citation:[6,9],next:"tet-active-treatment",summary:"Neonatal tetanus: 60-80% mortality — onset day 3-14, inability to suck first sign; maternal vaccination is key prevention",safetyLevel:"critical"},{id:"tet-ivdu",type:"info",module:5,title:"Tetanus in IVDU",body:`**IV Drug Users — High Risk:**

**Why IVDU are High Risk:**
• Contaminated drug supply (especially "black tar" heroin)
• Non-sterile injection technique
• Skin popping creates tetanus-prone wounds
• Often undervaccinated
• Delayed presentation

**"Wound" May Be Any Injection Site:**
• Even apparently clean sites can be contaminated
• Subcutaneous abscesses common
• Lower threshold for TIG

**Management:**
• Lower threshold for TIG (even if "minor" injection site)
• Assume incomplete vaccination unless documented
• Consider TIG + Tdap for any IVDU with injection site infection
• Look for abscess — may need I&D

**Disposition:**
• Higher index of suspicion for active tetanus
• Education about wound care, vaccination
• Connect to harm reduction services [4][10]`,citation:[4,10],next:"tet-wound-type",summary:'IVDU: lower threshold for TIG — even "clean" injection sites contaminated; assume incomplete vaccination'},{id:"tet-immunocompromised",type:"info",module:5,title:"Immunocompromised Patients",body:`**Immunocompromised — Special Considerations:**

**May Not Respond to Vaccine:**
• HIV (especially low CD4)
• Transplant recipients
• Chemotherapy
• Chronic steroids
• Congenital immunodeficiency

**Recommendations:**
• **Lower threshold for TIG** with tetanus-prone wounds
• Some experts: TIG for ANY tetanus-prone wound regardless of vaccination history
• Tdap still recommended (may have partial response)

**TIG Indications (broader in immunocompromised):**
• Standard tetanus-prone wound guidelines PLUS:
• Consider TIG even with complete vaccination if:
  - Active chemotherapy
  - CD4 <200
  - High-dose steroids >2 weeks

**Vaccination:**
• Killed vaccine (Td/Tdap) is safe in immunocompromised
• Give when immune system is most competent if possible [1][3]`,citation:[1,3],next:"tet-wound-type",summary:"Lower threshold for TIG — may not respond to vaccine; consider TIG even with complete vaccination if active chemo/low CD4"},{id:"tet-discharge",type:"info",module:6,title:"Discharge — Wound Prophylaxis",body:`**Discharge After Tetanus Prophylaxis:**

**Before Discharge:**
✓ Wound properly cleaned and managed
✓ Tdap given if indicated
✓ TIG given if indicated (at different site)
✓ Patient understands need for series completion (if applicable)
✓ Follow-up arranged

**Discharge Instructions:**
• Wound care instructions
• Signs of wound infection
• Complete vaccination series with PCP (if <3 doses)
• Next booster in 10 years (if series complete)

**Documentation:**
• Vaccination given (lot number, site)
• TIG given if applicable
• Vaccination history assessment
• Follow-up plan for series completion

**Patient Handout:**
• Provide written immunization record
• Tetanus booster schedule [1][2]`,citation:[1,2],next:void 0,summary:"Verify wound care, vaccines/TIG given, series completion plan documented; provide immunization record"},{id:"tet-disposition",type:"info",module:6,title:"Disposition — Active Tetanus",body:`**Disposition for Active Tetanus:**

**Generalized Tetanus:**
• **ICU admission mandatory**
• Intubation often required
• Expected course: 3-6 weeks
• Multi-disciplinary care

**Localized Tetanus:**
• Floor admission with close monitoring
• May progress to generalized — ICU transfer PRN

**Cephalic Tetanus:**
• ICU admission
• High risk of progression

**Prognosis Factors:**
• Shorter incubation = worse outcome
• Older age = worse outcome
• Rapid progression = worse outcome
• Autonomic instability = worse outcome

**Long-term:**
• Prolonged rehabilitation often needed
• Complete vaccination series before or after discharge
• Tetanus can recur — immunity not conferred by disease [6][7]`,citation:[6,7],next:void 0,summary:"Generalized: ICU mandatory, 3-6 weeks; localized: floor with close monitoring for progression"}],c=["Entry","Prophylaxis","Recognition","Treatment","Special Populations","Disposition"],d=[{num:1,text:"CDC. Epidemiology and Prevention of Vaccine-Preventable Diseases (Pink Book). 14th ed. 2021."},{num:2,text:"ACIP. Prevention of Pertussis, Tetanus, and Diphtheria with Vaccines. MMWR 2018;67(RR-2)."},{num:3,text:"AAP Red Book. Tetanus. 2021."},{num:4,text:"EB Medicine. Evidence-Based Management of Tetanus. 2019."},{num:5,text:"Tintinalli JE, et al. Emergency Medicine: A Comprehensive Study Guide. 9th ed. 2020."},{num:6,text:"UpToDate. Tetanus. 2024."},{num:7,text:"Thwaites CL, et al. Maternal and neonatal tetanus. Lancet 2015;385:362-70."},{num:8,text:"Cook TM, et al. Tetanus: a review of the literature. Br J Anaesth 2001;87:477-87."},{num:9,text:"WHO. Maternal and Neonatal Tetanus Elimination. 2023."},{num:10,text:"Beeching NJ, et al. Tetanus in injecting drug users. BMJ 2005;330:208-9."}];export{b as TETANUS_NODES,c as TETANUS_MODULE_LABELS,a as TETANUS_CRITICAL_ACTIONS,d as TETANUS_CITATIONS};
