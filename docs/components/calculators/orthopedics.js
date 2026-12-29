// -------------------------------------------------------------------
// Young-Burgess Classification (Pelvic Fracture)
// -------------------------------------------------------------------
export const YOUNG_BURGESS_CALCULATOR = {
    id: 'young-burgess',
    title: 'Young-Burgess Classification',
    subtitle: 'Pelvic Fracture Mechanism-Based Classification',
    description: 'Classifies pelvic ring injuries by mechanism to predict hemorrhage risk and guide management. Based on mechanism of injury and fracture pattern.',
    fields: [
        {
            name: 'mechanism',
            label: 'Injury Mechanism / Pattern',
            type: 'select',
            points: 0,
            description: 'Select based on imaging and mechanism',
            selectOptions: [
                { label: 'LC-I: Transverse pubic rami + ipsilateral sacral compression', points: 1 },
                { label: 'LC-II: LC-I + ipsilateral iliac wing (crescent) fracture', points: 2 },
                { label: 'LC-III: LC injury ipsilateral + contralateral APC (windswept)', points: 3 },
                { label: 'APC-I: Symphysis diastasis <2.5 cm, SI ligaments intact', points: 4 },
                { label: 'APC-II: Symphysis >2.5 cm, anterior SI torn, posterior intact', points: 5 },
                { label: 'APC-III: Complete SI disruption (both anterior and posterior)', points: 6 },
                { label: 'VS: Vertical displacement of hemipelvis', points: 7 },
                { label: 'CM: Combined mechanism (mixed pattern)', points: 8 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Young JW, et al. Pelvic fractures: value of plain radiography in early assessment and management. Radiology. 1986;160(2):445-451.',
        'Burgess AR, et al. Pelvic ring disruptions: effective classification system and treatment protocols. J Trauma. 1990;30(7):848-856.',
    ],
    computeResult: (values) => {
        const pattern = values['mechanism'] || 1;
        const results = {
            1: {
                label: 'LC-I (Lateral Compression Type I)',
                stability: 'STABLE — Rotationally and vertically stable',
                bleeding: 'LOW bleeding risk — pelvic volume decreases',
                management: '**Management:**\n• Usually non-operative\n• Weight-bearing as tolerated\n• Pain control, DVT prophylaxis\n• Pelvic binder: use with CAUTION (may worsen displacement)\n\n**Associated injuries:** Lower GU injury rate vs APC',
                colorVar: '--color-primary',
            },
            2: {
                label: 'LC-II (Lateral Compression Type II)',
                stability: 'ROTATIONALLY UNSTABLE — Vertically stable',
                bleeding: 'MODERATE bleeding risk',
                management: '**Management:**\n• May require surgical fixation\n• Consider external fixation vs ORIF\n• Pelvic binder: use with CAUTION\n• Ortho consultation required\n\n**Key feature:** Crescent (iliac wing) fracture indicates posterior ring involvement',
                colorVar: '--color-warning',
            },
            3: {
                label: 'LC-III (Lateral Compression Type III)',
                stability: 'HIGHLY UNSTABLE — "Windswept pelvis"',
                bleeding: 'HIGH bleeding risk — bilateral ring disruption',
                management: '**Management:**\n• Surgical fixation required\n• Emergent hemorrhage control\n• Pelvic binder indicated (contralateral side is open-book)\n• High associated injury rate\n\n**Key feature:** Ipsilateral LC + contralateral APC = most unstable LC pattern',
                colorVar: '--color-danger',
            },
            4: {
                label: 'APC-I (Anterior-Posterior Compression Type I)',
                stability: 'STABLE — SI ligaments intact',
                bleeding: 'LOW bleeding risk',
                management: '**Management:**\n• Usually non-operative\n• Weight-bearing as tolerated\n• Pain control, DVT prophylaxis\n• Pelvic binder effective if symptomatic\n\n**Key feature:** Symphysis diastasis <2.5 cm',
                colorVar: '--color-primary',
            },
            5: {
                label: 'APC-II (Anterior-Posterior Compression Type II)',
                stability: 'ROTATIONALLY UNSTABLE — "Open book"',
                bleeding: 'HIGH bleeding risk — pelvic volume increases',
                management: '**Management:**\n• PELVIC BINDER highly effective\n• Surgical fixation typically required\n• High risk of venous plexus bleeding\n• MTP consideration for unstable patients\n\n**Key feature:** Symphysis >2.5 cm, posterior SI ligaments still intact (vertically stable)',
                colorVar: '--color-danger',
            },
            6: {
                label: 'APC-III (Anterior-Posterior Compression Type III)',
                stability: 'COMPLETELY UNSTABLE — Rotationally AND vertically',
                bleeding: 'VERY HIGH bleeding risk',
                management: '**Management:**\n• EMERGENT hemorrhage control\n• Pelvic binder + MTP\n• Consider PPP, angioembolization, REBOA\n• Definitive surgical fixation required\n\n**Key feature:** Complete SI joint disruption — highest mortality APC subtype',
                colorVar: '--color-danger',
            },
            7: {
                label: 'Vertical Shear (VS)',
                stability: 'COMPLETELY UNSTABLE — Highest instability',
                bleeding: 'HIGHEST bleeding risk of all patterns',
                management: '**Management:**\n• EMERGENT hemorrhage control\n• Pelvic binder + TRACTION (may need longitudinal)\n• MTP activation\n• PPP/angioembolization likely needed\n• Always requires operative fixation\n\n**Key features:**\n• Vertical hemipelvis displacement\n• Leg length discrepancy\n• L5 transverse process fractures common',
                colorVar: '--color-danger',
            },
            8: {
                label: 'Combined Mechanism (CM)',
                stability: 'VARIABLE — Usually unstable',
                bleeding: 'HIGH bleeding risk — unpredictable pattern',
                management: '**Management:**\n• Treat as unstable\n• Hemorrhage control based on hemodynamics\n• Individualized surgical approach\n• Early ortho/trauma surgery consultation\n\n**Key feature:** Mixed patterns — requires careful imaging review',
                colorVar: '--color-danger',
            },
        };
        const res = results[pattern];
        return {
            value: res.label.split(' (')[0],
            label: res.label,
            description: `**Stability:** ${res.stability}\n\n**Hemorrhage:** ${res.bleeding}\n\n---\n\n${res.management}`,
            colorVar: res.colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Tile Classification (Pelvic Fracture)
// -------------------------------------------------------------------
export const TILE_CLASSIFICATION_CALCULATOR = {
    id: 'tile-classification',
    title: 'Tile Classification',
    subtitle: 'Pelvic Fracture Stability-Based Classification',
    description: 'Classifies pelvic ring injuries based on stability to guide surgical decision-making. Type A = stable, Type B = rotationally unstable, Type C = completely unstable.',
    fields: [
        {
            name: 'type',
            label: 'Fracture Type',
            type: 'select',
            points: 0,
            description: 'Based on imaging findings',
            selectOptions: [
                { label: 'A1: Avulsion fractures (ASIS, AIIS, ischial tuberosity)', points: 1 },
                { label: 'A2: Stable iliac wing or minimally displaced pubic rami', points: 2 },
                { label: 'A3: Transverse sacral/coccyx fracture', points: 3 },
                { label: 'B1: Open book (external rotation, unilateral)', points: 4 },
                { label: 'B2: Lateral compression (internal rotation)', points: 5 },
                { label: 'B3: Bilateral B-type injuries', points: 6 },
                { label: 'C1: Unilateral complete SI disruption', points: 7 },
                { label: 'C2: Bilateral, one side B-type, one side C-type', points: 8 },
                { label: 'C3: Bilateral complete disruption', points: 9 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Tile M. Pelvic ring fractures: should they be fixed? J Bone Joint Surg Br. 1988;70(1):1-12.',
        'Tile M. Acute pelvic fractures: I. Causation and classification. J Am Acad Orthop Surg. 1996;4(3):143-151.',
    ],
    computeResult: (values) => {
        const type = values['type'] || 1;
        const results = {
            1: {
                label: 'Type A1: Avulsion Fractures',
                category: 'Type A (STABLE)',
                stability: 'Rotationally stable, vertically stable',
                surgery: '**Management:** Non-operative\n• Weight-bearing as tolerated\n• Pain control\n• Return to activity when comfortable\n\n**Common locations:** ASIS (sartorius), AIIS (rectus femoris), ischial tuberosity (hamstrings)',
                colorVar: '--color-primary',
            },
            2: {
                label: 'Type A2: Stable Ring Fractures',
                category: 'Type A (STABLE)',
                stability: 'Rotationally stable, vertically stable',
                surgery: '**Management:** Non-operative\n• Weight-bearing as tolerated\n• Pain control, DVT prophylaxis\n• Ortho follow-up in 1-2 weeks\n\n**Includes:** Isolated iliac wing fractures, minimally displaced pubic rami',
                colorVar: '--color-primary',
            },
            3: {
                label: 'Type A3: Transverse Sacrococcygeal',
                category: 'Type A (STABLE)',
                stability: 'Rotationally stable, vertically stable',
                surgery: '**Management:** Usually non-operative\n• Pain control (may be severe)\n• Donut cushion for sitting\n• Bowel regimen (avoid straining)\n\n**Complications:** Persistent coccydynia in some patients',
                colorVar: '--color-primary',
            },
            4: {
                label: 'Type B1: Open Book (External Rotation)',
                category: 'Type B (ROTATIONALLY UNSTABLE)',
                stability: 'Rotationally unstable, VERTICALLY STABLE',
                surgery: '**Management:** Operative if symphysis >2.5 cm\n• Pelvic binder effective for stabilization\n• Symphyseal plating for definitive fixation\n• Posterior SI ligaments intact → vertical stability preserved\n\n**Hemorrhage risk:** Moderate-high (venous plexus disruption)',
                colorVar: '--color-warning',
            },
            5: {
                label: 'Type B2: Lateral Compression (Internal Rotation)',
                category: 'Type B (ROTATIONALLY UNSTABLE)',
                stability: 'Rotationally unstable, VERTICALLY STABLE',
                surgery: '**Management:** Variable\n• Many can be managed non-operatively\n• Consider fixation if significant displacement\n• Pelvic binder: use cautiously (may worsen displacement)\n\n**Hemorrhage risk:** Lower than open-book (pelvic volume decreases)',
                colorVar: '--color-warning',
            },
            6: {
                label: 'Type B3: Bilateral B-Type',
                category: 'Type B (ROTATIONALLY UNSTABLE)',
                stability: 'Rotationally unstable, VERTICALLY STABLE',
                surgery: '**Management:** Typically operative\n• Bilateral involvement increases complexity\n• Surgical fixation usually required\n• Higher morbidity than unilateral\n\n**Key point:** Both sides have rotational instability but posterior SI ligaments intact bilaterally',
                colorVar: '--color-warning',
            },
            7: {
                label: 'Type C1: Unilateral Complete Disruption',
                category: 'Type C (COMPLETELY UNSTABLE)',
                stability: 'Rotationally AND vertically UNSTABLE',
                surgery: '**Management:** Operative fixation REQUIRED\n• Emergent hemorrhage control (binder, MTP)\n• Definitive ORIF when patient stable\n• Anterior and posterior ring fixation needed\n\n**Highest risk injuries:** Hemorrhage, neurologic injury, mortality',
                colorVar: '--color-danger',
            },
            8: {
                label: 'Type C2: Bilateral Mixed (B + C)',
                category: 'Type C (COMPLETELY UNSTABLE)',
                stability: 'Rotationally AND vertically UNSTABLE',
                surgery: '**Management:** Operative fixation REQUIRED\n• Complex injury pattern\n• Staged surgical approach often needed\n• High associated injury rate\n\n**Key point:** One side completely unstable (C) + one side rotationally unstable (B)',
                colorVar: '--color-danger',
            },
            9: {
                label: 'Type C3: Bilateral Complete Disruption',
                category: 'Type C (COMPLETELY UNSTABLE)',
                stability: 'MOST UNSTABLE — Bilateral complete disruption',
                surgery: '**Management:** EMERGENT intervention\n• Life-threatening hemorrhage risk\n• Damage control resuscitation + stabilization\n• Staged definitive fixation\n• Highest mortality pelvic fracture pattern\n\n**Key point:** Both hemipelves completely unstable',
                colorVar: '--color-danger',
            },
        };
        const res = results[type];
        return {
            value: res.category,
            label: res.label,
            description: `**Category:** ${res.category}\n\n**Stability:** ${res.stability}\n\n---\n\n${res.surgery}`,
            colorVar: res.colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Urethral Injury Risk Calculator
// -------------------------------------------------------------------
export const URETHRAL_INJURY_RISK_CALCULATOR = {
    id: 'urethral-injury-risk',
    title: 'Urethral Injury Risk Assessment',
    subtitle: 'Pre-Foley Evaluation in Pelvic Trauma',
    description: 'Assesses clinical signs to determine risk of urethral injury and guide catheterization approach. Evaluate BEFORE attempting Foley placement.',
    fields: [
        { name: 'meatus', label: 'Blood at urethral meatus', type: 'toggle', points: 3, description: 'Visible blood at tip of urethra' },
        { name: 'prostate', label: 'High-riding or boggy prostate (DRE)', type: 'toggle', points: 3, description: 'Males only — indicates urethral disruption' },
        { name: 'scrotal', label: 'Scrotal/perineal hematoma or ecchymosis', type: 'toggle', points: 2, description: 'Butterfly pattern suggests urethral injury' },
        { name: 'void', label: 'Inability to void with full bladder', type: 'toggle', points: 2, description: 'Unable to urinate despite urge' },
        { name: 'symphysis', label: 'Pubic symphysis diastasis >2.5 cm', type: 'toggle', points: 1, description: 'Open-book injury increases risk' },
        { name: 'rami', label: 'Bilateral pubic rami fractures', type: 'toggle', points: 1, description: 'Straddle-type injury pattern' },
    ],
    results: [
        { min: -Infinity, max: 1, label: 'Low Risk', risk: 'Foley placement likely safe', mortality: 'Proceed with gentle single Foley attempt', colorVar: '--color-primary' },
        { min: 1, max: 3, label: 'Moderate Risk', risk: 'Consider RUG before Foley', mortality: 'RUG recommended if available', colorVar: '--color-warning' },
        { min: 3, max: Infinity, label: 'High Risk', risk: 'RUG required — do NOT attempt blind Foley', mortality: 'Retrograde urethrogram MANDATORY', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Score ≥3 = HIGH RISK: Retrograde urethrogram REQUIRED before any urethral catheterization attempt. Blood at meatus or high-riding prostate alone should prompt RUG.',
    citations: [
        'Morey AF, et al. Urotrauma: AUA Guideline. J Urol. 2014;192(2):327-335.',
        'Kitrey ND, et al. EAU Guidelines on Urological Trauma. Eur Urol. 2020;78(5):725-734.',
    ],
};
// -------------------------------------------------------------------
// Pelvic Hemorrhage Source Identifier
// -------------------------------------------------------------------
export const PELVIC_HEMORRHAGE_SOURCE_CALCULATOR = {
    id: 'pelvic-hemorrhage-source',
    title: 'Pelvic Hemorrhage Source Identifier',
    subtitle: 'Arterial vs Venous Bleeding Assessment',
    description: 'Identifies likely hemorrhage source based on injury pattern and CT findings to guide intervention (angioembolization vs preperitoneal packing).',
    fields: [
        {
            name: 'ctblush',
            label: 'CT Arterial Contrast Blush',
            type: 'select',
            points: 0,
            description: 'Active extravasation on CT angiography',
            selectOptions: [
                { label: 'No contrast blush on CT', points: 0 },
                { label: 'Contrast blush present', points: 10 },
                { label: 'CT not obtained (unstable)', points: 5 },
            ],
        },
        {
            name: 'pattern',
            label: 'Fracture Pattern',
            type: 'select',
            points: 0,
            description: 'Young-Burgess classification',
            selectOptions: [
                { label: 'LC (Lateral Compression)', points: 0 },
                { label: 'APC (Anterior-Posterior Compression)', points: 2 },
                { label: 'VS (Vertical Shear)', points: 3 },
                { label: 'CM (Combined Mechanism)', points: 2 },
            ],
        },
        {
            name: 'response',
            label: 'Response to Binder + Resuscitation',
            type: 'select',
            points: 0,
            description: 'Hemodynamic response',
            selectOptions: [
                { label: 'Responds and stabilizes', points: 0 },
                { label: 'Transient response, then deteriorates', points: 2 },
                { label: 'No response — refractory shock', points: 4 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Costantini TW, et al. EAST Guidelines: Pelvic Fracture Hemorrhage. J Trauma Acute Care Surg. 2016;80(2):384-392.',
        'Tesoriero RB, et al. Angioembolization for Pelvic Fracture Hemorrhage. J Trauma Acute Care Surg. 2017;82(5):835-842.',
    ],
    computeResult: (values) => {
        const ctblush = values['ctblush'] || 0;
        const pattern = values['pattern'] || 0;
        const response = values['response'] || 0;
        // Arterial indicators: contrast blush, VS/APC pattern, refractory shock
        const arterialScore = ctblush + pattern + response;
        if (ctblush === 10) {
            // Definite contrast blush = arterial source confirmed
            return {
                value: 'ARTERIAL',
                label: 'Arterial Hemorrhage Confirmed',
                description: `**CT confirms ARTERIAL bleeding source.**\n\n**Recommended intervention:** ANGIOEMBOLIZATION\n\n**Key points:**\n• 10% of pelvic hemorrhage is arterial\n• Requires angiographic embolization\n• 80-100% success rate\n• Internal iliac branches most common source\n\n**If hemodynamically unstable:**\n• REBOA as bridge if available\n• Do NOT delay IR for unstable patient with blush\n• Consider hybrid OR if available\n\n**Post-embolization:**\n• ICU admission\n• Serial Hgb monitoring\n• Maintain pelvic binder\n• Consider repeat angio if ongoing bleeding`,
                colorVar: '--color-danger',
            };
        }
        else if (arterialScore >= 7) {
            // High suspicion for arterial
            return {
                value: 'LIKELY ARTERIAL',
                label: 'High Suspicion for Arterial Source',
                description: `**Clinical pattern suggests ARTERIAL bleeding likely.**\n\n**Recommended approach:**\n1. Preperitoneal packing first (faster) — OR\n2. Angioembolization if IR immediately available\n\n**Rationale:**\n• VS/APC patterns have higher arterial injury rates\n• Refractory to binder suggests non-venous source\n• Consider CTA if not yet obtained\n\n**If preperitoneal packing fails:**\n• Proceed to angiography\n• ~10-15% will need both PPP and angio\n\n**Consider REBOA as bridge if available.**`,
                colorVar: '--color-danger',
            };
        }
        else if (response >= 2) {
            // Ongoing bleeding but likely venous
            return {
                value: 'LIKELY VENOUS',
                label: 'Likely Venous — Ongoing Hemorrhage',
                description: `**Pattern suggests VENOUS bleeding, but ongoing hemorrhage.**\n\n**90% of pelvic hemorrhage is VENOUS.**\n\n**Recommended intervention:** PREPERITONEAL PACKING\n\n**Key points:**\n• Venous bleeding responds to tamponade\n• PPP achieves hemostasis in 80-90% of venous bleeding\n• Faster than angiography in most centers\n• Can be performed bedside or in OR\n\n**Technique:**\n• Extraperitoneal approach (Pfannenstiel or midline)\n• Pack space of Retzius toward SI joints\n• 3 packs per side\n• Remove packs in 24-48 hours\n\n**If PPP fails:** Proceed to angiography (arterial source)`,
                colorVar: '--color-warning',
            };
        }
        else {
            // Responding to conservative measures
            return {
                value: 'VENOUS — CONTROLLED',
                label: 'Venous Hemorrhage — Responding',
                description: `**VENOUS bleeding responding to conservative measures.**\n\n**Continue current management:**\n• Maintain pelvic binder\n• Continue MTP until targets met\n• Serial Hgb monitoring\n\n**Most pelvic hemorrhage (90%) is venous and self-limiting with:**\n• Pelvic binder (tamponade effect)\n• Damage control resuscitation\n• Correction of coagulopathy\n\n**CT when stable to:**\n• Characterize fracture pattern\n• Rule out occult arterial source\n• Plan definitive fixation\n\n**If deteriorates:** Reassess for arterial source or preperitoneal packing`,
                colorVar: '--color-primary',
            };
        }
    },
};
// -------------------------------------------------------------------
// Approach to Arthritis Calculators
// -------------------------------------------------------------------
export const ARTH_INFLAMMATORY_MECHANICAL_CALCULATOR = {
    id: 'arth-inflammatory-mechanical',
    title: 'Inflammatory vs Mechanical',
    subtitle: 'Arthritis Pattern Recognition',
    description: 'Distinguishes inflammatory from mechanical/degenerative arthritis based on key clinical features. Helps guide workup and treatment approach.',
    fields: [
        {
            name: 'morning-stiffness',
            label: 'Morning Stiffness Duration',
            type: 'select',
            points: 0,
            description: 'Duration of stiffness after waking',
            selectOptions: [
                { label: '<30 minutes', points: 0 },
                { label: '30-60 minutes', points: 1 },
                { label: '>60 minutes', points: 2 },
            ],
        },
        {
            name: 'activity-effect',
            label: 'Effect of Activity',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Worsens with activity', points: 0 },
                { label: 'No clear pattern', points: 1 },
                { label: 'Improves with activity', points: 2 },
            ],
        },
        {
            name: 'rest-effect',
            label: 'Effect of Rest',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Improves with rest', points: 0 },
                { label: 'No clear pattern', points: 1 },
                { label: 'Stiffens with rest', points: 2 },
            ],
        },
        {
            name: 'swelling-type',
            label: 'Swelling Characteristics',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Bony enlargement only', points: 0 },
                { label: 'Minimal soft tissue swelling', points: 1 },
                { label: 'Soft tissue swelling/effusion', points: 2 },
            ],
        },
        { name: 'warmth', label: 'Joint Warmth or Erythema', type: 'toggle', points: 2, description: 'Palpable warmth or visible redness' },
        { name: 'systemic', label: 'Systemic Symptoms', type: 'toggle', points: 2, description: 'Fever, fatigue, weight loss, malaise' },
        { name: 'elevated-markers', label: 'Elevated ESR or CRP', type: 'toggle', points: 1, description: 'Inflammatory markers above normal' },
    ],
    results: [
        { min: 0, max: 3, label: 'Score 0-2', risk: 'Mechanical/Degenerative', mortality: 'Osteoarthritis pattern. Imaging, NSAIDs, physical therapy.', colorVar: '--color-primary' },
        { min: 3, max: 6, label: 'Score 3-5', risk: 'Indeterminate', mortality: 'Mixed features. Consider arthrocentesis if effusion present.', colorVar: '--color-warning' },
        { min: 6, max: Infinity, label: 'Score 6+', risk: 'Inflammatory', mortality: 'Inflammatory pattern. Arthrocentesis, labs, rheumatology referral.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Score ≥6 strongly suggests inflammatory arthritis. Morning stiffness >60 min is the most specific feature.',
    citations: [
        'Ma L, Cranney A, Holroyd-Leduc JM. Acute monoarthritis: what is the cause of my patient\'s painful swollen joint? CMAJ. 2009;180(1):59-65.',
        'Cush JJ. Approach to articular and musculoskeletal disorders. Harrison\'s Principles of Internal Medicine. 21st ed. 2022.',
    ],
};
export const ARTH_SYNOVIAL_INTERPRETER_CALCULATOR = {
    id: 'arth-synovial-interpreter',
    title: 'Synovial Fluid Interpreter',
    subtitle: 'Comprehensive Analysis Guide',
    description: 'Interprets synovial fluid analysis results to distinguish normal, non-inflammatory, inflammatory, and septic patterns.',
    fields: [
        {
            name: 'appearance',
            label: 'Fluid Appearance',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Clear, yellow/straw', points: 0 },
                { label: 'Slightly cloudy', points: 1 },
                { label: 'Cloudy/turbid', points: 2 },
                { label: 'Purulent/opaque', points: 3 },
                { label: 'Bloody', points: 1 },
            ],
        },
        {
            name: 'wbc-count',
            label: 'WBC Count (/mm³)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<200 (Normal)', points: 0 },
                { label: '200-2,000 (Non-inflammatory)', points: 1 },
                { label: '2,000-25,000 (Inflammatory)', points: 2 },
                { label: '25,000-50,000 (Highly Inflammatory)', points: 3 },
                { label: '50,000-100,000 (Likely Septic)', points: 4 },
                { label: '>100,000 (Septic)', points: 5 },
            ],
        },
        {
            name: 'pmn-percent',
            label: 'PMN Percentage',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<25%', points: 0 },
                { label: '25-50%', points: 1 },
                { label: '50-75%', points: 2 },
                { label: '75-90%', points: 3 },
                { label: '>90%', points: 4 },
            ],
        },
        { name: 'gram-stain', label: 'Gram Stain Positive', type: 'toggle', points: 5, description: 'Organisms seen on Gram stain' },
        { name: 'crystals-msu', label: 'MSU Crystals (Gout)', type: 'toggle', points: 0, description: 'Needle-shaped, negatively birefringent' },
        { name: 'crystals-cppd', label: 'CPPD Crystals', type: 'toggle', points: 0, description: 'Rhomboid, positively birefringent' },
        {
            name: 'lactate',
            label: 'Synovial Lactate (if available)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not measured', points: 0 },
                { label: '<5 mmol/L', points: 0 },
                { label: '5-10 mmol/L', points: 2 },
                { label: '>10 mmol/L', points: 5 },
            ],
        },
    ],
    results: [
        { min: 0, max: 2, label: 'Normal/Non-inflammatory', risk: 'Low Risk', mortality: 'OA, trauma, early inflammatory. Septic unlikely.', colorVar: '--color-primary' },
        { min: 2, max: 5, label: 'Inflammatory', risk: 'Moderate Risk', mortality: 'Crystal disease, inflammatory arthritis. Cannot exclude septic if WBC high.', colorVar: '--color-warning' },
        { min: 5, max: 8, label: 'Highly Inflammatory', risk: 'High Risk', mortality: 'Treat as septic until cultures return. Start empiric antibiotics.', colorVar: '--color-danger' },
        { min: 8, max: Infinity, label: 'Septic', risk: 'Critical', mortality: 'Septic arthritis. IV antibiotics + orthopedic consult.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'WBC >50k with >90% PMNs: 90% specific for septic. BUT 39% of septic arthritis has WBC <50k. Lactate >10: essentially 100% specific. Crystals do NOT exclude infection.',
    citations: [
        'Carpenter CR, et al. Evidence-based diagnostics: adult septic arthritis. Acad Emerg Med. 2011;18(8):781-796.',
        'Margaretten ME, et al. Does this adult patient have septic arthritis? JAMA. 2007;297(13):1478-1488.',
    ],
};
export const ARTH_SEPTIC_RISK_CALCULATOR = {
    id: 'arth-septic-risk',
    title: 'Septic Arthritis Risk',
    subtitle: 'Adult Risk Stratification',
    description: 'Assesses probability of septic arthritis in adults with acute monoarthritis based on clinical features. Does not replace clinical judgment.',
    fields: [
        { name: 'fever', label: 'Fever (>38°C / 100.4°F)', type: 'toggle', points: 1, description: 'Current or recent documented fever' },
        { name: 'joint-erythema', label: 'Joint Erythema', type: 'toggle', points: 1, description: 'Visible redness over joint' },
        { name: 'non-weight', label: 'Unable to Bear Weight', type: 'toggle', points: 1, description: 'Cannot walk on affected limb' },
        { name: 'acute-onset', label: 'Acute Onset (<24-48 hours)', type: 'toggle', points: 1, description: 'Rapid symptom development' },
        { name: 'dm', label: 'Diabetes Mellitus', type: 'toggle', points: 1, description: 'Known diabetes' },
        { name: 'ra', label: 'Rheumatoid Arthritis', type: 'toggle', points: 1, description: 'Established RA diagnosis' },
        { name: 'prosthetic', label: 'Prosthetic Joint', type: 'toggle', points: 2, description: 'Total joint replacement' },
        { name: 'immunocomp', label: 'Immunocompromised', type: 'toggle', points: 1, description: 'HIV, transplant, biologics, steroids' },
        { name: 'ivdu', label: 'IV Drug Use', type: 'toggle', points: 1, description: 'Active or recent IVDU' },
        { name: 'skin-infection', label: 'Overlying Skin Infection', type: 'toggle', points: 1, description: 'Cellulitis or wound over joint' },
        { name: 'recent-surgery', label: 'Recent Joint Surgery/Injection', type: 'toggle', points: 2, description: 'Within past 3 months' },
    ],
    results: [
        { min: 0, max: 2, label: 'Score 0-1', risk: 'Low Risk', mortality: 'Low probability. Consider observation if WBC and PMN low on aspirate.', colorVar: '--color-primary' },
        { min: 2, max: 4, label: 'Score 2-3', risk: 'Moderate Risk', mortality: 'Arthrocentesis required. Send cultures before antibiotics.', colorVar: '--color-warning' },
        { min: 4, max: 6, label: 'Score 4-5', risk: 'High Risk', mortality: 'Treat empirically while awaiting cultures. Ortho consult.', colorVar: '--color-danger' },
        { min: 6, max: Infinity, label: 'Score 6+', risk: 'Very High Risk', mortality: 'High probability. Empiric antibiotics + urgent ortho/ID consult.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'No scoring system reliably rules out septic arthritis. When in doubt, tap the joint and start empiric treatment.',
    citations: [
        'Shirtliff ME, Mader JT. Acute septic arthritis. Clin Microbiol Rev. 2002;15(4):527-544.',
        'Mathews CJ, et al. Bacterial septic arthritis in adults. Lancet. 2010;375(9717):846-855.',
    ],
};
export const ARTH_PATTERN_MATCHER_CALCULATOR = {
    id: 'arth-pattern-matcher',
    title: 'Joint Pattern Matcher',
    subtitle: 'Differential Generator',
    description: 'Generates differential diagnosis based on joint distribution pattern and associated clinical features.',
    fields: [
        {
            name: 'joint-count',
            label: 'Number of Joints Involved',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '1 joint (Monoarticular)', points: 1 },
                { label: '2-4 joints (Oligoarticular)', points: 2 },
                { label: '5+ joints (Polyarticular)', points: 3 },
            ],
        },
        {
            name: 'symmetry',
            label: 'Pattern',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Symmetric', points: 1 },
                { label: 'Asymmetric', points: 2 },
                { label: 'Migratory', points: 3 },
            ],
        },
        {
            name: 'joint-size',
            label: 'Predominant Joint Size',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Large joints (knee, hip, shoulder)', points: 1 },
                { label: 'Small joints (MCP, PIP, wrist)', points: 2 },
                { label: 'Mixed', points: 3 },
            ],
        },
        { name: 'dip', label: 'DIP Involvement', type: 'toggle', points: 0, description: 'Distal interphalangeal joints affected' },
        { name: 'spine', label: 'Axial/Spine Involvement', type: 'toggle', points: 0, description: 'Back pain, SI joint tenderness' },
        { name: 'dactylitis', label: 'Dactylitis (Sausage Digit)', type: 'toggle', points: 0, description: 'Entire finger/toe swollen' },
        { name: 'enthesitis', label: 'Enthesitis', type: 'toggle', points: 0, description: 'Tendon insertion pain (heel, plantar)' },
        { name: 'skin-rash', label: 'Skin Findings', type: 'toggle', points: 0, description: 'Psoriasis, nodules, pustules, malar rash' },
        { name: 'recent-infection', label: 'Recent GI or GU Infection', type: 'toggle', points: 0, description: 'Diarrhea or urethritis in past 1-4 weeks' },
        { name: 'sexually-active', label: 'Sexually Active (STI Risk)', type: 'toggle', points: 0, description: 'Consider gonococcal if young adult' },
    ],
    results: [],
    thresholdNote: 'Pattern guides differential. Mono = septic/crystal. Oligo asymmetric = spondyloarthropathy. Poly symmetric small = RA/SLE.',
    citations: [
        'Ma L, Cranney A, Holroyd-Leduc JM. Acute monoarthritis: what is the cause of my patient\'s painful swollen joint? CMAJ. 2009;180(1):59-65.',
        'Cush JJ. Approach to articular and musculoskeletal disorders. Harrison\'s Principles of Internal Medicine. 21st ed. 2022.',
    ],
    computeResult: (values) => {
        const jointCount = values['joint-count'] || 0;
        const symmetry = values['symmetry'] || 0;
        const jointSize = values['joint-size'] || 0;
        const dip = values['dip'] || 0;
        const spine = values['spine'] || 0;
        const dactylitis = values['dactylitis'] || 0;
        const enthesitis = values['enthesitis'] || 0;
        const skinRash = values['skin-rash'] || 0;
        const recentInfection = values['recent-infection'] || 0;
        const sexuallyActive = values['sexually-active'] || 0;
        const ddx = [];
        let primaryPattern = '';
        // Monoarticular
        if (jointCount === 1) {
            primaryPattern = 'Monoarticular';
            ddx.push('Septic arthritis (rule out first)');
            ddx.push('Gout');
            ddx.push('Pseudogout (CPPD)');
            ddx.push('Trauma/hemarthrosis');
            if (sexuallyActive === 1)
                ddx.push('Gonococcal arthritis');
        }
        // Oligoarticular
        else if (jointCount === 2) {
            primaryPattern = 'Oligoarticular';
            if (symmetry === 2 || spine === 1 || enthesitis === 1) {
                ddx.push('Reactive arthritis');
                ddx.push('Psoriatic arthritis');
                ddx.push('Ankylosing spondylitis');
            }
            if (recentInfection === 1)
                ddx.push('Reactive arthritis (post-infectious)');
            if (sexuallyActive === 1)
                ddx.push('Gonococcal arthritis (migratory)');
            ddx.push('Early RA');
        }
        // Polyarticular
        else if (jointCount === 3) {
            primaryPattern = 'Polyarticular';
            if (symmetry === 1 && jointSize === 2) {
                ddx.push('Rheumatoid arthritis');
                ddx.push('SLE');
                ddx.push('Viral arthritis (Parvovirus, Hepatitis)');
            }
            if (dip === 1)
                ddx.push('Psoriatic arthritis (DIP pattern)');
            if (dip === 1 && jointSize === 2)
                ddx.push('Osteoarthritis');
            if (skinRash === 1)
                ddx.push('SLE, Psoriatic arthritis');
        }
        // Additional modifiers
        if (dactylitis === 1)
            ddx.push('Psoriatic arthritis, Reactive arthritis');
        if (spine === 1)
            ddx.push('Spondyloarthropathy (AS, PsA, Reactive)');
        if (ddx.length === 0) {
            return {
                value: '--',
                label: 'Select Pattern',
                description: 'Complete the fields to generate differential.',
                colorVar: '--color-text-muted',
            };
        }
        // Remove duplicates
        const uniqueDdx = [...new Set(ddx)];
        return {
            value: primaryPattern,
            label: 'Differential Diagnosis',
            description: uniqueDdx.slice(0, 5).join(' | '),
            colorVar: '--color-warning',
        };
    },
};
export const ARTH_LAB_INTERPRETER_CALCULATOR = {
    id: 'arth-lab-interpreter',
    title: 'Arthritis Lab Interpreter',
    subtitle: 'RF, ANA, CCP, Uric Acid, ESR/CRP',
    description: 'Interprets common rheumatologic laboratory tests in the context of arthritis workup.',
    fields: [
        {
            name: 'rf',
            label: 'Rheumatoid Factor (RF)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not tested', points: 0 },
                { label: 'Negative', points: 0 },
                { label: 'Low positive (1-3x ULN)', points: 1 },
                { label: 'High positive (>3x ULN)', points: 2 },
            ],
        },
        {
            name: 'ccp',
            label: 'Anti-CCP Antibodies',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not tested', points: 0 },
                { label: 'Negative', points: 0 },
                { label: 'Positive', points: 3 },
            ],
        },
        {
            name: 'ana',
            label: 'ANA (Antinuclear Antibody)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not tested', points: 0 },
                { label: 'Negative (<1:40)', points: 0 },
                { label: 'Low positive (1:40-1:80)', points: 1 },
                { label: 'Moderate positive (1:160-1:320)', points: 2 },
                { label: 'High positive (≥1:640)', points: 3 },
            ],
        },
        {
            name: 'uric-acid',
            label: 'Serum Uric Acid',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not tested', points: 0 },
                { label: 'Normal (<6.8 mg/dL)', points: 0 },
                { label: 'Elevated (6.8-9 mg/dL)', points: 1 },
                { label: 'Markedly elevated (>9 mg/dL)', points: 2 },
            ],
        },
        {
            name: 'esr',
            label: 'ESR',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not tested', points: 0 },
                { label: 'Normal', points: 0 },
                { label: 'Mildly elevated (20-40)', points: 1 },
                { label: 'Moderately elevated (40-100)', points: 2 },
                { label: 'Markedly elevated (>100)', points: 3 },
            ],
        },
        {
            name: 'crp',
            label: 'CRP',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not tested', points: 0 },
                { label: 'Normal (<1 mg/dL)', points: 0 },
                { label: 'Elevated (1-5 mg/dL)', points: 1 },
                { label: 'Markedly elevated (>5 mg/dL)', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Labs are supportive, not diagnostic. RF is 5% positive in healthy people. ANA is 15-20% positive in healthy individuals. Uric acid may be NORMAL during acute gout flare (20-40%).',
    citations: [
        'Nishimura K, et al. Meta-analysis: diagnostic accuracy of anti-cyclic citrullinated peptide antibody and rheumatoid factor for rheumatoid arthritis. Ann Intern Med. 2007;146(11):797-808.',
        'FitzGerald JD, et al. 2020 ACR Guideline for the Management of Gout. Arthritis Care Res. 2020;72(6):744-760.',
    ],
    computeResult: (values) => {
        const rf = values['rf'] || 0;
        const ccp = values['ccp'] || 0;
        const ana = values['ana'] || 0;
        const uricAcid = values['uric-acid'] || 0;
        const esr = values['esr'] || 0;
        const crp = values['crp'] || 0;
        const findings = [];
        // RF interpretation
        if (rf === 2)
            findings.push('High RF: suggests RA (also: Sjogren, HCV, cryoglobulinemia)');
        else if (rf === 1)
            findings.push('Low RF: nonspecific, seen in 5% healthy population');
        // Anti-CCP interpretation
        if (ccp === 3)
            findings.push('Anti-CCP+: highly specific for RA (>95%), can precede symptoms');
        // ANA interpretation
        if (ana >= 3)
            findings.push('High ANA: suggests SLE, drug-induced lupus, Sjogren, scleroderma');
        else if (ana === 2)
            findings.push('Moderate ANA: evaluate for connective tissue disease');
        else if (ana === 1)
            findings.push('Low ANA: often nonspecific, present in 15-20% healthy individuals');
        // Uric acid interpretation
        if (uricAcid === 2)
            findings.push('High uric acid: risk factor for gout but may be normal during flare');
        else if (uricAcid === 1)
            findings.push('Mildly elevated uric acid: monitor, consider dietary modification');
        // Inflammatory markers
        if (esr >= 2 || crp >= 2)
            findings.push('Elevated inflammatory markers: supports inflammatory process');
        if (esr === 3)
            findings.push('ESR >100: consider infection, malignancy, vasculitis');
        if (findings.length === 0) {
            return {
                value: '--',
                label: 'No Labs Entered',
                description: 'Enter lab values for interpretation.',
                colorVar: '--color-text-muted',
            };
        }
        // Determine overall pattern
        let pattern = 'Mixed findings';
        if (ccp === 3 || rf === 2)
            pattern = 'RA pattern';
        else if (ana >= 2)
            pattern = 'CTD screening positive';
        else if (uricAcid >= 1)
            pattern = 'Crystal disease risk';
        else if (esr >= 2 || crp >= 2)
            pattern = 'Inflammatory';
        return {
            value: pattern,
            label: 'Lab Interpretation',
            description: findings.join(' | '),
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// Newman Criteria Calculator
// -------------------------------------------------------------------
export const NEWMAN_CRITERIA_CALCULATOR = {
    id: 'newman-criteria',
    title: 'Newman Criteria',
    subtitle: 'Adult Septic Arthritis Diagnosis',
    description: 'Diagnostic criteria for septic arthritis in adults. Any positive criterion is diagnostic.',
    fields: [
        { name: 'gram-stain', label: 'Positive Gram stain', type: 'toggle', points: 1, description: 'Organisms seen on synovial fluid microscopy' },
        { name: 'culture', label: 'Positive synovial culture', type: 'toggle', points: 1, description: 'Growth on synovial fluid culture' },
        { name: 'purulent', label: 'Grossly purulent synovial fluid', type: 'toggle', points: 1, description: 'Visually purulent aspirate' },
        { name: 'blood-cx', label: 'Positive blood culture + clinical features', type: 'toggle', points: 1, description: 'Bacteremia with compatible joint findings' },
    ],
    results: [
        { min: 0, max: 1, label: 'Not Diagnostic', risk: 'Criteria Not Met', mortality: 'Does not rule out septic arthritis - treat if high clinical suspicion', colorVar: '--color-warning' },
        { min: 1, max: Infinity, label: 'Diagnostic', risk: 'Septic Arthritis Confirmed', mortality: 'Treat with IV antibiotics + orthopedic consultation for drainage', colorVar: '--color-danger' },
    ],
    thresholdNote: 'All acute monoarticular arthritis is septic arthritis until proven otherwise. Treat empirically while awaiting culture.',
    citations: [
        'Newman JH. Review of septic arthritis throughout the antibiotic era. Ann Rheum Dis. 1976;35(3):198-205.',
        'Sharff KA, et al. Acute septic arthritis in adults. Am Fam Physician. 2013;87(11):745-754.',
    ],
};
// -------------------------------------------------------------------
// Gonococcal Arthritis Guide (Septic Arthritis)
// -------------------------------------------------------------------
export const GC_ARTHRITIS_CALCULATOR = {
    id: 'gc-arthritis',
    title: 'Gonococcal vs Non-Gonococcal',
    subtitle: 'Septic Arthritis Differentiation',
    description: 'Distinguishes gonococcal (DGI) from non-gonococcal septic arthritis. Different treatment and prognosis.',
    fields: [
        { name: 'age', label: 'Age 15-40', type: 'toggle', points: 1, description: 'Sexually active age group' },
        { name: 'polyarticular', label: 'Polyarticular or migratory', type: 'toggle', points: 1, description: 'Multiple joints or migrating pattern' },
        { name: 'skin', label: 'Skin lesions', type: 'toggle', points: 1, description: 'Pustular or vesicular rash, often on extremities' },
        { name: 'tenosynovitis', label: 'Tenosynovitis', type: 'toggle', points: 1, description: 'Inflammation along tendon sheaths' },
        { name: 'risk', label: 'STI risk factors', type: 'toggle', points: 1, description: 'New partner, multiple partners, MSM, unprotected sex' },
    ],
    results: [
        { min: 4, max: Infinity, label: 'Likely GC', risk: 'Gonococcal Arthritis (DGI)', mortality: 'Classic triad: tenosynovitis, dermatitis, polyarthralgia. Treat with ceftriaxone + azithromycin.', colorVar: '--color-warning' },
        { min: 2, max: 4, label: 'Consider GC', risk: 'Possible Gonococcal', mortality: 'Test for GC (NAAT all sites). Add GC coverage empirically.', colorVar: '--color-warning' },
        { min: 0, max: 2, label: 'Non-GC Pattern', risk: 'Non-Gonococcal Arthritis', mortality: 'Classic bacterial: S. aureus most common. Gram-positive coverage.', colorVar: '--color-primary' },
    ],
    thresholdNote: 'GC: ceftriaxone 1g IV q24h + azithromycin 1g x1. Non-GC: vancomycin + ceftriaxone pending culture.',
    citations: [
        'CDC STI Treatment Guidelines 2021. Gonococcal Infections.',
        'Rice PA. Gonococcal arthritis (disseminated gonococcal infection). Infect Dis Clin North Am. 2005;19(4):853-861.',
    ],
};
// -------------------------------------------------------------------
// Extensor Tendon Tools
// -------------------------------------------------------------------
export const EXTENSOR_ZONE_GUIDE_CALCULATOR = {
    id: 'extensor-zone-guide',
    title: 'Extensor Zone Guide',
    subtitle: 'Zone Classification & Management',
    description: 'Quick reference for extensor tendon zone classification, anatomy, and ED repairability.',
    fields: [],
    results: [],
    thresholdNote: 'Odd zones over joints, even zones between joints. Zones I, II, IV, V, VI often ED repairable.',
    citations: [
        'Roberts & Hedges Clinical Procedures in Emergency Medicine. 7th ed.',
        'Woo SH. Extensor Tendon Injuries. J Hand Surg Asian Pac Vol. 2019.',
    ],
    computeResult: () => {
        return {
            value: 'Zones I-VIII',
            label: 'Zone Reference',
            description: 'ZONE CLASSIFICATION:\n\nI (DIP) - Terminal tendon → MALLET FINGER\n• ED repair: Splint only (Stack splint 6-8 wks)\n\nII (Middle phalanx) - Lateral bands\n• ED repair: Yes, figure-of-8 suture\n\nIII (PIP) - Central slip → BOUTONNIERE\n• REFER: Complex anatomy, risk of boutonniere\n\nIV (Proximal phalanx) - Broad expansion\n• ED repair: Yes, horizontal mattress\n\nV (MCP) - Sagittal bands\n• ED repair: Yes, but rule out FIGHT BITE\n\nVI (Hand dorsum) - Juncturae tendinae\n• ED repair: Yes, modified Kessler\n\nVII (Wrist/retinaculum)\n• REFER: Complex, retinaculum involvement\n\nVIII (Forearm)\n• REFER: Muscle-tendon junction',
            colorVar: '--color-info',
        };
    },
};
export const EXTENSOR_SUTURE_GUIDE_CALCULATOR = {
    id: 'extensor-suture-guide',
    title: 'Extensor Suture Selection',
    subtitle: 'Suture Technique by Zone',
    description: 'Recommended suture techniques and materials for extensor tendon repair by zone.',
    fields: [],
    results: [],
    thresholdNote: 'Use 4-0 or 5-0 nonabsorbable (nylon, prolene) for most repairs. Absorbable OK for pediatric.',
    citations: [
        'Roberts & Hedges Clinical Procedures in Emergency Medicine. 7th ed.',
        'Newport ML. Extensor tendon injuries in the hand. J Am Acad Orthop Surg. 1997;5(2):59-66.',
    ],
    computeResult: () => {
        return {
            value: 'Techniques',
            label: 'Suture Guide',
            description: 'SUTURE SELECTION BY ZONE:\n\nZONE I (Mallet):\n• NO suture - Stack splint 6-8 weeks\n• DIP in 0° extension (slight hyperextension OK)\n\nZONE II (Lateral bands):\n• 5-0 nonabsorbable\n• Figure-of-8 or horizontal mattress\n\nZONE IV-V (Phalanx/MCP):\n• 4-0 nonabsorbable\n• Horizontal mattress OR modified Kessler\n\nZONE VI (Hand):\n• 4-0 nonabsorbable\n• Modified Kessler core + epitendinous\n\nKEY PRINCIPLES:\n• Buried knots (away from tendon surface)\n• Minimal handling of tendon\n• Test repair with gentle ROM before splint',
            colorVar: '--color-primary',
        };
    },
};
export const EXTENSOR_SPLINT_GUIDE_CALCULATOR = {
    id: 'extensor-splint-guide',
    title: 'Extensor Splint Protocol',
    subtitle: 'Immobilization by Zone',
    description: 'Splinting positions and durations for extensor tendon injuries by zone.',
    fields: [],
    results: [],
    thresholdNote: 'All extensor repairs require 4-6 weeks immobilization. Hand therapy follow-up essential.',
    citations: [
        'Evans RB. A study of the zone I flexor tendon injury and implications for treatment. J Hand Ther. 1990;3(3):133-148.',
        'Sameem M, et al. A systematic review of rehabilitation protocols for extensor tendon injuries. Plast Surg. 2009.',
    ],
    computeResult: () => {
        return {
            value: 'Splint Guide',
            label: 'Immobilization Protocol',
            description: 'SPLINTING BY ZONE:\n\nZONE I (Mallet):\n• Stack splint or aluminum\n• DIP 0° extension (PIP free)\n• 6-8 weeks continuous, then 2 weeks night only\n• NEVER let DIP flex during treatment\n\nZONE II:\n• DIP extension splint\n• 6 weeks\n\nZONE III (Boutonniere):\n• PIP extension splint (DIP free)\n• 6 weeks\n\nZONE IV-VI:\n• Dorsal wrist splint\n• Wrist 30-45° extension\n• MCP 15-20° flexion\n• IP joints free (for zones IV-V)\n• 4-6 weeks\n\nHAND THERAPY:\n• Refer all for supervised rehab\n• Controlled motion protocols reduce adhesions',
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Shoulder Dislocation Calculators
// -------------------------------------------------------------------
export const ISIS_SCORE_CALCULATOR = {
    id: 'isis-score',
    title: 'ISIS Score',
    subtitle: 'Instability Severity Index Score',
    description: 'The ISIS (Instability Severity Index Score) predicts recurrence risk after arthroscopic Bankart repair. Helps guide surgical decision-making between arthroscopic vs augmented (Latarjet) repair.',
    fields: [
        { name: 'age', label: 'Age <20 years at surgery', type: 'toggle', points: 2 },
        { name: 'contact', label: 'Contact or forced overhead sport', type: 'toggle', points: 2, description: 'Rugby, wrestling, hockey, volleyball, etc.' },
        { name: 'competitive', label: 'Competitive sports participation', type: 'toggle', points: 2 },
        { name: 'hyperlaxity', label: 'Shoulder hyperlaxity', type: 'toggle', points: 1, description: 'Generalized ligamentous laxity' },
        { name: 'hill-sachs', label: 'Hill-Sachs on external rotation AP', type: 'toggle', points: 2, description: 'Visible on AP view in external rotation' },
        { name: 'glenoid-loss', label: 'Glenoid loss of contour on AP', type: 'toggle', points: 2, description: 'Bony Bankart or glenoid bone loss' },
    ],
    results: [
        { min: 0, max: 4, label: 'Low Risk', risk: 'Arthroscopic Bankart Appropriate', mortality: 'Recurrence after arthroscopic Bankart: ~4%', colorVar: '--color-primary' },
        { min: 4, max: 7, label: 'Moderate Risk', risk: 'Shared Decision-Making', mortality: 'Recurrence after arthroscopic Bankart: ~70%', colorVar: '--color-warning' },
        { min: 7, max: Infinity, label: 'High Risk', risk: 'Consider Latarjet/Augmented Repair', mortality: 'Arthroscopic Bankart NOT recommended', colorVar: '--color-danger' },
    ],
    thresholdNote: 'ISIS ≥4: 70% recurrence with arthroscopic Bankart alone. ISIS >6: Latarjet or augmented repair indicated.',
    citations: [
        'Balg F, Boileau P. The instability severity index score. J Bone Joint Surg Br. 2007;89(11):1470-1477.',
    ],
};
export const SHOULDER_RECURRENCE_CALCULATOR = {
    id: 'shoulder-recurrence',
    title: 'Recurrence Risk',
    subtitle: 'Shoulder Dislocation Recurrence Prediction',
    description: 'Estimates 5-year recurrence risk after first-time anterior shoulder dislocation based on age and risk factors.',
    fields: [
        { name: 'age-group', label: 'Age at first dislocation', type: 'select', points: 0,
            selectOptions: [
                { label: '15-20 years', points: 10 },
                { label: '21-25 years', points: 8 },
                { label: '26-30 years', points: 6 },
                { label: '31-35 years', points: 4 },
                { label: '36-40 years', points: 2 },
                { label: '>40 years', points: 1 },
            ],
        },
        { name: 'male', label: 'Male sex', type: 'toggle', points: 2, description: 'OR 1.92 for recurrence' },
        { name: 'contact-sport', label: 'Contact/collision sport', type: 'toggle', points: 2, description: 'Rugby, football, hockey, wrestling' },
        { name: 'hyperlaxity', label: 'Generalized hyperlaxity', type: 'toggle', points: 1 },
        { name: 'manual-labor', label: 'Manual occupation', type: 'toggle', points: 1, description: 'Work involving overhead lifting' },
        { name: 'hill-sachs', label: 'Hill-Sachs lesion present', type: 'toggle', points: 1, description: 'On post-reduction imaging' },
        { name: 'bony-bankart', label: 'Bony Bankart lesion', type: 'toggle', points: 1, description: 'Glenoid bone loss' },
    ],
    results: [
        { min: 0, max: 5, label: 'Lower Risk', risk: 'Lower Recurrence Risk', mortality: '5-year recurrence: 10-30%', colorVar: '--color-primary' },
        { min: 5, max: 10, label: 'Moderate Risk', risk: 'Moderate Recurrence Risk', mortality: '5-year recurrence: 50-75%', colorVar: '--color-warning' },
        { min: 10, max: Infinity, label: 'High Risk', risk: 'High Recurrence Risk', mortality: '5-year recurrence: >75%', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Age <25: Surgery reduces re-dislocation significantly (RR 0.14). High-risk patients warrant early surgical referral.',
    citations: [
        'Olds M, et al. Predicting recurrent instability of the shoulder (PRIS). JOSPT. 2020;50(8):431-437.',
        'Hovelius L, et al. Primary anterior dislocation of the shoulder in young patients: a ten-year prospective study. J Bone Joint Surg Am. 1996;78(11):1677-84.',
    ],
};
export const QUEBEC_XRAY_CALCULATOR = {
    id: 'quebec-xray',
    title: 'Quebec Decision Rule',
    subtitle: 'Pre-Reduction Radiograph Decision Aid',
    description: 'Clinical decision aid for determining whether pre-reduction radiographs are necessary in anterior shoulder dislocation.',
    fields: [
        { name: 'age-40', label: 'Age >40 years', type: 'toggle', points: 3 },
        { name: 'first-episode', label: 'First episode (never dislocated before)', type: 'toggle', points: 2 },
        { name: 'high-energy', label: 'High-energy mechanism', type: 'toggle', points: 2, description: 'Fall >1 flight stairs, MVA, assault, fall from height' },
        { name: 'uncertain', label: 'Clinical uncertainty about dislocation', type: 'toggle', points: 2, description: 'Unclear if truly dislocated vs other pathology' },
        { name: 'different-mechanism', label: 'Different mechanism than usual (if recurrent)', type: 'toggle', points: 1 },
    ],
    results: [
        { min: 0, max: 2, label: 'May Defer', risk: 'Pre-Reduction Imaging Optional', mortality: 'Low fracture risk (<1%). May reduce without imaging.', colorVar: '--color-primary' },
        { min: 2, max: 4, label: 'Consider Imaging', risk: 'Consider Pre-Reduction Radiographs', mortality: 'Moderate fracture risk. Use clinical judgment.', colorVar: '--color-warning' },
        { min: 4, max: Infinity, label: 'Image First', risk: 'Pre-Reduction Imaging Recommended', mortality: 'Higher fracture risk. Obtain radiographs before reduction.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Pre-reduction radiographs add ~30 min to treatment. 37.5% of fractures only visible post-reduction. Clinical certainty by experienced provider may allow deferral.',
    citations: [
        'Hendey GW, et al. Selective radiography in 100 patients with suspected shoulder dislocation. J Emerg Med. 2006;31(1):23-28.',
        'Emond M, et al. Quebec clinical prediction rule for posterior shoulder dislocation. CJEM. 2009;11(6):543-549.',
    ],
};
// =====================================================================
// WRIST INJURY CALCULATORS
// =====================================================================
export const WRIST_REDUCTION_CALC = {
    id: 'wrist-reduction-check',
    title: 'Post-Reduction Check',
    subtitle: 'Distal radius reduction adequacy',
    description: 'Assess whether distal radius post-reduction parameters are acceptable for non-operative management.',
    results: [],
    thresholdNote: '',
    citations: ['Distal Radius Fractures. StatPearls. 2024.', 'AAOS Management of Distal Radius Fractures. 2009.'],
    fields: [
        {
            name: 'radial-shortening',
            label: 'Radial shortening',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<3mm (acceptable)', points: 0 },
                { label: '3-5mm (borderline)', points: 1 },
                { label: '>5mm (unacceptable)', points: 2 },
            ],
        },
        {
            name: 'dorsal-tilt',
            label: 'Dorsal tilt (angulation)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<10° (acceptable)', points: 0 },
                { label: '10-15° (borderline)', points: 1 },
                { label: '>15° (unacceptable)', points: 2 },
            ],
        },
        {
            name: 'intra-articular',
            label: 'Intra-articular step-off',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<2mm (acceptable)', points: 0 },
                { label: '2-3mm (borderline)', points: 1 },
                { label: '>3mm (unacceptable)', points: 2 },
            ],
        },
    ],
    computeResult(values) {
        const shortening = values['radial-shortening'] || 0;
        const tilt = values['dorsal-tilt'] || 0;
        const stepoff = values['intra-articular'] || 0;
        const total = shortening + tilt + stepoff;
        if (total === 0) {
            return {
                value: 'ACCEPTABLE',
                label: 'Acceptable reduction — conservative management',
                description: '✅ **ACCEPTABLE REDUCTION**\n\n• Radial shortening <3mm\n• Dorsal tilt <10°\n• Intra-articular step-off <2mm\n\n**Plan:**\n• Sugar tong splint\n• Routine ortho follow-up 3-5 days\n• Post-splint neurovascular check\n• Elevation, ice, analgesia',
                colorVar: '--color-success',
            };
        }
        if (total <= 2 && shortening < 2 && tilt < 2 && stepoff < 2) {
            return {
                value: 'BORDERLINE',
                label: 'Borderline reduction — close follow-up',
                description: '⚠️ **BORDERLINE REDUCTION**\n\n• One parameter at borderline\n• May be acceptable in elderly with low functional demands\n• Higher risk of loss of reduction\n\n**Plan:**\n• Sugar tong splint\n• **Urgent ortho follow-up 24-48h**\n• Repeat films at follow-up\n• Consider surgical referral if younger, high-demand patient',
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'UNACCEPTABLE',
            label: 'Unacceptable reduction — URGENT ortho',
            description: '🚨 **UNACCEPTABLE REDUCTION**\n\n• Parameters outside acceptable range\n• High likelihood of operative fixation\n• Risk of malunion, arthritis, functional impairment\n\n**Actions:**\n• **URGENT orthopedic consultation (24-48h)**\n• Sugar tong splint for comfort\n• May require re-reduction or surgical fixation\n• Do not delay referral',
            colorVar: '--color-critical',
        };
    },
};
export const WRIST_SCAPHOID_SUSPECT = {
    id: 'wrist-scaphoid-suspect',
    title: 'Scaphoid Clinical Suspicion',
    subtitle: 'Predict scaphoid fracture risk',
    description: 'Determine likelihood of scaphoid fracture based on clinical exam when X-rays are negative or equivocal.',
    results: [],
    thresholdNote: '',
    citations: ['Acute scaphoid fractures: guidelines. PMC. 2020.'],
    fields: [
        {
            name: 'snuffbox',
            label: 'Snuffbox tenderness',
            type: 'toggle',
            points: 2,
            description: 'Tenderness in anatomic snuffbox (dorsal radial wrist)',
        },
        {
            name: 'tubercle',
            label: 'Scaphoid tubercle tenderness',
            type: 'toggle',
            points: 2,
            description: 'Volar tenderness over scaphoid tubercle',
        },
        {
            name: 'axial-load',
            label: 'Pain with thumb axial loading',
            type: 'toggle',
            points: 1,
            description: 'Pain when pushing along thumb axis',
        },
        {
            name: 'foosh',
            label: 'FOOSH mechanism',
            type: 'toggle',
            points: 1,
            description: 'Fall on outstretched hand',
        },
    ],
    computeResult(values) {
        const snuffbox = values.snuffbox || 0;
        const tubercle = values.tubercle || 0;
        const axial = values['axial-load'] || 0;
        const foosh = values.foosh || 0;
        const score = snuffbox + tubercle + axial + foosh;
        if (score >= 4) {
            return {
                value: 'HIGH',
                label: 'HIGH suspicion — immobilize NOW',
                description: '🚨 **HIGH CLINICAL SUSPICION**\n\n• Snuffbox + tubercle tenderness = scaphoid fracture until proven otherwise\n• Plain X-rays only 70% sensitive\n\n**Actions:**\n1. **Thumb spica splint immediately** (even if X-rays negative)\n2. Arrange MRI or CT in 3-5 days\n3. Patient education on AVN risk\n4. Follow-up with hand specialist\n\n**Do NOT dismiss as sprain**',
                colorVar: '--color-critical',
            };
        }
        if (score >= 2) {
            return {
                value: 'MODERATE',
                label: 'MODERATE suspicion — splint and image',
                description: '⚠️ **MODERATE CLINICAL SUSPICION**\n\n• Some clinical features present\n• Cannot exclude scaphoid fracture\n\n**Actions:**\n1. Thumb spica splint\n2. Consider MRI/CT in 3-5 days OR\n3. Repeat X-rays in 10-14 days\n4. Ortho follow-up\n\n**Better to over-treat than miss it**',
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'LOW',
            label: 'LOW suspicion — but still consider imaging',
            description: '**LOW CLINICAL SUSPICION**\n\n• Minimal clinical features\n• Lower probability of scaphoid fracture\n\n**Options:**\n• Volar splint for comfort\n• Return precautions: if pain worsens or persists >7 days → re-evaluate\n• Low threshold to splint and image if any doubt\n\n**Remember:** Missed scaphoid → AVN, nonunion, disability',
            colorVar: '--color-success',
        };
    },
};
export const WRIST_DRUJ_STABILITY = {
    id: 'wrist-druj-stability',
    title: 'DRUJ Stability Test',
    subtitle: 'Distal radioulnar joint assessment',
    description: 'Assess DRUJ stability after reduction or with ulnar styloid fracture.',
    results: [],
    thresholdNote: '',
    citations: ['Distal Radioulnar Joint Instability. PMC. 2015.'],
    fields: [
        {
            name: 'laxity',
            label: 'DRUJ laxity with stress',
            type: 'select',
            points: 0,
            description: 'Ballottement test: push ulnar head dorsal/volar',
            selectOptions: [
                { label: 'Stable (minimal movement, solid endpoint)', points: 0 },
                { label: 'Mild laxity (some movement, firm endpoint)', points: 1 },
                { label: 'Gross instability (subluxates easily, no endpoint)', points: 2 },
            ],
        },
        {
            name: 'ulnar-styloid',
            label: 'Ulnar styloid fracture',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Tip fracture (<2mm displacement)', points: 0 },
                { label: 'Base fracture (>2mm displacement)', points: 2 },
            ],
        },
        {
            name: 'rotation',
            label: 'Forearm rotation limitation',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Full pronation/supination', points: 0 },
                { label: 'Mild limitation or pain', points: 1 },
                { label: 'Severe limitation or locked', points: 2 },
            ],
        },
    ],
    computeResult(values) {
        const laxity = values.laxity || 0;
        const styloid = values['ulnar-styloid'] || 0;
        const rotation = values.rotation || 0;
        const score = laxity + styloid + rotation;
        if (score >= 4 || laxity >= 2) {
            return {
                value: 'UNSTABLE',
                label: 'UNSTABLE DRUJ — URGENT ortho',
                description: '🚨 **UNSTABLE DRUJ**\n\n• Gross instability on exam\n• High likelihood of operative fixation\n• Cannot be managed conservatively\n\n**Actions:**\n1. Above-elbow splint in position of stability (supination for dorsal instability, pronation for volar)\n2. **URGENT orthopedic referral (24-48h)**\n3. May require K-wire fixation\n4. Do not delay — chronic instability is disabling',
                colorVar: '--color-critical',
            };
        }
        if (score >= 2) {
            return {
                value: 'BORDERLINE',
                label: 'Borderline stability — close follow-up',
                description: '⚠️ **BORDERLINE DRUJ STABILITY**\n\n• Some instability or concerning features\n• May be acceptable with immobilization\n• Risk of late instability\n\n**Actions:**\n1. Above-elbow splint\n2. **Urgent ortho follow-up (24-48h)**\n3. Repeat stability testing at follow-up\n4. Low threshold for surgical referral',
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'STABLE',
            label: 'Stable DRUJ — conservative management',
            description: '✅ **STABLE DRUJ**\n\n• Minimal laxity on stress testing\n• Likely to do well with immobilization\n\n**Actions:**\n• Sugar tong splint (limits rotation)\n• Routine ortho follow-up 3-5 days\n• Re-assess stability at follow-up\n• Good prognosis for conservative management',
            colorVar: '--color-success',
        };
    },
};
export const WRIST_CARPAL_TUNNEL_RISK = {
    id: 'wrist-cts-risk',
    title: 'Acute CTS Risk',
    subtitle: 'Carpal tunnel syndrome after wrist fracture',
    description: 'Predict risk of acute carpal tunnel syndrome after wrist fracture. Up to 20% of wrist fractures develop CTS.',
    results: [],
    thresholdNote: '',
    citations: ['Incidence of CTS after Distal Radius Fracture. PMC. 2022.', 'Acute CTS: Early Decompression. PMC. 2023.'],
    fields: [
        {
            name: 'median-symptoms',
            label: 'Median nerve symptoms',
            type: 'select',
            points: 0,
            description: 'Paresthesias in thumb/index/middle/radial ring finger',
            selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Mild paresthesias', points: 2 },
                { label: 'Severe paresthesias or motor weakness', points: 4 },
            ],
        },
        {
            name: 'displacement',
            label: 'Fracture displacement',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Minimal displacement', points: 0 },
                { label: 'Moderate displacement', points: 1 },
                { label: 'Severe displacement or comminution', points: 2 },
            ],
        },
        {
            name: 'swelling',
            label: 'Soft tissue swelling',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Mild', points: 0 },
                { label: 'Moderate', points: 1 },
                { label: 'Severe/tense', points: 2 },
            ],
        },
        {
            name: 'dislocation',
            label: 'Associated dislocation',
            type: 'toggle',
            points: 2,
            description: 'Perilunate, lunate, or radiocarpal dislocation',
        },
    ],
    computeResult(values) {
        const median = values['median-symptoms'] || 0;
        const displacement = values.displacement || 0;
        const swelling = values.swelling || 0;
        const dislocation = values.dislocation || 0;
        const score = median + displacement + swelling + dislocation;
        if (median >= 2) {
            return {
                value: 'PRESENT',
                label: 'ACUTE CTS PRESENT — decompress NOW',
                description: '🚨 **ACUTE CARPAL TUNNEL SYNDROME**\n\n• Median nerve symptoms present\n• Urgent decompression improves outcomes\n• Best results if decompressed <40 hours\n\n**Actions:**\n1. **EMERGENT orthopedic consultation**\n2. Elevate, ice, loosen splint\n3. May require urgent carpal tunnel release + fracture fixation\n4. Do NOT delay — permanent nerve damage possible\n\n**Prognosis:** Worse than idiopathic CTS if not treated urgently',
                colorVar: '--color-critical',
            };
        }
        if (score >= 4) {
            return {
                value: 'HIGH RISK',
                label: 'HIGH RISK for acute CTS — monitor closely',
                description: '⚠️ **HIGH RISK FOR ACUTE CTS**\n\n• Multiple risk factors present\n• Up to 20% of wrist fractures develop CTS\n• Early recognition critical\n\n**Actions:**\n1. Educate patient on median nerve symptoms\n2. Strict elevation protocol\n3. Ice, analgesia\n4. **Close monitoring** — return immediately if numbness/tingling develops\n5. Consider urgent ortho referral (24-48h)\n\n**Symptoms to watch:** Thumb/index/middle finger numbness, thenar weakness',
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'LOW RISK',
            label: 'Lower risk — but educate on symptoms',
            description: '**LOWER RISK FOR ACUTE CTS**\n\n• Fewer risk factors\n• Still possible (up to 20% overall incidence)\n\n**Discharge Instructions:**\n• Educate on median nerve symptoms\n• Strict elevation × 48-72 hours\n• Return precautions: numbness, tingling, weakness in thumb/index/middle fingers\n• Ice, analgesia\n\n**If symptoms develop → return immediately**',
            colorVar: '--color-success',
        };
    },
};
export const WRIST_SPLINT_SELECTOR = {
    id: 'wrist-splint-selector',
    title: 'Splint Selector',
    subtitle: 'Choose the right wrist splint',
    description: 'Select appropriate splint type based on injury pattern.',
    results: [],
    thresholdNote: '',
    citations: ['Splints and Casts: Indications and Methods. AAFP. 2009.'],
    fields: [
        {
            name: 'injury-type',
            label: 'Injury type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Distal radius fracture (Colles, Smith, Barton)', points: 1 },
                { label: 'Scaphoid fracture (confirmed or suspected)', points: 2 },
                { label: 'Other carpal fracture (triquetrum, lunate, hamate)', points: 3 },
                { label: 'Ulnar styloid or DRUJ injury', points: 4 },
                { label: 'Soft tissue injury / ligament sprain', points: 5 },
            ],
        },
    ],
    computeResult(values) {
        const type = values['injury-type'] || 1;
        if (type === 1) {
            return {
                value: 'SUGAR TONG',
                label: 'Sugar Tong Splint — limits rotation',
                description: '**SUGAR TONG SPLINT**\n\n**Best for:** Distal radius fractures (Colles, Smith, Barton)\n\n**Position:**\n• Forearm neutral rotation\n• Wrist neutral to 10-20° extension\n• Elbow 90° flexion\n\n**Coverage:** U-shaped from dorsal MCPs → around elbow → volar MCPs\n\n**Advantage:** Limits forearm rotation (pronation/supination)\n\n**Application:**\n• Stockinette + padding\n• 8-10 layers plaster OR 3-4 layers fiberglass\n• Cover 1/2 to 2/3 circumference\n• Smooth edges',
                colorVar: '--color-primary',
            };
        }
        if (type === 2) {
            return {
                value: 'THUMB SPICA',
                label: 'Thumb Spica — includes thumb IP joint',
                description: '**THUMB SPICA SPLINT**\n\n**Best for:** Scaphoid fractures (confirmed or suspected)\n\n**⚠️ CRITICAL:** Use even if X-rays negative but clinical suspicion high\n\n**Position:**\n• Forearm neutral\n• Wrist extended 20-30°\n• Thumb in "soda can" grasp position\n\n**Coverage:** Radial forearm to just past thumb IP joint\n\n**Why thumb IP included:** Scaphoid moves with thumb — immobilization reduces fracture motion and AVN risk\n\n**Application:**\n• Include thumb IP joint\n• Palmar crease free for finger flexion\n• Radial side only (not circumferential)',
                colorVar: '--color-primary',
            };
        }
        if (type === 3) {
            return {
                value: 'VOLAR SPLINT',
                label: 'Volar Splint — allows thumb motion',
                description: '**VOLAR SPLINT**\n\n**Best for:** Carpal fractures (triquetrum, lunate, hamate), soft tissue injuries\n\n**Position:**\n• Wrist 20° extension\n\n**Coverage:** Volar forearm from proximal forearm to just proximal to MCP joints\n\n**Advantage:** Allows free thumb motion (good for non-scaphoid carpal injuries)\n\n**Application:**\n• Stockinette + padding\n• Volar surface only\n• Smooth, rolled edges\n\n**Note:** Some carpal fractures (scaphoid, trapezium) require thumb spica instead',
                colorVar: '--color-primary',
            };
        }
        if (type === 4) {
            return {
                value: 'SUGAR TONG OR ABOVE-ELBOW',
                label: 'Sugar Tong or Above-Elbow Splint',
                description: '**SUGAR TONG OR ABOVE-ELBOW SPLINT**\n\n**Best for:** Ulnar styloid fractures, DRUJ injuries\n\n**Choice depends on DRUJ stability:**\n\n**Stable DRUJ:**\n• Sugar tong splint (limits rotation)\n• Forearm neutral rotation\n\n**Unstable DRUJ:**\n• **Above-elbow cast** in position of stability\n• Dorsal dislocation → supination\n• Volar dislocation → pronation\n• Elbow 90° flexion\n• Duration: 4-6 weeks\n\n**Application:** Same as sugar tong but may need above-elbow immobilization for unstable DRUJ',
                colorVar: '--color-primary',
            };
        }
        return {
            value: 'VOLAR',
            label: 'Volar Splint — for comfort',
            description: '**VOLAR SPLINT**\n\n**Best for:** Soft tissue injuries, sprains, suspected but unconfirmed fractures\n\n**Position:** Wrist 20° extension\n\n**Coverage:** Volar forearm to proximal to MCPs\n\n**Use for:**\n• Wrist sprains\n• Contusions\n• Comfort splinting while awaiting imaging\n• Non-displaced carpal fractures\n\n**Follow-Up:** Re-evaluate if symptoms persist >7 days or worsen',
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Diabetic Foot Wounds Calculators
// -------------------------------------------------------------------
export const DFW_WAGNER_PEDIS_CALCULATOR = {
    id: 'dfw-wagner-pedis',
    title: 'Wagner / PEDIS Classification',
    subtitle: 'Wound Depth & Severity',
    description: 'Classify diabetic foot ulcer severity using Wagner and PEDIS systems.',
    fields: [
        { name: 'wagner-depth', label: 'Wound depth (Wagner)', type: 'select', points: 0, selectOptions: [
                { label: 'Grade 0: Pre-ulcerative or healed', points: 0 },
                { label: 'Grade 1: Superficial ulcer (partial thickness)', points: 1 },
                { label: 'Grade 2: Deep ulcer to tendon/capsule/bone', points: 2 },
                { label: 'Grade 3: Deep with abscess/osteomyelitis', points: 3 },
                { label: 'Grade 4: Localized gangrene (forefoot)', points: 4 },
                { label: 'Grade 5: Extensive gangrene (whole foot)', points: 5 },
            ] },
        { name: 'perfusion', label: 'PEDIS: Perfusion', type: 'select', points: 0, selectOptions: [
                { label: 'Grade 1: No PAD (ABI 0.9-1.1, palpable pulses)', points: 1 },
                { label: 'Grade 2: PAD, not critical (ABI 0.5-0.9)', points: 2 },
                { label: 'Grade 3: Critical limb ischemia (ABI <0.5)', points: 3 },
            ] },
        { name: 'extent', label: 'PEDIS: Extent (largest diameter)', type: 'select', points: 0, selectOptions: [
                { label: '< 1 cm', points: 1 },
                { label: '1-3 cm', points: 2 },
                { label: '> 3 cm', points: 3 },
            ] },
        { name: 'depth-pedis', label: 'PEDIS: Depth', type: 'select', points: 0, selectOptions: [
                { label: 'Grade 1: Superficial (skin only)', points: 1 },
                { label: 'Grade 2: Deep (below dermis)', points: 2 },
                { label: 'Grade 3: All layers including bone', points: 3 },
            ] },
        { name: 'sensation', label: 'PEDIS: Sensation', type: 'select', points: 0, selectOptions: [
                { label: 'Grade 1: No loss of protective sensation', points: 1 },
                { label: 'Grade 2: Loss of protective sensation', points: 2 },
            ] },
    ],
    results: [],
    thresholdNote: 'Wagner is simpler for quick grading. PEDIS is more comprehensive and includes perfusion/infection status.',
    citations: ['Wagner FW. Foot Ankle. 1981.', 'Lipsky BA et al. IDSA DFI Guidelines. CID. 2012.'],
    computeResult: (values) => {
        const wagner = values['wagner-depth'] || 0;
        const perfusion = values['perfusion'] || 1;
        const extent = values['extent'] || 1;
        const depth = values['depth-pedis'] || 1;
        const sensation = values['sensation'] || 1;
        let wagnerDesc = '';
        let risk = '';
        let colorVar = '--color-decision-active';
        if (wagner === 0) {
            wagnerDesc = '**Wagner Grade 0:** No open ulcer, high-risk foot\n\nFocus on prevention: offloading, foot care education, quarterly podiatry.';
            risk = 'LOW';
        }
        else if (wagner === 1) {
            wagnerDesc = '**Wagner Grade 1:** Superficial ulcer\n\nOffloading + wound care usually sufficient. Weekly f/u until healed.';
            risk = 'LOW';
        }
        else if (wagner === 2) {
            wagnerDesc = '**Wagner Grade 2:** Deep ulcer (tendon/capsule/bone exposed)\n\nProbe-to-bone test. Consider MRI if osteo suspected. Aggressive wound care.';
            risk = 'MODERATE';
            colorVar = '--color-warning';
        }
        else if (wagner === 3) {
            wagnerDesc = '**Wagner Grade 3:** Deep with abscess or osteomyelitis\n\nAdmit for IV antibiotics. Surgical consult for debridement. MRI to define extent.';
            risk = 'HIGH';
            colorVar = '--color-danger';
        }
        else if (wagner === 4) {
            wagnerDesc = '**Wagner Grade 4:** Localized gangrene (forefoot)\n\nEmergent vascular surgery consult. Assess for revascularization vs partial amputation.';
            risk = 'CRITICAL';
            colorVar = '--color-danger';
        }
        else if (wagner === 5) {
            wagnerDesc = '**Wagner Grade 5:** Extensive gangrene\n\nEmergent surgery. Likely requires major amputation. Sepsis workup.';
            risk = 'CRITICAL';
            colorVar = '--color-danger';
        }
        const pedisScore = perfusion + extent + depth + sensation;
        const pedisDesc = `\n\n**PEDIS Summary:**\n• Perfusion: Grade ${perfusion}\n• Extent: Grade ${extent}\n• Depth: Grade ${depth}\n• Sensation: Grade ${sensation}\n• **Total PEDIS:** ${pedisScore}/11`;
        return { value: `Wagner ${wagner}`, label: `Risk: ${risk}`, description: wagnerDesc + pedisDesc, colorVar };
    },
};
export const DFW_IDSA_SEVERITY_CALCULATOR = {
    id: 'dfw-idsa-severity',
    title: 'IDSA Infection Severity',
    subtitle: 'Grade 1-4 Classification',
    description: 'Classify diabetic foot infection severity per IDSA/IWGDF guidelines.',
    fields: [
        { name: 'purulence', label: 'Purulence or drainage', type: 'toggle', points: 1 },
        { name: 'erythema', label: 'Erythema present', type: 'toggle', points: 1 },
        { name: 'erythema-size', label: 'If erythema, extent from wound edge', type: 'select', points: 0, selectOptions: [
                { label: 'None or < 0.5 cm', points: 0 },
                { label: '0.5-2 cm', points: 1 },
                { label: '> 2 cm', points: 2 },
            ] },
        { name: 'swelling', label: 'Local swelling or induration', type: 'toggle', points: 1 },
        { name: 'warmth', label: 'Local warmth', type: 'toggle', points: 1 },
        { name: 'pain', label: 'Pain or tenderness', type: 'toggle', points: 1 },
        { name: 'deep', label: 'Deep tissue involvement (abscess, osteo, septic joint)', type: 'toggle', points: 2 },
        { name: 'sirs', label: 'SIRS criteria met (≥2: T>38 or <36, HR>90, RR>20, WBC>12k or <4k)', type: 'toggle', points: 3 },
    ],
    results: [],
    thresholdNote: 'IDSA Grade 1 = uninfected. Grades 2-4 guide antibiotic and surgical decisions.',
    citations: ['Lipsky BA et al. IDSA DFI Guidelines. CID. 2012.', 'IWGDF Guidelines. 2023.'],
    computeResult: (values) => {
        const purulence = values['purulence'] || 0;
        const erythema = values['erythema'] || 0;
        const erythemaSize = values['erythema-size'] || 0;
        const swelling = values['swelling'] || 0;
        const warmth = values['warmth'] || 0;
        const pain = values['pain'] || 0;
        const deep = values['deep'] || 0;
        const sirs = values['sirs'] || 0;
        const localSigns = (purulence ? 1 : 0) + (erythema ? 1 : 0) + (swelling ? 1 : 0) + (warmth ? 1 : 0) + (pain ? 1 : 0);
        // Grade 4: SIRS present = severe/limb-threatening
        if (sirs) {
            return {
                value: 'Grade 4',
                label: 'SEVERE - Limb/Life Threatening',
                description: '**IDSA Grade 4: Severe Infection**\n\n• SIRS criteria met = systemic involvement\n• High risk of sepsis and limb loss\n\n**Action:**\n• Admit to hospital\n• IV broad-spectrum antibiotics immediately\n• Emergent surgical consult\n• Blood cultures, lactate, procalcitonin\n• Consider ICU if hemodynamically unstable',
                colorVar: '--color-danger',
            };
        }
        // Grade 3: Deep tissue or erythema > 2 cm
        if (deep || erythemaSize === 2) {
            return {
                value: 'Grade 3',
                label: 'MODERATE Infection',
                description: '**IDSA Grade 3: Moderate Infection**\n\n• Deep tissue involvement OR cellulitis > 2 cm from wound edge\n• No systemic signs\n\n**Action:**\n• Usually requires admission\n• IV antibiotics (cover Staph, Strep, ± GNR, ± anaerobes)\n• Surgical consult for deep debridement\n• MRI if osteomyelitis suspected\n• Transition to PO when improving',
                colorVar: '--color-warning',
            };
        }
        // Grade 2: At least 2 local signs, erythema ≤ 2 cm
        if (localSigns >= 2 || erythemaSize === 1) {
            return {
                value: 'Grade 2',
                label: 'MILD Infection',
                description: '**IDSA Grade 2: Mild Infection**\n\n• ≥ 2 local signs of inflammation\n• Cellulitis ≤ 2 cm from wound edge\n• No deep tissue involvement\n• No systemic signs\n\n**Action:**\n• Outpatient oral antibiotics (7-14 days)\n• Cover Staph and Strep\n• Wound care and offloading\n• Close follow-up in 2-3 days',
                colorVar: '--color-warning',
            };
        }
        // Grade 1: No infection
        return {
            value: 'Grade 1',
            label: 'UNINFECTED',
            description: '**IDSA Grade 1: Uninfected Wound**\n\n• Wound present but no signs of infection\n• < 2 local signs of inflammation\n\n**Action:**\n• No antibiotics needed\n• Focus on wound care\n• Offloading\n• Glycemic control\n• Vascular assessment if not healing',
            colorVar: '--color-decision-active',
        };
    },
};
export const DFW_VASCULAR_INTERPRETER_CALCULATOR = {
    id: 'dfw-vascular-interpreter',
    title: 'Vascular Assessment Interpreter',
    subtitle: 'ABI / TBI / TcPO2',
    description: 'Interpret vascular studies to assess perfusion and healing potential.',
    fields: [
        { name: 'abi', label: 'Ankle-Brachial Index (ABI)', type: 'select', points: 0, selectOptions: [
                { label: 'Not available', points: 0 },
                { label: '> 1.3 (non-compressible)', points: 1 },
                { label: '0.9-1.3 (normal)', points: 2 },
                { label: '0.7-0.89 (mild PAD)', points: 3 },
                { label: '0.5-0.69 (moderate PAD)', points: 4 },
                { label: '< 0.5 (severe PAD / CLI)', points: 5 },
            ] },
        { name: 'tbi', label: 'Toe-Brachial Index (TBI)', type: 'select', points: 0, selectOptions: [
                { label: 'Not available', points: 0 },
                { label: '> 0.7 (normal)', points: 1 },
                { label: '0.5-0.7 (mild-moderate PAD)', points: 2 },
                { label: '< 0.5 (severe PAD / CLI)', points: 3 },
            ] },
        { name: 'tcpo2', label: 'Transcutaneous oxygen (TcPO2) mmHg', type: 'select', points: 0, selectOptions: [
                { label: 'Not available', points: 0 },
                { label: '> 40 mmHg (adequate for healing)', points: 1 },
                { label: '30-40 mmHg (borderline)', points: 2 },
                { label: '< 30 mmHg (inadequate for healing)', points: 3 },
            ] },
        { name: 'pulses', label: 'Pedal pulses', type: 'select', points: 0, selectOptions: [
                { label: 'Both DP and PT palpable', points: 1 },
                { label: 'One pulse palpable', points: 2 },
                { label: 'Neither palpable, Doppler signal present', points: 3 },
                { label: 'No pulses, no Doppler signal', points: 4 },
            ] },
    ],
    results: [],
    thresholdNote: 'TBI is more reliable than ABI in diabetics (medial calcinosis makes ABI falsely high). TcPO2 > 40 mmHg suggests adequate tissue oxygenation for healing.',
    citations: ['Mills JL et al. SVS WIfI Classification. J Vasc Surg. 2014.', 'Conte MS et al. GVG Guidelines. J Vasc Surg. 2019.'],
    computeResult: (values) => {
        const abi = values['abi'] || 0;
        const tbi = values['tbi'] || 0;
        const tcpo2 = values['tcpo2'] || 0;
        const pulses = values['pulses'] || 1;
        let interpretation = '';
        let healingPotential = '';
        let colorVar = '--color-decision-active';
        let vascReferral = false;
        // ABI interpretation
        if (abi === 1) {
            interpretation += '**ABI > 1.3:** Non-compressible arteries (medial calcinosis)\n→ ABI unreliable in this patient. Use TBI or TcPO2 instead.\n\n';
        }
        else if (abi === 2) {
            interpretation += '**ABI 0.9-1.3:** Normal perfusion at ankle level\n\n';
        }
        else if (abi === 3) {
            interpretation += '**ABI 0.7-0.89:** Mild PAD - usually adequate for healing\n\n';
            colorVar = '--color-warning';
        }
        else if (abi === 4) {
            interpretation += '**ABI 0.5-0.69:** Moderate PAD - compromised healing\n\n';
            colorVar = '--color-warning';
            vascReferral = true;
        }
        else if (abi === 5) {
            interpretation += '**ABI < 0.5:** Severe PAD / Critical Limb Ischemia\n→ High amputation risk without revascularization\n\n';
            colorVar = '--color-danger';
            vascReferral = true;
        }
        // TBI interpretation
        if (tbi === 1) {
            interpretation += '**TBI > 0.7:** Adequate toe perfusion for healing\n\n';
        }
        else if (tbi === 2) {
            interpretation += '**TBI 0.5-0.7:** Reduced toe perfusion - borderline for healing\n\n';
            colorVar = '--color-warning';
        }
        else if (tbi === 3) {
            interpretation += '**TBI < 0.5:** Severely reduced perfusion - poor healing expected\n→ Vascular referral for revascularization\n\n';
            colorVar = '--color-danger';
            vascReferral = true;
        }
        // TcPO2 interpretation
        if (tcpo2 === 1) {
            interpretation += '**TcPO2 > 40 mmHg:** Adequate tissue oxygenation for wound healing\n\n';
        }
        else if (tcpo2 === 2) {
            interpretation += '**TcPO2 30-40 mmHg:** Borderline oxygenation - healing may be delayed\n\n';
            colorVar = '--color-warning';
        }
        else if (tcpo2 === 3) {
            interpretation += '**TcPO2 < 30 mmHg:** Inadequate oxygenation - wound unlikely to heal\n→ Consider hyperbaric oxygen or revascularization\n\n';
            colorVar = '--color-danger';
            vascReferral = true;
        }
        // Pulses
        if (pulses === 1) {
            interpretation += '**Pulses:** Both pedal pulses palpable - reassuring\n';
        }
        else if (pulses === 2) {
            interpretation += '**Pulses:** Only one pedal pulse palpable - further testing recommended\n';
        }
        else if (pulses === 3) {
            interpretation += '**Pulses:** No palpable pulses, Doppler signal present - PAD likely\n';
            vascReferral = true;
        }
        else if (pulses === 4) {
            interpretation += '**Pulses:** No pulses, no Doppler signal - severe ischemia\n';
            colorVar = '--color-danger';
            vascReferral = true;
        }
        if (vascReferral) {
            healingPotential = '\n\n**Recommendation:** Vascular surgery referral for revascularization assessment';
        }
        else {
            healingPotential = '\n\n**Healing potential:** Adequate with proper wound care and offloading';
        }
        return { value: vascReferral ? 'IMPAIRED' : 'ADEQUATE', label: 'Perfusion Assessment', description: interpretation + healingPotential, colorVar };
    },
};
export const DFW_OSTEO_PROBABILITY_CALCULATOR = {
    id: 'dfw-osteo-probability',
    title: 'Osteomyelitis Probability',
    subtitle: 'Clinical Risk Assessment',
    description: 'Estimate likelihood of osteomyelitis based on clinical and lab findings.',
    fields: [
        { name: 'probe-to-bone', label: 'Positive probe-to-bone test', type: 'toggle', points: 6, description: 'Metal probe touches bone through ulcer' },
        { name: 'ulcer-size', label: 'Ulcer size > 2 cm²', type: 'toggle', points: 2 },
        { name: 'ulcer-duration', label: 'Ulcer duration > 1-2 weeks', type: 'toggle', points: 1 },
        { name: 'esr', label: 'ESR > 70 mm/hr', type: 'toggle', points: 3, description: 'LR+ 11 for osteo' },
        { name: 'xray-changes', label: 'X-ray shows bone changes', type: 'toggle', points: 4, description: 'Cortical erosion, periosteal reaction, sequestrum' },
        { name: 'exposed-bone', label: 'Visible bone in wound', type: 'toggle', points: 10 },
        { name: 'sausage-toe', label: 'Sausage toe (diffuse swelling)', type: 'toggle', points: 2 },
        { name: 'recurrent', label: 'Recurrent infection same location', type: 'toggle', points: 2 },
    ],
    results: [
        { label: 'LOW probability', min: 0, max: 3, risk: 'Low Risk', mortality: 'Treat as soft tissue infection', colorVar: '--color-decision-active' },
        { label: 'MODERATE probability', min: 4, max: 8, risk: 'Moderate Risk', mortality: 'MRI recommended', colorVar: '--color-warning' },
        { label: 'HIGH probability', min: 9, max: 30, risk: 'High Risk', mortality: '6-week antibiotic course, surgery likely', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Probe-to-bone: PPV 87% in high-risk wounds, 57% in low-risk. ESR > 70 has LR+ 11 for osteo. MRI is gold standard imaging.',
    citations: ['Butalia S et al. Probe-to-bone meta-analysis. JAMA. 2008.', 'Dinh MT et al. DFI meta-analysis. CID. 2008.'],
    computeResult: (values) => {
        const ptb = values['probe-to-bone'] || 0;
        const size = values['ulcer-size'] || 0;
        const duration = values['ulcer-duration'] || 0;
        const esr = values['esr'] || 0;
        const xray = values['xray-changes'] || 0;
        const exposed = values['exposed-bone'] || 0;
        const sausage = values['sausage-toe'] || 0;
        const recurrent = values['recurrent'] || 0;
        const total = ptb + size + duration + esr + xray + exposed + sausage + recurrent;
        let probability = '';
        let recommendation = '';
        let colorVar = '--color-decision-active';
        if (total >= 9 || exposed >= 1) {
            probability = 'HIGH';
            recommendation = '**High probability of osteomyelitis**\n\n**Findings:**\n';
            if (exposed)
                recommendation += '• Visible bone = definitive\n';
            if (ptb)
                recommendation += '• Positive probe-to-bone (PPV 87% in high-risk)\n';
            if (esr)
                recommendation += '• ESR > 70 (LR+ 11)\n';
            if (xray)
                recommendation += '• X-ray bone changes\n';
            recommendation += '\n**Action:**\n• MRI if surgical planning needed\n• Consider bone biopsy for culture\n• 6-week antibiotic course\n• Surgical debridement likely needed';
            colorVar = '--color-danger';
        }
        else if (total >= 4) {
            probability = 'MODERATE';
            recommendation = '**Moderate probability of osteomyelitis**\n\n**Action:**\n• Order MRI (93% sensitive, 75% specific)\n• If MRI positive → bone biopsy for culture before starting antibiotics\n• If MRI negative → soft tissue infection only, shorter antibiotic course';
            colorVar = '--color-warning';
        }
        else {
            probability = 'LOW';
            recommendation = '**Low probability of osteomyelitis**\n\n• Treat as soft tissue infection\n• 1-2 week antibiotic course\n• Repeat assessment if not improving\n• Consider MRI if high clinical suspicion despite low score';
        }
        return { value: total.toString(), label: `${probability} Probability`, description: recommendation, colorVar };
    },
};
export const DFW_ABX_SELECTOR_CALCULATOR = {
    id: 'dfw-abx-selector',
    title: 'Antibiotic Selector',
    subtitle: 'By IDSA Grade',
    description: 'Select empiric antibiotics based on infection severity and patient factors.',
    fields: [
        { name: 'idsa-grade', label: 'IDSA Infection Grade', type: 'select', points: 0, selectOptions: [
                { label: 'Grade 1 (uninfected)', points: 1 },
                { label: 'Grade 2 (mild)', points: 2 },
                { label: 'Grade 3 (moderate)', points: 3 },
                { label: 'Grade 4 (severe)', points: 4 },
            ] },
        { name: 'mrsa-risk', label: 'MRSA risk factors', type: 'toggle', points: 1, description: 'Prior MRSA, nursing home, recent hospitalization' },
        { name: 'pseudomonas-risk', label: 'Pseudomonas risk factors', type: 'toggle', points: 1, description: 'Macerated wound, water exposure, prior Pseudomonas' },
        { name: 'anaerobe-concern', label: 'Anaerobe concern', type: 'toggle', points: 1, description: 'Foul smell, necrotic tissue, deep abscess' },
        { name: 'pcn-allergy', label: 'Penicillin allergy', type: 'toggle', points: 1 },
        { name: 'renal-impairment', label: 'Renal impairment (CrCl < 30)', type: 'toggle', points: 1 },
        { name: 'osteo', label: 'Osteomyelitis confirmed/suspected', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'Empiric coverage: Mild = Staph/Strep. Moderate/Severe = add GNR ± anaerobes ± MRSA.',
    citations: ['Lipsky BA et al. IDSA DFI Guidelines. CID. 2012.', 'IWGDF Infection Guidelines. 2023.'],
    computeResult: (values) => {
        const grade = values['idsa-grade'] || 1;
        const mrsa = values['mrsa-risk'] || 0;
        const pseudomonas = values['pseudomonas-risk'] || 0;
        // anaerobe-concern is captured by the form but logic is handled inline in regimen strings
        const pcnAllergy = values['pcn-allergy'] || 0;
        const renal = values['renal-impairment'] || 0;
        const osteo = values['osteo'] || 0;
        // Grade 1: No antibiotics
        if (grade === 1) {
            return {
                value: 'NONE',
                label: 'No Antibiotics Needed',
                description: '**IDSA Grade 1: Uninfected Wound**\n\nNo antibiotics indicated.\n\n**Focus on:**\n• Wound care and debridement\n• Offloading\n• Glycemic control\n• Vascular assessment',
                colorVar: '--color-decision-active',
            };
        }
        let regimen = '';
        let duration = '';
        let colorVar = '--color-warning';
        // Grade 2: Mild - oral outpatient
        if (grade === 2) {
            regimen = '**IDSA Grade 2: Mild Infection**\n\n**Oral Outpatient Regimen:**\n';
            if (mrsa) {
                if (pcnAllergy) {
                    regimen += '• **TMP-SMX DS** 1-2 tabs PO BID\n  OR\n• **Doxycycline** 100mg PO BID';
                }
                else {
                    regimen += '• **TMP-SMX DS** 1-2 tabs PO BID\n  OR\n• **Doxycycline** 100mg PO BID';
                }
            }
            else {
                if (pcnAllergy) {
                    regimen += '• **Cephalexin** 500mg PO QID (if mild allergy)\n  OR\n• **Clindamycin** 300-450mg PO TID';
                }
                else {
                    regimen += '• **Amoxicillin-clavulanate** 875/125mg PO BID\n  OR\n• **Cephalexin** 500mg PO QID + Metronidazole 500mg TID (if anaerobe concern)';
                }
            }
            duration = '\n\n**Duration:** 1-2 weeks (reassess at 2-3 days)';
        }
        // Grade 3: Moderate - IV or high-dose oral, usually admit
        if (grade === 3) {
            colorVar = '--color-warning';
            regimen = '**IDSA Grade 3: Moderate Infection**\n\n**Usually requires admission for IV antibiotics:**\n';
            if (pcnAllergy) {
                regimen += '• **Vancomycin** 15-20 mg/kg IV q8-12h (adjust for renal)\n  PLUS\n• **Ciprofloxacin** 400mg IV q12h + **Metronidazole** 500mg IV q8h';
                if (renal) {
                    regimen += '\n\n⚠️ Dose-adjust vanco and cipro for CrCl < 30';
                }
            }
            else {
                if (mrsa) {
                    regimen += '• **Vancomycin** 15-20 mg/kg IV q8-12h\n  PLUS\n• **Piperacillin-tazobactam** 3.375g IV q6h';
                }
                else {
                    regimen += '• **Ampicillin-sulbactam** 3g IV q6h\n  OR\n• **Piperacillin-tazobactam** 3.375g IV q6h';
                }
                if (pseudomonas) {
                    regimen += '\n\n→ Use pip-tazo for Pseudomonas coverage';
                }
            }
            duration = '\n\n**Duration:** 2-3 weeks soft tissue, 4-6 weeks if osteo';
        }
        // Grade 4: Severe - broad-spectrum IV
        if (grade === 4) {
            colorVar = '--color-danger';
            regimen = '**IDSA Grade 4: Severe/Life-Threatening**\n\n**Broad-spectrum IV - emergent start:**\n';
            if (pcnAllergy) {
                regimen += '• **Vancomycin** 25-30 mg/kg loading then 15-20 mg/kg q8-12h\n  PLUS\n• **Ciprofloxacin** 400mg IV q8h\n  PLUS\n• **Metronidazole** 500mg IV q8h';
            }
            else {
                regimen += '• **Vancomycin** 25-30 mg/kg loading then 15-20 mg/kg q8-12h\n  PLUS\n• **Piperacillin-tazobactam** 4.5g IV q6h\n  OR\n• **Meropenem** 1g IV q8h (if ESBL risk)';
            }
            regimen += '\n\n**Also:**\n• Blood cultures before antibiotics\n• Emergent surgical consult\n• Source control is critical';
            duration = '\n\n**Duration:** 2-4 weeks after source control (4-6 weeks if osteo)';
        }
        // Add osteo note
        if (osteo) {
            duration += '\n\n⚠️ **Osteomyelitis:** Bone biopsy culture preferred before antibiotics. Rifampin may be added for staph osteo (never as monotherapy).';
        }
        return { value: grade === 4 ? 'SEVERE' : grade === 3 ? 'MODERATE' : 'MILD', label: 'Antibiotic Regimen', description: regimen + duration, colorVar };
    },
};
// -------------------------------------------------------------------
// Gout & Pseudogout Calculators
// -------------------------------------------------------------------
export const GOUT_ACR_EULAR_CALCULATOR = {
    id: 'gout-acr-eular',
    title: 'ACR/EULAR Gout Classification',
    subtitle: '2015 Gout Classification Criteria',
    description: 'ACR/EULAR 2015 classification criteria for gout. Entry criterion: at least 1 episode of peripheral joint or bursal swelling, pain, or tenderness. Score ≥8 classifies as gout (Sensitivity 92%, Specificity 89%). If MSU crystals are identified, gout is confirmed without scoring.',
    fields: [
        { name: 'joint-pattern', label: 'Joint Pattern', type: 'select', points: 0, description: 'Pattern of joint/bursa involvement', selectOptions: [
                { label: 'Not scored / Other joints only', points: 0 },
                { label: 'Ankle or midfoot (as part of monoarticular/oligoarticular)', points: 1 },
                { label: '1st MTP involvement (as part of monoarticular/oligoarticular)', points: 2 },
            ],
        },
        { name: 'erythema', label: 'Erythema over affected joint', type: 'toggle', points: 1, description: 'Episode characteristic' },
        { name: 'cant-bear-touch', label: 'Can\'t bear touch or pressure', type: 'toggle', points: 1, description: 'Episode characteristic' },
        { name: 'walking-difficulty', label: 'Great difficulty walking or using joint', type: 'toggle', points: 1, description: 'Episode characteristic' },
        { name: 'time-course', label: 'Time Course', type: 'select', points: 0, description: 'Time to maximal pain (<24h), resolution (≤14d), complete between episodes', selectOptions: [
                { label: 'No typical episodes', points: 0 },
                { label: '1 typical episode', points: 1 },
                { label: 'Recurrent typical episodes', points: 2 },
            ],
        },
        { name: 'tophus', label: 'Tophus present', type: 'toggle', points: 4, description: 'Draining or chalk-like subcutaneous nodule' },
        { name: 'serum-urate', label: 'Serum Urate', type: 'select', points: 0, description: 'Highest measured urate', selectOptions: [
                { label: '< 4 mg/dL (<0.24 mmol/L)', points: -4 },
                { label: '4 - <6 mg/dL (0.24-<0.36)', points: 0 },
                { label: '6 - <8 mg/dL (0.36-<0.48)', points: 2 },
                { label: '8 - <10 mg/dL (0.48-<0.60)', points: 3 },
                { label: '≥10 mg/dL (≥0.60 mmol/L)', points: 4 },
            ],
        },
        { name: 'sf-analysis', label: 'Synovial Fluid Analysis', type: 'select', points: 0, description: 'Crystal analysis from symptomatic joint/bursa', selectOptions: [
                { label: 'Not performed', points: 0 },
                { label: 'MSU negative', points: -2 },
            ],
        },
        { name: 'imaging', label: 'Imaging Evidence', type: 'select', points: 0, description: 'US double contour OR DECT urate OR X-ray erosion', selectOptions: [
                { label: 'Not present / Not done', points: 0 },
                { label: 'Double contour sign (US) or DECT urate', points: 4 },
                { label: 'Gout-related erosion on X-ray', points: 4 },
            ],
        },
    ],
    results: [
        { min: -Infinity, max: 8, label: 'Does Not Classify as Gout', risk: 'Score <8', mortality: 'Consider alternative diagnoses', colorVar: '--color-warning' },
        { min: 8, max: Infinity, label: 'Classifies as Gout', risk: 'Score ≥8', mortality: 'Sensitivity 92%, Specificity 89%', colorVar: '--color-decision-active' },
    ],
    thresholdNote: 'Score ≥8 = Gout classification. If MSU crystals identified, gout is confirmed regardless of score.',
    citations: ['Neogi T, et al. 2015 Gout Classification Criteria. Arthritis Rheumatol. 2015;67(10):2557-2568.'],
};
export const GOUT_TREATMENT_SELECTOR_CALCULATOR = {
    id: 'gout-treatment-selector',
    title: 'Gout Treatment Selector',
    subtitle: 'Acute Flare Treatment by Contraindications',
    description: 'Selects the appropriate acute gout treatment based on patient contraindications. Per ACR 2020 guidelines.',
    fields: [
        { name: 'renal', label: 'Renal impairment (CrCl <60)', type: 'toggle', points: 1, description: 'NSAIDs relatively contraindicated' },
        { name: 'gi', label: 'GI risk (ulcer, bleed, GERD)', type: 'toggle', points: 1, description: 'NSAIDs relatively contraindicated' },
        { name: 'cvd', label: 'Cardiovascular disease', type: 'toggle', points: 1, description: 'CHF, recent MI, uncontrolled HTN' },
        { name: 'anticoag', label: 'On anticoagulation', type: 'toggle', points: 1, description: 'Increased bleeding risk with NSAIDs' },
        { name: 'diabetes', label: 'Diabetes mellitus', type: 'toggle', points: 0, description: 'Steroids will cause hyperglycemia' },
        { name: 'infection', label: 'Active infection concern', type: 'toggle', points: 0, description: 'Steroids may mask infection' },
        { name: 'cyp3a4', label: 'On CYP3A4 inhibitor', type: 'toggle', points: 0, description: 'Clarithromycin, ketoconazole, ritonavir' },
        { name: 'onset', label: 'Symptom onset >36 hours', type: 'toggle', points: 0, description: 'Colchicine less effective after 36h' },
        { name: 'single-joint', label: 'Single joint with effusion', type: 'toggle', points: 0, description: 'IA steroid preferred if aspiratable' },
    ],
    results: [],
    thresholdNote: 'Decision-logic tool. Recommendations based on ACR 2020 guidelines.',
    citations: ['Long B, et al. West J Emerg Med. 2019;20:331-341. https://pmc.ncbi.nlm.nih.gov/articles/PMC6404712/', 'Ravn C, et al. SANJO guideline. 2023. https://jbji.copernicus.org/articles/8/29/2023/', 'FitzGerald JD, et al. 2020 ACR Guideline for Management of Gout. Arthritis Care Res. 2020;72(6):744-760.'],
    computeResult: (values) => {
        const renal = values['renal'] || 0;
        const gi = values['gi'] || 0;
        const cvd = values['cvd'] || 0;
        const anticoag = values['anticoag'] || 0;
        const diabetes = values['diabetes'] || 0;
        const infection = values['infection'] || 0;
        const cyp3a4 = values['cyp3a4'] || 0;
        const onset = values['onset'] || 0;
        const singleJoint = values['single-joint'] || 0;
        const nsaidContraindicated = renal || gi || cvd || anticoag;
        const colchicineContraindicated = cyp3a4 || (renal && onset);
        if (infection)
            return { value: 'SUSPECTED INFECTION', label: 'Use septic joint pathway', description: 'Crystals do not exclude infection. Prompt aspiration/cultures, empiric IV antibiotics when concern persists, urgent orthopedics and admission for drainage. In sepsis do not delay antibiotics for aspiration. Defer gout steroids until infection is reasonably excluded.', colorVar: '--color-danger' };
        if (singleJoint === 1) {
            return { value: 'IA Steroid', label: 'Intra-articular Corticosteroid Preferred', description: '**Single joint with effusion - IA steroid is first choice.**\n\n1. Aspirate joint (diagnostic + therapeutic)\n2. Send fluid for crystals AND culture\n3. Inject only after infection is reasonably excluded; sampling or a negative Gram stain alone is insufficient\n\n**Dosing:**\n• Large joint (knee): Triamcinolone 40mg\n• Medium (ankle, wrist): 20-30mg\n• Small (MTP, MCP): 10mg', colorVar: '--color-decision-active' };
        }
        if (!nsaidContraindicated) {
            return { value: 'NSAIDs', label: 'NSAIDs Recommended', description: '**NSAIDs are first-line for acute gout.**\n\n**Options (FULL anti-inflammatory doses):**\n• Naproxen 750mg x1, then 250mg q8h\n• Indomethacin 50mg TID x2-3d, then 25mg TID\n• Ibuprofen 800mg TID\n\n**Duration:** Until flare resolves (5-7 days)', colorVar: '--color-decision-active' };
        }
        if (nsaidContraindicated && !colchicineContraindicated && onset === 0) {
            return { value: 'Colchicine', label: 'Colchicine Recommended', description: '**Colchicine - best within 36h of onset.**\n\n**Low-dose protocol:**\n• 1.2mg x1, then 0.6mg 1 hour later\n• Day 2+: 0.6mg daily or BID until resolved\n\n**CrCl <30:** Same acute dose, do NOT repeat for 2 weeks.', colorVar: '--color-decision-active' };
        }
        if (nsaidContraindicated && (colchicineContraindicated || onset === 1)) {
            const diabetesWarning = diabetes ? '\n\n⚠️ DIABETES: Will cause hyperglycemia.' : '';
            return { value: 'Steroids', label: 'Corticosteroids Recommended', description: '**Corticosteroids - first choice when NSAID/colchicine contraindicated.**\n\n**Oral prednisone:**\n• 30-40mg daily x 5 days\n\n**IM option:**\n• Triamcinolone 60mg IM x1' + diabetesWarning, colorVar: '--color-decision-active' };
        }
        return { value: '—', label: 'Select contraindications', description: 'Check applicable contraindications to generate recommendation.', colorVar: '--color-text-muted' };
    },
};
export const GOUT_COLCHICINE_DOSING_CALCULATOR = {
    id: 'gout-colchicine-dosing',
    title: 'Colchicine Dosing Calculator',
    subtitle: 'Renal-Adjusted Low-Dose Protocol',
    description: 'Calculates appropriate colchicine dosing for acute gout flare based on renal function and drug interactions.',
    fields: [
        { name: 'crcl', label: 'Creatinine Clearance (CrCl)', type: 'select', points: 0, description: 'Use Cockcroft-Gault', selectOptions: [
                { label: '>50 mL/min (normal)', points: 0 },
                { label: '30-50 mL/min (moderate CKD)', points: 1 },
                { label: '<30 mL/min (severe CKD)', points: 2 },
                { label: 'On hemodialysis', points: 3 },
            ],
        },
        { name: 'cyp3a4', label: 'On strong CYP3A4 inhibitor', type: 'toggle', points: 0, description: 'Clarithromycin, ketoconazole, ritonavir' },
        { name: 'pgp', label: 'On P-glycoprotein inhibitor', type: 'toggle', points: 0, description: 'Cyclosporine, ranolazine' },
        { name: 'onset', label: 'Time since symptom onset', type: 'select', points: 0, description: 'Colchicine most effective within 36h', selectOptions: [
                { label: '<12 hours', points: 0 },
                { label: '12-36 hours', points: 1 },
                { label: '>36 hours', points: 2 },
            ],
        },
        { name: 'prior-colch', label: 'Colchicine in past 14 days', type: 'toggle', points: 0, description: 'For prophylaxis or prior flare' },
    ],
    results: [],
    thresholdNote: 'Low-dose colchicine is as effective as high-dose with fewer side effects.',
    citations: ['FitzGerald JD, et al. 2020 ACR Guideline. Arthritis Care Res. 2020;72(6):744-760.', 'Terkeltaub RA, et al. Arthritis Rheum. 2010;62(4):1060-1068.'],
    computeResult: (values) => {
        const crcl = values['crcl'] || 0;
        const cyp3a4 = values['cyp3a4'] || 0;
        const pgp = values['pgp'] || 0;
        const onset = values['onset'] || 0;
        const priorColch = values['prior-colch'] || 0;
        if (cyp3a4 === 1 || pgp === 1) {
            const drug = cyp3a4 ? 'CYP3A4 inhibitor' : 'P-gp inhibitor';
            return { value: 'CONTRAINDICATED', label: 'Drug Interaction - Avoid Colchicine', description: `**On ${drug} - colchicine contraindicated.**\n\n**Risk:** Severe toxicity including bone marrow suppression, neuromyopathy, death.\n\n**Alternative:** Corticosteroids (prednisone 30-40mg daily x 5 days)`, colorVar: '--color-danger' };
        }
        if (onset === 2) {
            return { value: 'SUBOPTIMAL', label: 'Onset >36h - Consider Alternative', description: '**Colchicine is most effective within 36 hours.**\n\nConsider NSAIDs or corticosteroids instead.', colorVar: '--color-warning' };
        }
        if (priorColch === 1) {
            return { value: '0.6mg x1', label: 'Recent Colchicine - Reduced Dose', description: '**Recent colchicine use - give 0.6mg x1 only.**\n\nDo NOT give loading dose. Continue 0.6mg daily next day.', colorVar: '--color-warning' };
        }
        if (crcl === 0) {
            return { value: '1.2mg + 0.6mg', label: 'Standard Low-Dose Protocol', description: '**Day 1:** 1.2mg x1, then 0.6mg 1 hour later (total 1.8mg)\n**Day 2+:** 0.6mg once or twice daily until resolved', colorVar: '--color-decision-active' };
        }
        if (crcl === 1) {
            return { value: '1.2mg + 0.6mg', label: 'Standard Dose - Monitor Closely', description: '**CrCl 30-50:** Standard acute dose, then 0.6mg once daily (not BID).\n\nMonitor for GI symptoms, myopathy.', colorVar: '--color-decision-active' };
        }
        if (crcl === 2) {
            return { value: '1.2mg + 0.6mg x1', label: 'Severe CKD - Single Treatment', description: '**CrCl <30:** Give acute dose ONCE, then **do NOT repeat for 14 days.**\n\nUse steroids for ongoing treatment.', colorVar: '--color-warning' };
        }
        if (crcl === 3) {
            return { value: '0.6mg x1 ONLY', label: 'Hemodialysis - Single Reduced Dose', description: '**Hemodialysis:** Maximum 0.6mg single dose.\n**Do NOT repeat for 14 days.** Not removed by dialysis.', colorVar: '--color-warning' };
        }
        return { value: '—', label: 'Select renal function', description: 'Select CrCl to calculate appropriate dosing.', colorVar: '--color-text-muted' };
    },
};
export const GOUT_SYNOVIAL_INTERPRETER_CALCULATOR = {
    id: 'gout-synovial-interpreter',
    title: 'Synovial Fluid Interpreter',
    subtitle: 'Joint Aspiration Analysis',
    description: 'Interprets synovial fluid analysis results to guide diagnosis and management.',
    fields: [
        { name: 'infection-concern', label: 'Clinical concern for infection persists', type: 'toggle', points: 0, description: 'Overrides reassuring crystals, Gram stain or WBC' },
        { name: 'wbc', label: 'Synovial WBC Count', type: 'select', points: 0, description: 'WBC per mm³', selectOptions: [
                { label: '<2,000/mm³', points: 0 },
                { label: '2,000 - 25,000/mm³', points: 1 },
                { label: '25,000 - 50,000/mm³', points: 2 },
                { label: '50,000 - 100,000/mm³', points: 3 },
                { label: '>100,000/mm³', points: 4 },
            ],
        },
        { name: 'crystals', label: 'Crystal Analysis', type: 'select', points: 0, description: 'Polarized microscopy result', selectOptions: [
                { label: 'No crystals seen', points: 0 },
                { label: 'MSU crystals (needle, neg birefringent)', points: 1 },
                { label: 'CPP crystals (rhomboid, pos birefringent)', points: 2 },
                { label: 'Both crystal types', points: 3 },
            ],
        },
        { name: 'gram', label: 'Gram Stain', type: 'select', points: 0, description: 'Gram stain result', selectOptions: [
                { label: 'Negative / No organisms', points: 0 },
                { label: 'Gram-positive cocci', points: 1 },
                { label: 'Gram-negative organisms', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Crystals do NOT exclude septic arthritis. Infected joints can contain crystals.',
    citations: ['Long B, et al. West J Emerg Med. 2019;20:331-341. https://pmc.ncbi.nlm.nih.gov/articles/PMC6404712/', 'Ravn C, et al. SANJO guideline. 2023. https://jbji.copernicus.org/articles/8/29/2023/', 'Swan A, et al. Ann Rheum Dis. 2002;61(6):493-498.', 'Margaretten ME, et al. JAMA. 2007;297(13):1478-1488.'],
    computeResult: (values) => {
        const wbc = values['wbc'] || 0;
        const crystals = values['crystals'] || 0;
        const gram = values['gram'] || 0;
        const actions = 'Obtain synovial and blood cultures promptly before antibiotics if stable. Start empiric IV antibiotics when infection remains suspected; do not wait for toxicity or finalized cultures. Urgent orthopedics, admission and drainage planning. In sepsis, do not delay antibiotics for aspiration. Defer gout steroids until infection is reasonably excluded.';
        if (values['infection-concern'] || gram || wbc >= 3)
            return { value: 'URGENT SEPTIC EVALUATION', label: 'Infection cannot be excluded by crystals', description: 'A positive Gram stain or WBC ≥50,000 is concerning. A count of 78,000 is not reassuring because it is below 85,000. WBC alone is not diagnostic. ' + actions, colorVar: '--color-danger' };
        const finding = crystals === 1 ? 'MSU CRYSTALS' : crystals === 2 ? 'CPP CRYSTALS' : crystals === 3 ? 'MIXED CRYSTALS' : 'NO CRYSTALS SEEN';
        return { value: finding, label: 'Crystal result does not establish absence of infection', description: 'Low synovial WBC and negative Gram stain do not exclude septic arthritis. Interpret with the full clinical assessment. If concern persists: ' + actions, colorVar: '--color-warning' };
    },
};
export const GOUT_VS_SEPTIC_CALCULATOR = {
    id: 'gout-vs-septic',
    title: 'Septic Joint Safety Checklist',
    subtitle: 'Clinical Checklist, Not a Validated Rule-Out Score',
    description: 'No combination of absent checklist findings rules out septic arthritis. Crystals do NOT exclude infection; clinical concern overrides this tool.',
    fields: [
        { name: 'infection-concern', label: 'Clinical concern for infection persists', type: 'toggle', points: 0 },
        { name: 'fever', label: 'Fever ≥38.5°C (101.3°F)', type: 'toggle', points: 1, description: 'Documented temperature elevation' },
        { name: 'rigor', label: 'Rigors/chills', type: 'toggle', points: 1, description: 'Suggests bacteremia' },
        { name: 'wbc', label: 'Serum WBC >10,000', type: 'toggle', points: 1, description: 'Peripheral leukocytosis' },
        { name: 'immunocompromised', label: 'Immunocompromised', type: 'toggle', points: 2, description: 'DM, HIV, steroids, chemotherapy' },
        { name: 'ivdu', label: 'IV drug use', type: 'toggle', points: 2, description: 'High risk for septic arthritis' },
        { name: 'prosthetic', label: 'Prosthetic joint', type: 'toggle', points: 2, description: 'Periprosthetic infection risk' },
        { name: 'skin-infection', label: 'Overlying skin infection', type: 'toggle', points: 2, description: 'Cellulitis over joint' },
        { name: 'bacteremia', label: 'Known/suspected bacteremia', type: 'toggle', points: 2, description: 'Endocarditis, line infection' },
        { name: 'podagra', label: 'Classic podagra (1st MTP)', type: 'toggle', points: 0, description: 'Favors gout' },
        { name: 'history-gout', label: 'Prior crystal-proven gout', type: 'toggle', points: 0, description: 'Still need to consider infection' },
    ],
    results: [],
    thresholdNote: 'High-risk features warrant arthrocentesis regardless of prior gout history.',
    citations: ['Long B, et al. West J Emerg Med. 2019;20:331-341. https://pmc.ncbi.nlm.nih.gov/articles/PMC6404712/', 'Ravn C, et al. SANJO guideline. 2023. https://jbji.copernicus.org/articles/8/29/2023/', 'Margaretten ME, et al. JAMA. 2007;297(13):1478-1488.'],
    computeResult: (values) => {
        const concerning = ['infection-concern', 'fever', 'rigor', 'wbc', 'immunocompromised', 'ivdu', 'prosthetic', 'skin-infection', 'bacteremia'].some(key => (values[key] || 0) > 0);
        if (concerning)
            return { value: 'ASSESS FOR INFECTION', label: 'Prompt aspiration and clinical reassessment', description: 'Risk factors prompt urgent evaluation, not a numerical diagnosis. If septic arthritis remains suspected: obtain synovial/blood cultures, start empiric IV antibiotics, consult orthopedics urgently and admit for drainage planning. Do not wait for toxic appearance or final cultures. In sepsis, do not delay antibiotics for aspiration. Defer gout steroids until infection is reasonably excluded.', colorVar: '--color-danger' };
        return { value: 'NOT EXCLUDED', label: 'No rule-out from this checklist', description: 'Absence of fever/risk factors, prior gout or podagra cannot exclude infection. Only use a gout-only treatment pathway after infection is reasonably excluded clinically. Persistent concern requires aspiration/cultures, empiric IV antibiotics, urgent orthopedics and admission.', colorVar: '--color-warning' };
    },
};
// =====================================================================
// SPORTS INJURIES CALCULATORS
// =====================================================================
export const SPORTS_OTTAWA_KNEE_CALCULATOR = {
    id: 'sports-ottawa-knee',
    title: 'Ottawa Knee Rule',
    subtitle: 'X-ray indicated if any criterion present',
    description: 'The Ottawa Knee Rule (Stiell 1995) identifies acute knee injury patients who can safely skip imaging. Sensitivity ~98-100% for clinically significant fracture. Validated for adults and children >2 years.',
    fields: [
        { name: 'age-55', label: 'Age 55 or older', type: 'toggle', points: 1 },
        { name: 'fibular-tender', label: 'Tenderness at fibular head', type: 'toggle', points: 1 },
        { name: 'patella-tender', label: 'Isolated tenderness at patella', type: 'toggle', points: 1 },
        { name: 'flexion-90', label: 'Inability to flex knee to 90 degrees', type: 'toggle', points: 1 },
        { name: 'weight-bear', label: 'Inability to bear weight 4 steps now and in ED', type: 'toggle', points: 1 },
    ],
    results: [
        { min: 0, max: 1, label: 'No X-ray Needed', risk: '0 criteria present', mortality: 'Clinically significant fracture extremely unlikely. Discharge home with conservative care, weight-bearing as tolerated, RICE, and follow-up.', colorVar: '--color-success' },
        { min: 1, max: Infinity, label: 'X-ray Indicated', risk: '1 or more criteria present', mortality: 'Obtain knee radiograph series (AP, lateral, +/- skyline/sunrise). Rule does not require imaging if zero criteria are met.', colorVar: '--color-warning' },
    ],
    thresholdNote: 'Any single positive finding triggers imaging. Validated in adults and children over 2 years. Does not address ligamentous or meniscal injury - clinical exam still drives ortho follow-up.',
    citations: [
        'Stiell IG, Greenberg GH, Wells GA, et al. Derivation of a decision rule for the use of radiography in acute knee injuries. Ann Emerg Med. 1995;26(4):405-413.',
        'Bachmann LM, Haberzeth S, Steurer J, ter Riet G. The accuracy of the Ottawa knee rule to rule out knee fractures: a systematic review. Ann Intern Med. 2004;140(2):121-124.',
    ],
};
export const SPORTS_OTTAWA_ANKLE_CALCULATOR = {
    id: 'sports-ottawa-ankle',
    title: 'Ottawa Ankle Rule',
    subtitle: 'Ankle / midfoot X-ray decision support',
    description: 'The Ottawa Ankle Rule (Stiell 1992) decides who needs ankle vs. foot radiographs after acute injury. Sensitivity ~96-99% for clinically significant fracture. Validated in adults and children over 5.',
    fields: [
        { name: 'lat-mall', label: 'Bone tenderness at posterior edge or tip of lateral malleolus (distal 6 cm)', type: 'toggle', points: 1 },
        { name: 'med-mall', label: 'Bone tenderness at posterior edge or tip of medial malleolus (distal 6 cm)', type: 'toggle', points: 1 },
        { name: '5th-mt', label: 'Bone tenderness at base of 5th metatarsal', type: 'toggle', points: 1 },
        { name: 'navicular', label: 'Bone tenderness at navicular', type: 'toggle', points: 1 },
        { name: 'weight-bear', label: 'Inability to bear weight 4 steps both immediately and in ED', type: 'toggle', points: 1 },
    ],
    results: [
        { min: 0, max: 1, label: 'No X-ray Needed', risk: '0 criteria present', mortality: 'Clinically significant fracture unlikely. Treat as soft-tissue injury - RICE, supportive bracing, weight-bear as tolerated, follow-up if not improving in 5-7 days.', colorVar: '--color-success' },
        { min: 1, max: Infinity, label: 'X-ray Indicated', risk: '1 or more criteria present', mortality: 'Obtain ankle series if malleolar tenderness or weight-bearing failure; obtain foot series if midfoot tenderness or weight-bearing failure. Rule applies to malleolar zone (ankle) and midfoot zone (foot) separately.', colorVar: '--color-warning' },
    ],
    thresholdNote: 'Apply ankle and midfoot zones independently. Less reliable in patients with intoxication, distracting injury, or sensory deficit. Consider imaging anyway in high-risk mechanism.',
    citations: [
        'Stiell IG, Greenberg GH, McKnight RD, et al. A study to develop clinical decision rules for the use of radiography in acute ankle injuries. Ann Emerg Med. 1992;21(4):384-390.',
        'Bachmann LM, Kolb E, Koller MT, Steurer J, ter Riet G. Accuracy of Ottawa ankle rules to exclude fractures of the ankle and mid-foot: systematic review. BMJ. 2003;326(7386):417.',
    ],
};
