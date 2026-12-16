// myMedKitt: Drug Packer/Stuffer (Adult, Emergency Medicine). First look -> Toxicity now -> Confirm and locate -> Get them out -> Consent and custody -> Disposition
// Reorganized 2026-12-16 from the original 40-node build: no clinical content added or changed. Every statement, number and citation comes from the prior tree, its info pages or the packet-clearance calculator.
// The airport teaching case moved to the info page drug-packer-stuffer-case. The radiology figures also live on drug-packer-stuffer-imaging with an Image Credits list.
// Citation 22 (a poison-control phone number) was removed from the reference list: the number stays in the text of the first-look and calculator pages.
export const DRUG_PACKER_STUFFER_CITATIONS = [
    {
        "num": 1,
        "text": "MSD Manual Professional · Body packing and stuffing https://www.msdmanuals.com/professional/special-subjects/illicit-drugs-and-intoxicants/body-packing-and-body-stuffing"
    },
    {
        "num": 2,
        "text": "RCEM · Management of suspected internal drug trafficking, 2020 (UK clinical guidance) https://rcem.ac.uk/wp-content/uploads/2021/10/Management_of_Suspected_Internal_Drug_Trafficker_December_2020.pdf"
    },
    {
        "num": 3,
        "text": "ESGE · Foreign bodies and packet retrieval, recommendation 6 https://pubmed.ncbi.nlm.nih.gov/26862844/"
    },
    {
        "num": 4,
        "text": "AHA · Life-threatening poisoning and resuscitation, 2025 https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-and-pediatric-special-circumstances-of-resuscitation"
    },
    {
        "num": 5,
        "text": "Utah Poison Control · Body stuffers only https://poisoncontrol.utah.edu/sites/g/files/zrelqx281/files/media/documents/2024/FF-BodyStuffers_042723_NEW.pdf"
    },
    {
        "num": 6,
        "text": "Chao et al. · US ED patients in custody, 2024 https://pmc.ncbi.nlm.nih.gov/articles/PMC10960077/"
    },
    {
        "num": 7,
        "text": "Merck Manual · Cocaine toxicity https://www.merckmanuals.com/professional/special-subjects/illicit-drugs-and-intoxicants/cocaine"
    },
    {
        "num": 8,
        "text": "DailyMed · Lorazepam injection, adult status https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4084fa74-9fd2-45ef-9d56-27bfa31d4e46"
    },
    {
        "num": 9,
        "text": "DailyMed · Naloxone injection https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=21d20dff-6efe-481e-a5a0-9c80ded73ca9"
    },
    {
        "num": 10,
        "text": "CT with and without oral contrast in packers and stuffers https://pubmed.ncbi.nlm.nih.gov/26065361/"
    },
    {
        "num": 11,
        "text": "Shahnazi et al. · Body Packing and Its Radiologic Manifestations, 2011 https://brieflands.com/journals/ijradiology/articles/75117"
    },
    {
        "num": 12,
        "text": "de Bakker et al. · Indications for surgery and operative techniques https://pmc.ncbi.nlm.nih.gov/articles/PMC3224221/"
    },
    {
        "num": 13,
        "text": "AACT/EAPCCT · Whole-bowel irrigation position paper https://pubmed.ncbi.nlm.nih.gov/25511637/"
    },
    {
        "num": 14,
        "text": "Austin Health · Whole bowel irrigation protocol, 2024 https://www.austin.org.au/Assets/Files/WBI%20Guideline%20V4%2012-2024.pdf"
    },
    {
        "num": 15,
        "text": "Management of Body Packers in the Emergency Department · Oil cathartics https://doi.org/10.1177/102490790501200203"
    },
    {
        "num": 16,
        "text": "ACEP · The four abilities of capacity https://www.acep.org/geriatrics/newsroom/newsroom-articles/dec2019/the-capacity-to-understand-capacity/"
    },
    {
        "num": 17,
        "text": "AMA Code of Medical Ethics · Informed consent and emergencies https://code-medical-ethics.ama-assn.org/ethics-opinions/informed-consent"
    },
    {
        "num": 18,
        "text": "Moreira et al. · Cocaine stuffing observation study https://pubmed.ncbi.nlm.nih.gov/20825819/"
    },
    {
        "num": 19,
        "text": "ACEP Toxicology Section · Asymptomatic adult opioid stuffers https://www.acep.org/toxicology/newsroom/Oct2020/passing-the-time-after-opioid-stuffing-in-asymptomatic-adults/"
    },
    {
        "num": 20,
        "text": "Prospective residual packet study in 138 cocaine packers https://pubmed.ncbi.nlm.nih.gov/23508274/"
    },
    {
        "num": 21,
        "text": "US poison-center analysis · Body stuffing outcomes, 2026 https://pubmed.ncbi.nlm.nih.gov/42720310/"
    },
    {
        "num": 23,
        "text": "ASAM/AAAP · Stimulant intoxication and agitation https://pmc.ncbi.nlm.nih.gov/articles/PMC11105801/"
    }
];
export const DRUG_PACKER_STUFFER_MODULE_LABELS = [
    'First Look',
    'Toxicity Now',
    'Confirm and Locate',
    'Get Them Out',
    'Consent and Custody',
    'Disposition',
];
export const DRUG_PACKER_STUFFER_CRITICAL_ACTIONS = [
    { text: 'A toxic packer is a leaking packer until proven otherwise: call surgery, anesthesia and toxicology now. A soft abdomen cannot exclude leakage', nodeId: 'drug-packer-stuffer-tox' },
    { text: 'Severe cocaine toxicity in a packer requires emergent operative removal. Do not delay the OR for repeat imaging or a drug screen', nodeId: 'dps-surgery' },
    { text: 'Opioid hypoventilation: ventilate immediately and give naloxone. Prepare for recurrent toxicity', nodeId: 'dps-opioid' },
    { text: 'Stimulant toxicity: IV benzodiazepines, active cooling and IV fluids as indicated', nodeId: 'dps-stimulant' },
    { text: 'Never use mineral oil or oil-based laxatives. Hold whole-bowel irrigation after gastric bypass or with other surgically altered GI anatomy, and for any suspected leak, obstruction or perforation', nodeId: 'dps-wbi' },
    { text: 'A negative scan cannot clear a stuffer, and no fixed interval clears a packer', nodeId: 'dps-setting' },
    { text: 'Custody alone does not transfer medical decision-making authority to officers: assess capacity for this decision', nodeId: 'dps-capacity' },
];
export const DRUG_PACKER_STUFFER_NODES = [
    // ------------------------------------------------------------------ Module 1: First look
    {
        id: 'drug-packer-stuffer-start',
        type: 'question',
        module: 1,
        title: 'Drug Packer/Stuffer • Adult',
        body: `[Steps Summary](#/info/drug-packer-stuffer-steps)

**Definitions**
• **Packer** • Numerous similar, deliberately wrapped packets. Large cumulative dose.
• **Stuffer** • Usually fewer, poorly wrapped or loose drugs, hurried ingestion.
• **Pusher** • Rectal or vaginal concealment.

**Unclear or mixed exposure**
Use the higher-risk pathway until quantity, route and packaging are clear. Monitor closely. Escalate immediately for toxicity or abdominal findings.

**Ask privately**
(professional interpreter; record who supplied each fact): route, timing, substances, quantity, damaged packets, co-ingestions, vomiting, stool passage, pain, prior GI surgery and coercion.

US Poison Control 1-800-222-1222.`,
        options: [
            { label: 'Toxic now', description: 'Agitation, seizure, hyperthermia, arrhythmia or opioid toxidrome', next: 'drug-packer-stuffer-tox', urgency: 'critical' },
            { label: 'Packer', description: 'Planned ingestion of wrapped packets, currently well', next: 'dps-packer-ct', urgency: 'urgent' },
            { label: 'Stuffer', description: 'Hurried ingestion of loose or poorly wrapped drugs', next: 'dps-stuffer', urgency: 'urgent' },
            { label: 'Pusher', description: 'Rectal or vaginal insertion', next: 'dps-pusher', urgency: 'urgent' },
            { label: 'Unclear or mixed exposure', description: 'Use the higher-risk (packer) pathway', next: 'dps-packer-ct', urgency: 'urgent' },
            { label: 'Brought in by police or customs', description: 'Consent, capacity and privacy', next: 'dps-capacity' },
        ],
        citation: [1, 2, 3, 4, 5, 6],
        summary: 'A toxic packer goes to surgery while you resuscitate; otherwise sort packer, stuffer or pusher.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { kind: 'info', id: 'drug-packer-stuffer-steps', label: 'Steps summary' },
            { kind: 'tree', id: 'unknown-ingestion-hub', label: 'Unknown ingestion' },
        ],
    },
    // ------------------------------------------------------------------ Module 2: Toxicity now
    {
        id: 'drug-packer-stuffer-tox',
        type: 'question',
        module: 2,
        title: 'Toxic now: call surgery, resuscitate',
        body: `**Known packer with seizure, hyperthermia or severe agitation?**
Call emergency surgery, anesthesia and medical toxicology **now**. Treat as packet rupture while resuscitating. A soft abdomen cannot exclude leakage.

• **Severe cocaine toxicity in a confirmed packer requires immediate operative removal.** If unavailable, activate emergency transfer with critical care transport now. Continue resuscitation during transfer.
• NPO. Defer enteral decontamination in severe toxicity. Do not delay the OR for repeat imaging or a drug screen.

**ABCs and monitoring**
Oxygen as indicated, suction and bag-mask ventilation ready. Establish IV access. Continuous ECG and SpO₂, waveform capnography for hypoventilation or sedation, serial BP, core temperature, glucose and mental status. Intubate for failing ventilation, loss of airway protection or refractory seizures.`,
        options: [
            { label: 'Stimulant', description: 'Hot, agitated, hypertensive', next: 'dps-stimulant', urgency: 'critical' },
            { label: 'Opioid', description: 'Slow or absent respirations', next: 'dps-opioid', urgency: 'critical' },
            { label: 'Mixed or uncertain syndrome', description: 'Treat opioid hypoventilation and stimulant toxicity as present', next: 'dps-mixed', urgency: 'critical' },
        ],
        citation: [1, 2, 3, 4, 5, 7],
        summary: 'Immediate: surgery, anesthesia, medical toxicology, treat as packet rupture, NPO, defer enteral decontamination',
        safetyLevel: 'critical',
        calculatorLinks: [{ kind: 'info', id: 'drug-packer-stuffer-stop', label: 'Safety checks' }],
    },
    {
        id: 'dps-mixed',
        type: 'question',
        module: 2,
        title: 'Mixed or uncertain syndrome',
        body: `Support airway and circulation. Check glucose, core temperature and ECG.

Treat opioid hypoventilation and stimulant toxicity as present. A mixed ingestion may change rapidly.

Call Poison Control, surgery for a suspected packer leak and ICU for severe toxicity.`,
        options: [
            { label: 'Slow or absent respirations', description: 'Opioid steps', next: 'dps-opioid', urgency: 'critical' },
            { label: 'Hot, agitated, hypertensive', description: 'Stimulant steps', next: 'dps-stimulant', urgency: 'critical' },
        ],
        citation: [1, 2, 3, 4, 5, 7, 9, 23],
        summary: 'Resus: support airway, support circulation, check glucose, check core temperature, check ECG, treat both syndromes',
        safetyLevel: 'critical',
    },
    {
        id: 'dps-stimulant',
        type: 'question',
        module: 2,
        title: 'Stimulant: hot, agitated, hypertensive',
        body: `Stimulant toxicity → IV benzodiazepines, active cooling and IV fluids as indicated.

Give escalating IV benzodiazepines to control agitation and muscle activity. Titrate promptly to calm and control of muscle activity under continuous respiratory and hemodynamic monitoring. Prepare to assist ventilation.

Escalate immediately for refractory agitation, hyperthermia or seizures. Use the seizure pathway for status.`,
        options: [
            { label: 'Seizure', description: 'Convulsive status', next: 'dps-seizure', urgency: 'critical' },
            { label: 'Hyperthermia', description: 'Cooling and muscle activity', next: 'dps-heat', urgency: 'critical' },
            { label: 'Hypertensive emergency, wide-complex tachycardia or arrest', next: 'dps-cv', urgency: 'critical' },
            { label: 'Controlled: workup and OR handoff', next: 'dps-workup' },
        ],
        citation: [1, 2, 4, 5, 7, 8, 23],
        summary: 'Resus: IV benzodiazepines, active cooling, IV fluids, continuous respiratory and hemodynamic monitoring',
        safetyLevel: 'critical',
    },
    {
        id: 'dps-opioid',
        type: 'question',
        module: 2,
        title: 'Opioid: slow or absent respirations',
        body: `Hypoventilation → ventilate immediately and give [naloxone](#/drug/naloxone/opioid toxicity). Prepare for recurrent toxicity.

Open the airway and provide bag-mask ventilation immediately. For severe respiratory depression give [naloxone](#/drug/naloxone/opioid toxicity) 0.4–2 mg IV, repeating every 2–3 minutes as needed to restore ventilation. Titrate to breathing.

Recurrent depression may require infusion or intubation and ICU. In a packer engage surgery immediately even after response. If pulseless, prioritize CPR and ACLS.`,
        options: [
            { label: 'Also hot, agitated, hypertensive', description: 'Stimulant steps', next: 'dps-stimulant', urgency: 'critical' },
            { label: 'Breathing restored: workup and OR handoff', next: 'dps-workup' },
        ],
        citation: [1, 2, 3, 4, 5, 9],
        summary: 'Open airway → bag-mask ventilate → naloxone 0.4–2 mg IV → repeat every 2–3 minutes to breathing',
        safetyLevel: 'critical',
    },
    {
        id: 'dps-seizure',
        type: 'info',
        module: 2,
        title: 'Seizure: convulsive status',
        body: `Adult [lorazepam](#/drug/lorazepam/status epilepticus) 4 mg IV over 2 minutes with respiratory support available.

If seizures persist or recur, escalate immediately per status protocol. No routine additional seizure dose once stopped.`,
        next: 'dps-workup',
        citation: [4, 8, 23],
        summary: 'Give lorazepam 4 mg IV over 2 minutes with respiratory support; escalate per status protocol if seizures persist.',
        calculatorLinks: [{ kind: 'tree', id: 'seizure-hub', label: 'Seizure management' }],
        safetyLevel: 'critical',
    },
    {
        id: 'dps-heat',
        type: 'info',
        module: 2,
        title: 'Hyperthermia: cooling',
        body: `Remove excess clothing, start rapid external cooling, suppress muscle activity and follow core temperature continuously.

Use evaporative cooling with fans and mist or immersion if safe. Avoid prolonged physical restraint without sedation.`,
        next: 'dps-workup',
        citation: [1, 4, 7, 23],
        summary: 'Resus: undress, rapid external cooling, suppress muscle activity, follow core temperature continuously',
        calculatorLinks: [{ kind: 'tree', id: 'hyperthermia-hub', label: 'Cooling principles', node: 'hyper-cooling' }],
        safetyLevel: 'critical',
    },
    {
        id: 'dps-cv',
        type: 'info',
        module: 2,
        title: 'Hypertension, vasospasm and wide-complex rhythms',
        body: `**Hypertensive emergency or vasospasm**
Persistent despite adequate sedation → titratable vasodilator such as IV nitrates or [phentolamine](#/drug/phentolamine/pheochromocytoma) with toxicology guidance. Avoid beta blockade in life-threatening cocaine poisoning. Evaluate ACS, aortic and neurologic emergencies.

**Wide-complex rhythm or arrest**
Wide-complex tachycardia or arrest from cocaine → consider IV [sodium bicarbonate](#/drug/sodium-bicarbonate/sodium channel blockade) with resuscitation. A QRS of 96 ms with sinus tachycardia alone does not warrant it. Follow ACLS for arrest.`,
        next: 'dps-workup',
        citation: [1, 2, 4, 7, 23],
        summary: 'Treat persistent hypertension with a titratable vasodilator, avoid beta blockade, consider bicarbonate for wide-complex rhythm.',
        safetyLevel: 'critical',
    },
    {
        id: 'dps-workup',
        type: 'question',
        module: 2,
        title: 'Workup and OR handoff',
        body: `Obtain ECG, glucose, electrolytes, renal function, CK, blood gas and lactate as indicated. Check for hyperkalemia, acidosis, rhabdomyolysis, AKI, aspiration and ischemia. Follow urine output and repeat abnormal tests.

Add troponin for cardiac concerns, pregnancy testing when relevant, and preoperative labs with type and screen. Avoid diagnostic anchoring on intoxication.

**OR handoff**
Include current airway status, response, core temperature, ECG, labs, last oral intake, CT images and capacity assessment.`,
        options: [
            { label: 'Packer with severe toxicity or suspected leak', description: 'Surgery now', next: 'dps-surgery', urgency: 'critical' },
            { label: 'Stuffer: treat the toxidrome', next: 'dps-stuffer', urgency: 'urgent' },
            { label: 'Stable after resuscitation: confirm and locate packets', next: 'dps-packer-ct' },
        ],
        citation: [1, 2, 4, 7, 8, 23],
        summary: 'Workup: ECG, glucose, electrolytes, renal function, CK, blood gas, lactate, preoperative labs with type and screen',
    },
    // ------------------------------------------------------------------ Module 3: Confirm and locate
    {
        id: 'dps-packer-ct',
        type: 'question',
        module: 3,
        title: 'Packer: confirm and locate',
        body: `Numerous similar, deliberately wrapped packets. Large cumulative dose. Early surgery and toxicology involvement even if initially well. Verify complete passage.

**CT**
Discuss low-dose noncontrast CT abdomen/pelvis with radiology. Avoid routine oral contrast. Suspected ischemia, obstruction or perforation may require IV contrast. Call surgery first if unstable.

**Abdominal pain or failure to progress**
New pain, vomiting, distention, obstipation, tenderness, GI bleeding or peritonitis warrants immediate surgical assessment. Consider obstruction, ischemia and perforation. Hold irrigation. Obtain contrast CT for complications if stable and it will not delay surgery.

Image credits: [Imaging atlas](#/info/drug-packer-stuffer-imaging).`,
        images: [
            {
                src: 'images/drug-packer-stuffer/fig5.jpg',
                alt: 'Radiograph and axial CT',
                caption: 'Compare the repeated oval shadows on radiograph A with the sharply outlined packets on axial CT images B and C. Shape and distribution suggest packing. The images alone cannot establish wrapper integrity. Fig. 5 · Shahnazi, Sanei Taheri & Pourghorban, Iran J Radiol 2011. © 2011 Tehran University of Medical Sciences and Iranian Society of Radiology. CC BY 4.0 · Unmodified.',
            },
            {
                src: 'images/drug-packer-stuffer/fig2.jpg',
                alt: 'Abdominal radiograph · Packet burden',
                caption: 'Multiple similar rounded opacities extend through the abdomen. This conspicuous example illustrates a positive film. A normal film cannot exclude retained packets. Fig. 2 · Shahnazi, Sanei Taheri & Pourghorban, Iran J Radiol 2011. © 2011 Tehran University of Medical Sciences and Iranian Society of Radiology. CC BY 4.0 · Unmodified.',
            },
            {
                src: 'images/drug-packer-stuffer/fig7.jpg',
                alt: 'CT · Suspected packet opening',
                caption: 'The authors describe irregular dense material mixed with bowel contents from opened opium packets. This appearance is nonspecific. Treat a clinical leak even without visible disruption. Fig. 7 · Shahnazi, Sanei Taheri & Pourghorban, Iran J Radiol 2011. © 2011 Tehran University of Medical Sciences and Iranian Society of Radiology. CC BY 4.0 · Unmodified.',
            },
        ],
        options: [
            { label: 'Suspected rupture, obstruction, perforation or abdominal findings', description: 'Surgery now', next: 'dps-surgery', urgency: 'critical' },
            { label: 'Packets confirmed, patient stable and well', description: 'Irrigation or observation', next: 'dps-wbi', urgency: 'urgent' },
        ],
        citation: [1, 2, 3, 5, 6, 10, 11, 12],
        summary: 'Discuss low-dose noncontrast CT with radiology; any pain, vomiting or distention needs immediate surgical assessment.',
        safetyLevel: 'critical',
        calculatorLinks: [{ kind: 'info', id: 'drug-packer-stuffer-imaging', label: 'Imaging atlas' }],
    },
    {
        id: 'dps-stuffer',
        type: 'question',
        module: 3,
        title: 'Stuffer: treat the toxidrome, do not clear by scan',
        body: `Usually fewer, poorly wrapped or loose drugs. Leakage may occur early or be delayed. Monitor for toxicity regardless of imaging. Treat the toxidrome. A stuffer does not automatically require laparotomy.

Small packets can be missed by CT and X-ray. **A negative scan cannot clear a stuffer.** A positive urine screen cannot establish rupture.

New pain, vomiting, distention, obstipation, tenderness, GI bleeding or peritonitis warrants immediate surgical assessment. Hold irrigation.`,
        options: [
            { label: 'Symptoms or toxicity', description: 'Resuscitate', next: 'drug-packer-stuffer-tox', urgency: 'critical' },
            { label: 'Abdominal findings', description: 'Surgery now', next: 'dps-surgery', urgency: 'critical' },
            { label: 'Well so far', description: 'Charcoal and observation', next: 'dps-charcoal', urgency: 'urgent' },
        ],
        citation: [1, 2, 3, 5, 6, 10, 11],
        summary: 'Treat the toxidrome and monitor; a negative CT or X-ray never clears a stuffer.',
        safetyLevel: 'warning',
    },
    // ------------------------------------------------------------------ Module 4: Get them out
    {
        id: 'dps-surgery',
        type: 'result',
        module: 4,
        title: 'Surgery triggers and operative removal',
        body: `**Surgery triggers**
• New pain, vomiting, distention, obstipation, tenderness, GI bleeding or peritonitis. Consider obstruction, ischemia and perforation.
• A stable patient whose packets stop progressing: surgical review. Retention time alone does not dictate laparotomy.
• Severe stimulant toxicity in a packer means emergent operative removal.
• Any hold criterion for irrigation: do not start irrigation. Stop any ongoing irrigation. Reassess airway, perfusion and abdomen.

**GI tract**
Avoid routine endoscopic retrieval of swallowed drug packets. Instrumentation risks tearing the wrapper. Surgeons may explore the abdomen and use gastrotomy or enterotomy according to location, assess bowel viability and check for retained packets. Continue monitoring for ongoing absorption after removal.`,
        recommendation: 'Activate surgery now for suspected rupture, obstruction or perforation. Severe cocaine toxicity in a packer requires emergent operative removal.',
        confidence: 'definitive',
        citation: [1, 2, 3, 12, 13, 14, 15],
        summary: 'Call surgery now for rupture, obstruction, perforation or severe cocaine toxicity; avoid routine endoscopic retrieval.',
        safetyLevel: 'critical',
        calculatorLinks: [{ kind: 'info', id: 'drug-packer-stuffer-stop', label: 'Safety checks' }],
    },
    {
        id: 'dps-wbi',
        type: 'question',
        module: 4,
        title: 'Whole-bowel irrigation: eligibility',
        body: `**Hold whole-bowel irrigation after gastric bypass or with other surgically altered GI anatomy pending toxicology and surgical review.**

Hold for suspected leak, obstruction, perforation, ileus, persistent vomiting, instability, inability to cooperate or compromised airway without protection.

Never use mineral oil or oil-based laxatives. They can weaken latex. Avoid induced emesis and blind extraction.

Unknown or unsafe conditions: defer irrigation. Confirm airway safety, stable hemodynamics, GI function, consent and absence of toxicity with toxicology and surgery.`,
        options: [
            { label: 'Symptoms or any hold criterion', description: 'Do not start; surgery', next: 'dps-surgery', urgency: 'critical' },
            { label: 'Stable asymptomatic packer, no exclusions', description: 'Irrigation protocol', next: 'dps-wbi-run', urgency: 'urgent' },
            { label: 'Unknown or unsafe conditions', description: 'Defer irrigation; disposition', next: 'dps-setting' },
        ],
        citation: [1, 2, 3, 5, 13, 14, 15],
        summary: 'Hold irrigation after gastric bypass or for any leak, obstruction or vomiting; never use oil-based laxatives.',
        safetyLevel: 'critical',
    },
    {
        id: 'dps-wbi-run',
        type: 'info',
        module: 4,
        title: 'Stable asymptomatic packer: irrigation',
        body: `**Hold whole-bowel irrigation after gastric bypass or with other surgically altered GI anatomy pending toxicology and surgical review.**

**Irrigation**
1. Consider PEG-electrolyte lavage with toxicology after exclusions. Outcome benefit remains uncertain.
2. Austin Health protocol for adults uses 1–2 L/h via a confirmed NG or OG tube.
3. Elevate head ≥45°, provide 1:1 nursing, serial abdominal exams and check electrolytes every two hours.
4. Stop for vomiting, distention, absent sounds, toxicity or instability. Clear effluent alone cannot confirm packet clearance.`,
        next: 'dps-setting',
        citation: [1, 2, 3, 5, 13, 14, 15],
        summary: 'PEG-electrolyte lavage at 1–2 L/h by NG or OG tube, head up 45°, 1:1 nursing, electrolytes every two hours.',
        safetyLevel: 'warning',
    },
    {
        id: 'dps-charcoal',
        type: 'info',
        module: 4,
        title: 'Stuffer: charcoal, not routine irrigation',
        body: `Avoid routine irrigation for stuffers. Discuss single-dose [charcoal](#/drug/activated-charcoal/general decontamination) eligibility and monitored observation with Poison Control.

**Activated charcoal: limited role**
For a recent, potentially toxic ingestion by an alert, cooperative adult stuffer with intact airway and no GI contraindication, discuss a single 50 g oral dose with toxicology. Avoid if vomiting, sedated, at risk for seizure or aspiration, or surgery is imminent.

Multidose [charcoal](#/drug/activated-charcoal/general decontamination) cannot control ongoing packet leakage.`,
        next: 'dps-setting',
        citation: [1, 2, 3, 5, 13, 14, 15],
        summary: 'Skip routine irrigation; discuss one 50 g charcoal dose only for an alert, cooperative stuffer with toxicology.',
        safetyLevel: 'warning',
    },
    {
        id: 'dps-pusher',
        type: 'question',
        module: 4,
        title: 'Pusher: rectal or vaginal insertion',
        body: `Rectal or vaginal concealment can produce systemic toxicity or local injury. Confirm clinical indication and consent. Involve surgery or gynecology for unsafe or inaccessible removal.

**Removal**
1. Obtain consent for each step and offer a chaperone.
2. If medically indicated, only attempt removal when accessible and feasible without damaging the packet.
3. Avoid blind manipulation, squeezing or puncture.
4. Stop for resistance, pain, bleeding or uncertain location.
5. Involve surgery or gynecology early.

**Inserted packet or uncertain history**
Clarify route, retained packets, trauma and toxicity. Obtain specialist assessment. Observe longer for uncertainty. Use the packer pathway if a large retained load is possible.`,
        options: [
            { label: 'Symptoms or toxicity', description: 'Resuscitate', next: 'drug-packer-stuffer-tox', urgency: 'critical' },
            { label: 'Large retained load possible', description: 'Packer pathway', next: 'dps-packer-ct', urgency: 'urgent' },
            { label: 'Consent, refusal or custody', next: 'dps-capacity' },
            { label: 'Before discharge or custody transfer', next: 'drug-packer-stuffer-transfer' },
        ],
        citation: [1, 2, 3, 5, 6, 12],
        summary: 'Remove only with consent, when accessible and without damaging the packet; involve surgery or gynecology early.',
        safetyLevel: 'warning',
    },
    // ------------------------------------------------------------------ Module 5: Consent and custody
    {
        id: 'dps-capacity',
        type: 'question',
        module: 5,
        title: 'Consent and capacity in custody',
        body: `**Separate medical care from evidence collection**
Provide an appropriate medical screening exam and stabilize emergencies. Custody alone does not transfer medical decision-making authority to officers.

| Ability | Ask |
|---|---|
| Choice | “What do you want us to do?” |
| Understanding | “What could happen if a packet opens? What are your options?” |
| Appreciation | “How could that affect you personally if you leave now?” |
| Reasoning | “How are you weighing surgery or observation against refusing care?” |

Orientation alone is insufficient. Assess voluntariness, language barriers, coercion, intoxication, hypoxia, postictal state and sedation. Reassess when the decision or condition changes.`,
        options: [
            { label: 'Patient can decide and refuses', next: 'dps-refusal' },
            { label: 'Lacks capacity, or capacity uncertain', next: 'dps-nocapacity', urgency: 'urgent' },
            { label: 'Officer requests a search or evidence', next: 'dps-forensic' },
            { label: 'Privacy, restraints and documentation', next: 'dps-privacy' },
        ],
        citation: [6, 16, 17],
        summary: 'Custody is not consent: assess choice, understanding, appreciation and reasoning, and keep care separate from evidence.',
        safetyLevel: 'warning',
        calculatorLinks: [{ kind: 'tree', id: 'capacity-assessment', label: 'Capacity assessment' }],
    },
    {
        id: 'dps-refusal',
        type: 'info',
        module: 5,
        title: 'Capable patient refuses',
        body: `Respect an informed, voluntary refusal by a capable adult, subject to applicable law.

Explain sudden death, bowel injury, alternatives and consequences. Document teach-back, offer ongoing care and make a safe handoff. Declining one intervention does not decline all care.`,
        next: 'dps-privacy',
        citation: [6, 16, 17],
        summary: 'Respect an informed, voluntary refusal; explain the risks, document teach-back and offer ongoing care.',
    },
    {
        id: 'dps-nocapacity',
        type: 'info',
        module: 5,
        title: 'Lacks capacity or capacity uncertain',
        body: `**Immediate danger**
If delay threatens life or serious harm, capacity is absent and no authorized surrogate or applicable directive is available in time, provide necessary emergency care under local law and policy. Document urgency and attempts to reach a surrogate. Reassess and obtain ongoing consent as soon as possible.

**Time permits**
Correct reversible barriers, use an interpreter and reassess. Check directives and legally authorized surrogates. Consult ethics or legal counsel if unresolved. Defer nonurgent invasive procedures. Custody status does not make an officer the surrogate.`,
        next: 'dps-privacy',
        citation: [6, 16, 17],
        summary: 'Give emergency care under local law if delay threatens life; otherwise fix barriers, find a surrogate, consult ethics.',
        safetyLevel: 'warning',
    },
    {
        id: 'dps-forensic',
        type: 'info',
        module: 5,
        title: 'Officer requests a search or evidence',
        body: `Separate medical necessity from forensic goals. Do not perform a nonindicated, nonconsensual scan, cavity search, specimen collection or extraction solely at officer request. Route any warrant or court order to hospital legal counsel promptly to verify authority, scope and professional obligations. Continue medically necessary emergency care.

**Recovered packets**
Avoid handling or opening them. Keep bystanders away and involve designated hospital safety staff. Follow local handling and chain-of-custody policy. Never ask clinical staff to search stool for law enforcement.`,
        next: 'dps-privacy',
        citation: [6, 16, 17],
        summary: 'Refuse a nonindicated, nonconsensual scan or search at officer request; route warrants to hospital legal counsel.',
        safetyLevel: 'warning',
    },
    {
        id: 'dps-privacy',
        type: 'info',
        module: 5,
        title: 'Privacy, restraints and documentation',
        body: `Seek a private history outside officers’ hearing and request recording devices be turned off when safe. Explain limits of confidentiality. Ask officers to adjust restraints that interfere with care. Use the least restrictive safe measures. Screen privately for trafficking, threats and immediate safety needs.

Document objective findings, indications, consent or refusal, who was present and information disclosed. Share clinically necessary handoff information with receiving clinicians. Limit disclosure to officers to what is authorized or required. Route forensic requests through policy and counsel.`,
        next: 'dps-setting',
        citation: [6, 16, 17],
        summary: 'Take the history privately, limit restraints, document consent and disclose to officers only what is authorized.',
    },
    // ------------------------------------------------------------------ Module 6: Disposition
    {
        id: 'dps-setting',
        type: 'question',
        module: 6,
        title: 'Disposition: select the clinical course',
        body: `Do not use a stuffer observation interval to clear a packer. Any symptoms require immediate reassessment. No fixed interval clears a packer.

**Symptoms, toxicity or instability**
Severe toxicity, seizures, ventilatory support, ongoing antidote infusion or instability → ICU. Suspected cocaine packet rupture in a packer → OR now with ICU care afterward. Any symptoms require active reassessment and monitored treatment.`,
        options: [
            { label: 'Symptoms, toxicity or instability', description: 'Resuscitate; OR now if a packer is leaking', next: 'drug-packer-stuffer-tox', urgency: 'critical' },
            { label: 'Asymptomatic packer', next: 'dps-packer-clear', urgency: 'urgent' },
            { label: 'Always asymptomatic stuffer', next: 'dps-stuffer-obs', urgency: 'urgent' },
            { label: 'Symptoms resolved after treatment', next: 'dps-resolved', urgency: 'urgent' },
            { label: 'Inserted packet or uncertain history', next: 'dps-pusher' },
        ],
        citation: [1, 2, 3, 5, 18, 19, 20, 21],
        summary: 'No interval clears a packer; symptoms mean ICU or OR, otherwise pick the exposure type below.',
        safetyLevel: 'critical',
        calculatorLinks: [{ kind: 'calculator', id: 'packet-clearance', label: 'Pre-transfer checklist' }],
    },
    {
        id: 'dps-packer-clear',
        type: 'info',
        module: 6,
        title: 'Asymptomatic packer: confirm clearance',
        body: `**Proposed conservative US pathway**
Monitored hospital care with ready surgical access until clearance. Serial vitals, abdominal exams and clinical passage history.

Confirm clearance with radiology, generally low-dose noncontrast CT before release. In a prospective study, 14 of 138 cocaine packers still had one packet on CT after two packet-free stools. At least one radiograph reader missed the retained packet in 10 of those 14 patients. Reconsult surgery for stalled transit.`,
        next: 'drug-packer-stuffer-transfer',
        citation: [1, 2, 3, 5, 18, 19, 20, 21],
        summary: 'Keep monitored with surgical access and confirm clearance on CT, since packets can persist after two clear stools.',
        safetyLevel: 'warning',
    },
    {
        id: 'dps-stuffer-obs',
        type: 'question',
        module: 6,
        title: 'Always asymptomatic stuffer: observation',
        body: `Use at least 12 monitored hours from ED assessment as the conservative working plan.

Continuous ECG, SpO₂ and capnography. Confirm timing with Poison Control. Routine proof of packet passage is unnecessary for an unequivocal stuffer who remains well and meets all other criteria.`,
        options: [
            { label: 'Why 6, 8 or 12 hours?', description: 'Sources and extensions', next: 'dps-time' },
            { label: 'Before discharge or custody transfer', next: 'drug-packer-stuffer-transfer' },
        ],
        citation: [1, 2, 3, 5, 18, 19, 20, 21],
        summary: 'Observe at least 12 monitored hours from ED assessment with ECG, SpO₂ and capnography; confirm timing with Poison Control.',
        safetyLevel: 'warning',
        calculatorLinks: [{ kind: 'calculator', id: 'packet-clearance', label: 'Pre-transfer checklist' }],
    },
    {
        id: 'dps-time',
        type: 'info',
        module: 6,
        title: 'Asymptomatic stuffers: why 6, 8 or 12 hours',
        body: `| Interval | Basis |
|---|---|
| 6 h | Selected cocaine cohorts and ACEP opioid commentary support six hours in some asymptomatic adults. A 2026 US poison-center review reported two initially asymptomatic patients among 94 total cases who developed symptoms beyond six hours after ED presentation. |
| 8 h | RCEM recommends eight hours after ingestion for asymptomatic stuffers and pushers. |
| 12 h | Utah Poison Control recommends at least 12 hours of continuous monitoring for entirely asymptomatic stuffers. This conservative approach uses 12 monitored hours starting at ED assessment. Obtain individualized Poison Control advice. |

Extend observation or admit for uncertain timing, mixed or long-acting drugs, unreliable history, impaired GI motility, concerning packaging, inadequate monitoring or difficult access to emergency care. Any symptoms require reassessment. No fixed interval clears a packer.`,
        next: 'drug-packer-stuffer-transfer',
        citation: [1, 2, 5, 18, 19, 21],
        summary: 'Observe 6, 8 or 12 hours by source; extend for uncertain timing, mixed drugs or poor access to care.',
    },
    {
        id: 'dps-resolved',
        type: 'info',
        module: 6,
        title: 'Symptoms resolved after treatment',
        body: `The asymptomatic observation rule does not apply. Continue monitored care until sustained recovery beyond the treatment effect.

Assess recurrence risk with toxicology. Admit after significant toxicity or recurrent symptoms. Verify packer clearance independently.`,
        next: 'drug-packer-stuffer-transfer',
        citation: [1, 2, 3, 5, 18, 19, 20, 21],
        summary: 'Keep monitoring past the treatment effect, assess recurrence risk with toxicology and verify packer clearance.',
        safetyLevel: 'warning',
    },
    {
        id: 'drug-packer-stuffer-transfer',
        type: 'result',
        module: 6,
        title: 'Before discharge or custody transfer',
        body: `• Exposure classified and required monitoring completed with toxicology input.
• Sustained normal mentation, ventilation, temperature and vital signs. No concerning abdominal symptoms or complications.
• Packer clearance documented if applicable. No unresolved retained-packet concern.
• Capacity, safe receiving environment, observer, transport and access to emergency care confirmed.

Give verbal instructions to the patient and direct handoff to receiving medical staff. Describe timing, remaining risks, reassessments, follow-up and access to EMS. Provide [naloxone](#/drug/naloxone/opioid toxicity) and observer training if opioid exposure is possible. An unmonitored cell is unsafe while monitoring is needed.

**Immediate EMS return**
For sedation, slow breathing, agitation, sweating, fever, seizure, chest or abdominal pain, vomiting, distention, bleeding or collapse. Monitor for recurrent toxicity after apparent improvement.`,
        recommendation: 'Confirm the disposition with toxicology and hand off directly to the receiving medical staff. This checklist cannot authorize discharge.',
        confidence: 'recommended',
        citation: [1, 2, 5, 6, 19, 20],
        summary: 'Before release confirm classification, monitoring, clearance, capacity and safe receiving; give instructions and EMS return precautions.',
        calculatorLinks: [{ kind: 'calculator', id: 'packet-clearance', label: 'Pre-transfer checklist' }],
    },
];
