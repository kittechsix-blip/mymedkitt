export const DELTA_GAP_CALCULATOR = {
    id: 'delta-gap',
    title: 'Delta Gap (Delta-Delta)',
    subtitle: 'Mixed Metabolic Disorder Detection',
    description: 'Evaluates the proportionality of anion gap increase to bicarbonate decrease. Delta Ratio = (AG − 12) / (24 − HCO3). Detects concurrent non-AG acidosis or metabolic alkalosis.',
    fields: [
        { name: 'ag', label: 'Anion Gap', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
        { name: 'hco3', label: 'Bicarbonate (HCO3−)', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
    ],
    results: [],
    thresholdNote: 'Delta < 1: concurrent non-AG acidosis. Delta 1-2: pure AG acidosis. Delta > 2: concurrent metabolic alkalosis.',
    citations: [
        'Emmett M, Narins RG. Clinical use of the anion gap. Medicine. 1977;56(1):38-54.',
    ],
    computeResult: (values) => {
        const ag = values['ag'] || 0;
        const hco3 = values['hco3'] || 0;
        if (ag <= 0 || hco3 <= 0) {
            return { value: '--', label: 'Enter values', description: 'Enter anion gap and bicarbonate.', colorVar: '--color-text-muted' };
        }
        if (hco3 >= 24) {
            return { value: 'N/A', label: 'No Metabolic Acidosis', description: 'HCO3 is ≥ 24 mEq/L — no metabolic acidosis to assess. The delta gap is only meaningful when HCO3 is below normal.', colorVar: '--color-primary' };
        }
        if (ag <= 12) {
            return { value: 'N/A', label: 'No AG Elevation', description: 'Anion gap is ≤ 12 mEq/L (normal). The delta gap assesses mixed disorders in the setting of an elevated AG acidosis.', colorVar: '--color-primary' };
        }
        const deltaAg = ag - 12;
        const deltaHco3 = 24 - hco3;
        const ratio = Math.round((deltaAg / deltaHco3) * 100) / 100;
        let label;
        let colorVar;
        let interpretation;
        if (ratio < 1) {
            label = 'Concurrent Non-AG Acidosis';
            colorVar = '--color-danger';
            interpretation = 'HCO3 fell MORE than the AG rose. A concurrent hyperchloremic (non-AG) acidosis is present alongside the AG acidosis. Check for diarrhea, RTA, or saline resuscitation.';
        }
        else if (ratio <= 2) {
            label = 'Pure AG Acidosis';
            colorVar = '--color-primary';
            interpretation = 'AG rise is proportional to HCO3 drop. This is a pure anion gap metabolic acidosis without evidence of a concurrent metabolic process.';
        }
        else {
            label = 'Concurrent Metabolic Alkalosis';
            colorVar = '--color-warning';
            interpretation = 'AG rose MORE than HCO3 fell. A concurrent metabolic alkalosis is partially offsetting the acidosis. Look for vomiting, NG suction, or diuretic use.';
        }
        return {
            value: ratio.toFixed(2),
            label,
            description: `ΔAG = ${ag} − 12 = ${deltaAg}\nΔHCO3 = 24 − ${hco3} = ${deltaHco3}\nDelta Ratio = ${deltaAg} / ${deltaHco3} = ${ratio.toFixed(2)}\n\n${interpretation}`,
            colorVar,
        };
    },
};
export const STEWART_SIG_CALCULATOR = {
    id: 'stewart-sig',
    title: 'Stewart SID/SIG Analysis',
    subtitle: 'Simplified Stewart Approach (Story Method)',
    description: 'Quantitative acid-base analysis using strong ion difference (SID), lactate, albumin, and base excess. Decomposes the base excess into its component causes. BE = (Na−Cl−35) + (1−Lactate) + 2.5×(4.2−Albumin) + Other Ions.',
    fields: [
        { name: 'sodium', label: 'Sodium (Na+)', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
        { name: 'chloride', label: 'Chloride (Cl−)', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
        { name: 'lactate', label: 'Lactate', type: 'number', points: 0, valueIsPoints: true, unit: 'mmol/L', description: 'Elevated? See lactic acidosis differential below' },
        { name: 'albumin', label: 'Albumin', type: 'number', points: 0, valueIsPoints: true, unit: 'g/dL', description: 'Normal ~4.0. Low albumin masks anion gap' },
        { name: 'use-bicarb', label: 'I have HCO3 (not BE)', type: 'toggle', points: 0, description: 'Toggle ON to enter bicarbonate instead of base excess' },
        { name: 'be', label: 'Base Excess (BE)', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L', allowNegative: true, description: 'From ABG. Can be negative (e.g., -18)' },
        { name: 'hco3', label: 'Bicarbonate (HCO3)', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L', description: 'If entered, BE is calculated as HCO3 − 24' },
    ],
    results: [],
    thresholdNote: 'SIG > 2: unmeasured anions. SIG ≤ 2: explained by Na-Cl, lactate, albumin. SIG < −2: unmeasured cations.',
    citations: [
        'Story DA. Stewart acid-base: a simplified bedside approach. Anesth Analg. 2016;123(2):511-515.',
        'Stewart PA. Independent and dependent variables of acid-base control. Respir Physiol. 1978;33(1):9-26.',
        'Kraut JA, Madias NE. Lactic acidosis. N Engl J Med. 2014;371(24):2309-2319.',
    ],
    computeResult: (values) => {
        const na = values['sodium'] || 0;
        const cl = values['chloride'] || 0;
        const lactate = values['lactate'] || 0;
        const albumin = values['albumin'] || 0;
        const useBicarb = values['use-bicarb'] || 0;
        const beRaw = values['be'] || 0;
        const hco3 = values['hco3'] || 0;
        // Calculate BE: use HCO3-24 if toggle is on, otherwise use direct BE input
        const be = useBicarb && hco3 > 0 ? hco3 - 24 : beRaw;
        const beSource = useBicarb && hco3 > 0 ? `(calculated: ${hco3} − 24 = ${be})` : '(from ABG)';
        if (na <= 0 || cl <= 0) {
            return { value: '--', label: 'Enter values', description: 'Enter at minimum Na and Cl to begin analysis.', colorVar: '--color-text-muted' };
        }
        const naClEffect = na - cl - 35;
        const lactateEffect = 1 - lactate;
        const albuminEffect = albumin > 0 ? Math.round(2.5 * (4.2 - albumin) * 10) / 10 : 0;
        const sig = Math.round((be - naClEffect - lactateEffect - albuminEffect) * 10) / 10;
        let label;
        let colorVar;
        let sigInterpretation;
        if (Math.abs(sig) <= 2) {
            label = 'No Significant Unmeasured Ions';
            colorVar = '--color-primary';
            sigInterpretation = 'Disturbance is fully explained by Na-Cl, lactate, and albumin.';
        }
        else if (sig > 2) {
            label = 'Unmeasured Anions Present';
            colorVar = '--color-danger';
            sigInterpretation = `SIG > 2: Unmeasured anions detected.\n\n` +
                `DIFFERENTIAL FOR ELEVATED SIG:\n` +
                `• Ketoacids (DKA, AKA, starvation) - check BHB\n` +
                `• Uremia (renal failure) - check BUN/Cr\n` +
                `• Toxic alcohols (methanol, ethylene glycol) - check osmolar gap\n` +
                `• Salicylates - check salicylate level\n` +
                `• D-lactate (short gut, propylene glycol) - standard lactate misses this\n` +
                `• Pyroglutamic acid (chronic acetaminophen + malnutrition)\n` +
                `• 5-oxoproline (acetaminophen metabolite)\n\n` +
                `Next: Check BHB + osmolar gap to narrow differential.`;
        }
        else {
            label = 'Unmeasured Cations';
            colorVar = '--color-warning';
            sigInterpretation = `SIG < −2: Unmeasured cations detected.\n\n` +
                `DIFFERENTIAL FOR NEGATIVE SIG:\n` +
                `• Hypercalcemia\n` +
                `• Hypermagnesemia\n` +
                `• Lithium toxicity\n` +
                `• Myeloma proteins (paraproteins)\n` +
                `• Bromide interference (lab artifact)\n` +
                `• TRIS buffer (post-cardiac surgery)`;
        }
        const naClLabel = naClEffect < 0 ? 'acidosis' : naClEffect > 0 ? 'alkalosis' : 'neutral';
        const lacLabel = lactateEffect < 0 ? 'acidosis' : 'neutral';
        const albLabel = albuminEffect > 0 ? 'alkalosis (hypoalbuminemia)' : albuminEffect < 0 ? 'acidosis (hyperalbuminemia)' : 'neutral';
        // Build lactic acidosis differential if lactate elevated
        let lactateDifferential = '';
        if (lactate > 2) {
            lactateDifferential = `\n\n━━━━━━━━━━━━━━━━━━━━━━\nLACTIC ACIDOSIS DIFFERENTIAL\n━━━━━━━━━━━━━━━━━━━━━━\n` +
                `TYPE A (Hypoperfusion):\n` +
                `• Shock (septic, cardiogenic, hypovolemic)\n` +
                `• Cardiac arrest / severe hypoxia\n` +
                `• Mesenteric ischemia\n` +
                `• Limb ischemia / compartment syndrome\n` +
                `• Severe anemia / CO poisoning\n\n` +
                `TYPE B (No Hypoperfusion):\n` +
                `• Seizures / severe exertion\n` +
                `• Metformin (esp with renal failure)\n` +
                `• Propofol infusion syndrome\n` +
                `• Thiamine deficiency\n` +
                `• Malignancy (Warburg effect)\n` +
                `• Linezolid, NRTIs, propylene glycol\n` +
                `• Liver failure (decreased clearance)\n` +
                `• Beta-agonists (epinephrine, albuterol)\n` +
                `• Cyanide, hydrogen sulfide`;
        }
        return {
            value: `SIG: ${sig}`,
            label,
            description: `━━━ STEWART DECOMPOSITION ━━━\n` +
                `Na−Cl effect: ${na}−${cl}−35 = ${naClEffect > 0 ? '+' : ''}${naClEffect} (${naClLabel})\n` +
                `Lactate effect: 1−${lactate} = ${lactateEffect > 0 ? '+' : ''}${lactateEffect} (${lacLabel})\n` +
                `Albumin effect: 2.5×(4.2−${albumin}) = ${albuminEffect > 0 ? '+' : ''}${albuminEffect} (${albLabel})\n` +
                `Base Excess: ${be > 0 ? '+' : ''}${be} ${beSource}\n\n` +
                `SIG = BE − (Na-Cl effect) − (Lac effect) − (Alb effect)\n` +
                `SIG = ${be} − (${naClEffect > 0 ? '+' : ''}${naClEffect}) − (${lactateEffect > 0 ? '+' : ''}${lactateEffect}) − (${albuminEffect > 0 ? '+' : ''}${albuminEffect}) = ${sig}\n\n` +
                `${sigInterpretation}${lactateDifferential}`,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Epi Infusion Calculator (Anaphylaxis)
// -------------------------------------------------------------------
export const EPI_INFUSION_CALCULATOR = {
    id: 'epi-infusion',
    title: 'Epi Infusion Calculator',
    subtitle: 'IV Epinephrine Infusion Rate for Anaphylaxis',
    description: 'Calculates epinephrine infusion rate (mL/hr) based on desired dose (mcg/min) and concentration. Protocol: Loading 20 mcg/min \u00D7 2 min \u2192 Maintenance 10 mcg/min \u2192 Titrate \u2192 AGGRESSIVELY WEAN.',
    fields: [
        {
            name: 'concentration',
            label: 'Concentration (mcg/mL)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '10 mcg/mL (1 mg in 100 mL NS)', points: 10 },
                { label: '4 mcg/mL (1 mg in 250 mL NS)', points: 4 },
            ],
        },
        {
            name: 'dose',
            label: 'Desired Dose (mcg/min)',
            type: 'number',
            points: 0,
        },
    ],
    results: [],
    thresholdNote: 'Protocol: Loading 20 mcg/min \u00D7 2 min \u2192 Maintenance 10 mcg/min \u2192 Titrate \u2192 AGGRESSIVELY WEAN after resolution.\nDo NOT give 1 mg IV push to patients with a pulse.',
    citations: [
        'Farkas J. PulmCrit \u2014 How to use IV epinephrine for anaphylaxis. EMCrit/PulmCrit. 2019.',
        'Brown SGA, et al. Insect sting anaphylaxis; prospective evaluation of treatment with IV adrenaline. Emerg Med J. 2004;21(2):149-154.',
    ],
    computeResult: (values) => {
        const conc = values['concentration'] || 10;
        const dose = values['dose'] || 0;
        if (dose <= 0) {
            return {
                value: '--',
                label: 'Enter desired dose',
                description: 'Enter desired mcg/min to calculate infusion rate.\n\nTypical ranges:\n\u2022 Loading: 20 mcg/min\n\u2022 Maintenance: 5-15 mcg/min\n\u2022 Peri-arrest bolus: 20-50 mcg IV push',
                colorVar: '--color-text-muted',
            };
        }
        const mlPerHr = Math.round((dose / conc) * 60 * 10) / 10;
        const mlPerMin = Math.round((dose / conc) * 10) / 10;
        let label;
        let colorVar;
        if (dose <= 5) {
            label = 'Low Dose (weaning range)';
            colorVar = '--color-decision-active';
        }
        else if (dose <= 15) {
            label = 'Standard Maintenance';
            colorVar = '--color-warning';
        }
        else {
            label = 'High / Loading Dose';
            colorVar = '--color-danger';
        }
        return {
            value: mlPerHr + ' mL/hr',
            label: label,
            description: dose + ' mcg/min at ' + conc + ' mcg/mL = ' + mlPerMin + ' mL/min = ' + mlPerHr + ' mL/hr\n\nProtocol reminder:\n\u2022 Loading: 20 mcg/min \u00D7 2 min (~40 mcg)\n\u2022 Maintenance: 10 mcg/min\n\u2022 Peri-arrest: 20-50 mcg IV push\n\u2022 AGGRESSIVELY WEAN after resolution',
            colorVar: colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Push-Dose Pressors Quick Cards
// -------------------------------------------------------------------
export const PDP_EPI_QUICK_CARD = {
    id: 'pdp-epi-quick',
    title: 'Push-Dose Epinephrine',
    subtitle: 'Quick Dosing Card',
    description: 'Rapid reference for push-dose epinephrine preparation and dosing.',
    fields: [],
    results: [],
    thresholdNote: '',
    citations: [
        'Weingart S. EMCrit Podcast 6 & 205 - Push-Dose Pressors. EMCrit.',
        'Acquisto NM, et al. Push-Dose Pressors in the ED. ACEP Now. 2021.',
    ],
    computeResult: () => ({
        value: 'READY',
        label: 'Push-Dose Epinephrine',
        description: '**PREPARATION (EMCrit Method):**\n\n' +
            '1. Take **10 mL syringe** with **9 mL NS**\n' +
            '2. Draw **1 mL from cardiac epi amp** (1:10,000 = 100 mcg/mL)\n' +
            '3. Mix well\n\n' +
            '**RESULT:** 10 mL at **10 mcg/mL** (1:100,000)\n\n' +
            '---\n\n' +
            '**DOSING:**\n\n' +
            '| Dose | Volume | Frequency |\n' +
            '|------|--------|----------|\n' +
            '| 5-10 mcg | 0.5-1 mL | q1-5 min |\n' +
            '| 10-20 mcg | 1-2 mL | q1-5 min |\n\n' +
            '**Onset:** <1 minute | **Duration:** 5-10 minutes\n\n' +
            '---\n\n' +
            '**KEY SAFETY:**\n' +
            '- NEVER give 1 mg (cardiac arrest dose) to patient with pulse\n' +
            '- LABEL SYRINGE CLEARLY\n' +
            '- Safe for peripheral IV at this concentration\n' +
            '- This = same concentration as lido w/ epi (1:100,000)\n\n' +
            '**PREFERRED for most situations** (provides alpha + beta effects)',
        colorVar: '--color-primary',
    }),
};
export const PDP_PHENYL_QUICK_CARD = {
    id: 'pdp-phenyl-quick',
    title: 'Push-Dose Phenylephrine',
    subtitle: 'Quick Dosing Card',
    description: 'Rapid reference for push-dose phenylephrine preparation and dosing.',
    fields: [],
    results: [],
    thresholdNote: '',
    citations: [
        'Weingart S. EMCrit Podcast 6 & 205 - Push-Dose Pressors. EMCrit.',
        'Acquisto NM, et al. Push-Dose Pressors in the ED. ACEP Now. 2021.',
    ],
    computeResult: () => ({
        value: 'READY',
        label: 'Push-Dose Phenylephrine',
        description: '**PREPARATION (EMCrit Method):**\n\n' +
            '1. Draw **1 mL phenylephrine** from vial (10 mg/mL)\n' +
            '2. Inject into **100 mL NS bag**\n' +
            '3. Mix well by inverting\n' +
            '4. Draw into syringe for use\n\n' +
            '**RESULT:** 100 mL at **100 mcg/mL**\n\n' +
            '---\n\n' +
            '**DOSING:**\n\n' +
            '| Dose | Volume | Frequency |\n' +
            '|------|--------|----------|\n' +
            '| 50-100 mcg | 0.5-1 mL | q3-5 min |\n' +
            '| 100-200 mcg | 1-2 mL | q3-5 min |\n\n' +
            '**Onset:** <1 minute | **Duration:** 5-20 minutes\n\n' +
            '---\n\n' +
            '**KEY POINTS:**\n' +
            '- **Pure alpha agonist** (vasoconstriction only)\n' +
            '- NO chronotropy, NO inotropy\n' +
            '- May cause **reflex bradycardia**\n' +
            '- Higher mixing error potential than epi\n\n' +
            '**BEST FOR:**\n' +
            '- Hypotension + tachycardia (rapid AFib, SVT)\n' +
            '- Pure vasodilation with preserved cardiac output\n\n' +
            '**AVOID IF:**\n' +
            '- Bradycardia\n' +
            '- Low cardiac output / cardiogenic component',
        colorVar: '--color-warning',
    }),
};
export const ECMO_RESP_SCORE_CALCULATOR = {
    id: 'ecmo-resp-score',
    title: 'RESP Score',
    subtitle: 'Respiratory ECMO Survival Prediction',
    description: 'RESP score predicts survival for VV-ECMO in respiratory failure.',
    fields: [
        { name: 'age', label: 'Age', type: 'select', points: 0, selectOptions: [
                { label: '18-49', points: 0 },
                { label: '50-59', points: -2 },
                { label: '≥60', points: -3 },
            ] },
        { name: 'immunocompromised', label: 'Immunocompromised', type: 'toggle', points: -2 },
        { name: 'mv-days', label: 'MV before ECMO', type: 'select', points: 0, selectOptions: [
                { label: '<48 hours', points: 3 },
                { label: '48h - 7 days', points: 1 },
                { label: '>7 days', points: 0 },
            ] },
        { name: 'diagnosis', label: 'Diagnosis Group', type: 'select', points: 0, selectOptions: [
                { label: 'Viral pneumonia', points: 3 },
                { label: 'Bacterial pneumonia', points: 3 },
                { label: 'Asthma', points: 11 },
                { label: 'Trauma/burn', points: 3 },
                { label: 'Aspiration pneumonitis', points: 5 },
                { label: 'Other acute respiratory failure', points: 1 },
                { label: 'Nonrespiratory/chronic respiratory failure', points: 0 },
            ] },
        { name: 'cns', label: 'CNS dysfunction', type: 'toggle', points: -7 },
        { name: 'acidosis', label: 'Acute non-pulmonary organ failure', type: 'toggle', points: -3 },
        { name: 'nmb', label: 'Neuromuscular blockade pre-ECMO', type: 'toggle', points: 1 },
        { name: 'no', label: 'Nitric oxide pre-ECMO', type: 'toggle', points: -1 },
        { name: 'bicarb', label: 'Bicarbonate pre-ECMO', type: 'toggle', points: -2 },
        { name: 'arrest', label: 'Cardiac arrest pre-ECMO', type: 'toggle', points: -2 },
        { name: 'pip', label: 'PIP ≥42 cmH2O', type: 'toggle', points: 0 },
    ],
    results: [
        { min: -Infinity, max: -6, label: 'Class V', risk: '~18% survival', mortality: 'Very high risk', colorVar: '--color-danger' },
        { min: -6, max: -2, label: 'Class IV', risk: '~33% survival', mortality: 'High risk', colorVar: '--color-danger' },
        { min: -2, max: 3, label: 'Class III', risk: '~50% survival', mortality: 'Moderate risk', colorVar: '--color-warning' },
        { min: 3, max: 6, label: 'Class II', risk: '~67% survival', mortality: 'Intermediate', colorVar: '--color-warning' },
        { min: 6, max: Infinity, label: 'Class I', risk: '~92% survival', mortality: 'Good prognosis', colorVar: '--color-primary' },
    ],
    thresholdNote: 'Score ranges -22 to +15. Higher = better survival.',
    citations: ['Schmidt M, et al. Predicting survival after ECMO for severe ARDS: the RESP score. Am J Respir Crit Care Med. 2014;189(11):1374-1382.'],
};
export const ECMO_SAVE_SCORE_CALCULATOR = {
    id: 'ecmo-save-score',
    title: 'SAVE Score',
    subtitle: 'VA-ECMO Survival Prediction',
    description: 'SAVE score predicts survival for VA-ECMO in cardiogenic shock.',
    fields: [
        { name: 'age', label: 'Age', type: 'select', points: 0, selectOptions: [
                { label: '18-38', points: 7 },
                { label: '39-52', points: 4 },
                { label: '53-62', points: 3 },
                { label: '≥63', points: 0 },
            ] },
        { name: 'weight', label: 'Weight', type: 'select', points: 0, selectOptions: [
                { label: '<65 kg', points: 1 },
                { label: '65-89 kg', points: 2 },
                { label: '≥90 kg', points: 0 },
            ] },
        { name: 'diagnosis', label: 'Diagnosis', type: 'select', points: 0, selectOptions: [
                { label: 'Myocarditis', points: 3 },
                { label: 'Refractory VT/VF', points: 2 },
                { label: 'Post heart/lung transplant', points: 3 },
                { label: 'Congenital heart disease', points: -3 },
                { label: 'Other', points: 0 },
            ] },
        { name: 'organ-failure', label: 'Acute organ failure', type: 'select', points: 0, selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Liver failure', points: -3 },
                { label: 'CNS dysfunction', points: -3 },
                { label: 'Renal failure', points: -3 },
                { label: 'Multiple organ failure', points: -6 },
            ] },
        { name: 'mv', label: 'Mechanical ventilation duration', type: 'select', points: 0, selectOptions: [
                { label: '<10 hours', points: 0 },
                { label: '11-29 hours', points: -2 },
                { label: '≥30 hours', points: -4 },
            ] },
        { name: 'arrest', label: 'Pre-ECMO cardiac arrest', type: 'toggle', points: -2 },
        { name: 'pulse', label: 'Diastolic BP ≥40', type: 'toggle', points: 3 },
        { name: 'bicarb', label: 'HCO3 <15', type: 'toggle', points: -3 },
    ],
    results: [
        { min: -Infinity, max: -10, label: 'Class V', risk: '~18% survival', mortality: 'Very high risk', colorVar: '--color-danger' },
        { min: -10, max: -5, label: 'Class IV', risk: '~30% survival', mortality: 'High risk', colorVar: '--color-danger' },
        { min: -5, max: 0, label: 'Class III', risk: '~42% survival', mortality: 'Moderate risk', colorVar: '--color-warning' },
        { min: 0, max: 5, label: 'Class II', risk: '~58% survival', mortality: 'Intermediate', colorVar: '--color-warning' },
        { min: 5, max: Infinity, label: 'Class I', risk: '~75% survival', mortality: 'Favorable', colorVar: '--color-primary' },
    ],
    thresholdNote: 'Use to counsel families and set expectations.',
    citations: ['Schmidt M, et al. Predicting survival after VA-ECMO for refractory cardiogenic shock: the SAVE score. Eur Heart J. 2015;36(33):2246-2256.'],
};
export const ECMO_MURRAY_SCORE_CALCULATOR = {
    id: 'ecmo-murray-score',
    title: 'Murray Score',
    subtitle: 'Lung Injury Score',
    description: 'Murray score assesses severity of acute lung injury. Score ≥3 is severe (ECMO consideration).',
    fields: [
        { name: 'pf', label: 'PaO2/FiO2 ratio', type: 'select', points: 0, selectOptions: [
                { label: '≥300', points: 0 },
                { label: '225-299', points: 1 },
                { label: '175-224', points: 2 },
                { label: '100-174', points: 3 },
                { label: '<100', points: 4 },
            ] },
        { name: 'cxr', label: 'CXR quadrants with consolidation', type: 'select', points: 0, selectOptions: [
                { label: 'None', points: 0 },
                { label: '1 quadrant', points: 1 },
                { label: '2 quadrants', points: 2 },
                { label: '3 quadrants', points: 3 },
                { label: '4 quadrants', points: 4 },
            ] },
        { name: 'peep', label: 'PEEP (cmH2O)', type: 'select', points: 0, selectOptions: [
                { label: '≤5', points: 0 },
                { label: '6-8', points: 1 },
                { label: '9-11', points: 2 },
                { label: '12-14', points: 3 },
                { label: '≥15', points: 4 },
            ] },
        { name: 'compliance', label: 'Lung Compliance (mL/cmH2O)', type: 'select', points: 0, selectOptions: [
                { label: '≥80', points: 0 },
                { label: '60-79', points: 1 },
                { label: '40-59', points: 2 },
                { label: '20-39', points: 3 },
                { label: '<20', points: 4 },
            ] },
    ],
    results: [
        { min: -Infinity, max: 1, label: 'Mild', risk: 'Mild lung injury', mortality: 'Continue conventional therapy', colorVar: '--color-primary' },
        { min: 1, max: 2.5, label: 'Moderate', risk: 'Moderate lung injury', mortality: 'Optimize conventional therapy', colorVar: '--color-warning' },
        { min: 2.5, max: Infinity, label: 'Severe', risk: 'Severe lung injury', mortality: 'Consider ECMO if failing', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Murray ≥3 with reversible cause = ECMO candidate if failing conventional therapy.',
    citations: ['Murray JF, et al. An expanded definition of ARDS. Am Rev Respir Dis. 1988;138(3):720-723.'],
};
export const ECMO_CANNULA_SIZE_CALCULATOR = {
    id: 'ecmo-cannula-size',
    title: 'Cannula Sizing',
    subtitle: 'ECMO Cannulation Guide',
    description: 'Cannula size selection based on patient size and target flow.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg' },
        { name: 'mode', label: 'ECMO Mode', type: 'select', points: 0, selectOptions: [
                { label: 'VV-ECMO', points: 1 },
                { label: 'VA-ECMO', points: 2 },
            ] },
    ],
    results: [],
    thresholdNote: 'Target flow: VV 60-80 mL/kg/min; VA 50-70 mL/kg/min.',
    citations: ['ELSO Guidelines. Extracorporeal Life Support Organization. 2021.'],
    computeResult: (values) => {
        const weight = values['weight'] || 70;
        const mode = values['mode'] || 1;
        const targetFlow = mode === 1 ? Math.round(weight * 70) : Math.round(weight * 60);
        const targetFlowLPM = Math.round(targetFlow / 1000 * 10) / 10;
        let drainage = '';
        let returnC = '';
        if (mode === 1) {
            // VV-ECMO
            if (weight < 50) {
                drainage = '21-23 Fr';
                returnC = '17-19 Fr';
            }
            else if (weight < 80) {
                drainage = '23-25 Fr';
                returnC = '19-21 Fr';
            }
            else {
                drainage = '25-27 Fr';
                returnC = '21-23 Fr';
            }
            return {
                value: `D: ${drainage}`,
                label: 'VV-ECMO Cannulation',
                description: `**Target Flow:** ${targetFlowLPM} L/min (${targetFlow} mL/min)\n\n**Drainage (femoral):** ${drainage}\n**Return (IJ):** ${returnC}\n\n**Alternative: Dual-lumen cannula (Avalon)**\n- 27-31 Fr depending on size\n- Single IJ cannulation\n- Reduces recirculation\n\n**Insertion Tips:**\n- Ultrasound-guided\n- Confirm wire in IVC/SVC fluoroscopically\n- TEE for positioning dual-lumen`,
                colorVar: '--color-warning',
            };
        }
        // VA-ECMO
        if (weight < 50) {
            drainage = '21-23 Fr';
            returnC = '15-17 Fr';
        }
        else if (weight < 80) {
            drainage = '23-25 Fr';
            returnC = '17-19 Fr';
        }
        else {
            drainage = '25-29 Fr';
            returnC = '19-21 Fr';
        }
        return {
            value: `D: ${drainage}`,
            label: 'VA-ECMO Cannulation',
            description: `**Target Flow:** ${targetFlowLPM} L/min (${targetFlow} mL/min)\n\n**Drainage (femoral vein):** ${drainage}\n**Return (femoral artery):** ${returnC}\n**Distal perfusion:** 6-8 Fr\n\n**CRITICAL:**\n- ALWAYS place distal perfusion cannula\n- Monitor leg perfusion continuously\n- Consider NIRS monitoring\n\n**Arterial cannula sizing:**\n- Rule of 3: (femoral artery diameter - 3) = max Fr\n- Leave room for distal perfusion\n\n**Central VA if needed:**\n- RA drainage, aortic return\n- Surgical approach`,
            colorVar: '--color-danger',
        };
    },
};
// -------------------------------------------------------------------
// ROX Index Calculator (HFNC)
// -------------------------------------------------------------------
export const ROX_INDEX_CALCULATOR = {
    id: 'rox-index',
    title: 'ROX Index',
    subtitle: 'HFNC Failure Prediction',
    description: 'Predicts risk of HFNC failure requiring intubation. Calculate at 2, 6, and 12 hours after HFNC initiation.',
    fields: [
        { name: 'spo2', label: 'SpO₂', type: 'number', valueIsPoints: true, points: 0, unit: '%', description: 'Oxygen saturation (%)' },
        { name: 'fio2', label: 'FiO₂', type: 'number', valueIsPoints: true, points: 0, unit: '%', description: 'Fraction of inspired oxygen (%)' },
        { name: 'rr', label: 'Respiratory Rate', type: 'number', valueIsPoints: true, points: 0, unit: '/min', description: 'Breaths per minute' },
    ],
    results: [],
    thresholdNote: 'ROX ≥4.88 at 12h: Low risk of failure. ROX <3.85: High risk. 3.85-4.88: Gray zone (33% intubation rate).',
    citations: [
        'Roca O, et al. Predicting success of high-flow nasal cannula in pneumonia patients with hypoxemic respiratory failure: The utility of the ROX index. J Crit Care. 2016;35:200-205.',
        'Roca O, et al. An index combining respiratory rate and oxygenation to predict outcome of nasal high-flow therapy. Am J Respir Crit Care Med. 2019;199(11):1368-1376.',
    ],
    computeResult: (values) => {
        const spo2 = values['spo2'] || 0;
        const fio2 = values['fio2'] || 0;
        const rr = values['rr'] || 0;
        if (spo2 === 0 || fio2 === 0 || rr === 0) {
            return { value: '--', label: 'Incomplete', description: 'Enter all values to calculate ROX Index', colorVar: '--color-text-muted' };
        }
        const fio2Decimal = fio2 > 1 ? fio2 / 100 : fio2;
        const rox = (spo2 / fio2Decimal) / rr;
        const roxRounded = rox.toFixed(2);
        if (rox >= 4.88) {
            return { value: roxRounded, label: 'Low Risk', description: 'ROX ≥4.88: ~80% PPV for HFNC success. Continue HFNC with monitoring.', colorVar: '--color-primary' };
        }
        else if (rox >= 3.85) {
            return { value: roxRounded, label: 'Gray Zone', description: 'ROX 3.85-4.88: ~33% intubation rate. Close monitoring, reassess in 2h.', colorVar: '--color-warning' };
        }
        else {
            return { value: roxRounded, label: 'High Risk', description: 'ROX <3.85: High risk of HFNC failure. Consider escalation to NIV or intubation.', colorVar: '--color-danger' };
        }
    },
};
// -------------------------------------------------------------------
// COPD Severity Calculator (Rome Classification)
// -------------------------------------------------------------------
export const COPD_SEVERITY_CALCULATOR = {
    id: 'copd-severity',
    title: 'COPD Exacerbation Severity',
    subtitle: 'Rome Classification',
    description: 'Stratifies COPD exacerbation severity to guide treatment intensity (bronchodilators, steroids, NIV, ICU).',
    fields: [
        { name: 'spo2', label: 'SpO₂', type: 'number', points: 0, unit: '%', description: 'Oxygen saturation on room air' },
        { name: 'rr', label: 'Respiratory Rate', type: 'number', points: 0, unit: '/min', description: 'Breaths per minute' },
        { name: 'hr', label: 'Heart Rate', type: 'number', points: 0, unit: '/min', description: 'Beats per minute' },
        { name: 'accessory', label: 'Accessory muscle use', type: 'toggle', points: 0, description: 'Visible use of accessory respiratory muscles' },
        { name: 'ams', label: 'Altered mental status', type: 'toggle', points: 0, description: 'Confusion, lethargy, or somnolence' },
        { name: 'unstable', label: 'Hemodynamic instability', type: 'toggle', points: 0, description: 'Hypotension or shock' },
    ],
    results: [],
    thresholdNote: 'Mild: outpatient. Moderate: ED treatment + observation. Severe: BiPAP or intubation.',
    citations: [
        'GOLD 2024 Report. Global Strategy for the Diagnosis, Management, and Prevention of COPD.',
        'Celli BR, et al. An official American Thoracic Society/European Respiratory Society statement: research questions in COPD. Eur Respir J. 2015;45(4):879-905.',
        'Wedzicha JA, et al. Management of COPD exacerbations: European Respiratory Society/American Thoracic Society guideline. Eur Respir J. 2017;49(3):1600791.',
    ],
    computeResult: (values) => {
        const spo2 = values['spo2'] || 100;
        const rr = values['rr'] || 0;
        const hr = values['hr'] || 0;
        const accessory = values['accessory'] || 0;
        const ams = values['ams'] || 0;
        const unstable = values['unstable'] || 0;
        // Severe criteria
        if (spo2 < 88 || rr > 30 || ams === 1 || unstable === 1) {
            return {
                value: 'Severe',
                label: 'Severe Exacerbation',
                description: 'Immediate BiPAP. Consider intubation if AMS, fatigue, or hemodynamic instability. ICU admission.',
                colorVar: '--color-danger'
            };
        }
        // Moderate criteria
        if ((spo2 >= 88 && spo2 <= 92) || (rr >= 24 && rr <= 30) || accessory === 1) {
            return {
                value: 'Moderate',
                label: 'Moderate Exacerbation',
                description: 'SABA+SAMA nebs, prednisone 40mg x5d, consider antibiotics if purulent sputum. Observe in ED.',
                colorVar: '--color-warning'
            };
        }
        // Mild
        if (spo2 > 92 && rr < 24 && hr < 95) {
            return {
                value: 'Mild',
                label: 'Mild Exacerbation',
                description: 'Increase SABA, oral prednisone 40mg x5d, outpatient management with close follow-up.',
                colorVar: '--color-primary'
            };
        }
        return { value: 'Assess', label: 'Enter Values', description: 'Enter vital signs to determine severity', colorVar: '--color-text-muted' };
    },
};
// -------------------------------------------------------------------
// Anthonisen Criteria Calculator (COPD Antibiotics)
// -------------------------------------------------------------------
export const ANTHONISEN_CRITERIA_CALCULATOR = {
    id: 'anthonisen-criteria',
    title: 'Anthonisen Criteria',
    subtitle: 'COPD Antibiotic Decision',
    description: 'Determines need for antibiotics in COPD exacerbation based on 3 cardinal symptoms. Antibiotics indicated for Type I or purulent sputum.',
    fields: [
        { name: 'dyspnea', label: 'Increased dyspnea', type: 'toggle', points: 1, description: 'Worsening shortness of breath from baseline' },
        { name: 'sputum-volume', label: 'Increased sputum volume', type: 'toggle', points: 1, description: 'More sputum production than usual' },
        { name: 'sputum-purulence', label: 'Increased sputum purulence', type: 'toggle', points: 1, description: 'Change to yellow/green sputum' },
    ],
    results: [
        { min: 3, max: Infinity, label: 'Type I', risk: 'Severe - Antibiotics Indicated', mortality: 'All 3 cardinal symptoms. Give antibiotics.', colorVar: '--color-danger' },
        { min: 2, max: 3, label: 'Type II', risk: 'Moderate - Consider Antibiotics', mortality: '2 of 3 symptoms. Antibiotics if purulent sputum.', colorVar: '--color-warning' },
        { min: 1, max: 2, label: 'Type III', risk: 'Mild - No Antibiotics', mortality: '1 symptom only. No antibiotics unless high risk.', colorVar: '--color-primary' },
        { min: 0, max: 1, label: 'Not AECOPD', risk: 'Consider Alternative Diagnosis', mortality: '0 symptoms. Likely not acute exacerbation.', colorVar: '--color-text-muted' },
    ],
    thresholdNote: 'Type I (all 3) or Type II with purulent sputum: azithromycin or doxycycline x5 days.',
    citations: [
        'Anthonisen NR, et al. Antibiotic therapy in exacerbations of chronic obstructive pulmonary disease. Ann Intern Med. 1987;106(2):196-204.',
        'GOLD 2024 Report. Global Strategy for the Diagnosis, Management, and Prevention of COPD.',
    ],
};
// -------------------------------------------------------------------
// BiPAP Titration Guide (COPD)
// -------------------------------------------------------------------
export const BIPAP_TITRATION_CALCULATOR = {
    id: 'bipap-titration',
    title: 'BiPAP Settings for COPD',
    subtitle: 'NIV Titration Guide',
    description: 'Starting settings and titration targets for BiPAP in COPD exacerbation. Adjust based on patient comfort and gas exchange.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', valueIsPoints: true, points: 0, unit: 'kg', description: 'For tidal volume estimation' },
        { name: 'pco2', label: 'Baseline PaCO2', type: 'number', valueIsPoints: true, points: 0, unit: 'mmHg', description: 'From ABG if available' },
        { name: 'rr', label: 'Respiratory Rate', type: 'number', valueIsPoints: true, points: 0, unit: '/min', description: 'Current RR' },
    ],
    results: [],
    thresholdNote: 'Start 10/5, target iPAP 18-20. FiO2 for SpO2 88-92%. Check ABG at 1-2h.',
    citations: [
        'Rochwerg B, et al. Official ERS/ATS clinical practice guidelines: noninvasive ventilation for acute respiratory failure. Eur Respir J. 2017;50(2):1602426.',
        'EMCrit IBCC - AECOPD chapter. PulmCrit 2024.',
    ],
    computeResult: (values) => {
        const weight = values['weight'] || 70;
        const targetTv = Math.round(weight * 6);
        return {
            value: '10/5 → 18-20/8',
            label: 'BiPAP Settings',
            description: `**STARTING:** iPAP 10, ePAP 5 cm H2O\n\n**TARGET:** iPAP 18-20, ePAP 6-8 cm H2O\n\n**TARGET VT:** ${targetTv}-${Math.round(weight * 8)} mL (6-8 mL/kg)\n\n**FIO2:** Titrate for SpO2 88-92%\n\n**BACKUP RATE:** 10-12/min\n\n**REASSESS IN 1-2H:** If no improvement (RR still >25, pH worsening), consider intubation`,
            colorVar: '--color-primary'
        };
    },
};
// -------------------------------------------------------------------
// Aortic Emergency Tools
// -------------------------------------------------------------------
export const ADD_RS_CALCULATOR = {
    id: 'add-rs',
    title: 'ADD-RS Calculator',
    subtitle: 'Aortic Dissection Detection Risk Score',
    description: 'Risk stratification for acute aortic syndrome. Used with D-dimer to guide imaging.',
    fields: [
        { name: 'conditions', label: 'High-risk conditions', type: 'toggle', points: 1, description: 'Marfan, family hx aortic disease, known valve/aneurysm, prior aortic surgery' },
        { name: 'pain', label: 'High-risk pain features', type: 'toggle', points: 1, description: 'Abrupt onset, severe intensity, ripping/tearing quality' },
        { name: 'exam', label: 'High-risk exam findings', type: 'toggle', points: 1, description: 'Pulse deficit, BP differential >20, neuro deficit, new AI murmur, shock' },
    ],
    results: [
        { min: 2, max: Infinity, label: 'High Risk', risk: 'ADD-RS ≥2', mortality: 'Immediate CTA. Do NOT use D-dimer to rule out.', colorVar: '--color-danger' },
        { min: 1, max: 2, label: 'Intermediate', risk: 'ADD-RS = 1', mortality: 'D-dimer <500 ng/mL rules out with ~99% sensitivity.', colorVar: '--color-warning' },
        { min: 0, max: 1, label: 'Low Risk', risk: 'ADD-RS = 0', mortality: 'D-dimer <500 ng/mL rules out with 99.9% sensitivity.', colorVar: '--color-primary' },
    ],
    thresholdNote: 'ADD-RS 0-1 + D-dimer <500: Sens 98.9-99.9% for ruling out AAS.',
    citations: [
        'Nazerian P, et al. Diagnostic Accuracy of the ADD-RS Plus D-Dimer for AAS: ADvISED Study. Circulation. 2018;137(3):250-258.',
    ],
};
export const AORTIC_ANTI_IMPULSE_CALCULATOR = {
    id: 'aortic-anti-impulse',
    title: 'Anti-Impulse Targets',
    subtitle: 'Hemodynamic Goals for Dissection',
    description: 'Target HR and BP for aortic dissection to reduce wall stress and prevent propagation.',
    fields: [
        { name: 'hr', label: 'Current Heart Rate', type: 'number', points: 0, valueIsPoints: true, unit: 'bpm' },
        { name: 'sbp', label: 'Current SBP (highest arm)', type: 'number', points: 0, valueIsPoints: true, unit: 'mmHg' },
    ],
    results: [],
    thresholdNote: 'BETA-BLOCKER FIRST, then vasodilator. Never vasodilator alone (reflex tachycardia).',
    citations: [
        'Farkas J. Aortic Dissection. IBCC/EMCrit. 2025.',
        '2022 ACC/AHA Aortic Disease Guidelines.',
    ],
    computeResult: (values) => {
        const hr = values['hr'] || 0;
        const sbp = values['sbp'] || 0;
        if (hr <= 0 && sbp <= 0)
            return { value: '--', label: 'Enter vitals', description: 'Enter current HR and SBP.', colorVar: '--color-text-muted' };
        let hrStatus = '';
        let sbpStatus = '';
        let colorVar = '--color-primary';
        const targetHR = '60-70 bpm';
        const targetSBP = '100-120 mmHg';
        if (hr > 70) {
            hrStatus = 'HR ' + hr + ' > target. Increase beta-blocker.';
            colorVar = '--color-warning';
        }
        else if (hr >= 60) {
            hrStatus = 'HR ' + hr + ' at target.';
        }
        else if (hr > 0) {
            hrStatus = 'HR ' + hr + ' < target. May decrease beta-blocker if symptomatic bradycardia.';
        }
        if (sbp > 120) {
            sbpStatus = 'SBP ' + sbp + ' > target. Add vasodilator (nicardipine) AFTER HR controlled.';
            colorVar = '--color-warning';
        }
        else if (sbp >= 100) {
            sbpStatus = 'SBP ' + sbp + ' at target.';
        }
        else if (sbp > 0) {
            sbpStatus = 'SBP ' + sbp + ' < target. Assess perfusion. May need pressors if hypotensive dissection.';
            colorVar = '--color-danger';
        }
        const onTarget = hr >= 60 && hr <= 70 && sbp >= 100 && sbp <= 120;
        if (onTarget)
            colorVar = '--color-primary';
        return {
            value: onTarget ? 'At Goal' : 'Adjust Therapy',
            label: 'Anti-Impulse Status',
            description: 'TARGETS:\n• HR: ' + targetHR + '\n• SBP: ' + targetSBP + '\n\nCURRENT STATUS:\n• ' + hrStatus + '\n• ' + sbpStatus + '\n\nBETA-BLOCKER OPTIONS:\n• Esmolol: 500 mcg/kg load, 50-200 mcg/kg/min (preferred - titratable)\n• Labetalol: 20-80 mg IV q10min\n\nVASODILATOR (after HR controlled):\n• Nicardipine: 5 mg/hr, titrate by 2.5 mg/hr q5-15min',
            colorVar,
        };
    },
};
export const AORTIC_TYPE_GUIDE_CALCULATOR = {
    id: 'aortic-type-guide',
    title: 'Stanford Type A vs B',
    subtitle: 'Classification & Management',
    description: 'Quick reference for Stanford classification and initial management approach.',
    fields: [
        { name: 'ascending', label: 'Ascending aorta involved', type: 'toggle', points: 2, description: 'Proximal to left subclavian artery' },
        { name: 'descending', label: 'Descending aorta only', type: 'toggle', points: 1, description: 'Distal to left subclavian, no ascending involvement' },
    ],
    results: [
        { min: 2, max: Infinity, label: 'Type A', risk: 'SURGICAL EMERGENCY', mortality: 'Emergent cardiothoracic surgery. Mortality 1-2%/hour untreated. 50% dead at 48h without surgery.', colorVar: '--color-danger' },
        { min: 1, max: 2, label: 'Type B', risk: 'Usually Medical Management', mortality: 'Anti-impulse therapy. Surgery only if complicated (malperfusion, rupture, refractory).', colorVar: '--color-warning' },
        { min: 0, max: 1, label: 'Uncertain', risk: 'Classify by CTA', mortality: 'Obtain definitive imaging to classify before management decisions.', colorVar: '--color-info' },
    ],
    thresholdNote: 'Type A = any ascending involvement = surgery. Type B = descending only = usually medical.',
    citations: [
        '2022 ACC/AHA Aortic Disease Guidelines. Circulation. 2022;146(24):e334-e482.',
    ],
};
export const AAA_PERMISSIVE_HYPOTENSION_CALCULATOR = {
    id: 'aaa-permissive-hypotension',
    title: 'AAA Resuscitation',
    subtitle: 'Permissive Hypotension Targets',
    description: 'Target resuscitation parameters for ruptured AAA. Permissive hypotension preserves tamponade.',
    fields: [
        { name: 'sbp', label: 'Current SBP', type: 'number', points: 0, valueIsPoints: true, unit: 'mmHg' },
        { name: 'conscious', label: 'Patient conscious', type: 'toggle', points: 0, description: 'Responding to commands' },
    ],
    results: [],
    thresholdNote: 'Target SBP 70-90 mmHg. Avoid crystalloid - use blood products 1:1:1.',
    citations: [
        'Houston Methodist Ruptured AAA Guidelines. Methodist DeBakey Cardiovasc J. 2024.',
        'Holcomb JB, et al. PROPPR Trial. JAMA. 2015;313(5):471-482.',
    ],
    computeResult: (values) => {
        const sbp = values['sbp'] || 0;
        const conscious = values['conscious'] || 0;
        if (sbp <= 0)
            return { value: '--', label: 'Enter SBP', description: 'Enter current systolic BP.', colorVar: '--color-text-muted' };
        let status = '';
        let colorVar = '--color-primary';
        if (sbp > 90) {
            status = 'SBP ' + sbp + ' mmHg is ABOVE target.\n\nDo NOT aggressively resuscitate to normal BP.\nMay disrupt tamponade and precipitate free rupture.';
            colorVar = '--color-warning';
        }
        else if (sbp >= 70) {
            status = 'SBP ' + sbp + ' mmHg is AT TARGET.\n\nMaintain permissive hypotension.\nProceed to OR.';
            colorVar = '--color-primary';
        }
        else {
            status = 'SBP ' + sbp + ' mmHg is BELOW target.\n\nActivate MTP. Give blood products.\nAVOID crystalloid.\nConsider endovascular balloon if available.';
            colorVar = '--color-danger';
        }
        const consciousNote = conscious ? 'Patient is conscious - good prognostic sign.' : 'Patient unconscious - concerning for severe shock.';
        return {
            value: sbp >= 70 && sbp <= 90 ? 'At Target' : 'Off Target',
            label: 'Permissive Hypotension',
            description: 'TARGET: SBP 70-90 mmHg while maintaining consciousness\n\n' + status + '\n\n' + consciousNote + '\n\nRESUSCITATION:\n• Type O-neg blood for profound shock\n• MTP: 1:1:1 pRBC:FFP:Plt\n• AVOID crystalloid (dilutes clotting, hypothermia)\n• Keep warm (>36°C)\n• AVOID intubation if possible',
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// HFNC Tools (adding to existing ROX)
// -------------------------------------------------------------------
export const HFNC_SETTINGS_CALCULATOR = {
    id: 'hfnc-settings',
    title: 'HFNC Initial Settings',
    subtitle: 'Flow & FiO2 Guide',
    description: 'Starting settings for high-flow nasal cannula therapy by indication.',
    fields: [
        {
            name: 'indication',
            label: 'Select indication',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Hypoxemic Respiratory Failure', points: 1 },
                { label: 'COPD / Hypercapnic', points: 2 },
                { label: 'Post-Extubation', points: 3 },
                { label: 'Pre-Oxygenation (Intubation)', points: 4 },
                { label: 'Pulmonary Edema / CHF', points: 5 },
                { label: 'Pneumonia', points: 6 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Start high, wean down. Higher flow = more dead space washout = less WOB.',
    citations: [
        'Frat JP, et al. High-flow oxygen through nasal cannula in acute hypoxemic respiratory failure (FLORALI). N Engl J Med. 2015;372(23):2185-2196.',
    ],
    computeResult: (values) => {
        const indication = values.indication || 0;
        const settings = {
            1: {
                title: 'HYPOXEMIC RESPIRATORY FAILURE',
                flow: '50-60 L/min',
                fio2: '100% initially, wean to SpO2 92-96%',
                temp: '37°C (may decrease if uncomfortable)',
                notes: 'Start at max flow, titrate FiO2 down as tolerated. ROX index to monitor for failure.',
            },
            2: {
                title: 'COPD / HYPERCAPNIC',
                flow: '30-40 L/min (start lower)',
                fio2: 'Titrate to SpO2 88-92%',
                temp: '37°C',
                notes: 'Lower flow reduces dead space washout, preserving hypercapnic drive. Monitor for CO2 retention.',
            },
            3: {
                title: 'POST-EXTUBATION',
                flow: '50-60 L/min',
                fio2: 'Start at prior vent FiO2, wean',
                temp: '37°C',
                notes: 'Reduces reintubation risk. Continue for 24-48h post-extubation in high-risk patients.',
            },
            4: {
                title: 'PRE-OXYGENATION',
                flow: '60 L/min (maximum)',
                fio2: '100%',
                temp: '37°C',
                notes: 'Leave on during intubation attempt. Provides apneic oxygenation. Extends safe apnea time.',
            },
            5: {
                title: 'PULMONARY EDEMA / CHF',
                flow: '40-60 L/min',
                fio2: 'Titrate to SpO2 92-96%',
                temp: '37°C',
                notes: 'HFNC provides modest PEEP effect (~3-5 cmH2O at 60 L/min). Consider NIV if no improvement.',
            },
            6: {
                title: 'PNEUMONIA',
                flow: '50-60 L/min',
                fio2: '100% initially, titrate down',
                temp: '37°C',
                notes: 'Monitor ROX index closely. COVID/viral pneumonia may have delayed deterioration.',
            },
        };
        if (indication === 0) {
            return {
                value: '—',
                label: 'Select an Indication',
                description: 'Choose a clinical indication above to see recommended HFNC settings.',
                colorVar: '--color-muted',
            };
        }
        const s = settings[indication];
        return {
            value: s.flow.split(' ')[0],
            label: s.title,
            description: `**Flow Rate:** ${s.flow}\n\n**FiO2:** ${s.fio2}\n\n**Temperature:** ${s.temp}\n\n**Clinical Notes:**\n${s.notes}`,
            colorVar: '--color-primary',
        };
    },
};
export const HFNC_ESCALATION_CALCULATOR = {
    id: 'hfnc-escalation',
    title: 'HFNC Failure Criteria',
    subtitle: 'When to Escalate',
    description: 'Signs of HFNC failure requiring escalation to NIV or intubation.',
    fields: [
        { name: 'rr', label: 'RR >30 on max settings', type: 'toggle', points: 2 },
        { name: 'accessory', label: 'Accessory muscle use', type: 'toggle', points: 1 },
        { name: 'spo2', label: 'SpO2 <90% on FiO2 100%', type: 'toggle', points: 2 },
        { name: 'rox', label: 'ROX index <3.85 at 2-6h', type: 'toggle', points: 2 },
        { name: 'ams', label: 'Altered mental status', type: 'toggle', points: 3 },
    ],
    results: [
        { min: 4, max: Infinity, label: 'FAILING', risk: 'Intubation Likely', mortality: 'HFNC failing. Prepare for intubation. NIV may bridge.', colorVar: '--color-danger' },
        { min: 2, max: 4, label: 'CONCERNING', risk: 'Monitor Closely', mortality: 'Re-assess in 30-60 min. Consider NIV trial. Low threshold to escalate.', colorVar: '--color-warning' },
        { min: 0, max: 2, label: 'Adequate', risk: 'Continue HFNC', mortality: 'Responding appropriately. Continue current therapy. Serial reassessment.', colorVar: '--color-primary' },
    ],
    thresholdNote: 'ROX index <3.85 at 2, 6, or 12 hours predicts HFNC failure. Do not delay intubation.',
    citations: [
        'Roca O, et al. Predicting success of high-flow nasal cannula in pneumonia patients with hypoxemic respiratory failure: The ROX index. J Crit Care. 2016;35:200-205.',
    ],
};
// -------------------------------------------------------------------
// Oxygen Delivery Settings Calculator (with interactive sliders)
// -------------------------------------------------------------------
export const OXYGEN_SETTINGS_CALCULATOR = {
    id: 'oxygen-settings',
    title: 'Oxygen Device Settings',
    subtitle: 'Flow, FiO2 & Pressure Configuration',
    description: 'Configure settings for any oxygen delivery device. Select device type, then adjust settings with sliders.',
    fields: [],
    results: [],
    thresholdNote: 'Titrate to target SpO2: 92-96% (general), 88-92% (COPD). Higher flow = more dead space washout.',
    citations: [
        'Kallstrom TJ. AARC Clinical Practice Guideline: Oxygen Therapy for Adults. Respir Care. 2002;47(6):717-720.',
        'Rochwerg B, et al. Official ERS/ATS Guidelines: NIV for Acute Respiratory Failure. Eur Respir J. 2017.',
    ],
    customRender: (container, onUpdate) => {
        // Device configurations
        const devices = {
            nc: {
                name: 'Nasal Cannula',
                controls: [
                    { id: 'flow', label: 'Flow Rate', unit: 'L/min', min: 1, max: 6, step: 1, default: 2 },
                ],
                fio2Formula: (v) => `~${24 + (v.flow - 1) * 4}%`,
                notes: 'Each 1 L/min ≈ +4% FiO2 (estimate). Max 6 L/min for comfort.',
            },
            mask: {
                name: 'Simple Mask',
                controls: [
                    { id: 'flow', label: 'Flow Rate', unit: 'L/min', min: 5, max: 10, step: 1, default: 6 },
                ],
                fio2Formula: (v) => `~${35 + (v.flow - 5) * 4}%`,
                notes: 'Minimum 5 L/min to prevent CO2 rebreathing. FiO2 35-55%.',
            },
            nrb: {
                name: 'Non-Rebreather',
                controls: [
                    { id: 'flow', label: 'Flow Rate', unit: 'L/min', min: 10, max: 15, step: 1, default: 15 },
                ],
                fio2Formula: () => '60-90%',
                notes: 'Keep reservoir bag ≥1/3 full. Always use 10-15 L/min.',
            },
            venturi: {
                name: 'Venturi Mask',
                controls: [
                    { id: 'fio2', label: 'FiO2', unit: '%', min: 24, max: 60, step: 4, default: 28 },
                ],
                notes: 'Color-coded adapters: Blue=24%, Yellow=28%, White=31%, Green=35%, Pink=40%, Orange=50-60%.',
            },
            hfnc: {
                name: 'High-Flow Nasal Cannula',
                controls: [
                    { id: 'flow', label: 'Flow Rate', unit: 'L/min', min: 20, max: 70, step: 5, default: 50 },
                    { id: 'fio2', label: 'FiO2', unit: '%', min: 21, max: 100, step: 5, default: 60 },
                ],
                notes: 'PEEP ~1 cmH2O per 10 L/min (mouth closed). Start 50 L/min, wean FiO2 first.',
            },
            cpap: {
                name: 'CPAP',
                controls: [
                    { id: 'pressure', label: 'Pressure', unit: 'cmH2O', min: 5, max: 20, step: 1, default: 8 },
                    { id: 'fio2', label: 'FiO2', unit: '%', min: 21, max: 100, step: 5, default: 100 },
                ],
                notes: 'Start 5-8 cmH2O, titrate up. Best for CHF, OSA, atelectasis.',
            },
            bipap: {
                name: 'BiPAP',
                controls: [
                    { id: 'ipap', label: 'IPAP', unit: 'cmH2O', min: 8, max: 30, step: 2, default: 12 },
                    { id: 'epap', label: 'EPAP', unit: 'cmH2O', min: 4, max: 15, step: 1, default: 5 },
                    { id: 'fio2', label: 'FiO2', unit: '%', min: 21, max: 100, step: 5, default: 100 },
                    { id: 'rate', label: 'Backup Rate', unit: '/min', min: 0, max: 20, step: 2, default: 10 },
                ],
                notes: 'PS = IPAP - EPAP. ↑IPAP for ventilation (CO2). ↑EPAP for oxygenation. Best for COPD, hypercapnic failure.',
            },
        };
        let selectedDevice = 'hfnc';
        let currentValues = {};
        // Styles
        const sliderStyles = `
      .o2-device-selector { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
      .o2-device-btn { flex: 1 1 calc(33% - 8px); min-width: 90px; padding: 10px 8px; border: 2px solid var(--color-border); border-radius: 8px; background: var(--color-surface); color: var(--color-text); font-size: 13px; font-weight: 500; cursor: pointer; text-align: center; transition: all 0.2s; }
      .o2-device-btn.active { border-color: var(--color-primary); background: var(--color-primary); color: #fff; }
      .o2-slider-group { margin-bottom: 16px; }
      .o2-slider-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
      .o2-slider-label { font-weight: 600; color: var(--color-text); font-size: 14px; }
      .o2-slider-value { font-size: 18px; font-weight: 700; color: var(--color-primary); min-width: 70px; text-align: right; }
      .o2-slider { -webkit-appearance: none; width: 100%; height: 8px; border-radius: 4px; background: var(--color-border); outline: none; }
      .o2-slider::-webkit-slider-thumb { -webkit-appearance: none; width: 28px; height: 28px; border-radius: 50%; background: var(--color-primary); cursor: pointer; border: 3px solid #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.3); }
      .o2-slider::-moz-range-thumb { width: 28px; height: 28px; border-radius: 50%; background: var(--color-primary); cursor: pointer; border: 3px solid #fff; }
      .o2-output-card { background: var(--color-surface-elevated); border-radius: 12px; padding: 16px; margin-top: 16px; border: 1px solid var(--color-border); }
      .o2-output-title { font-size: 16px; font-weight: 700; color: var(--color-text); margin-bottom: 8px; }
      .o2-output-settings { font-size: 14px; color: var(--color-text); line-height: 1.6; }
      .o2-output-fio2 { font-size: 15px; font-weight: 600; color: var(--color-primary); margin: 8px 0; }
      .o2-output-notes { font-size: 13px; color: var(--color-text-muted); margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--color-border); }
    `;
        // Inject styles
        const styleEl = document.createElement('style');
        styleEl.textContent = sliderStyles;
        container.appendChild(styleEl);
        // Device selector
        const selectorDiv = document.createElement('div');
        selectorDiv.className = 'o2-device-selector';
        Object.entries(devices).forEach(([key, dev]) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'o2-device-btn' + (key === selectedDevice ? ' active' : '');
            btn.textContent = dev.name;
            btn.onclick = () => {
                selectedDevice = key;
                selectorDiv.querySelectorAll('.o2-device-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                buildSliders();
                updateOutput();
            };
            selectorDiv.appendChild(btn);
        });
        container.appendChild(selectorDiv);
        // Sliders container
        const slidersDiv = document.createElement('div');
        slidersDiv.id = 'o2-sliders';
        container.appendChild(slidersDiv);
        // Output card
        const outputDiv = document.createElement('div');
        outputDiv.className = 'o2-output-card';
        container.appendChild(outputDiv);
        function buildSliders() {
            slidersDiv.innerHTML = '';
            currentValues = {};
            const dev = devices[selectedDevice];
            dev.controls.forEach(ctrl => {
                currentValues[ctrl.id] = ctrl.default;
                const group = document.createElement('div');
                group.className = 'o2-slider-group';
                const header = document.createElement('div');
                header.className = 'o2-slider-header';
                const label = document.createElement('span');
                label.className = 'o2-slider-label';
                label.textContent = ctrl.label;
                const valueSpan = document.createElement('span');
                valueSpan.className = 'o2-slider-value';
                valueSpan.id = `o2-val-${ctrl.id}`;
                valueSpan.textContent = `${ctrl.default} ${ctrl.unit}`;
                header.appendChild(label);
                header.appendChild(valueSpan);
                group.appendChild(header);
                const slider = document.createElement('input');
                slider.type = 'range';
                slider.className = 'o2-slider';
                slider.min = String(ctrl.min);
                slider.max = String(ctrl.max);
                slider.step = String(ctrl.step);
                slider.value = String(ctrl.default);
                slider.oninput = () => {
                    const val = parseFloat(slider.value);
                    currentValues[ctrl.id] = val;
                    valueSpan.textContent = `${val} ${ctrl.unit}`;
                    updateOutput();
                };
                group.appendChild(slider);
                slidersDiv.appendChild(group);
            });
        }
        function updateOutput() {
            const dev = devices[selectedDevice];
            let settingsStr = dev.controls.map(c => `**${c.label}:** ${currentValues[c.id]} ${c.unit}`).join(' · ');
            let fio2Str = '';
            if (dev.fio2Formula) {
                fio2Str = `<div class="o2-output-fio2">Estimated FiO2: ${dev.fio2Formula(currentValues)}</div>`;
            }
            // BiPAP pressure support calculation
            let psStr = '';
            if (selectedDevice === 'bipap') {
                const ps = currentValues.ipap - currentValues.epap;
                psStr = `<div class="o2-output-fio2">Pressure Support: ${ps} cmH2O</div>`;
            }
            outputDiv.innerHTML = `
        <div class="o2-output-title">${dev.name} Settings</div>
        <div class="o2-output-settings">${settingsStr}</div>
        ${fio2Str}
        ${psStr}
        <div class="o2-output-notes">${dev.notes}</div>
      `;
            // Trigger update for calculator result (not used for scoring, just for tracking)
            onUpdate({ device: Object.keys(devices).indexOf(selectedDevice), ...currentValues });
        }
        // Initialize
        buildSliders();
        updateOutput();
    },
    computeResult: () => ({
        value: '—',
        label: 'Settings Configured',
        description: 'Use the sliders above to configure your device settings.',
        colorVar: '--color-primary',
    }),
};
// -------------------------------------------------------------------
// Heat Stroke Calculators
// -------------------------------------------------------------------
export const HEAT_INDEX_CALCULATOR = {
    id: 'heat-index',
    title: 'Heat Index Calculator',
    subtitle: 'Apparent Temperature',
    description: 'Calculates the apparent temperature (what it "feels like") based on air temperature and relative humidity. Used to assess heat risk.',
    fields: [
        { name: 'temp', label: 'Air Temperature', type: 'number', valueIsPoints: true, points: 0, unit: '°F' },
        { name: 'humidity', label: 'Relative Humidity', type: 'number', valueIsPoints: true, points: 0, unit: '%' },
    ],
    results: [],
    thresholdNote: 'Heat index >103°F (39.4°C) = HIGH risk. >125°F = EXTREME danger.',
    citations: [
        'National Weather Service Heat Index Chart. NOAA.',
    ],
    computeResult: (values) => {
        const T = values.temp || 0;
        const R = values.humidity || 0;
        if (T < 80 || R < 0) {
            return {
                value: '—',
                label: 'Enter Values',
                description: 'Enter air temperature (≥80°F) and relative humidity to calculate heat index.',
                colorVar: '--color-muted',
            };
        }
        // Rothfusz regression equation
        const HI = -42.379 + 2.04901523 * T + 10.14333127 * R
            - 0.22475541 * T * R - 0.00683783 * T * T - 0.05481717 * R * R
            + 0.00122874 * T * T * R + 0.00085282 * T * R * R - 0.00000199 * T * T * R * R;
        const hiRounded = Math.round(HI);
        const hiCelsius = Math.round((HI - 32) * 5 / 9);
        let risk;
        let colorVar;
        let description;
        if (HI >= 130) {
            risk = 'EXTREME DANGER';
            colorVar = '--color-danger';
            description = '**Heat stroke highly likely**\n\nCease all outdoor activities. Immediate cooling required for any heat exposure.';
        }
        else if (HI >= 105) {
            risk = 'DANGER';
            colorVar = '--color-danger';
            description = '**Heat cramps and heat exhaustion likely**\n**Heat stroke possible**\n\nLimit exertion. Take breaks in shade/AC every 15-20 min. Aggressive hydration.';
        }
        else if (HI >= 90) {
            risk = 'EXTREME CAUTION';
            colorVar = '--color-warning';
            description = '**Heat cramps and heat exhaustion possible**\n\nReduce exertion intensity. Frequent hydration breaks. Monitor for symptoms.';
        }
        else {
            risk = 'CAUTION';
            colorVar = '--color-primary';
            description = 'Fatigue possible with prolonged exposure. Standard hydration precautions.';
        }
        return {
            value: `${hiRounded}°F (${hiCelsius}°C)`,
            label: risk,
            description,
            colorVar,
        };
    },
};
export const COOLING_RATE_CALCULATOR = {
    id: 'cooling-rate',
    title: 'Cooling Rate Monitor',
    subtitle: 'Heat Stroke Cooling',
    description: 'Track cooling rate in heat stroke. Target: cool to 39°C (102.2°F) within 30 minutes. Goal cooling rate: ≥0.15°C/min.',
    fields: [
        { name: 'startTemp', label: 'Starting Core Temp', type: 'number', valueIsPoints: true, points: 0, unit: '°C' },
        { name: 'currentTemp', label: 'Current Core Temp', type: 'number', valueIsPoints: true, points: 0, unit: '°C' },
        { name: 'minutes', label: 'Elapsed Time', type: 'number', valueIsPoints: true, points: 0, unit: 'min' },
    ],
    results: [],
    thresholdNote: 'STOP active cooling at 39°C (102.2°F) to prevent overshoot hypothermia.',
    citations: [
        'Bouchama A, et al. Heat Stroke. N Engl J Med. 2002;346:1978-1988.',
    ],
    computeResult: (values) => {
        const start = values.startTemp || 0;
        const current = values.currentTemp || 0;
        const minutes = values.minutes || 0;
        if (start < 38 || minutes <= 0) {
            return {
                value: '—',
                label: 'Enter Values',
                description: 'Enter starting temp (≥38°C), current temp, and elapsed time to calculate cooling rate.',
                colorVar: '--color-muted',
            };
        }
        const tempDrop = start - current;
        const rate = tempDrop / minutes;
        const rateDisplay = rate.toFixed(3);
        // Estimate time to target
        const targetTemp = 39;
        const remainingDrop = current - targetTemp;
        const estMinutes = remainingDrop > 0 && rate > 0 ? Math.round(remainingDrop / rate) : 0;
        let status;
        let colorVar;
        let guidance;
        if (current <= 39) {
            status = 'TARGET REACHED';
            colorVar = '--color-primary';
            guidance = '**STOP active cooling now!**\n\nRisk of overshoot hypothermia. Passive rewarming if temp drops below 38°C. Continue monitoring.';
        }
        else if (rate >= 0.15) {
            status = 'ADEQUATE COOLING';
            colorVar = '--color-primary';
            guidance = `**Rate: ${rateDisplay}°C/min (goal ≥0.15)**\n\nContinue current cooling method. Estimated ${estMinutes} min to target.\n\n**Monitor for:**\n• Shivering (treat with benzos)\n• Hypoglycemia\n• Electrolyte shifts`;
        }
        else if (rate > 0) {
            status = 'SLOW COOLING';
            colorVar = '--color-warning';
            guidance = `**Rate: ${rateDisplay}°C/min (below goal)**\n\n**Escalate cooling:**\n• Add cold water immersion if not started\n• Ice packs to axillae, groin, neck\n• Cold IV fluids\n• Consider peritoneal or bladder lavage`;
        }
        else {
            status = 'NOT COOLING';
            colorVar = '--color-danger';
            guidance = '**No temperature decrease!**\n\n**Immediate escalation needed:**\n• Verify rectal probe placement\n• Cold water immersion (gold standard)\n• Consider ECMO for refractory cases';
        }
        return {
            value: `${rateDisplay}°C/min`,
            label: status,
            description: guidance,
            colorVar,
        };
    },
};
export const RHABDO_RISK_CALCULATOR = {
    id: 'rhabdo-risk',
    title: 'Rhabdo Risk in Heat Stroke',
    subtitle: 'Exertional vs Classic',
    description: 'Assess rhabdomyolysis risk in heat stroke. Exertional heat stroke has much higher rhabdo risk than classic.',
    fields: [
        { name: 'type', label: 'Heat Stroke Type', type: 'select', points: 0, selectOptions: [
                { label: 'Classic (elderly, heat wave)', points: 1 },
                { label: 'Exertional (athlete, laborer)', points: 2 },
            ] },
        { name: 'ck', label: 'Initial CK >5000', type: 'toggle', points: 2 },
        { name: 'oliguria', label: 'Oliguria/anuria', type: 'toggle', points: 3 },
        { name: 'darkUrine', label: 'Dark/cola-colored urine', type: 'toggle', points: 2 },
        { name: 'acidosis', label: 'Metabolic acidosis', type: 'toggle', points: 2 },
    ],
    results: [],
    thresholdNote: 'Up to 25% of exertional heat stroke develops rhabdomyolysis vs <5% classic.',
    citations: [
        'Leon LR, Bouchama A. Heat stroke. Compr Physiol. 2015;5(2):611-647.',
    ],
    computeResult: (values) => {
        const type = values.type || 0;
        const ck = values.ck || 0;
        const oliguria = values.oliguria || 0;
        const darkUrine = values.darkUrine || 0;
        const acidosis = values.acidosis || 0;
        const score = (type === 2 ? 3 : 0) + ck + oliguria + darkUrine + acidosis;
        if (type === 0) {
            return {
                value: '—',
                label: 'Select Type',
                description: 'Select heat stroke type (classic vs exertional) to assess rhabdo risk.',
                colorVar: '--color-muted',
            };
        }
        let risk;
        let colorVar;
        let management;
        if (score >= 7 || oliguria) {
            risk = 'HIGH RISK';
            colorVar = '--color-danger';
            management = '**Rhabdomyolysis highly likely or present**\n\n**Management:**\n• Aggressive IVF: 1-2 L/hr initially, then 200-500 mL/hr\n• Target UOP 200-300 mL/hr\n• Serial CK, BMP, urinalysis\n• Watch for compartment syndrome\n• Nephrology consult if AKI developing';
        }
        else if (score >= 4 || type === 2) {
            risk = 'MODERATE RISK';
            colorVar = '--color-warning';
            management = '**Significant rhabdo risk (especially if exertional)**\n\n**Management:**\n• IVF: 500 mL/hr, adjust for UOP\n• Check CK, BMP, UA now and q6h\n• Monitor for dark urine\n• Goal UOP >100-200 mL/hr\n• Low threshold for escalation';
        }
        else {
            risk = 'LOWER RISK';
            colorVar = '--color-primary';
            management = '**Classic heat stroke — lower rhabdo risk**\n\n**Still recommended:**\n• Baseline CK and UA\n• Standard IV hydration\n• Monitor for complications\n• Recheck CK if symptoms develop';
        }
        return {
            value: risk,
            label: `Risk Score: ${score}`,
            description: management,
            colorVar,
        };
    },
};
export const HEAT_STROKE_FLUID_CALCULATOR = {
    id: 'fluid-calculator',
    title: 'Heat Stroke Fluid Calculator',
    subtitle: 'Resuscitation Guidance',
    description: 'Calculate initial fluid resuscitation for heat stroke. Balance between adequate perfusion and avoiding fluid overload.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg' },
        { name: 'hypotension', label: 'Hypotensive (SBP <90)', type: 'toggle', points: 0 },
        { name: 'rhabdo', label: 'Rhabdomyolysis present', type: 'toggle', points: 0 },
        { name: 'cardiac', label: 'Cardiac history/CHF risk', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Cold crystalloid (4°C) adds cooling benefit. Avoid rapid fluid boluses in elderly/cardiac patients.',
    citations: [
        'Epstein Y, Yanovich R. Heatstroke. N Engl J Med. 2019;380:2449-2459.',
    ],
    computeResult: (values) => {
        const weight = values.weight || 0;
        const hypotension = values.hypotension || 0;
        const rhabdo = values.rhabdo || 0;
        const cardiac = values.cardiac || 0;
        if (weight <= 0) {
            return {
                value: '—',
                label: 'Enter Weight',
                description: 'Enter patient weight to calculate fluid recommendations.',
                colorVar: '--color-muted',
            };
        }
        let initialBolus;
        let maintenance;
        let target;
        let cautions;
        let colorVar = '--color-primary';
        if (hypotension) {
            initialBolus = `**Initial:** 1-2L cold NS rapidly, then reassess`;
            colorVar = '--color-danger';
        }
        else {
            initialBolus = `**Initial:** 500-1000 mL cold NS over 30-60 min`;
        }
        if (rhabdo) {
            maintenance = `**Rhabdo protocol:** 200-500 mL/hr (up to 1-2 L/hr initially)`;
            target = `**Target UOP:** 200-300 mL/hr (3-4 mL/kg/hr)`;
        }
        else {
            maintenance = `**Maintenance:** 150-250 mL/hr (adjust for UOP)`;
            target = `**Target UOP:** 0.5-1 mL/kg/hr (${Math.round(weight * 0.5)}-${weight} mL/hr)`;
        }
        if (cardiac) {
            cautions = '**CAUTION:** CHF risk\n• Smaller boluses (250-500 mL)\n• Frequent lung auscultation\n• Consider early vasopressors if persistently hypotensive\n• Lower threshold for CVP/echo guidance';
            colorVar = '--color-warning';
        }
        else {
            cautions = '**Monitor for:**\n• Volume overload (crackles, JVD)\n• Electrolyte shifts (K+, Na+, Phos)\n• Compartment syndrome (especially with rhabdo)';
        }
        return {
            value: rhabdo ? 'High Volume' : 'Standard',
            label: hypotension ? 'Hypotensive Resuscitation' : 'Fluid Guidance',
            description: `${initialBolus}\n\n${maintenance}\n\n${target}\n\n${cautions}`,
            colorVar,
        };
    },
};
export const HEAT_DISCHARGE_SAFETY_CALCULATOR = {
    id: 'heat-discharge-safe',
    title: 'Heat Illness Discharge Safety',
    subtitle: 'Environmental Hyperthermia Checklist',
    description: 'Systematic checklist to assess safety of ED discharge for heat exhaustion/environmental hyperthermia. ALL criteria must be met.',
    fields: [
        { name: 'temp-normal', label: 'Core temp <38°C (100.4°F) × 2 readings 30 min apart', type: 'toggle', points: 1 },
        { name: 'mental-status', label: 'Normal mental status (alert, oriented, appropriate)', type: 'toggle', points: 1 },
        { name: 'vitals-stable', label: 'Hemodynamically stable (HR <100, BP normal, no orthostatics)', type: 'toggle', points: 1 },
        { name: 'tolerating-po', label: 'Tolerating oral fluids without nausea/vomiting', type: 'toggle', points: 1 },
        { name: 'symptoms-resolved', label: 'Symptoms resolved/improving (no weakness, dizziness, headache)', type: 'toggle', points: 1 },
        { name: 'observation', label: 'Observed ≥2-4 hours post-cooling with stable vitals', type: 'toggle', points: 1 },
        { name: 'labs-normal', label: 'Labs normal (if obtained): electrolytes, Cr, CK <1000', type: 'toggle', points: 1 },
        { name: 'safe-environment', label: 'Safe environment to return to (A/C or cool space)', type: 'toggle', points: 1 },
        { name: 'reliable-followup', label: 'Reliable follow-up (able to return if worsening)', type: 'toggle', points: 1 },
        { name: 'low-risk-comorbid', label: 'No high-risk comorbidities (not elderly/cardiac/alone)', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'ALL 10 criteria must be met for safe discharge. If ANY criteria not met → ADMIT.',
    citations: [
        'Wilderness Medical Society Clinical Practice Guidelines for the Prevention and Treatment of Heat Illness: 2019 Update. Wilderness Environ Med. 2019;30(4S):S33-S46.',
        'Epstein Y, Yanovich R. Heatstroke. N Engl J Med. 2019;380(25):2449-2459.',
    ],
    computeResult: (values) => {
        const criteria = [
            values['temp-normal'],
            values['mental-status'],
            values['vitals-stable'],
            values['tolerating-po'],
            values['symptoms-resolved'],
            values['observation'],
            values['labs-normal'],
            values['safe-environment'],
            values['reliable-followup'],
            values['low-risk-comorbid'],
        ];
        const metCriteria = criteria.filter(c => c === 1).length;
        const totalCriteria = 10;
        if (metCriteria === totalCriteria) {
            return {
                value: '✓ ALL MET',
                label: 'Safe for Discharge',
                description: `**All 10 discharge criteria met**\n\n**Discharge Instructions:**\n• Rest in cool environment × 24-48 hours\n• Avoid strenuous activity × 48-72 hours\n• Hydrate aggressively (electrolyte drinks)\n• Return to ED immediately if:\n  - Fever returns or temp >100.4°F\n  - Confusion, dizziness, weakness\n  - Unable to keep fluids down\n  - Dark urine or decreased urination\n  - Severe headache, chest pain\n\n**Follow-up:**\n• PCP in 3-5 days for recheck\n• Gradual return to activity over 1 week\n• Avoid heat exposure during heat wave`,
                colorVar: '--color-primary',
            };
        }
        else if (metCriteria >= 7) {
            const missing = totalCriteria - metCriteria;
            return {
                value: `${metCriteria}/${totalCriteria}`,
                label: 'Consider Observation',
                description: `**${missing} criteria not met**\n\n**Consider:**\n• Extended ED observation (additional 2-4 hours)\n• Address reversible issues:\n  - Give more time for temp normalization\n  - Trial additional oral fluids\n  - Reassess vitals after rehydration\n  - Contact social work for housing/cooling resources\n\n**If criteria still not met after extended observation → ADMIT**\n\n**High-risk factors requiring admission:**\n• Persistent tachycardia or orthostatic hypotension\n• Unable to tolerate PO\n• Temperature rebound >38°C\n• Elderly, homeless, or heat wave without A/C\n• Abnormal labs (AKI, hyperkalemia, elevated CK)`,
                colorVar: '--color-warning',
            };
        }
        else {
            const missing = totalCriteria - metCriteria;
            return {
                value: `${metCriteria}/${totalCriteria}`,
                label: 'ADMIT',
                description: `**${missing} criteria not met → ADMISSION REQUIRED**\n\n**Common reasons for admission:**\n• Persistent hyperthermia or temp rebound\n• Hemodynamic instability\n• Unable to tolerate oral intake\n• High-risk social situation (elderly, homeless, no A/C during heat wave)\n• Abnormal labs suggesting organ dysfunction\n• Concern for progression to heat stroke\n\n**Level of care:**\n• Telemetry/step-down if stable but requires monitoring\n• ICU if any organ dysfunction, persistent hypotension, or altered mental status\n\n**Monitoring:**\n• Serial temps q2-4h × 24h\n• Repeat labs: CMP, CK q12h\n• Continue oral/IV hydration\n• Watch for delayed complications (AKI, rhabdo, hepatic injury)`,
                colorVar: '--color-danger',
            };
        }
    },
};
export const SMART_COP_CALCULATOR = {
    id: 'smart-cop',
    title: 'SMART-COP',
    subtitle: 'Severe CAP — ICU/IRVS Prediction',
    description: 'Predicts need for intensive respiratory or vasopressor support (IRVS) in CAP. Better discriminates ICU need than CURB-65 or PSI. Score ≥3 = consider ICU; ≥5 = high IRVS risk.',
    fields: [
        { name: 'sbp', label: 'S — Systolic BP <90 mmHg', type: 'toggle', points: 2, description: 'Hypotension' },
        { name: 'multilobar', label: 'M — Multilobar infiltrates on CXR', type: 'toggle', points: 1, description: 'More than one lobe involved' },
        { name: 'albumin', label: 'A — Albumin <3.5 g/dL', type: 'toggle', points: 1, description: 'Hypoalbuminemia' },
        { name: 'rr', label: 'R — Respiratory rate (age-adjusted)', type: 'select', points: 0, description: '≤50 years: ≥25/min  |  >50 years: ≥30/min', selectOptions: [
                { label: 'Below age-threshold', points: 0 },
                { label: 'At/above age-threshold (≥25 if ≤50y; ≥30 if >50y)', points: 1 },
            ] },
        { name: 'tachy', label: 'T — Tachycardia ≥125/min', type: 'toggle', points: 1, description: 'Heart rate ≥125' },
        { name: 'confusion', label: 'C — Confusion (new-onset)', type: 'toggle', points: 1, description: 'New altered mental status' },
        { name: 'oxygen', label: 'O — Oxygenation (age-adjusted)', type: 'select', points: 0, description: '≤50 years: PaO2 <70 or SpO2 ≤93% or PaO2/FiO2 <333  |  >50 years: PaO2 <60 or SpO2 ≤90% or PaO2/FiO2 <250', selectOptions: [
                { label: 'Normal oxygenation', points: 0 },
                { label: 'Low oxygenation (age-adjusted threshold)', points: 2 },
            ] },
        { name: 'ph', label: 'P — Arterial pH <7.35', type: 'toggle', points: 2, description: 'Acidemia' },
    ],
    results: [
        { min: -Infinity, max: 1, label: 'SMART-COP 0', risk: 'Very Low Risk', mortality: 'IRVS risk: <1%. Standard ward care.', colorVar: '--color-primary' },
        { min: 1, max: 3, label: 'SMART-COP 1-2', risk: 'Low Risk', mortality: 'IRVS risk: ~3%. Standard ward care; monitor for progression.', colorVar: '--color-primary' },
        { min: 3, max: 5, label: 'SMART-COP 3-4', risk: 'Moderate Risk', mortality: 'IRVS risk: ~13%. Consider step-down/monitored bed; ICU consultation reasonable.', colorVar: '--color-warning' },
        { min: 5, max: 7, label: 'SMART-COP 5-6', risk: 'High Risk', mortality: 'IRVS risk: ~33%. ICU admission strongly recommended.', colorVar: '--color-danger' },
        { min: 7, max: Infinity, label: 'SMART-COP ≥7', risk: 'Very High Risk', mortality: 'IRVS risk: >65%. ICU mandatory; aggressive resuscitation; consider early intubation.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'SMART-COP ≥3 → consider ICU. Predicts INTENSIVE RESPIRATORY OR VASOPRESSOR SUPPORT (IRVS), not mortality directly. Use alongside CURB-65/PSI for disposition: CURB-65/PSI for admission, SMART-COP for ICU triage. SMRT-CO (without ABG variables) acceptable when blood gas unavailable.',
    citations: [
        'Charles PG, et al. SMART-COP: a tool for predicting the need for intensive respiratory or vasopressor support in community-acquired pneumonia. Clin Infect Dis. 2008;47(3):375-384.',
        'Metlay JP, et al. ATS/IDSA Guideline. Am J Respir Crit Care Med. 2019;200(7):e45-e67.',
    ],
};
// =====================================================================
// NEUROGENIC SHOCK CALCULATORS
// =====================================================================
export const NEURO_SHOCK_DDX_CALCULATOR = {
    id: 'neuro-shock-ddx',
    title: 'Shock Type DDx',
    subtitle: 'Neurogenic vs hypovolemic',
    description: 'Differentiate neurogenic shock from other shock types based on clinical findings.',
    fields: [
        {
            name: 'hr',
            label: 'Heart rate response to hypotension',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Tachycardia (HR >100)', points: 0 },
                { label: 'Normal or inappropriate (HR 60-100)', points: 1 },
                { label: 'Bradycardia (HR <60)', points: 2 },
            ],
        },
        {
            name: 'skin',
            label: 'Skin findings',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Cool, pale, clammy (poor perfusion)', points: 0 },
                { label: 'Warm, dry, pink (vasodilation)', points: 1 },
            ],
        },
        {
            name: 'spine',
            label: 'Spinal injury level',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No spinal injury identified', points: 0 },
                { label: 'T7 or below', points: 0 },
                { label: 'T6 or above', points: 1 },
                { label: 'Cervical spine', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Neurogenic shock requires injury at T6 or above. Always rule out hemorrhage first.',
    citations: [
        'EMCrit IBCC. Traumatic Spinal Cord Injury. 2025.',
    ],
    computeResult: (values) => {
        const hr = values['hr'] || 0;
        const skin = values['skin'] || 0;
        const spine = values['spine'] || 0;
        // Score used for pattern matching
        void (hr + skin + spine);
        if (hr === 0 && skin === 0) {
            return {
                value: 'HYPOVOLEMIC',
                label: 'Pattern suggests HYPOVOLEMIC shock',
                description: '**Hypovolemic/Hemorrhagic Shock Pattern**\n\n**Findings:**\n• Tachycardia in response to hypotension\n• Cool, pale, clammy skin\n\n**Action:**\n• AGGRESSIVE hemorrhage workup\n• FAST, pelvic XR, long bones\n• Volume resuscitation\n• Blood products if indicated',
                colorVar: '--color-danger',
            };
        }
        if (hr >= 1 && skin === 1 && spine >= 1) {
            return {
                value: 'NEUROGENIC',
                label: 'Pattern suggests NEUROGENIC shock',
                description: `**Neurogenic Shock Pattern**\n\n**Findings:**\n• Bradycardia or inappropriate HR\n• Warm, vasodilated periphery\n• High spinal injury (T6 or above)\n\n**Classic Triad:**\n1. Hypotension\n2. Bradycardia\n3. Hypothermia\n\n**⚠️ Still rule out hemorrhage** — neurogenic shock is diagnosis of exclusion`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'MIXED/UNCLEAR',
            label: 'Mixed picture — thorough workup needed',
            description: '**Pattern unclear**\n\nMay have mixed shock physiology or early presentation.\n\n**Complete workup:**\n• FAST exam\n• Pelvic XR\n• Long bone assessment\n• Spine imaging\n\n**Treat empirically** based on most dangerous etiology (hemorrhage) while completing workup.',
            colorVar: '--color-text-muted',
        };
    },
};
export const NEURO_SHOCK_HEMORRHAGE_CALCULATOR = {
    id: 'neuro-shock-hemorrhage-check',
    title: 'Hemorrhage Checklist',
    subtitle: 'Rule out bleeding before neurogenic dx',
    description: 'Systematic checklist to rule out hemorrhage before attributing hypotension to neurogenic shock.',
    fields: [
        {
            name: 'fast',
            label: 'E-FAST exam',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not done', points: 0 },
                { label: 'Negative', points: 1 },
                { label: 'Positive — free fluid', points: 2 },
            ],
        },
        {
            name: 'pelvic',
            label: 'Pelvic XR',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not done', points: 0 },
                { label: 'No fracture', points: 1 },
                { label: 'Fracture identified', points: 2 },
            ],
        },
        {
            name: 'longbone',
            label: 'Long bone fractures',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not assessed', points: 0 },
                { label: 'None identified', points: 1 },
                { label: 'Fracture(s) present', points: 2 },
            ],
        },
        {
            name: 'external',
            label: 'External bleeding',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not assessed', points: 0 },
                { label: 'None', points: 1 },
                { label: 'Present — controlled', points: 2 },
                { label: 'Present — ongoing', points: 3 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'ALL items must be completed and negative before attributing hypotension to neurogenic shock.',
    citations: [
        'EMCrit IBCC. Traumatic Spinal Cord Injury. 2025.',
        'WikEM. Neurogenic Shock. 2024.',
    ],
    computeResult: (values) => {
        const fast = values['fast'] || 0;
        const pelvic = values['pelvic'] || 0;
        const longbone = values['longbone'] || 0;
        const external = values['external'] || 0;
        // Check for positive findings
        if (fast === 2 || pelvic === 2 || longbone === 2 || external >= 2) {
            return {
                value: 'HEMORRHAGE',
                label: '🔴 HEMORRHAGE IDENTIFIED — treat bleeding first',
                description: '**Hemorrhage source identified!**\n\n**Do NOT attribute hypotension to neurogenic shock alone.**\n\n**Immediate actions:**\n• MTP if indicated\n• Surgical/IR consultation\n• Address hemorrhage source\n\nNeurogenic shock may coexist but bleeding takes priority.',
                colorVar: '--color-danger',
            };
        }
        // Check for incomplete workup
        if (fast === 0 || pelvic === 0 || longbone === 0 || external === 0) {
            let missing = '';
            if (fast === 0)
                missing += '• E-FAST exam\n';
            if (pelvic === 0)
                missing += '• Pelvic XR\n';
            if (longbone === 0)
                missing += '• Long bone assessment\n';
            if (external === 0)
                missing += '• External bleeding check\n';
            return {
                value: 'INCOMPLETE',
                label: 'Workup incomplete — complete before neurogenic dx',
                description: `**Missing studies:**\n\n${missing}\n**Complete hemorrhage workup before attributing hypotension to neurogenic shock.**\n\nNeurogenic shock is a diagnosis of EXCLUSION.`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'CLEARED',
            label: '✅ Hemorrhage workup negative',
            description: '**Hemorrhage workup complete and negative:**\n\n✅ E-FAST negative\n✅ Pelvic XR negative\n✅ No long bone fractures\n✅ No external bleeding\n\n→ Neurogenic shock is now a reasonable diagnosis if spinal injury at T6 or above with hypotension + bradycardia.',
            colorVar: '--color-success',
        };
    },
};
export const NEURO_SHOCK_PRESSOR_CALCULATOR = {
    id: 'neuro-shock-pressor-calc',
    title: 'Vasopressor Dosing',
    subtitle: 'Neurogenic shock pressor selection',
    description: 'Vasopressor selection and dosing guide for neurogenic shock.',
    fields: [
        {
            name: 'agent',
            label: 'Select vasopressor',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Norepinephrine (first-line)', points: 1 },
                { label: 'Epinephrine', points: 2 },
                { label: 'Dopamine (if NE unavailable)', points: 3 },
                { label: 'Vasopressin (adjunct)', points: 4 },
            ],
        },
    ],
    results: [],
    thresholdNote: '⚠️ AVOID phenylephrine monotherapy — causes reflex bradycardia, worsens existing bradycardia.',
    citations: [
        'EMCrit IBCC. Traumatic Spinal Cord Injury. 2025.',
        'StatPearls. Neurogenic Shock. 2024.',
    ],
    computeResult: (values) => {
        const agent = values['agent'] || 0;
        if (agent === 1) {
            return {
                value: 'NE',
                label: 'NOREPINEPHRINE — First-line',
                description: '**NOREPINEPHRINE (Levophed)**\n\n✅ **Preferred first-line agent**\n\n**Why:**\n• Combined α₁ (vasoconstriction) + β₁ (chronotropic)\n• Addresses BOTH hypotension AND bradycardia\n\n**Dosing:**\n| Parameter | Value |\n|-----------|-------|\n| **Start** | 0.05-0.1 mcg/kg/min |\n| **Titrate** | Every 5-15 min |\n| **Range** | 0.05-2 mcg/kg/min |\n| **Target** | MAP ≥85 mmHg |',
                colorVar: '--color-primary',
            };
        }
        if (agent === 2) {
            return {
                value: 'EPI',
                label: 'EPINEPHRINE — If prominent bradycardia',
                description: '**EPINEPHRINE**\n\n**When to use:**\n• Prominent bradycardia with hypotension\n• Better chronotropic effect than norepinephrine\n\n**Dosing:**\n| Route | Dose |\n|-------|------|\n| **Push-dose** | 10-20 mcg IV bolus |\n| **Infusion** | 0.01-0.2 mcg/kg/min |\n\n**Preparation (push-dose):**\n1. 1 mL cardiac epi (1:10,000 = 100 mcg/mL)\n2. Add to 9 mL NS\n3. Final: 10 mcg/mL\n4. Give 1-2 mL (10-20 mcg)',
                colorVar: '--color-decision-active',
            };
        }
        if (agent === 3) {
            return {
                value: 'DOPA',
                label: 'DOPAMINE — If NE unavailable',
                description: '**DOPAMINE**\n\n**When to use:**\nOnly if norepinephrine unavailable\n\n**Dosing:**\n• **5-20 mcg/kg/min**\n• Low dose (2-5): β predominant\n• Medium (5-10): β + some α\n• High (>10): α predominant\n\n**Disadvantages:**\n• Higher complication rate than NE\n• Less effective α activity\n• May cause inappropriate diuresis at low doses',
                colorVar: '--color-warning',
            };
        }
        if (agent === 4) {
            return {
                value: 'VASO',
                label: 'VASOPRESSIN — Adjunct only',
                description: '**VASOPRESSIN**\n\n**Role:** Adjunct for refractory neurogenic shock\n\n**Dosing:**\n• **0.03-0.04 units/min** IV infusion\n\n**Characteristics:**\n• Pure V1 receptor vasoconstrictor\n• NO chronotropic effect\n• Does not address bradycardia\n• Use WITH norepinephrine, not alone',
                colorVar: '--color-decision-active',
            };
        }
        return {
            value: '--',
            label: 'Select an agent',
            description: '**Vasopressor Selection in Neurogenic Shock:**\n\n1. **Norepinephrine** — First-line (α + β)\n2. **Epinephrine** — If prominent bradycardia\n3. **Dopamine** — If NE unavailable\n4. **Vasopressin** — Adjunct only\n\n🚫 **AVOID:** Phenylephrine monotherapy',
            colorVar: '--color-text-muted',
        };
    },
};
export const NEURO_SHOCK_BRADY_CALCULATOR = {
    id: 'neuro-shock-brady-protocol',
    title: 'Bradycardia Protocol',
    subtitle: 'Neurogenic shock HR management',
    description: 'Management algorithm for bradycardia in neurogenic shock.',
    fields: [
        {
            name: 'hr',
            label: 'Current heart rate',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '50-60 bpm', points: 1 },
                { label: '40-50 bpm', points: 2 },
                { label: '<40 bpm or symptomatic', points: 3 },
            ],
        },
        {
            name: 'atropine-tried',
            label: 'Atropine response',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not yet tried', points: 0 },
                { label: 'Responsive', points: 1 },
                { label: 'Refractory to atropine', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Target HR >60 bpm with adequate perfusion.',
    citations: [
        'EMCrit IBCC. Traumatic Spinal Cord Injury. 2025.',
    ],
    computeResult: (values) => {
        const hr = values['hr'] || 0;
        const atropine = values['atropine-tried'] || 0;
        if (hr === 3) {
            return {
                value: 'SEVERE',
                label: 'Severe bradycardia — escalate therapy',
                description: '**Severe/Symptomatic Bradycardia**\n\n**Immediate:**\n• Atropine 0.5-1 mg IV (max 3 mg)\n• Push-dose epinephrine 10-20 mcg\n• Prepare for pacing\n\n**If refractory:**\n• Transcutaneous pacing\n• Isoproterenol 2-10 mcg/min\n• Aminophylline 6 mg/kg IV',
                colorVar: '--color-danger',
            };
        }
        if (atropine === 2) {
            return {
                value: 'REFRACTORY',
                label: 'Atropine-refractory — escalate',
                description: '**Atropine-Refractory Bradycardia**\n\n**Options:**\n\n1. **Isoproterenol** — pure β-agonist\n   • 2-10 mcg/min IV infusion\n\n2. **Aminophylline** — methylxanthine\n   • 6 mg/kg IV load\n   • Maintenance 0.5 mg/kg/hr\n\n3. **Transcutaneous pacing**\n   • For symptomatic, refractory cases\n\n4. **Transvenous pacing**\n   • For sustained requirement',
                colorVar: '--color-warning',
            };
        }
        if (atropine === 0) {
            return {
                value: 'ATROPINE',
                label: 'Start with atropine',
                description: '**First-Line: ATROPINE**\n\n**Dosing:**\n• 0.4-0.6 mg IV every 4 hours PRN\n• May repeat to max 3 mg total\n\n**Alternative:**\n• Glycopyrrolate 0.1-0.2 mg IV\n• Less CNS penetration than atropine\n\n**Target:** HR >60 bpm with adequate perfusion',
                colorVar: '--color-primary',
            };
        }
        return {
            value: 'MONITOR',
            label: 'Continue current therapy + monitor',
            description: '**Continue Current Management**\n\n• Atropine responsive — continue PRN\n• Monitor HR and perfusion\n• Ensure MAP goal 85-90 mmHg maintained\n• Watch for late deterioration',
            colorVar: '--color-success',
        };
    },
};
export const NEURO_SHOCK_MAP_CALCULATOR = {
    id: 'neuro-shock-map-calc',
    title: 'MAP Goals Calculator',
    subtitle: 'SCI hemodynamic targets',
    description: 'Calculate and track MAP goals for spinal cord injury management.',
    fields: [
        {
            name: 'sbp',
            label: 'Current SBP (mmHg)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<80', points: 1 },
                { label: '80-90', points: 2 },
                { label: '90-110', points: 3 },
                { label: '110-130', points: 4 },
                { label: '>130', points: 5 },
            ],
        },
        {
            name: 'dbp',
            label: 'Current DBP (mmHg)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<50', points: 1 },
                { label: '50-60', points: 2 },
                { label: '60-70', points: 3 },
                { label: '70-80', points: 4 },
                { label: '>80', points: 5 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Target MAP 85-90 mmHg for 3-7 days. Small differences (2-3 mmHg) correlate with outcomes.',
    citations: [
        '2024 SCI Guidelines. Hemodynamic Management in Acute SCI.',
        'EMCrit IBCC. Traumatic Spinal Cord Injury. 2025.',
    ],
    computeResult: (values) => {
        const sbpIndex = values['sbp'] || 0;
        const dbpIndex = values['dbp'] || 0;
        // Approximate MAP calculation from ranges
        const sbpMap = { 1: 75, 2: 85, 3: 100, 4: 120, 5: 140 };
        const dbpMap = { 1: 45, 2: 55, 3: 65, 4: 75, 5: 85 };
        const sbp = sbpMap[sbpIndex] || 100;
        const dbp = dbpMap[dbpIndex] || 65;
        const map = Math.round(dbp + (sbp - dbp) / 3);
        const targets = '**2024 Guidelines:**\n| Parameter | Target | Duration |\n|-----------|--------|----------|\n| MAP | 85-90 mmHg | 3-7 days |\n| Lower limit | 75-80 mmHg | Minimum |\n| Upper limit | 90-95 mmHg | Maximum |\n\n';
        if (map < 75) {
            return {
                value: `~${map}`,
                label: `Estimated MAP ~${map} mmHg — BELOW TARGET`,
                description: targets + `**Current estimated MAP: ~${map} mmHg**\n\n🔴 **BELOW minimum target (75-80)**\n\n**Immediate actions:**\n• Increase vasopressor\n• Ensure adequate volume status\n• Check for hemorrhage\n• Arterial line for accurate monitoring`,
                colorVar: '--color-danger',
            };
        }
        if (map < 85) {
            return {
                value: `~${map}`,
                label: `Estimated MAP ~${map} mmHg — Low-normal`,
                description: targets + `**Current estimated MAP: ~${map} mmHg**\n\n⚠️ **Below optimal target (85-90)**\n\nAcceptable but suboptimal. Consider uptitrating vasopressor.\n\n**Evidence:** MAPs <85 associated with poorer neurologic outcomes.`,
                colorVar: '--color-warning',
            };
        }
        if (map <= 95) {
            return {
                value: `~${map}`,
                label: `Estimated MAP ~${map} mmHg — ON TARGET`,
                description: targets + `**Current estimated MAP: ~${map} mmHg**\n\n✅ **Within target range (85-95)**\n\nMaintain current vasopressor dose.\nContinue monitoring.\nDuration: 3-7 days.`,
                colorVar: '--color-success',
            };
        }
        return {
            value: `~${map}`,
            label: `Estimated MAP ~${map} mmHg — Above target`,
            description: targets + `**Current estimated MAP: ~${map} mmHg**\n\n⚠️ **Above upper target (>95)**\n\nConsider reducing vasopressor if stable.\nAvoid hypertension-induced complications.`,
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// HOP Killers (Physiologically Difficult Airway) Calculators
// -------------------------------------------------------------------
export const HOP_HYPOTENSIVE_INTUBATION_CALCULATOR = {
    id: 'hop-hypotensive-intubation',
    title: 'Hypotensive Intubation Guide',
    subtitle: 'ROCKETamine + Push-Dose Pressors',
    description: 'Quick reference for intubating hypotensive patients: shock-dose RSI and push-dose pressor preparation.',
    fields: [
        { name: 'weight', label: 'Weight', type: 'number', points: 0, unit: 'kg' },
        { name: 'sbp', label: 'SBP', type: 'number', points: 0, unit: 'mmHg' },
        { name: 'on-pressors', label: 'Already on vasopressors', type: 'toggle', points: 2 },
        { name: 'catecholamine-depleted', label: 'Catecholamine depleted (prolonged shock)', type: 'toggle', points: 2 },
        { name: 'septic', label: 'Septic shock', type: 'toggle', points: 1 },
        { name: 'hemorrhagic', label: 'Hemorrhagic shock', type: 'toggle', points: 1 },
        { name: 'cardiogenic', label: 'Cardiogenic shock', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'ROCKETamine: Ketamine 0.5 mg/kg + Rocuronium 1.6 mg/kg. Give push-dose epinephrine WITH induction.',
    citations: ['Heffner AC, et al. Predictors of post-intubation hypotension. J Crit Care. 2012;27(6):587-593.', 'Weingart SD. Push-dose pressors for immediate blood pressure control. AJEM. 2015.'],
    computeResult: (values) => {
        const weight = values['weight'] || 70;
        const sbp = values['sbp'] || 100;
        const onPressors = values['on-pressors'] || 0;
        const depleted = values['catecholamine-depleted'] || 0;
        const ketamineDose = Math.round(weight * 0.5);
        const rocuroniumDose = Math.round(weight * 1.6);
        const standardKetamine = Math.round(weight * 1.5);
        let riskLevel = 'Standard';
        let colorVar = '--color-primary';
        if (sbp < 90 || onPressors || depleted) {
            riskLevel = 'HIGH RISK';
            colorVar = '--color-danger';
        }
        else if (sbp < 100) {
            riskLevel = 'ELEVATED RISK';
            colorVar = '--color-warning';
        }
        return {
            value: riskLevel,
            label: 'Hypotensive Intubation',
            description: `**ROCKETamine Doses (${weight} kg):**

| Medication | Shock Dose | Standard |
|------------|-----------|----------|
| **Ketamine** | **${ketamineDose} mg** (0.5 mg/kg) | ${standardKetamine} mg (1.5 mg/kg) |
| **Rocuronium** | **${rocuroniumDose} mg** (1.6 mg/kg) | ${Math.round(weight * 1.2)} mg (1.2 mg/kg) |

**Push-Dose Epinephrine:**
- Draw 1 mL cardiac epi (100 mcg/mL) + 9 mL NS = **10 mcg/mL**
- Give **0.5-2 mL (5-20 mcg)** IV push WITH induction
- May repeat q2-5 min PRN

**Pre-Intubation Checklist:**
- [ ] MAP target > 65 (ideally > 75)
- [ ] Vasopressor infusion primed/running
- [ ] Push-dose epi syringe at bedside
- [ ] 2 large-bore IVs

**NEVER give code-dose (1 mg) epinephrine to patients with a pulse.**`,
            colorVar,
        };
    },
};
export const HOP_HYPOXIC_INTUBATION_CALCULATOR = {
    id: 'hop-hypoxic-intubation',
    title: 'NODESAT & DSI Protocol',
    subtitle: 'Hypoxic Intubation Guide',
    description: 'Delayed Sequence Intubation and NODESAT protocol for hypoxemic patients.',
    fields: [
        { name: 'spo2', label: 'Current SpO2', type: 'number', valueIsPoints: true, points: 0, unit: '%' },
        { name: 'fio2', label: 'Current FiO2', type: 'number', valueIsPoints: true, points: 0, unit: '%' },
        { name: 'agitated', label: 'Agitated/fighting mask', type: 'toggle', points: 2 },
        { name: 'shunt', label: 'Shunt physiology (ARDS, pneumonia)', type: 'toggle', points: 2 },
        { name: 'obesity', label: 'Morbid obesity', type: 'toggle', points: 1 },
        { name: 'weight', label: 'Weight', type: 'number', valueIsPoints: true, points: 0, unit: 'kg' },
    ],
    results: [],
    thresholdNote: 'DSI uses procedural sedation dose ketamine to allow preoxygenation. The "procedure" IS effective preoxygenation.',
    citations: ['Weingart SD, et al. Delayed sequence intubation. Ann Emerg Med. 2015;65(4):349-355.'],
    computeResult: (values) => {
        const spo2 = values['spo2'] || 95;
        const weight = values['weight'] || 70;
        const agitated = values['agitated'] || 0;
        const ketamineLow = Math.round(weight * 1);
        const ketamineHigh = Math.round(weight * 2);
        let riskLevel = 'Standard Preoxygenation';
        let colorVar = '--color-primary';
        let dsiIndicated = false;
        if (spo2 < 93 || agitated) {
            riskLevel = 'DSI INDICATED';
            colorVar = '--color-danger';
            dsiIndicated = true;
        }
        else if (spo2 < 95) {
            riskLevel = 'Consider DSI';
            colorVar = '--color-warning';
        }
        const dsiProtocol = dsiIndicated ? `
**DSI Protocol:**
1. Push **ketamine ${ketamineLow}-${ketamineHigh} mg** IV (1-2 mg/kg)
2. Wait 30-60 seconds for dissociation
3. Apply NRB or CPAP/BiPAP
4. Preoxygenate 2-3 minutes to SpO2 > 95%
5. Document baseline ETCO2
6. THEN push paralytic
7. Intubate after 45-60 sec

` : '';
        return {
            value: riskLevel,
            label: 'Hypoxic Intubation',
            description: `**N-O-D-E-S-A-T Checklist:**

| Step | Action | Details |
|------|--------|---------|
| **N** | Nasal O2 | NC 15 lpm OR HFNC 60 lpm |
| **O** | Optimal position | Head elevated, ramped |
| **D** | DSI | Ketamine if not cooperating |
| **E** | End-tidal CO2 | Document baseline |
| **S** | Suction | Ready and tested |
| **A** | Apneic oxygenation | NC stays ON during laryngoscopy |
| **T** | Two-person BVM | For rescue |

${dsiProtocol}**Apneic Oxygenation:**
- Keep NC at 15 lpm during intubation attempt
- HFNC 60 lpm if available (no proven superiority)

**If SpO2 drops during attempt:** STOP, BVM with PEEP, reoxygenate, retry.`,
            colorVar,
        };
    },
};
export const HOP_ACIDOTIC_INTUBATION_CALCULATOR = {
    id: 'hop-acidotic-intubation',
    title: 'Acidotic Intubation Guide',
    subtitle: 'Winter\'s Formula & VAPOX',
    description: 'Ventilator settings and Winter\'s formula for severely acidotic patients.',
    fields: [
        { name: 'ph', label: 'pH', type: 'number', valueIsPoints: true, points: 0 },
        { name: 'hco3', label: 'HCO3', type: 'number', valueIsPoints: true, points: 0, unit: 'mEq/L' },
        { name: 'current-rr', label: 'Current RR', type: 'number', valueIsPoints: true, points: 0, unit: '/min' },
        { name: 'weight', label: 'Weight (IBW)', type: 'number', valueIsPoints: true, points: 0, unit: 'kg' },
    ],
    results: [],
    thresholdNote: 'Try to AVOID intubation in severe acidosis. Even brief apnea is dangerous. If intubating, match pre-intubation minute ventilation.',
    citations: ['Farkas J. IBCC: Ventilatory management of severe metabolic acidosis. EMCrit.org.'],
    computeResult: (values) => {
        const ph = values['ph'] || 7.4;
        const hco3 = values['hco3'] || 24;
        const currentRR = values['current-rr'] || 20;
        const weight = values['weight'] || 70;
        const expectedPco2Low = Math.round((1.5 * hco3) + 8 - 2);
        const expectedPco2High = Math.round((1.5 * hco3) + 8 + 2);
        const expectedPco2Mid = Math.round((1.5 * hco3) + 8);
        // Estimate target RR post-intubation (assuming TV ~500 mL)
        const targetMV = currentRR * 500 / 1000; // L/min
        const postIntubationRR = Math.round(targetMV * 1000 / (8 * weight)); // using 8 mL/kg TV
        const recommendedRR = Math.min(Math.max(postIntubationRR, 20), 35);
        let riskLevel = 'Moderate Risk';
        let colorVar = '--color-warning';
        if (ph < 7.1) {
            riskLevel = 'CRITICAL - Avoid Intubation';
            colorVar = '--color-danger';
        }
        else if (ph < 7.2) {
            riskLevel = 'HIGH RISK';
            colorVar = '--color-danger';
        }
        else if (ph >= 7.3) {
            riskLevel = 'Lower Risk';
            colorVar = '--color-primary';
        }
        return {
            value: riskLevel,
            label: 'Acidotic Intubation',
            description: `**Winter's Formula:**
\`\`\`
Expected PaCO2 = (1.5 x HCO3) + 8 (+/- 2)
             = (1.5 x ${hco3}) + 8
             = ${expectedPco2Low}-${expectedPco2High} mmHg
\`\`\`

**Patient must maintain PaCO2 ~${expectedPco2Mid} mmHg to compensate.**

**VAPOX Technique (Pre-Intubation):**
1. Set up ICU vent with NIV mask
2. Mode: SIMV, TV 550, FiO2 100%, RR **0**
3. PEEP 5-15 cmH2O, PSV 5-15
4. Monitor ETCO2 as baseline
5. After induction: increase RR to 12, vent breathes through mask

**Post-Intubation Vent Settings:**
| Parameter | Recommendation |
|-----------|----------------|
| **RR** | **${recommendedRR}-30 breaths/min** |
| **TV** | ${Math.round(weight * 8)} mL (8 mL/kg) |
| **Target ETCO2** | Match pre-intubation |
| **Flow** | 60 lpm |

**GET ABG URGENTLY post-intubation.**

**Bicarb generally NOT recommended** - generates CO2.`,
            colorVar,
        };
    },
};
export const HOP_RV_FAILURE_INTUBATION_CALCULATOR = {
    id: 'hop-rv-failure-intubation',
    title: 'RV Failure Intubation Guide',
    subtitle: 'PE / Pulmonary HTN Strategy',
    description: 'Intubation strategy for right heart failure. AVOID intubation if at all possible.',
    fields: [
        { name: 'massive-pe', label: 'Massive PE (shock)', type: 'toggle', points: 3 },
        { name: 'submassive-pe', label: 'Submassive PE (RV strain)', type: 'toggle', points: 2 },
        { name: 'pulm-htn', label: 'Known pulmonary hypertension', type: 'toggle', points: 2 },
        { name: 'rv-infarct', label: 'RV infarction', type: 'toggle', points: 2 },
        { name: 'hypotensive', label: 'Hypotensive (SBP < 90)', type: 'toggle', points: 2 },
        { name: 'jvd', label: 'JVD present', type: 'toggle', points: 1 },
        { name: 'weight', label: 'Weight', type: 'number', points: 0, unit: 'kg' },
    ],
    results: [],
    thresholdNote: 'PPV dramatically worsens RV failure. Awake intubation or avoiding intubation altogether is preferred.',
    citations: ['Farkas J. IBCC: RV failure and pulmonary hypertension. EMCrit.org.'],
    computeResult: (values) => {
        const massivePE = values['massive-pe'] || 0;
        const hypotensive = values['hypotensive'] || 0;
        const weight = values['weight'] || 70;
        const ketamineDose = Math.round(weight * 0.5);
        const rocuroniumDose = Math.round(weight * 1.2);
        let riskLevel = 'HIGH RISK';
        let colorVar = '--color-danger';
        if (massivePE || hypotensive) {
            riskLevel = 'CRITICAL - Avoid if Possible';
        }
        return {
            value: riskLevel,
            label: 'RV Failure Intubation',
            description: `**AVOID INTUBATION IF POSSIBLE**

PPV worsens RV failure via:
- Increased RV afterload
- Decreased RV preload
- Decreased LV filling (septal shift)

**First, Try:**
- NIV/CPAP
- Treat underlying cause
- Thrombolytics for massive PE

**Avoid:**
| Factor | Why |
|--------|-----|
| Hypoxia | Pulm vasoconstriction |
| Hypercarbia | Pulm vasoconstriction |
| Acidosis | Pulm vasoconstriction |
| Propofol | Drops SVR |
| Excessive fluid | Worsens RV distension |
| High PEEP | Increases RV afterload |

**If RSI Unavoidable:**
- **Ketamine ${ketamineDose} mg** (0.5 mg/kg)
- **Rocuronium ${rocuroniumDose} mg** (1.2 mg/kg)
- Vasopressors RUNNING before induction
- Push-dose epi WITH induction

**Post-Intubation:**
| Setting | Target |
|---------|--------|
| **PEEP** | LOW (5-8 cmH2O) |
| **TV** | 6-8 mL/kg |
| **FiO2** | 100% initially |
| **Avoid hypercarbia** | RR adequate |

**Consider awake intubation** - preserves spontaneous ventilation.`,
            colorVar,
        };
    },
};
export const HOP_METABOLIC_INTUBATION_CALCULATOR = {
    id: 'hop-metabolic-intubation',
    title: 'Metabolic (K+) Intubation Guide',
    subtitle: 'Hyperkalemia Management',
    description: 'Pre-intubation hyperkalemia treatment and paralytic selection.',
    fields: [
        { name: 'potassium', label: 'Serum K+', type: 'number', valueIsPoints: true, points: 0, unit: 'mEq/L' },
        { name: 'ecg-changes', label: 'ECG changes present', type: 'toggle', points: 3 },
        { name: 'burns', label: 'Burns > 24-72 hours', type: 'toggle', points: 2 },
        { name: 'crush', label: 'Crush injury > 24-72 hours', type: 'toggle', points: 2 },
        { name: 'sci', label: 'Spinal cord injury (recent)', type: 'toggle', points: 2 },
        { name: 'immobilized', label: 'Prolonged immobilization', type: 'toggle', points: 1 },
        { name: 'muscular-dystrophy', label: 'Muscular dystrophy', type: 'toggle', points: 3 },
        { name: 'weight', label: 'Weight', type: 'number', valueIsPoints: true, points: 0, unit: 'kg' },
    ],
    results: [],
    thresholdNote: 'Succinylcholine raises K+ ~0.5 mEq/L. Use rocuronium in ALL patients with hyperkalemia or upregulated ACh receptors.',
    citations: ['Martyn JAJ, et al. Succinylcholine-induced hyperkalemia. Anesthesiology. 2006;104(1):158-169.'],
    computeResult: (values) => {
        const k = values['potassium'] || 5;
        const ecgChanges = values['ecg-changes'] || 0;
        const weight = values['weight'] || 70;
        const burns = values['burns'] || 0;
        const crush = values['crush'] || 0;
        const sci = values['sci'] || 0;
        const md = values['muscular-dystrophy'] || 0;
        const rocuroniumDose = Math.round(weight * 1.2);
        const rocuroniumShock = Math.round(weight * 1.6);
        const contraindications = burns + crush + sci + md;
        let riskLevel = 'Use Rocuronium';
        let colorVar = '--color-warning';
        if (k > 6 || ecgChanges || contraindications > 0) {
            riskLevel = 'SUCCINYLCHOLINE CONTRAINDICATED';
            colorVar = '--color-danger';
        }
        else if (k > 5.5) {
            riskLevel = 'Avoid Succinylcholine';
            colorVar = '--color-warning';
        }
        else if (k <= 5) {
            riskLevel = 'Standard Precautions';
            colorVar = '--color-primary';
        }
        return {
            value: riskLevel,
            label: 'Metabolic Intubation',
            description: `**Succinylcholine raises K+ ~0.5 mEq/L**

**Current K+: ${k} mEq/L** ${k > 5.5 ? '- ELEVATED' : ''}

**Pre-Intubation Treatment (if K+ > 5.5):**
| Intervention | Dose | Onset |
|--------------|------|-------|
| **Calcium gluconate** | 1-2 g IV over 5-10 min | 1-3 min |
| **Calcium chloride** | 1 g IV (central) | 1-3 min |
| **Regular insulin** | 5 units IV — 10 units only if normal renal function AND adequate glucose | 15-30 min |
| **D50** | 50 mL (25g) IV with the insulin unless glucose >250 mg/dL | -- |
| **Albuterol** | 10-20 mg neb | 15-30 min |

**Give calcium FIRST** - membrane stabilization is immediate.

**Insulin dose by hypoglycemia risk:** 5 units (or 0.1 units/kg, max 10) if eGFR <60, dialysis-dependent, pre-treatment glucose <150 mg/dL, weight <60 kg, or no diabetes. Recheck glucose at 30, 60, 120 and 240 min.

**Paralytic Selection:**
| Agent | Dose | Notes |
|-------|------|-------|
| **Rocuronium** | **${rocuroniumDose}-${rocuroniumShock} mg** | SAFE in hyperK |
| Succinylcholine | AVOID | Raises K+ |

**Succinylcholine Contraindications:**
- K+ > 5.5 mEq/L
- Burns > 24-72 hours
- Crush injury > 24-72 hours
- Spinal cord injury (up to 2 years)
- Prolonged immobilization
- Muscular dystrophy
- Denervation injuries`,
            colorVar,
        };
    },
};
export const HOP_ELEVATED_ICP_INTUBATION_CALCULATOR = {
    id: 'hop-elevated-icp-intubation',
    title: 'Elevated ICP Intubation Guide',
    subtitle: 'Neuroprotective Intubation',
    description: 'Induction strategy and post-intubation management for elevated ICP.',
    fields: [
        { name: 'tbi', label: 'Traumatic brain injury', type: 'toggle', points: 2 },
        { name: 'ich', label: 'Intracerebral hemorrhage', type: 'toggle', points: 2 },
        { name: 'mass-effect', label: 'Mass effect on imaging', type: 'toggle', points: 2 },
        { name: 'herniation', label: 'Herniation signs present', type: 'toggle', points: 3 },
        { name: 'hypotensive', label: 'Hypotensive (SBP < 100)', type: 'toggle', points: 2 },
        { name: 'posturing', label: 'Posturing', type: 'toggle', points: 3 },
        { name: 'pupil', label: 'Dilated/fixed pupil', type: 'toggle', points: 3 },
        { name: 'weight', label: 'Weight', type: 'number', points: 0, unit: 'kg' },
    ],
    results: [],
    thresholdNote: 'Ketamine is SAFE in elevated ICP. Modern evidence does NOT support the old dogma. Maintain MAP > 80 for CPP.',
    citations: ['Zeiler FA, et al. Ketamine and ICP: A systematic review. J Neurotrauma. 2016;33(24):2089-2104.'],
    computeResult: (values) => {
        const herniation = values['herniation'] || 0;
        const posturing = values['posturing'] || 0;
        const pupil = values['pupil'] || 0;
        const hypotensive = values['hypotensive'] || 0;
        const weight = values['weight'] || 70;
        const ketamineDose = Math.round(weight * 1);
        const fentanylDose = Math.round(weight * 3);
        const rocuroniumDose = Math.round(weight * 1.2);
        const etomidateDose = Math.round(weight * 0.3 * 10) / 10;
        const activeHerniation = herniation || posturing || pupil;
        let riskLevel = 'Neuroprotective RSI';
        let colorVar = '--color-warning';
        if (activeHerniation) {
            riskLevel = 'ACTIVE HERNIATION';
            colorVar = '--color-danger';
        }
        return {
            value: riskLevel,
            label: 'Elevated ICP Intubation',
            description: `**Goals:**
- SBP > 100 mmHg
- MAP > 80 mmHg
- SpO2 > 95%
- PaCO2 35-40 mmHg (post-intubation)

**KETAMINE IS SAFE IN TBI**
Modern evidence does NOT support old dogma about ketamine raising ICP.
${hypotensive ? '**Ketamine PREFERRED** in hypotensive TBI - maintains BP = maintains CPP.' : ''}

**Induction Options (${weight} kg):**
| Agent | Dose | Pros |
|-------|------|------|
| **Ketamine** | ${ketamineDose} mg (1 mg/kg) | Maintains hemodynamics |
| **Etomidate** | ${etomidateDose} mg (0.3 mg/kg) | Minimal BP effect |
| **Propofol** | ${Math.round(weight * 1.5)} mg (if normotensive) | Reduces CMRO2 |

**Pretreatment:**
- **Fentanyl ${fentanylDose} mcg** (3-5 mcg/kg) 3-5 min before laryngoscopy
- Blunts sympathetic response
- Have push-dose pressors ready

**Paralytic:** Rocuronium ${rocuroniumDose} mg (1.2 mg/kg)

**Post-Intubation:**
| Target | Value |
|--------|-------|
| **HOB** | 30-45 degrees |
| **SpO2** | > 95% |
| **ETCO2** | 35 mmHg (then ABG) |
| **PaCO2** | 35-40 mmHg |
| **PEEP** | Minimize if possible |

${activeHerniation ? `**ACTIVE HERNIATION MANAGEMENT:**
- Temporarily hyperventilate to PaCO2 30-35
- Mannitol 1 g/kg IV OR
- 23.4% NaCl 30 mL IV (if central line)
- STAT neurosurgery consultation` : '**AVOID routine hyperventilation** - may cause cerebral ischemia.'}`,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// ANGIOEDEMA AIRWAY TOOLS
// -------------------------------------------------------------------
export const ANGIO_AIRWAY_RISK_CALCULATOR = {
    id: 'angio-airway-risk',
    title: 'Angioedema Airway Risk',
    subtitle: 'Intubation risk + airway plan',
    description: 'Objective ED airway assessment using hard airway triggers, Ishoo anatomic stage, and the 2023 AJEM angioedema intubation-risk score. This supports, but does not replace, senior airway judgment.',
    results: [],
    thresholdNote: 'AJEM score bands: <5 low risk, 5-7 moderate risk, >7 high risk. Any hard airway trigger overrides the numeric score.',
    citations: [
        'Zirkle M, Bhattacharyya N. Clinical predictors of endotracheal intubation in emergency department patients with angioedema. Am J Emerg Med. 2023;65:99-104.',
        'Ishoo E, et al. Predicting airway risk in angioedema: staging system based on presentation. Otolaryngol Head Neck Surg. 1999;121(3):263-268.',
        'Das C, et al. Evaluation of staging criteria for disposition and airway intervention in emergency department angioedema patients. Acute Med Surg. 2021;8(1):e704.',
        'Bernstein JA, et al. Angioedema in the emergency department: a practical guide to differential diagnosis and management. Int J Emerg Med. 2017;10(1):15.',
        'Sandefur BJ, et al. Emergency department intubations in patients with angioedema: a report from the National Emergency Airway Registry. J Emerg Med. 2021;61(5):481-488.',
        'Farkas J. Angioedema. Internet Book of Critical Care. EMCrit Project.',
    ],
    fields: [
        {
            name: 'stage',
            label: 'Ishoo Anatomic Stage',
            description: 'Highest anatomic site involved right now',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Stage 1: face, lip, facial rash only', points: 1 },
                { label: 'Stage 2: soft palate edema', points: 2 },
                { label: 'Stage 3: tongue or floor of mouth edema', points: 3 },
                { label: 'Stage 4: laryngeal edema, stridor, or clear laryngeal symptoms', points: 4 },
            ],
        },
        {
            name: 'hypertension',
            label: 'Hypertension history',
            description: 'AJEM predictor: +2',
            type: 'toggle',
            points: 2,
        },
        {
            name: 'anterior-tongue',
            label: 'Anterior tongue swelling',
            description: 'AJEM predictor: +2',
            type: 'toggle',
            points: 2,
        },
        {
            name: 'pharyngeal-edema',
            label: 'Pharyngeal swelling',
            description: 'AJEM predictor: +3',
            type: 'toggle',
            points: 3,
        },
        {
            name: 'drooling',
            label: 'Drooling',
            description: 'AJEM predictor: +4',
            type: 'toggle',
            points: 4,
        },
        {
            name: 'secretion-failure',
            label: 'Cannot handle secretions',
            description: 'Pooling secretions, suction dependence, or inability to swallow saliva',
            type: 'toggle',
            points: 0,
        },
        {
            name: 'shortness-breath',
            label: 'Shortness of breath',
            description: 'AJEM predictor: +5',
            type: 'toggle',
            points: 5,
        },
        {
            name: 'voice-change',
            label: 'Voice change / hoarseness',
            description: 'Airway warning sign even if the numeric score is not high',
            type: 'toggle',
            points: 0,
        },
        {
            name: 'stridor',
            label: 'Stridor',
            description: 'Hard airway trigger',
            type: 'toggle',
            points: 0,
        },
        {
            name: 'hypoxemia',
            label: 'Hypoxemia or respiratory fatigue',
            description: 'Hard airway trigger',
            type: 'toggle',
            points: 0,
        },
        {
            name: 'progression',
            label: 'Progressing in the ED',
            description: 'Worsening swelling, voice, dyspnea, or secretion handling during observation',
            type: 'toggle',
            points: 0,
        },
        {
            name: 'mechanism',
            label: 'Likely Mechanism',
            description: 'Bradykinin-mediated disease tends to progress more slowly and respond poorly to allergic meds',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Histamine-mediated or clearly improving allergic pattern', points: 0 },
                { label: 'Undifferentiated or uncertain mechanism', points: 1 },
                { label: 'ACEi / HAE / acquired bradykinin pattern', points: 2 },
                { label: 'Post-thrombolysis angioedema', points: 3 },
            ],
        },
    ],
    computeResult: (values) => {
        const ajemScore = (values['hypertension'] || 0) +
            (values['anterior-tongue'] || 0) +
            (values['pharyngeal-edema'] || 0) +
            (values['drooling'] || 0) +
            (values['shortness-breath'] || 0);
        const stage = values['stage'] || 1;
        const mechanism = values['mechanism'] || 0;
        const hardTriggers = [];
        if (stage >= 4)
            hardTriggers.push('Ishoo stage 4 / laryngeal involvement');
        if (values['stridor'])
            hardTriggers.push('stridor');
        if (values['hypoxemia'])
            hardTriggers.push('hypoxemia or respiratory fatigue');
        if (values['secretion-failure'])
            hardTriggers.push('inability to handle secretions');
        if (values['shortness-breath'] && values['voice-change'])
            hardTriggers.push('dyspnea plus voice change');
        if (values['progression'] && (values['voice-change'] || values['anterior-tongue'] || values['pharyngeal-edema']))
            hardTriggers.push('progressive head/neck symptoms in the ED');
        const moderateFlags = [];
        if (ajemScore >= 5 && ajemScore <= 7)
            moderateFlags.push('AJEM score 5-7');
        if (stage === 3)
            moderateFlags.push('stage 3 tongue or floor-of-mouth edema');
        if (values['progression'])
            moderateFlags.push('progression during observation');
        if (values['drooling'])
            moderateFlags.push('drooling');
        if (values['voice-change'])
            moderateFlags.push('voice change or hoarseness');
        if (values['pharyngeal-edema'])
            moderateFlags.push('pharyngeal edema');
        if (mechanism >= 2)
            moderateFlags.push('bradykinin or post-thrombolysis mechanism');
        const selectedPredictors = [];
        if (values['hypertension'])
            selectedPredictors.push('hypertension +2');
        if (values['anterior-tongue'])
            selectedPredictors.push('anterior tongue swelling +2');
        if (values['pharyngeal-edema'])
            selectedPredictors.push('pharyngeal swelling +3');
        if (values['drooling'])
            selectedPredictors.push('drooling +4');
        if (values['shortness-breath'])
            selectedPredictors.push('shortness of breath +5');
        const scoreSummary = selectedPredictors.length > 0
            ? selectedPredictors.map(item => '- ' + item).join('\n')
            : '- No AJEM score predictors selected';
        if (hardTriggers.length > 0 || ajemScore > 7) {
            const reasons = [
                ...hardTriggers,
                ...(ajemScore > 7 ? [`AJEM score ${ajemScore} (>7 high-risk band; ~68% intubation in derivation cohort)`] : []),
            ];
            return {
                value: `AJEM ${ajemScore}`,
                label: 'AIRWAY NOW / DUAL SETUP',
                description: `**High-risk angioedema airway.**\n\n**Why:**\n${reasons.map(item => '- ' + item).join('\n')}\n\n**Immediate plan:**\n- Call senior airway operator now; notify anesthesia/ENT/trauma airway when available.\n- Sit upright. Keep spontaneously breathing if oxygenation allows.\n- Prepare awake flexible endoscopic or awake video-assisted intubation.\n- Cricothyrotomy tray open and assigned operator identified before the first attempt.\n- Avoid paralytic until anatomy is visualized and a rescue plan is ready, unless the patient is crashing.\n- Do not send away from airway backup for CT or transfer without a definitive airway plan.\n\n**AJEM score components:**\n${scoreSummary}`,
                colorVar: '--color-danger',
            };
        }
        if (moderateFlags.length > 0 || ajemScore >= 5) {
            return {
                value: `AJEM ${ajemScore}`,
                label: 'HIGH-RISK WATCH',
                description: `**Moderate airway risk.** This is not a discharge airway.\n\n**Why:**\n${moderateFlags.map(item => '- ' + item).join('\n')}\n\n**Plan:**\n- Continuous monitoring with q15 minute airway reassessment until clearly improving.\n- Airway cart and cric tray immediately available.\n- Senior airway operator aware before deterioration.\n- Consider flexible laryngoscopy if available or if laryngeal involvement is uncertain.\n- Treat mechanism in parallel, but do not wait for medication response if symptoms progress.\n- Escalate to airway now for worsening voice, dyspnea, drooling, tongue/floor-of-mouth edema, stridor, hypoxemia, or AJEM score rising above 7.\n\n**AJEM score components:**\n${scoreSummary}`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: `AJEM ${ajemScore}`,
            label: 'LOW-RISK AIRWAY PATTERN',
            description: `**Low airway risk after structured screen.**\n\nThis fits low-risk observation only if symptoms remain stable or improve and there is no tongue, floor-of-mouth, pharyngeal, laryngeal, voice, dyspnea, drooling, or secretion-handling concern.\n\n**Plan:**\n- Observe at least 4-6 hours based on mechanism and trajectory.\n- Reassess airway before discharge.\n- Discharge only if no progression, tolerating PO, reliable return precautions, and clear medication plan.\n- Return immediately for voice change, throat tightness, dyspnea, drooling, tongue swelling, or worsening facial/oral swelling.\n\n**AJEM score components:**\n${scoreSummary}`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Asthma Exacerbation Calculators
// -------------------------------------------------------------------
export const ASTHMA_SEVERITY_CALCULATOR = {
    id: 'asthma-severity',
    title: 'Asthma Exacerbation Severity',
    subtitle: 'Acute Severity Classification',
    description: 'Stratifies acute asthma exacerbation severity to guide treatment intensity (bronchodilators, steroids, magnesium, BiPAP, intubation).',
    fields: [
        {
            name: 'speaking',
            label: 'Speaking Ability',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Speaking in full sentences', points: 0 },
                { label: 'Speaking in phrases only', points: 1 },
                { label: 'Speaking in words only / unable to speak', points: 2 },
            ],
        },
        { name: 'accessory', label: 'Accessory muscle use', type: 'toggle', points: 0, description: 'Visible use of accessory respiratory muscles' },
        { name: 'rr', label: 'Respiratory Rate', type: 'number', points: 0, unit: '/min', description: 'Breaths per minute' },
        { name: 'hr', label: 'Heart Rate', type: 'number', points: 0, unit: '/min', description: 'Beats per minute' },
        { name: 'spo2', label: 'SpO2 (on room air)', type: 'number', points: 0, unit: '%', description: 'Oxygen saturation on room air' },
        { name: 'pef', label: 'Peak Flow % Predicted', type: 'number', points: 0, unit: '%', description: 'PEF as percentage of predicted (if available)' },
        { name: 'ams', label: 'Altered mental status', type: 'toggle', points: 0, description: 'Confusion, drowsiness, or exhaustion' },
    ],
    results: [],
    thresholdNote: 'Mild: outpatient. Moderate: ED treatment + observation. Severe: continuous nebs + magnesium. Life-threatening: BiPAP or intubation.',
    citations: [
        'GINA 2024 Report. Global Strategy for Asthma Management and Prevention.',
        'Camargo CA Jr, et al. Managing asthma exacerbations in the emergency department. Proc Am Thorac Soc. 2009;6(4):357-366.',
        'Rowe BH, et al. Corticosteroids for preventing relapse following acute exacerbations of asthma. Cochrane Database Syst Rev. 2007;3:CD000195.',
    ],
    computeResult: (values) => {
        const speaking = values['speaking'] || 0;
        const accessory = values['accessory'] || 0;
        const rr = values['rr'] || 0;
        const hr = values['hr'] || 0;
        const spo2 = values['spo2'] || 100;
        const pef = values['pef'] || 100;
        const ams = values['ams'] || 0;
        // Life-threatening criteria
        if (ams === 1 || spo2 < 90 || speaking === 2) {
            return {
                value: 'Life-Threatening',
                label: 'Life-Threatening Exacerbation',
                description: 'Silent chest, cyanosis, poor respiratory effort, AMS, or exhaustion.\\n\\n**Immediate actions:**\\n• Continuous nebs + IV magnesium\\n• Prepare for BiPAP or intubation\\n• ICU admission\\n• Consider IV ketamine for bronchodilation',
                colorVar: '--color-danger'
            };
        }
        // Severe criteria
        if (spo2 < 92 || rr > 30 || hr > 120 || pef < 50 || speaking === 1 || accessory === 1) {
            return {
                value: 'Severe',
                label: 'Severe Exacerbation',
                description: 'Significant respiratory distress, accessory muscle use, tachypnea.\\n\\n**Treatment:**\\n• Continuous albuterol nebs\\n• IV magnesium 2g over 20 min\\n• Prednisone 60mg or methylpred 125mg IV\\n• Consider BiPAP if tiring\\n• Admit to monitored bed',
                colorVar: '--color-danger'
            };
        }
        // Moderate criteria
        if ((spo2 >= 92 && spo2 <= 95) || (rr >= 20 && rr <= 30) || (pef >= 50 && pef < 70)) {
            return {
                value: 'Moderate',
                label: 'Moderate Exacerbation',
                description: 'Dyspnea with activity, speaking in phrases, some accessory use.\\n\\n**Treatment:**\\n• Albuterol nebs q20min x3, then reassess\\n• Ipratropium with first 3 nebs\\n• Prednisone 40-60mg PO\\n• Reassess in 1-2h for disposition',
                colorVar: '--color-warning'
            };
        }
        // Mild
        if (spo2 > 95 && rr < 20 && pef >= 70) {
            return {
                value: 'Mild',
                label: 'Mild Exacerbation',
                description: 'Dyspnea on exertion only, speaking in sentences, no accessory use.\\n\\n**Treatment:**\\n• Albuterol MDI 4-8 puffs or neb x1-2\\n• Prednisone 40mg PO x5 days\\n• Outpatient management\\n• Close follow-up in 1-2 days',
                colorVar: '--color-primary'
            };
        }
        return { value: 'Assess', label: 'Enter Values', description: 'Enter vital signs and clinical findings to determine severity', colorVar: '--color-text-muted' };
    },
};
export const PEF_PERCENT_PREDICTED_CALCULATOR = {
    id: 'pef-percent',
    title: 'Peak Flow % Predicted',
    subtitle: 'PEF Calculation',
    description: 'Calculates predicted peak expiratory flow (PEF) based on age, sex, and height. Compares measured PEF to predicted to assess severity.',
    fields: [
        { name: 'age', label: 'Age', type: 'number', points: 0, unit: 'years', description: 'Patient age (15-85 years)' },
        {
            name: 'sex',
            label: 'Sex',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Male', points: 1 },
                { label: 'Female', points: 0 },
            ],
        },
        { name: 'height-ft', label: 'Height (feet)', type: 'number', points: 0, unit: 'ft', description: 'Feet portion of height' },
        { name: 'height-in', label: 'Height (inches)', type: 'number', points: 0, unit: 'in', description: 'Inches portion of height (0-11)' },
        { name: 'measured-pef', label: 'Measured PEF', type: 'number', points: 0, unit: 'L/min', description: 'Actual peak flow measurement' },
    ],
    results: [],
    thresholdNote: '>80% = Normal, 50-80% = Moderate obstruction, <50% = Severe obstruction',
    citations: [
        'Nunn AJ, Gregg I. New regression equations for predicting peak expiratory flow in adults. BMJ. 1989;298(6680):1068-1070.',
        'GINA 2024 Report. Global Strategy for Asthma Management and Prevention.',
    ],
    computeResult: (values) => {
        const age = values['age'] || 0;
        const sex = values['sex'] || 0; // 1 = male, 0 = female
        const heightFt = values['height-ft'] || 0;
        const heightInExtra = values['height-in'] || 0;
        const heightIn = (heightFt * 12) + heightInExtra; // total inches
        const measuredPef = values['measured-pef'] || 0;
        if (age <= 0 || heightIn <= 0) {
            return { value: '--', label: 'Enter Values', description: 'Enter age, sex, and height (feet + inches) to calculate predicted PEF', colorVar: '--color-text-muted' };
        }
        // Convert height to cm
        const heightCm = heightIn * 2.54;
        // Nunn & Gregg equations (age 15-85, height in cm)
        let predictedPef;
        if (sex === 1) {
            // Male: PEF = (0.544 x height) - (0.0151 x age) - 58.8 (in L/min, using height in cm)
            // More accurate: Male: exp(0.544 × height(m) - 0.0151 × age - 74.7) × 60
            predictedPef = ((heightCm * 5.48) - (age * 1.58) - 404);
        }
        else {
            // Female: PEF = ((height × 3.72) - (age × 1.16) - 236)
            predictedPef = ((heightCm * 3.72) - (age * 1.16) - 236);
        }
        predictedPef = Math.round(predictedPef);
        if (measuredPef <= 0) {
            return {
                value: `${predictedPef} L/min`,
                label: 'Predicted PEF',
                description: `**Predicted PEF:** ${predictedPef} L/min\\n\\nEnter measured PEF to calculate % predicted.`,
                colorVar: '--color-primary'
            };
        }
        const percentPredicted = Math.round((measuredPef / predictedPef) * 100);
        if (percentPredicted >= 80) {
            return {
                value: `${percentPredicted}%`,
                label: 'Normal',
                description: `**Measured:** ${measuredPef} L/min\\n**Predicted:** ${predictedPef} L/min\\n**% Predicted:** ${percentPredicted}%\\n\\n≥80% = Normal / Mild obstruction`,
                colorVar: '--color-primary'
            };
        }
        else if (percentPredicted >= 50) {
            return {
                value: `${percentPredicted}%`,
                label: 'Moderate Obstruction',
                description: `**Measured:** ${measuredPef} L/min\\n**Predicted:** ${predictedPef} L/min\\n**% Predicted:** ${percentPredicted}%\\n\\n50-79% = Moderate obstruction\\nContinue bronchodilator therapy, reassess after treatment`,
                colorVar: '--color-warning'
            };
        }
        else {
            return {
                value: `${percentPredicted}%`,
                label: 'Severe Obstruction',
                description: `**Measured:** ${measuredPef} L/min\\n**Predicted:** ${predictedPef} L/min\\n**% Predicted:** ${percentPredicted}%\\n\\n<50% = Severe obstruction\\nAggressive treatment, consider IV magnesium, prepare for escalation`,
                colorVar: '--color-danger'
            };
        }
    },
};
export const ASTHMA_BIPAP_SETTINGS_CALCULATOR = {
    id: 'asthma-bipap',
    title: 'BiPAP Settings for Asthma',
    subtitle: 'NIV in Severe Asthma',
    description: 'Starting settings and titration guidance for BiPAP in severe asthma exacerbation. Key differences from COPD: lower EPAP to avoid air trapping.',
    fields: [
        { name: 'high-drive', label: 'High respiratory drive', type: 'toggle', points: 0, description: 'Tachypnea, agitation, accessory muscle use' },
        { name: 'hypercapnia', label: 'Hypercapnia on ABG', type: 'toggle', points: 0, description: 'PaCO2 >45 mmHg' },
        { name: 'air-trapping', label: 'Significant air trapping', type: 'toggle', points: 0, description: 'Auto-PEEP present, difficulty exhaling' },
    ],
    results: [],
    thresholdNote: 'Start with lower pressures than COPD. Goal: reduce work of breathing without worsening air trapping.',
    citations: [
        'Lim WJ, et al. Non-invasive positive pressure ventilation for treatment of respiratory failure due to severe acute exacerbations of asthma. Cochrane Database Syst Rev. 2012;12:CD004360.',
        'EMCrit IBCC - Asthma chapter. PulmCrit 2024.',
        'Brenner B, et al. The clinical presentation of acute asthma in adults and children. Clin Rev Allergy Immunol. 2018;55(3):332-344.',
    ],
    computeResult: (values) => {
        const highDrive = values['high-drive'] || 0;
        const hypercapnia = values['hypercapnia'] || 0;
        const airTrapping = values['air-trapping'] || 0;
        let ipapStart = 10;
        let ipapTarget = 12;
        let epapStart = 3;
        let epapTarget = 5;
        let notes = [];
        if (hypercapnia === 1) {
            ipapTarget = 14;
            notes.push('Hypercapnic: May need higher IPAP for ventilation');
        }
        if (airTrapping === 1) {
            epapStart = 3;
            epapTarget = 4;
            notes.push('Air trapping: Keep EPAP low (3-4) to avoid worsening auto-PEEP');
        }
        if (highDrive === 1) {
            notes.push('High drive: May need sedation (ketamine preferred) if unable to synchronize');
        }
        const notesText = notes.length > 0 ? '\\n\\n**Adjustments:**\\n• ' + notes.join('\\n• ') : '';
        return {
            value: `${ipapStart}-${ipapTarget}/${epapStart}-${epapTarget}`,
            label: 'BiPAP Settings',
            description: `**Starting settings:**\\n• IPAP: ${ipapStart}-12 cm H2O\\n• EPAP: ${epapStart}-5 cm H2O\\n• FiO2: Titrate for SpO2 92-95%\\n• Backup rate: 10-12/min\\n\\n**Target settings:**\\n• IPAP: ${ipapTarget}-16 cm H2O (titrate for comfort, Vt 6-8 mL/kg)\\n• EPAP: ${epapTarget} cm H2O (keep low to avoid air trapping)\\n\\n**Key differences from COPD BiPAP:**\\n• Lower EPAP (3-5 vs 5-8)\\n• Goal is comfort + work of breathing, not CO2 clearance\\n• Watch for air trapping - if worsening, lower EPAP${notesText}\\n\\n**Failure signs:** Worsening air trapping, fatigue, AMS → prepare for intubation`,
            colorVar: '--color-primary'
        };
    },
};
export const ASTHMA_VENT_SETTINGS_CALCULATOR = {
    id: 'asthma-vent',
    title: 'Asthma Vent Settings',
    subtitle: 'Post-Intubation Ventilator Management',
    description: 'Initial ventilator settings for intubated asthma patient. Key: prevent air trapping with low RR, long expiratory time, and permissive hypercapnia.',
    fields: [
        { name: 'ibw', label: 'Ideal Body Weight', type: 'number', points: 0, unit: 'kg', description: 'Use IBW calculator if needed' },
    ],
    results: [],
    thresholdNote: 'Priority: Prevent air trapping and barotrauma. Permissive hypercapnia is acceptable (pH >7.2).',
    citations: [
        'Leatherman J. Mechanical ventilation for severe asthma. Chest. 2015;147(6):1671-1680.',
        'Brenner B, et al. The clinical presentation of acute asthma in adults and children. Clin Rev Allergy Immunol. 2018;55(3):332-344.',
        'EMCrit IBCC - Asthma chapter. PulmCrit 2024.',
    ],
    computeResult: (values) => {
        const ibw = values['ibw'] || 0;
        if (ibw <= 0) {
            return { value: '--', label: 'Enter IBW', description: 'Enter ideal body weight in kg. Use IBW calculator if needed.', colorVar: '--color-text-muted' };
        }
        const tvLow = Math.round(ibw * 6);
        const tvHigh = Math.round(ibw * 8);
        return {
            value: `TV ${tvLow}-${tvHigh} mL`,
            label: 'Vent Settings',
            description: `**INITIAL SETTINGS (${ibw} KG IBW):**\n\n**MODE:** Volume Control (AC/VC)\n\n**TIDAL VOLUME:** ${tvLow}-${tvHigh} mL (6-8 mL/kg IBW)\n\n**RESPIRATORY RATE:** **10-14/min** (start low!)\n\n**I:E RATIO:** **1:4 to 1:5** (long expiratory time)\n\n**PEEP:** 0-5 cm H2O (minimal)\n\n**FIO2:** 100% initially, wean for SpO2 92-95%\n\n**TARGETS:**\n• Plateau pressure <30 cm H2O\n• Auto-PEEP <10 cm H2O\n• pH >7.2 (permissive hypercapnia OK)\n\n**AIR TRAPPING CHECK:**\nDo expiratory hold — if auto-PEEP >10:\n• Decrease RR\n• Increase I:E ratio\n• Sedate/paralyze if needed\n\n**SEDATION:** Deep sedation required\n• Propofol + fentanyl\n• Consider ketamine (bronchodilator)\n• Paralysis if severe dyssynchrony`,
            colorVar: '--color-primary'
        };
    },
};
export const ASTHMA_IBW_CALCULATOR = {
    id: 'asthma-ibw',
    title: 'Ideal Body Weight',
    subtitle: 'IBW for Vent Settings',
    description: 'Calculates ideal body weight for tidal volume calculation. Use IBW (not actual weight) for all ventilator settings.',
    fields: [
        {
            name: 'sex',
            label: 'Sex',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Male', points: 1 },
                { label: 'Female', points: 0 },
            ],
        },
        { name: 'height', label: 'Height', type: 'number', points: 0, unit: 'inches', description: 'Height in inches' },
    ],
    results: [],
    thresholdNote: 'Male: 50 + 2.3 × (height - 60). Female: 45.5 + 2.3 × (height - 60).',
    citations: [
        'Devine BJ. Gentamicin therapy. Drug Intell Clin Pharm. 1974;8:650-655.',
        'ARDSNet Protocol. NHLBI ARDS Network.',
    ],
    computeResult: (values) => {
        const sex = values['sex'] || 0; // 1 = male, 0 = female
        const heightIn = values['height'] || 0;
        if (heightIn <= 0) {
            return { value: '--', label: 'Enter Height', description: 'Enter height in inches to calculate IBW.', colorVar: '--color-text-muted' };
        }
        let ibw;
        if (sex === 1) {
            // Male: 50 + 2.3 × (height in inches - 60)
            ibw = 50 + 2.3 * (heightIn - 60);
        }
        else {
            // Female: 45.5 + 2.3 × (height in inches - 60)
            ibw = 45.5 + 2.3 * (heightIn - 60);
        }
        ibw = Math.round(ibw * 10) / 10;
        const tvLow = Math.round(ibw * 6);
        const tvHigh = Math.round(ibw * 8);
        const sexLabel = sex === 1 ? 'Male' : 'Female';
        return {
            value: `${ibw} kg`,
            label: 'Ideal Body Weight',
            description: `**${sexLabel.toUpperCase()}, ${heightIn}" TALL**\n\n**IBW:** **${ibw} kg**\n\n**TIDAL VOLUME RANGE:**\n• 6 mL/kg: ${tvLow} mL\n• 8 mL/kg: ${tvHigh} mL\n\n**FORMULA (${sexLabel.toUpperCase()}):**\n${sex === 1 ? '50' : '45.5'} + 2.3 × (${heightIn} - 60) = ${ibw} kg`,
            colorVar: '--color-primary'
        };
    },
};
// -------------------------------------------------------------------
// PEF Predicted (Peak Expiratory Flow) — Asthma severity
// -------------------------------------------------------------------
export const PEF_PREDICTED_CALCULATOR = {
    id: 'pef-predicted',
    title: 'PEF % Predicted',
    subtitle: 'Asthma exacerbation severity (peak expiratory flow)',
    description: 'Calculates predicted peak expiratory flow rate (PEF) using Nunn & Gregg reference equations, then compares observed PEF to predicted. Stratifies asthma exacerbation severity per NAEPP EPR-3 guidance. Valid for adults age 15-85.',
    fields: [
        { name: 'sex', label: 'Sex', type: 'select', points: 0, selectOptions: [
                { label: 'Male', points: 1 },
                { label: 'Female', points: 0 },
            ] },
        { name: 'age', label: 'Age (years)', type: 'number', points: 0, description: 'Valid range 15-85' },
        { name: 'height', label: 'Height (cm)', type: 'number', points: 0, description: 'Valid range 130-220 cm' },
        { name: 'observed-pef', label: 'Observed PEF (L/min)', type: 'number', points: 0, description: 'Best of 3 attempts' },
    ],
    results: [],
    computeResult: (values) => {
        const sexMale = values['sex'] === 1;
        const age = values['age'] || 0;
        const height = values['height'] || 0;
        const observed = values['observed-pef'] || 0;
        if (age < 15 || age > 85 || height < 130 || height > 220 || observed <= 0) {
            return {
                value: '—',
                label: 'Invalid input',
                description: 'Enter valid age (15-85), height (130-220 cm), and observed PEF.\n\nReference equations are validated only within these ranges.',
                colorVar: '--color-text-secondary',
            };
        }
        // Nunn & Gregg 1989 BMJ
        const predicted = sexMale
            ? Math.exp(0.544 * Math.log(age) - 0.0151 * age - 74.7 / height + 5.48)
            : Math.exp(0.376 * Math.log(age) - 0.0120 * age - 58.8 / height + 5.63);
        const pct = Math.round((observed / predicted) * 100);
        const predictedRounded = Math.round(predicted);
        let label, description, color;
        if (pct >= 80) {
            label = `${pct}% of predicted — Mild`;
            description = `**OBSERVED:** ${observed} L/min\n**PREDICTED:** ${predictedRounded} L/min\n\n**SEVERITY:** Mild exacerbation (PEF ≥80% predicted) — green zone\n\n**MANAGEMENT:**\n• SABA via MDI + spacer (4-8 puffs q20 min × 1 hr)\n• Consider oral corticosteroid if not improving within 1 hr\n• Reassess PEF in 1 hr — discharge candidate if stable >70% predicted\n• Asthma action plan and inhaler technique review`;
            color = '--color-primary';
        }
        else if (pct >= 50) {
            label = `${pct}% of predicted — Moderate`;
            description = `**OBSERVED:** ${observed} L/min\n**PREDICTED:** ${predictedRounded} L/min\n\n**SEVERITY:** Moderate exacerbation (PEF 50-79% predicted) — yellow zone\n\n**MANAGEMENT:**\n• Albuterol nebulized 2.5-5 mg + ipratropium 0.5 mg q20 min × 3 doses\n• **Oral corticosteroid:** prednisone 40-60 mg PO (or methylprednisolone 60-125 mg IV) — give early\n• Continuous SpO2, PEF q1h\n• Magnesium sulfate 2 g IV over 20 min if poor response after 1 hr\n• Reassess at 1, 2, 3 hours — admit if not improving to >70%`;
            color = '--color-warning';
        }
        else if (pct >= 33) {
            label = `${pct}% of predicted — Severe`;
            description = `**OBSERVED:** ${observed} L/min\n**PREDICTED:** ${predictedRounded} L/min\n\n**SEVERITY:** Severe exacerbation (PEF <50% predicted) — red zone\n\n**MANAGEMENT:**\n• Continuous nebulized albuterol (10-15 mg/hr)\n• Ipratropium 0.5 mg q20 min × 3 doses\n• Methylprednisolone 60-125 mg IV (or prednisone 40-60 mg PO)\n• Magnesium sulfate 2 g IV over 20 min — early\n• IV fluids if dehydrated\n• Consider IM epinephrine 0.3-0.5 mg if adjunct or anaphylaxis component\n• Admit (likely ICU); prepare for possible NIV or intubation if deteriorating`;
            color = '--color-danger';
        }
        else {
            label = `${pct}% of predicted — Life-threatening`;
            description = `**OBSERVED:** ${observed} L/min\n**PREDICTED:** ${predictedRounded} L/min\n\n**SEVERITY:** Life-threatening (PEF <33% predicted) — silent chest, exhaustion\n\n**IMMEDIATE ACTIONS:**\n• ICU activation — anesthesia/RT to bedside\n• Continuous nebulized albuterol + ipratropium\n• Methylprednisolone 125 mg IV\n• Magnesium sulfate 2 g IV bolus → may repeat\n• IM epinephrine 0.3-0.5 mg q5-15 min PRN\n• Ketamine 1-2 mg/kg if intubation needed (preserves bronchodilation)\n• Avoid sedation that suppresses respiratory drive prior to securing airway\n• If intubating: low TV (6 mL/kg IBW), low rate (8-10/min), permissive hypercapnia, prolonged expiration (I:E 1:4-1:5), watch for auto-PEEP and barotrauma`;
            color = '--color-danger';
        }
        return { value: String(pct), label, description, colorVar: color };
    },
    thresholdNote: 'PEF % predicted is the workhorse for asthma severity grading at the bedside. NAEPP EPR-3 cutoffs: ≥80% mild, 50-79% moderate, <50% severe, <33% life-threatening. The Nunn & Gregg equations approximate normal PEF; individual variation is wide — use the patient\'s personal best when available (more accurate than predicted). Score is guidance, not an absolute threshold; always integrate with appearance, work of breathing, mental status, and SpO2.',
    citations: [
        'Nunn AJ, Gregg I. New regression equations for predicting peak expiratory flow in adults. BMJ. 1989;298(6680):1068-1070.',
        'National Asthma Education and Prevention Program. Expert Panel Report 3 (EPR-3): Guidelines for the Diagnosis and Management of Asthma. NIH; 2007 (updated 2020).',
        'Cloutier MM et al. 2020 Focused Updates to the Asthma Management Guidelines. JACI. 2020;146(6):1217-1270.',
    ],
};
// -------------------------------------------------------------------
// PE RISK CATEGORY A-E (2026 AHA/ACC)
// -------------------------------------------------------------------
export const PE_RISK_CATEGORY_CALCULATOR = {
    id: 'pe-risk-category',
    title: 'PE Risk Category (A-E)',
    subtitle: '2026 AHA/ACC Pulmonary Embolism Severity Classification',
    description: 'The 2026 AHA/ACC framework replaces old massive/submassive terminology with a 5-category system (A-E) based on hemodynamics, RV strain, biomarkers, and clinical severity. Category determines reperfusion strategy.',
    fields: [
        { name: 'sbp90', label: 'SBP < 90 mmHg (sustained > 15 min) or vasopressor required', type: 'toggle', points: 100, description: 'Category E criterion — overrules all others' },
        { name: 'arrest', label: 'Cardiac arrest from PE', type: 'toggle', points: 100, description: 'Category E criterion' },
        { name: 'preArrest', label: 'Pre-arrest: HR < 40, transient hypotension, or rapid deterioration', type: 'toggle', points: 50, description: 'Category D criterion — bradycardia is most ominous' },
        { name: 'lactate', label: 'Lactate > 2 mmol/L', type: 'toggle', points: 10, description: '10% absolute mortality increase, HR 12 for death' },
        { name: 'rvDysfunction', label: 'RV dysfunction on echo or CT (RV/LV > 1.0)', type: 'toggle', points: 5 },
        { name: 'troponin', label: 'Elevated troponin', type: 'toggle', points: 4 },
        { name: 'bnp', label: 'Elevated BNP/NT-proBNP', type: 'toggle', points: 3 },
        { name: 'pesi', label: 'PESI > 85 (Class III+) or sPESI ≥ 1', type: 'toggle', points: 2 },
    ],
    results: [
        { min: -Infinity, max: 2, label: 'Category A', risk: 'Very Low Risk', mortality: '30-day mortality < 1%', colorVar: '--color-primary' },
        { min: 2, max: 5, label: 'Category B', risk: 'Low Risk', mortality: '30-day mortality 1-3%', colorVar: '--color-primary' },
        { min: 5, max: 50, label: 'Category C', risk: 'Intermediate Risk', mortality: '30-day mortality 3-15% — Activate PERT', colorVar: '--color-warning' },
        { min: 50, max: 100, label: 'Category D', risk: 'Pre-Failure (high-risk)', mortality: '30-day mortality > 15% — Reperfusion candidate', colorVar: '--color-danger' },
        { min: 100, max: Infinity, label: 'Category E', risk: 'Cardiopulmonary Failure', mortality: '30-day mortality 25-50% — Immediate reperfusion', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Category D-E → activate PERT, prepare reperfusion (thrombolysis / mechanical thrombectomy / ECMO). Category C → PERT + ICU monitoring. Category A-B → anticoagulation alone.',
    citations: [
        '2026 AHA/ACC Guideline for Management of Acute Pulmonary Embolism. Circulation. 2026.',
        'Konstantinides SV, et al. 2019 ESC Guidelines for Acute Pulmonary Embolism. Eur Heart J. 2020;41(4):543-603.',
        'Vanni S, et al. Prognostic Value of Plasma Lactate Levels Among Patients With Acute Pulmonary Embolism. Am J Med. 2013;126(11):1015.e1-1015.e7.',
    ],
    computeResult: (v) => {
        if (v['sbp90'] || v['arrest']) {
            return { value: 'E', label: 'Category E — Cardiopulmonary Failure', description: '**Immediate reperfusion indicated.** Mortality > 25%. Thrombolysis (alteplase 100 mg over 2h, or 50 mg IV bolus if arrest) OR mechanical thrombectomy / ECMO if available. Activate PERT NOW. Avoid intubation and fluid loading.', colorVar: '--color-danger' };
        }
        if (v['preArrest']) {
            return { value: 'D', label: 'Category D — Pre-Failure', description: '**Reperfusion candidate.** Mortality > 15%. HR < 40 is the most ominous sign. Strongly consider thrombolysis or mechanical thrombectomy. Activate PERT immediately. Norepinephrine for any BP drop.', colorVar: '--color-danger' };
        }
        const intermediatePoints = (v['lactate'] || 0) + (v['rvDysfunction'] || 0) + (v['troponin'] || 0) + (v['bnp'] || 0) + (v['pesi'] || 0);
        if (intermediatePoints >= 5) {
            return { value: 'C', label: 'Category C — Intermediate Risk', description: '**Activate PERT.** RV dysfunction + biomarkers. UFH preferred (allows rapid escalation). Mechanical thrombectomy now preferred over CDT (PEERLESS 2026) if intervention needed. ICU monitoring for deterioration.', colorVar: '--color-warning' };
        }
        if (intermediatePoints >= 2) {
            return { value: 'B', label: 'Category B — Low Risk', description: 'Normotensive, no RV strain. Standard anticoagulation. Consider DOAC. Outpatient management possible if HESTIA criteria met.', colorVar: '--color-primary' };
        }
        return { value: 'A', label: 'Category A — Very Low Risk', description: 'No risk markers. Outpatient anticoagulation (apixaban or rivaroxaban). Consider HESTIA / Geneva for outpatient eligibility.', colorVar: '--color-primary' };
    },
};
// -------------------------------------------------------------------
// ALTEPLASE PE DOSING (LYSIS TOOL)
// -------------------------------------------------------------------
export const ALTEPLASE_PE_DOSING_CALCULATOR = {
    id: 'alteplase-pe-dosing',
    title: 'PE Lysis & Reperfusion by Category',
    subtitle: 'Rapid Treatment Guideline per PE Category A–E (2026 AHA/ACC)',
    description: 'Pick the PE category (A → E) — get the rapid treatment protocol for that severity. Covers anticoagulation, systemic lysis (full / reduced / cardiac-arrest bolus), tenecteplase weight-based dosing, catheter-directed therapy, mechanical thrombectomy, and ECMO. Contraindication gates flip the recommendation to mechanical reperfusion.',
    fields: [
        { name: 'category', label: 'PE Category (from Risk Category A–E)', type: 'select', points: 0, selectOptions: [
                { label: 'A — Low risk (PESI I–II, normal RV, normal troponin)', points: 1 },
                { label: 'B — Intermediate-low (RV strain OR + troponin, hemodynamically stable)', points: 2 },
                { label: 'C — Intermediate-high (RV strain AND + troponin, ± lactate, stable BP)', points: 3 },
                { label: 'D — Pre-arrest / decompensating (SBP < 90, lactate > 4, rising HR, mottled)', points: 4 },
                { label: 'E — Cardiac arrest / peri-arrest', points: 5 },
            ] },
        { name: 'weight', label: 'Patient weight (kg)', type: 'number', points: 0, unit: 'kg', description: 'Used for tenecteplase weight-based ladder (Cat C/D alt)' },
        { name: 'priorHemorrhage', label: 'Prior ICH or known AVM', type: 'toggle', points: 100, description: 'Absolute contraindication to systemic lysis' },
        { name: 'recentStroke', label: 'Ischemic stroke within 3 months', type: 'toggle', points: 100, description: 'Absolute contraindication to systemic lysis' },
        { name: 'activeBleed', label: 'Active major bleeding', type: 'toggle', points: 100, description: 'Absolute contraindication to systemic lysis' },
        { name: 'recentSurgery', label: 'Major surgery within 3 weeks', type: 'toggle', points: 50, description: 'Relative — prefer CDT or mechanical' },
        { name: 'age75', label: 'Age > 75 years', type: 'toggle', points: 10, description: 'Higher bleeding risk — prefer reduced-dose' },
    ],
    results: [
        { min: 0, max: 100, label: 'Protocol Ready', risk: 'Follow category-specific plan below', mortality: '', colorVar: '--color-primary' },
        { min: 100, max: Infinity, label: 'Systemic Lysis Contraindicated', risk: 'Route to mechanical reperfusion', mortality: '', colorVar: '--color-danger' },
    ],
    thresholdNote: 'UFH WITHOUT bolus once lysis is imminent. Give lytic BEFORE full heparin. Activate PERT for Category C and above.',
    citations: [
        '2026 AHA/ACC Guideline for Management of Acute Pulmonary Embolism. Circulation. 2026.',
        'Konstantinides SV, et al. 2019 ESC Guidelines for Acute Pulmonary Embolism. Eur Heart J. 2020;41(4):543-603.',
        'PEERLESS Investigators. Mechanical Thrombectomy vs Catheter-Directed Thrombolysis for Intermediate-High Risk PE. 2026.',
        'HI-PEITHO Investigators. Reduced-Dose tPA with USAT vs Anticoagulation Alone for Intermediate-High Risk PE. 2026.',
        'Sharifi M, et al. MOPETT Trial: Moderate PE Treated With Thrombolysis. Am J Cardiol. 2013;111(2):273-7.',
        'Meyer G, et al. PEITHO: Fibrinolysis for Intermediate-Risk PE. N Engl J Med. 2014;370(15):1402-1411.',
    ],
    computeResult: (v) => {
        const cat = v['category'] || 0;
        const wt = v['weight'] || 0;
        const absoluteCI = (v['priorHemorrhage'] || 0) + (v['recentStroke'] || 0) + (v['activeBleed'] || 0) >= 100;
        const relativeRisk = (v['recentSurgery'] || 0) + (v['age75'] || 0);
        const reducedPreferred = (v['age75'] || 0) >= 10;
        // Tenecteplase weight ladder
        let tnk = '50 mg';
        if (wt > 0 && wt < 60)
            tnk = '30 mg';
        else if (wt < 70)
            tnk = '35 mg';
        else if (wt < 80)
            tnk = '40 mg';
        else if (wt < 90)
            tnk = '45 mg';
        const tnkLine = wt > 0 ? `Tenecteplase ${tnk} IV bolus over 5–10 sec (off-label for PE)` : `Tenecteplase weight-based: <60kg 30mg • 60–69 35mg • 70–79 40mg • 80–89 45mg • ≥90 50mg, IV bolus over 5–10 sec`;
        if (cat === 0) {
            return { value: 'Select Category', label: 'Pick a PE Category to See Protocol', description: 'Choose **Category A through E** above to load the rapid treatment guideline for that severity. Use the **PE Risk Category** tool if you have not yet assigned a category.', colorVar: '--color-muted' };
        }
        // -------- CATEGORY A: Low risk --------
        if (cat === 1) {
            return {
                value: 'Anticoagulate + outpatient consideration',
                label: 'Category A — Low Risk',
                description: '**Anticoagulation only. NO lysis. NO catheter therapy.**\n\n**First-line (preferred, oral):**\n• Apixaban 10 mg PO BID × 7 days → 5 mg BID\n• OR Rivaroxaban 15 mg PO BID × 21 days → 20 mg daily\n\n**Parenteral alternative:**\n• Enoxaparin 1 mg/kg SC q12h (CrCl ≥ 30) bridge to warfarin if DOAC contraindicated\n\n**Disposition:**\n• Consider outpatient management per HESTIA / sPESI = 0\n• Confirm follow-up within 72 h, return precautions for chest pain / syncope / hypoxia\n• No PERT activation needed',
                colorVar: '--color-primary'
            };
        }
        // -------- CATEGORY B: Intermediate-low --------
        if (cat === 2) {
            return {
                value: 'Anticoagulate + monitored bed',
                label: 'Category B — Intermediate-Low',
                description: '**Therapeutic anticoagulation. NO routine lysis. Watch for escalation to Cat C.**\n\n**First-line (parenteral, allows quick switch to lysis if deteriorates):**\n• UFH 80 U/kg bolus → 18 U/kg/hr titrated to aPTT 1.5–2.3× control (skip bolus if any chance of lysis in next hour)\n• OR Enoxaparin 1 mg/kg SC q12h\n\n**Or DOAC if stable course expected:**\n• Apixaban 10 mg PO BID × 7d → 5 mg BID\n• Rivaroxaban 15 mg PO BID × 21d → 20 mg daily\n\n**Monitoring:**\n• Telemetry / stepdown\n• Serial troponin q6h × 2, lactate, bedside echo if not already done\n• Reassess for Category C upgrade (HR ↑, BP ↓, RV worsening, lactate ↑)\n\n**Disposition:** Admit medicine/step-down. No PERT unless escalating.',
                colorVar: '--color-primary'
            };
        }
        // -------- CATEGORY C: Intermediate-high --------
        if (cat === 3) {
            if (absoluteCI) {
                return {
                    value: 'Mechanical reperfusion (lysis contraindicated)',
                    label: 'Category C — Intermediate-High, CI to Lysis',
                    description: '**Absolute contraindication to systemic lysis. Route to mechanical reperfusion.**\n\n**Anticoagulation:**\n• UFH WITHOUT bolus, 18 U/kg/hr, target aPTT 1.5–2.3× (no bolus to keep mechanical options open)\n\n**Activate PERT NOW** (cardiology + IR + CT surgery + ECMO).\n\n**Reperfusion options (PEERLESS 2026 prefers mechanical over CDT for intermediate-high):**\n1. **Mechanical thrombectomy** (FlowTriever / Inari) — first-line if available\n2. **Catheter-directed thrombolysis** (USAT / EKOS) — alternative\n3. **Surgical embolectomy** if center capable\n\n**Avoid:** systemic alteplase, systemic tenecteplase.',
                    colorVar: '--color-danger'
                };
            }
            return {
                value: 'PERT activate + USAT/mechanical, reduced-dose lytic standby',
                label: 'Category C — Intermediate-High',
                description: '**PERT activation. Reperfusion candidate. Reduced-dose lytic is the lytic of choice if needed.**\n\n**Anticoagulation:**\n• UFH WITHOUT bolus if lysis in next hour, 18 U/kg/hr, target aPTT 1.5–2.3×\n\n**Reperfusion (first-line per PEERLESS 2026):**\n1. **Mechanical thrombectomy** (FlowTriever / Inari) — preferred\n2. **Catheter-directed therapy** (USAT / EKOS) — alternative\n\n**Reduced-dose systemic lysis (if no cath option, escalation imminent, or HI-PEITHO 2026 path):**\n• **Alteplase 50 mg IV over 2 hours** (10 mg bolus then 40 mg infusion)\n• MOPETT regimen — mortality + RV recovery benefit at this dose\n• Hold heparin during infusion; resume when aPTT < 2× control\n\n**Tenecteplase alternative (single bolus):**\n• ' + tnkLine + '\n\n**Bedside resus:** see Crashing PE Resus Checklist tool.\n\n**Disposition:** ICU.',
                colorVar: '--color-warning'
            };
        }
        // -------- CATEGORY D: Pre-arrest / decompensating --------
        if (cat === 4) {
            if (absoluteCI) {
                return {
                    value: 'Mechanical thrombectomy + ECMO bridge',
                    label: 'Category D — Decompensating, CI to Lysis',
                    description: '**Pre-arrest with absolute CI to lysis. Mechanical reperfusion + ECMO bridge.**\n\n**Resus first (every minute counts):**\n• High-flow O₂ (NRB 15 L or HFNC) — 100% O₂ is a pulmonary vasodilator\n• AVOID intubation if at all possible (positive pressure ↓ RV preload, ↑ afterload — crashes patient)\n• Norepinephrine early, target MAP > 65; push-dose phenylephrine 100–200 mcg as bridge\n• Fluids ≤ 500 mL or stopped (volume worsens RV failure unless clearly hypovolemic)\n• Bedside echo: confirm RV strain, McConnell, D-sign\n\n**Anticoagulation:**\n• UFH WITHOUT bolus, 500–800 U/hr until reperfusion plan locked\n\n**PERT NOW. ECMO team activation in parallel.**\n\n**Reperfusion (lysis contraindicated):**\n1. **Mechanical thrombectomy** — first choice (FlowTriever / Inari)\n2. **VA-ECMO bridge** if cath delayed or ongoing decompensation\n3. **Surgical embolectomy** if center capable',
                    colorVar: '--color-danger'
                };
            }
            const lyticChoice = (reducedPreferred || relativeRisk >= 50)
                ? '**Reduced-dose alteplase 50 mg IV over 2 hours** (10 mg bolus + 40 mg infusion) — age/bleeding risk gates the dose. HI-PEITHO 2026 supports this dose for intermediate-high to decompensating.'
                : '**Alteplase 100 mg IV over 2 hours** (10–20 mg bolus over 1–2 min, then 80–90 mg over 2 h). Standard adult lytic dose.';
            return {
                value: 'Systemic lysis NOW + PERT + mechanical backup',
                label: 'Category D — Pre-arrest / Decompensating',
                description: '**Reperfusion within minutes. Systemic lysis is the fastest option — give it.**\n\n**Resus bundle (parallel to drawing up lytic):**\n• High-flow O₂ (NRB 15 L or HFNC)\n• AVOID intubation — push-dose norepi / phenylephrine first\n• Norepinephrine infusion, MAP > 65\n• Fluids ≤ 500 mL or stopped\n• Bedside echo confirming RV strain\n\n**Lysis (choose one):**\n• ' + lyticChoice + '\n• **Tenecteplase alternative:** ' + tnkLine + '\n\n**Heparin:** UFH WITHOUT bolus, ≤ 500 U/hr during lytic infusion. Give lytic BEFORE full heparin. Resume full heparin when aPTT < 2× control after infusion.\n\n**Mechanical backup (parallel activation):** PERT for cath lab / FlowTriever, ECMO team standby.\n\n**Monitoring:** hemorrhage check q15 min × 2h then q30 min × 6h. Watch for ROSC of RV (HR ↓, BP ↑, lactate ↓, urine output return).',
                colorVar: '--color-warning'
            };
        }
        // -------- CATEGORY E: Cardiac arrest / peri-arrest --------
        if (cat === 5) {
            const tnkArrestLine = wt > 0
                ? `Tenecteplase ${tnk} IV bolus (weight-based) as alternative single-bolus option`
                : `Tenecteplase weight-based bolus (<60kg 30mg • 60–69 35mg • 70–79 40mg • 80–89 45mg • ≥90 50mg) as alternative`;
            if (absoluteCI) {
                return {
                    value: 'ECMO + emergent thrombectomy (lysis contraindicated, no good options)',
                    label: 'Category E — Arrest, CI to Lysis',
                    description: '**Cardiac arrest with absolute contraindication to systemic lysis. Mechanical only.**\n\n**During CPR:**\n• High-quality compressions, do NOT stop for procedure\n• Continue ACLS (epi q3–5 min, etc.)\n• AVOID intubation if pre-arrest still has pulses — bag-mask preferred\n\n**Reperfusion (limited options):**\n1. **VA-ECMO during CPR (eCPR)** — activate immediately, only realistic option for survival\n2. **Mechanical thrombectomy** if ECMO bridge achieved or witnessed arrest with rapid ROSC\n3. **Surgical embolectomy** rarely feasible in arrest\n\n**Reality check:** survival without lysis in arrested PE is very low. Document CI clearly. Family discussion.',
                    colorVar: '--color-danger'
                };
            }
            return {
                value: 'Alteplase 50 mg IV PUSH + continue CPR ≥ 60 min',
                label: 'Category E — Cardiac Arrest',
                description: '**Push lytic during CPR. Time is myocardium and brain.**\n\n**Lytic (push, do NOT stop CPR):**\n• **Alteplase 50 mg IV BOLUS** over 1–2 min through peripheral or central line\n• Continue CPR ≥ 60 min after bolus (lytic needs circulation to reach clot)\n• Consider **second 50 mg bolus at 15 min** if no ROSC\n• ' + tnkArrestLine + '\n\n**Parallel actions:**\n• ACLS unchanged (epi q3–5 min, etc.)\n• AVOID over-ventilation — 8–10 breaths/min, low PEEP\n• **Activate ECMO / eCPR team NOW**\n• Norepi / vasopressin ready for ROSC\n\n**Post-ROSC:**\n• Heparin AFTER lytic when stable\n• Targeted temp management per local protocol\n• Bedside echo to confirm RV recovery\n• Cath / IR consult for adjunctive mechanical clearance if residual\n\n**Resus checklist:** use Crashing PE Resus Checklist tool to confirm bundle.',
                colorVar: '--color-danger'
            };
        }
        return { value: '—', label: 'Select Category', description: 'Choose Category A–E above to load the rapid treatment protocol.', colorVar: '--color-muted' };
    },
};
// -------------------------------------------------------------------
// PE RESUSCITATION CHECKLIST
// -------------------------------------------------------------------
export const PE_RESUS_CHECKLIST_CALCULATOR = {
    id: 'pe-resus-checklist',
    title: 'Crashing PE Resus Checklist',
    subtitle: 'Bedside Action List for Category D-E PE',
    description: 'Real-time checklist for the crashing PE patient. Each item earns 1 point — aim for all 8 in the first 15 minutes. AVOID standard shock resuscitation (intubation worsens RV, fluids worsen RV failure).',
    fields: [
        { name: 'highFlowO2', label: 'High-flow O₂ (NRB 15 L/min or HFNC) applied', type: 'toggle', points: 1, description: '100% O₂ is a pulmonary vasodilator — first move' },
        { name: 'avoidIntubation', label: 'Intubation deferred or limited to refractory hypoxia', type: 'toggle', points: 1, description: 'Positive pressure ↓ RV preload + ↑ RV afterload' },
        { name: 'norepi', label: 'Norepinephrine started early (target MAP > 65)', type: 'toggle', points: 1, description: 'Push-dose phenylephrine 100-200 mcg as bridge' },
        { name: 'noFluids', label: 'Fluids limited to ≤ 500 mL (or stopped)', type: 'toggle', points: 1, description: 'Volume worsens RV failure unless clearly hypovolemic' },
        { name: 'pertActivated', label: 'PERT activated (cardiology / IR / CT surgery / ECMO)', type: 'toggle', points: 1, description: 'Class 1 recommendation 2026 AHA/ACC' },
        { name: 'lyticReady', label: 'Alteplase or tenecteplase at bedside / drawn up', type: 'toggle', points: 1, description: 'Even if not yet given — ready for deterioration' },
        { name: 'ufhStarted', label: 'UFH started without bolus (if no lytic given yet)', type: 'toggle', points: 1, description: '≤ 500 U/hr if lytic imminent — full dose otherwise' },
        { name: 'echoDone', label: 'Bedside echo done (RV strain, McConnell, D-sign)', type: 'toggle', points: 1, description: 'Confirms RV dysfunction + rules out other shock' },
    ],
    results: [
        { min: -Infinity, max: 4, label: '< 4/8', risk: 'Incomplete resuscitation', mortality: 'Reassess and complete missing items', colorVar: '--color-danger' },
        { min: 4, max: 7, label: '4-6/8', risk: 'Partial resuscitation', mortality: 'Complete remaining items', colorVar: '--color-warning' },
        { min: 7, max: Infinity, label: '7-8/8', risk: 'Full Bundle Complete', mortality: 'Reassess every 5-10 min until reperfusion', colorVar: '--color-primary' },
    ],
    thresholdNote: 'Bundle target: all 8 items within the first 15 min for Category D-E PE. Re-check after every intervention.',
    citations: [
        '2026 AHA/ACC Guideline for Management of Acute Pulmonary Embolism. Circulation. 2026.',
        'Weingart S, EMCrit Crashing PE protocol.',
        'Konstantinides SV, et al. 2019 ESC Guidelines for Acute Pulmonary Embolism. Eur Heart J. 2020;41(4):543-603.',
    ],
};
// -------------------------------------------------------------------
// I:E Ratio Calculator
// -------------------------------------------------------------------
export const IE_RATIO_CALCULATOR = {
    id: 'ie-ratio',
    title: 'I:E Ratio Calculator',
    subtitle: 'Inspiratory-to-expiratory ratio from rate and Ti',
    description: 'Computes the I:E ratio from the set respiratory rate and inspiratory time, and checks it against the 1:4 to 1:5 target for severe obstructive physiology.',
    fields: [
        { name: 'resp-rate', label: 'Respiratory rate', type: 'number', points: 0, valueIsPoints: true, unit: 'breaths/min', description: 'The SET rate, not the patient\'s total triggered rate.' },
        { name: 'insp-time', label: 'Inspiratory time (Ti)', type: 'number', points: 0, valueIsPoints: true, unit: 'seconds', description: 'SECONDS, not %Ti. If your vent is set by flow, read Ti off the displayed waveform.' },
    ],
    results: [],
    thresholdNote: 'Applies to controlled mechanical ventilation in obstructive physiology. The ratio is meaningless in a spontaneously breathing or heavily triggering patient — the patient\'s own effort sets the real timing, so deepen sedation and consider paralysis before trusting this number. Diminishing returns: once minute ventilation is at or below ~10 L/min, further rate reduction buys very little (plateau fell only ~2 cm H₂O going from 18 to 12 and again from 12 to 6 breaths/min in Leatherman\'s series) — at that point the problem is bronchospasm, not ventilator settings. Do NOT use in ARDS, where the target ratio and the entire management logic are different. This calculator does not measure auto-PEEP; a "target" I:E does not exclude dangerous hyperinflation. Perform an expiratory hold.',
    citations: [
        'Leatherman J. Mechanical ventilation for severe asthma. Chest. 2015;147(6):1671-1680. PMID 26033128.',
        'Leatherman JW, McArthur C, Shapiro RS. Effect of prolongation of expiratory time on dynamic hyperinflation in mechanically ventilated patients with severe asthma. Crit Care Med. 2004;32(7):1542-1545. PMID 15241100.',
        'Tuxen DV, Lane S. The effects of ventilatory pattern on hyperinflation, airway pressures, and circulation in mechanical ventilation of patients with severe air-flow obstruction. Am Rev Respir Dis. 1987;136(4):872-879. PMID 3662241.',
        'Global Initiative for Asthma. Global Strategy for Asthma Management and Prevention. 2024 update.',
    ],
    computeResult: (values) => {
        const rr = values['resp-rate'] || 0;
        const ti = values['insp-time'] || 0;
        if (rr <= 0 || ti <= 0) {
            return {
                value: '--',
                label: 'Enter rate and Ti',
                description: 'Enter the **set** respiratory rate and the inspiratory time in **seconds**.\n\nTarget in severe asthma/COPD is **1:4 to 1:5**.\n\nTypical starting point: rate 10, Ti 1.0 s → 1:5.0.',
                colorVar: '--color-text-muted',
            };
        }
        // A Ti entered as a percentage (e.g. "33") rather than seconds produces garbage.
        if (ti > 5) {
            return {
                value: '⚠',
                label: 'Ti looks like a percentage',
                description: `**${ti} seconds is not a plausible inspiratory time.**\n\nMany ventilators display inspiratory time as **%Ti** of the cycle. If your vent reads "33", that is 33 **percent**, not 33 seconds.\n\nEnter Ti in **seconds** — typically **0.6 to 1.5 s** in an adult.`,
                colorVar: '--color-danger',
            };
        }
        const tct = Math.round((60 / rr) * 100) / 100;
        const te = Math.round((tct - ti) * 100) / 100;
        const lengthenBlock = '\n\n**TO LENGTHEN EXPIRATION — IN THIS ORDER:**\n1. **Drop the respiratory rate first** (8–12/min, go as low as 8). Highest yield by far.\n2. **Increase inspiratory flow to 60–80 L/min** — shortens Ti, lengthens Te. Accepts a higher peak pressure, which is fine.\n3. **Reduce tidal volume** to 6 mL/kg IBW. Lowest yield of the three.\n\n**NEVER invert the ratio in obstruction.** Inverse-ratio ventilation is an ARDS manoeuvre and will kill an asthmatic.\n\n**WATCH THE PLATEAU, NOT THE PEAK:**\n• **Plateau <30 cm H₂O** — this is the number that predicts barotrauma\n• **Auto-PEEP <10 cm H₂O** — measure it with an expiratory hold\n• High peak with a normal plateau = airway resistance, expected in asthma, do not chase it\n\n**IF THE PATIENT SUDDENLY DECOMPENSATES:**\nDisconnect from the circuit and let them exhale for 30–60 s while you compress the chest. Then look for pneumothorax. Breath-stacking and tension pneumothorax present identically.\n\n**PERMISSIVE HYPERCAPNIA IS THE POINT.** pH >7.2 is acceptable. Do not increase the rate to fix the CO₂.';
        if (te <= 0) {
            return {
                value: 'IMPOSSIBLE',
                label: 'Ti exceeds the cycle time',
                description: `**Ti ${ti} s does not fit inside a ${tct} s cycle at rate ${rr}.**\n\nThere is no expiratory time left. This is an inverse-ratio setting and it is lethal in obstructive physiology.\n\n**Drop the rate or shorten Ti immediately.**${lengthenBlock}`,
                colorVar: '--color-danger',
            };
        }
        const ratio = Math.round((te / ti) * 10) / 10;
        let verdict;
        let label;
        let colorVar;
        if (ratio < 2.0) {
            label = 'Critically short expiratory time';
            verdict = '**CRITICALLY SHORT EXPIRATORY TIME.** This is the classic breath-stacking setup. Drop the rate now.';
            colorVar = '--color-danger';
        }
        else if (ratio < 4.0) {
            label = 'Below target for obstruction';
            verdict = '**BELOW TARGET FOR OBSTRUCTION.** Acceptable for normal lungs, too short for severe asthma or COPD. Lengthen expiration.';
            colorVar = '--color-warning';
        }
        else if (ratio <= 6.0) {
            label = 'Target for severe asthma/COPD';
            verdict = '**IN TARGET for severe asthma/COPD.** Now confirm with an expiratory hold that auto-PEEP is <10 cm H₂O — a target I:E does not exclude hyperinflation.';
            colorVar = '--color-primary';
        }
        else {
            label = 'Very long expiratory time';
            verdict = '**VERY LONG EXPIRATION.** Acceptable in severe obstruction, but check that minute ventilation is still adequate and the pH is above 7.2.';
            colorVar = '--color-decision-active';
        }
        return {
            value: `1 : ${ratio.toFixed(1)}`,
            label,
            description: `**TOTAL CYCLE TIME:** ${tct} s  |  **INSPIRATORY:** ${ti} s  |  **EXPIRATORY: ${te} s**\n\n**TARGET IN SEVERE ASTHMA/COPD: 1:4 to 1:5**\n\n${verdict}${lengthenBlock}`,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// LVOT VTI / Stroke Volume Calculator
// -------------------------------------------------------------------
export const VTI_CALCULATOR = {
    id: 'vti-calculator',
    title: 'LVOT VTI / Stroke Volume',
    subtitle: 'Stroke volume, cardiac output, and passive leg raise response',
    description: 'Computes stroke volume and cardiac output from LVOT diameter and velocity-time integral, and interprets the passive leg raise change against the published measurement noise floor.',
    fields: [
        { name: 'lvot-diameter', label: 'LVOT diameter', type: 'number', points: 0, valueIsPoints: true, unit: 'cm', description: 'CENTIMETRES. Parasternal long axis, mid-systole, inner-edge to inner-edge. Typically 1.8–2.4 cm.' },
        { name: 'vti-baseline', label: 'Baseline LVOT VTI', type: 'number', points: 0, valueIsPoints: true, unit: 'cm', description: 'The VTI (a distance, cm) — NOT peak velocity (cm/s). Apical 5-chamber, PW gate at the LVOT, average 3 beats (5 if AF).' },
        { name: 'heart-rate', label: 'Heart rate', type: 'number', points: 0, valueIsPoints: true, unit: 'bpm', description: 'At the time of the VTI trace.' },
        { name: 'vti-plr', label: 'LVOT VTI after passive leg raise', type: 'number', points: 0, valueIsPoints: true, unit: 'cm', description: 'Optional. Measure 60–90 seconds after the leg raise.' },
    ],
    results: [],
    thresholdNote: 'Invalid in significant aortic stenosis, subaortic obstruction/LVOT gradient, aortic regurgitation, or a mechanical/prosthetic aortic valve — the LVOT area assumption fails. Unreliable in atrial fibrillation unless at least 5 consecutive beats are averaged. Passive leg raise is invalid with raised intra-abdominal pressure, lower-extremity amputation, pelvic or long-bone fracture, unstable spine, or raised intracranial pressure. The PW Doppler beam must be within ~20° of the flow axis or VTI is systematically underestimated. This calculator does NOT compute cardiac index — there is no BSA input — so do not use its cardiac output to titrate an inotrope against an index target. Single measurements are far less useful than trends in the same patient by the same operator.',
    citations: [
        'Monnet X, Marik P, Teboul JL. Passive leg raising for predicting fluid responsiveness: a systematic review and meta-analysis. Intensive Care Med. 2016;42(12):1935-1947. PMID 26825952.',
        'Jozwiak M, Mercado P, Teboul JL, et al. What is the lowest change in cardiac output that transthoracic echocardiography can detect? Crit Care. 2019;23(1):116. PMID 30971306.',
        'Cherpanath TGV, Hirsch A, Geerts BF, et al. Predicting fluid responsiveness by passive leg raising: a systematic review and meta-analysis of 23 clinical trials. Crit Care Med. 2016;44(5):981-991. PMID 26741579.',
        'Mitchell C, Rahko PS, Blauwet LA, et al. Guidelines for Performing a Comprehensive Transthoracic Echocardiographic Examination in Adults: Recommendations from the ASE. J Am Soc Echocardiogr. 2019;32(1):1-64. PMID 30282592.',
    ],
    computeResult: (values) => {
        const d = values['lvot-diameter'] || 0;
        const vti = values['vti-baseline'] || 0;
        const hr = values['heart-rate'] || 0;
        const vtiPlr = values['vti-plr'] || 0;
        if (d <= 0 || vti <= 0) {
            return {
                value: '--',
                label: 'Enter LVOT diameter and VTI',
                description: 'Enter the **LVOT diameter in cm** (typically 1.8–2.4) and the **baseline VTI in cm** (typically 18–22).\n\nVTI is the velocity-time **integral** — a distance. Do not enter peak velocity.',
                colorVar: '--color-text-muted',
            };
        }
        // Hard reject: diameter is squared, so a cm/mm mix-up produces a 100x error in CSA.
        if (d < 1.4 || d > 3.0) {
            return {
                value: '⚠',
                label: 'LVOT diameter out of range',
                description: `**${d} is outside the plausible adult LVOT range of 1.4–3.0 cm.**\n\nIf you entered **millimetres** (e.g. 20 instead of 2.0), the area is inflated **100-fold** and the cardiac output would read around 480 L/min.\n\n**The diameter is squared** — this is the single highest-harm input in this calculator. Re-enter in **centimetres**.`,
                colorVar: '--color-danger',
            };
        }
        // VTI is a distance in cm, typically 15-25. Peak velocity is 80-120 cm/s.
        if (vti > 60) {
            return {
                value: '⚠',
                label: 'That looks like peak velocity',
                description: `**A VTI of ${vti} cm is not physiologic.**\n\nYou have most likely traced **peak velocity** (Vmax, typically 80–120 **cm/s**) instead of the velocity-time **integral** (typically 15–25 **cm**).\n\nThe VTI is the *area under* the Doppler envelope, not its height. Using Vmax gives a roughly fivefold-high stroke volume.`,
                colorVar: '--color-danger',
            };
        }
        const csa = Math.round(Math.PI * Math.pow(d / 2, 2) * 100) / 100;
        const sv = Math.round(vti * csa * 10) / 10;
        const co = hr > 0 ? Math.round((sv * hr / 1000) * 10) / 10 : null;
        let band;
        if (vti < 14)
            band = 'markedly low stroke volume';
        else if (vti < 18)
            band = 'low';
        else if (vti <= 22)
            band = 'normal';
        else
            band = 'high-output / vasoplegic state';
        let plrBlock = '';
        let verdict = '';
        let colorVar = '--color-primary';
        let label = `VTI ${vti} cm — ${band}`;
        if (vtiPlr > 0) {
            const delta = Math.round(((vtiPlr - vti) / vti) * 1000) / 10;
            if (delta >= 15) {
                verdict = '**FLUID RESPONDER.** The change exceeds the 14% between-operator least significant change, so this is a real signal, not noise.';
                colorVar = '--color-primary';
                label = 'Fluid responder';
            }
            else if (delta >= 12) {
                verdict = '**PROBABLE RESPONDER — but only if the same operator took both traces.** This change clears the 11% same-operator LSC but not the 14% between-operator LSC.';
                colorVar = '--color-warning';
                label = 'Probable responder';
            }
            else if (delta >= 0) {
                verdict = '**INDETERMINATE — inside measurement error.** This is *not* a negative test. A change under 12% cannot be distinguished from noise. Repeat with the same operator, or use a different test.';
                colorVar = '--color-warning';
                label = 'Indeterminate — inside the noise floor';
            }
            else {
                verdict = '**NOT A FLUID RESPONDER.** The VTI fell with the leg raise. Giving fluid is unlikely to increase output and may cause harm.';
                colorVar = '--color-danger';
                label = 'Not a fluid responder';
            }
            plrBlock = `\n\n**PASSIVE LEG RAISE: ${delta > 0 ? '+' : ''}${delta}% CHANGE** (${vti} → ${vtiPlr} cm)\n\n${verdict}`;
        }
        const coLine = co !== null
            ? `**CARDIAC OUTPUT: ${co} L/min** (SV ${sv} mL × HR ${hr})`
            : '**CARDIAC OUTPUT:** enter a heart rate to compute';
        return {
            value: `${sv} mL`,
            label,
            description: `**STROKE VOLUME ${sv} mL**\n${coLine}\n\n**LVOT AREA:** ${csa} cm² (from ${d} cm diameter)\n**BASELINE VTI: ${vti} cm** — ${band}${plrBlock}\n\n**THE NOISE FLOOR — READ THIS:**\n• Least significant change for VTI is **11% for the same operator** and **14% between operators**\n• A change under **12%** cannot be distinguished from measurement error\n• The commonly quoted "10% = responder" threshold sits **inside the noise**\n• Same operator, same window, average 3 beats (5 in AF), or the number means nothing\n\n**HOW TO DO THE PLR PROPERLY:**\n• Start semi-recumbent at 45°, then lower the trunk flat and raise the legs to 45°\n• **Move the bed, not the patient** — pain or arousal invalidates the test\n• Measure at **60–90 seconds**. The effect fades by 2–3 minutes.\n\n**LVOT DIAMETER IS SQUARED.** A 2 mm error in diameter produces a ~20% error in stroke volume. For serial trending, measure the diameter **once**, then track VTI alone and hold the area fixed.\n\n**FLUID RESPONSIVENESS IS NOT FLUID NEED.** Roughly half of all healthy people are fluid responsive. Give fluid only if the patient is also hypoperfused.`,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Vasopressor Dose Equivalence Calculator
// -------------------------------------------------------------------
export const VASOPRESSOR_EQUIVALENCE_CALCULATOR = {
    id: 'vasopressor-equivalence',
    title: 'Vasopressor Dose Equivalence',
    subtitle: 'Norepinephrine-equivalent burden — for severity, NOT for substitution',
    description: 'Expresses total vasopressor burden as a single norepinephrine-equivalent dose for shock severity scoring and trending. This is a research standardization instrument. It is NOT a bedside substitution table and must never be used to swap one agent for another.',
    fields: [
        {
            name: 'formula',
            label: 'Conversion set',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Goradia 2021 (scoping-review consensus)', points: 1 },
                { label: 'Kotani 2023 NEE (ICU severity)', points: 2 },
            ],
        },
        { name: 'norepinephrine', label: 'Norepinephrine', type: 'number', points: 0, valueIsPoints: true, unit: 'mcg/kg/min', description: 'Norepinephrine BASE equivalent. Base and bitartrate differ 2-fold — read the vial.' },
        { name: 'epinephrine', label: 'Epinephrine', type: 'number', points: 0, valueIsPoints: true, unit: 'mcg/kg/min' },
        { name: 'phenylephrine', label: 'Phenylephrine', type: 'number', points: 0, valueIsPoints: true, unit: 'mcg/kg/min', description: 'Usually ordered in mcg/min — divide by the weight in kg FIRST.' },
        { name: 'dopamine', label: 'Dopamine', type: 'number', points: 0, valueIsPoints: true, unit: 'mcg/kg/min', description: 'A dose, not the pump rate in mL/hr.' },
        { name: 'vasopressin', label: 'Vasopressin', type: 'number', points: 0, valueIsPoints: true, unit: 'units/min', description: 'Fixed dose, NOT weight-based. Usually 0.03–0.04 U/min. If your pump reads U/hr, divide by 60.' },
        { name: 'angiotensin2', label: 'Angiotensin II', type: 'number', points: 0, valueIsPoints: true, unit: 'ng/kg/min', description: 'NANOgrams per kg per min — a thousand-fold below the catecholamines. Usual 5–20 ng/kg/min.' },
        { name: 'metaraminol', label: 'Metaraminol', type: 'number', points: 0, valueIsPoints: true, unit: 'mcg/kg/min', description: 'Not marketed in the US. Goradia formula only.' },
    ],
    results: [],
    thresholdNote: 'Use for severity scoring, trending, and research reporting ONLY. Do not use to convert one vasopressor to another at the bedside — the underlying conversion factors are derived from heterogeneous trials with wide ranges (the phenylephrine factor alone spans 1.1 to 16.3) and are not validated for equipotent substitution. Vasopressin is dosed in units/min, fixed, not weight-based; entering it as a weight-based number is a common and serious error. Norepinephrine has two labelled forms — base and tartrate (1 mg/mL vs 2 mg/mL); doses must be expressed as norepinephrine BASE or the equivalent is off by a factor of 2. Angiotensin II is dosed in ng/kg/min, three orders of magnitude below the catecholamines. Metaraminol is not marketed in the US. The number has no meaning if the infusion is not actually reaching the patient — confirm line patency before treating a rising NEE as clinical deterioration.',
    citations: [
        'Goradia S, Abu Sardaneh A, Narayan SW, Penm J, Patanwala AE. Vasopressor dose equivalence: A scoping review and suggested formula. J Crit Care. 2021;61:233-240. PMID 33220576.',
        'Kotani Y, Di Gioia A, Landoni G, Belletti A, Khanna AK. An updated "norepinephrine equivalent" score in intensive care as a marker of shock severity. Crit Care. 2023;27(1):29. PMID 36670410. (See Correction: Crit Care. 2025;29:104.)',
        'Russell JA, Walley KR, Singer J, et al. Vasopressin versus norepinephrine infusion in patients with septic shock (VASST). N Engl J Med. 2008;358(9):877-887. PMID 18305265.',
        'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021. Crit Care Med. 2021;49(11):e1063-e1143. PMID 34605781.',
    ],
    computeResult: (values) => {
        const useKotani = (values['formula'] || 1) === 2;
        const ne = values['norepinephrine'] || 0;
        const epi = values['epinephrine'] || 0;
        const phenyl = values['phenylephrine'] || 0;
        const dopa = values['dopamine'] || 0;
        const vaso = values['vasopressin'] || 0;
        const ang2 = values['angiotensin2'] || 0;
        const meta = values['metaraminol'] || 0;
        const doNotSwap = '\n\n**⚠ THIS IS NOT A SUBSTITUTION TABLE.**\nThis number expresses total vasopressor **burden** for severity scoring and trending. It does **not** tell you what dose of one drug equals another at the bedside. Published conversion factors vary enormously — the phenylephrine factor alone ranges from **1.1 to 16.3** across source trials. **Never use this to switch agents.**';
        if (ne <= 0 && epi <= 0 && phenyl <= 0 && dopa <= 0 && vaso <= 0 && ang2 <= 0 && meta <= 0) {
            return {
                value: '--',
                label: 'Enter the current infusions',
                description: `Enter every agent the patient is currently on. Leave the rest at 0.\n\n**Mind the units** — they are not the same across agents:\n• Catecholamines and phenylephrine: **mcg/kg/min**\n• Vasopressin: **units/min**, fixed, not weight-based\n• Angiotensin II: **ng/kg/min**${doNotSwap}`,
                colorVar: '--color-text-muted',
            };
        }
        const contributions = [];
        const add = (name, dose, contrib, unit) => {
            if (dose > 0)
                contributions.push([name, contrib, `${dose} ${unit}`]);
        };
        let nee;
        if (useKotani) {
            add('Norepinephrine', ne, ne, 'mcg/kg/min');
            add('Epinephrine', epi, epi, 'mcg/kg/min');
            add('Phenylephrine', phenyl, 0.06 * phenyl, 'mcg/kg/min');
            add('Dopamine', dopa, 0.01 * dopa, 'mcg/kg/min');
            add('Vasopressin', vaso, 2.5 * vaso, 'units/min');
            add('Angiotensin II', ang2, 0.0025 * ang2, 'ng/kg/min');
            nee = ne + epi + 0.06 * phenyl + 0.01 * dopa + 2.5 * vaso + 0.0025 * ang2;
        }
        else {
            add('Norepinephrine', ne, ne, 'mcg/kg/min');
            add('Epinephrine', epi, epi, 'mcg/kg/min');
            add('Phenylephrine', phenyl, phenyl / 10, 'mcg/kg/min');
            add('Dopamine', dopa, dopa / 100, 'mcg/kg/min');
            add('Metaraminol', meta, meta / 8, 'mcg/kg/min');
            add('Vasopressin', vaso, 2.5 * vaso, 'units/min');
            add('Angiotensin II', ang2, 10 * ang2, 'ng/kg/min');
            nee = ne + epi + phenyl / 10 + dopa / 100 + meta / 8 + 2.5 * vaso + 10 * ang2;
        }
        nee = Math.round(nee * 1000) / 1000;
        const breakdown = contributions
            .map(([name, contrib, dose]) => `• ${name} ${dose} → **${Math.round(contrib * 1000) / 1000}**`)
            .join('\n');
        let label;
        let colorVar;
        let bandBlock;
        if (nee < 0.1) {
            label = 'Low-dose vasopressor support';
            colorVar = '--color-primary';
            bandBlock = '**LOW-DOSE SUPPORT.** Reassess volume status and the underlying cause; many patients at this burden are simply underfilled.';
        }
        else if (nee < 0.3) {
            label = 'Moderate-dose vasopressor support';
            colorVar = '--color-warning';
            bandBlock = '**MODERATE DOSE.** At **>0.25–0.5 mcg/kg/min**, add vasopressin 0.03–0.04 U/min fixed as the second agent rather than climbing norepinephrine alone.';
        }
        else if (nee < 1.0) {
            label = 'High-dose — escalate and re-diagnose';
            colorVar = '--color-danger';
            bandBlock = '**HIGH DOSE.** Add an adjunct agent and actively hunt for a missed cause. At **>0.5**, give stress-dose hydrocortisone 200 mg/day and re-check the diagnosis.';
        }
        else {
            label = 'Refractory shock';
            colorVar = '--color-danger';
            bandBlock = '**REFRACTORY SHOCK.** Mortality exceeds 80% in most series. Consider angiotensin II, methylene blue, and mechanical support. Get another set of eyes on this patient now.';
        }
        const formulaLine = useKotani
            ? '**FORMULA:** Kotani 2023 NEE. Goradia 2021 uses a slightly different phenylephrine coefficient (÷10 vs ×0.06); both agree on vasopressin (×2.5).'
            : '**FORMULA:** Goradia 2021 scoping-review consensus. Kotani 2023 NEE uses a slightly different phenylephrine coefficient (×0.06 vs ÷10); both agree on vasopressin (×2.5).';
        return {
            value: `${nee}`,
            label,
            description: `**NOREPINEPHRINE EQUIVALENT: ${nee} mcg/kg/min**\n\n${bandBlock}\n\n**BREAKDOWN:**\n${breakdown}${doNotSwap}\n\n**WHAT TO DO AT THIS BURDEN:**\n• **>0.25–0.5 mcg/kg/min** — add **vasopressin 0.03–0.04 U/min fixed** as the second agent (VASST/VANISH)\n• **>0.5** — stress-dose hydrocortisone 200 mg/day; recheck the diagnosis\n• **>1.0** — refractory. Consider angiotensin II, methylene blue, mechanical support.\n\n**BEFORE YOU ESCALATE, EXCLUDE:**\n• Occult hypovolaemia — reassess volume status\n• Tension pneumothorax, tamponade, obstructive shock\n• Untreated adrenal insufficiency\n• Acidaemia blunting catecholamine response (pH <7.2)\n• Extravasation or a disconnected/infiltrated line — **check that the drug is actually going in**\n\n${formulaLine}`,
            colorVar,
        };
    },
};
export const TXA_HEMOPTYSIS_CALCULATOR = {
    id: 'txa-hemoptysis',
    title: 'TXA Dosing Calculator',
    subtitle: 'Hemoptysis \u2014 route-specific dose with its evidence tag',
    description: 'Tranexamic acid dosing for hemoptysis. Route changes both the regimen and the strength of evidence behind it, so each dose is shown with its provenance: trial-derived regimens are separated from the expert-opinion regimens carried in this consult. TXA is a temporising adjunct \u2014 it never substitutes for airway control, lung isolation, bronchoscopy or bronchial artery embolisation.',
    fields: [
        {
            name: 'route',
            label: 'Route',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '\u2014 Select route \u2014', points: 0 },
                { label: 'Nebulized \u2014 preferred if the patient can expectorate', points: 1 },
                { label: 'IV \u2014 if nebulization impairs expectoration, or the patient is intubated', points: 2 },
                { label: 'Bronchoscopic instillation \u2014 by the proceduralist', points: 3 },
            ],
        },
        { name: 'creatinine-clearance', label: 'Creatinine clearance', type: 'number', points: 0, valueIsPoints: true, unit: 'mL/min' },
        {
            name: 'massive-bleed',
            label: 'Massive / life-threatening hemoptysis',
            type: 'toggle',
            points: 1,
            description: '\u2265200 mL in a single episode, \u2265100 mL/hr, \u2265600 mL/24h, or any volume causing airway obstruction, respiratory failure or haemodynamic instability.',
        },
        { name: 'active-thrombosis', label: 'Active VTE or arterial thrombosis', type: 'toggle', points: 1 },
        { name: 'upper-tract-hematuria', label: 'Gross hematuria of upper urinary tract origin', type: 'toggle', points: 1 },
        { name: 'seizure-history', label: 'Seizure disorder', type: 'toggle', points: 1 },
        { name: 'dic-suspected', label: 'DIC suspected', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: '**Only the nebulized 500 mg TID and the IV 1 g load + 1 g over 8 h regimens come from randomized trials.** The 1000 mg nebulized loading dose and the 500 mg IV TID regimen carried in this consult are expert-opinion extrapolations and are labelled as such on screen. **Neither trial enrolled massive hemoptysis** \u2014 Wand 2018 explicitly excluded >200 mL/24 h and haemodynamically or respiratorily unstable patients, which is the population this consult is written for. TXA is a temporising adjunct; it never substitutes for airway control, lung isolation, rigid bronchoscopy or bronchial artery embolisation. **Do not give with active thromboembolism, or DIC with thrombosis.** Reduce the IV dose in CrCl <50 mL/min \u2014 consult pharmacy for the banded regimen rather than estimating it. Seizure risk is dose-related and reported mainly with high-dose IV.',
    citations: [
        'Wand O, Guber E, Guber A, Epstein Shochet G, Israeli-Shani L, Shitrit D. Inhaled Tranexamic Acid for Hemoptysis Treatment: A Randomized Controlled Trial. Chest. 2018;154(6):1379-1384. PMID 30321510. NCT01496196.',
        'Bellam BL, Dhibar DP, Suri V, et al. Efficacy of tranexamic acid in haemoptysis: a randomized, controlled pilot study. Pulm Pharmacol Ther. 2016;40:80-83. PMID 27470681.',
        'Farkas J. Severe Hemoptysis. Internet Book of Critical Care (IBCC). December 2024. \u2014 source of the 1000 mg nebulized load and the 500 mg IV TID regimen. Expert opinion, not trial-derived.',
        'Radchenko C, et al. A Systematic Approach to the Management of Massive Hemoptysis. J Thorac Dis. 2017;9(Suppl 10):S1069-S1086.',
    ],
    computeResult: (values) => {
        const route = Number(values['route']) || 0;
        const crcl = Number(values['creatinine-clearance']) || 0;
        const crclKnown = crcl > 0;
        const massive = !!values['massive-bleed'];
        const thrombosis = !!values['active-thrombosis'];
        const hematuria = !!values['upper-tract-hematuria'];
        const seizure = !!values['seizure-history'];
        const dic = !!values['dic-suspected'];
        const adjunct = '**TXA IS AN ADJUNCT, NOT A PLAN.** It does not replace bleeding-side-down positioning, a large ETT (\u22658.5 mm ID), lung isolation, rigid bronchoscopy, or emergent bronchial artery embolisation. **Do not let a TXA order delay the IR call.**\n\n' +
            '**AVOID COUGH SUPPRESSANTS** \u2014 retained blood obstructs the airway.';
        if (thrombosis) {
            return {
                value: 'STOP',
                label: 'Contraindicated \u2014 active thrombosis',
                description: '**DO NOT GIVE TRANEXAMIC ACID**\n\n' +
                    '**REASON:** active venous or arterial thrombosis' + (dic ? ', with DIC suspected' : '') + '. TXA is an antifibrinolytic \u2014 giving it here propagates the clot.\n\n' +
                    '**GET HAEMATOLOGY INVOLVED NOW.** Competing thrombosis and life-threatening haemorrhage is not a decision to make alone.\n\n' +
                    (massive
                        ? '**MASSIVE HEMOPTYSIS IS STILL THE IMMEDIATE THREAT.** Airway first: bleeding side down, large ETT, lung isolation, rigid bronchoscopy, and call interventional radiology for bronchial artery embolisation. **Embolisation is the definitive treatment and does not depend on TXA.**\n\n'
                        : '') +
                    adjunct,
                colorVar: '--color-danger',
            };
        }
        if (route === 0) {
            return {
                value: '\u2014',
                label: 'Select a route',
                description: 'Select a route \u2014 the regimen and the strength of evidence behind it both change with it.\n\n' +
                    (massive
                        ? '**MASSIVE HEMOPTYSIS.** Airway first: bleeding side down, large ETT (\u22658.5 mm ID), lung isolation, rigid bronchoscopy, and call interventional radiology for bronchial artery embolisation. TXA is an adjunct to that, never a substitute.\n\n'
                        : '') +
                    '**No absolute contraindication triggered so far.** Screened: active venous or arterial thrombosis.',
                colorVar: massive ? '--color-danger' : '--color-text-muted',
            };
        }
        let body = '';
        let value;
        let label;
        if (massive) {
            body +=
                '**\u26a0 MASSIVE HEMOPTYSIS \u2014 AIRWAY AND EMBOLISATION FIRST.** Bleeding side down, large ETT (\u22658.5 mm ID), lung isolation, rigid bronchoscopy, and **call interventional radiology now** for bronchial artery embolisation. Everything below is adjunctive to that.\n\n';
        }
        if (route === 1) {
            value = 'NEB';
            label = 'Nebulized tranexamic acid \u2014 see both regimens below';
            body +=
                '**ROUTE:** Nebulized\n\n' +
                    '**DOSE \u2014 TRIAL-DERIVED (Wand 2018 RCT):** tranexamic acid **500 mg in 5 mL of 100 mg/mL, nebulized three times daily.** **The trial used no loading dose.**\n\n' +
                    '**DOSE \u2014 EXPERT OPINION (IBCC, Dec 2024; not trial-derived):** **1000 mg nebulized once as a load**, then **500 mg nebulized every 8 hours.** This is the regimen carried in this consult. It is expert practice, not trial evidence. An alternative expert regimen is 250-500 mg every 6-12 hours.\n\n' +
                    '**RENAL:** no adjustment is established for the nebulized route. Systemic exposure after nebulization is low, but no dose-adjustment data exist \u2014 that is an absence of evidence, not evidence of safety.\n\n' +
                    '**\u26a0 EVIDENCE BOUNDARY:** Wand 2018 **excluded massive hemoptysis (>200 mL/24 h), haemodynamic or respiratory instability, pregnancy, renal or hepatic failure, and coagulopathy.** n=47 (25 TXA / 22 placebo), mean age 66, single-centre, methodologically weak. **There is no randomized evidence for TXA in the unstable population this consult is written for.**\n\n' +
                    '**WHAT THE TRIAL SHOWED (in its own, milder population):** resolution within 5 days 96% vs 50% (P<.0005); reduced expectorated volume from day 2; length of stay 5.7\u00b12.5 vs 7.8\u00b14.6 days (P=.046); interventional bronchoscopy or embolisation 0% vs 18.2% (P=.041); lower 1-year recurrence (P=.009).\n\n' +
                    '**SEIZURE RISK:** not reported with the nebulized route.\n\n';
        }
        else if (route === 2) {
            value = 'IV';
            label = 'IV tranexamic acid \u2014 see both regimens below';
            body +=
                '**ROUTE:** IV\n\n' +
                    '**DOSE \u2014 TRIAL-DERIVED (Bellam 2016 pilot, sub-massive hemoptysis, n=66, single-blinded):** **1 g IV load, then 1 g over 8 hours.**\n\n' +
                    '**DOSE \u2014 EXPERT/FORMULARY PRACTICE (not from that trial):** **500 mg IV three times daily.** This is the regimen carried in this consult; it is expert practice, not trial evidence.\n\n' +
                    '**TRAUMA-DERIVED ALTERNATIVE (CRASH-2 regimen, already in this app\u2019s drug store):** 1 g IV over 10 minutes, then 1 g over 8 hours. Same numbers as Bellam, different derivation population.\n\n';
            if (crclKnown && crcl < 50) {
                body +=
                    '**RENAL \u2014 CrCl ' + crcl + ' mL/min:** TXA is renally cleared and **the IV dose must be reduced.** Banded renal dosing exists on the US IV label but **could not be verified in the research behind this calculator, so no numbers are printed here. Ask pharmacy for the band** rather than estimating it. Printing an unverified renal dose would be worse than printing none.\n\n';
            }
            else if (!crclKnown) {
                body += '**RENAL:** creatinine clearance not entered. TXA is renally cleared \u2014 **reduce the IV dose if CrCl <50 mL/min**, and ask pharmacy for the specific band.\n\n';
            }
            else {
                body += '**RENAL:** CrCl ' + crcl + ' mL/min \u2014 no reduction indicated. Reduce if it falls below 50.\n\n';
            }
            body +=
                '**SEIZURE RISK:** dose-related, reported mainly with **high-dose IV (>2 g)** and predominantly in cardiac surgery' +
                    (seizure ? '. **This patient has a seizure disorder** \u2014 favour the nebulized route if they can expectorate, and avoid stacking IV doses.' : '.') +
                    '\n\n' +
                    '**\u26a0 EVIDENCE BOUNDARY:** Bellam 2016 enrolled **sub-massive** hemoptysis. There is no randomized evidence for IV TXA in massive hemoptysis.\n\n';
        }
        else {
            value = 'BRONCH';
            label = 'Bronchoscopic instillation \u2014 by the proceduralist';
            body +=
                '**ROUTE:** Bronchoscopic instillation\n\n' +
                    '**DOSE:** **500 mg in 5-15 mL normal saline**, instilled at the bleeding segment by the proceduralist.\n\n' +
                    '**PROVENANCE:** Wand 2018 used 500 mg in 5 mL for *nebulization*. **The 15 mL dilution carried in this consult is practice-derived, not trial-derived.** There is no randomized trial of bronchoscopic instillation dosing.\n\n' +
                    '**THIS IS A PROCEDURALIST\u2019S DOSE.** It is delivered during a bronchoscopy that is itself the therapeutic intervention \u2014 the scope is doing more than the drug.\n\n';
        }
        // Cautions
        const cautions = [];
        if (dic)
            cautions.push('**DIC suspected** \u2014 no active thrombosis recorded, so this is not an absolute stop, but get haematology input before giving an antifibrinolytic in DIC.');
        if (hematuria)
            cautions.push('**Gross hematuria of upper urinary tract origin** \u2014 TXA risks ureteral clot retention and obstruction. Weigh that against the pulmonary bleed; it is a relative, not absolute, contraindication.');
        if (seizure && route !== 2)
            cautions.push('**Seizure disorder** \u2014 the dose-related seizure signal is with high-dose IV; it has not been reported with the nebulized route.');
        if (cautions.length) {
            body += '**CAUTIONS FOR THIS PATIENT:**\n\u2022 ' + cautions.join('\n\u2022 ') + '\n\n';
        }
        body +=
            adjunct + '\n\n' +
                '**CONTRAINDICATED:** active venous or arterial thrombosis, DIC with thrombosis, known hypersensitivity.\n' +
                '**CAUTION:** gross hematuria of upper urinary tract origin (ureteral clot obstruction); seizure disorder with high-dose IV.';
        const colorVar = massive
            ? '--color-danger'
            : (route === 2 && crclKnown && crcl < 50) || hematuria || seizure || dic
                ? '--color-warning'
                : '--color-primary';
        if (route === 2 && crclKnown && crcl < 50) {
            value = 'IV RENAL';
            label = 'IV tranexamic acid \u2014 renal dose reduction required, ask pharmacy';
        }
        return { value, label, description: body, colorVar };
    },
};
