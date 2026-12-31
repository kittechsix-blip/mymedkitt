export const BSA_CALCULATOR = {
    id: 'bsa',
    title: 'Body Surface Area (BSA)',
    subtitle: 'Mosteller Formula',
    description: 'Calculates body surface area using the Mosteller formula. Used for pediatric hydrocortisone dosing in adrenal insufficiency, chemotherapy dosing, and other BSA-based calculations.',
    fields: [
        {
            name: 'height',
            label: 'Height',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'cm',
            description: 'Patient height in centimeters',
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
    ],
    results: [],
    thresholdNote: 'Pediatric HC dosing: Crisis = 50 mg/m² IV bolus. Maintenance = 6-10 mg/m²/day divided TID. Stress = 50-100 mg/m²/day.',
    citations: [
        'Mosteller RD. Simplified Calculation of Body-Surface Area. N Engl J Med. 1987;317(17):1098.',
        'Bornstein SR, et al. Diagnosis and Treatment of Primary Adrenal Insufficiency. JCEM. 2016;101(2):364-389.',
    ],
    computeResult: (values) => {
        const height = values['height'] || 0;
        const weight = values['weight'] || 0;
        if (height <= 0 || weight <= 0) {
            return {
                value: '--',
                label: 'Enter values',
                description: 'Enter height (cm) and weight (kg) to calculate BSA.',
                colorVar: '--color-text-muted',
            };
        }
        const bsa = Math.sqrt((height * weight) / 3600);
        const bsaRounded = Math.round(bsa * 100) / 100;
        const crisisDose = Math.round(bsaRounded * 50);
        const maintLow = Math.round(bsaRounded * 6);
        const maintHigh = Math.round(bsaRounded * 10);
        const stressLow = Math.round(bsaRounded * 50);
        const stressHigh = Math.round(bsaRounded * 100);
        return {
            value: bsaRounded + ' m\u00B2',
            label: 'Body Surface Area',
            description: 'BSA = \u221A(' + height + ' \u00D7 ' + weight + ' / 3600) = ' + bsaRounded + ' m\u00B2\n\nHydrocortisone Dosing:\n\u2022 Crisis: 50 mg/m\u00B2 = ' + crisisDose + ' mg IV bolus\n\u2022 Maintenance: 6-10 mg/m\u00B2/day = ' + maintLow + '-' + maintHigh + ' mg/day divided TID\n\u2022 Stress dose: 50-100 mg/m\u00B2/day = ' + stressLow + '-' + stressHigh + ' mg/day',
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Burch-Wartofsky Score (Thyroid Storm Diagnostic Criteria)
// -------------------------------------------------------------------
export const BURCH_WARTOFSKY_CALCULATOR = {
    id: 'burch-wartofsky',
    title: 'Burch-Wartofsky Score',
    subtitle: 'Thyroid Storm Diagnostic Criteria',
    description: 'Grades severity of thyrotoxicosis symptoms to assess likelihood of thyroid storm. Score \u226545 is highly suggestive but NOT diagnostic \u2014 clinical judgment supersedes. Originally developed by Burch & Wartofsky (1993).',
    fields: [
        {
            name: 'temperature',
            label: 'Temperature',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '< 99\u00B0F (37.2\u00B0C)', points: 0 },
                { label: '99-99.9\u00B0F (37.2-37.7\u00B0C)', points: 5 },
                { label: '100-100.9\u00B0F (37.8-38.2\u00B0C)', points: 10 },
                { label: '101-101.9\u00B0F (38.3-38.8\u00B0C)', points: 15 },
                { label: '102-102.9\u00B0F (38.9-39.4\u00B0C)', points: 20 },
                { label: '103-103.9\u00B0F (39.5-39.9\u00B0C)', points: 25 },
                { label: '\u2265 104\u00B0F (40\u00B0C)', points: 30 },
            ],
        },
        {
            name: 'cns-effects',
            label: 'CNS Effects',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Mild agitation', points: 10 },
                { label: 'Delirium, psychosis, extreme lethargy', points: 20 },
                { label: 'Seizure or coma', points: 30 },
            ],
        },
        {
            name: 'gi-hepatic',
            label: 'GI-Hepatic Dysfunction',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Diarrhea, nausea/vomiting, abdominal pain', points: 10 },
                { label: 'Unexplained jaundice', points: 20 },
            ],
        },
        {
            name: 'heart-rate',
            label: 'Heart Rate (bpm)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '< 100', points: 0 },
                { label: '100-109', points: 5 },
                { label: '110-119', points: 10 },
                { label: '120-129', points: 15 },
                { label: '130-139', points: 20 },
                { label: '\u2265 140', points: 25 },
            ],
        },
        {
            name: 'chf',
            label: 'Congestive Heart Failure',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Mild \u2014 pedal edema', points: 5 },
                { label: 'Moderate \u2014 bibasilar rales', points: 10 },
                { label: 'Severe \u2014 pulmonary edema', points: 15 },
            ],
        },
        {
            name: 'afib',
            label: 'Atrial Fibrillation',
            type: 'toggle',
            points: 10,
        },
        {
            name: 'precipitant',
            label: 'Precipitant History',
            type: 'toggle',
            points: 10,
            description: 'Identifiable precipitant (infection, surgery, trauma, iodine load, medication change)',
        },
    ],
    results: [
        { min: -Infinity, max: 25, label: 'Score < 25', risk: 'Thyroid Storm Unlikely', mortality: 'Low likelihood of thyroid storm. Consider alternative diagnoses.', colorVar: '--color-primary' },
        { min: 25, max: 45, label: 'Score 25-44', risk: 'Impending Storm', mortality: 'Suggestive of impending thyroid storm. Consider initiating treatment.', colorVar: '--color-warning' },
        { min: 45, max: Infinity, label: 'Score \u226545', risk: 'Thyroid Storm', mortality: 'Highly suggestive of thyroid storm. Initiate aggressive multimodal treatment immediately.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'The Burch-Wartofsky Score was developed in 1993 and has NOT been prospectively validated. It is sensitive but not specific \u2014 a high score does not prove thyroid storm (sepsis can score \u226545), and a low score does not exclude it. Use as a clinical framework, not a definitive diagnostic tool.',
    citations: [
        'Burch HB, Wartofsky L. Life-threatening thyrotoxicosis. Thyroid storm. Endocrinol Metab Clin North Am. 1993;22(2):263-277.',
        'Akamizu T et al. Diagnostic criteria, clinical features, and incidence of thyroid storm. Thyroid. 2012;22(7):661-679.',
    ],
};
// -------------------------------------------------------------------
// Steroid Equivalency Calculator (Formula-Based)
// -------------------------------------------------------------------
export const STEROID_EQUIVALENCY_CALCULATOR = {
    id: 'steroid-equivalency',
    title: 'Steroid Equivalency Calculator',
    subtitle: 'Glucocorticoid Dose Conversion',
    description: 'Converts between equivalent doses of common glucocorticoids based on anti-inflammatory potency. Useful for switching between steroids or comparing dose intensity.',
    fields: [
        {
            name: 'steroid-type',
            label: 'Current Steroid',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Hydrocortisone (20 mg equiv)', points: 1 },
                { label: 'Cortisone (25 mg equiv)', points: 2 },
                { label: 'Prednisone / Prednisolone (5 mg equiv)', points: 3 },
                { label: 'Methylprednisolone (4 mg equiv)', points: 4 },
                { label: 'Triamcinolone (4 mg equiv)', points: 5 },
                { label: 'Dexamethasone (0.75 mg equiv)', points: 6 },
            ],
        },
        {
            name: 'dose',
            label: 'Current Dose',
            type: 'number',
            points: 0,
            unit: 'mg',
            description: 'Enter total daily dose in mg',
        },
    ],
    results: [],
    thresholdNote: 'These equivalencies are based on anti-inflammatory (glucocorticoid) potency only. Mineralocorticoid activity differs significantly between agents. Hydrocortisone has the highest mineralocorticoid activity; dexamethasone has essentially none.',
    citations: [
        'Bornstein SR et al. Diagnosis and Treatment of Primary Adrenal Insufficiency. JCEM. 2016;101(2):364-389.',
    ],
    computeResult: (values) => {
        const steroidId = values['steroid-type'] || 1;
        const dose = values['dose'] || 0;
        if (dose <= 0) {
            return { value: '--', label: 'Enter Dose', description: 'Enter a steroid dose above to calculate equivalencies.', colorVar: '--color-primary' };
        }
        // Map select index to actual equivalent dose in mg
        const equivDoses = { 1: 20, 2: 25, 3: 5, 4: 4, 5: 4, 6: 0.75 };
        const equivNames = { 1: 'Hydrocortisone', 2: 'Cortisone', 3: 'Prednisone/Prednisolone', 4: 'Methylprednisolone', 5: 'Triamcinolone', 6: 'Dexamethasone' };
        const equivalentDose = equivDoses[steroidId] || 20;
        const sourceName = equivNames[steroidId] || 'Hydrocortisone';
        // Calculate ratio: how many "units" of the base steroid
        const ratio = dose / equivalentDose;
        // Calculate all equivalents
        const hc = (ratio * 20).toFixed(1);
        const cortisone = (ratio * 25).toFixed(1);
        const pred = (ratio * 5).toFixed(1);
        const mp = (ratio * 4).toFixed(1);
        const tri = (ratio * 4).toFixed(1);
        const dex = (ratio * 0.75).toFixed(1);
        const desc = `**SOURCE:** ${sourceName} ${dose} mg/day\n\n**EQUIVALENT DOSES:**\n• Hydrocortisone: **${hc} mg**\n• Cortisone: **${cortisone} mg**\n• Prednisone/Prednisolone: **${pred} mg**\n• Methylprednisolone: **${mp} mg**\n• Triamcinolone: **${tri} mg**\n• Dexamethasone: **${dex} mg**\n\n**MINERALOCORTICOID ACTIVITY:**\n• High: Hydrocortisone, Cortisone\n• Low: Prednisone\n• None: Methylprednisolone, Dexamethasone, Triamcinolone`;
        return { value: pred + ' mg Pred', label: 'Steroid Equivalency', description: desc, colorVar: '--color-primary' };
    },
};
export const TDD_ESTIMATOR_CALCULATOR = {
    id: 'tdd-estimator',
    title: 'Total Daily Dose (TDD) Estimator',
    subtitle: 'Estimate insulin requirements',
    description: 'Estimates total daily insulin dose for initiating or adjusting insulin therapy. Based on weight, diabetes type, and renal function.',
    fields: [
        { name: 'weight', label: 'Weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg', description: 'Patient weight in kilograms' },
        {
            name: 'patient-type',
            label: 'Patient Type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Insulin-naive (standard)', points: 1 },
                { label: 'Elderly (>65) or renal impairment', points: 2 },
                { label: 'Insulin-resistant (obese, steroids)', points: 3 },
                { label: 'High-dose steroids', points: 4 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'These are starting estimates. Titrate based on glucose response. Reduce doses for renal impairment (CKD 4-5). Increase for steroid use.',
    citations: [
        'Umpierrez GE, et al. Management of Hyperglycemia in Hospitalized Patients. J Clin Endocrinol Metab. 2012;97(1):16-38.',
        'ElSayed NA, et al. Standards of Care in Diabetes - 2024. Diabetes Care. 2024;47(Suppl 1).',
    ],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        const patientType = values['patient-type'] || 1;
        if (weight <= 0) {
            return { value: '--', label: 'Enter weight', description: 'Enter patient weight to calculate TDD estimate.', colorVar: '--color-text-muted' };
        }
        let dosePerKg;
        let typeLabel;
        let notes;
        switch (patientType) {
            case 2: // Elderly/renal
                dosePerKg = 0.25;
                typeLabel = 'Elderly/Renal Impairment';
                notes = 'Reduced starting dose due to decreased insulin clearance and higher hypoglycemia risk. Monitor closely.';
                break;
            case 3: // Insulin-resistant
                dosePerKg = 0.55;
                typeLabel = 'Insulin-Resistant';
                notes = 'Higher starting dose for obesity or steroid use. May need further increases.';
                break;
            case 4: // High-dose steroids
                dosePerKg = 0.8;
                typeLabel = 'High-Dose Steroids';
                notes = 'May need up to 1 U/kg/day on high-dose steroids. Reduce proportionally as steroids taper.';
                break;
            default: // Standard
                dosePerKg = 0.45;
                typeLabel = 'Standard (Insulin-Naive)';
                notes = 'Typical starting dose for most patients. Adjust based on glucose trends.';
        }
        const tdd = Math.round(weight * dosePerKg);
        const basalDose = Math.round(tdd * 0.5);
        const bolusDose = Math.round(tdd * 0.5);
        const bolusPerMeal = Math.round(bolusDose / 3);
        const correctionFactor = Math.round(1800 / tdd);
        return {
            value: `${tdd} units/day`,
            label: typeLabel,
            description: `**Estimated TDD:** ${weight} kg x ${dosePerKg} U/kg = ${tdd} units/day\n\n**Distribution (50/50 split):**\n- Basal: ${basalDose} units (glargine once daily)\n- Bolus: ${bolusDose} units total (~${bolusPerMeal} units per meal)\n\n**Derived values:**\n- Correction Factor: 1800 / ${tdd} = ${correctionFactor} mg/dL per unit\n- Carb Ratio: 500 / ${tdd} = ${Math.round(500 / tdd)} g carbs per unit\n\n**Note:** ${notes}`,
            colorVar: '--color-primary',
        };
    },
};
export const BASAL_BOLUS_CALCULATOR = {
    id: 'basal-bolus-calc',
    title: 'Basal/Bolus Calculator',
    subtitle: 'Split TDD into basal and bolus doses',
    description: 'Calculates basal and bolus insulin distribution from total daily dose using the 50/50 rule.',
    fields: [
        { name: 'tdd', label: 'Total Daily Dose', type: 'number', points: 0, valueIsPoints: true, unit: 'units', description: 'Total daily insulin dose' },
        {
            name: 'meals',
            label: 'Number of Meals',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '3 meals per day', points: 3 },
                { label: '2 meals per day', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Standard split is 50% basal / 50% bolus. Some protocols use 40% basal / 60% bolus for better post-meal coverage.',
    citations: [
        'Umpierrez GE, et al. Management of Hyperglycemia in Hospitalized Patients. J Clin Endocrinol Metab. 2012;97(1):16-38.',
    ],
    computeResult: (values) => {
        const tdd = values['tdd'] || 0;
        const meals = values['meals'] || 3;
        if (tdd <= 0) {
            return { value: '--', label: 'Enter TDD', description: 'Enter total daily dose to calculate basal/bolus distribution.', colorVar: '--color-text-muted' };
        }
        const basalDose = Math.round(tdd * 0.5);
        const bolusDose = Math.round(tdd * 0.5);
        const bolusPerMeal = Math.round(bolusDose / meals);
        const correctionFactor = Math.round(1800 / tdd);
        return {
            value: `${basalDose} / ${bolusDose}`,
            label: 'Basal / Bolus Split',
            description: `**From TDD of ${tdd} units:**\n\n**Basal Insulin:**\n- ${basalDose} units glargine (or detemir) once daily at bedtime\n\n**Bolus Insulin:**\n- ${bolusDose} units total\n- ${bolusPerMeal} units lispro/aspart with each of ${meals} meals\n\n**Correction Scale:**\n- Correction Factor: ${correctionFactor} mg/dL per unit\n- Add correction to mealtime dose based on pre-meal glucose\n\n**Hold bolus if:**\n- Patient is NPO\n- Eating less than 50% of meal\n- Glucose <100 mg/dL`,
            colorVar: '--color-primary',
        };
    },
};
export const CARB_INSULIN_RATIO_CALCULATOR = {
    id: 'icr-calc',
    title: 'Carb-to-Insulin Ratio (ICR)',
    subtitle: 'Calculate insulin-to-carbohydrate ratio',
    description: 'Calculates grams of carbohydrates covered by 1 unit of rapid-acting insulin using the 500 rule.',
    fields: [
        { name: 'tdd', label: 'Total Daily Dose', type: 'number', points: 0, valueIsPoints: true, unit: 'units', description: 'Total daily insulin dose' },
    ],
    results: [],
    thresholdNote: '500 Rule: ICR = 500 / TDD. Example: TDD 50 units -> ICR = 10 (1 unit covers 10g carbs). Some use 450 rule for more aggressive coverage.',
    citations: [
        'ElSayed NA, et al. Standards of Care in Diabetes - 2024. Diabetes Care. 2024;47(Suppl 1).',
        'Walsh J, Roberts R. Pumping Insulin. 6th ed. Torrey Pines Press; 2016.',
    ],
    computeResult: (values) => {
        const tdd = values['tdd'] || 0;
        if (tdd <= 0) {
            return { value: '--', label: 'Enter TDD', description: 'Enter total daily dose to calculate carb ratio.', colorVar: '--color-text-muted' };
        }
        const icr500 = Math.round(500 / tdd);
        const icr450 = Math.round(450 / tdd);
        const correctionFactor = Math.round(1800 / tdd);
        return {
            value: `1:${icr500}`,
            label: 'Insulin-to-Carb Ratio',
            description: `**Using 500 Rule:**\n500 / ${tdd} = ${icr500}\n\n**ICR = 1:${icr500}** (1 unit covers ${icr500}g carbohydrates)\n\n**Alternative (450 rule):** 1:${icr450} for more aggressive coverage\n\n**Related calculation:**\n- Correction Factor: 1800 / ${tdd} = ${correctionFactor} mg/dL per unit\n\n**Example meal calculation:**\n- 60g carb meal\n- 60 / ${icr500} = ${Math.round(60 / icr500)} units bolus\n- Add correction dose if pre-meal glucose elevated`,
            colorVar: '--color-primary',
        };
    },
};
export const HYPO_TREATMENT_CALCULATOR = {
    id: 'hypo-treatment',
    title: 'Hypoglycemia Treatment',
    subtitle: 'Calculate dextrose dose for hypoglycemia',
    description: 'Calculates appropriate dextrose dose (D50W or D10W) based on current glucose and patient weight. Includes oral glucose for alert patients.',
    fields: [
        { name: 'current-bg', label: 'Current Blood Glucose', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL', description: 'Point-of-care glucose' },
        { name: 'weight', label: 'Weight (optional)', type: 'number', points: 0, valueIsPoints: true, unit: 'kg', description: 'For weight-based dosing' },
        {
            name: 'mental-status',
            label: 'Mental Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Alert - can take oral', points: 1 },
                { label: 'Altered - needs IV/IM', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Goal: Raise glucose to >100 mg/dL. Recheck in 15 minutes. Rule of 15: 15g glucose raises BG ~50 mg/dL in adults.',
    citations: [
        'Cryer PE, et al. Evaluation and Management of Hypoglycemic Disorders. J Clin Endocrinol Metab. 2009;94(3):709-728.',
        'American Diabetes Association Professional Practice Committee. Standards of Care in Diabetes - 2026. Diabetes Care. 2026;49(Suppl 1).',
    ],
    computeResult: (values) => {
        const currentBg = values['current-bg'] || 0;
        const mentalStatus = values['mental-status'] || 1;
        if (currentBg <= 0) {
            return { value: '--', label: 'Enter glucose', description: 'Enter current blood glucose.', colorVar: '--color-text-muted' };
        }
        if (currentBg >= 70) {
            return { value: 'Not Hypoglycemic', label: 'Glucose >= 70 mg/dL', description: 'Glucose is not in hypoglycemic range. No treatment indicated unless symptomatic.', colorVar: '--color-primary' };
        }
        const glucoseDeficit = 100 - currentBg;
        const severity = currentBg < 54 ? 'Severe (Level 2)' : 'Mild (Level 1)';
        const colorVar = currentBg < 54 ? '--color-danger' : '--color-warning';
        if (mentalStatus === 1) {
            // Alert patient - oral treatment
            const oralGlucoseG = Math.ceil(glucoseDeficit / 3); // Rough: 15g raises ~50 mg/dL
            const oralDose = Math.max(15, Math.min(30, oralGlucoseG));
            return {
                value: `${oralDose}g glucose PO`,
                label: severity,
                description: `**Current glucose:** ${currentBg} mg/dL\n**Goal:** Raise to >100 mg/dL\n\n**Treatment (alert patient):**\n- ${oralDose}g fast-acting carbohydrate PO\n- 4-5 glucose tablets, OR\n- 4-6 oz juice/regular soda, OR\n- 1 tablespoon honey\n\n**Rule of 15:**\n- Give 15-20g glucose\n- Recheck in 15 minutes\n- Repeat if still <70 mg/dL\n- Follow with snack when >70 mg/dL`,
                colorVar,
            };
        }
        // Altered mental status - IV/IM treatment
        const glucagonDose = 1; // mg
        return {
            value: 'D50W 50 mL IV',
            label: severity,
            description: `**Current glucose:** ${currentBg} mg/dL\n**Mental Status:** Altered - requires IV/IM treatment\n\n**IV Treatment (first-line):**\n- **D50W** 25-50 mL (12.5-25g dextrose) IV push, OR\n- **D10W** 100-250 mL IV over 10-15 min\n\n**No IV Access:**\n- **Glucagon** ${glucagonDose} mg IM/SC (lateral thigh), OR\n- **Glucagon intranasal** 3 mg (Baqsimi)\n\n**Thiamine** if alcoholic/malnourished:\n- Thiamine 100 mg IV before or with dextrose\n- Never delay dextrose for hypoglycemia\n\n**Recheck glucose in 15 min.** May need repeat dosing or D10W infusion.\n\n**Sulfonylurea-induced:** Extended monitoring required (12-72h). Consider octreotide.`,
            colorVar,
        };
    },
};
export const HYPOGLYCEMIA_REBOUND_RISK_CALCULATOR = {
    id: 'hypoglycemia-rebound-risk',
    title: 'Hypoglycemia Rebound Risk',
    subtitle: 'Observation, infusion, octreotide, or discharge screen',
    description: 'Screens for features that make a corrected glucose unsafe for rapid discharge. Use after initial stabilization and before disposition.',
    fields: [
        { name: 'severe', label: 'Seizure, coma, prolonged AMS, or unsafe swallow', type: 'toggle', points: 3, description: 'Level 3 event or airway/aspiration concern' },
        { name: 'recurrent', label: 'Recurrent glucose <70 after initial treatment', type: 'toggle', points: 3, description: 'Any repeat low during ED observation' },
        { name: 'secretagogue', label: 'Sulfonylurea or meglitinide possible', type: 'toggle', points: 4, description: 'Glipizide, glyburide, glimepiride, repaglinide, nateglinide' },
        { name: 'long-acting-insulin', label: 'Long-acting insulin, pump error, or large insulin dose', type: 'toggle', points: 4, description: 'Basal insulin, concentrated insulin, pump malfunction, unknown dose' },
        { name: 'renal', label: 'Renal failure or missed dialysis', type: 'toggle', points: 2, description: 'Reduced insulin or medication clearance' },
        { name: 'critical-illness', label: 'Critical illness or endocrine cause possible', type: 'toggle', points: 3, description: 'Sepsis, liver failure, adrenal crisis, shock, hypothermia, malnutrition' },
        { name: 'poor-po', label: 'Poor oral intake, vomiting, NPO, or frailty', type: 'toggle', points: 2, description: 'Cannot reliably maintain carbohydrate intake' },
        { name: 'unsafe', label: 'Intentional overdose or unsafe follow-up/home setting', type: 'toggle', points: 3, description: 'Self-harm concern, medication confusion, no supplies or food access' },
    ],
    results: [],
    thresholdNote: 'Any secretagogue, long-acting insulin overdose, recurrent low, critical illness, poor intake, or unsafe follow-up should override a single normal glucose.',
    citations: [
        'American Diabetes Association Professional Practice Committee. Standards of Care in Diabetes - 2026. Diabetes Care. 2026;49(Suppl 1).',
        'Cryer PE, et al. Evaluation and Management of Adult Hypoglycemic Disorders. J Clin Endocrinol Metab. 2009;94(3):709-728.',
        'Klein-Schwartz W, Stassinos GL, Isbister GK. Treatment of sulfonylurea and insulin overdose. Br J Clin Pharmacol. 2016;81(3):496-504.',
        'EMCrit Project, Internet Book of Critical Care. Hypoglycemia.',
    ],
    computeResult: (values) => {
        const severe = values['severe'] || 0;
        const recurrent = values['recurrent'] || 0;
        const secretagogue = values['secretagogue'] || 0;
        const longActingInsulin = values['long-acting-insulin'] || 0;
        const renal = values['renal'] || 0;
        const criticalIllness = values['critical-illness'] || 0;
        const poorPo = values['poor-po'] || 0;
        const unsafe = values['unsafe'] || 0;
        const score = severe + recurrent + secretagogue + longActingInsulin + renal + criticalIllness + poorPo + unsafe;
        const flags = [];
        if (severe)
            flags.push('Level 3 or unsafe swallow event');
        if (recurrent)
            flags.push('recurrent low after treatment');
        if (secretagogue)
            flags.push('sulfonylurea/meglitinide exposure');
        if (longActingInsulin)
            flags.push('long-acting insulin, pump issue, or large insulin dose');
        if (renal)
            flags.push('renal failure or missed dialysis');
        if (criticalIllness)
            flags.push('critical illness or endocrine cause');
        if (poorPo)
            flags.push('poor oral intake, NPO status, vomiting, or frailty');
        if (unsafe)
            flags.push('intentional overdose or unsafe follow-up');
        if (score === 0) {
            return {
                value: 'Low rebound risk',
                label: 'Discharge may be reasonable',
                description: '**All screened high-risk features are absent.**\n\nDischarge can be considered if the patient is eating, serial glucose checks are stable after treatment, the cause is clear and reversible, medications are adjusted, glucose supplies are available, and follow-up is reliable.',
                colorVar: '--color-primary',
            };
        }
        if (secretagogue || longActingInsulin || recurrent || criticalIllness || score >= 5) {
            const octreotideLine = secretagogue
                ? '\n\n**Sulfonylurea/meglitinide:** add octreotide 50-100 mcg SC/IV q6h after dextrose correction and observe/admit.'
                : '';
            return {
                value: 'High rebound risk',
                label: 'Observe or admit',
                description: `**High-risk features:** ${flags.join('; ')}.\n\nRecommended ED plan:\n- Continue serial glucose monitoring.\n- Use D10W infusion if glucose is recurrent or oral intake is unreliable.\n- Address the cause, not only the glucose number.\n- Admit or observe until glucose remains stable after dextrose is weaned.${octreotideLine}`,
                colorVar: '--color-danger',
            };
        }
        return {
            value: 'Moderate rebound risk',
            label: 'Extended ED observation',
            description: `**Risk features:** ${flags.join('; ')}.\n\nObserve with serial glucose checks, confirm meal tolerance, correct medication or nutrition mismatch, and reassess before discharge. Escalate to admission if any recurrence occurs or the patient cannot maintain oral intake.`,
            colorVar: '--color-warning',
        };
    },
};
export const SLIDING_SCALE_GENERATOR = {
    id: 'sliding-scale-gen',
    title: 'Sliding Scale Generator',
    subtitle: 'Generate correction scale from TDD or CF',
    description: 'Generates a sliding scale (correction scale) table based on correction factor. Designed as supplement to scheduled basal-bolus insulin, NOT as standalone therapy.',
    fields: [
        { name: 'tdd', label: 'Total Daily Dose', type: 'number', points: 0, valueIsPoints: true, unit: 'units', description: 'Enter TDD to calculate correction factor' },
        { name: 'cf-override', label: 'OR: Correction Factor (override)', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL per unit', description: 'Directly enter CF to override calculation' },
        { name: 'target', label: 'Target Glucose', type: 'number', points: 0, valueIsPoints: true, unit: 'mg/dL', description: 'Target glucose (default 150)' },
    ],
    results: [],
    thresholdNote: 'SLIDING SCALE ALONE IS NOT RECOMMENDED. It is reactive, not proactive, and associated with worse glycemic control. Use as SUPPLEMENT to scheduled basal-bolus regimen.',
    citations: [
        'Umpierrez GE, et al. Management of Hyperglycemia in Hospitalized Patients. J Clin Endocrinol Metab. 2012;97(1):16-38.',
        'Umpierrez GE, et al. Randomized Study of Basal-Bolus Insulin Therapy in the Inpatient Management of Type 2 Diabetes (RABBIT 2 Trial). Diabetes Care. 2007;30(9):2181-6.',
    ],
    computeResult: (values) => {
        const tdd = values['tdd'] || 0;
        const cfOverride = values['cf-override'] || 0;
        const target = values['target'] || 150;
        let cf;
        let cfSource;
        if (cfOverride > 0) {
            cf = cfOverride;
            cfSource = 'user-provided';
        }
        else if (tdd > 0) {
            cf = Math.round(1800 / tdd);
            cfSource = `calculated (1800/${tdd})`;
        }
        else {
            return { value: '--', label: 'Enter TDD or CF', description: 'Enter total daily dose OR correction factor to generate sliding scale.', colorVar: '--color-text-muted' };
        }
        // Generate scale based on CF
        // Each "step" is roughly 1 unit
        const ranges = [];
        const doses = [];
        // Calculate glucose ranges for each dose
        for (let dose = 0; dose <= 8; dose++) {
            const low = target + (dose * cf);
            const high = target + ((dose + 1) * cf) - 1;
            if (dose === 0) {
                ranges.push(`<${low}`);
                doses.push(0);
            }
            else if (dose <= 6) {
                ranges.push(`${low}-${high}`);
                doses.push(dose);
            }
            else {
                ranges.push(`>${low}`);
                doses.push(dose);
                break;
            }
        }
        let scaleTable = '| Glucose (mg/dL) | Correction Dose |\n|-----------------|----------------|\n';
        for (let i = 0; i < ranges.length; i++) {
            const note = doses[i] >= 6 ? ' + notify MD' : '';
            scaleTable += `| ${ranges[i]} | ${doses[i]} units${note} |\n`;
        }
        return {
            value: `CF = ${cf}`,
            label: 'Correction Scale Generated',
            description: `**Correction Factor:** ${cf} mg/dL per unit (${cfSource})\n**Target Glucose:** ${target} mg/dL\n\n${scaleTable}\n**Instructions:**\n- Give with mealtime insulin (add to scheduled bolus)\n- Recheck glucose before next meal\n- If consistently needing >4 units correction, increase scheduled doses\n\n**WARNING:** Sliding scale ALONE is NOT recommended therapy. This should supplement scheduled basal-bolus insulin.`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Hemodialysis — Emergent Complications Triage
// -------------------------------------------------------------------
export const HD_EMERGENCY_TRIAGE_CALCULATOR = {
    id: 'hd-emergency-triage',
    title: 'HD Emergency Triage',
    subtitle: 'AEIOU Complications Assessment',
    description: 'Rapid triage tool for hemodialysis patient emergencies using the AEIOU mnemonic: Access, Electrolytes, Infection, Overload, Uremia.',
    fields: [
        {
            name: 'primary',
            label: 'Primary Complaint Category',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Access problem (bleeding, clotted, swelling)', points: 1 },
                { label: 'Electrolyte/Cardiac (weakness, palpitations, arrhythmia)', points: 2 },
                { label: 'Infection (fever, access site redness)', points: 3 },
                { label: 'Overload (SOB, edema, HTN emergency)', points: 4 },
                { label: 'Uremia (AMS, pericarditis, bleeding)', points: 5 },
            ],
        },
        { name: 'missed', label: 'Missed dialysis (>1 session)', type: 'toggle', points: 1, description: 'Increases risk of electrolyte and overload emergencies' },
        { name: 'hypotension', label: 'Hypotensive (SBP <90)', type: 'toggle', points: 2 },
        { name: 'arrhythmia', label: 'ECG abnormality present', type: 'toggle', points: 2, description: 'Peaked T waves, wide QRS, arrhythmia' },
    ],
    results: [],
    thresholdNote: 'Life-threatening complications require emergent dialysis. Call nephrology early.',
    citations: [
        'Daugirdas JT. Handbook of Dialysis. 5th ed. Lippincott Williams & Wilkins; 2015.',
        'Patel N, et al. Dialysis disequilibrium syndrome. Semin Dial. 2008;21(4):493-498.',
    ],
    computeResult: (values) => {
        const primary = values['primary'] || 0;
        const missed = values['missed'] || 0;
        const hypotension = values['hypotension'] || 0;
        const arrhythmia = values['arrhythmia'] || 0;
        if (primary === 0) {
            return {
                value: '—',
                label: 'Select Primary Complaint',
                description: '**AEIOU Mnemonic for HD Emergencies:**\n\n• **A**ccess complications\n• **E**lectrolyte emergencies (K+, Ca++)\n• **I**nfection (line sepsis, endocarditis)\n• **O**verload (pulmonary edema, HTN emergency)\n• **U**remia (encephalopathy, pericarditis)',
                colorVar: '--color-text-secondary',
            };
        }
        const urgencyScore = primary + (missed * 2) + (hypotension * 3) + (arrhythmia * 3);
        let colorVar = '--color-warning';
        let urgency = 'URGENT';
        if (urgencyScore >= 6 || arrhythmia || (primary === 2 && hypotension)) {
            urgency = 'EMERGENT';
            colorVar = '--color-danger';
        }
        const managementByCategory = {
            1: `**ACCESS EMERGENCY**\n\n**Bleeding from access:**\n• Direct pressure 15-20 min\n• Life-threatening bleeding that pressure cannot control: tourniquet above the access as a bridge to vascular surgery. Otherwise avoid one, because it can clot the fistula.\n• Avoid excessive compression (thrombosis risk)\n• Suturing rarely needed\n\n**Clotted access:**\n• Time-sensitive — call vascular/IR urgently\n• tPA may be attempted (consult nephrology)\n• DO NOT use for dialysis until declotted\n\n**Steal syndrome:**\n• Pale, cool hand distal to access\n• Pain worse during dialysis\n• Emergent vascular surgery consult if severe`,
            2: `**ELECTROLYTE EMERGENCY — HYPERKALEMIA LIKELY**\n\n**Immediate ECG** — Look for:\n• Peaked T waves (earliest)\n• PR prolongation\n• QRS widening\n• Loss of P waves\n• Sine wave (pre-arrest)\n\n**Management:**\n1. **Cardiac membrane stabilization:**\n   • Calcium gluconate 1-2 g IV (onset 1-3 min)\n   • Repeat if persistent ECG changes\n\n2. **Shift K+ intracellularly:**\n   • Insulin 5 units IV + D50 25g (dialysis-dependent — 5 units, not 10)\n   • Fingerstick glucose at 30 min, 1 h, 2 h, 4 h and 6 h — delayed hypoglycemia is common in ESRD\n   • Albuterol 10-20 mg nebulized\n\n3. **EMERGENT DIALYSIS**\n   • Only definitive treatment in ESRD\n   • Call nephrology STAT\n\n**⚠️ Kayexalate is NOT emergent therapy**`,
            3: `**INFECTION/SEPSIS**\n\n**Catheter-related bloodstream infection:**\n• Blood cultures × 2 (peripheral + catheter)\n• Remove tunneled catheter if: septic shock, persistent bacteremia, metastatic infection\n\n**Empiric antibiotics (IDSA):**\n• Vancomycin 25 mg/kg (dosed after HD) PLUS\n• Cefepime 2g IV or gentamicin\n\n**HD-specific dosing:**\n• Vanc: 25 mg/kg, redose per level\n• Most antibiotics dosed AFTER dialysis\n\n**Consider endocarditis workup:**\n• S. aureus bacteremia → TTE +/- TEE\n• Prolonged bacteremia\n• New murmur`,
            4: `**VOLUME OVERLOAD / PULMONARY EDEMA**\n\n**Severe/Refractory cases:**\n• **EMERGENT DIALYSIS** is definitive\n• Contact nephrology immediately\n\n**Temporizing measures:**\n• High-flow O2 or NIPPV (BiPAP)\n• Nitrates (NTG 400 mcg SL, then drip)\n• Positioning (upright)\n\n**Diuretics?**\n• Generally ineffective in ESRD (no urine output)\n• High-dose furosemide MAY work if residual function\n\n**HTN Emergency:**\n• Nitroprusside or nicardipine drip\n• Target 20-25% MAP reduction in first hour\n• Avoid fluid boluses (worsen overload)`,
            5: `**UREMIC EMERGENCY**\n\n**Uremic encephalopathy:**\n• AMS, asterixis, myoclonus, seizures\n• EMERGENT DIALYSIS indicated\n• Avoid excessive ultrafiltration (DDS risk)\n\n**Uremic pericarditis:**\n• Chest pain, friction rub, ECG changes\n• DO NOT anticoagulate (hemorrhagic effusion risk)\n• Emergent dialysis WITHOUT heparin\n• Echo for tamponade assessment\n\n**Uremic bleeding:**\n• Platelet dysfunction\n• DDAVP 0.3 mcg/kg IV\n• Consider conjugated estrogens for prolonged effect\n• Emergent dialysis`,
        };
        let description = managementByCategory[primary] || '';
        if (missed) {
            description = `**⚠️ MISSED DIALYSIS — Higher risk of electrolyte and volume complications**\n\n${description}`;
        }
        if (hypotension) {
            description += `\n\n**⚠️ HYPOTENSIVE:**\n• Consider sepsis workup\n• Cautious fluid (250 mL bolus, reassess)\n• Pressors if refractory\n• May need dialysis with pressor support`;
        }
        return {
            value: urgency,
            label: ['', 'Access', 'Electrolyte', 'Infection', 'Overload', 'Uremia'][primary] + ' Emergency',
            description,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Hemodialysis — Hyperkalemia Quick Reference
// -------------------------------------------------------------------
export const HD_HYPERKALEMIA_CALCULATOR = {
    id: 'hd-hyperkalemia',
    title: 'HD Hyperkalemia Protocol',
    subtitle: 'Emergent K+ Management in ESRD',
    description: 'Rapid management protocol for hyperkalemia in dialysis patients. Emergent dialysis is definitive therapy.',
    fields: [
        { name: 'k', label: 'Potassium (mEq/L)', type: 'number', valueIsPoints: true, points: 0 },
        { name: 'ecg-changes', label: 'ECG changes present', type: 'toggle', points: 0, description: 'Peaked T waves, wide QRS, arrhythmia' },
        { name: 'symptoms', label: 'Symptomatic (weakness, palpitations)', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'K+ >6.5 or ANY ECG changes = emergent treatment needed. Dialysis is definitive.',
    citations: [
        'Clase CM, et al. Potassium homeostasis and management of dyskalemia in kidney diseases. Kidney Int. 2020;97(1):42-61.',
        'Daugirdas JT. Handbook of Dialysis. 5th ed. 2015.',
    ],
    computeResult: (values) => {
        const k = values['k'] || 0;
        const ecgChanges = values['ecg-changes'] || 0;
        const symptoms = values['symptoms'] || 0;
        if (k === 0) {
            return {
                value: '—',
                label: 'Enter Potassium Level',
                description: 'Enter serum potassium to generate treatment protocol.',
                colorVar: '--color-text-secondary',
            };
        }
        let severity = 'MILD';
        let colorVar = '--color-primary';
        let protocol = '';
        if (k >= 6.5 || ecgChanges) {
            severity = 'SEVERE';
            colorVar = '--color-danger';
            protocol = `**🚨 SEVERE HYPERKALEMIA (K+ ${k} mEq/L)**\n\n`;
            protocol += `**1. CARDIAC PROTECTION (Immediate):**\n`;
            protocol += `• Calcium gluconate 1-2 g IV over 2-3 min\n`;
            protocol += `• Onset: 1-3 minutes, duration 30-60 min\n`;
            protocol += `• May repeat if persistent ECG changes\n\n`;
            protocol += `**2. SHIFT K+ INTRACELLULARLY:**\n`;
            protocol += `• Regular insulin 5 units IV + D50 25g\n`;
            protocol += `  (5 units — dialysis-dependent; 10 units only with normal renal function AND adequate glucose)\n`;
            protocol += `  (Onset 15-30 min, duration 4-6 hr)\n`;
            protocol += `• Fingerstick glucose at 30, 60, 120 and 240 min\n`;
            protocol += `• Albuterol 10-20 mg nebulized\n`;
            protocol += `  (Onset 30 min, duration 2 hr)\n\n`;
            protocol += `**3. EMERGENT DIALYSIS:**\n`;
            protocol += `• Call nephrology STAT\n`;
            protocol += `• Only definitive treatment in ESRD\n`;
            protocol += `• Removes 25-50 mEq K+/hour\n\n`;
            protocol += `**⚠️ NOT EMERGENT (adjuncts only):**\n`;
            protocol += `• Kayexalate — hours to work, avoid in bowel disease\n`;
            protocol += `• Patiromer/SZC — not for acute use`;
        }
        else if (k >= 6.0 || symptoms) {
            severity = 'MODERATE';
            colorVar = '--color-warning';
            protocol = `**⚠️ MODERATE HYPERKALEMIA (K+ ${k} mEq/L)**\n\n`;
            protocol += `**1. CONTINUOUS CARDIAC MONITORING**\n\n`;
            protocol += `**2. SHIFT THERAPY:**\n`;
            protocol += `• Regular insulin 5 units IV + D50 25g\n`;
            protocol += `  (5 units — dialysis-dependent; 10 units only with normal renal function AND adequate glucose)\n`;
            protocol += `• Fingerstick glucose at 30, 60, 120 and 240 min\n`;
            protocol += `• Albuterol 10-20 mg nebulized (additive)\n\n`;
            protocol += `**3. CONTACT NEPHROLOGY:**\n`;
            protocol += `• Arrange urgent dialysis\n`;
            protocol += `• May need same-day HD\n\n`;
            protocol += `**Consider calcium gluconate if:**\n`;
            protocol += `• ECG changes develop\n`;
            protocol += `• Rapid rise expected\n`;
            protocol += `• Significant symptoms`;
        }
        else {
            protocol = `**K+ ${k} mEq/L — Close Monitoring**\n\n`;
            protocol += `• Continuous cardiac monitoring\n`;
            protocol += `• Repeat K+ in 2-4 hours\n`;
            protocol += `• Diet review with patient\n`;
            protocol += `• Schedule urgent dialysis if rising\n`;
            protocol += `• Contact nephrology for HD timing`;
        }
        return {
            value: `K+ ${k}`,
            label: severity,
            description: protocol,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Hemodialysis — Access Emergencies
// -------------------------------------------------------------------
export const HD_ACCESS_EMERGENCY_CALCULATOR = {
    id: 'hd-access-emergency',
    title: 'HD Access Emergencies',
    subtitle: 'Fistula/Graft/Catheter Complications',
    description: 'Management of hemodialysis access complications including bleeding, thrombosis, and infection.',
    fields: [
        {
            name: 'access-type',
            label: 'Access Type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'AV Fistula (AVF)', points: 1 },
                { label: 'AV Graft (AVG)', points: 2 },
                { label: 'Tunneled catheter (Permacath)', points: 3 },
                { label: 'Non-tunneled catheter (temp)', points: 4 },
            ],
        },
        {
            name: 'problem',
            label: 'Problem Type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Bleeding from access site', points: 1 },
                { label: 'Suspected thrombosis (no thrill)', points: 2 },
                { label: 'Infection signs (redness, warmth, pus)', points: 3 },
                { label: 'Arm swelling/steal syndrome', points: 4 },
            ],
        },
        { name: 'hemo-unstable', label: 'Hemodynamically unstable', type: 'toggle', points: 5 },
        { name: 'fever', label: 'Fever present (temp >38°C)', type: 'toggle', points: 2 },
    ],
    results: [],
    thresholdNote: 'Access is lifeline — preserve if possible. Vascular surgery and nephrology consultation often needed.',
    citations: [
        'KDOQI Clinical Practice Guidelines for Vascular Access. Am J Kidney Dis. 2019.',
        'Lok CE, et al. Clinical practice guideline for vascular access. Am J Kidney Dis. 2020;75(4 Suppl 2):S1-S164.',
    ],
    computeResult: (values) => {
        const accessType = values['access-type'] || 0;
        const problem = values['problem'] || 0;
        const unstable = values['hemo-unstable'] || 0;
        const fever = values['fever'] || 0;
        if (accessType === 0 || problem === 0) {
            return {
                value: '—',
                label: 'Select Access Type and Problem',
                description: 'Choose access type and problem to see management guidance.',
                colorVar: '--color-text-secondary',
            };
        }
        let management = '';
        let colorVar = '--color-warning';
        let label = '';
        // Bleeding
        if (problem === 1) {
            label = 'ACCESS BLEEDING';
            management = `**BLEEDING FROM ${['', 'AVF', 'AVG', 'TUNNELED CATHETER', 'TEMP CATHETER'][accessType]}**\n\n`;
            management += `**Immediate management:**\n`;
            management += `• Direct pressure 15-20 minutes\n`;
            management += `• Elevate extremity\n`;
            management += `• **Life-threatening bleeding that pressure cannot control:** tourniquet above the access as a bridge to vascular surgery. Otherwise avoid one, because it can clot the fistula.\n`;
            management += `• Avoid excessive compression (thrombosis risk)\n\n`;
            if (unstable) {
                colorVar = '--color-danger';
                management += `**⚠️ HEMODYNAMICALLY UNSTABLE:**\n`;
                management += `• Large bore IV in contralateral arm\n`;
                management += `• Crossmatch, transfuse PRN\n`;
                management += `• Vascular surgery STAT\n`;
                management += `• Consider interventional radiology\n\n`;
            }
            management += `**If bleeding controlled:**\n`;
            management += `• Observe 30-60 min\n`;
            management += `• Review anticoagulation status\n`;
            management += `• Contact HD unit for follow-up\n\n`;
            management += `**If rebleeding:**\n`;
            management += `• Suturing rarely helpful (may damage access)\n`;
            management += `• Vascular surgery consultation`;
        }
        // Thrombosis
        if (problem === 2) {
            label = 'ACCESS THROMBOSIS';
            colorVar = '--color-warning';
            management = `**THROMBOSED ${['', 'AVF', 'AVG', 'CATHETER', 'CATHETER'][accessType]}**\n\n`;
            management += `**Assessment:**\n`;
            management += `• No thrill or bruit = likely thrombosed\n`;
            management += `• Document when last worked\n`;
            management += `• Assess for backup access options\n\n`;
            management += `**Time-sensitive!** Best outcomes within 24-48 hours\n\n`;
            if (accessType <= 2) { // AVF or AVG
                management += `**Management:**\n`;
                management += `• Vascular surgery or IR consultation\n`;
                management += `• Thrombectomy/thrombolysis options\n`;
                management += `• May need temporary catheter for HD\n\n`;
            }
            else { // Catheter
                management += `**Catheter-specific:**\n`;
                management += `• tPA lock (2 mg in each lumen × 30-120 min)\n`;
                management += `• Consult nephrology for protocol\n`;
                management += `• May need catheter exchange\n\n`;
            }
            management += `**Contact nephrology for urgent HD arrangements**`;
        }
        // Infection
        if (problem === 3) {
            label = 'ACCESS INFECTION';
            colorVar = fever ? '--color-danger' : '--color-warning';
            management = `**INFECTED ${['', 'AVF', 'AVG', 'TUNNELED CATHETER', 'TEMP CATHETER'][accessType]}**\n\n`;
            if (accessType >= 3) { // Catheter
                management += `**Catheter infection protocol:**\n`;
                management += `• Blood cultures × 2 (peripheral + through catheter)\n`;
                management += `• Start empiric antibiotics:\n`;
                management += `  — Vancomycin 25 mg/kg (dose after HD)\n`;
                management += `  — + Cefepime 2g or gentamicin\n\n`;
                management += `**Remove catheter if:**\n`;
                management += `• Septic shock\n`;
                management += `• Tunnel infection (erythema along tract)\n`;
                management += `• Persistent bacteremia >72h on antibiotics\n`;
                management += `• Metastatic infection (endocarditis, osteomyelitis)\n`;
                management += `• S. aureus or fungemia\n\n`;
            }
            else { // AVF/AVG
                management += `**AVF/AVG infection:**\n`;
                management += `• Blood cultures × 2 (peripheral)\n`;
                management += `• Empiric antibiotics (vancomycin + coverage)\n`;
                management += `• DO NOT cannulate infected access\n`;
                management += `• Vascular surgery consult\n`;
                management += `• May need temporary catheter\n\n`;
            }
            management += `**Consider endocarditis workup:**\n`;
            management += `• S. aureus bacteremia → TTE +/- TEE\n`;
            management += `• Duration based on infection site`;
        }
        // Swelling/Steal
        if (problem === 4) {
            label = 'STEAL SYNDROME/SWELLING';
            management = `**${accessType <= 2 ? 'ACCESS-RELATED ISCHEMIA' : 'CENTRAL VENOUS STENOSIS'}**\n\n`;
            if (accessType <= 2) {
                management += `**Steal syndrome signs:**\n`;
                management += `• Pale, cool hand distal to access\n`;
                management += `• Pain, paresthesias, weakness\n`;
                management += `• Symptoms worse DURING dialysis\n`;
                management += `• Diminished pulses distally\n\n`;
                management += `**Severity grading:**\n`;
                management += `• Mild: Cool hand, no rest pain → monitor\n`;
                management += `• Moderate: Rest pain → urgent vascular\n`;
                management += `• Severe: Tissue loss → emergent vascular\n\n`;
                colorVar = '--color-warning';
            }
            else {
                management += `**Central venous stenosis signs:**\n`;
                management += `• Unilateral arm/facial swelling\n`;
                management += `• Collateral veins visible on chest\n`;
                management += `• Usually related to prior catheter\n\n`;
            }
            management += `**Vascular surgery/IR consultation needed**`;
        }
        return {
            value: problem === 1 ? 'BLEEDING' : (problem === 2 ? 'CLOTTED' : (problem === 3 ? 'INFECTED' : 'ISCHEMIC')),
            label,
            description: management,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Hemodialysis — Dialysis Disequilibrium Prevention
// -------------------------------------------------------------------
export const HD_DDS_PREVENTION_CALCULATOR = {
    id: 'hd-dds-prevention',
    title: 'Dialysis Disequilibrium',
    subtitle: 'DDS Risk & Prevention',
    description: 'Dialysis disequilibrium syndrome (DDS) risk assessment and prevention strategies. More common with first dialysis or after prolonged interruption.',
    fields: [
        { name: 'first-hd', label: 'First ever dialysis session', type: 'toggle', points: 3 },
        { name: 'missed', label: 'Missed >1 week of dialysis', type: 'toggle', points: 2 },
        { name: 'bun', label: 'BUN > 150 mg/dL', type: 'toggle', points: 2 },
        { name: 'elderly', label: 'Age > 65', type: 'toggle', points: 1 },
        { name: 'neuro', label: 'Pre-existing neurologic disease', type: 'toggle', points: 1, description: 'Stroke, TBI, seizure disorder' },
        { name: 'pediatric', label: 'Pediatric patient', type: 'toggle', points: 2 },
        { name: 'hyponatremia', label: 'Severe hyponatremia', type: 'toggle', points: 1 },
    ],
    results: [
        { min: -Infinity, max: 2, label: 'Low Risk', risk: 'Standard HD protocol', mortality: 'DDS unlikely', colorVar: '--color-primary' },
        { min: 2, max: 4, label: 'Moderate Risk', risk: 'Modified HD parameters', mortality: 'DDS precautions indicated', colorVar: '--color-warning' },
        { min: 4, max: Infinity, label: 'High Risk', risk: 'Aggressive DDS prevention', mortality: 'Slow, gentle dialysis required', colorVar: '--color-danger' },
    ],
    thresholdNote: 'DDS: Cerebral edema from rapid urea clearance. Presents as headache → N/V → confusion → seizures → coma.',
    citations: [
        'Patel N, et al. Dialysis disequilibrium syndrome: a narrative review. Semin Dial. 2008;21(4):493-498.',
        'Arieff AI. Dialysis disequilibrium syndrome: current concepts. Kidney Int. 1994;45(3):629-635.',
    ],
    computeResult: (values) => {
        const score = (values['first-hd'] || 0) * 3 +
            (values['missed'] || 0) * 2 +
            (values['bun'] || 0) * 2 +
            (values['elderly'] || 0) +
            (values['neuro'] || 0) +
            (values['pediatric'] || 0) * 2 +
            (values['hyponatremia'] || 0);
        if (score === 0) {
            return {
                value: '—',
                label: 'Select Risk Factors',
                description: 'Check applicable risk factors to assess DDS risk and get prevention protocol.',
                colorVar: '--color-text-secondary',
            };
        }
        let risk = 'LOW';
        let colorVar = '--color-primary';
        let prevention = '';
        if (score >= 4) {
            risk = 'HIGH';
            colorVar = '--color-danger';
            prevention = `**🚨 HIGH DDS RISK — Aggressive Prevention Required**\n\n`;
            prevention += `**Modified HD parameters:**\n`;
            prevention += `• Short initial session: 2 hours max\n`;
            prevention += `• Low blood flow: 150-200 mL/min\n`;
            prevention += `• Low dialysate flow: 300 mL/min\n`;
            prevention += `• Target BUN reduction: <40% first session\n`;
            prevention += `• Small dialyzer surface area\n\n`;
            prevention += `**Osmotic agents:**\n`;
            prevention += `• Mannitol 0.5-1 g/kg IV during HD\n`;
            prevention += `• OR hypertonic saline (3%) PRN\n\n`;
            prevention += `**Monitoring:**\n`;
            prevention += `• Neuro checks q15-30 min\n`;
            prevention += `• Stop HD if: headache, N/V, confusion, seizure\n`;
            prevention += `• Daily sessions with gradual intensification`;
        }
        else if (score >= 2) {
            risk = 'MODERATE';
            colorVar = '--color-warning';
            prevention = `**⚠️ MODERATE DDS RISK — Precautions Indicated**\n\n`;
            prevention += `**Modified HD parameters:**\n`;
            prevention += `• Shorter session: 2-3 hours\n`;
            prevention += `• Reduced blood flow: 200-250 mL/min\n`;
            prevention += `• Target BUN reduction: 30-40%\n\n`;
            prevention += `**Monitoring:**\n`;
            prevention += `• Neuro checks during HD\n`;
            prevention += `• Have mannitol available\n`;
            prevention += `• Consider daily sessions initially`;
        }
        else {
            prevention = `**LOW DDS RISK**\n\n`;
            prevention += `• Standard HD parameters appropriate\n`;
            prevention += `• Routine monitoring sufficient\n`;
            prevention += `• Watch for symptoms (headache, N/V) and respond promptly`;
        }
        prevention += `\n\n**DDS Symptoms (escalating):**\n`;
        prevention += `• Headache, nausea, restlessness\n`;
        prevention += `• Vomiting, disorientation\n`;
        prevention += `• Muscle twitching, seizures\n`;
        prevention += `• Coma\n\n`;
        prevention += `**If DDS develops:** Stop HD immediately, supportive care, mannitol`;
        return {
            value: risk,
            label: `DDS Risk: ${risk}`,
            description: prevention,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Peritoneal Dialysis Tools
// -------------------------------------------------------------------
export const PD_PERITONITIS_DX_CALCULATOR = {
    id: 'pd-peritonitis-dx',
    title: 'PD Peritonitis Diagnosis',
    subtitle: 'ISPD 2-of-3 Criteria',
    description: 'Apply ISPD 2022 criteria for PD-associated peritonitis. Need 2 of 3 to diagnose.',
    fields: [
        { name: 'symptoms', label: 'Clinical features (cloudy effluent, abdominal pain, or fever)', type: 'toggle', points: 1 },
        { name: 'wbc', label: 'Effluent WBC >100/µL with >50% PMNs (after ≥2h dwell)', type: 'toggle', points: 1 },
        { name: 'culture', label: 'Positive effluent culture', type: 'toggle', points: 1 },
    ],
    results: [
        { min: 2, max: Infinity, label: 'Peritonitis confirmed', risk: 'Treat now', mortality: 'Start empiric IP antibiotics within 6 h. Cover gram-positive + gram-negative. Inoculate ≥5 mL effluent into blood culture bottles.', colorVar: '--color-danger' },
        { min: 1, max: 2, label: 'Indeterminate', risk: 'High suspicion', mortality: 'Single criterion is not enough but do not delay. If WBC pending or culture pending and patient looks sick — start empiric therapy.', colorVar: '--color-warning' },
        { min: 0, max: 1, label: 'No peritonitis', risk: 'Reassess', mortality: 'Look for non-infectious causes (eosinophilic peritonitis, chemical peritonitis, intra-abdominal pathology).', colorVar: '--color-primary' },
    ],
    thresholdNote: 'ISPD 2022: peritonitis diagnosed when 2 of 3 criteria are met. Effluent dwell must be ≥2 h for valid cell count.',
    citations: [
        'Li PK, et al. ISPD peritonitis guideline recommendations: 2022 update. Perit Dial Int. 2022;42(2):110-153.',
    ],
};
export const PD_EMPIRIC_ABX_CALCULATOR = {
    id: 'pd-empiric-abx',
    title: 'PD Empiric IP Antibiotics',
    subtitle: 'ISPD 2022 dosing reference',
    description: 'IP antibiotic regimen for empiric PD peritonitis. Pick gram-positive + gram-negative coverage.',
    fields: [
        { name: 'mrsa', label: 'High MRSA prevalence center (>10% MRSA isolates)', type: 'toggle', points: 0 },
        { name: 'esbl', label: 'High ESBL prevalence center', type: 'toggle', points: 0 },
        { name: 'mono', label: 'Prefer monotherapy (cefepime)', type: 'toggle', points: 0 },
        { name: 'residual', label: 'Residual urine >100 mL/day', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Start within 6 h of diagnosis. Dwell ≥6 h for antibiotic-containing bag (CAPD) or daytime full-fill (APD).',
    citations: [
        'Li PK, et al. ISPD peritonitis guideline recommendations: 2022 update. Perit Dial Int. 2022;42(2):110-153.',
    ],
    computeResult: (values) => {
        const mrsa = values['mrsa'] || 0;
        const esbl = values['esbl'] || 0;
        const mono = values['mono'] || 0;
        const residual = values['residual'] || 0;
        if (mono) {
            const dose = residual ? '1.25 g IP once daily (loading + maintenance increased 25%)' : '1 g IP once daily';
            return {
                value: 'Cefepime mono',
                label: 'Cefepime Monotherapy',
                description: `**Cefepime ${dose}**\n\nNon-inferior to dual therapy in 2 RCTs. Add heparin 500 U/L to dialysate while effluent is cloudy. Dwell ≥6 h.`,
                colorVar: '--color-primary',
            };
        }
        const gp = mrsa ? 'Vancomycin IP 15-30 mg/kg every 5-7 days (load); trough 15-20 mg/L' : 'Cefazolin IP 15-20 mg/kg once daily';
        const gn = esbl ? 'Gentamicin IP 0.6 mg/kg once daily (avoid >3 weeks)' : 'Ceftazidime IP 1000-1500 mg once daily';
        const residualNote = residual ? '\n\n**Residual urine >100 mL/d:** increase loading + maintenance dose by 25%.' : '';
        return {
            value: 'Dual cover',
            label: 'Gram-positive + Gram-negative',
            description: `**Gram-positive:** ${gp}\n\n**Gram-negative:** ${gn}\n\nAdd heparin 500 U/L to dialysate while effluent is cloudy. Vancomycin + ceftazidime compatible in same 1 L bag but NEVER mix in same syringe.${residualNote}`,
            colorVar: '--color-primary',
        };
    },
};
export const PD_HD_BRIDGE_CALCULATOR = {
    id: 'pd-hd-bridge',
    title: 'PD-to-HD Bridge Decision',
    subtitle: 'When to interrupt PD',
    description: 'Decide whether the patient needs to be bridged to hemodialysis now, or whether PD can continue with modifications.',
    fields: [
        { name: 'k', label: 'Severe hyperkalemia (K >6.5 + ECG changes)', type: 'toggle', points: 2 },
        { name: 'fluid', label: 'Refractory volume overload despite icodextrin/hypertonic exchanges', type: 'toggle', points: 2 },
        { name: 'refractory', label: 'Refractory peritonitis (no response after 5 days of appropriate IP abx)', type: 'toggle', points: 2 },
        { name: 'fungal', label: 'Fungal peritonitis confirmed', type: 'toggle', points: 2 },
        { name: 'leak', label: 'Symptomatic dialysate leak / large hydrothorax', type: 'toggle', points: 1 },
        { name: 'mechanical', label: 'Catheter failure not correctable in ED', type: 'toggle', points: 1 },
    ],
    results: [
        { min: 2, max: Infinity, label: 'Bridge to HD now', risk: 'Urgent', mortality: 'Place tunneled HD catheter or temporary internal jugular line. Continue treating the underlying cause; PD catheter removal indication if fungal or refractory peritonitis.', colorVar: '--color-danger' },
        { min: 1, max: 2, label: 'Consider HD bridge', risk: 'Likely', mortality: 'Discuss with nephrology. Most leak / mechanical issues can be temporized but if symptomatic, plan HD bridge while problem is corrected surgically.', colorVar: '--color-warning' },
        { min: 0, max: 1, label: 'Continue PD with modifications', risk: 'Low', mortality: 'Optimize current PD prescription. Add icodextrin, increase exchange frequency, treat underlying issue. No HD bridge required.', colorVar: '--color-primary' },
    ],
    thresholdNote: 'PD clears K+ at ~10-15 mEq/h vs HD 50-80 mEq/h. For life-threatening hyperkalemia, do not wait on PD.',
    citations: [
        'Li PK, et al. ISPD peritonitis guideline recommendations: 2022 update. Perit Dial Int. 2022;42(2):110-153.',
        'Mehrotra R, et al. The current state of peritoneal dialysis. J Am Soc Nephrol. 2016;27(11):3238-3252.',
    ],
};
export const DIAL_UREA_DROP_CALCULATOR = {
    id: 'dial-urea-drop',
    title: 'Urea Drop on Dialysis',
    subtitle: 'Percent fall and osmolality from urea',
    description: 'Size of the urea fall across a dialysis run. It does not diagnose dialysis disequilibrium syndrome.',
    fields: [
        { name: 'bun-before', label: 'BUN before', type: 'number', points: 0, unit: 'mg/dL', valueIsPoints: true },
        { name: 'bun-after', label: 'BUN after', type: 'number', points: 0, unit: 'mg/dL', valueIsPoints: true },
        { name: 'hours', label: 'Hours between samples', type: 'number', points: 0, unit: 'hours', valueIsPoints: true },
    ],
    results: [],
    thresholdNote: 'The targets are for starting dialysis. A routine session in an established patient normally exceeds them.',
    citations: [
        'Mistry. Int J Nephrol Renovasc Dis. 2019;12:69-77. doi:10.2147/IJNRD.S165925.',
        'Zepeda-Orozco. Pediatr Nephrol. 2012. doi:10.1007/s00467-012-2199-4.',
    ],
    computeResult: (values) => {
        const pre = values['bun-before'] || 0;
        const post = values['bun-after'] || 0;
        const hours = values['hours'] || 0;
        const ask = (label, description) => ({ value: '', label, description, colorVar: '--color-text-secondary' });
        if (pre <= 0 || post <= 0 || hours <= 0)
            return ask('Enter all three values to see the urea fall.', 'BUN before, BUN after and hours between the two samples.');
        if (post >= pre)
            return ask('BUN after must be lower than BUN before.', 'Check the two values.');
        const fall = ((pre - post) / pre) * 100;
        const osm = (pre - post) / 2.8;
        return {
            value: `${fall.toFixed(1)}%`,
            label: 'Urea fall',
            description: `Osmolality fall from urea: ${osm.toFixed(1)} mOsm/kg over ${hours} h.\n\nStarting dialysis targets:\n• Urea reduction about 40% over 2 hours\n• Osmolality fall no more than 20 to 24 mmol/kg/day\n\nA routine session in an established patient normally exceeds these limits. This number does not diagnose or exclude disequilibrium.`,
            colorVar: '--color-primary',
        };
    },
};
