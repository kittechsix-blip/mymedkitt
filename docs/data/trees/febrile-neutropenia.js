// Febrile Neutropenia (adult)
// 4 modules: Recognize -> First Hour -> Antibiotics -> Risk and Disposition
export const FEBRILE_NEUTROPENIA_CRITICAL_ACTIONS = [
    { text: 'Antibiotics within 1 hour of triage; do not wait for the ANC if chemotherapy was recent', nodeId: 'fnp-start' },
    { text: 'Two sets of blood cultures, including one from each central line lumen', nodeId: 'fnp-first-hour' },
    { text: 'No rectal temperature and no rectal exam', nodeId: 'fnp-first-hour' },
    { text: 'Anti-pseudomonal beta-lactam IV: cefepime, piperacillin-tazobactam or meropenem', nodeId: 'fnp-abx' },
];
export const FEBRILE_NEUTROPENIA_NODES = [
    {
        id: 'fnp-start',
        type: 'question',
        module: 1,
        title: 'Febrile Neutropenia',
        body: `**Definitions** [1][2]

| Finding | Threshold |
|---|---|
| Fever | Oral temperature ≥38.3°C once, or ≥38.0°C sustained over 1 hour |
| Neutropenia | ANC <500/µL, or expected to fall below 500 within 48 hours |
| Profound | ANC <100/µL |

Chemotherapy within 6 weeks and fever: see within 15 minutes of triage and give the first antibiotic within 1 hour, without waiting for the count. [2]

**No fever does not exclude infection.** Steroids, age and neutropenia blunt it.`,
        citation: [1, 2],
        options: [
            { label: 'Hypotensive, hypoxic, confused or septic', next: 'fnp-unstable', urgency: 'critical' },
            { label: 'Febrile and hemodynamically stable', next: 'fnp-first-hour', urgency: 'urgent' },
            { label: 'Afebrile but neutropenic', next: 'fnp-afebrile' },
        ],
        summary: 'Recent chemotherapy plus fever: antibiotics within 1 hour of triage, before the ANC returns.',
    },
    {
        id: 'fnp-unstable',
        type: 'info',
        module: 2,
        title: 'Septic Neutropenic Patient',
        body: `• Cultures, then antibiotics now. Never delay antibiotics for a difficult draw.
• Fluids, then vasopressors: [Sepsis Management](#/tree/sepsis)
• Cover with an anti-pseudomonal beta-lactam **plus** MRSA coverage for instability [1]
• On long-term steroids: consider [Adrenal Insufficiency](#/tree/adrenal-insufficiency)
• Abdominal pain: consider neutropenic enterocolitis and get CT`,
        citation: [1],
        next: 'fnp-first-hour',
        safetyLevel: 'critical',
        summary: 'Cultures, antibiotics and resuscitation at the same time. Instability adds MRSA coverage.',
    },
    {
        id: 'fnp-first-hour',
        type: 'info',
        module: 2,
        title: 'First Hour Workup',
        body: `**Draw** [2]
• Two sets of blood cultures from different sites: peripheral, plus each central line lumen if present [1]
• CBC with differential, electrolytes, BUN, creatinine, lactate, liver tests

**As symptoms direct** [2]
• Urine, sputum, CSF, stool or wound cultures
• Chest imaging for respiratory signs
• Influenza and respiratory viral testing for an influenza-like illness

**Examine** mouth, skin, line and port sites, sinuses, lungs, abdomen and perineum (inspection only).

**No rectal temperature and no rectal exam.** [1]`,
        citation: [1, 2],
        next: 'fnp-abx',
        summary: 'Two sets of cultures, lactate, chemistry. No rectal temperature or rectal exam.',
    },
    {
        id: 'fnp-abx',
        type: 'info',
        module: 3,
        title: 'Empiric Antibiotics',
        body: `**Pick one anti-pseudomonal beta-lactam** [1][3][4][5]

| Drug | Adult IV dose |
|---|---|
| [Cefepime](#/drug/cefepime/sepsis empiric) | 2 g every 8 hours |
| [Piperacillin-tazobactam](#/drug/piperacillin-tazobactam/sepsis empiric) | 4.5 g every 6 hours |
| [Meropenem](#/drug/meropenem/sepsis empiric) | 1 g every 8 hours |

Adjust for renal function.

**Children 2 months to 16 years:** cefepime 50 mg/kg every 8 hours, maximum 2 g per dose [3].

**Add [vancomycin](#/drug/vancomycin/sepsis) only for** [1]
• Hemodynamic instability or severe sepsis
• Pneumonia on imaging
• Suspected catheter infection
• Skin or soft tissue infection
• Gram-positive bacteria in blood culture before susceptibilities

**Known resistant organism** [1]
• MRSA: vancomycin, linezolid or daptomycin
• VRE: linezolid or daptomycin
• ESBL: carbapenem

**Immediate-type penicillin allergy** (hives, bronchospasm): ciprofloxacin plus clindamycin, or aztreonam plus vancomycin. Most other penicillin-allergic patients tolerate cephalosporins. [1]`,
        citation: [1, 3, 4, 5],
        next: 'fnp-risk',
        summary: 'Cefepime, piperacillin-tazobactam or meropenem. Vancomycin only for a specific reason.',
    },
    {
        id: 'fnp-risk',
        type: 'question',
        module: 4,
        title: 'Low Risk or High Risk?',
        body: `**High risk if any** [1]
• ANC ≤100 expected for more than 7 days
• Hemodynamic instability, new confusion or neurologic change
• New pulmonary infiltrate or hypoxemia
• MASCC score <21

**Solid tumor, stable, after mild to moderate chemotherapy:** CISNE adds sensitivity [2]

| CISNE item | Points |
|---|---|
| ECOG performance status 2 or higher | 2 |
| Stress hyperglycemia | 2 |
| COPD | 1 |
| Chronic cardiovascular disease | 1 |
| Mucositis grade 2 or higher | 1 |
| Monocytes <200/µL | 1 |

CISNE 3 or higher is high risk: admit. [2]

**Also not for discharge** [2]: unable to swallow, abdominal pain or new diarrhea, a clear site of infection, creatinine clearance 30 or less, bilirubin above 2 mg/dL, transaminases over 5 times normal, platelets below 10,000, hemoglobin below 7, line infection, antibiotics in the past 72 hours, pregnancy, frailty.`,
        citation: [1, 2],
        calculatorLinks: [{ id: 'mascc-score', label: 'MASCC Score' }],
        options: [
            { label: 'High risk, or any doubt', next: 'fnp-high', urgency: 'urgent' },
            { label: 'Low risk: MASCC 21 or higher and no exclusions', next: 'fnp-low' },
        ],
        summary: 'MASCC below 21, instability, infiltrate or prolonged profound neutropenia means admit.',
    },
    {
        id: 'fnp-high',
        type: 'result',
        module: 4,
        title: 'High Risk: Admit on IV Antibiotics',
        body: `• Admit to oncology or hematology; ICU if unstable
• Persistent fever after 4 to 7 days without a source: antifungal therapy is added [1]
• Remove the central line for port or tunnel infection, instability, or *S. aureus*, *Pseudomonas* or fungal line infection [1]
• Colony-stimulating factors are not routine for established febrile neutropenia [1]
• Sinus pain, facial swelling or a numb cheek: [Mucormycosis](#/tree/mucormycosis)

Related: [Oncological Emergencies](#/tree/oncological-emergencies)`,
        recommendation: 'Admit. Continue the anti-pseudomonal beta-lactam and add coverage only for a specific finding or organism.',
        treatment: {
            firstLine: { drug: 'Cefepime', dose: '2 g', route: 'IV', frequency: 'Every 8 hours', duration: 'Until count recovery and infection treated', notes: 'Alternatives: piperacillin-tazobactam 4.5 g every 6 hours, or meropenem 1 g every 8 hours.' },
            pcnAllergy: { drug: 'Aztreonam plus vancomycin', dose: 'Per pharmacy', route: 'IV', frequency: 'Per pharmacy', duration: 'Until count recovery and infection treated', notes: 'For immediate-type hypersensitivity. Ciprofloxacin plus clindamycin is another option.' },
            monitoring: 'Vital signs for sepsis, daily CBC with differential, follow cultures.',
        },
        confidence: 'definitive',
        citation: [1, 3, 4, 5],
        safetyLevel: 'critical',
    },
    {
        id: 'fnp-low',
        type: 'result',
        module: 4,
        title: 'Low Risk: Outpatient Therapy',
        body: `**Before discharge** [2]
• First antibiotic dose within 1 hour of triage, then observe at least 4 hours
• Oncology agrees and follow-up is arranged
• Lives where the patient can return quickly, with a caregiver and a phone
• Able to take and keep down oral medication

**Regimen** [1][2]: ciprofloxacin or levofloxacin **plus** amoxicillin-clavulanate. Penicillin allergy: a fluoroquinolone plus clindamycin. Doses: [Oncological Emergencies](#/tree/oncological-emergencies).

Already on fluoroquinolone prophylaxis: do not use a fluoroquinolone regimen; admit. [1][2]

**Return for** new or persistent fever, dizziness, confusion, vomiting, diarrhea or any new pain.`,
        recommendation: 'Discharge on an oral fluoroquinolone plus amoxicillin-clavulanate after at least 4 hours of observation, with oncology follow-up.',
        confidence: 'recommended',
        citation: [1, 2],
    },
    {
        id: 'fnp-afebrile',
        type: 'result',
        module: 4,
        title: 'Neutropenic Without Fever',
        body: `• Look for hypothermia, tachycardia, hypotension, new confusion or localized pain
• Inspect mouth, line sites, sinuses, abdomen and perineum
• Any of these: cultures and antibiotics as for fever
• Well and no focus: discuss with oncology and give return precautions`,
        recommendation: 'Treat as febrile neutropenia if there are signs of sepsis or a focus of infection, even without fever.',
        confidence: 'consider',
        citation: [1],
        safetyLevel: 'warning',
    },
];
export const FEBRILE_NEUTROPENIA_NODE_COUNT = FEBRILE_NEUTROPENIA_NODES.length;
export const FEBRILE_NEUTROPENIA_MODULE_LABELS = [
    'Recognize',
    'First Hour',
    'Antibiotics',
    'Risk and Disposition',
];
export const FEBRILE_NEUTROPENIA_CITATIONS = [
    { num: 1, text: 'Freifeld AG, Bow EJ, Sepkowitz KA, et al. Clinical practice guideline for the use of antimicrobial agents in neutropenic patients with cancer: 2010 update by the Infectious Diseases Society of America. Clin Infect Dis. 2011;52(4):e56-e93.' },
    { num: 2, text: 'Taplitz RA, Kennedy EB, Bow EJ, et al. Outpatient management of fever and neutropenia in adults treated for malignancy: ASCO and IDSA clinical practice guideline update. J Clin Oncol. 2018;36(14):1443-1453.' },
    { num: 3, text: 'Cefepime injection, US prescribing information (revised 5/2020). US Food and Drug Administration.' },
    { num: 4, text: 'Piperacillin/tazobactam 4 g/0.5 g, Summary of Product Characteristics. Electronic Medicines Compendium (UK).' },
    { num: 5, text: 'Meronem (meropenem) IV 1 g, Summary of Product Characteristics. Electronic Medicines Compendium (UK).' },
];
