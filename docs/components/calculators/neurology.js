import { setFastTitle } from './helpers.js';
// -------------------------------------------------------------------
// NIHSS Calculator Definition
// -------------------------------------------------------------------
const NIHSS_RESULT_RANGES = [
    { min: -Infinity, max: 1, label: 'Score 0', risk: 'No Stroke Symptoms', mortality: 'No measurable deficit', colorVar: '--color-primary' },
    { min: 1, max: 5, label: 'Score 1\u20134', risk: 'Minor Stroke', mortality: 'Consider DAPT, MRI preferred', colorVar: '--color-primary' },
    { min: 5, max: 16, label: 'Score 5\u201315', risk: 'Moderate Stroke', mortality: 'IVT candidate if within window', colorVar: '--color-warning' },
    { min: 16, max: 21, label: 'Score 16\u201320', risk: 'Moderate-Severe Stroke', mortality: 'IVT + evaluate for EVT', colorVar: '--color-danger' },
    { min: 21, max: Infinity, label: 'Score 21\u201342', risk: 'Severe Stroke', mortality: 'IVT + EVT if LVO. High mortality risk.', colorVar: '--color-danger' },
];
function getNihssResult(score) {
    return NIHSS_RESULT_RANGES.find(r => score >= r.min && score < r.max) || NIHSS_RESULT_RANGES[NIHSS_RESULT_RANGES.length - 1];
}
function computeNihssFastResult(values) {
    const score = NIHSS_CALCULATOR.fields.reduce((sum, field) => sum + (values[field.name] || 0), 0);
    const result = getNihssResult(score);
    return {
        value: String(score),
        label: `${result.risk} (${result.label})`,
        description: `${result.mortality}\n\nNIHSS \u22656: evaluate for LVO/EVT pathway. Low NIHSS can still be disabling with aphasia, neglect, visual field loss, or posterior circulation syndromes.`,
        colorVar: result.colorVar,
    };
}
const NIHSS_FAST_LABELS = {
    'loc': { title: '1A / CONSCIOUSNESS' },
    'loc-questions': { title: '1B / ORIENTATION', prompt: 'Ask month and age' },
    'loc-commands': { title: '1C / COMMANDS', prompt: 'Ask close eyes and make fist' },
    'gaze': { title: '2 / GAZE' },
    'visual': { title: '3 / FIELDS' },
    'facial': { title: '4 / FACE' },
    'left-arm': { title: '5A / LEFT ARM', prompt: 'Hold arm up for 10 seconds' },
    'right-arm': { title: '5B / RIGHT ARM', prompt: 'Hold arm up for 10 seconds' },
    'left-leg': { title: '6A / LEFT LEG', prompt: 'Hold leg up for 5 seconds' },
    'right-leg': { title: '6B / RIGHT LEG', prompt: 'Hold leg up for 5 seconds' },
    'ataxia': { title: '7 / COORDINATION', prompt: 'Finger-nose-finger and heel-shin' },
    'sensory': { title: '8 / SENSORY' },
    'language': { title: '9 / LANGUAGE' },
    'dysarthria': { title: '10 / SPEECH CLARITY' },
    'extinction': { title: '11 / NEGLECT' },
};
function renderNihssFastScoreSheet(container, onUpdate) {
    container.classList.add('nihss-fast-sheet');
    const fields = NIHSS_CALCULATOR.fields;
    /** Every item counts 0 until tapped; `scored` holds the items the clinician has actually answered. */
    const values = {};
    const scored = new Set();
    const optionButtons = new Map();
    const badges = new Map();
    const statusRow = document.createElement('div');
    statusRow.className = 'nihss-fast-actions nihss-row-status';
    const completion = document.createElement('span');
    completion.className = 'nihss-fast-completion';
    completion.setAttribute('aria-live', 'polite');
    statusRow.appendChild(completion);
    const progress = document.createElement('span');
    progress.className = 'nihss-row-progress';
    progress.setAttribute('role', 'progressbar');
    progress.setAttribute('aria-label', 'Items scored');
    progress.setAttribute('aria-valuemin', '0');
    progress.setAttribute('aria-valuemax', String(fields.length));
    const slots = new Map();
    for (const field of fields) {
        const slot = document.createElement('i');
        slot.className = 'nihss-row-slot';
        slot.setAttribute('aria-hidden', 'true');
        slots.set(field.name, slot);
        progress.appendChild(slot);
    }
    statusRow.appendChild(progress);
    container.appendChild(statusRow);
    const note = document.createElement('div');
    note.className = 'nihss-row-note';
    note.textContent = 'Items you have not tapped count as 0.';
    note.hidden = true;
    container.appendChild(note);
    const paint = (fieldName) => {
        const isScored = scored.has(fieldName);
        for (const btn of optionButtons.get(fieldName) || []) {
            const active = isScored && Number(btn.dataset.points) === values[fieldName];
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', String(active));
        }
        const badge = badges.get(fieldName);
        if (badge) {
            badge.textContent = isScored ? String(values[fieldName]) : '\u2013';
            badge.classList.toggle('scored', isScored);
        }
        slots.get(fieldName)?.classList.toggle('is-on', isScored);
    };
    const updateCompletion = () => {
        completion.textContent = `${scored.size}/${fields.length} scored`;
        progress.setAttribute('aria-valuenow', String(scored.size));
        note.hidden = scored.size === 0 || scored.size === fields.length;
    };
    const setFieldValue = (fieldName, points) => {
        values[fieldName] = points;
        scored.add(fieldName);
        paint(fieldName);
        updateCompletion();
        onUpdate({ ...values });
    };
    for (const field of fields) {
        values[field.name] = 0;
        const item = document.createElement('section');
        item.className = 'nihss-fast-item';
        const meta = NIHSS_FAST_LABELS[field.name] || { title: field.label };
        const head = document.createElement('div');
        head.className = 'nihss-row-head';
        const title = document.createElement('h2');
        title.className = 'nihss-fast-title';
        setFastTitle(title, meta.title);
        head.appendChild(title);
        const badge = document.createElement('span');
        badge.className = 'nihss-row-badge';
        badge.setAttribute('aria-hidden', 'true');
        badges.set(field.name, badge);
        head.appendChild(badge);
        item.appendChild(head);
        if (meta.prompt || field.description) {
            const prompt = document.createElement('div');
            prompt.className = 'nihss-fast-prompt';
            prompt.textContent = meta.prompt || field.description || '';
            item.appendChild(prompt);
        }
        const optionGroup = document.createElement('div');
        optionGroup.className = 'nihss-row-options';
        optionGroup.setAttribute('role', 'group');
        optionGroup.setAttribute('aria-label', field.label);
        const buttons = [];
        for (const opt of field.selectOptions || []) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'nihss-row-option';
            btn.dataset.points = String(opt.points);
            btn.setAttribute('aria-label', `${field.label}: ${opt.points}, ${opt.label}`);
            const pts = document.createElement('span');
            pts.className = 'nihss-row-option-pts';
            pts.textContent = String(opt.points);
            btn.appendChild(pts);
            const label = document.createElement('span');
            label.className = 'nihss-row-option-label';
            label.textContent = opt.label;
            btn.appendChild(label);
            btn.addEventListener('click', () => setFieldValue(field.name, opt.points));
            buttons.push(btn);
            optionGroup.appendChild(btn);
        }
        optionButtons.set(field.name, buttons);
        item.appendChild(optionGroup);
        container.appendChild(item);
        paint(field.name);
    }
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'nihss-fast-reset nihss-row-reset';
    resetBtn.textContent = 'Reset all items';
    resetBtn.addEventListener('click', () => {
        scored.clear();
        for (const field of fields) {
            values[field.name] = 0;
            paint(field.name);
        }
        updateCompletion();
        onUpdate({ ...values });
    });
    container.appendChild(resetBtn);
    updateCompletion();
    onUpdate({ ...values });
}
export const NIHSS_CALCULATOR = {
    id: 'nihss',
    title: 'NIHSS',
    subtitle: 'NIH Stroke Scale',
    description: 'The NIHSS is a 15-item clinical assessment tool used to quantify stroke severity. Score ranges from 0 (no symptoms) to 42 (maximum deficit). Guides treatment decisions including thrombolysis eligibility and EVT criteria.',
    fields: [
        {
            name: 'loc',
            label: '1a. Level of Consciousness',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Alert', points: 0 },
                { label: 'Not alert, arousable by minor stimulation', points: 1 },
                { label: 'Not alert, requires repeated stimulation', points: 2 },
                { label: 'Unresponsive or reflexive responses only', points: 3 },
            ],
        },
        {
            name: 'loc-questions',
            label: '1b. LOC Questions',
            type: 'select',
            points: 0,
            description: 'Ask month and age',
            selectOptions: [
                { label: 'Both correct', points: 0 },
                { label: 'One correct', points: 1 },
                { label: 'Neither correct', points: 2 },
            ],
        },
        {
            name: 'loc-commands',
            label: '1c. LOC Commands',
            type: 'select',
            points: 0,
            description: 'Open/close eyes, grip and release',
            selectOptions: [
                { label: 'Both correct', points: 0 },
                { label: 'One correct', points: 1 },
                { label: 'Neither correct', points: 2 },
            ],
        },
        {
            name: 'gaze',
            label: '2. Best Gaze',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal', points: 0 },
                { label: 'Partial gaze palsy', points: 1 },
                { label: 'Forced deviation or total gaze paresis', points: 2 },
            ],
        },
        {
            name: 'visual',
            label: '3. Visual Fields',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No visual loss', points: 0 },
                { label: 'Partial hemianopia', points: 1 },
                { label: 'Complete hemianopia', points: 2 },
                { label: 'Bilateral hemianopia (blind)', points: 3 },
            ],
        },
        {
            name: 'facial',
            label: '4. Facial Palsy',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal symmetric movements', points: 0 },
                { label: 'Minor paralysis (flattened nasolabial fold)', points: 1 },
                { label: 'Partial paralysis (lower face)', points: 2 },
                { label: 'Complete paralysis (upper and lower face)', points: 3 },
            ],
        },
        {
            name: 'left-arm',
            label: '5a. Left Arm Motor',
            type: 'select',
            points: 0,
            description: 'Hold arm at 90\u00B0 (sitting) or 45\u00B0 (supine) for 10 sec',
            selectOptions: [
                { label: 'No drift \u2014 holds for full 10 sec', points: 0 },
                { label: 'Drift \u2014 holds but drifts before 10 sec', points: 1 },
                { label: 'Some effort against gravity', points: 2 },
                { label: 'No effort against gravity', points: 3 },
                { label: 'No movement', points: 4 },
            ],
        },
        {
            name: 'right-arm',
            label: '5b. Right Arm Motor',
            type: 'select',
            points: 0,
            description: 'Hold arm at 90\u00B0 (sitting) or 45\u00B0 (supine) for 10 sec',
            selectOptions: [
                { label: 'No drift \u2014 holds for full 10 sec', points: 0 },
                { label: 'Drift \u2014 holds but drifts before 10 sec', points: 1 },
                { label: 'Some effort against gravity', points: 2 },
                { label: 'No effort against gravity', points: 3 },
                { label: 'No movement', points: 4 },
            ],
        },
        {
            name: 'left-leg',
            label: '6a. Left Leg Motor',
            type: 'select',
            points: 0,
            description: 'Hold leg at 30\u00B0 (supine) for 5 sec',
            selectOptions: [
                { label: 'No drift \u2014 holds for full 5 sec', points: 0 },
                { label: 'Drift \u2014 holds but drifts before 5 sec', points: 1 },
                { label: 'Some effort against gravity', points: 2 },
                { label: 'No effort against gravity', points: 3 },
                { label: 'No movement', points: 4 },
            ],
        },
        {
            name: 'right-leg',
            label: '6b. Right Leg Motor',
            type: 'select',
            points: 0,
            description: 'Hold leg at 30\u00B0 (supine) for 5 sec',
            selectOptions: [
                { label: 'No drift \u2014 holds for full 5 sec', points: 0 },
                { label: 'Drift \u2014 holds but drifts before 5 sec', points: 1 },
                { label: 'Some effort against gravity', points: 2 },
                { label: 'No effort against gravity', points: 3 },
                { label: 'No movement', points: 4 },
            ],
        },
        {
            name: 'ataxia',
            label: '7. Limb Ataxia',
            type: 'select',
            points: 0,
            description: 'Finger-nose-finger and heel-shin',
            selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Present in one limb', points: 1 },
                { label: 'Present in two or more limbs', points: 2 },
            ],
        },
        {
            name: 'sensory',
            label: '8. Sensory',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal \u2014 no sensory loss', points: 0 },
                { label: 'Mild-moderate \u2014 less sharp or dull', points: 1 },
                { label: 'Severe or total \u2014 unaware of touch', points: 2 },
            ],
        },
        {
            name: 'language',
            label: '9. Best Language',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No aphasia \u2014 normal', points: 0 },
                { label: 'Mild-moderate aphasia', points: 1 },
                { label: 'Severe aphasia \u2014 fragmentary expression', points: 2 },
                { label: 'Mute or global aphasia', points: 3 },
            ],
        },
        {
            name: 'dysarthria',
            label: '10. Dysarthria',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal', points: 0 },
                { label: 'Mild-moderate \u2014 slurring but understandable', points: 1 },
                { label: 'Severe \u2014 unintelligible or mute', points: 2 },
            ],
        },
        {
            name: 'extinction',
            label: '11. Extinction/Inattention',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No abnormality', points: 0 },
                { label: 'Inattention to one modality (visual, tactile, auditory, spatial)', points: 1 },
                { label: 'Profound hemi-inattention or extinction to more than one modality', points: 2 },
            ],
        },
    ],
    results: NIHSS_RESULT_RANGES,
    thresholdNote: 'NIHSS \u22656: EVT eligibility threshold (anterior LVO). NIHSS 0\u20135 with disabling deficit: still consider IVT. NIHSS 0\u20135 nondisabling: DAPT pathway.',
    citations: [
        'Brott T, et al. Measurements of Acute Cerebral Infarction: A Clinical Examination Scale. Stroke. 1989;20(7):864-870.',
        'Powers WJ, et al. Guidelines for the Early Management of Acute Ischemic Stroke: 2019 Update. Stroke. 2019;50(12):e344-e418.',
        'Mendelson SJ, Prabhakaran S. Diagnosis and Management of TIA and Acute Ischemic Stroke: A Review. JAMA. 2021;325(11):1088-1098.',
    ],
    computeResult: computeNihssFastResult,
    customRender: renderNihssFastScoreSheet,
};
const STROKE_SYNDROME_FAST_LABELS = {
    laterality: {
        title: '1 / SIDE',
        prompt: 'Which side of the body has the new deficit?',
    },
    density: {
        title: '2 / DENSITY',
        prompt: 'How dense is the loss of function?',
    },
    motorPattern: {
        title: '3 / MOTOR PATTERN',
        prompt: 'Where is weakness greatest?',
    },
    corticalSigns: {
        title: '4 / CORTICAL SIGNS',
        prompt: 'Aphasia, neglect, gaze, or cortical field cut?',
    },
    visualPattern: {
        title: '5 / VISUAL PATTERN',
        prompt: 'Monocular, homonymous, or cortical visual symptoms?',
    },
    posteriorSigns: {
        title: '6 / POSTERIOR SIGNS',
        prompt: 'Brainstem, cerebellar, crossed, or consciousness findings?',
    },
    lacunarPattern: {
        title: '7 / DEEP PATTERN',
        prompt: 'Pure motor/sensory or classic lacunar syndrome?',
    },
};
function strokeSyndromeSidePhrase(laterality) {
    if (laterality === 1)
        return 'left body deficit → likely right supratentorial territory';
    if (laterality === 2)
        return 'right body deficit → likely left supratentorial territory';
    if (laterality === 3)
        return 'bilateral/alternating deficits → think brainstem, basilar, bilateral ACA, or multifocal embolic disease';
    return 'side unclear → document affected body side, gaze direction, language, neglect, and affected eye';
}
function strokeSyndromeConfidence(score) {
    if (score >= 8)
        return 'High pattern match';
    if (score >= 5)
        return 'Moderate pattern match';
    if (score > 0)
        return 'Low pattern match';
    return 'Insufficient localization';
}
function addStrokeSyndromeCandidate(candidates, candidate) {
    if (candidate.score > 0)
        candidates.push(candidate);
}
function summarizeStrokeSyndromeCandidate(candidate) {
    const reasons = candidate.reasons.slice(0, 4).map(reason => `• ${reason}`).join('\n');
    return `**${candidate.name}**\nTerritory: ${candidate.territory}\nWhy: ${reasons}`;
}
function computeStrokeSyndromeResult(values) {
    const laterality = values['laterality'] ?? 0;
    const density = values['density'] ?? 0;
    const motorPattern = values['motorPattern'] ?? 0;
    const corticalSigns = values['corticalSigns'] ?? 0;
    const visualPattern = values['visualPattern'] ?? 0;
    const posteriorSigns = values['posteriorSigns'] ?? 0;
    const lacunarPattern = values['lacunarPattern'] ?? 0;
    const candidates = [];
    const hasCortical = corticalSigns > 0 || visualPattern === 1 || visualPattern === 3;
    const hasPosterior = posteriorSigns > 0;
    const highDensity = density === 2;
    let mcaScore = 0;
    const mcaReasons = [];
    if (motorPattern === 1) {
        mcaScore += 4;
        mcaReasons.push('Face/arm > leg weakness is the classic lateral MCA pattern.');
    }
    if (motorPattern === 3 && hasCortical) {
        mcaScore += 2;
        mcaReasons.push('Dense face/arm/leg deficit with cortical signs raises proximal MCA or ICA concern.');
    }
    if (corticalSigns === 1) {
        mcaScore += 4;
        mcaReasons.push('Aphasia localizes to dominant MCA cortex until proven otherwise.');
    }
    else if (corticalSigns === 2) {
        mcaScore += 4;
        mcaReasons.push('Neglect/anosognosia localizes to nondominant MCA cortex.');
    }
    else if (corticalSigns === 3) {
        mcaScore += 5;
        mcaReasons.push('Forced gaze deviation is a large-vessel cortical sign.');
    }
    else if (corticalSigns === 4) {
        mcaScore += 6;
        mcaReasons.push('Multiple cortical signs strongly favor MCA/ICA territory.');
    }
    if (visualPattern === 1) {
        mcaScore += 1;
        mcaReasons.push('Homonymous field cut can accompany MCA or PCA stroke.');
    }
    if (highDensity && mcaScore > 0) {
        mcaScore += 2;
        mcaReasons.push('High-density deficit increases concern for proximal large-vessel occlusion.');
    }
    addStrokeSyndromeCandidate(candidates, {
        short: 'MCA',
        name: highDensity || corticalSigns === 3 || corticalSigns === 4
            ? 'Proximal MCA / ICA terminus syndrome'
            : 'MCA cortical syndrome',
        territory: 'Contralateral MCA cortex, deep MCA perforators, or ICA-MCA tandem territory',
        score: mcaScore,
        reasons: mcaReasons,
        nextSteps: [
            'CTA head/neck now; add CTP or MRI/MRA per local stroke protocol.',
            'Low NIHSS does not make aphasia, neglect, or field cut nondisabling.',
        ],
    });
    let acaScore = 0;
    const acaReasons = [];
    if (motorPattern === 2) {
        acaScore += 6;
        acaReasons.push('Leg > arm weakness or sensory loss is the high-yield ACA pattern.');
    }
    if (laterality === 3 && motorPattern === 2) {
        acaScore += 2;
        acaReasons.push('Bilateral leg-predominant deficits raise bilateral or azygos ACA concern.');
    }
    if (corticalSigns > 0 && motorPattern === 2) {
        acaScore += 1;
        acaReasons.push('Behavioral/frontal features can accompany medial frontal ACA stroke.');
    }
    addStrokeSyndromeCandidate(candidates, {
        short: 'ACA',
        name: laterality === 3 ? 'Bilateral / azygos ACA syndrome' : 'ACA cortical syndrome',
        territory: 'Medial frontal/parietal cortex, leg motor-sensory cortex, supplementary motor area',
        score: acaScore,
        reasons: acaReasons,
        nextSteps: [
            'Look for abulia, grasp reflex, gait apraxia, urinary incontinence, and bilateral leg findings.',
            'CTA helps identify ACA occlusion or severe carotid/anterior circulation disease.',
        ],
    });
    let pcaScore = 0;
    const pcaReasons = [];
    if (visualPattern === 1) {
        pcaScore += 6;
        pcaReasons.push('Homonymous hemianopia or quadrantanopia strongly suggests PCA or optic radiation territory.');
    }
    if (visualPattern === 3) {
        pcaScore += 7;
        pcaReasons.push('Cortical blindness, alexia, visual agnosia, or memory disturbance suggests PCA/thalamic territory.');
    }
    if (motorPattern === 0 && visualPattern > 0) {
        pcaScore += 1;
        pcaReasons.push('Prominent visual syndrome with little motor deficit fits PCA underweighting by NIHSS.');
    }
    if (posteriorSigns >= 2 && visualPattern > 0) {
        pcaScore += 1;
        pcaReasons.push('Top-of-basilar can combine PCA findings with brainstem signs.');
    }
    addStrokeSyndromeCandidate(candidates, {
        short: 'PCA',
        name: visualPattern === 3 ? 'PCA / thalamic syndrome' : 'PCA superficial territory syndrome',
        territory: 'Occipital cortex, medial temporal lobe, thalamus, or top-of-basilar PCA territory',
        score: pcaScore,
        reasons: pcaReasons,
        nextSteps: [
            'Document visual fields carefully; complete hemianopia is disabling even with low NIHSS.',
            'Use CTA/MRA to check PCA and basilar circulation when posterior features coexist.',
        ],
    });
    let posteriorScore = 0;
    const posteriorReasons = [];
    if (posteriorSigns === 1) {
        posteriorScore += 4;
        posteriorReasons.push('Vertigo/ataxia/nystagmus can be cerebellar or brainstem stroke, especially if gait is unsafe.');
    }
    else if (posteriorSigns === 2) {
        posteriorScore += 6;
        posteriorReasons.push('Diplopia, dysarthria, dysphagia, hearing loss, or cranial nerve findings localize posterior circulation.');
    }
    else if (posteriorSigns === 3) {
        posteriorScore += 8;
        posteriorReasons.push('Crossed face/body findings, Horner syndrome, or severe dysphagia strongly favor brainstem stroke.');
    }
    else if (posteriorSigns === 4) {
        posteriorScore += 9;
        posteriorReasons.push('Reduced consciousness, quadriparesis, or locked-in features are basilar occlusion until proven otherwise.');
    }
    if (motorPattern === 4) {
        posteriorScore += 3;
        posteriorReasons.push('Bilateral weakness or quadriparesis is a basilar/brainstem red flag.');
    }
    if (visualPattern === 3 && posteriorSigns > 0) {
        posteriorScore += 2;
        posteriorReasons.push('Cortical visual symptoms plus brainstem findings may be top-of-basilar.');
    }
    addStrokeSyndromeCandidate(candidates, {
        short: 'VB',
        name: posteriorSigns >= 4 || motorPattern === 4 ? 'Basilar / vertebrobasilar syndrome' : 'Posterior circulation syndrome',
        territory: 'Vertebral, basilar, PICA, AICA, SCA, brainstem, cerebellum, or top-of-basilar territory',
        score: posteriorScore,
        reasons: posteriorReasons,
        nextSteps: [
            'CTA head/neck must include vertebral and basilar arteries.',
            'Do not be reassured by low NIHSS; posterior circulation strokes are underweighted.',
        ],
    });
    let lacunarScore = 0;
    const lacunarReasons = [];
    if (lacunarPattern === 1) {
        lacunarScore += 7;
        lacunarReasons.push('Pure motor, pure sensory, or sensorimotor syndrome without cortical signs fits lacunar/deep territory.');
    }
    else if (lacunarPattern === 2) {
        lacunarScore += 7;
        lacunarReasons.push('Ataxic hemiparesis fits internal capsule, corona radiata, or pontine lacunar pattern.');
    }
    else if (lacunarPattern === 3) {
        lacunarScore += 7;
        lacunarReasons.push('Dysarthria-clumsy hand fits internal capsule or pontine lacunar pattern.');
    }
    if (!hasCortical && !hasPosterior && lacunarScore > 0) {
        lacunarScore += 2;
        lacunarReasons.push('Absence of aphasia, neglect, cortical field cut, and brainstem signs supports deep small-vessel localization.');
    }
    if (highDensity && lacunarScore > 0) {
        lacunarScore -= 1;
        lacunarReasons.push('Very dense deficits can still be lacunar, but parent-vessel occlusion must be excluded.');
    }
    addStrokeSyndromeCandidate(candidates, {
        short: 'DEEP',
        name: 'Lacunar / deep perforator syndrome',
        territory: 'Internal capsule, thalamus, corona radiata, basal ganglia, or pons',
        score: lacunarScore,
        reasons: lacunarReasons,
        nextSteps: [
            'Still follow acute stroke imaging pathway; lacunar pattern does not rule out LVO or parent-vessel disease.',
            'Treat disabling deficit by function, not just by NIHSS number.',
        ],
    });
    let retinalScore = 0;
    const retinalReasons = [];
    if (visualPattern === 2) {
        retinalScore += 10;
        retinalReasons.push('Sudden monocular curtain/gray-out localizes to retina or ophthalmic artery until proven otherwise.');
    }
    addStrokeSyndromeCandidate(candidates, {
        short: 'EYE',
        name: 'Retinal / ophthalmic artery ischemia',
        territory: 'Central retinal artery, branch retinal artery, or ophthalmic branch of ICA',
        score: retinalScore,
        reasons: retinalReasons,
        nextSteps: [
            'Treat as stroke-equivalent; document affected eye and visual acuity.',
            'Evaluate carotid, embolic, atrial fibrillation, and giant-cell arteritis risk when appropriate.',
        ],
    });
    let watershedScore = 0;
    const watershedReasons = [];
    if (motorPattern === 4 && posteriorSigns === 0) {
        watershedScore += 3;
        watershedReasons.push('Bilateral proximal weakness without brainstem signs can be watershed or bilateral anterior circulation.');
    }
    if (density <= 1 && motorPattern === 4) {
        watershedScore += 1;
        watershedReasons.push('Lower-density bilateral deficits may occur in flow-dependent border-zone ischemia.');
    }
    addStrokeSyndromeCandidate(candidates, {
        short: 'WS',
        name: 'Watershed / border-zone pattern',
        territory: 'ACA-MCA, MCA-PCA cortical border zones or internal watershed white matter',
        score: watershedScore,
        reasons: watershedReasons,
        nextSteps: [
            'Ask about hypotension, severe carotid stenosis, peri-arrest state, or embolic shower.',
            'Avoid aggressive BP lowering if symptoms are pressure-dependent unless another indication dominates.',
        ],
    });
    candidates.sort((a, b) => b.score - a.score);
    const top = candidates[0];
    if (!top || top.score <= 0) {
        return {
            value: '?',
            label: 'Select exam findings',
            description: 'No localizing syndrome selected yet.\n\nUse this as a bedside localization aid only. Sudden focal neurologic deficit still needs the acute stroke pathway, glucose check, CT/CTA strategy, and reperfusion window assessment.',
            colorVar: '--color-primary',
        };
    }
    const alternatives = candidates
        .slice(1, 3)
        .filter(candidate => candidate.score > 0)
        .map(candidate => `• ${candidate.name} (${strokeSyndromeConfidence(candidate.score)})`)
        .join('\n');
    const densityPhrase = density === 2
        ? 'High density'
        : density === 1
            ? 'Moderate density'
            : 'Low density / subtle';
    const nextSteps = top.nextSteps.map(step => `• ${step}`).join('\n');
    const description = `${summarizeStrokeSyndromeCandidate(top)}\n\n**Side cue:** ${strokeSyndromeSidePhrase(laterality)}\n**Density cue:** ${densityPhrase}\n\n**Next moves:**\n${nextSteps}\n\n${alternatives ? `**Also consider:**\n${alternatives}\n\n` : ''}**Safety:** This does not diagnose or exclude stroke. Use CTA/CTP, MRI/MRA, neurology/stroke-team input, and treatment-window criteria to confirm.`;
    return {
        value: top.short,
        label: `${strokeSyndromeConfidence(top.score)}: ${top.name}`,
        description,
        colorVar: top.score >= 8 ? '--color-danger' : top.score >= 5 ? '--color-warning' : '--color-primary',
    };
}
function renderStrokeSyndromeFastSheet(container, onUpdate) {
    container.classList.add('nihss-fast-sheet', 'stroke-syndrome-fast-sheet');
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
        completion.textContent = 'Tap findings, then swipe down';
    };
    const setFieldValue = (fieldName, points) => {
        values[fieldName] = points;
        const buttons = activeButtons.get(fieldName) || [];
        for (const btn of buttons) {
            const isActive = Number(btn.dataset.points) === points;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        }
        updateCompletion();
        onUpdate({ ...values });
    };
    for (const field of STROKE_SYNDROME_CALCULATOR.fields) {
        values[field.name] = 0;
        const item = document.createElement('section');
        item.className = 'nihss-fast-item';
        const meta = STROKE_SYNDROME_FAST_LABELS[field.name] || { title: field.label };
        const title = document.createElement('h2');
        title.className = 'nihss-fast-title';
        setFastTitle(title, meta.title);
        item.appendChild(title);
        if (meta.prompt || field.description) {
            const prompt = document.createElement('div');
            prompt.className = 'nihss-fast-prompt';
            prompt.textContent = meta.prompt || field.description || '';
            item.appendChild(prompt);
        }
        const buttonRow = document.createElement('div');
        buttonRow.className = 'nihss-fast-score-row';
        buttonRow.setAttribute('role', 'group');
        buttonRow.setAttribute('aria-label', field.label);
        const buttons = [];
        for (const opt of field.selectOptions || []) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'nihss-fast-score-btn';
            btn.textContent = String(opt.points);
            btn.dataset.points = String(opt.points);
            btn.setAttribute('aria-label', `${field.label}: ${opt.label}`);
            btn.setAttribute('aria-pressed', String(opt.points === 0));
            if (opt.points === 0)
                btn.classList.add('active');
            btn.addEventListener('click', () => setFieldValue(field.name, opt.points));
            buttons.push(btn);
            buttonRow.appendChild(btn);
        }
        activeButtons.set(field.name, buttons);
        item.appendChild(buttonRow);
        const optionList = document.createElement('div');
        optionList.className = 'nihss-fast-option-list';
        for (const opt of field.selectOptions || []) {
            const line = document.createElement('div');
            line.textContent = `${opt.points} - ${opt.label}`;
            optionList.appendChild(line);
        }
        item.appendChild(optionList);
        container.appendChild(item);
    }
    resetBtn.addEventListener('click', () => {
        for (const field of STROKE_SYNDROME_CALCULATOR.fields) {
            setFieldValue(field.name, 0);
        }
    });
    updateCompletion();
    onUpdate({ ...values });
}
export const STROKE_SYNDROME_CALCULATOR = {
    id: 'stroke-syndrome-calculator',
    title: 'Syndrome Calculator',
    subtitle: 'Stroke syndrome + vascular territory localization',
    description: 'Fast bedside localization aid using lateralized findings, deficit density, cortical signs, visual symptoms, posterior circulation signs, and lacunar patterns. It does not diagnose or exclude stroke.',
    fields: [
        {
            name: 'laterality',
            label: 'Affected body side',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Unclear / not lateralized', points: 0 },
                { label: 'Left face/arm/leg symptoms', points: 1 },
                { label: 'Right face/arm/leg symptoms', points: 2 },
                { label: 'Bilateral, alternating, or quadriparesis', points: 3 },
            ],
        },
        {
            name: 'density',
            label: 'Density of loss',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Low / subtle deficit', points: 0 },
                { label: 'Medium / clear deficit but not complete', points: 1 },
                { label: 'High / dense paralysis, severe aphasia, coma, or disabling field loss', points: 2 },
            ],
        },
        {
            name: 'motorPattern',
            label: 'Motor pattern',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No major motor deficit', points: 0 },
                { label: 'Face/arm worse than leg', points: 1 },
                { label: 'Leg worse than arm', points: 2 },
                { label: 'Face/arm/leg about equally involved', points: 3 },
                { label: 'Bilateral weakness or quadriparesis', points: 4 },
            ],
        },
        {
            name: 'corticalSigns',
            label: 'Cortical signs',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Aphasia / language deficit', points: 1 },
                { label: 'Neglect / anosognosia', points: 2 },
                { label: 'Forced gaze deviation', points: 3 },
                { label: 'Multiple cortical signs', points: 4 },
            ],
        },
        {
            name: 'visualPattern',
            label: 'Visual pattern',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No visual syndrome', points: 0 },
                { label: 'Homonymous field cut / quadrantanopia', points: 1 },
                { label: 'Monocular curtain, gray-out, or sudden eye vision loss', points: 2 },
                { label: 'Cortical blindness, alexia, visual agnosia, or memory disturbance', points: 3 },
            ],
        },
        {
            name: 'posteriorSigns',
            label: 'Posterior circulation signs',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Vertigo, nystagmus, gait/truncal ataxia', points: 1 },
                { label: 'Diplopia, dysarthria, dysphagia, hearing loss, or cranial nerve finding', points: 2 },
                { label: 'Crossed face/body findings, Horner, hoarseness, severe dysphagia', points: 3 },
                { label: 'Decreased consciousness, locked-in features, or quadriparesis', points: 4 },
            ],
        },
        {
            name: 'lacunarPattern',
            label: 'Deep / lacunar pattern',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No classic deep pattern', points: 0 },
                { label: 'Pure motor, pure sensory, or sensorimotor without cortical signs', points: 1 },
                { label: 'Ataxic hemiparesis', points: 2 },
                { label: 'Dysarthria-clumsy hand', points: 3 },
            ],
        },
    ],
    results: [
        { min: -Infinity, max: Infinity, label: 'Localization Aid', risk: 'Use imaging to confirm', mortality: 'CTA/CTP or MRI/MRA determines treatment target.', colorVar: '--color-primary' },
    ],
    thresholdNote: 'Use this as a localization aid only. It does not replace NIHSS, stroke-team activation, CT/CTA/CTP or MRI/MRA, thrombolysis criteria, or EVT criteria.',
    citations: [
        'Alexandrov AV, Krishnaiah B. Overview of Stroke. Merck Manual Professional Version. Reviewed Jun 2025; modified Jan 2026.',
        'Middle Cerebral Artery Stroke. StatPearls. NCBI Bookshelf. Updated 2026.',
        'Anterior Cerebral Artery Stroke. StatPearls. NCBI Bookshelf. Updated Aug 14, 2023.',
        'Posterior Cerebral Artery Stroke. StatPearls. NCBI Bookshelf. Updated 2026.',
        'Lacunar Stroke. StatPearls. NCBI Bookshelf. Updated 2024.',
        'Brainstem Stroke and Basilar Artery Occlusion. StatPearls. NCBI Bookshelf. Updated 2026.',
        'NeuroEMCrit. Time is Brain: Acute Ischemic Stroke Part I, Vascular Syndromes and Thrombolysis. EMCrit. Accessed May 2026.',
    ],
    computeResult: computeStrokeSyndromeResult,
    customRender: renderStrokeSyndromeFastSheet,
};
const IVT_CONSENT_SCENARIOS = [
    {
        id: 'early',
        buttonLabel: '0-3h',
        title: 'Known onset, treated within 3 hours',
        noTreatmentGood: 23,
        treatedGood: 33,
        extraGood: 10,
        benefitText: 'About 10 extra patients per 100 reach disability-free survival or no/minimal deficit when IVT is given within 3 hours. Benefit is strongest when treatment is earliest.',
        bleedText: 'Major symptomatic brain bleeding is usually explained as about 2-7 per 100, depending on trial, agent, imaging selection, and definition. Fatal intracranial bleeding excess in pooled alteplase trials is about 2 per 100.',
        sourceText: 'Emberson pooled alteplase IPD: 32.9% vs 23.1% good outcome within 3h; 2026 AHA/ASA endorses alteplase or tenecteplase within 4.5h.',
    },
    {
        id: 'standard',
        buttonLabel: '3-4.5h',
        title: 'Known onset, treated from 3 to 4.5 hours',
        noTreatmentGood: 30,
        treatedGood: 35,
        extraGood: 5,
        benefitText: 'About 5 extra patients per 100 reach disability-free survival or no/minimal deficit when treated from 3 to 4.5 hours. Benefit persists, but is smaller than in the first 3 hours.',
        bleedText: 'Bleeding risk does not disappear later in the window. Use the same brain-bleed discussion, with extra caution for large core, severe deficit, anticoagulant effect, uncontrolled BP, or frailty.',
        sourceText: 'Emberson pooled alteplase IPD: 35.3% vs 30.1% good outcome from >3 to 4.5h.',
    },
    {
        id: 'extended',
        buttonLabel: '4.5-9h',
        title: 'Unknown onset or 4.5-9 hours with favorable imaging',
        noTreatmentGood: 30,
        treatedGood: 36,
        extraGood: 6,
        benefitText: 'In carefully selected patients with favorable advanced imaging, about 6 extra patients per 100 may reach no/minimal deficit. This is not a plain-CT-only decision.',
        bleedText: 'EXTEND reported symptomatic intracerebral hemorrhage 6.2% with alteplase vs 0.9% with placebo. Discuss this with stroke neurology and apply local advanced-imaging protocol.',
        sourceText: 'EXTEND: alteplase 4.5-9h or wake-up stroke with perfusion mismatch increased mRS 0-1 by about 6 absolute percentage points.',
    },
];
function renderIvtConsentInfographic(container, _onUpdate) {
    const styleEl = document.createElement('style');
    styleEl.textContent = `
    .ivt-consent {
      color: var(--color-text-primary, #000000);
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding-bottom: 8px;
    }
    .ivt-consent * { box-sizing: border-box; }
    .ivt-consent-content {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .ivt-consent-tabs {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      position: sticky;
      top: 0;
      z-index: 2;
      padding: 8px 0;
      background: var(--color-bg, #FFFFFF);
    }
    .ivt-consent-tab {
      border: 1px solid var(--color-border, #E0E0DA);
      background: var(--color-surface-card, #fff);
      color: var(--color-text-secondary, #5E6A74);
      border-radius: 8px;
      min-height: 44px;
      padding: 8px 6px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    .ivt-consent-tab.active {
      border-color: var(--color-primary, #3CB371);
      background: var(--color-primary, #3CB371);
      color: #fff;
    }
    .ivt-consent-card {
      border: 1px solid var(--color-border, #E0E0DA);
      background: var(--color-surface-card, #fff);
      border-radius: 8px;
      padding: 12px;
    }
    .ivt-consent-card-title {
      font-size: 14px;
      font-weight: 800;
      margin-bottom: 8px;
      color: var(--color-text-primary, #000000);
    }
    .ivt-consent-summary {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }
    .ivt-consent-metric {
      border: 1px solid var(--color-border, #E0E0DA);
      border-radius: 8px;
      padding: 10px 8px;
      min-height: 86px;
      background: var(--color-bg, #FFFFFF);
    }
    .ivt-consent-metric-value {
      font-size: 22px;
      line-height: 1;
      font-weight: 900;
      color: var(--color-primary, #3CB371);
      margin-bottom: 6px;
    }
    .ivt-consent-metric-value.danger { color: var(--color-danger, #ff4757); }
    .ivt-consent-metric-label {
      font-size: 11px;
      line-height: 1.25;
      color: var(--color-text-secondary, #5E6A74);
      font-weight: 650;
    }
    .ivt-consent-pictos {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .ivt-consent-picto-title {
      font-size: 13px;
      font-weight: 800;
      margin-bottom: 8px;
    }
    .ivt-consent-grid {
      display: grid;
      grid-template-columns: repeat(10, 1fr);
      gap: 3px;
      margin-bottom: 8px;
    }
    .ivt-consent-dot {
      width: 100%;
      aspect-ratio: 1;
      border-radius: 4px;
      background: #D8D8D2;
      border: 1px solid rgba(0,0,0,0.04);
    }
    .ivt-consent-dot.base { background: #8FD19E; }
    .ivt-consent-dot.extra { background: var(--color-primary, #3CB371); }
    .ivt-consent-dot.harm { background: var(--color-danger, #ff4757); }
    .ivt-consent-legend {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 12px;
      color: var(--color-text-secondary, #5E6A74);
    }
    .ivt-consent-legend-row {
      display: flex;
      align-items: center;
      gap: 6px;
      line-height: 1.3;
    }
    .ivt-consent-swatch {
      width: 12px;
      height: 12px;
      border-radius: 3px;
      flex: 0 0 auto;
      background: #D8D8D2;
    }
    .ivt-consent-swatch.base { background: #8FD19E; }
    .ivt-consent-swatch.extra { background: var(--color-primary, #3CB371); }
    .ivt-consent-swatch.harm { background: var(--color-danger, #ff4757); }
    .ivt-consent-copy {
      width: 100%;
      min-height: 44px;
      border: 0;
      border-radius: 8px;
      background: var(--color-primary, #3CB371);
      color: #fff;
      font-size: 14px;
      font-weight: 800;
      cursor: pointer;
    }
    .ivt-consent-note {
      font-size: 13px;
      line-height: 1.45;
      color: var(--color-text-secondary, #5E6A74);
    }
    .ivt-consent-script {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .ivt-consent-script-item {
      background: var(--color-bg, #FFFFFF);
      border: 1px solid var(--color-border, #E0E0DA);
      border-radius: 8px;
      padding: 10px;
      font-size: 13px;
      line-height: 1.4;
    }
    .ivt-consent-script-kicker {
      display: block;
      font-size: 11px;
      font-weight: 900;
      text-transform: uppercase;
      color: var(--color-text-secondary, #5E6A74);
      margin-bottom: 4px;
    }
    @media (max-width: 640px) {
      .ivt-consent-summary,
      .ivt-consent-pictos,
      .ivt-consent-script {
        grid-template-columns: 1fr;
      }
      .ivt-consent-tabs {
        grid-template-columns: 1fr;
        position: static;
      }
      .ivt-consent-metric {
        min-height: 0;
      }
    }
  `;
    container.appendChild(styleEl);
    const root = document.createElement('div');
    root.className = 'ivt-consent';
    container.appendChild(root);
    let scenario = IVT_CONSENT_SCENARIOS[0];
    const tabs = document.createElement('div');
    tabs.className = 'ivt-consent-tabs';
    root.appendChild(tabs);
    const content = document.createElement('div');
    content.className = 'ivt-consent-content';
    root.appendChild(content);
    function metric(value, label, danger = false) {
        const card = document.createElement('div');
        card.className = 'ivt-consent-metric';
        const valueEl = document.createElement('div');
        valueEl.className = danger ? 'ivt-consent-metric-value danger' : 'ivt-consent-metric-value';
        valueEl.textContent = value;
        const labelEl = document.createElement('div');
        labelEl.className = 'ivt-consent-metric-label';
        labelEl.textContent = label;
        card.appendChild(valueEl);
        card.appendChild(labelEl);
        return card;
    }
    function legendRow(kind, text) {
        const row = document.createElement('div');
        row.className = 'ivt-consent-legend-row';
        const swatch = document.createElement('span');
        swatch.className = `ivt-consent-swatch ${kind}`;
        const label = document.createElement('span');
        label.textContent = text;
        row.appendChild(swatch);
        row.appendChild(label);
        return row;
    }
    function pictograph(title, baseGood, extraGood) {
        const card = document.createElement('div');
        card.className = 'ivt-consent-card';
        const titleEl = document.createElement('div');
        titleEl.className = 'ivt-consent-picto-title';
        titleEl.textContent = title;
        card.appendChild(titleEl);
        const grid = document.createElement('div');
        grid.className = 'ivt-consent-grid';
        for (let i = 0; i < 100; i++) {
            const dot = document.createElement('span');
            dot.className = 'ivt-consent-dot';
            if (i < baseGood) {
                dot.classList.add('base');
            }
            else if (i < baseGood + extraGood) {
                dot.classList.add('extra');
            }
            grid.appendChild(dot);
        }
        card.appendChild(grid);
        const legend = document.createElement('div');
        legend.className = 'ivt-consent-legend';
        legend.appendChild(legendRow('base', `${baseGood} per 100: expected no/minimal deficit without IVT`));
        if (extraGood > 0) {
            legend.appendChild(legendRow('extra', `${extraGood} extra per 100 helped by IVT`));
        }
        legend.appendChild(legendRow('', 'Remaining patients: persistent disability or death despite care'));
        card.appendChild(legend);
        return card;
    }
    function harmPictograph(currentScenario) {
        const highEstimate = currentScenario.id === 'extended' ? 6 : 7;
        const card = document.createElement('div');
        card.className = 'ivt-consent-card';
        const titleEl = document.createElement('div');
        titleEl.className = 'ivt-consent-picto-title';
        titleEl.textContent = 'Major brain bleed risk';
        card.appendChild(titleEl);
        const grid = document.createElement('div');
        grid.className = 'ivt-consent-grid';
        for (let i = 0; i < 100; i++) {
            const dot = document.createElement('span');
            dot.className = 'ivt-consent-dot';
            if (i < highEstimate)
                dot.classList.add('harm');
            grid.appendChild(dot);
        }
        card.appendChild(grid);
        const legend = document.createElement('div');
        legend.className = 'ivt-consent-legend';
        const bleedLabel = currentScenario.id === 'extended'
            ? '~6 per 100: symptomatic intracranial bleeding in EXTEND'
            : '2-7 per 100: symptomatic intracranial bleeding discussion range';
        legend.appendChild(legendRow('harm', bleedLabel));
        legend.appendChild(legendRow('', 'Risk changes with BP, anticoagulants, infarct size, age, and stroke severity'));
        card.appendChild(legend);
        return card;
    }
    function copyConsentNote(currentScenario, btn) {
        const text = [
            'IV thrombolysis consent discussion:',
            `Scenario reviewed: ${currentScenario.title}.`,
            `Expected benefit: ${currentScenario.benefitText}`,
            `Major risk: ${currentScenario.bleedText}`,
            'Discussed alternatives and parallel care: no IVT/supportive care, CTA/EVT evaluation when indicated, and local stroke-team protocol.',
            'Reviewed risks of no treatment: persistent neurologic deficit, disability, loss of independence, or death.',
            'Patient/surrogate questions addressed. Consent status: ____.',
        ].join('\n');
        navigator.clipboard.writeText(text).then(() => {
            btn.textContent = 'Copied consent note';
            setTimeout(() => { btn.textContent = 'Copy consent note'; }, 1800);
        }).catch(() => {
            btn.textContent = 'Copy failed';
            setTimeout(() => { btn.textContent = 'Copy consent note'; }, 1800);
        });
    }
    function render() {
        content.innerHTML = '';
        for (const btn of tabs.querySelectorAll('button')) {
            btn.classList.toggle('active', btn.getAttribute('data-scenario') === scenario.id);
        }
        const summary = document.createElement('div');
        summary.className = 'ivt-consent-card';
        const title = document.createElement('div');
        title.className = 'ivt-consent-card-title';
        title.textContent = scenario.title;
        summary.appendChild(title);
        const metrics = document.createElement('div');
        metrics.className = 'ivt-consent-summary';
        const bleedMetric = scenario.id === 'extended' ? '~6/100' : '2-7/100';
        metrics.appendChild(metric(`+${scenario.extraGood}/100`, 'Additional patients with no/minimal deficit or disability-free survival'));
        metrics.appendChild(metric(`${scenario.treatedGood}/100`, 'Approximate good outcome rate with IV thrombolysis'));
        metrics.appendChild(metric(bleedMetric, 'Symptomatic brain bleed discussion estimate', true));
        summary.appendChild(metrics);
        content.appendChild(summary);
        const pictos = document.createElement('div');
        pictos.className = 'ivt-consent-pictos';
        pictos.appendChild(pictograph('Recovery benefit out of 100 eligible patients', scenario.noTreatmentGood, scenario.extraGood));
        pictos.appendChild(harmPictograph(scenario));
        content.appendChild(pictos);
        const script = document.createElement('div');
        script.className = 'ivt-consent-card';
        const scriptTitle = document.createElement('div');
        scriptTitle.className = 'ivt-consent-card-title';
        scriptTitle.textContent = 'Consent talking points';
        script.appendChild(scriptTitle);
        const scriptGrid = document.createElement('div');
        scriptGrid.className = 'ivt-consent-script';
        const items = [
            ['Benefit', scenario.benefitText],
            ['Major risk', scenario.bleedText],
            ['No treatment', 'The stroke may remain disabling or worsen. Supportive care and thrombectomy evaluation may still be appropriate, but IVT is the only IV medication aimed at early clot dissolution.'],
            ['Time pressure', 'Do not delay eligible IVT for advanced imaging, prolonged family search, or nonessential labs. Use emergency consent when the patient lacks capacity and no surrogate is immediately available.'],
        ];
        for (const [kicker, body] of items) {
            const item = document.createElement('div');
            item.className = 'ivt-consent-script-item';
            const kickerEl = document.createElement('span');
            kickerEl.className = 'ivt-consent-script-kicker';
            kickerEl.textContent = kicker;
            const bodyEl = document.createElement('span');
            bodyEl.textContent = body;
            item.appendChild(kickerEl);
            item.appendChild(bodyEl);
            scriptGrid.appendChild(item);
        }
        script.appendChild(scriptGrid);
        content.appendChild(script);
        const cautions = document.createElement('div');
        cautions.className = 'ivt-consent-card';
        const cautionTitle = document.createElement('div');
        cautionTitle.className = 'ivt-consent-card-title';
        cautionTitle.textContent = 'Must still be true before treatment';
        cautions.appendChild(cautionTitle);
        const cautionText = document.createElement('div');
        cautionText.className = 'ivt-consent-note';
        cautionText.textContent = 'Disabling ischemic stroke syndrome, hemorrhage excluded, BP controlled below protocol threshold, no active anticoagulant effect or other hard-stop contraindication, glucose checked, and stroke/neurology workflow active. IVT does not replace EVT when LVO is present.';
        cautions.appendChild(cautionText);
        content.appendChild(cautions);
        const source = document.createElement('div');
        source.className = 'ivt-consent-card';
        const sourceTitle = document.createElement('div');
        sourceTitle.className = 'ivt-consent-card-title';
        sourceTitle.textContent = 'Source note';
        source.appendChild(sourceTitle);
        const sourceText = document.createElement('div');
        sourceText.className = 'ivt-consent-note';
        sourceText.textContent = `${scenario.sourceText} Modern tenecteplase/alteplase trials show similar functional outcomes and safety, with tenecteplase easier to administer as a single bolus.`;
        source.appendChild(sourceText);
        content.appendChild(source);
        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'ivt-consent-copy';
        copyBtn.textContent = 'Copy consent note';
        copyBtn.addEventListener('click', () => copyConsentNote(scenario, copyBtn));
        content.appendChild(copyBtn);
    }
    for (const s of IVT_CONSENT_SCENARIOS) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ivt-consent-tab';
        btn.setAttribute('data-scenario', s.id);
        btn.textContent = s.buttonLabel;
        btn.addEventListener('click', () => {
            scenario = s;
            render();
        });
        tabs.appendChild(btn);
    }
    render();
}
export const IVT_CONSENT_CALCULATOR = {
    id: 'ivt-consent',
    title: 'IVT Consent Infographic',
    subtitle: 'Stroke thrombolysis risk/benefit visual and copyable consent note',
    description: 'Bedside consent aid for eligible acute ischemic stroke patients. Shows population-level benefit, symptomatic intracranial bleeding risk, key talking points, and a copyable consent note for tenecteplase or alteplase discussions.',
    fields: [],
    results: [],
    thresholdNote: 'Consent aid only. Eligibility, exclusions, agent choice, dosing, BP targets, and extended-window selection must follow local stroke protocol and stroke-team guidance.',
    citations: [
        'Prabhakaran S, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke: A Guideline From the AHA/ASA. Stroke. 2026. doi:10.1161/STR.0000000000000513.',
        'Emberson J, et al. Effect of treatment delay, age, and stroke severity on the effects of IV alteplase for acute ischemic stroke: individual patient data meta-analysis. Lancet. 2014;384(9958):1929-1935.',
        'Menon BK, et al. Intravenous tenecteplase compared with alteplase for acute ischemic stroke in Canada (AcT). Lancet. 2022;400(10347):161-169.',
        'Muir KW, et al. Tenecteplase versus alteplase for acute stroke within 4.5h of onset (ATTEST-2). Lancet Neurol. 2024;23(11):1096-1105.',
        'Ma H, et al. Thrombolysis Guided by Perfusion Imaging up to 9 Hours after Onset of Stroke (EXTEND). N Engl J Med. 2019;380(19):1795-1803.',
    ],
    customRender: renderIvtConsentInfographic,
};
// -------------------------------------------------------------------
// ICH Score Calculator
// -------------------------------------------------------------------
export const ICH_SCORE_CALCULATOR = {
    id: 'ich-score',
    title: 'ICH Score',
    subtitle: 'Intracerebral Hemorrhage Score',
    description: 'The ICH Score is the most widely used clinical grading scale for intracerebral hemorrhage. It predicts 30-day mortality based on 5 components: GCS, hematoma volume, intraventricular hemorrhage, infratentorial origin, and age. Score range: 0\u20136.',
    fields: [
        {
            name: 'gcs',
            label: 'Glasgow Coma Scale (GCS)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'GCS 13\u201315', points: 0 },
                { label: 'GCS 5\u201312', points: 1 },
                { label: 'GCS 3\u20134', points: 2 },
            ],
        },
        {
            name: 'volume',
            label: 'Hematoma Volume (ABC/2)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<30 mL', points: 0 },
                { label: '\u226530 mL', points: 1 },
            ],
        },
        {
            name: 'ivh',
            label: 'Intraventricular Hemorrhage (IVH)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 1 },
            ],
        },
        {
            name: 'infratentorial',
            label: 'Infratentorial Origin',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No (supratentorial)', points: 0 },
                { label: 'Yes (cerebellar or brainstem)', points: 1 },
            ],
        },
        {
            name: 'age',
            label: 'Age',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<80 years', points: 0 },
                { label: '\u226580 years', points: 1 },
            ],
        },
    ],
    results: [
        { min: -Infinity, max: 1, label: 'ICH Score 0', risk: 'Very Low Risk', mortality: '30-day mortality: ~0%', colorVar: '--color-primary' },
        { min: 1, max: 2, label: 'ICH Score 1', risk: 'Low Risk', mortality: '30-day mortality: ~13%', colorVar: '--color-primary' },
        { min: 2, max: 3, label: 'ICH Score 2', risk: 'Moderate Risk', mortality: '30-day mortality: ~26%', colorVar: '--color-warning' },
        { min: 3, max: 4, label: 'ICH Score 3', risk: 'High Risk', mortality: '30-day mortality: ~72%', colorVar: '--color-danger' },
        { min: 4, max: 5, label: 'ICH Score 4', risk: 'Very High Risk', mortality: '30-day mortality: ~97%', colorVar: '--color-danger' },
        { min: 5, max: Infinity, label: 'ICH Score 5\u20136', risk: 'Critical', mortality: '30-day mortality: ~100%', colorVar: '--color-danger' },
    ],
    thresholdNote: 'ICH Score should NOT be used in isolation to make withdrawal-of-care decisions. Limitations: does not distinguish tiny vs massive IVH, pontine vs cerebellar bleeds, or account for frailty/pre-morbid function. Self-fulfilling prophecy bias is well-documented \u2014 aggressive early treatment may improve outcomes beyond score predictions.',
    citations: [
        'Hemphill JC 3rd, Bonovich DC, Besmertis L, et al. The ICH Score: A Simple, Reliable Grading Scale for Intracerebral Hemorrhage. Stroke. 2001;32(4):891-897.',
        'Greenberg SM, et al. 2022 Guideline for the Management of Patients With Spontaneous Intracerebral Hemorrhage. Stroke. 2022;53(7):e282-e361.',
    ],
};
// -------------------------------------------------------------------
// FUNC Score Calculator
// -------------------------------------------------------------------
export const FUNC_SCORE_CALCULATOR = {
    id: 'func-score',
    title: 'FUNC Score',
    subtitle: 'Functional Outcome After ICH',
    description: 'The FUNC Score estimates the likelihood of functional independence at 90 days after intracerebral hemorrhage. Higher scores predict better outcomes. Score range: 0\u201311.',
    fields: [
        {
            name: 'volume',
            label: 'ICH Volume (ABC/2)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '\u226560 mL', points: 0 },
                { label: '30\u201359 mL', points: 2 },
                { label: '<30 mL', points: 4 },
            ],
        },
        {
            name: 'age',
            label: 'Age',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '\u226580 years', points: 0 },
                { label: '70\u201379 years', points: 1 },
                { label: '<70 years', points: 2 },
            ],
        },
        {
            name: 'location',
            label: 'ICH Location',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Infratentorial', points: 0 },
                { label: 'Deep (basal ganglia, thalamus)', points: 1 },
                { label: 'Lobar', points: 2 },
            ],
        },
        {
            name: 'gcs',
            label: 'Glasgow Coma Scale (GCS)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'GCS <9', points: 0 },
                { label: 'GCS \u22659', points: 2 },
            ],
        },
        {
            name: 'cognitive',
            label: 'Pre-ICH Cognitive Impairment',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Yes', points: 0 },
                { label: 'No', points: 1 },
            ],
        },
    ],
    results: [
        { min: -Infinity, max: 5, label: 'FUNC 0\u20134', risk: 'Very Poor', mortality: 'Functional independence at 90 days: 0\u20132%', colorVar: '--color-danger' },
        { min: 5, max: 8, label: 'FUNC 5\u20137', risk: 'Poor', mortality: 'Functional independence at 90 days: 6\u201329%', colorVar: '--color-danger' },
        { min: 8, max: 9, label: 'FUNC 8', risk: 'Intermediate', mortality: 'Functional independence at 90 days: ~42%', colorVar: '--color-warning' },
        { min: 9, max: 11, label: 'FUNC 9\u201310', risk: 'Favorable', mortality: 'Functional independence at 90 days: 55\u201366%', colorVar: '--color-primary' },
        { min: 11, max: Infinity, label: 'FUNC 11', risk: 'Good', mortality: 'Functional independence at 90 days: ~80%', colorVar: '--color-primary' },
    ],
    thresholdNote: 'FUNC Score shares many limitations with the ICH Score. Should NOT be used to justify withdrawal of care. Does not account for timing of intervention, reversible causes of decreased consciousness (e.g., hydrocephalus treatable with EVD), or pre-morbid frailty.',
    citations: [
        'Rost NS, Smith EE, Chang Y, et al. Prediction of Functional Outcome in Patients With Primary Intracerebral Hemorrhage: The FUNC Score. Stroke. 2008;39(8):2304-2309.',
        'Greenberg SM, et al. 2022 Guideline for the Management of Patients With Spontaneous Intracerebral Hemorrhage. Stroke. 2022;53(7):e282-e361.',
    ],
};
export const HUNT_HESS_CALCULATOR = {
    id: 'hunt-hess',
    title: 'Hunt & Hess Scale',
    subtitle: 'Hunt and Hess Classification of Subarachnoid Hemorrhage',
    description: 'Grading scale for clinical severity of subarachnoid hemorrhage. Higher grade correlates with higher inpatient mortality. Most widely used clinical SAH grading scale.',
    fields: [
        {
            name: 'grade',
            label: 'Clinical Presentation',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Grade 1 — Asymptomatic or mild headache, slight nuchal rigidity', points: 1 },
                { label: 'Grade 2 — Moderate-severe headache, nuchal rigidity, no focal deficit (except CN palsy)', points: 2 },
                { label: 'Grade 3 — Drowsy, confused, or mild focal deficit', points: 3 },
                { label: 'Grade 4 — Stupor, moderate-severe hemiparesis, possible decerebrate rigidity', points: 4 },
                { label: 'Grade 5 — Deep coma, decerebrate posturing, moribund appearance', points: 5 },
            ],
        },
    ],
    results: [
        { min: 1, max: 1, label: 'Grade 1 — Low Risk', risk: 'Minimal symptoms', mortality: '~1% surgical mortality', colorVar: '--color-primary' },
        { min: 2, max: 2, label: 'Grade 2 — Low-Moderate Risk', risk: 'Severe headache, no focal deficits', mortality: '~5% surgical mortality', colorVar: '--color-info' },
        { min: 3, max: 3, label: 'Grade 3 — Moderate Risk', risk: 'Drowsy with mild deficit', mortality: '~19% surgical mortality', colorVar: '--color-warning' },
        { min: 4, max: 4, label: 'Grade 4 — High Risk', risk: 'Stupor, hemiparesis', mortality: '~42% surgical mortality', colorVar: '--color-danger' },
        { min: 5, max: 5, label: 'Grade 5 — Very High Risk', risk: 'Coma, decerebrate', mortality: '~77% surgical mortality', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Grade at time of initial assessment. Higher grades (4-5) historically had 70-90% mortality, but modern neurocritical care has significantly improved outcomes. Aggressive treatment may still be warranted.',
    citations: ['Hunt WE, Hess RM. Surgical risk as related to time of intervention in the repair of intracranial aneurysms. J Neurosurg. 1968;28(1):14-20.'],
};
export const MODIFIED_FISHER_CALCULATOR = {
    id: 'modified-fisher',
    title: 'Modified Fisher Scale',
    subtitle: 'Modified Fisher Scale for SAH Vasospasm Risk',
    description: 'Predicts risk of symptomatic cerebral vasospasm after subarachnoid hemorrhage based on CT findings. Accounts for both subarachnoid blood thickness and intraventricular hemorrhage.',
    fields: [
        {
            name: 'grade',
            label: 'CT Findings',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Grade 0 — No subarachnoid hemorrhage or intraventricular hemorrhage', points: 0 },
                { label: 'Grade 1 — Thin SAH, no intraventricular hemorrhage (IVH)', points: 1 },
                { label: 'Grade 2 — Thin SAH with intraventricular hemorrhage', points: 2 },
                { label: 'Grade 3 — Thick SAH, no intraventricular hemorrhage', points: 3 },
                { label: 'Grade 4 — Thick SAH with intraventricular hemorrhage', points: 4 },
            ],
        },
    ],
    results: [
        { min: 0, max: 0, label: 'Grade 0 — No Hemorrhage', risk: 'No SAH or IVH identified', mortality: '0% symptomatic vasospasm', colorVar: '--color-primary' },
        { min: 1, max: 1, label: 'Grade 1 — Low Vasospasm Risk', risk: 'Thin SAH without IVH', mortality: '24% symptomatic vasospasm', colorVar: '--color-info' },
        { min: 2, max: 2, label: 'Grade 2 — Moderate Risk', risk: 'Thin SAH with IVH', mortality: '33% symptomatic vasospasm', colorVar: '--color-warning' },
        { min: 3, max: 3, label: 'Grade 3 — High Risk', risk: 'Thick SAH without IVH', mortality: '33% symptomatic vasospasm', colorVar: '--color-warning' },
        { min: 4, max: 4, label: 'Grade 4 — Highest Risk', risk: 'Thick SAH with IVH', mortality: '40% symptomatic vasospasm', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Thick SAH = clots >1mm in thickness or complete filling of any cistern. Thin SAH = less than 1mm thick. Vasospasm peak incidence is 7-10 days post-SAH. All confirmed SAH patients should receive nimodipine 60 mg PO q4h regardless of Fisher grade.',
    citations: ['Frontera JA, Claassen J, Schmidt JM, et al. Prediction of symptomatic vasospasm after subarachnoid hemorrhage: the modified Fisher scale. Neurosurgery. 2006;59(1):21-27.'],
};
// -------------------------------------------------------------------
// MIGRAINE CALCULATORS
// -------------------------------------------------------------------
// ICHD-3 Migraine Criteria Calculator
export const MIGRAINE_CRITERIA_CALCULATOR = {
    id: 'migraine-criteria',
    title: 'ICHD-3 Migraine Criteria',
    subtitle: 'Rule-In Migraine Diagnosis',
    description: 'International Classification of Headache Disorders (ICHD-3) criteria for migraine without aura. Use to confirm migraine diagnosis before treatment.',
    fields: [
        { name: 'attacks', label: '≥5 lifetime attacks meeting criteria', type: 'toggle', points: 1 },
        { name: 'duration', label: 'Duration 4-72 hours (untreated)', type: 'toggle', points: 1 },
        // Criterion C - need 2 of 4
        { name: 'unilateral', label: 'Unilateral location', type: 'toggle', points: 1, description: 'Criterion C (need ≥2)' },
        { name: 'pulsating', label: 'Pulsating quality', type: 'toggle', points: 1, description: 'Criterion C (need ≥2)' },
        { name: 'moderate', label: 'Moderate-severe intensity', type: 'toggle', points: 1, description: 'Criterion C (need ≥2)' },
        { name: 'activity', label: 'Aggravated by routine physical activity', type: 'toggle', points: 1, description: 'Criterion C (need ≥2)' },
        // Criterion D - need 1 of 2
        { name: 'nausea', label: 'Nausea and/or vomiting', type: 'toggle', points: 1, description: 'Criterion D (need ≥1)' },
        { name: 'photophono', label: 'Photophobia AND phonophobia', type: 'toggle', points: 1, description: 'Criterion D (need ≥1)' },
        // Aura features
        { name: 'aura', label: 'Visual, sensory, or speech aura (5-60 min)', type: 'toggle', points: 0, description: 'If present = migraine WITH aura' },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Headache Classification Committee of IHS. ICHD-3. Cephalalgia. 2018;38(1):1-211.',
        'EB Medicine. Evidence-Based Management of Migraine in the ED. 2024.',
    ],
    computeResult: (values) => {
        const attacks = values.attacks || 0;
        const duration = values.duration || 0;
        // Criterion C: need ≥2 of 4
        const criterionC = (values.unilateral || 0) + (values.pulsating || 0) +
            (values.moderate || 0) + (values.activity || 0);
        const meetsCriterionC = criterionC >= 2;
        // Criterion D: need ≥1 of 2
        const meetsCriterionD = (values.nausea || 0) >= 1 || (values.photophono || 0) >= 1;
        const hasAura = values.aura || 0;
        // Full migraine diagnosis
        const meetsAllCriteria = attacks && duration && meetsCriterionC && meetsCriterionD;
        // Probable migraine (missing 1 criterion)
        const missingCount = (attacks ? 0 : 1) + (duration ? 0 : 1) +
            (meetsCriterionC ? 0 : 1) + (meetsCriterionD ? 0 : 1);
        const probableMigraine = missingCount === 1;
        if (meetsAllCriteria) {
            const type = hasAura ? 'Migraine WITH Aura' : 'Migraine WITHOUT Aura';
            return {
                value: 'Criteria Met',
                label: type,
                description: `**ICHD-3 Criteria Satisfied**

✅ A: ≥5 attacks (lifetime)
✅ B: Duration 4-72 hours
✅ C: ${criterionC}/4 headache features (need ≥2)
${values.unilateral ? '  • Unilateral\n' : ''}${values.pulsating ? '  • Pulsating\n' : ''}${values.moderate ? '  • Moderate-severe\n' : ''}${values.activity ? '  • Activity-aggravated\n' : ''}✅ D: Associated symptoms present
${values.nausea ? '  • Nausea/vomiting\n' : ''}${values.photophono ? '  • Photophobia + phonophobia\n' : ''}
${hasAura ? '**Aura present** — Visual, sensory, or speech symptoms 5-60 min\n\n' : ''}**Diagnosis confirmed** — proceed to treatment pathway.`,
                colorVar: '--color-primary',
            };
        }
        if (probableMigraine) {
            return {
                value: 'Probable Migraine',
                label: 'Missing 1 Criterion',
                description: `**ICHD-3 Criteria Partially Met**

${attacks ? '✅' : '❌'} A: ≥5 attacks (lifetime)
${duration ? '✅' : '❌'} B: Duration 4-72 hours
${meetsCriterionC ? '✅' : '❌'} C: ${criterionC}/4 headache features (need ≥2)
${meetsCriterionD ? '✅' : '❌'} D: Associated symptoms

**Probable migraine** — treat as migraine but consider alternative diagnoses.

First presentation or atypical features warrant closer evaluation.`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'Does Not Meet Criteria',
            label: 'Not Migraine',
            description: `**ICHD-3 Criteria NOT Met**

${attacks ? '✅' : '❌'} A: ≥5 attacks
${duration ? '✅' : '❌'} B: Duration 4-72 hours
${meetsCriterionC ? '✅' : '❌'} C: ${criterionC}/4 headache features
${meetsCriterionD ? '✅' : '❌'} D: Associated symptoms

**Consider alternative diagnoses:**
• Tension-type headache
• Cluster headache / TACs
• Secondary headache (evaluate for red flags)
• Medication overuse headache`,
            colorVar: '--color-text-muted',
        };
    },
};
// Migraine Treatment Algorithm
export const MIGRAINE_TX_ALGO_CALCULATOR = {
    id: 'migraine-tx-algo',
    title: 'Migraine Treatment Algorithm',
    subtitle: 'ED Abortive Therapy Protocol',
    description: 'Evidence-based treatment algorithm for acute migraine in ED. Based on 2025 AHS guidelines and EB Medicine.',
    fields: [
        {
            name: 'severity',
            label: 'Current Severity',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Mild (1-3/10, functional)', points: 1 },
                { label: 'Moderate (4-6/10, impaired)', points: 2 },
                { label: 'Severe (7-10/10, debilitated)', points: 3 },
                { label: 'Status migrainosus (>72h)', points: 4 },
            ],
        },
        { name: 'vomiting', label: 'Active vomiting / cannot take PO', type: 'toggle', points: 0 },
        { name: 'cad', label: 'CAD, prior MI/stroke, or uncontrolled HTN', type: 'toggle', points: 0, description: 'Triptan contraindication' },
        { name: 'failedOral', label: 'Already failed oral therapy today', type: 'toggle', points: 0 },
        { name: 'pregnant', label: 'Pregnant', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Marmura MJ, et al. 2025 AHS Guideline Update: ED Management of Acute Migraine.',
        'EB Medicine. Evidence-Based ED Management of Migraine. 2024.',
    ],
    computeResult: (values) => {
        const severity = values.severity || 2;
        const vomiting = values.vomiting || 0;
        const cad = values.cad || 0;
        const failedOral = values.failedOral || 0;
        const pregnant = values.pregnant || 0;
        // Mild + can take PO + hasn't failed oral
        if (severity === 1 && !vomiting && !failedOral) {
            return {
                value: 'Oral Therapy',
                label: 'Mild Migraine Protocol',
                description: `**ORAL FIRST-LINE:**

**Option 1 — Triptan + NSAID (most effective):**
• Sumatriptan 50-100 mg PO + Naproxen 500 mg PO
${cad ? '⚠️ TRIPTAN CONTRAINDICATED — use NSAID alone' : ''}

**Option 2 — NSAID alone:**
• Ibuprofen 400-800 mg PO, OR
• Naproxen 500 mg PO, OR
• Ketorolac 10 mg PO

**Option 3 — Triptan alone:**
• Sumatriptan 50-100 mg PO
• Rizatriptan 10 mg ODT
• Eletriptan 40 mg PO

**Add if nausea:**
• Ondansetron 4-8 mg ODT
• Metoclopramide 10 mg PO

**Reassess in 1-2 hours** — if no improvement, escalate to IV cocktail.`,
                colorVar: '--color-primary',
            };
        }
        // Moderate-severe or failed oral or vomiting
        let cocktailRx = `**ED MIGRAINE COCKTAIL (give all together):**

| Order | Medication | Dose |
|-------|-----------|------|
| 1st | **Diphenhydramine** | 25-50 mg IV |
| 2nd | **Prochlorperazine** | 10 mg IV over 15 min |
| 3rd | **Ketorolac** | 15-30 mg IV |
| 4th | **NS Bolus** | 500-1000 mL |

**Why this order:**
• Diphenhydramine FIRST prevents akathisia
• Slow infusion (15 min) reduces akathisia 61%
• Darken room, minimize stimulation

**Before discharge:**
• **Dexamethasone 10 mg IV** — prevents 48-72h recurrence (NNT=9)`;
        if (pregnant) {
            cocktailRx = `**PREGNANCY MODIFICATIONS:**

**Safe medications:**
• Metoclopramide 10 mg IV (preferred antiemetic)
• Acetaminophen 1000 mg IV/PO
• Diphenhydramine 25-50 mg IV
• Magnesium sulfate 1-2 g IV

**Avoid/use with caution:**
• NSAIDs — avoid especially in 3rd trimester
• Triptans — limited data, consider if severe and refractory
• Prochlorperazine — relatively safe but metoclopramide preferred
• Dexamethasone — use if refractory, short course OK`;
        }
        // Status migrainosus
        if (severity === 4) {
            return {
                value: 'Status Protocol',
                label: 'Status Migrainosus (>72h)',
                description: `**STATUS MIGRAINOSUS PROTOCOL:**

**Step 1 — Aggressive hydration:**
• NS 1-2 L bolus

**Step 2 — Standard cocktail:**
${cocktailRx}

**Step 3 — If refractory, add:**
• **Valproate** 500-1000 mg IV over 30 min, OR
• **Magnesium sulfate** 1-2 g IV over 20 min

**Step 4 — DHE Protocol (consider admission):**
• Metoclopramide 10 mg IV (30 min before)
• DHE 1 mg IV over 3 min
• Can repeat DHE 0.5-1 mg q8h × 24-48h
⚠️ DHE contraindicated if CAD, HTN, pregnancy, recent triptan

**Admission criteria:**
• Refractory to ≥3 treatments
• Severe dehydration
• DHE protocol needed`,
                colorVar: '--color-danger',
            };
        }
        // Standard moderate-severe
        let rescueSection = `

**IF NO RESPONSE (30-60 min):**

**Rescue Option 1 — GON Block (Level A):**
• 2% lidocaine 2-3 mL at greater occipital nerve
• Bilateral if bilateral symptoms

**Rescue Option 2 — Triptan:**
${cad ? '⚠️ TRIPTAN CONTRAINDICATED' : '• Sumatriptan 6 mg SC'}

**Rescue Option 3 — Valproate:**
• 500-1000 mg IV over 30 min`;
        return {
            value: 'IV Cocktail',
            label: severity === 3 ? 'Severe Migraine Protocol' : 'Moderate Migraine Protocol',
            description: cocktailRx + rescueSection,
            colorVar: severity === 3 ? '--color-warning' : '--color-primary',
        };
    },
};
// ---------------------------------------------------------------------------
// DHE Protocol Calculator (Migraine)
// ---------------------------------------------------------------------------
export const DHE_PROTOCOL_CALCULATOR = {
    id: 'dhe-protocol',
    title: 'DHE Protocol',
    subtitle: 'Dihydroergotamine for Refractory Migraine',
    description: 'DHE dosing protocols for refractory migraine. Checks contraindications and provides setting-specific guidance.',
    fields: [
        {
            name: 'setting',
            label: 'Treatment Setting',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'ED — Single Dose', points: 1 },
                { label: 'Observation — Repetitive Dosing', points: 2 },
                { label: 'Inpatient — Raskin Protocol', points: 3 },
            ],
        },
        { name: 'weight', label: 'Weight (kg)', type: 'number', points: 0 },
        { name: 'premedGiven', label: 'Antiemetic premedication given', type: 'toggle', points: 0, description: 'Metoclopramide 10 mg IV 30 min before DHE' },
        { name: 'cad', label: 'CAD, uncontrolled HTN, or PVD', type: 'toggle', points: 0 },
        { name: 'triptan', label: 'Triptan within 24 hours', type: 'toggle', points: 0 },
        { name: 'pregnant', label: 'Pregnant or breastfeeding', type: 'toggle', points: 0 },
        { name: 'ergot', label: 'Ergot within 24 hours', type: 'toggle', points: 0 },
        { name: 'cyp3a4', label: 'On strong CYP3A4 inhibitor (azoles, macrolides, protease inhibitors)', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Raskin NH. Repetitive IV DHE for intractable migraine. Neurology 1986.',
        'AHS 2025 Guidelines: DHE for status migrainosus.',
        'UpToDate: Dihydroergotamine dosing and administration.',
    ],
    computeResult: (values) => {
        const setting = values.setting || 1;
        const cad = values.cad || 0;
        const triptan = values.triptan || 0;
        const pregnant = values.pregnant || 0;
        const ergot = values.ergot || 0;
        const cyp3a4 = values.cyp3a4 || 0;
        const premedGiven = values.premedGiven || 0;
        // Check contraindications
        const contraindications = [];
        if (cad)
            contraindications.push('CAD/uncontrolled HTN/PVD');
        if (triptan)
            contraindications.push('Triptan within 24h');
        if (pregnant)
            contraindications.push('Pregnancy/breastfeeding');
        if (ergot)
            contraindications.push('Ergot within 24h');
        if (cyp3a4)
            contraindications.push('Strong CYP3A4 inhibitor');
        if (contraindications.length > 0) {
            return {
                value: 'CONTRAINDICATED',
                label: 'DHE Contraindicated',
                description: `**⛔ DHE CONTRAINDICATED**

**Reason(s):**
${contraindications.map(c => `• ${c}`).join('\n')}

**Alternative options:**
• Greater Occipital Nerve Block
• Valproate 500-1000 mg IV
• Magnesium sulfate 1-2 g IV
• Ketorolac 15-30 mg IV (if not already given)
• Consider admission for IV hydration + supportive care`,
                colorVar: '--color-danger',
            };
        }
        // Premedication warning
        const premedWarning = !premedGiven ? `**⚠️ GIVE ANTIEMETIC FIRST**
• Metoclopramide 10 mg IV — wait 30 min before DHE
• DHE causes significant nausea without pretreatment

---

` : '';
        if (setting === 1) {
            // ED single dose
            return {
                value: 'ED Protocol',
                label: 'DHE — ED Single Dose',
                description: `${premedWarning}**ED DHE PROTOCOL**

**Step 1 — Premedication (if not done):**
• Metoclopramide 10 mg IV
• Wait 30 minutes

**Step 2 — DHE Administration:**
• **DHE 1 mg IV** over 2-3 minutes
• Can give IM if no IV access (1 mg IM)

**Step 3 — Monitor:**
• Observe 1-2 hours post-dose
• Watch for chest tightness, paresthesias, nausea

**Expected response:**
• Relief typically within 30-60 minutes
• If partial response, can repeat 0.5 mg in 1 hour (max 2 mg/24h)

**Discharge instructions:**
• Avoid triptans for 24 hours
• Return if severe chest pain or leg pain`,
                colorVar: '--color-primary',
            };
        }
        if (setting === 2) {
            // Observation unit
            return {
                value: 'Obs Protocol',
                label: 'DHE — Observation Repetitive Dosing',
                description: `${premedWarning}**OBSERVATION UNIT DHE PROTOCOL**

**Admission criteria:**
• Failed ED cocktail + rescue therapy
• Status migrainosus (>72h)
• Severe dehydration requiring IVF

**Protocol:**

| Time | Medication | Dose |
|------|-----------|------|
| 0h | Metoclopramide | 10 mg IV |
| 0.5h | DHE | 0.5-1 mg IV |
| 8h | Metoclopramide | 10 mg IV |
| 8.5h | DHE | 0.5-1 mg IV |
| 16h | Metoclopramide | 10 mg IV |
| 16.5h | DHE | 0.5-1 mg IV |

**Max DHE:** 3 mg/24h

**Concurrent:**
• NS at 125-150 mL/h
• Dexamethasone 10 mg IV × 1
• Dark, quiet room

**Discharge criteria:**
• Pain-free or minimal (≤3/10)
• Tolerating PO
• Able to ambulate`,
                colorVar: '--color-warning',
            };
        }
        // Inpatient Raskin Protocol
        return {
            value: 'Raskin Protocol',
            label: 'DHE — Inpatient Raskin Protocol',
            description: `${premedWarning}**RASKIN PROTOCOL (INPATIENT)**

**Indications:**
• Intractable migraine failing all outpatient/ED therapy
• Chronic daily headache requiring detox
• Medication overuse headache

**Day 1-3 Protocol:**

| Time | Metoclopramide | DHE |
|------|---------------|-----|
| 0h | 10 mg IV | — |
| 0.5h | — | 0.5 mg IV (test dose) |
| 8h | 10 mg IV | 0.5-1 mg IV |
| 16h | 10 mg IV | 0.5-1 mg IV |

**Repeat q8h × 2-3 days** (total 9-12 doses)

**Max per 24h:** 3 mg DHE

**Monitoring:**
• Telemetry (optional but recommended)
• Daily exam for ergot toxicity signs
• I/O, orthostatics

**Signs of ergot toxicity (STOP DHE):**
• Severe leg cramping or claudication
• Cold/pale extremities
• Chest pain/pressure
• Numbness/tingling

**Adjuncts:**
• Dexamethasone 4 mg IV q8h × 3 days (optional)
• IVF maintenance
• PRN rescue: Ketorolac, Compazine

**Success rate:** ~90% for intractable migraine`,
            colorVar: '--color-danger',
        };
    },
};
// -------------------------------------------------------------------
// Guillain-Barré Syndrome Calculators
// -------------------------------------------------------------------
export const GBS_FVC_NIF_CALCULATOR = {
    id: 'gbs-fvc-nif',
    title: 'FVC/NIF Monitoring',
    subtitle: 'Respiratory Failure Prediction',
    description: 'Serial FVC and NIF measurements predict need for intubation in GBS. Use the 20/30/40 rule.',
    fields: [
        { name: 'fvc', label: 'FVC', type: 'number', points: 0, unit: 'mL/kg' },
        { name: 'nif', label: 'NIF (MIP)', type: 'number', points: 0, unit: 'cmH2O', description: 'Negative inspiratory force (enter as positive number)' },
        { name: 'decline', label: 'FVC decline >30% from baseline', type: 'toggle', points: 2 },
    ],
    results: [],
    thresholdNote: '20/30/40 Rule: FVC <20, NIF <30, or decline >40% = intubate',
    citations: ['Lawn ND, et al. Anticipating mechanical ventilation in Guillain-Barré syndrome. Arch Neurol. 2001;58(6):893-898.'],
    computeResult: (values) => {
        const fvc = values['fvc'] || 60;
        const nif = Math.abs(values['nif'] || 60);
        const decline = values['decline'] || 0;
        let risk = 'Low';
        let color = '--color-primary';
        let action = 'Continue q4h monitoring';
        if (fvc < 20 || nif < 30 || decline) {
            risk = 'HIGH - Intubate';
            color = '--color-danger';
            action = 'Intubation indicated. Do not wait for hypoxia.';
        }
        else if (fvc < 25 || nif < 40) {
            risk = 'Moderate';
            color = '--color-warning';
            action = 'ICU admission, q2-4h monitoring, prepare for intubation';
        }
        else if (fvc < 30 || nif < 50) {
            risk = 'Borderline';
            color = '--color-warning';
            action = 'Close monitoring q4h, trend is key';
        }
        return {
            value: risk,
            label: 'Respiratory Status',
            description: `**FVC:** ${fvc} mL/kg\n**NIF:** -${nif} cmH2O\n\n**20/30/40 Rule (any triggers intubation):**\n- FVC < 20 mL/kg ✓\n- NIF < -30 cmH2O ✓\n- FVC decline > 30% from baseline ✓\n\n**Recommendation:** ${action}\n\n**Tips:**\n- Trend more important than single value\n- Do NOT use ABG to decide - by the time it's abnormal, too late\n- Intubate electively before crisis\n- Autonomic instability also predicts need`,
            colorVar: color,
        };
    },
};
export const GBS_EGRIS_CALCULATOR = {
    id: 'gbs-egris',
    title: 'EGRIS Score',
    subtitle: 'Erasmus GBS Respiratory Insufficiency Score',
    description: 'Predicts probability of mechanical ventilation in first week of GBS admission.',
    fields: [
        { name: 'days', label: 'Days from weakness onset to admission', type: 'select', points: 0, selectOptions: [
                { label: '> 7 days', points: 0 },
                { label: '4-7 days', points: 1 },
                { label: '≤ 3 days', points: 2 },
            ] },
        { name: 'facial', label: 'Facial and/or bulbar weakness', type: 'select', points: 0, selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Present', points: 1 },
            ] },
        { name: 'mrc', label: 'MRC sum score', type: 'select', points: 0, description: 'Sum of 6 muscle groups bilateral (0-60)', selectOptions: [
                { label: '51-60 (mild)', points: 0 },
                { label: '41-50', points: 1 },
                { label: '31-40', points: 2 },
                { label: '21-30', points: 3 },
                { label: '≤ 20 (severe)', points: 4 },
            ] },
    ],
    results: [
        { min: -Infinity, max: 3, label: 'Low Risk', risk: '4% MV probability', mortality: 'Floor bed acceptable', colorVar: '--color-primary' },
        { min: 3, max: 5, label: 'Intermediate', risk: '24% MV probability', mortality: 'ICU monitoring', colorVar: '--color-warning' },
        { min: 5, max: Infinity, label: 'High Risk', risk: '65% MV probability', mortality: 'ICU, prepare for intubation', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Score 0-7. Higher = higher MV risk. Use with clinical judgment.',
    citations: ['Walgaard C, et al. Prediction of respiratory insufficiency in Guillain-Barré syndrome. Ann Neurol. 2010;67(6):781-787.'],
};
export const GBS_IVIG_PLEX_CALCULATOR = {
    id: 'gbs-ivig-plex',
    title: 'IVIG vs PLEX',
    subtitle: 'Treatment Selection Guide',
    description: 'Both IVIG and plasma exchange are effective. Choice depends on patient factors and availability.',
    fields: [
        { name: 'severity', label: 'GBS Severity', type: 'select', points: 0, selectOptions: [
                { label: 'Mild (ambulatory)', points: 1 },
                { label: 'Moderate (non-ambulatory)', points: 2 },
                { label: 'Severe (ventilated)', points: 3 },
            ] },
        { name: 'renal', label: 'Renal impairment', type: 'toggle', points: 0 },
        { name: 'access', label: 'Good IV access / no central line', type: 'toggle', points: 0 },
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg' },
    ],
    results: [],
    thresholdNote: 'IVIG and PLEX equally effective. Do NOT combine.',
    citations: ['Hughes RA, et al. Immunotherapy for Guillain-Barré syndrome. Cochrane Database Syst Rev. 2014.'],
    computeResult: (values) => {
        const severity = values['severity'] || 2;
        const renal = values['renal'] || 0;
        const weight = values['weight'] || 70;
        const ivigDose = Math.round(weight * 0.4 * 10) / 10;
        const ivigTotal = Math.round(weight * 2);
        if (renal) {
            return {
                value: 'PLEX Preferred',
                label: 'Plasma Exchange',
                description: `**Renal impairment:** IVIG relatively contraindicated (sucrose nephrotoxicity)\n\n**PLEX Protocol:**\n- 5 exchanges over 7-14 days\n- 200-250 mL/kg total exchange\n- Albumin replacement preferred\n\n**Requirements:**\n- Central access (Quinton catheter)\n- Apheresis team\n- Hemodynamic stability`,
                colorVar: '--color-warning',
            };
        }
        if (severity === 1) {
            return {
                value: 'Monitor',
                label: 'Mild GBS - May Not Need Treatment',
                description: '**Mild ambulatory GBS:**\n- Treatment benefit less clear\n- Close monitoring for progression\n- Treat if worsening\n\n**If treating, IVIG preferred:**\n- ${ivigDose} g/kg/day × 5 days\n- Total: ${ivigTotal} g\n\nStart early if any clinical worsening.',
                colorVar: '--color-primary',
            };
        }
        return {
            value: 'IVIG',
            label: 'IVIG Protocol',
            description: `**IVIG Dosing:**\n- 0.4 g/kg/day × 5 days = ${ivigDose} g/day\n- Total dose: ${ivigTotal} g (2 g/kg)\n\n**Administration:**\n- Infuse over 4-6 hours daily\n- Premedicate: acetaminophen, diphenhydramine\n- Monitor for anaphylaxis, aseptic meningitis\n\n**Alternative if IVIG unavailable/contraindicated:**\nPLEX × 5 exchanges over 7-14 days\n\n**Do NOT combine IVIG + PLEX** (no added benefit, may wash out IVIG)`,
            colorVar: '--color-warning',
        };
    },
};
export const GBS_LP_INTERP_CALCULATOR = {
    id: 'gbs-lp-interp',
    title: 'GBS LP Interpretation',
    subtitle: 'CSF Findings in GBS',
    description: 'Classic albuminocytologic dissociation: elevated protein with normal cell count. May be normal early.',
    fields: [
        { name: 'protein', label: 'CSF Protein', type: 'number', valueIsPoints: true, points: 0, unit: 'mg/dL' },
        { name: 'wbc', label: 'CSF WBC', type: 'number', valueIsPoints: true, points: 0, unit: 'cells/µL' },
        { name: 'timing', label: 'Days since symptom onset', type: 'number', valueIsPoints: true, points: 0, unit: 'days' },
    ],
    results: [],
    thresholdNote: 'CSF may be normal in first week. Clinical diagnosis is key.',
    citations: ['Fokke C, et al. Diagnosis of Guillain-Barré syndrome and validation of Brighton criteria. Brain. 2014;137(1):33-43.'],
    computeResult: (values) => {
        const protein = values['protein'] || 45;
        const wbc = values['wbc'] || 0;
        const timing = values['timing'] || 7;
        let interpretation = '';
        let color = '--color-primary';
        if (protein > 45 && wbc < 10) {
            interpretation = 'CLASSIC GBS';
            color = '--color-warning';
        }
        else if (protein <= 45 && wbc < 10 && timing < 7) {
            interpretation = 'May be early - repeat if clinical suspicion high';
            color = '--color-primary';
        }
        else if (wbc > 50) {
            interpretation = 'Consider alternative diagnosis (infection, HIV, Lyme)';
            color = '--color-danger';
        }
        else if (wbc >= 10 && wbc <= 50) {
            interpretation = 'Mild pleocytosis - consider HIV-associated GBS';
            color = '--color-warning';
        }
        else {
            interpretation = 'Non-specific - correlate clinically';
            color = '--color-primary';
        }
        return {
            value: interpretation,
            label: 'CSF Interpretation',
            description: `**Results:**\n- Protein: ${protein} mg/dL (normal <45)\n- WBC: ${wbc} cells/µL (normal <5)\n- Days since onset: ${timing}\n\n**Albuminocytologic Dissociation:**\n↑ Protein with normal/low WBC = classic GBS\n\n**Caveats:**\n- CSF normal in 30-50% during week 1\n- Protein peaks at 4-6 weeks\n- >50 WBC suggests HIV, Lyme, CMV, or other\n\n**Remember:** GBS is a clinical diagnosis. Do not delay treatment waiting for LP.`,
            colorVar: color,
        };
    },
};
export const GBS_VARIANTS_CALCULATOR = {
    id: 'gbs-variants',
    title: 'GBS Variants',
    subtitle: 'Clinical Phenotypes',
    description: 'GBS has multiple clinical variants with different presentations and antibody associations.',
    fields: [
        { name: 'variant', label: 'Clinical Presentation', type: 'select', points: 0, selectOptions: [
                { label: 'Classic ascending weakness', points: 1 },
                { label: 'Ophthalmoplegia + ataxia + areflexia (Miller Fisher)', points: 2 },
                { label: 'Pure sensory', points: 3 },
                { label: 'Pharyngeal-cervical-brachial', points: 4 },
                { label: 'Bilateral facial weakness (facial diplegia)', points: 5 },
            ] },
    ],
    results: [],
    thresholdNote: 'Anti-GQ1b associated with Miller Fisher and PCB variants.',
    citations: ['Willison HJ, et al. Guillain-Barré syndrome. Lancet. 2016;388(10045):717-727.'],
    computeResult: (values) => {
        const variant = values['variant'] || 1;
        const variants = {
            1: { name: 'AIDP (Classic GBS)', features: 'Ascending weakness, areflexia, sensory symptoms\nAutonomic dysfunction common', antibody: 'Variable (anti-GM1, anti-GD1a)', prognosis: 'Most recover, 3-5% mortality' },
            2: { name: 'Miller Fisher Syndrome', features: 'Triad: Ophthalmoplegia + Ataxia + Areflexia\nMay overlap with GBS (MFS-GBS overlap)', antibody: 'Anti-GQ1b (>90%)', prognosis: 'Excellent - most recover fully without treatment' },
            3: { name: 'Acute Sensory GBS', features: 'Pure sensory loss, areflexia\nNo weakness', antibody: 'Variable', prognosis: 'Generally good' },
            4: { name: 'Pharyngeal-Cervical-Brachial (PCB)', features: 'Oropharyngeal + neck + arm weakness\nLegs spared', antibody: 'Anti-GT1a, anti-GQ1b', prognosis: 'May need intubation for bulbar weakness' },
            5: { name: 'Facial Diplegia with Paresthesias', features: 'Bilateral facial weakness\nDistal paresthesias, areflexia', antibody: 'Variable', prognosis: 'Good' },
        };
        const v = variants[variant];
        return {
            value: v.name,
            label: 'GBS Variant',
            description: `**Clinical Features:**\n${v.features}\n\n**Associated Antibody:** ${v.antibody}\n\n**Prognosis:** ${v.prognosis}\n\n**Treatment:**\nAll variants: IVIG or PLEX if non-ambulatory or progressing.\nMiller Fisher: Often recovers without treatment, treat if overlap features.`,
            colorVar: '--color-primary',
        };
    },
};
export const GBS_INTUBATION_CALCULATOR = {
    id: 'gbs-intubation',
    title: 'GBS Intubation Triggers',
    subtitle: 'When to Intubate',
    description: 'Decision aid for elective intubation in GBS. Do not wait for respiratory arrest.',
    fields: [
        { name: 'fvc20', label: 'FVC < 20 mL/kg', type: 'toggle', points: 3 },
        { name: 'nif30', label: 'NIF < -30 cmH2O', type: 'toggle', points: 3 },
        { name: 'decline', label: 'FVC decline > 30% from baseline', type: 'toggle', points: 3 },
        { name: 'bulbar', label: 'Severe bulbar dysfunction', type: 'toggle', points: 2, description: 'Unable to handle secretions' },
        { name: 'fatigue', label: 'Respiratory fatigue (tachypnea, accessory muscles)', type: 'toggle', points: 2 },
        { name: 'autonomic', label: 'Severe autonomic instability', type: 'toggle', points: 1 },
    ],
    results: [
        { min: -Infinity, max: 2, label: 'Monitor', risk: 'Continue serial FVC/NIF', mortality: 'ICU observation', colorVar: '--color-primary' },
        { min: 2, max: 4, label: 'High Risk', risk: 'Prepare for intubation', mortality: 'Anesthesia at bedside', colorVar: '--color-warning' },
        { min: 4, max: Infinity, label: 'INTUBATE', risk: 'Immediate intubation', mortality: 'Do not delay', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Elective intubation is safer than emergency intubation in GBS.',
    citations: ['Orlikowski D, et al. Respiratory dysfunction in Guillain-Barré syndrome. Neurocrit Care. 2004;1(4):415-422.'],
};
// -------------------------------------------------------------------
// Myasthenia Gravis Calculators
// -------------------------------------------------------------------
export const MG_CRISIS_CALCULATOR = {
    id: 'mg-crisis',
    title: 'Crisis Differentiator',
    subtitle: 'Myasthenic vs Cholinergic',
    description: 'Distinguishing myasthenic crisis from cholinergic crisis is critical - treatments are opposite.',
    fields: [
        { name: 'secretions', label: 'Excess secretions (SLUDGE)', type: 'toggle', points: -2, description: 'Salivation, lacrimation, diarrhea' },
        { name: 'pupils', label: 'Miosis (constricted pupils)', type: 'toggle', points: -2 },
        { name: 'fasciculations', label: 'Fasciculations', type: 'toggle', points: -2 },
        { name: 'bradycardia', label: 'Bradycardia', type: 'toggle', points: -1 },
        { name: 'dry', label: 'Dry (no excess secretions)', type: 'toggle', points: 2 },
        { name: 'mydriasis', label: 'Mydriasis (dilated pupils)', type: 'toggle', points: 2 },
        { name: 'recent-increase', label: 'Recent pyridostigmine increase', type: 'toggle', points: -1 },
        { name: 'trigger', label: 'Recent trigger (infection, surgery, med change)', type: 'toggle', points: 1 },
    ],
    results: [
        { min: -Infinity, max: -2, label: 'Cholinergic Crisis', risk: 'Excess anticholinesterase', mortality: 'STOP pyridostigmine, atropine', colorVar: '--color-danger' },
        { min: -2, max: 2, label: 'Unclear', risk: 'Cannot differentiate', mortality: 'Stop anticholinesterases, support airway', colorVar: '--color-warning' },
        { min: 2, max: Infinity, label: 'Myasthenic Crisis', risk: 'Disease exacerbation', mortality: 'IVIG or PLEX', colorVar: '--color-danger' },
    ],
    thresholdNote: 'If unclear, STOP all anticholinesterases and support airway. Can rechallenge later.',
    citations: ['Wendell LC, Levine JM. Myasthenic crisis. Neurohospitalist. 2011;1(1):16-22.'],
};
export const MG_DRUGS_AVOID_CALCULATOR = {
    id: 'mg-drugs-avoid',
    title: 'Drugs to Avoid in MG',
    subtitle: 'Neuromuscular Junction Risks',
    description: 'Many drugs can precipitate or worsen myasthenia. Use with extreme caution.',
    fields: [
        { name: 'drug', label: 'Drug Class', type: 'select', points: 0, selectOptions: [
                { label: 'Aminoglycosides (gentamicin, tobramycin)', points: 1 },
                { label: 'Fluoroquinolones (cipro, levo)', points: 2 },
                { label: 'Macrolides (azithromycin, erythromycin)', points: 3 },
                { label: 'Beta-blockers', points: 4 },
                { label: 'Magnesium', points: 5 },
                { label: 'Neuromuscular blockers', points: 6 },
                { label: 'Other', points: 7 },
            ] },
    ],
    results: [],
    thresholdNote: 'When possible, choose MG-safe alternatives.',
    citations: ['Gilhus NE. Myasthenia gravis. N Engl J Med. 2016;375(26):2570-2581.'],
    computeResult: (values) => {
        const drug = values['drug'] || 0;
        const risks = {
            1: '**Aminoglycosides:**\nHIGH RISK - blocks presynaptic Ca2+ channels\n\n**Alternatives:**\n- Ceftriaxone, cefepime\n- Aztreonam\n- Carbapenems (usually safe)',
            2: '**Fluoroquinolones:**\nMODERATE-HIGH RISK - FDA black box warning for MG exacerbation\n\n**Alternatives:**\n- Cephalosporins\n- Carbapenems\n- TMP-SMX (usually safe)',
            3: '**Macrolides:**\nMODERATE RISK - may exacerbate weakness\n\n**Alternatives:**\n- Doxycycline\n- Cephalosporins',
            4: '**Beta-Blockers:**\nLOW-MODERATE RISK\nTimolol eye drops can worsen MG\n\n**If needed:**\n- Use cardioselective (metoprolol)\n- Monitor closely',
            5: '**Magnesium:**\nMODERATE RISK - avoid IV boluses\nBlocks NMJ transmission\n\n**If needed for eclampsia:**\n- Use with extreme caution\n- Have ventilator ready',
            6: '**Neuromuscular Blockers:**\nMG patients VERY sensitive\n- Succinylcholine: unpredictable (Phase II block)\n- Non-depolarizing: use 10-25% normal dose\n\n**Prepare for prolonged paralysis.**',
            7: '**Other High-Risk Drugs:**\n- D-penicillamine (can induce MG)\n- Checkpoint inhibitors\n- Botulinum toxin\n- Quinine/Quinidine\n- Procainamide\n- Lithium\n- Phenytoin (IV)\n- Interferons',
        };
        return {
            value: 'CAUTION',
            label: 'Drug Interaction Risk',
            description: risks[drug] || 'Check interaction database.',
            colorVar: drug <= 2 ? '--color-danger' : '--color-warning',
        };
    },
};
export const MG_MGFA_CALCULATOR = {
    id: 'mg-mgfa',
    title: 'MGFA Classification',
    subtitle: 'Myasthenia Gravis Foundation of America',
    description: 'Clinical classification of MG severity. Guides treatment intensity.',
    fields: [
        { name: 'class', label: 'Clinical Presentation', type: 'select', points: 0, selectOptions: [
                { label: 'Class I: Ocular only', points: 1 },
                { label: 'Class II: Mild generalized', points: 2 },
                { label: 'Class III: Moderate generalized', points: 3 },
                { label: 'Class IV: Severe generalized', points: 4 },
                { label: 'Class V: Intubation required', points: 5 },
            ] },
        { name: 'bulbar', label: 'Predominantly bulbar', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Class II-V subdivided into "a" (limb/axial) or "b" (oropharyngeal/respiratory) predominant.',
    citations: ['Jaretzki A, et al. MGFA clinical classification. Neurology. 2000;55(7):1016-1020.'],
    computeResult: (values) => {
        const cls = values['class'] || 1;
        const bulbar = values['bulbar'] || 0;
        const suffix = bulbar ? 'b' : 'a';
        const descriptions = {
            1: '**Class I: Ocular MG**\n\nPtosis and/or diplopia only\nNo other muscle involvement\n\n**Treatment:**\n- Pyridostigmine\n- Consider low-dose prednisone if refractory\n- 50% progress to generalized within 2 years',
            2: `**Class II${suffix}: Mild Generalized**\n\nMild weakness other than ocular\nMay have ocular symptoms of any severity\n\n**Treatment:**\n- Pyridostigmine\n- Prednisone\n- Consider steroid-sparing agents`,
            3: `**Class III${suffix}: Moderate Generalized**\n\nModerate weakness other than ocular\nMay have ocular symptoms of any severity\n\n**Treatment:**\n- Pyridostigmine\n- Prednisone + steroid-sparing agent\n- Consider IVIG/PLEX for flares`,
            4: `**Class IV${suffix}: Severe Generalized**\n\nSevere weakness other than ocular\nMay have ocular symptoms of any severity\n\n**Treatment:**\n- ICU monitoring\n- IVIG or PLEX\n- High-dose steroids\n- Urgent thymectomy evaluation`,
            5: '**Class V: Myasthenic Crisis**\n\nRequires intubation\n± NG tube for feeding\n\n**Treatment:**\n- ICU, mechanical ventilation\n- IVIG or PLEX\n- HOLD pyridostigmine (cholinergic crisis risk)\n- Treat precipitant (infection, etc)',
        };
        return {
            value: cls === 1 ? 'Class I' : `Class ${['', 'I', 'II', 'III', 'IV', 'V'][cls]}${cls > 1 ? suffix : ''}`,
            label: 'MGFA Classification',
            description: descriptions[cls],
            colorVar: cls >= 4 ? '--color-danger' : cls >= 3 ? '--color-warning' : '--color-primary',
        };
    },
};
export const MG_ICE_TEST_CALCULATOR = {
    id: 'mg-ice-test',
    title: 'Ice Pack Test',
    subtitle: 'Bedside Diagnostic Test',
    description: 'Simple bedside test for ocular MG. Cold improves neuromuscular transmission.',
    fields: [
        { name: 'ptosis-before', label: 'Ptosis severity before (1-3)', type: 'number', points: 0, description: '1=mild, 2=moderate, 3=severe' },
        { name: 'ptosis-after', label: 'Ptosis severity after 2 min ice', type: 'number', points: 0 },
    ],
    results: [],
    thresholdNote: 'Improvement of ≥2mm or resolution of ptosis = positive test.',
    citations: ['Sethi KD, et al. Ice pack test for myasthenia gravis. Neurology. 1987;37(8):1383-1385.'],
    computeResult: (values) => {
        const before = values['ptosis-before'] || 0;
        const after = values['ptosis-after'] || 0;
        const improvement = before - after;
        const positive = improvement >= 1;
        return {
            value: positive ? 'POSITIVE' : 'NEGATIVE',
            label: 'Ice Pack Test Result',
            description: `**Method:**\n1. Measure palpebral fissure or assess ptosis severity\n2. Apply ice pack to closed eyelid for 2 minutes\n3. Reassess immediately after removing ice\n\n**Result:**\nBefore: ${before}/3\nAfter: ${after}/3\nImprovement: ${improvement > 0 ? '+' : ''}${improvement}\n\n**Interpretation:**\n${positive ? '✓ POSITIVE - Suggests MG (sensitivity ~80-90%)' : '✗ Negative - Does not rule out MG'}\n\n**Mechanism:** Cold improves acetylcholinesterase function\n\n**Note:** Positive test supports but does not confirm diagnosis. Order acetylcholine receptor antibodies.`,
            colorVar: positive ? '--color-warning' : '--color-primary',
        };
    },
};
export const MG_PYRIDOSTIGMINE_CALCULATOR = {
    id: 'mg-pyridostigmine',
    title: 'Pyridostigmine Dosing',
    subtitle: 'Mestinon Guide',
    description: 'Pyridostigmine (Mestinon) dosing for myasthenia gravis. Start low, titrate to effect.',
    fields: [
        { name: 'severity', label: 'Current Symptoms', type: 'select', points: 0, selectOptions: [
                { label: 'Mild (ocular only)', points: 1 },
                { label: 'Moderate (generalized, functional)', points: 2 },
                { label: 'Severe (significant weakness)', points: 3 },
            ] },
        { name: 'current', label: 'Current daily dose (if any)', type: 'number', points: 0, unit: 'mg/day' },
    ],
    results: [],
    thresholdNote: 'Max 120mg q3h. Watch for cholinergic symptoms.',
    citations: ['Sanders DB, et al. International consensus guidance for MG. Neurology. 2016;87(4):419-425.'],
    computeResult: (values) => {
        const severity = values['severity'] || 1;
        const current = values['current'] || 0;
        let dose = '30mg PO TID';
        if (severity === 2)
            dose = '60mg PO q4-6h';
        if (severity === 3)
            dose = '60-90mg PO q4h';
        return {
            value: dose,
            label: 'Pyridostigmine Dosing',
            description: `**Starting Dose:** ${dose}\n\n**Titration:**\n- Increase by 30-60mg per dose q1-2 days\n- Max single dose: 120mg\n- Max daily dose: ~600-720mg\n- Onset: 30 min; Duration: 3-4 hours\n\n${current > 0 ? `**Current dose:** ${current} mg/day\n` : ''}**Watch for Cholinergic Side Effects:**\n- SLUDGE symptoms (diarrhea, cramps, salivation)\n- Bradycardia\n- Muscle twitching\n\nIf severe, reduce dose or skip doses.\n\n**Crisis:** HOLD pyridostigmine in crisis (may cause cholinergic crisis).`,
            colorVar: '--color-primary',
        };
    },
};
export const MG_IVIG_PLEX_CALCULATOR = {
    id: 'mg-ivig-plex',
    title: 'MG IVIG/PLEX',
    subtitle: 'Crisis Treatment',
    description: 'IVIG and PLEX are equally effective for myasthenic crisis. PLEX works faster.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg' },
        { name: 'urgency', label: 'Clinical Urgency', type: 'select', points: 0, selectOptions: [
                { label: 'Moderate (can wait for effect)', points: 1 },
                { label: 'Severe/crisis (need rapid response)', points: 2 },
            ] },
    ],
    results: [],
    thresholdNote: 'PLEX works in days; IVIG in 1-2 weeks. Choose based on acuity.',
    citations: ['Barth D, et al. Comparison of IVIg and plasma exchange in myasthenic crisis. Neurology. 2011;76(23):2017-2023.'],
    computeResult: (values) => {
        const weight = values['weight'] || 70;
        const urgency = values['urgency'] || 1;
        const ivigDaily = Math.round(weight * 0.4);
        const ivigTotal = Math.round(weight * 2);
        if (urgency === 2) {
            return {
                value: 'PLEX Preferred',
                label: 'Plasma Exchange for Crisis',
                description: `**PLEX Protocol:**\n- 5 exchanges over 10-14 days\n- Alternate days\n- 1-1.5 plasma volumes per exchange\n\n**Onset:** 2-5 days (faster than IVIG)\n\n**Requirements:**\n- Central access\n- Apheresis team\n- Hemodynamic monitoring\n\n**Alternative:** IVIG ${ivigDaily}g/day × 5 days if PLEX unavailable`,
                colorVar: '--color-danger',
            };
        }
        return {
            value: 'IVIG',
            label: 'IVIG Protocol',
            description: `**IVIG Dosing:**\n- 0.4 g/kg/day × 5 days = ${ivigDaily}g/day\n- Total: ${ivigTotal}g (2 g/kg)\n\n**Onset:** 1-2 weeks\n\n**Administration:**\n- Infuse over 4-6 hours\n- Premedicate: acetaminophen, antihistamine\n\n**If refractory:** Switch to PLEX\n\n**Note:** Do NOT combine IVIG + PLEX`,
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// B12 Deficiency Calculators
// -------------------------------------------------------------------
export const B12_GRAY_ZONE_CALCULATOR = {
    id: 'b12-gray-zone',
    title: 'B12 Gray-Zone Interpreter',
    subtitle: 'When to confirm with MMA / homocysteine',
    description: 'Serum B12 is unreliable in the 200\u2013400 pg/mL "gray zone," and nitrous-oxide functional deficiency can occur with a fully NORMAL B12. Methylmalonic acid (MMA) is the most specific confirmatory test. This tool translates the labs into an action.',
    fields: [
        { name: 'b12', label: 'Serum B12', type: 'number', points: 0, unit: 'pg/mL' },
        { name: 'mma', label: 'Methylmalonic acid (MMA)', type: 'select', points: 0, hideOptionPoints: true, selectOptions: [
                { label: 'Not sent', points: 0 },
                { label: 'Normal', points: 1 },
                { label: 'Elevated', points: 2 },
            ] },
        { name: 'hcy', label: 'Homocysteine', type: 'select', points: 0, hideOptionPoints: true, selectOptions: [
                { label: 'Not sent', points: 0 },
                { label: 'Normal', points: 1 },
                { label: 'Elevated', points: 2 },
            ] },
        { name: 'n2o', label: 'Nitrous oxide exposure (recreational or anesthetic)', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'MMA > homocysteine for specificity. Draw biochemical samples BEFORE starting B12 (markers normalize fast) but do NOT delay treatment for results. Never give folate alone \u2014 it masks the anemia while neurologic damage continues.',
    citations: [
        'Devalia V, et al. Guidelines for the diagnosis and treatment of cobalamin and folate disorders. Br J Haematol. 2014;166(4):496-513.',
        'Stabler SP. Vitamin B12 Deficiency. N Engl J Med. 2013;368(2):149-160.',
    ],
    computeResult: (values) => {
        const b12 = values['b12'] || 0;
        const mma = values['mma'] || 0; // 0 not sent, 1 normal, 2 elevated
        const hcy = values['hcy'] || 0;
        const n2o = values['n2o'] || 0;
        const folateNote = '\n\n**\u26a0 Never give folate alone** \u2014 it corrects the anemia while neurologic degeneration continues. Replace B12 first or together.';
        const n2oNote = n2o
            ? '\n\n**Nitrous oxide exposure noted:** N2O inactivates cobalamin, causing a *functional* deficiency that can present with a NORMAL serum B12 (~29% of N2O neuro cases). MMA + homocysteine are the arbiters here, not the B12 level.'
            : '';
        // Frank biochemical deficiency
        if (b12 > 0 && b12 < 200) {
            return {
                value: 'Deficient \u2014 Treat',
                label: 'B12 < 200 pg/mL',
                description: `Serum B12 of ${b12} pg/mL confirms deficiency. Begin repletion. If subacute combined degeneration is suspected, treat urgently \u2014 early repletion drives neurologic recovery.${n2oNote}${folateNote}`,
                colorVar: '--color-danger',
            };
        }
        // MMA elevated is the strongest single confirmer regardless of B12
        if (mma === 2) {
            return {
                value: 'Confirmed Deficiency (MMA+)',
                label: 'Elevated MMA',
                description: `Elevated MMA${b12 ? ` with a serum B12 of ${b12} pg/mL` : ''} confirms functional B12 deficiency \u2014 MMA is the most specific test and overrides a "normal" or gray-zone B12. Treat.${n2oNote}${folateNote}`,
                colorVar: '--color-danger',
            };
        }
        // Gray zone or N2O exposure with non-diagnostic confirmers
        const grayZone = b12 >= 200 && b12 <= 400;
        if (grayZone || n2o) {
            // Both markers normal = deficiency unlikely
            if (mma === 1 && hcy === 1) {
                return {
                    value: 'Deficiency Unlikely',
                    label: 'Normal MMA + homocysteine',
                    description: `B12 ${b12 ? `of ${b12} pg/mL ` : ''}falls in/near the gray zone, but normal MMA AND normal homocysteine make true deficiency unlikely. Pursue alternative causes of the neuro picture (consider copper-deficiency myelopathy \u2014 MRI is indistinguishable).${n2oNote}`,
                    colorVar: '--color-primary',
                };
            }
            return {
                value: 'Indeterminate \u2014 Send MMA + HCY',
                label: grayZone ? 'B12 gray zone (200\u2013400)' : 'Functional deficiency possible',
                description: `${grayZone ? `Serum B12 of ${b12} pg/mL is in the gray zone (200\u2013400) and does NOT exclude deficiency \u2014 ~50% of subclinical deficiency has a "normal" B12.` : 'A normal B12 does not exclude functional deficiency.'} Send **MMA (most specific) + homocysteine**. If the clinical picture fits (dorsal-column signs, macrocytosis, risk factors), treat empirically while awaiting results.${n2oNote}${folateNote}`,
                colorVar: '--color-warning',
            };
        }
        // B12 clearly high, no N2O
        if (b12 > 400) {
            return {
                value: 'Deficiency Unlikely',
                label: 'B12 > 400 pg/mL',
                description: `Serum B12 of ${b12} pg/mL is reassuring in the absence of nitrous-oxide exposure. If the neurologic picture is classic for subacute combined degeneration despite this, remember N2O functional deficiency can occur with a normal B12 \u2014 send MMA + homocysteine to be sure.`,
                colorVar: '--color-primary',
            };
        }
        // Default / nothing entered
        return {
            value: 'Enter B12 level',
            label: 'Awaiting input',
            description: `Enter the serum B12 and any available MMA/homocysteine. Key rule: a "normal" B12 (especially 200\u2013400, or any value with nitrous-oxide exposure) does not exclude deficiency \u2014 MMA is the arbiter.${folateNote}`,
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// VP Shunt Tools
// -------------------------------------------------------------------
export const VPS_MALFUNCTION_CRITERIA_CALCULATOR = {
    id: 'vps-malfunction-criteria',
    title: 'VP Shunt Malfunction Risk',
    subtitle: 'Clinical Likelihood Assessment',
    description: 'Assesses clinical likelihood of VP shunt malfunction based on symptoms and exam findings.',
    fields: [
        { name: 'headache', label: 'Headache (new or changed)', type: 'toggle', points: 1 },
        { name: 'vomiting', label: 'Nausea/vomiting', type: 'toggle', points: 1 },
        { name: 'lethargy', label: 'Lethargy or AMS', type: 'toggle', points: 2 },
        { name: 'caregiver', label: 'Caregiver says "like prior malfunction"', type: 'toggle', points: 2 },
        { name: 'pump', label: 'Abnormal shunt pump test', type: 'toggle', points: 1 },
        { name: 'imaging', label: 'Ventricle enlargement on CT', type: 'toggle', points: 3 },
    ],
    results: [
        { min: 5, max: Infinity, label: 'High', risk: 'High Likelihood', mortality: 'Consult neurosurgery urgently. Likely malfunction.', colorVar: '--color-danger' },
        { min: 3, max: 5, label: 'Moderate', risk: 'Moderate Likelihood', mortality: 'Get imaging if not done. Consider NSG consult even with normal CT.', colorVar: '--color-warning' },
        { min: 0, max: 3, label: 'Low', risk: 'Low Likelihood', mortality: 'Consider alternative diagnoses. May still need imaging if clinical concern.', colorVar: '--color-primary' },
    ],
    thresholdNote: 'Normal CT does NOT exclude malfunction in chronically shunted patients with "stiff" ventricles.',
    citations: [
        'Piatt JH. Thirty-day outcomes of cerebrospinal fluid shunt surgery. J Neurosurg Pediatr. 2019;23(6):721-731.',
        'Garton HJ, et al. Predicting shunt failure. J Neurosurg Pediatr. 2008;1(5):366-372.',
    ],
};
export const VPS_PUMP_TEST_CALCULATOR = {
    id: 'vps-pump-test',
    title: 'Shunt Pump Test Interpreter',
    subtitle: 'Reservoir Palpation Guide',
    description: 'Interprets VP shunt reservoir (pump) palpation findings. WARNING: Low sensitivity - do not rely solely on this test.',
    fields: [
        { name: 'compress', label: 'Hard to compress', type: 'toggle', points: 2, description: 'Resistance when pressing down' },
        { name: 'refill', label: 'Slow to refill (>3-5 sec)', type: 'toggle', points: 2, description: 'After compression, slow return' },
        { name: 'flat', label: 'Flat or soft reservoir', type: 'toggle', points: 1, description: 'Feels empty or collapsed' },
    ],
    results: [
        { min: 2, max: Infinity, label: 'Abnormal', risk: 'Suggests Obstruction', mortality: 'Hard to compress → distal obstruction. Slow refill → proximal obstruction. Get imaging.', colorVar: '--color-warning' },
        { min: 0, max: 2, label: 'Normal Feel', risk: 'Non-Diagnostic', mortality: 'Normal pump does NOT exclude malfunction. Pursue imaging if clinical suspicion.', colorVar: '--color-info' },
    ],
    thresholdNote: 'Pump test has POOR sensitivity and specificity. A normal test does NOT rule out malfunction.',
    citations: [
        'Garton HJ, Piatt JH. Hydrocephalus. Pediatr Clin North Am. 2004;51(2):305-325.',
    ],
};
// =====================================================================
// MULTIPLE SCLEROSIS CALCULATORS
// =====================================================================
export const MS_RELAPSE_VS_PSEUDO_CALCULATOR = {
    id: 'ms-relapse-vs-pseudo',
    title: 'Relapse vs Pseudoexacerbation',
    subtitle: 'MS Symptom Worsening Assessment',
    description: 'Distinguishes true MS relapse from pseudoexacerbation (temporary symptom worsening due to infection, fever, heat, or metabolic derangement). Critical for determining treatment approach.',
    fields: [
        {
            name: 'new_symptoms',
            label: 'NEW neurological symptoms',
            type: 'select',
            points: 0,
            description: 'Symptoms patient has never had before (vs worsening of existing deficits)',
            selectOptions: [
                { label: 'No — only worsening of EXISTING deficits', points: 0 },
                { label: 'Yes — NEW symptoms never experienced before', points: 2 },
            ],
        },
        {
            name: 'duration',
            label: 'Symptom Duration',
            type: 'select',
            points: 0,
            description: 'How long have symptoms been present?',
            selectOptions: [
                { label: 'Less than 24 hours', points: 0 },
                { label: 'More than 24 hours (required for true relapse)', points: 1 },
            ],
        },
        {
            name: 'fever',
            label: 'Fever Present',
            type: 'toggle',
            points: 0,
            description: 'Temperature >38°C (100.4°F)',
        },
        {
            name: 'uti',
            label: 'UTI Symptoms or Positive UA',
            type: 'toggle',
            points: 0,
            description: 'Dysuria, frequency, positive UA/culture — #1 cause of pseudoexacerbation',
        },
        {
            name: 'respiratory',
            label: 'Respiratory Infection',
            type: 'toggle',
            points: 0,
            description: 'URI, pneumonia, productive cough',
        },
        {
            name: 'heat',
            label: 'Heat Exposure',
            type: 'toggle',
            points: 0,
            description: 'Recent hot shower, exercise, or elevated ambient temperature (Uhthoff phenomenon)',
        },
        {
            name: 'metabolic',
            label: 'Metabolic Derangement',
            type: 'toggle',
            points: 0,
            description: 'Hyponatremia, hyperglycemia, uremia, electrolyte abnormality',
        },
        {
            name: 'recent_dmt_change',
            label: 'Recent DMT Change/Stop',
            type: 'toggle',
            points: 0,
            description: 'Stopped or changed disease-modifying therapy (esp. fingolimod, natalizumab)',
        },
    ],
    results: [],
    thresholdNote: 'True MS relapse: NEW neurological symptoms lasting >24 hours in ABSENCE of fever or infection. Pseudoexacerbation: worsening of EXISTING deficits with identifiable trigger.',
    citations: [
        'Polman CH, et al. Diagnostic criteria for MS: 2010 revisions to McDonald criteria. Ann Neurol. 2011;69(2):292-302.',
        'Wingerchuk DM, et al. International consensus diagnostic criteria for neuromyelitis optica spectrum disorders. Neurology. 2015;85(2):177-189.',
        'Brownlee WJ, et al. Diagnosis of multiple sclerosis: progress and challenges. Lancet. 2017;389(10076):1336-1346.',
    ],
    computeResult: (values) => {
        const newSymptoms = values['new_symptoms'] || 0;
        const duration = values['duration'] || 0;
        const fever = values['fever'] || 0;
        const uti = values['uti'] || 0;
        const respiratory = values['respiratory'] || 0;
        const heat = values['heat'] || 0;
        const metabolic = values['metabolic'] || 0;
        const dmtChange = values['recent_dmt_change'] || 0;
        const hasTrigger = fever || uti || respiratory || heat || metabolic;
        const isNewSymptom = newSymptoms === 2;
        const durationOver24h = duration === 1;
        // Clear pseudoexacerbation: trigger present + existing symptoms worsening
        if (hasTrigger && !isNewSymptom) {
            const triggers = [];
            if (fever)
                triggers.push('Fever');
            if (uti)
                triggers.push('UTI');
            if (respiratory)
                triggers.push('Respiratory infection');
            if (heat)
                triggers.push('Heat exposure');
            if (metabolic)
                triggers.push('Metabolic derangement');
            return {
                value: 'PSEUDO',
                label: 'Likely Pseudoexacerbation',
                description: `**Pattern suggests PSEUDOEXACERBATION**\n\n**Triggers identified:**\n• ${triggers.join('\n• ')}\n\n**Management:**\n1. **Treat the underlying trigger**\n   - UTI: antibiotics\n   - Fever: antipyretics + infection workup\n   - Heat: cooling measures\n   - Metabolic: correct derangements\n\n2. **Do NOT give steroids** for pseudoexacerbation\n\n3. **Symptoms should improve** within 24-48h of trigger resolution\n\n4. **If symptoms persist** after trigger resolved → reassess for true relapse\n\n**Uhthoff Phenomenon:**\nHeat-induced symptom worsening that resolves with cooling. Not a true relapse — no steroids needed.`,
                colorVar: '--color-warning',
            };
        }
        // Clear true relapse: new symptoms, >24h duration, no trigger
        if (isNewSymptom && durationOver24h && !hasTrigger) {
            return {
                value: 'RELAPSE',
                label: 'Likely TRUE Relapse',
                description: `**Pattern suggests TRUE MS RELAPSE**\n\n**Criteria met:**\n• NEW neurological symptoms\n• Duration >24 hours\n• No identifiable trigger (infection/fever/heat/metabolic)\n\n**Next steps:**\n1. **MRI brain ± spine with gadolinium**\n   - If new enhancing lesions → confirms acute relapse\n   - Get BEFORE steroids if any concern for alternative diagnosis\n\n2. **Treatment:**\n   - **IV methylprednisolone** 1g daily × 3-5 days\n   - OR high-dose oral prednisone 1250mg daily × 3-5 days\n   - Do NOT taper (no benefit shown)\n\n3. **Neurology consultation**\n\n4. **Admission if:**\n   - Severe functional impairment\n   - Respiratory involvement (brainstem/cervical cord)\n   - Unable to care for self\n   - First presentation of MS\n\n**Note:** Steroids speed recovery but do NOT change long-term outcome.${dmtChange ? '\n\n⚠️ **DMT CHANGE/STOP detected** — Rebound relapse possible. Discuss with neurology.' : ''}`,
                colorVar: '--color-danger',
            };
        }
        // DMT rebound concern
        if (dmtChange) {
            return {
                value: 'DMT_REBOUND',
                label: 'Possible DMT Rebound',
                description: `**DMT discontinuation detected — high risk for REBOUND RELAPSE**\n\n**High-risk DMTs for rebound:**\n• **Natalizumab** — severe rebound within 3-6 months\n• **Fingolimod** — rebound within 2-4 months\n\n**Even if trigger present:**\nConsider dual contribution of pseudoexacerbation + DMT rebound.\n\n**Recommendations:**\n1. **Neurology consultation** — urgent\n2. **MRI** to assess for new activity\n3. **May need both:**\n   - Treat the trigger (if present)\n   - Consider steroids for DMT rebound\n4. **Expedite restart of DMT** or transition to new therapy\n\n**Warning:** Natalizumab rebound can cause severe, polysymptomatic relapses with multiple new lesions.`,
                colorVar: '--color-warning',
            };
        }
        // Ambiguous case
        if (!isNewSymptom && !hasTrigger && durationOver24h) {
            return {
                value: 'AMBIGUOUS',
                label: 'Ambiguous — Needs Workup',
                description: `**Pattern is ambiguous — more workup needed**\n\n**Findings:**\n• Worsening of existing deficits (not new symptoms)\n• >24 hours duration\n• No clear trigger identified\n\n**This could be:**\n• True relapse (can worsen existing deficits)\n• Subclinical infection (check thoroughly)\n• Progressive disease (if gradual worsening over weeks/months)\n• Fatigue-related worsening\n\n**Recommended workup:**\n1. **Thorough infection screen:**\n   - UA with culture (even if no urinary symptoms)\n   - CBC, CMP\n   - CXR if any respiratory symptoms\n   - Consider occult dental/skin infection\n\n2. **If no trigger found:**\n   - MRI brain ± spine with gadolinium\n   - Neurology consultation\n\n3. **If imaging shows new activity:**\n   - Treat as true relapse\n\n**Pearl:** MS patients often have asymptomatic UTIs — always check!`,
                colorVar: '--color-text-muted',
            };
        }
        // Default - need more information
        return {
            value: '--',
            label: 'More Information Needed',
            description: `**Please complete the assessment**\n\n**Key questions:**\n\n1. **Are these NEW symptoms?**\n   - True relapse = new neurological deficits\n   - Pseudoexacerbation = worsening of existing deficits\n\n2. **Duration >24 hours?**\n   - Required criterion for true relapse\n\n3. **Any triggers present?**\n   - Infection (especially UTI)\n   - Fever\n   - Heat exposure\n   - Metabolic abnormality\n\n**Initial workup for ALL MS patients with worsening:**\n• UA + culture\n• CBC, CMP\n• Temperature\n• CXR if respiratory symptoms`,
            colorVar: '--color-text-muted',
        };
    },
};
export const MS_MCDONALD_CALCULATOR = {
    id: 'ms-mcdonald',
    title: 'McDonald Criteria',
    subtitle: '2017 McDonald Criteria for MS Diagnosis',
    description: 'The 2017 revised McDonald criteria allow earlier MS diagnosis by demonstrating dissemination in space (DIS) and time (DIT). For ED use: helps determine if workup is consistent with MS diagnosis.',
    fields: [
        {
            name: 'clinical_attacks',
            label: 'Number of Clinical Attacks',
            type: 'select',
            points: 0,
            description: 'Objective clinical episodes suggestive of CNS demyelination',
            selectOptions: [
                { label: '0 attacks', points: 0 },
                { label: '1 attack (CIS - Clinically Isolated Syndrome)', points: 1 },
                { label: '≥2 attacks', points: 2 },
            ],
        },
        {
            name: 'objective_lesions',
            label: 'Objective Clinical Evidence (Exam)',
            type: 'select',
            points: 0,
            description: 'Number of CNS regions with objective clinical findings',
            selectOptions: [
                { label: '0 lesions on exam', points: 0 },
                { label: '1 lesion (e.g., optic neuritis OR myelopathy)', points: 1 },
                { label: '≥2 lesions (e.g., optic neuritis + myelopathy)', points: 2 },
            ],
        },
        {
            name: 'dis',
            label: 'Dissemination in Space (DIS)',
            type: 'select',
            points: 0,
            description: 'MRI: ≥1 T2 lesion in ≥2 of 4 MS-typical regions: periventricular, cortical/juxtacortical, infratentorial, spinal cord',
            selectOptions: [
                { label: 'Not assessed / Unknown', points: 0 },
                { label: 'DIS NOT met (<2 regions with lesions)', points: 1 },
                { label: 'DIS MET (≥2 of 4 regions with T2 lesions)', points: 2 },
            ],
        },
        {
            name: 'dit',
            label: 'Dissemination in Time (DIT)',
            type: 'select',
            points: 0,
            description: 'MRI: simultaneous Gd-enhancing + non-enhancing lesions, OR new T2/Gd-enhancing lesion on follow-up MRI, OR presence of CSF oligoclonal bands',
            selectOptions: [
                { label: 'Not assessed / Unknown', points: 0 },
                { label: 'DIT NOT met', points: 1 },
                { label: 'DIT MET (enhancing + non-enhancing, or OCBs positive)', points: 2 },
            ],
        },
        {
            name: 'csf_ocb',
            label: 'CSF Oligoclonal Bands',
            type: 'select',
            points: 0,
            description: 'CSF-specific oligoclonal bands (≥2 bands in CSF not in serum)',
            selectOptions: [
                { label: 'Not done / Unknown', points: 0 },
                { label: 'Negative', points: 1 },
                { label: 'Positive (can substitute for DIT)', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: '2017 McDonald: ≥2 attacks + ≥2 lesions = MS. CIS + DIS + DIT = MS. OCBs can substitute for DIT.',
    citations: [
        'Thompson AJ, et al. Diagnosis of multiple sclerosis: 2017 revisions of the McDonald criteria. Lancet Neurol. 2018;17(2):162-173.',
        'Filippi M, et al. MRI criteria for the diagnosis of MS: MAGNIMS consensus guidelines. Lancet Neurol. 2016;15(3):292-303.',
        'Brownlee WJ, et al. Diagnosis of MS: progress and challenges. Lancet. 2017;389(10076):1336-1346.',
    ],
    computeResult: (values) => {
        const attacks = values['clinical_attacks'] || 0;
        const lesions = values['objective_lesions'] || 0;
        const dis = values['dis'] || 0;
        const dit = values['dit'] || 0;
        const ocb = values['csf_ocb'] || 0;
        // DIT can be satisfied by positive OCBs
        const ditMet = dit === 2 || ocb === 2;
        const disMet = dis === 2;
        // ≥2 attacks + ≥2 objective lesions = MS (no additional criteria needed)
        if (attacks === 2 && lesions === 2) {
            return {
                value: 'MS_CLINICAL',
                label: 'MS Diagnosis — Clinical',
                description: `**McDonald Criteria MET — MS Diagnosis**\n\n**Criteria satisfied:**\n• ≥2 clinical attacks\n• ≥2 objective lesions\n\n**No additional MRI criteria needed**\n\n**However, MRI still recommended to:**\n• Establish baseline lesion burden\n• Rule out alternative diagnoses\n• Assess prognostic factors\n\n**Next Steps:**\n1. Neurology referral for DMT initiation\n2. Baseline MRI brain + spine if not done\n3. Consider LP if atypical features\n4. Start DMT — early treatment improves outcomes`,
                colorVar: '--color-danger',
            };
        }
        // ≥2 attacks + 1 lesion + DIS
        if (attacks === 2 && lesions === 1 && disMet) {
            return {
                value: 'MS_DIS',
                label: 'MS Diagnosis — DIS Confirmed',
                description: `**McDonald Criteria MET — MS Diagnosis**\n\n**Criteria satisfied:**\n• ≥2 clinical attacks\n• 1 objective lesion on exam\n• DIS confirmed by MRI (≥2 of 4 regions)\n\n**MS diagnosis established**\n\n**Next Steps:**\n1. Neurology referral for DMT initiation\n2. Complete baseline workup\n3. Early treatment improves long-term outcomes`,
                colorVar: '--color-danger',
            };
        }
        // 1 attack (CIS) + ≥2 lesions + DIT
        if (attacks === 1 && lesions === 2 && ditMet) {
            return {
                value: 'MS_DIT',
                label: 'MS Diagnosis — DIT Confirmed',
                description: `**McDonald Criteria MET — MS Diagnosis**\n\n**Criteria satisfied:**\n• 1 clinical attack (CIS)\n• ≥2 objective lesions\n• DIT confirmed ${ocb === 2 ? '(positive CSF OCBs)' : '(MRI: Gd+ and Gd- lesions, or new lesion on follow-up)'}\n\n**MS diagnosis established**\n\n**2017 Update:** Positive CSF oligoclonal bands can now substitute for MRI-based DIT.\n\n**Next Steps:**\n1. Neurology referral\n2. DMT initiation recommended for CIS with DIT`,
                colorVar: '--color-danger',
            };
        }
        // 1 attack + 1 lesion + DIS + DIT (or OCBs)
        if (attacks === 1 && lesions === 1 && disMet && ditMet) {
            return {
                value: 'MS_FULL',
                label: 'MS Diagnosis — Full Criteria Met',
                description: `**McDonald Criteria MET — MS Diagnosis**\n\n**Criteria satisfied:**\n• 1 clinical attack (CIS)\n• 1 objective lesion\n• DIS confirmed (MRI: ≥2 of 4 regions)\n• DIT confirmed ${ocb === 2 ? '(positive CSF OCBs)' : '(MRI criteria)'}\n\n**MS diagnosis established**\n\n**Next Steps:**\n1. Neurology referral\n2. DMT initiation — early treatment is key\n3. Discuss prognosis and treatment options`,
                colorVar: '--color-danger',
            };
        }
        // CIS only - DIS or DIT not yet met
        if (attacks === 1 && (dis <= 1 || dit <= 1)) {
            const missing = [];
            if (dis <= 1)
                missing.push('Dissemination in Space (DIS)');
            if (dit <= 1 && ocb !== 2)
                missing.push('Dissemination in Time (DIT)');
            return {
                value: 'CIS',
                label: 'Clinically Isolated Syndrome (CIS)',
                description: `**Clinically Isolated Syndrome — Not Yet MS**\n\n**Current status:**\n• 1 clinical attack consistent with demyelination\n• Full MS criteria NOT yet met\n\n**Still needed to diagnose MS:**\n• ${missing.join('\n• ')}\n\n**DIS requires:** ≥1 T2 lesion in ≥2 of:\n• Periventricular\n• Cortical/juxtacortical\n• Infratentorial (brainstem/cerebellum)\n• Spinal cord\n\n**DIT can be shown by:**\n• Simultaneous Gd-enhancing + non-enhancing lesions\n• New T2 or Gd-enhancing lesion on follow-up MRI\n• **CSF oligoclonal bands** (2017 criteria update)\n\n**CIS Management:**\n• ~60-80% with abnormal MRI will convert to MS\n• Neurology follow-up essential\n• DMT may be offered for high-risk CIS\n• Repeat MRI in 3-6 months if diagnosis uncertain`,
                colorVar: '--color-warning',
            };
        }
        // Not enough information
        return {
            value: '--',
            label: 'More Information Needed',
            description: `**Complete the assessment to evaluate McDonald criteria**\n\n**Key elements needed:**\n\n1. **Clinical attacks:** Objective symptoms suggestive of CNS demyelination\n\n2. **Objective lesions:** Physical exam findings localizing to CNS\n\n3. **Dissemination in Space (DIS):** MRI showing ≥1 T2 lesion in ≥2 of 4 regions:\n   - Periventricular\n   - Cortical/juxtacortical\n   - Infratentorial\n   - Spinal cord\n\n4. **Dissemination in Time (DIT):**\n   - Gd-enhancing + non-enhancing lesions simultaneously\n   - OR new lesion on follow-up MRI\n   - OR positive CSF oligoclonal bands (2017 update)\n\n**ED Role:** Order MRI brain ± spine with gadolinium, neurology consult for first presentation.`,
            colorVar: '--color-text-muted',
        };
    },
};
export const MS_ONTT_RISK_CALCULATOR = {
    id: 'ms-ontt-risk',
    title: 'ONTT MS Risk',
    subtitle: 'Optic Neuritis → MS Conversion Risk',
    description: 'Based on the Optic Neuritis Treatment Trial (ONTT) 15-year follow-up data. Predicts risk of developing MS after an episode of optic neuritis based on baseline brain MRI findings.',
    fields: [
        {
            name: 'mri_lesions',
            label: 'Baseline Brain MRI',
            type: 'select',
            points: 0,
            description: 'Number of white matter lesions on baseline brain MRI',
            selectOptions: [
                { label: 'Normal (no lesions)', points: 0 },
                { label: '1 lesion', points: 1 },
                { label: '2 lesions', points: 2 },
                { label: '≥3 lesions', points: 3 },
            ],
        },
        {
            name: 'typical_features',
            label: 'Typical ON Features Present',
            type: 'toggle',
            points: 0,
            description: 'Pain with eye movement, RAPD, central/cecocentral scotoma, age 18-45',
        },
        {
            name: 'atypical_features',
            label: 'Atypical Features Present',
            type: 'toggle',
            points: 0,
            description: 'Bilateral, painless, severe disc edema/hemorrhage, no recovery, age <18 or >50',
        },
        {
            name: 'nmo_risk',
            label: 'NMOSD Red Flags',
            type: 'toggle',
            points: 0,
            description: 'Severe vision loss, bilateral ON, non-white ethnicity, poor recovery, concurrent myelitis',
        },
    ],
    results: [],
    thresholdNote: 'ONTT 15-year data: Normal MRI → 25% MS risk. ≥1 lesion → 72% MS risk. ≥3 lesions → 78% MS risk.',
    citations: [
        'Optic Neuritis Study Group. Multiple sclerosis risk after optic neuritis: final optic neuritis treatment trial follow-up. Arch Neurol. 2008;65(6):727-732.',
        'Beck RW, et al. The Optic Neuritis Treatment Trial: three-year follow-up results. Arch Ophthalmol. 1995;113(2):136-137.',
        'Toosy AT, et al. Optic neuritis. Lancet Neurol. 2014;13(1):83-99.',
    ],
    computeResult: (values) => {
        const lesions = values['mri_lesions'] || 0;
        const typical = values['typical_features'] || 0;
        const atypical = values['atypical_features'] || 0;
        const nmoRisk = values['nmo_risk'] || 0;
        // NMOSD concern takes priority
        if (nmoRisk) {
            return {
                value: 'NMOSD',
                label: '⚠️ Consider NMOSD',
                description: `**Red flags for Neuromyelitis Optica Spectrum Disorder (NMOSD)**\n\n**NMOSD features present — this changes management!**\n\n**NMOSD vs MS:**\n• NMOSD is a distinct disease (AQP4-IgG antibody mediated)\n• Some MS DMTs (natalizumab, fingolimod) can WORSEN NMOSD\n• NMOSD has different prognosis and treatment\n\n**NMOSD Red Flags:**\n• Severe bilateral optic neuritis\n• Severe vision loss (often worse than typical MS-ON)\n• Poor recovery\n• Concurrent longitudinally extensive transverse myelitis (≥3 segments)\n• Non-white ethnicity (higher NMOSD prevalence)\n• Negative brain MRI with severe cord disease\n\n**Critical Workup:**\n1. **AQP4-IgG antibody** (highly specific for NMOSD)\n2. **MOG-IgG antibody** (MOG-Ab disease is a separate entity)\n3. **MRI spine** — look for longitudinally extensive lesion\n\n**ED Action:**\n• Neurology consult — mention NMOSD concern\n• Hold on IV steroids if any concern for NMOSD until neuro consult\n• Order AQP4 and MOG antibodies\n\n**Warning:** Do NOT assume this is MS without excluding NMOSD.`,
                colorVar: '--color-warning',
            };
        }
        // Atypical features
        if (atypical) {
            return {
                value: 'ATYPICAL',
                label: 'Atypical — Expand Differential',
                description: `**Atypical optic neuritis features — consider alternative diagnoses**\n\n**Atypical features present:**\nExpand differential beyond typical MS-associated ON.\n\n**Atypical Features and Differentials:**\n• **Bilateral ON** → NMOSD, MOG-Ab, infectious, autoimmune\n• **Painless** → ischemic optic neuropathy, compressive, Leber hereditary\n• **Severe disc edema/hemorrhage** → NAION, papilledema, CRVO\n• **No recovery by 4 weeks** → NMOSD, compressive lesion\n• **Age <18** → ADEM, MOG-Ab disease\n• **Age >50** → NAION (anterior ischemic optic neuropathy)\n\n**Expanded Workup:**\n1. AQP4-IgG and MOG-IgG antibodies\n2. ESR, CRP (giant cell arteritis if >50)\n3. ANA, anti-dsDNA (autoimmune)\n4. MRI brain AND orbits with contrast\n5. Consider MRA if vascular cause suspected\n6. Visual evoked potentials\n\n**Ophthalmology + Neurology consultation recommended**\n\n**Do NOT assume MS in atypical presentations.**`,
                colorVar: '--color-warning',
            };
        }
        // Risk stratification based on MRI lesions
        if (lesions === 0 && typical) {
            return {
                value: '25%',
                label: '25% MS Risk (Normal MRI)',
                description: `**Typical Optic Neuritis with NORMAL Brain MRI**\n\n**15-Year MS Risk: ~25%**\n\n**ONTT Findings:**\n• Normal baseline MRI = lowest risk category\n• Still 1 in 4 will develop MS over 15 years\n• Most conversions occur within first 5 years\n\n**Current Episode Treatment:**\n• **IV methylprednisolone** 1g daily × 3 days speeds visual recovery\n• Does NOT change long-term visual outcome\n• ⚠️ **NEVER give oral prednisone ALONE** — ONTT showed DOUBLED recurrence rate!\n\n**Follow-up Plan:**\n• Neurology follow-up within 2-4 weeks\n• Repeat MRI brain in 3-6 months to assess for new lesions\n• Ophthalmology for visual field/acuity monitoring\n\n**Counseling:**\n• 75% will NOT develop MS\n• Vision usually recovers well (>90% recover 20/40 or better)\n• Discuss symptoms to watch for (numbness, weakness, etc.)`,
                colorVar: '--color-primary',
            };
        }
        if (lesions === 1 || lesions === 2) {
            return {
                value: '56-72%',
                label: '56-72% MS Risk (1-2 Lesions)',
                description: `**Optic Neuritis with 1-2 Brain MRI Lesions**\n\n**15-Year MS Risk: ~56-72%**\n\n**ONTT Data:**\n• 1 lesion: ~56% MS risk\n• 2 lesions: ~68% MS risk\n• Risk concentrated in first 5 years\n\n**This patient likely has/will develop MS**\n\n**Current Episode:**\n• **IV methylprednisolone** 1g daily × 3 days\n• Speeds visual recovery\n• ⚠️ **Never oral prednisone alone** (doubles recurrence)\n\n**MS Workup to Complete:**\n1. MRI spine with contrast (additional DIS region)\n2. Consider LP with OCBs (can establish DIT)\n3. Full neurological exam for subclinical findings\n\n**DMT Consideration:**\n• High-risk CIS may benefit from early DMT\n• Neurology referral for DMT discussion\n• Early treatment reduces conversion to definite MS\n\n**Follow-up:**\n• Neurology within 2 weeks\n• Repeat MRI in 3 months if diagnosis uncertain`,
                colorVar: '--color-warning',
            };
        }
        if (lesions === 3) {
            return {
                value: '78%',
                label: '78% MS Risk (≥3 Lesions)',
                description: `**Optic Neuritis with ≥3 Brain MRI Lesions**\n\n**15-Year MS Risk: ~78%**\n\n**HIGH PROBABILITY of MS — likely meets McDonald criteria**\n\n**ONTT Data:**\n• ≥3 lesions = highest risk category\n• Most will meet MS criteria within 5 years\n• May ALREADY meet McDonald criteria\n\n**Does this patient meet 2017 McDonald Criteria?**\n• DIS (Dissemination in Space): Likely met if lesions in ≥2 regions\n• DIT (Dissemination in Time): Met if Gd-enhancing + non-enhancing lesions, OR positive OCBs\n\n**Acute Treatment:**\n• **IV methylprednisolone** 1g daily × 3 days\n• ⚠️ **Never oral prednisone alone**\n\n**Complete Workup:**\n1. MRI spine with contrast\n2. LP with CSF OCBs (can confirm DIT)\n3. Full neurological exam\n\n**Next Steps:**\n• **Neurology referral — expedited**\n• Likely candidate for DMT initiation\n• Early treatment significantly improves long-term outcomes\n• Strong consideration for admission if first presentation\n\n**Counsel patient:** MS is highly likely. Early treatment available and effective.`,
                colorVar: '--color-danger',
            };
        }
        // Default
        return {
            value: '--',
            label: 'Complete Assessment',
            description: `**Complete the assessment to estimate MS risk**\n\n**ONTT 15-Year MS Risk by Baseline MRI:**\n• **Normal MRI (0 lesions):** ~25%\n• **1 lesion:** ~56%\n• **2 lesions:** ~68%\n• **≥3 lesions:** ~78%\n\n**Key Factors:**\n1. **Number of MRI lesions** — strongest predictor\n2. **Typical vs atypical features**\n3. **NMOSD red flags** (separate disease!)\n\n**Typical ON features:**\n• Unilateral\n• Pain with eye movement\n• Age 18-45\n• RAPD present\n• Central or cecocentral scotoma\n• Recovery begins within 2-4 weeks\n\n**Treatment Reminder:**\n• IV steroids speed recovery\n• NEVER use oral prednisone alone`,
            colorVar: '--color-text-muted',
        };
    },
};
export const MS_DMT_REFERENCE_CALCULATOR = {
    id: 'ms-dmt-reference',
    title: 'DMT Quick Reference',
    subtitle: 'MS Disease-Modifying Therapy ED Guide',
    description: 'Quick reference for common MS disease-modifying therapies — side effects, drug interactions, and ED-relevant considerations. NOT for initiation decisions (neurology domain).',
    fields: [
        {
            name: 'dmt',
            label: 'Patient\'s Current DMT',
            type: 'select',
            points: 0,
            description: 'Select the disease-modifying therapy the patient is taking',
            selectOptions: [
                { label: 'Unknown / Not listed', points: 0 },
                { label: 'Interferon beta (Avonex, Rebif, Betaseron, Plegridy)', points: 1 },
                { label: 'Glatiramer acetate (Copaxone, Glatopa)', points: 2 },
                { label: 'Dimethyl fumarate (Tecfidera)', points: 3 },
                { label: 'Fingolimod (Gilenya)', points: 4 },
                { label: 'Natalizumab (Tysabri)', points: 5 },
                { label: 'Ocrelizumab (Ocrevus)', points: 6 },
                { label: 'Rituximab (Rituxan - off-label)', points: 7 },
                { label: 'Alemtuzumab (Lemtrada)', points: 8 },
                { label: 'Teriflunomide (Aubagio)', points: 9 },
                { label: 'Siponimod (Mayzent)', points: 10 },
                { label: 'Cladribine (Mavenclad)', points: 11 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'DMT-specific side effects can mimic MS relapse or cause serious complications. Always verify current DMT and recent doses.',
    citations: [
        'Rae-Grant A, et al. Practice guideline recommendations summary: DMTs for adults with MS. Neurology. 2018;90(17):777-788.',
        'Montalban X, et al. ECTRIMS/EAN guideline on the pharmacological treatment of people with MS. Mult Scler. 2018;24(2):96-120.',
        'Cross AH, et al. Safety of Disease-Modifying Therapies in Multiple Sclerosis. Neurology. 2021;97(20 Suppl 2):S94-S107.',
    ],
    computeResult: (values) => {
        const dmt = values['dmt'] || 0;
        const dmtInfo = {
            1: {
                name: 'Interferon Beta',
                class: 'Injectable immunomodulator',
                sideEffects: 'Flu-like symptoms (esp. first months), injection site reactions, depression, hepatotoxicity, leukopenia',
                edConcerns: '• Flu-like symptoms can mimic infection\n• Check LFTs if hepatotoxicity concern\n• Depression/suicidality — screen if presenting with psych symptoms\n• Can cause/worsen cytopenias',
                labs: 'CBC, LFTs — monitor for leukopenia and transaminitis',
            },
            2: {
                name: 'Glatiramer Acetate',
                class: 'Injectable immunomodulator',
                sideEffects: 'Injection site reactions, post-injection reaction (flushing, chest tightness, palpitations, dyspnea — self-limited)',
                edConcerns: '• **Post-injection reaction** can mimic anaphylaxis or cardiac event\n• Occurs minutes after injection, resolves in 15-30 min\n• Reassurance and observation usually sufficient\n• Very safe profile — rarely causes serious issues',
                labs: 'No routine labs required. Low-risk therapy.',
            },
            3: {
                name: 'Dimethyl Fumarate (Tecfidera)',
                class: 'Oral immunomodulator',
                sideEffects: 'GI symptoms (N/V/diarrhea, cramping), flushing, lymphopenia, elevated LFTs, rare PML',
                edConcerns: '• **GI symptoms** can be severe — may present as abdominal pain\n• **Flushing** — can mimic allergic reaction\n• **Lymphopenia** — check ALC if infection concern\n• Rare **PML** risk if prolonged severe lymphopenia (<500 for >6 months)',
                labs: 'CBC with differential (check ALC), LFTs',
            },
            4: {
                name: 'Fingolimod (Gilenya)',
                class: 'S1P receptor modulator (oral)',
                sideEffects: 'Bradycardia (first dose), macular edema, infections (especially herpes), PML risk, liver injury',
                edConcerns: '• **Bradycardia** — usually first-dose only, but can occur with restart after missed doses\n• **Macular edema** — blurred vision, usually in first 4 months\n• **Serious infections** — VZV reactivation, cryptococcal meningitis\n• ⚠️ **REBOUND on discontinuation** — severe relapses if stopped abruptly\n• **Do NOT stop without neuro consult**',
                labs: 'CBC, LFTs, ECG if cardiac symptoms',
            },
            5: {
                name: 'Natalizumab (Tysabri)',
                class: 'Monoclonal antibody (IV infusion)',
                sideEffects: 'Infusion reactions, infections, hepatotoxicity, **PML (major risk)**',
                edConcerns: '• ⚠️ **PML RISK** — highest of all MS DMTs\n• PML presents as PROGRESSIVE deficits (not typical relapse pattern)\n• Subacute cognitive changes, visual loss, weakness, ataxia\n• **If PML concern:** HOLD steroids, urgent MRI, LP for JCV PCR\n• **Rebound after stopping** — severe, polysymptomatic relapses\n• Infusion reactions can occur',
                labs: 'CBC, LFTs. If PML concern: MRI, LP for JCV PCR',
            },
            6: {
                name: 'Ocrelizumab (Ocrevus)',
                class: 'Anti-CD20 monoclonal antibody (IV)',
                sideEffects: 'Infusion reactions, infections (especially respiratory), hypogammaglobulinemia, possible increased malignancy risk',
                edConcerns: '• **Infusion reactions** — usually within 24h of infusion\n• **Increased infection risk** — especially respiratory, UTI, skin\n• **Hypogammaglobulinemia** — check IgG if recurrent infections\n• Reactivation of hepatitis B possible\n• PML risk exists but lower than natalizumab',
                labs: 'CBC, immunoglobulin levels if recurrent infections',
            },
            7: {
                name: 'Rituximab (off-label)',
                class: 'Anti-CD20 monoclonal antibody (IV)',
                sideEffects: 'Similar to ocrelizumab — infusion reactions, infections, hypogammaglobulinemia',
                edConcerns: '• Same considerations as ocrelizumab\n• **Infusion reactions** common\n• **Infection risk** — B-cell depletion lasts months\n• Check IgG if recurrent infections\n• Late-onset neutropenia (rare, weeks after infusion)',
                labs: 'CBC, immunoglobulins',
            },
            8: {
                name: 'Alemtuzumab (Lemtrada)',
                class: 'Anti-CD52 monoclonal antibody (IV)',
                sideEffects: 'Profound immunosuppression, autoimmune disorders (thyroid, ITP, nephropathy), serious infections, infusion reactions',
                edConcerns: '• ⚠️ **HIGHEST RISK DMT** — serious autoimmune complications\n• **Autoimmune thyroiditis** — most common, check TSH\n• **Immune thrombocytopenia (ITP)** — petechiae, bleeding, low platelets\n• **Autoimmune nephropathy** — check creatinine, UA\n• **Serious infections** — profound lymphopenia for months\n• Requires REMS program monitoring',
                labs: 'CBC with platelets, TSH, creatinine, UA',
            },
            9: {
                name: 'Teriflunomide (Aubagio)',
                class: 'Oral immunomodulator',
                sideEffects: 'Hepatotoxicity, hair thinning, GI upset, teratogenic, peripheral neuropathy, elevated BP',
                edConcerns: '• **Hepatotoxicity** — can be severe; check LFTs if RUQ pain, jaundice\n• ⚠️ **TERATOGENIC** — Category X, very long half-life (requires cholestyramine washout)\n• **Peripheral neuropathy** — can mimic MS symptoms\n• Mild immunosuppression — infection risk present',
                labs: 'LFTs, pregnancy test if applicable',
            },
            10: {
                name: 'Siponimod (Mayzent)',
                class: 'S1P receptor modulator (oral)',
                sideEffects: 'Similar to fingolimod — bradycardia, macular edema, infections, liver injury',
                edConcerns: '• Same cardiac concerns as fingolimod\n• **Bradycardia** — especially on initiation or after missed doses\n• **Macular edema** risk\n• **Infections** — herpes reactivation\n• Rebound possible on discontinuation (less than fingolimod)',
                labs: 'ECG, CBC, LFTs, ophthalmology if vision changes',
            },
            11: {
                name: 'Cladribine (Mavenclad)',
                class: 'Oral purine analog (immune reconstitution therapy)',
                sideEffects: 'Lymphopenia (expected and prolonged), infections (including herpes), malignancy concern',
                edConcerns: '• **Profound lymphopenia** — expected effect, lasts months\n• **Herpes reactivation** — prophylaxis usually given\n• **Infection risk** during lymphopenia nadir\n• Given as short courses with long gaps between',
                labs: 'CBC with differential — expect lymphopenia',
            },
        };
        if (dmt === 0 || !dmtInfo[dmt]) {
            return {
                value: 'SELECT',
                label: 'Select a DMT',
                description: `**Select the patient's DMT to see ED-relevant information**\n\n**General DMT Considerations:**\n\n**Higher-risk DMTs requiring close monitoring:**\n• Natalizumab — PML risk\n• Alemtuzumab — autoimmune complications\n• Fingolimod — cardiac, rebound on stopping\n\n**Common DMT-related ED presentations:**\n• Infection (all DMTs cause some immunosuppression)\n• Infusion reactions (natalizumab, ocrelizumab, rituximab)\n• GI symptoms (dimethyl fumarate)\n• Flu-like symptoms (interferon beta)\n\n**Key Question:** When was the last dose? Recent dose can cause acute symptoms.`,
                colorVar: '--color-text-muted',
            };
        }
        const info = dmtInfo[dmt];
        return {
            value: info.name.split(' ')[0].toUpperCase(),
            label: info.name,
            description: `**${info.name}**\n*${info.class}*\n\n**Common Side Effects:**\n${info.sideEffects}\n\n**ED-Relevant Concerns:**\n${info.edConcerns}\n\n**Labs to Consider:**\n${info.labs}\n\n---\n\n**General Principles:**\n• Contact patient's neurologist for medication questions\n• Do NOT stop DMT without neuro consult (rebound risk)\n• Many DMT side effects can mimic MS relapse`,
            colorVar: '--color-warning',
        };
    },
};
// =====================================================================
// CAUDA EQUINA SYNDROME CALCULATORS
// =====================================================================
export const CES_SCREENING_CALCULATOR = {
    id: 'ces-screening',
    title: 'CES Red Flag Screen',
    subtitle: 'Cauda equina risk stratification',
    description: 'Screen back pain patients for cauda equina syndrome red flags.',
    fields: [
        {
            name: 'bilateral',
            label: 'Bilateral leg symptoms',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No — unilateral only', points: 0 },
                { label: 'Yes — bilateral weakness or sciatica', points: 2 },
            ],
        },
        {
            name: 'saddle',
            label: 'Saddle anesthesia',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No — normal perineal sensation', points: 0 },
                { label: 'Yes — numbness perineum/genitals', points: 2 },
            ],
        },
        {
            name: 'bladder',
            label: 'Bladder dysfunction',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No — normal voiding', points: 0 },
                { label: 'Difficulty voiding, weak stream', points: 1 },
                { label: 'Retention or incontinence', points: 2 },
            ],
        },
        {
            name: 'bowel',
            label: 'Bowel dysfunction',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No — normal', points: 0 },
                { label: 'Yes — incontinence or loss of sensation', points: 2 },
            ],
        },
        {
            name: 'rectal',
            label: 'Rectal tone',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal tone', points: 0 },
                { label: 'Reduced or absent', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: ['GIRFT Cauda Equina Syndrome Pathway. NHS England. 2023.'],
    computeResult(values) {
        const score = (values.bilateral || 0) + (values.saddle || 0) + (values.bladder || 0) + (values.bowel || 0) + (values.rectal || 0);
        if (score >= 4) {
            return {
                value: 'HIGH',
                label: 'HIGH SUSPICION — Emergent MRI',
                description: '**HIGH SUSPICION FOR CES**\n\n**Immediate actions:**\n• MRI lumbar spine within 4 hours\n• Call neurosurgery NOW\n• Place Foley, document sensation\n• NPO for potential surgery\n\n**Do NOT delay imaging or consultation.**',
                colorVar: '--color-critical',
            };
        }
        if (score >= 2) {
            return {
                value: 'INTERMEDIATE',
                label: 'INTERMEDIATE — Urgent workup',
                description: '**INTERMEDIATE SUSPICION**\n\n**Actions:**\n• Urgent MRI (same day)\n• Detailed neuro exam\n• Check post-void residual\n• Serial exams q2-4h\n• Low threshold for neurosurgery consult',
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'LOW',
            label: 'LOW SUSPICION — Outpatient',
            description: '**LOW SUSPICION**\n\n• Likely safe for outpatient management\n• Provide written red flag precautions\n• Return if: saddle numbness, bladder/bowel changes, bilateral weakness\n• Spine clinic follow-up if persistent',
            colorVar: '--color-success',
        };
    },
};
export const CES_PVR_CALCULATOR = {
    id: 'ces-pvr',
    title: 'PVR Interpretation',
    subtitle: 'Post-void residual in CES',
    description: 'Interpret post-void residual bladder scan results in suspected CES.',
    results: [],
    thresholdNote: '',
    citations: ['Bell DA, et al. Cauda equina syndrome: A review of the current clinical and medicolegal position. Eur Spine J. 2007;16(2):169-177.'],
    fields: [
        {
            name: 'pvr',
            label: 'Post-Void Residual (mL)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<100 mL', points: 0 },
                { label: '100-200 mL', points: 1 },
                { label: '200-500 mL', points: 2 },
                { label: '>500 mL', points: 3 },
            ],
        },
        {
            name: 'bilateral',
            label: 'Bilateral sciatica?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 1 },
            ],
        },
        {
            name: 'symptoms',
            label: 'Urinary symptoms?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Difficulty voiding or weak stream', points: 1 },
                { label: 'Retention symptoms', points: 2 },
            ],
        },
    ],
    computeResult(values) {
        const pvr = values.pvr || 0;
        const bilateral = values.bilateral || 0;
        const symptoms = values.symptoms || 0;
        if (pvr >= 3 && bilateral >= 1) {
            return {
                value: '48x',
                label: 'PVR >500 + bilateral = 48x odds CES',
                description: '**VERY HIGH PROBABILITY CES**\n\n• PVR >500 mL with bilateral sciatica: **48x odds ratio**\n• Emergent MRI\n• Call neurosurgery STAT\n• This constellation is near-diagnostic',
                colorVar: '--color-critical',
            };
        }
        if (pvr >= 2) {
            return {
                value: '43%',
                label: 'PVR 200-500 mL = 43% probability CES',
                description: '**ELEVATED PVR — CONCERNING**\n\n• PVR >200 mL: 43% probability of CES\n• Urgent MRI indicated\n• Neurosurgery consultation\n• Complete neuro exam',
                colorVar: '--color-warning',
            };
        }
        if (pvr <= 1 && (bilateral >= 1 || symptoms >= 1)) {
            return {
                value: 'CAUTION',
                label: 'Low PVR but symptoms — still concern',
                description: '**⚠️ LOW PVR DOES NOT EXCLUDE CES**\n\n• 50% of CES-Incomplete have PVR <200 mL\n• If bilateral symptoms or urinary complaints: still workup\n• Do NOT use PVR alone to exclude CES\n• Consider MRI based on clinical picture',
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'NPV 97%',
            label: 'Low PVR + no symptoms = reassuring',
            description: '**REASSURING PVR**\n\n• PVR <200 mL: NPV 97% for CES\n• If no bilateral symptoms and normal exam\n• Lower suspicion for CES\n• BUT: still provide red flag precautions on discharge',
            colorVar: '--color-success',
        };
    },
};
export const CES_TIMING_CALCULATOR = {
    id: 'ces-timing',
    title: 'Surgery Timing',
    subtitle: 'CES surgical urgency',
    description: 'Determine surgical timing based on CES classification.',
    results: [],
    thresholdNote: '',
    citations: ['Ahn UM, et al. Cauda equina syndrome secondary to lumbar disc herniation: a meta-analysis of surgical outcomes. Spine. 2000;25(12):1515-1522.'],
    fields: [
        {
            name: 'type',
            label: 'CES Classification',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'CES-Incomplete: difficulty voiding but CAN void', points: 1 },
                { label: 'CES-Retention: painless retention, overflow', points: 2 },
            ],
        },
        {
            name: 'duration',
            label: 'Symptom duration',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<24 hours', points: 0 },
                { label: '24-48 hours', points: 1 },
                { label: '>48 hours', points: 2 },
            ],
        },
    ],
    computeResult(values) {
        const type = values.type || 0;
        const duration = values.duration || 0;
        if (type === 1) {
            return {
                value: '<24h',
                label: 'CES-Incomplete: Surgery <24 hours',
                description: '**CES-INCOMPLETE = TRUE EMERGENCY**\n\n• Goal: Prevent progression to CES-Retention\n• Surgery within **<24 hours** strongly recommended\n• Better prognosis than CES-R\n• Bladder function at surgery = strongest predictor of recovery\n\n**Do NOT delay — this is time-sensitive!**',
                colorVar: '--color-critical',
            };
        }
        if (type === 2 && duration <= 1) {
            return {
                value: 'Urgent',
                label: 'CES-Retention: Urgent surgery',
                description: '**CES-RETENTION**\n\n• Damage may already be permanent\n• Surgery still indicated but less time-critical than CES-I\n• As soon as reasonably possible\n• Optimized surgical conditions acceptable\n• More guarded prognosis for bladder recovery',
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'Guarded',
            label: 'CES-Retention >48h: Guarded prognosis',
            description: '**DELAYED CES-RETENTION**\n\n• >48 hours: significantly worse outcomes\n• Surgery still indicated\n• Permanent deficits likely\n• Discuss realistic expectations with patient/family',
            colorVar: '--color-warning',
        };
    },
};
// =====================================================================
// BRAIN HERNIATION CALCULATORS
// =====================================================================
export const HERN_ICP_CALCULATOR = {
    id: 'hern-icp',
    title: 'ICP/CPP Calculator',
    subtitle: 'Cerebral perfusion pressure',
    description: 'Calculate cerebral perfusion pressure from MAP and ICP.',
    results: [],
    thresholdNote: '',
    citations: ['Carney N, et al. Guidelines for the Management of Severe Traumatic Brain Injury. Brain Trauma Foundation. 4th Ed. 2016.'],
    fields: [
        {
            name: 'sbp',
            label: 'Systolic BP (mmHg)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<90', points: 70 },
                { label: '90-100', points: 75 },
                { label: '100-120', points: 85 },
                { label: '120-140', points: 95 },
                { label: '140-160', points: 105 },
                { label: '>160', points: 115 },
            ],
        },
        {
            name: 'dbp',
            label: 'Diastolic BP (mmHg)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<50', points: 45 },
                { label: '50-60', points: 55 },
                { label: '60-80', points: 70 },
                { label: '80-90', points: 85 },
                { label: '>90', points: 95 },
            ],
        },
        {
            name: 'icp',
            label: 'ICP (mmHg) if known',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Unknown/Not monitored', points: 15 },
                { label: '<15 (normal)', points: 10 },
                { label: '15-20 (elevated)', points: 18 },
                { label: '20-25 (high)', points: 22 },
                { label: '25-40 (severe)', points: 32 },
                { label: '>40 (critical)', points: 45 },
            ],
        },
    ],
    computeResult(values) {
        const sbp = values.sbp || 85;
        const dbp = values.dbp || 70;
        const icp = values.icp || 15;
        const map = Math.round(dbp + (sbp - dbp) / 3);
        const cpp = map - icp;
        if (cpp < 50) {
            return {
                value: `${cpp}`,
                label: `CPP ~${cpp} mmHg — CRITICAL`,
                description: `**MAP:** ~${map} mmHg\n**ICP:** ~${icp} mmHg\n**CPP:** ~${cpp} mmHg\n\n🚨 **CRITICAL — CPP <50**\n\n• Cerebral ischemia imminent\n• Increase MAP urgently (vasopressors)\n• Reduce ICP (osmolar therapy)\n• Target CPP >60 mmHg`,
                colorVar: '--color-critical',
            };
        }
        if (cpp < 60) {
            return {
                value: `${cpp}`,
                label: `CPP ~${cpp} mmHg — BELOW TARGET`,
                description: `**MAP:** ~${map} mmHg\n**ICP:** ~${icp} mmHg\n**CPP:** ~${cpp} mmHg\n\n⚠️ **Below goal — target CPP >60**\n\n• Optimize MAP (goal >80)\n• ICP reduction strategies\n• Close monitoring`,
                colorVar: '--color-warning',
            };
        }
        if (cpp <= 70) {
            return {
                value: `${cpp}`,
                label: `CPP ~${cpp} mmHg — ON TARGET`,
                description: `**MAP:** ~${map} mmHg\n**ICP:** ~${icp} mmHg\n**CPP:** ~${cpp} mmHg\n\n✅ **CPP 60-70 = Optimal range**\n\n• Maintain current therapy\n• Continue monitoring\n• Avoid both hypotension and hypertension`,
                colorVar: '--color-success',
            };
        }
        return {
            value: `${cpp}`,
            label: `CPP ~${cpp} mmHg — Adequate`,
            description: `**MAP:** ~${map} mmHg\n**ICP:** ~${icp} mmHg\n**CPP:** ~${cpp} mmHg\n\n• CPP adequate (>70)\n• If ICP elevated despite adequate CPP, treat ICP\n• Avoid excessive hypertension`,
            colorVar: '--color-success',
        };
    },
};
export const HERN_CUSHING_CALCULATOR = {
    id: 'hern-cushing',
    title: 'Cushing Triad Check',
    subtitle: 'Herniation warning signs',
    description: 'Assess for Cushing triad indicating imminent herniation.',
    results: [],
    thresholdNote: '',
    citations: ['StatPearls. Brain Herniation. NCBI Bookshelf. 2024.'],
    fields: [
        {
            name: 'htn',
            label: 'Hypertension',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'SBP <160', points: 0 },
                { label: 'SBP 160-180', points: 1 },
                { label: 'SBP >180 or severe', points: 2 },
            ],
        },
        {
            name: 'brady',
            label: 'Bradycardia',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'HR >60', points: 0 },
                { label: 'HR 50-60', points: 1 },
                { label: 'HR <50 or new bradycardia', points: 2 },
            ],
        },
        {
            name: 'resp',
            label: 'Respiratory pattern',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal', points: 0 },
                { label: 'Cheyne-Stokes or irregular', points: 1 },
                { label: 'Ataxic/agonal or apnea', points: 2 },
            ],
        },
    ],
    computeResult(values) {
        const htn = values.htn || 0;
        const brady = values.brady || 0;
        const resp = values.resp || 0;
        const score = htn + brady + resp;
        if (score >= 4 || (htn >= 2 && brady >= 2)) {
            return {
                value: 'CUSHING',
                label: 'CUSHING TRIAD — IMMINENT HERNIATION',
                description: '🚨 **CUSHING TRIAD PRESENT**\n\n**This indicates:**\n• Medullary compression\n• Imminent or active herniation\n• Requires IMMEDIATE intervention\n\n**Actions NOW:**\n1. Hyperosmolar therapy STAT\n2. Hyperventilation as bridge\n3. Call neurosurgery STAT\n4. Prepare for emergency craniotomy',
                colorVar: '--color-critical',
            };
        }
        if (score >= 2) {
            return {
                value: 'CONCERNING',
                label: 'Partial Cushing — Concerning',
                description: '⚠️ **Partial Cushing Response**\n\n• Some but not all triad elements\n• May indicate early/impending herniation\n• Close monitoring required\n• Low threshold for intervention\n• Consider preemptive osmolar therapy',
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'ABSENT',
            label: 'No Cushing triad',
            description: '**Cushing Triad NOT Present**\n\n• Does not exclude elevated ICP\n• Cushing is a LATE sign\n• Continue monitoring\n• Watch for pupil changes, posturing',
            colorVar: '--color-success',
        };
    },
};
export const TIA_CANADIAN_SCORE_CALCULATOR = {
    id: 'tia-canadian-score',
    title: 'Canadian TIA Score',
    subtitle: 'TIA 7-Day Stroke Risk',
    description: 'Predicts 7-day stroke risk after TIA. Validated in 7,607 patients with superior discrimination vs ABCD2 (AUC 0.70 vs 0.60). Includes clinical AND investigation findings.',
    fields: [
        {
            name: 'first-tia',
            label: 'First TIA ever',
            type: 'toggle',
            points: 1,
            description: '+2.3 points',
        },
        {
            name: 'duration',
            label: 'Symptom duration >= 10 minutes',
            type: 'toggle',
            points: 1,
            description: '+2.0 points',
        },
        {
            name: 'carotid-history',
            label: 'History of carotid stenosis',
            type: 'toggle',
            points: 1,
            description: '+2.0 points',
        },
        {
            name: 'antiplatelet',
            label: 'Already on antiplatelet therapy',
            type: 'toggle',
            points: 1,
            description: '+1.5 points',
        },
        {
            name: 'gait',
            label: 'Gait disturbance',
            type: 'toggle',
            points: 1,
            description: '+1.3 points',
        },
        {
            name: 'weakness',
            label: 'Unilateral weakness',
            type: 'toggle',
            points: 1,
            description: '+1.2 points',
        },
        {
            name: 'vertigo-history',
            label: 'History of vertigo (NOT current symptom)',
            type: 'toggle',
            points: 1,
            description: '-0.9 points (protective)',
        },
        {
            name: 'dbp-high',
            label: 'DBP >= 110 mmHg',
            type: 'toggle',
            points: 1,
            description: '+0.6 points',
        },
        {
            name: 'dysarthria-aphasia',
            label: 'Dysarthria or aphasia',
            type: 'toggle',
            points: 1,
            description: '+0.8 points',
        },
        {
            name: 'afib-ecg',
            label: 'Atrial fibrillation on ECG',
            type: 'toggle',
            points: 1,
            description: '+1.2 points',
        },
        {
            name: 'infarct-ct',
            label: 'Infarction on CT head',
            type: 'toggle',
            points: 1,
            description: '+1.5 points',
        },
        {
            name: 'platelets-high',
            label: 'Platelets >= 400 x 10^9/L',
            type: 'toggle',
            points: 1,
            description: '+1.5 points',
        },
        {
            name: 'glucose-high',
            label: 'Glucose >= 270 mg/dL (15 mmol/L)',
            type: 'toggle',
            points: 1,
            description: '+1.0 point',
        },
    ],
    results: [],
    thresholdNote: 'Risk categories: Minimal (<-1, <0.5%), Low (-1 to 3, 0.5-2.5%), Medium (4-7, 2.3%), High (8-13, 5.9%), Critical (>13, >10%). Validated in 7,607 patients with 7-day stroke as outcome.',
    citations: [
        'Perry JJ, et al. Prospective validation of Canadian TIA Score and comparison with ABCD2 and ABCD2i for subsequent stroke risk after TIA. BMJ. 2021;372:n49. PMID 33504525',
    ],
    computeResult: (values) => {
        const firstTIA = values['first-tia'] ? 2.3 : 0;
        const duration = values['duration'] ? 2.0 : 0;
        const carotid = values['carotid-history'] ? 2.0 : 0;
        const antiplatelet = values['antiplatelet'] ? 1.5 : 0;
        const gait = values['gait'] ? 1.3 : 0;
        const weakness = values['weakness'] ? 1.2 : 0;
        const vertigo = values['vertigo-history'] ? -0.9 : 0;
        const dbp = values['dbp-high'] ? 0.6 : 0;
        const speech = values['dysarthria-aphasia'] ? 0.8 : 0;
        const afib = values['afib-ecg'] ? 1.2 : 0;
        const infarct = values['infarct-ct'] ? 1.5 : 0;
        const platelets = values['platelets-high'] ? 1.5 : 0;
        const glucose = values['glucose-high'] ? 1.0 : 0;
        const total = firstTIA + duration + carotid + antiplatelet + gait + weakness + vertigo + dbp + speech + afib + infarct + platelets + glucose;
        const rounded = Math.round(total * 10) / 10;
        let riskCategory = 'Minimal Risk';
        let riskPercent = '<0.5%';
        let colorVar = '--color-primary';
        let recommendation = 'May be appropriate for outpatient workup with rapid TIA clinic follow-up (<24-48h).';
        if (rounded > 13) {
            riskCategory = 'CRITICAL RISK';
            riskPercent = '>10%';
            colorVar = '--color-danger';
            recommendation = 'ADMIT. High-risk TIA with significant 7-day stroke risk. Complete workup in hospital, initiate DAPT, evaluate for intervention.';
        }
        else if (rounded >= 8) {
            riskCategory = 'High Risk';
            riskPercent = '~5.9%';
            colorVar = '--color-danger';
            recommendation = 'ADMIT or close observation. Complete workup urgently. DAPT initiation, vascular imaging, telemetry.';
        }
        else if (rounded >= 4) {
            riskCategory = 'Medium Risk';
            riskPercent = '~2.3%';
            colorVar = '--color-warning';
            recommendation = 'Consider ED observation or admission. Complete workup within 24-48 hours. DAPT if no contraindication.';
        }
        else if (rounded >= -1) {
            riskCategory = 'Low Risk';
            riskPercent = '0.5-2.5%';
            colorVar = '--color-primary';
            recommendation = 'Discharge with DAPT may be appropriate if workup complete and rapid follow-up assured (<48h).';
        }
        return {
            value: rounded.toString(),
            label: `${riskCategory} (7-Day Stroke: ${riskPercent})`,
            description: `**Canadian TIA Score: ${rounded}**\n\n**Risk Category:** ${riskCategory}\n**7-Day Stroke Risk:** ${riskPercent}\n\n**Recommendation:** ${recommendation}\n\n**Score Breakdown:**\n${firstTIA ? '+ First TIA ever (+2.3)\n' : ''}${duration ? '+ Duration >= 10 min (+2.0)\n' : ''}${carotid ? '+ Carotid stenosis history (+2.0)\n' : ''}${antiplatelet ? '+ On antiplatelet (+1.5)\n' : ''}${gait ? '+ Gait disturbance (+1.3)\n' : ''}${weakness ? '+ Unilateral weakness (+1.2)\n' : ''}${vertigo ? '+ Vertigo history (-0.9)\n' : ''}${dbp ? '+ DBP >= 110 (+0.6)\n' : ''}${speech ? '+ Dysarthria/aphasia (+0.8)\n' : ''}${afib ? '+ Afib on ECG (+1.2)\n' : ''}${infarct ? '+ Infarct on CT (+1.5)\n' : ''}${platelets ? '+ Platelets >= 400 (+1.5)\n' : ''}${glucose ? '+ Glucose >= 270 (+1.0)\n' : ''}\n**Superior to ABCD2** - includes imaging/lab findings and mechanism indicators.`,
            colorVar,
        };
    },
};
export const TIA_WORKUP_CHECKLIST_CALCULATOR = {
    id: 'tia-workup-checklist',
    title: 'TIA Workup Checklist',
    subtitle: 'ED Evaluation Tracker',
    description: 'Interactive checklist to track completion of TIA workup. Highlights high-risk findings that mandate admission.',
    fields: [
        { name: 'glucose', label: 'Fingerstick glucose checked', type: 'toggle', points: 1 },
        { name: 'ecg', label: 'ECG obtained', type: 'toggle', points: 1 },
        { name: 'afib-found', label: 'Atrial fibrillation detected', type: 'toggle', points: 0, description: 'HIGH-RISK FINDING' },
        { name: 'ct-head', label: 'CT head completed', type: 'toggle', points: 1 },
        { name: 'cta', label: 'CTA head/neck completed', type: 'toggle', points: 1 },
        { name: 'stenosis-found', label: 'Stenosis >= 50% identified', type: 'toggle', points: 0, description: 'HIGH-RISK FINDING' },
        { name: 'mri-dwi', label: 'MRI with DWI obtained (if available)', type: 'toggle', points: 1 },
        { name: 'dwi-positive', label: 'DWI positive (acute infarct)', type: 'toggle', points: 0, description: 'This is a STROKE, not TIA' },
        { name: 'labs', label: 'Labs: CBC, BMP, coags, lipids, HbA1c', type: 'toggle', points: 1 },
        { name: 'echo-ordered', label: 'Echo ordered (TTE)', type: 'toggle', points: 1 },
        { name: 'dapt-loaded', label: 'DAPT loaded (if non-cardioembolic)', type: 'toggle', points: 1 },
        { name: 'statin', label: 'High-intensity statin started', type: 'toggle', points: 1 },
        { name: 'neurology', label: 'Neurology consulted or follow-up arranged', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'High-risk findings (Afib, stenosis >= 50%, DWI positive, crescendo TIA) mandate admission regardless of risk score.',
    citations: [
        'AHA 2023 Scientific Statement: Diagnosis, Workup, Risk Reduction of TIA in the ED Setting. Stroke. 2023;54:e109-e121.',
    ],
    computeResult: (values) => {
        const completed = (values['glucose'] || 0) + (values['ecg'] || 0) + (values['ct-head'] || 0) +
            (values['cta'] || 0) + (values['labs'] || 0);
        const total = 5; // Core required items
        const afib = values['afib-found'] || 0;
        const stenosis = values['stenosis-found'] || 0;
        const dwiPositive = values['dwi-positive'] || 0;
        const highRiskFindings = [];
        if (afib)
            highRiskFindings.push('Atrial fibrillation detected');
        if (stenosis)
            highRiskFindings.push('Significant stenosis (>= 50%)');
        if (dwiPositive)
            highRiskFindings.push('DWI positive = STROKE (not TIA)');
        const daptLoaded = values['dapt-loaded'] || 0;
        const statinStarted = values['statin'] || 0;
        const neuroArranged = values['neurology'] || 0;
        let status = 'Incomplete';
        let colorVar = '--color-warning';
        if (highRiskFindings.length > 0) {
            status = 'HIGH-RISK FINDINGS - ADMIT';
            colorVar = '--color-danger';
        }
        else if (completed >= total && daptLoaded && statinStarted && neuroArranged) {
            status = 'Workup Complete';
            colorVar = '--color-primary';
        }
        let description = `**Core Workup:** ${completed}/${total} complete\n\n`;
        if (highRiskFindings.length > 0) {
            description += `**HIGH-RISK FINDINGS IDENTIFIED:**\n${highRiskFindings.map(f => '- ' + f).join('\n')}\n\n**ADMISSION INDICATED** regardless of risk score.\n\n`;
        }
        description += `**Workup Checklist:**\n`;
        description += `${values['glucose'] ? '[X]' : '[ ]'} Fingerstick glucose\n`;
        description += `${values['ecg'] ? '[X]' : '[ ]'} ECG${afib ? ' - **AFIB DETECTED**' : ''}\n`;
        description += `${values['ct-head'] ? '[X]' : '[ ]'} CT head\n`;
        description += `${values['cta'] ? '[X]' : '[ ]'} CTA head/neck${stenosis ? ' - **STENOSIS >= 50%**' : ''}\n`;
        description += `${values['mri-dwi'] ? '[X]' : '[ ]'} MRI/DWI${dwiPositive ? ' - **INFARCT = STROKE**' : ''}\n`;
        description += `${values['labs'] ? '[X]' : '[ ]'} Labs (CBC, BMP, coags, lipids, HbA1c)\n`;
        description += `${values['echo-ordered'] ? '[X]' : '[ ]'} Echo ordered\n\n`;
        description += `**Treatment Initiated:**\n`;
        description += `${daptLoaded ? '[X]' : '[ ]'} DAPT loaded (ASA + Clopidogrel)\n`;
        description += `${statinStarted ? '[X]' : '[ ]'} High-intensity statin\n`;
        description += `${neuroArranged ? '[X]' : '[ ]'} Neurology consult/follow-up\n`;
        return {
            value: status,
            label: `${completed}/${total} Core Items`,
            description,
            colorVar,
        };
    },
};
export const TIA_DISPOSITION_CALCULATOR = {
    id: 'tia-disposition',
    title: 'TIA Disposition',
    subtitle: 'Admit vs Discharge Decision Support',
    description: 'Helps determine appropriate disposition for TIA patients based on risk factors, workup completion, and follow-up availability.',
    fields: [
        { name: 'crescendo', label: 'Crescendo TIA (>1 event in 7 days)', type: 'toggle', points: 10, description: 'HIGH-RISK - Admit' },
        { name: 'afib', label: 'Atrial fibrillation requiring anticoagulation', type: 'toggle', points: 10, description: 'HIGH-RISK - Admit' },
        { name: 'stenosis', label: 'Symptomatic stenosis >= 50%', type: 'toggle', points: 10, description: 'HIGH-RISK - Admit' },
        { name: 'dwi-positive', label: 'Acute infarct on DWI (this is stroke, not TIA)', type: 'toggle', points: 10, description: 'HIGH-RISK - Admit' },
        { name: 'fluctuating', label: 'Fluctuating or recurrent symptoms', type: 'toggle', points: 10, description: 'HIGH-RISK - Admit' },
        {
            name: 'risk-score',
            label: 'Risk Score Result',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Low risk (ABCD2 0-3 AND Canadian TIA minimal/low)', points: 0 },
                { label: 'Moderate risk (ABCD2 4-5 OR Canadian TIA medium)', points: 3 },
                { label: 'High risk (ABCD2 6-7 OR Canadian TIA high/critical)', points: 6 },
            ],
        },
        { name: 'workup-complete', label: 'Core workup complete (CT, CTA, ECG, labs)', type: 'toggle', points: 0 },
        { name: 'dapt-loaded', label: 'DAPT loaded and statin started', type: 'toggle', points: 0 },
        { name: 'rapid-followup', label: 'Rapid TIA clinic follow-up available (<48h)', type: 'toggle', points: 0 },
        { name: 'reliable-patient', label: 'Reliable patient who can recognize warning signs', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'High-risk features mandate admission regardless of score. EXPRESS study showed 80% reduction in 90-day stroke with rapid vs delayed workup.',
    citations: [
        'Rothwell PM, et al. Effect of urgent treatment of TIA and minor stroke (EXPRESS study). Lancet. 2007;370:1432-1442. PMID 17928046',
        'AHA 2023 Scientific Statement: TIA in the ED Setting. Stroke. 2023;54:e109-e121.',
    ],
    computeResult: (values) => {
        const highRiskFeatures = (values['crescendo'] || 0) + (values['afib'] || 0) + (values['stenosis'] || 0) +
            (values['dwi-positive'] || 0) + (values['fluctuating'] || 0);
        const riskScore = values['risk-score'] || 0;
        const workupComplete = values['workup-complete'] || 0;
        const daptLoaded = values['dapt-loaded'] || 0;
        const rapidFollowup = values['rapid-followup'] || 0;
        const reliablePatient = values['reliable-patient'] || 0;
        // High-risk features = automatic admission
        if (highRiskFeatures > 0) {
            const reasons = [];
            if (values['crescendo'])
                reasons.push('Crescendo TIA');
            if (values['afib'])
                reasons.push('Atrial fibrillation');
            if (values['stenosis'])
                reasons.push('Symptomatic stenosis >= 50%');
            if (values['dwi-positive'])
                reasons.push('DWI positive (stroke)');
            if (values['fluctuating'])
                reasons.push('Fluctuating symptoms');
            return {
                value: 'ADMIT',
                label: 'High-Risk Features Present',
                description: `**ADMISSION REQUIRED**\n\n**High-Risk Features:**\n${reasons.map(r => '- ' + r).join('\n')}\n\n**Admission Priorities:**\n1. Continuous telemetry\n2. Complete vascular imaging if not done\n3. TTE (consider TEE if indicated)\n4. Neurology consultation\n5. Vascular surgery consult if significant stenosis\n\n**Treatment:**\n- DAPT or anticoagulation per etiology\n- High-intensity statin\n- BP management\n- DVT prophylaxis`,
                colorVar: '--color-danger',
            };
        }
        // High-risk score without high-risk features
        if (riskScore >= 6) {
            return {
                value: 'ADMIT or OBSERVE',
                label: 'High Risk Score',
                description: `**High-risk score warrants admission or extended observation.**\n\n**Options:**\n1. **Admit** to stroke/neurology service\n2. **23-hour observation** if all of:\n   - Workup can be completed during obs\n   - Neurology available for consultation\n   - No high-risk features develop\n\n**During admission/observation:**\n- Complete MRI/DWI if not done\n- Continuous telemetry\n- TTE\n- Initiate secondary prevention\n- Arrange close follow-up`,
                colorVar: '--color-warning',
            };
        }
        // Moderate risk
        if (riskScore >= 3) {
            if (workupComplete && daptLoaded && rapidFollowup && reliablePatient) {
                return {
                    value: 'DISCHARGE POSSIBLE',
                    label: 'Moderate Risk - May Discharge',
                    description: `**Moderate risk TIA with complete workup.**\n\nDischarge may be appropriate if ALL criteria met:\n- [X] Core workup complete\n- [X] DAPT loaded, statin started\n- [X] Rapid follow-up available (<48h)\n- [X] Reliable patient\n\n**Discharge with:**\n- ASA 81 mg + Clopidogrel 75 mg daily x 21 days\n- Atorvastatin 80 mg daily\n- Written stroke warning signs (BE FAST)\n- Follow-up in <48 hours\n- Clear return precautions\n\n**Document:** Risk stratification, workup completed, low-risk criteria met.`,
                    colorVar: '--color-primary',
                };
            }
            else {
                return {
                    value: 'OBSERVATION',
                    label: 'Moderate Risk - Observation',
                    description: `**Moderate risk TIA - consider ED observation.**\n\n**Missing criteria for discharge:**\n${!workupComplete ? '- [ ] Core workup incomplete\n' : ''}${!daptLoaded ? '- [ ] DAPT/statin not initiated\n' : ''}${!rapidFollowup ? '- [ ] Rapid follow-up not available\n' : ''}${!reliablePatient ? '- [ ] Patient reliability concern\n' : ''}\n**23-Hour Observation Protocol:**\n- Complete remaining workup\n- Continuous telemetry\n- Initiate secondary prevention\n- Arrange follow-up\n- Reassess for discharge vs admission`,
                    colorVar: '--color-warning',
                };
            }
        }
        // Low risk
        if (workupComplete && daptLoaded && rapidFollowup && reliablePatient) {
            return {
                value: 'DISCHARGE',
                label: 'Low Risk - Discharge Appropriate',
                description: `**Low-risk TIA with complete evaluation.**\n\n**Discharge Criteria Met:**\n- [X] Low-risk score (ABCD2 0-3, Canadian TIA minimal/low)\n- [X] No high-risk features\n- [X] Core workup complete and reassuring\n- [X] DAPT loaded, statin started\n- [X] Rapid follow-up arranged (<48h)\n- [X] Reliable patient\n\n**Discharge Medications:**\n- Aspirin 81 mg daily\n- Clopidogrel 75 mg daily x 21 days, then stop\n- Atorvastatin 80 mg daily\n\n**Instructions:**\n- Return immediately for ANY new symptoms\n- BE FAST warning signs provided\n- No driving until cleared by neurology\n- Follow-up appointment confirmed`,
                colorVar: '--color-primary',
            };
        }
        return {
            value: 'INCOMPLETE',
            label: 'Complete Evaluation Needed',
            description: `**Cannot determine disposition - evaluation incomplete.**\n\n**Still needed:**\n${!workupComplete ? '- Core workup (CT, CTA, ECG, labs)\n' : ''}${!daptLoaded ? '- Initiate DAPT and statin\n' : ''}${!rapidFollowup ? '- Arrange rapid follow-up\n' : ''}${!reliablePatient ? '- Assess patient reliability\n' : ''}\n**Complete evaluation before disposition decision.**\n\nWhen in doubt, err on the side of observation/admission. The consequence of missing a high-risk TIA far outweighs over-admission.`,
            colorVar: '--color-warning',
        };
    },
};
// =====================================================================
// TIA vs MIMIC - DOT SCORE
// =====================================================================
export const TIA_DOT_SCORE_CALCULATOR = {
    id: 'tia-dot-score',
    title: 'DOT Score (Diagnosis of TIA)',
    subtitle: 'TIA vs Mimic Discrimination',
    description: 'Differentiates true TIA from mimics. Derived from 525 patients, AUC 0.89 (superior to Dawson score 0.77). 50-60% of suspected TIAs are mimics.',
    fields: [
        // Demographic/History
        {
            name: 'age',
            label: 'Age (years)',
            type: 'number',
            points: 0,
            description: '+0.02 per year',
        },
        {
            name: 'hypertension',
            label: 'History of hypertension',
            type: 'toggle',
            points: 1,
            description: '+0.32 points',
        },
        {
            name: 'afib',
            label: 'History of AF or new AF',
            type: 'toggle',
            points: 1,
            description: '+0.62 points',
        },
        // POSITIVE predictors (TIA more likely)
        {
            name: 'dysphasia',
            label: 'Dysphasia (speech difficulty)',
            type: 'toggle',
            points: 1,
            description: '+3.13 points (strong predictor)',
        },
        {
            name: 'facial-weakness',
            label: 'Unilateral facial weakness (UMN pattern)',
            type: 'toggle',
            points: 1,
            description: '+1.69 points',
        },
        {
            name: 'unilateral-weakness',
            label: 'Unilateral weakness (arm, leg, or both)',
            type: 'toggle',
            points: 1,
            description: '+3.15 points (strong predictor)',
        },
        {
            name: 'monocular-vision',
            label: 'Monocular visual loss (amaurosis fugax)',
            type: 'toggle',
            points: 1,
            description: '+3.58 points (strongest predictor)',
        },
        {
            name: 'diplopia',
            label: 'Diplopia',
            type: 'toggle',
            points: 1,
            description: '+2.14 points',
        },
        {
            name: 'bilateral-vision',
            label: 'Bilateral visual loss',
            type: 'toggle',
            points: 1,
            description: '+1.83 points',
        },
        {
            name: 'hemianopia',
            label: 'Hemianopia (visual field cut)',
            type: 'toggle',
            points: 1,
            description: '+3.25 points (strong predictor)',
        },
        {
            name: 'sensory-loss',
            label: 'Unilateral sensory loss',
            type: 'toggle',
            points: 1,
            description: '+2.11 points',
        },
        {
            name: 'ataxia',
            label: 'Ataxia (limb or gait)',
            type: 'toggle',
            points: 1,
            description: '+2.06 points',
        },
        // NEGATIVE predictors (mimic more likely)
        {
            name: 'visual-aura',
            label: 'Visual aura (scintillating scotoma, zigzag lines)',
            type: 'toggle',
            points: 1,
            description: '-1.84 points (suggests migraine)',
        },
        {
            name: 'headache',
            label: 'Headache',
            type: 'toggle',
            points: 1,
            description: '-0.66 points (suggests mimic)',
        },
        {
            name: 'amnesia',
            label: 'Amnesia',
            type: 'toggle',
            points: 1,
            description: '-1.70 points (suggests TGA or mimic)',
        },
        {
            name: 'loc',
            label: 'Loss of consciousness or pre-syncope',
            type: 'toggle',
            points: 1,
            description: '-0.78 points (suggests syncope/mimic)',
        },
        {
            name: 'tingling',
            label: 'Tingling/numbness (non-anatomical)',
            type: 'toggle',
            points: 1,
            description: '-0.80 points (suggests mimic)',
        },
    ],
    results: [],
    thresholdNote: 'DOT ≥0.297 (>57%): Probable TIA | DOT -0.547 to 0.297: Possible TIA | DOT <-0.547 (<37%): TIA Unlikely. Sensitivity 89%, Specificity 76%, AUC 0.89.',
    citations: [
        'Dutta D, et al. Diagnosis of TIA (DOT) score - design and validation of a new clinical diagnostic tool for transient ischaemic attack. BMC Neurol. 2016;16:20. PMID 26857238',
    ],
    computeResult: (values) => {
        // Intercept
        let score = -3.365;
        // Age (continuous): +0.02 per year
        const age = values['age'] || 0;
        score += age * 0.02;
        // Positive predictors (TIA more likely)
        if (values['hypertension'])
            score += 0.32;
        if (values['afib'])
            score += 0.62;
        if (values['dysphasia'])
            score += 3.13;
        if (values['facial-weakness'])
            score += 1.69;
        if (values['unilateral-weakness'])
            score += 3.15;
        if (values['monocular-vision'])
            score += 3.58;
        if (values['diplopia'])
            score += 2.14;
        if (values['bilateral-vision'])
            score += 1.83;
        if (values['hemianopia'])
            score += 3.25;
        if (values['sensory-loss'])
            score += 2.11;
        if (values['ataxia'])
            score += 2.06;
        // Negative predictors (mimic more likely)
        if (values['visual-aura'])
            score -= 1.84;
        if (values['headache'])
            score -= 0.66;
        if (values['amnesia'])
            score -= 1.70;
        if (values['loc'])
            score -= 0.78;
        if (values['tingling'])
            score -= 0.80;
        // Convert logit to probability
        const probability = 1 / (1 + Math.exp(-score));
        const probPercent = Math.round(probability * 100);
        const roundedScore = Math.round(score * 100) / 100;
        // Collect present symptoms for display
        const positiveSymptoms = [];
        const negativeSymptoms = [];
        if (values['dysphasia'])
            positiveSymptoms.push('Dysphasia (+3.13)');
        if (values['facial-weakness'])
            positiveSymptoms.push('Facial weakness (+1.69)');
        if (values['unilateral-weakness'])
            positiveSymptoms.push('Unilateral weakness (+3.15)');
        if (values['monocular-vision'])
            positiveSymptoms.push('Monocular vision loss (+3.58)');
        if (values['diplopia'])
            positiveSymptoms.push('Diplopia (+2.14)');
        if (values['bilateral-vision'])
            positiveSymptoms.push('Bilateral vision loss (+1.83)');
        if (values['hemianopia'])
            positiveSymptoms.push('Hemianopia (+3.25)');
        if (values['sensory-loss'])
            positiveSymptoms.push('Sensory loss (+2.11)');
        if (values['ataxia'])
            positiveSymptoms.push('Ataxia (+2.06)');
        if (values['visual-aura'])
            negativeSymptoms.push('Visual aura (-1.84)');
        if (values['headache'])
            negativeSymptoms.push('Headache (-0.66)');
        if (values['amnesia'])
            negativeSymptoms.push('Amnesia (-1.70)');
        if (values['loc'])
            negativeSymptoms.push('LOC/pre-syncope (-0.78)');
        if (values['tingling'])
            negativeSymptoms.push('Tingling/numbness (-0.80)');
        // Classification based on cutpoints
        if (score >= 0.297) {
            return {
                value: `${probPercent}%`,
                label: 'PROBABLE TIA',
                description: `**DOT Score: ${roundedScore}** | Probability: **${probPercent}%**\n\n**PROBABLE TIA** - This presentation is consistent with true transient ischemic attack.\n\n${positiveSymptoms.length > 0 ? `**TIA Features Present:**\n${positiveSymptoms.map(s => '- ' + s).join('\n')}\n\n` : ''}${negativeSymptoms.length > 0 ? `**Mimic Features Present:**\n${negativeSymptoms.map(s => '- ' + s).join('\n')}\n\n` : ''}**Recommended Action:**\n- Proceed with full TIA workup (CT, CTA, ECG, labs)\n- Use ABCD2 or Canadian TIA Score for risk stratification\n- Initiate DAPT + statin if non-cardioembolic\n- Arrange rapid neurology follow-up\n\n**Important:** DOT score helps differentiate TIA from mimics but does NOT assess stroke risk. Use ABCD2/Canadian score for that.`,
                colorVar: '--color-critical',
            };
        }
        if (score >= -0.547) {
            return {
                value: `${probPercent}%`,
                label: 'POSSIBLE TIA',
                description: `**DOT Score: ${roundedScore}** | Probability: **${probPercent}%**\n\n**POSSIBLE TIA** - Presentation has features of both TIA and mimic. Further evaluation warranted.\n\n${positiveSymptoms.length > 0 ? `**TIA Features Present:**\n${positiveSymptoms.map(s => '- ' + s).join('\n')}\n\n` : ''}${negativeSymptoms.length > 0 ? `**Mimic Features Present:**\n${negativeSymptoms.map(s => '- ' + s).join('\n')}\n\n` : ''}**Recommended Action:**\n- Complete TIA workup - cannot rule out based on score alone\n- Consider alternative diagnoses (migraine, seizure, syncope, anxiety, vestibular)\n- If atypical features, consider MRI with DWI\n- Clinical judgment remains paramount\n\n**Common TIA Mimics (50-60% of referrals):**\n- Migraine with aura\n- Seizure (Todd's paralysis)\n- Syncope/pre-syncope\n- Peripheral vestibular disorders\n- Anxiety/functional neurological disorder\n- Metabolic (hypoglycemia, electrolyte)`,
                colorVar: '--color-warning',
            };
        }
        // TIA Unlikely (score < -0.547)
        return {
            value: `${probPercent}%`,
            label: 'TIA UNLIKELY',
            description: `**DOT Score: ${roundedScore}** | Probability: **${probPercent}%**\n\n**TIA UNLIKELY** - This presentation is more consistent with a mimic than true TIA.\n\n${positiveSymptoms.length > 0 ? `**TIA Features Present:**\n${positiveSymptoms.map(s => '- ' + s).join('\n')}\n\n` : ''}${negativeSymptoms.length > 0 ? `**Mimic Features Present:**\n${negativeSymptoms.map(s => '- ' + s).join('\n')}\n\n` : ''}**Common TIA Mimics to Consider:**\n- **Migraine with aura** - visual aura, headache, gradual onset\n- **Seizure** - positive symptoms, post-ictal confusion\n- **Syncope/pre-syncope** - LOC, global symptoms\n- **Peripheral vestibular** - vertigo, nausea, no focal deficits\n- **Transient global amnesia** - isolated amnesia, no other deficits\n- **Anxiety/functional** - non-anatomical, inconsistent exam\n- **Metabolic** - hypoglycemia, electrolyte abnormalities\n\n**However:** Clinical judgment supersedes any score. If high clinical suspicion persists, proceed with workup.\n\n**Negative Likelihood Ratio: 0.15** - Low score significantly decreases post-test probability of TIA.`,
            colorVar: '--color-primary',
        };
    },
};
// =====================================================================
// VERTIGO — CENTRAL WORKUP CHECKLIST
// =====================================================================
export const VERTIGO_CENTRAL_CHECKLIST_CALCULATOR = {
    id: 'vertigo-central-checklist',
    title: 'Proceed to Central Workup?',
    subtitle: 'Central Feature Screening Checklist',
    description: 'Toggle ANY finding present in your patient. A single positive finding means HINTS is unnecessary — proceed directly to posterior circulation stroke workup. HINTS exam findings are listed last — only assess those if all red flags above are negative.',
    fields: [
        // Deadly D's
        { name: 'dysarthria', label: 'Dysarthria', type: 'toggle', points: 1, description: 'Slurred or garbled speech' },
        { name: 'dysphagia', label: 'Dysphagia', type: 'toggle', points: 1, description: 'Difficulty swallowing, choking on saliva' },
        { name: 'diplopia', label: 'Diplopia', type: 'toggle', points: 1, description: 'Double vision' },
        { name: 'dysmetria', label: 'Dysmetria', type: 'toggle', points: 1, description: 'Past-pointing on finger-to-nose, overshooting on heel-to-shin' },
        { name: 'dysphonia', label: 'Dysphonia', type: 'toggle', points: 1, description: 'Hoarseness or voice change' },
        { name: 'nystagmus-central', label: 'Downbeat or direction-changing nystagmus', type: 'toggle', points: 1, description: 'Does NOT suppress with fixation' },
        // Red Flags (non-D's)
        { name: 'headache-neck', label: 'New severe headache or neck pain', type: 'toggle', points: 1, description: 'Vertebral dissection risk — trauma, chiropractic manipulation' },
        { name: 'focal-deficit', label: 'Focal weakness, sensory loss, or facial droop', type: 'toggle', points: 1, description: 'Any lateralizing neurologic sign' },
        { name: 'horner', label: 'Horner syndrome', type: 'toggle', points: 1, description: 'Ptosis + miosis + anhidrosis (ipsilateral)' },
        { name: 'truncal-ataxia', label: 'Cannot sit or stand unassisted', type: 'toggle', points: 1, description: 'Truncal ataxia — cerebellar stroke patients cannot walk' },
        { name: 'ams', label: 'Altered mental status', type: 'toggle', points: 1 },
        { name: 'wallenberg', label: 'Hiccups or loss of pain/temp sensation', type: 'toggle', points: 1, description: 'Wallenberg syndrome (lateral medullary)' },
        { name: 'hearing-loss', label: 'New unilateral hearing loss', type: 'toggle', points: 1, description: 'AICA stroke until proven otherwise (labyrinthine artery)' },
        // Gait test
        { name: 'cannot-walk', label: 'Cannot walk unaided', type: 'toggle', points: 1, description: 'Vestibular neuritis CAN walk — cerebellar stroke often CANNOT' },
        // HINTS central findings (at bottom)
        { name: 'hints-nystagmus', label: 'HINTS: Direction-changing / vertical / pure torsional nystagmus', type: 'toggle', points: 1, description: 'Remove fixation first (Frenzel goggles / ophthalmoscope / paper trick)' },
        { name: 'hints-hit', label: 'HINTS: Normal HIT (no catch-up saccade) in AVS', type: 'toggle', points: 1, description: '"Normal HIT in AVS = NOT nice" — counterintuitive' },
        { name: 'hints-skew', label: 'HINTS: Vertical skew deviation', type: 'toggle', points: 1, description: 'Alternate cover test — 98% specificity for central lesion' },
        { name: 'hints-hearing', label: 'HINTS+: New unilateral sensorineural hearing loss', type: 'toggle', points: 1, description: 'AICA territory — labyrinthine artery involvement' },
    ],
    results: [],
    thresholdNote: 'Posterior circulation strokes have a ~35% ED miss rate. CT head is only 7-16% sensitive. MRI-DWI misses 20-35% in first 24-48 hours — repeat at 48-72h if clinical suspicion high.',
    citations: [
        'Kattah JC, et al. HINTS to diagnose stroke in the acute vestibular syndrome. Stroke. 2009;40(11):3504-3510.',
        'Arch AE, et al. Missed ischemic stroke diagnosis in the emergency department. Stroke. 2016;47(3):668-673.',
        'Tarnutzer AA, et al. Does my dizzy patient have a stroke? CMAJ. 2011;183(9):E571-E592.',
        'Saber Tehrani AS, et al. Small strokes causing severe vertigo. Neurology. 2014;83(2):169-173.',
        'Oppenheim C, et al. False-negative diffusion-weighted MR findings in acute ischemic stroke. AJNR Am J Neuroradiol. 2000;21(8):1434-1440.',
    ],
    computeResult: (values) => {
        const total = Object.values(values).reduce((sum, v) => sum + v, 0);
        if (total === 0) {
            return {
                value: '0',
                label: 'No Central Features',
                description: '**ALL RED FLAGS NEGATIVE**\n\nNo central features identified. If this is an AVS patient with spontaneous nystagmus, proceed with HINTS exam.\n\n**Remember:** HINTS is ONLY valid when:\n• Patient has continuous vertigo (AVS)\n• Spontaneous nystagmus is present\n• No central red flags (confirmed above)\n\nIf HINTS is not appropriate, consider alternate diagnosis (BPPV, vestibular migraine, TIA).',
                colorVar: '--color-primary',
            };
        }
        // Build a list of positive findings
        const labels = {
            'dysarthria': 'Dysarthria',
            'dysphagia': 'Dysphagia',
            'diplopia': 'Diplopia',
            'dysmetria': 'Dysmetria',
            'dysphonia': 'Dysphonia',
            'nystagmus-central': 'Central nystagmus pattern',
            'headache-neck': 'Severe headache/neck pain',
            'focal-deficit': 'Focal neurologic deficit',
            'horner': 'Horner syndrome',
            'truncal-ataxia': 'Truncal ataxia',
            'ams': 'Altered mental status',
            'wallenberg': 'Wallenberg signs',
            'hearing-loss': 'Unilateral hearing loss',
            'cannot-walk': 'Cannot walk unaided',
            'hints-nystagmus': 'HINTS: central nystagmus',
            'hints-hit': 'HINTS: normal HIT in AVS',
            'hints-skew': 'HINTS: vertical skew',
            'hints-hearing': 'HINTS+: unilateral hearing loss',
        };
        const positive = Object.entries(values)
            .filter(([, v]) => v > 0)
            .map(([k]) => labels[k] || k);
        const findings = positive.map(f => `• ${f}`).join('\n');
        return {
            value: String(total),
            label: '\u26A0\uFE0F PROCEED TO CENTRAL WORKUP',
            description: `**${total} CENTRAL FEATURE${total > 1 ? 'S' : ''} PRESENT:**\n${findings}\n\n**IMMEDIATE ACTIONS:**\n• **Activate stroke team** / neurology consult\n• Establish **last known well time**\n• **MRI-DWI + CTA/MRA head and neck** — CT alone is inadequate\n• Continuous cardiac monitoring, IV \u00D7 2, NPO\n• NIHSS (underscores posterior circulation strokes)\n• If within thrombolytic window \u2192 stroke consult\n\n**Do NOT be reassured by young age.** Vertebral dissection causes cerebellar stroke in patients in their 30s-40s. Up to 20% of posterior circulation strokes occur in patients <55.`,
            colorVar: '--color-danger',
        };
    },
};
// -------------------------------------------------------------------
// CAM-ICU — id: 'cam-icu'
// Tree: organic-vs-psych.ts → ovp-elderly
// RASS is a hard gate. Binary branching algorithm, not a score.
// -------------------------------------------------------------------
export const CAM_ICU_CALCULATOR = {
    id: 'cam-icu',
    title: 'CAM-ICU',
    subtitle: 'Confusion Assessment Method for the ICU \u2014 delirium screen',
    description: 'Two-step delirium screen: RASS first, then four features. Delirium = Feature 1 AND Feature 2 AND (Feature 3 OR Feature 4). This is a screen, not a diagnosis, and it does not identify the etiology.',
    fields: [
        {
            name: 'rass',
            label: 'Step 1 \u2014 RASS (Richmond Agitation-Sedation Scale)',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '\u2014 Select RASS \u2014', points: 0 },
                { label: '+4 Combative', points: 1 },
                { label: '+3 Very agitated', points: 2 },
                { label: '+2 Agitated', points: 3 },
                { label: '+1 Restless', points: 4 },
                { label: '0 Alert and calm', points: 5 },
                { label: '-1 Drowsy', points: 6 },
                { label: '-2 Light sedation', points: 7 },
                { label: '-3 Moderate sedation', points: 8 },
                { label: '-4 Deep sedation', points: 9 },
                { label: '-5 Unarousable', points: 10 },
            ],
        },
        {
            name: 'feature1',
            label: 'Feature 1 \u2014 Acute change OR fluctuating course of mental status',
            type: 'toggle',
            points: 1,
            description: 'Acute change from baseline, OR fluctuation over the past 24 h (including fluctuating RASS or GCS)',
        },
        {
            name: 'feature2',
            label: 'Feature 2 \u2014 Inattention',
            type: 'toggle',
            points: 1,
            description: 'Attention Screening Exam: read 10 letters "S-A-V-E-A-H-A-A-R-T"; patient squeezes on each A. POSITIVE if fewer than 8 of 10 correct.',
        },
        {
            name: 'feature3',
            label: 'Feature 3 \u2014 Altered level of consciousness',
            type: 'toggle',
            points: 1,
            description: 'Current RASS anything other than 0',
        },
        {
            name: 'feature4',
            label: 'Feature 4 \u2014 Disorganized thinking',
            type: 'toggle',
            points: 1,
            description: '4 yes/no questions plus a 2-step command. POSITIVE if more than 1 error. Q: Will a stone float on water? Are there fish in the sea? Does 1 pound weigh more than 2? Can you use a hammer to pound a nail? Command: hold up 2 fingers, now do the same with the other hand.',
        },
    ],
    results: [],
    thresholdNote: 'Derived and validated in MECHANICALLY VENTILATED ADULT ICU PATIENTS (Ely 2001, n=96 with n=38 validation). NOT validated in the general emergency department population \u2014 the ED-validated adaptation is the bCAM (Brief CAM, Han et al.), which Geriatric ED Guidelines 2.0 lists alongside 4AT, mCAM, AMT-4 and RASS as acceptable ED screens. RASS must be assessed FIRST: at RASS -4 or -5 the patient is unassessable and the result is INDETERMINATE, not negative. Delirium is missed in roughly 76% of elderly ED patients without systematic screening (Han 2009). Delirium prevalence in older ED patients is 8-17% (pooled ~15%; up to 40% from nursing homes) \u2014 not the frequently quoted 20-30%. CAM-ICU is a screen, not a diagnosis; a negative screen does not exclude delirium and it does not identify the cause.',
    citations: [
        'Ely EW, Inouye SK, Bernard GR, et al. Delirium in mechanically ventilated patients: validity and reliability of the Confusion Assessment Method for the Intensive Care Unit (CAM-ICU). JAMA. 2001;286(21):2703-2710. PMID 11730446 \u2014 derivation and validation',
        'Ely EW, Margolin R, Francis J, et al. Evaluation of delirium in critically ill patients: validation of the CAM-ICU. Crit Care Med. 2001;29(7):1370-1379. PMID 11445689 \u2014 companion validation',
        'Sessler CN, Gosnell MS, Grap MJ, et al. The Richmond Agitation-Sedation Scale: validity and reliability in adult intensive care unit patients. Am J Respir Crit Care Med. 2002;166(10):1338-1344. PMID 12421743 \u2014 RASS',
        'Inouye SK, van Dyck CH, Alessi CA, et al. Clarifying confusion: the Confusion Assessment Method. Ann Intern Med. 1990;113(12):941-948. PMID 2240918 \u2014 parent CAM',
        'Han JH, Wilson A, Vasilevskis EE, et al. Diagnosing delirium in older emergency department patients: validity and reliability of the delirium triage screen and the brief confusion assessment method. Ann Emerg Med. 2013;62(5):457-465. PMID 23916018 \u2014 bCAM, the ED-validated variant',
        'Lee S, Carpenter CR, Han JH, et al. Geriatric Emergency Department Guidelines 2.0. Acad Emerg Med. 2026. PMID 41146403. doi:10.1111/acem.70167',
        'Carpenter CR, et al. Delirium detection in the emergency department: diagnostic accuracy meta-analysis. Acad Emerg Med. 2024;31(5):488-506. doi:10.1111/acem.14935',
    ],
    computeResult: (values) => {
        const rass = values['rass'] || 0;
        const f1 = !!values['feature1'];
        const f2 = !!values['feature2'];
        const f3 = !!values['feature3'];
        const f4 = !!values['feature4'];
        const rassLabels = ['', '+4 Combative', '+3 Very agitated', '+2 Agitated', '+1 Restless', '0 Alert and calm', '-1 Drowsy', '-2 Light sedation', '-3 Moderate sedation', '-4 Deep sedation', '-5 Unarousable'];
        if (rass === 0) {
            return {
                value: '\u2014',
                label: 'Assess RASS first',
                description: '**CAM-ICU**\n\n**RASS IS A HARD GATE.** Score the Richmond Agitation-Sedation Scale before assessing any feature.\n\n\u2022 **RASS -4 or -5** \u2192 the patient is unassessable. The result is **indeterminate, not negative**. Reassess later.\n\u2022 **RASS \u2265 -3** \u2192 proceed to Features 1-4.\n\n**ED NOTE**\n\u2022 CAM-ICU was validated in mechanically ventilated ICU patients. The **ED-validated variant is the bCAM** (Han 2013).',
                colorVar: '--color-text-muted',
            };
        }
        if (rass >= 9) {
            return {
                value: 'UNABLE',
                label: 'UNABLE TO ASSESS \u2014 reassess when RASS \u2265 -3',
                description: '**CAM-ICU: UNABLE TO ASSESS**\n\n**RASS: ' + rassLabels[rass] + '**\n\nThe patient is too deeply sedated or unarousable to complete the attention and thinking assessments.\n\n**THIS IS NOT A NEGATIVE SCREEN.** It is an indeterminate result.\n\n**NEXT STEPS**\n\u2022 Reassess when RASS improves to -3 or better\n\u2022 Review sedating medications and consider whether sedation is contributing\n\u2022 Continue to search for a medical cause of the depressed level of consciousness',
                colorVar: '--color-text-muted',
            };
        }
        const positive = f1 && f2 && (f3 || f4);
        const yn = (b) => (b ? 'present' : 'absent');
        let body = '**CAM-ICU: ' + (positive ? 'POSITIVE' : 'NEGATIVE') + '**\n\n';
        body += '**RASS: ' + rassLabels[rass] + '**\n\n';
        body += '**FEATURES**\n';
        body += '\u2022 Feature 1 (acute change / fluctuating course): ' + yn(f1) + '\n';
        body += '\u2022 Feature 2 (inattention): ' + yn(f2) + '\n';
        body += '\u2022 Feature 3 (altered LOC): ' + yn(f3) + '\n';
        body += '\u2022 Feature 4 (disorganized thinking): ' + yn(f4) + '\n\n';
        body += '**ALGORITHM**\n';
        body += '\u2022 Delirium = **Feature 1 AND Feature 2 AND (Feature 3 OR Feature 4)**\n\n';
        if (positive) {
            body += '**NEXT STEPS**\n';
            body += '\u2022 Search for the medical cause \u2014 **delirium is a symptom, not a diagnosis**\n';
            body += '\u2022 Review medications, infection, metabolic derangement, hypoxia, urinary retention, pain\n';
            body += '\u2022 Non-pharmacologic measures first; avoid new anticholinergics and benzodiazepines except in withdrawal, sympathomimetic toxicity, or catatonia\n\n';
        }
        else {
            body += '**A NEGATIVE SCREEN IS NOT REASSURANCE**\n';
            body += '\u2022 Delirium fluctuates \u2014 a single negative screen does not exclude it. Re-screen if the picture changes.\n';
            body += '\u2022 Hypoactive delirium is the most commonly missed subtype.\n\n';
        }
        if (rass !== 5 && !f3) {
            body += '**CHECK**\n\u2022 RASS is ' + rassLabels[rass] + ', which is not 0 \u2014 Feature 3 (altered level of consciousness) is by definition **present**. Confirm the Feature 3 toggle.\n\n';
        }
        body += '**PERFORMANCE**\n';
        body += '\u2022 Sensitivity **93-100%**, specificity **89-100%** vs. reference-standard psychiatric evaluation\n';
        body += '\u2022 Validated in mechanically ventilated ICU patients \u2014 the **ED-validated variant is the bCAM** (Han 2013)';
        return {
            value: positive ? 'POSITIVE' : 'NEGATIVE',
            label: positive ? 'CAM-ICU POSITIVE \u2014 DELIRIUM PRESENT' : 'CAM-ICU NEGATIVE \u2014 criteria not met',
            description: body,
            colorVar: positive ? '--color-danger' : '--color-primary',
        };
    },
};
