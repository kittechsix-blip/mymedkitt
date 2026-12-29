// Anesthesia and airway calculators. The registry (CALCULATORS) stays in ../calculator.ts.
import { setFastTitle } from './helpers.js';
const EXTUBATION_CHECKLIST_ITEMS = [
    {
        name: 'indication',
        title: '1 / INDICATION RESOLVED',
        prompt: 'Why is this patient ready now?',
        okLabel: 'Improved',
        concernLabel: 'Still needs tube',
        concernStatus: 'stop',
        details: [
            'Original reason for intubation has clearly improved.',
            'No ongoing need for invasive ventilation for hypoxemia, hypercapnia, shock, procedure safety, airway protection, or incomplete workup.',
            'Goals-of-care extubation follows the documented patient-specific plan.',
        ],
    },
    {
        name: 'team',
        title: '2 / TEAM + MONITORING',
        prompt: 'Can you rescue this airway immediately?',
        okLabel: 'Ready',
        concernLabel: 'Not ready',
        concernStatus: 'stop',
        details: [
            'Continuous monitor, suction, oxygen, BVM, airway cart, and reintubation drugs are at bedside.',
            'Airway-skilled clinician and RT/nursing support are present or immediately available.',
            'Extubation is elective unless this is a goals-of-care plan.',
        ],
    },
    {
        name: 'reintubation',
        title: '3 / REINTUBATION RISK',
        prompt: 'Will the airway be hard to regain?',
        okLabel: 'Regainable',
        concernLabel: 'Hard airway',
        concernStatus: 'caution',
        details: [
            'Caution if prior difficult airway, airway edema, angioedema, burns, facial/neck trauma, deep neck infection, trismus, distorted anatomy, or obesity/OSA.',
            'If predicted difficult reintubation and backup is weak, delay or extubate with anesthesia/airway expert at bedside.',
        ],
    },
    {
        name: 'oxygenation',
        title: '4 / OXYGENATION',
        prompt: 'Is oxygenation stable on reasonable support?',
        okLabel: 'Acceptable',
        concernLabel: 'Too high',
        concernStatus: 'stop',
        details: [
            'Typical target: SpO2 at goal on FiO2 <=0.40-0.50 and PEEP <=5-8 cm H2O.',
            'No severe hypoxemia, escalating oxygen need, or high ventilator requirement.',
            'Match target saturation to phenotype, such as COPD baseline.',
        ],
    },
    {
        name: 'ventilation',
        title: '5 / VENTILATION + PH',
        prompt: 'Can the patient ventilate without the tube?',
        okLabel: 'Acceptable',
        concernLabel: 'Unstable',
        concernStatus: 'stop',
        details: [
            'Respiratory rate, tidal volume/minute ventilation, ETCO2/ABG when needed, and pH are acceptable.',
            'CO2 should be near the patient baseline, especially in COPD or obesity hypoventilation.',
            'Persistent severe acidosis or rising CO2 is a failed screen.',
        ],
    },
    {
        name: 'hemodynamics',
        title: '6 / HEMODYNAMICS',
        prompt: 'Is shock physiology controlled?',
        okLabel: 'Stable',
        concernLabel: 'Shock',
        concernStatus: 'stop',
        details: [
            'No escalating vasopressors, unstable arrhythmia, active ischemia, or uncontrolled bleeding.',
            'Treat pulmonary edema, bronchospasm, pain, fever, and metabolic demand before extubation.',
        ],
    },
    {
        name: 'sedation',
        title: '7 / SEDATION + PARALYSIS',
        prompt: 'Are sedatives and paralytics clear enough?',
        okLabel: 'Awake enough',
        concernLabel: 'Too sedated',
        concernStatus: 'stop',
        details: [
            'Patient is awake enough for airway reflexes or follows simple commands when clinically appropriate.',
            'No residual paralysis. Confirm train-of-four or reversal when neuromuscular blocker exposure is relevant.',
            'Avoid extubating through deep sedation unless this is a deliberate expert airway plan.',
        ],
    },
    {
        name: 'airway-protection',
        title: '8 / AIRWAY PROTECTION',
        prompt: 'Can they protect the airway?',
        okLabel: 'Protects',
        concernLabel: 'Fails',
        concernStatus: 'stop',
        details: [
            'Adequate cough, gag/swallow when relevant, and ability to handle secretions.',
            'No active vomiting, uncontrolled airway bleeding, or high aspiration risk.',
            'A passed SBT does not override poor airway protection.',
        ],
    },
    {
        name: 'secretions',
        title: '9 / SECRETIONS',
        prompt: 'Is the secretion burden manageable?',
        okLabel: 'Manageable',
        concernLabel: 'Heavy',
        concernStatus: 'stop',
        details: [
            'Secretions are thin enough and infrequent enough to manage with bedside suctioning.',
            'Weak cough plus frequent suctioning is a failed extubation screen even with good ventilator numbers.',
        ],
    },
    {
        name: 'sbt',
        title: '10 / SBT',
        prompt: 'Did they pass a structured spontaneous breathing trial?',
        okLabel: 'Passed',
        concernLabel: 'Failed',
        concernStatus: 'stop',
        details: [
            'Use T-piece, CPAP, or low pressure support for about 30 minutes when feasible.',
            'Pass = comfortable work of breathing, stable vitals, acceptable oxygenation/ventilation, and patient comfort.',
            'Fail for distress, diaphoresis, tachypnea, hypoxemia, rising CO2, arrhythmia, hypotension, or worsening mental status.',
        ],
    },
    {
        name: 'stridor',
        title: '11 / STRIDOR RISK',
        prompt: 'Is upper-airway obstruction risk handled?',
        okLabel: 'Low/managed',
        concernLabel: 'High risk',
        concernStatus: 'caution',
        details: [
            'Cuff leak testing is most useful when stridor risk is high.',
            'High risk: traumatic/multiple attempts, airway edema, prolonged intubation, large ETT, prior stridor, or concerning airway exam.',
            'If cuff leak fails and extubation is not urgent, delay and give systemic corticosteroids before extubation.',
        ],
    },
    {
        name: 'support',
        title: '12 / SUPPORT DEVICE',
        prompt: 'What receives the patient after tube removal?',
        okLabel: 'Set up',
        concernLabel: 'Not set',
        concernStatus: 'stop',
        details: [
            'Choose NIV, HFNC, or standard oxygen before tube removal.',
            'NIV favored for COPD, hypercapnia, obesity hypoventilation, OSA with hypercapnia, or CHF/pulmonary edema.',
            'HFNC favored for high-risk hypoxemic patients who do not clearly need NIV.',
        ],
    },
    {
        name: 'procedure',
        title: '13 / TUBE REMOVAL PREP',
        prompt: 'Is the actual removal sequence ready?',
        okLabel: 'Ready',
        concernLabel: 'Missing',
        concernStatus: 'stop',
        details: [
            'Position upright, preoxygenate on planned support, suction mouth and ETT, confirm cuff syringe.',
            'Deflate cuff completely and remove smoothly during inspiration or with gentle positive pressure per local practice.',
            'Apply planned oxygen/NIV/HFNC immediately.',
        ],
    },
    {
        name: 'rescue',
        title: '14 / FIRST 30 MIN RESCUE',
        prompt: 'Do you know when to abort?',
        okLabel: 'Plan set',
        concernLabel: 'No plan',
        concernStatus: 'stop',
        details: [
            'Continuous reassessment for stridor, fatigue, secretion failure, hypoxemia, hypercapnia, aspiration, or worsening mental status.',
            'Use racemic epinephrine/steroids as temporizing therapy for stridor, but do not delay reintubation if severe or worsening.',
            'Established severe post-extubation failure should trigger early reintubation.',
        ],
    },
];
function computeExtubationChecklistResult(values) {
    const assessed = EXTUBATION_CHECKLIST_ITEMS.filter(item => Object.prototype.hasOwnProperty.call(values, item.name));
    const missing = EXTUBATION_CHECKLIST_ITEMS.length - assessed.length;
    const hardStops = EXTUBATION_CHECKLIST_ITEMS.filter(item => item.concernStatus === 'stop' && values[item.name] === 2);
    const cautions = EXTUBATION_CHECKLIST_ITEMS.filter(item => item.concernStatus === 'caution' && values[item.name] === 1);
    const shortTitle = (item) => item.title.split('/').slice(1).join('/').trim();
    if (hardStops.length > 0) {
        return {
            value: 'HOLD',
            label: 'Do not extubate yet',
            description: `Completed: ${assessed.length}/${EXTUBATION_CHECKLIST_ITEMS.length}\n\nHard stops checked:\n${hardStops.map(item => `• ${shortTitle(item)}`).join('\n')}\n\nKeep the tube, correct reversible problems, or extubate only with a stronger airway/rescue plan.`,
            colorVar: '--color-danger',
        };
    }
    if (missing > 0) {
        return {
            value: 'CHECK',
            label: 'Finish the checklist',
            description: `Completed: ${assessed.length}/${EXTUBATION_CHECKLIST_ITEMS.length}\n\nNo hard stop selected yet, but ${missing} item${missing === 1 ? '' : 's'} remain unassessed. Finish the screen before removing the tube.`,
            colorVar: '--color-warning',
        };
    }
    if (cautions.length > 0) {
        return {
            value: 'CAUT',
            label: 'High-risk extubation',
            description: `Caution items:\n${cautions.map(item => `• ${shortTitle(item)}`).join('\n')}\n\nProceed only if the backup plan is strong, support device is set, and the airway team agrees.`,
            colorVar: '--color-warning',
        };
    }
    return {
        value: 'GO',
        label: 'Ready by checklist',
        description: 'All readiness items are clear. Extubate in a monitored setting with planned support applied immediately and reintubation equipment ready.',
        colorVar: '--color-primary',
    };
}
function renderExtubationFastChecklist(container, onUpdate) {
    container.classList.add('nihss-fast-sheet', 'extubation-fast-sheet');
    const values = {};
    const activeButtons = new Map();
    const resetRow = document.createElement('div');
    resetRow.className = 'nihss-fast-actions';
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'nihss-fast-reset';
    resetBtn.textContent = 'Reset';
    resetRow.appendChild(resetBtn);
    const completion = document.createElement('span');
    completion.className = 'nihss-fast-completion';
    resetRow.appendChild(completion);
    container.appendChild(resetRow);
    const updateCompletion = () => {
        completion.textContent = `${Object.keys(values).length}/${EXTUBATION_CHECKLIST_ITEMS.length} checked`;
    };
    const setItemValue = (item, value) => {
        values[item.name] = value;
        const buttons = activeButtons.get(item.name) || [];
        for (const btn of buttons) {
            const isActive = Number(btn.dataset.value) === value;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        }
        updateCompletion();
        onUpdate({ ...values });
    };
    for (const itemData of EXTUBATION_CHECKLIST_ITEMS) {
        const item = document.createElement('section');
        item.className = 'nihss-fast-item extubation-fast-item';
        const title = document.createElement('h2');
        title.className = 'nihss-fast-title';
        setFastTitle(title, itemData.title);
        item.appendChild(title);
        const prompt = document.createElement('div');
        prompt.className = 'nihss-fast-prompt';
        prompt.textContent = itemData.prompt;
        item.appendChild(prompt);
        const buttonRow = document.createElement('div');
        buttonRow.className = 'nihss-fast-score-row extubation-fast-choice-row';
        buttonRow.setAttribute('role', 'group');
        buttonRow.setAttribute('aria-label', itemData.title);
        const choices = [
            { label: itemData.okLabel, value: 0, status: 'clear' },
            { label: itemData.concernLabel, value: itemData.concernStatus === 'stop' ? 2 : 1, status: itemData.concernStatus },
        ];
        const buttons = [];
        for (const choice of choices) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'nihss-fast-score-btn extubation-fast-choice';
            btn.textContent = choice.label;
            btn.dataset.value = String(choice.value);
            btn.dataset.status = choice.status;
            btn.setAttribute('aria-label', `${itemData.title}: ${choice.label}`);
            btn.setAttribute('aria-pressed', 'false');
            btn.addEventListener('click', () => setItemValue(itemData, choice.value));
            buttons.push(btn);
            buttonRow.appendChild(btn);
        }
        activeButtons.set(itemData.name, buttons);
        item.appendChild(buttonRow);
        const detailList = document.createElement('div');
        detailList.className = 'nihss-fast-option-list extubation-fast-detail-list';
        for (const detail of itemData.details) {
            const line = document.createElement('div');
            line.textContent = `• ${detail}`;
            detailList.appendChild(line);
        }
        item.appendChild(detailList);
        container.appendChild(item);
    }
    resetBtn.addEventListener('click', () => {
        for (const item of EXTUBATION_CHECKLIST_ITEMS) {
            delete values[item.name];
            const buttons = activeButtons.get(item.name) || [];
            for (const btn of buttons) {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            }
        }
        updateCompletion();
        onUpdate({ ...values });
    });
    updateCompletion();
    onUpdate({ ...values });
}
export const EXTUBATION_READINESS_CHECKLIST_CALCULATOR = {
    id: 'extubation-readiness-checklist',
    title: 'Extubation Checklist',
    subtitle: 'Readiness, SBT, airway protection, support, and rescue',
    description: 'Fast ED extubation readiness checklist using a large-button scroll sheet. Clear every hard stop before tube removal.',
    fields: EXTUBATION_CHECKLIST_ITEMS.map(item => ({
        name: item.name,
        label: item.title,
        type: 'select',
        points: 0,
        selectOptions: [
            { label: item.okLabel, points: 0 },
            { label: item.concernLabel, points: item.concernStatus === 'stop' ? 2 : 1 },
        ],
    })),
    results: [],
    thresholdNote: 'Hard stop = keep tube or strengthen the rescue plan. Caution = proceed only with airway-skilled backup and planned NIV/HFNC/oxygen ready.',
    citations: [
        'American Association for Respiratory Care. AARC Clinical Practice Guideline: Removal of the Endotracheal Tube. Respir Care. 2007;52(1):81-93.',
        'Ouellette DR, et al. AARC Clinical Practice Guideline: Spontaneous Breathing Trials for Liberation From Adult Mechanical Ventilation. Respir Care. 2024;69(7):891-901.',
        'Girard TD, et al. ATS/ACCP Guideline: Cuff Leak Tests and Corticosteroids. Am J Respir Crit Care Med. 2017;195(1):120-133.',
        'Rochwerg B, et al. Official ERS/ATS Clinical Practice Guidelines: Noninvasive Ventilation for Acute Respiratory Failure. Eur Respir J. 2017;50(2):1602426.',
    ],
    computeResult: computeExtubationChecklistResult,
    customRender: renderExtubationFastChecklist,
};
// -------------------------------------------------------------------
// AWAKE INTUBATION TOOLS
// -------------------------------------------------------------------
// Tool 1: Who Needs Awake Intubation?
export const AWAKE_WHO_NEEDS_CALCULATOR = {
    id: 'awake-who-needs',
    title: 'Who Needs Awake Intubation?',
    subtitle: 'Patient Selection Criteria',
    description: 'Identify patients who should receive awake intubation rather than RSI. Based on NEAR registry data and EMCrit guidance.',
    results: [],
    thresholdNote: '',
    citations: [
        'Kornas RL, et al. Awake Intubation in the Emergency Department. Ann Emerg Med. 2024;83(4):326-340.',
        'Weingart S. EMCrit 342: Awake Intubation. Updated 2024.',
        'Difficult Airway Society. Guidelines for awake tracheal intubation. Anaesthesia. 2020;75:509-528.',
    ],
    fields: [
        {
            name: 'angioedema',
            label: 'Angioedema',
            description: 'Progressive airway edema — RSI contraindicated',
            type: 'toggle',
            points: 10,
        },
        {
            name: 'epiglottitis',
            label: 'Epiglottitis / Supraglottitis',
            description: 'Infectious obstruction — high CICO risk',
            type: 'toggle',
            points: 10,
        },
        {
            name: 'ludwig',
            label: "Ludwig's Angina / Deep Neck Infection",
            description: 'Floor of mouth elevation, trismus',
            type: 'toggle',
            points: 10,
        },
        {
            name: 'mass',
            label: 'Oral/Pharyngeal Mass',
            description: 'Tumor, abscess, or hematoma',
            type: 'toggle',
            points: 8,
        },
        {
            name: 'prior-diff',
            label: 'Prior Documented Difficult Intubation',
            description: 'Patient knows they are "difficult"',
            type: 'toggle',
            points: 8,
        },
        {
            name: 'limited-opening',
            label: 'Severely Limited Mouth Opening',
            description: '<3 cm or wired jaw',
            type: 'toggle',
            points: 8,
        },
        {
            name: 'neck-immobile',
            label: 'Immobile Cervical Spine',
            description: 'Halo, ankylosing spondylitis, fusion',
            type: 'toggle',
            points: 6,
        },
        {
            name: 'cannot-mask',
            label: 'Cannot Mask Ventilate',
            description: 'Facial hair, burns, trauma',
            type: 'toggle',
            points: 6,
        },
        {
            name: 'acidosis',
            label: 'Severe Metabolic Acidosis',
            description: 'pH <7.1, cannot tolerate apnea',
            type: 'toggle',
            points: 6,
        },
    ],
    computeResult: (values) => {
        const score = Object.values(values).reduce((a, b) => a + b, 0);
        const indications = [];
        if (values['angioedema'])
            indications.push('**Angioedema** — RSI contraindicated, prepare double-setup');
        if (values['epiglottitis'])
            indications.push('**Epiglottitis** — Maintain spontaneous ventilation');
        if (values['ludwig'])
            indications.push('**Deep neck infection** — Trismus limits laryngoscopy');
        if (values['mass'])
            indications.push('**Airway mass** — Risk of complete obstruction');
        if (values['prior-diff'])
            indications.push('**Prior difficult airway** — Patient knows they are difficult');
        if (values['limited-opening'])
            indications.push('**Limited mouth opening** — Cannot use standard laryngoscopy');
        if (values['neck-immobile'])
            indications.push('**Immobile C-spine** — Cannot optimize position');
        if (values['cannot-mask'])
            indications.push('**Cannot mask ventilate** — No backup plan');
        if (values['acidosis'])
            indications.push('**Severe acidosis** — Apnea will cause arrest');
        if (score >= 10) {
            return {
                value: 'YES',
                label: 'AWAKE INTUBATION INDICATED',
                description: `**STRONG INDICATION FOR AWAKE INTUBATION**\n\n${indications.map(i => '• ' + i).join('\n')}\n\n---\n\n**Preparation Checklist:**\n☐ Topicalization equipment (atomizer, lidocaine)\n☐ Sedation ready (ketamine 20 mg aliquots)\n☐ Flexible fiberoptic or video scope\n☐ Double-setup with surgical airway ready\n☐ Team briefed on plan\n\n**Expected Timeline:** 15-30 minutes of preparation`,
                colorVar: '--color-danger',
            };
        }
        else if (score >= 6) {
            return {
                value: 'CONSIDER',
                label: 'Consider Awake Intubation',
                description: `**RELATIVE INDICATION — Consider Awake Technique**\n\n${indications.map(i => '• ' + i).join('\n')}\n\n---\n\n**Decision Factors:**\n• Time available? (Need 15-30 min)\n• Patient cooperative?\n• Backup plan for RSI failure?\n\n**Alternative Approaches:**\n• DSI (Delayed Sequence Intubation) with ketamine\n• Video laryngoscopy with senior operator\n• Double-setup with surgical airway ready`,
                colorVar: '--color-warning',
            };
        }
        else {
            return {
                value: 'NO',
                label: 'Standard RSI Appropriate',
                description: `**NO STRONG INDICATION FOR AWAKE INTUBATION**\n\nThis patient does not meet typical criteria for awake intubation.\n\n**Standard RSI is likely appropriate if:**\n• No predicted difficult airway\n• Can mask ventilate\n• Have backup devices ready\n• Surgical airway available\n\n**Awake Intubation Indications Review:**\n• Angioedema (most common ED indication)\n• Epiglottitis/supraglottitis\n• Deep neck infection\n• Oral/pharyngeal mass\n• Prior difficult intubation\n• Limited mouth opening\n• Cervical immobility\n• Cannot mask ventilate\n• Severe metabolic acidosis`,
                colorVar: '--color-primary',
            };
        }
    },
};
// Tool 2: Topical Preparation Recipe
export const AWAKE_TOPICAL_PREP_CALCULATOR = {
    id: 'awake-topical-prep',
    title: 'Topical Prep Recipe',
    subtitle: 'Oral & Nasal Anesthesia',
    description: 'Quick reference for topical anesthesia preparation. All doses based on lidocaine max of 9 mg/kg lean body weight (DAS Guidelines 2020).',
    results: [],
    thresholdNote: '',
    citations: [
        'Difficult Airway Society. Guidelines for awake tracheal intubation. Anaesthesia. 2020;75:509-528.',
        'Weingart S. EMCrit 342: Awake Intubation. Updated 2024.',
    ],
    fields: [
        {
            name: 'weight',
            label: 'Patient Weight (kg)',
            description: 'Use lean body weight for obese patients',
            type: 'number',
            points: 0,
            unit: 'kg',
        },
        {
            name: 'route',
            label: 'Planned Route',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Nasal (fiberoptic)', points: 1 },
                { label: 'Oral (fiberoptic)', points: 2 },
                { label: 'Oral (video laryngoscopy)', points: 3 },
            ],
        },
    ],
    computeResult: (values) => {
        const weight = values['weight'] || 70;
        const route = values['route'] || 1;
        const maxLido = Math.round(weight * 9); // 9 mg/kg max
        let recipe = '';
        let routeName = '';
        if (route === 1) {
            // Nasal route
            routeName = 'NASAL FIBEROPTIC';
            recipe = `**NASAL ROUTE RECIPE**

**Step 1: Vasoconstriction (pick one)**
• Oxymetazoline spray: 2-3 sprays each nostril
• Phenylephrine 0.25%: 2-3 sprays each nostril
• Cocaine 4%: 2-3 mL each nostril (if available)

**Step 2: Nasal Anesthesia**
• Lidocaine 4% spray: 2-4 sprays each nostril (~40 mg)
  - OR -
• Lidocaine 2% gel: Apply to NPA, insert & remove
• Leave NPA in place progressively larger sizes

**Step 3: Oropharyngeal Topicalization**
• 4% Lidocaine atomized (MAD): 4-6 mL (~160-240 mg)
• Target: Soft palate, posterior tongue, pharynx
• Have patient gargle if able

**Step 4: Glottic/Subglottic (via scope)**
• 2% Lidocaine: 2-3 mL sprayed through working channel
• "Spray as you go" technique (~40-60 mg)`;
        }
        else if (route === 2) {
            // Oral fiberoptic
            routeName = 'ORAL FIBEROPTIC';
            recipe = `**ORAL FIBEROPTIC RECIPE**

**Step 1: Antisialagogue (optional)**
• Glycopyrrolate 0.2 mg IV (~15 min before)
• Reduces secretions, improves visualization

**Step 2: Oropharyngeal Anesthesia**
• 4% Lidocaine viscous: Gargle 5 mL, spit out (~200 mg absorbed)
• 4% Lidocaine atomized (MAD): 4-6 mL (~160-240 mg)
• Target: Soft palate, base of tongue, posterior pharynx

**Step 3: Suppression of Gag Reflex**
• Benzocaine spray (Hurricaine): Brief spray to posterior tongue
  ⚠️ Limit benzocaine (methemoglobin risk)
• OR: Focus atomized lidocaine on uvula/soft palate

**Step 4: Glottic/Subglottic (via scope)**
• 2% Lidocaine: 2-3 mL via working channel
• "Spray as you go" at vocal cords
• Additional spray for subglottic anesthesia`;
        }
        else {
            // Oral VL
            routeName = 'ORAL VIDEO LARYNGOSCOPY';
            recipe = `**ORAL VL (AWAKE LOOK) RECIPE**

**Step 1: Antisialagogue (optional)**
• Glycopyrrolate 0.2 mg IV (~15 min before)

**Step 2: Oropharyngeal Anesthesia**
• 4% Lidocaine viscous: Gargle 5 mL, spit
• 4% Lidocaine atomized: 4-6 mL to posterior pharynx
• Target: Soft palate, base of tongue, pharynx

**Step 3: Glottic Anesthesia**
Option A — Atomizer through mouth:
• Aim MAD device toward glottis, spray 2-3 mL

Option B — Nebulized lidocaine:
• 4% Lidocaine 4 mL via nebulizer × 10-15 min
• Provides excellent distribution

**Step 4: Ready for Awake Look**
• Video laryngoscopy to visualize cords
• Confirm view is adequate
• THEN: Ketamine + paralytic → intubate`;
        }
        return {
            value: routeName,
            label: `Max Lidocaine: ${maxLido} mg`,
            description: `**ROUTE: ${routeName}**\n\n**Max Lidocaine Dose: ${maxLido} mg** (9 mg/kg × ${weight} kg)\n\n---\n\n${recipe}\n\n---\n\n**TIMING:**\n• T-15 min: Antisialagogue (if using)\n• T-5 min: Begin topicalization\n• T-0: Ready for sedation + procedure\n\n**LIDOCAINE TRACKING:**\nKeep running total — do not exceed ${maxLido} mg`,
            colorVar: '--color-primary',
        };
    },
};
// Tool 3: Atomized/Nebulized Anesthesia Recipe
export const AWAKE_ATOMIZED_RECIPE_CALCULATOR = {
    id: 'awake-atomized-recipe',
    title: 'Atomized Anesthesia Recipe',
    subtitle: 'EZ-Spray, MAD & Nebulizer Techniques',
    description: 'Specific instructions for atomized and nebulized lidocaine delivery. Includes equipment setup and dosing.',
    results: [],
    thresholdNote: '',
    citations: [
        "Pulmodyne. EZ-Spray manufacturer instructions: https://www.pulmodyne.com/product/ez-spray",
        'Difficult Airway Society. Guidelines for awake tracheal intubation. Anaesthesia. 2020;75:509-528.',
        'NYSORA. Airway Topical Anesthesia. 2024.',
    ],
    fields: [
        {
            name: 'technique',
            label: 'Delivery Technique',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'EZ-Spray (Oxygen Powered)', points: 4 },
                { label: 'MAD (Mucosal Atomizer)', points: 1 },
                { label: 'Nebulizer', points: 2 },
                { label: 'Both (MAD + Nebulizer)', points: 3 },
            ],
        },
        {
            name: 'has-mad',
            label: 'Have MAD device available?',
            type: 'toggle',
            points: 0,
        },
    ],
    computeResult: (values) => {
        const technique = values['technique'] || 1;
        const hasMad = values['has-mad'];
        let instructions = '**TOTAL LIDOCAINE SAFETY**\n\n4% = 40 mg/mL. Count every route; do not exceed 9 mg/kg LEAN body weight (DAS maximum, not a target). Do not automatically add every listed regional volume.\n\n[EZ-Spray device photo and setup](#/info/awake-ez-spray)\n\n';
        if (technique === 4) {
            instructions += "**4% aqueous lidocaine = 40 mg/mL.** Select and document the planned dose before filling the reservoir; bottle capacity is NOT a recommended dose.\n\n1. Assemble EZ-Spray and connect its oxygen tubing to the oxygen source per the device instructions.\n2. Set the oxygen flowmeter to **7–10 L/min**. This setting powers EZ-Spray; it is not a universal nebulizer/MAD setting or a substitute for patient oxygenation.\n3. Position the directional tip toward the upper pharynx and use brief applications, reassessing topical anesthesia and tolerance. Follow the supplied device instructions for actuation. Avoid a continuous unmeasured dose.\n4. Record cumulative lidocaine across ALL topical routes. **Do not exceed 9 mg/kg LEAN body weight** (DAS maximum, not a target); use a lower dose where patient factors or local policy require. Maintain spontaneous ventilation, monitoring and an oxygenation/rescue plan.\n\n[Manufacturer instructions](https://www.pulmodyne.com/wp-content/uploads/2022/11/4142DFU.pdf). A syringe-powered MAD does not use an oxygen flow setting. [1,2]";
        }
        if (technique === 1 || technique === 3) {
            instructions += `**MAD (MUCOSAL ATOMIZER DEVICE)**

**Equipment:**
• MAD nasal device (Teleflex LMA MAD)
• 10 mL syringe
• 4% Lidocaine solution

**Preparation and dose budget:**
1. Calculate the patient-specific remaining lidocaine allowance BEFORE drawing up medication: planned maximum minus all prior lidocaine doses.
2. Use measured small aliquots of 4% aqueous lidocaine (40 mg/mL), attach the syringe-powered atomizer and prime per its instructions.
3. Topicalize only the route and surfaces required: nasal mucosa for a nasal approach, oropharynx and, with appropriate visualization, larynx.
4. Reassess anesthesia and tolerance between applications. Do not prescribe additive fixed volumes for every anatomical region.
5. Record each delivered amount and deduct it from the remaining allowance; stop at effective topicalization or the dose limit.\n\n`;
        }
        if (technique === 2 || technique === 3) {
            instructions += `**NEBULIZED LIDOCAINE**

**Equipment:**
• Standard nebulizer setup
• 4% Lidocaine solution (4 mL = 160 mg)

**Preparation:**
1. Add 4 mL of 4% lidocaine to nebulizer
2. Connect oxygen at the flow specified for the nebulizer in use (separate from EZ-Spray: 7–10 L/min)
3. Use mouthpiece (not mask for better distribution)

**Technique:**
1. Patient breathes normally through mouthpiece
2. Total nebulization time: 10-15 minutes
3. Have patient take occasional deep breaths
4. Count the nebulized dose toward the same cumulative lidocaine allowance. Do not add an antisialagogue to the nebulizer mixture.

**Advantages:**
• Excellent supraglottic + glottic distribution
• Hands-free (no active spraying)
• Well-tolerated by anxious patients

**Disadvantages:**
• Takes longer (10-15 min)
• Less precise targeting
• May need supplemental MAD for nasal route

**Total dose: ~160 mg (one nebulizer)**`;
        }
        let colorVar = '--color-primary';
        if (!hasMad && (technique === 1 || technique === 3)) {
            instructions += `\n\n---\n\n**⚠️ NO MAD AVAILABLE**\n\n**Alternatives:**\n• Standard nasal spray bottle with lidocaine\n• Lidocaine-soaked pledgets\n• Nebulizer alone (takes longer)\n• Lidocaine gel on NPA\n\nOrder MAD devices for future — they make this much easier.`;
            colorVar = '--color-warning';
        }
        return {
            value: technique === 4 ? 'EZ-Spray · O₂ 7–10 L/min' : technique === 1 ? 'MAD' : technique === 2 ? 'Nebulizer' : 'MAD + Nebulizer',
            label: technique === 3 ? 'Combination Technique' : 'Single Technique',
            description: instructions,
            colorVar,
        };
    },
};
// Tool 4: Nasal Fiberoptic Quick Steps
export const AWAKE_NASAL_STEPS_CALCULATOR = {
    id: 'awake-nasal-steps',
    title: 'Nasal Fiberoptic: Quick Steps',
    subtitle: 'Step-by-Step Procedure',
    description: 'Quick reference for awake nasal fiberoptic intubation technique. Success rate 92% in NEAR registry.',
    results: [],
    thresholdNote: '',
    citations: [
        'Kornas RL, et al. Awake Intubation in the Emergency Department. Ann Emerg Med. 2024;83(4):326-340.',
        'Weingart S. EMCrit 342: Awake Intubation. Updated 2024.',
    ],
    fields: [
        {
            name: 'step1',
            label: '1. Preparation complete',
            description: 'Topicalization done, sedation ready',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'step2',
            label: '2. Nasal vasoconstriction',
            description: 'Oxymetazoline or phenylephrine applied',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'step3',
            label: '3. Nasal dilated',
            description: 'NPA progressively upsized OR well-lubed scope',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'step4',
            label: '4. ETT loaded on scope',
            description: '7.0 cuffed (or 6.5 if difficult)',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'step5',
            label: '5. Scope inserted to cords',
            description: 'Navigate nasopharynx → oropharynx → visualize cords',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'step6',
            label: '6. Cords visualized',
            description: 'Can see vocal cords opening',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'step7',
            label: '7. Scope through cords',
            description: 'Advance during inspiration',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'step8',
            label: '8. Tracheal rings seen',
            description: 'Confirm scope is in trachea',
            type: 'toggle',
            points: 1,
        },
    ],
    computeResult: (values) => {
        const completed = Object.values(values).filter(v => v).length;
        // total = 8 for nasal fiberoptic steps
        if (completed === 0) {
            return {
                value: '0/8',
                label: 'Ready to Start',
                description: `**NASAL FIBEROPTIC INTUBATION**

**Success Rate: 92%** (NEAR Registry)

**PREPARATION:**
1. ☐ Topicalize nose + oropharynx (see Topical Prep Recipe)
2. ☐ Ketamine sedation started (20 mg aliquots)
3. ☐ Vasoconstrict nares (oxymetazoline)
4. ☐ NPA progressive dilation (optional)
5. ☐ Load ETT 7.0 on fiberoptic scope

**TECHNIQUE:**
1. ☐ Insert scope into more patent nostril
2. ☐ Navigate: floor of nose → nasopharynx → see uvula
3. ☐ Advance: oropharynx → visualize epiglottis
4. ☐ "Spray as you go" — lidocaine at each level
5. ☐ Pass scope anterior to epiglottis
6. ☐ Visualize vocal cords
7. ☐ Advance scope through cords during inspiration
8. ☐ Confirm tracheal rings visible
9. ☐ Advance ETT over scope (may need rotation)
10. ☐ Remove scope, confirm placement

**TIPS:**
• Keep jaw thrust if needed for epiglottis view
• Anti-fog the scope tip
• Rotate ETT 90° counterclockwise if it catches on arytenoids`,
                colorVar: '--color-primary',
            };
        }
        if (completed < 6) {
            return {
                value: `${completed}/8`,
                label: 'In Progress — Not at Cords',
                description: `**PROCEDURE IN PROGRESS**\n\n**Completed:** ${completed}/8 steps\n\n**TROUBLESHOOTING:**\n\n**Can't navigate nasopharynx?**\n• Try other nostril\n• More vasoconstriction\n• Smaller ETT (6.5 or 6.0)\n• More lidocaine gel lubrication\n\n**Blood obscuring view?**\n• Oxymetazoline pledget\n• Suction through scope channel\n• Wait and let it settle\n\n**Patient gagging?**\n• More sedation (ketamine 20 mg)\n• More topical lidocaine to posterior pharynx\n• Ask patient to breathe slowly`,
                colorVar: '--color-warning',
            };
        }
        if (completed < 8) {
            return {
                value: `${completed}/8`,
                label: 'CORDS VISUALIZED',
                description: `**AT VOCAL CORDS — CRITICAL STEP**\n\n**You can see the cords — you're almost there!**\n\n**Next Steps:**\n1. Spray lidocaine at cords (2 mL)\n2. Wait for cough to settle (5-10 sec)\n3. Advance scope DURING INSPIRATION (cords open)\n4. Watch scope pass through cords\n5. Confirm tracheal rings visible\n6. Railroad ETT over scope\n\n**ETT GETTING STUCK?**\n• Rotate ETT 90° counterclockwise\n• Withdraw 1 cm, rotate, re-advance\n• Ensure bevel facing posteriorly\n• Try smaller ETT\n\n**IF CORDS CLOSE:**\n• Wait for next breath\n• More sedation\n• Do NOT force`,
                colorVar: '--color-umber',
            };
        }
        return {
            value: '8/8',
            label: 'SCOPE IN TRACHEA',
            description: `**✓ SCOPE IN TRACHEA — PROCEED TO INTUBATION**\n\n**Final Steps:**\n\n1. **Confirm position:** See tracheal rings (incomplete circles)\n\n2. **Give induction:**\n   • Ketamine 1-2 mg/kg IV push\n   • Rocuronium 1.2 mg/kg (if desired)\n   • Patient loses consciousness\n\n3. **Advance ETT:**\n   • Railroad tube over scope\n   • Rotate 90° counterclockwise if stuck\n   • Watch tip pass through cords on screen\n\n4. **Confirm placement:**\n   • Remove scope\n   • ETCO2 waveform\n   • Bilateral breath sounds\n   • Secure tube\n\n**YOU DID IT!**\nAwake intubation preserves the airway. You confirmed visualization before committing to paralysis.`,
            colorVar: '--color-primary',
        };
    },
};
// Tool 5: Oral Fiberoptic Quick Steps
export const AWAKE_ORAL_STEPS_CALCULATOR = {
    id: 'awake-oral-steps',
    title: 'Oral Fiberoptic: Quick Steps',
    subtitle: 'Step-by-Step Procedure',
    description: 'Quick reference for awake oral fiberoptic intubation technique. Success rate 57% in NEAR registry — consider nasal or VL instead.',
    results: [],
    thresholdNote: '',
    citations: [
        'Kornas RL, et al. Awake Intubation in the Emergency Department. Ann Emerg Med. 2024;83(4):326-340.',
        'Difficult Airway Society. Guidelines for awake tracheal intubation. Anaesthesia. 2020;75:509-528.',
    ],
    fields: [
        {
            name: 'step1',
            label: '1. Preparation complete',
            description: 'Topicalization done, sedation ready',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'step2',
            label: '2. Oral airway/Berman in place',
            description: 'Bite block to protect scope',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'step3',
            label: '3. ETT loaded on scope',
            description: '7.5-8.0 cuffed',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'step4',
            label: '4. Scope through airway to cords',
            description: 'Navigate oropharynx → visualize cords',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'step5',
            label: '5. Cords visualized',
            description: 'Can see vocal cords opening',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'step6',
            label: '6. Scope through cords',
            description: 'Advance during inspiration',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'step7',
            label: '7. Tracheal rings seen',
            description: 'Confirm scope is in trachea',
            type: 'toggle',
            points: 1,
        },
    ],
    computeResult: (values) => {
        const completed = Object.values(values).filter(v => v).length;
        // total = 7 for oral fiberoptic steps
        if (completed === 0) {
            return {
                value: '0/7',
                label: 'Ready to Start',
                description: `**ORAL FIBEROPTIC INTUBATION**

**⚠️ Success Rate: 57%** (NEAR Registry)
Consider nasal route (92%) or VL (89%) if available.

**PREPARATION:**
1. ☐ Topicalize oropharynx thoroughly
2. ☐ Ketamine sedation started (20 mg aliquots)
3. ☐ Insert Berman airway or bite block
4. ☐ Load ETT 7.5-8.0 on fiberoptic scope

**TECHNIQUE:**
1. ☐ Insert scope through oral airway
2. ☐ Navigate: tongue base → vallecula → epiglottis
3. ☐ "Spray as you go" — lidocaine at pharynx
4. ☐ Pass scope anterior to epiglottis
5. ☐ Visualize vocal cords
6. ☐ Advance scope through cords during inspiration
7. ☐ Confirm tracheal rings visible
8. ☐ Advance ETT over scope
9. ☐ Remove scope, confirm placement

**KEY CHALLENGES:**
• Tongue falls back — use jaw thrust
• Gag reflex — more topicalization needed
• Secretions — glycopyrrolate helps
• Bite scope — always use Berman airway`,
                colorVar: '--color-warning',
            };
        }
        if (completed < 5) {
            return {
                value: `${completed}/7`,
                label: 'In Progress — Navigating',
                description: `**PROCEDURE IN PROGRESS**\n\n**Completed:** ${completed}/7 steps\n\n**TROUBLESHOOTING:**\n\n**Can't see past tongue?**\n• Jaw thrust by assistant\n• Tongue out (patient or pull with gauze)\n• Reposition Berman airway\n\n**Patient gagging?**\n• More sedation (ketamine 20 mg)\n• More topical to posterior pharynx\n• Pause and let patient recover\n\n**Secretions obscuring view?**\n• Suction through scope channel\n• Glycopyrrolate if not given\n• Blow oxygen through scope channel\n\n**CONSIDER SWITCHING:**\nOral fiberoptic has lowest success rate (57%). If struggling:\n• Switch to nasal approach (92%)\n• Switch to awake VL (89%)`,
                colorVar: '--color-warning',
            };
        }
        if (completed < 7) {
            return {
                value: `${completed}/7`,
                label: 'CORDS VISUALIZED',
                description: `**AT VOCAL CORDS — CRITICAL STEP**\n\n**You can see the cords — almost there!**\n\n**Next Steps:**\n1. Spray lidocaine at cords (2 mL)\n2. Wait for cough to settle\n3. Advance scope DURING INSPIRATION\n4. Watch scope pass through cords\n5. Confirm tracheal rings visible\n6. Railroad ETT over scope\n\n**ETT GETTING STUCK?**\n• Rotate ETT 90° counterclockwise\n• Withdraw 1 cm, rotate, re-advance\n• Try smaller ETT (7.0)\n• Have assistant push larynx posteriorly`,
                colorVar: '--color-umber',
            };
        }
        return {
            value: '7/7',
            label: 'SCOPE IN TRACHEA',
            description: `**✓ SCOPE IN TRACHEA — PROCEED TO INTUBATION**\n\n**Final Steps:**\n\n1. **Confirm position:** See tracheal rings\n\n2. **Give induction:**\n   • Ketamine 1-2 mg/kg IV push\n   • Rocuronium 1.2 mg/kg (optional)\n\n3. **Advance ETT:**\n   • Railroad tube over scope\n   • Rotate counterclockwise if stuck\n   • Watch tip pass through cords\n\n4. **Confirm placement:**\n   • Remove scope\n   • ETCO2 waveform\n   • Bilateral breath sounds\n   • Secure tube\n\n**SUCCESS!**\nDespite lower success rates, you completed the oral approach. Well done!`,
            colorVar: '--color-primary',
        };
    },
};
// Tool 6: See Cords → Go Checklist
export const AWAKE_SEE_CORDS_GO_CALCULATOR = {
    id: 'awake-see-cords-go',
    title: 'See Cords → Ketamine → Go',
    subtitle: 'Final Confirmation Checklist',
    description: 'Final checklist before converting from awake intubation to induction and tube placement. The key decision point.',
    results: [],
    thresholdNote: '',
    citations: [
        'Weingart S. EMCrit 342: Awake Intubation. Updated 2024.',
        'Kornas RL, et al. Awake Intubation in the Emergency Department. Ann Emerg Med. 2024;83(4):326-340.',
    ],
    fields: [
        {
            name: 'cords-visible',
            label: 'Vocal cords clearly visible',
            description: 'Can see cords opening with breathing',
            type: 'toggle',
            points: 3,
        },
        {
            name: 'scope-through',
            label: 'Scope passed through cords',
            description: 'Tip is in trachea, rings visible',
            type: 'toggle',
            points: 3,
        },
        {
            name: 'ett-ready',
            label: 'ETT loaded and ready',
            description: 'Tube on scope, cuff checked',
            type: 'toggle',
            points: 2,
        },
        {
            name: 'ketamine-ready',
            label: 'Ketamine induction dose ready',
            description: '1-2 mg/kg drawn up',
            type: 'toggle',
            points: 2,
        },
        {
            name: 'paralytic-ready',
            label: 'Paralytic ready (optional)',
            description: 'Rocuronium 1.2 mg/kg drawn',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'backup-ready',
            label: 'Surgical airway still ready',
            description: 'Cric equipment at bedside',
            type: 'toggle',
            points: 1,
        },
    ],
    computeResult: (values) => {
        const cordsVisible = values['cords-visible'];
        const scopeThrough = values['scope-through'];
        const ettReady = values['ett-ready'];
        const ketamineReady = values['ketamine-ready'];
        const paralyticReady = values['paralytic-ready'];
        const backupReady = values['backup-ready'];
        // Critical checks
        if (!cordsVisible && !scopeThrough) {
            return {
                value: 'WAIT',
                label: 'CORDS NOT CONFIRMED',
                description: `**⛔ DO NOT PROCEED — CORDS NOT VISUALIZED**\n\nThe entire point of awake intubation is to confirm the airway BEFORE inducing.\n\n**You must see:**\n• Vocal cords clearly visible, OR\n• Scope tip through cords (tracheal rings visible)\n\n**Troubleshooting:**\n• Reposition patient (sniffing position)\n• Jaw thrust by assistant\n• More topicalization if patient fighting\n• More sedation (ketamine 20 mg)\n• Suction secretions\n\n**If you cannot visualize after multiple attempts:**\n• Consider alternative technique (nasal vs oral vs VL)\n• Call for backup\n• Prepare for surgical airway\n\n**DO NOT give induction dose until cords confirmed!**`,
                colorVar: '--color-danger',
            };
        }
        if (!scopeThrough && cordsVisible) {
            return {
                value: 'ALMOST',
                label: 'CORDS SEEN — ADVANCE SCOPE',
                description: `**CORDS VISUALIZED — ADVANCE SCOPE THROUGH**\n\nYou can see the cords. Now:\n\n1. **Spray lidocaine at cords** (2 mL via scope)\n2. **Wait for cough** to settle (5-10 sec)\n3. **Advance during INSPIRATION** (cords open)\n4. **Confirm tracheal rings** visible\n\n**THEN proceed to induction.**\n\n**Why advance scope first?**\n• Confirms you can actually pass through\n• Tracheal rings = definitive confirmation\n• ETT will follow same path\n\n**If scope won't pass:**\n• Try during next inspiration\n• Ask patient to take deep breath\n• Rotate scope slightly\n• More lidocaine to cords`,
                colorVar: '--color-warning',
            };
        }
        if (scopeThrough && (!ettReady || !ketamineReady)) {
            return {
                value: 'PREP MEDS',
                label: 'SCOPE IN — PREPARE INDUCTION',
                description: `**✓ SCOPE IN TRACHEA — PREPARE FOR INDUCTION**\n\n**Tracheal position confirmed!**\n\n**Before giving induction:**\n☐ ETT loaded on scope and ready\n☐ Ketamine 1-2 mg/kg IV drawn up\n☐ Paralytic ready (optional but recommended)\n☐ Team ready for tube advancement\n\n**Standard Induction:**\n• Ketamine 1-2 mg/kg IV push\n• Rocuronium 1.2 mg/kg (optional)\n• Wait 10-20 seconds for effect\n• Advance ETT over scope\n\n**Why ketamine?**\n• Maintains respiratory drive briefly\n• Hemodynamically stable\n• Already familiar from sedation`,
                colorVar: '--color-warning',
            };
        }
        // Ready to go!
        return {
            value: 'GO!',
            label: '✓ READY — PROCEED WITH INDUCTION',
            description: `**✓ ALL CONFIRMED — PROCEED WITH INTUBATION**\n\n**EXECUTE:**\n\n1. **Give Ketamine** 1-2 mg/kg IV push\n   ${paralyticReady ? '• Give Rocuronium 1.2 mg/kg' : '• (Paralytic not drawn — consider giving)'}\n\n2. **Wait 10-20 seconds**\n   • Patient becomes apneic/deeply sedated\n\n3. **Advance ETT**\n   • Railroad over scope\n   • Watch tip pass through cords on screen\n   • Rotate 90° counterclockwise if stuck\n   • Advance to 21-23 cm at lips\n\n4. **Remove scope**\n   • Hold ETT firmly in place\n   • Withdraw scope smoothly\n\n5. **Confirm placement**\n   • Connect ETCO2 — confirm waveform\n   • Bilateral breath sounds\n   • Secure tube immediately\n\n---\n\n**YOU DID IT!**\n\n"Look before you leap" — you confirmed the airway before committing.\n${backupReady ? '✓ Surgical backup was ready (good practice)' : '⚠️ Surgical backup not confirmed — always have cric ready'}`,
            colorVar: '--color-primary',
        };
    },
};
