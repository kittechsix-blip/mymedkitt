// MedKitt — Pneumothorax POCUS Consult
// Technique → Lung Sliding → A' Profile → Lung Point → Management
// 4 modules: POCUS Technique → Findings Interpretation → Pneumothorax Confirmation → Management
// 13 nodes total.
export const PNEUMOTHORAX_CRITICAL_ACTIONS = [
    { text: 'Suspected tension PTX: immediate finger thoracostomy, 4th/5th ICS mid-axillary line, by trained clinician; needle fallback if delayed', nodeId: 'needle-decompression' },
    { text: 'Asymptomatic / minimally symptomatic PSP: conservative management is first-line REGARDLESS of size (ERS/EACTS/ESTS 2024, BTS 2023)', nodeId: 'small-ptx' },
    { text: 'Symptomatic PSP requiring intervention: needle aspiration PREFERRED over chest tube (ERS 2024 strong recommendation)', nodeId: 'large-ptx' },
    { text: 'If chest drain used for PSP: small-bore pigtail (<14 Fr); large-bore (>28 Fr) only for SSP with hemothorax/air leak', nodeId: 'large-ptx' },
    { text: 'Lung point on POCUS is pathognomonic for PTX (100% specificity)', nodeId: 'confirmed-ptx' },
    { text: 'Normal lung sliding, B-lines, or seashore sign excludes PTX (NPV >99%)', nodeId: 'normal-findings' },
    { text: 'Do NOT delay decompression for imaging if tension suspected', nodeId: 'needle-decompression' },
    { text: 'Occult PTX on POCUS requires chest tube if positive pressure ventilation planned', nodeId: 'trauma-efast' },
];
export const PNEUMOTHORAX_NODES = [
    // =====================================================================
    // MODULE 1: POCUS INDICATION & TECHNIQUE
    // =====================================================================
    {
        id: 'pneumothorax-start',
        type: 'info',
        module: 1,
        title: 'POCUS for Pneumothorax',
        body: 'Point-of-care ultrasound (POCUS) is highly sensitive and specific for pneumothorax detection, especially in supine trauma patients. Can detect as little as **20-50 mL of air**.\n\n**Indications:**\n• Chest trauma\n• Sudden dyspnea\n• Pleuritic chest pain\n• Decreased breath sounds\n• Subcutaneous emphysema\n• Post-procedure evaluation',
        citation: [1, 2],
        next: 'pocus-technique',
        summary: 'POCUS detects 20-50 mL air — indicated for chest trauma, sudden dyspnea, decreased breath sounds',
        skippable: true,
    },
    {
        id: 'pocus-technique',
        type: 'info',
        module: 1,
        title: 'POCUS Technique',
        body: '**Probe:** High-frequency linear probe\n\n**Position:** Scan anterior chest at **2nd-4th intercostal spaces**, mid-clavicular line\n\n**Steps:**\n1. Compare bilateral lung sliding\n2. Use **M-mode** to confirm findings\n3. Look for lung point if no sliding\n\n**Tip:** In trauma, this is part of the **eFAST** exam. Supine position — air rises anteriorly.',
        citation: [2, 3],
        images: [{ src: 'images/pneumothorax/us-anatomy.png', alt: 'Ultrasound of the anterior chest wall labeling skin and muscle, both ribs and their shadows, intercostal muscle and the visceral-parietal pleural interface (VPPI)', caption: 'Normal pleural anatomy: Ribs cast acoustic shadows. The VPPI (pleural line) is visible between rib shadows. Normal lung sliding occurs at the pleural line.', uncapped: true },
            { src: 'images/pneumothorax/us-anatomy.jpg', alt: 'Anatomic rendering of the chest wall layers labeling skin and muscle, ribs, rib shadows, intercostal muscle and the pleura (VPPI)', caption: 'Chest wall anatomy matching the lung ultrasound view: ribs, rib shadows, intercostal muscle and pleural line (VPPI). Normal lung sliding occurs at the pleural line.', uncapped: true }],
        next: 'lung-sliding-assessment',
        summary: 'Linear probe at 2nd-4th ICS MCL, M-mode confirmation, part of eFAST in trauma',
        skippable: true,
    },
    // =====================================================================
    // MODULE 2: FINDINGS INTERPRETATION
    // =====================================================================
    {
        id: 'lung-sliding-assessment',
        type: 'question',
        module: 2,
        title: 'Lung Sliding Present?',
        body: 'Assess for **lung sliding** — the shimmering movement of the visceral pleura against the parietal pleura during respiration.\n\nAlso look for:\n• **Comet tail artifacts** (B-lines)\n• **Seashore sign** on M-mode (normal)\n• **Barcode/stratosphere sign** on M-mode (abnormal)',
        citation: [2, 3],
        images: [{ src: 'images/pneumothorax/b-lines.png', alt: 'B-lines on lung ultrasound — comet tail artifacts', caption: 'B-lines (comet tail artifacts): vertical hyperechoic lines from pleural surface. Presence of B-lines EXCLUDES pneumothorax — cannot have interstitial edema without pleural contact.' }],
        options: [
            {
                label: 'Lung Sliding Present',
                description: 'Normal sliding, comet tails, or seashore sign on M-mode',
                next: 'normal-findings',
            },
            {
                label: 'Absent Lung Sliding',
                description: 'No sliding, barcode/stratosphere sign on M-mode',
                next: 'stratosphere-sign',
            },
            {
                label: 'Trauma Patient — eFAST',
                description: 'Evaluate as part of extended FAST exam',
                next: 'trauma-efast',
            },
        ],
        summary: 'Lung sliding + B-lines = no PTX; absent sliding + barcode sign = possible PTX, find lung point',
    },
    {
        id: 'normal-findings',
        type: 'result',
        module: 2,
        title: 'Normal: Pneumothorax Excluded',
        body: '**Lung sliding, comet tails, and B-lines exclude pneumothorax** at the scanned locations.\n\n**Negative predictive value >99%**\n\nIf clinical suspicion persists despite normal POCUS:\n• Scan additional rib spaces\n• Consider CT chest\n• Repeat imaging if symptoms change',
        citation: [2, 4],
        confidence: 'definitive',
    },
    // =====================================================================
    // MODULE 3: PNEUMOTHORAX CONFIRMATION
    // =====================================================================
    {
        id: 'stratosphere-sign',
        type: 'info',
        module: 3,
        title: 'Abnormal: Stratosphere Sign',
        body: 'Absent lung sliding with **stratosphere sign** on M-mode (barcode sign) suggests pneumothorax.\n\n**Important:** Absent sliding alone is not diagnostic — can also be seen in:\n• Mainstem intubation\n• Pleural adhesions\n• Apnea\n• Severe ARDS\n\nCheck **multiple rib spaces** and look for the **lung point**.',
        citation: [2, 3],
        images: [{ src: 'images/pneumothorax/m-mode-barcode-v1.png', alt: 'M-mode side by side: normal lung with the seashore sign and pneumothorax with the barcode (stratosphere) sign, under B-mode views with the M-mode line at the pleura', caption: 'Barcode/stratosphere sign: horizontal parallel lines throughout the M-mode image, replacing the normal seashore sign and indicating absent lung sliding. Suggests but does not confirm PTX; look for lung point.' },
            { src: 'images/pneumothorax/m-mode-barcode-v2.png', alt: 'M-mode side by side: seashore sign in normal lung and barcode (stratosphere) sign in pneumothorax, under 3D renderings of the chest with the M-mode line at the pleura', caption: 'Barcode/stratosphere sign: horizontal parallel lines throughout the M-mode image, replacing the normal seashore sign and indicating absent lung sliding. Suggests but does not confirm PTX; look for lung point.' }],
        next: 'lung-point',
        summary: 'Absent sliding alone is not diagnostic — rule out mainstem intubation, adhesions, apnea, ARDS',
    },
    {
        id: 'lung-point',
        type: 'question',
        module: 3,
        title: 'Lung Point Identified?',
        body: 'The **lung point** is **pathognomonic** for pneumothorax — where lung sliding appears and disappears with respiration at the border of the collapsed lung.\n\n**Specificity: 100%**\n\nSlide the probe laterally from the area of absent sliding until you see intermittent sliding.',
        citation: [2, 3],
        images: [{ src: 'images/pneumothorax/lung-point.png', alt: 'Lung point on POCUS — intermittent sliding at PTX border', caption: 'Lung point: intermittent appearance/disappearance of lung sliding with each breath at the edge of the pneumothorax. Pathognomonic for PTX (100% specificity). Location estimates size — more lateral = larger PTX.' }],
        options: [
            {
                label: 'Lung Point Found',
                description: 'Intermittent sliding at border — PTX confirmed',
                next: 'confirmed-ptx',
                urgency: 'urgent',
            },
            {
                label: 'No Lung Point Found',
                description: 'Absent sliding throughout entire hemithorax',
                next: 'no-lung-point',
                urgency: 'critical',
            },
        ],
        summary: 'Lung point is pathognomonic for PTX (100% specificity) — slide probe laterally to find border',
    },
    {
        id: 'confirmed-ptx',
        type: 'info',
        module: 3,
        title: 'Pneumothorax Confirmed',
        body: '**POCUS confirmed pneumothorax** (lung point = 100% specificity).\n\n**Size estimation by lung point location:**\n• Anterior chest only → **Small**\n• Extends to mid-axillary line → **Moderate**\n• Extends posteriorly → **Large**',
        citation: [2, 4],
        next: 'tension-assessment',
        summary: 'PTX confirmed — estimate size by lung point location: anterior=small, mid-axillary=moderate, posterior=large',
    },
    {
        id: 'no-lung-point',
        type: 'info',
        module: 3,
        title: 'No Lung Point — Massive PTX?',
        body: 'If absent lung sliding throughout the **entire hemithorax** without a lung point, suspect **massive pneumothorax** with complete lung collapse.\n\n**Confirm with CXR** — assess for mediastinal shift.\n\nIf hemodynamically unstable → treat as tension pneumothorax.',
        citation: [2, 3],
        next: 'tension-assessment',
        summary: 'No lung point = suspect massive PTX with complete collapse — if unstable, treat as tension',
        safetyLevel: 'critical',
    },
    // =====================================================================
    // MODULE 4: MANAGEMENT
    // =====================================================================
    {
        id: 'tension-assessment',
        type: 'question',
        module: 4,
        title: 'Signs of Tension?',
        body: '**Assess for tension pneumothorax:**\n• Hypotension\n• Tracheal deviation\n• Distended neck veins\n• Severe respiratory distress\n\n**DO NOT wait for imaging if tension suspected.**',
        citation: [1],
        options: [
            {
                label: 'Tension Signs Present',
                description: 'Hemodynamic compromise — immediate intervention',
                next: 'needle-decompression',
                urgency: 'critical',
            },
            {
                label: 'Stable Patient',
                description: 'No signs of tension — assess size',
                next: 'stable-ptx-management',
            },
        ],
        summary: 'Hypotension + JVD + tracheal deviation = tension — do NOT wait for imaging, decompress now',
        safetyLevel: 'critical',
    },
    {
        id: 'needle-decompression',
        type: 'result',
        module: 4,
        title: "Immediate Finger Thoracostomy",
        body: "Suspected tension pneumothorax with hemodynamic instability, severe respiratory compromise or arrest requires immediate decompression.\nDo NOT wait for CXR or CT. Do not delay decompression for intubation; manage airway and circulation in parallel.\nAbsent lung sliding alone is not diagnostic of tension pneumothorax; interpret POCUS with the clinical findings.\n\nFINGER THORACOSTOMY\nA trained clinician with immediately available equipment should perform finger thoracostomy.\nSite: 4th or 5th intercostal space, mid-axillary line, within the triangle of safety.\nEnter over the superior rib edge, bluntly open the pleura and confirm entry with a finger sweep.\nFollow promptly with a chest drain, especially in a spontaneously breathing patient; do not leave an open thoracostomy as definitive treatment.\n\nNEEDLE: FALLBACK IF FINGER THORACOSTOMY WOULD BE DELAYED\nDo not delay decompression while waiting for expertise or equipment. Use an appropriate large-bore decompression catheter, at the 4th or 5th intercostal space in the anterior mid-axillary line (ATLS; 5 cm, or 8 cm in larger adults) or at the 2nd intercostal space in the midclavicular line (ETC; 14-16 G extra-long) [8]. A 2025 meta-analysis found a 7 cm needle may suit either site on the right, and the 2nd space is safer on the left (cardiac injury risk) [8]. Then proceed to thoracostomy and chest drain.\nReassess immediately; persistent tension requires prompt open decompression by a trained clinician.\n\n[Chest Tube procedure](#/tree/chest-tube)",
        citation: [1, 7, 8],
        confidence: 'definitive',
    },
    {
        id: 'stable-ptx-management',
        type: 'question',
        module: 4,
        title: 'Stable Patient — Size Assessment',
        body: 'Obtain **CXR or CT** to assess pneumothorax size, but **2024 ERS/EACTS/ESTS + BTS 2023 emphasize symptom-based, not size-based, decisions.** [6]\n\nPOCUS lung point location provides initial size estimate.\n\n**Updated paradigm (2024):**\n• Asymptomatic / minimally symptomatic PSP → conservative management regardless of size (Brown et al NEJM 2020 conservative-non-inferior trial)\n• Symptomatic → needle aspiration preferred over chest tube as first invasive step',
        citation: [1, 5, 6],
        images: [{ src: 'images/pneumothorax/ptx-cxr-annotated.png', alt: 'Annotated chest X-ray showing pneumothorax', caption: 'CXR: visceral pleural line (white arrow) with absent lung markings lateral to it. Size historically measured at apex (BTS); 2024 guidelines now prioritize symptoms over absolute size.' }],
        options: [
            {
                label: 'Asymptomatic / minimally symptomatic',
                description: '2024 ERS/EACTS/ESTS: conservative management first-line regardless of size',
                next: 'small-ptx',
            },
            {
                label: 'Symptomatic PSP (pain, dyspnea)',
                description: 'Needle aspiration preferred over chest tube per 2024 ERS',
                next: 'large-ptx',
            },
        ],
        summary: '2024 ERS/EACTS/ESTS + BTS 2023 — symptom-based, not size-based; conservative for asymptomatic PSP, needle aspiration before chest tube for symptomatic',
    },
    {
        id: 'small-ptx',
        type: 'result',
        module: 4,
        title: 'Asymptomatic / Minimally Symptomatic PSP — Conservative Management',
        body: '**2024 ERS/EACTS/ESTS + BTS 2023:** Conservative (watch-and-wait) management is first-line for asymptomatic or minimally symptomatic primary spontaneous pneumothorax (PSP), **regardless of size**. [6]\n\n**Evidence:** Brown et al (NEJM 2020 PSP-CMT trial): conservative care non-inferior to chest drain for 8-week radiologic resolution, with fewer adverse events and lower 1-year recurrence. Pooled meta-analysis (11,922 cases, 8 studies): RR of recurrence 0.98 (95% CI 0.75-1.28).\n\n**ED disposition options:**\n• Observation 4-6 hours, repeat CXR — if stable, discharge with close follow-up (48-72h)\n• Ambulatory management (Heimlich valve) if local infrastructure supports it\n• Supplemental O2 increases reabsorption rate (~2%/day → ~4%/day) but is not mandatory in modern conservative protocols\n\n**Discharge criteria:**\n• Stable on repeat imaging at 4-6h\n• No respiratory distress\n• Reliable follow-up within 48-72h\n• Patient understands return precautions (worsening dyspnea, chest pain)\n\n**Admission for observation** still appropriate for: secondary spontaneous PTX (SSP — underlying lung disease), uncertain follow-up, large symptomatic PSP awaiting intervention.',
        citation: [1, 6],
        confidence: 'recommended',
    },
    {
        id: 'large-ptx',
        type: 'result',
        module: 4,
        title: 'Symptomatic PSP — Intervention',
        body: '**2024 ERS/EACTS/ESTS strong recommendation:** Needle aspiration is **preferred over chest tube** as the first invasive intervention for symptomatic PSP. [6]\n\n**Step 1 — Needle Aspiration:**\n• 16-18G angiocath or aspiration kit, 2nd ICS MCL\n• Aspirate up to 2.5 L; stop if resistance, cough, or 2.5 L reached\n• Reassess with CXR — if lung re-expanded: observe, then discharge with close follow-up\n• Success rate ~60-70% for PSP\n\n**Step 2 — Chest Drain (if aspiration fails or SSP):**\n• **Small-bore pigtail catheter (<14 Fr) preferred for PSP** (2010 BTS, retained in 2023)\n• Large-bore (>28 Fr) reserved for SSP with hemothorax, large air leak, or mechanical ventilation\n• Connect to underwater seal. No suction at first drainage; add low-pressure suction only if the lung fails to re-expand (BTS 2023) [9]\n\n**Ambulatory device (Heimlich/Atrium Pneumostat):** Increasingly favored for select PSP patients with good support and access to follow-up.\n\nSee [Chest Tube / Pneumothorax Management](#/tree/chest-tube) for tube thoracostomy procedure.\n\nNew cough or falling SpO2 after the lung is re-expanded: [Re-expansion pulmonary edema](#/info/reexpansion-pulmonary-edema)',
        citation: [1, 6, 9],
        confidence: 'recommended',
    },
    // Trauma-specific eFAST branch
    {
        id: 'trauma-efast',
        type: 'info',
        module: 2,
        title: 'Trauma — eFAST Protocol',
        body: 'In trauma, pneumothorax evaluation is part of the **eFAST exam**.\n\n**Key points:**\n• Supine position — air rises **anteriorly**\n• Up to **50% of pneumothoraces** are occult on initial CXR but visible on CT\n• POCUS detects occult PTX missed on supine CXR\n\n**Occult PTX management:**\n• Observation appropriate for small, stable occult PTX\n• Consider chest tube if **positive pressure ventilation** planned or PTX enlarging',
        citation: [1, 4, 5],
        next: 'lung-sliding-assessment',
        summary: 'Supine trauma — air rises anteriorly, 50% of PTX occult on CXR; chest tube if positive pressure ventilation planned',
    },
];
export const PNEUMOTHORAX_MODULE_LABELS = [
    'POCUS Technique',
    'Findings Interpretation',
    'PTX Confirmation',
    'Management',
];
export const PNEUMOTHORAX_CITATIONS = [
    { num: 1, text: 'American College of Emergency Physicians. Clinical Policy: Critical Issues in the Evaluation and Management of Adult Patients Presenting to the Emergency Department with Suspected Pneumothorax. Ann Emerg Med. 2019;74(4):e41-e46. https://doi.org/10.1016/j.annemergmed.2019.07.015' },
    { num: 2, text: 'Volpicelli G, Elbarbary M, Blaivas M, et al. International Evidence-Based Recommendations for Point-of-Care Lung Ultrasound. Intensive Care Med. 2012;38(4):577-91. https://doi.org/10.1007/s00134-012-2513-4' },
    { num: 3, text: 'Lichtenstein DA, Mezière GA. Bedside Lung Ultrasound in the Critically Ill (BLUE) Protocol. Chest. 2008;134(1):117-25. https://doi.org/10.1378/chest.07-2800' },
    { num: 4, text: 'Sistrom CL, Reiheld CT, Gay SB, et al. Accuracy of Transthoracic Sonography in Detection of Pneumothorax After Sonographically Guided Lung Biopsy. J Ultrasound Med. 2004;23(4):495-503. https://doi.org/10.7863/jum.2004.23.4.495' },
    { num: 5, text: 'Dietrich CF, Mathis G, Blaivas M, et al. EFSUMB Guidelines and Recommendations on the Clinical Use of Lung Ultrasound. Ultraschall Med. 2012;33(1):32-9. https://doi.org/10.1055/s-0031-1286386' },
    { num: 6, text: 'Mummadi SR, Lehmann KJ, Murray E, et al; ERS/EACTS/ESTS Task Force. ERS/EACTS/ESTS clinical practice guidelines on adults with spontaneous pneumothorax. Eur Respir J. 2024;63(5):2300797. https://doi.org/10.1183/13993003.00797-2023' },
    { num: 7, text: "NICE NG39. Major trauma: assessment and initial management. Recommendations 1.3.4–1.3.6 and 1.4.1–1.4.2. https://www.nice.org.uk/guidance/ng39/chapter/recommendations ; Merck Manual Professional. Tension Pneumothorax. Updated October 2026. https://www.merckmanuals.com/professional/injuries-poisoning/thoracic-trauma/tension-pneumothorax" },
    { num: 8, text: 'Ahmad SJS, Degiannis JR, Head M, et al. Meta-analysis of the optimal needle length and decompression site for tension pneumothorax and consensus recommendations on current ATLS and ETC guidelines. World J Emerg Surg. 2025;20(1):39. doi:10.1186/s13017-025-00613-7. PMID 40383767' },
    { num: 9, text: 'Asciak R, Bedawi EO, Bhatnagar R, et al. British Thoracic Society Clinical Statement on pleural procedures. Thorax. 2023;78(Suppl 3):s43-s68.' },
];
