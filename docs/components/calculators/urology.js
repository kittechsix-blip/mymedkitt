// -------------------------------------------------------------------
// Urinary Sphincter Calculators
// -------------------------------------------------------------------
export const IPSS_CALCULATOR = {
    id: 'ipss',
    title: 'IPSS Score',
    subtitle: 'International Prostate Symptom Score',
    description: 'Validated questionnaire for lower urinary tract symptoms (LUTS) severity. Also known as AUA Symptom Index.',
    fields: [
        { name: 'incomplete', label: 'Incomplete emptying: How often have you had the sensation of not emptying your bladder completely?', type: 'select', points: 0, selectOptions: [
                { label: 'Not at all', points: 0 }, { label: 'Less than 1 in 5 times', points: 1 }, { label: 'Less than half the time', points: 2 },
                { label: 'About half the time', points: 3 }, { label: 'More than half the time', points: 4 }, { label: 'Almost always', points: 5 },
            ] },
        { name: 'frequency', label: 'Frequency: How often have you had to urinate again less than 2 hours after finishing?', type: 'select', points: 0, selectOptions: [
                { label: 'Not at all', points: 0 }, { label: 'Less than 1 in 5 times', points: 1 }, { label: 'Less than half the time', points: 2 },
                { label: 'About half the time', points: 3 }, { label: 'More than half the time', points: 4 }, { label: 'Almost always', points: 5 },
            ] },
        { name: 'intermittency', label: 'Intermittency: How often have you stopped and started again several times when urinating?', type: 'select', points: 0, selectOptions: [
                { label: 'Not at all', points: 0 }, { label: 'Less than 1 in 5 times', points: 1 }, { label: 'Less than half the time', points: 2 },
                { label: 'About half the time', points: 3 }, { label: 'More than half the time', points: 4 }, { label: 'Almost always', points: 5 },
            ] },
        { name: 'urgency', label: 'Urgency: How often have you found it difficult to postpone urination?', type: 'select', points: 0, selectOptions: [
                { label: 'Not at all', points: 0 }, { label: 'Less than 1 in 5 times', points: 1 }, { label: 'Less than half the time', points: 2 },
                { label: 'About half the time', points: 3 }, { label: 'More than half the time', points: 4 }, { label: 'Almost always', points: 5 },
            ] },
        { name: 'weak-stream', label: 'Weak stream: How often have you had a weak urinary stream?', type: 'select', points: 0, selectOptions: [
                { label: 'Not at all', points: 0 }, { label: 'Less than 1 in 5 times', points: 1 }, { label: 'Less than half the time', points: 2 },
                { label: 'About half the time', points: 3 }, { label: 'More than half the time', points: 4 }, { label: 'Almost always', points: 5 },
            ] },
        { name: 'straining', label: 'Straining: How often have you had to push or strain to begin urination?', type: 'select', points: 0, selectOptions: [
                { label: 'Not at all', points: 0 }, { label: 'Less than 1 in 5 times', points: 1 }, { label: 'Less than half the time', points: 2 },
                { label: 'About half the time', points: 3 }, { label: 'More than half the time', points: 4 }, { label: 'Almost always', points: 5 },
            ] },
        { name: 'nocturia', label: 'Nocturia: How many times do you typically get up at night to urinate?', type: 'select', points: 0, selectOptions: [
                { label: 'None', points: 0 }, { label: '1 time', points: 1 }, { label: '2 times', points: 2 },
                { label: '3 times', points: 3 }, { label: '4 times', points: 4 }, { label: '5+ times', points: 5 },
            ] },
    ],
    results: [
        { min: -Infinity, max: 8, label: 'Mild', risk: 'IPSS 0-7', mortality: 'Watchful waiting appropriate', colorVar: '--color-decision-active' },
        { min: 8, max: 20, label: 'Moderate', risk: 'IPSS 8-19', mortality: 'Medical therapy indicated', colorVar: '--color-warning' },
        { min: 20, max: Infinity, label: 'Severe', risk: 'IPSS 20-35', mortality: 'Consider surgical intervention', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Maximum score 35. Higher scores indicate more severe symptoms. Not diagnostic for BPH but guides treatment intensity.',
    citations: ['Barry MJ, et al. The American Urological Association symptom index for benign prostatic hyperplasia. J Urol. 1992;148:1549-1557.'],
};
export const PVR_INTERPRETATION_CALCULATOR = {
    id: 'pvr-interpretation',
    title: 'Post-Void Residual Guide',
    subtitle: 'PVR Interpretation',
    description: 'Interpret post-void residual bladder volume and guide management.',
    fields: [
        { name: 'pvr', label: 'PVR Volume (mL)', type: 'number', points: 0, valueIsPoints: true, unit: 'mL' },
        { name: 'symptoms', label: 'Patient has urinary symptoms', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Bladder scan preferred. If cath: use sterile technique, send UA if indicated.',
    citations: ['AUA Guidelines on Management of BPH. 2023.'],
    computeResult: (values) => {
        const pvr = values['pvr'] || 0;
        const symptomatic = values['symptoms'] || 0;
        let interpretation = '', management = '', color = '--color-primary';
        if (pvr < 50) {
            interpretation = 'Normal';
            management = 'No intervention needed. Bladder emptying is adequate.';
            color = '--color-decision-active';
        }
        else if (pvr < 100) {
            interpretation = 'Mildly Elevated';
            management = 'May be normal variant. Repeat if symptomatic. No immediate intervention.';
            color = '--color-decision-active';
        }
        else if (pvr < 200) {
            interpretation = 'Moderately Elevated';
            management = symptomatic ? 'Start alpha-blocker (tamsulosin 0.4 mg daily). Urology follow-up 2-4 weeks.' : 'Monitor if asymptomatic. Repeat PVR in 2-4 weeks.';
            color = '--color-warning';
        }
        else if (pvr < 400) {
            interpretation = 'Significantly Elevated';
            management = 'High risk for retention. Alpha-blocker + consider catheterization if symptomatic. Urology referral.';
            color = '--color-warning';
        }
        else {
            interpretation = 'Severe Retention';
            management = '**Catheterize immediately.** Risk of:\n• Bladder overdistension injury\n• Obstructive uropathy/AKI\n• Overflow incontinence\n\nLeave catheter in place. Urology consult. Check creatinine.';
            color = '--color-danger';
        }
        return { value: `${pvr} mL`, label: interpretation, description: `**PVR:** ${pvr} mL\n\n**Interpretation:** ${interpretation}\n\n**Management:** ${management}`, colorVar: color };
    },
};
export const CAUDA_EQUINA_CHECKLIST_CALCULATOR = {
    id: 'cauda-equina-checklist',
    title: 'Cauda Equina Red Flags',
    subtitle: 'CES Screening Checklist',
    description: 'Screen for cauda equina syndrome in patients with back pain. Any positive finding warrants emergent MRI.',
    fields: [
        { name: 'saddle', label: 'Saddle anesthesia (numbness in perineum/inner thighs)', type: 'toggle', points: 5 },
        { name: 'retention', label: 'Urinary retention (painless, overflow incontinence)', type: 'toggle', points: 5 },
        { name: 'incontinence', label: 'Fecal incontinence or loss of anal tone', type: 'toggle', points: 5 },
        { name: 'bilateral', label: 'Bilateral leg weakness or numbness', type: 'toggle', points: 4 },
        { name: 'progressive', label: 'Rapidly progressive neurologic deficit', type: 'toggle', points: 4 },
        { name: 'sexual', label: 'Sexual dysfunction (new onset)', type: 'toggle', points: 3 },
        { name: 'reflex', label: 'Absent ankle reflexes bilaterally', type: 'toggle', points: 2 },
        { name: 'gait', label: 'Gait disturbance', type: 'toggle', points: 2 },
    ],
    results: [],
    thresholdNote: 'CES is a surgical emergency. MRI within 24h (ideally 6h). Delay → permanent deficits.',
    citations: ['Todd NV. Cauda equina syndrome. Nat Rev Neurol. 2022;18:308-319.'],
    computeResult: (values) => {
        const score = Object.values(values).reduce((a, b) => a + (b || 0), 0);
        const hasMajor = (values['saddle'] || 0) >= 5 || (values['retention'] || 0) >= 5 || (values['incontinence'] || 0) >= 5;
        if (hasMajor) {
            return {
                value: 'HIGH SUSPICION',
                label: 'Emergent MRI',
                description: '**Major CES criterion present.**\n\n**Immediate actions:**\n1. **MRI lumbar spine STAT** (within 6 hours)\n2. Foley catheter to decompress bladder\n3. Neurosurgery/spine consult STAT\n4. If malignancy suspected: Dexamethasone 10 mg IV\n5. NPO in case of surgery\n\n**Surgical decompression** within 48h improves outcomes. Best outcomes if < 24h.',
                colorVar: '--color-danger',
            };
        }
        else if (score >= 4) {
            return {
                value: 'MODERATE SUSPICION',
                label: 'Urgent MRI',
                description: '**Multiple concerning findings.**\n\n**Actions:**\n1. MRI lumbar spine within 24 hours\n2. Detailed neuro exam with documentation\n3. Check post-void residual\n4. Spine/neurosurgery aware\n5. Strict return precautions\n\n**Red flags for immediate return:**\n• New urinary retention\n• Saddle numbness\n• Leg weakness progression',
                colorVar: '--color-warning',
            };
        }
        else if (score > 0) {
            return {
                value: 'LOW SUSPICION',
                label: 'Consider MRI',
                description: '**Minor findings only.**\n\nCES less likely but not excluded. Consider:\n• Outpatient MRI if symptoms persist\n• Clear return precautions\n• PCP follow-up within 1 week\n• Document neuro exam thoroughly',
                colorVar: '--color-warning',
            };
        }
        else {
            return {
                value: 'NO RED FLAGS',
                label: 'CES Unlikely',
                description: '**No CES red flags identified.**\n\nStandard back pain evaluation. Return precautions for:\n• New urinary symptoms\n• Numbness in groin/perineum\n• Leg weakness\n• Loss of bowel/bladder control',
                colorVar: '--color-decision-active',
            };
        }
    },
};
export const CATHETER_SIZING_GUIDE = {
    id: 'catheter-sizing',
    title: 'Catheter Sizing Guide',
    subtitle: 'Foley & Coude Selection',
    description: 'Guide for urinary catheter selection based on patient factors.',
    fields: [
        { name: 'sex', label: 'Sex', type: 'select', points: 0, selectOptions: [
                { label: 'Male', points: 1 },
                { label: 'Female', points: 2 },
            ] },
        { name: 'bph', label: 'Known BPH or enlarged prostate', type: 'toggle', points: 0 },
        { name: 'stricture', label: 'History of urethral stricture', type: 'toggle', points: 0 },
        { name: 'hematuria', label: 'Gross hematuria with clots', type: 'toggle', points: 0 },
        { name: 'prior-diff', label: 'Prior difficult catheterization', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Always use smallest effective size. Larger catheters cause more urethral trauma.',
    citations: ['AUA Guidelines. Catheter-associated UTI prevention. 2023.'],
    computeResult: (values) => {
        const isMale = values['sex'] === 1;
        const bph = values['bph'] || 0;
        const stricture = values['stricture'] || 0;
        const hematuria = values['hematuria'] || 0;
        const priorDiff = values['prior-diff'] || 0;
        let size = '', type = '', tips = '';
        if (hematuria) {
            size = '20-24 Fr';
            type = '3-way Foley';
            tips = 'Large bore for clot evacuation. May need CBI (continuous bladder irrigation).';
        }
        else if (isMale && (bph || priorDiff)) {
            size = '16-18 Fr';
            type = 'Coude-tip catheter';
            tips = 'Coude tip navigates prostatic urethra. Insert with tip pointing UP (toward ceiling). If unsuccessful after 2 attempts, call urology.';
        }
        else if (stricture) {
            size = '12-14 Fr';
            type = 'Standard or Coude';
            tips = 'Start small. May need urology for dilation or suprapubic placement.';
        }
        else if (isMale) {
            size = '16 Fr';
            type = 'Standard Foley';
            tips = 'Standard adult male size. Smaller (14 Fr) if prolonged use expected.';
        }
        else {
            size = '14-16 Fr';
            type = 'Standard Foley';
            tips = 'Standard adult female size. 14 Fr adequate for most.';
        }
        return {
            value: size,
            label: type,
            description: `**Recommended Size:** ${size}\n**Catheter Type:** ${type}\n\n**Tips:** ${tips}\n\n**Technique Reminders:**\n• Use sterile technique\n• Adequate lubrication (lidocaine jelly 2% preferred)\n• In males: hold penis perpendicular, advance fully before inflating balloon\n• Confirm urine return before inflating balloon\n• Balloon: 10 mL sterile water (not saline)`,
            colorVar: '--color-primary',
        };
    },
};
export const MED_RETENTION_REFERENCE = {
    id: 'med-retention-reference',
    title: 'Medication-Induced Retention',
    subtitle: 'Drug Reference for AUR',
    description: 'Common medications causing acute urinary retention. Use for medication reconciliation in AUR workup.',
    fields: [
        { name: 'anticholinergic', label: 'Anticholinergics (diphenhydramine, oxybutynin, benztropine, TCAs)', type: 'toggle', points: 3 },
        { name: 'opioids', label: 'Opioids (morphine, oxycodone, fentanyl, tramadol)', type: 'toggle', points: 3 },
        { name: 'sympathomimetics', label: 'Sympathomimetics (pseudoephedrine, phenylephrine)', type: 'toggle', points: 2 },
        { name: 'antihistamines', label: 'First-gen antihistamines (diphenhydramine, chlorpheniramine)', type: 'toggle', points: 2 },
        { name: 'antipsychotics', label: 'Antipsychotics (haloperidol, risperidone, quetiapine)', type: 'toggle', points: 2 },
        { name: 'muscle-relax', label: 'Muscle relaxants (cyclobenzaprine, baclofen)', type: 'toggle', points: 2 },
        { name: 'calcium-ch', label: 'Calcium channel blockers', type: 'toggle', points: 1 },
        { name: 'beta-agonist', label: 'Beta-agonists (albuterol, terbutaline)', type: 'toggle', points: 1 },
        { name: 'anesthetics', label: 'Recent anesthesia/sedation', type: 'toggle', points: 2 },
    ],
    results: [],
    thresholdNote: 'Risk is additive. Elderly males with BPH at highest risk.',
    citations: ['Verhamme KM, et al. Drug-induced urinary retention. Drug Saf. 2008;31:373-388.'],
    computeResult: (values) => {
        const score = Object.values(values).reduce((a, b) => a + (b || 0), 0);
        const meds = [];
        if (values['anticholinergic'])
            meds.push('Anticholinergics');
        if (values['opioids'])
            meds.push('Opioids');
        if (values['sympathomimetics'])
            meds.push('Sympathomimetics');
        if (values['antihistamines'])
            meds.push('Antihistamines');
        if (values['antipsychotics'])
            meds.push('Antipsychotics');
        if (values['muscle-relax'])
            meds.push('Muscle relaxants');
        if (values['calcium-ch'])
            meds.push('CCBs');
        if (values['beta-agonist'])
            meds.push('Beta-agonists');
        if (values['anesthetics'])
            meds.push('Recent anesthesia');
        if (score === 0) {
            return { value: 'No culprits', label: 'Medication Review', description: 'No common retention-causing medications identified. Consider other etiologies.', colorVar: '--color-decision-active' };
        }
        return {
            value: `${meds.length} culprit(s)`,
            label: score >= 4 ? 'High Med Burden' : 'Possible Contributor',
            description: `**Identified medications:**\n${meds.map(m => '• ' + m).join('\n')}\n\n**Management:**\n1. Discontinue or reduce if possible\n2. Substitute alternatives with less anticholinergic burden\n3. Catheterize if in retention\n4. Trial of void (TWOC) after meds cleared\n\n**High-risk combinations:**\n• Opioid + anticholinergic\n• BPH + any culprit medication\n• Elderly + multiple agents`,
            colorVar: score >= 4 ? '--color-danger' : '--color-warning',
        };
    },
};
