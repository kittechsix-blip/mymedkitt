import { laCapMg, floorVolume } from '../la-combo-calculators.js';
// -------------------------------------------------------------------
// Compensation Rule Calculators (ABG Acid-Base)
// -------------------------------------------------------------------
export const COMP_RULE_1_CALCULATOR = {
    id: 'comp-rule-1',
    title: 'Rule 1: Acute Resp Acidosis',
    subtitle: 'Expected HCO3 Compensation',
    description: 'For acute respiratory acidosis (< 48h): HCO3 rises ~1 mEq/L for each 10 mmHg rise in pCO2. Expected HCO3 = 24 + 1 × (pCO2 − 40)/10.',
    fields: [
        { name: 'pco2', label: 'Measured pCO2', type: 'number', points: 0, valueIsPoints: true, unit: 'mmHg' },
        { name: 'hco3', label: 'Measured HCO3', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
    ],
    results: [],
    thresholdNote: 'If measured HCO3 exceeds expected → concurrent metabolic alkalosis. If below → concurrent metabolic acidosis.',
    citations: ['Schwartz WB, Relman AS. A critique of the parameters used in evaluation of acid-base disorders. NEJM. 1963;268:1382-1388.'],
    computeResult: (values) => {
        const pco2 = values['pco2'] || 0;
        const hco3 = values['hco3'] || 0;
        if (pco2 <= 0 || hco3 <= 0)
            return { value: '--', label: 'Enter values', description: 'Enter pCO2 and HCO3.', colorVar: '--color-text-muted' };
        const expected = 24 + 1 * (pco2 - 40) / 10;
        const expLow = Math.round((expected - 2) * 10) / 10;
        const expHigh = Math.round((expected + 2) * 10) / 10;
        let label;
        let colorVar;
        let interp;
        if (hco3 >= expLow && hco3 <= expHigh) {
            label = 'Appropriate Compensation';
            colorVar = '--color-primary';
            interp = 'Measured HCO3 is within expected range. Pure acute respiratory acidosis.';
        }
        else if (hco3 > expHigh) {
            label = 'Concurrent Metabolic Alkalosis';
            colorVar = '--color-warning';
            interp = 'HCO3 is HIGHER than expected for acute compensation. A concurrent metabolic alkalosis is present.';
        }
        else {
            label = 'Concurrent Metabolic Acidosis';
            colorVar = '--color-danger';
            interp = 'HCO3 is LOWER than expected. A concurrent metabolic acidosis is worsening the acidemia.';
        }
        return { value: `${expLow}–${expHigh} mEq/L`, label, description: `Expected HCO3 = 24 + 1×(${pco2}−40)/10 = ${Math.round(expected * 10) / 10}\nExpected range: ${expLow}–${expHigh} mEq/L\nMeasured HCO3: ${hco3} mEq/L\n\n${interp}`, colorVar };
    },
};
export const COMP_RULE_2_CALCULATOR = {
    id: 'comp-rule-2',
    title: 'Rule 2: Chronic Resp Acidosis',
    subtitle: 'Expected HCO3 Compensation',
    description: 'For chronic respiratory acidosis (> 3-5 days): HCO3 rises ~3.5 mEq/L for each 10 mmHg rise in pCO2. Expected HCO3 = 24 + 3.5 × (pCO2 − 40)/10.',
    fields: [
        { name: 'pco2', label: 'Measured pCO2', type: 'number', points: 0, valueIsPoints: true, unit: 'mmHg' },
        { name: 'hco3', label: 'Measured HCO3', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
    ],
    results: [],
    thresholdNote: 'Full renal compensation takes 3-5 days. If measured HCO3 exceeds expected → concurrent metabolic alkalosis.',
    citations: ['Schwartz WB, Relman AS. A critique of the parameters used in evaluation of acid-base disorders. NEJM. 1963;268:1382-1388.'],
    computeResult: (values) => {
        const pco2 = values['pco2'] || 0;
        const hco3 = values['hco3'] || 0;
        if (pco2 <= 0 || hco3 <= 0)
            return { value: '--', label: 'Enter values', description: 'Enter pCO2 and HCO3.', colorVar: '--color-text-muted' };
        const expected = 24 + 3.5 * (pco2 - 40) / 10;
        const expLow = Math.round((expected - 2) * 10) / 10;
        const expHigh = Math.round((expected + 2) * 10) / 10;
        let label;
        let colorVar;
        let interp;
        if (hco3 >= expLow && hco3 <= expHigh) {
            label = 'Appropriate Compensation';
            colorVar = '--color-primary';
            interp = 'Measured HCO3 is within expected range. Pure chronic respiratory acidosis with full renal compensation.';
        }
        else if (hco3 > expHigh) {
            label = 'Concurrent Metabolic Alkalosis';
            colorVar = '--color-warning';
            interp = 'HCO3 is HIGHER than expected. A concurrent metabolic alkalosis is present (e.g., diuretics, vomiting).';
        }
        else {
            label = 'Concurrent Metabolic Acidosis';
            colorVar = '--color-danger';
            interp = 'HCO3 is LOWER than expected. A concurrent metabolic acidosis is present, OR compensation is not yet complete (< 3-5 days).';
        }
        return { value: `${expLow}–${expHigh} mEq/L`, label, description: `Expected HCO3 = 24 + 3.5×(${pco2}−40)/10 = ${Math.round(expected * 10) / 10}\nExpected range: ${expLow}–${expHigh} mEq/L\nMeasured HCO3: ${hco3} mEq/L\n\n${interp}`, colorVar };
    },
};
export const COMP_RULE_3_CALCULATOR = {
    id: 'comp-rule-3',
    title: 'Rule 3: Acute Resp Alkalosis',
    subtitle: 'Expected HCO3 Compensation',
    description: 'For acute respiratory alkalosis: HCO3 drops ~2 mEq/L for each 10 mmHg drop in pCO2. Expected HCO3 = 24 − 2 × (40 − pCO2)/10.',
    fields: [
        { name: 'pco2', label: 'Measured pCO2', type: 'number', points: 0, valueIsPoints: true, unit: 'mmHg' },
        { name: 'hco3', label: 'Measured HCO3', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
    ],
    results: [],
    thresholdNote: 'If measured HCO3 is lower than expected → concurrent metabolic acidosis. If higher → concurrent metabolic alkalosis.',
    citations: ['Schwartz WB, Relman AS. A critique of the parameters used in evaluation of acid-base disorders. NEJM. 1963;268:1382-1388.'],
    computeResult: (values) => {
        const pco2 = values['pco2'] || 0;
        const hco3 = values['hco3'] || 0;
        if (pco2 <= 0 || hco3 <= 0)
            return { value: '--', label: 'Enter values', description: 'Enter pCO2 and HCO3.', colorVar: '--color-text-muted' };
        const expected = 24 - 2 * (40 - pco2) / 10;
        const expLow = Math.round((expected - 2) * 10) / 10;
        const expHigh = Math.round((expected + 2) * 10) / 10;
        let label;
        let colorVar;
        let interp;
        if (hco3 >= expLow && hco3 <= expHigh) {
            label = 'Appropriate Compensation';
            colorVar = '--color-primary';
            interp = 'Measured HCO3 is within expected range. Pure acute respiratory alkalosis.';
        }
        else if (hco3 < expLow) {
            label = 'Concurrent Metabolic Acidosis';
            colorVar = '--color-danger';
            interp = 'HCO3 is LOWER than expected. A concurrent metabolic acidosis is present.';
        }
        else {
            label = 'Concurrent Metabolic Alkalosis';
            colorVar = '--color-warning';
            interp = 'HCO3 is HIGHER than expected. A concurrent metabolic alkalosis is present, OR compensation is incomplete.';
        }
        return { value: `${expLow}–${expHigh} mEq/L`, label, description: `Expected HCO3 = 24 − 2×(40−${pco2})/10 = ${Math.round(expected * 10) / 10}\nExpected range: ${expLow}–${expHigh} mEq/L\nMeasured HCO3: ${hco3} mEq/L\n\n${interp}`, colorVar };
    },
};
export const COMP_RULE_4_CALCULATOR = {
    id: 'comp-rule-4',
    title: 'Rule 4: Chronic Resp Alkalosis',
    subtitle: 'Expected HCO3 Compensation',
    description: 'For chronic respiratory alkalosis (> 3-5 days): HCO3 drops ~5 mEq/L for each 10 mmHg drop in pCO2. Expected HCO3 = 24 − 5 × (40 − pCO2)/10.',
    fields: [
        { name: 'pco2', label: 'Measured pCO2', type: 'number', points: 0, valueIsPoints: true, unit: 'mmHg' },
        { name: 'hco3', label: 'Measured HCO3', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
    ],
    results: [],
    thresholdNote: 'Full renal compensation takes 3-5 days. Chronic resp alkalosis can lower HCO3 to ~12-15 mEq/L.',
    citations: ['Schwartz WB, Relman AS. A critique of the parameters used in evaluation of acid-base disorders. NEJM. 1963;268:1382-1388.'],
    computeResult: (values) => {
        const pco2 = values['pco2'] || 0;
        const hco3 = values['hco3'] || 0;
        if (pco2 <= 0 || hco3 <= 0)
            return { value: '--', label: 'Enter values', description: 'Enter pCO2 and HCO3.', colorVar: '--color-text-muted' };
        const expected = 24 - 5 * (40 - pco2) / 10;
        const expLow = Math.round((expected - 2) * 10) / 10;
        const expHigh = Math.round((expected + 2) * 10) / 10;
        let label;
        let colorVar;
        let interp;
        if (hco3 >= expLow && hco3 <= expHigh) {
            label = 'Appropriate Compensation';
            colorVar = '--color-primary';
            interp = 'Measured HCO3 is within expected range. Pure chronic respiratory alkalosis with full renal compensation.';
        }
        else if (hco3 < expLow) {
            label = 'Concurrent Metabolic Acidosis';
            colorVar = '--color-danger';
            interp = 'HCO3 is LOWER than expected. A concurrent metabolic acidosis is present.';
        }
        else {
            label = 'Concurrent Metabolic Alkalosis';
            colorVar = '--color-warning';
            interp = 'HCO3 is HIGHER than expected. Compensation may not yet be complete (< 3-5 days), or a concurrent metabolic alkalosis is present.';
        }
        return { value: `${expLow}–${expHigh} mEq/L`, label, description: `Expected HCO3 = 24 − 5×(40−${pco2})/10 = ${Math.round(expected * 10) / 10}\nExpected range: ${expLow}–${expHigh} mEq/L\nMeasured HCO3: ${hco3} mEq/L\n\n${interp}`, colorVar };
    },
};
export const COMP_RULE_5_CALCULATOR = {
    id: 'comp-rule-5',
    title: "Rule 5: Winter's Formula",
    subtitle: 'Expected pCO2 for Metabolic Acidosis',
    description: "Expected pCO2 = 1.5 × [HCO3] + 8 ± 2. Enter HCO3 alone to see expected pCO2 range, or add measured pCO2 to check if respiratory compensation is appropriate.",
    fields: [
        { name: 'hco3', label: 'Measured HCO3', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
        { name: 'pco2', label: 'Measured pCO2 (optional)', type: 'number', points: 0, valueIsPoints: true, unit: 'mmHg' },
    ],
    results: [],
    thresholdNote: "Enter HCO3 to get expected pCO2 range. Add actual pCO2 to check compensation: within range → appropriate; higher → concurrent resp acidosis; lower → concurrent resp alkalosis.",
    citations: ['Schwartz WB, Relman AS. A critique of the parameters used in evaluation of acid-base disorders. NEJM. 1963;268:1382-1388.'],
    computeResult: (values) => {
        const hco3 = values['hco3'] || 0;
        const pco2 = values['pco2'] || 0;
        // HCO3 alone is enough to predict expected pCO2 — pCO2 is optional for comparison
        if (hco3 <= 0)
            return { value: '--', label: 'Enter HCO3', description: 'Enter bicarbonate to calculate expected pCO2.', colorVar: '--color-text-muted' };
        const expected = 1.5 * hco3 + 8;
        const low = Math.round((expected - 2) * 10) / 10;
        const high = Math.round((expected + 2) * 10) / 10;
        // No actual pCO2 entered — show predicted range only
        if (pco2 <= 0) {
            return {
                value: `${low}–${high} mmHg`,
                label: 'Expected pCO2 Range',
                description: `Expected pCO2 = 1.5×${hco3} + 8 = ${Math.round(expected * 10) / 10}\nExpected range: ${low}–${high} mmHg\n\n*Enter actual pCO2 to check for concurrent respiratory disturbance.*`,
                colorVar: '--color-primary',
            };
        }
        let label;
        let colorVar;
        let interp;
        if (pco2 >= low && pco2 <= high) {
            label = 'Appropriate Compensation';
            colorVar = '--color-primary';
            interp = 'Actual pCO2 is within expected range. Pure metabolic acidosis with appropriate respiratory compensation.';
        }
        else if (pco2 > high) {
            label = 'Concurrent Respiratory Acidosis';
            colorVar = '--color-danger';
            interp = 'pCO2 is HIGHER than expected. Patient is not hyperventilating enough — a concurrent respiratory acidosis is present.';
        }
        else {
            label = 'Concurrent Respiratory Alkalosis';
            colorVar = '--color-warning';
            interp = 'pCO2 is LOWER than expected. Patient is hyperventilating beyond compensation — consider salicylate, PE, or early sepsis.';
        }
        return { value: `${low}–${high} mmHg`, label, description: `Expected pCO2 = 1.5×${hco3} + 8 = ${Math.round(expected * 10) / 10}\nExpected range: ${low}–${high} mmHg\nActual pCO2: ${pco2} mmHg\n\n${interp}`, colorVar };
    },
};
export const COMP_RULE_6_CALCULATOR = {
    id: 'comp-rule-6',
    title: 'Rule 6: Metabolic Alkalosis',
    subtitle: 'Expected pCO2 Compensation',
    description: 'For metabolic alkalosis: pCO2 rises ~0.7 mmHg per 1 mEq/L increase in HCO3. Expected pCO2 = 40 + 0.7 × (HCO3 − 24). Max compensatory pCO2 ≈ 55 mmHg.',
    fields: [
        { name: 'hco3', label: 'Measured HCO3', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
        { name: 'pco2', label: 'Measured pCO2', type: 'number', points: 0, valueIsPoints: true, unit: 'mmHg' },
    ],
    results: [],
    thresholdNote: 'Maximum compensatory pCO2 is ~55 mmHg. If pCO2 exceeds this, suspect concurrent respiratory acidosis.',
    citations: ['Schwartz WB, Relman AS. A critique of the parameters used in evaluation of acid-base disorders. NEJM. 1963;268:1382-1388.'],
    computeResult: (values) => {
        const hco3 = values['hco3'] || 0;
        const pco2 = values['pco2'] || 0;
        if (hco3 <= 0 || pco2 <= 0)
            return { value: '--', label: 'Enter values', description: 'Enter HCO3 and pCO2.', colorVar: '--color-text-muted' };
        let expected = 40 + 0.7 * (hco3 - 24);
        const cappedNote = expected > 55 ? ' (capped at physiological max ~55)' : '';
        if (expected > 55)
            expected = 55;
        const low = Math.round((expected - 2) * 10) / 10;
        const high = Math.round((expected + 2) * 10) / 10;
        let label;
        let colorVar;
        let interp;
        if (pco2 >= low && pco2 <= high) {
            label = 'Appropriate Compensation';
            colorVar = '--color-primary';
            interp = 'Actual pCO2 is within expected range. Pure metabolic alkalosis with appropriate respiratory compensation.';
        }
        else if (pco2 > high) {
            label = 'Concurrent Respiratory Acidosis';
            colorVar = '--color-danger';
            interp = 'pCO2 is HIGHER than expected. A concurrent respiratory acidosis is present (e.g., COPD, sedation).';
        }
        else {
            label = 'Concurrent Respiratory Alkalosis';
            colorVar = '--color-warning';
            interp = 'pCO2 is LOWER than expected. A concurrent respiratory alkalosis is present.';
        }
        return { value: `${low}–${high} mmHg`, label, description: `Expected pCO2 = 40 + 0.7×(${hco3}−24) = ${Math.round((40 + 0.7 * (hco3 - 24)) * 10) / 10}${cappedNote}\nExpected range: ${low}–${high} mmHg\nActual pCO2: ${pco2} mmHg\n\n${interp}`, colorVar };
    },
};
// -------------------------------------------------------------------
// PE TREATMENT CALCULATOR
// -------------------------------------------------------------------
export const PE_TREATMENT_CALCULATOR = {
    id: 'pe-treatment',
    title: 'PE Treatment Selector',
    subtitle: 'Risk-Stratified Anticoagulation for Acute Pulmonary Embolism',
    description: 'Recommends optimal anticoagulation regimen for acute PE based on hemodynamic status, RV dysfunction, biomarkers, renal function, and patient-specific factors. Follows 2019 ESC Guidelines and 2021 CHEST Guidelines.',
    fields: [
        {
            name: 'hemodynamic',
            label: 'Hemodynamic Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Massive PE — hypotension/shock/arrest', points: 3 },
                { label: 'Submassive PE — normotensive with RV strain/biomarkers', points: 2 },
                { label: 'Low-Risk PE — normal hemodynamics, no RV dysfunction', points: 1 },
            ],
        },
        {
            name: 'rv-dysfunction',
            label: 'RV Dysfunction on Echo/CT',
            type: 'toggle',
            points: 1,
            description: 'RV/LV ratio >0.9, McConnell sign, TAPSE <16mm',
        },
        {
            name: 'elevated-biomarkers',
            label: 'Elevated Troponin or BNP',
            type: 'toggle',
            points: 1,
            description: 'Elevated troponin AND/OR BNP/NT-proBNP',
        },
        {
            name: 'pesi',
            label: 'PESI/sPESI Score',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not calculated', points: 0 },
                { label: 'PESI Class I-II or sPESI = 0 (Low-Risk)', points: 1 },
                { label: 'PESI Class III-V or sPESI ≥1 (Higher-Risk)', points: 2 },
            ],
            description: 'Use PESI or sPESI calculator for low-risk patients',
        },
        {
            name: 'crcl',
            label: 'Creatinine Clearance',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'mL/min',
            description: 'For anticoagulant dosing selection',
        },
        {
            name: 'bleeding-risk',
            label: 'High Bleeding Risk',
            type: 'toggle',
            points: 1,
            description: 'Active bleeding, recent surgery, or high bleeding risk',
        },
        {
            name: 'pregnancy',
            label: 'Pregnant',
            type: 'toggle',
            points: 1,
            description: 'DOACs contraindicated — LMWH only',
        },
        {
            name: 'cancer',
            label: 'Cancer-Associated VTE',
            type: 'toggle',
            points: 1,
            description: 'Active malignancy',
        },
        {
            name: 'outpatient-eligible',
            label: 'Outpatient Eligible (Hestia)',
            type: 'toggle',
            points: 1,
            description: 'Stable, no O₂ need, good support, CrCl >30',
        },
    ],
    results: [],
    thresholdNote: 'Risk stratification: Massive (mortality >15%), Submassive-High (3-15%), Submassive-Low (<3%), Low-Risk (<1%). Minimum 3 months anticoagulation.',
    citations: [
        'Konstantinides SV, Meyer G, et al. 2019 ESC Guidelines for the Diagnosis and Management of Acute Pulmonary Embolism. Eur Heart J. 2020;41(4):543-603.',
        'Stevens SM, Woller SC, et al. Antithrombotic Therapy for VTE Disease: Second Update of the CHEST Guideline. CHEST. 2021;160(6):e545-e608.',
        'Jaff MR, McMurtry MS, et al. Management of Massive and Submassive Pulmonary Embolism. Circulation. 2011;123(16):1788-830.',
    ],
    computeResult: (values) => {
        const hemodynamic = values['hemodynamic'] || 0;
        const rvDysfunction = values['rv-dysfunction'] || 0;
        const biomarkers = values['elevated-biomarkers'] || 0;
        const pesi = values['pesi'] || 0;
        const crcl = values['crcl'] || 0;
        const bleedingRisk = values['bleeding-risk'] || 0;
        const pregnancy = values['pregnancy'] || 0;
        const cancer = values['cancer'] || 0;
        const outpatient = values['outpatient-eligible'] || 0;
        if (hemodynamic === 0) {
            return {
                value: '—',
                label: 'Select Hemodynamic Status',
                description: 'Select hemodynamic status to generate treatment recommendation.',
                colorVar: '--color-text-secondary',
            };
        }
        // ========== RISK STRATIFICATION ==========
        // Calculate composite risk score
        let riskCategory = '';
        let colorVar = '--color-text-secondary';
        let disposition = '';
        let needsThrombolysis = false;
        // Determine risk tier
        if (hemodynamic === 3) {
            // MASSIVE PE
            riskCategory = 'MASSIVE PE (High-Risk)';
            colorVar = '--color-critical';
            needsThrombolysis = bleedingRisk === 0; // Only if no bleeding contraindication
            disposition = 'ADMIT ICU — IMMEDIATE INTERVENTION';
        }
        else if (hemodynamic === 2) {
            // SUBMASSIVE PE — further stratify by RV + biomarkers
            const intermHigh = rvDysfunction === 1 && biomarkers === 1;
            if (intermHigh) {
                riskCategory = 'SUBMASSIVE PE — Intermediate-High Risk';
                colorVar = '--color-critical';
                disposition = 'ADMIT ICU — CLOSE MONITORING';
            }
            else {
                riskCategory = 'SUBMASSIVE PE — Intermediate-Low Risk';
                colorVar = '--color-urgent';
                disposition = 'ADMIT (Step-Down Unit)';
            }
        }
        else {
            // LOW-RISK PE — further stratify by PESI
            riskCategory = 'LOW-RISK PE';
            colorVar = '--color-warning';
            if (pesi === 2) {
                disposition = 'ADMIT for 24-48h observation';
            }
            else if (pesi === 1 && outpatient === 1) {
                disposition = 'OUTPATIENT MANAGEMENT';
            }
            else {
                disposition = 'ADMIT for 24-48h observation';
            }
        }
        // ========== DRUG SELECTION (applies across all risk tiers) ==========
        let regimen = '';
        let dosing = '';
        let notes = [];
        // Priority 1: Pregnancy (overrides everything except thrombolysis need)
        if (pregnancy === 1) {
            regimen = 'Enoxaparin (LMWH) — Pregnancy-Safe';
            dosing = '• Enoxaparin: 1 mg/kg SC q12h\n• DO NOT use DOACs (teratogenic)\n• Weight-based dosing throughout pregnancy';
            notes.push('🤰 PREGNANCY — LMWH is ONLY safe option');
            notes.push('Continue throughout pregnancy and 6 weeks postpartum');
            if (needsThrombolysis) {
                dosing = '• UFH: 80 units/kg IV bolus → 18 units/kg/hr\n• ALTEPLASE: 100 mg IV over 2h (use if life-threatening despite pregnancy risk)\n• Pregnancy is RELATIVE contraindication — use clinical judgment';
                notes.push('⚠️ MASSIVE PE in pregnancy — thrombolysis may be necessary despite risk');
            }
        }
        // Priority 2: Severe renal impairment
        else if (crcl > 0 && crcl < 15) {
            regimen = 'UFH (Severe Renal Impairment)';
            dosing = '• UFH: 80 units/kg IV bolus → 18 units/kg/hr infusion\n• Adjust based on aPTT (goal 1.5-2.5× control)\n• Renally independent clearance';
            notes.push('🫘 SEVERE RENAL IMPAIRMENT (CrCl <15) — UFH only safe option');
            if (needsThrombolysis) {
                dosing = '• UFH: 80 units/kg IV bolus → 18 units/kg/hr\n• ALTEPLASE: 100 mg IV over 2h\n• Accelerated (cardiac arrest): 0.6 mg/kg (max 50 mg) over 15 min';
            }
        }
        // Priority 3: Moderate renal impairment
        else if (crcl > 0 && crcl < 30) {
            regimen = 'UFH or Dose-Adjusted LMWH';
            dosing = '• UFH: 80 units/kg IV bolus → 18 units/kg/hr (preferred), OR\n• Enoxaparin: 1 mg/kg SC DAILY (not q12h) for CrCl 15-30\n• Alternative: Apixaban (least renal elimination among DOACs)';
            notes.push('🫘 RENAL IMPAIRMENT (CrCl 15-30) — adjust dosing');
            notes.push('Apixaban may be used cautiously (28% renal excretion)');
            if (needsThrombolysis) {
                regimen = 'UFH + Thrombolysis';
                dosing = '• UFH: 80 units/kg IV bolus → 18 units/kg/hr\n• ALTEPLASE: 100 mg IV over 2h';
            }
        }
        // Priority 4: Massive PE needing thrombolysis
        else if (needsThrombolysis) {
            if (bleedingRisk === 1) {
                regimen = 'UFH + Catheter-Directed Therapy (NO THROMBOLYSIS)';
                dosing = '• UFH: 80 units/kg IV bolus → 18 units/kg/hr\n• EMERGENT INTERVENTIONAL CARDIOLOGY/IR CONSULT\n• Catheter-directed therapy or surgical embolectomy\n• Consider ECMO as bridge in refractory shock';
                notes.push('🚫 HIGH BLEEDING RISK — thrombolysis contraindicated');
            }
            else {
                regimen = 'UFH + Systemic Thrombolysis';
                dosing = '• UFH: 80 units/kg IV bolus → 18 units/kg/hr\n• ALTEPLASE: 100 mg IV over 2h\n• Accelerated (cardiac arrest): 0.6 mg/kg (max 50 mg) over 15 min';
                notes.push('⚠️ MASSIVE PE — thrombolysis INDICATED');
                notes.push('If thrombolysis fails → catheter-directed therapy or embolectomy');
            }
            notes.push('Vasopressor support: Norepinephrine preferred');
            notes.push('Cautious fluids: >500 mL can worsen RV failure');
        }
        // Priority 5: Intermediate-High (rescue thrombolysis ready)
        else if (hemodynamic === 2 && rvDysfunction === 1 && biomarkers === 1) {
            regimen = 'Enoxaparin or UFH + Rescue Thrombolysis Ready';
            dosing = '• Enoxaparin: 1 mg/kg SC q12h (standard), OR\n• UFH: 80 units/kg IV bolus → 18 units/kg/hr (if anticipating escalation)\n• RESCUE THROMBOLYSIS if deterioration: Alteplase 100 mg IV over 2h';
            notes.push('⚠️ BOTH RV dysfunction AND elevated biomarkers — HIGH-RISK');
            notes.push('Mortality 3-15% — watch closely for hemodynamic decompensation');
            notes.push('Consider half-dose alteplase (50 mg) if needed to reduce bleeding risk');
            if (bleedingRisk === 1) {
                notes.push('🚫 High bleeding risk — thrombolysis only if absolutely necessary');
            }
        }
        // Priority 6: Cancer-associated VTE (affects drug choice)
        else if (cancer === 1) {
            if (hemodynamic === 2) {
                // Submassive with cancer → parenteral anticoagulation
                regimen = 'Enoxaparin (LMWH) or UFH';
                dosing = '• Enoxaparin: 1 mg/kg SC q12h, OR\n• UFH: 80 units/kg IV bolus → 18 units/kg/hr if concern for escalation';
            }
            else {
                // Low-risk with cancer → DOAC preferred
                regimen = 'DOAC (Apixaban or Rivaroxaban for Cancer)';
                dosing = '• Apixaban: 10 mg BID × 7 days → 5 mg BID, OR\n• Rivaroxaban: 15 mg BID × 21 days → 20 mg daily (with food)\n• Alternative: LMWH (enoxaparin 1 mg/kg SC q12h) if GI malignancy or high bleeding risk';
            }
            notes.push('🎗️ CANCER-ASSOCIATED VTE — DOACs now preferred over LMWH');
            notes.push('Apixaban/rivaroxaban have lower GI bleeding than edoxaban');
            notes.push('Duration: Continue anticoagulation as long as cancer is active');
        }
        // Priority 7: Intermediate-Low or Low-Risk → DOAC or parenteral based on setting
        else {
            if (hemodynamic === 2) {
                // Submassive (intermediate-low) → admit with parenteral anticoag
                regimen = 'Enoxaparin (LMWH) or UFH';
                dosing = '• Enoxaparin: 1 mg/kg SC q12h, OR\n• UFH: 80 units/kg IV bolus → 18 units/kg/hr if concern for escalation';
                if (rvDysfunction === 1 || biomarkers === 1) {
                    notes.push('Either RV dysfunction OR biomarkers present (not both)');
                }
            }
            else {
                // Low-risk → DOAC (outpatient-friendly)
                if (outpatient === 1 && pesi === 1) {
                    regimen = 'DOAC (Outpatient)';
                    dosing = '• Apixaban: 10 mg BID × 7 days → 5 mg BID, OR\n• Rivaroxaban: 15 mg BID × 21 days → 20 mg daily (with food)';
                    notes.push('✅ OUTPATIENT ELIGIBLE — Hestia criteria met');
                    notes.push('No parenteral bridge needed with apixaban/rivaroxaban');
                    notes.push('Follow-up: 3-7 days with primary care or hematology');
                    notes.push('⚠️ Return precautions: worsening dyspnea, chest pain, hemoptysis, syncope');
                }
                else {
                    regimen = 'DOAC (Brief Admission)';
                    dosing = '• Apixaban: 10 mg BID × 7 days → 5 mg BID, OR\n• Rivaroxaban: 15 mg BID × 21 days → 20 mg daily (with food)';
                    notes.push('🏥 Brief admission (24-48h) for initiation and observation');
                }
            }
        }
        // ========== ADD RISK-SPECIFIC CONTEXT NOTES ==========
        if (hemodynamic === 3) {
            notes.push('⚠️ MORTALITY >15% — immediate intervention required');
            notes.push('🏥 Disposition: ICU admission with continuous monitoring');
            notes.push('ICD-10: I26.02 (saddle embolus with acute cor pulmonale)');
        }
        else if (hemodynamic === 2) {
            if (rvDysfunction === 1 && biomarkers === 1) {
                notes.push('Mortality 3-15% — high risk of deterioration');
                notes.push('Reassess q4-6h for progression to massive PE');
            }
            else {
                notes.push('Thrombolysis NOT indicated unless deterioration');
                notes.push('Reassess if clinical worsening → escalate to intermediate-high');
            }
            notes.push(`🏥 Disposition: ${disposition}`);
        }
        else {
            notes.push('Mortality <1% with appropriate anticoagulation');
            if (pesi === 2) {
                notes.push('⚠️ PESI III-V or sPESI ≥1 — admission recommended despite low-risk classification');
            }
            notes.push(`🏥 Disposition: ${disposition}`);
        }
        // General notes for all categories
        if (pregnancy !== 1) {
            notes.push('📅 Duration: Minimum 3 months — extend for unprovoked PE or recurrent VTE');
        }
        if (cancer === 1 && pregnancy !== 1) {
            notes.push('🎗️ Cancer VTE: Continue anticoagulation as long as malignancy is active');
        }
        const fullDescription = `**Risk Category:** ${riskCategory}\n\n**Recommended Regimen:**\n\n${dosing}\n\n**Clinical Guidance:**\n${notes.map(n => `• ${n}`).join('\n')}\n\n**Disposition:** ${disposition}`;
        return {
            value: riskCategory,
            label: regimen,
            description: fullDescription,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Diabetes Management Calculators
// -------------------------------------------------------------------
export const INSULIN_CORRECTION_DOSE_CALCULATOR = {
    id: 'insulin-correction-dose',
    title: 'Insulin Correction Dose',
    subtitle: 'Calculate correction insulin for hyperglycemia',
    description: 'Calculates correction dose of rapid-acting insulin based on current glucose, target glucose, and correction factor. Uses the 1800 rule for rapid-acting insulin.',
    fields: [
        { name: 'current-bg', label: 'Current Blood Glucose', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL', description: 'Point-of-care glucose' },
        { name: 'target-bg', label: 'Target Blood Glucose', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL', description: 'Goal glucose (typically 150 mg/dL)' },
        { name: 'correction-factor', label: 'Correction Factor', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL per unit', description: 'How much 1 unit drops glucose (or enter TDD to calculate)' },
        { name: 'tdd', label: 'OR: Total Daily Dose', type: 'number', points: 0, valueIsPoints: true, unit: 'units', description: 'If CF unknown, enter TDD to calculate (1800 rule)' },
    ],
    results: [],
    thresholdNote: 'Correction Factor = 1800 / TDD for rapid-acting insulin. Example: TDD 60 units -> CF = 30 (1 unit drops glucose 30 mg/dL). For regular insulin, use 1500 rule.',
    citations: [
        'Umpierrez GE, et al. Management of Hyperglycemia in Hospitalized Patients. J Clin Endocrinol Metab. 2012;97(1):16-38.',
        'ElSayed NA, et al. Standards of Care in Diabetes - 2024. Diabetes Care. 2024;47(Suppl 1).',
    ],
    computeResult: (values) => {
        const currentBg = values['current-bg'] || 0;
        const targetBg = values['target-bg'] || 150;
        let cf = values['correction-factor'] || 0;
        const tdd = values['tdd'] || 0;
        if (currentBg <= 0) {
            return { value: '--', label: 'Enter values', description: 'Enter current blood glucose to calculate correction dose.', colorVar: '--color-text-muted' };
        }
        // Calculate CF from TDD if not provided directly
        if (cf <= 0 && tdd > 0) {
            cf = Math.round(1800 / tdd);
        }
        if (cf <= 0) {
            return { value: '--', label: 'Enter CF or TDD', description: 'Enter correction factor directly OR enter total daily dose (TDD) to calculate using 1800 rule.', colorVar: '--color-text-muted' };
        }
        const bgDiff = currentBg - targetBg;
        if (bgDiff <= 0) {
            return { value: '0 units', label: 'No Correction Needed', description: `Current glucose ${currentBg} mg/dL is at or below target ${targetBg} mg/dL. No correction insulin needed.`, colorVar: '--color-primary' };
        }
        const correctionDose = Math.round((bgDiff / cf) * 2) / 2; // Round to nearest 0.5 unit
        const cfSource = tdd > 0 ? `(calculated: 1800 / ${tdd} = ${cf})` : '';
        let colorVar = '--color-primary';
        if (correctionDose >= 6)
            colorVar = '--color-danger';
        else if (correctionDose >= 4)
            colorVar = '--color-warning';
        return {
            value: `${correctionDose} units`,
            label: 'Correction Dose',
            description: `**Calculation:**\n(${currentBg} - ${targetBg}) / ${cf} = ${(bgDiff / cf).toFixed(1)} units\n\n**Rounded:** ${correctionDose} units rapid-acting insulin\n\n**Correction Factor:** ${cf} mg/dL per unit ${cfSource}\n\n**Add to scheduled mealtime dose** if giving before a meal.`,
            colorVar,
        };
    },
};
export const VPS_ICP_MANAGEMENT_CALCULATOR = {
    id: 'vps-icp-management',
    title: 'ICP Emergency Treatment',
    subtitle: 'Temporizing Measures',
    description: 'Emergency ICP management while awaiting neurosurgery for VP shunt malfunction.',
    fields: [
        { name: 'herniation', label: 'Signs of herniation present', type: 'toggle', points: 3 },
    ],
    results: [],
    thresholdNote: 'Definitive treatment is shunt revision. These are temporizing measures only.',
    citations: [
        'Farkas J. Elevated ICP. IBCC/EMCrit. 2025.',
    ],
    computeResult: (values) => {
        const herniation = values['herniation'] || 0;
        if (herniation) {
            return {
                value: 'EMERGENT',
                label: 'ICP Crisis Protocol',
                description: 'IMMEDIATE ACTIONS:\n\n1. HEAD OF BED 30 degrees\n2. HYPERVENTILATE to PCO2 30-35 mmHg (temporary)\n3. MANNITOL 1-1.5 g/kg IV bolus OR\n   HYPERTONIC SALINE 23.4% 30mL or 3% 250mL\n4. SEDATION if agitated (propofol, midazolam)\n5. AVOID hypotension, hypoxia, hyperthermia\n6. EMERGENT NSG for shunt tap or revision\n\nDo NOT delay definitive management.',
                colorVar: '--color-danger',
            };
        }
        return {
            value: 'Stabilize',
            label: 'Standard ICP Precautions',
            description: 'SUPPORTIVE MEASURES:\n\n• Head of bed 30 degrees\n• Maintain normoxia (SpO2 >94%)\n• Maintain normotension (MAP 70-90)\n• Avoid hyperthermia\n• Pain control (reduces sympathetic drive)\n• Anti-emetics (vomiting raises ICP)\n\nPrepare for NSG evaluation and possible shunt tap.',
            colorVar: '--color-warning',
        };
    },
};
export const REDUCTION_TECHNIQUE_CALCULATOR = {
    id: 'reduction-technique',
    title: 'Technique Selector',
    subtitle: 'Shoulder Reduction Technique Guide',
    description: 'Evidence-based guidance for selecting the optimal shoulder reduction technique based on patient factors and resources.',
    fields: [
        { name: 'sedation', label: 'Sedation available/planned', type: 'toggle', points: 0, description: 'PSA capability and monitoring available' },
        { name: 'assistant', label: 'Assistant available', type: 'toggle', points: 0 },
        { name: 'recurrent', label: 'Recurrent dislocator', type: 'toggle', points: 0 },
        { name: 'cooperative', label: 'Highly cooperative patient', type: 'toggle', points: 0, description: 'Able to relax on command, calm demeanor' },
        { name: 'muscular', label: 'Very muscular patient', type: 'toggle', points: 0 },
        { name: 'time-pressure', label: 'Time pressure (multiple patients)', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'FARES has best evidence: 89-95% success, VAS 1.6 pain. Scapular manipulation: 79-97%, fastest when successful.',
    citations: [
        'Alkaduhimi H, et al. Network meta-analysis of closed reduction methods for anterior shoulder dislocation. Bone Joint J. 2023.',
    ],
    computeResult: (values) => {
        const sedation = values['sedation'] === 1;
        const assistant = values['assistant'] === 1;
        const recurrent = values['recurrent'] === 1;
        const cooperative = values['cooperative'] === 1;
        const muscular = values['muscular'] === 1;
        const timePressure = values['time-pressure'] === 1;
        let recommendation = '';
        let technique = '';
        let colorVar = '--color-primary';
        if (recurrent && cooperative && !muscular) {
            technique = 'Cunningham or External Rotation';
            recommendation = 'CUNNINGHAM (no sedation): Patient sits upright, massage biceps/trapezius, patient shrugs then relaxes. Self-reduces via muscle relaxation.\n\nEXTERNAL ROTATION: Elbow at 90°, slowly externally rotate forearm (~1°/sec). May not need sedation.';
        }
        else if (!assistant) {
            technique = 'Stimson (Prone)';
            recommendation = 'STIMSON: Patient prone, arm hanging off stretcher. Apply 5-10 lbs weight to wrist. Wait 15-30 minutes for muscle fatigue. No assistant needed but time-intensive.';
        }
        else if (sedation && assistant && muscular) {
            technique = 'Traction-Countertraction';
            recommendation = 'TRACTION-COUNTERTRACTION: Sheet around chest for countertraction. Apply inline traction on arm with slight abduction. Gradually externally rotate. Best for muscular patients under sedation.';
            colorVar = '--color-warning';
        }
        else if (timePressure) {
            technique = 'Scapular Manipulation';
            recommendation = 'SCAPULAR MANIPULATION: Fastest technique (65% reduced in <1 min). Push inferior scapular tip medially while assistant applies forward traction. High success rate: 79-97%.';
        }
        else {
            technique = 'FARES Method (Best Evidence)';
            recommendation = 'FARES (First-Line): Longitudinal traction + vertical oscillations (±5cm, 2-3/sec) while slowly abducting. At 90° add external rotation. Success: 89-95%, VAS pain 1.6. Can be done without sedation.';
        }
        return {
            value: technique,
            label: 'Recommended Technique',
            description: recommendation,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// MRI Safety / Screening Calculator
// -------------------------------------------------------------------
export const MRI_SCREEN_CALCULATOR = {
    id: 'mri-screen',
    title: 'MRI Screening Tool',
    subtitle: 'MRI safety screen: implants, metal, gadolinium, and operational risk',
    description: 'Conservative ED MRI safety screen. This tool does not independently clear MRI. It identifies patients who need MR safety, radiology, device-team, or contrast-risk review before Zone III/IV entry or gadolinium administration.',
    fields: [
        { name: 'screenReliability', label: 'Screen reliability', type: 'select', points: 0, hideOptionPoints: true, description: 'If the screen is unreliable, treat MR safety as unknown until verified.', selectOptions: [
                { label: 'Reliable patient/caregiver/chart screen completed', points: 0 },
                { label: 'Patient cannot answer and no reliable collateral', points: 1 },
            ] },
        { name: 'unknownImplant', label: 'Any implant/device with unknown MR status', type: 'toggle', points: 1, description: 'No model/card/op note, or MR conditions not confirmed.' },
        { name: 'cardiacDevice', label: 'Pacemaker, ICD, loop recorder, or retained cardiac leads', type: 'toggle', points: 1, description: 'Requires MR protocol, device identification, programming/monitoring plan, and appropriate clearance.' },
        { name: 'neuroStimulator', label: 'Neurostimulator, spinal cord stimulator, DBS, vagal stimulator', type: 'toggle', points: 1, description: 'All system components and manufacturer conditions must be confirmed.' },
        { name: 'aneurysmClip', label: 'Intracranial aneurysm clip or unknown intracranial vascular implant', type: 'toggle', points: 1, description: 'Do not assume safety from a prior uneventful MRI.' },
        { name: 'cochlearImplant', label: 'Cochlear/otologic implant or programmable hearing implant', type: 'toggle', points: 1, description: 'May require model-specific magnet, bandage, or surgical-magnet instructions.' },
        { name: 'implantedPump', label: 'Infusion pump, pain pump, insulin pump, or implanted medication device', type: 'toggle', points: 1, description: 'Active devices may malfunction or require removal/programming.' },
        { name: 'vpShunt', label: 'Programmable VP shunt or implanted valve', type: 'toggle', points: 1, description: 'May require model confirmation and post-MRI setting check.' },
        { name: 'recentImplant', label: 'Recent procedure/implant, temporary hardware, or post-op device', type: 'toggle', points: 1, description: 'Confirm device identity, fixation, and local MR policy before scanning.' },
        { name: 'orbitalMetal', label: 'Possible orbital metal or penetrating eye injury history', type: 'toggle', points: 1, description: 'Metal work, grinding, blast injury, or penetrating ocular injury may need orbit imaging/clearance.' },
        { name: 'retainedMetal', label: 'Retained shrapnel/bullet/metal near CNS, orbit, vessel, or unknown location', type: 'toggle', points: 1, description: 'Risk depends on ferromagnetism, location, chronicity, and tissue fixation.' },
        { name: 'externalMetal', label: 'External ferromagnetic item cannot be removed', type: 'toggle', points: 1, description: 'Examples: unsafe monitor, oxygen cylinder, pump, jewelry, piercings, weighted blankets, some wound/skin products.' },
        { name: 'contrastPlanned', label: 'Gadolinium contrast planned?', type: 'select', points: 0, hideOptionPoints: true, description: 'Contrast risk is separate from magnet/device safety.', selectOptions: [
                { label: 'No gadolinium planned', points: 0 },
                { label: 'Gadolinium planned', points: 1 },
            ] },
        { name: 'renalRisk', label: 'Renal risk if gadolinium planned', type: 'select', points: 0, hideOptionPoints: true, description: 'Use local contrast policy and radiology guidance for AKI, dialysis, or eGFR <30.', selectOptions: [
                { label: 'No AKI and eGFR >=30, or not applicable', points: 0 },
                { label: 'AKI, dialysis, or eGFR <30', points: 2 },
                { label: 'Renal function unknown and contrast planned', points: 1 },
            ] },
        { name: 'pregnancy', label: 'Pregnancy status', type: 'select', points: 0, hideOptionPoints: true, description: 'Noncontrast MRI is a separate risk-benefit discussion from gadolinium.', selectOptions: [
                { label: 'Not pregnant / not applicable', points: 0 },
                { label: 'Pregnant or pregnancy uncertain', points: 1 },
            ] },
        { name: 'monitoringRisk', label: 'Needs monitoring/infusion/equipment not confirmed MRI-compatible', type: 'toggle', points: 1, description: 'Confirm MR Conditional monitor, tubing, pump, oxygen source, ventilator, and staffing plan.' },
        { name: 'sedationRisk', label: 'Severe claustrophobia, agitation, or cannot lie still', type: 'toggle', points: 1, description: 'May need anxiolysis, sedation plan, monitoring, or alternate imaging.' },
    ],
    results: [],
    thresholdNote: 'Use this as a pre-MRI risk screen, not as final MRI clearance. Unknown implant status, unreliable screening, or unverified MR Conditional requirements should trigger MR safety/radiology review before Zone III/IV entry.',
    citations: [
        'American College of Radiology. ACR Manual on MR Safety. 2026.',
        'American College of Radiology Committee on Drugs and Contrast Media. ACR Manual on Contrast Media. Current online version.',
        'U.S. Food and Drug Administration. Benefits and Risks of MRI. Content current as of 2017.',
        'U.S. Food and Drug Administration. Testing and Labeling Medical Devices for Safety in the Magnetic Resonance (MR) Environment. Guidance for Industry and FDA Staff. 2023.',
    ],
    computeResult: (values) => {
        const has = (key) => (values[key] || 0) > 0;
        const contrastPlanned = has('contrastPlanned');
        const contrastRisk = contrastPlanned && ((values['renalRisk'] || 0) > 0 || (values['pregnancy'] || 0) > 0);
        const hardStopFlags = [
            'screenReliability',
            'unknownImplant',
            'cardiacDevice',
            'neuroStimulator',
            'aneurysmClip',
            'cochlearImplant',
            'implantedPump',
            'orbitalMetal',
            'externalMetal',
        ];
        const verifyFlags = [
            'vpShunt',
            'recentImplant',
            'retainedMetal',
        ];
        const operationalFlags = [
            'monitoringRisk',
            'sedationRisk',
        ];
        const hardStop = hardStopFlags.some(has);
        const needsConditionalProtocol = verifyFlags.some(has);
        const needsOperationalPlan = operationalFlags.some(has);
        if (hardStop) {
            return {
                value: 'STOP',
                label: 'MR safety clearance before scan',
                description: '**Do not enter MRI Zone III/IV yet.**\n\n- Verify device/implant make, model, location, and MR labeling.\n- Confirm MR Safe or exact MR Conditional instructions in writing or the chart.\n- Involve MRI technologist, MR safety officer/medical director, radiology, and device team as needed.\n- If the patient cannot be screened reliably, treat MRI safety as unknown until collateral/records/imaging resolve it.\n\nUnknown MR status should be managed as unsafe until verified.',
                colorVar: '--color-danger',
            };
        }
        if (needsConditionalProtocol) {
            return {
                value: 'VERIFY',
                label: 'MR-conditional protocol required',
                description: '**MRI may be possible, but only after the specific conditions are verified.**\n\n- Confirm field strength, SAR/RF limits, scan region, device configuration, and post-scan requirements.\n- Do not rely on "had an MRI before" as proof of safety.\n- Programmable shunts/valves may need post-MRI setting confirmation.\n- Retained metal decisions should consider location, ferromagnetism, chronicity, and risk if it moves or heats.',
                colorVar: '--color-warning',
            };
        }
        if (contrastRisk) {
            return {
                value: 'CONTRAST',
                label: 'Gadolinium risk review required',
                description: '**Magnet safety screen is not the same as gadolinium clearance.**\n\n- If AKI, dialysis, eGFR <30, or renal function is unknown, discuss contrast necessity and agent selection with radiology.\n- If pregnant or pregnancy uncertain, avoid gadolinium unless the expected diagnostic benefit justifies fetal exposure risk.\n- Consider noncontrast MRI, CT, ultrasound, or delayed imaging if it answers the clinical question.',
                colorVar: '--color-warning',
            };
        }
        if (needsOperationalPlan) {
            return {
                value: 'PLAN',
                label: 'Operational MRI plan needed',
                description: '**No hard MR safety stop identified, but the scan still needs planning.**\n\n- Use MR Conditional monitoring, oxygen, pumps, tubing, and transport equipment.\n- Build a sedation/anxiolysis plan if the patient cannot lie still or tolerate the scanner.\n- Confirm staff can monitor and rescue the patient outside Zone IV if symptoms or instability develop.',
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'OK',
            label: 'Standard MRI screen complete',
            description: '**No high-risk MRI screen item selected.**\n\nProceed only through local MRI screening workflow and radiology/MRI technologist approval. Remove external metal, change into MR Safe attire per local policy, confirm hearing protection, and repeat screening if new information appears.',
            colorVar: '--color-primary',
        };
    },
};
// =====================================================================
// HEADACHE-HUB CALCULATORS (added 2026-05-22 — Phase 2)
//
// Five net-new calculators that ship with the headache-hub batch.
// Bounds enforcement (R24 / AC #13) is encoded inside `computeResult`
// rather than via a schema extension — the CalculatorField interface
// doesn't currently carry min/max/required. Each bounded numeric field
// short-circuits to "Invalid input" before any clinical recommendation.
//
// Citation freeze status (Phase 13a): anchors marked ✓ are verified,
// ⚠ are pending verification at consult-build time.
// =====================================================================
// -------------------------------------------------------------------
// SNOOP10 — Red-Flag Headache Screen
// -------------------------------------------------------------------
export const SNOOP10_CALCULATOR = {
    id: 'snoop10',
    title: 'SNOOP10 Red Flags',
    subtitle: 'Secondary Headache Screen (AHS 2019 update)',
    description: 'Ten red-flag features that should prompt secondary-headache workup. ANY single positive item warrants imaging ± LP. Absence of red flags does NOT rule out secondary headache in a high-risk presentation — re-screen if features evolve.',
    fields: [
        { name: 's1', label: 'S — Systemic symptoms (fever, weight loss, malignancy, immunocompromise)', type: 'toggle', points: 1 },
        { name: 'n1', label: 'N — Neurologic deficit (focal signs, AMS, papilledema)', type: 'toggle', points: 1 },
        { name: 'o1', label: 'O — Onset sudden / thunderclap (peak within 1 min)', type: 'toggle', points: 1 },
        { name: 'o2', label: 'O — Older age at new headache onset (>50 yr)', type: 'toggle', points: 1 },
        { name: 'p1', label: 'P — Pattern change or progression in known headache disorder', type: 'toggle', points: 1 },
        { name: 'p2', label: 'P — Positional (worse supine / on standing — LP suspicion)', type: 'toggle', points: 1 },
        { name: 'p3', label: 'P — Precipitated by Valsalva / cough / exertion', type: 'toggle', points: 1 },
        { name: 'p4', label: 'P — Papilledema on fundoscopy', type: 'toggle', points: 1 },
        { name: 'p5', label: 'P — Progressive / posterior (occipital, brainstem signs)', type: 'toggle', points: 1 },
        { name: 'p6', label: 'P — Pregnancy or postpartum (eclampsia, PRES, CVST)', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'Any single red-flag positive = secondary workup mandatory (non-contrast CT first; add LP, MRI/MRA/MRV, ESR/CRP based on the specific red flag).',
    citations: [
        'Dodick DW. Pearls: Headache. Semin Neurol. 2010;30(1):74-81. (Original SNOOP)',
        'Do TP, et al. Red and orange flags for secondary headaches in clinical practice (SNOOP10). Neurology. 2019;92(3):134-144.', // ✓ AHS-cited
    ],
    computeResult: (values) => {
        const keys = ['s1', 'n1', 'o1', 'o2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6'];
        const labels = {
            s1: 'Systemic symptoms (fever, malignancy, immunocompromise)',
            n1: 'Neurologic deficit (focal signs, AMS, papilledema)',
            o1: 'Sudden / thunderclap onset',
            o2: 'Older age at new-onset headache (>50)',
            p1: 'Pattern change in known headache disorder',
            p2: 'Positional (LP-suspicious)',
            p3: 'Precipitated by Valsalva / exertion',
            p4: 'Papilledema on fundoscopy',
            p5: 'Progressive / posterior location',
            p6: 'Pregnancy or postpartum',
        };
        const hits = keys.filter(k => (values[k] || 0) >= 1);
        if (hits.length === 0) {
            return {
                value: '0 / 10',
                label: 'No SNOOP10 red flags',
                description: '**NO RED FLAGS DETECTED.**\n\n• Absence of red flags does NOT rule out secondary headache in a high-risk presentation.\n• Re-screen with SNOOP10 if features evolve.\n• Continue primary-headache workup (ICHD-3 criteria).',
                colorVar: '--color-primary',
            };
        }
        const bullets = hits.map(k => `• ${labels[k]}`).join('\n');
        return {
            value: `${hits.length} / 10`,
            label: 'Secondary workup required',
            description: `**SNOOP10 POSITIVE — ${hits.length} red flag(s):**\n\n${bullets}\n\n**NEXT STEPS:**\n• Non-contrast head CT FIRST.\n• Add LP if SAH suspicion + CT negative (within 6 h CT-only may suffice per Ottawa SAH; otherwise LP).\n• MRI / MRA / MRV for posterior, positional, progressive, or pregnancy red flags (CVST suspicion).\n• ESR / CRP if >50 yr (giant cell arteritis).\n• Do NOT discharge without resolution.`,
            colorVar: '--color-danger',
        };
    },
};
// -------------------------------------------------------------------
// CLUSTER vs MIGRAINE vs TENSION DIFFERENTIATOR
// -------------------------------------------------------------------
//
// Not a scored calculator — a side-by-side comparison surface. Uses
// `computeResult` to render the table inline once the user toggles
// which symptoms are present. Falls back to a "no symptoms picked"
// hint if empty.
export const CLUSTER_MIGRAINE_TENSION_CALCULATOR = {
    id: 'cluster-migraine-tension-differentiator',
    title: 'Cluster vs Migraine vs Tension',
    subtitle: 'ICHD-3 Side-by-Side Differentiator',
    description: 'Side-by-side comparison of the three primary headache phenotypes by ICHD-3 §1 (migraine), §3 (cluster), §2 (tension-type). Toggle the features present; the differentiator highlights the best fit.',
    fields: [
        { name: 'unilateral', label: 'Strictly unilateral (same side every attack)', type: 'toggle', points: 1 },
        { name: 'pulsating', label: 'Pulsating / throbbing quality', type: 'toggle', points: 1 },
        { name: 'stabbing', label: 'Severe stabbing / boring quality', type: 'toggle', points: 1 },
        { name: 'duration-short', label: 'Duration 15-180 min', type: 'toggle', points: 1 },
        { name: 'duration-long', label: 'Duration 4-72 h', type: 'toggle', points: 1 },
        { name: 'autonomic', label: 'Cranial autonomic features (lacrimation, rhinorrhea, ptosis, miosis, conjunctival injection — IPSILATERAL)', type: 'toggle', points: 1 },
        { name: 'photophono', label: 'Photophobia + phonophobia', type: 'toggle', points: 1 },
        { name: 'nausea', label: 'Nausea / vomiting', type: 'toggle', points: 1 },
        { name: 'agitation', label: 'Patient restless / agitated during attack', type: 'toggle', points: 1 },
        { name: 'bilateral-pressing', label: 'Bilateral pressing/tightening (non-pulsating)', type: 'toggle', points: 1 },
        { name: 'circadian', label: 'Attacks at predictable time of day / clock-like', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'ICHD-3 criteria are diagnostic by pattern, not single features. Use the comparison panel to confirm phenotype before treatment routing.',
    citations: [
        'IHS Headache Classification Committee. International Classification of Headache Disorders, 3rd edition (ICHD-3). Cephalalgia. 2018;38(1):1-211.', // ✓
    ],
    computeResult: (values) => {
        const u = values['unilateral'] || 0;
        const pul = values['pulsating'] || 0;
        const stab = values['stabbing'] || 0;
        const ds = values['duration-short'] || 0;
        const dl = values['duration-long'] || 0;
        const aut = values['autonomic'] || 0;
        const pp = values['photophono'] || 0;
        const nv = values['nausea'] || 0;
        const ag = values['agitation'] || 0;
        const bp = values['bilateral-pressing'] || 0;
        const circ = values['circadian'] || 0;
        const total = u + pul + stab + ds + dl + aut + pp + nv + ag + bp + circ;
        if (!total) {
            return {
                value: '—',
                label: 'Pick features',
                description: '**Toggle the features present in this attack.** The differentiator highlights the best fit once at least one feature is selected.',
                colorVar: '--color-muted',
            };
        }
        const clusterScore = u + stab + ds + aut + ag + circ;
        const migraineScore = pul + dl + pp + nv;
        const tensionScore = bp + (dl ? 1 : 0); // tension is also 4-72h sometimes but milder
        // Pick best fit
        let phenotype = 'mixed';
        if (clusterScore >= 3 && clusterScore > migraineScore && clusterScore > tensionScore)
            phenotype = 'cluster';
        else if (migraineScore >= 2 && migraineScore >= clusterScore)
            phenotype = 'migraine';
        else if (tensionScore >= 1 && tensionScore >= migraineScore && tensionScore >= clusterScore)
            phenotype = 'tension';
        const table = `**ICHD-3 COMPARISON:**\n• Cluster (§3.1) features: ${clusterScore} (unilateral, stabbing, 15-180 min, autonomic, restless, circadian)\n• Migraine (§1) features: ${migraineScore} (pulsating, 4-72 h, photophono, N/V)\n• Tension-type (§2) features: ${tensionScore} (bilateral pressing, mild, can be 30 min-7 d)`;
        if (phenotype === 'cluster') {
            return {
                value: 'Cluster',
                label: 'Cluster Headache (ICHD-3 §3.1)',
                description: `**BEST FIT: CLUSTER HEADACHE.**\n\n${table}\n\n**ACUTE:**\n• High-flow O₂ 12-15 L/min via NRB × 15 min (first-line).\n• Sumatriptan 6 mg SQ (or 20 mg intranasal) — onset 10-15 min.\n• Zolmitriptan 5 mg intranasal — alt.\n\n**BRIDGE / PROPHYLAXIS:**\n• Prednisone 60 mg PO × 5 d, taper.\n• Greater occipital nerve block (depot steroid + LA).\n• Verapamil titration (ECG before each step).\n\n**PITFALL:** Patient agitation differs from migraine (who prefer dark/quiet) — cluster patients pace.`,
                colorVar: '--color-danger',
            };
        }
        if (phenotype === 'migraine') {
            return {
                value: 'Migraine',
                label: 'Migraine (ICHD-3 §1)',
                description: `**BEST FIT: MIGRAINE.**\n\n${table}\n\n**ACUTE LADDER:**\n• Metoclopramide 10 mg IV + diphenhydramine 25 mg IV + ketorolac 30 mg IV + dexamethasone 10 mg IV + 1 L NS bolus (status-migrainosus cocktail).\n• Triptan only if no CV CI (see Triptan Eligibility).\n• DHE protocol for refractory / status migrainosus.\n\n**CONFIRM:** Run ICHD-3 Migraine Criteria for rule-in.`,
                colorVar: '--color-warning',
            };
        }
        if (phenotype === 'tension') {
            return {
                value: 'Tension-type',
                label: 'Tension-type Headache (ICHD-3 §2)',
                description: `**BEST FIT: TENSION-TYPE HEADACHE.**\n\n${table}\n\n**ACUTE:**\n• Acetaminophen 1 g PO or NSAID (ibuprofen 400-600 mg PO).\n• Topical heat / neck stretches.\n• No autonomic features, no severe pain.\n\n**PITFALL:** Re-screen with SNOOP10 if new pattern — many "tension" presentations are actually undertreated migraine or a secondary cause.`,
                colorVar: '--color-primary',
            };
        }
        return {
            value: 'Mixed',
            label: 'Mixed / non-classic features',
            description: `**MIXED PHENOTYPE.**\n\n${table}\n\n• Run ICHD-3 Migraine Criteria first.\n• If thunderclap or sudden onset → Ottawa SAH Rule + workup.\n• If new red flags → SNOOP10.\n• Consider secondary headache before treating empirically.`,
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// TRIPTAN ELIGIBILITY / CONTRAINDICATIONS
// -------------------------------------------------------------------
export const TRIPTAN_ELIGIBILITY_CALCULATOR = {
    id: 'triptan-eligibility',
    title: 'Triptan Eligibility',
    subtitle: 'Contraindication Screen Before Triptan',
    description: 'Screen for absolute and relative contraindications BEFORE giving a triptan (sumatriptan, zolmitriptan, rizatriptan, etc.). Any absolute CI = use alternative pathway.',
    fields: [
        { name: 'cad', label: 'Known CAD, prior MI, or stable/unstable angina', type: 'toggle', points: 10 },
        { name: 'cva', label: 'History of stroke / TIA', type: 'toggle', points: 10 },
        { name: 'pvd', label: 'Peripheral or visceral vascular disease', type: 'toggle', points: 10 },
        { name: 'htn', label: 'Uncontrolled hypertension (BP ≥160/100)', type: 'toggle', points: 10 },
        { name: 'hemiplegic', label: 'Hemiplegic migraine or basilar-type migraine', type: 'toggle', points: 10 },
        { name: 'prinzmetal', label: 'Prinzmetal / vasospastic angina', type: 'toggle', points: 10 },
        { name: 'pregnancy', label: 'Pregnancy', type: 'toggle', points: 10 },
        { name: 'ergot24', label: 'Ergot or DHE within 24 hours', type: 'toggle', points: 10 },
        { name: 'maoi14', label: 'MAOI within 14 days', type: 'toggle', points: 10 },
        { name: 'ssri', label: 'SSRI / SNRI in use', type: 'toggle', points: 1 },
        { name: 'age65', label: 'Age >65 + new CV risk factors', type: 'toggle', points: 1 },
        { name: 'hepatic', label: 'Severe hepatic impairment', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'List ALL contraindications, do NOT stop at first. Absolute CIs route to non-triptan pathway (DHE may also be CI in some); SSRI in use = serotonin-syndrome warning, not absolute CI.',
    citations: [
        'Ailani J, et al. The American Headache Society Consensus Statement: Update on Integrating New Migraine Treatments Into Clinical Practice. Headache. 2021;61(7):1021-1039.', // ⚠ verify
        'FDA Class Warning — Triptans + SSRI/SNRI serotonin syndrome (2006).', // ✓
    ],
    computeResult: (values) => {
        const absLabels = {
            cad: 'CAD / prior MI / angina',
            cva: 'Prior stroke / TIA',
            pvd: 'Peripheral / visceral vascular disease',
            htn: 'Uncontrolled HTN (≥160/100)',
            hemiplegic: 'Hemiplegic or basilar migraine',
            prinzmetal: 'Prinzmetal / vasospastic angina',
            pregnancy: 'Pregnancy',
            ergot24: 'Ergot / DHE within 24 h',
            maoi14: 'MAOI within 14 days',
        };
        const relLabels = {
            ssri: 'SSRI / SNRI in use (serotonin-syndrome risk)',
            age65: 'Age >65 with new CV risk',
            hepatic: 'Severe hepatic impairment',
        };
        const absHits = Object.keys(absLabels).filter(k => (values[k] || 0) >= 10);
        const relHits = Object.keys(relLabels).filter(k => (values[k] || 0) >= 1);
        if (absHits.length === 0 && relHits.length === 0) {
            return {
                value: 'Eligible',
                label: 'No CIs identified',
                description: '**TRIPTAN ELIGIBLE.**\n\n• Confirm no recent ergot/DHE (last 24 h) and no MAOI (last 14 d) before dosing.\n• Standard dose: sumatriptan 6 mg SQ (cluster) or 50-100 mg PO (migraine); zolmitriptan 5 mg IN (cluster) or 2.5-5 mg PO (migraine).\n• Re-screen BP before administering.',
                colorVar: '--color-primary',
            };
        }
        if (absHits.length > 0) {
            const list = absHits.map(k => `• ${absLabels[k]}`).join('\n');
            return {
                value: `${absHits.length} absolute`,
                label: 'Triptan CONTRAINDICATED',
                description: `**ABSOLUTE CONTRAINDICATION(S):**\n\n${list}\n\n**DO NOT give triptan.**\n\n**ALTERNATIVE PATHWAY:**\n• Non-triptan acute: IV metoclopramide 10 mg + diphenhydramine 25 mg + ketorolac 30 mg (avoid NSAID if pregnancy >30 wk).\n• High-flow O₂ for cluster (no CIs).\n• Greater occipital nerve block.\n• DHE only if no peripheral vascular disease, no CAD, no recent triptan (24 h).`,
                colorVar: '--color-danger',
            };
        }
        // relative only
        const list = relHits.map(k => `• ${relLabels[k]}`).join('\n');
        return {
            value: `${relHits.length} relative`,
            label: 'Use with caution',
            description: `**RELATIVE CONTRAINDICATION(S):**\n\n${list}\n\n• SSRI + triptan: FDA 2006 advisory; absolute risk of serotonin syndrome is low (Cochrane 2018) but document the conversation and lowest-effective dose.\n• Discuss alternative if patient prefers to avoid.\n• Monitor for tremor, hyperreflexia, autonomic instability post-dose.`,
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// STATUS MIGRAINOSUS COCKTAIL
// -------------------------------------------------------------------
export const STATUS_MIGRAINOSUS_COCKTAIL_CALCULATOR = {
    id: 'status-migrainosus-cocktail',
    title: 'Status Migrainosus Cocktail',
    subtitle: 'Parenteral Acute Migraine Bundle',
    description: 'Standard ED parenteral cocktail for severe acute migraine (>72 h or refractory to oral). Toggle the optional adjuncts that apply.',
    fields: [
        { name: 'pregnant', label: 'Patient pregnant?', type: 'toggle', points: 1, description: 'Routes to pregnancy-safe ladder; SKIPS ketorolac after 30 wk and droperidol' },
        { name: 'qtc', label: 'Known prolonged QTc / high-risk medications', type: 'toggle', points: 1, description: 'Avoid prochlorperazine / droperidol' },
        { name: 'recurrence', label: 'Recurrent ED visits this cycle (≥2 in 7 d)', type: 'toggle', points: 1, description: 'Add 8-day taper bridge' },
    ],
    results: [],
    thresholdNote: 'Re-dose ketorolac at 6 h; metoclopramide may repeat at 30 min if needed. If persistent at 60-90 min → DHE protocol or admit.',
    citations: [
        'Ailani J, et al. The American Headache Society Consensus Statement: Update on Integrating New Migraine Treatments Into Clinical Practice. Headache. 2021;61(7):1021-1039.', // ⚠ verify
        'Friedman BW, et al. Randomized study of IV prochlorperazine plus diphenhydramine vs IV hydromorphone for migraine. Neurology. 2017;89(20):2075-2082.', // ✓
    ],
    computeResult: (values) => {
        const preg = values['pregnant'] || 0;
        const qtc = values['qtc'] || 0;
        const recurrence = values['recurrence'] || 0;
        if (preg) {
            return {
                value: 'Pregnancy-safe',
                label: 'Pregnancy-modified cocktail',
                description: '**PREGNANCY-SAFE STATUS MIGRAINOSUS LADDER:**\n\n• Acetaminophen 1 g PO/IV.\n• Metoclopramide 10 mg IV (Category B; safe across trimesters).\n• Diphenhydramine 25 mg IV (prevents EPS from metoclopramide).\n• Magnesium sulfate 1-2 g IV over 30 min (Category D in pre-eclampsia but used short-term in migraine).\n• Greater occipital nerve block (bupivacaine 0.5%, no epi) — first-line safe in pregnancy.\n\n**AVOID:**\n• NSAIDs after 30 weeks (premature ductal closure).\n• Triptans (data limited, generally avoid).\n• Ergots / DHE / valproate (absolute pregnancy CI).\n• Opioids (rebound + neonatal withdrawal risk).\n\n**See:** Pregnancy-Safe Headache Rx overlay for trimester-specific options.',
                colorVar: '--color-warning',
            };
        }
        const neuroleptic = qtc
            ? 'Metoclopramide 10 mg IV (avoid prochlorperazine/droperidol per QTc concern)'
            : 'Prochlorperazine 10 mg IV (or Metoclopramide 10 mg IV)';
        const taperLine = recurrence
            ? '\n\n**8-DAY TAPER BRIDGE (recurrent presentation):**\n• Dexamethasone 4 mg PO BID × 4 d, then daily × 4 d.\n• OR Prednisone 60 mg × 5 d.\n• Schedule headache/neuro follow-up within 1 wk.'
            : '';
        return {
            value: 'Standard',
            label: 'Status migrainosus cocktail',
            description: `**STATUS MIGRAINOSUS COCKTAIL (parenteral):**\n\n• ${neuroleptic}\n• Diphenhydramine 25 mg IV (over 2 min) — pre-treats akathisia / EPS from the neuroleptic.\n• Ketorolac 30 mg IV.\n• Dexamethasone 10 mg IV (reduces 24-72 h recurrence by ~50%).\n• Normal saline 1 L bolus.\n\n**MONITORING:**\n• Recheck pain at 30 min; if no relief, repeat metoclopramide 10 mg.\n• If no relief at 60-90 min → DHE protocol (if no triptan in last 24 h) OR admit.${taperLine}\n\n**PITFALL:** Do NOT give the IV cocktail without dropping the BP first — neuroleptics can drop SBP 10-20 mmHg in dehydrated patients.`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// CO-Hgb THRESHOLD (HBO indication)
// -------------------------------------------------------------------
export const CO_HGB_THRESHOLD_CALCULATOR = {
    id: 'co-hgb-threshold',
    title: 'CO-Hgb Threshold (HBO)',
    subtitle: 'Hyperbaric Oxygen Indication for CO Toxicity',
    description: 'Decide whether the patient meets criteria for hyperbaric O₂ therapy (HBO) per UHMS 2019 + Weaver NEJM 2002 trial. Enter CO-Hgb % and toggle clinical features.',
    fields: [
        { name: 'cohgb', label: 'CO-Hgb level', type: 'number', points: 0, unit: '%', description: 'Acceptable range: 0–80%. Values outside this range will fail validation.' },
        { name: 'symp-syncope', label: 'Syncope or LOC at any point', type: 'toggle', points: 1 },
        { name: 'symp-ams', label: 'Altered mental status / focal neuro deficit', type: 'toggle', points: 1 },
        { name: 'symp-ischemia', label: 'Cardiac ischemia (chest pain, ECG changes, troponin↑)', type: 'toggle', points: 1 },
        { name: 'pregnant', label: 'Pregnant patient', type: 'toggle', points: 1 },
        { name: 'persistent', label: 'Persistent neuro symptoms after 4 h of normobaric 100% O₂', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'Normobaric 100% O₂ via NRB is the floor for every CO patient. HBO indications are above that. Time to HBO ≤6 h ideal, ≤24 h acceptable per UHMS. Note: SpO₂ pulse-ox is FALSELY normal in CO toxicity (Hb-CO absorbs at 660 nm like oxyhemoglobin).',
    citations: [
        'Weaver LK, et al. Hyperbaric oxygen for acute carbon monoxide poisoning. N Engl J Med. 2002;347(14):1057-1067.', // ✓
        'Hampson NB, et al. Practice recommendations in the diagnosis, management, and prevention of carbon monoxide poisoning. Am J Respir Crit Care Med. 2012;186(11):1095-1101.',
        'UHMS Hyperbaric Oxygen Therapy Indications, 14th ed. 2019.', // ⚠ verify exact edition
    ],
    computeResult: (values) => {
        const co = Number(values['cohgb']);
        // Bounds enforcement per AC #13
        if (!Number.isFinite(co) || co < 0 || co > 80) {
            return {
                value: 'Invalid',
                label: 'Enter CO-Hgb 0–80%',
                description: '**INVALID INPUT.**\n\n• CO-Hgb must be 0–80%.\n• Levels >50% are rare but possible; >70% nearly universally fatal pre-hospital. Confirm sample / co-oximetry / venous draw.\n• If you meant 0.5 (smoker baseline), enter `0.5`.',
                colorVar: '--color-muted',
            };
        }
        const syncope = values['symp-syncope'] || 0;
        const ams = values['symp-ams'] || 0;
        const ischemia = values['symp-ischemia'] || 0;
        const preg = values['pregnant'] || 0;
        const persistent = values['persistent'] || 0;
        const meetsIndication = co >= 25 ||
            (preg && co >= 15) ||
            syncope ||
            ams ||
            ischemia ||
            persistent;
        const reasons = [];
        if (co >= 25)
            reasons.push(`CO-Hgb ${co}% ≥ 25% (Weaver 2002 threshold)`);
        if (preg && co >= 15)
            reasons.push(`Pregnancy + CO-Hgb ${co}% ≥ 15% (fetal Hb-CO half-life is 5× maternal)`);
        if (syncope)
            reasons.push('Syncope or LOC (objective neuro insult)');
        if (ams)
            reasons.push('AMS or focal deficit');
        if (ischemia)
            reasons.push('Cardiac ischemia');
        if (persistent)
            reasons.push('Persistent symptoms after 4 h of 100% O₂');
        if (meetsIndication) {
            return {
                value: `${co}% — HBO`,
                label: 'HBO indication MET',
                description: `**HYPERBARIC O₂ INDICATED.**\n\n**REASONS:**\n${reasons.map(r => '• ' + r).join('\n')}\n\n**ACTIONS:**\n• Continue 100% O₂ via NRB at 15 L/min while arranging HBO transfer.\n• Goal: HBO ≤6 h from exposure (ideal); ≤24 h still beneficial.\n• 3-treatment Weaver protocol: 3 ATA × 1 h, then 2× 2 ATA × 1 h within 24 h.\n• Get CBC, CMP, troponin, ECG, lactate, pregnancy test, urine drug screen.\n• If hypotensive / cyanide co-exposure (smoke inhalation) → consider hydroxocobalamin 5 g IV.\n\n**REMINDER:** SpO₂ is falsely normal in CO toxicity. Use co-oximetry / blood gas.`,
                colorVar: '--color-danger',
            };
        }
        return {
            value: `${co}%`,
            label: 'Normobaric O₂ only',
            description: `**HBO not indicated by current criteria.**\n\n• CO-Hgb ${co}% without high-risk features.\n• Continue 100% O₂ via NRB ≥4 h or until CO-Hgb <5% AND asymptomatic.\n• Reassess for delayed neurologic sequelae (DNS) on follow-up at 7-14 d (10-30% risk).\n• Discharge criteria: asymptomatic, CO-Hgb trending down, no troponin elevation, safe disposition (source eliminated).\n\nIf symptoms recur or persist → re-screen with this calc for HBO indication.`,
            colorVar: '--color-primary',
        };
    },
};
// =====================================================================
// CLUSTER-HEADACHE CALCULATORS
// =====================================================================
// -------------------------------------------------------------------
// Verapamil titration helper (cluster prophylaxis)
//
// Verapamil dosing for cluster headache prophylaxis requires a 12-lead
// ECG BEFORE every dose increase (PR-interval prolongation risk; halt
// titration if PR > 0.24 s or new heart block). Target effective dose
// up to 960 mg/day in divided doses.
// -------------------------------------------------------------------
export const VERAPAMIL_CLUSTER_TITRATION_CALCULATOR = {
    id: 'verapamil-cluster-titration',
    title: 'Verapamil Titration (Cluster)',
    subtitle: 'Next-step dose + mandatory ECG check',
    description: 'Cluster-headache prophylaxis dosing. Start 80 mg PO TID; titrate by 80 mg every 2 weeks to effect. Every titration step requires a 12-lead ECG — halt if PR > 0.24 s, new heart block, or HR < 50.',
    fields: [
        { name: 'current', label: 'Current daily dose', type: 'number', points: 0, unit: 'mg/day', description: 'Acceptable range: 0–960 mg/day' },
        { name: 'days', label: 'Days at current dose', type: 'number', points: 0, unit: 'days', description: 'Minimum 14 days at each step before increase' },
        { name: 'ecg-pr', label: 'PR interval on most recent ECG', type: 'number', points: 0, unit: 'ms', description: '0–400 ms; PR > 240 ms = STOP titration' },
        { name: 'hr', label: 'Resting HR', type: 'number', points: 0, unit: 'bpm', description: '30–200 bpm; HR < 50 = STOP' },
        { name: 'block', label: 'New AV block on ECG (1°/2°/3°)', type: 'toggle', points: 1 },
        { name: 'effective', label: 'Current dose ALREADY suppressing attacks', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'Steady-state cluster suppression typically at 240–480 mg/day. Some patients need up to 960 mg/day. ECG before each step is non-negotiable per AHS / EAN.',
    citations: [
        'Robbins MS, et al. Treatment of cluster headache: The American Headache Society evidence-based guidelines. Headache. 2016;56(7):1093-1106.', // ⚠ verify
        'May A, et al. EAN guidelines on the treatment of cluster headache. Eur J Neurol. 2023;30(10):2955-2979.', // ⚠ verify
    ],
    computeResult: (values) => {
        const current = Number(values['current']);
        const days = Number(values['days']);
        const pr = Number(values['ecg-pr']);
        const hr = Number(values['hr']);
        const block = values['block'] || 0;
        const effective = values['effective'] || 0;
        // Bounds enforcement (AC #13)
        if (!Number.isFinite(current) || current < 0 || current > 960) {
            return {
                value: 'Invalid',
                label: 'Enter current dose 0–960 mg/day',
                description: '**INVALID INPUT.**\n\n• Maximum recommended verapamil cluster dose is 960 mg/day (rare; usually 240–480).\n• If patient is already on > 960 mg/day, ECG monitoring should be daily and cardiology consult required.',
                colorVar: '--color-muted',
            };
        }
        if (!Number.isFinite(pr) || pr < 0 || pr > 400) {
            return {
                value: 'Invalid',
                label: 'Enter PR 0–400 ms',
                description: '**INVALID INPUT.**\n\n• Normal PR is 120–200 ms.\n• PR > 240 ms = first-degree AV block; halt verapamil titration.',
                colorVar: '--color-muted',
            };
        }
        if (!Number.isFinite(hr) || hr < 30 || hr > 200) {
            return {
                value: 'Invalid',
                label: 'Enter HR 30–200 bpm',
                description: '**INVALID INPUT.**\n\n• Enter resting HR. Values outside 30–200 should prompt reassessment, not titration.',
                colorVar: '--color-muted',
            };
        }
        // Hard stop conditions
        if (pr > 240 || block || hr < 50) {
            const issues = [];
            if (pr > 240)
                issues.push(`PR ${pr} ms > 240 ms (1° AV block)`);
            if (block)
                issues.push('New AV block on ECG');
            if (hr < 50)
                issues.push(`Bradycardia (HR ${hr} bpm)`);
            return {
                value: 'STOP',
                label: 'Halt verapamil titration',
                description: `**STOP TITRATION — cardiac safety:**\n\n${issues.map(i => '• ' + i).join('\n')}\n\n**ACTIONS:**\n• Hold next dose; do NOT advance.\n• Repeat ECG in 24-48 h.\n• Cardiology consult if PR > 280 ms or 2°/3° block.\n• Consider switch to lithium 300 mg PO BID (target level 0.6–0.8 mEq/L) or topiramate 25 mg qHS escalating to 100 mg/d divided BID.`,
                colorVar: '--color-danger',
            };
        }
        if (effective) {
            return {
                value: `${current} mg/day`,
                label: 'Maintain at current effective dose',
                description: `**EFFECTIVE DOSE REACHED.**\n\n• Current ${current} mg/day suppressing attacks — do not advance.\n• Repeat ECG every 6 months at steady state.\n• Plan taper after 2-4 wk cluster-free period: decrease by 80 mg every 2 weeks.\n• Resume same dose at first prodrome of next cluster cycle.`,
                colorVar: '--color-primary',
            };
        }
        if (days < 14) {
            return {
                value: `${current} mg/day (day ${days})`,
                label: 'Hold — need 2 weeks at current step',
                description: `**STEADY STATE NOT REACHED.**\n\n• Verapamil takes 10-14 days to reach full effect at a given dose.\n• Reassess at day 14.\n• Continue current ${current} mg/day; recheck ECG before any next step.`,
                colorVar: '--color-warning',
            };
        }
        // Compute next step
        if (current >= 960) {
            return {
                value: `${current} mg/day`,
                label: 'At maximum recommended dose',
                description: `**AT 960 mg/day CAP.**\n\n• If still ineffective: cardiology consult before considering higher (rare cases use up to 1080-1200 mg/day with cardiology co-management).\n• Add lithium or topiramate as 2L prophylaxis.\n• Greater occipital nerve block as bridge.\n• Re-evaluate diagnosis — atypical cluster mimics (e.g., trigeminal neuralgia, hemicrania continua) may need different agents.`,
                colorVar: '--color-warning',
            };
        }
        const next = current + 80;
        return {
            value: `${current} → ${next} mg/day`,
            label: 'Increase by 80 mg/day',
            description: `**ADVANCE TO ${next} mg/day** (divided TID-QID).\n\n**PRE-STEP CHECK (mandatory):**\n• 12-lead ECG today — PR ${pr} ms, HR ${hr} bpm acceptable.\n• Re-ECG at day 7-10 on new dose.\n\n**DOSING:**\n• ${next} mg/day divided. Common split: ${Math.round(next / 3 / 10) * 10} mg TID (round to nearest 40 mg increment).\n• Sustained-release verapamil acceptable; immediate-release preferred by some headache centers because IR allows tighter peak-trough monitoring.\n\n**REASSESS:**\n• Attack frequency at 2 weeks.\n• If effective → hold at ${next} mg/day.\n• If not effective + ECG safe → advance to ${next + 80} mg/day.`,
            colorVar: '--color-primary',
        };
    },
};
// =====================================================================
// TRIGEMINAL-NEURALGIA CALCULATORS
// =====================================================================
// -------------------------------------------------------------------
// CBZ titration helper (TN first-line)
//
// Carbamazepine is the only Class A evidence drug for TN per AAN/EFNS
// 2008 + 2019 update. HLA-B*1502 screening warning for Han Chinese,
// Thai, Vietnamese, Filipino, Malay ancestry (FDA boxed warning 2007).
// CBZ-associated hyponatremia: do NOT switch to oxcarbazepine (causes
// MORE hyponatremia, 15-30% vs 10%) — see R9.
// -------------------------------------------------------------------
export const CBZ_TN_TITRATION_CALCULATOR = {
    id: 'cbz-tn-titration',
    title: 'CBZ Titration (TN)',
    subtitle: 'Carbamazepine first-line, with ancestry + Na monitoring',
    description: 'Carbamazepine for trigeminal neuralgia. Start 100 mg PO BID; titrate by 100-200 mg every 3 days to effect. Target 600-1200 mg/day divided. HLA-B*1502 screening required in at-risk ancestry BEFORE starting.',
    fields: [
        { name: 'current', label: 'Current daily dose', type: 'number', valueIsPoints: true, points: 0, unit: 'mg/day', description: 'Acceptable range: 0–1600 mg/day' },
        { name: 'days', label: 'Days at current dose', type: 'number', valueIsPoints: true, points: 0, unit: 'days', description: 'Minimum 3 days at each step before increase' },
        { name: 'effective', label: 'Pain controlled at current dose', type: 'toggle', points: 1 },
        { name: 'asian-ancestry', label: 'Han Chinese, Thai, Vietnamese, Filipino, or Malay ancestry?', type: 'toggle', points: 1, description: 'FDA boxed warning — requires HLA-B*1502 genotype BEFORE starting' },
        { name: 'hla-screened', label: 'HLA-B*1502 NEGATIVE (or not at risk)', type: 'toggle', points: 1 },
        { name: 'na', label: 'Serum sodium', type: 'number', valueIsPoints: true, points: 0, unit: 'mEq/L', description: 'Acceptable range: 110–160 mEq/L; CBZ causes hyponatremia in ~10%' },
        { name: 'rash', label: 'New rash since starting CBZ', type: 'toggle', points: 1, description: 'Any rash = STOP and evaluate for SJS/TEN' },
    ],
    results: [],
    thresholdNote: 'Class A evidence (AAN/EFNS 2008 + 2019). NNT ~1.7 for first-month efficacy. AAN-recommended target 600-1200 mg/day; max 1600 mg/day.',
    citations: [
        'Cruccu G, et al. AAN-EFNS guidelines on trigeminal neuralgia management. Eur J Neurol. 2008;15(10):1013-1028.', // ✓
        'Bendtsen L, et al. European Academy of Neurology guideline on trigeminal neuralgia. Eur J Neurol. 2019;26(6):831-849.', // ✓
        'FDA Drug Safety Communication — HLA-B*1502 screening for Asian patients started on carbamazepine. December 2007.', // ✓
    ],
    computeResult: (values) => {
        const current = Number(values['current']);
        const days = Number(values['days']);
        const effective = values['effective'] || 0;
        const asian = values['asian-ancestry'] || 0;
        const hlaSafe = values['hla-screened'] || 0;
        const na = Number(values['na']);
        const rash = values['rash'] || 0;
        if (!Number.isFinite(current) || current < 0 || current > 1600) {
            return {
                value: 'Invalid',
                label: 'Enter current dose 0–1600 mg/day',
                description: '**INVALID INPUT.**\n\n• CBZ maximum is 1600 mg/day for TN. Above this is unusual; reassess diagnosis (MS-related TN? glossopharyngeal? secondary cause).',
                colorVar: '--color-muted',
            };
        }
        if (Number.isFinite(na) && (na < 110 || na > 160)) {
            return {
                value: 'Invalid',
                label: 'Sodium out of plausible range',
                description: '**INVALID INPUT.**\n\n• Sodium 110–160 mEq/L; check lab. Recompute after correct value.',
                colorVar: '--color-muted',
            };
        }
        if (rash) {
            return {
                value: 'STOP',
                label: 'Rash on CBZ — STOP',
                description: '**STOP CBZ IMMEDIATELY.**\n\n• ANY rash on CBZ requires evaluation for SJS / TEN / DRESS.\n• Examine mucous membranes (Nikolsky sign, oral involvement).\n• If mucosal involvement, fever, or skin pain → ED admission, dermatology consult.\n• Do NOT rechallenge with CBZ.\n• Switch to **oxcarbazepine** with caution (10% cross-reactivity for SJS) — alternatives: baclofen, gabapentin, lamotrigine.\n• If HLA-B*1502 was never checked + Asian ancestry → especially high SJS suspicion.',
                colorVar: '--color-danger',
            };
        }
        if (asian && !hlaSafe) {
            return {
                value: 'HOLD',
                label: 'Confirm HLA-B*1502 first',
                description: '**HLA-B*1502 SCREENING REQUIRED BEFORE INITIATION.**\n\n• Han Chinese, Thai, Vietnamese, Filipino, Malay ancestry: HLA-B*1502 carriers have ~10x risk of SJS/TEN on CBZ.\n• Send HLA-B*1502 genotype.\n• If POSITIVE → use baclofen, gabapentin, or lamotrigine instead (oxcarbazepine ALSO contraindicated — cross-reactive HLA-B*1502 risk).\n• If NEGATIVE → may proceed with CBZ. Re-check this calculator with "HLA-B*1502 negative" toggled.',
                colorVar: '--color-danger',
            };
        }
        if (Number.isFinite(na) && na < 130) {
            return {
                value: `Na ${na}`,
                label: 'CBZ-associated hyponatremia',
                description: `**HYPONATREMIA ${na} mEq/L.**\n\n• CBZ-associated SIADH in ~10% — usually mild but can progress.\n• Do NOT routinely switch to oxcarbazepine — it causes MORE hyponatremia (15-30%).\n• ACTIONS:\n  • Fluid restrict to 1.5 L/day.\n  • Recheck Na in 3-7 days.\n  • If Na < 125 OR symptomatic → STOP CBZ, switch to gabapentin (300 mg qHS, titrate to 1800-3600 mg/day TID) or baclofen (5 mg TID, titrate to max 80 mg/day).\n  • Lamotrigine is another non-Na-lowering option (slow titration 25 mg qHS over 6 weeks).\n  • Hypertonic 3% saline only if symptomatic Na < 120.`,
                colorVar: '--color-warning',
            };
        }
        if (effective) {
            return {
                value: `${current} mg/day`,
                label: 'Maintain at current effective dose',
                description: `**PAIN CONTROLLED AT ${current} mg/day.**\n\n• Maintain steady state.\n• Recheck Na every 3-6 months.\n• Recheck CBC every 6-12 months (rare aplastic anemia / agranulocytosis).\n• After 6-12 months pain-free, consider gradual taper: decrease by 100-200 mg every 2-4 weeks while monitoring for recurrence.\n• If pain recurs → resume effective dose immediately.`,
                colorVar: '--color-primary',
            };
        }
        if (days < 3) {
            return {
                value: `${current} mg/day (day ${days})`,
                label: 'Hold — need 3 days at current step',
                description: `**STEADY STATE NOT REACHED.**\n\n• Allow 3 days for full effect at current ${current} mg/day before advancing.\n• If breakthrough pain, can use IV/IM ketamine 0.1-0.3 mg/kg as bridge (limited evidence, off-label).`,
                colorVar: '--color-warning',
            };
        }
        if (current >= 1200) {
            return {
                value: `${current} mg/day`,
                label: 'At target — consider adjunct or referral',
                description: `**AT TARGET 1200 mg/day; ATTACK PERSISTS.**\n\n• Add adjunct: baclofen 5 mg TID (titrate to 80 mg/day) OR gabapentin 300 mg qHS (titrate to 1800-3600 mg/day TID).\n• If still refractory at 1600 mg/day cap → refer for MICROVASCULAR DECOMPRESSION (gold-standard surgical option in fit candidates) or PERCUTANEOUS PROCEDURES (glycerol rhizotomy, balloon compression, radiofrequency rhizotomy) or GAMMA-KNIFE RADIOSURGERY.\n• MRI brain (with thin-cut trigeminal sequences) if not already done — rule out vascular loop / MS plaque / mass.`,
                colorVar: '--color-warning',
            };
        }
        const next = current + 200 > 1200 ? 1200 : current + 200;
        return {
            value: `${current} → ${next} mg/day`,
            label: `Increase by ${next - current} mg/day`,
            description: `**ADVANCE TO ${next} mg/day** (divided BID-TID; e.g., ${Math.round(next / 2 / 50) * 50} mg BID or ${Math.round(next / 3 / 50) * 50} mg TID).\n\n**PRE-STEP CHECKS:**\n• Patient tolerating current dose (no diplopia, no ataxia, no rash, no GI intolerance).\n• Confirm no new sodium drop (recheck Na if not done in 1-2 weeks).\n\n**REASSESS at day 3-5 on new dose.**\n• If pain controlled → hold at ${next} mg/day.\n• If still pain → re-run this calc, may advance to ${next + 200} mg/day.`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// TN Rx Ladder navigator
//
// Stepwise: 1L CBZ → 2L oxcarbazepine → adjuncts (baclofen, gabapentin,
// lamotrigine) → referral (MVD, glycerol rhizotomy, balloon compression,
// gamma-knife). NOT a scored calculator — informational navigator with
// branching based on current rung.
// -------------------------------------------------------------------
export const TN_RX_LADDER_CALCULATOR = {
    id: 'tn-rx-ladder',
    title: 'TN Rx Ladder',
    subtitle: 'Trigeminal Neuralgia Treatment Step Navigator',
    description: 'AAN/EFNS-staged ladder for trigeminal neuralgia. Toggle the current state to see the next step.',
    fields: [
        { name: 'cbz-failed', label: 'Failed or could not tolerate CBZ (1L)', type: 'toggle', points: 1 },
        { name: 'ox-failed', label: 'Failed or could not tolerate oxcarbazepine (2L)', type: 'toggle', points: 1 },
        { name: 'baclofen-tried', label: 'Tried baclofen', type: 'toggle', points: 1 },
        { name: 'gabapentin-tried', label: 'Tried gabapentin', type: 'toggle', points: 1 },
        { name: 'lamotrigine-tried', label: 'Tried lamotrigine', type: 'toggle', points: 1 },
        { name: 'ms-related', label: 'Multiple sclerosis suspected/confirmed (MS-related TN)', type: 'toggle', points: 1 },
        { name: 'severe', label: 'Severe pain on max medical therapy', type: 'toggle', points: 1, description: 'Indicates need for procedural / surgical referral' },
        { name: 'surgical-candidate', label: 'Patient is a surgical candidate (life expectancy >5 yr, low operative risk)', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'CBZ has Class A evidence; oxcarbazepine Class B (equivalent efficacy, better tolerability but MORE hyponatremia). Adjuncts have Class C evidence. Surgical options reserved for medical failure.',
    citations: [
        'Cruccu G, et al. AAN-EFNS guidelines on trigeminal neuralgia management. Eur J Neurol. 2008;15(10):1013-1028.',
        'Bendtsen L, et al. European Academy of Neurology guideline on trigeminal neuralgia. Eur J Neurol. 2019;26(6):831-849.',
        'Wiffen PJ, et al. Carbamazepine for chronic neuropathic pain and fibromyalgia in adults. Cochrane Database Syst Rev. 2014;(4):CD005451.', // ✓
    ],
    computeResult: (values) => {
        const cbz = values['cbz-failed'] || 0;
        const ox = values['ox-failed'] || 0;
        const baclofen = values['baclofen-tried'] || 0;
        const gabapentin = values['gabapentin-tried'] || 0;
        const lamotrigine = values['lamotrigine-tried'] || 0;
        const ms = values['ms-related'] || 0;
        const severe = values['severe'] || 0;
        const surgical = values['surgical-candidate'] || 0;
        if (!cbz && !ox) {
            const msNote = ms ? '\n\n**MS-RELATED TN:** also consider lamotrigine, baclofen as first-line (CBZ less effective in MS-TN per some series). MRI brain for plaque localization.' : '';
            return {
                value: '1L: CBZ',
                label: 'Start carbamazepine (Class A)',
                description: `**STEP 1 — CARBAMAZEPINE.**\n\n• Start 100 mg PO BID.\n• Titrate by 100-200 mg every 3 days to effect.\n• Target 600-1200 mg/day divided.\n• HLA-B*1502 SCREENING before starting in Han Chinese/Thai/Vietnamese/Filipino/Malay ancestry (FDA 2007).\n• Monitor Na, CBC.\n\n**See CBZ Titration calculator for step-by-step dosing.**${msNote}`,
                colorVar: '--color-primary',
            };
        }
        if (cbz && !ox) {
            return {
                value: '2L: oxcarbazepine',
                label: 'Try oxcarbazepine',
                description: '**STEP 2 — OXCARBAZEPINE.**\n\n• Start 150 mg PO BID.\n• Titrate to 600-1800 mg/day divided BID.\n• Better tolerability than CBZ for many but causes MORE hyponatremia (15-30% vs 10%). Check Na before and weekly during titration.\n• ~10% SJS/TEN cross-reactivity with CBZ in HLA-B*1502 carriers — same screening rule.\n• Do NOT use oxcarbazepine specifically to AVOID CBZ-induced hyponatremia (see R9; will make it worse).',
                colorVar: '--color-primary',
            };
        }
        if (cbz && ox) {
            // Adjuncts
            const adjuncts = [];
            if (!baclofen)
                adjuncts.push('**Baclofen** 5 mg PO TID, titrate by 5 mg q3 days, max 80 mg/day.');
            if (!gabapentin)
                adjuncts.push('**Gabapentin** 300 mg PO qHS, titrate to 1800-3600 mg/day TID.');
            if (!lamotrigine)
                adjuncts.push('**Lamotrigine** 25 mg qHS × 2 wk → 50 mg → 100 mg → up to 400 mg/day. SLOW titration (SJS risk) — counsel patient on rash.');
            const allAdjunctsTried = baclofen && gabapentin && lamotrigine;
            if (severe && allAdjunctsTried && surgical) {
                return {
                    value: 'Refer for procedure',
                    label: 'Procedural / surgical referral',
                    description: '**MEDICAL FAILURE + SURGICAL CANDIDATE.**\n\n**OPTIONS (best-to-worst long-term durability):**\n\n1. **Microvascular decompression (MVD)** — gold standard. 70-80% pain-free at 10 yr. Requires craniotomy. Best in young patients with classical TN (vascular loop visible on MRI).\n\n2. **Percutaneous procedures (Hartel approach via foramen ovale):**\n   • Glycerol rhizotomy — 50-60% pain-free at 5 yr; can repeat.\n   • Balloon compression — similar profile.\n   • Radiofrequency rhizotomy — selective, can spare touch.\n\n3. **Gamma-knife radiosurgery** — non-invasive but 6-week to 6-month delay to effect. 50% pain-free at 3-5 yr. Best for elderly / high surgical risk.\n\n**MRI brain with thin-cut trigeminal sequences MANDATORY before referral.**',
                    colorVar: '--color-warning',
                };
            }
            if (severe && allAdjunctsTried && !surgical) {
                return {
                    value: 'Non-surgical refractory',
                    label: 'Pain center / interventional',
                    description: '**MEDICAL FAILURE — NON-SURGICAL CANDIDATE.**\n\n• Refer to pain medicine for:\n  • Peripheral branch blocks (supraorbital, infraorbital, mental — depending on division).\n  • Pulsed radiofrequency.\n  • Botulinum toxin (small RCTs show benefit; ~50% response).\n• Consider gamma-knife (less invasive than open surgery, acceptable for higher-risk patients).\n• Hospice or palliative care if pain is uncontrollable + comorbid factors limit options.',
                    colorVar: '--color-warning',
                };
            }
            if (adjuncts.length > 0) {
                return {
                    value: 'Adjunct',
                    label: 'Add adjunct (Class C)',
                    description: `**ADD ADJUNCT — pick one untried agent:**\n\n${adjuncts.map(a => '• ' + a).join('\n')}\n\nLet the chosen adjunct reach effective dose (2-4 weeks) before declaring failure.`,
                    colorVar: '--color-primary',
                };
            }
            return {
                value: 'All medical tried',
                label: 'Refer for procedural evaluation',
                description: '**ALL FIRST/SECOND-LINE + ADJUNCTS TRIED.**\n\n• MRI brain (thin-cut trigeminal sequences) if not already done.\n• Neurosurgery / pain medicine referral for procedural options.\n• Re-toggle "Severe pain on max medical therapy" + surgical candidacy above to see specific procedural ladder.',
                colorVar: '--color-warning',
            };
        }
        // ox failed, cbz not yet — unusual order
        return {
            value: '1L still indicated',
            label: 'Try CBZ first (Class A)',
            description: '**CBZ HAS HIGHER-LEVEL EVIDENCE THAN OXCARBAZEPINE.**\n\n• Class A vs Class B per AAN/EFNS 2008.\n• Try CBZ before declaring medical failure if not contraindicated.\n• HLA-B*1502 screening if Asian ancestry.',
            colorVar: '--color-primary',
        };
    },
};
// =====================================================================
// ICHD-3 EXTENSION PANELS (added 2026-05-22 — Phase 2 gap-fill)
//
// Per PLAN §2.1 #3: extend the existing MIGRAINE_CRITERIA_CALCULATOR
// family with parallel cluster (§3.1) and tension-type (§2) diagnostic
// rule-in calculators. These three calculators share structure so they
// can be invoked from the hub differential-triage module side-by-side.
// =====================================================================
// -------------------------------------------------------------------
// ICHD-3 Cluster Headache Criteria (§3.1)
// -------------------------------------------------------------------
export const CLUSTER_CRITERIA_CALCULATOR = {
    id: 'cluster-criteria',
    title: 'ICHD-3 Cluster Headache Criteria',
    subtitle: 'Rule-In Cluster Headache Diagnosis',
    description: 'International Classification of Headache Disorders (ICHD-3) §3.1 criteria for Cluster Headache. Toggle the features present in this patient. Episodic (§3.1.1) vs Chronic (§3.1.2) subtype is determined by attack-period pattern over 1 year.',
    fields: [
        { name: 'attacks', label: 'A — ≥5 attacks meeting criteria B-D', type: 'toggle', points: 1 },
        { name: 'severity', label: 'B — Severe or very severe unilateral orbital, supraorbital, and/or temporal pain', type: 'toggle', points: 1, description: 'Pain lasts 15-180 min untreated' },
        { name: 'duration', label: 'B — Duration 15-180 min (untreated or unsuccessfully treated)', type: 'toggle', points: 1 },
        // Criterion C - need ≥1 of 2
        { name: 'autonomic', label: 'C1 — Ipsilateral cranial autonomic feature', type: 'toggle', points: 1, description: 'Conjunctival injection, lacrimation, nasal congestion, rhinorrhea, eyelid edema, sweating, miosis, ptosis (need ≥1; eyelid edema OR miosis/ptosis count)' },
        { name: 'restlessness', label: 'C2 — Sense of restlessness or agitation during attack', type: 'toggle', points: 1, description: 'Patient paces, cannot lie still (contrasts with migraine preference for dark/quiet)' },
        // Criterion D - frequency
        { name: 'frequency', label: 'D — Frequency: 1 every other day to 8 per day', type: 'toggle', points: 1 },
        // Criterion E - not better accounted for
        { name: 'no-secondary', label: 'E — Not better accounted for by another ICHD-3 diagnosis', type: 'toggle', points: 1, description: 'Confirms primary headache; secondary causes (SAH, dissection, AACG, sinus mass) ruled out' },
        // Subtype
        { name: 'episodic', label: 'Episodic pattern (§3.1.1) — attacks occur in periods 7d-1yr separated by ≥3 months pain-free', type: 'toggle', points: 0 },
        { name: 'chronic', label: 'Chronic pattern (§3.1.2) — attacks occur ≥1 year with no remission OR remission <3 months', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'ICHD-3 cluster criteria are diagnostic by pattern. Confirm before initiating O₂ + sumatriptan SQ + verapamil pathway.',
    citations: [
        'Headache Classification Committee of IHS. International Classification of Headache Disorders, 3rd edition (ICHD-3) §3.1. Cephalalgia. 2018;38(1):1-211.',
        'Robbins MS, et al. Treatment of cluster headache: AHS evidence-based guidelines. Headache. 2016;56(7):1093-1106.',
    ],
    computeResult: (values) => {
        const attacks = values['attacks'] || 0;
        const severity = values['severity'] || 0;
        const duration = values['duration'] || 0;
        const autonomic = values['autonomic'] || 0;
        const restlessness = values['restlessness'] || 0;
        const frequency = values['frequency'] || 0;
        const noSecondary = values['no-secondary'] || 0;
        const episodic = values['episodic'] || 0;
        const chronic = values['chronic'] || 0;
        // Criterion C: need ≥1 of 2
        const meetsCriterionC = autonomic >= 1 || restlessness >= 1;
        const meetsAll = attacks && severity && duration && meetsCriterionC && frequency && noSecondary;
        // Subtype determination
        let subtype = '';
        if (episodic && !chronic)
            subtype = '\n\n**SUBTYPE: Episodic Cluster Headache (§3.1.1)** — attacks in periods 7d-1yr separated by ≥3 months pain-free.';
        else if (chronic && !episodic)
            subtype = '\n\n**SUBTYPE: Chronic Cluster Headache (§3.1.2)** — attacks ≥1 year with no remission OR remission <3 months. Higher refractoriness rate; often requires combination prophylaxis.';
        else if (episodic && chronic)
            subtype = '\n\n**SUBTYPE: Inconsistent pattern selection** — pick episodic OR chronic, not both. Re-toggle to clarify.';
        else if (meetsAll)
            subtype = '\n\n**SUBTYPE NOT SELECTED:** ask about cluster periods over the last 1-2 years to assign §3.1.1 vs §3.1.2 (impacts prophylaxis intensity).';
        if (meetsAll) {
            return {
                value: 'Criteria Met',
                label: 'Cluster Headache (ICHD-3 §3.1)',
                description: `**ICHD-3 CLUSTER HEADACHE CRITERIA SATISFIED.**

✅ A: ≥5 attacks
✅ B: Severe unilateral orbital/supraorbital/temporal pain, 15-180 min duration
✅ C: ${autonomic ? 'Cranial autonomic features present' : ''}${autonomic && restlessness ? ' + ' : ''}${restlessness ? 'Restlessness/agitation present' : ''}
✅ D: Attack frequency 1/other-day to 8/day
✅ E: No secondary cause identified${subtype}

**ACUTE PATHWAY:**
• High-flow O₂ 12-15 L/min via NRB × 15 min (first-line, 78% response).
• Sumatriptan 6 mg SQ (74% response at 15 min) OR Zolmitriptan 5 mg IN (62%).

**BRIDGE + PROPHYLAXIS:**
• Greater occipital nerve block (LA ± steroid) OR Prednisone 60 mg × 5 d taper.
• Verapamil 80 mg TID, titrate by 80 mg q2wk (ECG before EVERY step).

**CONFIRM:** Exclude SAH, dissection, AACG, posterior ICA aneurysm before locking in primary diagnosis.`,
                colorVar: '--color-danger',
            };
        }
        // Partial — list missing criteria
        const missing = [];
        if (!attacks)
            missing.push('A: ≥5 attacks');
        if (!severity)
            missing.push('B: Severe unilateral orbital/supraorbital/temporal pain');
        if (!duration)
            missing.push('B: Duration 15-180 min');
        if (!meetsCriterionC)
            missing.push('C: Cranial autonomic features OR restlessness/agitation');
        if (!frequency)
            missing.push('D: Frequency 1 every-other-day to 8/day');
        if (!noSecondary)
            missing.push('E: Secondary causes excluded');
        if (missing.length === 1) {
            return {
                value: 'Probable Cluster',
                label: 'Missing 1 criterion',
                description: `**PROBABLE CLUSTER HEADACHE (ICHD-3 §3.1.5).**

Missing criterion:
${missing.map(m => '• ' + m).join('\n')}

Treat empirically as cluster while completing workup. Re-evaluate at 24-48 h. If criteria fully met after observation, upgrade to §3.1 diagnosis.

**Run Cluster vs Migraine vs Tension Differentiator if phenotype unclear.**`,
                colorVar: '--color-warning',
            };
        }
        if (missing.length === 0) {
            return {
                value: '—',
                label: 'Begin toggling features',
                description: 'Toggle the features above to test ICHD-3 §3.1 cluster headache criteria.',
                colorVar: '--color-muted',
            };
        }
        return {
            value: 'Does Not Meet',
            label: 'Not Cluster Headache',
            description: `**ICHD-3 §3.1 CRITERIA NOT MET — ${missing.length} missing:**

${missing.map(m => '• ' + m).join('\n')}

**CONSIDER ALTERNATIVES:**
• Migraine (ICHD-3 §1) — run Migraine Criteria calculator.
• Tension-type headache (§2) — run Tension Criteria calculator.
• Hemicrania continua (§3.4) — indomethacin trial diagnostic.
• Paroxysmal hemicrania (§3.2) — shorter attacks (2-30 min), >5/day, indomethacin-responsive.
• SUNCT / SUNA (§3.3) — very brief (1-600 sec), >100/day.
• Secondary causes — re-screen with SNOOP10.`,
            colorVar: '--color-muted',
        };
    },
};
// -------------------------------------------------------------------
// ICHD-3 Tension-Type Headache Criteria (§2)
// -------------------------------------------------------------------
export const TENSION_CRITERIA_CALCULATOR = {
    id: 'tension-criteria',
    title: 'ICHD-3 Tension-Type Headache Criteria',
    subtitle: 'Rule-In Tension-Type Headache Diagnosis',
    description: 'ICHD-3 §2 criteria for Tension-Type Headache (TTH). Subtype determined by attack frequency: §2.1 infrequent episodic (<1 day/month), §2.2 frequent episodic (1-14 days/month), §2.3 chronic (≥15 days/month for >3 months).',
    fields: [
        { name: 'attacks', label: 'A — At least 10 lifetime attacks meeting criteria B-D', type: 'toggle', points: 1, description: 'Required for §2.1 / §2.2; chronic §2.3 only requires attacks on ≥15 days/month for >3 months' },
        { name: 'duration', label: 'B — Duration 30 min to 7 days', type: 'toggle', points: 1, description: 'Untreated duration; some chronic attacks may be continuous' },
        // Criterion C - need ≥2 of 4
        { name: 'bilateral', label: 'C1 — Bilateral location', type: 'toggle', points: 1, description: 'Criterion C (need ≥2)' },
        { name: 'pressing', label: 'C2 — Pressing or tightening (non-pulsating) quality', type: 'toggle', points: 1, description: 'Criterion C (need ≥2)' },
        { name: 'mild-mod', label: 'C3 — Mild to moderate intensity', type: 'toggle', points: 1, description: 'Criterion C (need ≥2). Severe pain argues AGAINST tension-type.' },
        { name: 'no-activity', label: 'C4 — NOT aggravated by routine physical activity', type: 'toggle', points: 1, description: 'Criterion C (need ≥2). Walking/stairs do not worsen.' },
        // Criterion D - both required
        { name: 'no-nv', label: 'D1 — No nausea or vomiting', type: 'toggle', points: 1, description: 'Mild anorexia OK; vomiting argues AGAINST tension-type' },
        { name: 'no-both-photophono', label: 'D2 — No more than ONE of photophobia OR phonophobia', type: 'toggle', points: 1, description: 'Both = migraine; neither or one = compatible with TTH' },
        { name: 'no-secondary', label: 'E — Not better accounted for by another ICHD-3 diagnosis', type: 'toggle', points: 1 },
        // Subtype
        { name: 'freq-low', label: 'Frequency <1 day/month (§2.1 Infrequent episodic)', type: 'toggle', points: 0 },
        { name: 'freq-mid', label: 'Frequency 1-14 days/month for >3 months (§2.2 Frequent episodic)', type: 'toggle', points: 0 },
        { name: 'freq-high', label: 'Frequency ≥15 days/month for >3 months (§2.3 Chronic)', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'TTH is a diagnosis of exclusion as much as inclusion — severe intensity, true unilaterality, throbbing quality, photo+phonophobia, or aggravation by activity argue for migraine over TTH. Always re-screen with SNOOP10 in any new-pattern or red-flagged presentation.',
    citations: [
        'Headache Classification Committee of IHS. International Classification of Headache Disorders, 3rd edition (ICHD-3) §2. Cephalalgia. 2018;38(1):1-211.',
        'Bendtsen L, Jensen R. Tension-type headache: the most common, but also the most neglected, headache disorder. Curr Opin Neurol. 2006;19(3):305-309.',
    ],
    computeResult: (values) => {
        const attacks = values['attacks'] || 0;
        const duration = values['duration'] || 0;
        const bilateral = values['bilateral'] || 0;
        const pressing = values['pressing'] || 0;
        const mildMod = values['mild-mod'] || 0;
        const noActivity = values['no-activity'] || 0;
        const noNv = values['no-nv'] || 0;
        const noBothPP = values['no-both-photophono'] || 0;
        const noSecondary = values['no-secondary'] || 0;
        const freqLow = values['freq-low'] || 0;
        const freqMid = values['freq-mid'] || 0;
        const freqHigh = values['freq-high'] || 0;
        // Criterion C: need ≥2 of 4
        const cScore = bilateral + pressing + mildMod + noActivity;
        const meetsCriterionC = cScore >= 2;
        // Criterion D: BOTH required
        const meetsCriterionD = noNv >= 1 && noBothPP >= 1;
        // For §2.3 chronic, criterion A is "headache on ≥15 days/month for >3 months" — not 10 lifetime attacks
        // We treat freqHigh as substituting for the attacks toggle
        const meetsA = attacks >= 1 || freqHigh >= 1;
        const meetsAll = meetsA && duration && meetsCriterionC && meetsCriterionD && noSecondary;
        // Subtype determination
        let subtype = '';
        let subtypeLabel = 'Tension-Type Headache';
        const freqCount = freqLow + freqMid + freqHigh;
        if (freqCount === 1) {
            if (freqLow) {
                subtype = '§2.1 Infrequent Episodic Tension-Type Headache';
                subtypeLabel = 'Infrequent Episodic TTH';
            }
            else if (freqMid) {
                subtype = '§2.2 Frequent Episodic Tension-Type Headache';
                subtypeLabel = 'Frequent Episodic TTH';
            }
            else if (freqHigh) {
                subtype = '§2.3 Chronic Tension-Type Headache';
                subtypeLabel = 'Chronic TTH';
            }
        }
        else if (freqCount > 1) {
            subtype = 'Inconsistent frequency selection — pick ONE frequency band';
        }
        else {
            subtype = 'No frequency band selected — choose §2.1, §2.2, or §2.3';
        }
        if (meetsAll && freqCount === 1) {
            return {
                value: 'Criteria Met',
                label: subtypeLabel,
                description: `**ICHD-3 ${subtype} CRITERIA SATISFIED.**

✅ A: Required attack count / frequency
✅ B: Duration 30 min - 7 days
✅ C: ${cScore}/4 features (need ≥2)
${bilateral ? '  • Bilateral\n' : ''}${pressing ? '  • Pressing/tightening (non-pulsating)\n' : ''}${mildMod ? '  • Mild-moderate intensity\n' : ''}${noActivity ? '  • Not aggravated by routine activity\n' : ''}✅ D: No N/V, ≤1 of photo/phonophobia
✅ E: Secondary causes excluded

**ACUTE TREATMENT:**
• Acetaminophen 1 g PO/IV q4-6h (max 4 g/d).
• NSAID — ibuprofen 400-600 mg PO OR naproxen 250-500 mg PO.
• Avoid opioids and butalbital-containing combinations (cause medication-overuse headache).

**FREQUENT/CHRONIC (§2.2/§2.3) PROPHYLAXIS:**
• Amitriptyline 10-25 mg qHS, titrate to 50-75 mg.
• Behavioral: CBT, biofeedback, stress reduction.
• Treat comorbid sleep, mood, neck-pain conditions.

**PITFALL:** Re-screen with SNOOP10 if pattern changes — many "tension" presentations are undertreated migraine or a secondary cause.`,
                colorVar: '--color-primary',
            };
        }
        // Partial — list missing criteria
        const missing = [];
        if (!meetsA)
            missing.push('A: ≥10 lifetime attacks (§2.1/§2.2) OR ≥15 days/month >3 months (§2.3)');
        if (!duration)
            missing.push('B: Duration 30 min - 7 days');
        if (!meetsCriterionC)
            missing.push(`C: ≥2 of 4 features (currently ${cScore}/4)`);
        if (!meetsCriterionD)
            missing.push('D: No N/V AND ≤1 of photo/phonophobia');
        if (!noSecondary)
            missing.push('E: Secondary causes excluded');
        if (freqCount === 0)
            missing.push('Frequency band (§2.1 / §2.2 / §2.3)');
        if (freqCount > 1)
            missing.push('Single frequency band (currently >1 toggled)');
        if (missing.length === 0) {
            return {
                value: '—',
                label: 'Begin toggling features',
                description: 'Toggle the features above to test ICHD-3 §2 tension-type headache criteria.',
                colorVar: '--color-muted',
            };
        }
        const missingCore = (!meetsA ? 1 : 0) + (!duration ? 1 : 0) + (!meetsCriterionC ? 1 : 0) + (!meetsCriterionD ? 1 : 0) + (!noSecondary ? 1 : 0);
        if (missingCore === 1) {
            return {
                value: 'Probable TTH',
                label: 'Probable Tension-Type Headache (§2.4)',
                description: `**ICHD-3 §2.4 PROBABLE TENSION-TYPE HEADACHE.**

Missing 1 of 5 core criteria:
${missing.map(m => '• ' + m).join('\n')}

Treat as TTH while completing workup. If criteria fully satisfied with continued history, upgrade to §2.1/§2.2/§2.3.

**Run Migraine Criteria + Cluster Criteria + Cluster vs Migraine vs Tension Differentiator if phenotype unclear.**`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'Does Not Meet',
            label: 'Not Tension-Type Headache',
            description: `**ICHD-3 §2 CRITERIA NOT MET — ${missingCore} core criterion(s) missing:**

${missing.map(m => '• ' + m).join('\n')}

**CONSIDER ALTERNATIVES:**
• Migraine (§1) — pulsating, severe, unilateral, photo+phonophobia, N/V → run Migraine Criteria.
• Cluster (§3.1) — severe unilateral orbital, autonomic features, restlessness → run Cluster Criteria.
• Medication-Overuse Headache (§8.2) — daily/near-daily headache + frequent abortive use ≥3 months.
• Secondary headache — re-screen with SNOOP10.`,
            colorVar: '--color-muted',
        };
    },
};
// 2) Running LA volume tracker — % of max already used across sites
export const FNB_VOLUME_TRACKER_CALCULATOR = {
    id: 'fnb-volume-tracker',
    title: 'LA Volume / Toxicity Tracker',
    subtitle: 'Running total vs maximum',
    description: 'Tracks total local-anesthetic milligrams given across multiple block sites and wound infiltration, and reports the fraction of the patient\u2019s maximum already used. Use when doing several blocks or combining a block with infiltration.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg' },
        {
            name: 'agent',
            label: 'Agent',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Lidocaine (plain) — 4.5 mg/kg, max 300 mg', points: 45 },
                { label: 'Lidocaine WITH epinephrine — 7 mg/kg, max 500 mg', points: 70 },
                { label: 'Bupivacaine (plain) — 2.5 mg/kg, max 175 mg', points: 25 },
                { label: 'Bupivacaine WITH epinephrine — 3 mg/kg, max 225 mg', points: 30 },
            ],
        },
        {
            name: 'conc',
            label: 'Anesthetic strength (%)',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '0.25% (2.5 mg/mL)', points: 25 },
                { label: '0.5% (5 mg/mL)', points: 50 },
                { label: '1% (10 mg/mL)', points: 100 },
                { label: '2% (20 mg/mL)', points: 200 },
            ],
        },
        { name: 'volume', label: 'Total Volume Given So Far', type: 'number', points: 0, valueIsPoints: true, unit: 'mL', description: 'Sum of all injections at this concentration' },
    ],
    results: [],
    thresholdNote: 'Ceiling, not a target. 1 mL = 1 cc. Count all local anesthetics; mixed agents share an additive limit. Volume ceilings rounded down. Stay well under 100% of max. Suspected LAST → stop, O2, treat seizures, 20% lipid emulsion 1.5 mL/kg.',
    citations: [
        'Roberts JR, et al. Roberts and Hedges\u2019 Clinical Procedures. 8th ed. Elsevier; 2023. Ch. 30.',
        'Neal JM, et al. ASRA Practice Advisory on LAST. Reg Anesth Pain Med. 2018;43(2):113-123.',
    ],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        const mgPerKg = (values['agent'] || 0) / 10;
        const mgPerMl = (values['conc'] || 0) / 10;
        const volume = values['volume'] || 0;
        if (![weight, mgPerKg, mgPerMl].every(Number.isFinite) || weight <= 0 || mgPerKg <= 0 || mgPerMl <= 0 || !Number.isFinite(volume) || volume <= 0) {
            return {
                value: '--',
                label: 'Enter values',
                description: 'Enter weight, agent, concentration, and total volume given to compute the running total.',
                colorVar: '--color-text-muted',
            };
        }
        const validStrengths = { 45: [50, 100, 200], 70: [50, 100, 200], 25: [25, 50], 30: [25, 50] };
        if (!validStrengths[values.agent]?.includes(values.conc))
            return { value: '--', label: 'Confirm agent and strength', description: 'Choose a listed strength matching the selected injectable anesthetic on the vial.', colorVar: '--color-warning' };
        const capMg = laCapMg(values['agent'] || 0);
        const capped = weight * mgPerKg > capMg;
        const maxMg = Math.min(weight * mgPerKg, capMg);
        const givenMg = volume * mgPerMl;
        const pct = Math.round((givenMg / maxMg) * 100);
        let label;
        let colorVar;
        if (pct < 50) {
            label = 'Well Within Limit';
            colorVar = '--color-primary';
        }
        else if (pct < 80) {
            label = 'Approaching Limit';
            colorVar = '--color-warning';
        }
        else if (givenMg < maxMg) {
            label = 'Near ceiling: reassess';
            colorVar = '--color-danger';
        }
        else {
            label = 'At / Over Limit: STOP';
            colorVar = '--color-danger';
        }
        return {
            value: `${pct}% of max`,
            label,
            description: `**GIVEN:** ${Math.round(givenMg)} mg (${volume} mL × ${mgPerMl} mg/mL)\n\n**MAXIMUM:** ${Math.round(maxMg)} mg (${capped ? 'adult cap' : `${weight} kg × ${mgPerKg} mg/kg`})\n\n**REMAINING CEILING:** ${floorVolume(Math.max(0, maxMg - givenMg) / mgPerMl)} mL (cc) = ${Math.max(0, maxMg - givenMg)} mg\n\n${givenMg >= maxMg ? '**WARNING:** At or over the maximum: stop injecting; watch for LAST.' : 'Continue to aspirate before every injection and use the smallest effective volume.'}`,
            colorVar,
        };
    },
};
// 4) Agent onset/duration quick reference
export const FNB_ONSET_DURATION_CALCULATOR = {
    id: 'fnb-onset-duration',
    title: 'LA Onset & Duration',
    subtitle: 'Pick agent → expected timing',
    description: 'Quick reference for the onset and duration of the local anesthetics used in facial blocks, so you know how long to wait before testing and how long anesthesia should last for the repair.',
    fields: [
        {
            name: 'agent',
            label: 'Agent / Formulation',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Lidocaine 1–2% (plain)', points: 1 },
                { label: 'Lidocaine 1–2% with epinephrine', points: 2 },
                { label: 'Bupivacaine 0.25–0.5% (plain)', points: 3 },
                { label: 'Bupivacaine 0.25–0.5% with epinephrine', points: 4 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Always test the territory with pinprick before starting; wait the longer end of the onset window for bupivacaine.',
    citations: [
        'Roberts JR, et al. Roberts and Hedges\u2019 Clinical Procedures. 8th ed. Elsevier; 2023. Ch. 30.',
        'Tintinalli JE, et al. Tintinalli\u2019s Emergency Medicine. 9th ed. McGraw-Hill; 2020. Local and Regional Anesthesia.',
    ],
    computeResult: (values) => {
        const a = values['agent'] || 0;
        if (a <= 0) {
            return { value: '--', label: 'Select an agent', description: 'Choose an agent/formulation to see onset and duration.', colorVar: '--color-text-muted' };
        }
        const map = {
            1: { onset: '2–5 min', duration: '1–2 h', note: 'Fast, short — good for quick repairs.' },
            2: { onset: '2–5 min', duration: '2–4 h', note: 'Epinephrine prolongs duration and reduces bleeding/absorption.' },
            3: { onset: '5–10 min', duration: '4–8 h', note: 'Slow onset — wait the full window before testing. Long duration good for prolonged repairs.' },
            4: { onset: '5–10 min', duration: '6–12 h', note: 'Longest duration; epinephrine adds margin against toxicity.' },
        };
        const r = map[a];
        return {
            value: r.onset,
            label: 'Onset → Duration',
            description: `**ONSET:** **${r.onset}**\n\n**DURATION:** **${r.duration}**\n\n**NOTE:** ${r.note}`,
            colorVar: '--color-primary',
        };
    },
};
// 4) Agent onset/duration quick reference (dental concentrations)
export const DNB_ONSET_DURATION_CALCULATOR = {
    id: 'dnb-onset-duration',
    title: 'LA Onset & Duration',
    subtitle: 'Pick agent → expected timing',
    description: 'Quick reference for the onset, pulpal (tooth) duration, and soft-tissue duration of the local anesthetics used in intraoral dental blocks, so you know how long to wait before testing and how long anesthesia should last.',
    fields: [
        {
            name: 'agent',
            label: 'Agent / Formulation',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: 'Lidocaine 2% with epi 1:100,000', points: 1 },
                { label: 'Articaine 4% with epi', points: 2 },
                { label: 'Bupivacaine 0.5% with epi', points: 3 },
                { label: 'Lidocaine 2% plain (no epi)', points: 4 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Always test the territory (lower-lip numbness for IANB) before starting; wait the longer end of the onset window for bupivacaine and for the IANB.',
    citations: [
        'Malamed SF. Handbook of Local Anesthesia. 7th ed. Elsevier; 2020. Pharmacology and duration tables.',
        'Tintinalli JE, et al. Tintinalli\u2019s Emergency Medicine. 9th ed. McGraw-Hill; 2020.',
    ],
    computeResult: (values) => {
        const a = values['agent'] || 0;
        if (a <= 0) {
            return { value: '--', label: 'Select an agent', description: 'Choose an agent/formulation to see onset and duration.', colorVar: '--color-text-muted' };
        }
        const map = {
            1: { onset: '2–5 min (block 5–10 min)', pulpal: '~60 min', soft: '3–4 h', note: 'Standard ED/dental workhorse. Epinephrine prolongs duration and reduces bleeding.' },
            2: { onset: '1–3 min', pulpal: '~60–75 min', soft: '3–5 h', note: 'Superior soft-tissue diffusion; favored by dentistry. Avoid repeated mandibular blocks (paresthesia signal in literature).' },
            3: { onset: '5–10 min (block up to 10–15 min)', pulpal: '~90–180 min', soft: '4–9 h', note: 'Long duration — good for prolonged pain control / overnight relief. Wait the full onset window.' },
            4: { onset: '2–5 min', pulpal: '~10–20 min', soft: '1–2 h', note: 'Short — plain lidocaine pulpal anesthesia is brief; epinephrine markedly extends it.' },
        };
        const r = map[a];
        return {
            value: r.onset,
            label: 'Onset → Pulpal / Soft-tissue',
            description: `**ONSET:** **${r.onset}**\n\n**PULPAL (tooth) DURATION:** **${r.pulpal}**\n\n**SOFT-TISSUE DURATION:** **${r.soft}** (warn the patient about the numb lip/tongue this long)\n\n**NOTE:** ${r.note}`,
            colorVar: '--color-primary',
        };
    },
};
