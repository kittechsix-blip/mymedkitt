import"./shared-5v15kf1h.js";var b=[{text:"STILL give naloxone - 95% of xylazine ODs involve fentanyl co-ingestion",nodeId:"xyl-naloxone"},{text:"Titrate naloxone to RR >12, NOT wakefulness - avoid precipitating withdrawal with aspiration risk",nodeId:"xyl-naloxone"},{text:"Classic OA2A response: respirations improve BUT patient stays sedated (unlike pure opioid OD)",nodeId:"xyl-naloxone-response"},{text:"Xylazine wounds: do NOT aggressively debride - islands of healthy tissue = healing potential",nodeId:"xyl-wound-stage1"},{text:"Philadelphia wound data: 56% MRSA, 37% Group A Strep - TMP-SMX first-line for outpatient",nodeId:"xyl-wound-antibiotics"},{text:"No antidote for xylazine - atipamezole (veterinary alpha-2 antagonist) NOT available for humans",nodeId:"xyl-monitoring"},{text:"Xylazine withdrawal: clonidine 0.1-0.3 mg PO q4-6h (hold if SBP <90 or HR <50)",nodeId:"xyl-withdrawal-tx"},{text:"Avoid atropine for bradycardia - risk of hypertensive crisis from unopposed vasoconstriction",nodeId:"xyl-bradycardia"},{text:"Co-occurs with fentanyl in >70% of street supply — naloxone partially effective for opioid component but does NOT reverse xylazine sedation (Philadelphia Consensus 2024)",nodeId:"xyl-start"}],a=[{id:"xyl-start",type:"question",module:1,title:"Xylazine Toxicity — Initial Assessment",body:`**Xylazine Quick Reference** — key facts at a glance.

**What is Xylazine ("Tranq")?**
• **Alpha-2 adrenergic agonist** (same class as clonidine, dexmedetomidine)
• FDA-approved for veterinary use ONLY — not approved for humans

**The epidemic (2025 update):**
• **MEDETOMIDINE now dominant** in some markets — detected in **72% of Philadelphia samples** (Oct-Dec 2024), while xylazine dropped from 98% to 31% [8]
• Medetomidine is **more potent and more alpha-2 selective** than xylazine — expect more severe sedation and bradycardia
• Same management principles apply (alpha-2 agonist toxidrome)

**Critical point:** These drugs are **NOT reversed by naloxone** — they are not opioids. However, **still give naloxone** because 95% of exposures involve fentanyl co-ingestion [1][2].

What is the patient's current presentation?`,citation:[1,2,8],calculatorLinks:[{id:"xyl-wound-staging",label:"Xylazine Wound Staging"},{id:"xylazine-toxicity",label:"Tranq vs Opioid Withdrawal",kind:"tree",node:"xyl-withdrawal-comparison"}],options:[{label:"Acute overdose presentation",description:"Respiratory depression, altered mental status, recent use",next:"xyl-oa2a"},{label:"Skin wounds present",description:"Necrotic ulcers, non-healing wounds, may or may not be at injection sites",next:"xyl-wound-assess"},{label:"Withdrawal symptoms",description:"Restless, anxious, tachycardic — recent cessation of use",next:"xyl-withdrawal"}],summary:"Alpha-2 agonist NOT reversed by naloxone — medetomidine now 72% of Philly supply (10x more potent than xylazine)",safetyLevel:"critical"},{id:"xyl-quick-ref",type:"info",module:1,title:"Xylazine Quick Reference",body:`**Mechanism:** Alpha-2 adrenergic agonist (central sympatholysis)

**Street names:** Tranq, Tranq dope, Sleep cut, Zombie drug

**NOT detected by:** Standard urine drug screen
**Detected by:** GC-MS, LC-MS (7-8 day turnaround), lateral flow test strips

**Half-life:** 23-50 minutes IV, longer with IM/SC

**Key clinical features:**
• Prolonged sedation DESPITE naloxone
• Bradycardia + hypotension
• Hypothermia
• Hyperglycemia
• Necrotic skin wounds (even remote from injection sites)

**No antidote:** Atipamezole (alpha-2 antagonist) works in animals but is NOT available for human use [1][2]`,citation:[1,2],next:"xyl-start",summary:"Half-life 23-50min; not detected on standard UDS; no antidote exists; prolonged sedation despite naloxone",skippable:!0},{id:"xyl-oa2a",type:"info",module:1,title:"OA2A Toxidrome",body:`**OA2A = Opioid + Alpha-2 Agonist** — the combined toxidrome of fentanyl + xylazine [1].

**Tranq vs Opioid Withdrawal**

| Finding | Pure Opioid | OA2A (Xylazine + Opioid) |
|---------|-------------|---------------------------|
| Miosis | ✓ | ✓ |
| Sedation | ✓ | ✓ (prolonged) |
| Respiratory depression | ✓ | ✓ |
| Naloxone response | Full arousal | Respirations improve, stays sedated |
| Bradycardia | Rare | **Common** |
| Hypotension | Variable | **Common** |
| Hypothermia | Rare | **Common** |
| Hyperglycemia | No | Yes |

**Clinical pearl:** If naloxone improves respirations but the patient doesn't wake up — suspect xylazine [1][2].`,citation:[1,2],next:"xyl-resp-assess",summary:"OA2A: naloxone improves respirations BUT patient stays sedated — bradycardia, hypotension, hypothermia common",skippable:!0},{id:"xyl-wound-assess",type:"question",module:2,title:"Xylazine-Associated Wounds (XAW)",body:`[Xylazine Wound Staging Tool](#/calculator/xyl-wound-staging)

**Unique features of "tranq wounds":**
• Necrotic, non-healing ulcers
• **NOT always at injection sites** — can appear anywhere on the body
• Users who **smoke or snort** can develop wounds (systemic effect)
• Mechanism: vasoconstriction + direct tissue cytotoxicity [3][4]

**Philadelphia wound culture data:**
• 56% MRSA positive
• 37% beta-hemolytic streptococci
• Many polymicrobial [4]

**Critical distinction:** Do NOT misdiagnose chronic XAW as necrotizing fasciitis — aggressive debridement can worsen outcomes [3].

Assess wound severity using the Philadelphia Consensus staging:`,images:[{src:"images/xylazine-toxicity/xylazine-wound.png",alt:"Necrotic xylazine-associated wound on medial leg",caption:"Xylazine-associated wound (XAW) — necrotic ulceration at injection site. CC BY 4.0."}],citation:[3,4],calculatorLinks:[{id:"xyl-wound-staging",label:"Xylazine Wound Staging"},{id:"xyl-wound-antibiotics",label:"Wound Antibiotic Guide"}],options:[{label:"No wounds present",description:"Continue to disposition",next:"xyl-dispo-assess"},{label:"Stage 1 — Superficial",description:"Partial/full thickness skin loss only, no exposed deep structures",next:"xyl-wound-stage1"},{label:"Stage 2 — Moderate",description:"Exposed muscle or tendon, function preserved",next:"xyl-wound-stage2",urgency:"urgent"},{label:"Stage 3A — Severe with function",description:"Exposed bone, possible osteomyelitis, function preserved",next:"xyl-wound-stage3a",urgency:"critical"},{label:"Stage 3B — Severe without function",description:"Exposed bone, osteomyelitis, NO meaningful function",next:"xyl-wound-stage3b",urgency:"critical"}],summary:"Wounds NOT always at injection sites — systemic vasoconstriction; 56% MRSA, 37% GAS; do NOT misdiagnose as nec fasc",safetyLevel:"warning"},{id:"xyl-wound-stage1",type:"info",module:2,title:"Stage 1 — Superficial XAW",body:`**Philadelphia Consensus Classification [3]:**
• Partial or full thickness skin loss
• No exposed tendon, muscle, or bone
• Preserved function

**Key principle:** **AVOID aggressive debridement**
• Islands of healthy tissue = healing potential
• Autolytic debridement preferred (wet-to-dry dressings, hydrogels)

**Local wound care:**
1. Cleanse with soap and water (or NS)
2. Sterile non-adherent gauze (Adaptic, Xeroform)
3. Daily dressing changes
4. Silver sulfadiazine if signs of infection [3][4]

**Antibiotics if infected:**
• Signs: erythema >1cm from wound edge, purulence, warmth, tenderness
• **Wound Antibiotic Selection**`,citation:[3,4],next:"xyl-wound-antibiotics",summary:"AVOID aggressive debridement — islands of healthy tissue = healing potential; autolytic debridement preferred",safetyLevel:"warning"},{id:"xyl-wound-stage2",type:"info",module:2,title:"Stage 2 — Moderate XAW",body:`**Philadelphia Consensus Classification [3]:**
• Full thickness skin loss
• **Exposed or compromised muscle/tendon**
• **Preserved function** — patient can move the affected limb

**Management:**
1. **Conservative initially** — avoid aggressive surgical debridement
2. Autolytic debridement (preferred)
3. Enzymatic debridement (collagenase) for heavy eschar
4. Consider **wound VAC** for granulation tissue promotion
5. Definitive surgery (STSG) only after **3+ months abstinence** [3]

**Antibiotics:**
• [TMP-SMX](#/drug/tmp-smx/xylazine-wound) for MRSA coverage
• Add beta-lactam for GAS coverage if cellulitis present
• Silver sulfadiazine topically — broad spectrum, active 72+ hours`,citation:[3,4],calculatorLinks:[{id:"xyl-wound-antibiotics",label:"Wound Antibiotic Guide"}],next:"xyl-wound-antibiotics",summary:"Exposed muscle/tendon with preserved function — conservative care, wound VAC; surgery only after 3+ months abstinence"},{id:"xyl-wound-stage3a",type:"info",module:2,title:"Stage 3A — Severe XAW with Function",body:`**Philadelphia Consensus Classification [3]:**
• Severe tissue necrosis
• **Exposed bone** — osteomyelitis likely
• **Function PRESERVED** — limb salvage possible

**Management:**
1. **Surgical consult** for serial debridement
2. Aggressive wound care with **biologic templates (BTM)** if abstinent
3. IV antibiotics until infection controlled
4. Consider **amputation ONLY if fails conservative management**

**Workup:**
• X-ray for osteomyelitis
• MRI if osteomyelitis suspected and X-ray negative
• Blood cultures
• Wound cultures (deep tissue > swab)

**Antibiotics:**
• [Vancomycin](#/drug/vancomycin/xylazine) + [Piperacillin-Tazobactam](#/drug/piperacillin-tazobactam/sepsis empiric)
• Duration: 6 weeks if osteomyelitis confirmed [3][4]`,citation:[3,4,9],treatment:{firstLine:{drug:"Vancomycin + Piperacillin-Tazobactam",dose:"Vanc 25-30 mg/kg load, then per levels; Pip-Tazo 4.5g q8h",route:"IV",frequency:"Per levels (vanc), q8h (pip-tazo)",duration:"6 weeks if osteomyelitis",notes:"Covers MRSA, GAS, gram-negatives, anaerobes"},monitoring:"Vancomycin AUC-guided monitoring (target AUC 400-600 mg·h/L; trough-only monitoring no longer recommended), renal function, serial wound exams"},next:"xyl-dispo-wound",summary:"Exposed bone with function preserved — surgical consult, IV vanc + pip-tazo, 6 weeks if osteomyelitis confirmed",safetyLevel:"critical"},{id:"xyl-wound-stage3b",type:"info",module:2,title:"Stage 3B — Severe XAW without Function",body:`**Philadelphia Consensus Classification [3]:**
• Severe tissue necrosis with exposed bone
• Osteomyelitis present
• **NO meaningful function preserved**

**Recommendation: Amputation** [3]
• Limb salvage unlikely to succeed
• Ongoing infection risk
• Quality of life considerations

**Patient-centered approach:**
• Discuss goals of care
• Some patients may prefer limb preservation despite poor function
• Document shared decision-making

**Pre-operative:**
• IV antibiotics
• Optimize nutrition
• Pain control
• Addiction medicine consultation for perioperative MOUD`,citation:[3,4,9],treatment:{firstLine:{drug:"Vancomycin + Piperacillin-Tazobactam",dose:"Vanc 25-30 mg/kg load; Pip-Tazo 4.5g q8h",route:"IV",frequency:"Per levels (vanc), q8h (pip-tazo)",duration:"Until definitive surgical management",notes:"Broad coverage pending operative cultures"},monitoring:"Surgical planning, pre-op optimization"},next:"xyl-dispo-wound",summary:"No meaningful function + exposed bone = amputation recommendation; discuss goals of care, document shared decision-making",safetyLevel:"critical"},{id:"xyl-wound-antibiotics",type:"info",module:2,title:"XAW Antibiotic Selection Guide",body:`**Culture data from Philadelphia XAW series [4]:**
• **56% MRSA**
• **37% Group A Streptococcus**
• Polymicrobial common

**Outpatient (Stage 1, mild Stage 2):**
| Regimen | Covers | Notes |
|---------|--------|-------|
| [TMP-SMX](#/drug/tmp-smx/xylazine) 1-2 DS BID | MRSA | First-line |
| TMP-SMX + Amoxicillin 500 TID | MRSA + GAS | If cellulitis |
| Doxycycline 100 BID | MRSA (some) | Alternative if sulfa allergy |

**Inpatient (Stage 2-3 with infection):**
| Regimen | Covers | Notes |
|---------|--------|-------|
| Vancomycin + Pip-Tazo | MRSA, GAS, GN, anaerobes | Severe infection |
| Vancomycin + Ceftriaxone | MRSA, GAS | If AKI |

**Topical:**
• **Silver sulfadiazine** — broad spectrum, active 72+ hours
• Mupirocin — decolonization

**Duration:** 7-10 days (uncomplicated), 6 weeks (osteomyelitis) [3][4][7]`,citation:[3,4,7],next:"xyl-dispo-wound",summary:"TMP-SMX first-line outpatient for MRSA; add amoxicillin for GAS cellulitis; vanc + pip-tazo for severe/inpatient"},{id:"xyl-resp-assess",type:"question",module:3,title:"Respiratory Assessment",body:`**First priority:** Assess airway and breathing.

**Xylazine + opioid = synergistic respiratory depression**
• Both cause CNS depression
• Xylazine alone rarely causes apnea
• Combined with fentanyl → profound respiratory failure [1]

What is the respiratory status?`,citation:[1,2],options:[{label:"Apnea / RR <8",description:"Immediate intervention required",next:"xyl-naloxone",urgency:"critical"},{label:"RR 8-12, sedated",description:"Depressed but not apneic",next:"xyl-naloxone",urgency:"urgent"},{label:"RR >12, adequate",description:"Breathing OK, assess circulation",next:"xyl-cv-assess"}],summary:"Xylazine + opioid = synergistic respiratory depression — assess airway/breathing first priority"},{id:"xyl-naloxone",type:"info",module:3,title:"Naloxone Administration",body:`**STILL GIVE NALOXONE** — 95% of xylazine ODs involve fentanyl [1][2]

**Naloxone Dosing Reference**

**Critical difference from pure opioid OD:**
> Titrate to **adequate respiratory rate**, NOT wakefulness

**EMCrit warning [1]:**
> "Avoid excessive naloxone dosing. High naloxone could provoke opioid withdrawal in a patient who remains sedated by alpha-2 agonists, leading to emesis with aspiration."

**Dosing:**
| Route | Dose | Repeat |
|-------|------|--------|
| IV | 0.4-2 mg | q2-3 min PRN |
| IM | 0.4-2 mg | q2-3 min PRN |
| IN | 4 mg (one spray in one nostril) | q2-3 min PRN, new device, alternate nostrils |

**Goal:** RR >12, SpO₂ >92% — NOT full arousal`,citation:[1,2],treatment:{firstLine:{drug:"Naloxone",dose:"0.4-2 mg",route:"IV, IM, or IN",frequency:"Every 2-3 minutes PRN",duration:"Until adequate respirations (RR >12)",notes:"Titrate to respiratory rate, NOT wakefulness. Avoid precipitating withdrawal."},monitoring:"SpO2, respiratory rate, level of consciousness, aspiration risk"},next:"xyl-naloxone-response",summary:"Titrate naloxone to RR >12, NOT wakefulness — excess naloxone risks withdrawal with aspiration in sedated patient",safetyLevel:"critical"},{id:"xyl-naloxone-response",type:"question",module:3,title:"Naloxone Response",body:`**Assessing response to naloxone:**

**Pure opioid OD:** Respirations improve AND patient wakes up
**OA2A toxidrome:** Respirations improve BUT patient stays sedated

**If no response to 10mg total naloxone:**
• Consider non-opioid cause
• Prescribed or household medicine: [Clonidine & Guanfacine Toxicity](#/tree/clonidine-toxicity)
• May need airway protection regardless [1]

How did the patient respond?`,citation:[1],options:[{label:"Full arousal",description:"Likely pure opioid OD — observe for re-sedation",next:"xyl-observation"},{label:"Respirations improved, still sedated",description:"Classic OA2A response — supportive care",next:"xyl-cv-assess"},{label:"No improvement",description:"Airway management needed",next:"xyl-airway",urgency:"critical"}],summary:"Full arousal = pure opioid; improved breathing but sedated = OA2A; no response to 10mg = non-opioid cause"},{id:"xyl-airway",type:"info",module:3,title:"Airway Management",body:`**Indications for intubation:**
• Persistent apnea despite naloxone
• GCS <8 with aspiration risk
• Copious secretions/emesis
• Refractory hypoxia [1]

**Airway approach:**
1. Position in **recovery position** if spontaneous respirations
2. **Bag-valve mask** — rescue breaths especially helpful
3. **Supplemental O₂** via NC or NRB
4. **Intubation** if above criteria met

**Post-intubation considerations:**
• Continue supportive care
• Monitor for bradycardia/hypotension
• Sedation may be difficult to titrate (already sedated)
• Plan for prolonged intubation if severe xylazine component`,citation:[1,2],next:"xyl-cv-assess",summary:"Recovery position if breathing; BVM for rescue breaths; intubate if persistent apnea, GCS <8, or refractory hypoxia"},{id:"xyl-cv-assess",type:"question",module:3,title:"Cardiovascular Assessment",body:`**Xylazine cardiovascular effects [1][2]:**

**Mechanism:**
1. **Initial:** Peripheral alpha-2B activation → vasoconstriction → transient hypertension
2. **Then:** Central alpha-2A activation → reduced NE release → bradycardia + hypotension

**Expected findings:**
• HR 40-60 bpm (bradycardia)
• SBP 80-100 (hypotension)
• Possible QTc prolongation

What cardiovascular findings are present?`,citation:[1,2],options:[{label:"Hypotension — SBP <90",description:"Needs fluid resuscitation",next:"xyl-hypotension",urgency:"critical"},{label:"Symptomatic bradycardia",description:"HR <50 with symptoms",next:"xyl-bradycardia",urgency:"urgent"},{label:"Hemodynamically stable",description:"SBP >90, HR >50, asymptomatic",next:"xyl-monitoring"}],summary:"Initial peripheral vasoconstriction then central sympatholysis — expect bradycardia + hypotension"},{id:"xyl-hypotension",type:"info",module:3,title:"Hypotension Management",body:`**First-line: Volume resuscitation [1]**
• Normal saline or Lactated Ringer's
• 500-1000 mL bolus
• Often sufficient for mild-moderate hypotension

**Refractory hypotension:**
• [Norepinephrine](#/drug/norepinephrine/xylazine) 0.1-0.3 mcg/kg/min
• Start low — underlying vasoconstriction may be present

**Caution:** Alpha-2 agonism causes vasoconstriction peripherally — pure alpha agonists may worsen tissue perfusion. NE preferred over phenylephrine [1].

**Monitoring:**
• ECG (QTc, arrhythmias)
• Glucose (hyperglycemia common)
• Temperature (hypothermia)
• Lactate (perfusion marker)`,citation:[1,2],treatment:{firstLine:{drug:"Normal saline or Lactated Ringer's",dose:"500-1000 mL bolus",route:"IV",frequency:"Repeat PRN",duration:"Until euvolemic/normotensive",notes:"Often sufficient. Monitor for fluid overload."},alternative:{drug:"Norepinephrine",dose:"0.1-0.3 mcg/kg/min",route:"IV infusion",frequency:"Continuous",duration:"Until hemodynamically stable",notes:"For refractory hypotension. Start low."},monitoring:"BP, HR, ECG, glucose, temperature, lactate"},next:"xyl-monitoring",summary:"NS/LR bolus first-line; NE for refractory hypotension; avoid pure alpha agonists — worsen tissue perfusion"},{id:"xyl-bradycardia",type:"info",module:3,title:"Bradycardia Management",body:`**EMCrit approach (preferred) [1]:**
• Bradycardia often does **NOT require treatment**
• **Avoid atropine** — difficult to titrate, risk of hypertensive crisis from unopposed vasoconstriction

**If symptomatic (hypotension, AMS, chest pain):**
| Option | Dose | Notes |
|--------|------|-------|
| Observation | — | Preferred if stable |
| [Dobutamine](#/drug/dobutamine/xylazine) | 2.5-10 mcg/kg/min | Inodilator, titratable |
| [Isoproterenol](#/drug/isoproterenol/xylazine) | 1-4 mcg/min | Beta agonist |
| [Atropine](#/drug/atropine/xylazine) | 0.5-1 mg IV | Last resort — use cautiously |

**Why avoid atropine?**
• Blocks muscarinic receptors → tachycardia
• Alpha-2 vasoconstriction still present → severe hypertension possible [1]`,citation:[1],treatment:{firstLine:{drug:"Observation",dose:"N/A",route:"N/A",frequency:"N/A",duration:"N/A",notes:"Bradycardia often does NOT require treatment if asymptomatic"},alternative:{drug:"Dobutamine",dose:"2.5-10 mcg/kg/min",route:"IV infusion",frequency:"Continuous",duration:"Until hemodynamically stable",notes:"Preferred over atropine if treatment needed. Titratable."},monitoring:"Continuous cardiac monitoring, BP"},next:"xyl-monitoring",summary:"Avoid atropine — risk of hypertensive crisis from unopposed vasoconstriction; dobutamine preferred if treatment needed",safetyLevel:"critical"},{id:"xyl-monitoring",type:"info",module:3,title:"Monitoring Parameters",body:`**Standard monitoring:**
• Continuous pulse oximetry
• Cardiac telemetry
• Temperature (hypothermia common)
• Glucose (hyperglycemia common)
• ECG at baseline (QTc)

**Labs:**
• BMP (glucose, renal function)
• VBG/ABG if concern for hypoperfusion
• Lactate
• Consider troponin if chest pain

**Duration:**
• At least 6 hours after the last naloxone dose
• Longer if xylazine confirmed/suspected
• Watch for delayed wound complications

**No antidote exists:** Atipamezole (veterinary alpha-2 antagonist) is NOT available for human use [1][2]`,citation:[1,2],next:"xyl-wound-assess",summary:"Monitor SpO2, telemetry, temperature, glucose; at least 6h after last naloxone; no antidote exists for xylazine"},{id:"xyl-dispo-wound",type:"question",module:4,title:"Wound Disposition",body:`**Wound-specific disposition criteria:**

**Discharge (Stage 1, non-infected Stage 2):**
• Outpatient antibiotics
• Wound care supplies
• Low-barrier wound clinic follow-up

**Admit (Stage 2 with infection, Stage 3):**
• IV antibiotics
• Surgical consultation
• Serial debridement
• Nutrition optimization

What is the wound disposition?`,citation:[3,4],options:[{label:"Discharge with wound care",description:"Stage 1 or mild Stage 2, non-infected",next:"xyl-discharge"},{label:"Admit for IV antibiotics",description:"Infected Stage 2 or Stage 3A",next:"xyl-admit-obs",urgency:"urgent"},{label:"Admit for surgical management",description:"Stage 3B or failed conservative care",next:"xyl-admit-icu",urgency:"critical"}],summary:"Discharge Stage 1 with outpatient abx; admit Stage 2 with infection or Stage 3 for IV abx and surgery"},{id:"xyl-withdrawal",type:"info",module:5,title:"Xylazine Withdrawal",body:`**Timeline:** Medetomidine withdrawal usually begins **6-24 hours** after last use and can worsen rapidly over 1-2 hours; onset of xylazine withdrawal is not well defined [1]

**Tranq vs Opioid Withdrawal Comparison**

**Xylazine/medetomidine withdrawal symptoms (NOT reversed by opioids):**
• Anxiety, irritability, restlessness, dysphoria
• Tachycardia, diaphoresis, hypertension
• **Medetomidine: vomiting is common and can make oral clonidine unusable.** Severe hypertension (median peak SBP 195 mmHg) and tachycardia (median peak HR 145); 91% needed ICU care and 24% intubation in the Philadelphia series [8]

**Key difference from opioid withdrawal:**
• Buprenorphine/methadone do NOT treat xylazine withdrawal
• Must address BOTH if patient uses tranq dope [1][5]`,citation:[1,5],next:"xyl-withdrawal-tx",summary:"Symptoms begin 4-6h after last use (faster than opioids); no GI symptoms; buprenorphine does NOT treat it"},{id:"xyl-withdrawal-comparison",type:"info",module:5,title:"Xylazine vs Opioid Withdrawal",body:`**Comparison Table:**

| Symptom | Opioid Withdrawal | Xylazine Withdrawal |
|---------|-------------------|---------------------|
| **Onset** | 8-24h (short-acting) | 8-24h |
| **Duration** | 5-7 days | 3-5 days |
| **Anxiety/Restlessness** | ✓ | ✓ |
| **Tachycardia** | ✓ | ✓ |
| **Hypertension** | ✓ | ✓ |
| **Diaphoresis** | ✓ | ✓ |
| **Nausea/Vomiting** | ✓ | ✗ |
| **Diarrhea** | ✓ | ✗ |
| **Piloerection** | ✓ | ✗ |
| **Yawning/Lacrimation** | ✓ | ✗ |
| **Mydriasis** | ✓ | Variable |
| **Treated by buprenorphine** | ✓ | ✗ |
| **Treated by clonidine** | ✓ (adjunct) | ✓ (first-line) |

**No FDA-approved treatment** for xylazine withdrawal [1][5]`,citation:[1,5],next:"xyl-withdrawal-tx",summary:"Key difference: opioid withdrawal has GI symptoms and mydriasis; xylazine does not; clonidine treats both",skippable:!0},{id:"xyl-withdrawal-tx",type:"info",module:5,title:"Xylazine Withdrawal Treatment",body:`**No FDA-approved medications** — alpha-2 agonists are first-line empirically [1][5]

**Treatment Protocol:**
| Medication | Dose | Notes |
|------------|------|-------|
| [Clonidine](#/drug/clonidine/xylazine) | 0.1-0.3 mg PO q4-6h | First-line. Hold if SBP <90, HR <50 |
| [Dexmedetomidine](#/drug/dexmedetomidine/xylazine) | 0.2-1.4 mcg/kg/hr IV | ICU only. Severe withdrawal |
| [Tizanidine](#/drug/tizanidine/spasticity) | 2-4 mg PO q6-8h | Alternative alpha-2 agonist |
| [Gabapentin](#/drug/gabapentin/neuropathic) | 300-600 mg PO TID | Adjunct for anxiety |

**Combined xylazine + opioid withdrawal:**
• Start buprenorphine for opioid component (using standard COWS protocol)
• Add clonidine for xylazine component
• Both can be initiated simultaneously [1]

**De-escalation:** Transition dex → clonidine when tolerating PO (24-48h)`,citation:[1,5],treatment:{firstLine:{drug:"Clonidine",dose:"0.1-0.3 mg PO q4-6h",route:"PO",frequency:"Q4-6 hours",duration:"Taper over 3-5 days",notes:"Hold if SBP <90 or HR <50. Max 1.2 mg/day."},alternative:{drug:"Dexmedetomidine",dose:"0.2-1.4 mcg/kg/hr IV",route:"IV infusion",frequency:"Continuous",duration:"Until PO tolerated, then transition to clonidine",notes:"ICU setting only. For severe withdrawal."},monitoring:"Vital signs q4h, symptom reassessment, sedation level"},next:"xyl-moud",summary:"Clonidine 0.1-0.3mg PO q4-6h first-line; hold if SBP <90 or HR <50; dex for severe ICU cases",safetyLevel:"warning"},{id:"xyl-moud",type:"info",module:5,title:"MOUD Considerations",body:`**MOUD = Medications for Opioid Use Disorder**

**Key point:** Xylazine does NOT block buprenorphine binding — MOUD still works for the opioid component [1][5]

**Buprenorphine initiation:**
• Standard COWS-based protocol
• Wait for COWS ≥8-12 before dosing
• Start 2-4 mg SL, titrate up

**Methadone:**
• Can be started in ED under federal exemption (72-hour rule)
• Refer to OTP for continuation

**Counseling points:**
• MOUD treats the opioid craving/withdrawal — NOT xylazine
• Patients may still feel xylazine withdrawal symptoms
• Clonidine bridges the gap
• Harm reduction: xylazine test strips available`,citation:[1,5,6],next:"xyl-dispo-assess",summary:"Xylazine does NOT block buprenorphine — MOUD still works for opioid component; start both simultaneously"},{id:"xyl-dispo-assess",type:"question",module:6,title:"Disposition Assessment",body:`**Discharge criteria:**
• Hemodynamically stable (HR >50, SBP >90)
• Adequate respirations (RR >12, SpO₂ >92%)
• Ambulatory
• Tolerating PO
• Wound care plan in place (if applicable)
• At least 6 hours after the last naloxone dose without re-sedation

**Admit criteria:**
• Persistent respiratory depression
• Hemodynamic instability requiring pressors
• Stage 2-3 wounds with infection
• Severe withdrawal requiring dex infusion
• Unable to protect airway [1]

What is the disposition?`,citation:[1,5],options:[{label:"Stable — discharge appropriate",next:"xyl-discharge"},{label:"Needs observation",description:"At least 6 hours after the last naloxone dose, stable wounds",next:"xyl-observation",urgency:"urgent"},{label:"Admit telemetry",description:"Wound infection, withdrawal management",next:"xyl-admit-obs",urgency:"urgent"},{label:"Admit ICU",description:"Intubated, pressors, severe withdrawal",next:"xyl-admit-icu",urgency:"critical"}],summary:"Discharge if stable 6h or more after last naloxone, HR >50, SBP >90, RR >12; admit if persistent depression or infected wounds"},{id:"xyl-observation",type:"info",module:6,title:"ED Observation",body:`**Observation period: at least 6 hours after the last naloxone dose**

**Rationale:**
• Fentanyl half-life can outlast naloxone
• Xylazine effects persist longer
• Watch for recurrent respiratory depression

**Monitoring during observation:**
• Pulse oximetry continuous
• Vitals q1h
• LOC checks
• Aspiration precautions (elevate HOB)

**Re-dose naloxone if:**
• RR <12
• SpO₂ <92%
• Increasing sedation`,citation:[1],next:"xyl-discharge",summary:"Observe at least 6h after last naloxone; continuous SpO2 and vitals q1h; re-dose naloxone if RR <12 or SpO2 <92%"},{id:"xyl-discharge",type:"result",module:6,title:"Discharge Planning",body:`**Discharge supplies — "Harm Reduction Kit":**
• Narcan nasal spray (2 doses)
• Fentanyl test strips
• Xylazine test strips (if available)
• Sterile injection supplies
• Wound dressings and ointments (if applicable)

**Resources:**
• **Never Use Alone:** 1-800-484-3731 (call before using)
• **SAMHSA National Helpline:** 1-800-662-4357
• Local syringe service programs
• Low-barrier wound care clinics

**Follow-up:**
• Wound clinic 3-5 days (if applicable)
• Addiction medicine/MOUD clinic
• PCP within 1 week

**Return precautions:** Worsening wounds, fever, chest pain, difficulty breathing, recurrent overdose`,recommendation:"Discharge with harm reduction supplies, wound care if needed, MOUD referral, and clear return precautions.",confidence:"recommended",citation:[1,2,6]},{id:"xyl-admit-obs",type:"result",module:6,title:"Admit — Observation/Telemetry",body:`**Admission indications:**
• Persistent sedation >6 hours
• Wound requiring IV antibiotics or serial debridement
• Withdrawal management with clonidine (close monitoring needed)
• Social concerns (no safe discharge environment)

**Monitoring:**
• Telemetry
• Vitals q2-4h
• Serial wound exams
• Symptom reassessment (COWS if opioid component, clinical assessment for xylazine)

**Consults:**
• Addiction medicine
• Wound care/surgery if applicable
• Social work

**Anticipate:** 24-72 hour stay depending on withdrawal severity and wound status`,recommendation:"Telemetry admission for observation, wound care, and/or withdrawal management.",confidence:"recommended",citation:[1,3]},{id:"xyl-admit-icu",type:"result",module:6,title:"ICU Admission",body:`**ICU criteria:**
• Intubated for airway protection
• Vasopressor requirement
• Dexmedetomidine infusion for severe withdrawal
• Stage 3 wounds with sepsis/bacteremia
• End-organ dysfunction

**Emerging concern — Medetomidine:**
• 100-200x more potent than xylazine
• Being detected in some drug supplies
• 91% (150/165) of suspected medetomidine withdrawal patients in the CDC Philadelphia series needed ICU care; 24% were intubated [8]
• Higher sedation, longer recovery, more severe withdrawal

**ICU management:**
• Ventilator management if intubated
• Hemodynamic optimization
• IV antibiotics for severe wounds
• Plan for prolonged stay
• Early tracheostomy discussion if appropriate`,recommendation:"ICU admission for ongoing hemodynamic support, airway management, or severe xylazine/medetomidine withdrawal.",confidence:"recommended",citation:[1,5]}],c=a.length,d=["Recognition","Wound Assessment","Acute Management","Wound Care","Withdrawal","Disposition"],e=[{num:1,text:"Farkas J. OA2A Syndrome (Opioid + Alpha-2 Agonist). Internet Book of Critical Care (IBCC). EMCrit. January 2025."},{num:2,text:"CDC Health Alert Network. Increasing Threats from Xylazine (Tranq) in the Illicit Drug Supply. CDC HAN-00490. November 2022."},{num:3,text:"Philadelphia Consensus on the Surgical Management of Xylazine-Associated Wounds. Ann Surg. 2024."},{num:4,text:"Friedman J, et al. Xylazine Spreads Across the US: A Growing Component of the Overdose Crisis. Drug Alcohol Depend. 2022;232:109315. PMID 35150970"},{num:5,text:"Silverstein SM, et al. Medetomidine-Associated Withdrawal Requiring ICU Admission. Am J Psychiatry. 2025;182(2):194-198."},{num:6,text:"SAMHSA. Overdose Prevention and Response Toolkit. Substance Abuse and Mental Health Services Administration. 2023."},{num:7,text:"Philadelphia Department of Public Health. Xylazine (Tranq) Wound Best Practices. PennCAMP. 2023."},{num:8,text:"Huo S, London K, Murphy L, et al. Notes from the Field: Suspected Medetomidine Withdrawal Syndrome Among Fentanyl-Exposed Patients — Philadelphia, Pennsylvania, September 2024–January 2025. MMWR Morb Mortal Wkly Rep. 2025;74(15):266-268. doi:10.15585/mmwr.mm7415a2"},{num:9,text:"Rybak MJ, et al. Therapeutic monitoring of vancomycin for serious methicillin-resistant Staphylococcus aureus infections: a revised consensus guideline of ASHP, IDSA, PIDS, and SIDP. Am J Health Syst Pharm. 2020;77(11):835-864."}];export{c as XYLAZINE_TOXICITY_NODE_COUNT,a as XYLAZINE_TOXICITY_NODES,d as XYLAZINE_TOXICITY_MODULE_LABELS,b as XYLAZINE_TOXICITY_CRITICAL_ACTIONS,e as XYLAZINE_TOXICITY_CITATIONS};
