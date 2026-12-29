// -------------------------------------------------------------------
// CVST Calculators
// -------------------------------------------------------------------
export const CVT_GS_CALCULATOR = {
    id: 'cvt-gs',
    title: 'CVT-GS Score',
    subtitle: 'CVT Grading Scale for 30-Day Mortality',
    description: 'The CVT Grading Scale predicts 30-day mortality in patients with cerebral venous thrombosis. Validated with 91.6% accuracy.',
    fields: [
        { name: 'lesion-6cm', label: 'Parenchymal lesion >6 cm', type: 'toggle', points: 3, description: 'Venous infarction or hemorrhage >6 cm' },
        { name: 'bilateral-babinski', label: 'Bilateral Babinski signs', type: 'toggle', points: 3, description: 'Bilateral extensor plantar responses' },
        { name: 'coma', label: 'Coma', type: 'toggle', points: 3, description: 'GCS ≤8, unresponsive' },
        { name: 'male', label: 'Male sex', type: 'toggle', points: 2 },
        { name: 'hemorrhage', label: 'Parenchymal hemorrhage', type: 'toggle', points: 2, description: 'Hemorrhagic transformation present' },
        { name: 'stupor', label: 'Stupor', type: 'toggle', points: 2, description: 'Responds only to vigorous stimulation' },
        { name: 'somnolence', label: 'Somnolence', type: 'toggle', points: 1, description: 'Drowsy but arousable' },
    ],
    results: [
        { min: 0, max: 3, label: 'Mild', risk: 'Low 30-Day Mortality Risk', mortality: '30-day mortality: 1.1%', colorVar: '--color-primary' },
        { min: 3, max: 8, label: 'Moderate', risk: 'Moderate 30-Day Mortality Risk', mortality: '30-day mortality: 19.6%', colorVar: '--color-warning' },
        { min: 8, max: Infinity, label: 'Severe', risk: 'High 30-Day Mortality Risk', mortality: '30-day mortality: 61.4%', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Score ≥3 indicates increased mortality risk. Consider ICU admission and aggressive management.',
    citations: [
        'Aguiar de Sousa D, et al. A practical score for prediction of outcome after cerebral venous thrombosis. Front Neurol. 2018;9:882.',
    ],
};
export const ISCVT_RS_CALCULATOR = {
    id: 'iscvt-rs',
    title: 'ISCVT Risk Score',
    subtitle: 'International Study on CVT Risk Score',
    description: 'The ISCVT Risk Score predicts poor outcome (death or dependence) in cerebral venous thrombosis based on the International Study on Cerebral Vein and Dural Sinus Thrombosis.',
    fields: [
        { name: 'malignancy', label: 'Active malignancy', type: 'toggle', points: 2, description: 'Current cancer diagnosis' },
        { name: 'coma', label: 'Coma at presentation', type: 'toggle', points: 2, description: 'GCS ≤8' },
        { name: 'deep-vein', label: 'Deep cerebral venous system thrombosis', type: 'toggle', points: 2, description: 'Internal cerebral veins, vein of Galen, straight sinus' },
        { name: 'mental-status', label: 'Mental status disturbance', type: 'toggle', points: 1, description: 'Altered consciousness, confusion, encephalopathy' },
        { name: 'male', label: 'Male sex', type: 'toggle', points: 1 },
        { name: 'ich', label: 'Intracranial hemorrhage', type: 'toggle', points: 1, description: 'Hemorrhagic infarction or parenchymal bleed' },
    ],
    results: [
        { min: 0, max: 3, label: 'Low Risk', risk: 'Lower Risk of Poor Outcome', mortality: 'Good prognosis expected', colorVar: '--color-primary' },
        { min: 3, max: 6, label: 'Moderate Risk', risk: 'Moderate Risk of Poor Outcome', mortality: 'Increased risk of death/dependence', colorVar: '--color-warning' },
        { min: 6, max: Infinity, label: 'High Risk', risk: 'High Risk of Poor Outcome', mortality: 'High risk of death or dependence', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Score ≥3 indicates high risk of poor outcome. Consider aggressive treatment and close monitoring.',
    citations: [
        'Ferro JM, et al. Risk score to predict the outcome of patients with cerebral vein and dural sinus thrombosis. Stroke. 2009;40:2129-2134.',
    ],
};
export const CERVICAL_MYELOPATHY_SCREEN_CALCULATOR = {
    id: 'cervical-myelopathy-screen',
    title: 'Cervical Myelopathy Screen',
    subtitle: 'UMN findings count',
    description: 'Structured count of upper motor neuron signs to screen for cervical myelopathy. More signs = higher pretest probability and stronger indication for emergent MRI.',
    fields: [
        { name: 'hoffman', label: 'Hoffman sign', type: 'select', points: 0, selectOptions: [
                { label: 'Negative', points: 0 },
                { label: 'Positive (especially if asymmetric)', points: 1 },
            ] },
        { name: 'lhermitte', label: 'Lhermitte sign (electric shock on neck flexion)', type: 'select', points: 0, selectOptions: [
                { label: 'Negative', points: 0 },
                { label: 'Positive', points: 1 },
            ] },
        { name: 'hyperreflexia', label: 'Hyperreflexia in any limb', type: 'select', points: 0, selectOptions: [
                { label: 'Normal reflexes', points: 0 },
                { label: 'Brisk reflexes', points: 1 },
            ] },
        { name: 'clonus', label: 'Clonus at ankle (>3 beats)', type: 'select', points: 0, selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Present', points: 1 },
            ] },
        { name: 'babinski', label: 'Babinski / plantar extensor', type: 'select', points: 0, selectOptions: [
                { label: 'Flexor (normal)', points: 0 },
                { label: 'Extensor (positive)', points: 1 },
            ] },
        { name: 'gait', label: 'Gait disturbance (broad-based, spastic, falls)', type: 'select', points: 0, selectOptions: [
                { label: 'Normal', points: 0 },
                { label: 'Abnormal', points: 1 },
            ] },
        { name: 'hands', label: 'Hand clumsiness or bilateral intrinsic wasting', type: 'select', points: 0, selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Present', points: 1 },
            ] },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Cook C, Roman M, Stewart ML, et al. Reliability and diagnostic accuracy of clinical special tests for myelopathy. JOSPT. 2009.',
        'Fehlings MG, et al. A clinical practice guideline for the management of patients with degenerative cervical myelopathy. Global Spine J. 2017.',
    ],
    computeResult(values) {
        const score = (values.hoffman || 0) + (values.lhermitte || 0) + (values.hyperreflexia || 0) + (values.clonus || 0) + (values.babinski || 0) + (values.gait || 0) + (values.hands || 0);
        if (score >= 3) {
            return {
                value: `${score}/7`,
                label: 'HIGH — Emergent MRI',
                description: '**HIGH SUSPICION FOR CERVICAL MYELOPATHY**\n\n• 3+ UMN signs = strong likelihood of cord compression\n• **MRI cervical spine emergent** (same visit)\n• Spine surgery consult\n• Document baseline neuro exam in detail\n• Falls precautions\n• Avoid neck manipulation or extreme positioning',
                colorVar: '--color-critical',
            };
        }
        if (score >= 1) {
            return {
                value: `${score}/7`,
                label: 'INTERMEDIATE — Investigate',
                description: '**INTERMEDIATE SUSPICION**\n\n• 1-2 UMN signs — needs further workup\n• MRI cervical spine within 24-48 hours\n• Spine clinic referral\n• Reassess functional impact (gait, hand function)\n• Consider modified JOA score in clinic\n• Document and provide written precautions',
                colorVar: '--color-warning',
            };
        }
        return {
            value: '0/7',
            label: 'LOW — No UMN signs',
            description: '**No UMN signs identified**\n\n• Cervical myelopathy unlikely\n• If symptoms persist, consider radiculopathy or mechanical pain\n• Provide return precautions for new gait change, hand clumsiness, bilateral symptoms',
            colorVar: '--color-success',
        };
    },
};
export const CERVICAL_REDFLAG_TRIAGE_CALCULATOR = {
    id: 'cervical-redflag-triage',
    title: 'Cervical Neck Pain Red Flag Triage',
    subtitle: 'Non-traumatic neck pain screen',
    description: 'Screen for the top "miss this and lose your license" diagnoses in non-traumatic neck pain.',
    fields: [
        { name: 'fever_ivdu', label: 'Fever, IVDU, immunosuppression, or recent spine procedure', type: 'select', points: 0, selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Yes — concern for infection', points: 3 },
            ] },
        { name: 'cancer', label: 'Known cancer + new severe neck pain ± night pain', type: 'select', points: 0, selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes — concern for MSCC', points: 3 },
            ] },
        { name: 'sudden', label: 'Sudden onset, posterior HA, post-manipulation, posterior circ symptoms', type: 'select', points: 0, selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes — concern for VAD', points: 3 },
            ] },
        { name: 'ra', label: 'Rheumatoid arthritis + occipital HA or new neuro signs', type: 'select', points: 0, selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes — concern for atlantoaxial subluxation', points: 3 },
            ] },
        { name: 'umn', label: 'Any UMN signs (Hoffman, Lhermitte, hyperreflexia, gait, clonus)', type: 'select', points: 0, selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes — concern for myelopathy', points: 3 },
            ] },
        { name: 'progressive', label: 'Progressive motor deficit', type: 'select', points: 0, selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 2 },
            ] },
        { name: 'sphincter', label: 'New bowel or bladder dysfunction', type: 'select', points: 0, selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 2 },
            ] },
        { name: 'duration', label: 'Duration of symptoms', type: 'select', points: 0, selectOptions: [
                { label: '<6 weeks', points: 0 },
                { label: '>6 weeks despite conservative care', points: 1 },
            ] },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'ACR Appropriateness Criteria — Cervical Neck Pain. 2022.',
        'Cohen SP, Hooten WM. Advances in the diagnosis and management of neck pain. BMJ. 2017.',
    ],
    computeResult(values) {
        const score = (values.fever_ivdu || 0) + (values.cancer || 0) + (values.sudden || 0) + (values.ra || 0) + (values.umn || 0) + (values.progressive || 0) + (values.sphincter || 0) + (values.duration || 0);
        if (score >= 3) {
            return {
                value: `${score}`,
                label: 'CRITICAL — Emergent workup',
                description: '**CRITICAL RED FLAG**\n\n• At least one major red flag identified\n• **Specific actions by pattern:**\n  - Infection: MRI w/ contrast, ESR/CRP, blood cx × 2, empiric vanc + cef\n  - MSCC: dex 10 mg IV NOW, MRI whole spine, neurosurg + rad onc\n  - VAD: CTA neck, neuro consult, aspirin\n  - RA AAS: flex/ext XR, MRI, no manipulation, awake intub if airway needed\n  - Myelopathy: MRI cervical, spine surg consult\n• Do not discharge without imaging and consult',
                colorVar: '--color-critical',
            };
        }
        if (score >= 1) {
            return {
                value: `${score}`,
                label: 'MODERATE — Investigate',
                description: '**MODERATE CONCERN**\n\n• Soft red flag or refractory symptoms\n• MRI cervical spine (urgent, can arrange from ED)\n• Spine clinic within 1-2 weeks\n• Multimodal pain control\n• Written return precautions\n• Reassess if any new concerning features',
                colorVar: '--color-warning',
            };
        }
        return {
            value: '0',
            label: 'LOW — No red flags',
            description: '**No red flags identified**\n\n• Mechanical/myofascial pattern most likely\n• Conservative management\n• NSAIDs + APAP, gentle activity\n• PCP / PT follow-up 1-2 weeks if not improving\n• Return precautions: new arm weakness, bilateral symptoms, sphincter changes, gait change, fever, severe HA',
            colorVar: '--color-success',
        };
    },
};
// -------------------------------------------------------------------
// C-SSRS Screener (Columbia Suicide Severity Rating Scale)
// -------------------------------------------------------------------
export const CSSRS_SCREEN_CALCULATOR = {
    id: 'cssrs-screen',
    title: 'C-SSRS Screener',
    subtitle: 'Columbia Suicide Severity Rating Scale',
    description: 'Validated 6-question screener for suicidal ideation and behavior. Identifies risk level and guides clinical response. Standard of care per Joint Commission (2016).',
    fields: [
        {
            name: 'q1-wish-dead',
            label: 'Q1. Wish to be dead?',
            type: 'select',
            points: 0,
            description: '"Have you wished you were dead or wished you could go to sleep and not wake up?"',
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 1 },
            ],
        },
        {
            name: 'q2-suicidal-thoughts',
            label: 'Q2. Suicidal thoughts?',
            type: 'select',
            points: 0,
            description: '"Have you actually had any thoughts of killing yourself?"',
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 2 },
            ],
        },
        {
            name: 'q3-method',
            label: 'Q3. Thought about method?',
            type: 'select',
            points: 0,
            description: '"Have you been thinking about how you might do this?"',
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 3 },
            ],
        },
        {
            name: 'q4-intent',
            label: 'Q4. Intent to act?',
            type: 'select',
            points: 0,
            description: '"Have you had these thoughts and had some intention of acting on them?"',
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 4 },
            ],
        },
        {
            name: 'q5-plan',
            label: 'Q5. Plan with intent?',
            type: 'select',
            points: 0,
            description: '"Have you started to work out or worked out the details of how to kill yourself, and do you intend to carry out this plan?"',
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 5 },
            ],
        },
        {
            name: 'q6-behavior',
            label: 'Q6. Recent suicide behavior?',
            type: 'select',
            points: 0,
            description: '"Have you done anything, started to do anything, or prepared to do anything to end your life?" (past 3 months)',
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes — preparatory acts or behavior', points: 6 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Any "Yes" response requires clinical assessment. Q3+ (method/intent/plan) = high risk requiring immediate intervention. Q6 (recent behavior) = highest acuity.',
    citations: [
        'Posner K, et al. The Columbia-Suicide Severity Rating Scale. Am J Psychiatry. 2011;168(12):1266-1277.',
        'The Joint Commission. Detecting and Treating Suicide Ideation in All Settings. Sentinel Event Alert 56. 2016.',
    ],
    computeResult: (values) => {
        const q1 = values['q1-wish-dead'] || 0;
        const q2 = values['q2-suicidal-thoughts'] || 0;
        const q3 = values['q3-method'] || 0;
        const q4 = values['q4-intent'] || 0;
        const q5 = values['q5-plan'] || 0;
        const q6 = values['q6-behavior'] || 0;
        // Get highest level endorsed
        const maxLevel = Math.max(q1, q2, q3, q4, q5, q6);
        // Count total positive responses
        const positives = [];
        if (q1 > 0)
            positives.push('Wish to be dead');
        if (q2 > 0)
            positives.push('Suicidal thoughts');
        if (q3 > 0)
            positives.push('Method considered');
        if (q4 > 0)
            positives.push('Intent to act');
        if (q5 > 0)
            positives.push('Plan with intent');
        if (q6 > 0)
            positives.push('Recent behavior');
        if (maxLevel === 0) {
            return {
                value: 'Negative Screen',
                label: 'No Suicidal Ideation Reported',
                description: 'All screening questions negative.\n\n**Clinical Guidance:**\n• Continue standard care\n• Document negative screen\n• Provide crisis resources (988 Suicide & Crisis Lifeline)\n• Re-screen if clinical concern develops',
                colorVar: '--color-primary',
            };
        }
        if (maxLevel === 1) {
            return {
                value: 'Level 1: Passive Ideation',
                label: 'Wish to Be Dead',
                description: `**Positive:** ${positives.join(', ')}\n\n**Risk Level:** Low-Moderate\n\n**Clinical Guidance:**\n• Full psychiatric assessment\n• Explore context and chronicity\n• Safety planning\n• Outpatient mental health referral\n• Consider discharge with safety plan if no active ideation`,
                colorVar: '--color-warning',
            };
        }
        if (maxLevel === 2) {
            return {
                value: 'Level 2: Active Ideation',
                label: 'Thoughts of Killing Self',
                description: `**Positive:** ${positives.join(', ')}\n\n**Risk Level:** Moderate\n\n**Clinical Guidance:**\n• Full psychiatric assessment required\n• 1:1 observation while in ED\n• CALM lethal means counseling\n• Safety planning intervention\n• Psychiatric consultation recommended\n• Consider voluntary admission`,
                colorVar: '--color-warning',
            };
        }
        if (maxLevel === 3) {
            return {
                value: 'Level 3: Method Identified',
                label: 'Has Thought About Method',
                description: `**Positive:** ${positives.join(', ')}\n\n**Risk Level:** HIGH\n\n**Clinical Guidance:**\n• Immediate psychiatric evaluation\n• Continuous 1:1 observation\n• Remove all potential means from environment\n• CALM lethal means counseling with family\n• Strong consideration for inpatient admission\n• Document risk assessment thoroughly`,
                colorVar: '--color-danger',
            };
        }
        if (maxLevel === 4) {
            return {
                value: 'Level 4: Intent to Act',
                label: 'Intent Without Specific Plan',
                description: `**Positive:** ${positives.join(', ')}\n\n**Risk Level:** HIGH\n\n**Clinical Guidance:**\n• Immediate psychiatric evaluation\n• Continuous 1:1 observation — constant visual monitoring\n• Safe environment protocol (remove all potential means)\n• Inpatient psychiatric admission strongly recommended\n• If refusing voluntary, consider emergency hold criteria\n• Family notification and lethal means restriction`,
                colorVar: '--color-danger',
            };
        }
        if (maxLevel === 5) {
            return {
                value: 'Level 5: Specific Plan + Intent',
                label: 'Plan with Intent to Act',
                description: `**Positive:** ${positives.join(', ')}\n\n**Risk Level:** HIGHEST\n\n**Clinical Guidance:**\n• Immediate psychiatric emergency\n• Constant 1:1 observation within arm's reach\n• Secure environment — remove ALL potential means\n• Inpatient psychiatric admission required\n• Involuntary hold if refusing voluntary admission\n• Document specific plan details\n• Notify family, restrict lethal means access at home`,
                colorVar: '--color-danger',
            };
        }
        // maxLevel === 6 (recent behavior)
        return {
            value: 'Level 6: Recent Behavior',
            label: 'Preparatory Acts or Attempt',
            description: `**Positive:** ${positives.join(', ')}\n\n**Risk Level:** HIGHEST — IMMEDIATE ACTION\n\n**Clinical Guidance:**\n• Treat as psychiatric emergency\n• Medical clearance if recent attempt\n• Constant 1:1 observation within arm's reach\n• Toxicology screen, labs, imaging as indicated\n• Inpatient psychiatric admission required\n• Involuntary hold if necessary\n• Document behavior, timeline, lethality\n• Family involvement and means restriction mandatory`,
            colorVar: '--color-danger',
        };
    },
};
// -------------------------------------------------------------------
// Safety Plan Builder
// -------------------------------------------------------------------
export const SAFETY_PLAN_BUILDER_CALCULATOR = {
    id: 'safety-plan-builder',
    title: 'Safety Plan Builder',
    subtitle: 'Stanley-Brown Safety Planning Intervention',
    description: 'Structured safety planning tool based on the Stanley-Brown Intervention. Six-step collaborative process to create a personalized crisis plan. Reduces suicide attempts by 45% (ED-SAFE trial).',
    fields: [
        {
            name: 'step1-warning',
            label: 'Step 1: Warning Signs',
            type: 'select',
            points: 0,
            description: 'Personal triggers that precede a crisis (thoughts, images, mood, situation, behavior)',
            selectOptions: [
                { label: 'Not yet discussed', points: 0 },
                { label: 'Patient identified warning signs', points: 1 },
            ],
        },
        {
            name: 'step2-coping',
            label: 'Step 2: Internal Coping',
            type: 'select',
            points: 0,
            description: 'Things patient can do alone to distract from crisis (activities, places, sensations)',
            selectOptions: [
                { label: 'Not yet discussed', points: 0 },
                { label: 'Patient identified coping strategies', points: 1 },
            ],
        },
        {
            name: 'step3-social',
            label: 'Step 3: Social Contacts',
            type: 'select',
            points: 0,
            description: 'People and places that provide distraction (does not require discussing crisis)',
            selectOptions: [
                { label: 'Not yet discussed', points: 0 },
                { label: 'Patient listed contacts/places', points: 1 },
            ],
        },
        {
            name: 'step4-support',
            label: 'Step 4: People to Ask for Help',
            type: 'select',
            points: 0,
            description: 'Family/friends patient can tell about crisis and ask for help',
            selectOptions: [
                { label: 'Not yet discussed', points: 0 },
                { label: 'Patient identified support people', points: 1 },
            ],
        },
        {
            name: 'step5-professional',
            label: 'Step 5: Professional Resources',
            type: 'select',
            points: 0,
            description: 'Clinicians, urgent care, crisis lines (988), ED',
            selectOptions: [
                { label: 'Not yet discussed', points: 0 },
                { label: 'Patient has professional contacts', points: 1 },
            ],
        },
        {
            name: 'step6-means',
            label: 'Step 6: Lethal Means Restriction',
            type: 'select',
            points: 0,
            description: 'Plan to make environment safer (firearms, medications, sharp objects)',
            selectOptions: [
                { label: 'Not yet discussed', points: 0 },
                { label: 'Means restriction plan in place', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Complete all 6 steps collaboratively with patient. Give patient a copy. Enter contacts/resources into EHR. Efficacy: 45% reduction in suicide attempts (ED-SAFE). Average completion time: 20-45 min.',
    citations: [
        'Stanley B, Brown GK. Safety Planning Intervention: A Brief Intervention to Mitigate Suicide Risk. Cogn Behav Pract. 2012;19(2):256-264.',
        'Miller IW, et al. Suicide Prevention in an Emergency Department Population (ED-SAFE). JAMA Psychiatry. 2017;74(6):563-570.',
        'Suicide Prevention Resource Center. Safety Planning Guide. SPRC, 2024.',
    ],
    computeResult: (values) => {
        const step1 = values['step1-warning'] || 0;
        const step2 = values['step2-coping'] || 0;
        const step3 = values['step3-social'] || 0;
        const step4 = values['step4-support'] || 0;
        const step5 = values['step5-professional'] || 0;
        const step6 = values['step6-means'] || 0;
        const completed = step1 + step2 + step3 + step4 + step5 + step6;
        const missing = [];
        if (step1 === 0)
            missing.push('1. Warning Signs');
        if (step2 === 0)
            missing.push('2. Internal Coping');
        if (step3 === 0)
            missing.push('3. Social Contacts');
        if (step4 === 0)
            missing.push('4. Support People');
        if (step5 === 0)
            missing.push('5. Professional Resources');
        if (step6 === 0)
            missing.push('6. Lethal Means Restriction');
        if (completed === 0) {
            return {
                value: '0/6 Steps',
                label: 'Safety Plan Not Started',
                description: '**Safety Plan Components:**\n\n1. **Warning Signs** — What thoughts, feelings, or situations signal a crisis?\n\n2. **Internal Coping** — What can you do on your own to feel better? (exercise, music, etc.)\n\n3. **Social Contacts** — People or places that help distract you\n\n4. **Support People** — Who can you tell about your crisis and ask for help?\n\n5. **Professional Resources** — Clinicians, 988 Lifeline, crisis services, ED\n\n6. **Lethal Means** — How will you make your environment safer?\n\n*Complete all 6 steps collaboratively. Give patient a written copy.*',
                colorVar: '--color-text-muted',
            };
        }
        if (completed < 6) {
            return {
                value: `${completed}/6 Steps`,
                label: 'Safety Plan In Progress',
                description: `**Completed ${completed} of 6 steps.**\n\n**Still needed:**\n${missing.map(m => `• ${m}`).join('\n')}\n\n**Key Resources to Include:**\n• 988 Suicide & Crisis Lifeline (call or text)\n• Crisis Text Line: Text HOME to 741741\n• Local crisis center: _______________\n• Patient's therapist/psychiatrist: _______________\n• Trusted family member/friend: _______________\n\n*Complete all steps before discharge. Provide written copy.*`,
                colorVar: '--color-warning',
            };
        }
        // All 6 completed
        return {
            value: '6/6 Steps',
            label: 'Safety Plan Complete',
            description: `**All 6 steps completed.**\n\n**Before Discharge:**\n✓ Give patient a written/printed copy\n✓ Enter contacts into EHR\n✓ Confirm patient understands when to use each step\n✓ Lethal means restriction confirmed with family (if applicable)\n✓ Follow-up appointment scheduled within 7 days\n\n**Crisis Resources Confirmed:**\n• 988 Suicide & Crisis Lifeline\n• Crisis Text Line: Text HOME to 741741\n• Patient's outpatient provider\n• ED return if needed\n\n**Efficacy:** 45% reduction in suicide attempts at 52 weeks (ED-SAFE trial)`,
            colorVar: '--color-primary',
        };
    },
};
export const HEART_SCORE_CALCULATOR = {
    id: 'heart-score',
    title: 'HEART Score',
    subtitle: 'Major Adverse Cardiac Event (MACE) risk in ED chest pain',
    description: 'Validated risk score for chest pain in the ED. Predicts 6-week risk of major adverse cardiac events (MACE: all-cause death, MI, or coronary revascularization). H-E-A-R-T: History, ECG, Age, Risk factors, Troponin. Each item scores 0, 1, or 2. Use only after STEMI and other immediate life-threats are excluded.',
    fields: [
        { name: 'history', label: 'History', type: 'select', points: 0, description: 'Clinical suspicion of the story being ACS.', selectOptions: [
                { label: 'Slightly suspicious', points: 0 },
                { label: 'Moderately suspicious', points: 1 },
                { label: 'Highly suspicious', points: 2 },
            ] },
        { name: 'ecg', label: 'ECG', type: 'select', points: 0, description: 'LBBB / paced / repolarization changes = 1; significant ST deviation not from those = 2.', selectOptions: [
                { label: 'Normal', points: 0 },
                { label: 'Non-specific repolarization / LBBB / pacing', points: 1 },
                { label: 'Significant ST deviation', points: 2 },
            ] },
        { name: 'age', label: 'Age', type: 'select', points: 0, selectOptions: [
                { label: '< 45 years', points: 0 },
                { label: '45 - 64 years', points: 1 },
                { label: '\u2265 65 years', points: 2 },
            ] },
        { name: 'risk-factors', label: 'Risk factors', type: 'select', points: 0, description: 'HTN, hypercholesterolemia, DM, obesity (BMI >30), smoking (current or ceased \u22643 mo), family history of premature CAD, or known atherosclerotic disease.', selectOptions: [
                { label: 'No known risk factors', points: 0 },
                { label: '1 - 2 risk factors', points: 1 },
                { label: '\u2265 3 risk factors, or history of atherosclerotic disease', points: 2 },
            ] },
        { name: 'troponin', label: 'Initial troponin', type: 'select', points: 0, description: 'Relative to the institutional upper limit of normal (ULN).', selectOptions: [
                { label: '\u2264 normal limit', points: 0 },
                { label: '1 - 3\u00D7 normal limit', points: 1 },
                { label: '> 3\u00D7 normal limit', points: 2 },
            ] },
    ],
    results: [
        { min: -Infinity, max: 4, label: 'Low Risk (0-3)', risk: '6-week MACE ~0.9-1.7%', mortality: 'Score 0-3. Low risk. Reasonable for early discharge with a negative serial troponin pathway and follow-up. Does NOT override a positive troponin or dynamic ECG.', colorVar: '--color-decision-active' },
        { min: 4, max: 7, label: 'Moderate Risk (4-6)', risk: '6-week MACE ~12-16.6%', mortality: 'Score 4-6. Admit / observation, serial troponin, non-invasive testing or cardiology as indicated.', colorVar: '--color-warning' },
        { min: 7, max: Infinity, label: 'High Risk (7-10)', risk: '6-week MACE ~50-65%', mortality: 'Score 7-10. High risk. Early invasive strategy / cardiology, aggressive ACS therapy.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Three-tier: 0-3 Low (early discharge candidate with negative serial troponin), 4-6 Moderate (admit/observe), 7-10 High (invasive/cardiology). The HEART Pathway pairs a HEART score \u22643 with two negative troponins (0 and 3 h) to safely discharge. A single elevated troponin or ischemic ECG is an ACS pathway regardless of score.',
    citations: [
        'Six AJ, Backus BE, Kelder JC. Chest pain in the emergency room: value of the HEART score. Neth Heart J. 2008;16(6):191-196. doi:10.1007/BF03086144',
        'Backus BE, Six AJ, Kelder JC, et al. A prospective validation of the HEART score for chest pain patients at the emergency department. Int J Cardiol. 2013;168(3):2153-2158. doi:10.1016/j.ijcard.2013.01.255',
        'Mahler SA, Riley RF, Hiestand BC, et al. The HEART Pathway randomized trial: identifying emergency department patients with acute chest pain for early discharge. Circ Cardiovasc Qual Outcomes. 2015;8(2):195-203. doi:10.1161/CIRCOUTCOMES.114.001384',
    ],
};
export const ALVARADO_SCORE_CALCULATOR = {
    id: 'alvarado-score',
    title: 'Alvarado Score',
    subtitle: 'Appendicitis Prediction (MANTRELS)',
    description: '8-item scoring system for acute appendicitis. Mnemonic: MANTRELS (Migration, Anorexia, Nausea, Tenderness, Rebound, Elevated temp, Leukocytosis, Shift). Maximum 10 points.',
    fields: [
        { name: 'migration', label: 'Migration of pain to RLQ', type: 'toggle', points: 1 },
        { name: 'anorexia', label: 'Anorexia', type: 'toggle', points: 1 },
        { name: 'nausea', label: 'Nausea / Vomiting', type: 'toggle', points: 1 },
        { name: 'rlq-tender', label: 'Tenderness in RLQ', type: 'toggle', points: 2 },
        { name: 'rebound', label: 'Rebound pain', type: 'toggle', points: 1 },
        { name: 'temp', label: 'Elevated temperature (≥ 37.3°C / 99.1°F)', type: 'toggle', points: 1 },
        { name: 'wbc', label: 'Leukocytosis (WBC > 10,000)', type: 'toggle', points: 2 },
        { name: 'shift', label: 'Left shift (> 75% neutrophils)', type: 'toggle', points: 1 },
    ],
    results: [
        { min: -Infinity, max: 5, label: 'Unlikely', risk: 'Appendicitis unlikely', mortality: 'Discharge with return precautions.', colorVar: '--color-decision-active' },
        { min: 5, max: 7, label: 'Possible', risk: 'Compatible with appendicitis', mortality: 'Observation, serial exams, consider imaging.', colorVar: '--color-warning' },
        { min: 7, max: 9, label: 'Probable', risk: 'Probable appendicitis', mortality: 'Surgical consult. CT if equivocal.', colorVar: '--color-danger' },
        { min: 9, max: Infinity, label: 'Very Probable', risk: 'Very probable appendicitis', mortality: 'Surgical consult. CT may not be necessary.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Score ≥ 5: 99% sensitive overall. Score ≥ 7: high specificity. RLQ Tenderness and Leukocytosis are weighted 2 points each.',
    citations: [
        'Alvarado A. A practical score for the early diagnosis of acute appendicitis. Ann Emerg Med. 1986;15:557-564. PMID: 3963537.',
    ],
};
// -------------------------------------------------------------------
// Eating Disorders Calculators
// -------------------------------------------------------------------
export const MARSIPAN_RISK_CALCULATOR = {
    id: 'marsipan-risk',
    title: 'MARSIPAN Risk Assessment',
    subtitle: 'Eating Disorder Medical Risk',
    description: 'Medical assessment for severe eating disorders. Based on UK Royal College guidelines (MARSIPAN 2022).',
    fields: [
        { name: 'bmi', label: 'BMI', type: 'select', points: 0, selectOptions: [
                { label: '> 15', points: 0 },
                { label: '13-15', points: 2 },
                { label: '< 13', points: 4 },
            ] },
        { name: 'weight-loss', label: 'Recent weight loss', type: 'select', points: 0, selectOptions: [
                { label: '< 0.5 kg/week', points: 0 },
                { label: '0.5-1 kg/week', points: 1 },
                { label: '> 1 kg/week', points: 3 },
            ] },
        { name: 'hr', label: 'Heart rate', type: 'select', points: 0, selectOptions: [
                { label: '> 50 bpm', points: 0 },
                { label: '40-50 bpm', points: 2 },
                { label: '< 40 bpm', points: 4 },
            ] },
        { name: 'bp', label: 'Systolic BP', type: 'select', points: 0, selectOptions: [
                { label: '> 90 mmHg', points: 0 },
                { label: '80-90 mmHg', points: 2 },
                { label: '< 80 mmHg', points: 4 },
            ] },
        { name: 'temp', label: 'Temperature', type: 'select', points: 0, selectOptions: [
                { label: '> 36°C', points: 0 },
                { label: '35-36°C', points: 1 },
                { label: '< 35°C', points: 3 },
            ] },
        { name: 'squat', label: 'Sit-up Squat-Stand (SUSS) test', type: 'select', points: 0, selectOptions: [
                { label: 'Can stand without using arms', points: 0 },
                { label: 'Needs arms to stand', points: 2 },
                { label: 'Cannot stand', points: 4 },
            ] },
        { name: 'electrolytes', label: 'Electrolyte abnormalities', type: 'toggle', points: 3, description: 'K+ < 3.0, Na+ < 130, Phos < 0.5' },
        { name: 'ecg', label: 'ECG abnormality', type: 'toggle', points: 3, description: 'QTc > 450ms, arrhythmia' },
    ],
    results: [
        { min: -Infinity, max: 4, label: 'Low Risk', risk: 'Outpatient management', mortality: 'Close follow-up with eating disorder team', colorVar: '--color-decision-active' },
        { min: 4, max: 8, label: 'Moderate Risk', risk: 'Consider admission', mortality: 'Medical monitoring, daily labs', colorVar: '--color-warning' },
        { min: 8, max: Infinity, label: 'High Risk', risk: 'Medical admission', mortality: 'Inpatient refeeding protocol, cardiac monitoring', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Any single high-risk criterion (BMI < 13, HR < 40, SBP < 80, K+ < 2.5) mandates admission regardless of total score.',
    citations: ['MARSIPAN: Management of Really Sick Patients with Anorexia Nervosa. Royal College of Psychiatrists. 2022.'],
};
export const BMI_SEVERITY_CALCULATOR = {
    id: 'bmi-severity',
    title: 'BMI Severity Classification',
    subtitle: 'DSM-5 Anorexia Nervosa Severity',
    description: 'Calculate BMI and classify anorexia nervosa severity per DSM-5-TR criteria.',
    fields: [
        { name: 'weight-kg', label: 'Weight (kg)', type: 'number', points: 0, valueIsPoints: true, unit: 'kg' },
        { name: 'height-cm', label: 'Height (cm)', type: 'number', points: 0, valueIsPoints: true, unit: 'cm' },
    ],
    results: [],
    thresholdNote: 'BMI < 15 is extreme severity. Pediatric patients: use BMI percentile for age.',
    citations: ['DSM-5-TR. American Psychiatric Association. 2022.'],
    computeResult: (values) => {
        const weight = values['weight-kg'] || 0;
        const height = (values['height-cm'] || 0) / 100;
        if (height === 0)
            return { value: '—', label: 'Enter height', description: '', colorVar: '--color-warning' };
        const bmi = weight / (height * height);
        let severity = '', description = '', color = '--color-primary';
        if (bmi >= 18.5) {
            severity = 'Normal/Overweight';
            description = 'BMI ≥ 18.5. Does not meet AN weight criterion. Consider atypical AN if significant weight loss from higher baseline.';
            color = '--color-decision-active';
        }
        else if (bmi >= 17) {
            severity = 'Mild';
            description = 'BMI 17-18.5. Mild severity AN.\n\n**Outpatient appropriate if:**\n• Medically stable\n• Engaged in treatment\n• Supportive home environment';
            color = '--color-warning';
        }
        else if (bmi >= 16) {
            severity = 'Moderate';
            description = 'BMI 16-16.99. Moderate severity AN.\n\n**Consider:**\n• Intensive outpatient\n• Partial hospitalization\n• Medical monitoring';
            color = '--color-warning';
        }
        else if (bmi >= 15) {
            severity = 'Severe';
            description = 'BMI 15-15.99. Severe AN.\n\n**Likely requires:**\n• Inpatient treatment\n• Medical stabilization\n• Refeeding protocol';
            color = '--color-danger';
        }
        else {
            severity = 'Extreme';
            description = 'BMI < 15. Extreme severity AN.\n\n**Medical emergency:**\n• Admit to medical unit\n• Cardiac monitoring\n• Careful refeeding (risk of refeeding syndrome highest)\n• Daily electrolytes';
            color = '--color-danger';
        }
        return { value: bmi.toFixed(1), label: severity, description: `**BMI:** ${bmi.toFixed(1)} kg/m²\n\n**DSM-5 Severity:** ${severity}\n\n${description}`, colorVar: color };
    },
};
export const REFEEDING_RISK_CALCULATOR = {
    id: 'refeeding-risk',
    title: 'Refeeding Syndrome Risk',
    subtitle: 'NICE Criteria for High Risk',
    description: 'Identify patients at high risk for refeeding syndrome who require prophylactic thiamine and careful electrolyte monitoring.',
    fields: [
        { name: 'bmi-16', label: 'BMI < 16 kg/m²', type: 'toggle', points: 2 },
        { name: 'weight-loss-15', label: 'Unintentional weight loss > 15% in 3-6 months', type: 'toggle', points: 2 },
        { name: 'little-intake', label: 'Little or no nutritional intake > 10 days', type: 'toggle', points: 2 },
        { name: 'low-k-phos-mg', label: 'Low K+, PO₄, or Mg²⁺ before feeding', type: 'toggle', points: 2 },
        { name: 'bmi-18', label: 'BMI < 18.5 kg/m²', type: 'toggle', points: 1 },
        { name: 'weight-loss-10', label: 'Unintentional weight loss > 10% in 3-6 months', type: 'toggle', points: 1 },
        { name: 'little-intake-5', label: 'Little or no nutritional intake > 5 days', type: 'toggle', points: 1 },
        { name: 'etoh-drugs', label: 'Alcohol misuse or drugs (insulin, chemotherapy, antacids, diuretics)', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: '1 major criterion OR 2+ minor criteria = HIGH RISK. Start refeeding at 10 kcal/kg/day.',
    citations: ['NICE Clinical Guideline CG32. Nutrition support for adults. 2017 update.'],
    computeResult: (values) => {
        const majorCriteria = (values['bmi-16'] || 0) + (values['weight-loss-15'] || 0) + (values['little-intake'] || 0) + (values['low-k-phos-mg'] || 0);
        const minorCriteria = (values['bmi-18'] || 0) + (values['weight-loss-10'] || 0) + (values['little-intake-5'] || 0) + (values['etoh-drugs'] || 0);
        const highRisk = majorCriteria >= 2 || minorCriteria >= 2;
        if (highRisk) {
            return {
                value: 'HIGH RISK',
                label: 'Refeeding Syndrome Risk',
                description: `**Risk Level:** HIGH\n\n**Protocol:**\n1. **Thiamine** 200-300 mg IV/PO daily × 3 days BEFORE feeding\n2. **Start low:** 10 kcal/kg/day (5 kcal/kg if extreme risk)\n3. **Advance slowly:** Increase by 5 kcal/kg/day\n4. **Electrolytes:** Check K+, PO₄, Mg²⁺ q12h × 72h\n5. **Replete prophylactically:**\n   • Phosphate 0.5 mmol/kg/day\n   • Potassium 2-4 mEq/kg/day\n   • Magnesium 0.3 mmol/kg/day\n6. **Monitor:** Weight daily, fluid balance, ECG if QTc prolonged`,
                colorVar: '--color-danger',
            };
        }
        else {
            return {
                value: 'Lower Risk',
                label: 'Standard Refeeding',
                description: '**Risk Level:** Lower (but not zero)\n\n**Protocol:**\n1. Start at 15-20 kcal/kg/day\n2. Advance as tolerated\n3. Check electrolytes daily × 3 days\n4. Thiamine supplementation recommended\n5. Monitor for symptoms: edema, confusion, weakness, arrhythmia',
                colorVar: '--color-warning',
            };
        }
    },
};
// =====================================================================
// HYPOTHERMIA CALCULATORS
// =====================================================================
export const HYPO_TEMP_CONVERTER_CALCULATOR = {
    id: 'hypo-temp-convert',
    title: 'Temperature Converter',
    subtitle: 'Celsius ↔ Fahrenheit',
    description: 'Quick conversion between Celsius and Fahrenheit for hypothermia assessment.',
    fields: [
        {
            name: 'celsius',
            label: 'Temperature in Celsius',
            type: 'number',
            points: 0,
            unit: '°C',
        },
        {
            name: 'fahrenheit',
            label: 'Temperature in Fahrenheit',
            type: 'number',
            points: 0,
            unit: '°F',
        },
    ],
    results: [],
    thresholdNote: 'Enter either Celsius OR Fahrenheit. Last entered value is used for conversion.',
    citations: [],
    computeResult: (values) => {
        const celsius = values['celsius'] || 0;
        const fahrenheit = values['fahrenheit'] || 0;
        // Determine which was entered (use the non-zero one, prefer celsius if both)
        let resultC;
        let resultF;
        let source;
        if (celsius > 0) {
            resultC = celsius;
            resultF = Math.round((celsius * 9 / 5 + 32) * 10) / 10;
            source = 'Celsius';
        }
        else if (fahrenheit > 0) {
            resultF = fahrenheit;
            resultC = Math.round((fahrenheit - 32) * 5 / 9 * 10) / 10;
            source = 'Fahrenheit';
        }
        else {
            return {
                value: '—',
                label: 'Enter Temperature',
                description: 'Enter a temperature in either Celsius or Fahrenheit to convert.',
                colorVar: '--color-muted',
            };
        }
        // Determine severity
        let severity = '';
        let colorVar = '--color-primary';
        if (resultC >= 35) {
            severity = 'Normal (≥35°C)';
            colorVar = '--color-primary';
        }
        else if (resultC >= 32) {
            severity = 'MILD HYPOTHERMIA (32-35°C)';
            colorVar = '--color-warning';
        }
        else if (resultC >= 28) {
            severity = 'MODERATE HYPOTHERMIA (28-32°C)';
            colorVar = '--color-urgent';
        }
        else if (resultC >= 24) {
            severity = 'SEVERE HYPOTHERMIA (24-28°C)';
            colorVar = '--color-critical';
        }
        else {
            severity = 'PROFOUND HYPOTHERMIA (<24°C)';
            colorVar = '--color-critical';
        }
        return {
            value: `${resultC}°C`,
            label: `${resultF}°F`,
            description: `**Conversion (from ${source}):**\n\n**${resultC}°C = ${resultF}°F**\n\n**Classification:** ${severity}\n\n---\n\n**Quick Reference:**\n| Severity | °C | °F |\n|----------|-----|-----|\n| Normal | ≥35 | ≥95 |\n| Mild | 32-35 | 90-95 |\n| Moderate | 28-32 | 82-90 |\n| Severe | 24-28 | 75-82 |\n| Profound | <24 | <75 |`,
            colorVar,
        };
    },
};
export const HYPO_KEY_TEMPS_CALCULATOR = {
    id: 'hypo-key-temps',
    title: 'Key Temperature Thresholds',
    subtitle: 'Critical Decision Points',
    description: 'Quick reference for key temperature thresholds in hypothermia management.',
    fields: [
        {
            name: 'temp',
            label: 'Core Temperature',
            type: 'number', valueIsPoints: true,
            points: 0,
            unit: '°C',
        },
    ],
    results: [],
    thresholdNote: 'Core temp (esophageal or rectal preferred). Do not use oral/temporal.',
    citations: [
        'Paal P, et al. Accidental hypothermia-an update. Scand J Trauma Resusc Emerg Med. 2016;24(1):111.',
    ],
    computeResult: (values) => {
        const temp = values['temp'] || 0;
        if (temp <= 0) {
            return {
                value: '—',
                label: 'Enter Core Temperature',
                description: `**KEY TEMPERATURE THRESHOLDS:**\n\n| Threshold | °C | °F | Significance |\n|-----------|-----|-----|---------------|\n| **ACLS meds** | 30°C | 86°F | Withhold drugs below this |\n| **Shivering stops** | 30-32°C | 86-90°F | If shivering, temp >30°C |\n| **Defib limit** | 30°C | 86°F | Max 3 shocks below this |\n| **Warm & dead** | 32°C | 90°F | Minimum before death pronouncement |\n| **VF risk highest** | 28°C | 82°F | Handle extremely gently |\n| **J waves appear** | 32°C | 90°F | Osborn waves on ECG |\n| **Lowest survivor** | 13.7°C | 56.7°F | Anna Bågenholm, 1999 |`,
                colorVar: '--color-muted',
            };
        }
        const fahrenheit = Math.round((temp * 9 / 5 + 32) * 10) / 10;
        let status = [];
        let colorVar = '--color-primary';
        // Check each threshold
        if (temp < 30) {
            status.push('🚫 WITHHOLD ACLS drugs (epinephrine, amiodarone)');
            status.push('🚫 Limit to 3 defibrillation attempts max');
            status.push('⚠️ Vasopressors ineffective');
            colorVar = '--color-critical';
        }
        else if (temp < 35) {
            status.push('⚠️ Double drug intervals (epi q6-10 min)');
            status.push('✓ Standard defibrillation OK');
        }
        if (temp < 32) {
            status.push('❄️ J waves (Osborn waves) likely on ECG');
            status.push('⚠️ Cannot pronounce death yet (need ≥32°C)');
        }
        else {
            status.push('✓ At "warm and dead" threshold - can consider termination if unresponsive');
        }
        if (temp < 28) {
            status.push('💀 EXTREME VF RISK - handle as "cardiac time bomb"');
            status.push('🏥 ECMO strongly indicated for cardiac arrest');
        }
        if (temp >= 30 && temp < 32) {
            status.push('❓ Shivering may or may not be present');
        }
        else if (temp >= 32) {
            status.push('🥶 Shivering should be present if patient able');
        }
        else {
            status.push('❌ Shivering absent (too cold)');
        }
        return {
            value: `${temp}°C`,
            label: `${fahrenheit}°F - Key Thresholds`,
            description: `**Core Temperature: ${temp}°C (${fahrenheit}°F)**\n\n**Current Status:**\n${status.map(s => '- ' + s).join('\n')}\n\n---\n\n**Quick Reference:**\n| Threshold | °C | °F | Significance |\n|-----------|-----|-----|---------------|\n| **ACLS meds** | 30°C | 86°F | Withhold below |\n| **Defib limit** | 30°C | 86°F | Max 3 shocks |\n| **Warm & dead** | 32°C | 90°F | Min for death |\n| **Shivering** | 30-32°C | 86-90°F | Stops below |`,
            colorVar,
        };
    },
};
export const HYPO_SWISS_STAGE_CALCULATOR = {
    id: 'hypo-swiss-stage',
    title: 'Swiss Staging System',
    subtitle: 'Clinical Signs-Based Classification',
    description: 'When core temperature unavailable, use clinical signs to estimate hypothermia severity.',
    fields: [
        {
            name: 'consciousness',
            label: 'Level of Consciousness',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Alert and oriented', points: 0 },
                { label: 'Altered consciousness (confused, drowsy)', points: 1 },
                { label: 'Unconscious but responsive to pain', points: 2 },
                { label: 'Unresponsive, no vital signs', points: 3 },
            ],
        },
        {
            name: 'shivering',
            label: 'Shivering',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Shivering present', points: 0 },
                { label: 'Shivering absent', points: 1 },
            ],
        },
        {
            name: 'vitals',
            label: 'Vital Signs',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Vital signs present (pulse, breathing)', points: 0 },
                { label: 'No vital signs detectable', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Swiss Staging correlates clinical signs with estimated core temperature when measurement not available.',
    citations: [
        'Durrer B, et al. The medical on-site treatment of hypothermia: ICAR-MEDCOM recommendation. High Alt Med Biol. 2003;4(1):99-103.',
    ],
    computeResult: (values) => {
        const consciousness = values['consciousness'] || 0;
        const shivering = values['shivering'] || 0;
        const vitals = values['vitals'] || 0;
        // HT-IV: No vital signs
        if (vitals === 1) {
            return {
                value: 'HT-IV',
                label: 'PROFOUND - No Vital Signs',
                description: `**SWISS STAGE HT-IV**\n\n**Estimated temp:** <24°C (<75°F)\n\n**Clinical features:**\n- Unresponsive\n- No detectable pulse or breathing\n- Apparent death\n\n**Management:**\n- Check for HARD contraindications before CPR\n- Start CPR if no contraindications\n- ECMO is treatment of choice\n- Check K+ (>12 = futile)\n- Calculate HOPE score\n\n**Remember:** "No one is dead until WARM and dead"`,
                colorVar: '--color-critical',
            };
        }
        // HT-III: Unconscious
        if (consciousness === 2) {
            return {
                value: 'HT-III',
                label: 'SEVERE - Unconscious',
                description: `**SWISS STAGE HT-III**\n\n**Estimated temp:** 24-28°C (75-82°F)\n\n**Clinical features:**\n- Unconscious\n- Vital signs present\n- No shivering\n- HIGH arrhythmia risk\n\n**Management:**\n- Handle as "cardiac time bomb"\n- Minimize all movement\n- Horizontal positioning only\n- Active internal rewarming needed\n- Prepare for ECMO\n- Consider early intubation (ketamine preferred)`,
                colorVar: '--color-critical',
            };
        }
        // HT-II: Altered consciousness, no shivering
        if (consciousness === 1 || shivering === 1) {
            return {
                value: 'HT-II',
                label: 'MODERATE - Altered LOC',
                description: `**SWISS STAGE HT-II**\n\n**Estimated temp:** 28-32°C (82-90°F)\n\n**Clinical features:**\n- Altered consciousness (confused, drowsy)\n- Shivering has stopped\n- Bradycardia, hypotension possible\n- Arrhythmia risk\n\n**Management:**\n- Gentle handling (VF risk)\n- Active external rewarming (Bair Hugger)\n- Warm IV fluids (40-43°C)\n- Heated humidified O2\n- Cardiac monitoring\n- Avoid rewarming extremities (afterdrop)`,
                colorVar: '--color-urgent',
            };
        }
        // HT-I: Alert, shivering
        return {
            value: 'HT-I',
            label: 'MILD - Alert, Shivering',
            description: `**SWISS STAGE HT-I**\n\n**Estimated temp:** 32-35°C (90-95°F)\n\n**Clinical features:**\n- Alert and oriented\n- Shivering present and effective\n- Tachycardia common\n- Low cardiac arrest risk\n\n**Management:**\n- Remove wet clothing\n- Warm dry environment\n- Passive rewarming (blankets)\n- Warm oral fluids if protecting airway\n- Active external warming if slow progress\n- May consider discharge if rewarmed and stable`,
            colorVar: '--color-warning',
        };
    },
};
export const HYPO_RESUS_CRITERIA_CALCULATOR = {
    id: 'hypo-resus-criteria',
    title: 'Resuscitation Criteria',
    subtitle: 'When NOT to Resuscitate',
    description: 'Decision support for withholding resuscitation in hypothermic cardiac arrest.',
    fields: [
        {
            name: 'frozen-chest',
            label: 'Chest wall frozen solid (incompressible)',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'lethal-injury',
            label: 'Obvious lethal injury (decapitation, truncal transection)',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'decomposition',
            label: 'Signs of decomposition',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'avalanche',
            label: 'Avalanche burial >35 min + airway packed with snow + asystole',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'potassium',
            label: 'Potassium Level',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'K+ <10 mEq/L or unknown', points: 0 },
                { label: 'K+ 10-12 mEq/L', points: 1 },
                { label: 'K+ >12 mEq/L (confirmed, non-hemolyzed)', points: 2 },
            ],
        },
        {
            name: 'arrest-first',
            label: 'Cardiac arrest occurred BEFORE hypothermia (witnessed)',
            type: 'toggle',
            points: 1,
        },
    ],
    results: [],
    thresholdNote: 'These are HARD contraindications. Fixed pupils, rigor, and prolonged down time are NOT contraindications in hypothermia.',
    citations: [
        'Paal P, et al. Accidental hypothermia-an update. Scand J Trauma Resusc Emerg Med. 2016;24(1):111.',
        'ERC Guidelines 2021: Cardiac arrest in special circumstances.',
    ],
    computeResult: (values) => {
        const frozenChest = values['frozen-chest'] || 0;
        const lethalInjury = values['lethal-injury'] || 0;
        const decomposition = values['decomposition'] || 0;
        const avalanche = values['avalanche'] || 0;
        const potassium = values['potassium'] || 0;
        const arrestFirst = values['arrest-first'] || 0;
        const contraindications = [];
        if (frozenChest)
            contraindications.push('Frozen chest wall (incompressible)');
        if (lethalInjury)
            contraindications.push('Lethal traumatic injury');
        if (decomposition)
            contraindications.push('Signs of decomposition');
        if (avalanche)
            contraindications.push('Avalanche burial >35 min with snow-packed airway + asystole');
        if (potassium === 2)
            contraindications.push('K+ >12 mEq/L (no survivors documented)');
        if (arrestFirst)
            contraindications.push('Arrest occurred before hypothermia (not protective)');
        if (contraindications.length > 0) {
            return {
                value: 'FUTILE',
                label: 'Resuscitation NOT Indicated',
                description: `**HARD CONTRAINDICATION(S) PRESENT**\n\n**Identified:**\n${contraindications.map(c => '- ❌ ' + c).join('\n')}\n\n**Recommendation:** Resuscitation is not indicated.\n\n**Documentation:** Record specific contraindication(s) and clinical reasoning.\n\n---\n\n**Note:** If K+ is 10-12 mEq/L (borderline), calculate HOPE score before deciding. Confirm specimen is not hemolyzed.`,
                colorVar: '--color-critical',
            };
        }
        if (potassium === 1) {
            return {
                value: 'BORDERLINE',
                label: 'K+ Borderline - Calculate HOPE Score',
                description: `**NO HARD CONTRAINDICATIONS - But K+ is Borderline**\n\nK+ 10-12 mEq/L is associated with very poor prognosis.\n\n**Next step:** Calculate HOPE score.\n\n**If HOPE ≥10%:** Proceed with resuscitation and ECMO if available.\n**If HOPE <10%:** Consider termination (NPV 97%).\n\n**While calculating:**\n- Continue CPR\n- Confirm K+ is from non-hemolyzed sample\n- Begin rewarming efforts\n\n**Remember:** These are NOT contraindications:\n- ✓ Fixed/dilated pupils\n- ✓ Muscular rigidity\n- ✓ Prolonged down time\n- ✓ Very low temperature`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'PROCEED',
            label: 'NO Contraindications - Resuscitate',
            description: `**NO HARD CONTRAINDICATIONS IDENTIFIED**\n\n✓ Chest compressible\n✓ No lethal injury\n✓ No decomposition\n✓ K+ <10 mEq/L or unknown\n✓ Hypothermia preceded arrest (protective)\n\n**PROCEED WITH AGGRESSIVE RESUSCITATION**\n\n**Actions:**\n1. Start CPR (mechanical preferred)\n2. Obtain core temperature\n3. Check rhythm - attempt defib if VF/VT\n4. Calculate HOPE score if ECMO available\n5. Begin rewarming\n6. Arrange ECMO transport if criteria met\n\n**Remember:** Remarkable survivals documented:\n- Lowest survivor: 13.7°C\n- Longest CPR with intact neuro: 6h 52min`,
            colorVar: '--color-primary',
        };
    },
};
export const HYPO_HOPE_SCORE_CALCULATOR = {
    id: 'hypo-hope-score',
    title: 'HOPE Score',
    subtitle: 'Hypothermia Outcome Prediction',
    description: 'Predicts survival with neurologically favorable outcome after ECLS rewarming for hypothermic cardiac arrest.',
    fields: [
        {
            name: 'sex',
            label: 'Sex',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Female', points: 0 },
                { label: 'Male', points: 1 },
            ],
        },
        {
            name: 'age',
            label: 'Age (years)',
            type: 'number',
            points: 0,
        },
        {
            name: 'mechanism',
            label: 'Mechanism of Hypothermia',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Non-asphyxia (exposure, immersion without submersion)', points: 0 },
                { label: 'Asphyxia (drowning, avalanche burial with airway obstruction)', points: 1 },
            ],
        },
        {
            name: 'temp',
            label: 'Core Temperature at Admission (°C)',
            type: 'number', valueIsPoints: true,
            points: 0,
        },
        {
            name: 'potassium',
            label: 'Serum Potassium (mEq/L)',
            type: 'number', valueIsPoints: true,
            points: 0,
        },
        {
            name: 'cpr-duration',
            label: 'CPR Duration (minutes)',
            type: 'number', valueIsPoints: true,
            points: 0,
        },
    ],
    results: [],
    thresholdNote: 'HOPE score ≥10% suggests ECLS rewarming is indicated. <10% has NPV 97% for poor outcome.',
    citations: [
        'HOPE calculator · Core temperature at admission https://www.hypothermiascore.org/',
        'ERC 2025 · Accidental hypothermia https://www.erc.edu/media/wwufbysp/gl2025-06-spec-circ-e.pdf',
        'Pasquier M, et al. Hypothermia outcome prediction after extracorporeal life support for hypothermic cardiac arrest (HOPE). Resuscitation. 2018;126:58-64.',
    ],
    computeResult: (values) => {
        const sex = values['sex'] || 0; // 0 = female, 1 = male
        const age = values['age'] || 0;
        const mechanism = values['mechanism'] || 0; // 0 = non-asphyxia, 1 = asphyxia
        const temp = values['temp'];
        const potassium = values['potassium'] || 0;
        const cprDuration = values['cpr-duration'] || 0;
        if (Number.isFinite(temp) && (temp <= 0 || temp >= 35)) {
            return {
                value: '—',
                label: 'Verify core temperature',
                description: 'Check the admission core temperature and units. HOPE requires a hypothermic patient in cardiac arrest. Do not enter ambient temperature.',
                colorVar: '--color-warning',
            };
        }
        if (age <= 0 || !Number.isFinite(temp) || potassium <= 0 || cprDuration <= 0) {
            return {
                value: '—',
                label: 'Enter All Values',
                description: '**HOPE Score Calculator**\n\nEnter all required values:\n- Age\n- Core temperature (°C or °F)\n- Serum potassium (mEq/L)\n- CPR duration (minutes)\n\n**Interpretation:**\n- HOPE ≥10%: ECLS rewarming indicated\n- HOPE <10%: ECLS unlikely to benefit (NPV 97%)\n\n**Online calculator:** hypothermiascore.org',
                colorVar: '--color-muted',
            };
        }
        // HOPE formula:
        // logit = 2.44 - 1.55(male) - 1.95(asphyxia) - 0.0191(age)
        //         - 2.07×log2(K+) - 0.573×log2(CPR min)
        //         + 0.937(temp) - 0.0247(temp)²
        const logit = 2.44
            - 1.55 * sex
            - 1.95 * mechanism
            - 0.0191 * age
            - 2.07 * Math.log2(potassium)
            - 0.573 * Math.log2(cprDuration)
            + 0.937 * temp
            - 0.0247 * (temp * temp);
        // Convert to probability
        const probability = Math.exp(logit) / (1 + Math.exp(logit));
        const survivalPercent = Math.round(probability * 100);
        // Determine recommendation
        let recommendation;
        let colorVar;
        if (survivalPercent >= 10) {
            recommendation = '**ECLS REWARMING INDICATED**\n\nSurvival probability justifies aggressive intervention.\n\n**Actions:**\n- Transport to ECMO center\n- Continue CPR during transport\n- Begin rewarming measures\n- ECMO cannulation under ongoing CPR';
            colorVar = '--color-primary';
        }
        else {
            recommendation = '**ECLS UNLIKELY TO BENEFIT**\n\nSurvival probability <10% (NPV 97% for poor outcome).\n\n**Consider:**\n- Discuss with ECMO team\n- Family communication about prognosis\n- May still attempt if specific circumstances warrant\n\n**Note:** This is a prediction tool, not an absolute rule.';
            colorVar = '--color-warning';
        }
        const fahrenheit = Number((temp * 9 / 5 + 32).toFixed(4));
        return {
            value: `${survivalPercent}%`,
            label: survivalPercent >= 10 ? 'ECLS Indicated' : 'ECLS Unlikely to Benefit',
            description: `**HOPE Score: ${survivalPercent}% Survival Probability**\n\n**Input Summary:**\n- Sex: ${sex === 0 ? 'Female' : 'Male'}\n- Age: ${age} years\n- Mechanism: ${mechanism === 0 ? 'Non-asphyxia' : 'Asphyxia'}\n- Core temp: ${Number(temp.toFixed(4))}°C (${fahrenheit}°F)\n- Potassium: ${potassium} mEq/L\n- CPR duration: ${cprDuration} minutes\n\n---\n\n${recommendation}\n\n---\n\n**Prognostic Factors (worst → best):**\n- Asphyxia mechanism = worst\n- K+ >10 = very poor\n- Male sex\n- Longer CPR\n- Older age`,
            colorVar,
        };
    },
};
export const HYPO_REWARMING_CALCULATOR = {
    id: 'hypo-rewarming',
    title: 'Rewarming Modalities',
    subtitle: 'Method Selection Guide',
    description: 'Guides selection of appropriate rewarming method based on severity and resources.',
    fields: [
        {
            name: 'severity',
            label: 'Hypothermia Severity',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Mild (32-35°C) - Alert, shivering', points: 0 },
                { label: 'Moderate (28-32°C) - Altered LOC, no shivering', points: 1 },
                { label: 'Severe (<28°C) - Unconscious, VS present', points: 2 },
                { label: 'Cardiac arrest', points: 3 },
            ],
        },
        {
            name: 'hemodynamics',
            label: 'Hemodynamic Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Stable', points: 0 },
                { label: 'Unstable (hypotension, arrhythmia)', points: 1 },
            ],
        },
        {
            name: 'ecmo',
            label: 'ECMO Available',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Yes - ECMO available', points: 0 },
                { label: 'No - ECMO not available', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Rewarming rates vary by method. ECMO is gold standard for arrest/severe hypothermia.',
    citations: [
        'Brown DJ, et al. Accidental Hypothermia. N Engl J Med. 2012;367:1930-1938.',
        'EMCrit IBCC Hypothermia Chapter. 2024.',
    ],
    computeResult: (values) => {
        const severity = values['severity'] || 0;
        const hemodynamics = values['hemodynamics'] || 0;
        const ecmo = values['ecmo'] || 0;
        // Cardiac arrest
        if (severity === 3) {
            if (ecmo === 0) {
                return {
                    value: 'VA-ECMO',
                    label: 'ECMO Rewarming (Gold Standard)',
                    description: `**CARDIAC ARREST - VA-ECMO REWARMING**\n\n**Rate:** 6-10°C/hour (fastest)\n\n**Procedure:**\n1. Continue CPR during cannulation\n2. VA-ECMO initiation\n3. Gradual rewarming to 32-34°C, then 36-37°C\n4. Wean as cardiac function recovers\n\n**Monitoring:**\n- Core temp q15 min\n- K+ frequently (rewarming hyperkalemia)\n- Coagulation parameters\n- Cardiac function recovery\n\n**Additional measures while ECMO running:**\n- Warm IV fluids\n- Heated blankets to trunk`,
                    colorVar: '--color-critical',
                };
            }
            else {
                return {
                    value: 'THORACIC',
                    label: 'Thoracic Lavage (No ECMO)',
                    description: `**CARDIAC ARREST - NO ECMO AVAILABLE**\n\n**Thoracic Lavage** (most effective non-ECMO)\n**Rate:** 3-6°C/hour\n\n**Procedure:**\n1. Bilateral chest tubes:\n   - Anterior (2nd-3rd ICS MCL) = INSTILL\n   - Posterolateral (5th ICS MAL) = DRAIN\n2. Warm crystalloid to 42°C\n3. Instill 300-500 mL via anterior tube\n4. Clamp 15 minutes, then drain\n5. Repeat continuously\n\n**Combine with:**\n- Peritoneal lavage (3-4°C/hr)\n- Warm IV fluids (40-43°C)\n- Heated humidified O2\n- Forced air warming to trunk\n\n**Continue CPR throughout**`,
                    colorVar: '--color-critical',
                };
            }
        }
        // Severe or unstable moderate
        if (severity === 2 || (severity === 1 && hemodynamics === 1)) {
            if (ecmo === 0) {
                return {
                    value: 'ECMO',
                    label: 'Consider ECMO Transfer',
                    description: `**SEVERE/UNSTABLE - ECMO PREFERRED**\n\n**Why ECMO:**\n- Fastest rewarming (6-10°C/hr)\n- Provides circulatory support\n- Backup if arrest occurs\n\n**While arranging:**\n\n**Active Internal Rewarming:**\n- Warm IV fluids 40-43°C (0.5-1°C/hr)\n- Heated humidified O2 via HFNC/vent (1-2°C/hr)\n\n**Active External:**\n- Forced air warming to TRUNK only\n- Avoid extremity warming (afterdrop)\n\n**If deteriorating, consider:**\n- Thoracic lavage (3-6°C/hr)\n- Peritoneal lavage (3-4°C/hr)\n\n**Handle GENTLY - VF risk!**`,
                    colorVar: '--color-critical',
                };
            }
            else {
                return {
                    value: 'INVASIVE',
                    label: 'Invasive Rewarming Required',
                    description: `**SEVERE/UNSTABLE - INVASIVE REWARMING (No ECMO)**\n\n**Technique Selection:**\n\n| Method | Rate | Notes |\n|--------|------|-------|\n| Thoracic lavage | 3-6°C/hr | Most effective |\n| Peritoneal lavage | 3-4°C/hr | Alternative |\n| Bladder lavage | 1-2°C/hr | Easy, low yield |\n\n**Combine with:**\n- Warm IV fluids 40-43°C\n- Heated humidified O2\n- Forced air warming to trunk\n\n**Thoracic Lavage Procedure:**\n1. Bilateral chest tubes\n2. Warm crystalloid to 42°C\n3. Instill anteriorly, drain posteriorly\n4. Cycle q15 min or continuous\n\n**Monitor:** Core temp, rhythm, K+`,
                    colorVar: '--color-urgent',
                };
            }
        }
        // Moderate stable
        if (severity === 1) {
            return {
                value: 'ACTIVE EXT',
                label: 'Active External Rewarming',
                description: `**MODERATE STABLE - ACTIVE EXTERNAL REWARMING**\n\n**Rate:** 1-3°C/hour\n\n**Methods:**\n\n**Forced Air Warming (Bair Hugger)** - Preferred\n- Apply to trunk ONLY\n- Avoid extremities (afterdrop risk)\n\n**Plus:**\n- Warm IV fluids 40-43°C (+0.5-1°C/hr)\n- Heated humidified O2 (+1-2°C/hr)\n\n**Monitoring:**\n- Cardiac monitor (arrhythmia risk)\n- Core temp q15-30 min\n- Mental status\n- K+ (watch for hyperkalemia during rewarming)\n\n**Escalate if:**\n- Temp not improving\n- Hemodynamic deterioration\n- Arrhythmias develop\n\n**Handle gently - VF still possible**`,
                colorVar: '--color-urgent',
            };
        }
        // Mild
        return {
            value: 'PASSIVE',
            label: 'Passive ± Active External',
            description: `**MILD HYPOTHERMIA - PASSIVE REWARMING**\n\n**Rate:** 0.5-2°C/hour\n\n**Passive measures:**\n- Remove wet clothing\n- Warm, dry environment\n- Warm blankets\n- Warm oral fluids (if alert)\n\n**Add Active External if:**\n- Not improving after 1-2 hours\n- Shivering ineffective\n- Elderly or comorbid\n\n**Monitoring:**\n- Core temp q30-60 min\n- Cardiac monitor\n- Mental status\n\n**Disposition:**\n- May discharge if:\n  - Temp normalized (>36°C)\n  - Mental status normal\n  - Underlying cause addressed\n  - Safe environment`,
            colorVar: '--color-warning',
        };
    },
};
export const HYPO_ECMO_TRANSPORT_CALCULATOR = {
    id: 'hypo-ecmo-transport',
    title: 'ECMO Transport Checklist',
    subtitle: 'Hypothermic Arrest Transport',
    description: 'Step-by-step checklist for transporting hypothermic cardiac arrest patient to ECMO center.',
    fields: [
        { name: 'hope-calc', label: 'HOPE score calculated (≥10%)', type: 'toggle', points: 1 },
        { name: 'k-checked', label: 'K+ confirmed <12 mEq/L (non-hemolyzed)', type: 'toggle', points: 1 },
        { name: 'ecmo-notified', label: 'ECMO team notified with ETA', type: 'toggle', points: 1 },
        { name: 'mech-cpr', label: 'Mechanical CPR applied (LUCAS/AutoPulse)', type: 'toggle', points: 1 },
        { name: 'temp-probe', label: 'Core temp probe in place', type: 'toggle', points: 1 },
        { name: 'warm-iv', label: 'Warm IV fluids running (40-43°C)', type: 'toggle', points: 1 },
        { name: 'trunk-warming', label: 'Heated blankets to trunk (NOT extremities)', type: 'toggle', points: 1 },
        { name: 'horizontal', label: 'Patient secured horizontally', type: 'toggle', points: 1 },
        { name: 'team-brief', label: 'Team briefed: continuous CPR, gentle handling', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'Transport to ECMO center even if not closest hospital. NNT = 2 for mortality reduction.',
    citations: [
        'ELSO Guidelines 2025. ECMO for Accidental Hypothermia.',
        'Pasquier M, et al. HOPE Score. Resuscitation. 2018.',
    ],
    computeResult: (values) => {
        const checklist = [
            { key: 'hope-calc', label: 'HOPE score calculated', critical: true },
            { key: 'k-checked', label: 'K+ confirmed <12', critical: true },
            { key: 'ecmo-notified', label: 'ECMO team notified', critical: true },
            { key: 'mech-cpr', label: 'Mechanical CPR applied', critical: false },
            { key: 'temp-probe', label: 'Core temp monitored', critical: false },
            { key: 'warm-iv', label: 'Warm IV running', critical: false },
            { key: 'trunk-warming', label: 'Trunk warming (not extremities)', critical: false },
            { key: 'horizontal', label: 'Patient horizontal', critical: false },
            { key: 'team-brief', label: 'Team briefed', critical: false },
        ];
        const completed = [];
        const incomplete = [];
        const criticalIncomplete = [];
        for (const item of checklist) {
            if (values[item.key]) {
                completed.push(item.label);
            }
            else {
                incomplete.push(item.label);
                if (item.critical)
                    criticalIncomplete.push(item.label);
            }
        }
        const total = checklist.length;
        const done = completed.length;
        if (criticalIncomplete.length > 0) {
            return {
                value: `${done}/${total}`,
                label: 'CRITICAL ITEMS MISSING',
                description: `**⚠️ CRITICAL ITEMS INCOMPLETE**\n\n**Missing critical items:**\n${criticalIncomplete.map(i => '- ❌ ' + i).join('\n')}\n\n**Complete before transport!**\n\n---\n\n**Completed (${done}/${total}):**\n${completed.length > 0 ? completed.map(i => '- ✓ ' + i).join('\n') : '- None'}\n\n**Remaining:**\n${incomplete.map(i => '- ☐ ' + i).join('\n')}`,
                colorVar: '--color-critical',
            };
        }
        if (incomplete.length > 0) {
            return {
                value: `${done}/${total}`,
                label: 'Nearly Ready',
                description: `**Checklist ${done}/${total} Complete**\n\n**Completed:**\n${completed.map(i => '- ✓ ' + i).join('\n')}\n\n**Still needed:**\n${incomplete.map(i => '- ☐ ' + i).join('\n')}\n\n---\n\n**During Transport:**\n- Continuous CPR (do not stop for loading/unloading)\n- Gentle handling (VF risk)\n- Check rhythm q5 min\n- Monitor for ROSC\n\n**At arrival:**\n- Handoff to ECMO team\n- Provide HOPE score, K+, down time`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: `${done}/${total}`,
            label: 'READY FOR TRANSPORT',
            description: `**✓ ALL ITEMS COMPLETE - READY FOR TRANSPORT**\n\n**Completed:**\n${completed.map(i => '- ✓ ' + i).join('\n')}\n\n---\n\n**DURING TRANSPORT:**\n\n☐ Continuous CPR - do NOT stop for loading/unloading\n☐ Gentle handling - rough movement triggers VF\n☐ Horizontal positioning only\n☐ Check rhythm q5 min during CPR pauses\n☐ Monitor for ROSC (check pulse q5 min)\n☐ Continue trunk warming en route\n\n**IF ROSC DURING TRANSPORT:**\n- Continue rewarming\n- Standard post-arrest care\n- Still transport to ECMO center\n\n**ARRIVAL HANDOFF:**\n- HOPE score + survival probability\n- K+ value and trend\n- Total down time / CPR duration\n- CPR quality assessment`,
            colorVar: '--color-primary',
        };
    },
};
// =====================================================================
// PTSD SCREENING CALCULATORS
// =====================================================================
export const PC_PTSD_5_CALCULATOR = {
    id: 'pc-ptsd-5',
    title: 'PC-PTSD-5',
    subtitle: 'Primary Care PTSD Screen for DSM-5',
    description: 'JCAHO/VA-endorsed 5-item primary care PTSD screen. Validated in primary care and ED. Cutoff ≥3 = optimally sensitive (94.8%); cutoff ≥4 = optimally balanced. Stem question first — if no Criterion A trauma, do not score symptom items.',
    fields: [
        {
            name: 'stem',
            label: 'Stem: Has the patient ever experienced a Criterion A trauma?',
            type: 'select',
            points: 0,
            description: 'Direct/witness/learn-of/repeated exposure to actual or threatened death, serious injury, or sexual violence.',
            selectOptions: [
                { label: 'Yes — proceed to symptom items', points: 1 },
                { label: 'No — do not score symptom items', points: 0 },
            ],
        },
        {
            name: 'q1-nightmares',
            label: 'Q1. Nightmares or unwanted thoughts about the trauma?',
            type: 'select',
            points: 0,
            description: '"Had nightmares about the event(s) or thought about the event(s) when you did not want to?"',
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 1 },
            ],
        },
        {
            name: 'q2-avoidance',
            label: 'Q2. Avoid thinking or being reminded of the trauma?',
            type: 'select',
            points: 0,
            description: '"Tried hard not to think about the event(s) or went out of your way to avoid situations that reminded you?"',
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 1 },
            ],
        },
        {
            name: 'q3-hyperarousal',
            label: 'Q3. Constantly on guard, watchful, or easily startled?',
            type: 'select',
            points: 0,
            description: '"Been constantly on guard, watchful, or easily startled?"',
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 1 },
            ],
        },
        {
            name: 'q4-numbness',
            label: 'Q4. Felt numb or detached from people / activities / surroundings?',
            type: 'select',
            points: 0,
            description: '"Felt numb or detached from people, activities, or your surroundings?"',
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 1 },
            ],
        },
        {
            name: 'q5-guilt',
            label: 'Q5. Felt guilty or unable to stop blaming yourself / others?',
            type: 'select',
            points: 0,
            description: '"Felt guilty or unable to stop blaming yourself or others for the event(s) or any problems the event(s) may have caused?"',
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Cutoff ≥3 (sensitive): proceed to PCL-5 for full DSM-5-TR characterization. Cutoff ≥4 (balanced) for confirmatory use. Avoid scoring during acute crisis (transient elevations cause false positives).',
    citations: [
        'Prins A, Bovin MJ, Smolenski DJ, et al. The Primary Care PTSD Screen for DSM-5 (PC-PTSD-5). J Gen Intern Med. 2016;31(10):1206-1211.',
        'VA/DoD Clinical Practice Guideline for the Management of PTSD/ASD. Version 4.0. 2023.',
        'The Joint Commission. Trauma Screening Standards. 2024.',
    ],
    computeResult: (values) => {
        const stem = values['stem'] || 0;
        if (stem === 0) {
            return {
                value: 'Stem Negative',
                label: 'No Criterion A trauma reported',
                description: '**Do not score the symptom items.**\n\nIf clinical concern remains, ask again at follow-up — patients sometimes disclose only after rapport is established.\n\n**Document:** trauma history negative on this visit.',
                colorVar: '--color-text-muted',
            };
        }
        const score = (values['q1-nightmares'] || 0)
            + (values['q2-avoidance'] || 0)
            + (values['q3-hyperarousal'] || 0)
            + (values['q4-numbness'] || 0)
            + (values['q5-guilt'] || 0);
        if (score >= 4) {
            return {
                value: `${score} / 5`,
                label: 'Positive (cutoff ≥4 — balanced)',
                description: `**PC-PTSD-5: ${score}/5**\n\nPositive at the BALANCED cutoff (≥4).\n\n**Next steps:**\n• Proceed to **PCL-5** for full DSM-5-TR characterization\n• **C-SSRS** suicide screen (mandatory)\n• Consider warm handoff to trauma-focused therapy (CPT/PE/EMDR)\n• AVOID benzodiazepines\n• Document index trauma + screen result`,
                colorVar: '--color-danger',
            };
        }
        if (score >= 3) {
            return {
                value: `${score} / 5`,
                label: 'Positive (cutoff ≥3 — sensitive)',
                description: `**PC-PTSD-5: ${score}/5**\n\nPositive at the SENSITIVE cutoff (≥3, 94.8% sensitivity).\n\n**Next steps:**\n• Proceed to **PCL-5** for full DSM-5-TR characterization\n• **C-SSRS** suicide screen (mandatory)\n• Consider warm handoff to trauma-focused therapy\n• AVOID benzodiazepines`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: `${score} / 5`,
            label: 'Negative screen',
            description: `**PC-PTSD-5: ${score}/5**\n\nBelow cutoff — PTSD unlikely on this screen.\n\n**Document:** negative screen.\n\n**Re-screen if:**\n• New traumatic event\n• Symptoms emerge later (delayed expression possible)\n• Patient endorses concern at follow-up`,
            colorVar: '--color-primary',
        };
    },
};
export const PCL_5_CALCULATOR = {
    id: 'pcl-5',
    title: 'PCL-5',
    subtitle: 'PTSD Checklist for DSM-5 (20 items)',
    description: '20-item self-report aligned with DSM-5-TR. Total score 0-80. Cutoff 31-33 = probable PTSD. NOT a diagnostic instrument — gold standard remains CAPS-5. Useful for screening severity and tracking treatment response (~10-point reduction = clinically meaningful).',
    fields: [
        { name: 'q1', label: 'B1. Repeated, disturbing memories of the event?', type: 'select', points: 0, selectOptions: [{ label: '0 Not at all', points: 0 }, { label: '1 A little bit', points: 1 }, { label: '2 Moderately', points: 2 }, { label: '3 Quite a bit', points: 3 }, { label: '4 Extremely', points: 4 }] },
        { name: 'q2', label: 'B2. Repeated, disturbing dreams of the event?', type: 'select', points: 0, selectOptions: [{ label: '0 Not at all', points: 0 }, { label: '1 A little bit', points: 1 }, { label: '2 Moderately', points: 2 }, { label: '3 Quite a bit', points: 3 }, { label: '4 Extremely', points: 4 }] },
        { name: 'q3', label: 'B3. Suddenly feeling/acting as if event were happening again (flashback)?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q4', label: 'B4. Feeling very upset when reminded of the event?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q5', label: 'B5. Strong physical reactions when reminded (heart pounding, sweating)?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q6', label: 'C1. Avoiding memories, thoughts, feelings about the event?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q7', label: 'C2. Avoiding external reminders (people, places, conversations)?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q8', label: 'D1. Trouble remembering important parts of the event?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q9', label: 'D2. Strong negative beliefs about self / others / world?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q10', label: 'D3. Blaming self or others for the event or its consequences?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q11', label: 'D4. Strong negative feelings (fear, horror, anger, guilt, shame)?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q12', label: 'D5. Loss of interest in activities you used to enjoy?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q13', label: 'D6. Feeling distant or cut off from other people?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q14', label: 'D7. Trouble experiencing positive feelings?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q15', label: 'E1. Irritable behavior, angry outbursts, aggression?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q16', label: 'E2. Reckless or self-destructive behavior?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q17', label: 'E3. Being super-alert, watchful, on guard?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q18', label: 'E4. Feeling jumpy or easily startled?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q19', label: 'E5. Difficulty concentrating?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
        { name: 'q20', label: 'E6. Trouble falling or staying asleep?', type: 'select', points: 0, selectOptions: [{ label: '0', points: 0 }, { label: '1', points: 1 }, { label: '2', points: 2 }, { label: '3', points: 3 }, { label: '4', points: 4 }] },
    ],
    results: [],
    thresholdNote: 'Probable PTSD: total ≥31-33 (Bovin 2016 / NCPTSD). DSM-5-TR cluster rule: ≥1 B (1-5), ≥1 C (6-7), ≥2 D (8-14), ≥2 E (15-20) with items rated ≥2 ("Moderately"). PCL-5 is screening only — confirm with CAPS-5 structured interview.',
    citations: [
        'Weathers FW, Litz BT, Keane TM, et al. The PTSD Checklist for DSM-5 (PCL-5). National Center for PTSD; 2013.',
        'Bovin MJ, Marx BP, Weathers FW, et al. Psychometric Properties of the PCL-5 in Veterans. Psychol Assess. 2016;28(11):1379-1391.',
        'Marx BP, et al. Reliable and clinically significant change in the PCL-5 among veterans. Psychol Assess. 2022.',
    ],
    computeResult: (values) => {
        const items = Array.from({ length: 20 }, (_, i) => Number(values[`q${i + 1}`]) || 0);
        const total = items.reduce((a, b) => a + b, 0);
        // DSM-5-TR cluster rule: items rated >=2 count as endorsed
        const endorsed = items.map(v => v >= 2);
        const B = endorsed.slice(0, 5).filter(Boolean).length; // q1-5
        const C = endorsed.slice(5, 7).filter(Boolean).length; // q6-7
        const D = endorsed.slice(7, 14).filter(Boolean).length; // q8-14
        const E = endorsed.slice(14, 20).filter(Boolean).length; // q15-20
        const meetsCluster = B >= 1 && C >= 1 && D >= 2 && E >= 2;
        const clusterDescription = `**Cluster endorsement (items rated ≥2):**\n• B (intrusion, items 1-5): ${B} ≥1 ${B >= 1 ? '✓' : '✗'}\n• C (avoidance, items 6-7): ${C} ≥1 ${C >= 1 ? '✓' : '✗'}\n• D (cognitions/mood, items 8-14): ${D} ≥2 ${D >= 2 ? '✓' : '✗'}\n• E (arousal, items 15-20): ${E} ≥2 ${E >= 2 ? '✓' : '✗'}\n\n**DSM-5-TR cluster rule met:** ${meetsCluster ? 'YES' : 'NO'}`;
        if (total >= 33 || meetsCluster) {
            return {
                value: `${total} / 80`,
                label: 'Probable PTSD',
                description: `**PCL-5 total: ${total}/80** ${total >= 33 ? '(≥33 cutoff met)' : '(below 33 but cluster rule met)'}\n\n${clusterDescription}\n\n**Next steps:**\n• **C-SSRS** suicide screen (mandatory)\n• Warm-handoff referral to trauma-focused therapy: CPT, PE, or EMDR (VA/DoD 2023 first-line)\n• Consider sertraline/paroxetine/venlafaxine XR if outpatient FU established\n• AVOID benzodiazepines\n• Document DSM-5-TR criteria mapping`,
                colorVar: '--color-danger',
            };
        }
        if (total >= 23) {
            return {
                value: `${total} / 80`,
                label: 'Subthreshold PTSD',
                description: `**PCL-5 total: ${total}/80** (subthreshold)\n\n${clusterDescription}\n\n**Next steps:**\n• **C-SSRS** suicide screen (mandatory)\n• Symptom-targeted treatment if functional impairment\n• Outpatient follow-up + repeat PCL-5 in 4-6 weeks\n• Consider trauma-focused therapy referral`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: `${total} / 80`,
            label: 'Below threshold',
            description: `**PCL-5 total: ${total}/80** (below threshold)\n\n${clusterDescription}\n\n**Next steps:**\n• Document\n• Patient education (PTSD Coach app, 988)\n• Optional follow-up — repeat if symptoms emerge\n• Re-screen in 1 month if recent trauma`,
            colorVar: '--color-primary',
        };
    },
};
export const ABI_IL_CALCULATOR = {
    id: 'abi-il',
    title: 'Ankle-Brachial Index (ABI)',
    subtitle: 'Higher ankle pressure / higher brachial pressure',
    description: 'Enter the higher ankle systolic (DP or PT) for the limb and the higher of the two brachial systolics. ABI = ankle / brachial. If >1.40 the vessel is noncompressible (calcified) and the ABI is unreliable — get a toe-brachial index.',
    fields: [
        { name: 'ankle', label: 'Higher ankle systolic (DP or PT)', type: 'number', points: 0, unit: 'mmHg' },
        { name: 'brachial', label: 'Higher brachial systolic', type: 'number', points: 0, unit: 'mmHg' },
    ],
    results: [],
    thresholdNote: '>1.40 noncompressible (use TBI; TBI <0.70 = impaired). 1.00-1.40 normal. 0.91-0.99 borderline. 0.41-0.90 mild-moderate PAD. <=0.90 diagnostic for PAD. 0.00-0.40 severe / critical ischemia. In true Rutherford IIb/III acute ischemia do NOT delay the vascular consult to chase an ABI.',
    citations: ['Aboyans V, et al. Measurement and Interpretation of the ABI. AHA Scientific Statement. Circulation. 2012;126:2890-2909.', '2024 ACC/AHA Lower Extremity PAD Guideline. Circulation. 2024.'],
    computeResult: (values) => {
        const ankle = values['ankle'] || 0;
        const brachial = values['brachial'] || 0;
        if (!ankle || !brachial) {
            return { value: '--', label: 'ABI', description: 'Enter both ankle and brachial systolic pressures.', colorVar: '--color-decision-active' };
        }
        const abi = ankle / brachial;
        let interp = '';
        let color = '--color-primary';
        if (abi > 1.40) {
            interp = 'Noncompressible / calcified vessel (diabetes, ESRD, elderly). ABI is UNRELIABLE here — get a toe-brachial index (TBI). TBI <0.70 = impaired perfusion.';
            color = '--color-warning';
        }
        else if (abi >= 1.00) {
            interp = 'Normal.';
            color = '--color-primary';
        }
        else if (abi >= 0.91) {
            interp = 'Borderline.';
            color = '--color-warning';
        }
        else if (abi >= 0.41) {
            interp = 'Mild-to-moderate PAD. ABI <=0.90 is diagnostic for PAD (>90% sens/spec vs angiography).';
            color = '--color-warning';
        }
        else {
            interp = 'Severe PAD / critical ischemia. CLI criteria with rest pain or tissue loss: ABI <=0.50, ankle pressure <70 mmHg, or toe pressure <50 mmHg.';
            color = '--color-danger';
        }
        return {
            value: abi.toFixed(2),
            label: 'Ankle-Brachial Index',
            description: `**ABI = ${ankle} / ${brachial} = ${abi.toFixed(2)}**\n\n${interp}\n\n_Acute limb? The handheld Doppler exam and Rutherford category drive urgency — do not delay the vascular consult to chase an ABI in a IIb/III limb._`,
            colorVar: color,
        };
    },
};
export const RUTHERFORD_ALI_CALCULATOR = {
    id: 'rutherford-acute-limb',
    title: 'Rutherford Acute Limb Ischemia Category',
    subtitle: 'Sensory + motor + Doppler → category & urgency',
    description: 'Classifies acute limb ischemia by the bedside exam. The sensory/motor exam and the venous-vs-arterial Doppler signal separate the four categories. Category drives urgency.',
    fields: [
        { name: 'sensory', label: 'Sensory loss', type: 'select', points: 0, selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Minimal (toes only)', points: 1 },
                { label: 'More than toes, with rest pain', points: 2 },
                { label: 'Profound / anesthetic', points: 3 },
            ] },
        { name: 'motor', label: 'Motor deficit', type: 'select', points: 0, selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Mild to moderate weakness', points: 2 },
                { label: 'Profound / paralysis (rigor)', points: 3 },
            ] },
        { name: 'arterial', label: 'Arterial Doppler (pedal)', type: 'select', points: 0, selectOptions: [
                { label: 'Audible', points: 0 },
                { label: 'Inaudible', points: 1 },
            ] },
        { name: 'venous', label: 'Venous Doppler', type: 'select', points: 0, selectOptions: [
                { label: 'Audible', points: 0 },
                { label: 'Inaudible', points: 1 },
            ] },
    ],
    results: [],
    thresholdNote: 'Neither IIa nor IIb has an audible arterial pedal signal — the motor/sensory exam separates them. A woody, paralyzed limb that cannot wiggle toes (IIb/III) vs subjective sensory change with preserved motor function (IIa) is the single most important triage decision.',
    citations: ['Rutherford RB, et al. Recommended standards for reports dealing with lower extremity ischemia: revised version. J Vasc Surg. 1997;26:517-538.', '2024 ACC/AHA Lower Extremity PAD Guideline. Circulation. 2024.'],
    computeResult: (values) => {
        const sensory = values['sensory'] || 0;
        const motor = values['motor'] || 0;
        const venous = values['venous'] || 0;
        let category = '';
        let action = '';
        let color = '--color-primary';
        if (motor >= 3 && venous >= 1) {
            category = 'III — Irreversible';
            action = 'Major tissue/nerve loss inevitable. Profound anesthetic + paralysis, inaudible arterial AND venous Doppler. → Primary amputation pathway. Do NOT reperfuse a dead limb (lethal reperfusion). Supportive IV fluids ± empiric antibiotics.';
            color = '--color-danger';
        }
        else if (motor >= 2 || sensory >= 2) {
            category = 'IIb — Immediately threatened';
            action = 'Salvageable only with IMMEDIATE revascularization. Sensory loss > toes + rest pain, mild-moderate motor deficit. → EMERGENT surgical embolectomy/thrombectomy or bypass; catheter-directed lysis usually too slow for a motor-deficit limb.';
            color = '--color-danger';
        }
        else if (sensory >= 1) {
            category = 'IIa — Marginally threatened';
            action = 'Salvageable if promptly treated. Minimal (toe) sensory loss, no motor deficit. → Urgent endovascular or open revascularization; catheter-directed thrombolysis well-suited when there is time and no motor threat.';
            color = '--color-warning';
        }
        else {
            category = 'I — Viable';
            action = 'Not immediately threatened. No sensory or motor loss, audible arterial + venous Doppler. → Anticoagulate; urgent (not emergent) revascularization, often after imaging.';
            color = '--color-primary';
        }
        return {
            value: category.split(' ')[0],
            label: `Rutherford ${category}`,
            description: `**Rutherford ${category}**\n\n${action}\n\n_Start IV unfractionated heparin immediately in any acute limb unless contraindicated — do not wait for imaging._`,
            colorVar: color,
        };
    },
};
// -------------------------------------------------------------------
// SCORTEN — Severity-of-Illness Score for Toxic Epidermal Necrolysis
// -------------------------------------------------------------------
export const SCORTEN_CALCULATOR = {
    id: 'scorten',
    title: 'SCORTEN',
    subtitle: 'Severity-of-Illness Score for TEN / SJS',
    description: 'Seven independent risk factors, 1 point each. Calculate on day 1 AND day 3 of admission — a low early score underestimates risk and never justifies under-treatment. Best discrimination on day 3.',
    fields: [
        { name: 'age', label: 'Age > 40 years', type: 'toggle', points: 1 },
        { name: 'malignancy', label: 'Malignancy present', type: 'toggle', points: 1 },
        { name: 'hr', label: 'Heart rate > 120 /min', type: 'toggle', points: 1 },
        { name: 'bsa', label: 'Epidermal detachment > 10% BSA', description: 'Body surface area, assessed day 1', type: 'toggle', points: 1 },
        { name: 'bun', label: 'BUN > 28 mg/dL', description: 'Serum urea > 10 mmol/L', type: 'toggle', points: 1 },
        { name: 'glucose', label: 'Glucose > 252 mg/dL', description: 'Serum glucose > 14 mmol/L', type: 'toggle', points: 1 },
        { name: 'bicarb', label: 'Bicarbonate < 20 mEq/L', description: 'Serum bicarbonate < 20 mmol/L', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'Predicted mortality: 0–1 ≈ 3.2% · 2 ≈ 12.1% · 3 ≈ 35.3% · 4 ≈ 58.3% · ≥5 ≈ 90%. Each point OR 3.45 (95% CI 2.26–5.25).',
    citations: [
        'Bastuji-Garin S, Fouchard N, Bertocchi M, Roujeau JC, Revuz J, Wolkenstein P. SCORTEN: a severity-of-illness score for toxic epidermal necrolysis. J Invest Dermatol. 2000;115(2):149-153.',
        'Guégan S, Bastuji-Garin S, Poszepczynska-Guigné E, Roujeau JC, Revuz J. Performance of the SCORTEN during the first five days of hospitalization. J Invest Dermatol. 2006;126(2):272-276.',
    ],
    computeResult: (values) => {
        const score = (values['age'] || 0) +
            (values['malignancy'] || 0) +
            (values['hr'] || 0) +
            (values['bsa'] || 0) +
            (values['bun'] || 0) +
            (values['glucose'] || 0) +
            (values['bicarb'] || 0);
        let mortality;
        let label;
        let color;
        if (score <= 1) {
            mortality = '≈ 3.2%';
            label = 'Low predicted mortality';
            color = '--color-primary';
        }
        else if (score === 2) {
            mortality = '≈ 12.1%';
            label = 'Moderate predicted mortality';
            color = '--color-warning';
        }
        else if (score === 3) {
            mortality = '≈ 35.3%';
            label = 'High predicted mortality';
            color = '--color-warning';
        }
        else if (score === 4) {
            mortality = '≈ 58.3%';
            label = 'Very high predicted mortality';
            color = '--color-danger';
        }
        else {
            mortality = '≈ 90%';
            label = 'Critical predicted mortality';
            color = '--color-danger';
        }
        return {
            value: String(score),
            label,
            description: `Predicted in-hospital mortality ${mortality}.\n\nRecompute on day 3 — early scores underestimate risk for scores ≥3. A low score does NOT justify under-treating: any >10% BSA detachment needs ICU / burn-center level care.`,
            colorVar: color,
        };
    },
};
// -------------------------------------------------------------------
// TEN Fluid Resuscitation — 2 mL/kg × %BSA detachment (first 24h)
// -------------------------------------------------------------------
export const TEN_FLUID_CALCULATOR = {
    id: 'ten-fluid',
    title: 'TEN Fluid Estimate',
    subtitle: 'SJS/TEN first-24h crystalloid (≈ ⅔ Parkland)',
    description: 'SJS/TEN needs LESS fluid than a thermal burn of equal area. Estimate first-24h crystalloid as 2 mL/kg × %BSA detachment, then TITRATE TO URINE OUTPUT 0.5–1 mL/kg/hr. Over-resuscitation causes pulmonary and intestinal edema.',
    fields: [
        { name: 'weight', label: 'Weight', type: 'number', points: 0, unit: 'kg', description: 'Patient weight in kilograms' },
        { name: 'bsa', label: 'Epidermal detachment', type: 'number', points: 0, unit: '% BSA', description: 'Percent body surface area detached / Nikolsky-positive' },
    ],
    results: [],
    thresholdNote: 'Formula: 2 mL/kg × %BSA over first 24h (Shiga & Cartotto, per UK 2016 guideline). This is an estimate — urine output 0.5–1 mL/kg/hr is the real target.',
    citations: [
        'Creamer D, Walsh SA, Dziewulski P, et al. U.K. guidelines for the management of Stevens-Johnson syndrome / toxic epidermal necrolysis in adults 2016. Br J Dermatol. 2016;174(6):1194-1227.',
    ],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        const bsa = values['bsa'] || 0;
        if (weight <= 0 || bsa <= 0) {
            return {
                value: '--',
                label: 'Enter weight and %BSA',
                description: 'Provide patient weight (kg) and percent epidermal detachment to estimate first-24h fluid.',
                colorVar: '--color-text-muted',
            };
        }
        const total = 2 * weight * bsa; // mL over 24h
        const ratePerHr = total / 24;
        const uopLow = (0.5 * weight).toFixed(0);
        const uopHigh = (1 * weight).toFixed(0);
        return {
            value: `${Math.round(total).toLocaleString()} mL`,
            label: 'Estimated first-24h crystalloid',
            description: `≈ ${Math.round(ratePerHr).toLocaleString()} mL/hr starting rate.\n\nTITRATE TO URINE OUTPUT ${uopLow}–${uopHigh} mL/hr (0.5–1 mL/kg/hr). Do NOT apply full Parkland — SJS/TEN needs ~⅔ of burn fluid; over-resuscitation drives pulmonary and intestinal edema.`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// SJS / TEN Classifier — Bastuji-Garin consensus classification (1993)
// Lesion pattern + % BSA detachment → EM / SJS / overlap / TEN
// -------------------------------------------------------------------
export const SJS_TEN_CLASSIFIER_CALCULATOR = {
    id: 'sjs-ten-classifier',
    title: 'SJS / TEN Classifier',
    subtitle: 'Is this TEN? Bastuji-Garin consensus criteria',
    description: 'Classifies the eruption from two bedside findings: the lesion pattern and the % body surface area (BSA) of epidermal detachment. Count skin that is already detached PLUS skin that peels with Nikolsky; redness alone does not count. Estimate BSA with the patient\'s palm and fingers (≈1%) or the rule of nines. A clinical classification: confirm with dermatology and skin biopsy.',
    fields: [
        {
            name: 'pattern',
            label: 'Lesion pattern',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Choose the lesion pattern', points: 0 },
                { label: 'Typical targets (3 rings) or raised atypical targets, mainly acral', points: 1 },
                { label: 'Widespread dusky/purpuric macules or flat atypical targets ("spots")', points: 2 },
                { label: 'Large sheets of red, peeling skin with no spots or targets', points: 3 },
            ],
        },
        { name: 'bsa', label: 'Epidermal detachment', type: 'number', points: 0, unit: '% BSA', description: 'Detached + Nikolsky-positive (detachable) skin. Enter 0 if none.' },
        { name: 'mucosa', label: '≥ 2 mucosal sites involved', description: 'Eyes, mouth/lips, genitals', type: 'toggle', points: 1 },
        { name: 'drug', label: 'New drug in the prior 8 weeks', description: 'Typical latency 4–28 days; anticonvulsants up to ~8 weeks', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'Bastuji-Garin criteria: bullous EM <10% with typical/raised targets, acral · SJS <10% with spots · SJS/TEN overlap 10–30% with spots · TEN with spots >30% · TEN without spots >10% on large red sheets with no spots or targets.',
    citations: [
        'Bastuji-Garin S, Rzany B, Stern RS, Shear NH, Naldi L, Roujeau JC. Clinical classification of cases of toxic epidermal necrolysis, Stevens-Johnson syndrome, and erythema multiforme. Arch Dermatol. 1993;129(1):92-96.',
        'Creamer D, Walsh SA, Dziewulski P, et al. U.K. guidelines for the management of Stevens-Johnson syndrome / toxic epidermal necrolysis in adults 2016. Br J Dermatol. 2016;174(6):1194-1227.',
    ],
    computeResult: (values) => {
        const pattern = values['pattern'] || 0;
        const bsa = Math.max(0, values['bsa'] || 0);
        const mucosa = (values['mucosa'] || 0) > 0;
        const drug = (values['drug'] || 0) > 0;
        if (pattern === 0) {
            return {
                value: '--',
                label: 'Choose the lesion pattern',
                description: 'Pick the lesion pattern and enter the % BSA of detached + Nikolsky-positive skin.',
                colorVar: '--color-text-muted',
            };
        }
        const notes = [];
        if (!mucosa)
            notes.push('**Mucosa spared:** unusual for SJS/TEN (≥2 sites in >90%). Reconsider staphylococcal scalded skin syndrome (superficial split, no mucositis, children or renal failure), AGEP (sheets of tiny pustules), DRESS, or generalized bullous fixed drug eruption.');
        if (!drug)
            notes.push('**No new drug:** look harder (include OTC, short courses, contrast). If none, consider MIRM/RIME (infection-triggered, mucositis-dominant) or another cause, but keep treating as SJS/TEN if the picture fits.');
        const act = '**Now:** stop every possible culprit drug, calculate SCORTEN, consult dermatology (biopsy: full-thickness epidermal necrosis) and ophthalmology.';
        const tail = notes.length ? `\n\n${notes.join('\n\n')}` : '';
        if (pattern === 1) {
            if (bsa < 10) {
                return {
                    value: 'EM',
                    label: mucosa ? 'Erythema multiforme (major)' : 'Erythema multiforme',
                    description: `Typical or raised targets, acral, detachment <10% BSA = **erythema multiforme**, a separate disease from SJS/TEN (usually HSV or Mycoplasma, not a drug). ${mucosa ? 'Mucosal involvement makes it EM major. It is still EM, not SJS.' : ''}\n\nIf the targets are flat or dusky, the rash is spreading over the trunk, or the skin starts peeling, re-classify as SJS/TEN.`,
                    colorVar: '--color-primary',
                };
            }
            return {
                value: `${Math.round(bsa)}%`,
                label: 'Does not fit EM: treat as SJS/TEN',
                description: `Erythema multiforme rarely detaches ≥10% BSA. With ${Math.round(bsa)}% detachment, treat as SJS/TEN until dermatology and biopsy say otherwise.\n\n${act}${tail}`,
                colorVar: '--color-danger',
            };
        }
        if (pattern === 3) {
            if (bsa > 10) {
                return {
                    value: 'TEN',
                    label: 'TEN without spots',
                    description: `Detachment >10% BSA on large sheets of red skin with no spots or targets = **toxic epidermal necrolysis (without spots)**, the most severe form.\n\n${act} Manage as ICU / burn-center level skin failure.${tail}`,
                    colorVar: '--color-danger',
                };
            }
            return {
                value: `${Math.round(bsa)}%`,
                label: 'Not classifiable yet',
                description: `Red sheets with ≤10% detachment do not meet criteria for TEN without spots. Re-measure detachment (it peaks around day 4) and look for mimics: staphylococcal scalded skin, AGEP, DRESS, burns or phototoxicity.\n\n${act}${tail}`,
                colorVar: '--color-warning',
            };
        }
        // pattern === 2: widespread spots
        if (bsa < 10) {
            return {
                value: 'SJS',
                label: 'Stevens-Johnson syndrome',
                description: `Widespread spots with detachment <10% BSA = **SJS**. Detachment can progress for several days: re-measure daily and re-classify.\n\n${act}${tail}`,
                colorVar: '--color-warning',
            };
        }
        if (bsa <= 30) {
            return {
                value: 'Overlap',
                label: 'SJS/TEN overlap',
                description: `Widespread spots with detachment 10–30% BSA = **SJS/TEN overlap**. Over 10% detachment needs ICU / specialist unit care.\n\n${act}${tail}`,
                colorVar: '--color-danger',
            };
        }
        return {
            value: 'TEN',
            label: 'Toxic epidermal necrolysis',
            description: `Widespread spots with detachment >30% BSA = **toxic epidermal necrolysis (with spots)**, the extreme end of the spectrum.\n\n${act} Arrange burn-center transfer.${tail}`,
            colorVar: '--color-danger',
        };
    },
};
// -------------------------------------------------------------------
// Avulsed Tooth Extraoral Time Calculator
// -------------------------------------------------------------------
export const EXTRAORAL_TIME_CALCULATOR = {
    id: 'extraoral-time',
    title: 'Avulsed Tooth Extraoral Time',
    subtitle: 'IADT 2020 periodontal ligament viability category',
    description: 'Classifies an avulsed permanent tooth into the three IADT 2020 periodontal ligament viability categories from extraoral DRY time and storage medium, and gives the matching replantation and splinting plan.',
    fields: [
        { name: 'dry-time', label: 'Extraoral DRY time', type: 'number', points: 0, valueIsPoints: true, unit: 'minutes', description: 'Time the tooth spent DRY — not the total time out of the socket. This is the variable that decides the category.' },
        {
            name: 'storage-medium',
            label: 'Storage medium since',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            description: 'What has the tooth been in since it came out?',
            selectOptions: [
                { label: 'Replanted at the scene', points: 1 },
                { label: 'Milk', points: 2 },
                { label: 'HBSS / Save-a-Tooth', points: 3 },
                { label: 'Saliva (in the mouth or a cup)', points: 4 },
                { label: 'Saline', points: 5 },
                { label: 'Tap water', points: 6 },
                { label: 'Nothing — dry the whole time', points: 7 },
            ],
        },
        { name: 'wet-time', label: 'Time in that medium', type: 'number', points: 0, valueIsPoints: true, unit: 'minutes', description: 'MINUTES. Milk 6 h = 360 min, HBSS 24 h = 1440 min. Leave 0 if dry throughout.' },
        { name: 'primary-tooth', label: 'Primary (baby) tooth', type: 'toggle', points: 0, description: 'Turn ON only if this is a deciduous tooth. Primary teeth are never replanted.' },
    ],
    results: [],
    thresholdNote: 'Permanent teeth only. Never replant an avulsed primary tooth — replantation risks injuring the permanent successor. The decisive variable is extraoral DRY time, not total time out of the socket; storage medium preserves the periodontal ligament only for the wet interval. Dry time >60 minutes means the PDL cells are non-viable regardless of what medium the tooth was placed in afterwards — subsequent storage does not reset the clock. Do not use tap water at any point; it is hypotonic and lyses PDL cells within minutes. The percentages shown are prognostic estimates from case series, not a validated score, and should not be used to refuse replantation — replantation is still generally indicated in Category 3 to preserve alveolar bone. Contraindications to replantation include severe periodontal disease, an uncooperative patient, and severe medical compromise. Endodontic treatment is required for mature teeth and is usually started 7-10 days after replantation.',
    citations: [
        'Fouad AF, Abbott PV, Tsilingaridis G, et al. International Association of Dental Traumatology guidelines for the management of traumatic dental injuries: 2. Avulsion of permanent teeth. Dent Traumatol. 2020;36(4):331-342. PMID 32460393.',
        'Day PF, Flores MT, O\'Connell AC, et al. International Association of Dental Traumatology guidelines for the management of traumatic dental injuries: 3. Injuries in the primary dentition. Dent Traumatol. 2020;36(4):343-359. PMID 32458553.',
        'De Brier N, O Dochartaigh D, Borra V, et al. Storage of an avulsed tooth prior to replantation: A systematic review and meta-analysis. Dent Traumatol. 2020;36(5):453-476. PMID 32460440.',
        'Andreasen JO, Borum MK, Jacobsen HL, Andreasen FM. Replantation of 400 avulsed permanent incisors. 4. Factors related to periodontal ligament healing. Endod Dent Traumatol. 1995;11(2):76-89. PMID 7641622.',
    ],
    computeResult: (values) => {
        const dry = values['dry-time'] || 0;
        const medium = values['storage-medium'] || 1;
        const wet = values['wet-time'] || 0;
        const isPrimary = (values['primary-tooth'] || 0) > 0;
        // Step 0 — the primary-tooth override short-circuits everything else.
        if (isPrimary) {
            return {
                value: 'DO NOT REPLANT',
                label: 'Primary (baby) tooth',
                description: '**DO NOT REPLANT A PRIMARY TOOTH.**\n\nReplantation risks damaging the developing permanent tooth bud beneath. This is the one avulsion where doing nothing is the correct answer.\n\n**DO INSTEAD:**\n• Control bleeding with gauze pressure\n• Analgesia\n• Check for the tooth — if it is not accounted for, consider aspiration or intrusion and image accordingly\n• Arrange dental follow-up\n• Reassure the family: the permanent successor is unaffected if the socket is left alone\n\n**Tetanus status** as for any contaminated wound.',
                colorVar: '--color-danger',
            };
        }
        if (dry <= 0 && wet <= 0) {
            return {
                value: '--',
                label: 'Enter the dry time',
                description: 'Enter the **extraoral DRY time in minutes** — the time the tooth actually spent dry, **not** the total time out of the socket.\n\nA tooth out for 90 minutes but dry for only 10 of them is **Category 1–2**, not Category 3. Entering the wrong number wrongly condemns a salvageable tooth.\n\nIf this is a **primary (baby) tooth**, turn on the toggle — the answer is different.',
                colorVar: '--color-text-muted',
            };
        }
        const mediumNames = ['', 'Replanted at the scene', 'Milk', 'HBSS / Save-a-Tooth', 'Saliva', 'Saline', 'Tap water', 'Nothing — dry throughout'];
        const mediumName = mediumNames[medium] || 'Unknown';
        // Step 1 — category. Dry time >60 min is decisive regardless of subsequent storage.
        let category;
        if (dry > 60)
            category = 3;
        else if (dry <= 15 && (medium === 1 || medium === 2 || medium === 3 || medium === 4))
            category = 1;
        else
            category = 2;
        // Step 2 — medium time limits (advisory; does not change the category).
        const flags = [];
        if (medium === 3 && wet > 1440)
            flags.push('**HBSS beyond 24 h** — past its documented preservation window.');
        if (medium === 2 && wet > 360)
            flags.push('**Milk beyond 6 h** — past its documented preservation window.');
        if (medium === 4 && wet > 60)
            flags.push('**Saliva beyond 60 min** — saliva is hypotonic and bacterially contaminated; acceptable only for 30–60 min.');
        if (medium === 5 && wet > 60)
            flags.push('**Saline beyond 60 min** — saline is a last-resort medium and does not maintain cell metabolism.');
        if (medium === 6)
            flags.push('**TAP WATER — never acceptable.** It is hypotonic and lyses PDL cells within minutes. Treat the whole tap-water interval as effectively dry time.');
        if (medium === 7 && dry <= 60)
            flags.push('**No storage medium at all.** The whole extraoral interval counts as dry time.');
        const flagBlock = flags.length ? `\n\n**MEDIUM WARNINGS:**\n${flags.map(f => '• ' + f).join('\n')}` : '';
        const splint = dry > 60 ? '**4 weeks** (dry time >60 min)' : '**2 weeks flexible**';
        let catLabel;
        let replant;
        let catBlock;
        let colorVar;
        if (category === 1) {
            catLabel = 'PDL cells likely viable';
            replant = 'YES';
            colorVar = '--color-primary';
            catBlock = '**PDL CELLS LIKELY VIABLE.** Rinse gently with saline. **Handle by the crown only — never touch the root surface.** Replant with gentle digital pressure. Verify position clinically and radiographically. This is the best achievable outcome.';
        }
        else if (category === 2) {
            catLabel = 'PDL cells viable but compromised';
            replant = 'YES';
            colorVar = '--color-warning';
            catBlock = '**PDL CELLS VIABLE BUT COMPROMISED.** Remove debris from the root by **irrigating** with saline — do not scrub or scrape. Irrigate the socket with saline. Replant with gentle pressure. There is an increased risk of external root resorption; the tooth needs close follow-up.';
        }
        else {
            catLabel = 'PDL cells likely non-viable';
            replant = 'YES, WITH POOR PROGNOSIS';
            colorVar = '--color-danger';
            catBlock = '**PDL CELLS LIKELY NON-VIABLE.** Replantation is **still indicated in most cases** — it maintains alveolar bone and buys time until growth is complete — but expect **ankylosis and replacement resorption**. **Soak in HBSS or saline for ~30 min before replanting.** Remove necrotic soft tissue from the root surface with gauze. **Splint 4 weeks.** Counsel the family up front that the tooth will likely be lost eventually, and discuss decoronation and long-term restorative planning early.';
        }
        return {
            value: `Category ${category}`,
            label: catLabel,
            description: `**DRY TIME: ${dry} min**  |  **MEDIUM: ${mediumName}**  |  **WET TIME: ${wet} min**${flagBlock}\n\n**REPLANT: ${replant}**\n\n${catBlock}\n\n**SPLINT: ${splint}**\n\n**PROGNOSIS BY DRY TIME:**\n• <5 min — ~**95%** PDL survival\n• 15 min — ~**80%**\n• 30 min — ~**50%**\n• >60 min — **poor; expect ankylosis and replacement resorption**\n\n**IT IS THE DRY TIME THAT DECIDES.** Time in milk or HBSS does not count against the 60 minutes. Time on the pavement does.\n\n**STORAGE MEDIA, IN ORDER (IADT 2020):**\n• **Milk** — first choice, most available, good for ~6 h\n• **HBSS / Save-a-Tooth** — best cell preservation, ~24 h\n• **Saliva** — acceptable up to 30–60 min\n• **Saline** — last resort\n• **Tap water — never.** Hypotonic, lyses the PDL cells within minutes.\n\n**ALWAYS, REGARDLESS OF CATEGORY:**\n• Tetanus status\n• Systemic antibiotics — doxycycline where staining is not a concern, otherwise amoxicillin or penicillin V\n• Dental follow-up within **2 weeks**; root canal is usually needed at **7–10 days** for a mature tooth\n• Chlorhexidine 0.12% rinse twice daily, soft diet\n• **Never replant a primary (baby) tooth** — it damages the permanent successor bud`,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Wave D — Tier 3 dosing calculators, batch B
// Built from .research/calc-backfill/tier3-dosing.md sections 3-4.
//
// Same discipline as batch A. Where two sourced positions disagree, BOTH
// are displayed with their source named, rather than the app silently
// picking one and inventing an undocumented third standard:
//
//   #10 Phosphate bands — the consult tree and drug-store.ts publish
//       different mmol/kg bands. Both are shown, each labelled. The
//       shared safety rules (45 mmol cap, 1.47 mEq K per mmol P, salt
//       choice, no calcium co-infusion) apply to either and are stated once.
//   #11 Refeeding + feeding timing — NICE says replace electrolytes and
//       DO NOT delay feeding; ASPEN says hold nutrition if severely low.
//       Both are shown as a named guideline conflict, because this is a
//       real disagreement between two current guidelines and the app has
//       no standing to resolve it.
//   #12 Magnesium units — the consult text mixes mg/dL, mEq/L and mmol/L.
//       The field is fixed to mg/dL and the conversions are printed.
//   #13 The 1000 mg nebulized TXA load is IBCC expert opinion, not the
//       Wand 2018 trial regimen. Both are shown, each with its evidence
//       tag, and the trial's "no loading dose" is stated explicitly.
//   #14 IV TXA — trial-derived (Bellam) and the consult's 500 mg TID are
//       shown separately with provenance.
//   #15a IV renal dosing bands were UNSOURCED. No numbers are hard-coded;
//       the output routes to pharmacy instead of inventing a band.
// -------------------------------------------------------------------
export const ELECTROLYTE_REPLACEMENT_CALCULATOR = {
    id: 'electrolyte-replacement',
    title: 'Electrolyte Replacement Guide',
    subtitle: 'Refeeding syndrome \u2014 thiamine \u2192 Mg \u2192 K \u2192 phosphate \u2192 calories',
    description: 'Ordered replacement protocol for the malnourished or eating-disorder patient at risk of refeeding syndrome. The sequence is the safety-critical output: thiamine goes in before any dextrose, and potassium will not correct until magnesium is repleted. Deliberately rendered as one linear protocol rather than separate panels, so the magnesium step cannot be skipped on the way to the potassium step.',
    fields: [
        { name: 'body-weight', label: 'Body weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg' },
        { name: 'serum-potassium', label: 'Serum potassium', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
        {
            name: 'serum-magnesium',
            label: 'Serum magnesium (mg/dL)',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'mg/dL',
            description: 'Normal 1.7-2.4 mg/dL = 1.4-2.0 mEq/L = 0.7-1.0 mmol/L. Enter mg/dL.',
        },
        { name: 'serum-phosphorus', label: 'Serum phosphorus', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL' },
        {
            name: 'refeeding-risk',
            label: 'Refeeding risk category',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '\u2014 Select risk category \u2014', points: 0 },
                { label: 'Not high risk', points: 1 },
                {
                    label: 'High risk \u2014 NICE: any one of BMI <16, >15% weight loss in 3-6 mo, negligible intake >10 d, low pre-feed K/Phos/Mg; or any two of BMI <18.5, >10% loss, negligible intake >5 d, alcohol/insulin/chemo/diuretic/antacid history',
                    points: 2,
                },
                { label: 'Extreme risk \u2014 BMI <13 (MEED), or BMI <14 with negligible intake >15 d (NICE)', points: 3 },
            ],
        },
        { name: 'central-access', label: 'Central venous access available', type: 'toggle', points: 1 },
        { name: 'cardiac-monitoring', label: 'On continuous cardiac monitoring', type: 'toggle', points: 1 },
        { name: 'renal-impairment', label: 'AKI or CrCl <30 mL/min', type: 'toggle', points: 1 },
        { name: 'thiamine-given', label: 'Thiamine already given', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: '**Order matters and is not optional: thiamine \u2192 magnesium \u2192 potassium \u2192 phosphate \u2192 calories.** Thiamine goes in before any dextrose or feeding (never delay dextrose for hypoglycemia) \u2014 glucose first can precipitate Wernicke encephalopathy. Potassium will not correct until magnesium is repleted. **Potassium >10 mEq/hr requires central access and continuous cardiac monitoring**; the peripheral ceiling is 10 mEq/hr. Potassium phosphate carries **1.47 mEq of potassium per mmol of phosphorus** \u2014 the phosphate order and the potassium order do not know about each other, so add them yourself. Use sodium phosphate if K \u22654 mEq/L or renal function is impaired. **Maximum 45 mmol phosphorus in a single dose.** Never infuse phosphate through a line carrying calcium. Reduce all doses by about 50% in AKI or CrCl <30. Serum magnesium is entered in **mg/dL** (normal 1.7-2.4 mg/dL = 1.4-2.0 mEq/L). A fall of >30% in phosphorus, potassium or magnesium within 5 days of reintroducing calories is severe refeeding syndrome \u2014 halve the calories.',
    citations: [
        'da Silva JSV, Seres DS, Sabino K, et al. ASPEN Consensus Recommendations for Refeeding Syndrome. Nutr Clin Pract. 2020;35(2):178-195. PMID 32115791. Erratum Nutr Clin Pract. 2020;35(3):584-585, PMID 32383800 (corrects Tables 3 and 5).',
        'NICE CG32. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition. 2006, updated 2017. \u2014 risk criteria, the 10 and 5 kcal/kg/day starts, thiamine 200-300 mg, and the K 2-4 / phosphate 0.3-0.6 / magnesium 0.2-0.4 mmol/kg/day maintenance figures.',
        'Royal College of Psychiatrists. Medical Emergencies in Eating Disorders (MEED), CR233. 2022. (Replaced MARSIPAN CR189, 2014.)',
        'NICE NG69. Eating Disorders: Recognition and Treatment. 2017, updated 2020.',
        'Mehler PS, Andersen AE. Eating Disorders: A Guide to Medical Care and Complications. 3rd ed. 2017.',
        'Kim MJ, et al. Potassium Disorders: Hypokalemia and Hyperkalemia. Am Fam Physician. 2023;107(1):59-70.',
        'FDA prescribing information, potassium phosphates injection USP \u2014 potassium content per mmol phosphorus, the 45 mmol single-dose cap, and the serum K <4 mEq/L restriction.',
    ],
    computeResult: (values) => {
        const wt = Number(values['body-weight']) || 0;
        const k = Number(values['serum-potassium']) || 0;
        const mg = Number(values['serum-magnesium']) || 0;
        const p = Number(values['serum-phosphorus']) || 0;
        const risk = Number(values['refeeding-risk']) || 0;
        const central = !!values['central-access'];
        const monitored = !!values['cardiac-monitoring'];
        const renal = !!values['renal-impairment'];
        const thiamineGiven = !!values['thiamine-given'];
        if (wt <= 0 && k === 0 && mg === 0 && p === 0) {
            return {
                value: '\u2014',
                label: 'Enter weight and electrolytes',
                description: 'Enter body weight and at least one of potassium, magnesium or phosphorus to build the protocol.\n\n**REGARDLESS OF THE NUMBERS \u2014 THIAMINE FIRST.** Thiamine **100-200 mg IV** goes in before any dextrose or feeding (never delay dextrose for hypoglycemia). Giving glucose to a thiamine-deplete patient can precipitate Wernicke encephalopathy, and that decision does not wait for labs.',
                colorVar: '--color-text-muted',
            };
        }
        const round = (n) => Math.round(n * 10) / 10;
        const parts = [];
        let step = 1;
        // ---- STEP: THIAMINE ----
        if (!thiamineGiven) {
            parts.push('**STEP ' + step++ + ' \u2014 THIAMINE, BEFORE ANY CARBOHYDRATE**\n' +
                'Thiamine **100-200 mg IV now**, before any dextrose or feeding (never delay dextrose for hypoglycemia), then **200-300 mg PO daily for 10 days** (NICE CG32).\n' +
                '\u2022 ASPEN 2020: at least 100 mg IV before any dextrose-containing solution\n' +
                '\u2022 Paediatric: 2 mg/kg, max 100-200 mg/day (ASPEN 2020)\n' +
                '\u2022 Giving glucose first can precipitate Wernicke encephalopathy. Routine thiamine levels have limited value \u2014 treat, do not measure.');
        }
        else {
            parts.push('**STEP ' + step++ + ' \u2014 THIAMINE: GIVEN.** Continue **200-300 mg PO daily through the first 10 days of feeding** (NICE CG32).');
        }
        // ---- STEP: MAGNESIUM ----
        let mgLine;
        if (mg === 0) {
            mgLine =
                '**Magnesium not entered.** Check it before repleting potassium \u2014 hypokalaemia is refractory until magnesium is corrected, and this is the step most often skipped.';
        }
        else if (mg < 1.8) {
            mgLine =
                'Mg **' + mg + ' mg/dL** (' + round(mg * 0.8226) + ' mEq/L) \u2014 **low.** Give **magnesium sulfate 2 g IV over 2 hours**.' +
                    (renal ? ' **Renal impairment: halve the dose and recheck before redosing.**' : '') +
                    '\n\u2022 **Potassium will not correct until magnesium is repleted.** Do this before or alongside the potassium, not after.\n' +
                    '\u2022 Recheck magnesium 6-12 hours after the infusion.';
        }
        else if (mg <= 2.4) {
            mgLine =
                'Mg **' + mg + ' mg/dL** \u2014 within the normal range (1.7-2.4 mg/dL).' +
                    (risk >= 2
                        ? ' Because refeeding risk is elevated, still give **magnesium oxide 400-800 mg PO daily** and continue prophylaxis through feeding.'
                        : ' No acute repletion needed.');
        }
        else {
            mgLine = 'Mg **' + mg + ' mg/dL** \u2014 above the normal range. Do not replete; look for a cause (renal impairment, exogenous magnesium).';
        }
        parts.push('**STEP ' + step++ + ' \u2014 MAGNESIUM FIRST**\n' + mgLine);
        // ---- STEP: POTASSIUM ----
        let kLine;
        if (k === 0) {
            kLine = '**Potassium not entered.**';
        }
        else if (renal) {
            kLine =
                'K **' + k + ' mEq/L**, but **AKI or CrCl <30 is recorded.** Potassium repletion is contraindicated in anuria and hazardous in AKI. **Do not start a potassium infusion on this pathway** \u2014 get nephrology input and recheck, then replete cautiously with frequent levels if it is genuinely low.';
        }
        else if (k < 2.5) {
            kLine =
                'K **' + k + ' mEq/L** \u2014 **HIGH ARRHYTHMIA RISK**\n';
            if (central && monitored) {
                kLine +=
                    '\u2022 Central access and continuous monitoring are both present: **KCl up to 20 mEq/hr via the central line**\n';
            }
            else {
                const missing = [];
                if (!central)
                    missing.push('central access');
                if (!monitored)
                    missing.push('continuous cardiac monitoring');
                kLine +=
                    '\u2022 **Rate capped at 10 mEq/hr peripheral** \u2014 ' +
                        (missing.length === 2 ? 'neither central access nor continuous cardiac monitoring is recorded' : 'no ' + missing[0]) +
                        '. Rates above 10 mEq/hr require **both** a central line and continuous cardiac monitoring. Arrange ' + missing.join(' and ') + ' to correct faster.\n';
            }
            kLine +=
                '\u2022 Peripheral maximum concentration **40 mEq/L**\n' +
                    '\u2022 Carrier fluid must be **glucose-free** \u2014 dextrose drives potassium intracellularly\n' +
                    '\u2022 Recheck potassium **every 1-2 hours**';
        }
        else if (k < 3.0) {
            kLine =
                'K **' + k + ' mEq/L** \u2014 **IV KCl 10 mEq/hr peripherally** (max concentration 40 mEq/L) plus oral potassium.\n' +
                    '\u2022 Carrier fluid must be **glucose-free**\n' +
                    '\u2022 Recheck after each 20-40 mEq';
        }
        else if (k < 3.5) {
            kLine = 'K **' + k + ' mEq/L** \u2014 **oral KCl 40-80 mEq/day in divided doses.** IV is not required at this level.';
        }
        else if (k <= 5.0) {
            kLine =
                'K **' + k + ' mEq/L** \u2014 normal.' +
                    (risk >= 2
                        ? ' Refeeding risk is elevated, so give prophylactic potassium from the start of feeding (see the maintenance block below) and recheck on the monitoring schedule.'
                        : '');
        }
        else {
            kLine = 'K **' + k + ' mEq/L** \u2014 elevated. Do not replete. Treat hyperkalaemia on its own pathway.';
        }
        if (k > 0 && k < 3.5) {
            kLine += '\n\u2022 Serum K falls roughly 0.3 mEq/L per 100 mEq of total-body deficit \u2014 highly variable, so recheck rather than predicting.';
        }
        parts.push('**STEP ' + step++ + ' \u2014 POTASSIUM**\n' + kLine);
        // ---- STEP: PHOSPHATE ----
        let pLine;
        if (p === 0) {
            pLine = '**Phosphorus not entered.** It is the classic refeeding electrolyte \u2014 check it before feeding.';
        }
        else if (p >= 2.5) {
            pLine =
                'Phos **' + p + ' mg/dL** \u2014 normal (2.5-4.5).' +
                    (risk >= 2
                        ? ' With elevated refeeding risk, give prophylaxis from the start of feeding: **0.3-0.6 mmol/kg/day** (NICE CG32)' +
                            (wt > 0 ? ' = **' + round(wt * 0.3) + '-' + round(wt * 0.6) + ' mmol/day**' : '') +
                            '.'
                        : '');
        }
        else if (wt <= 0) {
            pLine =
                'Phos **' + p + ' mg/dL** \u2014 low, but **body weight is needed** to calculate the mmol/kg dose. Enter weight.';
        }
        else {
            const cap = (n) => Math.min(round(n), 45);
            const capped = (n) => (round(n) > 45 ? ' (capped from ' + round(n) + ')' : '');
            pLine = 'Phos **' + p + ' mg/dL**, weight **' + wt + ' kg**.\n';
            // The two published band sets disagree. Show BOTH, each labelled.
            let consultDose;
            if (p >= 2.0)
                consultDose = 'oral Neutra-Phos **250-500 mg TID** (no IV band at this level)';
            else if (p >= 1.0)
                consultDose =
                    '**0.16-0.32 mmol/kg IV over 6 h** = **' + cap(wt * 0.16) + '-' + cap(wt * 0.32) + ' mmol**' + capped(wt * 0.32);
            else
                consultDose = '**0.5 mmol/kg IV over 6 h** = **' + cap(wt * 0.5) + ' mmol**' + capped(wt * 0.5);
            let storeDose;
            if (p >= 2.2)
                storeDose = 'no band published at this level';
            else if (p >= 1.7)
                storeDose = '**0.2 mmol/kg IV** = **' + cap(wt * 0.2) + ' mmol**' + capped(wt * 0.2);
            else if (p >= 1.0)
                storeDose = '**0.4 mmol/kg IV** = **' + cap(wt * 0.4) + ' mmol**' + capped(wt * 0.4);
            else
                storeDose = '**0.6 mmol/kg IV** = **' + cap(wt * 0.6) + ' mmol**' + capped(wt * 0.6);
            pLine +=
                '\u2022 **Consult-tree protocol:** ' + consultDose + '\n' +
                    '\u2022 **Drug-store protocol:** ' + storeDose + '\n' +
                    '\u2022 **These two sources disagree and the app does not pick between them.** Both are shown so you can choose deliberately. The safety rules below apply to either.\n' +
                    '\u2022 **MAX 45 mmol phosphorus in a single dose.** Severe deficits often need 60-90 mmol in total \u2014 recheck and redose rather than exceeding the cap in one order\n';
            // Salt choice depends on the potassium.
            if (k > 0 && k >= 4.0) {
                pLine +=
                    '\u2022 **SALT: use sodium phosphate.** K is ' + k + ' mEq/L and the FDA label restricts the potassium salt to serum K <4 mEq/L\n';
            }
            else if (renal) {
                pLine += '\u2022 **SALT: use sodium phosphate** \u2014 renal impairment is recorded\n';
            }
            else if (k > 0) {
                const mmolShown = p < 1.0 ? cap(wt * 0.5) : cap(wt * 0.32);
                pLine +=
                    '\u2022 **SALT: potassium phosphate is acceptable** (K ' + k + ' mEq/L). It carries **1.47 mEq K per mmol P** \u2014 about **' +
                        Math.round(mmolShown * 1.47) + ' mEq K** at the consult dose above. **Count that against your potassium order**, which does not know about it\n';
            }
            else {
                pLine +=
                    '\u2022 **SALT:** potassium phosphate carries **1.47 mEq K per mmol P**. Use **sodium phosphate** if K \u22654 mEq/L, renal impairment, or potassium is being released by tumour lysis, rhabdomyolysis or haemolysis\n';
            }
            pLine +=
                '\u2022 **Rate ceiling is set by the potassium, not the phosphate:** 6.8 mmol P/hr peripheral (= 10 mEq K/hr), 15 mmol P/hr central (= 22 mEq K/hr)\n' +
                    '\u2022 **Never co-infuse with a calcium-containing fluid** (lactated Ringer, calcium gluconate) \u2014 calcium-phosphate precipitation. Separate line, or flush between\n' +
                    '\u2022 **Check and normalise calcium first** \u2014 rapid infusion causes transient hyperphosphataemia, then acute hypocalcaemia, tetany and QT prolongation\n' +
                    '\u2022 Dilute in 100-250 mL NS or D5W. **Never undiluted, never IV push**\n' +
                    '\u2022 Dose is **elemental phosphorus** on **actual body weight**, over about **6 hours**, identical for either salt' +
                    (renal ? '\n\u2022 **Renal impairment: reduce by about 50%**' : '');
        }
        parts.push('**STEP ' + step++ + ' \u2014 PHOSPHATE**\n' + pLine);
        // ---- STEP: CALORIES ----
        let calLine;
        if (risk === 0) {
            calLine = '**Refeeding risk category not selected.** Caloric initiation depends on it \u2014 select a category.';
        }
        else if (wt <= 0) {
            calLine = 'Enter body weight to compute the starting calorie target.';
        }
        else if (risk === 3) {
            calLine =
                '**Extreme risk.** Consult/MEED: **5-10 kcal/kg/day = ' + Math.round(wt * 5) + '-' + Math.round(wt * 10) +
                    ' kcal/day**, advance **+5 kcal/kg every 2-3 days**.\n' +
                    '\u2022 **NICE CG32:** start at **5 kcal/kg/day** with **continuous cardiac rhythm monitoring**\n' +
                    '\u2022 **ASPEN 2020:** 100-150 g dextrose or 10-20 kcal/kg in the first 24 h, then advance by about 33% of goal every 1-2 days\n' +
                    '\u2022 These three frameworks genuinely disagree. The consult/MEED numbers are shown as the default so the calculator cannot contradict the tree.';
        }
        else if (risk === 2) {
            calLine =
                '**High risk.** Consult/MEED: **10-20 kcal/kg/day = ' + Math.round(wt * 10) + '-' + Math.round(wt * 20) +
                    ' kcal/day**, advance **+200 kcal/day**.\n' +
                    '\u2022 **NICE CG32** caps the start at **10 kcal/kg/day = ' + Math.round(wt * 10) + ' kcal/day** \u2014 lower than the top of the consult range\n' +
                    '\u2022 **ASPEN 2020:** 100-150 g dextrose or 10-20 kcal/kg in the first 24 h, then +about 33% of goal every 1-2 days, reaching goal by days 4-7\n' +
                    '\u2022 These three frameworks genuinely disagree. The consult/MEED numbers are shown as the default so the calculator cannot contradict the tree.';
        }
        else {
            calLine =
                '**Not high risk.** Standard caloric initiation. Still check phosphorus, potassium and magnesium before feeding \u2014 risk scoring is imperfect and the labs are the backstop.';
        }
        parts.push('**STEP ' + step++ + ' \u2014 CALORIES**\n' + calLine);
        // ---- STEP: MONITOR + RESCUE ----
        parts.push('**STEP ' + step++ + ' \u2014 MONITOR AND RESCUE**\n' +
            '\u2022 Measure P, K and Mg before feeding, then **every 6-12 hours for 72 hours** (the consult\u2019s interval; ASPEN says q12h for 3 days \u2014 the tighter one is used here)\n' +
            '\u2022 **ASPEN severity grading**, for a fall within 5 days of reintroducing calories in any 1-3 of phosphorus, potassium or magnesium: **10-20% mild \u00b7 20-30% moderate \u00b7 >30% or organ dysfunction = severe**\n' +
            '\u2022 **Rescue:** if electrolytes become hard to manage or drop significantly, **cut calories and dextrose by 50%**, then re-advance about 33% of goal every 1-2 days (ASPEN)\n' +
            '\u2022 **GUIDELINE CONFLICT \u2014 read this before holding feeds.** ASPEN says hold nutrition until severely low electrolytes are corrected. **NICE CG32 says replace the electrolytes and do NOT delay feeding**, and this app\u2019s own eating-disorder consult agrees with NICE: correct and feed simultaneously. Two current guidelines disagree; the app does not resolve it for you. In practice the disagreement bites hardest at the severe end \u2014 decide explicitly, and document which one you followed.');
        // ---- Maintenance ----
        if (wt > 0) {
            parts.push('**ONGOING REPLACEMENT DURING FEEDING (NICE CG32)**\n' +
                '\u2022 Potassium **2-4 mmol/kg/day** = ' + Math.round(wt * 2) + '-' + Math.round(wt * 4) + ' mmol/day\n' +
                '\u2022 Phosphate **0.3-0.6 mmol/kg/day** = ' + round(wt * 0.3) + '-' + round(wt * 0.6) + ' mmol/day\n' +
                '\u2022 Magnesium **0.2 mmol/kg/day IV** = ' + round(wt * 0.2) + ' mmol/day, or **0.4 mmol/kg/day PO** = ' + round(wt * 0.4) + ' mmol/day\n' +
                '\u2022 1 mmol K = 1 mEq K.');
        }
        const critical = (k > 0 && k < 2.5) || (p > 0 && p < 1.0) || (mg > 0 && mg < 1.2);
        const anyLow = (k > 0 && k < 3.5) || (p > 0 && p < 2.5) || (mg > 0 && mg < 1.7);
        const colorVar = critical
            ? '--color-danger'
            : anyLow || risk >= 2 || (k === 0 && mg === 0 && p === 0)
                ? '--color-warning'
                : '--color-primary';
        const noLabs = k === 0 && mg === 0 && p === 0;
        const value = critical
            ? 'CRITICAL'
            : anyLow
                ? 'REPLETE'
                : noLabs
                    ? 'NO LABS'
                    : risk >= 2
                        ? 'AT RISK'
                        : 'MONITOR';
        const label = critical
            ? 'Critical electrolyte \u2014 replete before feeding'
            : anyLow
                ? 'Replacement needed \u2014 follow the order'
                : noLabs
                    ? 'No electrolytes entered \u2014 cannot clear for feeding'
                    : risk >= 2
                        ? 'Labs acceptable \u2014 refeeding risk elevated'
                        : 'Labs acceptable \u2014 standard initiation';
        return { value, label, description: parts.join('\n\n'), colorVar };
    },
};
// -------------------------------------------------------------------
// Electrocution & Lightning — Monitoring Criteria Checklist
// -------------------------------------------------------------------
export const ELECTRICAL_MONITORING_CRITERIA_CALCULATOR = {
    id: 'electrical-monitoring-criteria',
    title: 'Electrical Injury: Admit or Discharge?',
    subtitle: 'Cardiac Monitoring Criteria',
    description: 'Toggle every feature present. A normal 12-lead ECG with none of these features has zero delayed malignant arrhythmias across 480- and 465-patient cohorts and a 1,234-patient systematic review — discharge without telemetry. Any feature = 24 h monitoring.',
    fields: [
        { name: 'high-voltage', label: 'High voltage (≥1000 V) or lightning', type: 'toggle', points: 0, description: 'Burn center + 24 h telemetry' },
        { name: 'arrest', label: 'Cardiac or respiratory arrest at any point', type: 'toggle', points: 0, description: 'ICU' },
        { name: 'loc', label: 'Loss of consciousness (any duration)', type: 'toggle', points: 0 },
        { name: 'abnormal-ecg', label: 'Abnormal ECG (arrhythmia, ischemia, QTc prolongation, new AF)', type: 'toggle', points: 0 },
        { name: 'chest-pain', label: 'Chest pain, dyspnea, or palpitations', type: 'toggle', points: 0, description: 'Add troponin ± echo' },
        { name: 'cardiac-history', label: 'Known cardiac disease or prior arrhythmia', type: 'toggle', points: 0 },
        { name: 'high-risk-path', label: 'Wet contact, transthoracic path (hand-to-hand / hand-to-foot), tetany, or prolonged contact', type: 'toggle', points: 0 },
        { name: 'pregnancy', label: 'Pregnant', type: 'toggle', points: 0, description: 'Fetal monitoring ≥4 h if ≥20 wk + OB consult' },
    ],
    results: [],
    thresholdNote: 'A 12-lead ECG is required on every patient before using this tool. Troponin is only indicated for chest pain, instability, or ischemic ECG changes.',
    citations: [
        'Corrall S, Laws S, Rice A. Low-voltage electrical injuries and the electrocardiogram: a systematic review. Br Paramed J. 2023;8(3):27-36.',
        'Pilecky D, et al. Risk of cardiac arrhythmias after electrical accident: a single-center study of 480 patients. Clin Res Cardiol. 2019;108(8):901-908.',
        'Ahmed J, et al. Patient outcomes after electrical injury — a retrospective study. Scand J Trauma Resusc Emerg Med. 2021;29:114.',
        'Vanderbilt University Medical Center Burn Center. Electrical Injury Practice Management Guideline. Revised July 2026.',
        'Smith I, et al. Assessment and Management of Electrical Injuries in Adults in the Emergency Department. Cureus. 2026;18(4):e107162.',
    ],
    computeResult: (values) => {
        const hv = values['high-voltage'] || 0;
        const arrest = values['arrest'] || 0;
        const loc = values['loc'] || 0;
        const ecg = values['abnormal-ecg'] || 0;
        const chest = values['chest-pain'] || 0;
        const cardiac = values['cardiac-history'] || 0;
        const path = values['high-risk-path'] || 0;
        const preg = values['pregnancy'] || 0;
        const present = [];
        if (hv)
            present.push('High voltage or lightning');
        if (arrest)
            present.push('Cardiac / respiratory arrest');
        if (loc)
            present.push('Loss of consciousness');
        if (ecg)
            present.push('Abnormal ECG');
        if (chest)
            present.push('Chest pain / dyspnea / palpitations');
        if (cardiac)
            present.push('Known cardiac disease');
        if (path)
            present.push('Wet / transthoracic / tetany / prolonged contact');
        if (preg)
            present.push('Pregnancy');
        let value;
        let label;
        let colorVar;
        let plan;
        if (arrest || hv) {
            value = 'ADMIT — BURN CENTER / ICU';
            label = arrest ? 'Post-arrest' : 'High voltage or lightning';
            colorVar = '--color-danger';
            plan = '**DISPOSITION:** Admit — burn ICU for high voltage, post-arrest, rhabdomyolysis, or compartment findings; burn center consult for all\n\n**MONITORING:**\n• Continuous telemetry **24 h** from injury\n• Repeat ECG at 24 h\n• CK and BMP q6 h; urinalysis for myoglobin\n• Hourly compartment checks and urine output (target **1 mL/kg/h**, 1–2 if myoglobinuria)';
        }
        else if (loc || ecg || chest || cardiac || path || preg) {
            value = 'MONITOR 24 H';
            label = `${present.length} ${present.length > 1 ? 'criteria' : 'criterion'} present`;
            colorVar = '--color-warning';
            plan = '**DISPOSITION:** Admit to telemetry or burn step-down\n\n**MONITORING:**\n• Continuous telemetry **24 h** from injury\n• Repeat ECG at 24 h and with any symptom\n• Correct potassium and magnesium';
            if (chest || ecg)
                plan += '\n• **Troponin** now and at 6 h; echocardiography if positive; cardiology consult';
            if (preg)
                plan += '\n• **Fetal monitoring ≥4 h** if ≥20 weeks (24 h if contractions, bleeding, pain, or abnormal tracing); OB consult before discharge';
        }
        else {
            value = 'DISCHARGE FROM ED';
            label = 'No monitoring criteria';
            colorVar = '--color-primary';
            plan = '**DISPOSITION:** Discharge after wound care — **no telemetry, no troponin, no observation period**\n\n**REQUIRED BEFORE DISCHARGE:**\n• 12-lead ECG normal with normal QTc (documented)\n• Wound care and tetanus status addressed\n• Burn center follow-up visit arranged (ABA) to screen for delayed symptoms and vision change\n• Return precautions: chest pain, palpitations, syncope, dark urine, limb pain/swelling, numbness or weakness, visual change';
        }
        let description = `**CRITERIA PRESENT:**\n${present.length ? present.map(p => '• ' + p).join('\n') : '• None'}\n\n${plan}`;
        description += '\n\n**EVIDENCE:** Zero delayed malignant arrhythmias in patients with a normal admission ECG across 480 (Pilecky 2019) and 465 (Ahmed 2021) patients and a 1,234-patient systematic review (Corrall 2023).';
        return { value, label, description, colorVar };
    },
};
// -------------------------------------------------------------------
// Lightning Injury — Secondary Exam Checklist
// -------------------------------------------------------------------
export const LIGHTNING_EXAM_CHECKLIST_CALCULATOR = {
    id: 'lightning-exam-checklist',
    title: 'Lightning Exam Checklist',
    subtitle: 'WMS 2014 Secondary Survey',
    description: 'Tracks the organ-system exam every lightning victim needs. Toggle each exam as completed and flag positive findings — findings that change disposition are highlighted.',
    fields: [
        { name: 'ecg', label: '12-lead ECG obtained', type: 'toggle', points: 1 },
        { name: 'ecg-abnormal', label: 'ECG abnormal or arrest at any point', type: 'toggle', points: 0, description: 'FINDING — 24 h telemetry' },
        { name: 'tm', label: 'Otoscopy — both tympanic membranes examined', type: 'toggle', points: 1, description: 'Mandatory: TM rupture in 50–80%' },
        { name: 'tm-rupture', label: 'TM rupture, hearing loss, or vertigo', type: 'toggle', points: 0, description: 'FINDING — ENT follow-up' },
        { name: 'eyes', label: 'Eye exam — acuity, pupils, hyphema, cornea, fundus', type: 'toggle', points: 1 },
        { name: 'eye-finding', label: 'Hyphema, visual change, or corneal injury', type: 'toggle', points: 0, description: 'FINDING — ophthalmology now' },
        { name: 'neuro', label: 'Full neurologic exam documented (GCS, motor, sensory, gait if able)', type: 'toggle', points: 1 },
        { name: 'neuro-finding', label: 'Altered mental status, focal deficit, seizure, or non-resolving paralysis', type: 'toggle', points: 0, description: 'FINDING — CT head ± spine, neurology' },
        { name: 'keraunoparalysis', label: 'Keraunoparalysis (cold, mottled, pulseless limb) — improving', type: 'toggle', points: 0, description: 'Expected: observe, NO fasciotomy' },
        { name: 'spine', label: 'Spine assessed — cleared or immobilized', type: 'toggle', points: 1 },
        { name: 'skin', label: 'Full skin survey — contact burns under metal, scalp, feet; Lichtenberg figures photographed', type: 'toggle', points: 1 },
        { name: 'deep-burn', label: 'Deep (partial/full-thickness) contact burns present', type: 'toggle', points: 0, description: 'FINDING — burn care, fluids to UOP' },
        { name: 'blast', label: 'Blast / blunt trauma survey (chest, abdomen, long bones)', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'Fixed dilated pupils after lightning are NOT a death sign. Never perform fasciotomy for keraunoparalysis alone. All lightning injuries meet ABA burn center referral criteria.',
    citations: [
        'Davis C, Engeln A, Johnson EL, et al. Wilderness Medical Society Practice Guidelines for the Prevention and Treatment of Lightning Injuries: 2014 Update. Wilderness Environ Med. 2014;25(4 Suppl):S86-S95.',
        'Jensen JD, Thurman J, Vincent AL. Lightning Injuries. StatPearls. 2023.',
    ],
    computeResult: (values) => {
        const exams = ['ecg', 'tm', 'eyes', 'neuro', 'spine', 'skin', 'blast'];
        const done = exams.filter(e => values[e]).length;
        const total = exams.length;
        const findings = [];
        if (values['ecg-abnormal'])
            findings.push('Abnormal ECG / arrest — 24 h telemetry');
        if (values['tm-rupture'])
            findings.push('TM rupture / hearing loss — ENT follow-up, keep ear dry');
        if (values['eye-finding'])
            findings.push('Ocular injury — ophthalmology now; counsel on delayed cataract');
        if (values['neuro-finding'])
            findings.push('Neurologic finding — CT head, CT spine if paralysis or fall, neurology consult');
        if (values['deep-burn'])
            findings.push('Deep contact burns — burn wound care, fluids titrated to urine output');
        let value;
        let colorVar;
        if (findings.length > 0) {
            value = 'FINDINGS — ACT';
            colorVar = '--color-danger';
        }
        else if (done >= total) {
            value = 'Exam Complete';
            colorVar = '--color-primary';
        }
        else {
            value = 'Exam Incomplete';
            colorVar = '--color-warning';
        }
        let description = `**EXAM COMPLETION:** ${done}/${total}\n\n`;
        if (findings.length) {
            description += `**POSITIVE FINDINGS:**\n${findings.map(f => '• ' + f).join('\n')}\n\n`;
        }
        if (values['keraunoparalysis']) {
            description += '**KERAUNOPARALYSIS:** Expected — vasospasm resolves over hours (up to 24 h). Observe, document serial pulses and motor exam. **Do NOT fasciotomy** unless a compartment is tense or a pressure is measured.\n\n';
        }
        description += '**CHECKLIST:**\n';
        description += `${values['ecg'] ? '[X]' : '[ ]'} 12-lead ECG${values['ecg-abnormal'] ? ' — **ABNORMAL**' : ''}\n`;
        description += `${values['tm'] ? '[X]' : '[ ]'} Otoscopy both TMs${values['tm-rupture'] ? ' — **RUPTURE**' : ''}\n`;
        description += `${values['eyes'] ? '[X]' : '[ ]'} Eye exam${values['eye-finding'] ? ' — **FINDING**' : ''}\n`;
        description += `${values['neuro'] ? '[X]' : '[ ]'} Neurologic exam${values['neuro-finding'] ? ' — **FINDING**' : ''}\n`;
        description += `${values['spine'] ? '[X]' : '[ ]'} Spine cleared / immobilized\n`;
        description += `${values['skin'] ? '[X]' : '[ ]'} Skin survey${values['deep-burn'] ? ' — **DEEP BURNS**' : ''}\n`;
        description += `${values['blast'] ? '[X]' : '[ ]'} Blast / blunt trauma survey\n\n`;
        description += '**ALL LIGHTNING INJURIES:** burn center consultation (ABA 2022); ophthalmology baseline before discharge; counsel on delayed cataract, neuropathy, and neuropsychiatric symptoms.';
        return {
            value,
            label: `${done}/${total} exams`,
            description,
            colorVar,
        };
    },
};
