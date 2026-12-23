// Spinal Epidural Abscess and Vertebral Osteomyelitis / Discitis (adult)
// 4 modules: Recognize -> Workup -> Treatment -> Disposition
export const SPINAL_EPIDURAL_ABSCESS_CRITICAL_ACTIONS = [
    { text: 'Fever or a neurologic deficit is not required; back or neck pain with a risk factor is enough to work up', nodeId: 'sea-start' },
    { text: 'Two sets of blood cultures before antibiotics', nodeId: 'sea-labs' },
    { text: 'MRI of the spine with and without contrast', nodeId: 'sea-mri' },
    { text: 'Neurologic deficit or sepsis: antibiotics now and spine surgery now', nodeId: 'sea-emergent' },
];
export const SPINAL_EPIDURAL_ABSCESS_NODES = [
    {
        id: 'sea-start',
        type: 'question',
        module: 1,
        title: 'Spinal Epidural Abscess and Osteomyelitis',
        body: `**Risk factors** [1][3]
• Injection drug use, alcohol use disorder
• Diabetes, kidney failure, HIV, cancer, immunosuppression
• Recent spine procedure, surgery or trauma
• Indwelling central catheter, recent bacteremia
• Older age

**Do not wait for the triad.** Back pain, fever and deficit occur together in only 10% to 13% of epidural abscesses [1]. Fever is present in no more than 45% of bacterial vertebral osteomyelitis [2].

**Examine** strength, sensory level, reflexes, rectal tone, perianal sensation and post-void residual. Percuss the whole spine.`,
        citation: [1, 2, 3],
        options: [
            { label: 'Neurologic deficit, sepsis or instability', next: 'sea-emergent', urgency: 'critical' },
            { label: 'Spine pain with fever or a risk factor, intact and stable', next: 'sea-labs', urgency: 'urgent' },
        ],
        summary: 'Spine pain plus a risk factor needs a workup, even with no fever and a normal neuro exam.',
    },
    {
        id: 'sea-emergent',
        type: 'info',
        module: 2,
        title: 'Deficit or Sepsis: Treat Now',
        body: `• Two sets of blood cultures, then antibiotics immediately [2][3]
• Call spine surgery before the MRI is done [3]
• Emergency MRI; transfer if unavailable
• Septic: [Sepsis Management](#/tree/sepsis)
• Saddle anesthesia or retention: [Cauda Equina Syndrome](#/tree/cauda-equina)

Recovery after surgery is less likely once weakness has lasted more than 24 to 36 hours. [1]`,
        citation: [1, 2, 3],
        next: 'sea-mri',
        safetyLevel: 'critical',
        summary: 'Cultures, antibiotics, spine surgery and MRI in parallel. Weakness is time-critical.',
    },
    {
        id: 'sea-labs',
        type: 'info',
        module: 2,
        title: 'Labs and Cultures',
        body: `• Two sets of aerobic and anaerobic blood cultures: organism found in about half [1][2]
• ESR and CRP: ESR 20 mm/h or higher in at least 94% of epidural abscesses, but not specific [1]
• CBC: white count may be normal [1]
• Fungal cultures or Brucella serology when exposure or host risk fits [2]

Look for a source: endocarditis, skin, urine, lines. [Infective Endocarditis](#/tree/infectious-endocarditis)`,
        citation: [1, 2],
        next: 'sea-mri',
        summary: 'Blood cultures, ESR and CRP. A normal white count does not reassure.',
    },
    {
        id: 'sea-mri',
        type: 'question',
        module: 2,
        title: 'MRI Result',
        body: `**MRI with and without gadolinium** is the test of choice [1][2]. Image the whole spine when pain does not localize, there is bacteremia, or the level does not match the exam.

For vertebral osteomyelitis, MRI is 97% sensitive and 93% specific [3].

**MRI not possible:** CT myelogram for epidural abscess [1]; CT, bone scan or PET for osteomyelitis [2].`,
        citation: [1, 2, 3],
        options: [
            { label: 'Epidural abscess', next: 'sea-abscess', urgency: 'critical' },
            { label: 'Discitis or osteomyelitis without epidural abscess', next: 'sea-nvo', urgency: 'urgent' },
            { label: 'No spine infection', next: 'sea-negative' },
        ],
        summary: 'MRI with and without contrast. Image the whole spine if the level is unclear.',
    },
    {
        id: 'sea-abscess',
        type: 'question',
        module: 3,
        title: 'Epidural Abscess on MRI',
        body: `Every epidural abscess needs a spine surgery consult and admission.

**Operate for** significant or worsening deficit, pain not controlled with treatment, spinal instability or poor response to antibiotics [1].`,
        citation: [1],
        options: [
            { label: 'Deficit, sepsis or instability', next: 'sea-surgery', urgency: 'critical' },
            { label: 'Neurologically intact and stable', next: 'sea-intact', urgency: 'urgent' },
        ],
        summary: 'Spine surgery for every epidural abscess. A deficit or instability means operate now.',
    },
    {
        id: 'sea-surgery',
        type: 'result',
        module: 4,
        title: 'Emergency Decompression',
        body: `• Spine surgery now; transfer if not available
• ICU or step-down with neuro checks every hour
• Keep NPO, check coagulation, reverse anticoagulation: [Anticoagulation Reversal](#/tree/anticoag-reversal)
• Send operative specimens for culture and pathology [2]

Vancomycin dose: [drug card](#/drug/vancomycin/sepsis). Narrow to culture results.`,
        recommendation: 'Vancomycin plus cefepime now, and emergency spine surgery.',
        treatment: {
            firstLine: { drug: 'Vancomycin', dose: 'Weight-based, AUC-guided', route: 'IV', frequency: 'See drug card', duration: 'Set by ID after cultures' },
            adjunct: { drug: 'Cefepime', dose: '2 g', route: 'IV', frequency: 'Every 8 to 12 hours', duration: 'Set by ID after cultures', notes: 'Adds gram-negative coverage, including Pseudomonas.' },
            monitoring: 'Hourly neuro checks, vancomycin levels, renal function, follow cultures.',
        },
        confidence: 'definitive',
        citation: [1, 2, 3],
        safetyLevel: 'critical',
    },
    {
        id: 'sea-intact',
        type: 'result',
        module: 4,
        title: 'Intact Epidural Abscess',
        body: `• Cultures first, then start antibiotics without delay unless spine surgery plans aspiration right away
• Spine surgery decides between operation and medical therapy
• Admit to a monitored bed with frequent neuro checks
• **Any new weakness, numbness or retention: emergency surgery** [1]

Vancomycin dose: [drug card](#/drug/vancomycin/sepsis).`,
        recommendation: 'Admit on vancomycin plus cefepime with spine surgery and serial neuro checks.',
        treatment: {
            firstLine: { drug: 'Vancomycin', dose: 'Weight-based, AUC-guided', route: 'IV', frequency: 'See drug card', duration: 'Set by ID after cultures' },
            adjunct: { drug: 'Cefepime', dose: '2 g', route: 'IV', frequency: 'Every 8 to 12 hours', duration: 'Set by ID after cultures' },
            monitoring: 'Neuro checks, repeat MRI for any change, ESR and CRP, follow cultures.',
        },
        confidence: 'recommended',
        citation: [1, 2, 3],
        safetyLevel: 'warning',
    },
    {
        id: 'sea-nvo',
        type: 'result',
        module: 4,
        title: 'Vertebral Osteomyelitis or Discitis',
        body: `**Stable and neurologically intact:** hold empiric antibiotics until an organism is identified [2].
• Blood cultures, then image-guided biopsy if cultures do not give an organism [2]
• *S. aureus* bacteremia with matching MRI: biopsy not needed [2]

**Sepsis, instability or severe or progressive deficit:** start antibiotics while obtaining cultures, and call spine surgery [2].

**Empiric choice:** [vancomycin](#/drug/vancomycin/sepsis) plus a third or fourth generation cephalosporin [3].

Usual course is 6 weeks [2].`,
        recommendation: 'Admit. Get a microbiologic diagnosis before antibiotics if stable; treat now if septic or neurologically threatened.',
        confidence: 'recommended',
        citation: [2, 3],
        safetyLevel: 'warning',
    },
    {
        id: 'sea-negative',
        type: 'result',
        module: 4,
        title: 'No Spine Infection on MRI',
        body: `• Confirm the whole painful region was imaged with contrast
• Early infection with rising ESR or CRP and persistent pain: admit and repeat MRI
• Bacteremia or fever without a source still needs a workup
• Back to [Back Pain Hub](#/tree/back-pain-hub) or [Low Back Pain](#/tree/low-back-pain)

**Return for** fever, weakness, numbness, bladder or bowel change, or worsening pain.`,
        recommendation: 'Pursue another cause, and repeat imaging if pain and inflammatory markers persist.',
        confidence: 'consider',
        citation: [2],
    },
];
export const SPINAL_EPIDURAL_ABSCESS_NODE_COUNT = SPINAL_EPIDURAL_ABSCESS_NODES.length;
export const SPINAL_EPIDURAL_ABSCESS_MODULE_LABELS = [
    'Recognize',
    'Workup',
    'Management',
    'Disposition',
];
export const SPINAL_EPIDURAL_ABSCESS_CITATIONS = [
    { num: 1, text: 'Guy MA, Guy JS. A clinical review on spinal epidural abscess: epidemiology, pathophysiology, diagnosis, and management for emergency medicine and hospitalist physicians. HCA Healthc J Med. 2024;5(4):397-404.' },
    { num: 2, text: 'Berbari EF, Kanj SS, Kowalski TJ, et al. Executive summary: 2015 IDSA clinical practice guidelines for the diagnosis and treatment of native vertebral osteomyelitis in adults. Clin Infect Dis. 2015;61(6):859-863.' },
    { num: 3, text: 'Berbari EF, Kanj SS, Kowalski TJ, et al. 2015 IDSA clinical practice guidelines for the diagnosis and treatment of native vertebral osteomyelitis in adults (full text). Clin Infect Dis. 2015;61(6):e26-e46.' },
];
