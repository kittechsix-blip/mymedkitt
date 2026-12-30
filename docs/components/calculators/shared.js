import { mountTbsa, burnSession } from '../burn-tools/tools.js';
import { dockBurnChrome } from './helpers.js';
// -------------------------------------------------------------------
// PESI Calculator Definition
// -------------------------------------------------------------------
export const PESI_CALCULATOR = {
    id: 'pesi',
    title: 'PESI Score',
    subtitle: 'Pulmonary Embolism Severity Index',
    description: 'The PESI is an 11-variable clinical prediction tool that stratifies patients with acute PE according to their 30-day mortality risk.',
    fields: [
        { name: 'age', label: 'Age', type: 'number', points: 0, valueIsPoints: true, unit: 'years', description: 'Points = age in years' },
        { name: 'male', label: 'Male sex', type: 'toggle', points: 10 },
        { name: 'cancer', label: 'History of cancer', type: 'toggle', points: 30 },
        { name: 'heart-failure', label: 'History of heart failure', type: 'toggle', points: 10 },
        { name: 'chronic-lung', label: 'History of chronic lung disease', type: 'toggle', points: 10 },
        { name: 'hr', label: 'Heart rate \u2265 110', type: 'toggle', points: 20 },
        { name: 'sbp', label: 'Systolic BP < 100 mmHg', type: 'toggle', points: 30 },
        { name: 'rr', label: 'Respiratory rate \u2265 30', type: 'toggle', points: 20 },
        { name: 'temp', label: 'Temperature < 36\u00B0C (96.8\u00B0F)', type: 'toggle', points: 20 },
        { name: 'ams', label: 'Altered mental status', type: 'toggle', points: 60, description: 'Disorientation, lethargy, stupor, or coma' },
        { name: 'spo2', label: 'O\u2082 saturation < 90%', type: 'toggle', points: 20 },
    ],
    results: [
        { min: -Infinity, max: 66, label: 'Class I', risk: 'Very Low Risk', mortality: '30-day mortality: 0\u20131.6%', colorVar: '--color-primary' },
        { min: 66, max: 86, label: 'Class II', risk: 'Low Risk', mortality: '30-day mortality: 1.7\u20133.5%', colorVar: '--color-primary' },
        { min: 86, max: 106, label: 'Class III', risk: 'Intermediate Risk', mortality: '30-day mortality: 3.2\u20137.1%', colorVar: '--color-warning' },
        { min: 106, max: 126, label: 'Class IV', risk: 'High Risk', mortality: '30-day mortality: 4.0\u201311.4%', colorVar: '--color-danger' },
        { min: 126, max: Infinity, label: 'Class V', risk: 'Very High Risk', mortality: '30-day mortality: 10.0\u201324.5%', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Clinical severity threshold: PESI > 86 (Class III+) = High severity',
    citations: [
        'Aujesky D, et al. Derivation and Validation of a Prognostic Model for Pulmonary Embolism. Am J Respir Crit Care Med. 2005;172(8):1041-1046.',
        'Konstantinides SV, et al. 2019 ESC Guidelines for Acute Pulmonary Embolism. Eur Heart J. 2020;41(4):543-603.',
    ],
};
// -------------------------------------------------------------------
// sPESI Calculator Definition
// -------------------------------------------------------------------
export const SPESI_CALCULATOR = {
    id: 'spesi',
    title: 'sPESI Score',
    subtitle: 'Simplified Pulmonary Embolism Severity Index',
    description: 'The sPESI is a 6-item scoring system that stratifies PE patients by 30-day mortality risk. Each present variable scores 1 point.',
    fields: [
        { name: 'age80', label: 'Age > 80 years', type: 'toggle', points: 1 },
        { name: 'cancer', label: 'History of cancer', type: 'toggle', points: 1 },
        { name: 'cardiopulm', label: 'History of chronic cardiopulmonary disease', type: 'toggle', points: 1, description: 'Heart failure or chronic lung disease' },
        { name: 'hr', label: 'Heart rate > 109/min', type: 'toggle', points: 1 },
        { name: 'sbp', label: 'Systolic BP < 100 mmHg', type: 'toggle', points: 1 },
        { name: 'spo2', label: 'O\u2082 saturation < 90%', type: 'toggle', points: 1 },
    ],
    results: [
        { min: -Infinity, max: 1, label: 'Score 0', risk: 'Low Risk', mortality: '30-day mortality: ~1.0%', colorVar: '--color-primary' },
        { min: 1, max: Infinity, label: 'Score \u2265 1', risk: 'Intermediate / High Risk', mortality: '30-day mortality: ~10.9%', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Clinical severity threshold: sPESI \u2265 1 = High severity',
    citations: [
        'Jim\u00E9nez D, et al. Simplification of the Pulmonary Embolism Severity Index for Prognostication in Patients With Acute Symptomatic PE. Arch Intern Med. 2010;170(15):1383-1389.',
        'Freund Y, et al. Acute Pulmonary Embolism: A Review. JAMA. 2022;328(13):1336-1345.',
    ],
};
// -------------------------------------------------------------------
// TIMI Risk Score Calculator Definition
// -------------------------------------------------------------------
export const TIMI_CALCULATOR = {
    id: 'timi',
    title: 'TIMI Risk Score',
    subtitle: 'Thrombolysis in Myocardial Infarction — NSTEMI/UA',
    description: 'The TIMI Risk Score for UA/NSTEMI is a 7-variable risk assessment tool that predicts 14-day mortality, new/recurrent MI, and severe recurrent ischemia requiring urgent revascularization. Each variable scores 1 point.',
    fields: [
        { name: 'age65', label: 'Age ≥ 65 years', type: 'toggle', points: 1 },
        { name: 'cad-risk', label: '≥ 3 CAD risk factors', type: 'toggle', points: 1, description: 'HTN, DM, dyslipidemia, smoking, family history of premature CAD' },
        { name: 'stenosis', label: 'Known CAD (stenosis ≥ 50%)', type: 'toggle', points: 1, description: 'Prior catheterization showing ≥50% stenosis' },
        { name: 'st-deviation', label: 'ST deviation ≥ 0.5mm', type: 'toggle', points: 1, description: 'ST depression or transient ST elevation on presenting ECG' },
        { name: 'anginal-events', label: '≥ 2 anginal events in 24h', type: 'toggle', points: 1, description: 'Severe anginal symptoms in prior 24 hours' },
        { name: 'aspirin-use', label: 'Aspirin use in prior 7 days', type: 'toggle', points: 1, description: 'Patient was taking aspirin before presentation' },
        { name: 'biomarkers', label: 'Elevated cardiac biomarkers', type: 'toggle', points: 1, description: 'Troponin I or T above institutional upper limit of normal' },
    ],
    results: [
        { min: -Infinity, max: 1, label: 'Score 0', risk: 'Very Low Risk', mortality: '14-day event rate: 4.7%', colorVar: '--color-primary' },
        { min: 1, max: 2, label: 'Score 1', risk: 'Low Risk', mortality: '14-day event rate: 4.7%', colorVar: '--color-primary' },
        { min: 2, max: 3, label: 'Score 2', risk: 'Low Risk', mortality: '14-day event rate: 8.3%', colorVar: '--color-primary' },
        { min: 3, max: 4, label: 'Score 3', risk: 'Intermediate Risk', mortality: '14-day event rate: 13.2%', colorVar: '--color-warning' },
        { min: 4, max: 5, label: 'Score 4', risk: 'High Risk', mortality: '14-day event rate: 19.9%', colorVar: '--color-danger' },
        { min: 5, max: 6, label: 'Score 5', risk: 'High Risk', mortality: '14-day event rate: 26.2%', colorVar: '--color-danger' },
        { min: 6, max: 7, label: 'Score 6-7', risk: 'Very High Risk', mortality: '14-day event rate: 40.9%', colorVar: '--color-danger' },
        { min: 7, max: Infinity, label: 'Score 6-7', risk: 'Very High Risk', mortality: '14-day event rate: 40.9%', colorVar: '--color-danger' },
    ],
    thresholdNote: 'TIMI 0-2: Low risk (conservative strategy reasonable). TIMI 3: Intermediate (delayed invasive 25-72h). TIMI ≥4: High risk (early invasive <24h recommended).',
    citations: [
        'Antman EM, et al. The TIMI Risk Score for Unstable Angina/Non-ST Elevation MI: A Method for Prognostication and Therapeutic Decision Making. JAMA. 2000;284(7):835-842.',
        'Amsterdam EA, et al. 2014 AHA/ACC Guideline for the Management of Patients with Non-ST-Elevation Acute Coronary Syndromes. J Am Coll Cardiol. 2014;64(24):e189-e228.',
    ],
};
// -------------------------------------------------------------------
// Free Water Deficit Calculator (Formula-Based)
// -------------------------------------------------------------------
export const FWD_CALCULATOR = {
    id: 'fwd',
    title: 'Free Water Deficit',
    subtitle: 'Hypernatremia Correction',
    description: 'Calculates the free water deficit for hypernatremia correction. Formula: TBW \u00D7 [(Na/140) - 1], where TBW = weight \u00D7 correction factor (0.6 for males, 0.5 for females/elderly).',
    fields: [
        {
            name: 'serum-na',
            label: 'Serum Sodium',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'mEq/L',
            description: 'Current serum sodium level',
        },
        {
            name: 'weight',
            label: 'Weight',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'kg',
            description: 'Patient weight in kilograms',
        },
        {
            name: 'sex',
            label: 'Sex / Body Composition',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Male (TBW factor = 0.6)', points: 60 },
                { label: 'Female / Elderly (TBW factor = 0.5)', points: 50 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Replace deficit over 48-72h for chronic hypernatremia. Max correction: 10-12 mEq/L per 24h. Enteral free water preferred; D5W if NPO.',
    citations: [
        'Adrogu\u00E9 HJ, Madias NE. Hypernatremia. NEJM. 2000;342(20):1493-1499.',
        'Lindner G et al. Hypernatremia in Critically Ill. J Crit Care. 2013;28(2):216.e11-20.',
    ],
    computeResult: (values) => {
        const na = values['serum-na'] || 0;
        const weight = values['weight'] || 0;
        const tbwFactor = (values['sex'] || 60) / 100; // 60\u21920.6, 50\u21920.5
        if (na <= 0 || weight <= 0) {
            return {
                value: '--',
                label: 'Enter values',
                description: 'Enter serum sodium and weight to calculate deficit.',
                colorVar: '--color-text-muted',
            };
        }
        if (na <= 140) {
            return {
                value: '0 L',
                label: 'No Deficit',
                description: 'Serum Na \u2264140 mEq/L \u2014 no free water deficit.',
                colorVar: '--color-primary',
            };
        }
        const tbw = weight * tbwFactor;
        const deficit = tbw * ((na / 140) - 1);
        const deficitRounded = Math.round(deficit * 10) / 10;
        let label;
        let colorVar;
        if (deficitRounded < 3) {
            label = 'Mild Deficit';
            colorVar = '--color-primary';
        }
        else if (deficitRounded < 6) {
            label = 'Moderate Deficit';
            colorVar = '--color-warning';
        }
        else {
            label = 'Severe Deficit';
            colorVar = '--color-danger';
        }
        return {
            value: `${deficitRounded} L`,
            label,
            description: `**TOTAL BODY WATER:** ${Math.round(tbw * 10) / 10} L (${weight} kg × ${tbwFactor})\n\n**FREE WATER DEFICIT:** **${deficitRounded} L**\n\n**REPLACEMENT:** Replace over 48–72h for chronic hypernatremia\n\n**NOTE:** Account for ongoing losses`,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Corrected Sodium Calculator (Formula-Based)
// -------------------------------------------------------------------
export const CORRECTED_NA_CALCULATOR = {
    id: 'corrected-na',
    title: 'Corrected Sodium',
    subtitle: 'Hyperglycemia Correction',
    description: 'Corrects measured sodium for hyperglycemia. Formula: Corrected Na = Measured Na + 1.6 × [(Glucose - 100) / 100]. Uses correction factor of 2.4 when glucose exceeds 400 mg/dL.',
    fields: [
        {
            name: 'measured-na',
            label: 'Measured Sodium',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'mEq/L',
            description: 'Lab-reported serum sodium',
        },
        {
            name: 'glucose',
            label: 'Serum Glucose',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'mg/dL',
            description: 'Serum glucose level',
        },
    ],
    results: [],
    thresholdNote: 'If corrected Na is normal (≥135), the hyponatremia is translocational — treat the hyperglycemia, not the sodium. If corrected Na remains low, true hypotonic hyponatremia coexists with hyperglycemia.',
    citations: [
        'Katz MA. Hyperglycemia-Induced Hyponatremia — Calculation of Expected Serum Sodium Depression. NEJM. 1973;289(16):843-844.',
        'Hillier TA et al. Hyponatremia: Evaluating the Correction Factor for Hyperglycemia. Am J Med. 1999;106(4):399-403.',
    ],
    computeResult: (values) => {
        const na = values['measured-na'] || 0;
        const glucose = values['glucose'] || 0;
        if (na <= 0 || glucose <= 0) {
            return {
                value: '--',
                label: 'Enter values',
                description: 'Enter measured sodium and serum glucose to calculate corrected sodium.',
                colorVar: '--color-text-muted',
            };
        }
        if (glucose <= 100) {
            return {
                value: `${na} mEq/L`,
                label: 'No Correction Needed',
                description: `Glucose ≤100 mg/dL — no hyperglycemic correction needed. Measured Na = corrected Na.`,
                colorVar: '--color-primary',
            };
        }
        // Use 1.6 factor for glucose ≤400, 2.4 factor for >400
        const factor = glucose > 400 ? 2.4 : 1.6;
        const correction = factor * ((glucose - 100) / 100);
        const correctedNa = Math.round((na + correction) * 10) / 10;
        let label;
        let colorVar;
        if (correctedNa >= 135) {
            label = 'Normal (Translocational)';
            colorVar = '--color-primary';
        }
        else if (correctedNa >= 130) {
            label = 'Mild Hyponatremia';
            colorVar = '--color-warning';
        }
        else if (correctedNa >= 120) {
            label = 'Moderate Hyponatremia';
            colorVar = '--color-warning';
        }
        else {
            label = 'Severe Hyponatremia';
            colorVar = '--color-danger';
        }
        const factorNote = glucose > 400
            ? '2.4 mEq/L per 100 mg/dL (glucose >400)'
            : '1.6 mEq/L per 100 mg/dL';
        return {
            value: `${correctedNa} mEq/L`,
            label,
            description: `**MEASURED NA:** ${na} mEq/L\n\n**CORRECTION:** +${Math.round(correction * 10) / 10} mEq/L (${factorNote})\n\n**CORRECTED NA:** **${correctedNa} mEq/L**\n\n**INTERPRETATION:** ${correctedNa >= 135 ? 'Hyponatremia is translocational — treat hyperglycemia, not sodium.' : 'True hypotonic hyponatremia coexists with hyperglycemia — proceed with hyponatremia workup.'}`,
            colorVar,
        };
    },
};
export const TBSA_ADULT_CALCULATOR = {
    id: 'tbsa-adult', title: 'TBSA Calculator', subtitle: 'Adult / Pediatric · Front + Back',
    description: 'Paint partial- and full-thickness burns on the anatomical map.',
    fields: [], results: [], thresholdNote: '', citations: [],
    customRender: (container) => { mountTbsa(container, burnSession); dockBurnChrome(container); },
};
export const OTTAWA_SAH_CALCULATOR = {
    id: 'ottawa-sah',
    title: 'Ottawa SAH Rule',
    subtitle: 'Ottawa Subarachnoid Hemorrhage Rule',
    description: 'Clinical decision rule for patients with acute nontraumatic headache reaching maximal intensity within 1 hour and a normal neurologic examination. If ALL criteria are absent, SAH can be excluded with 100% sensitivity.',
    fields: [
        { name: 'age', label: 'Age ≥40 years', type: 'toggle', points: 1 },
        { name: 'neck-pain', label: 'Neck pain or stiffness', type: 'toggle', points: 1 },
        { name: 'loc', label: 'Witnessed loss of consciousness', type: 'toggle', points: 1 },
        { name: 'exertion', label: 'Onset during exertion', type: 'toggle', points: 1 },
        { name: 'thunderclap', label: 'Thunderclap headache (peak within 1 minute)', type: 'toggle', points: 1 },
        { name: 'neck-flexion', label: 'Limited neck flexion on examination', type: 'toggle', points: 1 },
    ],
    results: [
        { min: 0, max: 0, label: 'Rule Negative — Low Risk', risk: 'No Ottawa SAH Rule criteria present', mortality: 'May not require imaging per ACEP 2019. Sensitivity 100%, specificity 27.5%.', colorVar: '--color-primary' },
        { min: 1, max: 6, label: 'Rule Positive — Workup Required', risk: '≥1 Ottawa SAH Rule criteria present', mortality: 'Obtain noncontrast head CT. If negative, consider LP based on timing and clinical suspicion.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Applies only to alert patients with acute nontraumatic headache reaching maximal intensity within 1 hour and normal neurologic examination. Does not apply to patients with focal neurologic deficits, papilledema, or history of aneurysm/SAH.',
    citations: ['Perry JJ, Stiell IG, Sivilotti ML, et al. Clinical decision rules to rule out subarachnoid hemorrhage for acute headache. JAMA. 2013;310(12):1248-1255.', 'Perry JJ, Sivilotti MLA, Émond M, et al. Prospective Implementation of the Ottawa Subarachnoid Hemorrhage Rule and 6-Hour Computed Tomography Rule. Stroke. 2020;51(2):424-430.'],
};
// -------------------------------------------------------------------
// Sgarbossa Criteria Calculator Definition
// -------------------------------------------------------------------
export const SGARBOSSA_CALCULATOR = {
    id: 'sgarbossa',
    title: 'Sgarbossa Criteria',
    subtitle: 'STEMI Diagnosis in LBBB / Paced Rhythm',
    description: 'The Sgarbossa criteria identify STEMI in the presence of LBBB or ventricular paced rhythm, where standard STEMI criteria cannot be applied. A score \u22653 has 98% specificity for STEMI. The modified Sgarbossa (Smith) rule replaces the 3rd criterion with an ST/S ratio for improved accuracy.',
    image: { src: 'images/stemi/sgarbossa-criteria.png', alt: 'Chalkboard drawing of three ECG beats showing Sgarbossa\'s criteria: concordant ST elevation, excessively discordant ST elevation of 5 mm or more, and concordant ST depression in V1 to V3', caption: 'Sgarbossa criteria in LBBB: concordant ST elevation of 1 mm or more (5 points), concordant ST depression of 1 mm or more in V1 to V3 (3 points), excessively discordant ST elevation of 5 mm or more (2 points). A score of 3 or more is highly specific for acute MI.' },
    fields: [
        {
            name: 'concordant-ste',
            label: 'Concordant STE \u22651 mm in leads with positive QRS',
            type: 'toggle',
            points: 5,
            description: 'ST elevation in the same direction as the QRS complex (both positive)',
        },
        {
            name: 'concordant-std',
            label: 'Concordant ST depression \u22651 mm in V1-V3',
            type: 'toggle',
            points: 3,
            description: 'ST depression in anterior leads where QRS is negative (concordant)',
        },
        {
            name: 'discordant-ste',
            label: 'Excessive discordant STE \u22655 mm',
            type: 'toggle',
            points: 2,
            description: 'ST elevation >5 mm opposite to QRS direction. Consider modified rule: ST/S ratio < -0.25 is more accurate.',
        },
    ],
    results: [
        { min: -Infinity, max: 3, label: 'Score 0-2', risk: 'Negative', mortality: 'Does not meet Sgarbossa criteria for STEMI. Consider clinical context and serial ECGs.', colorVar: '--color-primary' },
        { min: 3, max: 5, label: 'Score 3', risk: 'Positive \u2014 STEMI Likely', mortality: 'Score \u22653: 98% specificity for STEMI. Activate cath lab.', colorVar: '--color-danger' },
        { min: 5, max: 8, label: 'Score 5+', risk: 'Positive \u2014 STEMI', mortality: 'Concordant STE present. 98% specificity, high sensitivity. Activate cath lab immediately.', colorVar: '--color-danger' },
        { min: 8, max: Infinity, label: 'Score 8+', risk: 'Positive \u2014 STEMI', mortality: 'Multiple Sgarbossa criteria met. Activate cath lab immediately.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Score \u22653 = 98% specificity, 20% sensitivity for STEMI in LBBB. Score \u22655 = 100% specificity, 14% sensitivity. Modified Sgarbossa (ST/S ratio < -0.25) significantly improves accuracy of 3rd criterion. If Sgarbossa negative but high clinical suspicion, manage as STEMI per ESC 2017 guidelines.',
    citations: [
        'Sgarbossa EB, et al. Electrocardiographic Diagnosis of Evolving Acute MI in the Presence of Left Bundle-Branch Block. N Engl J Med. 1996;334(8):481-487.',
        'Smith SW, et al. Diagnosis of STEMI in the Presence of LBBB with the ST-Elevation to S-Wave Ratio in a Modified Sgarbossa Rule. Ann Emerg Med. 2012;60(6):766-776.',
        'Tabas JA, et al. ECG Criteria for Detecting Acute MI in Patients with LBBB: A Meta-Analysis. Ann Emerg Med. 2008;52(4):329-336.',
    ],
};
// -------------------------------------------------------------------
// Acid-Base Calculator Definitions
// -------------------------------------------------------------------
export const ANION_GAP_CALCULATOR = {
    id: 'anion-gap',
    title: 'Anion Gap + Corrected AG',
    subtitle: 'Metabolic Acidosis Classification',
    description: 'Calculates the serum anion gap and albumin-corrected anion gap. AG = Na − (Cl + HCO3). Corrected AG = AG + 2.5 × (4.2 − Albumin). Albumin correction prevents false-negative AG in hypoalbuminemia.',
    fields: [
        { name: 'sodium', label: 'Sodium (Na+)', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
        { name: 'chloride', label: 'Chloride (Cl−)', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
        { name: 'bicarb', label: 'Bicarbonate (HCO3−)', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
        { name: 'albumin', label: 'Albumin (optional)', type: 'number', points: 0, valueIsPoints: true, unit: 'g/dL', description: 'Leave at 0 to skip correction (assumes normal 4.2 g/dL)' },
    ],
    results: [],
    thresholdNote: 'Normal AG: 8-12 mEq/L. Modern analyzers may yield values as low as 6 ± 3. Always correct for albumin in critically ill patients.',
    citations: [
        'Emmett M, Narins RG. Clinical use of the anion gap. Medicine. 1977;56(1):38-54.',
        'Figge J et al. Anion gap and hypoalbuminemia. Crit Care Med. 1998;26(11):1807-1810.',
    ],
    computeResult: (values) => {
        const na = values['sodium'] || 0;
        const cl = values['chloride'] || 0;
        const hco3 = values['bicarb'] || 0;
        const albumin = values['albumin'] || 0;
        if (na <= 0 || cl <= 0 || hco3 <= 0) {
            return { value: '--', label: 'Enter values', description: 'Enter Na, Cl, and HCO3 to calculate anion gap.', colorVar: '--color-text-muted' };
        }
        const ag = na - (cl + hco3);
        const hasAlbumin = albumin > 0 && albumin < 10;
        const correctedAg = hasAlbumin ? Math.round((ag + 2.5 * (4.2 - albumin)) * 10) / 10 : ag;
        const displayAg = hasAlbumin ? correctedAg : ag;
        let label;
        let colorVar;
        if (displayAg <= 12) {
            label = 'Normal AG';
            colorVar = '--color-primary';
        }
        else if (displayAg <= 20) {
            label = 'Mild Elevation';
            colorVar = '--color-warning';
        }
        else {
            label = 'Significant Elevation';
            colorVar = '--color-danger';
        }
        const desc = hasAlbumin
            ? `AG = ${na} − (${cl} + ${hco3}) = ${ag} mEq/L\nCorrected AG = ${ag} + 2.5 × (4.2 − ${albumin}) = ${correctedAg} mEq/L\n\nAlbumin correction accounts for lost unmeasured anion buffer.`
            : `AG = ${na} − (${cl} + ${hco3}) = ${ag} mEq/L\n\nEnter albumin for corrected AG (important in critically ill patients).`;
        return { value: `${displayAg} mEq/L`, label, description: desc, colorVar };
    },
};
export const WINTERS_FORMULA_CALCULATOR = {
    id: 'winters-formula',
    title: "Winter's Formula",
    subtitle: 'Respiratory Compensation for Metabolic Acidosis',
    description: "Predicts the expected pCO2 for a given bicarbonate level in metabolic acidosis. Expected pCO2 = 1.5 × [HCO3] + 8 ± 2. Compares actual pCO2 to detect concurrent respiratory disturbances.",
    fields: [
        { name: 'hco3', label: 'Bicarbonate (HCO3−)', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
        { name: 'pco2', label: 'Actual pCO2 (optional)', type: 'number', points: 0, valueIsPoints: true, unit: 'mmHg' },
    ],
    results: [],
    thresholdNote: "Enter HCO3 to get expected pCO2. Add actual pCO2 to check for concurrent respiratory disturbance.",
    citations: [
        'Schwartz WB, Relman AS. A critique of the parameters used in the evaluation of acid-base disorders. NEJM. 1963;268:1382-1388.',
    ],
    computeResult: (values) => {
        const hco3 = values['hco3'] || 0;
        const pco2 = values['pco2'] || 0;
        // Only require HCO3 to show expected range
        if (hco3 <= 0) {
            return { value: '--', label: 'Enter HCO3', description: 'Enter bicarbonate to calculate expected pCO2.', colorVar: '--color-text-muted' };
        }
        const expectedPco2 = 1.5 * hco3 + 8;
        const low = Math.round((expectedPco2 - 2) * 10) / 10;
        const high = Math.round((expectedPco2 + 2) * 10) / 10;
        // If no actual pCO2 entered, just show the expected range
        if (pco2 <= 0) {
            return {
                value: `${low}–${high} mmHg`,
                label: 'Expected pCO2 Range',
                description: `**FORMULA:** 1.5 × ${hco3} + 8 ± 2\n\n**EXPECTED PCO2:** ${Math.round(expectedPco2 * 10) / 10} mmHg\n\n**EXPECTED RANGE:** ${low}–${high} mmHg\n\n*Enter actual pCO2 to check for concurrent respiratory disturbance.*`,
                colorVar: '--color-primary',
            };
        }
        // With actual pCO2, provide interpretation
        let label;
        let colorVar;
        let interpretation;
        if (pco2 >= low && pco2 <= high) {
            label = 'Appropriately Compensated';
            colorVar = '--color-primary';
            interpretation = 'Actual pCO2 is within the expected range. This is a pure metabolic acidosis with appropriate respiratory compensation.';
        }
        else if (pco2 > high) {
            label = 'Concurrent Respiratory Acidosis';
            colorVar = '--color-danger';
            interpretation = 'Actual pCO2 is HIGHER than expected. The patient is not hyperventilating enough — a concurrent respiratory acidosis is present. This is dangerous: both processes worsen the acidemia.';
        }
        else {
            label = 'Concurrent Respiratory Alkalosis';
            colorVar = '--color-warning';
            interpretation = 'Actual pCO2 is LOWER than expected. The patient is hyperventilating beyond metabolic compensation. Consider salicylate toxicity, PE, or early sepsis.';
        }
        return {
            value: `${low}–${high} mmHg`,
            label,
            description: `**EXPECTED PCO2:** 1.5 × ${hco3} + 8 = **${Math.round(expectedPco2 * 10) / 10} mmHg**\n\n**EXPECTED RANGE:** ${low}–${high} mmHg\n\n**ACTUAL PCO2:** ${pco2} mmHg\n\n**INTERPRETATION:** ${interpretation}\n\n[Osmolal gap limitations and sources](#/info/ab-differential)`,
            colorVar,
        };
    },
};
export const OSMOLAR_GAP_CALCULATOR = {
    id: 'osmolar-gap',
    title: 'Osmolar Gap',
    subtitle: 'Toxic Alcohol Screening',
    description: 'Calculates the difference between measured and calculated serum osmolality. Elevated gap suggests unmeasured osmoles (toxic alcohols, mannitol). Calculated Osm = 2×Na + Glucose/18 + BUN/2.8 + EtOH/3.7.',
    fields: [
        { name: 'measured-osm', label: 'Measured Osmolality', type: 'number', points: 0, valueIsPoints: true, unit: 'mOsm/kg' },
        { name: 'sodium', label: 'Sodium (Na+)', type: 'number', points: 0, valueIsPoints: true, unit: 'mEq/L' },
        { name: 'glucose', label: 'Glucose', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL' },
        { name: 'bun', label: 'BUN', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL' },
        { name: 'etoh', label: 'Ethanol Level (optional)', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL', description: 'Enter 0 if not measured — unmeasured EtOH will falsely elevate the gap' },
    ],
    results: [],
    thresholdNote: 'An elevated gap is nonspecific; a normal gap does not exclude poisoning. Include measured ethanol. A large gap warrants urgent assessment, not an automatic antidote order.',
    citations: [
        'Kraut JA, Kurtz I. Toxic alcohol ingestions. CJASN. 2008;3:208-225. https://doi.org/10.2215/CJN.03220807',
        'Elevated osmol gaps in patients with alcoholic ketoacidosis. Clinical Toxicology. 2024. https://doi.org/10.1080/15563650.2024.2397053',
    ],
    computeResult: (values) => {
        const measuredOsm = values['measured-osm'] || 0;
        const na = values['sodium'] || 0;
        const glucose = values['glucose'] || 0;
        const bun = values['bun'] || 0;
        const etoh = values['etoh'] || 0;
        if (measuredOsm <= 0 || na <= 0) {
            return { value: '--', label: 'Enter values', description: 'Enter measured osmolality and sodium at minimum.', colorVar: '--color-text-muted' };
        }
        let calcOsm = 2 * na + glucose / 18 + bun / 2.8;
        let formula = `2×${na} + ${glucose}/18 + ${bun}/2.8`;
        if (etoh > 0) {
            calcOsm += etoh / 3.7;
            formula += ` + ${etoh}/3.7`;
        }
        calcOsm = Math.round(calcOsm * 10) / 10;
        const gap = Math.round((measuredOsm - calcOsm) * 10) / 10;
        let label;
        let colorVar;
        let interpretation;
        if (gap <= 10) {
            label = 'Normal';
            colorVar = '--color-primary';
            interpretation = 'No significant osmolal gap by this cutoff. A normal gap does NOT exclude toxic alcohol poisoning, especially after delayed presentation. Interpret exposure, symptoms, acid-base status and specific levels together.';
        }
        else if (gap <= 50) {
            label = 'Elevated';
            colorVar = '--color-warning';
            interpretation = 'Elevated osmolal gap is nonspecific. Consider toxic alcohols, ethanol, alcoholic ketoacidosis and other osmoles. Interpret alongside exposure, acid-base status and specific levels; seek toxicology advice when poisoning is plausible.';
        }
        else {
            label = 'Highly Elevated';
            colorVar = '--color-danger';
            interpretation = 'Markedly elevated osmolal gap warrants urgent assessment but is NOT diagnostic of toxic alcohol poisoning; alcoholic ketoacidosis and other osmoles may also produce a large gap. Seek toxicology/nephrology guidance. Antidote treatment depends on suspected agent and clinical evidence, not this number alone.';
        }
        return {
            value: `${gap} mOsm/kg`,
            label,
            description: `**CALCULATED OSM:** ${formula} = **${calcOsm} mOsm/kg**\n\n**MEASURED OSM:** ${measuredOsm} mOsm/kg\n\n**OSMOLAR GAP:** ${measuredOsm} − ${calcOsm} = **${gap}**\n\n**INTERPRETATION:** ${interpretation}`,
            colorVar,
        };
    },
};
export const RASS_CALCULATOR = {
    id: 'rass',
    title: 'RASS',
    subtitle: 'Richmond Agitation-Sedation Scale',
    description: 'The RASS is a 10-point scale (-5 to +4) used to assess the level of agitation or sedation in clinical patients. It classifies delirium subtypes (hypoactive vs hyperactive) and guides pharmacological management decisions.',
    fields: [
        {
            name: 'rass-observation',
            label: 'Observed Behavior',
            type: 'select',
            points: 0,
            description: 'Assess the patient\'s current level of agitation or sedation',
            selectOptions: [
                { label: '+4 Combative — violent, immediate danger to staff', points: 9 },
                { label: '+3 Very agitated — pulls/removes tubes, aggressive', points: 8 },
                { label: '+2 Agitated — frequent non-purposeful movement', points: 7 },
                { label: '+1 Restless — anxious, apprehensive, not aggressive', points: 6 },
                { label: '0 Alert and calm', points: 5 },
                { label: '-1 Drowsy — not fully alert, sustained awakening to voice (>10s)', points: 4 },
                { label: '-2 Light sedation — briefly awakens to voice, eye contact <10s', points: 3 },
                { label: '-3 Moderate sedation — movement or eye opening to voice, no eye contact', points: 2 },
                { label: '-4 Deep sedation — no response to voice, movement to physical stimulation', points: 1 },
                { label: '-5 Unarousable — no response to voice or physical stimulation', points: 0 },
            ],
        },
    ],
    results: [
        { min: 7, max: Infinity, label: 'RASS +2 to +4', risk: 'Hyperactive Delirium', mortality: 'Agitated — pharmacological sedation likely needed. Screen for excited delirium syndrome if RASS +3 or +4.', colorVar: '--color-danger' },
        { min: 6, max: 7, label: 'RASS +1', risk: 'Mild Agitation', mortality: 'Restless — attempt nonpharmacological interventions first (verbal de-escalation, environmental modification).', colorVar: '--color-warning' },
        { min: 5, max: 6, label: 'RASS 0', risk: 'Alert & Calm', mortality: 'Target level. Patient may still have delirium (inattention) — screen with CAM if clinically suspected.', colorVar: '--color-primary' },
        { min: 2, max: 5, label: 'RASS -1 to -3', risk: 'Hypoactive Delirium', mortality: 'Most commonly missed subtype (32-67% undiagnosed). Higher mortality than hyperactive. Focus on identifying and treating underlying cause — antipsychotics are NOT beneficial.', colorVar: '--color-info' },
        { min: 0, max: 2, label: 'RASS -4 to -5', risk: 'Deep Sedation / Unarousable', mortality: 'Cannot assess for delirium at this level. Evaluate for structural, toxic, or metabolic cause of obtundation. Consider intubation for airway protection.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'RASS ≠ 0 warrants CAM screening for delirium. RASS -4 to -5: cannot assess — prioritize treating underlying cause.',
    citations: [
        'Sessler CN, et al. The Richmond Agitation-Sedation Scale: Validity and Reliability in Adult ICU Patients. Am J Respir Crit Care Med. 2002;166(10):1338-1344.',
        'Ely EW, et al. Monitoring Sedation Status Over Time in ICU Patients: Reliability and Validity of the RASS. JAMA. 2003;289(22):2983-2991.',
    ],
};
export const FOUR_AT_CALCULATOR = {
    id: '4at',
    title: '4AT',
    subtitle: 'Rapid Delirium Screening Tool',
    description: 'The 4AT is a rapid (<2 min), validated screening tool for delirium detection. It requires no prior training and can be used at the bedside in ED, hospital, or ICU settings. Scores ≥4 suggest delirium is likely. Unlike CAM, 4AT can be performed even if patient is drowsy or unarousable.',
    fields: [
        {
            name: '4at-alertness',
            label: '[A] Alertness',
            type: 'select',
            points: 0,
            description: 'Observe the patient. If asleep, attempt to wake with speech or gentle touch on shoulder. Ask patient to state their name and address.',
            selectOptions: [
                { label: 'Normal (fully alert, not agitated, throughout assessment)', points: 0 },
                { label: 'Mild sleepiness (<10 sec after waking, then normal)', points: 0 },
                { label: 'Clearly abnormal', points: 4 },
            ],
        },
        {
            name: '4at-amt4',
            label: '[M] AMT4 — Abbreviated Mental Test',
            type: 'select',
            points: 0,
            description: 'Ask: (1) Age, (2) Date of birth, (3) Place (name of hospital/building), (4) Current year. Give 1 point for each correct answer.',
            selectOptions: [
                { label: 'No mistakes (all 4 correct)', points: 0 },
                { label: '1 mistake', points: 1 },
                { label: '2 or more mistakes / untestable', points: 2 },
            ],
        },
        {
            name: '4at-attention',
            label: '[T] Attention — Months Backwards',
            type: 'select',
            points: 0,
            description: 'Ask patient to name the months of the year backwards, starting at December. Prompt once with "What is the month before December?" Record how many months are stated correctly before first mistake.',
            selectOptions: [
                { label: 'Achieves 7 months or more correctly', points: 0 },
                { label: 'Achieves <7 months / refuses to start', points: 1 },
                { label: 'Untestable (cannot start, too unwell)', points: 2 },
            ],
        },
        {
            name: '4at-acute',
            label: '[4] Acute Change or Fluctuating Course',
            type: 'select',
            points: 0,
            description: 'Evidence of significant change or fluctuation in: alertness, cognition, other mental function (e.g., paranoia, hallucinations). Based on history from patient/family/staff, and observation.',
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 4 },
            ],
        },
    ],
    results: [
        { min: 4, max: Infinity, label: '4AT ≥4', risk: 'Possible Delirium ± Cognitive Impairment', mortality: 'Delirium or severe cognitive impairment is LIKELY. Proceed with full delirium workup: identify precipitants (infection, medications, metabolic, pain, urinary retention, constipation). Delirium is a medical emergency — it indicates acute brain dysfunction.', colorVar: '--color-danger' },
        { min: 1, max: 4, label: '4AT 1-3', risk: 'Possible Cognitive Impairment', mortality: 'Possible cognitive impairment detected. May indicate dementia, mild delirium, or delirium superimposed on dementia. Further cognitive assessment recommended. Consider baseline cognitive status — is this new?', colorVar: '--color-warning' },
        { min: 0, max: 1, label: '4AT 0', risk: 'Unlikely Delirium', mortality: 'Delirium or severe cognitive impairment is UNLIKELY (but not ruled out). If clinical suspicion remains high, reassess later or use additional tools (CAM). Note: 4AT may miss subtle or hypoactive delirium.', colorVar: '--color-primary' },
    ],
    thresholdNote: '4AT ≥4 = likely delirium. Score 1-3 = possible cognitive impairment. Score 0 = delirium unlikely but not excluded if high suspicion.',
    citations: [
        'Bellelli G, et al. Validation of the 4AT, a new instrument for rapid delirium screening. Age Ageing. 2014;43(4):496-502.',
        'Shenkin SD, et al. Delirium detection in older acute medical inpatients: a multicentre prospective comparative diagnostic test accuracy study of the 4AT and the CAM. BMC Med. 2019;17:138.',
        'MacLullich AMJ, et al. The 4AT: a rapid assessment test for delirium. Age Ageing. 2014;43(4):496-502. https://www.the4at.com/',
    ],
};
// -------------------------------------------------------------------
// Anaphylaxis Criteria (WAO 2020)
// -------------------------------------------------------------------
export const ANAPHYLAXIS_CRITERIA_CALCULATOR = {
    id: 'anaphylaxis-criteria',
    title: 'Anaphylaxis Criteria',
    subtitle: 'WAO 2020 — Rapid Yes/No Assessment',
    description: 'Rapidly determine if presentation meets World Allergy Organization 2020 diagnostic criteria for anaphylaxis. Toggle findings that are present.',
    fields: [
        {
            name: 'skin',
            label: 'Skin / Mucosal',
            description: 'Urticaria, flushing, angioedema, pruritus',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'respiratory',
            label: 'Respiratory',
            description: 'Dyspnea, wheeze, stridor, hypoxemia',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'hypotension',
            label: 'Hypotension / End-Organ',
            description: 'Low BP, syncope, collapse, incontinence',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'gi',
            label: 'Severe GI Symptoms',
            description: 'Crampy abdominal pain, repetitive vomiting',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'allergen',
            label: 'Known / Likely Allergen Exposure',
            description: 'Recent exposure to a known or probable allergen',
            type: 'toggle',
            points: 1,
        },
    ],
    results: [],
    thresholdNote: 'WAO 2020: Criterion 1 = Skin + (Respiratory OR Hypotension OR Severe GI). Criterion 2 = Known allergen + any 2 organ systems.',
    citations: [
        'Golden DBK, et al. Anaphylaxis: A 2023 Practice Parameter Update. Ann Allergy Asthma Immunol. 2024;132(2):124-176.',
        'Farkas J. Anaphylaxis. Internet Book of Critical Care (IBCC). 2025.',
    ],
    computeResult: (values) => {
        const skin = values['skin'] || 0;
        const resp = values['respiratory'] || 0;
        const hypo = values['hypotension'] || 0;
        const gi = values['gi'] || 0;
        const allergen = values['allergen'] || 0;
        const organCount = skin + resp + hypo + gi;
        // No findings toggled
        if (organCount === 0) {
            return {
                value: '--',
                label: 'Toggle findings above',
                description: 'Select all clinical findings that are present to assess anaphylaxis criteria.',
                colorVar: '--color-text-muted',
            };
        }
        // Criterion 1: Skin + at least one of (respiratory, hypotension, severe GI)
        const criterion1 = skin === 1 && (resp === 1 || hypo === 1 || gi === 1);
        // Criterion 2: Known allergen + 2 or more organ systems
        const criterion2 = allergen === 1 && organCount >= 2;
        if (criterion1 || criterion2) {
            const metCriteria = [];
            if (criterion1)
                metCriteria.push('Criterion 1: Skin/mucosal + respiratory/hypotension/GI');
            if (criterion2)
                metCriteria.push('Criterion 2: Known allergen + ' + organCount + ' organ systems');
            return {
                value: 'ANAPHYLAXIS',
                label: 'Give Epinephrine NOW',
                description: metCriteria.join('\n') + '\n\nEpinephrine 0.5 mg IM anterolateral thigh immediately.\nPediatric: 0.01 mg/kg IM (max 0.5 mg).\nNo absolute contraindications.',
                colorVar: '--color-danger',
            };
        }
        // Does not meet criteria
        let reason = '';
        if (skin === 1 && organCount === 1) {
            reason = 'Skin involvement alone without respiratory, hypotension, or GI does not meet criteria.';
        }
        else if (allergen === 1 && organCount === 1) {
            reason = 'Known allergen + only 1 organ system. Need 2+ organ systems for Criterion 2.';
        }
        else if (organCount >= 2 && allergen === 0) {
            reason = '2+ organ systems but no skin involvement (Criterion 1 requires skin) and no known allergen (Criterion 2 requires allergen).';
        }
        else {
            reason = 'Current findings do not meet WAO 2020 anaphylaxis criteria.';
        }
        return {
            value: 'NOT MET',
            label: 'Criteria not met',
            description: reason + '\n\nMonitor closely \u2014 anaphylaxis can evolve rapidly. Low threshold to give epinephrine if clinical suspicion is high.',
            colorVar: '--color-decision-active',
        };
    },
};
// -------------------------------------------------------------------
// NaHCO₃ Dose Calculator (TCA Overdose)
// -------------------------------------------------------------------
export const BICARB_DOSE_CALCULATOR = {
    id: 'bicarb-dose',
    title: 'NaHCO₃ Dose Calculator',
    subtitle: 'Sodium Bicarbonate Dosing for Sodium Channel Blockade',
    description: 'Calculates bolus and infusion dosing of 8.4% sodium bicarbonate for sodium channel blocker toxicity — tricyclic antidepressants (TCAs), cocaine, flecainide, diphenhydramine, bupropion, and the other agents in AHA 2023 Table 3. The 2023 AHA adult bolus range is 50–150 mEq (1–3 mEq/kg in a child); the weight-based figure below sits inside that range.',
    fields: [
        {
            name: 'weight',
            label: 'Patient Weight',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'kg',
        },
    ],
    results: [],
    thresholdNote: '1 amp = 50 mEq/50 mL of 8.4% NaHCO₃ (1 mEq/mL, 1000 mOsm/L)',
    citations: [
        'Woolf AD, et al. Tricyclic antidepressant poisoning: an evidence-based consensus guideline. Clin Toxicol. 2007;45(3):203-233.',
        'Lavonas EJ, et al. 2023 American Heart Association Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning. Circulation. 2023;148(16):e149-e184. PMID 37721023',
        'Buckley NA, et al. The limited utility of electrocardiography variables used to predict arrhythmia in psychotropic drug overdose. Crit Care. 2003;7(5):R101-R107. PMID 12974977',
        'Farkas J. Sodium Channel Blocker Toxicity. IBCC. 2025.',
    ],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        if (weight === 0) {
            return {
                value: '—',
                label: 'Enter Patient Weight',
                description: 'Enter weight in kg to calculate bicarbonate dosing.',
                colorVar: '--color-text-secondary',
            };
        }
        const lowDose = Math.round(weight * 1);
        const highDose = Math.round(weight * 2);
        const lowAmps = Math.ceil(lowDose / 50);
        const highAmps = Math.ceil(highDose / 50);
        return {
            value: lowDose + '–' + highDose + ' mEq',
            label: 'Bolus + Infusion Dosing',
            description: '▸ BOLUS: ' + lowDose + '–' + highDose + ' mEq IV push (~' + lowAmps + '–' + highAmps + ' amps)\n' +
                '   Repeat q3-5 min until QRS narrows\n\n' +
                '▸ INFUSION: 150 mEq (3 amps) in 1L D5W\n' +
                '   Rate: 150-250 mL/hr\n\n' +
                '▸ ENDPOINTS (these are HARD STOPS, not targets to chase):\n' +
                '   • Serum pH 7.55 — stop, do not push past\n' +
                '   • Serum Na 155 mEq/L — stop, do not push past\n' +
                '   • Narrowing QRS and a stable rhythm — the real goal\n\n' +
                '▸ A NORMAL QRS IS NOT THE ENDPOINT. Some poisoned QRS complexes\n' +
                '   never fully narrow. QRS width alone poorly predicts arrhythmia:\n' +
                '   QRS ≥100 ms appeared in 82% of psychotropic-overdose patients who\n' +
                '   arrhythmied but also 76% of those who did not; QRS ≥160 ms was only\n' +
                '   13% sensitive (Buckley 2003). Treat the patient, not the number.\n\n' +
                '▸ MONITOR:\n' +
                '   • ABG/VBG q30-60 min\n' +
                '   • K+ (hypokalemia from alkalosis — replete simultaneously)\n' +
                '   • Ionized Ca²⁺ (drops with alkalosis)\n' +
                '   • Serial ECGs q15-30 min',
            colorVar: '--color-decision-active',
        };
    },
};
// -------------------------------------------------------------------
// Rumack-Matthew Nomogram Interpreter
// -------------------------------------------------------------------
export const RUMACK_MATTHEW_CALCULATOR = {
    id: 'rumack-matthew',
    title: 'Rumack-Matthew Nomogram',
    subtitle: 'Acetaminophen Toxicity Risk Stratification',
    description: 'Determines need for NAC treatment based on serum APAP level and time since acute single ingestion. Valid ONLY for acute ingestion (<24h) with reliable history.',
    fields: [
        {
            name: 'hours',
            label: 'Hours Since Ingestion',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'hours',
            description: 'Time since end of ingestion (must be ≥4 hours)',
        },
        {
            name: 'apap-level',
            label: 'Serum APAP Level',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'mcg/mL',
        },
    ],
    results: [],
    thresholdNote: 'The Rumack-Matthew nomogram is valid ONLY for acute single ingestions with reliable history. It does NOT apply to: chronic/repeated ingestion, extended-release formulations (may need serial levels), unknown timing, or unreliable history. For chronic ingestions, use the (ALT)(APAP) Product calculator instead.',
    citations: [
        'Rumack BH. Acetaminophen hepatotoxicity: the first 35 years. J Toxicol Clin Toxicol. 2002;40(1):3-20. PMID 11990202',
        'Dart RC, et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open. 2023;6(8):e2327739. PMID 37552484',
    ],
    computeResult: (values) => {
        const hours = values['hours'];
        const apapLevel = values['apap-level'];
        if (!hours || !apapLevel)
            return { value: '--', label: 'Enter values', description: 'Enter hours post-ingestion and APAP level', colorVar: '--color-text-muted' };
        if (hours < 4)
            return { value: 'Too Early', label: 'Cannot interpret', description: 'APAP level drawn before 4 hours post-ingestion cannot be reliably plotted on the nomogram. Redraw at ≥4 hours. If >2 hours post-ingestion and undetectable, significant ingestion is unlikely — but confirm with toxicology if concerned.', colorVar: '--color-warning' };
        if (hours > 24)
            return { value: 'Not Applicable', label: 'Beyond nomogram range', description: 'The Rumack-Matthew nomogram is only validated for 4-24 hours post-ingestion. At >24 hours, treat based on clinical status, transaminases, and INR. If any concern, start NAC empirically.', colorVar: '--color-warning' };
        // Treatment line: 150 mcg/mL at 4h, exponential decay
        // Half-life of the line is ~4 hours: ln(2)/4 ≈ 0.173
        const k = 0.173;
        const treatmentLine = 150 * Math.exp(-k * (hours - 4));
        const highRiskLine = 300 * Math.exp(-k * (hours - 4));
        const treatmentRounded = Math.round(treatmentLine);
        const highRiskRounded = Math.round(highRiskLine);
        if (apapLevel >= highRiskLine) {
            return {
                value: `${apapLevel} mcg/mL at ${hours}h`,
                label: 'ABOVE HIGH-RISK LINE (300)',
                description: `Level ${apapLevel} is above the high-risk line (${highRiskRounded} mcg/mL at ${hours}h). This is a MASSIVE overdose.\n\n• Start HIGH-DOSE NAC (Hendrickson protocol)\n• Strongly consider fomepizole (CYP2E1 inhibitor)\n• Activated charcoal even if >4 hours\n• Evaluate for hemodialysis (EXTRIP criteria)\n• Consult toxicology/poison control immediately`,
                colorVar: '--color-danger',
            };
        }
        if (apapLevel >= treatmentLine) {
            return {
                value: `${apapLevel} mcg/mL at ${hours}h`,
                label: 'ABOVE TREATMENT LINE — Start NAC',
                description: `Level ${apapLevel} is above the treatment line (${treatmentRounded} mcg/mL at ${hours}h).\n\n• Start IV NAC immediately (21-hour 3-bag protocol)\n• GI decontamination with activated charcoal if within 4 hours\n• Recheck APAP level, AST/ALT, INR q6h\n• NAC is nearly 100% effective within 8 hours of ingestion`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: `${apapLevel} mcg/mL at ${hours}h`,
            label: 'Below Treatment Line — Low Risk',
            description: `Level ${apapLevel} is below the treatment line (${treatmentRounded} mcg/mL at ${hours}h).\n\n• Low risk of hepatotoxicity if this is an acute single ingestion with reliable history\n• Observe 4-6 hours with repeat labs before discharge\n• Special cases requiring serial levels: extended-release formulations, opioid/anticholinergic coingestants (redraw in 4-6h if >10 mcg/mL)\n• If any doubt, start NAC — it is extremely safe`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// NAC IV Dosing Calculator
// -------------------------------------------------------------------
export const NAC_DOSING_CALCULATOR = {
    id: 'nac-dosing',
    title: 'NAC IV Dosing Calculator',
    subtitle: 'N-Acetylcysteine 21-Hour Protocol',
    description: 'Calculates weight-based IV NAC doses for the standard 3-bag protocol. Doses are capped at 100 kg body weight per consensus guidelines.',
    fields: [
        {
            name: 'weight',
            label: 'Patient Weight',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'kg',
        },
    ],
    results: [],
    thresholdNote: 'Standard 21-hour IV protocol. For massive overdose (above 300 line), increase Bag 3 infusion rate per Hendrickson protocol: 2× for >300, 3× for >450, 4× for >600 line. During hemodialysis, double the rate (max 25 mg/kg/hr). Cap weight at 100 kg for morbid obesity.',
    citations: [
        'Dart RC, et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open. 2023;6(8):e2327739. PMID 37552484',
        'Heard KJ. Acetylcysteine for acetaminophen poisoning. N Engl J Med. 2008;359(3):285-292. PMID 18635433',
    ],
    computeResult: (values) => {
        const rawWeight = values['weight'];
        if (!rawWeight || rawWeight <= 0)
            return { value: '--', label: 'Enter weight', description: 'Enter patient weight in kg', colorVar: '--color-text-muted' };
        const weight = Math.min(rawWeight, 100); // Cap at 100 kg
        const capped = rawWeight > 100;
        const bag1Mg = Math.round(weight * 150);
        const bag2Mg = Math.round(weight * 50);
        const bag3Mg = Math.round(weight * 100);
        const totalMg = bag1Mg + bag2Mg + bag3Mg;
        const bag2Rate = Math.round(bag2Mg / 4);
        const bag3Rate = Math.round(bag3Mg / 16);
        let desc = `**Bag 1 (Loading):** ${bag1Mg} mg in 200 mL D5W over 60 min\n`;
        desc += `**Bag 2:** ${bag2Mg} mg in 500 mL D5W over 4 hours (${bag2Rate} mg/hr)\n`;
        desc += `**Bag 3:** ${bag3Mg} mg in 1000 mL D5W over 16 hours (${bag3Rate} mg/hr)\n\n`;
        desc += `**Total: ${totalMg} mg (${Math.round(totalMg / 1000 * 10) / 10} g) over 21 hours**`;
        if (capped)
            desc += `\n\n⚠️ Dose capped at 100 kg (actual weight: ${rawWeight} kg)`;
        desc += `\n\n**Stopping criteria:** APAP <10 mcg/mL + INR <2 + AST/ALT improving (>25-50% from peak) + clinically well. If not met, repeat Bag 3 indefinitely.`;
        return {
            value: `${totalMg} mg total`,
            label: `Standard 3-Bag Protocol (${weight} kg)`,
            description: desc,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// King's College Criteria
// -------------------------------------------------------------------
export const KINGS_COLLEGE_CALCULATOR = {
    id: 'kings-college',
    title: "King's College Criteria",
    subtitle: 'Acetaminophen-Induced Acute Liver Failure',
    description: "Determines need for liver transplant referral in acetaminophen-induced acute hepatic failure. Meeting criteria warrants immediate transfer to a transplant center.",
    fields: [
        {
            name: 'ph',
            label: 'Arterial pH (after adequate fluid resuscitation)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '≥ 7.30', points: 0 },
                { label: '< 7.30', points: 1 },
            ],
        },
        {
            name: 'inr',
            label: 'INR (Prothrombin Time)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '< 6.5', points: 0 },
                { label: '≥ 6.5 (PT > 100 sec)', points: 1 },
            ],
        },
        {
            name: 'creatinine',
            label: 'Serum Creatinine',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '< 3.4 mg/dL', points: 0 },
                { label: '≥ 3.4 mg/dL', points: 1 },
            ],
        },
        {
            name: 'encephalopathy',
            label: 'Hepatic Encephalopathy Grade',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None or Grade I-II', points: 0 },
                { label: 'Grade III-IV', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: "King's College Criteria for APAP-induced ALF: pH <7.30 alone (after resuscitation) OR all three: INR ≥6.5 + Creatinine ≥3.4 + Grade III-IV encephalopathy. Additional poor prognostic markers include lactate >3.5 mmol/L after resuscitation and phosphate >3.75 mg/dL at 48-96h.",
    citations: [
        "O'Grady JG, et al. Early indicators of prognosis in fulminant hepatic failure. Gastroenterology. 1989;97(2):439-445. PMID 2490426",
        'Bernal W, et al. Lessons from look-back in acute liver failure? A single centre experience of 3300 patients. J Hepatol. 2013;59(1):74-80.',
    ],
    computeResult: (values) => {
        const ph = values['ph'] || 0;
        const inr = values['inr'] || 0;
        const creatinine = values['creatinine'] || 0;
        const encephalopathy = values['encephalopathy'] || 0;
        // pH <7.30 alone = criteria met
        if (ph === 1) {
            return {
                value: 'CRITERIA MET',
                label: 'Transplant Referral — pH Criterion',
                description: "**King's College Criteria MET** (pH <7.30 after adequate resuscitation alone is sufficient).\n\n• **Transfer to liver transplant center immediately**\n• Continue IV NAC indefinitely\n• Aggressive supportive care: coagulopathy management, cerebral edema prevention, glucose monitoring\n• Contact transplant surgery EARLY — do not wait for further deterioration\n• Patients with acute hepatic failure CAN be transplant candidates even after recent suicidal ingestion",
                colorVar: '--color-danger',
            };
        }
        // All three: INR ≥6.5 + Cr ≥3.4 + Grade III-IV encephalopathy
        if (inr === 1 && creatinine === 1 && encephalopathy === 1) {
            return {
                value: 'CRITERIA MET',
                label: 'Transplant Referral — INR/Cr/Encephalopathy',
                description: "**King's College Criteria MET** (INR ≥6.5 + Creatinine ≥3.4 + Grade III-IV encephalopathy).\n\n• **Transfer to liver transplant center immediately**\n• Continue IV NAC indefinitely\n• Manage cerebral edema: elevate HOB 30°, hypertonic saline, mannitol\n• FFP only if active bleeding (preserves INR as prognostic marker)\n• D10W infusion for hypoglycemia\n• Low threshold for broad-spectrum antibiotics",
                colorVar: '--color-danger',
            };
        }
        // Partial criteria — concerning but not met
        const concerning = inr === 1 || creatinine === 1 || encephalopathy === 1;
        if (concerning) {
            return {
                value: 'NOT MET (Partial)',
                label: 'Criteria Not Met — Monitor Closely',
                description: "King's College Criteria not fully met, but one or more concerning features present.\n\n• Continue IV NAC and aggressive supportive care\n• Serial labs q6h (INR is the most important prognostic marker)\n• **Consider early discussion with transplant center** — don't wait for full criteria to be met\n• Additional poor prognostic markers: lactate >3.5 mmol/L (after resuscitation), phosphate >3.75 mg/dL (48-96h)",
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'NOT MET',
            label: 'Criteria Not Met',
            description: "King's College Criteria not met. Continue supportive care and NAC per protocol.\n\n• Reassess if clinical deterioration\n• Serial labs q6h — INR trending is the best prognostic marker\n• Most patients who don't develop severe hepatotoxicity (AST/ALT <1000) will recover completely",
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// qSOFA Score
// -------------------------------------------------------------------
export const QSOFA_CALCULATOR = {
    id: 'qsofa',
    title: 'qSOFA Score',
    subtitle: 'Quick Sequential Organ Failure Assessment',
    description: 'The qSOFA identifies patients with suspected infection at high risk for in-hospital mortality. Score ≥2 associated with poor outcomes. Note: SSC 2021 recommends AGAINST qSOFA as sole screening tool due to low sensitivity.',
    fields: [
        { name: 'ams', label: 'Altered mental status (GCS <15)', type: 'toggle', points: 1 },
        { name: 'sbp', label: 'Systolic BP ≤ 100 mmHg', type: 'toggle', points: 1 },
        { name: 'rr', label: 'Respiratory rate ≥ 22/min', type: 'toggle', points: 1 },
    ],
    results: [
        { min: -Infinity, max: 2, label: 'Score 0-1', risk: 'Low Risk', mortality: 'Low risk of in-hospital mortality. Does NOT exclude sepsis — qSOFA has low sensitivity.', colorVar: '--color-primary' },
        { min: 2, max: Infinity, label: 'Score ≥ 2', risk: 'High Risk', mortality: '3-14x increased risk of in-hospital mortality. Evaluate for organ dysfunction (full SOFA) and initiate sepsis workup.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'qSOFA ≥ 2 associated with poor outcomes. Low sensitivity for sepsis screening — do NOT use as sole screening tool (SSC 2021).',
    citations: [
        'Seymour CW, et al. Assessment of Clinical Criteria for Sepsis: For the Third International Consensus Definitions (Sepsis-3). JAMA. 2016;315(8):762-774.',
        'Evans L, et al. Surviving Sepsis Campaign Guidelines 2021. Crit Care Med. 2021;49(11):e1063.',
    ],
};
// -------------------------------------------------------------------
// LRINEC Score (Necrotizing Fasciitis)
// -------------------------------------------------------------------
export const LRINEC_CALCULATOR = {
    id: 'lrinec',
    title: 'LRINEC Score',
    subtitle: 'Laboratory Risk Indicator for Necrotizing Fasciitis',
    description: 'Risk stratification tool for necrotizing soft tissue infection (NSTI). CRITICAL LIMITATION: Poor sensitivity — a low score does NOT rule out NSTI. Canadian guidelines recommend AGAINST using LRINEC for decision-making. Clinical suspicion always trumps the score. Use as ADJUNCT only.',
    fields: [
        {
            name: 'crp',
            label: 'C-Reactive Protein (CRP)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<150 mg/L', points: 0 },
                { label: '≥150 mg/L', points: 4 },
            ],
        },
        {
            name: 'wbc',
            label: 'White Blood Cell Count',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<15 × 10³/μL', points: 0 },
                { label: '15–25 × 10³/μL', points: 1 },
                { label: '>25 × 10³/μL', points: 2 },
            ],
        },
        {
            name: 'hgb',
            label: 'Hemoglobin',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '>13.5 g/dL', points: 0 },
                { label: '11–13.5 g/dL', points: 1 },
                { label: '<11 g/dL', points: 2 },
            ],
        },
        {
            name: 'sodium',
            label: 'Sodium',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '≥135 mEq/L', points: 0 },
                { label: '<135 mEq/L', points: 2 },
            ],
        },
        {
            name: 'creatinine',
            label: 'Creatinine',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '≤1.6 mg/dL', points: 0 },
                { label: '>1.6 mg/dL', points: 2 },
            ],
        },
        {
            name: 'glucose',
            label: 'Glucose',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '≤180 mg/dL', points: 0 },
                { label: '>180 mg/dL', points: 1 },
            ],
        },
    ],
    results: [
        {
            min: -Infinity,
            max: 6,
            label: 'Score 0-5',
            risk: 'Low Risk',
            mortality: 'Low probability of NSTI by scoring. **CRITICAL:** Does NOT rule out NSTI — poor sensitivity. If clinical suspicion is high, proceed with surgical consultation regardless of score.',
            colorVar: '--color-primary',
        },
        {
            min: 6,
            max: 8,
            label: 'Score 6-7',
            risk: 'Moderate Risk',
            mortality: 'Intermediate probability of NSTI (50-75% PPV in original study). Surgical consultation recommended. Consider CT imaging if not already obtained.',
            colorVar: '--color-warning',
        },
        {
            min: 8,
            max: Infinity,
            label: 'Score ≥8',
            risk: 'High Risk',
            mortality: 'High probability of NSTI (>75% PPV in original study). STAT surgical consultation. Do NOT delay surgery for additional workup. LRINEC ≥7 correlates with increased mortality.',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: 'LRINEC ≥6 increases suspicion but scores <6 do NOT rule out NSTI. Canadian guidelines recommend against using LRINEC for decision-making. Clinical findings (hemorrhagic bullae, crepitus, pain out of proportion, rapid progression) should drive surgical consultation, not this score.',
    citations: [
        'Wong CH, et al. The LRINEC (Laboratory Risk Indicator for Necrotizing Fasciitis) score: a tool for distinguishing necrotizing fasciitis from other soft tissue infections. Crit Care Med. 2004;32(7):1535-41.',
        'Farkas J. Skin and soft tissue infections (including necrotizing fasciitis). EMCrit IBCC. Updated Oct 2025.',
        'Fernando SM, et al. Necrotizing Soft Tissue Infection: Diagnostic Accuracy of Physical Examination, Imaging, and the LRINEC Score. Ann Surg. 2019;269(1):58-65.',
    ],
};
// -------------------------------------------------------------------
// MAP Calculator
// -------------------------------------------------------------------
export const MAP_CALCULATOR = {
    id: 'map-calculator',
    title: 'Mean Arterial Pressure (MAP)',
    subtitle: 'Perfusion Pressure Target',
    description: 'Calculates MAP from systolic and diastolic blood pressure. MAP = (SBP + 2×DBP) / 3. Target MAP ≥65 mmHg in septic shock (SSC 2021). Individualize within 60-70 mmHg range based on patient factors.',
    fields: [
        { name: 'sbp', label: 'Systolic BP', type: 'number', points: 0, valueIsPoints: true, unit: 'mmHg' },
        { name: 'dbp', label: 'Diastolic BP', type: 'number', points: 0, valueIsPoints: true, unit: 'mmHg' },
    ],
    results: [],
    thresholdNote: 'Target MAP ≥65 mmHg for septic shock. Consider 60-65 in elderly (65-Trial) or 80-85 for chronic HTN (SEPSISPAM). DBP <40 suggests vasoplegia.',
    citations: [
        'Evans L, et al. Surviving Sepsis Campaign Guidelines 2021. Crit Care Med. 2021;49(11):e1063.',
        'Lamontagne F, et al. Effect of Reduced Exposure to Vasopressors on 90-Day Mortality (65-Trial). JAMA. 2020;323(10):938-949.',
        'Asfar P, et al. High versus Low BP Target in Septic Shock (SEPSISPAM). NEJM. 2014;370(17):1583-1593.',
    ],
    computeResult: (values) => {
        const sbp = values['sbp'] || 0;
        const dbp = values['dbp'] || 0;
        if (sbp <= 0 || dbp <= 0) {
            return { value: '--', label: 'Enter values', description: 'Enter systolic and diastolic blood pressure to calculate MAP.', colorVar: '--color-text-muted' };
        }
        if (dbp >= sbp) {
            return { value: '--', label: 'Invalid', description: 'Diastolic BP must be less than systolic BP.', colorVar: '--color-text-muted' };
        }
        const map = Math.round(((sbp + 2 * dbp) / 3) * 10) / 10;
        const pp = sbp - dbp;
        let label;
        let colorVar;
        let desc;
        if (map < 60) {
            label = 'Critical Hypotension';
            colorVar = '--color-danger';
            desc = `MAP = (${sbp} + 2×${dbp}) / 3 = ${map} mmHg\nPulse pressure: ${pp} mmHg\n\n⚠️ MAP <60 mmHg — severe hypoperfusion risk. Initiate or escalate vasopressors immediately.`;
        }
        else if (map < 65) {
            label = 'Below Target';
            colorVar = '--color-warning';
            desc = `MAP = (${sbp} + 2×${dbp}) / 3 = ${map} mmHg\nPulse pressure: ${pp} mmHg\n\nBelow standard sepsis target (≥65). May be acceptable in select patients (65-Trial).`;
        }
        else if (map <= 70) {
            label = 'At Target';
            colorVar = '--color-primary';
            desc = `MAP = (${sbp} + 2×${dbp}) / 3 = ${map} mmHg\nPulse pressure: ${pp} mmHg\n\nWithin target range for septic shock resuscitation (65-70 mmHg).`;
        }
        else {
            label = 'Above Target';
            colorVar = '--color-primary';
            desc = `MAP = (${sbp} + 2×${dbp}) / 3 = ${map} mmHg\nPulse pressure: ${pp} mmHg\n\nAbove standard target. Consider vasopressor reduction if on pressors. Higher targets (80-85) may benefit chronic HTN patients.`;
        }
        if (dbp < 40) {
            desc += '\n\n⚠️ DBP <40 mmHg strongly suggests vasoplegia — initiate vasopressor if not already started.';
        }
        if (pp < 40) {
            desc += `\n\n⚠️ Narrow pulse pressure (${pp} mmHg) may suggest low stroke volume — consider POCUS and inotrope assessment.`;
        }
        return { value: `${map} mmHg`, label, description: desc, colorVar };
    },
};
// -------------------------------------------------------------------
// CIWA-Ar (Clinical Institute Withdrawal Assessment for Alcohol, Revised)
// -------------------------------------------------------------------
export const CIWA_AR_CALCULATOR = {
    id: 'ciwa-ar',
    title: 'CIWA-Ar',
    subtitle: 'Clinical Institute Withdrawal Assessment for Alcohol — Revised',
    description: 'The CIWA-Ar is a 10-item validated scale used to quantify the severity of alcohol withdrawal and guide symptom-triggered therapy. Score ranges from 0 to 67. Widely used for medication titration in alcohol withdrawal management.',
    fields: [
        {
            name: 'nausea',
            label: 'Nausea/Vomiting',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No nausea or vomiting (0)', points: 0 },
                { label: 'Mild nausea, no vomiting (1)', points: 1 },
                { label: 'Intermittent nausea (2-3)', points: 3 },
                { label: 'Constant nausea, frequent dry heaves/vomiting (4-7)', points: 7 },
            ],
        },
        {
            name: 'tremor',
            label: 'Tremor (arms extended, fingers spread)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No tremor (0)', points: 0 },
                { label: 'Not visible, can be felt fingertip to fingertip (1)', points: 1 },
                { label: 'Moderate, with arms extended (2-3)', points: 3 },
                { label: 'Severe, even with arms not extended (4-7)', points: 7 },
            ],
        },
        {
            name: 'sweating',
            label: 'Paroxysmal Sweats',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No sweat visible (0)', points: 0 },
                { label: 'Barely perceptible sweating, palms moist (1)', points: 1 },
                { label: 'Beads of sweat on forehead (2-3)', points: 3 },
                { label: 'Drenching sweats (4-7)', points: 7 },
            ],
        },
        {
            name: 'anxiety',
            label: 'Anxiety',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No anxiety, at ease (0)', points: 0 },
                { label: 'Mildly anxious (1)', points: 1 },
                { label: 'Moderately anxious, or guarded (2-3)', points: 3 },
                { label: 'Equivalent to acute panic states, severe (4-7)', points: 7 },
            ],
        },
        {
            name: 'agitation',
            label: 'Agitation',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal activity (0)', points: 0 },
                { label: 'Somewhat more than normal activity (1)', points: 1 },
                { label: 'Moderately fidgety and restless (2-3)', points: 3 },
                { label: 'Paces back and forth, or constantly thrashes about (4-7)', points: 7 },
            ],
        },
        {
            name: 'tactile',
            label: 'Tactile Disturbances',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None (0)', points: 0 },
                { label: 'Mild itching, pins and needles, burning, numbness (1)', points: 1 },
                { label: 'Moderate itching, burning, numbness (2-3)', points: 3 },
                { label: 'Hallucinations or severe burning/numbness (4-5)', points: 5 },
                { label: 'Continuous hallucinations (6-7)', points: 7 },
            ],
        },
        {
            name: 'auditory',
            label: 'Auditory Disturbances',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not present (0)', points: 0 },
                { label: 'Very mild harshness or ability to frighten (1)', points: 1 },
                { label: 'Mild harshness or frightening (2-3)', points: 3 },
                { label: 'Moderate hallucinations (4-5)', points: 5 },
                { label: 'Continuous hallucinations (6-7)', points: 7 },
            ],
        },
        {
            name: 'visual',
            label: 'Visual Disturbances',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not present (0)', points: 0 },
                { label: 'Mild sensitivity to light (1)', points: 1 },
                { label: 'Moderate sensitivity (2-3)', points: 3 },
                { label: 'Moderate hallucinations (4-5)', points: 5 },
                { label: 'Continuous hallucinations (6-7)', points: 7 },
            ],
        },
        {
            name: 'headache',
            label: 'Headache, Fullness in Head',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not present (0)', points: 0 },
                { label: 'Very mild (1)', points: 1 },
                { label: 'Mild-moderate headache (2-3)', points: 3 },
                { label: 'Moderately severe (4-5)', points: 5 },
                { label: 'Extremely severe (6-7)', points: 7 },
            ],
        },
        {
            name: 'orientation',
            label: 'Orientation and Clouding of Sensorium',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Oriented, can do serial additions (0)', points: 0 },
                { label: 'Cannot do serial additions, uncertain about date (1)', points: 1 },
                { label: 'Date uncertain by more than 2 days (2)', points: 2 },
                { label: 'Disoriented in date by >2 days (3)', points: 3 },
                { label: 'Disoriented in place and/or person (4)', points: 4 },
            ],
        },
    ],
    results: [
        { min: -Infinity, max: 8, label: 'Score 0-7', risk: 'Minimal Withdrawal', mortality: 'No medication indicated in most cases. Continue monitoring q4-6h.', colorVar: '--color-primary' },
        { min: 8, max: 16, label: 'Score 8-15', risk: 'Mild Withdrawal', mortality: 'Consider medical management. Symptom-triggered dosing when score ≥8. Monitor q2-4h.', colorVar: '--color-primary' },
        { min: 16, max: 21, label: 'Score 16-20', risk: 'Moderate Withdrawal', mortality: 'Medical management recommended. Symptom-triggered dosing. Monitor q1-2h. Consider ICU for comorbidities.', colorVar: '--color-warning' },
        { min: 21, max: Infinity, label: 'Score ≥21', risk: 'Severe Withdrawal', mortality: 'Aggressive treatment required. High risk for seizures and DT. ICU monitoring recommended. Frequent reassessment (q10-15 min during active treatment).', colorVar: '--color-danger' },
    ],
    thresholdNote: 'CIWA-Ar ≥8: Medicate (symptom-triggered therapy). CIWA-Ar <8: Withhold medication, continue monitoring. For intubated patients, use RASS instead — CIWA-Ar requires patient cooperation. Max possible score: 67.',
    citations: [
        'Sullivan JT, Sykora K, Schneiderman J, et al. Assessment of alcohol withdrawal: the revised clinical institute withdrawal assessment for alcohol scale (CIWA-Ar). Br J Addict. 1989;84(11):1353-1357.',
        'Saitz R, et al. Individualized treatment for alcohol withdrawal: A randomized double-blind controlled trial. JAMA. 1994;272(7):519-523.',
    ],
};
// -------------------------------------------------------------------
// Anticoagulant Reversal Calculators
// -------------------------------------------------------------------
export const PCC_DOSING_CALCULATOR = {
    id: 'pcc-dosing',
    title: 'PCC Dosing Calculator',
    subtitle: 'INR-based 4-Factor PCC dosing for warfarin and Xa inhibitor reversal',
    description: 'Calculates weight-based PCC (Kcentra) dose by INR tier for warfarin reversal, or fixed/weight-based dosing for factor Xa inhibitor reversal. Source: AHA/ASA 2022, ESO/EANS 2025, IBCC 2025.',
    fields: [
        {
            name: 'weight',
            label: 'Weight',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'kg',
        },
        {
            name: 'indication',
            label: 'Indication',
            type: 'select',
            points: 0,
            valueIsPoints: true,
            selectOptions: [
                { label: 'Warfarin reversal', points: 1 },
                { label: 'Xa inhibitor reversal (CNS bleeding)', points: 2 },
                { label: 'Xa inhibitor reversal (non-CNS)', points: 3 },
            ],
        },
        {
            name: 'inr',
            label: 'INR (for warfarin)',
            type: 'select',
            points: 0,
            valueIsPoints: true,
            selectOptions: [
                { label: 'INR 1.3-2', points: 15 },
                { label: 'INR 2-4', points: 25 },
                { label: 'INR 4-6', points: 35 },
                { label: 'INR >6', points: 50 },
                { label: 'Unknown / Not applicable', points: 0 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Always co-administer Vitamin K 10 mg IV for warfarin reversal. PCC effect lasts only 6-8 hours.',
    citations: [
        'Greenberg SM, et al. 2022 AHA/ASA Guideline for Spontaneous ICH. Stroke. 2022;53(7):e282-e361.',
        'ESO/EANS 2025 Guideline on Stroke due to Spontaneous ICH. Eur Stroke J. 2025;10(4):1007-1086.',
        'Cuker A, et al. Reversal of DOACs: Anticoagulation Forum Guidance. Am J Hematol. 2019;94(6):697-709.',
        'Farkas J. Anticoagulant Reversal. IBCC. Updated April 25, 2025.',
        'N Engl J Med 2026. Antidotes for Anticoagulation Reversal. doi:10.1056/NEJMra2506021',
        'PROPER-3 trial: fixed-dose (1,000 IU) 4-factor PCC vs variable-dose dosing for vitamin K antagonist-related bleeding (intracranial hemorrhage excluded).',
    ],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        const indication = values['indication'] || 0;
        const inrTier = values['inr'] || 0;
        if (weight <= 0) {
            return { value: '--', label: 'Enter weight', description: 'Enter patient weight in kg to calculate PCC dose.', colorVar: '--color-text-muted' };
        }
        if (indication === 0) {
            return { value: '--', label: 'Select indication', description: 'Select warfarin or Xa inhibitor reversal.', colorVar: '--color-text-muted' };
        }
        let dose = 0;
        let maxDose = 5000;
        let label = '';
        let description = '';
        let valueText = '';
        if (indication === 1) {
            // Warfarin reversal — INR-based
            if (inrTier === 0) {
                return { value: '--', label: 'Select INR', description: 'Select INR tier for warfarin reversal dosing.', colorVar: '--color-text-muted' };
            }
            const unitsPerKg = inrTier; // 15, 25, 35, or 50
            dose = Math.round(weight * unitsPerKg);
            const maxByTier = { 15: 1500, 25: 2500, 35: 3500, 50: 5000 };
            maxDose = maxByTier[unitsPerKg] || 5000;
            if (dose > maxDose)
                dose = maxDose;
            const tierLabel = { 15: 'INR 1.3-2', 25: 'INR 2-4', 35: 'INR 4-6', 50: 'INR >6' };
            label = `Warfarin Reversal (${tierLabel[unitsPerKg]})`;
            description = `Institutional weight-based protocol (INR-tiered): ${unitsPerKg} units/kg × ${weight} kg = ${Math.round(weight * unitsPerKg)} units${dose < Math.round(weight * unitsPerKg) ? ` (capped at ${maxDose})` : ''}\n\nFixed-dose option: 1000 IU (PROPER-3) or per institutional protocol\nPROPER-3 excluded intracranial bleeding; for ICH use the INR-tiered dose above.\n\nCo-administer: Vitamin K 10 mg IV over 30 min\nOnset: 10-15 min | Duration: 6-8h\nMonitor INR at 30 min, 6h, 24h`;
        }
        else if (indication === 2) {
            // Xa inhibitor — CNS bleeding
            dose = Math.round(weight * 50);
            if (dose > 5000)
                dose = 5000;
            label = 'Xa Inhibitor Reversal (CNS)';
            description = `50 units/kg × ${weight} kg = ${Math.round(weight * 50)} units${dose < Math.round(weight * 50) ? ' (capped at 5,000)' : ''}\n\nPCC will NOT change anti-Xa level\nMonitor: INR after PCC, then q6h\nThese DOACs are NOT dialyzable`;
        }
        else {
            // Xa inhibitor — non-CNS: 25-50 units/kg range, no cap (NEJM 2026 reference; dose verified by Andy)
            const low = Math.round(weight * 25);
            const high = Math.round(weight * 50);
            dose = 0;
            label = 'Xa Inhibitor Reversal (Non-CNS)';
            description = `4F-PCC (off-label for DOACs): 25-50 units/kg IV bolus; use the higher end for life-threatening or intracranial bleeding (50 units/kg), maximum and repeat dosing per institutional protocol.\n\n25 units/kg × ${weight} kg = ${low.toLocaleString()} units (low end)\n50 units/kg × ${weight} kg = ${high.toLocaleString()} units (high end)\n\nPCC will NOT change anti-Xa level\nMay repeat if hemostasis not achieved`;
            valueText = `${low.toLocaleString()}-${high.toLocaleString()} units`;
        }
        return {
            value: valueText || (dose > 0 ? `${dose.toLocaleString()} units` : 'Per local protocol'),
            label,
            description,
            colorVar: '--color-danger',
        };
    },
};
export const PROTAMINE_DOSING_CALCULATOR = {
    id: 'protamine-dosing',
    title: 'Protamine Dosing Calculator',
    subtitle: 'Time-based protamine dosing for UFH and LMWH reversal',
    description: 'Calculates protamine dose based on heparin type, dose given, and time elapsed since last administration. Source: IBCC 2025, NCC 2016, Wallisch 2023.',
    fields: [
        {
            name: 'heparin-type',
            label: 'Heparin Type',
            type: 'select',
            points: 0,
            valueIsPoints: true,
            selectOptions: [
                { label: 'UFH — Bolus', points: 1 },
                { label: 'UFH — Infusion', points: 2 },
                { label: 'Enoxaparin (LMWH)', points: 3 },
            ],
        },
        {
            name: 'heparin-dose',
            label: 'Heparin dose given',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'units (UFH) or mg (enoxaparin)',
        },
        {
            name: 'time-since',
            label: 'Time since last dose',
            type: 'select',
            points: 0,
            valueIsPoints: true,
            hideOptionPoints: true,
            selectOptions: [
                { label: '< 30 minutes', points: 100 },
                { label: '30-60 minutes', points: 63 },
                { label: '1-2 hours', points: 44 },
                { label: '2-6 hours', points: 31 },
                { label: '6-8 hours', points: 51 },
                { label: '8-12 hours', points: 50 },
                { label: '> 12 hours', points: 0 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Max single dose: 50 mg. Give slowly over 15 minutes. Excess protamine causes paradoxical anticoagulation.',
    citations: [
        'Frontera JA, et al. Guideline for Reversal of Antithrombotics in ICH. Neurocrit Care. 2016;24(1):6-46.',
        'Wallisch WJ, et al. Coagulopathy and Emergent Reversal. Anesthesiol Clin. 2023;41(1):249-261.',
        'Farkas J. Anticoagulant Reversal. IBCC. Updated April 25, 2025.',
    ],
    computeResult: (values) => {
        const hType = values['heparin-type'] || 0;
        const hDose = values['heparin-dose'] || 0;
        const timeSince = values['time-since'] || 0;
        if (hType === 0) {
            return { value: '--', label: 'Select heparin type', description: 'Choose UFH bolus, UFH infusion, or enoxaparin.', colorVar: '--color-text-muted' };
        }
        if (hDose <= 0) {
            return { value: '--', label: 'Enter dose', description: 'Enter the heparin dose given (units for UFH, mg for enoxaparin).', colorVar: '--color-text-muted' };
        }
        if (timeSince === 0 && hType !== 2) {
            return { value: '0 mg', label: 'Protamine unlikely to help', description: '>12 hours since last dose. Drug has likely been cleared. Protamine is unlikely to provide benefit.', colorVar: '--color-text-muted' };
        }
        let dose = 0;
        let label = '';
        let description = '';
        if (hType === 1) {
            // UFH bolus — ratio depends on time
            const ratioMap = {
                100: { ratio: 1.0, desc: '<30 min: 1 mg per 100 units' },
                63: { ratio: 0.625, desc: '30-60 min: 0.5-0.75 mg per 100 units' },
                44: { ratio: 0.4375, desc: '1-2h: 0.375-0.5 mg per 100 units' },
                31: { ratio: 0.3125, desc: '2-6h: 0.25-0.375 mg per 100 units' },
            };
            const entry = ratioMap[timeSince];
            if (!entry) {
                return { value: '0 mg', label: 'Consider clinical reassessment', description: '>6 hours since bolus. Heparin effect has largely dissipated. Reassess clinically.', colorVar: '--color-text-muted' };
            }
            dose = Math.round((hDose / 100) * entry.ratio * 10) / 10;
            if (dose > 50)
                dose = 50;
            label = 'UFH Bolus Reversal';
            description = `${entry.desc}\n${hDose} units heparin × ${entry.ratio} mg/100u = ${Math.round((hDose / 100) * entry.ratio * 10) / 10} mg${dose === 50 ? ' → capped at 50 mg' : ''}`;
        }
        else if (hType === 2) {
            // UFH infusion — use last 2 hours of infusion
            dose = Math.round((hDose / 100) * 10) / 10;
            if (dose > 50)
                dose = 50;
            label = 'UFH Infusion Reversal';
            description = `Enter the total UFH given over last 2 hours (rate × 2).\n1 mg protamine per 100 units = ${Math.round((hDose / 100) * 10) / 10} mg${dose === 50 ? ' → capped at 50 mg' : ''}`;
        }
        else {
            // Enoxaparin
            const timeMap = {
                100: { ratio: 1.0, desc: '<8h: 1 mg per 1 mg enoxaparin' },
                63: { ratio: 1.0, desc: '<8h: 1 mg per 1 mg enoxaparin' },
                44: { ratio: 1.0, desc: '<8h: 1 mg per 1 mg enoxaparin' },
                31: { ratio: 1.0, desc: '<8h: 1 mg per 1 mg enoxaparin' },
                51: { ratio: 1.0, desc: '<8h: 1 mg per 1 mg enoxaparin' },
                50: { ratio: 0.5, desc: '8-12h: 0.5 mg per 1 mg enoxaparin' },
            };
            const entry = timeMap[timeSince];
            if (!entry) {
                return { value: '0 mg', label: 'Protamine unlikely to help', description: '>12 hours since enoxaparin dose. Drug has largely been cleared. Protamine is unlikely to provide meaningful reversal.', colorVar: '--color-text-muted' };
            }
            dose = Math.round(hDose * entry.ratio * 10) / 10;
            if (dose > 50)
                dose = 50;
            label = 'Enoxaparin Reversal (Partial)';
            description = `${entry.desc}\n${hDose} mg enoxaparin × ${entry.ratio} = ${Math.round(hDose * entry.ratio * 10) / 10} mg${dose === 50 ? ' → capped at 50 mg' : ''}\n\nProtamine only reverses ~50% of enoxaparin.\nMay re-dose 0.5 mg/mg if bleeding persists (max 25 mg).`;
        }
        description += '\n\nGive slowly over 15 min. Monitor PTT at 10-15 min, 2h, q4h × 24h.';
        return {
            value: `${dose} mg`,
            label,
            description,
            colorVar: '--color-danger',
        };
    },
};
// -------------------------------------------------------------------
// WSES Pelvic Trauma Grade
// -------------------------------------------------------------------
export const WSES_PELVIC_CALCULATOR = {
    id: 'wses-pelvic',
    title: 'WSES Pelvic Trauma Grade',
    subtitle: 'World Society of Emergency Surgery Classification',
    description: 'Grades pelvic trauma based on hemodynamic status and mechanical instability to guide management. Combines physiologic and anatomic criteria.',
    fields: [
        {
            name: 'hemodynamics',
            label: 'Hemodynamic Status',
            type: 'select',
            points: 0,
            description: 'Response to initial resuscitation',
            selectOptions: [
                { label: 'Stable (SBP >90, responsive to fluids)', points: 0 },
                { label: 'Unstable (SBP <90 despite resuscitation OR transient responder)', points: 10 },
            ],
        },
        {
            name: 'mechanical',
            label: 'Mechanical Instability',
            type: 'select',
            points: 0,
            description: 'Based on imaging (CT or X-ray)',
            selectOptions: [
                { label: 'Stable (Tile A or LC-I/APC-I)', points: 0 },
                { label: 'Unstable (Tile B/C, APC-II/III, LC-II/III, VS)', points: 1 },
            ],
        },
        {
            name: 'ctblush',
            label: 'CT Findings',
            type: 'select',
            points: 0,
            description: 'Arterial contrast extravasation',
            selectOptions: [
                { label: 'No contrast blush', points: 0 },
                { label: 'Arterial contrast blush present', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Coccolini F, et al. Pelvic Trauma: WSES Classification and Guidelines. World J Emerg Surg. 2017;12:5.',
    ],
    computeResult: (values) => {
        const hemo = values['hemodynamics'] || 0;
        const mech = values['mechanical'] || 0;
        const blush = values['ctblush'] || 0;
        // WSES Grading:
        // Grade I: Stable + mechanically stable
        // Grade II: Stable + mechanically unstable
        // Grade III: Stable + contrast blush OR unstable + any mechanical
        // Grade IV: Unstable + contrast blush or massive hemorrhage
        let grade;
        let label;
        let management;
        let colorVar;
        if (hemo === 10) {
            // Hemodynamically unstable
            if (blush === 2) {
                grade = 4;
                label = 'WSES Grade IV (Unstable + Arterial Bleeding)';
                management = '**IMMEDIATE INTERVENTION REQUIRED**\n\n**Resuscitation:**\n• MTP activation\n• Pelvic binder\n• TXA if <3h from injury\n\n**Hemorrhage control:**\n• Angioembolization for arterial blush\n• Consider preperitoneal packing\n• REBOA as bridge if available\n\n**Sequence depends on resources:**\n• If IR immediately available → angioembolization\n• If OR faster → preperitoneal packing\n• If FAST positive → laparotomy first\n\n**Mortality: 30-50%**';
                colorVar = '--color-danger';
            }
            else {
                grade = 3;
                label = 'WSES Grade III (Unstable)';
                management = '**URGENT INTERVENTION REQUIRED**\n\n**Resuscitation:**\n• MTP activation\n• Pelvic binder\n• TXA if <3h from injury\n\n**Hemorrhage control:**\n• 90% is VENOUS — responds to binder + resuscitation\n• If refractory → preperitoneal packing\n• CT when briefly stable to identify arterial source\n\n**Consider:**\n• External fixation\n• Traction for vertical shear component\n\n**Mortality: 15-30%**';
                colorVar = '--color-danger';
            }
        }
        else {
            // Hemodynamically stable
            if (blush === 2) {
                grade = 3;
                label = 'WSES Grade III (Stable + Arterial Blush)';
                management = '**ANGIOEMBOLIZATION INDICATED**\n\n**Current stability allows time for intervention.**\n\n**Management:**\n• Maintain pelvic binder\n• Angioembolization for contrast blush\n• Monitor closely for deterioration\n• Type and crossmatch\n\n**Post-embolization:**\n• ICU admission\n• Serial Hgb q4h x 24h\n• Ortho consultation for definitive plan\n\n**Mortality: 5-15%**';
                colorVar = '--color-warning';
            }
            else if (mech === 1) {
                grade = 2;
                label = 'WSES Grade II (Stable + Mechanically Unstable)';
                management = '**SURGICAL FIXATION LIKELY NEEDED**\n\n**Management:**\n• Continue pelvic binder\n• Complete CT characterization\n• Ortho consultation for fixation planning\n• DVT prophylaxis when hemostasis assured\n\n**Fixation timing:**\n• Damage control (acute): external fixation\n• Definitive ORIF: day 5-14 when optimized\n\n**Mortality: 2-5%**';
                colorVar = '--color-warning';
            }
            else {
                grade = 1;
                label = 'WSES Grade I (Stable)';
                management = '**NON-OPERATIVE MANAGEMENT**\n\n**Management:**\n• Weight-bearing as tolerated\n• Multimodal analgesia\n• DVT prophylaxis\n• Physical therapy\n\n**Disposition:**\n• May discharge if ambulatory with assist device\n• Ortho follow-up in 1-2 weeks\n\n**Mortality: <1%**';
                colorVar = '--color-primary';
            }
        }
        return {
            value: `Grade ${grade}`,
            label,
            description: management,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Shock Index Calculator
// -------------------------------------------------------------------
export const SHOCK_INDEX_CALCULATOR = {
    id: 'shock-index',
    title: 'Shock Index',
    subtitle: 'HR/SBP Ratio — Hemorrhagic Shock Detection',
    description: 'Shock Index = Heart Rate / Systolic Blood Pressure. More sensitive than vital signs alone for detecting occult shock. Normal SI is 0.5-0.7.',
    fields: [
        {
            name: 'hr',
            label: 'Heart Rate',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'bpm',
            description: 'Beats per minute',
        },
        {
            name: 'sbp',
            label: 'Systolic Blood Pressure',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'mmHg',
            description: 'Systolic pressure',
        },
    ],
    results: [],
    thresholdNote: 'SI >1.0 with evidence of hemorrhage: Strong consideration for MTP activation. SI 0.9-1.0: Concerning, close monitoring. SI <0.7: Normal range.',
    citations: [
        'Cannon CM, et al. Utility of the Shock Index in Predicting Mortality in Traumatically Injured Patients. J Trauma. 2009;67(6):1426-1430.',
        'Rady MY, et al. A Comparison of the Shock Index and Conventional Vital Signs to Identify Acute, Critical Illness in the ED. Ann Emerg Med. 1994;24(4):685-690.',
    ],
    computeResult: (values) => {
        const hr = values['hr'] || 0;
        const sbp = values['sbp'] || 0;
        if (hr <= 0 || sbp <= 0) {
            return {
                value: '--',
                label: 'Enter values',
                description: 'Enter heart rate and systolic blood pressure to calculate Shock Index.',
                colorVar: '--color-text-muted',
            };
        }
        const si = hr / sbp;
        const siRounded = Math.round(si * 100) / 100;
        let label;
        let colorVar;
        let description;
        if (siRounded < 0.7) {
            label = 'Normal';
            colorVar = '--color-primary';
            description = `Shock Index ${siRounded} is within normal range (0.5-0.7). Low concern for occult shock.`;
        }
        else if (siRounded < 0.9) {
            label = 'Borderline';
            colorVar = '--color-primary';
            description = `Shock Index ${siRounded} is at upper limit of normal. Consider clinical context and serial monitoring.`;
        }
        else if (siRounded < 1.0) {
            label = 'Concerning';
            colorVar = '--color-warning';
            description = `Shock Index ${siRounded} is elevated (0.9-1.0). Suggests early/compensated shock. Close monitoring, consider resuscitation.`;
        }
        else if (siRounded < 1.4) {
            label = 'Elevated — Consider MTP';
            colorVar = '--color-danger';
            description = `Shock Index ${siRounded} is significantly elevated (≥1.0). With active hemorrhage, strongly consider MTP activation. Class III-IV shock.`;
        }
        else {
            label = 'Severely Elevated';
            colorVar = '--color-danger';
            description = `Shock Index ${siRounded} indicates severe hemorrhagic shock. Immediate MTP activation and surgical hemorrhage control required.`;
        }
        return {
            value: siRounded.toString(),
            label,
            description,
            colorVar,
        };
    },
};
export const CCB_HIET_CALCULATOR = {
    id: 'ccb-hiet',
    title: 'High-Dose Insulin (HIET)',
    subtitle: 'CCB Overdose Protocol',
    description: 'Adult protocol. HIET is cornerstone therapy for severe CCB toxicity. Same dosing as for BB.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg' },
    ],
    results: [],
    thresholdNote: 'Start early in severe toxicity. Do not wait for hypotension to worsen.',
    citations: ['Levine M, et al. High-dose insulin for CCB poisoning. Toxicol Rev. 2007;26(3):167-177.'],
    computeResult: (values) => {
        const entered = values['weight'] || 0;
        const weight = entered || 70;
        const child = entered > 0 && entered < 40;
        const note = child
            ? '**Weight under 40 kg: this is the ADULT protocol. Its dextrose and glucose settings are not for a child.**\n[Child: pediatric doses](#/tree/ccb-od/node/ccb-pediatric)\n\n'
            : (entered ? '**Adult protocol.** For a child, do not use this.' : '**Adult protocol, shown for 70 kg until a weight is entered.** For a child, do not use this.') + '\n[Child: pediatric doses](#/tree/ccb-od/node/ccb-pediatric)\n\n';
        const bolus = weight;
        const rate = weight;
        const maxRate = weight * 10;
        const dex = Math.round(weight * 0.5);
        return {
            value: `${bolus} units`,
            label: child ? 'Adult protocol only: not for this weight' : 'HIET for CCB Toxicity',
            description: note + `**Bolus:** ${bolus} units IV (1 unit/kg)\n\n**Infusion:** Start ${rate} units/hr (1 unit/kg/hr)\n- Titrate up aggressively (q10-15 min)\n- Max ${maxRate} units/hr (10 units/kg/hr)\n\n**Dextrose:** D10 at ~${dex} g/hr\n- May need D25-D50 via central line\n- Check glucose q15-30 min initially\n- Target 100-200 mg/dL\n\n**Potassium:** Check q1h, replete to 4.0+\n\n**Mechanism:** Switches myocardium from FFA to glucose metabolism, improves contractility independent of calcium channels.\n\n**Duration:** 24-48h, wean 50%/day`,
            colorVar: child ? '--color-danger' : '--color-warning',
        };
    },
};
export const MG_FVC_NIF_CALCULATOR = {
    id: 'mg-fvc-nif',
    title: 'MG FVC/NIF Monitoring',
    subtitle: 'Respiratory Assessment',
    description: 'Serial FVC and NIF monitoring in myasthenic crisis. Similar thresholds to GBS.',
    fields: [
        { name: 'fvc', label: 'FVC', type: 'number', points: 0, unit: 'mL/kg' },
        { name: 'nif', label: 'NIF (MIP)', type: 'number', points: 0, unit: 'cmH2O' },
    ],
    results: [],
    thresholdNote: 'Intubation threshold: FVC 20 mL/kg or less. High risk, ICU: NIF weaker than -40 cmH2O (EAN/PNS 2023; Lawn 2001 used -30). FVC 21 to 25 mL/kg is concerning: trend every 2 hours. Trend is critical. See the Intubate? Neuromuscular Respiratory Failure tool for the full tiers.',
    citations: [
        'Seneviratne J, et al. Noninvasive ventilation in myasthenic crisis. Arch Neurol. 2008;65(1):54-58.',
        'van Doorn PA, Van den Bergh PYK, Hadden RDM, et al. European Academy of Neurology/Peripheral Nerve Society Guideline on diagnosis and treatment of Guillain-Barre syndrome. Eur J Neurol. 2023;30(12):3646-3674. doi:10.1111/ene.16073. PMID: 37814552.',
        'Lawn ND, Fletcher DD, Henderson RD, Wolter TD, Wijdicks EFM. Anticipating mechanical ventilation in Guillain-Barre syndrome. Arch Neurol. 2001;58(6):893-898. doi:10.1001/archneur.58.6.893. PMID: 11405803.',
    ],
    computeResult: (values) => {
        const fvc = values['fvc'] || 60;
        const nif = Math.abs(values['nif'] || 60);
        let risk = 'Low';
        let color = '--color-primary';
        if (fvc <= 20) {
            risk = 'INTUBATION THRESHOLD';
            color = '--color-danger';
        }
        else if (nif < 40) {
            risk = 'HIGH RISK - ICU';
            color = '--color-warning';
        }
        else if (fvc <= 25) {
            risk = 'Concerning - trend q2h';
            color = '--color-warning';
        }
        return {
            value: risk,
            label: 'Respiratory Status',
            description: `**FVC:** ${fvc} mL/kg\n**NIF:** -${nif} cmH2O\n\n**Intubation Threshold:**\n- FVC 20 mL/kg or less\n- Hypoxemia or hypercapnia\n- Inability to clear secretions or protect airway\n- FVC fall of 50% or more in under 24 h\n\n**High Risk, ICU:**\n- NIF weaker than -40 cmH2O\n- FVC fall of more than 30%\n- Rapid decline\n\n**BiPAP may bridge** but do not delay intubation if declining.\n\n**Monitor q2-4h in ICU.**`,
            colorVar: color,
        };
    },
};
export const BOT_DDX_CALCULATOR = {
    id: 'bot-ddx',
    title: 'Botulism vs Mimics',
    subtitle: 'Differential Diagnosis',
    description: 'Botulism mimics several other conditions. Key distinguishing features.',
    fields: [
        { name: 'cranial', label: 'Cranial nerve involvement', type: 'toggle', points: 1 },
        { name: 'descending', label: 'Descending weakness pattern', type: 'toggle', points: 2 },
        { name: 'autonomic', label: 'Autonomic symptoms (dry mouth, constipation)', type: 'toggle', points: 1 },
        { name: 'symmetric', label: 'Symmetric weakness', type: 'toggle', points: 1 },
        { name: 'sensory', label: 'Sensory intact', type: 'toggle', points: 1 },
        { name: 'reflexes', label: 'Reflexes diminished/absent', type: 'toggle', points: 1 },
        { name: 'mental-status', label: 'Mental status normal', type: 'toggle', points: 1 },
    ],
    results: [
        { min: -Infinity, max: 4, label: 'Low Suspicion', risk: 'Consider alternatives', mortality: 'GBS, MG, stroke, toxins', colorVar: '--color-primary' },
        { min: 4, max: 6, label: 'Moderate', risk: 'Consider botulism', mortality: 'Obtain stool/serum for toxin', colorVar: '--color-warning' },
        { min: 6, max: Infinity, label: 'High Suspicion', risk: 'Classic botulism', mortality: 'Treat empirically, call CDC', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Classic: "Dry, weak, dizzy" with descending paralysis, normal mentation.',
    citations: ['Cherington M. Botulism: clinical features and differential diagnosis. Curr Treat Options Neurol. 2004;6(5):405-410.'],
};
// -------------------------------------------------------------------
// ECMO Calculators
// -------------------------------------------------------------------
export const ECMO_VV_VA_SELECTOR_CALCULATOR = {
    id: 'ecmo-vv-va-selector',
    title: 'VV vs VA ECMO',
    subtitle: 'Mode Selection Tool',
    description: 'Choose ECMO configuration based on cardiac and pulmonary function.',
    fields: [
        { name: 'cardiac', label: 'Cardiac Function', type: 'select', points: 0, selectOptions: [
                { label: 'Normal/Adequate', points: 0 },
                { label: 'Mildly depressed', points: 1 },
                { label: 'Severely depressed / Cardiogenic shock', points: 2 },
            ] },
        { name: 'pulmonary', label: 'Pulmonary Function', type: 'select', points: 0, selectOptions: [
                { label: 'Normal', points: 0 },
                { label: 'Moderate ARDS', points: 1 },
                { label: 'Severe ARDS / Refractory hypoxemia', points: 2 },
            ] },
        { name: 'arrest', label: 'Cardiac arrest (ECPR)', type: 'toggle', points: 5 },
    ],
    results: [],
    thresholdNote: 'VV = respiratory support only. VA = respiratory + circulatory support.',
    citations: ['Brodie D, Bacchetta M. Extracorporeal membrane oxygenation for ARDS in adults. N Engl J Med. 2011;365(20):1905-1914.'],
    computeResult: (values) => {
        const cardiac = values['cardiac'] || 0;
        const pulmonary = values['pulmonary'] || 0;
        const arrest = values['arrest'] || 0;
        if (arrest) {
            return {
                value: 'VA-ECMO (ECPR)',
                label: 'Extracorporeal CPR',
                description: '**ECPR Indication:** Cardiac arrest\n\n**Configuration:** VA-ECMO\n- Venous drainage: Femoral vein\n- Arterial return: Femoral artery\n\n**Provides:**\n- Full circulatory support\n- Oxygenation\n- CO2 removal\n\n**Urgency:** Cannulate during CPR\n\n**Note:** Need distal perfusion cannula to prevent leg ischemia.',
                colorVar: '--color-danger',
            };
        }
        if (cardiac >= 2) {
            return {
                value: 'VA-ECMO',
                label: 'Veno-Arterial ECMO',
                description: '**Indication:** Cardiogenic shock ± respiratory failure\n\n**Configuration:**\n- Venous drainage: Femoral vein (or RA)\n- Arterial return: Femoral artery (or aorta if central)\n\n**Provides:**\n- Circulatory support (bypass heart)\n- Oxygenation\n- CO2 removal\n\n**Complications to watch:**\n- LV distension (may need venting)\n- Harlequin syndrome (differential hypoxia)\n- Limb ischemia (distal perfusion cannula)\n- Differential hypoxia with peripheral VA',
                colorVar: '--color-danger',
            };
        }
        if (pulmonary >= 1) {
            return {
                value: 'VV-ECMO',
                label: 'Veno-Venous ECMO',
                description: '**Indication:** Respiratory failure with adequate cardiac function\n\n**Configuration:**\n- Single dual-lumen cannula (IJ) OR\n- Femoral drainage + IJ return\n\n**Provides:**\n- Oxygenation\n- CO2 removal\n- NO circulatory support (heart still pumps)\n\n**Advantages:**\n- Simpler cannulation\n- No limb ischemia risk\n- Pulsatile flow preserved\n\n**Monitor for:** Recirculation (return blood re-entering drainage)',
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'May Not Need ECMO',
            label: 'Assessment',
            description: 'With adequate cardiac and pulmonary function, ECMO may not be indicated.\n\n**Consider ECMO if:**\n- P/F ratio <80 despite optimization\n- pH <7.20 with CO2 retention\n- Murray score >3\n- Failing conventional therapy\n\n**Try first:**\n- Optimize ventilator (lung protective)\n- Prone positioning\n- Neuromuscular blockade\n- Inhaled pulmonary vasodilators',
            colorVar: '--color-primary',
        };
    },
};
export const ECMO_SCAI_STAGES_CALCULATOR = {
    id: 'ecmo-scai-stages',
    title: 'SCAI Shock Stages',
    subtitle: 'Cardiogenic Shock Classification',
    description: 'SCAI staging for cardiogenic shock guides escalation of support.',
    fields: [
        { name: 'stage', label: 'Clinical Stage', type: 'select', points: 0, selectOptions: [
                { label: 'A: At risk (not currently in shock)', points: 1 },
                { label: 'B: Beginning shock (hypoperfusion without hypotension)', points: 2 },
                { label: 'C: Classic shock (hypotension + hypoperfusion)', points: 3 },
                { label: 'D: Deteriorating (failing initial therapy)', points: 4 },
                { label: 'E: Extremis (refractory arrest or PEA)', points: 5 },
            ] },
    ],
    results: [],
    thresholdNote: 'Stage D-E = consider MCS/ECMO if appropriate candidate.',
    citations: ['Baran DA, et al. SCAI clinical expert consensus on classification of cardiogenic shock. J Am Coll Cardiol. 2019;74(7):908-927.'],
    computeResult: (values) => {
        const stage = values['stage'] || 1;
        const stages = {
            1: { name: 'Stage A: At Risk', desc: 'Not in shock but at risk\n- Large MI\n- Acute HF admission\n- Prior MI with reduced EF', mgmt: '- Close monitoring\n- Optimize medical therapy\n- Early cardiology involvement', color: '--color-primary' },
            2: { name: 'Stage B: Beginning', desc: 'Hypoperfusion without hypotension\n- Elevated JVP\n- Tachycardia\n- Normal SBP\n- Elevated lactate <2', mgmt: '- Optimize preload\n- Inotropes may be needed\n- Consider invasive monitoring', color: '--color-warning' },
            3: { name: 'Stage C: Classic', desc: 'Hypotension + Hypoperfusion\n- SBP <90 or MAP <60\n- Lactate >2\n- Cool extremities\n- Oliguria', mgmt: '- Vasopressors + inotropes\n- Invasive monitoring\n- Consider MCS (IABP, Impella)', color: '--color-danger' },
            4: { name: 'Stage D: Deteriorating', desc: 'Failing initial therapy\n- Worsening lactate\n- Escalating pressors\n- Unable to wean support', mgmt: '- Escalate MCS (Impella → ECMO)\n- Transfer to advanced center\n- Consider durable LVAD / transplant workup', color: '--color-danger' },
            5: { name: 'Stage E: Extremis', desc: 'Refractory circulatory collapse\n- Cardiac arrest (ongoing or recurrent)\n- Multiple vasopressors\n- CPR or PEA', mgmt: '- ECPR consideration\n- VA-ECMO\n- Code status discussion if not candidate', color: '--color-danger' },
        };
        const s = stages[stage];
        return {
            value: s.name,
            label: 'SCAI Shock Stage',
            description: `**Clinical Features:**\n${s.desc}\n\n**Management:**\n${s.mgmt}`,
            colorVar: s.color,
        };
    },
};
export const ECMO_ECPR_CRITERIA_CALCULATOR = {
    id: 'ecmo-ecpr-criteria',
    title: 'ECPR Criteria',
    subtitle: 'Extracorporeal CPR Candidacy',
    description: 'Patient selection criteria for ECPR. Strict criteria improve outcomes.',
    fields: [
        { name: 'age', label: 'Age <70 (or <75 if fit)', type: 'toggle', points: 1 },
        { name: 'witnessed', label: 'Witnessed arrest', type: 'toggle', points: 2 },
        { name: 'bystander', label: 'Bystander CPR', type: 'toggle', points: 2 },
        { name: 'initial', label: 'Initial shockable rhythm (VF/pVT)', type: 'toggle', points: 2 },
        { name: 'lowflow', label: 'Low-flow time <60 min', type: 'toggle', points: 2, description: 'Time from arrest to ECMO flow' },
        { name: 'etco2', label: 'ETCO2 >10 mmHg', type: 'toggle', points: 1 },
        { name: 'reversible', label: 'Potentially reversible cause', type: 'toggle', points: 2 },
        { name: 'no-terminal', label: 'No terminal illness/DNR', type: 'toggle', points: 1 },
        { name: 'signs-life', label: 'Signs of life during CPR', type: 'toggle', points: 1, description: 'Gasping, movement, pupil reactivity' },
    ],
    results: [
        { min: -Infinity, max: 6, label: 'Poor Candidate', risk: 'ECPR unlikely beneficial', mortality: 'Continue standard ACLS', colorVar: '--color-danger' },
        { min: 6, max: 10, label: 'Possible Candidate', risk: 'Consider if rapid access', mortality: 'Discuss with ECMO team', colorVar: '--color-warning' },
        { min: 10, max: Infinity, label: 'Good Candidate', risk: 'ECPR reasonable', mortality: 'Proceed if available', colorVar: '--color-primary' },
    ],
    thresholdNote: 'ECPR best outcomes: witnessed VF, bystander CPR, <60 min, ECMO center.',
    citations: ['Richardson ASC, et al. Extracorporeal cardiopulmonary resuscitation in adults: interim guideline consensus statement from the Extracorporeal Life Support Organization. ASAIO J. 2021;67(3):221-228. PMID 33627592'],
};
// -------------------------------------------------------------------
// Kocher Criteria Calculator (Septic Arthritis / Peds Osteo)
// -------------------------------------------------------------------
export const KOCHER_CRITERIA_CALCULATOR = {
    id: 'kocher-criteria',
    title: 'Kocher Criteria',
    subtitle: 'Pediatric Septic Arthritis Risk',
    description: 'Differentiates septic arthritis from transient synovitis in children with hip pain. Modified (Caird) adds CRP.',
    fields: [
        { name: 'fever', label: 'Fever >38.5°C (101.3°F)', type: 'toggle', points: 1, description: 'History of fever' },
        { name: 'non-weight-bearing', label: 'Non-weight bearing', type: 'toggle', points: 1, description: 'Unable or refuses to bear weight' },
        { name: 'esr', label: 'ESR >40 mm/hr', type: 'toggle', points: 1, description: 'Erythrocyte sedimentation rate' },
        { name: 'wbc', label: 'WBC >12,000 cells/μL', type: 'toggle', points: 1, description: 'Peripheral white blood cell count' },
        { name: 'crp', label: 'CRP >20 mg/L (Caird modification)', type: 'toggle', points: 1, description: 'C-reactive protein - adds 5th criterion' },
    ],
    results: [
        { min: 0, max: 1, label: '0 criteria', risk: 'Very Low Risk', mortality: 'Probability of septic arthritis: 0.2%', colorVar: '--color-primary' },
        { min: 1, max: 2, label: '1 criterion', risk: 'Low Risk', mortality: 'Probability of septic arthritis: 3%', colorVar: '--color-primary' },
        { min: 2, max: 3, label: '2 criteria', risk: 'Moderate Risk', mortality: 'Probability of septic arthritis: 40%', colorVar: '--color-warning' },
        { min: 3, max: 4, label: '3 criteria', risk: 'High Risk', mortality: 'Probability of septic arthritis: 93.1%', colorVar: '--color-danger' },
        { min: 4, max: 5, label: '4 criteria', risk: 'Very High Risk', mortality: 'Probability of septic arthritis: 99.6%', colorVar: '--color-danger' },
        { min: 5, max: Infinity, label: '5 criteria', risk: 'Very High Risk', mortality: 'Probability of septic arthritis: 98%+ (with CRP)', colorVar: '--color-danger' },
    ],
    thresholdNote: '≥2 criteria warrants arthrocentesis. 0 criteria essentially rules out septic arthritis.',
    citations: [
        'Kocher MS, et al. Differentiating between septic arthritis and transient synovitis of the hip in children. J Bone Joint Surg Am. 1999;81(12):1662-1670.',
        'Caird MS, et al. Predictors of failure of conservative treatment in children with septic arthritis of the hip. J Pediatr Orthop. 2006;26(5):573-578.',
    ],
};
// -------------------------------------------------------------------
// Synovial WBC Interpretation Calculator
// -------------------------------------------------------------------
export const SYNOVIAL_WBC_CALCULATOR = {
    id: 'synovial-wbc',
    title: 'Synovial Fluid Analysis',
    subtitle: 'Septic Arthritis Risk',
    description: 'Interprets synovial WBC count to stratify septic arthritis risk. Adjusts threshold if patient received antibiotics.',
    fields: [
        { name: 'wbc', label: 'Synovial WBC', type: 'number', valueIsPoints: true, points: 0, unit: 'cells/mm³', description: 'White blood cell count from joint aspirate' },
        { name: 'pmn', label: 'PMN Percentage', type: 'number', valueIsPoints: true, points: 0, unit: '%', description: 'Polymorphonuclear cells percentage' },
        { name: 'prior-abx', label: 'Prior antibiotics (within 24h)', type: 'toggle', points: 0, description: 'Lower WBC threshold applies' },
        { name: 'lactate', label: 'Synovial Lactate', type: 'number', valueIsPoints: true, points: 0, unit: 'mmol/L', description: 'If available - highly specific' },
    ],
    results: [],
    thresholdNote: 'WBC >50,000 + >90% PMN: +LR 4.7. Synovial lactate >10: 100% specificity.',
    citations: [
        'Margaretten ME, et al. Does this adult patient have septic arthritis? JAMA. 2007;297(13):1478-1488.',
        'Carpenter CR, et al. Evidence-based diagnostics: adult septic arthritis. Acad Emerg Med. 2011;18(8):781-796.',
        'Lenski M, Scherer MA. Synovial lactate in diagnosing septic arthritis. PLoS One. 2014;9(4):e90795.',
    ],
    computeResult: (values) => {
        const wbc = values['wbc'] || 0;
        const pmn = values['pmn'] || 0;
        const priorAbx = values['prior-abx'] || 0;
        const lactate = values['lactate'] || 0;
        if (wbc === 0) {
            return { value: '--', label: 'Enter WBC', description: 'Enter synovial WBC count to assess', colorVar: '--color-text-muted' };
        }
        // Lactate is highly specific
        if (lactate >= 10) {
            return { value: `${wbc.toLocaleString()}`, label: 'High Risk', description: `Synovial lactate ≥10 mmol/L: 100% specificity for septic arthritis. Treat empirically.`, colorVar: '--color-danger' };
        }
        // Adjusted threshold for prior antibiotics
        const threshold = priorAbx === 1 ? 16000 : 33000;
        const thresholdText = priorAbx === 1 ? '16,000 (abx-adjusted)' : '33,000';
        if (wbc >= 100000) {
            return { value: `${wbc.toLocaleString()}`, label: 'Very High Risk', description: `WBC ≥100,000: +LR 13.2 for septic arthritis. Treat empirically.`, colorVar: '--color-danger' };
        }
        else if (wbc >= 50000 && pmn >= 90) {
            return { value: `${wbc.toLocaleString()}`, label: 'High Risk', description: `WBC ≥50,000 + PMN ≥90%: +LR 4.7. High suspicion for septic arthritis.`, colorVar: '--color-danger' };
        }
        else if (wbc >= threshold) {
            return { value: `${wbc.toLocaleString()}`, label: 'Moderate Risk', description: `WBC ≥${thresholdText}: Treat as presumptive septic arthritis pending culture.`, colorVar: '--color-warning' };
        }
        else if (wbc >= 25000) {
            return { value: `${wbc.toLocaleString()}`, label: 'Low-Moderate Risk', description: `WBC 25,000-${thresholdText}: +LR 3.2. Consider clinical context.`, colorVar: '--color-warning' };
        }
        else {
            return { value: `${wbc.toLocaleString()}`, label: 'Low Risk', description: `WBC <25,000: Low but not zero risk. Consider inflammatory arthritis, gout, trauma.`, colorVar: '--color-primary' };
        }
    },
};
export const METHB_G6PD_RISK_CALCULATOR = {
    id: 'methb-g6pd-risk',
    title: 'G6PD Risk Assessment',
    subtitle: 'Methylene Blue Safety',
    description: 'Assesses risk of G6PD deficiency and safety of methylene blue administration.',
    fields: [
        { name: 'african', label: 'African descent', type: 'toggle', points: 1, description: 'Type A- variant (primarily older RBCs affected)' },
        { name: 'mediterranean', label: 'Mediterranean descent', type: 'toggle', points: 2, description: 'Type B variant (all RBCs affected - higher risk)' },
        { name: 'asian', label: 'Asian/Middle Eastern descent', type: 'toggle', points: 2, description: 'Higher prevalence regions' },
        { name: 'history', label: 'Prior hemolytic episode', type: 'toggle', points: 3, description: 'History of drug/infection-induced hemolysis' },
        { name: 'fava', label: 'Fava bean reaction', type: 'toggle', points: 3, description: 'Classic trigger for G6PD hemolysis' },
    ],
    results: [
        { min: 3, max: Infinity, label: 'High Risk', risk: 'Likely G6PD Deficient', mortality: 'Methylene blue contraindicated. Use ascorbic acid IV or exchange transfusion.', colorVar: '--color-danger' },
        { min: 1, max: 3, label: 'Intermediate Risk', risk: 'Possible G6PD Deficiency', mortality: 'If life-threatening MetHb: consider cautious MB trial. Otherwise use alternatives.', colorVar: '--color-warning' },
        { min: 0, max: 1, label: 'Low Risk', risk: 'G6PD Unlikely', mortality: 'Methylene blue safe to use. Monitor for unexpected hemolysis.', colorVar: '--color-primary' },
    ],
    thresholdNote: 'G6PD test can be sent but do NOT delay treatment for results in critical cases.',
    citations: [
        'Hoffman RS, et al. Goldfranks Toxicologic Emergencies. 11th ed. McGraw-Hill; 2019.',
        'FDA PROVAYBLUE Prescribing Information 2024.',
    ],
};
// -------------------------------------------------------------------
// McMahon Score Calculator (Rhabdomyolysis AKI Risk)
// -------------------------------------------------------------------
export const MCMAHON_RHABDO_CALCULATOR = {
    id: 'mcmahon-rhabdo',
    title: 'McMahon Score',
    subtitle: 'Rhabdomyolysis AKI/RRT Risk',
    description: 'Predicts risk of AKI requiring renal replacement therapy (dialysis) or mortality in rhabdomyolysis.',
    fields: [
        { name: 'age', label: 'Age ≥70 years', type: 'toggle', points: 2 },
        { name: 'female', label: 'Female sex', type: 'toggle', points: 1 },
        { name: 'ck', label: 'Initial CK >40,000 U/L', type: 'toggle', points: 2 },
        { name: 'phos', label: 'Initial phosphate >4.0 mg/dL', type: 'toggle', points: 2 },
        { name: 'ca', label: 'Initial calcium <7.5 mg/dL', type: 'toggle', points: 2 },
        { name: 'cr', label: 'Initial creatinine elevated', type: 'toggle', points: 2, description: 'Above normal limit (>1.3 M / >1.1 F)' },
        { name: 'bicarb', label: 'Initial bicarbonate <19 mEq/L', type: 'toggle', points: 2 },
        { name: 'etiology', label: 'Cause NOT seizure, syncope, exercise, statin, or myositis', type: 'toggle', points: 3, description: 'Higher risk etiologies: trauma, crush, drugs' },
    ],
    results: [
        { min: 0, max: 6, label: 'Low Risk', risk: 'Low AKI/RRT Risk', mortality: 'Death or RRT: <3%', colorVar: '--color-primary' },
        { min: 6, max: 10, label: 'Moderate Risk', risk: 'Moderate AKI/RRT Risk', mortality: 'Death or RRT: 8-10%', colorVar: '--color-warning' },
        { min: 10, max: Infinity, label: 'High Risk', risk: 'High AKI/RRT Risk', mortality: 'Death or RRT: >50%', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Score ≥6 predicts increased risk of AKI requiring RRT or death. Consider ICU admission.',
    citations: [
        'McMahon GM, et al. A risk prediction score for kidney failure or mortality in rhabdomyolysis. JAMA Intern Med. 2013;173(19):1821-8.',
    ],
};
// ===================================================================
// LEMON Score — Difficult Airway Assessment
// ===================================================================
export const LEMON_SCORE_CALCULATOR = {
    id: 'lemon-score',
    title: 'LEMON Score',
    subtitle: 'Difficult Airway Prediction',
    description: 'The LEMON assessment uses five clinical criteria to predict difficult laryngoscopy and intubation. Each criterion is scored 0-2 points based on severity. Score ≥4 predicts difficult intubation. Neck mobility limitation is the single strongest predictor.',
    fields: [
        {
            name: 'look',
            label: 'L — Look Externally',
            type: 'select',
            points: 0,
            description: 'Facial trauma, short neck, small mouth, prominent teeth, large tongue, beard, obesity, blood/secretions',
            selectOptions: [
                { label: 'Normal — no concerning features', points: 0 },
                { label: 'Mildly concerning — 1 feature (e.g., beard, mild obesity)', points: 1 },
                { label: 'Multiple concerning features or significant distortion', points: 2 },
            ],
        },
        {
            name: 'evaluate',
            label: 'E — Evaluate 3-3-2 Rule',
            type: 'select',
            points: 0,
            description: '3 fingers mouth opening, 3 fingers mentum→hyoid, 2 fingers hyoid→thyroid notch',
            selectOptions: [
                { label: 'All 3 measurements adequate', points: 0 },
                { label: '1 measurement reduced', points: 1 },
                { label: '2-3 measurements reduced', points: 2 },
            ],
        },
        {
            name: 'mallampati',
            label: 'M — Mallampati Score',
            type: 'select',
            points: 0,
            description: 'Class I: full uvula. Class II: partial uvula. Class III: soft palate only. Class IV: hard palate only.',
            selectOptions: [
                { label: 'Class I — full soft palate, uvula, pillars visible', points: 0 },
                { label: 'Class II — soft palate, uvula visible', points: 1 },
                { label: 'Class III — soft palate, base of uvula only', points: 2 },
                { label: 'Class IV — hard palate only', points: 2 },
            ],
        },
        {
            name: 'obstruction',
            label: 'O — Obstruction',
            type: 'select',
            points: 0,
            description: 'Tumor, abscess, angioedema, epiglottitis, Ludwig angina, foreign body',
            selectOptions: [
                { label: 'No obstruction', points: 0 },
                { label: 'Partial obstruction (mild stridor, muffled voice)', points: 1 },
                { label: 'Significant obstruction (severe stridor, dysphagia, drooling)', points: 2 },
            ],
        },
        {
            name: 'neck',
            label: 'N — Neck Mobility',
            type: 'select',
            points: 0,
            description: 'C-spine injury, ankylosing spondylitis, arthritis, prior radiation, halo/collar. Strongest single predictor.',
            selectOptions: [
                { label: 'Normal mobility — full flexion/extension', points: 0 },
                { label: 'Mildly reduced — arthritis, age-related stiffness', points: 1 },
                { label: 'Significantly reduced — c-collar, ankylosing spondylitis, halo', points: 2 },
            ],
        },
    ],
    results: [
        {
            min: -Infinity,
            max: 2,
            label: 'Score 0-1',
            risk: 'Low Risk',
            mortality: 'Low predicted difficulty. Standard intubation approach appropriate. Bougie at bedside as routine backup.',
            colorVar: '--color-primary',
        },
        {
            min: 2,
            max: 4,
            label: 'Score 2-3',
            risk: 'Moderate Risk',
            mortality: 'Moderate predicted difficulty. Bougie-first approach recommended. Video laryngoscopy preferred. Have SGA and surgical airway kit at bedside.',
            colorVar: '--color-warning',
        },
        {
            min: 4,
            max: 7,
            label: 'Score 4-6',
            risk: 'High Risk',
            mortality: 'High predicted difficulty. Bougie-first mandatory. VL required. Surgical airway kit open. Consider double setup or awake intubation. Call for anesthesia/ENT backup early.',
            colorVar: '--color-danger',
        },
        {
            min: 7,
            max: Infinity,
            label: 'Score 7-10',
            risk: 'Extreme Risk',
            mortality: 'Extreme predicted difficulty — multiple pathways compromised. Strongly consider awake intubation. Call anesthesia and ENT immediately. Surgical airway kit open and prepped.',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: 'LEMON ≥4: Predicted difficult intubation. Prepare bougie-first, video laryngoscopy, and have surgical airway immediately available. Consider awake intubation if MOANS, RODS, and SHORT are also concerning.',
    citations: [
        'Reed MJ, et al. Can an Airway Assessment Score Predict Difficulty at Intubation in the Emergency Department? Emerg Med J. 2005;22:99-102.',
        'Modified LEMON assessment correlation study. World J Emerg Surg. 2018;13:33.',
        'Frerk C, et al. DAS 2015 Guidelines for Management of Unanticipated Difficult Intubation in Adults. Br J Anaesth. 2015;115(6):827-48.',
    ],
};
// =====================================================================
// UPPER GI BLEED CALCULATORS
// =====================================================================
export const GBS_CALCULATOR = {
    id: 'gbs',
    title: 'Glasgow-Blatchford Score',
    subtitle: 'Upper GI Bleed Risk Stratification',
    description: 'The Glasgow-Blatchford Score (GBS) identifies patients with upper GI bleeding who can be safely discharged for outpatient management. GBS 0-1 = low risk (<1% need intervention). Most validated score for identifying low-risk patients.',
    fields: [
        {
            name: 'bun_mg',
            label: 'Blood Urea Nitrogen',
            type: 'select',
            points: 0,
            description: 'BUN in mg/dL (US units)',
            selectOptions: [
                { label: 'BUN <18.2 mg/dL', points: 0 },
                { label: 'BUN 18.2-22.3 mg/dL', points: 2 },
                { label: 'BUN 22.4-27.9 mg/dL', points: 3 },
                { label: 'BUN 28-69.9 mg/dL', points: 4 },
                { label: 'BUN ≥70 mg/dL', points: 6 },
            ],
        },
        {
            name: 'hgb_male',
            label: 'Hemoglobin (Men)',
            type: 'select',
            points: 0,
            description: 'For male patients only',
            selectOptions: [
                { label: 'Hgb ≥13 g/dL', points: 0 },
                { label: 'Hgb 12-12.9 g/dL', points: 1 },
                { label: 'Hgb 10-11.9 g/dL', points: 3 },
                { label: 'Hgb <10 g/dL', points: 6 },
            ],
        },
        {
            name: 'hgb_female',
            label: 'Hemoglobin (Women)',
            type: 'select',
            points: 0,
            description: 'For female patients only',
            selectOptions: [
                { label: 'Hgb ≥12 g/dL (or N/A — male)', points: 0 },
                { label: 'Hgb 10-11.9 g/dL', points: 1 },
                { label: 'Hgb <10 g/dL', points: 6 },
            ],
        },
        {
            name: 'sbp',
            label: 'Systolic Blood Pressure',
            type: 'select',
            points: 0,
            description: 'Lowest recorded SBP',
            selectOptions: [
                { label: 'SBP ≥110 mmHg', points: 0 },
                { label: 'SBP 100-109 mmHg', points: 1 },
                { label: 'SBP 90-99 mmHg', points: 2 },
                { label: 'SBP <90 mmHg', points: 3 },
            ],
        },
        {
            name: 'pulse',
            label: 'Pulse',
            type: 'select',
            points: 0,
            description: 'Heart rate',
            selectOptions: [
                { label: 'Pulse <100 bpm', points: 0 },
                { label: 'Pulse ≥100 bpm', points: 1 },
            ],
        },
        {
            name: 'melena',
            label: 'Melena',
            type: 'toggle',
            points: 1,
            description: 'Black, tarry stools',
        },
        {
            name: 'syncope',
            label: 'Syncope',
            type: 'toggle',
            points: 2,
            description: 'Loss of consciousness',
        },
        {
            name: 'liver',
            label: 'Hepatic Disease',
            type: 'toggle',
            points: 2,
            description: 'Known liver disease or clinical/lab evidence',
        },
        {
            name: 'chf',
            label: 'Heart Failure',
            type: 'toggle',
            points: 2,
            description: 'Known or clinical evidence of heart failure',
        },
    ],
    results: [
        {
            min: -Infinity,
            max: 1,
            label: 'GBS 0',
            risk: 'Very Low Risk',
            mortality: '<1% need intervention. Safe for outpatient EGD within 24-48h. No need for admission or urgent endoscopy.',
            colorVar: '--color-primary',
        },
        {
            min: 1,
            max: 2,
            label: 'GBS 1',
            risk: 'Low Risk',
            mortality: '~1% need intervention. Consider outpatient management in reliable patients with follow-up.',
            colorVar: '--color-primary',
        },
        {
            min: 2,
            max: 6,
            label: 'GBS 2-5',
            risk: 'Intermediate Risk',
            mortality: 'Admission recommended. Endoscopy within 24 hours.',
            colorVar: '--color-warning',
        },
        {
            min: 6,
            max: 12,
            label: 'GBS 6-11',
            risk: 'High Risk',
            mortality: 'Significant risk of intervention. Consider ICU admission. Urgent endoscopy.',
            colorVar: '--color-danger',
        },
        {
            min: 12,
            max: Infinity,
            label: 'GBS ≥12',
            risk: 'Very High Risk',
            mortality: 'High mortality risk. ICU admission. Emergent endoscopy. Consider MTP if actively bleeding.',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: 'GBS 0-1 = Low risk — can be safely discharged for outpatient EGD within 24-48 hours. Stanley et al. (Lancet 2009): GBS 0 patients had 0% need for intervention.',
    citations: [
        'Blatchford O, et al. A Risk Score to Predict Need for Treatment for Upper-Gastrointestinal Haemorrhage. Lancet. 2000;356(9238):1318-1321.',
        'Stanley AJ, et al. Outpatient Management of Patients with Low-Risk Upper-Gastrointestinal Haemorrhage: Multicentre Validation and Prospective Evaluation. Lancet. 2009;373(9657):42-47.',
        'Laine L, et al. ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding. Am J Gastroenterol. 2021;116(5):899-917.',
    ],
};
export const AIMS65_CALCULATOR = {
    id: 'aims65',
    title: 'AIMS65 Score',
    subtitle: 'Upper GI Bleed Mortality Prediction',
    description: 'AIMS65 predicts in-hospital mortality and ICU admission in patients with acute upper GI bleeding. More focused on mortality than GBS (which predicts intervention need). Score ≥2 = high risk.',
    fields: [
        {
            name: 'albumin',
            label: 'Albumin <3.0 g/dL',
            type: 'toggle',
            points: 1,
            description: 'A = Albumin',
        },
        {
            name: 'inr',
            label: 'INR >1.5',
            type: 'toggle',
            points: 1,
            description: 'I = INR',
        },
        {
            name: 'mental',
            label: 'Altered Mental Status',
            type: 'toggle',
            points: 1,
            description: 'M = Mental status (GCS <14, confusion, lethargy)',
        },
        {
            name: 'sbp',
            label: 'Systolic BP ≤90 mmHg',
            type: 'toggle',
            points: 1,
            description: 'S = Systolic blood pressure',
        },
        {
            name: 'age',
            label: 'Age ≥65 years',
            type: 'toggle',
            points: 1,
            description: '65 = Age threshold',
        },
    ],
    results: [
        {
            min: -Infinity,
            max: 1,
            label: 'AIMS65 = 0',
            risk: 'Low Risk',
            mortality: 'In-hospital mortality: 0.3%. Length of stay: ~3 days.',
            colorVar: '--color-primary',
        },
        {
            min: 1,
            max: 2,
            label: 'AIMS65 = 1',
            risk: 'Low-Moderate Risk',
            mortality: 'In-hospital mortality: 1.2%. Length of stay: ~4 days.',
            colorVar: '--color-primary',
        },
        {
            min: 2,
            max: 3,
            label: 'AIMS65 = 2',
            risk: 'Moderate-High Risk',
            mortality: 'In-hospital mortality: 5.3%. Consider ICU admission.',
            colorVar: '--color-warning',
        },
        {
            min: 3,
            max: 4,
            label: 'AIMS65 = 3',
            risk: 'High Risk',
            mortality: 'In-hospital mortality: 10.3%. ICU admission recommended.',
            colorVar: '--color-danger',
        },
        {
            min: 4,
            max: 5,
            label: 'AIMS65 = 4',
            risk: 'Very High Risk',
            mortality: 'In-hospital mortality: 16.5%. ICU admission mandatory.',
            colorVar: '--color-danger',
        },
        {
            min: 5,
            max: Infinity,
            label: 'AIMS65 = 5',
            risk: 'Critical Risk',
            mortality: 'In-hospital mortality: 24.5%. ICU admission mandatory. Consider goals of care discussion.',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: 'AIMS65 ≥2 = High risk for mortality and ICU need. Use GBS for intervention prediction, AIMS65 for mortality prediction. Both scores complement each other.',
    citations: [
        'Saltzman JR, et al. A Simple Risk Score Accurately Predicts In-Hospital Mortality, Length of Stay, and Cost in Acute Upper GI Bleeding. Gastrointest Endosc. 2011;74(6):1215-1224.',
        'Robertson M, et al. Risk Stratification in Acute Upper GI Bleeding: Comparison of the AIMS65 Score with the Glasgow-Blatchford Score. Gastrointest Endosc. 2016;83(6):1151-1160.',
        'Laine L, et al. ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding. Am J Gastroenterol. 2021;116(5):899-917.',
    ],
};
// =====================================================================
// LOWER GI BLEED — OAKLAND SCORE
// =====================================================================
// Oakland K, et al. Lancet Gastroenterol Hepatol. 2017;2(9):635-643.
// Externally validated 2020; ACG 2023 endorses Oakland ≤8 for safe outpatient.
export const OAKLAND_SCORE_CALCULATOR = {
    id: 'oakland-score',
    title: 'Oakland Score',
    subtitle: 'Lower GI Bleed — Safe Discharge Prediction',
    description: 'Predicts safe outpatient management in acute lower GI bleeding. Score ≤8 = 95% probability of safe discharge (no transfusion, intervention, rebleed, or 28-day mortality). 7 variables, externally validated, endorsed by ACG 2023.',
    fields: [
        { name: 'age', label: 'Age', type: 'select', points: 0, description: 'Patient age category', selectOptions: [
                { label: '<40 years', points: 0 },
                { label: '40-69 years', points: 1 },
                { label: '≥70 years', points: 2 },
            ] },
        { name: 'sex', label: 'Sex', type: 'select', points: 0, description: 'Biological sex', selectOptions: [
                { label: 'Female', points: 0 },
                { label: 'Male', points: 1 },
            ] },
        { name: 'prior-lgib', label: 'Previous LGIB admission', type: 'toggle', points: 1, description: 'Prior hospital admission for lower GI bleed' },
        { name: 'dre-blood', label: 'DRE findings: blood', type: 'toggle', points: 1, description: 'Blood on digital rectal exam (not just hemoccult positive)' },
        { name: 'hr', label: 'Heart rate', type: 'select', points: 0, description: 'Highest HR at presentation', selectOptions: [
                { label: '<70 bpm', points: 0 },
                { label: '70-89 bpm', points: 1 },
                { label: '90-109 bpm', points: 2 },
                { label: '≥110 bpm', points: 3 },
            ] },
        { name: 'sbp', label: 'Systolic BP', type: 'select', points: 0, description: 'Lowest SBP at presentation', selectOptions: [
                { label: '≥131 mmHg', points: 0 },
                { label: '121-130 mmHg', points: 2 },
                { label: '101-120 mmHg', points: 3 },
                { label: '91-100 mmHg', points: 4 },
                { label: '≤90 mmHg', points: 5 },
            ] },
        { name: 'hgb', label: 'Hemoglobin (g/dL)', type: 'select', points: 0, description: 'Admission hemoglobin', selectOptions: [
                { label: '≥16.0', points: 0 },
                { label: '14.0-15.9', points: 4 },
                { label: '13.0-13.9', points: 8 },
                { label: '12.0-12.9', points: 12 },
                { label: '10.0-11.9', points: 17 },
                { label: '7.0-9.9', points: 20 },
                { label: '<7.0', points: 22 },
            ] },
    ],
    results: [
        { min: -Infinity, max: 9, label: 'Score ≤8', risk: 'Safe for Outpatient Management', mortality: '95% probability of safe discharge (no transfusion, intervention, rebleed, or 28-day mortality). ACG 2023 endorses outpatient management.', colorVar: '--color-primary' },
        { min: 9, max: 16, label: 'Score 9-15', risk: 'Low-Moderate Risk', mortality: 'Admission recommended. Risk of adverse outcomes 15-30%. Monitor, type & screen, GI consult in AM.', colorVar: '--color-primary' },
        { min: 16, max: 25, label: 'Score 16-24', risk: 'Moderate-High Risk', mortality: 'Admission required. Risk of adverse outcomes 40-60%. Active resuscitation, type & cross, urgent GI consult.', colorVar: '--color-warning' },
        { min: 25, max: 31, label: 'Score 25-30', risk: 'High Risk', mortality: 'ICU/monitored bed. Risk of adverse outcomes 60-80%. Massive transfusion protocol considerations, urgent endoscopy/CT angiography.', colorVar: '--color-danger' },
        { min: 31, max: Infinity, label: 'Score ≥31', risk: 'Critical Risk', mortality: 'ICU mandatory. Risk of adverse outcomes >80%. Consider IR/surgery early; goals of care discussion appropriate.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Oakland ≤8 → safe outpatient management (ACG 2023). Score 9-15 typically admit but stable. Validated in >38,000 patients across multiple cohorts. Use AFTER initial resuscitation when vitals/labs are available.',
    citations: [
        'Oakland K, et al. Derivation and validation of a novel risk score for safe discharge after acute lower gastrointestinal bleeding: a modelling study. Lancet Gastroenterol Hepatol. 2017;2(9):635-643.',
        'Oakland K, et al. External validation of the Oakland score to assess safe hospital discharge among adult patients with acute lower GI bleeding. JAMA Netw Open. 2020;3(7):e209630.',
        'Sengupta N, et al. ACG Clinical Guideline: Management of Patients With Acute Lower Gastrointestinal Bleeding. Am J Gastroenterol. 2023;118(2):208-231.',
    ],
};
// =====================================================================
// COMMUNITY-ACQUIRED PNEUMONIA SEVERITY
// =====================================================================
// IDSA/ATS 2019 Guideline endorses both CURB-65 and PSI; SMART-COP for ICU prediction.
// Metlay JP, et al. Diagnosis and Treatment of Adults with CAP. Am J Respir Crit Care Med. 2019;200(7):e45-e67.
export const CURB_65_CALCULATOR = {
    id: 'curb-65',
    title: 'CURB-65',
    subtitle: 'CAP Severity & Disposition (BTS/IDSA)',
    description: 'Predicts 30-day mortality in community-acquired pneumonia using 5 simple variables. Score 0-1 = outpatient candidate; ≥2 = admit; ≥3 = ICU consideration. Derived from BTS 2003, endorsed by ATS/IDSA 2019.',
    fields: [
        { name: 'confusion', label: 'C — Confusion (new disorientation to person/place/time, or AMTS ≤8)', type: 'toggle', points: 1, description: 'New-onset confusion' },
        { name: 'urea', label: 'U — Urea >7 mmol/L (BUN >19 mg/dL)', type: 'toggle', points: 1, description: 'Elevated blood urea nitrogen' },
        { name: 'rr', label: 'R — Respiratory rate ≥30/min', type: 'toggle', points: 1, description: 'Tachypnea' },
        { name: 'bp', label: 'B — Blood pressure (SBP <90 OR DBP ≤60)', type: 'toggle', points: 1, description: 'Hypotension (either systolic or diastolic)' },
        { name: 'age65', label: '65 — Age ≥65 years', type: 'toggle', points: 1, description: 'Older age threshold' },
    ],
    results: [
        { min: -Infinity, max: 1, label: 'CURB-65 = 0', risk: 'Low Risk', mortality: '30-day mortality: 0.6%. Outpatient management appropriate (assuming able to tolerate PO, no hypoxia, social support).', colorVar: '--color-primary' },
        { min: 1, max: 2, label: 'CURB-65 = 1', risk: 'Low Risk', mortality: '30-day mortality: 2.7%. Outpatient management usually appropriate; consider short observation if any concerns.', colorVar: '--color-primary' },
        { min: 2, max: 3, label: 'CURB-65 = 2', risk: 'Moderate Risk', mortality: '30-day mortality: 6.8%. Admit to general ward; consider short stay if rapid clinical improvement.', colorVar: '--color-warning' },
        { min: 3, max: 4, label: 'CURB-65 = 3', risk: 'High Risk (Severe CAP)', mortality: '30-day mortality: 14.0%. Admit; consider ICU evaluation, especially if multiple physiologic derangements.', colorVar: '--color-danger' },
        { min: 4, max: 5, label: 'CURB-65 = 4', risk: 'Very High Risk', mortality: '30-day mortality: 27.8%. ICU admission strongly recommended.', colorVar: '--color-danger' },
        { min: 5, max: Infinity, label: 'CURB-65 = 5', risk: 'Critical Risk', mortality: '30-day mortality: 27.8% (combined ≥4 cohort up to 40%). ICU mandatory; goals of care discussion appropriate.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Simpler than PSI but less granular. Does NOT account for comorbidities or hypoxia — assess SpO2 and chronic disease burden independently. CRB-65 (without urea) usable in primary care. For ICU prediction, prefer SMART-COP.',
    citations: [
        'Lim WS, et al. Defining community acquired pneumonia severity on presentation to hospital: an international derivation and validation study. Thorax. 2003;58(5):377-382.',
        'Metlay JP, et al. Diagnosis and Treatment of Adults with Community-acquired Pneumonia. Official Clinical Practice Guideline of the ATS and IDSA. Am J Respir Crit Care Med. 2019;200(7):e45-e67.',
    ],
};
export const PSI_PORT_CALCULATOR = {
    id: 'psi-port',
    title: 'PSI / PORT Score',
    subtitle: 'Pneumonia Severity Index (Fine Score)',
    description: 'Stratifies CAP patients into 5 risk classes for 30-day mortality. More granular than CURB-65; accounts for age, comorbidities, exam, labs, and imaging. ATS/IDSA 2019 preferred severity tool. Class I-II = outpatient; Class III = brief observation; Class IV-V = admit.',
    fields: [
        { name: 'age', label: 'Age (years) — adds 1 point per year for men; subtract 10 for women', type: 'number', points: 0, valueIsPoints: true, unit: 'pts', description: 'Use raw age for men; (age - 10) for women' },
        { name: 'nursing-home', label: 'Nursing home resident', type: 'toggle', points: 10 },
        { name: 'neoplastic', label: 'Neoplastic disease (active cancer or within 1 year)', type: 'toggle', points: 30 },
        { name: 'liver', label: 'Liver disease (cirrhosis or chronic active hepatitis)', type: 'toggle', points: 20 },
        { name: 'chf', label: 'Congestive heart failure (clinical or echo evidence)', type: 'toggle', points: 10 },
        { name: 'cvd', label: 'Cerebrovascular disease (clinical stroke or TIA history)', type: 'toggle', points: 10 },
        { name: 'renal', label: 'Renal disease (chronic kidney disease or abnormal BUN/Cr)', type: 'toggle', points: 10 },
        { name: 'altered', label: 'Altered mental status', type: 'toggle', points: 20 },
        { name: 'rr30', label: 'Respiratory rate ≥30/min', type: 'toggle', points: 20 },
        { name: 'sbp90', label: 'Systolic BP <90 mmHg', type: 'toggle', points: 20 },
        { name: 'temp', label: 'Temperature <35°C or ≥40°C', type: 'toggle', points: 15 },
        { name: 'hr125', label: 'Heart rate ≥125/min', type: 'toggle', points: 10 },
        { name: 'ph', label: 'Arterial pH <7.35', type: 'toggle', points: 30 },
        { name: 'bun', label: 'BUN ≥30 mg/dL (10.7 mmol/L)', type: 'toggle', points: 20 },
        { name: 'na', label: 'Sodium <130 mmol/L', type: 'toggle', points: 20 },
        { name: 'glucose', label: 'Glucose ≥250 mg/dL (14 mmol/L)', type: 'toggle', points: 10 },
        { name: 'hct', label: 'Hematocrit <30%', type: 'toggle', points: 10 },
        { name: 'pao2', label: 'PaO2 <60 mmHg or SpO2 <90%', type: 'toggle', points: 10 },
        { name: 'effusion', label: 'Pleural effusion on imaging', type: 'toggle', points: 10 },
    ],
    results: [
        { min: -Infinity, max: 51, label: 'Class I (age <50, no comorbidities, normal exam)', risk: 'Very Low Risk', mortality: '30-day mortality: 0.1%. Outpatient management. Class I assignment requires manual screen: age <50, no listed comorbidity, no exam abnormalities — algorithmic score may misclassify.', colorVar: '--color-primary' },
        { min: 51, max: 71, label: 'Class II (≤70 points)', risk: 'Low Risk', mortality: '30-day mortality: 0.6%. Outpatient management.', colorVar: '--color-primary' },
        { min: 71, max: 91, label: 'Class III (71-90 points)', risk: 'Low-Moderate Risk', mortality: '30-day mortality: 2.8%. Brief observation or short admission. Outpatient acceptable if social support adequate.', colorVar: '--color-primary' },
        { min: 91, max: 131, label: 'Class IV (91-130 points)', risk: 'Moderate-High Risk', mortality: '30-day mortality: 8.2%. Admission recommended.', colorVar: '--color-warning' },
        { min: 131, max: Infinity, label: 'Class V (>130 points)', risk: 'High Risk', mortality: '30-day mortality: 29.2%. Admission; ICU evaluation strongly indicated.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'PSI is more granular and validated than CURB-65 — preferred by ATS/IDSA 2019 for disposition. NOTE: Class I requires manual screening (age <50, no comorbidities, no exam abnormalities); this calculator computes score-based class only. For severe-CAP/ICU decisions, prefer SMART-COP or IDSA major criteria.',
    citations: [
        'Fine MJ, et al. A prediction rule to identify low-risk patients with community-acquired pneumonia. N Engl J Med. 1997;336(4):243-250.',
        'Metlay JP, et al. ATS/IDSA Guideline. Am J Respir Crit Care Med. 2019;200(7):e45-e67.',
    ],
};
// =====================================================================
// TETANUS CALCULATORS
// =====================================================================
export const TET_PROPHYLAXIS_CALCULATOR = {
    id: 'tet-prophylaxis',
    title: 'Tetanus Prophylaxis Decision',
    subtitle: 'Wound-based Tdap/TIG recommendations',
    description: 'CDC/ACIP-based decision support for tetanus prophylaxis. Determines need for Tdap/Td vaccine and Tetanus Immune Globulin (TIG) based on wound type and vaccination history.',
    fields: [
        {
            name: 'wound-type',
            label: 'Wound Type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Clean, minor wound', points: 0 },
                { label: 'Tetanus-prone wound', points: 1 },
            ],
        },
        {
            name: 'vax-status',
            label: 'Vaccination History',
            type: 'select',
            points: 0,
            description: 'Documented prior tetanus-containing vaccines (Td, Tdap, DTaP, DTP)',
            selectOptions: [
                { label: 'Unknown or <3 doses', points: 0 },
                { label: '≥3 doses, last booster >10 years ago', points: 1 },
                { label: '≥3 doses, last booster 5-10 years ago', points: 2 },
                { label: '≥3 doses, last booster ≤5 years ago', points: 3 },
            ],
        },
        {
            name: 'immunocompromised',
            label: 'Immunocompromised?',
            type: 'select',
            points: 0,
            description: 'HIV (CD4 <200), transplant, chemotherapy, chronic steroids',
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Based on CDC/ACIP guidelines. Tetanus-prone: puncture, contaminated, >6h old, burns, crush, devitalized tissue.',
    citations: [
        'CDC. Epidemiology and Prevention of Vaccine-Preventable Diseases (Pink Book). 14th ed. 2021.',
        'ACIP. Prevention of Pertussis, Tetanus, and Diphtheria with Vaccines. MMWR 2018;67(RR-2).',
    ],
    computeResult: (values) => {
        const wound = values['wound-type'] || 0;
        const vax = values['vax-status'] || 0;
        const immunocomp = values['immunocompromised'] || 0;
        // Clean wound
        if (wound === 0) {
            if (vax === 0) {
                return {
                    value: 'Tdap',
                    label: 'Give Tdap/Td — TIG NOT needed',
                    description: '**Clean wound + <3 doses or unknown:**\n\n✅ **Give Tdap (or Td)**\n❌ **TIG NOT needed** for clean wounds\n\n**Next Steps:**\n• Patient needs to complete 3-dose primary series\n• Refer to PCP for doses 2 & 3\n\n**Tdap vs Td:** Tdap preferred if never received as adult',
                    colorVar: '--color-warning',
                };
            }
            if (vax === 1) {
                return {
                    value: 'Tdap',
                    label: 'Give Tdap/Td booster — TIG NOT needed',
                    description: '**Clean wound + ≥3 doses + >10 years since booster:**\n\n✅ **Give Tdap (or Td) booster**\n❌ **TIG NOT needed**\n\n**Rationale:** 10-year interval for boosters with clean wounds.',
                    colorVar: '--color-warning',
                };
            }
            // vax 2 or 3
            return {
                value: 'NONE',
                label: 'No prophylaxis needed',
                description: '**Clean wound + ≥3 doses + ≤10 years since booster:**\n\n❌ **No Tdap/Td needed**\n❌ **No TIG needed**\n\nPatient is adequately protected.\n\n**Standard wound care only.**',
                colorVar: '--color-primary',
            };
        }
        // Tetanus-prone wound
        if (wound === 1) {
            if (vax === 0) {
                const immunoNote = immunocomp === 1 ? '\n\n⚠️ **IMMUNOCOMPROMISED:** Lower threshold for TIG is appropriate. Some experts recommend TIG for ANY tetanus-prone wound in immunocompromised patients regardless of vaccination history.' : '';
                return {
                    value: 'TIG + Tdap',
                    label: 'Give BOTH TIG + Tdap at separate sites',
                    description: `**Tetanus-prone wound + <3 doses or unknown:**\n\n✅ **Give BOTH:**\n\n**1. TIG 250 units IM**\n• Provides immediate passive immunity\n\n**2. Tdap 0.5 mL IM**\n• Starts active immunity\n\n⚠️ **CRITICAL: Different injection sites!**\nUse opposite deltoids or deltoid + thigh.\nNEVER mix in same syringe.\n\n**Complete the series:** Refer to PCP for doses 2 & 3.${immunoNote}`,
                    colorVar: '--color-danger',
                };
            }
            if (vax === 1 || vax === 2) {
                // >5 years for tetanus-prone
                if (vax === 1) {
                    return {
                        value: 'Tdap',
                        label: 'Give Tdap/Td — TIG NOT needed',
                        description: '**Tetanus-prone wound + ≥3 doses + >5 years:**\n\n✅ **Give Tdap (or Td) booster**\n❌ **TIG NOT needed**\n\n**Note:** 5-year threshold for tetanus-prone wounds (vs 10 years for clean wounds).',
                        colorVar: '--color-warning',
                    };
                }
                // 5-10 years — still give booster for tetanus-prone
                return {
                    value: 'Tdap',
                    label: 'Give Tdap/Td — TIG NOT needed',
                    description: '**Tetanus-prone wound + ≥3 doses + 5-10 years:**\n\n✅ **Give Tdap (or Td) booster**\n❌ **TIG NOT needed**\n\n**Note:** More aggressive 5-year threshold for dirty/tetanus-prone wounds.',
                    colorVar: '--color-warning',
                };
            }
            // vax === 3 (≤5 years)
            if (immunocomp === 1) {
                return {
                    value: 'Consider TIG',
                    label: 'Protected — but consider TIG if immunocompromised',
                    description: '**Tetanus-prone wound + ≥3 doses + ≤5 years + IMMUNOCOMPROMISED:**\n\n⚠️ **Consider TIG** despite vaccination\n❌ **No Tdap needed**\n\nImmunocompromised patients may not mount adequate vaccine response. Some experts recommend TIG for tetanus-prone wounds regardless of vaccination status in:\n• Active chemotherapy\n• CD4 <200\n• High-dose steroids >2 weeks\n• Transplant recipients',
                    colorVar: '--color-warning',
                };
            }
            return {
                value: 'NONE',
                label: 'No prophylaxis needed',
                description: '**Tetanus-prone wound + ≥3 doses + ≤5 years:**\n\n❌ **No Tdap/Td needed**\n❌ **No TIG needed**\n\nPatient has adequate immunity from recent vaccination.\n\n**Focus on wound care:**\n• Thorough irrigation\n• Debridement of devitalized tissue\n• Consider antibiotics per wound type',
                colorVar: '--color-primary',
            };
        }
        return {
            value: '--',
            label: 'Select all fields',
            description: 'Complete all fields to generate recommendation.',
            colorVar: '--color-text-muted',
        };
    },
};
// =====================================================================
// RV ASSESSMENT (PRE-INTUBATION) CALCULATORS
// =====================================================================
export const RV_RISK_ASSESSMENT_CALCULATOR = {
    id: 'rv-risk-assessment',
    title: 'RV Risk Assessment',
    subtitle: 'Pre-intubation RV dysfunction risk',
    description: 'Systematic assessment of RV dysfunction risk before intubation. Identifies patients at high risk of peri-intubation cardiovascular collapse.',
    fields: [
        {
            name: 'presentation',
            label: 'Primary presentation',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Other / not listed', points: 0 },
                { label: 'Massive or submassive PE', points: 3 },
                { label: 'Known pulmonary hypertension', points: 3 },
                { label: 'RV infarction', points: 3 },
                { label: 'Severe COPD/ARDS', points: 2 },
                { label: 'Cardiomyopathy with RV involvement', points: 2 },
                { label: 'Decompensated CHF', points: 1 },
            ],
        },
        {
            name: 'jvd',
            label: 'JVD present?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 1 },
            ],
        },
        {
            name: 'hypotension',
            label: 'Hypotension (SBP <90)?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 2 },
            ],
        },
        {
            name: 'hypoxia',
            label: 'Severe hypoxemia (SpO₂ <88% on high-flow)?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes', points: 1 },
            ],
        },
        {
            name: 'ecg',
            label: 'ECG findings',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal or non-specific', points: 0 },
                { label: 'Right axis deviation, RBBB, or S1Q3T3', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Score ≥3: Perform bedside echo before intubation. Score ≥5: Extreme risk — strongly consider alternatives to RSI.',
    citations: [
        'EMCrit IBCC. Right Ventricular Failure. 2025.',
        'First10EM. Pulmonary Hypertension and RV Failure. 2023.',
    ],
    computeResult: (values) => {
        const score = Object.values(values).reduce((sum, v) => sum + (v || 0), 0);
        if (score >= 5) {
            return {
                value: score.toString(),
                label: 'EXTREME RISK — RV dysfunction highly likely',
                description: `**Score: ${score}**\n\n🚨 **EXTREME peri-intubation risk**\n\n**Before intubating:**\n• Perform POCUS (RV:LV ratio, TAPSE, D-sign)\n• Pre-optimize hemodynamics (SBP >120)\n• Have a vasopressor infusion running; push-dose pressors at bedside as a rescue\n• Consider awake intubation\n• Have inhaled pulmonary vasodilator ready\n\n**Strongly consider BiPAP** if able to avoid intubation.`,
                colorVar: '--color-danger',
            };
        }
        if (score >= 3) {
            return {
                value: score.toString(),
                label: 'HIGH RISK — perform echo before intubation',
                description: `**Score: ${score}**\n\n⚠️ **Elevated peri-intubation risk**\n\n**Perform bedside echo:**\n• RV:LV ratio\n• TAPSE\n• D-sign\n\nIf RV dysfunction confirmed, pre-optimize before intubation.`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: score.toString(),
            label: 'Lower risk — standard approach may be appropriate',
            description: `**Score: ${score}**\n\nRV dysfunction less likely but not excluded.\n\n**Still consider:**\n• Quick POCUS if time permits\n• Other causes of physiologically difficult airway (HOP killers)`,
            colorVar: '--color-primary',
        };
    },
};
export const RV_ECHO_INTERPRETER_CALCULATOR = {
    id: 'rv-echo-interpreter',
    title: 'RV Echo Interpreter',
    subtitle: 'Interpret bedside RV assessment',
    description: 'Interpret POCUS findings for RV dysfunction. Combines RV:LV ratio, TAPSE, and D-sign to stratify risk.',
    fields: [
        {
            name: 'rv-lv',
            label: 'RV:LV Ratio (A4C view)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal (<0.6)', points: 0 },
                { label: 'RV dilated (0.6-1.0)', points: 1 },
                { label: 'RV > LV (>1.0)', points: 3 },
            ],
        },
        {
            name: 'tapse',
            label: 'TAPSE (mm)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal (>17mm)', points: 0 },
                { label: 'Mild-moderate (10-17mm)', points: 1 },
                { label: 'Severe (<10mm)', points: 3 },
            ],
        },
        {
            name: 'd-sign',
            label: 'D-sign (PSAX view)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Absent — LV circular', points: 0 },
                { label: 'Present in diastole (volume overload)', points: 1 },
                { label: 'Present in systole + diastole (pressure overload)', points: 2 },
            ],
        },
        {
            name: 'mcconnell',
            label: "McConnell's Sign (A4C view)",
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Present — RV free wall akinesis with apical sparing', points: 2 },
            ],
        },
        {
            name: 'rv-wall',
            label: 'RV free wall thickness',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal (≤5mm) — likely ACUTE', points: 0 },
                { label: 'Thickened (>5mm) — CHRONIC', points: 0 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'RV > LV or TAPSE <10mm = severe dysfunction. McConnell\'s sign is specific (97%) for acute PE.',
    citations: [
        'POCUS 101. Cardiac Ultrasound Made Easy. 2024.',
        'McConnell MV, et al. Am J Cardiol. 1996.',
    ],
    computeResult: (values) => {
        const rvLv = values['rv-lv'] || 0;
        const tapse = values['tapse'] || 0;
        const dSign = values['d-sign'] || 0;
        const mcconnell = values['mcconnell'] || 0;
        const wall = values['rv-wall'] || 0;
        const score = rvLv + tapse + dSign + mcconnell;
        const chronicity = wall === 1 ? '**Chronic** (RV wall >5mm) — suggests long-standing pulmonary hypertension' : '**Acute** (normal RV wall) — suggests acute PE, acute RV infarct';
        if (rvLv === 3 || tapse === 3) {
            return {
                value: 'SEVERE',
                label: 'SEVERE RV dysfunction — EXTREME intubation risk',
                description: `**SEVERE RV Dysfunction**\n\n🚨 **EXTREME peri-intubation risk**\n\n**Findings:**\n${rvLv === 3 ? '• RV > LV (severe dilation)\n' : ''}${tapse === 3 ? '• TAPSE <10mm (severe dysfunction)\n' : ''}${dSign > 0 ? '• D-sign present\n' : ''}${mcconnell > 0 ? "• McConnell's sign (suggests PE)\n" : ''}\n**Chronicity:** ${chronicity}\n\n**Pre-intubation:**\n• Target SBP >120, MAP ~80\n• Vasopressor infusion running before induction; push-dose epi + vasopressin at bedside as a rescue\n• Consider awake intubation\n• Have inhaled pulmonary vasodilator ready`,
                colorVar: '--color-danger',
            };
        }
        if (score >= 2) {
            return {
                value: 'MODERATE',
                label: 'Moderate RV dysfunction — elevated risk',
                description: `**Moderate RV Dysfunction**\n\n⚠️ **Elevated peri-intubation risk**\n\n**Findings:**\n${rvLv === 1 ? '• RV dilated (approaching LV size)\n' : ''}${tapse === 1 ? '• TAPSE 10-17mm\n' : ''}${dSign > 0 ? '• D-sign present\n' : ''}${mcconnell > 0 ? "• McConnell's sign\n" : ''}\n**Chronicity:** ${chronicity}\n\n**Pre-intubation:**\n• Vasopressor infusion running before induction; push-dose at bedside as a rescue\n• BiPAP preoxygenation\n• Optimize before induction`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'NORMAL',
            label: 'RV function appears preserved',
            description: '**Normal RV Function**\n\nRV size and function appear preserved.\n\nStandard intubation approach is appropriate.\n\n**Still consider other HOP killers:**\n• Hypotension\n• Severe hypoxemia\n• Metabolic acidosis\n• Elevated ICP',
            colorVar: '--color-primary',
        };
    },
};
export const RV_TAPSE_CALCULATOR = {
    id: 'rv-tapse',
    title: 'TAPSE Guide',
    subtitle: 'Tricuspid Annular Plane Systolic Excursion',
    description: 'Quick reference for measuring and interpreting TAPSE — the best single measure of RV systolic function on bedside echo.',
    fields: [
        {
            name: 'tapse-mm',
            label: 'TAPSE measurement (mm)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '>20mm', points: 0 },
                { label: '17-20mm', points: 1 },
                { label: '14-17mm (mild dysfunction)', points: 2 },
                { label: '10-14mm (moderate dysfunction)', points: 3 },
                { label: '<10mm (severe dysfunction)', points: 4 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'TAPSE >17mm = normal. TAPSE <10mm = severe RV dysfunction.',
    citations: [
        'POCUS 101. TAPSE Made Easy. 2024.',
    ],
    computeResult: (values) => {
        const tapse = values['tapse-mm'] || 0;
        const technique = '**How to Measure TAPSE:**\n\n1. Obtain A4C view\n2. Place M-mode cursor through lateral tricuspid annulus\n3. Measure vertical distance annulus moves during systole\n4. Distance from trough to peak = TAPSE\n\n';
        if (tapse === 0 || tapse === 1) {
            return {
                value: 'NORMAL',
                label: 'Normal RV systolic function',
                description: technique + '**Interpretation: NORMAL**\n\nTAPSE ≥17mm indicates preserved RV systolic function.',
                colorVar: '--color-primary',
            };
        }
        if (tapse === 2) {
            return {
                value: 'MILD',
                label: 'Mild RV dysfunction',
                description: technique + '**Interpretation: MILD DYSFUNCTION**\n\nTAPSE 14-17mm\n\nMild reduction in RV systolic function. Consider pre-optimization before intubation.',
                colorVar: '--color-warning',
            };
        }
        if (tapse === 3) {
            return {
                value: 'MODERATE',
                label: 'Moderate RV dysfunction',
                description: technique + '**Interpretation: MODERATE DYSFUNCTION**\n\nTAPSE 10-14mm\n\nSignificant RV dysfunction. **Aggressive pre-optimization required before intubation.**',
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'SEVERE',
            label: 'Severe RV dysfunction — EXTREME risk',
            description: technique + '**Interpretation: SEVERE DYSFUNCTION**\n\nTAPSE <10mm\n\n🚨 **EXTREME peri-intubation risk**\n\nConsider:\n• Avoiding intubation (BiPAP)\n• Awake intubation\n• Full optimization before RSI',
            colorVar: '--color-danger',
        };
    },
};
export const HERN_MANNITOL_CALCULATOR = {
    id: 'hern-mannitol-dose',
    title: 'Mannitol Dosing',
    subtitle: 'ICP reduction',
    description: 'Calculate mannitol 20% dose for ICP reduction.',
    results: [],
    thresholdNote: '',
    citations: ['Cook AM, et al. Guidelines for the Acute Treatment of Cerebral Edema in Neurocritical Care Patients. Neurocrit Care. 2020;32(3):647-666.', 'Carney N, et al. Guidelines for the Management of Severe Traumatic Brain Injury, Fourth Edition. Neurosurgery. 2017;80(1):6-15.'],
    fields: [
        {
            name: 'weight',
            label: 'Patient weight',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '40-50 kg', points: 45 },
                { label: '50-60 kg', points: 55 },
                { label: '60-70 kg', points: 65 },
                { label: '70-80 kg', points: 75 },
                { label: '80-90 kg', points: 85 },
                { label: '90-100 kg', points: 95 },
                { label: '>100 kg', points: 100 },
            ],
        },
        {
            name: 'severity',
            label: 'Clinical severity',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Moderate (ICP elevation, responsive)', points: 5 },
                { label: 'Severe (herniation signs)', points: 10 },
            ],
        },
    ],
    computeResult(values) {
        const weight = values.weight || 70;
        const severity = values.severity || 5;
        const dosePerKg = severity >= 10 ? 1.0 : 0.5;
        const totalGrams = Math.round(weight * dosePerKg);
        const volumeML = Math.round(totalGrams * 5); // 20% = 0.2 g/mL = 5 mL/g
        return {
            value: `${totalGrams}g`,
            label: `Mannitol 20%: ${totalGrams}g (${volumeML} mL)`,
            description: `**Mannitol 20% Dosing**\n\n• **Dose:** ${dosePerKg} g/kg × ${weight} kg = **${totalGrams} g**\n• **Volume:** ${volumeML} mL of 20% mannitol\n• **Rate:** Over 15-20 minutes\n\n**Monitoring:**\n• Serum osmolality and osmolar gap (no hard cutoff; 320 mOsm/kg or gap 20-55 commonly used, Cook 2020)\n• Urine output (expect diuresis)\n• Blood pressure\n• Repeat q6h PRN (0.25-0.5 g/kg)\n\n**Onset:** 15-30 min | **Duration:** ~90 min`,
            colorVar: '--color-primary',
        };
    },
};
export const HERN_HTS_CALCULATOR = {
    id: 'hern-hts-dose',
    title: 'Hypertonic Saline Dosing',
    subtitle: 'ICP reduction',
    description: 'Calculate hypertonic saline dose for ICP reduction.',
    results: [],
    thresholdNote: '',
    citations: ['Shi J, et al. Hypertonic saline and mannitol in patients with traumatic brain injury: A systematic review and meta-analysis. Medicine. 2020;99(35):e21655.'],
    fields: [
        {
            name: 'weight',
            label: 'Patient weight',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '40-50 kg', points: 45 },
                { label: '50-60 kg', points: 55 },
                { label: '60-70 kg', points: 65 },
                { label: '70-80 kg', points: 75 },
                { label: '80-90 kg', points: 85 },
                { label: '90-100 kg', points: 95 },
                { label: '>100 kg', points: 100 },
            ],
        },
        {
            name: 'concentration',
            label: 'Available concentration',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '3% NaCl (peripheral OK)', points: 3 },
                { label: '23.4% NaCl (central line)', points: 23 },
            ],
        },
    ],
    computeResult(values) {
        const weight = values.weight || 70;
        const conc = values.concentration || 3;
        if (conc === 3) {
            const volumeML = Math.round(weight * 4); // ~4 mL/kg
            return {
                value: `${volumeML}mL`,
                label: `3% NaCl: ${volumeML} mL bolus`,
                description: `**Hypertonic Saline 3%**\n\n• **Dose:** 2-5 mL/kg × ${weight} kg ≈ **${volumeML} mL**\n• **Route:** Peripheral IV OK\n• **Rate:** Bolus over 10-20 min\n\n**Monitoring:**\n• Serum sodium (target 145-155)\n• Clinical response (pupils, motor)\n• May repeat\n\n**Onset:** 10-20 min | **Duration:** 60+ min\n\n**Advantage:** More sustained effect than mannitol`,
                colorVar: '--color-primary',
            };
        }
        return {
            value: '30mL',
            label: '23.4% NaCl: 30 mL via central line',
            description: `**Hypertonic Saline 23.4%**\n\n• **Dose:** 30 mL (standard dose)\n• **Route:** CENTRAL LINE ONLY\n• **Rate:** Bolus over 10-15 min\n\n**⚠️ MUST have central access**\n\n**Monitoring:**\n• Serum sodium\n• Clinical response\n• May repeat\n\n**Very concentrated — fast acting**`,
            colorVar: '--color-primary',
        };
    },
};
// =====================================================================
// ACUTE PANCREATITIS CALCULATORS
// =====================================================================
export const BISAP_CALCULATOR = {
    id: 'bisap',
    title: 'BISAP Score',
    subtitle: 'Bedside Index for Severity in Acute Pancreatitis',
    description: 'Predicts mortality risk in acute pancreatitis within 24 hours of presentation. Score ≥3 associated with 12-30% mortality. Validated by Wu et al. (2008) in >17,000 patients.',
    fields: [
        {
            name: 'bun',
            label: 'BUN >25 mg/dL',
            type: 'select',
            points: 0,
            description: 'Blood urea nitrogen greater than 25 mg/dL',
            selectOptions: [
                { label: 'No — BUN ≤25 mg/dL', points: 0 },
                { label: 'Yes — BUN >25 mg/dL', points: 1 },
            ],
        },
        {
            name: 'mental_status',
            label: 'Impaired Mental Status',
            type: 'select',
            points: 0,
            description: 'Glasgow Coma Scale <15',
            selectOptions: [
                { label: 'No — GCS 15 (alert and oriented)', points: 0 },
                { label: 'Yes — GCS <15', points: 1 },
            ],
        },
        {
            name: 'sirs',
            label: 'SIRS (≥2 criteria)',
            type: 'select',
            points: 0,
            description: 'Temp >38°C or <36°C, HR >90, RR >20 or PaCO₂ <32, WBC >12K or <4K',
            selectOptions: [
                { label: 'No — <2 SIRS criteria', points: 0 },
                { label: 'Yes — ≥2 SIRS criteria met', points: 1 },
            ],
        },
        {
            name: 'age',
            label: 'Age >60 years',
            type: 'select',
            points: 0,
            description: 'Patient age greater than 60',
            selectOptions: [
                { label: 'No — Age ≤60', points: 0 },
                { label: 'Yes — Age >60', points: 1 },
            ],
        },
        {
            name: 'effusion',
            label: 'Pleural Effusion',
            type: 'select',
            points: 0,
            description: 'Pleural effusion on imaging',
            selectOptions: [
                { label: 'No — No pleural effusion', points: 0 },
                { label: 'Yes — Pleural effusion present', points: 1 },
            ],
        },
    ],
    results: [
        {
            min: -Infinity,
            max: 1,
            label: 'BISAP 0',
            risk: 'Low Risk',
            mortality: 'Mortality <1%. Low risk for organ failure or necrotizing pancreatitis. Likely safe for floor admission.',
            colorVar: '--color-primary',
        },
        {
            min: 1,
            max: 2,
            label: 'BISAP 1',
            risk: 'Low Risk',
            mortality: 'Mortality ~1-2%. Low risk. Floor admission with monitoring.',
            colorVar: '--color-primary',
        },
        {
            min: 2,
            max: 3,
            label: 'BISAP 2',
            risk: 'Moderate Risk',
            mortality: 'Mortality ~2-5%. Intermediate risk. Consider step-down or closer monitoring.',
            colorVar: '--color-warning',
        },
        {
            min: 3,
            max: 4,
            label: 'BISAP 3',
            risk: 'High Risk',
            mortality: 'Mortality ~5-20%. High risk for organ failure. ICU or step-down. Serial reassessment.',
            colorVar: '--color-danger',
        },
        {
            min: 4,
            max: Infinity,
            label: 'BISAP 4-5',
            risk: 'Very High Risk',
            mortality: 'Mortality ~20-30%+. Very high risk for persistent organ failure and necrotizing pancreatitis. ICU admission. Early aggressive monitoring.',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: 'BISAP ≥3: 12-30% mortality. Strongly consider ICU admission, aggressive monitoring, and early GI/surgical consultation.',
    citations: [
        'Wu BU, et al. The early prediction of mortality in acute pancreatitis: a large population-based study. Gut. 2008;57(12):1698-1703.',
        'Papachristou GI, et al. Comparison of BISAP, Ranson, APACHE-II, and CTSI scores in predicting organ failure, complications, and mortality. Am J Gastroenterol. 2010;105(2):435-441.',
    ],
};
// -------------------------------------------------------------------
// QTc Calculator (Formula-Based — Bazett, Fridericia, Rautaharju)
// -------------------------------------------------------------------
export const QTC_CALCULATOR = {
    id: 'qtc-calculator',
    title: 'QTc Calculator',
    subtitle: 'Corrected QT Interval',
    description: 'Calculates corrected QT interval using Bazett, Fridericia, or Rautaharju formulas with sex-specific thresholds. Rautaharju recommended for ED use (ACEP Toxicology).',
    fields: [
        {
            name: 'qt-interval',
            label: 'QT Interval',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'ms',
            description: 'Measured QT interval in milliseconds',
        },
        {
            name: 'heart-rate',
            label: 'Heart Rate',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'bpm',
            description: 'Current heart rate',
        },
        {
            name: 'sex',
            label: 'Sex',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Male', points: 0 },
                { label: 'Female', points: 1 },
            ],
        },
        {
            name: 'formula',
            label: 'Formula',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Bazett (standard, overcorrects at high HR)', points: 0 },
                { label: 'Fridericia (FDA-preferred)', points: 1 },
                { label: 'Rautaharju (ACEP Tox — best for ED)', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'QTc >500 ms = 2\u20133\u00d7 increased risk of Torsades de Pointes. Multiple QT-prolonging drugs increase risk multiplicatively. Always check electrolytes (K+, Mg, Ca).',
    citations: [
        'Bazett HC. An Analysis of the Time-Relations of Electrocardiograms. Heart. 1920;7:353-370.',
        'Fridericia LS. Die Systolendauer im Elektrokardiogramm bei normalen Menschen und bei Herzkranken. Acta Med Scand. 1920;53:469-486.',
        'Rautaharju PM, et al. Reassessment of the use of heart rate correction formulas. J Electrocardiol. 2009;42(6):e21.',
        'Yates C, Manini AF. Utility of the Electrocardiogram in Drug Overdose and Poisoning. ACEP Toxicology Section. 2012.',
    ],
    computeResult: (values) => {
        const qt = values['qt-interval'] || 0;
        const hr = values['heart-rate'] || 0;
        const isFemale = (values['sex'] || 0) === 1;
        const formulaIdx = values['formula'] || 0;
        if (qt <= 0 || hr <= 0) {
            return {
                value: '--',
                label: 'Enter values',
                description: 'Enter QT interval and heart rate to calculate QTc.',
                colorVar: '--color-text-muted',
            };
        }
        const rr = 60 / hr; // RR interval in seconds
        let qtc;
        let formulaName;
        let formulaDetail;
        if (formulaIdx === 1) {
            // Fridericia: QTc = QT / RR^(1/3)
            qtc = qt / Math.pow(rr, 1 / 3);
            formulaName = 'Fridericia';
            formulaDetail = `QT / \u00b3\u221aRR = ${qt} / ${Math.pow(rr, 1 / 3).toFixed(3)}`;
        }
        else if (formulaIdx === 2) {
            // Rautaharju: QTc = QT \u00d7 (120 + HR) / 180
            qtc = qt * (120 + hr) / 180;
            formulaName = 'Rautaharju';
            formulaDetail = `QT \u00d7 (120 + HR) / 180 = ${qt} \u00d7 ${120 + hr} / 180`;
        }
        else {
            // Bazett: QTc = QT / \u221aRR
            qtc = qt / Math.sqrt(rr);
            formulaName = 'Bazett';
            formulaDetail = `QT / \u221aRR = ${qt} / ${Math.sqrt(rr).toFixed(3)}`;
        }
        const qtcRounded = Math.round(qtc);
        const normalMax = isFemale ? 450 : 440;
        const sexLabel = isFemale ? 'Female' : 'Male';
        let label;
        let colorVar;
        let riskNote;
        if (qtcRounded > 500) {
            label = 'HIGH TdP RISK';
            colorVar = '--color-danger';
            riskNote = `QTc >500 ms \u2014 2\u20133\u00d7 increased risk of Torsades de Pointes. Discontinue QT-prolonging drugs. Correct K+ >4.5, Mg >2.0.`;
        }
        else if (qtcRounded > normalMax) {
            label = 'Prolonged';
            colorVar = '--color-warning';
            riskNote = `QTc ${normalMax + 1}\u2013500 ms (${sexLabel}) \u2014 prolonged. Review medications and electrolytes. Monitor closely.`;
        }
        else {
            label = 'Normal';
            colorVar = '--color-primary';
            riskNote = `QTc \u2264${normalMax} ms (${sexLabel}) \u2014 within normal limits.`;
        }
        return {
            value: `${qtcRounded} ms`,
            label: `${label} (${formulaName})`,
            description: `${formulaDetail}\n\n${riskNote}\n\nRR interval: ${rr.toFixed(3)} s | HR: ${hr} bpm\nNormal \u2264${normalMax} ms (${sexLabel}) | High risk >500 ms`,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// CT Decision Support Calculators
// -------------------------------------------------------------------
export const CANADIAN_CT_HEAD_CALCULATOR = {
    id: 'canadian-ct-head',
    title: 'Canadian CT Head Rule',
    subtitle: 'Minor Head Injury Decision Rule',
    description: 'For adults (≥16) with minor head injury (GCS 13-15) and witnessed LOC, definite amnesia, or witnessed disorientation within 24h. Exclusions: age <16, GCS <13, anticoagulation, bleeding disorder, seizure prior to assessment, obvious open skull fracture.',
    fields: [
        { name: 'gcs-2h', label: 'GCS < 15 at 2 hours post-injury', type: 'toggle', points: 5 },
        { name: 'skull-fx', label: 'Suspected open or depressed skull fracture', type: 'toggle', points: 5 },
        { name: 'basal-fx', label: 'Signs of basal skull fracture', type: 'toggle', points: 5, description: 'Hemotympanum, raccoon eyes, CSF otorrhea/rhinorrhea, Battle sign' },
        { name: 'vomiting', label: 'Vomiting ≥ 2 episodes', type: 'toggle', points: 5 },
        { name: 'age65', label: 'Age ≥ 65 years', type: 'toggle', points: 5 },
        { name: 'amnesia', label: 'Retrograde amnesia ≥ 30 min before impact', type: 'toggle', points: 1 },
        { name: 'mechanism', label: 'Dangerous mechanism', type: 'toggle', points: 1, description: 'Pedestrian struck, ejected from vehicle, fall >3 ft or >5 stairs' },
    ],
    results: [
        { min: -Infinity, max: 1, label: 'Low Risk', risk: 'No high/medium-risk criteria', mortality: 'CT not indicated. 98.4% sensitive for clinically important brain injury.', colorVar: '--color-decision-active' },
        { min: 1, max: 5, label: 'Medium Risk', risk: 'Medium-risk criteria present', mortality: 'CT recommended — risk of brain injury on CT.', colorVar: '--color-warning' },
        { min: 5, max: Infinity, label: 'High Risk', risk: 'High-risk criteria present', mortality: 'CT required — risk of neurosurgical intervention. 100% sensitivity.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Items 1-5 = high-risk (5 pts each, for neurosurgical intervention). Items 6-7 = medium-risk (1 pt each, for brain injury on CT). Any high-risk = CT required. Any medium-risk = CT recommended.',
    citations: [
        'Stiell IG, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357:1391-1396. PMID: 11356436.',
        'Stiell IG, et al. Comparison of the Canadian CT Head Rule and the New Orleans Criteria. JAMA. 2005;294:1511-1518.',
    ],
};
export const WELLS_PE_CALCULATOR = {
    id: 'wells-pe',
    title: 'Wells PE Score',
    subtitle: 'Pulmonary Embolism Pre-Test Probability',
    description: 'Clinical prediction model for PE probability. Use two-level interpretation: ≤4 = PE unlikely (D-dimer), >4 = PE likely (CTPA).',
    fields: [
        { name: 'dvt-signs', label: 'Clinical signs/symptoms of DVT', type: 'toggle', points: 3, description: 'Leg swelling, pain with palpation of deep veins' },
        { name: 'pe-likely', label: 'PE is #1 diagnosis or equally likely', type: 'toggle', points: 3 },
        { name: 'hr100', label: 'Heart rate > 100 bpm', type: 'toggle', points: 1.5 },
        { name: 'immobilization', label: 'Immobilization ≥ 3 days or surgery in prior 4 weeks', type: 'toggle', points: 1.5 },
        { name: 'prior-vte', label: 'Previous PE or DVT', type: 'toggle', points: 1.5 },
        { name: 'hemoptysis', label: 'Hemoptysis', type: 'toggle', points: 1 },
        { name: 'malignancy', label: 'Active malignancy', type: 'toggle', points: 1, description: 'Treatment within 6 months or palliative' },
    ],
    results: [
        { min: -Infinity, max: 4.5, label: 'PE Unlikely', risk: 'Score ≤ 4', mortality: 'Proceed to D-dimer (age-adjusted if over 50); PERC first if gestalt also low. Negative D-dimer excludes PE. About 7.8% of patients in this group had PE (Wells 2000).', colorVar: '--color-decision-active' },
        { min: 4.5, max: Infinity, label: 'PE Likely', risk: 'Score > 4', mortality: 'Proceed directly to CTPA (V/Q if contrast contraindicated). Do NOT use PERC or D-dimer to rule out.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Two-level: Score ≤ 4 = PE unlikely (proceed to D-dimer). Score > 4 = PE likely (proceed to CTPA). Do NOT use PERC or D-dimer in high pre-test probability.',
    citations: [
        'Wells PS, et al. Derivation of a simple clinical model to categorize patients probability of pulmonary embolism. Thromb Haemost. 2000;83:416-420. PMID: 10744147.',
    ],
};
export const PERC_RULE_CALCULATOR = {
    id: 'perc-rule',
    title: 'PERC Rule',
    subtitle: 'PE Rule-Out Criteria',
    description: 'Use ONLY when pre-test probability is LOW (gestalt <15% or Wells ≤4). ALL 8 criteria must be MET (checked) to rule out PE without D-dimer. A score of 8 = PE ruled out.',
    fields: [
        { name: 'age50', label: 'Age < 50 years', type: 'toggle', points: 1 },
        { name: 'hr100', label: 'Heart rate < 100 bpm', type: 'toggle', points: 1 },
        { name: 'spo2', label: 'SpO₂ ≥ 95% on room air', type: 'toggle', points: 1 },
        { name: 'hemoptysis', label: 'No hemoptysis', type: 'toggle', points: 1 },
        { name: 'estrogen', label: 'No estrogen use (OCPs, HRT)', type: 'toggle', points: 1 },
        { name: 'prior-vte', label: 'No prior DVT or PE', type: 'toggle', points: 1 },
        { name: 'leg-swell', label: 'No unilateral leg swelling', type: 'toggle', points: 1 },
        { name: 'surgery', label: 'No surgery/trauma requiring hospitalization in 4 weeks', type: 'toggle', points: 1 },
    ],
    results: [
        { min: 8, max: Infinity, label: 'PERC Negative', risk: 'PE Ruled Out', mortality: 'All 8 criteria met. No further testing needed in low pre-test probability.', colorVar: '--color-decision-active' },
        { min: -Infinity, max: 8, label: 'PERC Positive', risk: 'Cannot Rule Out PE', mortality: 'One or more criteria NOT met. Proceed to D-dimer.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'ALL 8 criteria must be met (score = 8) to rule out PE. Apply ONLY in low pre-test probability patients (gestalt <15%). Sensitivity ~97.4%.',
    citations: [
        'Kline JA, et al. Clinical criteria to prevent unnecessary diagnostic testing in ED patients with suspected PE. J Thromb Haemost. 2004;2:1247-1255. PMID: 15304025.',
    ],
};
export const REVISED_GENEVA_CALCULATOR = {
    id: 'revised-geneva',
    title: 'Revised Geneva Score',
    subtitle: 'PE Pre-Test Probability (fully objective)',
    description: 'Objective clinical prediction model for PE. Requires NO gestalt judgment (unlike Wells), so it is reproducible between clinicians. Use three-level interpretation.',
    fields: [
        { name: 'age65', label: 'Age > 65 years', type: 'toggle', points: 1 },
        { name: 'prior-vte', label: 'Previous DVT or PE', type: 'toggle', points: 3 },
        { name: 'surgery-fracture', label: 'Surgery (general anesthesia) or lower-limb fracture within 1 month', type: 'toggle', points: 2 },
        { name: 'malignancy', label: 'Active malignancy (solid or hematologic, currently active or cured < 1 year)', type: 'toggle', points: 2 },
        { name: 'unilateral-leg-pain', label: 'Unilateral lower-limb pain', type: 'toggle', points: 3 },
        { name: 'hemoptysis', label: 'Hemoptysis', type: 'toggle', points: 2 },
        { name: 'leg-exam', label: 'Pain on deep vein palpation AND unilateral edema', type: 'toggle', points: 4 },
        { name: 'hr', label: 'Heart rate', type: 'select', points: 0, selectOptions: [
                { label: '< 75 bpm', points: 0 },
                { label: '75 - 94 bpm', points: 3 },
                { label: '≥ 95 bpm', points: 5 },
            ] },
    ],
    results: [
        { min: -Infinity, max: 4, label: 'Low Risk', risk: 'PE unlikely (~8% prevalence)', mortality: 'Score 0-3. Proceed to D-dimer (age-adjusted). Consider PERC if gestalt also low.', colorVar: '--color-decision-active' },
        { min: 4, max: 11, label: 'Intermediate Risk', risk: 'PE possible (~28% prevalence)', mortality: 'Score 4-10. Proceed to D-dimer; if positive, CTPA.', colorVar: '--color-warning' },
        { min: 11, max: Infinity, label: 'High Risk', risk: 'PE likely (~74% prevalence)', mortality: 'Score ≥ 11. Proceed directly to CTPA. Do NOT use D-dimer.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Three-level: 0-3 Low, 4-10 Intermediate, ≥11 High. Fully objective alternative to Wells (no "PE most likely diagnosis" judgment call). Two-level option: ≤5 unlikely, ≥6 likely. Do NOT use D-dimer in high pre-test probability.',
    citations: [
        'Le Gal G, et al. Prediction of pulmonary embolism in the emergency department: the revised Geneva score. Ann Intern Med. 2006;144:165-171. PMID: 16461960.',
    ],
};
// -------------------------------------------------------------------
// Pediatric Trauma Calculators
// -------------------------------------------------------------------
export const BROSELOW_WEIGHT_CALCULATOR = {
    id: 'broselow-weight',
    title: 'Broselow Weight Estimation',
    subtitle: 'Pediatric Weight & Equipment Sizing',
    description: 'Estimate pediatric weight from length. Includes ETT size, defibrillation energy, and fluid bolus calculations.',
    fields: [
        { name: 'length', label: 'Length (cm)', type: 'number', points: 0, valueIsPoints: true, unit: 'cm', description: 'Measure crown-to-heel length' },
    ],
    results: [],
    thresholdNote: 'Broselow tape zones. Formula backup: Weight (kg) = (Age + 4) × 2 for ages 1-10.',
    citations: ['Broselow J, Luten R. The Broselow Tape. Pediatr Emerg Care. 2008.'],
    computeResult: (values) => {
        const length = values['length'] || 0;
        if (length < 46)
            return { value: '—', label: 'Too Small', description: 'Length below Broselow range. Use actual weight.', colorVar: '--color-warning' };
        let zone = '', weight = 0, ettSize = '', ettDepth = '', defib = 0, fluidBolus = 0;
        if (length >= 46 && length < 60) {
            zone = 'Gray';
            weight = 3;
            ettSize = '3.0 uncuffed';
            ettDepth = '9 cm';
            defib = 6;
        }
        else if (length >= 60 && length < 70) {
            zone = 'Pink';
            weight = 6;
            ettSize = '3.5 uncuffed';
            ettDepth = '10 cm';
            defib = 12;
        }
        else if (length >= 70 && length < 80) {
            zone = 'Red';
            weight = 8;
            ettSize = '4.0 cuffed';
            ettDepth = '11 cm';
            defib = 16;
        }
        else if (length >= 80 && length < 90) {
            zone = 'Purple';
            weight = 10;
            ettSize = '4.5 cuffed';
            ettDepth = '12 cm';
            defib = 20;
        }
        else if (length >= 90 && length < 100) {
            zone = 'Yellow';
            weight = 12;
            ettSize = '4.5 cuffed';
            ettDepth = '13 cm';
            defib = 24;
        }
        else if (length >= 100 && length < 110) {
            zone = 'White';
            weight = 14;
            ettSize = '5.0 cuffed';
            ettDepth = '14 cm';
            defib = 28;
        }
        else if (length >= 110 && length < 120) {
            zone = 'Blue';
            weight = 18;
            ettSize = '5.5 cuffed';
            ettDepth = '15 cm';
            defib = 36;
        }
        else if (length >= 120 && length < 130) {
            zone = 'Orange';
            weight = 22;
            ettSize = '5.5 cuffed';
            ettDepth = '16 cm';
            defib = 44;
        }
        else if (length >= 130 && length < 140) {
            zone = 'Green';
            weight = 28;
            ettSize = '6.0 cuffed';
            ettDepth = '17 cm';
            defib = 56;
        }
        else {
            zone = 'Adult';
            weight = 36;
            ettSize = '6.5-7.0 cuffed';
            ettDepth = '18-21 cm';
            defib = 72;
        }
        fluidBolus = weight * 20;
        return {
            value: `${weight} kg`,
            label: `${zone} Zone`,
            description: `**Estimated Weight:** ${weight} kg\n\n**Airway:**\n• ETT Size: ${ettSize}\n• ETT Depth: ${ettDepth} (lip)\n• LMA: ${weight < 10 ? '1.5' : weight < 20 ? '2.0' : '2.5'}\n\n**Resuscitation:**\n• Defib: ${defib} J (2 J/kg)\n• Fluid Bolus: ${fluidBolus} mL (20 mL/kg)\n• Blood: ${weight * 10} mL (10 mL/kg)\n\n**Medications:**\n• Epi: ${(weight * 0.01).toFixed(2)} mg (0.01 mg/kg)\n• Atropine: ${Math.min(Math.max(weight * 0.02, 0.1), 0.5).toFixed(2)} mg (0.02 mg/kg, minimum 0.1 mg, maximum 0.5 mg)`,
            colorVar: '--color-primary',
        };
    },
};
export const PECARN_HEAD_CT_CALCULATOR = {
    id: 'pecarn-head-ct',
    title: 'PECARN Head CT Rule',
    subtitle: 'Pediatric Head Injury Decision',
    description: 'Identifies children at very low risk for clinically-important TBI who do not require CT. 99.9% sensitive for ciTBI.',
    fields: [
        { name: 'age-group', label: 'Age Group', type: 'select', points: 0, selectOptions: [
                { label: '< 2 years', points: 1 },
                { label: '≥ 2 years', points: 2 },
            ] },
        { name: 'gcs-14', label: 'GCS < 15 (or < 14 if age < 1 year)', type: 'toggle', points: 10 },
        { name: 'altered-mental', label: 'Altered mental status (agitation, somnolence, repetitive questions, slow response)', type: 'toggle', points: 10 },
        { name: 'skull-fx', label: 'Palpable skull fracture (< 2y) OR signs of basilar skull fracture (≥ 2y)', type: 'toggle', points: 10 },
        { name: 'loc', label: 'Loss of consciousness ≥ 5 seconds', type: 'toggle', points: 5 },
        { name: 'severe-mechanism', label: 'Severe mechanism (MVC ejection, death in crash, rollover, pedestrian/bike vs car, fall > 3 ft if < 2y or > 5 ft if ≥ 2y, head struck by high-impact object)', type: 'toggle', points: 5 },
        { name: 'severe-headache', label: 'Severe headache (≥ 2y only)', type: 'toggle', points: 5 },
        { name: 'vomiting', label: 'Vomiting (any if < 2y, > 1 episode if ≥ 2y)', type: 'toggle', points: 5 },
        { name: 'hematoma', label: 'Scalp hematoma (occipital/parietal/temporal if < 2y, or "not acting normally" per parent)', type: 'toggle', points: 5 },
    ],
    results: [],
    thresholdNote: 'High-risk criteria (GCS, altered, skull fx) → CT recommended. Intermediate-risk → Observe vs CT based on clinical factors. No criteria → CT not recommended.',
    citations: ['Kuppermann N, et al. PECARN. Lancet. 2009;374:1160-1170. PMID: 19758692.'],
    computeResult: (values) => {
        const highRisk = (values['gcs-14'] || 0) >= 10 || (values['altered-mental'] || 0) >= 10 || (values['skull-fx'] || 0) >= 10;
        const intermediateRisk = (values['loc'] || 0) >= 5 || (values['severe-mechanism'] || 0) >= 5 ||
            (values['severe-headache'] || 0) >= 5 || (values['vomiting'] || 0) >= 5 || (values['hematoma'] || 0) >= 5;
        if (highRisk) {
            return { value: 'CT Recommended', label: 'High Risk', description: '**ciTBI risk: 4.4%**\n\nOne or more high-risk criteria present:\n• GCS < 15\n• Altered mental status\n• Palpable skull fracture (< 2y) or basilar skull fracture signs (≥ 2y)\n\n**Recommendation:** CT head indicated.', colorVar: '--color-danger' };
        }
        else if (intermediateRisk) {
            return { value: 'Observation vs CT', label: 'Intermediate Risk', description: '**ciTBI risk: 0.9%**\n\nIntermediate-risk criteria present. Consider:\n• Physician experience\n• Multiple findings vs isolated\n• Worsening symptoms\n• Age < 3 months\n• Parental preference\n\n**Options:**\n• CT head, OR\n• Observation 4-6 hours with re-evaluation', colorVar: '--color-warning' };
        }
        else {
            return { value: 'CT Not Recommended', label: 'Very Low Risk', description: '**ciTBI risk: < 0.02%**\n\nNo high or intermediate risk criteria.\n\n**Recommendation:** CT not recommended. Discharge with head injury instructions.\n\n**Return if:**\n• Persistent vomiting\n• Worsening headache\n• Behavioral changes\n• Difficulty walking/talking', colorVar: '--color-decision-active' };
        }
    },
};
export const PEDS_BLOOD_VOLUME_CALCULATOR = {
    id: 'peds-blood-volume',
    title: 'Pediatric Blood Volume',
    subtitle: 'Estimated Blood Volume & Hemorrhage Class',
    description: 'Calculate estimated blood volume and transfusion thresholds for pediatric trauma.',
    fields: [
        { name: 'weight', label: 'Weight (kg)', type: 'number', points: 0, valueIsPoints: true, unit: 'kg' },
        { name: 'age', label: 'Age Group', type: 'select', points: 0, selectOptions: [
                { label: 'Preterm neonate', points: 90 },
                { label: 'Term neonate', points: 85 },
                { label: 'Infant (1-12 mo)', points: 80 },
                { label: 'Child (1-12 y)', points: 75 },
                { label: 'Adolescent', points: 70 },
            ] },
    ],
    results: [],
    thresholdNote: 'Blood volume varies by age. Transfuse at 10 mL/kg pRBCs. Consider MTP after 40 mL/kg.',
    citations: ['ATLS 10th Edition. American College of Surgeons.'],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        const mlPerKg = values['age'] || 75;
        const ebv = weight * mlPerKg;
        return {
            value: `${ebv} mL`,
            label: 'Estimated Blood Volume',
            description: `**Blood Volume:** ${ebv} mL (${mlPerKg} mL/kg)\n\n**Hemorrhage Classes:**\n• Class I (< 15%): < ${Math.round(ebv * 0.15)} mL\n• Class II (15-30%): ${Math.round(ebv * 0.15)}-${Math.round(ebv * 0.30)} mL\n• Class III (30-40%): ${Math.round(ebv * 0.30)}-${Math.round(ebv * 0.40)} mL\n• Class IV (> 40%): > ${Math.round(ebv * 0.40)} mL\n\n**Transfusion:**\n• pRBC: 10 mL/kg = ${weight * 10} mL\n• FFP: 10-15 mL/kg = ${weight * 10}-${weight * 15} mL\n• Platelets: 10 mL/kg = ${weight * 10} mL\n• TXA: 15 mg/kg = ${weight * 15} mg (if < 3h from injury)`,
            colorVar: '--color-primary',
        };
    },
};
export const STI_CDC_REGIMENS_CALCULATOR = {
    id: 'sti-cdc-regimens',
    title: 'CDC STI Regimens',
    subtitle: 'Quick Reference 2021',
    description: 'Quick reference for CDC-recommended STI treatment regimens. Select pathogen for first-line and alternative treatments.',
    fields: [
        { name: 'pathogen', label: 'Pathogen/Condition', type: 'select', points: 0, selectOptions: [
                { label: 'Gonorrhea (uncomplicated)', points: 1 },
                { label: 'Chlamydia', points: 2 },
                { label: 'Trichomonas', points: 3 },
                { label: 'Bacterial Vaginosis', points: 4 },
                { label: 'HSV (Genital)', points: 5 },
                { label: 'Syphilis (Primary/Secondary)', points: 6 },
                { label: 'Syphilis (Late Latent)', points: 7 },
                { label: 'Mycoplasma genitalium', points: 8 },
                { label: 'Chancroid', points: 9 },
                { label: 'LGV', points: 10 },
            ] },
    ],
    results: [],
    thresholdNote: 'CDC guidelines updated 2021. DoxyPEP added 2024 for MSM/TGW.',
    citations: ['CDC STI Treatment Guidelines. 2021.'],
    computeResult: (values) => {
        const p = values['pathogen'] || 1;
        const regimens = {
            1: { first: 'Ceftriaxone 500mg IM × 1 (if ≥150kg: 1g)', alt: 'Gentamicin 240mg IM + Azithromycin 2g PO (cephalosporin allergy)', notes: 'Azithromycin no longer added routinely. Weight-based dosing ≥150kg. Pregnant with cephalosporin allergy: consult an infectious disease specialist or STD clinical expert; use gentamicin with caution.' },
            2: { first: 'Doxycycline 100mg PO BID × 7d', alt: 'Azithromycin 1g PO × 1', notes: 'Doxy preferred for better efficacy. Azithromycin if pregnancy or compliance concern.' },
            3: { first: 'Women: metronidazole 500mg PO BID × 7d. Men: metronidazole 2g PO × 1', alt: 'Tinidazole 2g PO × 1 (avoid in pregnancy)', notes: 'Alcohol restriction during metronidazole is NOT evidence-based. Treat partners.' },
            4: { first: 'Metronidazole 500mg PO BID × 7d', alt: 'Metronidazole gel 0.75% intravaginally daily × 5d or Clindamycin cream 2% intravaginally QHS × 7d', notes: 'Partner treatment traditionally not recommended but 2025 RCT shows benefit (reduces recurrence 35% vs 63%).' },
            5: { first: 'Valacyclovir 1g PO BID × 7-10d (primary) or × 3d (recurrent)', alt: 'Acyclovir 400mg PO TID × 7-10d or Famciclovir 250mg PO TID × 7-10d', notes: 'All antivirals equivalent efficacy. Safe in pregnancy.' },
            6: { first: 'Benzathine PCN G 2.4 million units IM × 1', alt: 'Doxycycline 100mg PO BID × 14d (non-pregnant only)', notes: 'PCN is ONLY option in pregnancy. Jarisch-Herxheimer reaction common.' },
            7: { first: 'Benzathine PCN G 2.4 million units IM weekly × 3 doses', alt: 'Doxycycline 100mg PO BID × 28d (non-pregnant only)', notes: 'Late latent = >1 year or unknown duration. Requires 3 weekly injections.' },
            8: { first: 'Doxycycline 100mg PO BID × 7d, then Moxifloxacin 400mg PO daily × 7d if persistent', alt: 'Azithromycin 1g × 1, then 500mg daily × 3d (resistance emerging)', notes: 'Macrolide resistance increasing. Test of cure at 21 days recommended.' },
            9: { first: 'Azithromycin 1g PO × 1', alt: 'Ceftriaxone 250mg IM × 1 or Ciprofloxacin 500mg PO BID × 3d', notes: 'Rare in US. Painful ulcer with inguinal adenopathy. H. ducreyi.' },
            10: { first: 'Doxycycline 100mg PO BID × 21 days', alt: 'Erythromycin 500mg PO QID × 21d or Azithromycin 1g weekly × 3 weeks', notes: 'LGV = Chlamydia serovars L1-L3. Causes severe proctitis in MSM. Extended treatment required.' },
        };
        const r = regimens[p];
        return { value: 'Regimen', label: getPathogenName(p), description: `**First-Line:**\n${r.first}\n\n**Alternative:**\n${r.alt}\n\n**Notes:** ${r.notes}`, colorVar: '--color-primary' };
    },
};
function getPathogenName(p) {
    const names = { 1: 'Gonorrhea', 2: 'Chlamydia', 3: 'Trichomonas', 4: 'BV', 5: 'HSV', 6: 'Syphilis (Early)', 7: 'Syphilis (Late)', 8: 'M. genitalium', 9: 'Chancroid', 10: 'LGV' };
    return names[p] || 'Unknown';
}
export const STI_PREGNANCY_SAFETY_CALCULATOR = {
    id: 'sti-pregnancy-safety',
    title: 'STI Meds in Pregnancy',
    subtitle: 'Safety Reference',
    description: 'Quick reference for STI medication safety in pregnancy.',
    fields: [
        { name: 'med', label: 'Medication', type: 'select', points: 0, selectOptions: [
                { label: 'Ceftriaxone', points: 1 },
                { label: 'Azithromycin', points: 2 },
                { label: 'Doxycycline', points: 3 },
                { label: 'Metronidazole', points: 4 },
                { label: 'Penicillin G (Benzathine)', points: 5 },
                { label: 'Valacyclovir/Acyclovir', points: 6 },
                { label: 'Ciprofloxacin/Levofloxacin', points: 7 },
                { label: 'Gentamicin', points: 8 },
            ] },
    ],
    results: [],
    thresholdNote: 'When in doubt, consult pharmacy or MFM.',
    citations: ['CDC STI Treatment Guidelines. 2021.', 'ACOG Committee Opinion. 2024.'],
    computeResult: (values) => {
        const med = values['med'] || 1;
        const safety = {
            1: { status: 'SAFE', notes: 'Ceftriaxone is first-line for gonorrhea in pregnancy. No dose adjustment needed.', color: '--color-decision-active' },
            2: { status: 'SAFE', notes: 'Azithromycin is safe in pregnancy. Use instead of doxycycline for chlamydia. 1g single dose.', color: '--color-decision-active' },
            3: { status: 'CONTRAINDICATED', notes: 'Doxycycline (and all tetracyclines) contraindicated in pregnancy. Causes fetal tooth discoloration and bone growth inhibition. Use azithromycin instead.', color: '--color-danger' },
            4: { status: 'LOW RISK (any trimester)', notes: 'Low fetal risk; no evidence of teratogenicity. Symptomatic trichomoniasis or bacterial vaginosis: treat at any stage of pregnancy (CDC 2021). Alcohol does not need to be avoided.', color: '--color-decision-active' },
            5: { status: 'SAFE - REQUIRED', notes: 'Penicillin is the ONLY acceptable treatment for syphilis in pregnancy. If PCN allergic: DESENSITIZE. Do not use alternatives.', color: '--color-decision-active' },
            6: { status: 'SAFE', notes: 'Valacyclovir and acyclovir are safe in pregnancy. Use for HSV suppression starting at 36 weeks to prevent neonatal herpes.', color: '--color-decision-active' },
            7: { status: 'AVOID', notes: 'Fluoroquinolones (cipro, levo) should be avoided in pregnancy due to theoretical cartilage toxicity. Use alternatives.', color: '--color-danger' },
            8: { status: 'USE WITH CAUTION', notes: 'CDC 2021 cautions against gentamicin in pregnancy (risk of neonatal birth defects, nephrotoxicity, or ototoxicity). Gonorrhea with cephalosporin allergy in pregnancy: consult an infectious disease specialist or STD clinical expert.', color: '--color-warning' },
        };
        const s = safety[med];
        return { value: s.status, label: getMedName(med), description: s.notes, colorVar: s.color };
    },
};
function getMedName(m) {
    const names = { 1: 'Ceftriaxone', 2: 'Azithromycin', 3: 'Doxycycline', 4: 'Metronidazole', 5: 'Penicillin G', 6: 'Valacyclovir', 7: 'Fluoroquinolones', 8: 'Gentamicin' };
    return names[m] || 'Unknown';
}
// -------------------------------------------------------------------
// TIA Workup Calculators
// -------------------------------------------------------------------
export const TIA_ABCD2_CALCULATOR = {
    id: 'tia-abcd2',
    title: 'ABCD2 Score',
    subtitle: 'TIA Risk Stratification',
    description: 'Estimates 2, 7, and 90-day stroke risk after TIA. ACEP 2016 Level B: Do NOT use ABCD2 alone to identify low-risk patients for outpatient workup.',
    fields: [
        {
            name: 'age',
            label: 'Age >= 60 years',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'bp',
            label: 'Blood Pressure >= 140/90 at presentation',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'clinical',
            label: 'Clinical Features',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Other symptoms', points: 0 },
                { label: 'Speech disturbance without weakness', points: 1 },
                { label: 'Unilateral weakness', points: 2 },
            ],
        },
        {
            name: 'duration',
            label: 'Duration of Symptoms',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '< 10 minutes', points: 0 },
                { label: '10-59 minutes', points: 1 },
                { label: '>= 60 minutes', points: 2 },
            ],
        },
        {
            name: 'diabetes',
            label: 'History of Diabetes',
            type: 'toggle',
            points: 1,
        },
    ],
    results: [
        { min: 0, max: 3, label: 'Low Risk (0-3)', risk: 'Low', mortality: '2-Day: ~1.0% | 7-Day: ~1.2% | 90-Day: ~3.1%', colorVar: '--color-primary' },
        { min: 4, max: 5, label: 'Moderate Risk (4-5)', risk: 'Moderate', mortality: '2-Day: ~4.1% | 7-Day: ~5.9% | 90-Day: ~9.8%', colorVar: '--color-warning' },
        { min: 6, max: 7, label: 'High Risk (6-7)', risk: 'High', mortality: '2-Day: ~8.1% | 7-Day: ~11.7% | 90-Day: ~17.8%', colorVar: '--color-danger' },
    ],
    thresholdNote: 'ACEP 2016 Level B: Do NOT rely on ABCD2 alone to identify patients safe for outpatient workup. Does not account for mechanism (large vessel, cardioembolic) or imaging findings. Use in conjunction with clinical judgment and Canadian TIA Score.',
    citations: [
        'Johnston SC, et al. Validation and refinement of scores to predict very early stroke risk after TIA. Lancet. 2007;369(9558):283-292. PMID 17258668',
        'ACEP Clinical Policy 2016: Critical Issues in the Evaluation of Adult Patients With Suspected TIA. Ann Emerg Med. 2016;68:354-370. PMID 27568419',
    ],
};
export const TIA_DAPT_PROTOCOL_CALCULATOR = {
    id: 'tia-dapt-protocol',
    title: 'TIA DAPT Protocol',
    subtitle: 'POINT/CHANCE Dosing',
    description: 'Dual antiplatelet therapy (DAPT) protocol for high-risk TIA and minor stroke. Based on CHANCE and POINT trials showing 21 days of DAPT reduces early stroke risk.',
    fields: [
        {
            name: 'indication',
            label: 'Indication Check',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'High-risk TIA (ABCD2 >= 4)', points: 1 },
                { label: 'Minor ischemic stroke (NIHSS <= 3)', points: 1 },
                { label: 'Low-risk TIA (ABCD2 < 4)', points: 0 },
            ],
        },
        {
            name: 'etiology',
            label: 'Etiology',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Non-cardioembolic (large artery, small vessel, cryptogenic)', points: 1 },
                { label: 'Cardioembolic (Afib, PFO with shunt, LV thrombus)', points: 0 },
                { label: 'Unknown/undetermined', points: 1 },
            ],
        },
        {
            name: 'already-on-aspirin',
            label: 'Already on aspirin?',
            type: 'toggle',
            points: 0,
        },
        {
            name: 'bleeding-risk',
            label: 'High bleeding risk (recent GI bleed, ICH history, coagulopathy)',
            type: 'toggle',
            points: 0,
        },
        {
            name: 'on-anticoag',
            label: 'Already on anticoagulation',
            type: 'toggle',
            points: 0,
        },
    ],
    results: [],
    thresholdNote: 'DAPT (ASA + clopidogrel) for 21 days, then aspirin monotherapy. Do NOT use DAPT if cardioembolic etiology (use anticoagulation instead). Do NOT use for moderate-severe stroke (NIHSS > 3).',
    citations: [
        'Johnston SC, et al. Clopidogrel and Aspirin in Acute Ischemic Stroke and High-Risk TIA (POINT Trial). N Engl J Med. 2018;379:215-225. PMID 29766750',
        'Wang Y, et al. Clopidogrel with Aspirin in Acute Minor Stroke or TIA (CHANCE Trial). N Engl J Med. 2013;369:11-19. PMID 23803136',
    ],
    computeResult: (values) => {
        const indication = values['indication'] || 0;
        const etiology = values['etiology'] || 0;
        const onAspirin = values['already-on-aspirin'] || 0;
        const bleedingRisk = values['bleeding-risk'] || 0;
        const onAnticoag = values['on-anticoag'] || 0;
        // Contraindications
        if (onAnticoag) {
            return {
                value: 'DAPT Contraindicated',
                label: 'Already on Anticoagulation',
                description: '**Patient already on anticoagulation.**\n\nDo NOT add DAPT to anticoagulation - significantly increases bleeding risk without proven benefit.\n\n**Management:**\n- Continue anticoagulation\n- Ensure therapeutic levels/compliance\n- Evaluate for cardioembolic source',
                colorVar: '--color-danger',
            };
        }
        if (etiology === 0) {
            return {
                value: 'Use Anticoagulation',
                label: 'Cardioembolic Etiology',
                description: '**Cardioembolic TIA/stroke requires anticoagulation, NOT DAPT.**\n\n**For Atrial Fibrillation:**\n- Start DOAC (apixaban preferred)\n- Apixaban 5 mg BID (2.5 mg BID if >= 2 of: age >= 80, weight <= 60 kg, Cr >= 1.5)\n- Rivaroxaban 20 mg daily with food\n- Dabigatran 150 mg BID\n\n**Timing:**\n- TIA: Start immediately\n- Minor stroke: 1-3 days\n- Moderate stroke: 3-6 days\n- Large stroke: 12-14 days',
                colorVar: '--color-warning',
            };
        }
        if (bleedingRisk) {
            return {
                value: 'Caution',
                label: 'High Bleeding Risk',
                description: '**High bleeding risk identified.**\n\n**Relative contraindications to DAPT:**\n- Recent GI bleeding\n- History of ICH\n- Active peptic ulcer disease\n- Coagulopathy\n- Thrombocytopenia\n\n**Options:**\n1. Aspirin monotherapy (lower efficacy but safer)\n2. Discuss with neurology - individualize risk/benefit\n3. If DAPT used, consider shorter duration (7-10 days) or PPI',
                colorVar: '--color-warning',
            };
        }
        if (indication === 0) {
            return {
                value: 'Consider ASA Only',
                label: 'Low-Risk TIA',
                description: '**Low-risk TIA (ABCD2 < 4)**\n\nDAPT benefit is less clear for low-risk TIA. POINT/CHANCE trials enrolled high-risk TIA (ABCD2 >= 4) and minor stroke.\n\n**Options:**\n1. Aspirin monotherapy (81-325 mg daily)\n2. DAPT if ANY high-risk features despite low ABCD2\n3. Individualize based on imaging findings\n\n**Consider DAPT if:**\n- DWI positive (minor stroke)\n- Significant stenosis\n- Multiple risk factors',
                colorVar: '--color-primary',
            };
        }
        // Standard DAPT protocol
        const asaLoad = onAspirin ? 'Already on aspirin - no loading needed' : 'Aspirin 162-325 mg loading dose NOW';
        const clopLoad = 'Clopidogrel 300-600 mg loading dose NOW';
        return {
            value: 'Start DAPT',
            label: 'POINT/CHANCE Protocol',
            description: `**DUAL ANTIPLATELET THERAPY (DAPT)**\n\n**LOADING DOSES:**\n- ${asaLoad}\n- ${clopLoad}\n\n**MAINTENANCE:**\n- Aspirin 81 mg daily\n- Clopidogrel 75 mg daily\n\n**DURATION:**\n- **21 days** of DAPT (optimal per pooled analysis)\n- Then aspirin 81 mg monotherapy indefinitely\n\n**TIMING:**\n- Ideally within 12-24 hours of symptom onset\n- Can consider up to 7 days after onset\n\n**KEY POINTS:**\n- NNT = 33 to prevent one stroke in 90 days\n- NNH = 67 for major bleeding\n- Net benefit greatest in first 3 weeks\n- After 21 days, bleeding risk exceeds benefit of continued DAPT\n\n**ALSO START:**\n- High-intensity statin (atorvastatin 80 mg)\n- BP management (<130/80 target)`,
            colorVar: '--color-primary',
        };
    },
};
export const UTI_CRCL_CALCULATOR = {
    id: 'uti-crcl',
    title: 'CrCl Calculator',
    subtitle: 'Antibiotic Dose Adjustment',
    description: 'Calculate creatinine clearance using Cockcroft-Gault equation to guide antibiotic dosing for UTI. Provides dose adjustment recommendations for common UTI antibiotics.',
    fields: [
        { name: 'age', label: 'Age', type: 'number', points: 0, unit: 'years' },
        {
            name: 'sex',
            label: 'Sex',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Male', points: 1 },
                { label: 'Female', points: 0.85 },
            ],
        },
        { name: 'weight', label: 'Weight', type: 'number', valueIsPoints: true, points: 0, unit: 'kg' },
        { name: 'scr', label: 'Serum Creatinine', type: 'number', valueIsPoints: true, points: 0, unit: 'mg/dL' },
    ],
    results: [],
    thresholdNote: 'Cockcroft-Gault: CrCl = [(140-age) x weight / (72 x SCr)] x 0.85 if female. Use actual body weight unless obese (use adjusted BW). Round SCr up to 1.0 if <1.0 in elderly.',
    citations: [
        'Cockcroft DW, Gault MH. Prediction of Creatinine Clearance from Serum Creatinine. Nephron. 1976;16(1):31-41.',
        'Gupta K, et al. IDSA Guidelines for Uncomplicated Cystitis and Pyelonephritis in Women. CID. 2011;52(5):e103-e120.',
    ],
    computeResult: (values) => {
        const age = values['age'] || 0;
        const sexFactor = values['sex'] || 0.85;
        const weight = values['weight'] || 0;
        const scr = values['scr'] || 0;
        if (age <= 0 || weight <= 0 || scr <= 0) {
            return {
                value: '--',
                label: 'Enter Values',
                description: 'Enter age, sex, weight, and serum creatinine to calculate CrCl.',
                colorVar: '--color-text-muted',
            };
        }
        const crcl = ((140 - age) * weight / (72 * scr)) * sexFactor;
        const crclRounded = Math.round(crcl);
        let label;
        let colorVar;
        let dosing;
        if (crclRounded >= 90) {
            label = 'Normal Renal Function';
            colorVar = '--color-primary';
            dosing = '**Standard Dosing (No Adjustment Needed)**\n\n' +
                '- **Nitrofurantoin** 100mg BID x 5 days\n' +
                '- **TMP-SMX DS** 1 tab BID x 3 days\n' +
                '- **Ciprofloxacin** 250mg BID x 3 days (uncomplicated)\n' +
                '- **Cephalexin** 500mg QID x 5-7 days\n' +
                '- **Fosfomycin** 3g x 1 dose';
        }
        else if (crclRounded >= 60) {
            label = 'Mild Impairment';
            colorVar = '--color-primary';
            dosing = '**Mild Renal Impairment (CrCl 60-89)**\n\n' +
                '- **Nitrofurantoin** 100mg BID (OK if CrCl >40)\n' +
                '- **TMP-SMX DS** 1 tab BID (standard dose OK)\n' +
                '- **Ciprofloxacin** 250mg BID (standard dose OK)\n' +
                '- **Cephalexin** 500mg QID (standard dose OK)\n' +
                '- **Fosfomycin** 3g x 1 (no adjustment needed)';
        }
        else if (crclRounded >= 30) {
            label = 'Moderate Impairment';
            colorVar = '--color-warning';
            dosing = '**Moderate Renal Impairment (CrCl 30-59)**\n\n' +
                '- **Nitrofurantoin** AVOID if CrCl <40 (inadequate urine concentration)\n' +
                '- **TMP-SMX DS** Use with caution, consider 1 SS tab BID or DS daily\n' +
                '- **Ciprofloxacin** 250mg q12-24h (reduce frequency)\n' +
                '- **Cephalexin** 250-500mg TID (reduce dose)\n' +
                '- **Fosfomycin** 3g x 1 (no adjustment needed)\n\n' +
                '**Preferred agents:** Fosfomycin, cephalexin (adjusted)';
        }
        else {
            label = 'Severe Impairment';
            colorVar = '--color-danger';
            dosing = '**Severe Renal Impairment (CrCl <30)**\n\n' +
                '- **Nitrofurantoin** CONTRAINDICATED\n' +
                '- **TMP-SMX** AVOID or significant dose reduction (half dose)\n' +
                '- **Ciprofloxacin** 250mg q24h (if necessary)\n' +
                '- **Cephalexin** 250mg BID-TID\n' +
                '- **Fosfomycin** 3g x 1 (may use, but efficacy uncertain)\n\n' +
                '**Preferred agents:**\n' +
                '- Fosfomycin (single dose, renally eliminated but still effective)\n' +
                '- Amoxicillin-clavulanate 500/125mg BID (if susceptible)\n\n' +
                '**Consider ID consult for complicated UTI with severe CKD.**';
        }
        return {
            value: `${crclRounded} mL/min`,
            label,
            description: `**Cockcroft-Gault CrCl:** ${crclRounded} mL/min\n\n${dosing}`,
            colorVar,
        };
    },
};
// =====================================================================
// TESTICULAR TORSION CALCULATORS
// =====================================================================
export const TT_TWIST_SCORE_CALCULATOR = {
    id: 'tt-twist-score',
    title: 'TWIST Score',
    subtitle: 'Testicular Workup for Ischemia and Suspected Torsion',
    description: 'The TWIST score (Barbosa 2013) stratifies acute scrotal pain into low / intermediate / high risk for testicular torsion using five clinical findings. Validated for pediatric and adolescent populations; performance varies in adults but the framework is broadly used.',
    fields: [
        { name: 'hard-testis', label: 'Hard testis on palpation', type: 'toggle', points: 2 },
        { name: 'swelling', label: 'Testicular swelling', type: 'toggle', points: 2 },
        { name: 'nv', label: 'Nausea or vomiting', type: 'toggle', points: 1 },
        { name: 'cremasteric', label: 'Absent cremasteric reflex', type: 'toggle', points: 1 },
        { name: 'high-riding', label: 'High-riding testis', type: 'toggle', points: 1 },
    ],
    results: [
        { min: 0, max: 3, label: 'Low Risk', risk: '0\u20132 points', mortality: 'NPV ~96% \u2014 torsion unlikely; consider epididymitis, orchitis, appendix testis, hernia. Clinical judgment still wins if exam is highly concerning.', colorVar: '--color-success' },
        { min: 3, max: 5, label: 'Intermediate Risk', risk: '3\u20134 points', mortality: 'Imaging zone \u2014 obtain Doppler ultrasound and call urology in parallel. Do not let imaging delay surgical consult.', colorVar: '--color-warning' },
        { min: 5, max: Infinity, label: 'High Risk', risk: '5\u20137 points', mortality: 'PPV ~93\u2013100% \u2014 straight to OR. Imaging may delay salvage. Page urology now.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'High TWIST (5\u20137) supports proceeding to OR without imaging. Intermediate (3\u20134) supports Doppler. Low (0\u20132) supports searching for alternative diagnoses, but a clinically classic torsion still goes to OR regardless of TWIST.',
    citations: [
        'Barbosa JA, Tiseo BC, Barayan GA, et al. Development and initial validation of a scoring system to diagnose testicular torsion in children (TWIST). J Urol. 2013;189(5):1859-1864.',
        'Sheth KR, Keays M, Grimsby GM, et al. Diagnosing testicular torsion before urological consultation and imaging: validation of the TWIST score. J Urol. 2016;195(6):1870-1875.',
    ],
};
const WEIGHT_DOSE_REGIMENS = {
    // AFib / rate control pattern
    10: {
        name: 'Diltiazem initial bolus',
        doseText: '0.25 mg/kg',
        dosePerKg: 0.25,
        unit: 'mg',
        route: 'IV over 2 min',
        maxDose: 25,
        notes: 'AFib/AFlutter RVR rate control. Reassess BP and HR before repeat dosing.',
        safety: 'Avoid EF <=40%, decompensated HF, SBP <90, WPW with AF, high-grade AV block, and concurrent IV beta-blocker.',
    },
    11: {
        name: 'Diltiazem second bolus',
        doseText: '0.35 mg/kg',
        dosePerKg: 0.35,
        unit: 'mg',
        route: 'IV over 2 min',
        maxDose: 25,
        notes: 'Only if inadequate response after about 15 min and BP tolerates.',
        safety: 'Avoid EF <=40%, decompensated HF, SBP <90, WPW with AF, high-grade AV block, and concurrent IV beta-blocker.',
    },
    12: {
        name: 'Esmolol bolus',
        doseText: '500 mcg/kg',
        dosePerKg: 500,
        unit: 'mcg',
        route: 'IV over 1 min',
        notes: 'Then infusion 50-200 mcg/kg/min as clinically indicated.',
        safety: 'Avoid severe asthma/COPD exacerbation, decompensated HF, severe bradycardia, and high-grade AV block.',
    },
    13: {
        name: 'Esmolol starting infusion',
        doseText: '50 mcg/kg/min',
        dosePerKg: 50,
        unit: 'mcg/min',
        route: 'IV infusion',
        notes: 'Titrate q5 min to effect, commonly 50-200 mcg/kg/min; max often 300 mcg/kg/min by protocol.',
        safety: 'Use continuous ECG/BP monitoring. Reduce or stop quickly for hypotension or bradycardia.',
    },
    // Sedation Options slide
    100: {
        name: 'Ketamine IV dissociation',
        doseText: '1-2 mg/kg',
        dosePerKg: 1,
        highDosePerKg: 2,
        unit: 'mg',
        route: 'IV slow push',
        notes: 'Painful procedures, dissociation, bronchospasm, or severe danger. Redose smaller aliquots to effect.',
        safety: 'Prepare suction and airway equipment. Watch emesis, saliva, rare laryngospasm, hypertension, tachycardia.',
    },
    101: {
        name: 'Ketamine IM dissociation',
        doseText: '4-5 mg/kg',
        dosePerKg: 4,
        highDosePerKg: 5,
        unit: 'mg',
        route: 'IM',
        notes: 'Useful when IV access is not available or immediate control is needed.',
        safety: 'Longer recovery than IV. Prepare suction and airway equipment.',
    },
    102: {
        name: 'Propofol procedural sedation',
        doseText: '0.5-1 mg/kg',
        dosePerKg: 0.5,
        highDosePerKg: 1,
        unit: 'mg',
        route: 'IV slow push',
        notes: 'Use smaller redoses, typically 0.25-0.5 mg/kg, after effect is assessed.',
        safety: 'No analgesia. High apnea/hypotension risk, especially old/frail, shock, hypovolemia, RV failure, or sedative stacking.',
    },
    103: {
        name: 'Propofol redose',
        doseText: '0.25-0.5 mg/kg',
        dosePerKg: 0.25,
        highDosePerKg: 0.5,
        unit: 'mg',
        route: 'IV aliquot',
        notes: 'Wait for peak effect before repeating. Titrate to procedure and airway status.',
        safety: 'Stop or reduce dosing for apnea, airway obstruction, or hypotension.',
    },
    104: {
        name: 'Etomidate procedural sedation',
        doseText: '0.1-0.2 mg/kg',
        dosePerKg: 0.1,
        highDosePerKg: 0.2,
        unit: 'mg',
        route: 'IV',
        notes: 'Brief hypnosis with separate analgesia when needed.',
        safety: 'No analgesia. Watch myoclonus and vomiting. Consider adrenal/sepsis context.',
    },
    105: {
        name: 'Etomidate RSI induction',
        doseText: '0.3 mg/kg',
        dosePerKg: 0.3,
        unit: 'mg',
        route: 'IV',
        notes: 'Induction dose for RSI, not procedural analgesia.',
        safety: 'No analgesia. Consider adrenal/sepsis context.',
    },
    106: {
        name: 'Midazolam IV sedation',
        doseText: '0.02-0.05 mg/kg',
        dosePerKg: 0.02,
        highDosePerKg: 0.05,
        unit: 'mg',
        route: 'IV aliquots',
        maxDose: 5,
        notes: 'Give slowly and wait between doses. Lower starting doses in old/frail patients.',
        safety: 'Respiratory depression and delirium risk, especially with opioids, alcohol, OSA/COPD, or repeated dosing.',
    },
    107: {
        name: 'Midazolam IM/IN sedation',
        doseText: '0.2 mg/kg',
        dosePerKg: 0.2,
        unit: 'mg',
        route: 'IM or IN',
        maxDose: 10,
        notes: 'Split intranasal dosing between nares if used IN.',
        safety: 'Respiratory depression and long-tail stacking risk.',
    },
    108: {
        name: 'Lorazepam IV',
        doseText: '0.02-0.1 mg/kg',
        dosePerKg: 0.02,
        highDosePerKg: 0.1,
        unit: 'mg',
        route: 'IV',
        maxDose: 4,
        notes: 'Withdrawal, seizures, or stimulant physiology. Slower onset and longer clinical effect than midazolam.',
        safety: 'High stacking risk with alcohol, opioids, phenobarbital, frailty, COPD/OSA.',
    },
    109: {
        name: 'Diazepam IV',
        doseText: '0.15-0.2 mg/kg',
        dosePerKg: 0.15,
        highDosePerKg: 0.2,
        unit: 'mg',
        route: 'IV',
        maxDose: 10,
        notes: 'Withdrawal, seizures, or stimulant physiology. Fast IV onset but active metabolites.',
        safety: 'Long-tail sedation and respiratory depression risk with repeats or co-ingestants.',
    },
    110: {
        name: 'Fentanyl IV analgesia',
        doseText: '0.5-1 mcg/kg',
        dosePerKg: 0.5,
        highDosePerKg: 1,
        unit: 'mcg',
        route: 'IV aliquots',
        maxDose: 100,
        notes: 'Analgesic adjunct. Titrate in small aliquots and wait for effect.',
        safety: 'Synergistic respiratory depression with benzodiazepines, propofol, alcohol, or OSA/COPD.',
    },
    111: {
        name: 'Droperidol weight-based antiemetic/agitation',
        doseText: '0.05 mg/kg',
        dosePerKg: 0.05,
        unit: 'mg',
        route: 'IV or IM',
        maxDose: 5,
        notes: 'Severe agitation often uses fixed adult 5-10 mg by local protocol rather than pure weight-based dosing.',
        safety: 'Check QT risk, electrolytes, and QT-polypharmacy when clinically feasible. Avoid repeated dosing with QTc >500 ms when possible.',
    },
    112: {
        name: 'Haloperidol agitation',
        doseText: '0.05-0.1 mg/kg',
        dosePerKg: 0.05,
        highDosePerKg: 0.1,
        unit: 'mg',
        route: 'IM or IV',
        maxDose: 10,
        notes: 'Psychosis-dominant agitation when slower onset is acceptable.',
        safety: 'QT/EPS risk. Avoid Parkinson/Lewy body dementia when possible; check QT risk when feasible.',
    },
    113: {
        name: 'Dexmedetomidine infusion',
        doseText: '0.2-0.7 mcg/kg/hr',
        dosePerKg: 0.2,
        highDosePerKg: 0.7,
        unit: 'mcg/hr',
        route: 'IV infusion',
        notes: 'Often avoid loading dose in ED/ICU patients. Useful for cooperative light sedation, NIV, or extubation bridge.',
        safety: 'Bradycardia and hypotension limit use. Not monotherapy for alcohol withdrawal.',
    },
    114: {
        name: 'Dexmedetomidine optional load',
        doseText: '0.5-1 mcg/kg',
        dosePerKg: 0.5,
        highDosePerKg: 1,
        unit: 'mcg',
        route: 'IV over 10 min',
        notes: 'Often avoided in unstable ED/ICU patients because loading increases bradycardia/hypotension.',
        safety: 'Avoid or reduce in bradycardia, hypotension, high-grade block, or shock.',
    },
    115: {
        name: 'Phenobarbital alcohol withdrawal load',
        doseText: '10-15 mg/kg',
        dosePerKg: 10,
        highDosePerKg: 15,
        unit: 'mg',
        route: 'IV, IM, or PO per protocol',
        notes: 'Use protocolized loading or incremental dosing. Long half-life provides auto-taper.',
        safety: 'Avoid casual stacking with large benzodiazepine/opioid burden without airway/ICU plan.',
    },
    116: {
        name: 'Phenobarbital seizure/status load',
        doseText: '15-20 mg/kg',
        dosePerKg: 15,
        highDosePerKg: 20,
        unit: 'mg',
        route: 'IV',
        notes: 'Use seizure/status protocol and monitor airway, BP, and cumulative sedative burden.',
        safety: 'Long half-life. Respiratory depression risk rises with sedative stacking.',
    },
    117: {
        name: 'Methohexital brief deep sedation',
        doseText: '0.5-1 mg/kg',
        dosePerKg: 0.5,
        highDosePerKg: 1,
        unit: 'mg',
        route: 'IV',
        notes: 'Uncommon ultra-short option for brief deep sedation or cardioversion where local practice supports it.',
        safety: 'Apnea, hypotension, and excitatory movements. Avoid porphyria.',
    },
    // High-risk ED weight-based drugs commonly cross-linked elsewhere
    200: {
        name: 'Tenecteplase acute ischemic stroke',
        doseText: '0.25 mg/kg',
        dosePerKg: 0.25,
        unit: 'mg',
        route: 'IV bolus',
        maxDose: 25,
        notes: 'Use only when adopted by local stroke protocol and all thrombolysis criteria are met.',
        safety: 'BP must be <185/110 before treatment and <180/105 for 24 hr after. No antithrombotics for 24 hr unless specialist-directed.',
    },
    201: {
        name: 'Alteplase acute ischemic stroke',
        doseText: '0.9 mg/kg',
        dosePerKg: 0.9,
        unit: 'mg',
        route: 'IV bolus + infusion',
        maxDose: 90,
        notes: 'Give 10% as bolus over 1 min, then 90% over 60 min.',
        safety: 'BP must be <185/110 before treatment and <180/105 for 24 hr after. No antithrombotics for 24 hr unless specialist-directed.',
        postCalculation: (dose) => {
            const bolus = formatWeightDose(dose * 0.1, 'mg', 1);
            const infusion = formatWeightDose(dose * 0.9, 'mg', 1);
            return `**Split:** ${bolus} bolus over 1 min, then ${infusion} over 60 min.`;
        },
    },
    202: {
        name: 'Rocuronium RSI',
        doseText: '1.2 mg/kg',
        dosePerKg: 1.2,
        unit: 'mg',
        route: 'IV',
        notes: 'Paralytic dose for RSI. Confirm airway plan, sedation, and post-intubation analgesia/sedation.',
        safety: 'Paralysis without sedation is a never-event.',
    },
    203: {
        name: 'Succinylcholine RSI',
        doseText: '1.5 mg/kg',
        dosePerKg: 1.5,
        unit: 'mg',
        route: 'IV',
        notes: 'Depolarizing paralytic for RSI when no contraindications.',
        safety: 'Avoid major burns/crush/denervation after 24-48 hr, known hyperkalemia, neuromuscular disease, malignant hyperthermia risk.',
    },
};
function formatWeightDose(value, unit, precision = 2) {
    const rounded = Math.round(value * 10 ** precision) / 10 ** precision;
    const normalized = Number.isInteger(rounded) ? String(rounded) : String(rounded).replace(/0+$/, '').replace(/\.$/, '');
    return `${normalized} ${unit}`;
}
function formatWeightDoseRange(low, high, unit, precision = 2) {
    if (high === undefined || Math.abs(high - low) < 0.000001) {
        return formatWeightDose(low, unit, precision);
    }
    const lowText = formatWeightDose(low, unit, precision).replace(` ${unit}`, '');
    return `${lowText}-${formatWeightDose(high, unit, precision)}`;
}
export const WEIGHT_DOSE_CALCULATOR = {
    id: 'weight-dose',
    title: 'Weight-Based Dose Calculator',
    subtitle: 'Regimen-based ED dosing',
    description: 'Select a medication/regimen and enter patient weight. Calculates the dose, applies listed caps, and shows route, repeat-dose notes, and safety checks.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg', description: 'Patient weight in kilograms' },
        {
            name: 'regimen',
            label: 'Medication / Regimen',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '-- AFib / Rate Control --', points: 0 },
                { label: 'Diltiazem initial bolus 0.25 mg/kg IV', points: 10 },
                { label: 'Diltiazem second bolus 0.35 mg/kg IV', points: 11 },
                { label: 'Esmolol bolus 500 mcg/kg IV', points: 12 },
                { label: 'Esmolol starting infusion 50 mcg/kg/min', points: 13 },
                { label: '-- Sedation / Agitation --', points: 0 },
                { label: 'Ketamine IV 1-2 mg/kg', points: 100 },
                { label: 'Ketamine IM 4-5 mg/kg', points: 101 },
                { label: 'Propofol 0.5-1 mg/kg IV', points: 102 },
                { label: 'Propofol redose 0.25-0.5 mg/kg IV', points: 103 },
                { label: 'Etomidate PSA 0.1-0.2 mg/kg IV', points: 104 },
                { label: 'Etomidate RSI 0.3 mg/kg IV', points: 105 },
                { label: 'Midazolam 0.02-0.05 mg/kg IV', points: 106 },
                { label: 'Midazolam 0.2 mg/kg IM/IN', points: 107 },
                { label: 'Lorazepam 0.02-0.1 mg/kg IV', points: 108 },
                { label: 'Diazepam 0.15-0.2 mg/kg IV', points: 109 },
                { label: 'Fentanyl 0.5-1 mcg/kg IV', points: 110 },
                { label: 'Droperidol 0.05 mg/kg IV/IM', points: 111 },
                { label: 'Haloperidol 0.05-0.1 mg/kg IM/IV', points: 112 },
                { label: 'Dexmedetomidine 0.2-0.7 mcg/kg/hr', points: 113 },
                { label: 'Dexmedetomidine load 0.5-1 mcg/kg', points: 114 },
                { label: 'Phenobarbital withdrawal 10-15 mg/kg', points: 115 },
                { label: 'Phenobarbital seizure/status 15-20 mg/kg', points: 116 },
                { label: 'Methohexital 0.5-1 mg/kg IV', points: 117 },
                { label: '-- Stroke / Airway --', points: 0 },
                { label: 'Tenecteplase stroke 0.25 mg/kg IV', points: 200 },
                { label: 'Alteplase stroke 0.9 mg/kg IV', points: 201 },
                { label: 'Rocuronium RSI 1.2 mg/kg IV', points: 202 },
                { label: 'Succinylcholine RSI 1.5 mg/kg IV', points: 203 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Regimen locks reduce arithmetic mistakes but do not replace clinical judgment, pharmacy verification, protocol review, or patient-specific dose adjustment.',
    citations: [
        'Joglar JA, et al. 2023 ACC/AHA/ACCP/HRS Guideline for AF. J Am Coll Cardiol. 2024;83(1):109-279.',
        'Godwin SA, et al. ACEP Clinical policy: procedural sedation and analgesia in the emergency department. Ann Emerg Med. 2014.',
        'Merck Manual Professional. How To Do Procedural Sedation and Analgesia. Accessed 2026-06-07.',
        'DailyMed drug labels for selected sedatives and thrombolytics. Accessed 2026-06-07.',
    ],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        const regimenId = values['regimen'] || 0;
        if (weight <= 0) {
            return { value: '--', label: 'Enter weight', description: 'Enter patient weight in kg to calculate dose.', colorVar: '--color-text-muted' };
        }
        if (regimenId === 0) {
            return { value: '--', label: 'Select regimen', description: 'Select a medication/regimen from the list. Category headers are not selectable regimens.', colorVar: '--color-text-muted' };
        }
        const regimen = WEIGHT_DOSE_REGIMENS[regimenId];
        if (!regimen) {
            return { value: '--', label: 'Select regimen', description: 'Select a medication/regimen from the list.', colorVar: '--color-text-muted' };
        }
        const precision = regimen.precision ?? 2;
        const rawLowDose = weight * regimen.dosePerKg;
        const rawHighDose = regimen.highDosePerKg !== undefined ? weight * regimen.highDosePerKg : undefined;
        const finalLowDose = regimen.maxDose !== undefined ? Math.min(rawLowDose, regimen.maxDose) : rawLowDose;
        const finalHighDose = rawHighDose !== undefined
            ? regimen.maxDose !== undefined ? Math.min(rawHighDose, regimen.maxDose) : rawHighDose
            : undefined;
        const capped = regimen.maxDose !== undefined && (rawLowDose > regimen.maxDose || (rawHighDose !== undefined && rawHighDose > regimen.maxDose));
        const calculatedText = formatWeightDoseRange(rawLowDose, rawHighDose, regimen.unit, precision);
        const finalText = formatWeightDoseRange(finalLowDose, finalHighDose, regimen.unit, precision);
        const capText = capped && regimen.maxDose !== undefined
            ? `\n\n**Cap applied:** maximum ${formatWeightDose(regimen.maxDose, regimen.maxUnit || regimen.unit, precision)}.`
            : '';
        const postCalculation = regimen.postCalculation ? `\n\n${regimen.postCalculation(finalHighDose ?? finalLowDose)}` : '';
        const description = `**${regimen.name}**\n\n**Regimen:** ${regimen.doseText}\n**Patient weight:** ${weight} kg\n**Calculation:** ${weight} kg x ${regimen.doseText} = ${calculatedText}${capText}\n\n**Final dose:** **${finalText}**\n**Route:** ${regimen.route}${postCalculation}${regimen.notes ? `\n\n**Notes:** ${regimen.notes}` : ''}${regimen.safety ? `\n\n**Safety:** ${regimen.safety}` : ''}`;
        let value = finalText;
        if (value.length > 18 && finalHighDose !== undefined) {
            value = formatWeightDose(finalHighDose, regimen.unit, precision);
        }
        return {
            value,
            label: regimen.name,
            description,
            colorVar: capped ? '--color-warning' : '--color-primary',
        };
    },
};
export const PEDS_DOSE_CALCULATOR = {
    id: 'peds-dose',
    title: 'Pediatric Dose Calculator',
    subtitle: 'Common pediatric medications',
    description: 'Quick reference for common pediatric weight-based medications. Select the drug and enter weight.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg', description: 'Patient weight in kilograms' },
        {
            name: 'drug',
            label: 'Medication',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '-- Resuscitation --', points: 0 },
                { label: 'Epinephrine (cardiac arrest) 0.01 mg/kg', points: 1 },
                { label: 'Epinephrine (anaphylaxis) 0.01 mg/kg IM', points: 2 },
                { label: 'Atropine 0.02 mg/kg', points: 3 },
                { label: 'Adenosine (1st) 0.1 mg/kg', points: 4 },
                { label: 'Adenosine (2nd) 0.2 mg/kg', points: 5 },
                { label: 'Amiodarone 5 mg/kg', points: 6 },
                { label: 'NS/LR Bolus 20 mL/kg', points: 7 },
                { label: 'Blood 10 mL/kg', points: 8 },
                { label: '-- Seizures --', points: 0 },
                { label: 'Lorazepam 0.1 mg/kg IV', points: 10 },
                { label: 'Midazolam 0.2 mg/kg IN', points: 11 },
                { label: 'Midazolam 0.1 mg/kg IV', points: 12 },
                { label: 'Diazepam 0.2 mg/kg PR', points: 13 },
                { label: 'Levetiracetam 60 mg/kg', points: 14 },
                { label: 'Fosphenytoin 20 PE/kg', points: 15 },
                { label: '-- Antibiotics --', points: 0 },
                { label: 'Ceftriaxone 50 mg/kg', points: 20 },
                { label: 'Ceftriaxone 100 mg/kg (meningitis)', points: 21 },
                { label: 'Ampicillin 50 mg/kg', points: 22 },
                { label: 'Vancomycin 15 mg/kg', points: 23 },
                { label: 'Cephalexin 25 mg/kg', points: 24 },
                { label: 'Amoxicillin 25 mg/kg', points: 25 },
                { label: 'Azithromycin 10 mg/kg', points: 26 },
                { label: 'Gentamicin 2.5 mg/kg', points: 27 },
                { label: '-- Sedation/Analgesia --', points: 0 },
                { label: 'Ketamine 1.5 mg/kg IV', points: 30 },
                { label: 'Ketamine 4 mg/kg IM', points: 31 },
                { label: 'Fentanyl 1 mcg/kg IV', points: 32 },
                { label: 'Morphine 0.1 mg/kg IV', points: 33 },
                { label: '-- Respiratory --', points: 0 },
                { label: 'Dexamethasone 0.6 mg/kg (croup)', points: 40 },
                { label: 'Dexamethasone 0.15 mg/kg', points: 41 },
                { label: 'Methylprednisolone 2 mg/kg', points: 42 },
                { label: 'Racemic Epinephrine 0.5 mL (not wt-based)', points: 43 },
                { label: '-- Other --', points: 0 },
                { label: 'Ondansetron 0.15 mg/kg', points: 50 },
                { label: 'Ibuprofen 10 mg/kg', points: 51 },
                { label: 'Acetaminophen 15 mg/kg', points: 52 },
                { label: 'Diphenhydramine 1.25 mg/kg', points: 53 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Always verify with pharmacy. Maximum doses apply to most medications.',
    citations: ['Lexicomp Pediatric & Neonatal Dosage Handbook. 2024.', 'PALS Provider Manual. AHA. 2020.'],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        const drugId = values['drug'] || 0;
        if (weight <= 0) {
            return { value: '--', label: 'Enter weight', description: 'Enter patient weight in kg to calculate dose.', colorVar: '--color-text-muted' };
        }
        if (drugId === 0) {
            return { value: '--', label: 'Select medication', description: 'Select a medication from the list.', colorVar: '--color-text-muted' };
        }
        const drugs = {
            // Resuscitation
            1: { name: 'Epinephrine (cardiac arrest)', dosePerKg: 0.01, unit: 'mg', maxDose: 1, maxUnit: 'mg', route: 'IV/IO', notes: '= 0.1 mL/kg of 1:10,000. Repeat q3-5min.' },
            2: { name: 'Epinephrine (anaphylaxis)', dosePerKg: 0.01, unit: 'mg', maxDose: 0.5, maxUnit: 'mg', route: 'IM', notes: '= 0.01 mL/kg of 1:1,000 (1 mg/mL). Anterolateral thigh.' },
            3: { name: 'Atropine', dosePerKg: 0.02, unit: 'mg', minDose: 0.1, maxDose: 0.5, maxUnit: 'mg', route: 'IV/IO', notes: 'Min dose 0.1 mg. May repeat once.' },
            4: { name: 'Adenosine (1st dose)', dosePerKg: 0.1, unit: 'mg', maxDose: 6, maxUnit: 'mg', route: 'Rapid IV push', notes: 'Follow immediately with 5-10 mL NS flush.' },
            5: { name: 'Adenosine (2nd dose)', dosePerKg: 0.2, unit: 'mg', maxDose: 12, maxUnit: 'mg', route: 'Rapid IV push', notes: 'Follow immediately with 5-10 mL NS flush.' },
            6: { name: 'Amiodarone', dosePerKg: 5, unit: 'mg', maxDose: 300, maxUnit: 'mg', route: 'IV/IO', notes: 'For VF/pVT. May repeat twice.' },
            7: { name: 'NS/LR Fluid Bolus', dosePerKg: 20, unit: 'mL', maxDose: 1000, maxUnit: 'mL', route: 'IV/IO', notes: 'May repeat. Reassess after each bolus.' },
            8: { name: 'pRBC Transfusion', dosePerKg: 10, unit: 'mL', maxDose: 500, maxUnit: 'mL', route: 'IV', notes: 'Expect ~1 g/dL Hgb rise per 10 mL/kg.' },
            // Seizures
            10: { name: 'Lorazepam', dosePerKg: 0.1, unit: 'mg', maxDose: 4, maxUnit: 'mg', route: 'IV', notes: 'May repeat x1 in 5-10 min.' },
            11: { name: 'Midazolam (intranasal)', dosePerKg: 0.2, unit: 'mg', maxDose: 10, maxUnit: 'mg', route: 'IN', notes: 'Use concentrated 5 mg/mL. Split between nares.' },
            12: { name: 'Midazolam (IV)', dosePerKg: 0.1, unit: 'mg', maxDose: 5, maxUnit: 'mg', route: 'IV', notes: 'May repeat x1.' },
            13: { name: 'Diazepam (rectal)', dosePerKg: 0.2, unit: 'mg', maxDose: 20, maxUnit: 'mg', route: 'PR', notes: 'May repeat x1 in 10 min.' },
            14: { name: 'Levetiracetam', dosePerKg: 60, unit: 'mg', maxDose: 4500, maxUnit: 'mg', route: 'IV', notes: 'Infuse over 15 min. First-line for status.' },
            15: { name: 'Fosphenytoin', dosePerKg: 20, unit: 'PE', maxDose: 1500, maxUnit: 'PE', route: 'IV', notes: 'PE = phenytoin equivalents. Infuse at 3 PE/kg/min.' },
            // Antibiotics
            20: { name: 'Ceftriaxone', dosePerKg: 50, unit: 'mg', maxDose: 2000, maxUnit: 'mg', route: 'IV/IM', notes: 'Standard dose. Once daily.' },
            21: { name: 'Ceftriaxone (meningitis)', dosePerKg: 100, unit: 'mg', maxDose: 4000, maxUnit: 'mg', route: 'IV', notes: 'Meningitic dose. Give q12h (divide daily dose).' },
            22: { name: 'Ampicillin', dosePerKg: 50, unit: 'mg', maxDose: 2000, maxUnit: 'mg', route: 'IV', notes: 'Per dose. Usually q6h dosing.' },
            23: { name: 'Vancomycin', dosePerKg: 15, unit: 'mg', maxDose: 1000, maxUnit: 'mg', route: 'IV', notes: 'Per dose. Infuse over 60 min. Target trough 10-20.' },
            24: { name: 'Cephalexin', dosePerKg: 25, unit: 'mg', maxDose: 500, maxUnit: 'mg', route: 'PO', notes: 'Per dose. Usually TID-QID dosing.' },
            25: { name: 'Amoxicillin', dosePerKg: 25, unit: 'mg', maxDose: 500, maxUnit: 'mg', route: 'PO', notes: 'Per dose. High-dose: 40-45 mg/kg/dose.' },
            26: { name: 'Azithromycin', dosePerKg: 10, unit: 'mg', maxDose: 500, maxUnit: 'mg', route: 'PO/IV', notes: 'Day 1 dose. Days 2-5: 5 mg/kg (max 250 mg).' },
            27: { name: 'Gentamicin', dosePerKg: 2.5, unit: 'mg', maxDose: 120, maxUnit: 'mg', route: 'IV', notes: 'Traditional dosing q8h. Once-daily: 5-7 mg/kg.' },
            // Sedation/Analgesia
            30: { name: 'Ketamine (IV PSA)', dosePerKg: 1.5, unit: 'mg', maxDose: 100, maxUnit: 'mg', route: 'IV', notes: 'Procedural sedation. Give over 1-2 min.' },
            31: { name: 'Ketamine (IM)', dosePerKg: 4, unit: 'mg', maxDose: 300, maxUnit: 'mg', route: 'IM', notes: 'When IV access unavailable.' },
            32: { name: 'Fentanyl', dosePerKg: 1, unit: 'mcg', maxDose: 100, maxUnit: 'mcg', route: 'IV', notes: 'Titrate for pain. IN: 1.5-2 mcg/kg (max 100 mcg).' },
            33: { name: 'Morphine', dosePerKg: 0.1, unit: 'mg', maxDose: 10, maxUnit: 'mg', route: 'IV', notes: 'Titrate for pain. May repeat q5-10min PRN.' },
            // Respiratory
            40: { name: 'Dexamethasone (croup)', dosePerKg: 0.6, unit: 'mg', maxDose: 16, maxUnit: 'mg', route: 'PO/IV/IM', notes: 'Single dose. PO preferred if tolerating.' },
            41: { name: 'Dexamethasone (general)', dosePerKg: 0.15, unit: 'mg', maxDose: 10, maxUnit: 'mg', route: 'IV/PO', notes: 'Standard anti-inflammatory dose.' },
            42: { name: 'Methylprednisolone', dosePerKg: 2, unit: 'mg', maxDose: 125, maxUnit: 'mg', route: 'IV', notes: 'Asthma/reactive airway. May repeat q6h.' },
            43: { name: 'Racemic Epinephrine', dosePerKg: 0.5, unit: 'mL', maxDose: 0.5, maxUnit: 'mL', route: 'Nebulized', notes: 'Fixed dose 0.5 mL of 2.25% solution.' },
            // Other
            50: { name: 'Ondansetron', dosePerKg: 0.15, unit: 'mg', maxDose: 4, maxUnit: 'mg', route: 'IV/PO/ODT', notes: 'May repeat q6-8h. Max 3 doses/day.' },
            51: { name: 'Ibuprofen', dosePerKg: 10, unit: 'mg', maxDose: 400, maxUnit: 'mg', route: 'PO', notes: 'May repeat q6-8h. Max daily: 40 mg/kg or 2400 mg.' },
            52: { name: 'Acetaminophen', dosePerKg: 15, unit: 'mg', maxDose: 1000, maxUnit: 'mg', route: 'PO/PR', notes: 'May repeat q4-6h. Max daily: 75 mg/kg or 4000 mg.' },
            53: { name: 'Diphenhydramine', dosePerKg: 1.25, unit: 'mg', maxDose: 50, maxUnit: 'mg', route: 'IV/PO', notes: 'May repeat q6h. Total daily max: 300 mg.' },
        };
        const drug = drugs[drugId];
        if (!drug) {
            return { value: '--', label: 'Category header', description: 'Please select a specific medication.', colorVar: '--color-text-muted' };
        }
        let calculatedDose = Math.round(weight * drug.dosePerKg * 100) / 100;
        let capped = false;
        if (calculatedDose > drug.maxDose) {
            calculatedDose = drug.maxDose;
            capped = true;
        }
        const floored = drug.minDose !== undefined && calculatedDose < drug.minDose;
        if (floored)
            calculatedDose = drug.minDose;
        const description = `**${drug.name}**\n\n**Dose:** ${drug.dosePerKg} ${drug.unit}/kg × ${weight} kg = ${Math.round(weight * drug.dosePerKg * 100) / 100} ${drug.unit}${capped ? `\n\n⚠️ **CAPPED** at max: ${drug.maxDose} ${drug.maxUnit}` : ''}${floored ? `\n\n**Minimum dose applied:** ${drug.minDose} ${drug.unit}` : ''}\n\n**Route:** ${drug.route}\n\n**Final Dose:** **${calculatedDose} ${drug.unit}** ${drug.route}${drug.notes ? `\n\n**Note:** ${drug.notes}` : ''}`;
        return {
            value: `${calculatedDose} ${drug.unit}`,
            label: drug.name,
            description,
            colorVar: capped ? '--color-warning' : '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Wells Criteria for DVT (Modified, 2-tier)
// -------------------------------------------------------------------
export const WELLS_DVT_CALCULATOR = {
    id: 'wells-dvt',
    title: 'Wells Score (DVT)',
    subtitle: 'Pre-test probability of deep vein thrombosis',
    description: 'The modified Wells DVT score is a 10-variable clinical prediction rule. Used to stratify suspected DVT into "likely" vs "unlikely" categories, guiding D-dimer vs immediate ultrasound. Score range -2 to +9.',
    fields: [
        { name: 'cancer', label: 'Active cancer (treatment within 6 mo or palliative)', type: 'toggle', points: 1 },
        { name: 'paralysis', label: 'Paralysis, paresis, or recent plaster immobilization of leg', type: 'toggle', points: 1 },
        { name: 'bedridden', label: 'Recently bedridden ≥3 days OR major surgery within 12 weeks', type: 'toggle', points: 1, description: 'Surgery requiring general/regional anesthesia' },
        { name: 'tenderness', label: 'Localized tenderness along distribution of deep veins', type: 'toggle', points: 1 },
        { name: 'leg-swollen', label: 'Entire leg swollen', type: 'toggle', points: 1 },
        { name: 'calf-swelling', label: 'Calf swelling >3 cm vs asymptomatic side', type: 'toggle', points: 1, description: 'Measured 10 cm below tibial tuberosity' },
        { name: 'pitting-edema', label: 'Pitting edema confined to symptomatic leg', type: 'toggle', points: 1 },
        { name: 'collateral-veins', label: 'Collateral superficial veins (non-varicose)', type: 'toggle', points: 1 },
        { name: 'prior-dvt', label: 'Previously documented DVT', type: 'toggle', points: 1 },
        { name: 'alternative-dx', label: 'Alternative diagnosis at least as likely as DVT', type: 'toggle', points: -2, description: 'Subtract 2 points if YES — e.g., cellulitis, Baker cyst, muscle strain' },
    ],
    results: [
        {
            min: -Infinity, max: 1,
            label: 'Score ≤1',
            risk: 'DVT Unlikely (~5% prevalence)',
            mortality: '**WORKUP:**\n• Order high-sensitivity D-dimer\n• If D-dimer **negative** → DVT excluded, no imaging needed\n• If D-dimer **positive** → proceed to whole-leg or proximal compression ultrasound\n\n**SAFETY:**\n• Validated for outpatient and ED — 3-month VTE rate <1% if Wells ≤1 and D-dimer negative\n• Adjust D-dimer cutoff for age ≥50: age × 10 ng/mL (FEU) or age × 5 (DDU) — improves specificity in elderly',
            colorVar: '--color-primary',
        },
        {
            min: 2, max: Infinity,
            label: 'Score ≥2',
            risk: 'DVT Likely (~28% prevalence)',
            mortality: '**WORKUP:**\n• Skip D-dimer — go directly to compression ultrasound\n• Whole-leg ultrasound preferred (single negative scan rules out DVT)\n• If proximal-only US negative → repeat in 1 week OR add D-dimer (negative D-dimer + negative proximal US rules out)\n\n**IF US POSITIVE:**\n• Anticoagulate per institutional pathway\n• Risk-stratify (provoked vs unprovoked, cancer, prior VTE) for treatment duration\n• Consider thrombophilia workup if young, idiopathic, or recurrent',
            colorVar: '--color-warning',
        },
    ],
    thresholdNote: 'Modified 2-tier Wells (2003): score ≤1 = DVT unlikely; ≥2 = DVT likely. Use D-dimer only in the unlikely group; ultrasound is first-line in the likely group. The original 3-tier version (low <2, moderate 2, high ≥3) is now superseded by the 2-tier version for ED workflows.',
    citations: [
        'Wells PS et al. Evaluation of D-dimer in the diagnosis of suspected deep-vein thrombosis. NEJM. 2003;349(13):1227-1235.',
        'Lim W et al. American Society of Hematology 2018 guidelines for management of venous thromboembolism: diagnosis of venous thromboembolism. Blood Adv. 2018;2(22):3226-3256.',
    ],
};
export const MASCC_SCORE_CALCULATOR = {
    id: 'mascc-score',
    title: 'MASCC Risk Index',
    subtitle: 'Febrile Neutropenia Risk Stratification',
    description: 'Multinational Association of Supportive Care in Cancer (MASCC) risk index for febrile neutropenia. Score \u226521 identifies low-risk patients eligible for outpatient oral antibiotic therapy. Validated in adults with chemo-induced FN.',
    fields: [
        { name: 'burden', label: 'Burden of Illness', type: 'select', points: 0, description: 'Symptom severity at presentation', selectOptions: [
                { label: 'No or mild symptoms', points: 5 },
                { label: 'Moderate symptoms', points: 3 },
                { label: 'Severe / moribund', points: 0 },
            ] },
        { name: 'no-hypotension', label: 'No Hypotension (SBP >90)', type: 'toggle', points: 5 },
        { name: 'no-copd', label: 'No Active COPD', type: 'toggle', points: 4 },
        { name: 'solid-tumor', label: 'Solid Tumor OR Heme with No Prior Fungal Infection', type: 'toggle', points: 4 },
        { name: 'no-dehydration', label: 'No Dehydration Requiring Parenteral Fluids', type: 'toggle', points: 3 },
        { name: 'outpatient-onset', label: 'Outpatient Status at Fever Onset', type: 'toggle', points: 3 },
        { name: 'age-under-60', label: 'Age <60 years', type: 'toggle', points: 2 },
    ],
    results: [
        { min: 0, max: 21, label: 'High Risk', risk: 'Hospital admission, IV broad-spectrum antibiotics within 60 minutes', mortality: 'Higher complication rate (~36%) without inpatient management', colorVar: '--color-danger' },
        { min: 21, max: 27, label: 'Low Risk', risk: 'Eligible for outpatient oral therapy if reliable, no high-risk features, close follow-up available', mortality: 'Complication rate ~6%, mortality <1% with oral abx', colorVar: '--color-primary' },
    ],
    thresholdNote: 'Score \u226521 = LOW risk \u2192 consider outpatient oral cipro 750 mg PO BID + amox-clav 875/125 PO BID (or cipro + clinda for PCN allergy). Score <21 = HIGH risk \u2192 admit, IV antibiotics. Always overrides to high risk regardless of MASCC: ANC <100 expected >7 days, hemodynamic instability, mucositis grade 3-4, GI symptoms, pulmonary infiltrate, hepatic/renal dysfunction.',
    citations: [
        'Klastersky J, et al. The Multinational Association for Supportive Care in Cancer Risk Index. J Clin Oncol. 2000;18(16):3038-3051.',
        'Freifeld AG, et al. Clinical Practice Guideline for the Use of Antimicrobial Agents in Neutropenic Patients with Cancer: 2010 Update by IDSA. Clin Infect Dis. 2011;52(4):e56-e93.',
        'NCCN Clinical Practice Guidelines: Prevention and Treatment of Cancer-Related Infections. v2.2024.',
    ],
};
export const CORRECTED_CALCIUM_CALCULATOR = {
    id: 'corrected-calcium',
    title: 'Corrected Calcium',
    subtitle: 'Albumin-Adjusted Calcium',
    description: 'Corrects measured total calcium for hypoalbuminemia. Formula: Corrected Ca = Measured Ca + 0.8 \u00d7 (4.0 \u2212 Albumin). Ionized calcium is the gold standard but corrected calcium is a useful estimate when ionized is unavailable.',
    fields: [
        { name: 'measured-ca', label: 'Measured Total Calcium', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL', description: 'Lab-reported serum calcium' },
        { name: 'albumin', label: 'Serum Albumin', type: 'number', points: 0, valueIsPoints: true, unit: 'g/dL', description: 'Lab-reported serum albumin (normal 4.0)' },
    ],
    results: [],
    thresholdNote: 'Corrected Ca >10.5 = hypercalcemia. >12 = moderate (symptoms typical: polyuria, constipation, AMS). >14 = severe (hypercalcemic crisis \u2014 IVF + calcitonin + bisphosphonate). Ionized Ca >5.6 mg/dL is the gold standard threshold for severe hypercalcemia. The 0.8 correction underestimates true ionized Ca in critical illness \u2014 order ionized Ca when available.',
    citations: [
        'Payne RB, et al. Interpretation of serum calcium in patients with abnormal serum proteins. BMJ. 1973;4(5893):643-646.',
        'Stewart AF. Hypercalcemia Associated with Cancer. N Engl J Med. 2005;352(4):373-379.',
        'Goldner W. Cancer-Related Hypercalcemia. J Oncol Pract. 2016;12(5):426-432.',
    ],
    computeResult: (values) => {
        const ca = values['measured-ca'] || 0;
        const alb = values['albumin'] || 0;
        if (ca <= 0 || alb <= 0) {
            return { value: '--', label: 'Enter values', description: 'Enter measured calcium and albumin to calculate corrected calcium.', colorVar: '--color-text-muted' };
        }
        const correction = 0.8 * (4.0 - alb);
        const corrected = Math.round((ca + correction) * 10) / 10;
        let label;
        let colorVar;
        let interp;
        if (corrected < 8.5) {
            label = 'Hypocalcemia';
            colorVar = '--color-warning';
            interp = 'Workup hypocalcemia (vit D, PTH, Mg, phos).';
        }
        else if (corrected <= 10.5) {
            label = 'Normal';
            colorVar = '--color-primary';
            interp = 'No hypercalcemia. Reassess clinical context.';
        }
        else if (corrected <= 12) {
            label = 'Mild Hypercalcemia';
            colorVar = '--color-warning';
            interp = 'IVF NS 200-300 mL/hr if symptomatic. Workup malignancy/hyperPTH.';
        }
        else if (corrected <= 14) {
            label = 'Moderate Hypercalcemia';
            colorVar = '--color-warning';
            interp = 'IVF aggressively. Add calcitonin 4 IU/kg SC q12h + zoledronic acid 4 mg IV. Admit.';
        }
        else {
            label = 'Severe Hypercalcemia (Crisis)';
            colorVar = '--color-danger';
            interp = 'EMERGENCY: IVF NS 200-300 mL/hr + calcitonin 4 IU/kg SC q12h + zoledronic acid 4 mg IV over 15 min (or denosumab 120 mg SC if CrCl <30). Cardiac monitor, ICU.';
        }
        return {
            value: `${corrected} mg/dL`,
            label,
            description: `**MEASURED CA:** ${ca} mg/dL\n\n**ALBUMIN:** ${alb} g/dL\n\n**CORRECTION:** ${correction >= 0 ? '+' : ''}${Math.round(correction * 10) / 10} mg/dL (0.8 \u00d7 [4.0 \u2212 ${alb}])\n\n**CORRECTED CA:** **${corrected} mg/dL**\n\n**INTERPRETATION:** ${interp}\n\n**Pearl:** When available, ionized Ca is the gold standard. The 0.8 formula underestimates true ionized Ca in critical illness (ICU, sepsis, acid-base disorders).`,
            colorVar,
        };
    },
};
// =====================================================================
// RIGHT HEART FAILURE CALCULATORS (sPESI defined earlier above)
// =====================================================================
export const BOVA_CALCULATOR = {
    id: 'bova',
    title: 'BOVA Score',
    subtitle: 'Risk Stratification for Intermediate-Risk PE',
    description: 'Bova score (2014) stratifies normotensive PE patients into 3 stages by 30-day risk of PE-related complications (death, hemodynamic collapse, or recurrence). Use only in hemodynamically stable PE.',
    fields: [
        { name: 'sbp', label: 'Systolic BP 90-100 mmHg', type: 'select', points: 0, selectOptions: [{ label: 'No', points: 0 }, { label: 'Yes (+2)', points: 2 }] },
        { name: 'troponin', label: 'Elevated cardiac troponin', type: 'select', points: 0, selectOptions: [{ label: 'No', points: 0 }, { label: 'Yes (+2)', points: 2 }] },
        { name: 'rv', label: 'RV dysfunction on echo or CT (RV/LV ≥1.0)', type: 'select', points: 0, selectOptions: [{ label: 'No', points: 0 }, { label: 'Yes (+2)', points: 2 }] },
        { name: 'hr', label: 'Heart rate ≥110 bpm', type: 'select', points: 0, selectOptions: [{ label: 'No', points: 0 }, { label: 'Yes (+1)', points: 1 }] },
    ],
    results: [],
    thresholdNote: 'Stage I = 0-2 pts (4.4% complications). Stage II = 3-4 pts (18%). Stage III = >4 pts (42%).',
    citations: [
        'Bova C, Sanchez O, Prandoni P, et al. Identification of intermediate-risk patients with acute symptomatic pulmonary embolism. Eur Respir J. 2014;44(3):694-703.',
    ],
    computeResult: (values) => {
        const total = ['sbp', 'troponin', 'rv', 'hr']
            .reduce((sum, k) => sum + (Number(values[k]) || 0), 0);
        if (total <= 2) {
            return {
                value: `${total}`,
                label: 'Stage I — Low risk (4.4% complications)',
                description: `**BOVA = ${total} (Stage I)**\n\nStandard anticoagulation + telemetry. No advanced therapy unless decompensation.`,
                colorVar: '--color-primary',
            };
        }
        if (total <= 4) {
            return {
                value: `${total}`,
                label: 'Stage II — Intermediate risk (18% complications)',
                description: `**BOVA = ${total} (Stage II)**\n\n**Consider PERT activation.** Discuss CDT vs continued anticoag based on local resources, patient trajectory, and bleed risk.`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: `${total}`,
            label: 'Stage III — High risk (42% complications)',
            description: `**BOVA = ${total} (Stage III)**\n\n**Activate PERT now.** Strong consideration for catheter-directed therapy (CDT/EKOS) or mechanical thrombectomy (FlowTriever). Heparin while awaiting decision.`,
            colorVar: '--color-danger',
        };
    },
};
export const HALF_DOSE_ALTEPLASE_CALCULATOR = {
    id: 'half-dose-alteplase',
    title: 'Half-Dose Alteplase (MOPETT)',
    subtitle: 'Weight-Based Dosing for Submassive PE',
    description: 'MOPETT protocol (Sharifi 2013): half-dose alteplase 0.5 mg/kg (max 50 mg) for submassive PE. Reduced pulmonary hypertension and recurrent PE at 28 mo without bleed signal in 121-pt single-center RCT. Not yet societal standard but used at many centers when systemic full-dose deemed too risky.',
    fields: [
        { name: 'weight', label: 'Patient weight (kg)', type: 'number', points: 0, valueIsPoints: true, unit: 'kg' },
    ],
    results: [],
    thresholdNote: 'Hold UFH during infusion; restart when aPTT <80 post-lytic. Escalate to full-dose 100 mg/2hr if decompensating.',
    citations: [
        'Sharifi M, Bay C, Skrocki L, et al. Moderate Pulmonary Embolism Treated With Thrombolysis (MOPETT). Am J Cardiol. 2013;111(2):273-277.',
    ],
    computeResult: (values) => {
        const weight = Number(values.weight) || 0;
        if (weight < 30) {
            return {
                value: '—',
                label: 'Enter patient weight',
                description: '**Weight required** (≥30 kg).',
                colorVar: '--color-text-muted',
            };
        }
        const weightDose = Math.round(weight * 0.5 * 10) / 10;
        const totalDose = Math.min(weightDose, 50);
        const bolus = Math.round(totalDose * 0.2 * 10) / 10;
        const infusion = Math.round((totalDose - bolus) * 10) / 10;
        const cap = weightDose > 50 ? ' (capped at 50 mg max)' : '';
        return {
            value: `${totalDose} mg`,
            label: `Half-dose alteplase ${totalDose} mg total${cap}`,
            description: `**MOPETT half-dose for ${weight} kg patient:**\n\n• **Bolus ${bolus} mg IV over 1 min**\n• **Then ${infusion} mg IV over 2 hours**\n\n• Hold UFH during infusion\n• Restart UFH (no bolus) when aPTT <80\n• If decompensation → escalate to full-dose 100 mg/2hr or push 50 mg`,
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// Centor / McIsaac Score — Adult Pharyngitis (Strep Throat)
// -------------------------------------------------------------------
export const CENTOR_MCISAAC_SCORE_CALCULATOR = {
    id: 'centor-mcisaac-score',
    title: 'Centor / McIsaac Score',
    subtitle: 'Adult pharyngitis — GAS likelihood and testing/treatment decision',
    description: 'Modified McIsaac 5-point score adapted from Centor 4-point criteria. Risk-stratifies adult sore throat for Group A Strep (GAS) and guides rapid antigen testing and empiric treatment per IDSA 2012 and AHA 2009. Does not replace clinical judgment; always screen separately for airway threats and dangerous mimics (peritonsillar abscess, Lemierre, epiglottitis, Ludwig).',
    fields: [
        { name: 'fever', label: 'Fever > 38°C (100.4°F)', type: 'toggle', points: 1 },
        { name: 'no-cough', label: 'Absence of cough', type: 'toggle', points: 1 },
        { name: 'tender-lad', label: 'Tender anterior cervical lymphadenopathy', type: 'toggle', points: 1 },
        { name: 'exudate', label: 'Tonsillar exudate or swelling', type: 'toggle', points: 1 },
        {
            name: 'age',
            label: 'Age band',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Age 3-14', points: 1 },
                { label: 'Age 15-44', points: 0 },
                { label: 'Age ≥45', points: -1 },
            ],
        },
    ],
    results: [
        { min: -Infinity, max: 2, label: 'Score ≤1', risk: 'Low Risk', mortality: '~1-10% GAS likelihood. No rapid antigen test, no antibiotics. Symptomatic care (NSAID + APAP, salt-water gargle, ± single-dose dexamethasone for severe odynophagia). Always screen separately for dangerous mimics. Return precautions for drool, trismus, neck swelling, voice change, persistent fever >72h.', colorVar: '--color-primary' },
        { min: 2, max: 4, label: 'Score 2-3', risk: 'Intermediate', mortality: '~10-35% GAS likelihood. Obtain rapid GAS antigen (or NAAT). Treat only if positive — first-line pen V 500 mg PO BID-TID × 10 days, or amoxicillin 1 g PO daily × 10 days. IDSA does not require back-up culture in adults with negative rapid antigen.', colorVar: '--color-warning' },
        { min: 4, max: Infinity, label: 'Score ≥4', risk: 'High Risk', mortality: '~50-65% GAS likelihood. Obtain rapid GAS antigen; many protocols accept empiric treatment per local resistance pattern and follow-up reliability. Pen V 500 mg PO BID-TID × 10 days (first-line); amoxicillin 1 g PO daily × 10 days; benzathine PCN G 1.2 MU IM × 1 if adherence concern. PCN-allergic: cephalexin 500 mg PO BID × 10 days; severe allergy: clindamycin 300 mg PO TID × 10 days.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'McIsaac 5-point: fever +1, no cough +1, tender anterior cervical LAD +1, tonsillar exudate +1, age 3-14 +1 / 15-44 0 / ≥45 −1. Score ≤1 no test/no abx, 2-3 rapid antigen and treat if positive, ≥4 rapid antigen with empiric treatment per local protocol. Does not exclude dangerous mimics — screen separately.',
    citations: [
        'Shulman ST, et al. Clinical practice guideline for GAS pharyngitis: 2012 IDSA update. Clin Infect Dis. 2012;55(10):e86-e102.',
        'McIsaac WJ, et al. Empirical validation of guidelines for the management of pharyngitis in children and adults. JAMA. 2004;291(13):1587-1595.',
        'Centor RM, et al. The diagnosis of strep throat in adults in the emergency room. Med Decis Making. 1981;1(3):239-246.',
        'Gerber MA, et al. Prevention of rheumatic fever and diagnosis and treatment of acute streptococcal pharyngitis: AHA scientific statement. Circulation. 2009;119(11):1541-1551.',
    ],
};
// -------------------------------------------------------------------
// AAS Score (Sammalkorpi 2014) — Adult Appendicitis dead-calc fix
// -------------------------------------------------------------------
export const AAS_SCORE_CALCULATOR = {
    id: 'aas-score',
    title: 'Adult Appendicitis Score (AAS)',
    subtitle: 'Sammalkorpi 2014 — stratify appendicitis probability',
    description: 'The AAS combines clinical findings, sex/age-stratified scoring, and inflammatory markers. ≥16 high probability; 11-15 intermediate (image); <11 low (observe/discharge with safety net).',
    fields: [
        { name: 'rlq-pain', label: 'Pain in RLQ', type: 'toggle', points: 2 },
        { name: 'migration', label: 'Pain migration to RLQ', type: 'toggle', points: 2 },
        { name: 'rlq-tenderness', label: 'RLQ tenderness on exam', type: 'toggle', points: 3 },
        { name: 'guarding-mild', label: 'Guarding — mild', type: 'toggle', points: 2 },
        { name: 'guarding-mod-severe', label: 'Guarding — moderate or severe', type: 'toggle', points: 4 },
        { name: 'female-16-49', label: 'Female age 16-49 (sex/age modifier)', type: 'toggle', points: -1 },
        { name: 'male-or-other-female', label: 'Male, or female ≥50 or <16 (sex/age modifier)', type: 'toggle', points: 1 },
        { name: 'wbc-7-10', label: 'WBC 7.2-10.9 ×10⁹/L', type: 'toggle', points: 1 },
        { name: 'wbc-10-14', label: 'WBC 10.9-14.0 ×10⁹/L', type: 'toggle', points: 2 },
        { name: 'wbc-gt-14', label: 'WBC ≥14.0 ×10⁹/L', type: 'toggle', points: 3 },
        { name: 'pmn-pct', label: 'PMN ≥75%', type: 'toggle', points: 2 },
        { name: 'crp-4-49', label: 'CRP 4-49 mg/L (or symptoms <24 h with elevated CRP)', type: 'toggle', points: 2 },
        { name: 'crp-50-plus', label: 'CRP ≥50 mg/L (symptoms ≥24 h)', type: 'toggle', points: 1 },
    ],
    results: [
        { min: -100, max: 11, label: 'Low probability', risk: 'Appendicitis unlikely', mortality: 'Observe / discharge with safety net + 12-24 h reassessment', colorVar: '--color-success' },
        { min: 11, max: 16, label: 'Intermediate probability', risk: 'Image to clarify', mortality: 'CT abdomen/pelvis (or ultrasound in young/thin/peds/pregnancy)', colorVar: '--color-warning' },
        { min: 16, max: 999, label: 'High probability', risk: 'Appendicitis likely', mortality: 'Surgical consult + imaging confirmation; antibiotics + OR planning', colorVar: '--color-danger' },
    ],
    thresholdNote: '<11 Low (observe/dispo). 11-15 Intermediate (image). ≥16 High (surgical pathway). Sammalkorpi 2014 derivation cohort: AUC 0.882.',
    citations: [
        'Sammalkorpi HE, Mentula P, Leppäniemi A. A new adult appendicitis score improves diagnostic accuracy of acute appendicitis — a prospective study. BMC Gastroenterol. 2014;14:114.',
        'Sammalkorpi HE, et al. The Adult Appendicitis Score is accurate in identifying patients with low or high probability of acute appendicitis. World J Surg. 2017;41(7):1741-1748.',
    ],
};
// -------------------------------------------------------------------
// Alvarado Score (MANTRELS) — Adult Appendicitis dead-calc fix
// -------------------------------------------------------------------
export const ALVARADO_CALCULATOR = {
    id: 'alvarado',
    title: 'Alvarado Score',
    subtitle: 'MANTRELS — classic appendicitis screen',
    description: 'Eight-item score (max 10). ≤3 low risk (discharge with safety net). 4-6 intermediate (image / observe). ≥7 high risk (surgical pathway). Useful screen, but less specific than AAS — newer scores have better calibration in adults.',
    fields: [
        { name: 'migration', label: 'M — Migration of pain to RLQ', type: 'toggle', points: 1 },
        { name: 'anorexia', label: 'A — Anorexia', type: 'toggle', points: 1 },
        { name: 'nausea-vomiting', label: 'N — Nausea or vomiting', type: 'toggle', points: 1 },
        { name: 'rlq-tenderness', label: 'T — Tenderness in RLQ', type: 'toggle', points: 2 },
        { name: 'rebound', label: 'R — Rebound tenderness', type: 'toggle', points: 1 },
        { name: 'elevated-temp', label: 'E — Elevated temperature >37.3 °C / 99.1 °F', type: 'toggle', points: 1 },
        { name: 'leukocytosis', label: 'L — Leukocytosis WBC >10 ×10⁹/L', type: 'toggle', points: 2 },
        { name: 'shift', label: 'S — Shift to left (PMN >75%)', type: 'toggle', points: 1 },
    ],
    results: [
        { min: 0, max: 4, label: 'Low risk', risk: 'Appendicitis unlikely', mortality: 'Discharge with strict return precautions + 12-24 h reassessment', colorVar: '--color-success' },
        { min: 4, max: 7, label: 'Intermediate risk', risk: 'Image / observe', mortality: 'CT abdomen/pelvis or ultrasound; serial exams', colorVar: '--color-warning' },
        { min: 7, max: 999, label: 'High risk', risk: 'Appendicitis likely', mortality: 'Surgical consult + imaging confirmation; antibiotics + OR planning', colorVar: '--color-danger' },
    ],
    thresholdNote: '≤3 Low, 4-6 Intermediate, ≥7 High. Note: AAS (Sammalkorpi 2014) has higher AUC in adults — consider AAS as primary, Alvarado as adjunct.',
    citations: [
        'Alvarado A. A practical score for the early diagnosis of acute appendicitis. Ann Emerg Med. 1986;15(5):557-564.',
        'Ohle R, et al. The Alvarado score for predicting acute appendicitis: a systematic review. BMC Med. 2011;9:139.',
    ],
};
export const LCC_IOP_CALCULATOR = {
    id: 'lcc-iop',
    title: 'OCS — IOP Action Tier',
    subtitle: 'Orbital Compartment Syndrome decision support',
    description: 'Maps measured intraocular pressure plus the clinical picture to an action tier for suspected orbital compartment syndrome. Decompression is a CLINICAL decision — never delay canthotomy to obtain a number, and never measure IOP if globe rupture is suspected.',
    fields: [
        { name: 'iop', label: 'Intraocular Pressure', type: 'number', points: 0, valueIsPoints: true, unit: 'mmHg', description: 'Tono-Pen / tonometry. Normal 10–21 mmHg. Skip if globe rupture suspected.' },
        { name: 'symptoms', label: 'Vision threat present (\u2193 acuity, RAPD, severe pain, or tense proptotic orbit)', type: 'toggle', points: 1, description: 'Any objective sign the eye is threatened' },
    ],
    results: [],
    thresholdNote: 'Thresholds: IOP >40 mmHg = decompress now; IOP >30 mmHg WITH symptoms = call ophthalmology and prepare to decompress. Retinal ischemia is irreversible at ~90–120 min from onset. A clinically obvious OCS (proptosis + tense orbit + RAPD) warrants decompression regardless of the number.',
    citations: [
        'McCallum E, et al. Orbital Compartment Syndrome: An Update. StatPearls NBK557476. 2024.',
        'EyeWiki (AAO). Orbital Compartment Syndrome.',
        'Murali S, et al. Orbital compartment syndrome: pearls and pitfalls. JACEP Open. 2021;2(2):e12372. PMID 33778806.',
    ],
    computeResult: (values) => {
        const iop = values['iop'] || 0;
        const symptoms = (values['symptoms'] || 0) > 0;
        if (iop <= 0) {
            return {
                value: '--',
                label: 'Enter IOP',
                description: 'Enter a measured IOP. **If the picture is clinically obvious (proptosis + tense orbit + RAPD), decompress now — do NOT wait for a number, CT, or ophthalmology.** Do not measure IOP if globe rupture is suspected.',
                colorVar: '--color-text-muted',
            };
        }
        if (iop > 40) {
            return {
                value: `${Math.round(iop)} mmHg`,
                label: 'DECOMPRESS NOW',
                description: 'IOP >40 mmHg → emergent **lateral canthotomy + inferior cantholysis now**. Screen quickly for globe rupture (enophthalmos, teardrop pupil, IOP <5, Seidel+) but do not delay a threatened eye. The cantholysis is the decompressing step — do not stop at the skin cut.',
                colorVar: '--color-danger',
            };
        }
        if (iop > 30 && symptoms) {
            return {
                value: `${Math.round(iop)} mmHg`,
                label: 'PREPARE TO DECOMPRESS',
                description: 'IOP >30 mmHg WITH a vision threat → call ophthalmology and **prepare to decompress**. Trend closely; if IOP climbs >40, acuity drops, or an RAPD appears, perform canthotomy + inferior cantholysis. Elevate HOB; reverse anticoagulation if feasible.',
                colorVar: '--color-warning',
            };
        }
        if (iop > 21) {
            return {
                value: `${Math.round(iop)} mmHg`,
                label: 'ELEVATED — RE-EXAMINE',
                description: 'IOP above normal (21) but not yet at the procedural threshold. **Serial exams q15–30 min** (acuity, RAPD, IOP, proptosis, lid tension), HOB up, urgent ophthalmology + CT orbit. Return to the decompression pathway the moment OCS declares (IOP >40, or >30 with symptoms).',
                colorVar: '--color-warning',
            };
        }
        return {
            value: `${Math.round(iop)} mmHg`,
            label: 'Within normal range',
            description: 'IOP 10–21 mmHg is normal. OCS is unlikely on pressure alone — but trust the clinical picture: a tense, proptotic orbit with an RAPD can still be OCS. Re-examine if the mechanism is concerning.',
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Norepinephrine Infusion Calculator
// -------------------------------------------------------------------
export const NOREPI_CALCULATOR = {
    id: 'norepi-calc',
    title: 'Norepinephrine Infusion',
    subtitle: 'Weight-based dose to pump rate (mL/hr)',
    description: 'Converts a weight-based norepinephrine dose (mcg/kg/min) to a pump rate in mL/hr for the selected bag concentration, and echoes the mcg/min equivalent as a sanity check.',
    fields: [
        { name: 'weight', label: 'Weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg', description: 'ACTUAL body weight (not ideal body weight).' },
        {
            name: 'concentration',
            label: 'Bag concentration',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            description: 'Confirm against the physical bag label.',
            selectOptions: [
                { label: '16 mcg/mL (4 mg in 250 mL)', points: 16 },
                { label: '32 mcg/mL (8 mg in 250 mL)', points: 32 },
                { label: '64 mcg/mL (16 mg in 250 mL)', points: 64 },
                { label: '8 mcg/mL (4 mg in 500 mL)', points: 8 },
            ],
        },
        { name: 'dose', label: 'Dose', type: 'number', points: 0, valueIsPoints: true, unit: 'mcg/kg/min', description: 'Weight-based. Typical start 0.05, titrate to MAP ≥65.' },
    ],
    results: [],
    thresholdNote: 'Dosed in mcg/kg/min in this tool. Many institutions order norepinephrine in mcg/min (non-weight-based) — confirm which convention your order set uses before entering a number, because the two differ by roughly the patient\'s weight. Titrate to MAP, not to a fixed rate, and reassess volume status before every escalation. Not a substitute for treating the cause: exclude tamponade, tension pneumothorax, pulmonary embolism, adrenal insufficiency, and occult haemorrhage. In peripartum cardiomyopathy, norepinephrine addresses pressure, not output — do not titrate it against a cardiac-index target. Verify the bag concentration against the label every time; this calculator is only as correct as the concentration you select.',
    citations: [
        'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021. Crit Care Med. 2021;49(11):e1063-e1143. PMID 34605781.',
        'De Backer D, Biston P, Devriendt J, et al. Comparison of dopamine and norepinephrine in the treatment of shock. N Engl J Med. 2010;362(9):779-789. PMID 20200382.',
        'Bauersachs J, König T, van der Meer P, et al. Pathophysiology, diagnosis and management of peripartum cardiomyopathy: a position statement from the HFA of the ESC. Eur J Heart Fail. 2019;21(7):827-843. PMID 31243866.',
        'ASHP/ISMP. Standardize 4 Safety Initiative — Adult Continuous Infusion Standards.',
    ],
    computeResult: (values) => {
        const wt = values['weight'] || 0;
        const conc = values['concentration'] || 16;
        const dose = values['dose'] || 0;
        const commonTail = '\n\n**IN PERIPARTUM CARDIOMYOPATHY SPECIFICALLY:**\n• Norepinephrine is for **MAP <65**, not for low output\n• The failing peripartum ventricle needs **inotropy** — pair with dobutamine or milrinone\n• Afterload from pure vasoconstriction can worsen forward flow in a dilated ventricle\n• Avoid bromocriptine plus a vasoconstrictor without cardiology input\n\n**ACCESS:**\n• Central line preferred. **Do not delay starting it for central access** — peripheral norepinephrine through a well-sited proximal IV for a short period is acceptable and safer than sustained hypotension.\n• Extravasation: stop, aspirate, leave the cannula in, **phentolamine 5–10 mg in 10–15 mL saline** infiltrated locally. Nitroglycerin paste is an alternative.\n\n**⚠ TWO NOREPINEPHRINE PRODUCTS EXIST** — norepinephrine **base** and norepinephrine **bitartrate** (1 mg/mL vs 2 mg/mL). **Read the vial, not the shelf label.** A mix-up doubles or halves every dose.';
        if (wt <= 0 || dose <= 0) {
            return {
                value: '--',
                label: 'Enter weight and dose',
                description: `Enter **actual body weight** in kg and the dose in **mcg/kg/min**.\n\n• Usual start **0.05 mcg/kg/min**, titrate q2–5 min to **MAP ≥65**\n• Usual working range **0.05–0.5 mcg/kg/min**\n\nThe selected concentration is **${conc} mcg/mL** — confirm it against the bag.`,
                colorVar: '--color-text-muted',
            };
        }
        const mcgPerMin = Math.round(dose * wt * 100) / 100;
        const mcgPerHr = Math.round(mcgPerMin * 60);
        const mlPerHr = Math.round((mcgPerMin * 60 / conc) * 10) / 10;
        let label;
        let colorVar;
        let volumeFlag = '';
        if (dose > 1.0) {
            label = 'Refractory-shock dose';
            colorVar = '--color-danger';
        }
        else if (dose > 0.5) {
            label = 'High dose — add a second agent';
            colorVar = '--color-danger';
        }
        else {
            label = 'Standard vasopressor range';
            colorVar = '--color-decision-active';
        }
        if (mlPerHr > 100) {
            colorVar = '--color-danger';
            volumeFlag = `\n\n**⚠ ${mlPerHr} mL/hr is a large fluid volume** — roughly ${Math.round(mlPerHr * 24 / 100) / 10} L/day. **Concentrate the bag** rather than volume-load the patient, especially in cardiomyopathy or renal failure.`;
        }
        return {
            value: `${mlPerHr} mL/hr`,
            label,
            description: `**${dose} mcg/kg/min × ${wt} kg = ${mcgPerMin} mcg/min = ${mcgPerHr} mcg/hr**\n**Concentration: ${conc} mcg/mL**${volumeFlag}\n\n**DOSE RANGE:**\n• **Start 0.05 mcg/kg/min**, titrate q2–5 min to **MAP ≥65**\n• Usual working range **0.05–0.5 mcg/kg/min**\n• **>0.5** — add vasopressin 0.03–0.04 U/min and reassess the diagnosis\n• **>1.0** — refractory shock${commonTail}`,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Dobutamine Infusion Calculator
// -------------------------------------------------------------------
export const DOBUTAMINE_CALCULATOR = {
    id: 'dobutamine-calc',
    title: 'Dobutamine Infusion',
    subtitle: 'Weight-based inotrope dose to pump rate (mL/hr)',
    description: 'Converts a weight-based dobutamine dose (mcg/kg/min) to a pump rate in mL/hr for the selected bag concentration. Dobutamine is an inotrope, not a vasopressor — it frequently lowers MAP.',
    fields: [
        { name: 'weight', label: 'Weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg', description: 'ACTUAL body weight (not ideal body weight).' },
        {
            name: 'concentration',
            label: 'Bag concentration',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            description: 'Three concentrations are in common use and they differ 4-fold. Read the bag.',
            selectOptions: [
                { label: '4000 mcg/mL (1 g in 250 mL) — ASHP standard', points: 4000 },
                { label: '2000 mcg/mL (500 mg in 250 mL)', points: 2000 },
                { label: '1000 mcg/mL (250 mg in 250 mL)', points: 1000 },
            ],
        },
        { name: 'dose', label: 'Dose', type: 'number', points: 0, valueIsPoints: true, unit: 'mcg/kg/min', description: 'Start 2–3, titrate to perfusion every 10–15 min. Usual ceiling 20.' },
    ],
    results: [],
    thresholdNote: 'An inotrope, not a vasopressor — it does not treat vasodilatory shock and it frequently LOWERS MAP. Do not use as the sole agent in undifferentiated hypotension. Avoid in hypertrophic obstructive cardiomyopathy (worsens outflow obstruction) and use extreme caution in severe aortic stenosis. Correct hypovolaemia before starting; dobutamine in an underfilled ventricle just produces tachycardia. Blunted effect in patients on chronic beta-blockers — consider milrinone instead. Titrate against cardiac index and perfusion markers, not against MAP. Standard concentrations vary between institutions; the 4000 mcg/mL option is the ASHP Standardize 4 Safety standard, but 2000 mcg/mL premixes are widespread — read the bag. Dobutamine and dopamine are look-alike, sound-alike drugs dosed in the same units with completely different haemodynamics.',
    citations: [
        'van Diepen S, Katz JN, Albert NM, et al. Contemporary Management of Cardiogenic Shock: A Scientific Statement From the American Heart Association. Circulation. 2017;136(16):e232-e268. PMID 28923988.',
        'Kapur NK, Kanwar M, Sinha SS, et al. 2025 ACC Concise Clinical Guidance on the Evaluation and Management of Cardiogenic Shock. J Am Coll Cardiol. 2025. PMID 40100174.',
        'Bauersachs J, König T, van der Meer P, et al. Pathophysiology, diagnosis and management of peripartum cardiomyopathy: HFA of the ESC position statement. Eur J Heart Fail. 2019;21(7):827-843. PMID 31243866.',
        'Heidenreich PA, Bozkurt B, Aguilar D, et al. 2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure. Circulation. 2022;145(18):e895-e1032. PMID 35363499.',
        'ASHP/ISMP. Standardize 4 Safety Initiative — Adult Continuous Infusion Standards (dobutamine 4,000 mcg/mL).',
    ],
    computeResult: (values) => {
        const wt = values['weight'] || 0;
        const conc = values['concentration'] || 4000;
        const dose = values['dose'] || 0;
        const commonTail = '\n\n**TITRATE TO PERFUSION, NOT TO BLOOD PRESSURE:**\n• Lactate clearance, mentation, urine output, mixed venous saturation, cardiac index\n• **Dobutamine will often drop the MAP** — beta-2 vasodilation. That is expected, not failure.\n• If the MAP falls below 65, add norepinephrine. Do not abandon the inotrope.\n\n**IN PERIPARTUM CARDIOMYOPATHY:**\n• First-line inotrope in cardiogenic shock from PPCM\n• Alternative: **milrinone 0.375–0.75 mcg/kg/min** — better if the patient is on a beta-blocker, but it is renally cleared with a long half-life\n• Escalate early to mechanical support and a shock team. PPCM often recovers if you bridge it.\n\n**WATCH FOR:**\n• Tachycardia and new atrial or ventricular arrhythmia\n• Chest pain or ischaemic ECG change\n• **Tachyphylaxis after 24–72 h** — receptor downregulation\n• **Blunted response on chronic beta-blockade** — switch to milrinone rather than escalating dobutamine\n\n**DOBUTAMINE IS NOT A VASOPRESSOR.** It will not fix vasoplegia.';
        if (wt <= 0 || dose <= 0) {
            return {
                value: '--',
                label: 'Enter weight and dose',
                description: `Enter **actual body weight** in kg and the dose in **mcg/kg/min**.\n\n• **Start 2–3 mcg/kg/min**, titrate every 10–15 min\n• Usual range **2–20 mcg/kg/min**\n\nThe selected concentration is **${conc} mcg/mL** — confirm it against the bag.`,
                colorVar: '--color-text-muted',
            };
        }
        const mcgPerMin = Math.round(dose * wt * 10) / 10;
        const mlPerHr = Math.round((mcgPerMin * 60 / conc) * 10) / 10;
        let label;
        let colorVar;
        let band;
        if (dose < 2) {
            label = 'Below the usual therapeutic range';
            colorVar = '--color-text-muted';
            band = '**BELOW THE USUAL RANGE.** Little inotropic effect is expected under 2 mcg/kg/min.';
        }
        else if (dose <= 10) {
            label = 'Standard inotropic range';
            colorVar = '--color-primary';
            band = '**STANDARD INOTROPIC RANGE.** Titrate every 10–15 min against perfusion markers, not against MAP.';
        }
        else if (dose <= 15) {
            label = 'Higher range — watch for tachyarrhythmia';
            colorVar = '--color-warning';
            band = '**HIGHER RANGE.** Watch closely for tachycardia and new arrhythmia. Reassess whether the problem is inotropy or filling.';
        }
        else if (dose <= 20) {
            label = 'High — arrhythmia and ischaemia risk';
            colorVar = '--color-danger';
            band = '**HIGH DOSE.** Above 15 mcg/kg/min, arrhythmia and myocardial ischaemia risk climbs sharply for very little added output. Consider adding or switching to milrinone, and escalate to mechanical support.';
        }
        else {
            label = 'Above the usual ceiling';
            colorVar = '--color-danger';
            band = '**ABOVE THE USUAL CEILING of 20 mcg/kg/min.** Further escalation buys tachyarrhythmia, not output. This patient needs mechanical support and a shock team, not more dobutamine.';
        }
        return {
            value: `${mlPerHr} mL/hr`,
            label,
            description: `**${dose} mcg/kg/min × ${wt} kg = ${mcgPerMin} mcg/min**\n**Concentration: ${conc} mcg/mL**\n\n${band}\n\n**DOSING:**\n• **Start 2–3 mcg/kg/min**, titrate every **10–15 min**\n• Usual range **2–20 mcg/kg/min**\n• Above 15, tachyarrhythmia and ischaemia risk climbs sharply for little added output${commonTail}`,
            colorVar,
        };
    },
};
