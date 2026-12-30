// -------------------------------------------------------------------
// CHA₂DS₂-VASc Calculator Definition
// -------------------------------------------------------------------
export const CHA2DS2VASC_CALCULATOR = {
    id: 'cha2ds2vasc',
    title: 'CHA\u2082DS\u2082-VASc Score',
    subtitle: 'Stroke Risk in Atrial Fibrillation',
    description: 'The CHA\u2082DS\u2082-VASc score estimates stroke risk in patients with non-valvular atrial fibrillation to guide anticoagulation decisions. Score ranges from 0-9.',
    fields: [
        { name: 'chf', label: 'Congestive Heart Failure', type: 'toggle', points: 1, description: 'CHF or LV ejection fraction \u226440%' },
        { name: 'htn', label: 'Hypertension', type: 'toggle', points: 1, description: 'Resting BP >140/90 or current antihypertensive use' },
        { name: 'age75', label: 'Age \u2265 75 years', type: 'toggle', points: 2 },
        { name: 'diabetes', label: 'Diabetes Mellitus', type: 'toggle', points: 1, description: 'Fasting glucose >125 or on hypoglycemic treatment' },
        { name: 'stroke', label: 'Stroke / TIA / Thromboembolism', type: 'toggle', points: 2, description: 'Prior stroke, TIA, or systemic embolism' },
        { name: 'vascular', label: 'Vascular Disease', type: 'toggle', points: 1, description: 'Prior MI, peripheral artery disease, or aortic plaque' },
        { name: 'age65', label: 'Age 65-74 years', type: 'toggle', points: 1 },
        { name: 'female', label: 'Female Sex', type: 'toggle', points: 1 },
    ],
    results: [
        { min: -Infinity, max: 1, label: 'Score 0', risk: 'Low Risk', mortality: 'Annual stroke risk: 0%', colorVar: '--color-primary' },
        { min: 1, max: 2, label: 'Score 1', risk: 'Low-Moderate Risk', mortality: 'Annual stroke risk: 1.3%', colorVar: '--color-warning' },
        { min: 2, max: 3, label: 'Score 2', risk: 'Moderate Risk', mortality: 'Annual stroke risk: 2.2%', colorVar: '--color-warning' },
        { min: 3, max: 4, label: 'Score 3', risk: 'Moderate-High Risk', mortality: 'Annual stroke risk: 3.2%', colorVar: '--color-danger' },
        { min: 4, max: 5, label: 'Score 4', risk: 'High Risk', mortality: 'Annual stroke risk: 4.0%', colorVar: '--color-danger' },
        { min: 5, max: 6, label: 'Score 5', risk: 'High Risk', mortality: 'Annual stroke risk: 6.7%', colorVar: '--color-danger' },
        { min: 6, max: 7, label: 'Score 6', risk: 'Very High Risk', mortality: 'Annual stroke risk: 9.8%', colorVar: '--color-danger' },
        { min: 7, max: 8, label: 'Score 7', risk: 'Very High Risk', mortality: 'Annual stroke risk: 9.6%', colorVar: '--color-danger' },
        { min: 8, max: 9, label: 'Score 8', risk: 'Very High Risk', mortality: 'Annual stroke risk: 6.7%', colorVar: '--color-danger' },
        { min: 9, max: Infinity, label: 'Score 9', risk: 'Very High Risk', mortality: 'Annual stroke risk: 15.2%', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Score \u22652 (men) or \u22653 (women): Anticoagulation recommended. Score 1 (men) or 2 (women): Consider anticoagulation. Score 0 (men) or 1 (women): May omit anticoagulation.',
    citations: [
        'Lip GY, et al. Refining Clinical Risk Stratification for Predicting Stroke and Thromboembolism in Atrial Fibrillation Using a Novel Risk Factor-Based Approach: The Euro Heart Survey on Atrial Fibrillation. Chest. 2010;137(2):263-272.',
        'Joglar JA, et al. 2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation. J Am Coll Cardiol. 2024;83(1):109-279.',
    ],
};
// -------------------------------------------------------------------
// SFSR (San Francisco Syncope Rule) Calculator Definition
// -------------------------------------------------------------------
export const SFSR_CALCULATOR = {
    id: 'sfsr',
    title: 'San Francisco Syncope Rule',
    subtitle: 'SFSR — 7-Day Serious Outcome Prediction',
    description: 'The San Francisco Syncope Rule is a binary screening tool: ANY one positive criterion indicates HIGH RISK for serious outcomes within 7 days. Originally reported 96% sensitive; external validation found sensitivity as low as 76%.',
    fields: [
        { name: 'chf', label: 'History of congestive heart failure', type: 'toggle', points: 1 },
        { name: 'hematocrit', label: 'Hematocrit < 30%', type: 'toggle', points: 1 },
        { name: 'ecg', label: 'Abnormal ECG', type: 'toggle', points: 1, description: 'New changes or non-sinus rhythm' },
        { name: 'sob', label: 'Complaint of shortness of breath', type: 'toggle', points: 1 },
        { name: 'sbp', label: 'Systolic BP < 90 mmHg at triage', type: 'toggle', points: 1 },
    ],
    results: [
        { min: -Infinity, max: 1, label: 'Score 0', risk: 'Low Risk', mortality: 'No high-risk criteria met. 7-day serious outcome risk: ~2%', colorVar: '--color-primary' },
        { min: 1, max: Infinity, label: 'Score ≥1', risk: 'High Risk', mortality: 'One or more criteria positive. Sensitivity 76–98% for 7-day serious outcomes. Consider admission or observation.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Any single positive criterion = HIGH RISK. Mnemonic: C-H-E-S-S (CHF, Hematocrit, ECG, Shortness of breath, Systolic BP). External validation found sensitivity 76–98%, specificity 52–62%.',
    citations: [
        'Quinn JV, et al. Derivation of the San Francisco Syncope Rule to Predict Patients with Short-Term Serious Outcomes. Ann Emerg Med. 2004;43(2):224-232.',
        'Sun BC, et al. External Validation of the San Francisco Syncope Rule. Ann Emerg Med. 2007;49(4):420-427.',
        'Saccilotto RT, et al. San Francisco Syncope Rule to Predict Short-Term Serious Outcomes: A Systematic Review. CMAJ. 2011;183(15):E1116-E1126.',
    ],
};
// -------------------------------------------------------------------
// CSRS (Canadian Syncope Risk Score) Calculator Definition
// -------------------------------------------------------------------
export const CSRS_CALCULATOR = {
    id: 'csrs',
    title: 'Canadian Syncope Risk Score',
    subtitle: 'CSRS — 30-Day Serious Adverse Event Prediction',
    description: 'The Canadian Syncope Risk Score is a validated 9-variable tool that predicts 30-day serious adverse events after ED assessment of syncope. Validated in a multicenter study of 3,819 patients with AUC 0.91. Variables include clinical, ECG, and diagnostic predictors.',
    fields: [
        {
            name: 'vasovagal',
            label: 'Predisposition to vasovagal symptoms',
            type: 'select',
            points: 0,
            description: 'Triggered by prolonged standing, heat, emotion, pain, or medical procedure',
            selectOptions: [
                { label: 'No vasovagal predisposition', points: 0 },
                { label: 'Yes — vasovagal predisposition', points: -1 },
            ],
        },
        { name: 'heart-disease', label: 'Heart disease history or elevated BNP', type: 'toggle', points: 1, description: 'CAD, atrial fibrillation/flutter, CHF, or valvular heart disease; or elevated BNP/NT-proBNP' },
        {
            name: 'sbp-abnormal',
            label: 'Any ED systolic BP reading',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'SBP 90–180 mmHg (normal)', points: 0 },
                { label: 'SBP < 90 or > 180 mmHg', points: 2 },
            ],
        },
        { name: 'troponin', label: 'Elevated troponin (> 99th percentile)', type: 'toggle', points: 2 },
        { name: 'qrs-axis', label: 'Abnormal QRS axis', type: 'toggle', points: 1, description: '< −30° or > 100°' },
        { name: 'qrs-duration', label: 'QRS duration > 130 ms', type: 'toggle', points: 1 },
        { name: 'qtc', label: 'QTc > 480 ms', type: 'toggle', points: 2 },
        {
            name: 'ed-diagnosis',
            label: 'ED diagnosis',
            type: 'select',
            points: 0,
            description: 'Clinical impression after evaluation',
            selectOptions: [
                { label: 'Other / Unclear', points: 0 },
                { label: 'Vasovagal syncope', points: -2 },
                { label: 'Cardiac syncope', points: 2 },
            ],
        },
    ],
    results: [
        { min: -Infinity, max: -2, label: 'Very Low Risk', risk: 'Score ≤ −2', mortality: '30-day serious adverse event rate: 0.3%', colorVar: '--color-primary' },
        { min: -2, max: 1, label: 'Low Risk', risk: 'Score −1 to 0', mortality: '30-day serious adverse event rate: 0.7%', colorVar: '--color-primary' },
        { min: 1, max: 4, label: 'Medium Risk', risk: 'Score 1 to 3', mortality: '30-day serious adverse event rate: 4.7%', colorVar: '--color-warning' },
        { min: 4, max: 6, label: 'High Risk', risk: 'Score 4 to 5', mortality: '30-day serious adverse event rate: 12.7%', colorVar: '--color-danger' },
        { min: 6, max: Infinity, label: 'Very High Risk', risk: 'Score ≥ 6', mortality: '30-day serious adverse event rate: 51.3%', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Score ≤ −2 is very low risk (0.3%). Score ≥ −1 is 97.8% sensitive for 30-day serious outcomes (sensitivity 97.8%, specificity 44.3%). Validated in 3,819 patients across 9 Canadian EDs (AUC 0.91).',
    citations: [
        'Thiruganasambandamoorthy V, et al. Development of the Canadian Syncope Risk Score to Predict Serious Adverse Events After ED Assessment of Syncope. CMAJ. 2016;188(12):E289-E298.',
        'Thiruganasambandamoorthy V, et al. Multicenter ED Validation of the Canadian Syncope Risk Score. JAMA Intern Med. 2020;180(5):737-744.',
    ],
};
// -------------------------------------------------------------------
// Sodium Channel Blockade Pattern (Wide Complex Tachycardia)
// Added 2026-08-20 — closes the procainamide trap in the WCT consult.
// Deliberately NOT a validated score: no wide-complex-tachycardia
// algorithm has ever been derived or tested in a poisoned population.
// -------------------------------------------------------------------
export const WCT_NA_BLOCKADE_CALCULATOR = {
    id: 'wct-na-blockade',
    title: 'Sodium Channel Blockade Pattern',
    subtitle: 'Wide Complex Tachycardia — Poisoned or VT?',
    description: 'Sorts a wide complex tachycardia (WCT — any rhythm with QRS >120 ms and rate >100 bpm) into "looks like sodium channel blocker poisoning" versus "looks like ventricular tachycardia (VT)".\n\n' +
        'This matters because the two treatments are opposites. VT gets procainamide. Sodium channel blocker poisoning gets sodium bicarbonate, and procainamide is another sodium channel blocker — giving it stacks a second blockade on top of the poison.\n\n' +
        'Pattern aid only, NOT a validated score. Every published WCT algorithm (Brugada, Vereckei) was derived in patients whose diagnosis was proven by electrophysiology study, which structurally excludes poisoned patients. None has ever been tested in overdose.',
    fields: [
        {
            name: 'qrs',
            label: 'QRS duration',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'ms',
            description: 'Widest QRS on the 12-lead',
        },
        {
            name: 'rate',
            label: 'Ventricular rate',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'bpm',
        },
        {
            name: 'avr-r',
            label: 'Terminal R wave in lead aVR \u2265 3 mm',
            type: 'toggle',
            points: 0,
            description: 'The final upward deflection in aVR, 3 small boxes tall or more. In tricyclic overdose: 81% sensitive, 73% specific. At 5 mm or more it becomes 97% specific but only 50% sensitive (Liebelt 1995).',
        },
        {
            name: 'avr-rs',
            label: 'R/S ratio in lead aVR > 0.7',
            type: 'toggle',
            points: 0,
            description: 'Height of the R wave divided by the depth of the S wave in aVR. 75% sensitive in tricyclic overdose (Liebelt 1995); odds ratio 16 for serious arrhythmia across psychotropic overdose, 14.5 in the tricyclic-only subset (Buckley 2003).',
        },
        {
            name: 'p-waves',
            label: 'A P wave in front of every QRS',
            type: 'toggle',
            points: 0,
            description: 'The rhythm is sinus with a wide QRS — the ventricle is not driving it, so this is not VT',
        },
        {
            name: 'prior-narrow',
            label: 'An earlier ECG on this patient was narrow',
            type: 'toggle',
            points: 0,
            description: 'QRS has widened since — acquired blockade, not a baseline bundle branch block',
        },
        {
            name: 'tox-context',
            label: 'Toxicologic context',
            type: 'toggle',
            points: 0,
            description: 'Overdose history, pill bottles, anticholinergic toxidrome (dry, hot, dilated, confused), seizure, cocaine or stimulant use, or metabolic acidosis',
        },
    ],
    results: [],
    thresholdNote: 'Send a potassium and take a core temperature on every one of these. Hyperkalemia and hypothermia both produce a wide, slow rhythm that looks identical, and the ECG cannot reliably tell them apart — physician sensitivity for hyperkalemia on ECG is roughly 0.4.',
    citations: [
        'Boehnert MT, Lovejoy FH Jr. Value of the QRS duration versus the serum drug level in predicting seizures and ventricular arrhythmias after an acute overdose of tricyclic antidepressants. N Engl J Med. 1985;313(8):474-479. PMID 4022081',
        'Liebelt EL, Francis PD, Woolf AD. ECG lead aVR versus QRS interval in predicting seizures and arrhythmias in acute tricyclic antidepressant toxicity. Ann Emerg Med. 1995;26(2):195-201. PMID 7618783',
        'Buckley NA, et al. The limited utility of electrocardiography variables used to predict arrhythmia in psychotropic drug overdose. Crit Care. 2003;7(5):R101-R107. PMID 12974977',
        'Bailey B, Buckley NA, Amre DK. A meta-analysis of prognostic indicators to predict seizures, arrhythmias or death after tricyclic antidepressant overdose. J Toxicol Clin Toxicol. 2004;42(6):877-888. PMID 15533027',
        'Lavonas EJ, et al. 2023 American Heart Association Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning. Circulation. 2023;148(16):e149-e184. PMID 37721023',
    ],
    computeResult: (values) => {
        const qrs = values['qrs'] || 0;
        const rate = values['rate'] || 0;
        const avrR = values['avr-r'] || 0;
        const avrRS = values['avr-rs'] || 0;
        const pWaves = values['p-waves'] || 0;
        const priorNarrow = values['prior-narrow'] || 0;
        const tox = values['tox-context'] || 0;
        if (qrs === 0 || rate === 0) {
            return {
                value: '\u2014',
                label: 'Enter QRS and Rate',
                description: 'Enter the QRS duration in milliseconds and the ventricular rate in beats per minute to compare them.',
                colorVar: '--color-text-secondary',
            };
        }
        const avrPositive = avrR === 1 || avrRS === 1;
        const wideForRate = qrs >= 160 && rate < 130;
        const veryWide = qrs >= 200;
        const slowAndWide = rate < 100 && qrs >= 120;
        const supporting = (wideForRate ? 1 : 0) + (pWaves ? 1 : 0) + (priorNarrow ? 1 : 0) + (tox ? 1 : 0);
        // Plain-language read of the QRS-versus-rate relationship.
        let disproportion;
        if (qrs >= 160 && rate < 130) {
            disproportion = `QRS ${qrs} ms at only ${rate} bpm \u2014 **wide out of proportion to the rate.** True VT this wide is usually faster. This is the classic poisoned pattern.`;
        }
        else if (qrs >= 160) {
            disproportion = `QRS ${qrs} ms at ${rate} bpm \u2014 very wide, but fast enough that VT remains fully in play.`;
        }
        else if (qrs >= 120) {
            disproportion = `QRS ${qrs} ms at ${rate} bpm \u2014 wide complex, no striking mismatch between width and rate.`;
        }
        else {
            disproportion = `QRS ${qrs} ms at ${rate} bpm \u2014 QRS is not wide by the usual 120 ms cutoff. In poisoning, treat anything over 100 ms as abnormal: the number that matters is the change from this patient's own baseline.`;
        }
        const slowWarning = slowAndWide
            ? '\n\n\uD83D\uDEA8 **WIDE AND SLOW IS WORSE, NOT BETTER.** A rate under 100 with a wide QRS after a sodium channel blocker overdose is a pre-terminal rhythm, not a rhythm that is settling down. Poisoned conduction slows toward asystole. Escalate now — do not observe.'
            : '';
        const mimicLine = '\n\n**Rule out the three mimics first:** potassium (hyperkalemia), core temperature (hypothermia), and an irregular/very fast rhythm (pre-excited atrial fibrillation — the one place procainamide is still the right drug).';
        // HIGH — an aVR finding plus at least one supporting feature.
        if (avrPositive && supporting >= 1) {
            return {
                value: 'SODIUM CHANNEL BLOCKADE',
                label: 'High Concern \u2014 Bicarbonate, NOT Procainamide',
                description: disproportion +
                    slowWarning +
                    '\n\n\uD83D\uDED1 **DO NOT GIVE PROCAINAMIDE OR AMIODARONE.** Both block sodium channels. In a patient already blocked by a poison you are adding a second blocker to a failing conduction system.\n\n' +
                    '\u25B8 **TREAT:** Sodium bicarbonate 50\u2013150 mEq IV push in an adult (1\u20133 mEq/kg in a child), repeat every 3\u20135 minutes while the QRS is still wide.\n' +
                    '\u25B8 **THEN:** 150 mEq in 1 L D5W, run at 1\u20133 mL/kg/h, with 20\u201340 mEq KCl per litre.\n' +
                    '\u25B8 **HARD STOPS:** pH 7.55 and sodium 155 mEq/L. Those are the endpoints — not a QRS number. Some poisoned QRS complexes never fully narrow. Case reports describe profound alkalemia (pH >7.60) when bicarbonate is stacked on top of hyperventilation in an intubated patient, and severe alkalemia is associated with higher mortality in other settings. Watch for hypernatremia, hypokalemia, and hypochloremia.\n\n' +
                    '**Class 1, Level B-NR** \u2014 sodium bicarbonate for life-threatening cardiotoxicity from tricyclic or tetracyclic antidepressant poisoning. **Class 2a, C-LD** for every other sodium channel blocker and for cocaine (AHA 2023).' +
                    mimicLine,
                colorVar: '--color-danger',
            };
        }
        // HIGH-ish — no aVR finding but the clinical picture is loud.
        if (!avrPositive && supporting >= 3) {
            return {
                value: 'SODIUM CHANNEL BLOCKADE',
                label: 'High Concern \u2014 Clinical Picture Overrides a Clean aVR',
                description: disproportion +
                    slowWarning +
                    '\n\nNo aVR finding, but the clinical picture is doing the work: multiple supporting features are present. A clean aVR lowers the odds, it does not close the door — and in a poisoning the history outranks the tracing.\n\n' +
                    '\uD83D\uDED1 Withhold procainamide and amiodarone.\n' +
                    '\u25B8 Sodium bicarbonate 50\u2013150 mEq IV push (1\u20133 mEq/kg in a child), repeat q3\u20135 min.\n' +
                    '\u25B8 Hard stops: pH 7.55, sodium 155 mEq/L.' +
                    mimicLine,
                colorVar: '--color-danger',
            };
        }
        // LOW — nothing pointing at poison.
        if (!avrPositive && supporting === 0 && !veryWide) {
            return {
                value: 'UNLIKELY',
                label: 'Sodium Channel Blockade Unlikely',
                description: disproportion +
                    '\n\nNo aVR findings, no toxicologic context, and no mismatch between QRS width and rate.\n\n' +
                    '**How good is this reassurance?** In a study of psychotropic (tricyclic or thioridazine) overdose, an R/S ratio in aVR at or below 0.7 carried a negative predictive value around 95% — the single most defensible rule-out in this space. That still leaves roughly 1 in 20, and the positive predictive value was only 41% (Buckley 2003).\n\n' +
                    '\u2192 Continue down the standard wide complex tachycardia pathway. Procainamide is not blocked by this result.\n\n' +
                    '\u26A0\uFE0F Recheck if anything changes. A poisoned QRS widens over hours as the drug distributes. One reassuring ECG is not a clearance.' +
                    mimicLine,
                colorVar: '--color-decision-active',
            };
        }
        // INTERMEDIATE — everything else.
        return {
            value: 'CANNOT EXCLUDE',
            label: 'Intermediate \u2014 Default to Bicarbonate',
            description: disproportion +
                slowWarning +
                '\n\nSome features present, not enough to be confident either way.\n\n' +
                '**Break the tie toward bicarbonate.** The two errors are not equal:\n' +
                '\u2022 Bicarbonate given to a VT patient: a sodium and pH load, monitored and reversible.\n' +
                '\u2022 Procainamide given to a poisoned patient: mechanistically stacks a second sodium channel blockade on a failing conduction system.\n\n' +
                '\u25B8 Give sodium bicarbonate 50\u2013150 mEq IV push (1\u20133 mEq/kg in a child) and re-read the ECG in 3\u20135 minutes. **A QRS that narrows after bicarbonate is itself diagnostic** — and it is a safer test than committing to procainamide.\n' +
                '\u25B8 If the rhythm is unstable, cardiovert. Electricity is safe in both diagnoses.\n\n' +
                '**Honest limits:** in psychotropic overdose, QRS \u2265100 ms appeared in 82% of patients who went on to a serious arrhythmia — but also in 76% of those who did not. QRS \u2265160 ms was only 13% sensitive. The authors concluded that using either 100 ms or 160 ms to predict arrhythmia "is not supported by our study" (Buckley 2003). QRS width alone does not sort these patients.' +
                mimicLine,
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// CHF EXACERBATION CALCULATORS
// -------------------------------------------------------------------
// SCAPE NTG Calculator - High-dose nitroglycerin for SCAPE protocol
export const CHF_NTG_CALCULATOR = {
    id: 'chf-ntg-calc',
    title: 'SCAPE NTG Calculator',
    subtitle: 'High-Dose Nitroglycerin for Acute Pulmonary Edema',
    description: 'Calculates high-dose NTG bolus and infusion rates for Sympathetic Crashing Acute Pulmonary Edema (SCAPE). Based on EMCrit protocol.',
    fields: [
        { name: 'sbp', label: 'Current SBP', type: 'number', points: 0, unit: 'mmHg', description: 'Systolic blood pressure' },
        { name: 'targetSbp', label: 'Target SBP', type: 'number', points: 0, unit: 'mmHg', description: 'Goal: typically 140 mmHg' },
        {
            name: 'concentration',
            label: 'NTG Concentration',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '200 mcg/mL (standard)', points: 200 },
                { label: '400 mcg/mL (double)', points: 400 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Weingart S. EMCrit IBCC: Sympathetic Crashing Acute Pulmonary Edema (SCAPE). emcrit.org/ibcc/scape',
        'Levy P, et al. Treatment of Acute Decompensated Heart Failure. Curr Cardiol Rep. 2019.',
    ],
    computeResult: (values) => {
        const sbp = values.sbp || 180;
        const targetSbp = values.targetSbp || 140;
        const concentration = values.concentration || 200;
        if (sbp < 100) {
            return {
                value: 'Contraindicated',
                label: 'SBP Too Low',
                description: '**CONTRAINDICATED:** NTG with SBP < 100 mmHg — risk of profound hypotension\n\n**CONSIDER:**\n• Volume assessment (may need IVF)\n• Inotrope if cardiogenic shock\n• Alternative vasodilator at lower dose',
                colorVar: '--color-danger',
            };
        }
        // SCAPE protocol: bolus 400-800 mcg/min x 2-2.5 min, then infusion
        const bolusRateLow = 400; // mcg/min
        const bolusRateHigh = 800; // mcg/min
        // bolusTime = 2-2.5 minutes (documented in output string below)
        // Convert to mL/hr for standard pump
        const bolusMLhrLow = Math.round((bolusRateLow * 60) / concentration);
        const bolusMLhrHigh = Math.round((bolusRateHigh * 60) / concentration);
        // Starting infusion: 100-200 mcg/min
        const infusionStart = 100;
        const infusionMLhr = Math.round((infusionStart * 60) / concentration);
        // Max infusion: 400+ mcg/min
        const maxInfusion = 400;
        const maxMLhr = Math.round((maxInfusion * 60) / concentration);
        const bpDrop = sbp - targetSbp;
        return {
            value: `${bolusMLhrLow}-${bolusMLhrHigh} mL/hr`,
            label: 'SCAPE NTG Bolus Rate',
            description: `**BOLUS (2-2.5 min):**
${bolusRateLow}-${bolusRateHigh} mcg/min = ${bolusMLhrLow}-${bolusMLhrHigh} mL/hr
At ${concentration} mcg/mL concentration

**THEN INFUSION:**
Start: ${infusionStart} mcg/min = ${infusionMLhr} mL/hr
Titrate up q3-5min to effect
Max: ${maxInfusion}+ mcg/min = ${maxMLhr} mL/hr

**GOAL:**
SBP ${sbp} → ${targetSbp} mmHg (drop ${bpDrop} mmHg)
Target: SBP < 140 within 10 minutes

**MONITOR:**
• BP q2-3 min during bolus
• When SCAPE breaks, BP can crash
• Reduce rate sharply as BP normalizes`,
            colorVar: bpDrop > 40 ? '--color-warning' : '--color-primary',
        };
    },
};
// BiPAP Quick Start - Settings guide for SCAPE
export const CHF_BIPAP_CALCULATOR = {
    id: 'chf-bipap',
    title: 'BiPAP Quick Start',
    subtitle: 'NIPPV Settings for Acute Pulmonary Edema',
    description: 'Quick reference for BiPAP/CPAP settings in acute cardiogenic pulmonary edema. Higher pressures = greater hemodynamic benefit.',
    fields: [
        {
            name: 'mode',
            label: 'Mode Selection',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'CPAP (continuous pressure)', points: 1 },
                { label: 'BiPAP (inspiratory + expiratory)', points: 2 },
            ],
        },
        {
            name: 'severity',
            label: 'Clinical Severity',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Mild-Moderate (talking, follows commands)', points: 1 },
                { label: 'Severe (1-2 word dyspnea, diaphoretic)', points: 2 },
                { label: 'Pre-arrest (agonal, altered)', points: 3 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Weingart S. EMCrit: SCAPE Protocol - Aggressive BiPAP titration. emcrit.org/ibcc/scape',
        'Vital FMR, et al. Non-invasive ventilation in cardiogenic pulmonary edema. Cochrane Database Syst Rev. 2013.',
    ],
    computeResult: (values) => {
        const mode = values.mode || 2;
        const severity = values.severity || 2;
        if (mode === 1) {
            // CPAP
            const cpapSettings = {
                1: { start: 5, target: 10 },
                2: { start: 8, target: 15 },
                3: { start: 10, target: 20 },
            };
            const s = cpapSettings[severity] || cpapSettings[2];
            return {
                value: `CPAP ${s.start} → ${s.target}`,
                label: 'CPAP Settings',
                description: `**START:** CPAP ${s.start} cm H₂O
**TARGET:** CPAP ${s.target} cm H₂O

**TITRATION:**
• Increase by 2-3 cm H₂O every 5 min
• Goal: highest tolerated pressure
• Higher pressures = better afterload reduction

**FiO₂:** Start 100%, wean as SpO₂ allows

**EXPECT:**
• Work of breathing should improve in 10-15 min
• If no improvement at max settings → consider BiPAP or intubation`,
                colorVar: severity === 3 ? '--color-danger' : '--color-primary',
            };
        }
        else {
            // BiPAP
            const bipapSettings = {
                1: { ipap: 10, epap: 5, targetIpap: 15, targetEpap: 8 },
                2: { ipap: 12, epap: 6, targetIpap: 20, targetEpap: 10 },
                3: { ipap: 15, epap: 8, targetIpap: 24, targetEpap: 12 },
            };
            const s = bipapSettings[severity] || bipapSettings[2];
            return {
                value: `BiPAP ${s.ipap}/${s.epap} → ${s.targetIpap}/${s.targetEpap}`,
                label: 'BiPAP Settings',
                description: `**START:** BiPAP ${s.ipap}/${s.epap} cm H₂O (IPAP/EPAP)
**TARGET:** BiPAP ${s.targetIpap}/${s.targetEpap} cm H₂O

**TITRATION:**
• Increase IPAP by 2-4 q5min for work of breathing
• Increase EPAP by 2 q5min for oxygenation
• Keep IPAP-EPAP difference ≥4 cm H₂O

**FiO₂:** Start 100%, wean as SpO₂ allows

**BiPAP BENEFITS:**
• Reduces preload (EPAP) AND afterload (IPAP)
• More effective than CPAP for severe cases

**AVOID INTUBATION if possible** — these patients often turn around dramatically with BiPAP + NTG`,
                colorVar: severity === 3 ? '--color-danger' : '--color-primary',
            };
        }
    },
};
// Lasix Dose Calculator
export const CHF_LASIX_CALCULATOR = {
    id: 'chf-lasix-calc',
    title: 'Lasix Dose Calculator',
    subtitle: 'IV Furosemide Dosing for ADHF',
    description: 'Calculates IV furosemide dose based on home oral dose. DOSE trial evidence: 1-2.5x home dose.',
    fields: [
        { name: 'homeDose', label: 'Home Furosemide Dose', type: 'number', points: 0, unit: 'mg/day', description: 'Total daily oral dose (0 if none)' },
        {
            name: 'strategy',
            label: 'Dosing Strategy',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Standard (1x home dose IV)', points: 1 },
                { label: 'Aggressive (2.5x home dose IV)', points: 2.5 },
            ],
        },
        {
            name: 'delivery',
            label: 'Delivery Method',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'IV bolus q8-12h', points: 1 },
                { label: 'Continuous infusion', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Felker GM, et al. DOSE Trial: Diuretic Optimization Strategies Evaluation in ADHF. N Engl J Med. 2011;364:797-805.',
        '2022 AHA/ACC/HFSA Guideline for Management of Heart Failure.',
    ],
    computeResult: (values) => {
        let homeDose = values.homeDose || 0;
        const strategy = values.strategy || 1;
        const delivery = values.delivery || 1;
        // If no home dose, start with 40-80 mg
        if (homeDose === 0) {
            return {
                value: '40-80 mg IV',
                label: 'Diuretic-Naive Starting Dose',
                description: `**No home diuretic → Start 40-80 mg IV**

**MONITORING:**
• Urine output: goal >100-150 mL/hr by 6 hours
• Urine spot sodium: >50-70 mEq/L at 2 hours
• Daily weight: goal -0.5 to -1 kg/day

**IF INADEQUATE RESPONSE:**
• Double dose q2-4h until response
• Consider adding metolazone 2.5-5 mg PO
• Low-dose NTG if SBP >100

**ELECTROLYTES:**
• Check K+, Mg++ q12-24h
• Supplement if K+ <3.5`,
                colorVar: '--color-primary',
            };
        }
        const ivDose = Math.round(homeDose * strategy);
        const maxSingle = 200; // Practical max single bolus
        const displayDose = Math.min(ivDose, maxSingle);
        if (delivery === 1) {
            // Bolus dosing
            const perDose = Math.round(displayDose / 2); // BID
            return {
                value: `${perDose} mg IV q12h`,
                label: `${strategy === 1 ? 'Standard' : 'Aggressive'} Bolus Dosing`,
                description: `**Home dose:** ${homeDose} mg PO daily
**IV dose:** ${homeDose} × ${strategy} = ${ivDose} mg/day IV

**REGIMEN:** ${perDose} mg IV q12h (or ${Math.round(ivDose / 3)} mg IV q8h)
${ivDose > maxSingle ? `⚠️ High dose — consider continuous infusion` : ''}

**MONITORING:**
• Urine output: goal >100-150 mL/hr
• Urine spot Na >50-70 mEq/L at 2h
• Daily weight: -0.5 to -1 kg/day

**IF INADEQUATE RESPONSE:**
• Increase dose by 50%
• Add metolazone 2.5-5 mg 30 min before furosemide
• Consider continuous infusion`,
                colorVar: ivDose > 160 ? '--color-warning' : '--color-primary',
            };
        }
        else {
            // Continuous infusion
            const bolusLoad = Math.round(displayDose / 2);
            const hourlyRate = Math.round(ivDose / 24);
            return {
                value: `${bolusLoad} mg bolus → ${hourlyRate} mg/hr`,
                label: 'Continuous Infusion',
                description: `**Home dose:** ${homeDose} mg PO daily
**IV dose:** ${homeDose} × ${strategy} = ${ivDose} mg/day IV

**REGIMEN:**
• Loading bolus: ${bolusLoad} mg IV
• Maintenance: ${hourlyRate} mg/hr (${ivDose} mg/day)

**STANDARD MIX:** 500 mg in 250 mL D5W = 2 mg/mL
Rate: ${Math.round(hourlyRate / 2 * 10) / 10} mL/hr

**TITRATION:**
• Increase by 1-2 mg/hr if inadequate output
• Max practical rate: ~20 mg/hr

**MONITORING:**
• Urine output: goal >100-150 mL/hr
• K+, Mg++ q12h`,
                colorVar: '--color-primary',
            };
        }
    },
};
// EHMRG Risk Score
export const CHF_EHMRG_CALCULATOR = {
    id: 'chf-ehmrg',
    title: 'EHMRG Risk Score',
    subtitle: 'Emergency Heart Failure Mortality Risk Grade',
    description: 'Estimates 7-day mortality risk for acute heart failure patients presenting to ED. Guideline-recommended risk stratification tool.',
    fields: [
        { name: 'age', label: 'Age', type: 'number', points: 0, valueIsPoints: false, unit: 'years' },
        { name: 'sbp', label: 'Initial SBP', type: 'number', valueIsPoints: true, points: 0, unit: 'mmHg' },
        { name: 'hr', label: 'Initial Heart Rate', type: 'number', valueIsPoints: true, points: 0, unit: 'bpm' },
        { name: 'spo2', label: 'Initial SpO₂', type: 'number', valueIsPoints: true, points: 0, unit: '%' },
        { name: 'creatinine', label: 'Creatinine', type: 'number', valueIsPoints: true, points: 0, unit: 'mg/dL' },
        { name: 'potassium', label: 'Potassium', type: 'number', valueIsPoints: true, points: 0, unit: 'mEq/L' },
        { name: 'troponin', label: 'Elevated Troponin', type: 'toggle', points: 0, description: 'Above institutional cutoff' },
        { name: 'cancer', label: 'Active Cancer', type: 'toggle', points: 0, description: 'Receiving treatment for cancer' },
        { name: 'metolazone', label: 'Home Metolazone Use', type: 'toggle', points: 0, description: 'On metolazone at home' },
        { name: 'ems', label: 'Arrived by EMS', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Lee DS, et al. EHMRG: Prediction of early death or urgent care in patients with acute heart failure. CMAJ. 2012;184(17):E885-E892.',
        '2022 AHA/ACC/HFSA Guideline recommends EHMRG for risk stratification.',
    ],
    computeResult: (values) => {
        const age = values.age || 65;
        const sbp = values.sbp || 130;
        const hr = values.hr || 90;
        const spo2 = values.spo2 || 95;
        const cr = values.creatinine || 1.2;
        const k = values.potassium || 4.0;
        const troponin = values.troponin || 0;
        const cancer = values.cancer || 0;
        const metolazone = values.metolazone || 0;
        const ems = values.ems || 0;
        // Simplified EHMRG scoring (actual formula is complex continuous)
        // Using approximation based on published risk categories
        let score = 0;
        // Age contribution (approximately +2.5 per year over 50)
        score += Math.max(0, (age - 50) * 2.5);
        // SBP (lower is worse, approximately -2 per mmHg below 140)
        if (sbp < 140)
            score += (140 - sbp) * 2;
        // HR (higher is worse, approximately +1 per bpm over 90)
        if (hr > 90)
            score += (hr - 90);
        // SpO2 (lower is worse, approximately +5 per % below 95)
        if (spo2 < 95)
            score += (95 - spo2) * 5;
        // Creatinine (higher is worse, approximately +30 per mg/dL over 1.5)
        if (cr > 1.5)
            score += (cr - 1.5) * 30;
        // Potassium (both high and low are bad)
        if (k < 3.5 || k > 5.5)
            score += 20;
        // Binary factors
        if (troponin)
            score += 40;
        if (cancer)
            score += 40;
        if (metolazone)
            score += 25;
        if (ems)
            score += 20;
        // Risk categories
        let riskLevel;
        let mortality;
        let colorVar;
        let recommendation;
        if (score < 60) {
            riskLevel = 'Very Low Risk';
            mortality = '< 1%';
            colorVar = '--color-primary';
            recommendation = 'May be candidate for observation unit or early discharge if rapid diuretic response';
        }
        else if (score < 90) {
            riskLevel = 'Low Risk';
            mortality = '1-2%';
            colorVar = '--color-primary';
            recommendation = 'Ward admission appropriate. Consider observation if responds well to initial treatment';
        }
        else if (score < 120) {
            riskLevel = 'Intermediate Risk';
            mortality = '2-5%';
            colorVar = '--color-warning';
            recommendation = 'Telemetry admission. Monitor closely for deterioration';
        }
        else if (score < 150) {
            riskLevel = 'High Risk';
            mortality = '5-10%';
            colorVar = '--color-danger';
            recommendation = 'ICU or stepdown admission recommended';
        }
        else {
            riskLevel = 'Very High Risk';
            mortality = '> 10%';
            colorVar = '--color-danger';
            recommendation = 'ICU admission. Consider early cardiology/ICU consult';
        }
        return {
            value: `Score: ${Math.round(score)}`,
            label: riskLevel,
            description: `**7-Day Mortality: ${mortality}**

**Risk Factors Present:**
${age >= 75 ? '• Age ≥ 75\n' : ''}${sbp < 100 ? '• SBP < 100 mmHg\n' : ''}${hr > 110 ? '• HR > 110\n' : ''}${spo2 < 90 ? '• SpO₂ < 90%\n' : ''}${cr > 2 ? '• Cr > 2 mg/dL\n' : ''}${troponin ? '• Elevated troponin\n' : ''}${cancer ? '• Active cancer\n' : ''}${metolazone ? '• Home metolazone\n' : ''}${ems ? '• EMS arrival\n' : ''}
**RECOMMENDATION:**
${recommendation}

Note: EHMRG validated for 7-day mortality. Use clinical judgment for disposition.`,
            colorVar,
        };
    },
};
// Dispo Decision Guide
export const CHF_DISPO_CALCULATOR = {
    id: 'chf-dispo',
    title: 'Dispo Decision Guide',
    subtitle: 'CHF Admission vs Observation vs Discharge',
    description: 'Evidence-based disposition guide for acute heart failure. Based on EB Medicine, OHFRS, and AHA guidelines.',
    fields: [
        { name: 'sbp', label: 'Current SBP', type: 'number', points: 0, unit: 'mmHg' },
        { name: 'o2Requirement', label: 'Oxygen Requirement', type: 'toggle', points: 0, description: 'Requiring supplemental O₂ or NIPPV' },
        { name: 'inotrope', label: 'Inotrope/Vasopressor', type: 'toggle', points: 0, description: 'On or required inotropic support' },
        { name: 'ntgDrip', label: 'NTG Drip Required', type: 'toggle', points: 0, description: 'Continuous nitroglycerin infusion' },
        { name: 'acs', label: 'ACS Suspected', type: 'toggle', points: 0, description: 'Troponin elevated or ischemic changes' },
        { name: 'aki', label: 'Significant AKI', type: 'toggle', points: 0, description: 'Cr > 2x baseline or > 4.0' },
        { name: 'goodResponse', label: 'Good Diuretic Response', type: 'toggle', points: 0, description: 'UOP > 100 mL/hr, symptoms improving' },
        { name: 'socialSupport', label: 'Good Social Support', type: 'toggle', points: 0, description: 'Reliable follow-up, medication access' },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'EB Medicine: Acute Decompensated Heart Failure in the Emergency Department. 2023.',
        '2022 AHA/ACC/HFSA Guideline for Management of Heart Failure.',
        'Collins SP, et al. Risk Stratification in Acute Heart Failure. Curr Heart Fail Rep. 2015.',
    ],
    computeResult: (values) => {
        const sbp = values.sbp || 120;
        const o2 = values.o2Requirement || 0;
        const inotrope = values.inotrope || 0;
        const ntgDrip = values.ntgDrip || 0;
        const acs = values.acs || 0;
        const aki = values.aki || 0;
        const goodResponse = values.goodResponse || 0;
        const socialSupport = values.socialSupport || 0;
        // ICU criteria
        const icuCriteria = [];
        if (sbp < 90)
            icuCriteria.push('Hypotension (SBP < 90)');
        if (inotrope)
            icuCriteria.push('Inotrope/vasopressor requirement');
        if (ntgDrip)
            icuCriteria.push('NTG drip requirement');
        if (acs)
            icuCriteria.push('Suspected ACS');
        if (aki)
            icuCriteria.push('Severe AKI');
        if (icuCriteria.length > 0) {
            return {
                value: 'ICU Admission',
                label: 'Critical Care Required',
                description: `**ICU CRITERIA MET:**
${icuCriteria.map(c => '• ' + c).join('\n')}

**ICU LEVEL OF CARE:**
• Continuous hemodynamic monitoring
• Vasoactive infusion capability
• Rapid escalation if needed

**BEFORE TRANSFER:**
• Arterial line if on vasopressors
• Central access if multiple drips
• Cardiology notification`,
                colorVar: '--color-danger',
            };
        }
        // Ward admission criteria
        if (o2 || !goodResponse) {
            const wardReasons = [];
            if (o2)
                wardReasons.push('Ongoing oxygen requirement');
            if (!goodResponse)
                wardReasons.push('Inadequate diuretic response');
            return {
                value: 'Ward Admission',
                label: 'Telemetry/Intermediate Care',
                description: `**ADMISSION CRITERIA:**
${wardReasons.map(r => '• ' + r).join('\n')}

**WARD ADMISSION:**
• Telemetry for arrhythmia monitoring
• Continue IV diuretics
• Daily weights
• Monitor renal function

**GOALS:**
• Euvolemia (resolution of congestion)
• Stable on oral diuretics
• No O₂ requirement
• Cardiology follow-up arranged`,
                colorVar: '--color-warning',
            };
        }
        // Observation or discharge candidates
        if (goodResponse && socialSupport) {
            return {
                value: 'Observation / Discharge',
                label: 'Low Risk — Consider Obs or Discharge',
                description: `**FAVORABLE FACTORS:**
• Good diuretic response
• Hemodynamically stable
• No oxygen requirement
• Good social support

**OBSERVATION UNIT (if available):**
• 12-24h continued diuresis
• Risk stratification complete
• Arrange close follow-up

**DISCHARGE CRITERIA:**
• Symptoms resolved
• Ambulating without dyspnea
• Off supplemental O₂
• Cardiology within 7 days
• Daily weight plan
• Medication reconciliation done

**DISCHARGE MEDICATIONS:**
• Continue/increase diuretic dose
• Restart GDMT (ACE-I, BB, MRA)
• Low sodium diet education`,
                colorVar: '--color-primary',
            };
        }
        // Default: Ward admission if mixed picture
        return {
            value: 'Ward Admission',
            label: 'Incomplete Risk Assessment',
            description: `**INCOMPLETE DATA:**
Unable to definitively stratify risk.

**RECOMMEND ADMISSION FOR:**
• Complete risk assessment
• Observed diuretic response
• Precipitant evaluation
• GDMT optimization

**BEFORE DISCHARGE:**
• Confirm good diuretic response
• Verify social support
• Arrange cardiology follow-up`,
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// Brugada Syndrome — Shanghai Score Calculator
// -------------------------------------------------------------------
export const BRUGADA_SHANGHAI_CALCULATOR = {
    id: 'brugada-shanghai',
    title: 'Shanghai Score',
    subtitle: 'Brugada Syndrome Diagnosis',
    description: 'The Shanghai Scoring System for diagnosis of Brugada syndrome. Score ≥3.5 = Probable/Definite BrS.',
    fields: [
        {
            name: 'ecg',
            label: 'ECG Pattern',
            type: 'select',
            points: 0,
            description: 'Type 1 = coved ST elevation ≥2mm in V1-V3 with T-wave inversion',
            selectOptions: [
                { label: 'No Type 1 pattern', points: 0 },
                { label: 'Drug-induced Type 1 only', points: 2 },
                { label: 'Fever-induced Type 1', points: 3 },
                { label: 'Spontaneous Type 1 (documented)', points: 3.5 },
            ],
        },
        {
            name: 'clinical',
            label: 'Clinical History',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None of the below', points: 0 },
                { label: 'Atrial fibrillation/flutter age <30', points: 0.5 },
                { label: 'Syncope of unclear etiology', points: 1 },
                { label: 'Suspected arrhythmic syncope', points: 2 },
                { label: 'Nocturnal agonal respiration', points: 2 },
                { label: 'Cardiac arrest or documented VF', points: 3 },
            ],
        },
        {
            name: 'family',
            label: 'Family History',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Unexplained SCD <45y in relative (neg autopsy)', points: 0.5 },
                { label: 'Suspicious SCD in 1st/2nd degree relative', points: 1 },
                { label: '1st/2nd degree relative with definite BrS', points: 2 },
            ],
        },
        { name: 'genetic', label: 'Probable pathogenic SCN5A variant', type: 'toggle', points: 0.5 },
    ],
    results: [
        { min: -Infinity, max: 2, label: 'Score <2', risk: 'Non-diagnostic', mortality: 'Brugada syndrome unlikely', colorVar: '--color-primary' },
        { min: 2, max: 3.5, label: 'Score 2-3', risk: 'Possible BrS', mortality: 'Further workup recommended', colorVar: '--color-warning' },
        { min: 3.5, max: Infinity, label: 'Score ≥3.5', risk: 'Probable/Definite BrS', mortality: 'Brugada syndrome diagnosis', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Important: Drug-induced or fever-induced Type 1 patterns (2-3 points) require additional clinical criteria for diagnosis. Spontaneous Type 1 alone (3.5 points) is diagnostic.',
    citations: [
        'Probst V, et al. Shanghai Score System for Diagnosis of Brugada Syndrome. JACC Clin Electrophysiol. 2018;4(6):742-750.',
        '2022 ESC Guidelines for ventricular arrhythmias and prevention of SCD. Eur Heart J. 2022;43(40):3997-4126.',
    ],
};
// -------------------------------------------------------------------
// Brugada Syndrome — VF Storm Management
// -------------------------------------------------------------------
export const BRUGADA_VF_STORM_CALCULATOR = {
    id: 'brugada-vf-storm',
    title: 'VF Storm Protocol',
    subtitle: 'Brugada Electrical Storm Management',
    description: 'Management protocol for Brugada syndrome electrical storm (≥3 VF/VT episodes per day). Isoproterenol is first-line, NOT beta-blockers.',
    fields: [
        {
            name: 'presentation',
            label: 'Current Presentation',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Single VF episode, now stable', points: 1 },
                { label: 'Recurrent ICD shocks (2+ in 24h)', points: 2 },
                { label: 'Active electrical storm (≥3 VF/VT per day)', points: 3 },
            ],
        },
        { name: 'icd', label: 'Has ICD in place', type: 'toggle', points: 0 },
        { name: 'fever', label: 'Febrile (temp >38°C)', type: 'toggle', points: 0 },
        { name: 'known', label: 'Known Brugada syndrome', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Isoproterenol is first-line for VF storm. Beta-blockers, amiodarone, and lidocaine are INEFFECTIVE or harmful.',
    citations: [
        'Maury P, et al. Management of electrical storm in Brugada syndrome. Circ Arrhythm Electrophysiol. 2018.',
        'Brugada P, et al. Isoproterenol in Brugada syndrome. Circulation. 2000;102(11):1307-1310.',
    ],
    computeResult: (values) => {
        const presentation = values['presentation'] || 0;
        const fever = values['fever'] || 0;
        const hasICD = values['icd'] || 0;
        if (presentation === 0) {
            return {
                value: '—',
                label: 'Select Presentation',
                description: 'Choose current clinical presentation to see management protocol.',
                colorVar: '--color-text-secondary',
            };
        }
        let management = '';
        let colorVar = '--color-warning';
        if (fever) {
            management += `**⚠️ FEVER PRESENT — TREAT AGGRESSIVELY**\n\n• Acetaminophen 1000 mg IV/PO\n• External cooling if refractory\n• Fever can trigger VF storm in Brugada\n\n`;
        }
        if (presentation >= 2) {
            colorVar = '--color-danger';
            management += `**ISOPROTERENOL PROTOCOL (First-Line)**\n\n`;
            management += `**Loading:** 1-2 mcg IV bolus\n`;
            management += `**Infusion:** 0.15-2.0 mcg/min\n`;
            management += `**Target:** ↑ HR by 20% (suppresses J-point)\n\n`;
            management += `**Mechanism:** Increases heart rate → decreases J-point amplitude → normalizes ST → suppresses VF\n\n`;
            management += `**Duration:** Continue until stable (mean 24±13 days in literature)\n\n`;
            management += `**Add QUINIDINE when stable:**\n`;
            management += `• 200 mg PO TID, increase to 400 mg TID\n`;
            management += `• Allows weaning of isoproterenol within 24-48h\n\n`;
        }
        else {
            management += `**Single Episode Management**\n\n`;
            management += `• Continuous cardiac monitoring\n`;
            management += `• 12-lead ECG (look for Type 1 pattern)\n`;
            management += `• Review medications for sodium channel blockers\n`;
            management += `• Aggressive fever control if present\n`;
            management += `• EP consultation\n\n`;
        }
        management += `**❌ DO NOT USE:**\n`;
        management += `• Beta-blockers (ineffective)\n`;
        management += `• Amiodarone (may worsen)\n`;
        management += `• Lidocaine (ineffective)\n`;
        management += `• Flecainide/propafenone (will worsen)\n\n`;
        if (!hasICD && presentation >= 2) {
            management += `**⚠️ NO ICD — Consider emergent ICD placement after stabilization**`;
        }
        return {
            value: presentation >= 2 ? 'ISOPROTERENOL' : 'MONITOR',
            label: presentation >= 2 ? 'Start Isoproterenol Protocol' : 'Cardiac Monitoring + EP Consult',
            description: management,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Brugada Syndrome — Drugs to Avoid
// -------------------------------------------------------------------
export const BRUGADA_DRUGS_AVOID_CALCULATOR = {
    id: 'brugada-drugs-avoid',
    title: 'Drugs to Avoid',
    subtitle: 'Brugada Contraindicated Medications',
    description: 'Reference list of medications that can unmask or exacerbate Brugada syndrome. Based on BrugadaDrugs.org consensus.',
    fields: [
        {
            name: 'category',
            label: 'Drug Category',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'All Categories', points: 0 },
                { label: 'Antiarrhythmics', points: 1 },
                { label: 'Psychotropics', points: 2 },
                { label: 'Anesthetics', points: 3 },
                { label: 'Other', points: 4 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Full list at BrugadaDrugs.org. Provide patients with drug list for all healthcare providers.',
    citations: [
        'Postema PG, et al. Drugs and Brugada syndrome: consensus list. Heart Rhythm. 2009.',
        'BrugadaDrugs.org — Consensus list updated 2025.',
    ],
    computeResult: (values) => {
        const category = values['category'] || 0;
        const drugs = {
            0: {
                title: 'All Categories — High Risk Drugs',
                avoid: [
                    'Class 1A: Ajmaline, procainamide, disopyramide',
                    'Class 1C: Flecainide, propafenone, pilsicainide',
                    'TCAs: Amitriptyline, clomipramine, desipramine, nortriptyline',
                    'Lithium',
                    'Cocaine',
                    'Oxcarbazepine',
                ],
                caution: [
                    'Propranolol (Class 1C effect at high doses)',
                    'Verapamil',
                    'Amiodarone',
                    'Cannabis/hemp',
                    'Excessive alcohol',
                ],
            },
            1: {
                title: 'Antiarrhythmics',
                avoid: [
                    'Ajmaline',
                    'Flecainide',
                    'Propafenone',
                    'Pilsicainide',
                    'Procainamide',
                    'Disopyramide',
                ],
                caution: [
                    'Lidocaine (debated)',
                    'Propranolol (high doses)',
                    'Verapamil',
                    'Amiodarone',
                ],
            },
            2: {
                title: 'Psychotropics',
                avoid: [
                    'Amitriptyline',
                    'Clomipramine',
                    'Desipramine',
                    'Nortriptyline',
                    'Lithium',
                    'Loxapine',
                    'Trifluoperazine',
                ],
                caution: [
                    'Other tricyclics',
                    'Phenothiazines',
                ],
            },
            3: {
                title: 'Anesthetics',
                avoid: [
                    'Bupivacaine (high doses)',
                ],
                caution: [
                    'Propofol (controversial)',
                    'Ketamine',
                    'Local anesthetics with epinephrine',
                ],
            },
            4: {
                title: 'Other Substances',
                avoid: [
                    'Cocaine — ABSOLUTE CONTRAINDICATION',
                    'Oxcarbazepine',
                ],
                caution: [
                    'Cannabis/hemp',
                    'Excessive alcohol',
                    'Ergot alkaloids',
                ],
            },
        };
        const data = drugs[category];
        return {
            value: 'DRUG LIST',
            label: data.title,
            description: `**🚫 DRUGS TO AVOID:**\n${data.avoid.map(d => `• ${d}`).join('\n')}\n\n**⚠️ USE WITH CAUTION:**\n${data.caution.map(d => `• ${d}`).join('\n')}\n\n**Patient Education:**\n• Provide printed drug list\n• Update all providers (anesthesia, dental, etc.)\n• Check BrugadaDrugs.org before new medications\n• Aggressive fever treatment (fever unmasks pattern)`,
            colorVar: '--color-warning',
        };
    },
};
const QT_DRUG_DATABASE = [
    // Antiarrhythmics
    { name: 'Amiodarone', tradeName: 'Cordarone, Pacerone', risk: 'known', drugClass: 'Antiarrhythmic' },
    { name: 'Disopyramide', tradeName: 'Norpace', risk: 'known', drugClass: 'Antiarrhythmic' },
    { name: 'Dofetilide', tradeName: 'Tikosyn', risk: 'known', drugClass: 'Antiarrhythmic' },
    { name: 'Dronedarone', tradeName: 'Multaq', risk: 'known', drugClass: 'Antiarrhythmic' },
    { name: 'Flecainide', tradeName: 'Tambocor', risk: 'known', drugClass: 'Antiarrhythmic' },
    { name: 'Ibutilide', tradeName: 'Corvert', risk: 'known', drugClass: 'Antiarrhythmic' },
    { name: 'Procainamide', tradeName: 'Pronestyl', risk: 'known', drugClass: 'Antiarrhythmic' },
    { name: 'Quinidine', risk: 'known', drugClass: 'Antiarrhythmic' },
    { name: 'Sotalol', tradeName: 'Betapace', risk: 'known', drugClass: 'Antiarrhythmic' },
    { name: 'Vernakalant', tradeName: 'Brinavess', risk: 'possible', drugClass: 'Antiarrhythmic' },
    // Antibiotics
    { name: 'Azithromycin', tradeName: 'Zithromax, Z-Pack', risk: 'known', drugClass: 'Antibiotic', note: 'Risk lower than other macrolides' },
    { name: 'Clarithromycin', tradeName: 'Biaxin', risk: 'known', drugClass: 'Antibiotic' },
    { name: 'Erythromycin', tradeName: 'E-Mycin, Ery-Tab', risk: 'known', drugClass: 'Antibiotic', note: 'IV > oral risk; CYP3A4 inhibitor' },
    { name: 'Levofloxacin', tradeName: 'Levaquin', risk: 'known', drugClass: 'Antibiotic' },
    { name: 'Moxifloxacin', tradeName: 'Avelox', risk: 'known', drugClass: 'Antibiotic', note: 'Highest QT risk among fluoroquinolones' },
    { name: 'Ciprofloxacin', tradeName: 'Cipro', risk: 'conditional', drugClass: 'Antibiotic', note: 'Risk with high dose or electrolyte abnormalities' },
    { name: 'Trimethoprim-Sulfamethoxazole', tradeName: 'Bactrim, Septra', risk: 'possible', drugClass: 'Antibiotic' },
    { name: 'Bedaquiline', tradeName: 'Sirturo', risk: 'possible', drugClass: 'Antibiotic' },
    { name: 'Delamanid', tradeName: 'Deltyba', risk: 'possible', drugClass: 'Antibiotic' },
    // Antifungals
    { name: 'Fluconazole', tradeName: 'Diflucan', risk: 'known', drugClass: 'Antifungal' },
    { name: 'Ketoconazole', tradeName: 'Nizoral', risk: 'known', drugClass: 'Antifungal' },
    { name: 'Voriconazole', tradeName: 'Vfend', risk: 'known', drugClass: 'Antifungal' },
    { name: 'Pentamidine', tradeName: 'Pentam', risk: 'known', drugClass: 'Antifungal/Antiprotozoal' },
    { name: 'Itraconazole', tradeName: 'Sporanox', risk: 'possible', drugClass: 'Antifungal' },
    { name: 'Posaconazole', tradeName: 'Noxafil', risk: 'possible', drugClass: 'Antifungal' },
    // Antimalarials
    { name: 'Chloroquine', tradeName: 'Aralen', risk: 'known', drugClass: 'Antimalarial' },
    { name: 'Halofantrine', tradeName: 'Halfan', risk: 'known', drugClass: 'Antimalarial' },
    { name: 'Hydroxychloroquine', tradeName: 'Plaquenil', risk: 'conditional', drugClass: 'Antimalarial', note: 'Risk with overdose or electrolyte abnormalities' },
    { name: 'Quinine', tradeName: 'Qualaquin', risk: 'conditional', drugClass: 'Antimalarial' },
    { name: 'Mefloquine', tradeName: 'Lariam', risk: 'possible', drugClass: 'Antimalarial' },
    // Antipsychotics
    { name: 'Chlorpromazine', tradeName: 'Thorazine', risk: 'known', drugClass: 'Antipsychotic' },
    { name: 'Haloperidol', tradeName: 'Haldol', risk: 'known', drugClass: 'Antipsychotic', note: 'IV >> oral risk' },
    { name: 'Droperidol', tradeName: 'Inapsine', risk: 'known', drugClass: 'Antipsychotic', note: 'FDA black box warning' },
    { name: 'Pimozide', tradeName: 'Orap', risk: 'known', drugClass: 'Antipsychotic' },
    { name: 'Thioridazine', tradeName: 'Mellaril', risk: 'known', drugClass: 'Antipsychotic' },
    { name: 'Ziprasidone', tradeName: 'Geodon', risk: 'known', drugClass: 'Antipsychotic' },
    { name: 'Amisulpride', tradeName: 'Barhemsys', risk: 'possible', drugClass: 'Antipsychotic' },
    { name: 'Aripiprazole', tradeName: 'Abilify', risk: 'possible', drugClass: 'Antipsychotic' },
    { name: 'Clozapine', tradeName: 'Clozaril', risk: 'possible', drugClass: 'Antipsychotic' },
    { name: 'Olanzapine', tradeName: 'Zyprexa', risk: 'possible', drugClass: 'Antipsychotic' },
    { name: 'Quetiapine', tradeName: 'Seroquel', risk: 'possible', drugClass: 'Antipsychotic' },
    { name: 'Risperidone', tradeName: 'Risperdal', risk: 'possible', drugClass: 'Antipsychotic' },
    { name: 'Paliperidone', tradeName: 'Invega', risk: 'possible', drugClass: 'Antipsychotic' },
    // Antiemetics
    { name: 'Dolasetron', tradeName: 'Anzemet', risk: 'known', drugClass: 'Antiemetic' },
    { name: 'Granisetron', tradeName: 'Kytril', risk: 'known', drugClass: 'Antiemetic' },
    { name: 'Ondansetron', tradeName: 'Zofran', risk: 'known', drugClass: 'Antiemetic', note: 'IV high-dose (32 mg) withdrawn; standard doses conditional risk' },
    { name: 'Domperidone', tradeName: 'Motilium', risk: 'known', drugClass: 'Antiemetic/Prokinetic' },
    { name: 'Prochlorperazine', tradeName: 'Compazine', risk: 'possible', drugClass: 'Antiemetic' },
    { name: 'Promethazine', tradeName: 'Phenergan', risk: 'possible', drugClass: 'Antiemetic' },
    // Antidepressants
    { name: 'Citalopram', tradeName: 'Celexa', risk: 'known', drugClass: 'Antidepressant', note: 'Dose-dependent; max 40 mg (20 mg if >60 yo)' },
    { name: 'Escitalopram', tradeName: 'Lexapro', risk: 'known', drugClass: 'Antidepressant', note: 'Dose-dependent; max 20 mg' },
    { name: 'Amitriptyline', tradeName: 'Elavil', risk: 'conditional', drugClass: 'Antidepressant', note: 'Risk with overdose' },
    { name: 'Clomipramine', tradeName: 'Anafranil', risk: 'conditional', drugClass: 'Antidepressant', note: 'Risk with overdose' },
    { name: 'Desipramine', tradeName: 'Norpramin', risk: 'conditional', drugClass: 'Antidepressant', note: 'Risk with overdose' },
    { name: 'Doxepin', tradeName: 'Sinequan', risk: 'conditional', drugClass: 'Antidepressant', note: 'Risk with overdose' },
    { name: 'Imipramine', tradeName: 'Tofranil', risk: 'conditional', drugClass: 'Antidepressant', note: 'Risk with overdose' },
    { name: 'Nortriptyline', tradeName: 'Pamelor', risk: 'conditional', drugClass: 'Antidepressant', note: 'Risk with overdose' },
    { name: 'Trimipramine', tradeName: 'Surmontil', risk: 'conditional', drugClass: 'Antidepressant' },
    { name: 'Fluoxetine', tradeName: 'Prozac', risk: 'possible', drugClass: 'Antidepressant' },
    { name: 'Mirtazapine', tradeName: 'Remeron', risk: 'possible', drugClass: 'Antidepressant' },
    { name: 'Sertraline', tradeName: 'Zoloft', risk: 'possible', drugClass: 'Antidepressant' },
    { name: 'Trazodone', tradeName: 'Desyrel', risk: 'possible', drugClass: 'Antidepressant' },
    { name: 'Venlafaxine', tradeName: 'Effexor', risk: 'possible', drugClass: 'Antidepressant' },
    { name: 'Bupropion', tradeName: 'Wellbutrin', risk: 'conditional', drugClass: 'Antidepressant', note: 'Risk with overdose' },
    // Opioids
    { name: 'Methadone', tradeName: 'Dolophine', risk: 'known', drugClass: 'Opioid', note: 'Dose-dependent; >100 mg/day highest risk' },
    { name: 'Levomethadyl (LAAM)', risk: 'known', drugClass: 'Opioid', note: 'Withdrawn from market' },
    { name: 'Buprenorphine', tradeName: 'Subutex, Suboxone', risk: 'conditional', drugClass: 'Opioid', note: 'Risk with IV use or overdose' },
    { name: 'Oxycodone', tradeName: 'OxyContin, Percocet', risk: 'possible', drugClass: 'Opioid' },
    { name: 'Loperamide', tradeName: 'Imodium', risk: 'conditional', drugClass: 'Opioid', note: 'Risk with massive overdose (abuse)' },
    // Oncology
    { name: 'Arsenic trioxide', tradeName: 'Trisenox', risk: 'known', drugClass: 'Oncology' },
    { name: 'Vandetanib', tradeName: 'Caprelsa', risk: 'known', drugClass: 'Oncology' },
    { name: 'Crizotinib', tradeName: 'Xalkori', risk: 'known', drugClass: 'Oncology' },
    { name: 'Lenvatinib', tradeName: 'Lenvima', risk: 'known', drugClass: 'Oncology' },
    { name: 'Nilotinib', tradeName: 'Tasigna', risk: 'known', drugClass: 'Oncology' },
    { name: 'Ribociclib', tradeName: 'Kisqali', risk: 'known', drugClass: 'Oncology' },
    { name: 'Sunitinib', tradeName: 'Sutent', risk: 'known', drugClass: 'Oncology' },
    { name: 'Toremifene', tradeName: 'Fareston', risk: 'known', drugClass: 'Oncology' },
    { name: 'Oxaliplatin', tradeName: 'Eloxatin', risk: 'possible', drugClass: 'Oncology' },
    { name: 'Pazopanib', tradeName: 'Votrient', risk: 'possible', drugClass: 'Oncology' },
    { name: 'Tamoxifen', tradeName: 'Nolvadex', risk: 'possible', drugClass: 'Oncology' },
    { name: 'Vemurafenib', tradeName: 'Zelboraf', risk: 'possible', drugClass: 'Oncology' },
    { name: 'Encorafenib', tradeName: 'Braftovi', risk: 'possible', drugClass: 'Oncology' },
    { name: 'Gilteritinib', tradeName: 'Xospata', risk: 'possible', drugClass: 'Oncology' },
    { name: 'Osimertinib', tradeName: 'Tagrisso', risk: 'possible', drugClass: 'Oncology' },
    { name: 'Capecitabine', tradeName: 'Xeloda', risk: 'conditional', drugClass: 'Oncology' },
    { name: 'Ivosidenib', tradeName: 'Tibsovo', risk: 'known', drugClass: 'Oncology' },
    // HIV / Antivirals
    { name: 'Rilpivirine', tradeName: 'Edurant', risk: 'possible', drugClass: 'HIV/Antiviral' },
    { name: 'Saquinavir', tradeName: 'Invirase', risk: 'possible', drugClass: 'HIV/Antiviral' },
    { name: 'Efavirenz', tradeName: 'Sustiva', risk: 'possible', drugClass: 'HIV/Antiviral' },
    { name: 'Foscarnet', tradeName: 'Foscavir', risk: 'conditional', drugClass: 'Antiviral', note: 'Via electrolyte derangements (Ca, Mg)' },
    // Cardiology (non-antiarrhythmic)
    { name: 'Ranolazine', tradeName: 'Ranexa', risk: 'possible', drugClass: 'Cardiology' },
    { name: 'Ivabradine', tradeName: 'Corlanor', risk: 'possible', drugClass: 'Cardiology' },
    { name: 'Cilostazol', tradeName: 'Pletal', risk: 'possible', drugClass: 'Cardiology' },
    { name: 'Nicardipine', tradeName: 'Cardene', risk: 'conditional', drugClass: 'Cardiology' },
    { name: 'Isradipine', tradeName: 'DynaCirc', risk: 'conditional', drugClass: 'Cardiology' },
    // GI
    { name: 'Cisapride', tradeName: 'Propulsid', risk: 'known', drugClass: 'GI', note: 'Withdrawn in US due to TdP' },
    { name: 'Esomeprazole', tradeName: 'Nexium', risk: 'possible', drugClass: 'GI' },
    { name: 'Famotidine', tradeName: 'Pepcid', risk: 'possible', drugClass: 'GI' },
    { name: 'Pantoprazole', tradeName: 'Protonix', risk: 'possible', drugClass: 'GI' },
    // Other
    { name: 'Cocaine', risk: 'known', drugClass: 'Substance of Abuse' },
    { name: 'Donepezil', tradeName: 'Aricept', risk: 'known', drugClass: 'Cholinesterase Inhibitor' },
    { name: 'Eliglustat', tradeName: 'Cerdelga', risk: 'known', drugClass: 'Other' },
    { name: 'Papaverine', risk: 'known', drugClass: 'Vasodilator' },
    { name: 'Probucol', risk: 'known', drugClass: 'Other' },
    { name: 'Sevoflurane', tradeName: 'Ultane', risk: 'known', drugClass: 'Anesthetic' },
    { name: 'Propofol', tradeName: 'Diprivan', risk: 'conditional', drugClass: 'Anesthetic', note: 'Risk with propofol infusion syndrome' },
    { name: 'Anagrelide', tradeName: 'Agrylin', risk: 'possible', drugClass: 'Hematology' },
    { name: 'Fingolimod', tradeName: 'Gilenya', risk: 'possible', drugClass: 'Immunology' },
    { name: 'Solifenacin', tradeName: 'Vesicare', risk: 'possible', drugClass: 'Urology' },
    { name: 'Alfuzosin', tradeName: 'Uroxatral', risk: 'possible', drugClass: 'Urology' },
    { name: 'Gadobenate', tradeName: 'MultiHance', risk: 'conditional', drugClass: 'Contrast Agent' },
    { name: 'Galantamine', tradeName: 'Razadyne', risk: 'possible', drugClass: 'Cholinesterase Inhibitor' },
    { name: 'Pasireotide', tradeName: 'Signifor', risk: 'possible', drugClass: 'Other' },
    { name: 'Sumatriptan', tradeName: 'Imitrex', risk: 'conditional', drugClass: 'Migraine' },
    { name: 'Tizanidine', tradeName: 'Zanaflex', risk: 'possible', drugClass: 'Muscle Relaxant' },
    { name: 'Diphenhydramine', tradeName: 'Benadryl', risk: 'conditional', drugClass: 'Antihistamine', note: 'Risk with overdose' },
    { name: 'Hydroxyzine', tradeName: 'Vistaril, Atarax', risk: 'possible', drugClass: 'Antihistamine' },
    { name: 'Lithium', tradeName: 'Lithobid', risk: 'conditional', drugClass: 'Mood Stabilizer', note: 'Risk with toxicity' },
    { name: 'Atomoxetine', tradeName: 'Strattera', risk: 'possible', drugClass: 'ADHD' },
    { name: 'Amphetamines', tradeName: 'Adderall', risk: 'conditional', drugClass: 'Stimulant', note: 'Risk with overdose' },
    { name: 'Terbutaline', tradeName: 'Brethine', risk: 'conditional', drugClass: 'Beta-agonist', note: 'IV use' },
    { name: 'Tacrolimus', tradeName: 'Prograf', risk: 'possible', drugClass: 'Immunosuppressant' },
    { name: 'Midostaurin', tradeName: 'Rydapt', risk: 'possible', drugClass: 'Oncology' },
    { name: 'Degarelix', tradeName: 'Firmagon', risk: 'possible', drugClass: 'Oncology' },
    { name: 'Leuprolide', tradeName: 'Lupron', risk: 'possible', drugClass: 'Oncology' },
    { name: 'Oxytocin', tradeName: 'Pitocin', risk: 'conditional', drugClass: 'Obstetric', note: 'IV bolus' },
    { name: 'Phenylephrine', tradeName: 'Neo-Synephrine', risk: 'conditional', drugClass: 'Vasopressor', note: 'Via reflex bradycardia' },
    { name: 'Indapamide', tradeName: 'Lozol', risk: 'possible', drugClass: 'Diuretic' },
    { name: 'Furosemide', tradeName: 'Lasix', risk: 'conditional', drugClass: 'Diuretic', note: 'Via hypokalemia/hypomagnesemia' },
    { name: 'Hydrochlorothiazide', tradeName: 'Microzide, HCTZ', risk: 'conditional', drugClass: 'Diuretic', note: 'Via hypokalemia/hypomagnesemia' },
];
const QT_DRUG_RISK_CONFIG = {
    known: { label: 'Known Risk', color: '#fff', bg: '#d32f2f' },
    possible: { label: 'Possible Risk', color: '#fff', bg: '#e65100' },
    conditional: { label: 'Conditional Risk', color: '#000', bg: '#fdd835' },
};
export const QT_DRUG_CHECKER_CALCULATOR = {
    id: 'qt-drug-checker',
    title: 'QT Drug Checker',
    subtitle: 'CredibleMeds QT-Prolonging Drug Database',
    description: 'Search 150+ medications for QT prolongation risk. Data from CredibleMeds.org.',
    fields: [],
    results: [],
    thresholdNote: 'Data from CredibleMeds.org. Risk categories: Known Risk (TdP at recommended doses), Possible Risk (QT prolongation, no TdP evidence), Conditional Risk (TdP only with overdose/interactions/electrolytes).',
    citations: [
        'Woosley RL, Heise CW, Romero KA. www.CredibleMeds.org, QTdrugs List. AZCERT, Inc.',
        'Woosley RL, et al. CredibleMeds: updating the gold standard for QT-related drug safety. Clin Pharmacol Ther. 2022.',
    ],
    customRender: (container, _onUpdate) => {
        container.style.cssText = 'padding:0;';
        // Search input — pearl white theme
        const searchWrap = document.createElement('div');
        searchWrap.style.cssText = 'position:sticky;top:0;z-index:2;padding:12px 16px;background:var(--color-bg, #FFFFFF);border-bottom:1px solid rgba(0,0,0,0.1);';
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Search generic or trade name...';
        searchInput.style.cssText = 'width:100%;padding:12px 16px;border-radius:10px;border:2px solid rgba(0,0,0,0.15);background:#fff;color:var(--color-text-primary, #000000);font-size:16px;outline:none;min-height:44px;box-sizing:border-box;';
        searchInput.addEventListener('focus', () => { searchInput.style.borderColor = 'var(--color-decision-active, #3CB371)'; });
        searchInput.addEventListener('blur', () => { searchInput.style.borderColor = 'rgba(0,0,0,0.15)'; });
        searchWrap.appendChild(searchInput);
        container.appendChild(searchWrap);
        // Results container
        const resultsContainer = document.createElement('div');
        resultsContainer.style.cssText = 'padding:8px 16px 16px;';
        container.appendChild(resultsContainer);
        // Build drug result item
        function buildDrugItem(drug) {
            const item = document.createElement('div');
            item.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:10px 12px;margin-bottom:6px;border-radius:8px;background:rgba(0,0,0,0.03);border:1px solid rgba(0,0,0,0.06);';
            const left = document.createElement('div');
            left.style.cssText = 'flex:1;min-width:0;margin-right:8px;';
            const nameEl = document.createElement('div');
            nameEl.style.cssText = 'font-weight:600;font-size:15px;color:var(--color-text-primary, #000000);';
            nameEl.textContent = drug.name;
            left.appendChild(nameEl);
            if (drug.tradeName) {
                const tradeEl = document.createElement('div');
                tradeEl.style.cssText = 'font-size:13px;color:var(--color-decision-active, #3CB371);margin-top:1px;font-style:italic;';
                tradeEl.textContent = drug.tradeName;
                left.appendChild(tradeEl);
            }
            const classEl = document.createElement('div');
            classEl.style.cssText = 'font-size:12px;color:var(--color-text-secondary, #5E6A74);margin-top:2px;';
            classEl.textContent = drug.drugClass;
            if (drug.note)
                classEl.textContent += ` \u2014 ${drug.note}`;
            left.appendChild(classEl);
            const badge = document.createElement('span');
            const config = QT_DRUG_RISK_CONFIG[drug.risk];
            badge.style.cssText = `padding:4px 10px;border-radius:12px;font-size:11px;font-weight:700;white-space:nowrap;flex-shrink:0;color:${config.color};background:${config.bg};`;
            badge.textContent = config.label;
            item.appendChild(left);
            item.appendChild(badge);
            return item;
        }
        // Render by-category view — all categories open by default
        function renderCategories() {
            resultsContainer.innerHTML = '';
            const categories = new Map();
            for (const drug of QT_DRUG_DATABASE) {
                const cls = drug.drugClass;
                if (!categories.has(cls))
                    categories.set(cls, []);
                categories.get(cls).push(drug);
            }
            // Sort categories alphabetically
            const sortedCats = [...categories.entries()].sort((a, b) => a[0].localeCompare(b[0]));
            for (const [catName, drugs] of sortedCats) {
                const details = document.createElement('details');
                details.style.cssText = 'margin-bottom:8px;';
                const summary = document.createElement('summary');
                summary.style.cssText = 'padding:10px 12px;border-radius:8px;background:rgba(0,0,0,0.05);cursor:pointer;font-weight:600;font-size:14px;color:var(--color-text-primary, #000000);list-style:none;display:flex;align-items:center;justify-content:space-between;min-height:44px;';
                summary.innerHTML = `${catName} <span style="font-weight:400;font-size:12px;color:var(--color-text-secondary, #5E6A74);">${drugs.length} drugs</span>`;
                details.appendChild(summary);
                const content = document.createElement('div');
                content.style.cssText = 'padding:8px 0 0;';
                drugs.sort((a, b) => a.name.localeCompare(b.name));
                for (const drug of drugs)
                    content.appendChild(buildDrugItem(drug));
                details.appendChild(content);
                resultsContainer.appendChild(details);
            }
            // Footer
            const footer = document.createElement('div');
            footer.style.cssText = 'text-align:center;padding:16px 0 8px;font-size:11px;color:var(--color-text-secondary, #5E6A74);';
            footer.textContent = `${QT_DRUG_DATABASE.length} drugs \u2022 Data from CredibleMeds.org`;
            resultsContainer.appendChild(footer);
        }
        // Render search results — matches generic name, trade name, and drug class
        function renderSearchResults(query) {
            resultsContainer.innerHTML = '';
            const q = query.toLowerCase().trim();
            const matches = QT_DRUG_DATABASE.filter(d => d.name.toLowerCase().includes(q) ||
                (d.tradeName && d.tradeName.toLowerCase().includes(q)) ||
                d.drugClass.toLowerCase().includes(q)).sort((a, b) => {
                // Exact prefix matches on generic or trade name first
                const aGenericPrefix = a.name.toLowerCase().startsWith(q) ? 0 : 1;
                const bGenericPrefix = b.name.toLowerCase().startsWith(q) ? 0 : 1;
                const aTradePrefix = (a.tradeName && a.tradeName.toLowerCase().split(/,\s*/).some(t => t.startsWith(q))) ? 0 : 1;
                const bTradePrefix = (b.tradeName && b.tradeName.toLowerCase().split(/,\s*/).some(t => t.startsWith(q))) ? 0 : 1;
                const aPrefix = Math.min(aGenericPrefix, aTradePrefix);
                const bPrefix = Math.min(bGenericPrefix, bTradePrefix);
                if (aPrefix !== bPrefix)
                    return aPrefix - bPrefix;
                return a.name.localeCompare(b.name);
            });
            if (matches.length === 0) {
                const noResult = document.createElement('div');
                noResult.style.cssText = 'padding:24px 12px;text-align:center;';
                const checkmark = document.createElement('div');
                checkmark.style.cssText = 'font-size:48px;margin-bottom:12px;';
                checkmark.textContent = '\u2705';
                noResult.appendChild(checkmark);
                const msg = document.createElement('div');
                msg.style.cssText = 'font-weight:600;font-size:16px;color:var(--color-decision-active, #3CB371);margin-bottom:8px;';
                msg.textContent = 'No Known QT Risk';
                noResult.appendChild(msg);
                const sub = document.createElement('div');
                sub.style.cssText = 'font-size:13px;color:var(--color-text-secondary, #5E6A74);';
                sub.textContent = `"${query}" not found in CredibleMeds QT drug database. This does not guarantee zero risk \u2014 always check electrolytes and clinical context.`;
                noResult.appendChild(sub);
                resultsContainer.appendChild(noResult);
                return;
            }
            const countEl = document.createElement('div');
            countEl.style.cssText = 'padding:4px 12px 8px;font-size:12px;color:var(--color-text-secondary, #5E6A74);';
            countEl.textContent = `${matches.length} result${matches.length !== 1 ? 's' : ''}`;
            resultsContainer.appendChild(countEl);
            for (const drug of matches)
                resultsContainer.appendChild(buildDrugItem(drug));
        }
        // Initial render
        renderCategories();
        // Search handler with debounce
        let timer;
        searchInput.addEventListener('input', () => {
            clearTimeout(timer);
            timer = setTimeout(() => {
                const q = searchInput.value.trim();
                if (q.length === 0) {
                    renderCategories();
                }
                else {
                    renderSearchResults(q);
                }
            }, 150);
        });
    },
};
// =====================================================================
// PACEMAKER / ICD CALCULATORS
// =====================================================================
export const PM_DEVICE_ID_CALCULATOR = {
    id: 'pm-device-id',
    title: 'Device Identification',
    subtitle: 'Identify device type from CXR and exam',
    description: 'Identify pacemaker vs ICD vs CRT from chest X-ray and physical exam features.',
    results: [],
    thresholdNote: '',
    citations: ['UpToDate. Pacemaker/ICD Emergencies. 2024.', 'LITFL. Cardiac Devices. 2024.'],
    fields: [
        {
            name: 'leads',
            label: 'Number of leads on CXR',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '1 lead', points: 1 },
                { label: '2 leads', points: 2 },
                { label: '3 leads', points: 3 },
            ],
        },
        {
            name: 'shock-coil',
            label: 'Thick shock coil visible on lead(s)',
            type: 'toggle',
            points: 0,
            description: 'ICD leads have visible thick coils (1-2 per lead)',
        },
        {
            name: 'location',
            label: 'Generator location',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Left pectoral (standard)', points: 0 },
                { label: 'Right pectoral', points: 1 },
                { label: 'Abdominal', points: 2 },
            ],
        },
        {
            name: 'card',
            label: 'Patient has device ID card',
            type: 'toggle',
            points: 0,
        },
    ],
    computeResult(values) {
        const leads = values['leads'] || 0;
        const hasCoil = values['shock-coil'];
        const location = values['location'] || 0;
        const hasCard = values['card'];
        const features = [];
        features.push(`${leads} lead(s)`);
        if (hasCoil)
            features.push('Shock coil present');
        if (location === 1)
            features.push('Right-sided');
        if (location === 2)
            features.push('Abdominal');
        let device = 'Unknown';
        let explanation = '';
        if (hasCard) {
            return {
                value: 'ID CARD',
                label: 'Use Device ID Card',
                description: `**Device ID card available** - most reliable source.\n\n**Card contains:**\n• Manufacturer\n• Model number\n• Lead info\n• Programmed settings\n• Emergency contacts\n\n**If card not available:**\nCall manufacturer 24/7 hotlines or use CXR pattern.\n\n**Manufacturer hotlines:**\n• Medtronic: 800-328-2518\n• Abbott/SJM: 800-722-3774\n• Boston Scientific: 800-227-3422\n• Biotronik: 800-547-0394`,
                colorVar: '--color-primary',
            };
        }
        if (hasCoil) {
            if (leads === 3) {
                device = 'CRT-D (Defibrillator + CRT)';
                explanation = 'Biventricular pacing with defibrillation capability. Has RA, RV (with coil), and coronary sinus leads.';
            }
            else if (leads === 2) {
                device = 'Dual-Chamber ICD';
                explanation = 'Atrial and ventricular leads. RV lead has shock coil for defibrillation.';
            }
            else {
                device = 'Single-Chamber ICD';
                explanation = 'Single RV lead with shock coil. Sensing and pacing in ventricle, shock capability.';
            }
        }
        else {
            if (leads === 3) {
                device = 'CRT-P (Pacemaker Only)';
                explanation = 'Biventricular pacemaker without shock capability. RA, RV, and CS leads for cardiac resynchronization.';
            }
            else if (leads === 2) {
                device = 'Dual-Chamber Pacemaker';
                explanation = 'Atrial and ventricular leads. Most common configuration. Usually DDD mode.';
            }
            else if (leads === 1) {
                device = 'Single-Chamber Pacemaker';
                explanation = 'Single lead in either atrium (AAI) or ventricle (VVI). Often VVI for chronic AFib.';
            }
        }
        return {
            value: device,
            label: device,
            description: `**Likely Device:** ${device}\n\n${explanation}\n\n**Features:** ${features.join(', ')}\n\n**Key Points:**\n• ICD shock coils appear as thick segments on the lead\n• CRT devices have a 3rd lead in the coronary sinus (lateral position)\n• Right-sided generators may be for vascular access issues\n• Abdominal placement common in children or with complex anatomy\n\n**If uncertain:** Call manufacturer hotline with model number (visible on device via fluoroscopy or card).`,
            colorVar: hasCoil ? '--color-danger' : '--color-primary',
        };
    },
};
export const PM_NBG_DECODER_CALCULATOR = {
    id: 'pm-nbg-decoder',
    title: 'NBG Pacemaker Code',
    subtitle: 'Decode pacemaker mode',
    description: 'Decode the 5-position NBG/NASPE pacemaker code.',
    results: [],
    thresholdNote: '',
    citations: ['Heart Rhythm Society. 2024.', 'UpToDate. Pacemaker Codes. 2024.'],
    fields: [
        {
            name: 'pos1',
            label: 'Position I: Chamber PACED',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'O - None', points: 0 },
                { label: 'A - Atrium', points: 1 },
                { label: 'V - Ventricle', points: 2 },
                { label: 'D - Dual (A+V)', points: 3 },
            ],
        },
        {
            name: 'pos2',
            label: 'Position II: Chamber SENSED',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'O - None', points: 0 },
                { label: 'A - Atrium', points: 1 },
                { label: 'V - Ventricle', points: 2 },
                { label: 'D - Dual (A+V)', points: 3 },
            ],
        },
        {
            name: 'pos3',
            label: 'Position III: RESPONSE to sensing',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'O - None (asynchronous)', points: 0 },
                { label: 'I - Inhibited', points: 1 },
                { label: 'T - Triggered', points: 2 },
                { label: 'D - Dual (I+T)', points: 3 },
            ],
        },
        {
            name: 'pos4',
            label: 'Position IV: Rate response',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'O - None', points: 0 },
                { label: 'R - Rate responsive', points: 1 },
            ],
        },
    ],
    computeResult(values) {
        const pos1 = values['pos1'] || 0;
        const pos2 = values['pos2'] || 0;
        const pos3 = values['pos3'] || 0;
        const pos4 = values['pos4'] || 0;
        const letters1 = ['O', 'A', 'V', 'D'];
        const letters2 = ['O', 'A', 'V', 'D'];
        const letters3 = ['O', 'I', 'T', 'D'];
        const letters4 = ['O', 'R'];
        const code = `${letters1[pos1]}${letters2[pos2]}${letters3[pos3]}${pos4 > 0 ? letters4[pos4] : ''}`;
        let description = '';
        let clinical = '';
        if (pos3 === 0) {
            clinical = '⚠️ **ASYNCHRONOUS MODE** - Paces without sensing. Used with magnet or interference protection.';
        }
        if (code === 'VVI' || code === 'VVIR') {
            description = 'Single-chamber ventricular pacing. Paces ventricle when no ventricular activity sensed. Common in AFib patients.';
            clinical += '\n\n**Use:** Chronic AFib, basic backup pacing.';
        }
        else if (code === 'AAI' || code === 'AAIR') {
            description = 'Single-chamber atrial pacing. Paces atrium when no atrial activity sensed. Requires intact AV conduction.';
            clinical += '\n\n**Use:** Sick sinus syndrome with intact AV node.';
        }
        else if (code === 'DDD' || code === 'DDDR') {
            description = 'Dual-chamber pacing and sensing. Most versatile mode. Preserves AV synchrony.';
            clinical += '\n\n**Use:** Most common mode. AV block, sick sinus.';
        }
        else if (code === 'VOO') {
            description = 'Asynchronous ventricular pacing. No sensing - paces at fixed rate regardless of intrinsic activity.';
            clinical += '\n\n**MAGNET MODE** for single-chamber ventricular pacemaker.';
        }
        else if (code === 'DOO') {
            description = 'Asynchronous dual-chamber pacing. Paces atrium and ventricle at fixed rate without sensing.';
            clinical += '\n\n**MAGNET MODE** for dual-chamber pacemaker.';
        }
        else if (code === 'VDD' || code === 'VDDR') {
            description = 'Senses both chambers but only paces ventricle. Single lead with atrial sensing.';
            clinical += '\n\n**Use:** AV block with normal sinus function. Allows AV synchrony with single lead.';
        }
        if (!description) {
            description = 'Custom or less common pacing mode.';
        }
        const rateResponse = pos4 === 1 ? '\n\n**Rate Response (R):** Device increases rate with activity (accelerometer or minute ventilation sensor).' : '';
        return {
            value: code,
            label: `Mode: ${code}`,
            description: `**${code}**\n\n${description}${clinical}${rateResponse}\n\n**Position breakdown:**\n• I (${letters1[pos1]}): Paces ${pos1 === 0 ? 'nothing' : pos1 === 1 ? 'atrium' : pos1 === 2 ? 'ventricle' : 'both'}\n• II (${letters2[pos2]}): Senses ${pos2 === 0 ? 'nothing' : pos2 === 1 ? 'atrium' : pos2 === 2 ? 'ventricle' : 'both'}\n• III (${letters3[pos3]}): Response is ${pos3 === 0 ? 'none (asynchronous)' : pos3 === 1 ? 'inhibited' : pos3 === 2 ? 'triggered' : 'dual'}\n• IV (${letters4[pos4]}): Rate response ${pos4 === 0 ? 'off' : 'on'}`,
            colorVar: pos3 === 0 ? '--color-warning' : '--color-primary',
        };
    },
};
export const PM_MALFUNCTION_ID_CALCULATOR = {
    id: 'pm-malfunction-id',
    title: 'Malfunction Type',
    subtitle: 'Identify pacemaker malfunction from ECG',
    description: 'Identify the type of pacemaker malfunction based on ECG findings.',
    results: [],
    thresholdNote: '',
    citations: ['LITFL. Pacemaker Malfunction. 2024.', 'EMCrit. Cardiac Devices. 2024.'],
    fields: [
        {
            name: 'spikes',
            label: 'Pacing spikes visible?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Yes - spikes present', points: 1 },
                { label: 'No - no spikes seen', points: 0 },
                { label: 'Intermittent spikes', points: 2 },
            ],
        },
        {
            name: 'capture',
            label: 'Is there capture after spikes?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not applicable (no spikes)', points: 0 },
                { label: 'Yes - QRS follows each spike', points: 1 },
                { label: 'No - spikes without QRS', points: 2 },
                { label: 'Intermittent capture', points: 3 },
            ],
        },
        {
            name: 'intrinsic',
            label: 'Intrinsic rhythm present?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No intrinsic rhythm', points: 0 },
                { label: 'Intrinsic rhythm present', points: 1 },
                { label: 'Spike INTO QRS (inappropriate)', points: 2 },
            ],
        },
        {
            name: 'rate',
            label: 'Pacing rate',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal programmed rate', points: 0 },
                { label: 'Slower than expected', points: 1 },
                { label: 'Faster than expected', points: 2 },
                { label: 'Irregular', points: 3 },
            ],
        },
    ],
    computeResult(values) {
        const spikes = values['spikes'] || 0;
        const capture = values['capture'] || 0;
        const intrinsic = values['intrinsic'] || 0;
        const rate = values['rate'] || 0;
        // Failure to pace: No spikes when should be present
        if (spikes === 0) {
            return {
                value: 'FAILURE TO PACE',
                label: '⚠️ Failure to Pace',
                description: '**FAILURE TO PACE (Output Failure)**\n\nNo pacing spikes when expected.\n\n**Causes:**\n• **Lead fracture** or insulation break\n• **Lead dislodgement**\n• **Battery depletion** (EOL)\n• **Oversensing** (device inhibited by noise)\n• **Component failure**\n\n**ECG Findings:**\n• Absent pacing spikes\n• Underlying rhythm (if any) without pacer support\n\n**Immediate Actions:**\n1. Apply magnet (eliminates oversensing)\n2. If still no output → lead/device failure\n3. CXR for lead position\n4. Transcutaneous pacing if symptomatic\n\n**If magnet restores pacing:** Oversensing\n**If magnet does not help:** Hardware failure',
                colorVar: '--color-danger',
            };
        }
        // Failure to capture: Spikes without QRS
        if (capture === 2) {
            return {
                value: 'FAILURE TO CAPTURE',
                label: '⚠️ Failure to Capture',
                description: '**FAILURE TO CAPTURE**\n\nPacing spikes present but no myocardial response.\n\n**Causes:**\n• **Lead dislodgement** (most common)\n• **Lead fracture/perforation**\n• **Elevated capture threshold**\n  - MI (scar at lead tip)\n  - Electrolyte abnormality (hyperkalemia!)\n  - Antiarrhythmics (flecainide, propafenone)\n• **Battery depletion**\n\n**ECG Findings:**\n• Pacing spikes NOT followed by P wave or QRS\n\n**Immediate Actions:**\n1. **Check K+** - treat hyperkalemia first!\n2. CXR for lead position\n3. Increase output (if programmable)\n4. TCP if hemodynamically unstable\n\n**Pearl:** Hyperkalemia can cause failure to capture before significant ECG changes.',
                colorVar: '--color-danger',
            };
        }
        // Failure to sense (undersensing): Spike into QRS
        if (intrinsic === 2) {
            return {
                value: 'UNDERSENSING',
                label: '⚠️ Undersensing (Failure to Sense)',
                description: '**UNDERSENSING (Failure to Sense)**\n\nDevice fails to detect intrinsic cardiac activity → paces inappropriately.\n\n**ECG Finding:**\n• Pacing spike falling INTO native QRS complex\n• Pacing spike during refractory period\n\n**Causes:**\n• **Lead dislodgement**\n• **Low amplitude intrinsic signal**\n• **Sensitivity programmed too low**\n• **Lead insulation failure**\n• **New MI** (decreased signal amplitude)\n\n**Risks:**\n• R-on-T phenomenon → VT/VF (rare but dangerous)\n\n**Actions:**\n1. Reprogram sensitivity (if available)\n2. CXR for lead position\n3. Device interrogation\n4. Usually not immediately life-threatening\n\n**Note:** Magnet does NOT help - it makes device asynchronous (more undersensing).',
                colorVar: '--color-warning',
            };
        }
        // Oversensing
        if (spikes === 2 || rate === 3) {
            return {
                value: 'OVERSENSING',
                label: 'Oversensing (Inappropriate Inhibition)',
                description: '**OVERSENSING**\n\nDevice senses non-cardiac signals and inappropriately inhibits pacing.\n\n**ECG Finding:**\n• Intermittent or absent pacing\n• Pauses when pacer should fire\n• May correlate with muscle activity\n\n**Causes:**\n• **Myopotentials** (pectoral muscle)\n• **T-wave oversensing**\n• **EMI** (electrocautery, MRI)\n• **Lead fracture** (make-break signals)\n• **Diaphragmatic sensing**\n\n**Actions:**\n1. **Apply magnet** → asynchronous mode\n2. If pacing resumes with magnet = confirms oversensing\n3. Reprogram sensitivity\n4. CXR to evaluate leads\n\n**Magnet eliminates oversensing** by converting to asynchronous mode.',
                colorVar: '--color-warning',
            };
        }
        // Normal function
        if (spikes === 1 && capture === 1) {
            return {
                value: 'NORMAL',
                label: 'Normal Pacemaker Function',
                description: '**NORMAL PACEMAKER FUNCTION**\n\n✓ Pacing spikes present\n✓ Appropriate capture (QRS follows spikes)\n✓ No inappropriate sensing\n\n**Normal findings:**\n• Spike followed by QRS (ventricular pacing)\n• Spike followed by P wave (atrial pacing)\n• Inhibition during intrinsic beats (proper sensing)\n• Regular pacing intervals\n\n**Paced QRS appearance:**\n• LBBB morphology (RV apical lead)\n• RBBB morphology (LV/septal lead or CRT)\n\n**If clinical concern persists:**\n• Formal device interrogation\n• Check battery status\n• Evaluate lead impedances',
                colorVar: '--color-primary',
            };
        }
        return {
            value: '--',
            label: 'Complete the assessment',
            description: '**Answer all questions to identify malfunction type.**\n\n**Malfunction Types:**\n1. **Failure to pace:** No spikes\n2. **Failure to capture:** Spikes without capture\n3. **Undersensing:** Spikes into native QRS\n4. **Oversensing:** Inappropriate inhibition',
            colorVar: '--color-text-muted',
        };
    },
};
export const PM_TCP_SETTINGS_CALCULATOR = {
    id: 'pm-tcp-settings',
    title: 'TCP Settings',
    subtitle: 'Transcutaneous pacing parameters',
    description: 'Guide for transcutaneous pacing settings and confirmation.',
    results: [],
    thresholdNote: '',
    citations: ['ACLS. Bradycardia Algorithm. 2024.', 'Roberts & Hedges. 2024.', 'Joint Trauma System. Critical Care Air Transport Clinical Practice Guideline: Transcutaneous and Temporary Transvenous Pacing (CPG ID 50). 26 January 2025. https://jts.health.mil/assets/docs/cpgs/TVTCP_CCATT_26_Jan_2025.pdf', 'Moayedi S, Patel P, Brady N, et al. Anteroposterior pacer pad position is better than anterolateral for transcutaneous cardiac pacing. Resuscitation. 2022;181:140-146. https://doi.org/10.1016/j.resuscitation.2022.11.009'],
    fields: [
        {
            name: 'indication',
            label: 'Indication for pacing',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Symptomatic bradycardia', points: 1 },
                { label: 'High-grade AV block', points: 2 },
                { label: 'Pacemaker failure', points: 3 },
                { label: 'Overdrive pacing (torsades)', points: 4 },
            ],
        },
        {
            name: 'consciousness',
            label: 'Patient conscious?',
            type: 'toggle',
            points: 0,
            description: 'Conscious patients require sedation/analgesia',
        },
        {
            name: 'capture-confirmed',
            label: 'Capture confirmed?',
            type: 'toggle',
            points: 0,
            description: 'QRS after each spike + pulse check',
        },
    ],
    computeResult(values) {
        const indication = values['indication'] || 0;
        const conscious = values['consciousness'];
        const captured = values['capture-confirmed'];
        let rateTarget = '60-70 bpm';
        if (indication === 4) {
            rateTarget = '90-110 bpm (overdrive)';
        }
        const sedation = conscious ? '\n\n**⚠️ SEDATION REQUIRED:**\n• Fentanyl 25-50 mcg IV\n• Midazolam 1-2 mg IV\n• Or ketamine 0.25-0.5 mg/kg\n\nTCP is painful - sedate before or immediately after starting.' : '';
        const captureNote = captured
            ? '\n\n**✓ CAPTURE CONFIRMED**\n• Maintain current settings\n• Document threshold\n• Prepare for TVP if prolonged pacing needed'
            : '\n\n**CONFIRM CAPTURE:**\n1. Look for wide QRS after each spike\n2. Palpate pulse (femoral preferred)\n3. Check BP\n4. Pulse ox waveform\n\n⚠️ **Muscle twitching ≠ capture!**';
        return {
            value: 'TCP',
            label: 'TCP Settings Guide',
            description: `**TRANSCUTANEOUS PACING**\n\n**Initial Settings:**\n• **Rate:** ${rateTarget}\n• **Output:** Start at 70 mA, increase by 10 mA until every spike has a QRS and T wave, then set 5-10 mA above threshold\n• Thresholds are often **90 mA or higher**\n• Max: 200 mA\n\n**Pad Placement:**\n• **Anterior-Posterior preferred**\n  - Anterior: Left of sternum at V3\n  - Posterior: Left of spine below scapula\n• Alternative: Anterior-Lateral${sedation}${captureNote}\n\n**Troubleshooting No Capture:**\n1. Increase output (max 200 mA)\n2. Reposition pads\n3. Ensure good skin contact\n4. Different pad positions\n5. Check cable connections\n\n**Remember:**\n• TCP is a bridge - plan for TVP or drug therapy\n• Confirm mechanical capture (pulse), not just electrical`,
            colorVar: captured ? '--color-primary' : '--color-warning',
        };
    },
};
export const PM_MAGNET_RATE_CALCULATOR = {
    id: 'pm-magnet-rate',
    title: 'Magnet Rate',
    subtitle: 'Expected magnet rates by manufacturer',
    description: 'Reference for magnet rates by pacemaker/ICD manufacturer.',
    results: [],
    thresholdNote: '',
    citations: ['LITFL. Pacemaker Magnet. 2024.', 'EMCrit. Cardiac Devices. 2024.'],
    fields: [
        {
            name: 'manufacturer',
            label: 'Manufacturer',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Unknown / Select', points: 0 },
                { label: 'Medtronic', points: 1 },
                { label: 'Boston Scientific (Guidant)', points: 2 },
                { label: 'Abbott (St. Jude)', points: 3 },
                { label: 'Biotronik', points: 4 },
                { label: 'MicroPort (LivaNova/Sorin)', points: 5 },
            ],
        },
        {
            name: 'device-type',
            label: 'Device type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Pacemaker', points: 1 },
                { label: 'ICD', points: 2 },
            ],
        },
    ],
    computeResult(values) {
        const mfr = values['manufacturer'] || 0;
        const deviceType = values['device-type'] || 0;
        const rates = {
            1: { pacer: '85 bpm (DOO/VOO)', icd: 'Disables shocks only' },
            2: { pacer: '100 bpm (DOO/VOO)', icd: 'Disables shocks only' },
            3: { pacer: '98.6 bpm (DOO/VOO)', icd: 'Disables shocks only' },
            4: { pacer: '90 bpm (DOO/VOO)', icd: 'Disables shocks only' },
            5: { pacer: '96 bpm (DOO/VOO)', icd: 'Disables shocks only' },
        };
        const mfrNames = ['', 'Medtronic', 'Boston Scientific', 'Abbott (St. Jude)', 'Biotronik', 'MicroPort'];
        if (mfr === 0 || deviceType === 0) {
            return {
                value: '--',
                label: 'Select manufacturer and device type',
                description: '**MAGNET RATES BY MANUFACTURER:**\n\n| Manufacturer | Pacemaker Rate |\n|--------------|---------------|\n| Medtronic | 85 bpm |\n| Boston Scientific | 100 bpm |\n| Abbott/St. Jude | 98.6 bpm |\n| Biotronik | 90 bpm |\n| MicroPort | 96 bpm |\n\n**MAGNET ON PACEMAKER:**\n→ Converts to asynchronous mode (VOO/DOO)\n→ Paces at fixed rate regardless of intrinsic rhythm\n\n**MAGNET ON ICD:**\n→ **ONLY disables shock therapy**\n→ Pacing function unchanged\n→ Does NOT convert to asynchronous pacing',
                colorVar: '--color-text-muted',
            };
        }
        const rate = rates[mfr];
        const mfrName = mfrNames[mfr];
        if (deviceType === 1) {
            return {
                value: rate.pacer,
                label: `${mfrName}: ${rate.pacer}`,
                description: `**${mfrName} PACEMAKER - MAGNET RESPONSE**\n\n**Expected rate:** ${rate.pacer}\n\n**Magnet Effect:**\n• Converts to asynchronous mode (DOO or VOO)\n• Fixed rate pacing regardless of intrinsic rhythm\n• Eliminates oversensing\n• No competitive inhibition\n\n**When to use:**\n• Suspected oversensing\n• EMI interference\n• Confirm pacemaker function\n\n**⚠️ Caution:**\n• May cause R-on-T if intrinsic rhythm present\n• Remove magnet once assessment complete\n\n**Battery Status:**\nMagnet rate may indicate battery status:\n• Faster rate = adequate battery\n• Slower rate = battery depletion`,
                colorVar: '--color-primary',
            };
        }
        return {
            value: 'ICD MAGNET',
            label: `${mfrName} ICD: Disables Shocks`,
            description: `**${mfrName} ICD - MAGNET RESPONSE**\n\n**⚠️ MAGNET ON ICD:**\n• **Disables shock therapy ONLY**\n• Pacing function UNCHANGED\n• Does NOT convert to asynchronous mode\n\n**ICD magnet is for:**\n• Inappropriate shocks\n• ICD storm\n• End-of-life situations\n• Pre-procedure (to prevent inappropriate shocks during cautery)\n\n**Key Difference from Pacemaker:**\n| Device | Magnet Effect |\n|--------|---------------|\n| Pacemaker | Asynchronous pacing |\n| ICD | Shock therapy disabled |\n\n**To confirm magnet working on ICD:**\nMost ICDs emit audible tones when magnet applied.\n\n**Note:** Some ICDs can be programmed to ignore magnet.`,
            colorVar: '--color-warning',
        };
    },
};
export const PM_SGARBOSSA_CALCULATOR = {
    id: 'pm-sgarbossa',
    title: 'Modified Sgarbossa',
    subtitle: 'STEMI detection in paced rhythm',
    description: 'Apply modified Sgarbossa criteria for STEMI in ventricular paced rhythm.',
    results: [],
    thresholdNote: '',
    citations: ['Smith SW. Modified Sgarbossa. 2012.', 'LITFL. Sgarbossa Criteria. 2024.'],
    fields: [
        {
            name: 'concordant-ste',
            label: 'Concordant ST elevation ≥1 mm',
            type: 'toggle',
            points: 5,
            description: 'ST elevation in same direction as QRS (most specific)',
        },
        {
            name: 'concordant-std',
            label: 'Concordant ST depression ≥1 mm in V1-V3',
            type: 'toggle',
            points: 3,
            description: 'ST depression in V1-V3 (posterior STEMI)',
        },
        {
            name: 'discordant',
            label: 'Excessive discordant ST elevation',
            type: 'toggle',
            points: 0,
            description: 'ST elevation ≥25% of S-wave depth (Modified Sgarbossa)',
        },
    ],
    computeResult(values) {
        const concordantSTE = values['concordant-ste'];
        const concordantSTD = values['concordant-std'];
        const discordant = values['discordant'];
        const findings = [];
        if (concordantSTE)
            findings.push('Concordant STE ≥1mm');
        if (concordantSTD)
            findings.push('Concordant STD V1-V3');
        if (discordant)
            findings.push('Excessive discordant STE');
        if (concordantSTE) {
            return {
                value: 'STEMI',
                label: '⚠️ STEMI - Activate Cath Lab',
                description: `**STEMI DETECTED - CONCORDANT ST ELEVATION**\n\n**Findings:** ${findings.join(', ')}\n\n**Concordant STE is the most specific finding** (>90% specific)\n\n**"Concordant" means:**\nST segment in SAME direction as majority of QRS.\n• If QRS mostly negative (S wave) → STE is concordant\n• If QRS mostly positive (R wave) → STE is concordant\n\n**Action:**\n• Activate cardiac cath lab\n• Standard STEMI management\n• Aspirin, heparin, P2Y12 inhibitor\n\n**Paced rhythm does NOT preclude cath lab activation when Sgarbossa criteria met.**`,
                colorVar: '--color-danger',
            };
        }
        if (concordantSTD) {
            return {
                value: 'STEMI',
                label: '⚠️ Posterior STEMI',
                description: `**POSTERIOR STEMI LIKELY**\n\n**Findings:** ${findings.join(', ')}\n\n**ST depression V1-V3 in paced rhythm** suggests posterior wall ischemia.\n\n**Action:**\n• Consider posterior leads (V7-V9)\n• Activate cath lab\n• Treat as STEMI equivalent\n\n**Note:** This criterion is present in original Sgarbossa (3 points).`,
                colorVar: '--color-danger',
            };
        }
        if (discordant) {
            return {
                value: 'STEMI',
                label: '⚠️ STEMI - Excessive Discordance',
                description: `**STEMI DETECTED - MODIFIED SGARBOSSA**\n\n**Findings:** ${findings.join(', ')}\n\n**Modified Smith Rule:**\nST elevation ≥25% of the depth of the S-wave = STEMI\n\n**How to measure:**\n1. Find lead with deepest S wave\n2. Measure S wave depth (mm)\n3. Measure ST elevation (mm)\n4. If STE/S ≥ 0.25 → STEMI\n\n**Example:**\nS wave = 20mm, STE = 5mm\n5/20 = 0.25 → STEMI\n\n**Action:**\n• Activate cath lab\n• Standard STEMI management\n\n**This replaces the old "5mm discordant" rule which was less sensitive.**`,
                colorVar: '--color-danger',
            };
        }
        return {
            value: 'NEG',
            label: 'Sgarbossa Negative',
            description: `**SGARBOSSA CRITERIA NEGATIVE**\n\nNo definite STEMI by modified Sgarbossa.\n\n**Important:**\n• Negative Sgarbossa does NOT rule out ACS\n• Sensitivity ~80% - some STEMIs missed\n• Clinical judgment still applies\n\n**If high clinical suspicion:**\n• Serial ECGs\n• Troponins\n• Consider cath lab activation despite negative criteria\n• Discuss with cardiology\n\n**MODIFIED SGARBOSSA CRITERIA:**\n1. Concordant STE ≥1mm in any lead ✓\n2. Concordant STD ≥1mm in V1-V3 ✓\n3. Excessively discordant STE ≥25% of S wave ✓\n\n(Original criteria used 5mm for #3, but ratio is more sensitive)`,
            colorVar: '--color-primary',
        };
    },
};
export const PM_ECG_PATTERN_CALCULATOR = {
    id: 'pm-ecg-pattern',
    title: 'Paced ECG Pattern',
    subtitle: 'Identify normal paced morphology',
    description: 'Identify expected paced QRS morphology based on lead position.',
    results: [],
    thresholdNote: '',
    citations: ['LITFL. Paced ECG. 2024.', 'EMCrit. Cardiac Devices. 2024.'],
    fields: [
        {
            name: 'qrs-morph',
            label: 'QRS morphology',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'LBBB pattern (V1 negative, V6 positive)', points: 1 },
                { label: 'RBBB pattern (V1 positive, V6 negative)', points: 2 },
                { label: 'Mixed / uncertain', points: 3 },
            ],
        },
        {
            name: 'axis',
            label: 'QRS axis',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Left axis deviation', points: 1 },
                { label: 'Normal axis', points: 2 },
                { label: 'Right axis deviation', points: 3 },
                { label: 'Extreme axis', points: 4 },
            ],
        },
        {
            name: 'device-type',
            label: 'Known device type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Unknown', points: 0 },
                { label: 'RV pacemaker/ICD', points: 1 },
                { label: 'CRT (biventricular)', points: 2 },
                { label: 'His-bundle pacing', points: 3 },
            ],
        },
    ],
    computeResult(values) {
        const morph = values['qrs-morph'] || 0;
        const axis = values['axis'] || 0;
        const device = values['device-type'] || 0;
        if (morph === 0) {
            return {
                value: '--',
                label: 'Select QRS morphology',
                description: '**EXPECTED PACED ECG PATTERNS:**\n\n**RV Apical Pacing (most common):**\n• LBBB morphology\n• Left axis deviation\n• Negative in V1, positive in V6\n\n**RV Septal Pacing:**\n• LBBB morphology\n• Normal or left axis\n• Narrower QRS than apical\n\n**CRT (Biventricular):**\n• Variable morphology\n• Often RBBB-like or narrower LBBB\n• Should narrow the native QRS\n\n**His-Bundle Pacing:**\n• Normal QRS morphology\n• Narrow QRS (physiologic activation)',
                colorVar: '--color-text-muted',
            };
        }
        if (morph === 1 && (axis === 1 || axis === 2)) {
            return {
                value: 'RV APEX',
                label: 'Typical RV Apical Pacing',
                description: '**TYPICAL RV APICAL PACING**\n\n**LBBB morphology with left axis** = expected for RV apical lead.\n\n**Why LBBB?**\nPacing from RV apex → activation spreads left-to-right → mimics LBBB.\n\n**Expected features:**\n• QRS typically 140-200 ms (wider than native LBBB)\n• Negative in V1\n• Positive in I, aVL, V5-V6\n• Left axis deviation (superior)\n• Discordant ST-T changes (opposite QRS)\n\n**This is NORMAL for RV pacing.**\n\n**If QRS changed from baseline:**\n• Consider lead dislodgement\n• New conduction abnormality\n• Compare to prior ECGs',
                colorVar: '--color-primary',
            };
        }
        if (morph === 2) {
            const crtNote = device === 2
                ? '\n\n**CRT Device Confirmed:**\nRBBB-like pattern can be normal for CRT.\nCompare to prior ECGs for baseline.'
                : '\n\n**⚠️ Consider:**\n• CRT device (normal)\n• Lead dislodgement to LV/septum\n• Lead perforation\n• His-bundle pacing\n\n**Get CXR** to evaluate lead position.';
            return {
                value: 'LV/CRT',
                label: 'LV or CRT Pacing Pattern',
                description: `**RBBB MORPHOLOGY - ATYPICAL FOR STANDARD RV PACING**\n\n**RBBB pattern suggests:**\n• CRT device (LV lead pacing)\n• Septal or His-bundle position\n• Lead malposition${crtNote}`,
                colorVar: device === 2 ? '--color-primary' : '--color-warning',
            };
        }
        if (axis === 4) {
            return {
                value: 'ABNORMAL',
                label: '⚠️ Extreme Axis - Evaluate Lead Position',
                description: '**EXTREME AXIS DEVIATION**\n\nExtreme/northwest axis in paced rhythm is unusual.\n\n**Consider:**\n• Lead dislodgement\n• Lead perforation\n• Inadvertent LV pacing\n• Old MI with scar affecting activation\n\n**Actions:**\n1. CXR to evaluate lead position\n2. Compare to prior ECGs\n3. Device interrogation\n4. Echocardiogram if perforation suspected',
                colorVar: '--color-danger',
            };
        }
        return {
            value: 'VARIABLE',
            label: 'Variable Pacing Pattern',
            description: '**PACED ECG PATTERN**\n\nMorphology depends on:\n• Lead position (apex vs septum vs His)\n• Single vs biventricular pacing\n• Fusion with intrinsic conduction\n\n**Key points:**\n• RV apex = LBBB + left axis\n• CRT = variable, often narrower\n• His-bundle = near-normal QRS\n\n**Always compare to baseline** when available.\n\n**Concerning changes:**\n• New axis shift\n• QRS morphology change\n• New conduction delay',
            colorVar: '--color-info',
        };
    },
};
export const PM_ICD_STORM_CALCULATOR = {
    id: 'pm-icd-storm',
    title: 'ICD Storm Protocol',
    subtitle: 'Manage ≥3 shocks in 24 hours',
    description: 'Protocol for managing ICD storm (electrical storm).',
    results: [],
    thresholdNote: '',
    citations: ['ACLS Guidelines. 2024.', 'EMCrit. ICD Storm. 2024.'],
    fields: [
        {
            name: 'shock-count',
            label: 'Number of shocks in 24 hours',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '1-2 shocks', points: 1 },
                { label: '3+ shocks (ICD Storm)', points: 2 },
                { label: 'Ongoing shocks', points: 3 },
            ],
        },
        {
            name: 'appropriate',
            label: 'Shocks appear appropriate (for VT/VF)?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Yes - treating real arrhythmia', points: 1 },
                { label: 'No - inappropriate shocks', points: 2 },
                { label: 'Uncertain', points: 0 },
            ],
        },
        {
            name: 'magnet-applied',
            label: 'Magnet applied',
            type: 'toggle',
            points: 0,
            description: 'Magnet over ICD disables shock therapy',
        },
    ],
    computeResult(values) {
        const shockCount = values['shock-count'] || 0;
        const appropriate = values['appropriate'] || 0;
        const magnetApplied = values['magnet-applied'];
        if (shockCount === 3 || (shockCount === 2 && !magnetApplied)) {
            return {
                value: 'ICD STORM',
                label: '⚠️ ICD Storm - Immediate Action',
                description: `**ICD STORM (Electrical Storm)**\n\n≥3 appropriate ICD shocks within 24 hours.\n\n**IMMEDIATE MANAGEMENT:**\n\n**1. APPLY MAGNET** ${magnetApplied ? '✓' : '← DO THIS NOW'}\n• Place over ICD generator\n• Disables shocks (not pacing)\n• Tape in place\n\n**2. SEDATE**\n• Midazolam 2-5 mg IV\n• Fentanyl 50-100 mcg IV\n• Consider propofol if intubated\n\n**3. BETA-BLOCKER** (cornerstone)\n• **Esmolol** 500 mcg/kg bolus → 50-200 mcg/kg/min drip\n• Or **Metoprolol** 5 mg IV q5min x3\n• Or **Propranolol** 1-3 mg IV\n\n**4. AMIODARONE**\n• 150 mg IV over 10 min\n• Then 1 mg/min x 6h → 0.5 mg/min\n\n**5. TREAT REVERSIBLE CAUSES:**\n• Electrolytes (K+, Mg2+)\n• Ischemia (STEMI?)\n• Heart failure\n• Drugs/toxins\n\n**6. CALL EP CARDIOLOGY** for device reprogramming`,
                colorVar: '--color-danger',
            };
        }
        if (appropriate === 2) {
            return {
                value: 'INAPPROPRIATE',
                label: '⚠️ Inappropriate Shocks',
                description: '**INAPPROPRIATE ICD SHOCKS**\n\nDevice shocking when it shouldn\'t.\n\n**Common Causes:**\n• **SVT** (AFib, flutter) misinterpreted as VT\n• **T-wave oversensing**\n• **Lead fracture** (noise)\n• **EMI** (external interference)\n• **Double-counting** (paced QRS + T-wave)\n\n**MANAGEMENT:**\n\n**1. APPLY MAGNET**\nStops further shocks immediately.\n\n**2. REASSURE PATIENT**\nInappropriate shocks are terrifying.\n\n**3. Treat underlying cause:**\n• Rate control for AFib\n• Remove EMI source\n\n**4. EP CONSULTATION**\nDevice reprogramming needed.\n\n**Note:** Inappropriate shocks are NOT treating real arrhythmias, so stopping them with magnet is safe.',
                colorVar: '--color-warning',
            };
        }
        if (shockCount === 1) {
            return {
                value: 'SINGLE SHOCK',
                label: 'Single/Few Shocks - Evaluate',
                description: '**1-2 ICD SHOCKS**\n\nNot technically "storm" but needs evaluation.\n\n**Assess:**\n1. Was shock appropriate?\n   - Did patient feel palpitations before?\n   - Telemetry shows VT/VF?\n\n2. What triggered it?\n   - Activity\n   - Ischemia\n   - Electrolyte abnormality\n\n**Workup:**\n• ECG\n• Electrolytes (K+, Mg2+)\n• Troponin if ischemia suspected\n• Device interrogation\n\n**Most single shocks are appropriate** and treating real arrhythmia.\n\n**Red flags:**\n• Multiple shocks\n• No preceding symptoms\n• During exercise (catecholaminergic VT)',
                colorVar: '--color-info',
            };
        }
        return {
            value: '--',
            label: 'Select shock count',
            description: '**ICD SHOCK EVALUATION**\n\n**Definitions:**\n• **ICD Storm:** ≥3 appropriate shocks in 24h\n• **Inappropriate shocks:** Shocks for non-VT/VF\n\n**First question:** Is there an underlying arrhythmia?\n\n**If real VT/VF:** Treat with beta-blocker + amiodarone\n**If no arrhythmia:** Likely inappropriate - apply magnet',
            colorVar: '--color-text-muted',
        };
    },
};
// -------------------------------------------------------------------
// PERICARDITIS CALCULATORS (added 2026-07-19 — fixes dead calculatorLinks)
// -------------------------------------------------------------------
export const PERICARDITIS_DIAGNOSTIC_CALCULATOR = {
    id: 'pericarditis-diagnostic',
    title: 'Acute Pericarditis Criteria',
    subtitle: 'Diagnostic Criteria (\u22652 of 4)',
    description: 'Diagnosis of acute pericarditis requires at least 2 of 4 criteria per the 2015 ESC guidelines. Supporting findings (elevated inflammatory markers, pericardial inflammation on imaging) increase diagnostic confidence.',
    fields: [
        { name: 'chest-pain', label: 'Pleuritic/positional chest pain (better sitting forward)', type: 'toggle', points: 1, description: 'Sharp, pleuritic, relieved leaning forward \u2014 ~85-90% of cases' },
        { name: 'friction-rub', label: 'Pericardial friction rub', type: 'toggle', points: 1, description: 'Scratchy 3-component rub, best at LLSB leaning forward \u2014 ~30%' },
        { name: 'ecg', label: 'New widespread ST elevation or PR depression', type: 'toggle', points: 1, description: 'Diffuse ST elevation with PR depression \u2014 ~60%' },
        { name: 'effusion', label: 'New or worsening pericardial effusion', type: 'toggle', points: 1, description: 'On echo \u2014 ~60%' },
    ],
    results: [
        { min: 0, max: 1, label: 'Criteria Not Met', risk: '<2 criteria present', mortality: 'Does not meet diagnostic threshold. Consider alternative diagnoses (ACS, PE, aortic dissection, myopericarditis) before attributing symptoms to pericarditis.', colorVar: '--color-warning' },
        { min: 2, max: 4, label: 'Acute Pericarditis Confirmed', risk: '\u22652 of 4 criteria present', mortality: 'Meets 2015 ESC diagnostic criteria. Proceed to high-risk stratification and etiology workup.', colorVar: '--color-primary' },
    ],
    thresholdNote: 'Diagnosis requires \u22652 of 4 criteria. Supporting evidence: elevated CRP/ESR/WBC, or pericardial inflammation on CT/CMR. Elevated troponin suggests myopericarditis.',
    citations: [
        'Adler Y, Charron P, Imazio M, et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases. Eur Heart J. 2015;36(42):2921-2964.',
        'Imazio M, Gaita F, LeWinter M. Evaluation and Treatment of Pericarditis: A Systematic Review. JAMA. 2015;314(14):1498-1506.',
    ],
};
export const PERICARDITIS_RISK_CALCULATOR = {
    id: 'pericarditis-risk',
    title: 'Pericarditis High-Risk Features',
    subtitle: 'Admission Risk Stratification',
    description: 'Predictors of a complicated course in acute pericarditis (2015 ESC guidelines). Any MAJOR feature \u2192 admit. MINOR features warrant consideration of admission based on the overall clinical picture.',
    fields: [
        { name: 'fever', label: 'MAJOR: Fever >38\u00B0C (100.4\u00B0F)', type: 'toggle', points: 2 },
        { name: 'subacute', label: 'MAJOR: Subacute onset (days\u2013weeks)', type: 'toggle', points: 2 },
        { name: 'large-effusion', label: 'MAJOR: Large effusion >20mm', type: 'toggle', points: 2 },
        { name: 'tamponade', label: 'MAJOR: Cardiac tamponade', type: 'toggle', points: 2 },
        { name: 'nsaid-failure', label: 'MAJOR: No response to NSAIDs after 1 week', type: 'toggle', points: 2 },
        { name: 'myopericarditis', label: 'MINOR: Myopericarditis (elevated troponin)', type: 'toggle', points: 1 },
        { name: 'immunosuppression', label: 'MINOR: Immunosuppression', type: 'toggle', points: 1 },
        { name: 'trauma', label: 'MINOR: Trauma', type: 'toggle', points: 1 },
        { name: 'anticoagulation', label: 'MINOR: Oral anticoagulant therapy', type: 'toggle', points: 1 },
    ],
    computeResult: (values) => {
        const majors = ['fever', 'subacute', 'large-effusion', 'tamponade', 'nsaid-failure'].filter(k => values[k]).length;
        const minors = ['myopericarditis', 'immunosuppression', 'trauma', 'anticoagulation'].filter(k => values[k]).length;
        if (majors >= 1) {
            return {
                value: `${majors} major`,
                label: 'HIGH RISK \u2014 Admit',
                description: `${majors} major${majors > 1 ? 's' : ''}${minors ? ` + ${minors} minor` : ''}. Any major feature predicts a complicated course \u2014 **admit for inpatient management**, echo, and monitoring. If tamponade, this is a clinical emergency \u2014 IV fluids and emergent pericardiocentesis.`,
                colorVar: '--color-danger',
            };
        }
        if (minors >= 1) {
            return {
                value: `${minors} minor`,
                label: 'INTERMEDIATE \u2014 Consider Admission',
                description: `${minors} minor feature${minors > 1 ? 's' : ''}, no major features. **Consider admission** based on reliability of follow-up and clinical trajectory. Myopericarditis warrants echo to document LV function.`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'None',
            label: 'LOW RISK \u2014 Outpatient',
            description: 'No high-risk features. Acute onset, no fever, small/no effusion, expected NSAID response. **Outpatient management appropriate** with NSAIDs + colchicine and close follow-up.',
            colorVar: '--color-primary',
        };
    },
    results: [],
    thresholdNote: 'Any MAJOR feature = admit. MINOR features = consider admission. Low-risk (no features) = outpatient NSAIDs + colchicine with close follow-up.',
    citations: [
        'Adler Y, Charron P, Imazio M, et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases. Eur Heart J. 2015;36(42):2921-2964.',
        'Imazio M, Cecchi E, Demichelis B, et al. Indicators of poor prognosis of acute pericarditis. Circulation. 2007;115(21):2739-2744.',
    ],
};
// -------------------------------------------------------------------
// Esmolol Calculator
// -------------------------------------------------------------------
export const ESMOLOL_CALCULATOR = {
    id: 'esmolol-calc',
    title: 'Esmolol Dosing',
    subtitle: 'Refractory VF salvage vs standard rate control — two different regimens',
    description: 'Computes the 500 mcg/kg esmolol bolus and infusion rate. In refractory VF/pVT this is SALVAGE THERAPY supported by two small retrospective studies, not standard ACLS. The rate-control regimen is different — select the correct indication.',
    fields: [
        { name: 'weight', label: 'Weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg', description: 'Actual body weight.' },
        {
            name: 'indication',
            label: 'Indication',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            description: 'The regimen differs substantially between these two.',
            selectOptions: [
                { label: 'Refractory VF / electrical storm (SALVAGE)', points: 1 },
                { label: 'Rate control (AF, SVT, thyroid storm)', points: 2 },
            ],
        },
        {
            name: 'concentration',
            label: 'Bag concentration',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            description: 'Esmolol is supplied in mg/mL — NOT mcg/mL like the pressors.',
            selectOptions: [
                { label: '10 mg/mL (peripheral) — ASHP standard', points: 10 },
                { label: '20 mg/mL (central) — ASHP standard', points: 20 },
            ],
        },
        { name: 'infusion-dose', label: 'Infusion dose', type: 'number', points: 0, valueIsPoints: true, unit: 'mcg/kg/min', description: 'Refractory VF: 0–100. Rate control: 50–200. This is the INFUSION rate, not the bolus.' },
    ],
    results: [],
    thresholdNote: 'In refractory VF/pVT this is SALVAGE THERAPY, not standard ACLS. The supporting evidence is two small retrospective studies totalling 22 exposed patients, with low to very low GRADE certainty and an inconclusive trial sequential analysis. Use only after ≥3 shocks, ≥3 mg epinephrine, and ≥300 mg amiodarone have failed, and only where high-quality CPR and reversible causes have been addressed. Never let esmolol delay ECPR where it is available. The refractory-VF regimen and the rate-control regimen are different — select the correct indication. Avoid in cocaine or sympathomimetic toxicity (unopposed alpha), decompensated heart failure not driven by the storm, and high-grade AV block. Hypotension is the dose-limiting toxicity; the ~9 minute half-life means it reverses quickly on discontinuation, which is the principal safety argument for attempting it.',
    citations: [
        'Driver BE, Debaty G, Plummer DW, Smith SW. Use of esmolol after failure of standard cardiopulmonary resuscitation to treat patients with refractory ventricular fibrillation. Resuscitation. 2014;85(10):1337-1341. PMID 24992872.',
        'Lee YH, Lee KJ, Min YH, et al. Refractory ventricular fibrillation treated with esmolol. Resuscitation. 2016;107:150-155. PMID 27523955.',
        'Miguel LA, Fernández LI, Gaviria RB, et al. Esmolol for refractory ventricular fibrillation: a systematic review and meta-analysis. Am J Emerg Med. 2020. PMID 32777667.',
        'Panchal AR, Bartos JA, Cabañas JG, et al. Part 3: Adult Basic and Advanced Life Support: 2020 AHA Guidelines for CPR and ECC. Circulation. 2020;142(16_suppl_2):S366-S468. PMID 33081529.',
        'Nademanee K, Taylor R, Bailey WE, et al. Treating electrical storm: sympathetic blockade versus advanced cardiac life support-guided therapy. Circulation. 2000;102(7):742-747. PMID 10942741.',
    ],
    computeResult: (values) => {
        const wt = values['weight'] || 0;
        const refractoryVF = (values['indication'] || 1) === 1;
        const conc = values['concentration'] || 10;
        const infDose = values['infusion-dose'] || 0;
        if (wt <= 0) {
            return {
                value: '--',
                label: 'Enter the weight',
                description: `Enter actual body weight in kg.\n\n**Bolus is 500 mcg/kg** in both indications.\n\n**Infusion differs:**\n• Refractory VF / electrical storm: **0–100 mcg/kg/min**\n• Rate control: **50–200 mcg/kg/min**\n\nSelected concentration: **${conc} mg/mL** — note esmolol is **mg/mL**, not mcg/mL.`,
                colorVar: '--color-text-muted',
            };
        }
        // Hard reject: the bolus (500 mcg/kg) and the infusion (mcg/kg/min) sit adjacent and
        // differ only by "/min". 500 run as an infusion rate is a 5-fold overdose.
        const ceiling = refractoryVF ? 100 : 200;
        if (infDose > ceiling) {
            return {
                value: '⚠',
                label: 'Infusion dose above the published ceiling',
                description: `**${infDose} mcg/kg/min exceeds the ${ceiling} mcg/kg/min ceiling for this indication.**\n\n${infDose >= 400 ? '**Did you enter the BOLUS in the infusion field?** The bolus is **500 mcg/kg** — a one-time dose. The infusion is **mcg/kg/**_**min**_. Running 500 mcg/kg/min is a 5-fold overdose over the maximum.\n\n' : ''}Published ranges:\n• **Refractory VF / electrical storm: 0–100 mcg/kg/min** — the therapeutic effect is attributed largely to the bolus sympatholysis, and many reports start the infusion at 0\n• **Rate control: 50–200 mcg/kg/min**, increased by 50 every 4 minutes`,
                colorVar: '--color-danger',
            };
        }
        const bolusMg = Math.round(0.5 * wt * 10) / 10;
        const bolusMl = Math.round((bolusMg / conc) * 10) / 10;
        const mcgPerMin = Math.round(infDose * wt);
        const mgPerHr = Math.round((mcgPerMin * 60 / 1000) * 10) / 10;
        const mlPerHr = Math.round((mgPerHr / conc) * 10) / 10;
        const fortyMgNote = Math.abs(bolusMg - 40) < 2.5
            ? '\n*At this weight the weight-based bolus is essentially the same as the 40 mg fixed dose used in the source studies.*'
            : '\n*Fixed-dose alternative used in the source studies: **40 mg IV**.*';
        if (refractoryVF) {
            return {
                value: `${bolusMg} mg`,
                label: '⚠ SALVAGE THERAPY — NOT STANDARD ACLS',
                description: `**⚠ SALVAGE THERAPY — NOT STANDARD ACLS**\n\n**BOLUS: ${bolusMg} mg IV = ${bolusMl} mL** (500 mcg/kg × ${wt} kg)${fortyMgNote}\n\n**INFUSION: ${mlPerHr} mL/hr** — ${infDose} mcg/kg/min = ${mcgPerMin} mcg/min = ${mgPerHr} mg/hr, at ${conc} mg/mL\n*Published range in refractory VF: **0–100 mcg/kg/min***\n\n**GIVE THIS ONLY IF ALL OF THESE ARE TRUE:**\n• **≥3 defibrillation attempts** and still in VF/pVT\n• **≥3 mg epinephrine** given\n• **≥300 mg amiodarone** given\n• CPR is high quality and reversible causes have been addressed\n\n**THE EVIDENCE — READ IT HONESTLY:**\n• **Two small retrospective studies.** Driver 2014: 6 esmolol vs 19 control. Lee 2016: 16 vs 25.\n• Driver: survival to discharge **50% vs 16%**, favourable neuro **50% vs 11%** (RR 4.8, 95% CI 1.0–22)\n• Pooled meta-analysis: 66 patients total, **trial sequential analysis inconclusive**, GRADE low to very low\n• AHA mentions it favourably in refractory VF. ERC declines to comment.\n• **This is a reasonable last resort, not a standard step.**\n\n**WHY IT MIGHT WORK:**\nRepeated epinephrine drives beta-adrenergic overdrive that sustains the fibrillation. Esmolol blocks it. That is why it is given *after* the epinephrine, not instead of it — and why the bolus matters more than the infusion.\n\n**PRACTICAL:**\n• Half-life **~9 minutes** — if it is the wrong call, it self-corrects fast. That is the main safety argument for trying it.\n• Metabolised by red-cell esterases; **no dose change for renal or hepatic failure**\n• **Do not let this delay ECPR** if that is available — run both paths in parallel\n\n**CONTRAINDICATED / AVOID:**\n• Severe bradycardia or high-grade AV block as the rhythm\n• Decompensated heart failure not caused by the storm itself\n• **Cocaine or sympathomimetic toxicity** — unopposed alpha\n• Severe bronchospasm (relative; esmolol is beta-1 selective but selectivity is dose-dependent)`,
                colorVar: '--color-danger',
            };
        }
        return {
            value: `${mlPerHr} mL/hr`,
            label: 'Standard rate control',
            description: `**BOLUS: ${bolusMg} mg IV over 1 min = ${bolusMl} mL** (500 mcg/kg × ${wt} kg)\n\n**INFUSION: ${mlPerHr} mL/hr** — ${infDose} mcg/kg/min = ${mcgPerMin} mcg/min = ${mgPerHr} mg/hr, at ${conc} mg/mL\n\n**STANDARD RATE-CONTROL TITRATION:**\n• Load **500 mcg/kg over 1 min**, then **50 mcg/kg/min for 4 min**\n• If the rate is not controlled, **repeat the 500 mcg/kg load** and increase by **50 mcg/kg/min**\n• Repeat every 4 min. Usual maximum **200 mcg/kg/min**.\n\n**THIS IS A DIFFERENT REGIMEN FROM THE REFRACTORY-VF USE.** Do not carry the arrest protocol over to rate control or vice versa.\n\n**WATCH:** hypotension is the dose-limiting effect and is common. Half-life ~9 min, so it resolves quickly on stopping.\n\n**UNITS:** esmolol is supplied in **mg/mL**, unlike the pressors, which are mcg/mL. The bolus is **mcg/kg** (a one-time dose); the infusion is **mcg/kg/min**.`,
            colorVar: '--color-decision-active',
        };
    },
};
// -------------------------------------------------------------------
// Wave D — Tier 3 dosing calculators, batch A (pericarditis pair)
// Built from .research/calc-backfill/tier3-dosing.md sections 1-2.
//
// DISCIPLINE APPLIED: the spec's own discrepancy register (#1-#9) flagged
// several numbers in these two sections as UNSOURCED. Every one of them has
// been OMITTED here rather than shipped. In each case the clinical
// recommendation the number was propping up stands on its own sourced
// footing, so nothing a clinician acts on changed — only the fabricated
// justification is gone.
//
//   #4  "10.2% mortality with concomitant clarithromycin"  -> OMITTED.
//       FDA-label qualitative warning retained ("life-threatening and fatal
//       toxicity at therapeutic doses"), which is what drives the hard stop.
//   #5  "fatalities after 7 mg cumulative over 4 days", ">0.5 mg/kg"
//       -> OMITTED. "Narrow therapeutic index, no antidote, GI upset is the
//       first sign — stop, do not dose through" retained.
//   #6  COPPS-2 citation unverified and not used for any dose -> OMITTED
//       from the citation list entirely.
//   #7  Naproxen 500 mg q12h is not in the ESC first-line table -> KEPT but
//       labelled inline as extrapolated, so the user sees the weaker footing.
//   #9a Prednisone "max ~25 mg/day" cap -> OMITTED. The sourced weight-based
//       range (0.25-0.5 mg/kg/day) is retained.
//
// DISCREPANCY #1 (0.5 mg EU vs 0.6 mg US tablets) is resolved per the spec's
// own recommendation (a): display BOTH strengths on every dose line. 0.5 mg
// tablets are not marketed in the US, and silent unit-switching at the
// reduced-dose end is a 20% overdose in exactly the FDA's warned population.
//
// DISCREPANCY #2 (renal bands: consult tree vs drug-store.ts disagree) is
// UNRESOLVED and still needs an owner ruling. This calculator uses the
// conservative intersection and says so on screen, so a clinician can see
// that the app is being deliberately cautious rather than quoting a guideline.
// -------------------------------------------------------------------
export const COLCHICINE_DOSING_CALCULATOR = {
    id: 'colchicine-dosing',
    title: 'Colchicine Dosing',
    subtitle: 'Pericarditis \u2014 dose, duration, renal and interaction adjustment',
    description: 'Colchicine dosing for acute and recurrent pericarditis, with the renal and CYP3A4/P-gp interaction adjustments that drive its fatal-toxicity cases. Colchicine is always adjunctive to an NSAID or aspirin, never monotherapy. Doses are shown in both the 0.5 mg strength used by ESC and every Imazio trial, and the 0.6 mg strength actually marketed in the US.',
    fields: [
        { name: 'body-weight', label: 'Body weight', type: 'number', points: 0, unit: 'kg' },
        {
            name: 'episode-type',
            label: 'Clinical scenario',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '\u2014 Select scenario \u2014', points: 0 },
                { label: 'First episode of acute pericarditis — Index presentation', points: 1 },
                { label: 'First recurrence — One prior episode', points: 2 },
                { label: 'Multiple recurrences (\u22652 prior) — CORP-2 population', points: 3 },
                { label: 'Myopericarditis — Troponin elevation with pericarditis', points: 4 },
            ],
        },
        { name: 'creatinine-clearance', label: 'Creatinine clearance', type: 'number', points: 0, unit: 'mL/min' },
        {
            name: 'interacting-drug',
            label: 'Interacting drug',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '\u2014 Not yet screened \u2014', points: 0 },
                { label: 'None \u2014 screened, no interacting drug', points: 1 },
                { label: 'Strong CYP3A4 and/or P-gp inhibitor — Clarithromycin, itraconazole, ketoconazole, ritonavir and other PIs (except fosamprenavir), nefazodone, cyclosporine, posaconazole', points: 2 },
                { label: 'Moderate CYP3A4 inhibitor — Diltiazem, verapamil, erythromycin, fluconazole, grapefruit juice', points: 3 },
                { label: 'P-gp inhibitor only — Ranolazine, amiodarone, quinidine', points: 4 },
                { label: 'Statin — Simvastatin, atorvastatin \u2014 myopathy risk, not a dose change', points: 5 },
            ],
        },
        { name: 'hepatic-impairment', label: 'Severe hepatic impairment (Child-Pugh C)', type: 'toggle', points: 1 },
        { name: 'on-dialysis', label: 'On dialysis', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'Colchicine has a narrow therapeutic index and no antidote. **Absolute stop:** dialysis, or combined renal and hepatic impairment. **Do not co-prescribe** with a strong CYP3A4/P-gp inhibitor in anyone with renal or hepatic impairment \u2014 the FDA label reports life-threatening and fatal toxicity at ordinary therapeutic doses in exactly that combination. Reduce for CrCl <50 and for any moderate or strong inhibitor even with normal organ function. GI upset (diarrhea, cramping) is the first sign of toxicity \u2014 stop the drug, do not dose through it. Colchicine is always adjunctive to an NSAID or aspirin, never monotherapy.',
    citations: [
        'Adler Y, Charron P, Imazio M, et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases. Eur Heart J. 2015;36(42):2921-2964. PMID 26320112.',
        'Imazio M, Brucato A, Cemin R, et al. A randomized trial of colchicine for acute pericarditis (ICAP). N Engl J Med. 2013;369(16):1522-1528. PMID 23992557.',
        'Imazio M, Brucato A, Cemin R, et al. Colchicine for recurrent pericarditis (CORP): a randomized trial. Ann Intern Med. 2011;155(7):409-414. PMID 21873705.',
        'Imazio M, Belli R, Brucato A, et al. Colchicine for multiple recurrences of pericarditis (CORP-2). Lancet. 2014;383(9936):2232-2237. PMID 24694983.',
        'Imazio M, Bobbio M, Cecchi E, et al. Colchicine in addition to conventional therapy for acute pericarditis (COPE). Circulation. 2005;112(13):2012-2016. PMID 16186437.',
        'Imazio M, Bobbio M, Cecchi E, et al. Colchicine as first-choice therapy for recurrent pericarditis (CORE). Arch Intern Med. 2005;165(17):1987-1991. PMID 16186468.',
        'FDA prescribing information, colchicine (Colcrys / Mitigare / Gloperba) \u2014 CYP3A4 and P-gp interaction tables, renal and hepatic contraindications.',
    ],
    computeResult: (values) => {
        const weight = Number(values['body-weight']) || 0;
        const crcl = Number(values['creatinine-clearance']) || 0;
        const episode = Number(values['episode-type']) || 0;
        const interaction = Number(values['interacting-drug']) || 0;
        const hepatic = !!values['hepatic-impairment'];
        const dialysis = !!values['on-dialysis'];
        const crclKnown = crcl > 0;
        const renalImpaired = crclKnown && crcl < 60;
        // ---- HARD STOPS (do not require weight or scenario) ----
        const stop = (reason, extra) => ({
            value: 'STOP',
            label: 'DO NOT GIVE COLCHICINE',
            description: '**DO NOT GIVE COLCHICINE**\n\n' +
                '**REASON:** ' + reason + '\n\n' +
                extra + '\n\n' +
                '**OPTIONS:**\n' +
                '\u2022 If the trigger is an interacting drug, substitute it (azithromycin for clarithromycin) and reassess\n' +
                '\u2022 Treat with a full anti-inflammatory dose NSAID or aspirin plus a PPI alone\n' +
                '\u2022 If colchicine is judged essential, get cardiology or rheumatology input first\n\n' +
                '**IF ALREADY GIVEN:** stop it now. Watch for diarrhea, myopathy, neuropathy, cytopenias and multi-organ failure.',
            colorVar: '--color-danger',
        });
        if (dialysis) {
            return stop('On dialysis', '**CONTRAINDICATED.** Colchicine is not dialysable and accumulates. Dialysis appears in the contraindication list on the FDA label and in this app\u2019s own drug record.');
        }
        if (hepatic && renalImpaired) {
            return stop('Severe hepatic impairment (Child-Pugh C) with CrCl **' + crcl + ' mL/min**', '**FDA LABEL:** colchicine must not be administered to patients with both renal and hepatic impairment. There is no safe reduced dose in this combination.');
        }
        if (interaction === 2 && (renalImpaired || hepatic)) {
            return stop('Strong CYP3A4/P-gp inhibitor with ' + (renalImpaired ? 'CrCl **' + crcl + ' mL/min**' : 'severe hepatic impairment'), '**FDA LABEL:** patients with renal or hepatic impairment must not receive colchicine together with a P-gp or strong CYP3A4 inhibitor. **Life-threatening and fatal colchicine toxicity has been reported at therapeutic doses** in this exact combination.');
        }
        // ---- Input guards ----
        if (weight <= 0 || episode === 0) {
            const missing = [];
            if (weight <= 0)
                missing.push('body weight');
            if (episode === 0)
                missing.push('clinical scenario');
            return {
                value: '\u2014',
                label: 'Enter ' + missing.join(' and '),
                description: 'No hard stop triggered on the inputs entered so far. Enter ' +
                    missing.join(' and ') +
                    ' to get a dose.\n\n**HARD STOPS SCREENED SO FAR:** dialysis, combined renal + hepatic impairment, and a strong CYP3A4/P-gp inhibitor with organ impairment. None are present.',
                colorVar: '--color-text-muted',
            };
        }
        // ---- Dose frequency as a rank; always take the most restrictive ----
        // 3 = BID, 2 = once daily, 1 = every other day
        let rank = weight >= 70 ? 3 : 2;
        const baseRank = rank;
        const reductions = [];
        let renalLine;
        if (!crclKnown) {
            renalLine =
                '**RENAL:** creatinine clearance not entered. Colchicine is renally cleared and its fatal-toxicity cases cluster in unrecognised renal impairment \u2014 **calculate a CrCl before prescribing.**';
        }
        else if (crcl >= 50) {
            renalLine = '**RENAL:** CrCl **' + crcl + ' mL/min** \u2014 no adjustment needed.';
        }
        else if (crcl >= 30) {
            rank = Math.min(rank, 2);
            reductions.push('CrCl ' + crcl + ' mL/min');
            renalLine =
                '**RENAL:** CrCl **' + crcl + ' mL/min** \u2014 reduce to **once daily regardless of weight.** Monitor CBC and CK.';
        }
        else {
            rank = Math.min(rank, 1);
            reductions.push('CrCl ' + crcl + ' mL/min');
            renalLine =
                '**RENAL:** CrCl **' + crcl + ' mL/min** \u2014 **avoid colchicine for a 3-6 month course.** If it is used at all: every-other-day dosing, weekly CBC and CK, and cardiology or rheumatology input.';
        }
        let interactionLine;
        if (interaction === 0) {
            interactionLine =
                '**INTERACTIONS:** not yet screened. Screen for clarithromycin, azole antifungals, protease inhibitors, cyclosporine, diltiazem, verapamil, amiodarone and grapefruit **before every refill** \u2014 these interactions, not the starting dose, are what kills people on colchicine.';
        }
        else if (interaction === 1) {
            interactionLine = '**INTERACTIONS:** screened, none present. Re-screen at every refill and whenever a new drug is started.';
        }
        else if (interaction === 2) {
            rank = Math.min(rank, 1);
            reductions.push('strong CYP3A4/P-gp inhibitor');
            interactionLine =
                '**INTERACTIONS:** strong CYP3A4 and/or P-gp inhibitor \u2014 reduce to **every other day**, or better, substitute the interacting drug (azithromycin for clarithromycin).';
        }
        else if (interaction === 3) {
            rank = Math.min(rank, 2);
            reductions.push('moderate CYP3A4 inhibitor');
            interactionLine =
                '**INTERACTIONS:** moderate CYP3A4 inhibitor (diltiazem, verapamil and similar) \u2014 reduce to **once daily.**';
        }
        else if (interaction === 4) {
            rank = Math.max(1, Math.min(rank, rank - 1));
            reductions.push('P-gp inhibitor');
            interactionLine = '**INTERACTIONS:** P-gp inhibitor \u2014 halve the dose and monitor CBC and CK.';
        }
        else {
            interactionLine =
                '**INTERACTIONS:** statin \u2014 **no colchicine dose change.** Counsel on myalgia and check a CK if the patient becomes symptomatic; the risk here is additive myopathy, not colchicine accumulation.';
        }
        const doseText = {
            3: 'Colchicine **0.5 mg PO twice daily**  \u00b7  US strength: **0.6 mg PO twice daily**',
            2: 'Colchicine **0.5 mg PO once daily**  \u00b7  US strength: **0.6 mg PO once daily**',
            1: 'Colchicine **0.5 mg PO every other day**  \u00b7  US strength: **0.3 mg PO once daily**',
        };
        const shortCode = { 3: '0.5 BID', 2: '0.5 QD', 1: '0.5 QOD' };
        const durations = {
            1: '**3 months** (first episode of acute pericarditis \u2014 ICAP, ESC 2015 Class I)',
            2: '**6 months** (first recurrence \u2014 CORP, ESC 2015)',
            3: '**at least 6 months** (multiple recurrences \u2014 CORP-2). Some authors continue 12-24 months after the last recurrence with a gradual taper (ESC 2015 addenda).',
            4: '**3 months**, plus **activity restriction for 6 months** (myopericarditis)',
        };
        const efficacy = episode === 3
            ? '**EFFICACY:** CORP-2 \u2014 recurrence 21.6% vs 42.5% with placebo, NNT 5.'
            : '**EFFICACY:** ICAP \u2014 incessant or recurrent pericarditis 16.7% vs 37.5% with placebo. CORP-2 \u2014 recurrence 21.6% vs 42.5%, NNT 5.';
        let body = '**DOSE:** ' + doseText[rank] + '\n\n' +
            '**DURATION:** ' + durations[episode] + '\n\n' +
            '**NO LOADING DOSE** \u2014 loading is not used in pericarditis (ESC 2015, explicit).\n\n' +
            renalLine + '\n\n' +
            interactionLine + '\n\n';
        if (rank < baseRank) {
            body +=
                '**WHY THIS IS BELOW THE STANDARD DOSE:** ' +
                    reductions.join(' and ') +
                    '. Where more than one reduction applies, the most restrictive one is used.\n\n';
        }
        body +=
            '**BOTH STRENGTHS ARE SHOWN ON PURPOSE:** ESC and every Imazio trial dosed 0.5 mg tablets, which are **not marketed in the United States**. US products are 0.6 mg. Substituting 0.6 for 0.5 at full dose is an accepted 20% overshoot; substituting it at a *reduced* dose is a 20% overdose in the population the FDA warns about. Read the strength, not just the number.\n\n' +
                '**ALWAYS COMBINE WITH:** a full anti-inflammatory dose NSAID or aspirin plus a PPI. Colchicine is adjunctive, never monotherapy.\n\n' +
                '**TAPERING:** not mandatory. If tapering, drop to 0.5 mg every other day (<70 kg) or 0.5 mg once daily (\u226570 kg) over the final weeks (ESC 2015).\n\n' +
                '**MONITOR:** CBC and CK at baseline and again if myalgia develops. **Stop for diarrhea or cramping** \u2014 GI upset is the first sign of toxicity, not a side effect to push through.\n\n' +
                efficacy + '\n\n' +
                '**RENAL BAND PROVENANCE:** the CrCl thresholds above are the conservative intersection of this app\u2019s two internal sources, which do not agree with each other. They are deliberately cautious rather than quoted from a single guideline.';
        const colorVar = rank < baseRank || (crclKnown && crcl < 50) || interaction === 0
            ? '--color-warning'
            : '--color-primary';
        return {
            value: shortCode[rank],
            label: rank < baseRank
                ? 'Reduced dose \u2014 ' + reductions.join(', ')
                : 'Standard dose',
            description: body,
            colorVar,
        };
    },
};
export const PERICARDITIS_NSAID_DOSE_CALCULATOR = {
    id: 'pericarditis-nsaid-dose',
    title: 'NSAID Dosing Guide',
    subtitle: 'Pericarditis \u2014 agent selection, anti-inflammatory dose and taper',
    description: 'Anti-inflammatory dosing for pericarditis. Agent selection is rule-driven \u2014 post-MI and Dressler pericarditis require aspirin, because non-aspirin NSAIDs impair infarct scar formation and ibuprofen blocks aspirin\u2019s antiplatelet effect. Taper is triggered by symptom resolution plus CRP normalisation, not by the calendar. Every regimen pairs with colchicine and a PPI.',
    fields: [
        {
            name: 'clinical-context',
            label: 'Clinical context',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '\u2014 Select context \u2014', points: 0 },
                { label: 'Idiopathic or viral acute pericarditis', points: 1 },
                { label: 'Post-MI pericarditis or Dressler syndrome — Aspirin only \u2014 non-aspirin NSAIDs impair infarct healing', points: 2 },
                { label: 'Already on aspirin for CAD or another antiplatelet indication — Escalate the aspirin rather than layering an NSAID on top', points: 3 },
                { label: 'Post-pericardiotomy', points: 4 },
                { label: 'Myopericarditis — Lower NSAID doses; activity restriction 6 months', points: 5 },
            ],
        },
        {
            name: 'preferred-agent',
            label: 'Preferred agent',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '\u2014 Select agent \u2014', points: 0 },
                { label: 'Aspirin', points: 1 },
                { label: 'Ibuprofen', points: 2 },
                { label: 'Naproxen', points: 3 },
                { label: 'Indomethacin', points: 4 },
            ],
        },
        { name: 'creatinine-clearance', label: 'Creatinine clearance', type: 'number', points: 0, unit: 'mL/min' },
        {
            name: 'treatment-phase',
            label: 'Phase of treatment',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '\u2014 Select phase \u2014', points: 0 },
                { label: 'Initial high-dose (weeks 1-2)', points: 1 },
                { label: 'Taper (symptoms resolved AND CRP normalised)', points: 2 },
            ],
        },
        { name: 'gi-risk', label: 'High GI risk', type: 'toggle', points: 1 },
        { name: 'pregnancy-20wk', label: 'Pregnancy \u226520 weeks', type: 'toggle', points: 1 },
        {
            name: 'absolute-contraindication',
            label: 'Active GI bleed, severe HF (NYHA III-IV), or CABG within 30 days',
            type: 'toggle',
            points: 1,
        },
    ],
    results: [],
    thresholdNote: '**Post-MI and Dressler pericarditis require aspirin, not an NSAID** \u2014 ibuprofen and indomethacin impair infarct scar formation and ibuprofen blocks aspirin\u2019s antiplatelet effect. **Do not use any NSAID or high-dose aspirin** with active GI bleeding, CrCl <30 mL/min, severe heart failure (NYHA III-IV), CABG within 30 days, or pregnancy \u226520 weeks (oligohydramnios; ductal closure \u226530 weeks). **Aspirin \u2264100 mg/day has no anti-inflammatory effect** \u2014 a cardiac-dose aspirin does not treat pericarditis. Gastric protection is part of the prescription, not an add-on. Taper on symptom resolution plus CRP normalisation, not on the calendar. Every regimen pairs with colchicine \u2014 the NSAID treats this episode, colchicine is what prevents the next one.',
    citations: [
        'Adler Y, Charron P, Imazio M, et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases. Eur Heart J. 2015;36(42):2921-2964. PMID 26320112. \u2014 source of the aspirin, ibuprofen and indomethacin dose and taper rows.',
        'Imazio M, Brucato A, Cemin R, et al. A randomized trial of colchicine for acute pericarditis (ICAP). N Engl J Med. 2013;369(16):1522-1528. PMID 23992557.',
        'Imazio M, Bobbio M, Cecchi E, et al. Colchicine in addition to conventional therapy for acute pericarditis (COPE). Circulation. 2005;112(13):2012-2016. PMID 16186437.',
        '2025 ACC Concise Clinical Guidance on the evaluation and management of pericarditis. J Am Coll Cardiol. 2025. doi:10.1016/j.jacc.2025.05.023. \u2014 cited for the second-line ladder only (IL-1 antagonists preferred over corticosteroids in the inflammatory phenotype).',
    ],
    computeResult: (values) => {
        const context = Number(values['clinical-context']) || 0;
        const agent = Number(values['preferred-agent']) || 0;
        const phase = Number(values['treatment-phase']) || 0;
        const crcl = Number(values['creatinine-clearance']) || 0;
        const crclKnown = crcl > 0;
        const giRisk = !!values['gi-risk'];
        const pregnant = !!values['pregnancy-20wk'];
        const absContra = !!values['absolute-contraindication'];
        // ---- HARD STOP ----
        if (absContra || pregnant || (crclKnown && crcl < 30)) {
            const reasons = [];
            if (absContra)
                reasons.push('active GI bleed, severe heart failure (NYHA III-IV), or CABG within 30 days');
            if (pregnant)
                reasons.push('pregnancy \u226520 weeks (oligohydramnios risk; ductal closure at \u226530 weeks)');
            if (crclKnown && crcl < 30)
                reasons.push('CrCl ' + crcl + ' mL/min');
            return {
                value: 'NO NSAID',
                label: 'No NSAID or high-dose aspirin',
                description: '**DO NOT USE AN NSAID OR HIGH-DOSE ASPIRIN**\n\n' +
                    '**REASON:** ' + reasons.join('; ') + '\n\n' +
                    '**ALTERNATIVE PATHWAY:**\n' +
                    '\u2022 **Colchicine** \u2014 dose it on its own merits, and check the renal band; see the Colchicine Dosing calculator\n' +
                    '\u2022 **\u00b1 Low-dose prednisone 0.25-0.5 mg/kg/day** if colchicine alone is not enough, with a **very slow taper over 3-6 months**\n' +
                    '\u2022 **Involve cardiology.** Steroid-first pericarditis has a higher recurrence rate, so this is a considered trade-off, not a default\n\n' +
                    '**IF PREGNANT:** low-dose aspirin and prednisone are the usual anti-inflammatory options after 20 weeks; colchicine use in pregnancy needs obstetric input. Do not improvise this alone.\n\n' +
                    '**STILL DO:** gastric protection if any anti-inflammatory is given, and reassess for effusion and tamponade physiology.',
                colorVar: '--color-danger',
            };
        }
        // ---- Input guards ----
        if (context === 0 || agent === 0 || phase === 0) {
            const missing = [];
            if (context === 0)
                missing.push('clinical context');
            if (agent === 0)
                missing.push('preferred agent');
            if (phase === 0)
                missing.push('phase of treatment');
            return {
                value: '\u2014',
                label: 'Enter ' + missing.join(', '),
                description: 'No absolute contraindication triggered on the inputs entered so far. Enter ' +
                    missing.join(', ') +
                    ' to get a regimen.\n\n**SCREENED SO FAR:** active GI bleed, severe heart failure, recent CABG, pregnancy \u226520 weeks and CrCl <30 mL/min. None are present.',
                colorVar: '--color-text-muted',
            };
        }
        const aspirinForced = context === 2 || context === 3;
        const override = aspirinForced && agent !== 1;
        const effectiveAgent = aspirinForced ? 1 : agent;
        const agentNames = { 1: 'Aspirin', 2: 'Ibuprofen', 3: 'Naproxen', 4: 'Indomethacin' };
        const initialDose = {
            1: '**750-1000 mg PO every 8 hours** for 1-2 weeks',
            2: '**600 mg PO every 8 hours** for 1-2 weeks',
            3: '**500 mg PO every 12 hours** for 1-2 weeks',
            4: '**25-50 mg PO every 8 hours** for 1-2 weeks',
        };
        const maxDose = {
            1: '**3000 mg per day**',
            2: '**2400 mg per day** for pericarditis (ESC). The product label permits up to 3200 mg/day for other indications \u2014 ESC\u2019s lower ceiling is the one used here.',
            3: '**1000 mg per day**',
            4: '**150 mg per day**',
        };
        const taperStep = {
            1: 'decrease by **250-500 mg every 1-2 weeks**',
            2: 'decrease by **200-400 mg every 1-2 weeks**',
            3: 'decrease by **250 mg every 1-2 weeks**',
            4: 'decrease by **25 mg every 1-2 weeks**',
        };
        const shortCode = { 1: 'ASA 1 G', 2: 'IBU 600', 3: 'NAP 500', 4: 'INDO 50' };
        const name = agentNames[effectiveAgent];
        let body = '';
        if (override) {
            body +=
                '**AGENT OVERRIDDEN \u2192 ASPIRIN.** You selected ' + agentNames[agent] + ', but ' +
                    (context === 2
                        ? 'in post-MI and Dressler pericarditis non-aspirin NSAIDs impair infarct scar formation, and ibuprofen additionally blocks the antiplatelet effect of aspirin.'
                        : 'this patient is already on aspirin for a vascular indication \u2014 escalate that aspirin to an anti-inflammatory dose rather than layering a second NSAID on top of it.') +
                    ' **Aspirin is the anti-inflammatory of choice here.**\n\n';
        }
        body +=
            '**AGENT:** ' + name + (aspirinForced ? ' \u2014 **required** in this context' : '') + '\n\n';
        if (phase === 2) {
            body +=
                '**PHASE: TAPER.** ' + taperStep[effectiveAgent] + '\n\n' +
                    '**TAPER ONLY IF BOTH ARE TRUE:** symptoms have resolved **and** CRP has normalised. Duration is symptom- and CRP-guided, never calendar-driven. If symptoms recur during the taper, go back to the last effective dose rather than pushing on.\n\n' +
                    '**FULL DOSE FOR REFERENCE:** ' + initialDose[effectiveAgent] + '\n\n';
        }
        else {
            body +=
                '**DOSE:** ' + initialDose[effectiveAgent] + '\n\n' +
                    '**MAX:** ' + maxDose[effectiveAgent] + '\n\n' +
                    '**TAPER (only after symptoms resolve AND CRP normalises):** ' + taperStep[effectiveAgent] + '\n\n';
        }
        if (effectiveAgent === 3) {
            body +=
                '**NAPROXEN PROVENANCE:** naproxen is **not in the ESC 2015 first-line table.** The 500 mg q12h regimen is extrapolated from its general anti-inflammatory dosing, not taken from a pericarditis trial. Aspirin, ibuprofen and indomethacin all have direct guideline dose rows \u2014 prefer one of those if there is no specific reason to use naproxen.\n\n';
        }
        if (context === 5) {
            body +=
                '**MYOPERICARDITIS:** use the lower end of the dose range \u2014 the NSAID is being used for pain, and there is a theoretical concern about NSAIDs in myocardial inflammation. **Activity restriction for 6 months** is the intervention that matters most here.\n\n';
        }
        if (crclKnown && crcl < 60) {
            body +=
                '**RENAL:** CrCl **' + crcl + ' mL/min** \u2014 use the lowest effective dose, **recheck creatinine at 3-5 days**, and prefer aspirin if it is already indicated for another reason.\n\n';
        }
        else if (!crclKnown) {
            body += '**RENAL:** creatinine clearance not entered. Check renal function before a 1-2 week high-dose NSAID course.\n\n';
        }
        body +=
            '**GI PROTECTION:** a PPI for the entire course \u2014 ' +
                (giRisk
                    ? '**mandatory here**, and consider shortening the high-dose phase. High GI risk plus a 1-2 week full-dose NSAID is the combination that bleeds.'
                    : '**required, not optional** (ESC Class I, "with gastric protection").') +
                '\n\n' +
                '**ADD COLCHICINE:** 0.5 mg BID (\u226570 kg) or 0.5 mg once daily (<70 kg). **Colchicine is what prevents recurrence; the NSAID only treats the current episode.** Use the Colchicine Dosing calculator for the renal and interaction adjustments.\n\n' +
                '**NOT ANTI-INFLAMMATORY:** aspirin 81-100 mg/day. A cardiac-dose aspirin does not treat pericarditis \u2014 ESC is explicit about this.\n\n' +
                '**STOP AND REASSESS IF:** fever >38\u00b0C, effusion >20 mm, tamponade physiology, or no response after one week of full-dose therapy.';
        const colorVar = override
            ? '--color-danger'
            : (crclKnown && crcl < 60) || giRisk
                ? '--color-warning'
                : '--color-primary';
        return {
            value: override ? 'USE ASA' : phase === 2 ? 'TAPER' : shortCode[effectiveAgent],
            label: override
                ? 'Aspirin required \u2014 ' + agentNames[agent] + ' is not appropriate here'
                : phase === 2
                    ? name + ' \u2014 taper'
                    : name + ' \u2014 initial high dose',
            description: body,
            colorVar,
        };
    },
};
