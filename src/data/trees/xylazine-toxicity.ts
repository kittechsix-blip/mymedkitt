// MedKitt — Xylazine Toxicity ("Tranq Dope")
// Recognition of xylazine-adulterated opioid use, OA2A toxidrome management,
// wound assessment and staging, acute supportive care, withdrawal management, and disposition.
// 6 modules: Recognition → Wound Assessment → Acute Management → Wound Care → Withdrawal → Disposition
// 27 nodes total.

import type { DecisionNode } from '../../models/types.js';

interface Citation {
  num: number;
  text: string;
}

export const XYLAZINE_TOXICITY_CRITICAL_ACTIONS = [
  { text: 'STILL give naloxone - 95% of xylazine ODs involve fentanyl co-ingestion', nodeId: 'xyl-naloxone' },
  { text: 'Titrate naloxone to RR >12, NOT wakefulness - avoid precipitating withdrawal with aspiration risk', nodeId: 'xyl-naloxone' },
  { text: 'Classic OA2A response: respirations improve BUT patient stays sedated (unlike pure opioid OD)', nodeId: 'xyl-naloxone-response' },
  { text: 'Xylazine wounds: do NOT aggressively debride - islands of healthy tissue = healing potential', nodeId: 'xyl-wound-stage1' },
  { text: 'Philadelphia wound data: 56% MRSA, 37% Group A Strep - TMP-SMX first-line for outpatient', nodeId: 'xyl-wound-antibiotics' },
  { text: 'No antidote for xylazine - atipamezole (veterinary alpha-2 antagonist) NOT available for humans', nodeId: 'xyl-monitoring' },
  { text: 'Xylazine withdrawal: clonidine 0.1-0.3 mg PO q4-6h (hold if SBP <90 or HR <50)', nodeId: 'xyl-withdrawal-tx' },
  { text: 'Avoid atropine for bradycardia - risk of hypertensive crisis from unopposed vasoconstriction', nodeId: 'xyl-bradycardia' },
  { text: 'Co-occurs with fentanyl in >70% of street supply — naloxone partially effective for opioid component but does NOT reverse xylazine sedation (Philadelphia Consensus 2024)', nodeId: 'xyl-start' },
];

export const XYLAZINE_TOXICITY_NODES: DecisionNode[] = [
  // ═══════════════════════════════════════════════════════════════
  // MODULE 1: Recognition
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'xyl-start',
    type: 'question',
    module: 1,
    title: 'Xylazine Toxicity — Initial Assessment',
    body: '**Xylazine Quick Reference** — key facts at a glance.\n\n**What is Xylazine ("Tranq")?**\n• **Alpha-2 adrenergic agonist** (same class as clonidine, dexmedetomidine)\n• FDA-approved for veterinary use ONLY — not approved for humans\n\n**The epidemic (2025 update):**\n• **MEDETOMIDINE now dominant** in some markets — detected in **72% of Philadelphia samples** (Oct-Dec 2024), while xylazine dropped from 98% to 31% [8]\n• Medetomidine is **more potent and more alpha-2 selective** than xylazine — expect more severe sedation and bradycardia\n• Same management principles apply (alpha-2 agonist toxidrome)\n\n**Critical point:** These drugs are **NOT reversed by naloxone** — they are not opioids. However, **still give naloxone** because 95% of exposures involve fentanyl co-ingestion [1][2].\n\nWhat is the patient\'s current presentation?',
    citation: [1, 2, 8],
    calculatorLinks: [
      { id: 'xyl-wound-staging', label: 'Xylazine Wound Staging' },
      { id: 'xylazine-toxicity', label: 'Tranq vs Opioid Withdrawal', kind: 'tree', node: 'xyl-withdrawal-comparison' },
    ],
    options: [
      { label: 'Acute overdose presentation', description: 'Respiratory depression, altered mental status, recent use', next: 'xyl-oa2a' },
      { label: 'Skin wounds present', description: 'Necrotic ulcers, non-healing wounds, may or may not be at injection sites', next: 'xyl-wound-assess' },
      { label: 'Withdrawal symptoms', description: 'Restless, anxious, tachycardic — recent cessation of use', next: 'xyl-withdrawal' },
    ],

    summary: 'Alpha-2 agonist NOT reversed by naloxone — medetomidine now 72% of Philly supply (10x more potent than xylazine)',
    safetyLevel: 'critical',
  },
  {
    id: 'xyl-quick-ref',
    type: 'info',
    module: 1,
    title: 'Xylazine Quick Reference',
    body: '**Mechanism:** Alpha-2 adrenergic agonist (central sympatholysis)\n\n**Street names:** Tranq, Tranq dope, Sleep cut, Zombie drug\n\n**NOT detected by:** Standard urine drug screen\n**Detected by:** GC-MS, LC-MS (7-8 day turnaround), lateral flow test strips\n\n**Half-life:** 23-50 minutes IV, longer with IM/SC\n\n**Key clinical features:**\n• Prolonged sedation DESPITE naloxone\n• Bradycardia + hypotension\n• Hypothermia\n• Hyperglycemia\n• Necrotic skin wounds (even remote from injection sites)\n\n**No antidote:** Atipamezole (alpha-2 antagonist) works in animals but is NOT available for human use [1][2]',
    citation: [1, 2],
    next: 'xyl-start',

    summary: 'Half-life 23-50min; not detected on standard UDS; no antidote exists; prolonged sedation despite naloxone',
    skippable: true,
  },
  {
    id: 'xyl-oa2a',
    type: 'info',
    module: 1,
    title: 'OA2A Toxidrome',
    body: '**OA2A = Opioid + Alpha-2 Agonist** — the combined toxidrome of fentanyl + xylazine [1].\n\n**Tranq vs Opioid Withdrawal**\n\n| Finding | Pure Opioid | OA2A (Xylazine + Opioid) |\n|---------|-------------|---------------------------|\n| Miosis | ✓ | ✓ |\n| Sedation | ✓ | ✓ (prolonged) |\n| Respiratory depression | ✓ | ✓ |\n| Naloxone response | Full arousal | Respirations improve, stays sedated |\n| Bradycardia | Rare | **Common** |\n| Hypotension | Variable | **Common** |\n| Hypothermia | Rare | **Common** |\n| Hyperglycemia | No | Yes |\n\n**Clinical pearl:** If naloxone improves respirations but the patient doesn\'t wake up — suspect xylazine [1][2].',
    citation: [1, 2],
    next: 'xyl-resp-assess',

    summary: 'OA2A: naloxone improves respirations BUT patient stays sedated — bradycardia, hypotension, hypothermia common',
    skippable: true,
  },

  // ═══════════════════════════════════════════════════════════════
  // MODULE 2: Wound Assessment
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'xyl-wound-assess',
    type: 'question',
    module: 2,
    title: 'Xylazine-Associated Wounds (XAW)',
    body: '[Xylazine Wound Staging Tool](#/calculator/xyl-wound-staging)\n\n**Unique features of "tranq wounds":**\n• Necrotic, non-healing ulcers\n• **NOT always at injection sites** — can appear anywhere on the body\n• Users who **smoke or snort** can develop wounds (systemic effect)\n• Mechanism: vasoconstriction + direct tissue cytotoxicity [3][4]\n\n**Philadelphia wound culture data:**\n• 56% MRSA positive\n• 37% beta-hemolytic streptococci\n• Many polymicrobial [4]\n\n**Critical distinction:** Do NOT misdiagnose chronic XAW as necrotizing fasciitis — aggressive debridement can worsen outcomes [3].\n\nAssess wound severity using the Philadelphia Consensus staging:',
    images: [{ src: 'images/xylazine-toxicity/xylazine-wound.png', alt: 'Necrotic xylazine-associated wound on medial leg', caption: 'Xylazine-associated wound (XAW) — necrotic ulceration at injection site. CC BY 4.0.' }],
    citation: [3, 4],
    calculatorLinks: [
      { id: 'xyl-wound-staging', label: 'Xylazine Wound Staging' },
      { id: 'xyl-wound-antibiotics', label: 'Wound Antibiotic Guide' },
    ],
    options: [
      { label: 'No wounds present', description: 'Continue to disposition', next: 'xyl-dispo-assess' },
      { label: 'Stage 1 — Superficial', description: 'Partial/full thickness skin loss only, no exposed deep structures', next: 'xyl-wound-stage1' },
      { label: 'Stage 2 — Moderate', description: 'Exposed muscle or tendon, function preserved', next: 'xyl-wound-stage2', urgency: 'urgent' },
      { label: 'Stage 3A — Severe with function', description: 'Exposed bone, possible osteomyelitis, function preserved', next: 'xyl-wound-stage3a', urgency: 'critical' },
      { label: 'Stage 3B — Severe without function', description: 'Exposed bone, osteomyelitis, NO meaningful function', next: 'xyl-wound-stage3b', urgency: 'critical' },
    ],

    summary: 'Wounds NOT always at injection sites — systemic vasoconstriction; 56% MRSA, 37% GAS; do NOT misdiagnose as nec fasc',
    safetyLevel: 'warning',
  },
  {
    id: 'xyl-wound-stage1',
    type: 'info',
    module: 2,
    title: 'Stage 1 — Superficial XAW',
    body: '**Philadelphia Consensus Classification [3]:**\n• Partial or full thickness skin loss\n• No exposed tendon, muscle, or bone\n• Preserved function\n\n**Key principle:** **AVOID aggressive debridement**\n• Islands of healthy tissue = healing potential\n• Autolytic debridement preferred (wet-to-dry dressings, hydrogels)\n\n**Local wound care:**\n1. Cleanse with soap and water (or NS)\n2. Sterile non-adherent gauze (Adaptic, Xeroform)\n3. Daily dressing changes\n4. Silver sulfadiazine if signs of infection [3][4]\n\n**Antibiotics if infected:**\n• Signs: erythema >1cm from wound edge, purulence, warmth, tenderness\n• **Wound Antibiotic Selection**',
    citation: [3, 4],
    next: 'xyl-wound-antibiotics',

    summary: 'AVOID aggressive debridement — islands of healthy tissue = healing potential; autolytic debridement preferred',
    safetyLevel: 'warning',
  },
  {
    id: 'xyl-wound-stage2',
    type: 'info',
    module: 2,
    title: 'Stage 2 — Moderate XAW',
    body: '**Philadelphia Consensus Classification [3]:**\n• Full thickness skin loss\n• **Exposed or compromised muscle/tendon**\n• **Preserved function** — patient can move the affected limb\n\n**Management:**\n1. **Conservative initially** — avoid aggressive surgical debridement\n2. Autolytic debridement (preferred)\n3. Enzymatic debridement (collagenase) for heavy eschar\n4. Consider **wound VAC** for granulation tissue promotion\n5. Definitive surgery (STSG) only after **3+ months abstinence** [3]\n\n**Antibiotics:**\n• [TMP-SMX](#/drug/tmp-smx/xylazine-wound) for MRSA coverage\n• Add beta-lactam for GAS coverage if cellulitis present\n• Silver sulfadiazine topically — broad spectrum, active 72+ hours',
    citation: [3, 4],
    calculatorLinks: [
      { id: 'xyl-wound-antibiotics', label: 'Wound Antibiotic Guide' },
    ],
    next: 'xyl-wound-antibiotics',

    summary: 'Exposed muscle/tendon with preserved function — conservative care, wound VAC; surgery only after 3+ months abstinence',
  },
  {
    id: 'xyl-wound-stage3a',
    type: 'info',
    module: 2,
    title: 'Stage 3A — Severe XAW with Function',
    body: '**Philadelphia Consensus Classification [3]:**\n• Severe tissue necrosis\n• **Exposed bone** — osteomyelitis likely\n• **Function PRESERVED** — limb salvage possible\n\n**Management:**\n1. **Surgical consult** for serial debridement\n2. Aggressive wound care with **biologic templates (BTM)** if abstinent\n3. IV antibiotics until infection controlled\n4. Consider **amputation ONLY if fails conservative management**\n\n**Workup:**\n• X-ray for osteomyelitis\n• MRI if osteomyelitis suspected and X-ray negative\n• Blood cultures\n• Wound cultures (deep tissue > swab)\n\n**Antibiotics:**\n• [Vancomycin](#/drug/vancomycin/xylazine) + [Piperacillin-Tazobactam](#/drug/piperacillin-tazobactam/sepsis empiric)\n• Duration: 6 weeks if osteomyelitis confirmed [3][4]',
    citation: [3, 4, 9],
    treatment: {
      firstLine: {
        drug: 'Vancomycin + Piperacillin-Tazobactam',
        dose: 'Vanc 25-30 mg/kg load, then per levels; Pip-Tazo 4.5g q8h',
        route: 'IV',
        frequency: 'Per levels (vanc), q8h (pip-tazo)',
        duration: '6 weeks if osteomyelitis',
        notes: 'Covers MRSA, GAS, gram-negatives, anaerobes',
      },
      monitoring: 'Vancomycin AUC-guided monitoring (target AUC 400-600 mg·h/L; trough-only monitoring no longer recommended), renal function, serial wound exams',
    },
    next: 'xyl-dispo-wound',

    summary: 'Exposed bone with function preserved — surgical consult, IV vanc + pip-tazo, 6 weeks if osteomyelitis confirmed',
    safetyLevel: 'critical',
  },
  {
    id: 'xyl-wound-stage3b',
    type: 'info',
    module: 2,
    title: 'Stage 3B — Severe XAW without Function',
    body: '**Philadelphia Consensus Classification [3]:**\n• Severe tissue necrosis with exposed bone\n• Osteomyelitis present\n• **NO meaningful function preserved**\n\n**Recommendation: Amputation** [3]\n• Limb salvage unlikely to succeed\n• Ongoing infection risk\n• Quality of life considerations\n\n**Patient-centered approach:**\n• Discuss goals of care\n• Some patients may prefer limb preservation despite poor function\n• Document shared decision-making\n\n**Pre-operative:**\n• IV antibiotics\n• Optimize nutrition\n• Pain control\n• Addiction medicine consultation for perioperative MOUD',
    citation: [3, 4, 9],
    treatment: {
      firstLine: {
        drug: 'Vancomycin + Piperacillin-Tazobactam',
        dose: 'Vanc 25-30 mg/kg load; Pip-Tazo 4.5g q8h',
        route: 'IV',
        frequency: 'Per levels (vanc), q8h (pip-tazo)',
        duration: 'Until definitive surgical management',
        notes: 'Broad coverage pending operative cultures',
      },
      monitoring: 'Surgical planning, pre-op optimization',
    },
    next: 'xyl-dispo-wound',

    summary: 'No meaningful function + exposed bone = amputation recommendation; discuss goals of care, document shared decision-making',
    safetyLevel: 'critical',
  },
  {
    id: 'xyl-wound-antibiotics',
    type: 'info',
    module: 2,
    title: 'XAW Antibiotic Selection Guide',
    body: '**Culture data from Philadelphia XAW series [4]:**\n• **56% MRSA**\n• **37% Group A Streptococcus**\n• Polymicrobial common\n\n**Outpatient (Stage 1, mild Stage 2):**\n| Regimen | Covers | Notes |\n|---------|--------|-------|\n| [TMP-SMX](#/drug/tmp-smx/xylazine) 1-2 DS BID | MRSA | First-line |\n| TMP-SMX + Amoxicillin 500 TID | MRSA + GAS | If cellulitis |\n| Doxycycline 100 BID | MRSA (some) | Alternative if sulfa allergy |\n\n**Inpatient (Stage 2-3 with infection):**\n| Regimen | Covers | Notes |\n|---------|--------|-------|\n| Vancomycin + Pip-Tazo | MRSA, GAS, GN, anaerobes | Severe infection |\n| Vancomycin + Ceftriaxone | MRSA, GAS | If AKI |\n\n**Topical:**\n• **Silver sulfadiazine** — broad spectrum, active 72+ hours\n• Mupirocin — decolonization\n\n**Duration:** 7-10 days (uncomplicated), 6 weeks (osteomyelitis) [3][4][7]',
    citation: [3, 4, 7],
    next: 'xyl-dispo-wound',

    summary: 'TMP-SMX first-line outpatient for MRSA; add amoxicillin for GAS cellulitis; vanc + pip-tazo for severe/inpatient',
  },

  // ═══════════════════════════════════════════════════════════════
  // MODULE 3: Acute Management
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'xyl-resp-assess',
    type: 'question',
    module: 3,
    title: 'Respiratory Assessment',
    body: '**First priority:** Assess airway and breathing.\n\n**Xylazine + opioid = synergistic respiratory depression**\n• Both cause CNS depression\n• Xylazine alone rarely causes apnea\n• Combined with fentanyl → profound respiratory failure [1]\n\nWhat is the respiratory status?',
    citation: [1, 2],
    options: [
      { label: 'Apnea / RR <8', description: 'Immediate intervention required', next: 'xyl-naloxone', urgency: 'critical' },
      { label: 'RR 8-12, sedated', description: 'Depressed but not apneic', next: 'xyl-naloxone', urgency: 'urgent' },
      { label: 'RR >12, adequate', description: 'Breathing OK, assess circulation', next: 'xyl-cv-assess' },
    ],

    summary: 'Xylazine + opioid = synergistic respiratory depression — assess airway/breathing first priority',
  },
  {
    id: 'xyl-naloxone',
    type: 'info',
    module: 3,
    title: 'Naloxone Administration',
    body: '**STILL GIVE NALOXONE** — 95% of xylazine ODs involve fentanyl [1][2]\n\n**Naloxone Dosing Reference**\n\n**Critical difference from pure opioid OD:**\n> Titrate to **adequate respiratory rate**, NOT wakefulness\n\n**EMCrit warning [1]:**\n> "Avoid excessive naloxone dosing. High naloxone could provoke opioid withdrawal in a patient who remains sedated by alpha-2 agonists, leading to emesis with aspiration."\n\n**Dosing:**\n| Route | Dose | Repeat |\n|-------|------|--------|\n| IV | 0.4-2 mg | q2-3 min PRN |\n| IM | 0.4-2 mg | q2-3 min PRN |\n| IN | 4 mg (one spray in one nostril) | q2-3 min PRN, new device, alternate nostrils |\n\n**Goal:** RR >12, SpO₂ >92% — NOT full arousal',
    citation: [1, 2],
    treatment: {
      firstLine: {
        drug: 'Naloxone',
        dose: '0.4-2 mg',
        route: 'IV, IM, or IN',
        frequency: 'Every 2-3 minutes PRN',
        duration: 'Until adequate respirations (RR >12)',
        notes: 'Titrate to respiratory rate, NOT wakefulness. Avoid precipitating withdrawal.',
      },
      monitoring: 'SpO2, respiratory rate, level of consciousness, aspiration risk',
    },
    next: 'xyl-naloxone-response',

    summary: 'Titrate naloxone to RR >12, NOT wakefulness — excess naloxone risks withdrawal with aspiration in sedated patient',
    safetyLevel: 'critical',
  },
  {
    id: 'xyl-naloxone-response',
    type: 'question',
    module: 3,
    title: 'Naloxone Response',
    body: '**Assessing response to naloxone:**\n\n**Pure opioid OD:** Respirations improve AND patient wakes up\n**OA2A toxidrome:** Respirations improve BUT patient stays sedated\n\n**If no response to 10mg total naloxone:**\n• Consider non-opioid cause\n• Prescribed or household medicine: [Clonidine & Guanfacine Toxicity](#/tree/clonidine-toxicity)\n• May need airway protection regardless [1]\n\nHow did the patient respond?',
    citation: [1],
    options: [
      { label: 'Full arousal', description: 'Likely pure opioid OD — observe for re-sedation', next: 'xyl-observation' },
      { label: 'Respirations improved, still sedated', description: 'Classic OA2A response — supportive care', next: 'xyl-cv-assess' },
      { label: 'No improvement', description: 'Airway management needed', next: 'xyl-airway', urgency: 'critical' },
    ],

    summary: 'Full arousal = pure opioid; improved breathing but sedated = OA2A; no response to 10mg = non-opioid cause',
  },
  {
    id: 'xyl-airway',
    type: 'info',
    module: 3,
    title: 'Airway Management',
    body: '**Indications for intubation:**\n• Persistent apnea despite naloxone\n• GCS <8 with aspiration risk\n• Copious secretions/emesis\n• Refractory hypoxia [1]\n\n**Airway approach:**\n1. Position in **recovery position** if spontaneous respirations\n2. **Bag-valve mask** — rescue breaths especially helpful\n3. **Supplemental O₂** via NC or NRB\n4. **Intubation** if above criteria met\n\n**Post-intubation considerations:**\n• Continue supportive care\n• Monitor for bradycardia/hypotension\n• Sedation may be difficult to titrate (already sedated)\n• Plan for prolonged intubation if severe xylazine component',
    citation: [1, 2],
    next: 'xyl-cv-assess',

    summary: 'Recovery position if breathing; BVM for rescue breaths; intubate if persistent apnea, GCS <8, or refractory hypoxia',
  },
  {
    id: 'xyl-cv-assess',
    type: 'question',
    module: 3,
    title: 'Cardiovascular Assessment',
    body: '**Xylazine cardiovascular effects [1][2]:**\n\n**Mechanism:**\n1. **Initial:** Peripheral alpha-2B activation → vasoconstriction → transient hypertension\n2. **Then:** Central alpha-2A activation → reduced NE release → bradycardia + hypotension\n\n**Expected findings:**\n• HR 40-60 bpm (bradycardia)\n• SBP 80-100 (hypotension)\n• Possible QTc prolongation\n\nWhat cardiovascular findings are present?',
    citation: [1, 2],
    options: [
      { label: 'Hypotension — SBP <90', description: 'Needs fluid resuscitation', next: 'xyl-hypotension', urgency: 'critical' },
      { label: 'Symptomatic bradycardia', description: 'HR <50 with symptoms', next: 'xyl-bradycardia', urgency: 'urgent' },
      { label: 'Hemodynamically stable', description: 'SBP >90, HR >50, asymptomatic', next: 'xyl-monitoring' },
    ],

    summary: 'Initial peripheral vasoconstriction then central sympatholysis — expect bradycardia + hypotension',
  },
  {
    id: 'xyl-hypotension',
    type: 'info',
    module: 3,
    title: 'Hypotension Management',
    body: '**First-line: Volume resuscitation [1]**\n• Normal saline or Lactated Ringer\'s\n• 500-1000 mL bolus\n• Often sufficient for mild-moderate hypotension\n\n**Refractory hypotension:**\n• [Norepinephrine](#/drug/norepinephrine/xylazine) 0.1-0.3 mcg/kg/min\n• Start low — underlying vasoconstriction may be present\n\n**Caution:** Alpha-2 agonism causes vasoconstriction peripherally — pure alpha agonists may worsen tissue perfusion. NE preferred over phenylephrine [1].\n\n**Monitoring:**\n• ECG (QTc, arrhythmias)\n• Glucose (hyperglycemia common)\n• Temperature (hypothermia)\n• Lactate (perfusion marker)',
    citation: [1, 2],
    treatment: {
      firstLine: {
        drug: 'Normal saline or Lactated Ringer\'s',
        dose: '500-1000 mL bolus',
        route: 'IV',
        frequency: 'Repeat PRN',
        duration: 'Until euvolemic/normotensive',
        notes: 'Often sufficient. Monitor for fluid overload.',
      },
      alternative: {
        drug: 'Norepinephrine',
        dose: '0.1-0.3 mcg/kg/min',
        route: 'IV infusion',
        frequency: 'Continuous',
        duration: 'Until hemodynamically stable',
        notes: 'For refractory hypotension. Start low.',
      },
      monitoring: 'BP, HR, ECG, glucose, temperature, lactate',
    },
    next: 'xyl-monitoring',

    summary: 'NS/LR bolus first-line; NE for refractory hypotension; avoid pure alpha agonists — worsen tissue perfusion',
  },
  {
    id: 'xyl-bradycardia',
    type: 'info',
    module: 3,
    title: 'Bradycardia Management',
    body: '**EMCrit approach (preferred) [1]:**\n• Bradycardia often does **NOT require treatment**\n• **Avoid atropine** — difficult to titrate, risk of hypertensive crisis from unopposed vasoconstriction\n\n**If symptomatic (hypotension, AMS, chest pain):**\n| Option | Dose | Notes |\n|--------|------|-------|\n| Observation | — | Preferred if stable |\n| [Dobutamine](#/drug/dobutamine/xylazine) | 2.5-10 mcg/kg/min | Inodilator, titratable |\n| [Isoproterenol](#/drug/isoproterenol/xylazine) | 1-4 mcg/min | Beta agonist |\n| [Atropine](#/drug/atropine/xylazine) | 0.5-1 mg IV | Last resort — use cautiously |\n\n**Why avoid atropine?**\n• Blocks muscarinic receptors → tachycardia\n• Alpha-2 vasoconstriction still present → severe hypertension possible [1]',
    citation: [1],
    treatment: {
      firstLine: {
        drug: 'Observation',
        dose: 'N/A',
        route: 'N/A',
        frequency: 'N/A',
        duration: 'N/A',
        notes: 'Bradycardia often does NOT require treatment if asymptomatic',
      },
      alternative: {
        drug: 'Dobutamine',
        dose: '2.5-10 mcg/kg/min',
        route: 'IV infusion',
        frequency: 'Continuous',
        duration: 'Until hemodynamically stable',
        notes: 'Preferred over atropine if treatment needed. Titratable.',
      },
      monitoring: 'Continuous cardiac monitoring, BP',
    },
    next: 'xyl-monitoring',

    summary: 'Avoid atropine — risk of hypertensive crisis from unopposed vasoconstriction; dobutamine preferred if treatment needed',
    safetyLevel: 'critical',
  },
  {
    id: 'xyl-monitoring',
    type: 'info',
    module: 3,
    title: 'Monitoring Parameters',
    body: '**Standard monitoring:**\n• Continuous pulse oximetry\n• Cardiac telemetry\n• Temperature (hypothermia common)\n• Glucose (hyperglycemia common)\n• ECG at baseline (QTc)\n\n**Labs:**\n• BMP (glucose, renal function)\n• VBG/ABG if concern for hypoperfusion\n• Lactate\n• Consider troponin if chest pain\n\n**Duration:**\n• At least 6 hours after the last naloxone dose\n• Longer if xylazine confirmed/suspected\n• Watch for delayed wound complications\n\n**No antidote exists:** Atipamezole (veterinary alpha-2 antagonist) is NOT available for human use [1][2]',
    citation: [1, 2],
    next: 'xyl-wound-assess',

    summary: 'Monitor SpO2, telemetry, temperature, glucose; at least 6h after last naloxone; no antidote exists for xylazine',
  },

  // ═══════════════════════════════════════════════════════════════
  // MODULE 4: Wound Care (treatment details in Module 2)
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'xyl-dispo-wound',
    type: 'question',
    module: 4,
    title: 'Wound Disposition',
    body: '**Wound-specific disposition criteria:**\n\n**Discharge (Stage 1, non-infected Stage 2):**\n• Outpatient antibiotics\n• Wound care supplies\n• Low-barrier wound clinic follow-up\n\n**Admit (Stage 2 with infection, Stage 3):**\n• IV antibiotics\n• Surgical consultation\n• Serial debridement\n• Nutrition optimization\n\nWhat is the wound disposition?',
    citation: [3, 4],
    options: [
      { label: 'Discharge with wound care', description: 'Stage 1 or mild Stage 2, non-infected', next: 'xyl-discharge' },
      { label: 'Admit for IV antibiotics', description: 'Infected Stage 2 or Stage 3A', next: 'xyl-admit-obs', urgency: 'urgent' },
      { label: 'Admit for surgical management', description: 'Stage 3B or failed conservative care', next: 'xyl-admit-icu', urgency: 'critical' },
    ],

    summary: 'Discharge Stage 1 with outpatient abx; admit Stage 2 with infection or Stage 3 for IV abx and surgery',
  },

  // ═══════════════════════════════════════════════════════════════
  // MODULE 5: Withdrawal
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'xyl-withdrawal',
    type: 'info',
    module: 5,
    title: 'Xylazine Withdrawal',
    body: '**Timeline:** Medetomidine withdrawal usually begins **6-24 hours** after last use and can worsen rapidly over 1-2 hours; onset of xylazine withdrawal is not well defined [1]\n\n**Tranq vs Opioid Withdrawal Comparison**\n\n**Xylazine/medetomidine withdrawal symptoms (NOT reversed by opioids):**\n• Anxiety, irritability, restlessness, dysphoria\n• Tachycardia, diaphoresis, hypertension\n• **Medetomidine: vomiting is common and can make oral clonidine unusable.** Severe hypertension (median peak SBP 195 mmHg) and tachycardia (median peak HR 145); 91% needed ICU care and 24% intubation in the Philadelphia series [8]\n\n**Key difference from opioid withdrawal:**\n• Buprenorphine/methadone do NOT treat xylazine withdrawal\n• Must address BOTH if patient uses tranq dope [1][5]',
    citation: [1, 5],
    next: 'xyl-withdrawal-tx',

    summary: 'Symptoms begin 4-6h after last use (faster than opioids); no GI symptoms; buprenorphine does NOT treat it',
  },
  {
    id: 'xyl-withdrawal-comparison',
    type: 'info',
    module: 5,
    title: 'Xylazine vs Opioid Withdrawal',
    body: '**Comparison Table:**\n\n| Symptom | Opioid Withdrawal | Xylazine Withdrawal |\n|---------|-------------------|---------------------|\n| **Onset** | 8-24h (short-acting) | 8-24h |\n| **Duration** | 5-7 days | 3-5 days |\n| **Anxiety/Restlessness** | ✓ | ✓ |\n| **Tachycardia** | ✓ | ✓ |\n| **Hypertension** | ✓ | ✓ |\n| **Diaphoresis** | ✓ | ✓ |\n| **Nausea/Vomiting** | ✓ | ✗ |\n| **Diarrhea** | ✓ | ✗ |\n| **Piloerection** | ✓ | ✗ |\n| **Yawning/Lacrimation** | ✓ | ✗ |\n| **Mydriasis** | ✓ | Variable |\n| **Treated by buprenorphine** | ✓ | ✗ |\n| **Treated by clonidine** | ✓ (adjunct) | ✓ (first-line) |\n\n**No FDA-approved treatment** for xylazine withdrawal [1][5]',
    citation: [1, 5],
    next: 'xyl-withdrawal-tx',

    summary: 'Key difference: opioid withdrawal has GI symptoms and mydriasis; xylazine does not; clonidine treats both',
    skippable: true,
  },
  {
    id: 'xyl-withdrawal-tx',
    type: 'info',
    module: 5,
    title: 'Xylazine Withdrawal Treatment',
    body: '**No FDA-approved medications** — alpha-2 agonists are first-line empirically [1][5]\n\n**Treatment Protocol:**\n| Medication | Dose | Notes |\n|------------|------|-------|\n| [Clonidine](#/drug/clonidine/xylazine) | 0.1-0.3 mg PO q4-6h | First-line. Hold if SBP <90, HR <50 |\n| [Dexmedetomidine](#/drug/dexmedetomidine/xylazine) | 0.2-1.4 mcg/kg/hr IV | ICU only. Severe withdrawal |\n| [Tizanidine](#/drug/tizanidine/spasticity) | 2-4 mg PO q6-8h | Alternative alpha-2 agonist |\n| [Gabapentin](#/drug/gabapentin/neuropathic) | 300-600 mg PO TID | Adjunct for anxiety |\n\n**Combined xylazine + opioid withdrawal:**\n• Start buprenorphine for opioid component (using standard COWS protocol)\n• Add clonidine for xylazine component\n• Both can be initiated simultaneously [1]\n\n**De-escalation:** Transition dex → clonidine when tolerating PO (24-48h)',
    citation: [1, 5],
    treatment: {
      firstLine: {
        drug: 'Clonidine',
        dose: '0.1-0.3 mg PO q4-6h',
        route: 'PO',
        frequency: 'Q4-6 hours',
        duration: 'Taper over 3-5 days',
        notes: 'Hold if SBP <90 or HR <50. Max 1.2 mg/day.',
      },
      alternative: {
        drug: 'Dexmedetomidine',
        dose: '0.2-1.4 mcg/kg/hr IV',
        route: 'IV infusion',
        frequency: 'Continuous',
        duration: 'Until PO tolerated, then transition to clonidine',
        notes: 'ICU setting only. For severe withdrawal.',
      },
      monitoring: 'Vital signs q4h, symptom reassessment, sedation level',
    },
    next: 'xyl-moud',

    summary: 'Clonidine 0.1-0.3mg PO q4-6h first-line; hold if SBP <90 or HR <50; dex for severe ICU cases',
    safetyLevel: 'warning',
  },
  {
    id: 'xyl-moud',
    type: 'info',
    module: 5,
    title: 'MOUD Considerations',
    body: '**MOUD = Medications for Opioid Use Disorder**\n\n**Key point:** Xylazine does NOT block buprenorphine binding — MOUD still works for the opioid component [1][5]\n\n**Buprenorphine initiation:**\n• Standard COWS-based protocol\n• Wait for COWS ≥8-12 before dosing\n• Start 2-4 mg SL, titrate up\n\n**Methadone:**\n• Can be started in ED under federal exemption (72-hour rule)\n• Refer to OTP for continuation\n\n**Counseling points:**\n• MOUD treats the opioid craving/withdrawal — NOT xylazine\n• Patients may still feel xylazine withdrawal symptoms\n• Clonidine bridges the gap\n• Harm reduction: xylazine test strips available',
    citation: [1, 5, 6],
    next: 'xyl-dispo-assess',

    summary: 'Xylazine does NOT block buprenorphine — MOUD still works for opioid component; start both simultaneously',
  },

  // ═══════════════════════════════════════════════════════════════
  // MODULE 6: Disposition
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'xyl-dispo-assess',
    type: 'question',
    module: 6,
    title: 'Disposition Assessment',
    body: '**Discharge criteria:**\n• Hemodynamically stable (HR >50, SBP >90)\n• Adequate respirations (RR >12, SpO₂ >92%)\n• Ambulatory\n• Tolerating PO\n• Wound care plan in place (if applicable)\n• At least 6 hours after the last naloxone dose without re-sedation\n\n**Admit criteria:**\n• Persistent respiratory depression\n• Hemodynamic instability requiring pressors\n• Stage 2-3 wounds with infection\n• Severe withdrawal requiring dex infusion\n• Unable to protect airway [1]\n\nWhat is the disposition?',
    citation: [1, 5],
    options: [
      { label: 'Stable — discharge appropriate', next: 'xyl-discharge' },
      { label: 'Needs observation', description: 'At least 6 hours after the last naloxone dose, stable wounds', next: 'xyl-observation', urgency: 'urgent' },
      { label: 'Admit telemetry', description: 'Wound infection, withdrawal management', next: 'xyl-admit-obs', urgency: 'urgent' },
      { label: 'Admit ICU', description: 'Intubated, pressors, severe withdrawal', next: 'xyl-admit-icu', urgency: 'critical' },
    ],

    summary: 'Discharge if stable 6h or more after last naloxone, HR >50, SBP >90, RR >12; admit if persistent depression or infected wounds',
  },
  {
    id: 'xyl-observation',
    type: 'info',
    module: 6,
    title: 'ED Observation',
    body: '**Observation period: at least 6 hours after the last naloxone dose**\n\n**Rationale:**\n• Fentanyl half-life can outlast naloxone\n• Xylazine effects persist longer\n• Watch for recurrent respiratory depression\n\n**Monitoring during observation:**\n• Pulse oximetry continuous\n• Vitals q1h\n• LOC checks\n• Aspiration precautions (elevate HOB)\n\n**Re-dose naloxone if:**\n• RR <12\n• SpO₂ <92%\n• Increasing sedation',
    citation: [1],
    next: 'xyl-discharge',

    summary: 'Observe at least 6h after last naloxone; continuous SpO2 and vitals q1h; re-dose naloxone if RR <12 or SpO2 <92%',
  },
  {
    id: 'xyl-discharge',
    type: 'result',
    module: 6,
    title: 'Discharge Planning',
    body: '**Discharge supplies — "Harm Reduction Kit":**\n• Narcan nasal spray (2 doses)\n• Fentanyl test strips\n• Xylazine test strips (if available)\n• Sterile injection supplies\n• Wound dressings and ointments (if applicable)\n\n**Resources:**\n• **Never Use Alone:** 1-800-484-3731 (call before using)\n• **SAMHSA National Helpline:** 1-800-662-4357\n• Local syringe service programs\n• Low-barrier wound care clinics\n\n**Follow-up:**\n• Wound clinic 3-5 days (if applicable)\n• Addiction medicine/MOUD clinic\n• PCP within 1 week\n\n**Return precautions:** Worsening wounds, fever, chest pain, difficulty breathing, recurrent overdose',
    recommendation: 'Discharge with harm reduction supplies, wound care if needed, MOUD referral, and clear return precautions.',
    confidence: 'recommended',
    citation: [1, 2, 6],
  },
  {
    id: 'xyl-admit-obs',
    type: 'result',
    module: 6,
    title: 'Admit — Observation/Telemetry',
    body: '**Admission indications:**\n• Persistent sedation >6 hours\n• Wound requiring IV antibiotics or serial debridement\n• Withdrawal management with clonidine (close monitoring needed)\n• Social concerns (no safe discharge environment)\n\n**Monitoring:**\n• Telemetry\n• Vitals q2-4h\n• Serial wound exams\n• Symptom reassessment (COWS if opioid component, clinical assessment for xylazine)\n\n**Consults:**\n• Addiction medicine\n• Wound care/surgery if applicable\n• Social work\n\n**Anticipate:** 24-72 hour stay depending on withdrawal severity and wound status',
    recommendation: 'Telemetry admission for observation, wound care, and/or withdrawal management.',
    confidence: 'recommended',
    citation: [1, 3],
  },
  {
    id: 'xyl-admit-icu',
    type: 'result',
    module: 6,
    title: 'ICU Admission',
    body: '**ICU criteria:**\n• Intubated for airway protection\n• Vasopressor requirement\n• Dexmedetomidine infusion for severe withdrawal\n• Stage 3 wounds with sepsis/bacteremia\n• End-organ dysfunction\n\n**Emerging concern — Medetomidine:**\n• 100-200x more potent than xylazine\n• Being detected in some drug supplies\n• 91% (150/165) of suspected medetomidine withdrawal patients in the CDC Philadelphia series needed ICU care; 24% were intubated [8]\n• Higher sedation, longer recovery, more severe withdrawal\n\n**ICU management:**\n• Ventilator management if intubated\n• Hemodynamic optimization\n• IV antibiotics for severe wounds\n• Plan for prolonged stay\n• Early tracheostomy discussion if appropriate',
    recommendation: 'ICU admission for ongoing hemodynamic support, airway management, or severe xylazine/medetomidine withdrawal.',
    confidence: 'recommended',
    citation: [1, 5],
  },
];

export const XYLAZINE_TOXICITY_NODE_COUNT = XYLAZINE_TOXICITY_NODES.length;

export const XYLAZINE_TOXICITY_MODULE_LABELS = [
  'Recognition',
  'Wound Assessment',
  'Acute Management',
  'Wound Care',
  'Withdrawal',
  'Disposition',
];

export const XYLAZINE_TOXICITY_CITATIONS: Citation[] = [
  { num: 1, text: 'Farkas J. OA2A Syndrome (Opioid + Alpha-2 Agonist). Internet Book of Critical Care (IBCC). EMCrit. January 2025.' },
  { num: 2, text: 'CDC Health Alert Network. Increasing Threats from Xylazine (Tranq) in the Illicit Drug Supply. CDC HAN-00490. November 2022.' },
  { num: 3, text: 'Philadelphia Consensus on the Surgical Management of Xylazine-Associated Wounds. Ann Surg. 2024.' },
  { num: 4, text: 'Friedman J, et al. Xylazine Spreads Across the US: A Growing Component of the Overdose Crisis. Drug Alcohol Depend. 2022;232:109315. PMID 35150970' },
  { num: 5, text: 'Silverstein SM, et al. Medetomidine-Associated Withdrawal Requiring ICU Admission. Am J Psychiatry. 2025;182(2):194-198.' },
  { num: 6, text: 'SAMHSA. Overdose Prevention and Response Toolkit. Substance Abuse and Mental Health Services Administration. 2023.' },
  { num: 7, text: 'Philadelphia Department of Public Health. Xylazine (Tranq) Wound Best Practices. PennCAMP. 2023.' },
  { num: 8, text: 'Huo S, London K, Murphy L, et al. Notes from the Field: Suspected Medetomidine Withdrawal Syndrome Among Fentanyl-Exposed Patients — Philadelphia, Pennsylvania, September 2024–January 2025. MMWR Morb Mortal Wkly Rep. 2025;74(15):266-268. doi:10.15585/mmwr.mm7415a2' },
  { num: 9, text: 'Rybak MJ, et al. Therapeutic monitoring of vancomycin for serious methicillin-resistant Staphylococcus aureus infections: a revised consensus guideline of ASHP, IDSA, PIDS, and SIDP. Am J Health Syst Pharm. 2020;77(11):835-864.' },
];
