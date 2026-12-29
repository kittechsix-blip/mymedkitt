import { TBSA_ADULT_CALCULATOR } from './shared.js';
import { burnSession, mountTbsa, mountFluids } from '../burn-tools/tools.js';
import { dockBurnChrome } from './helpers.js';
export const TBSA_PEDS_CALCULATOR = {
    ...TBSA_ADULT_CALCULATOR, id: 'tbsa-peds', title: 'TBSA Calculator · Pediatric',
    customRender: (container) => {
        if (burnSession.tbsa === null)
            burnSession.mode = 'peds';
        mountTbsa(container, burnSession);
        dockBurnChrome(container);
    },
};
export const PARKLAND_CALCULATOR = {
    id: 'burn-parkland', title: 'Fluid Resuscitation', subtitle: 'Parkland / Dell Seton / Rule of 10s',
    description: 'Uses the TBSA drawn in the burn tool. Review the selected protocol and actual fluid already given.',
    fields: [], results: [], thresholdNote: '', citations: [],
    customRender: (container) => { mountFluids(container, burnSession, 'parkland'); dockBurnChrome(container, true); },
};
export const RULE_OF_10_CALCULATOR = {
    ...PARKLAND_CALCULATOR, id: 'burn-rule-of-10', title: 'Fluid Resuscitation · Rule of 10s',
    customRender: (container) => { mountFluids(container, burnSession, 'rule-of-10'); dockBurnChrome(container, true); },
};
export const DELL_SETON_CALCULATOR = {
    ...PARKLAND_CALCULATOR, id: 'burn-dell-seton', title: 'Fluid Resuscitation · Dell Seton',
    customRender: (container) => { mountFluids(container, burnSession, 'dell-seton'); dockBurnChrome(container, true); },
};
// -------------------------------------------------------------------
// Calculator Registry
// -------------------------------------------------------------------
// AUB TREATMENT CALCULATOR
// -------------------------------------------------------------------
export const HEMORRHOIDS_72H = {
    id: 'hemorrhoids-72h',
    title: 'Thrombosed external hemorrhoid',
    subtitle: '72 h decision • adults',
    description: 'Exclude shock, major bleeding, sepsis and necrosis first. Count from pain onset. Complete the exam before selecting treatment.',
    fields: [
        { name: 'exam', label: 'Exam', type: 'select', points: 0, hideOptionPoints: true, selectOptions: [
                { label: 'Select finding', points: 0 }, { label: 'Focal tender blue verge nodule', points: 1 }, { label: 'Possible abscess or deep infection', points: 2 }, { label: 'Prolapsed mucosa or bleeding', points: 3 }, { label: 'Uncertain, mixed or necrotic lesion', points: 4 },
            ] },
        { name: 'duration', label: 'Time since pain began', type: 'select', points: 0, hideOptionPoints: true, selectOptions: [
                { label: 'Select time', points: 0 }, { label: 'Up to and including 72 h', points: 1 }, { label: 'Over 72 h', points: 2 }, { label: 'Uncertain', points: 3 },
            ] },
        { name: 'pain', label: 'Pain trajectory', type: 'select', points: 0, hideOptionPoints: true, selectOptions: [
                { label: 'Select severity', points: 0 }, { label: 'Persistent severe pain', points: 1 }, { label: 'Tolerable or clearly improving', points: 2 },
            ] },
        { name: 'context', label: 'Bedside eligibility', description: 'Review anticoagulation, coagulopathy, pregnancy, immune compromise, Crohn disease, exposure and follow-up.', type: 'select', points: 0, hideOptionPoints: true, selectOptions: [
                { label: 'Select context', points: 0 }, { label: 'Low risk, trained and equipped', points: 1 }, { label: 'Risk, limited resources or uncertainty', points: 2 },
            ] },
    ],
    results: [],
    thresholdNote: '72 hours is a practical window. Clinical findings, pain trajectory and patient preference guide management.',
    citations: ['Tarasconi A, et al. Anorectal emergencies: WSES-AAST guidelines. World J Emerg Surg. 2021;16:48. PMC8447593.', 'Picciariello A, et al. Management and treatment of external hemorrhoidal thrombosis. Front Surg. 2022;9:898850. PMC9110961.', 'Zuber TJ. Hemorrhoidectomy for thrombosed external hemorrhoids. Am Fam Physician. 2002;65(8):1629-1632.', 'Hawkins AT, et al. ASCRS hemorrhoid guideline. Dis Colon Rectum. 2024. PMID 38294832 (text not reviewed).'],
    computeResult: ({ exam, duration, pain, context }) => {
        const result = (value, description, colorVar = '--color-warning') => ({ value, label: 'Next step', description, colorVar });
        if (exam === 2)
            return result('Assess for abscess', 'Arrange prompt drainage evaluation. Assess for sepsis and deep infection.', '--color-danger');
        if (exam === 3)
            return result('Assess bleeding and viability', 'Urgent surgical review for painful irreducible or ischemic prolapse. Investigate bleeding independently.');
        if (exam === 4)
            return result('Urgent surgical review', 'Defer bedside excision. Escalate necrosis immediately.', '--color-danger');
        if (exam !== 1)
            return result('Check the lesion', 'Select an exam finding. Exclude emergencies first.');
        if (pain === 1 && (duration === 2 || duration === 3))
            return result('Reassess now', 'Defer bedside excision. Exclude abscess, ischemia or necrosis and seek urgent surgical input.', '--color-danger');
        if (context === 2)
            return result('Defer bedside excision', 'Seek specialist input for risk or uncertainty.');
        if (context !== 1 || ![1, 2, 3].includes(duration) || ![1, 2].includes(pain))
            return result('Complete assessment', 'Select time since onset, pain trajectory and eligibility.');
        if (pain === 2)
            return result('Conservative care', 'Stool softening, sitz baths and nonopioid analgesia. Reassess worsening pain.', '--color-primary');
        return result('Offer elliptical excision', 'If the patient consents, excise the focal thrombosed plexus under local anesthesia. Avoid simple incision. Conservative care remains an option.', '--color-primary');
    },
};
// -------------------------------------------------------------------
// HF Acid Burns Treatment Protocol
// -------------------------------------------------------------------
export const HF_TREATMENT_CALCULATOR = {
    id: 'hf-treatment',
    title: 'HF Acid Burns: Treatment Protocol',
    subtitle: 'Step-by-step calcium gluconate dosing & mixing',
    description: 'Hydrofluoric acid burn treatment ladder with exact calcium gluconate dosing, mixing instructions, and systemic monitoring requirements.',
    results: [],
    thresholdNote: '',
    citations: [
        'CDC NIOSH. Hydrogen Fluoride/Hydrofluoric Acid: Systemic Agent. Emergency Response Card 29750030.',
        'NPIS. Emergency treatment of hydrofluoric acid (HF) burns and injury. 2021.',
        'Bertolini JC. Hydrofluoric acid: a review of toxicity. J Emerg Med. 1992;10(2):163-8.',
    ],
    fields: [
        {
            name: 'burn-size',
            label: 'Burn surface area',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Small (<25 cm²)', points: 1 },
                { label: 'Large (≥25 cm²)', points: 2 },
            ],
        },
        {
            name: 'hf-concentration',
            label: 'HF concentration',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '>50% (immediate pain)', points: 3 },
                { label: '20-50% (delayed 1-8h)', points: 2 },
                { label: '<20% (delayed up to 24h)', points: 1 },
            ],
        },
        {
            name: 'systemic-risk',
            label: 'Systemic toxicity risk',
            type: 'toggle',
            points: 1,
            description: 'Burns >25 cm² OR >50% HF concentration',
        },
    ],
    computeResult: (values) => {
        const burnSize = values['burn-size'] || 1;
        const concentration = values['hf-concentration'] || 1;
        const systemicRisk = values['systemic-risk'] || 0;
        // Treatment protocol - all patients get the same ladder, but systemic monitoring varies
        const protocol = [
            '**STEP 1: Immediate Decontamination**',
            '• Remove all contaminated clothing',
            '• Irrigate with copious water or saline × 15-30 minutes',
            '• Continue irrigation until calcium therapy available',
            '',
            '**STEP 2: Topical Calcium Gluconate 2.5% Gel**',
            '• Apply liberally to burn and surrounding area',
            '• Massage into skin with gloved hand × 15-30 minutes',
            '• Reapply every 15-30 minutes until pain relief',
            '',
            '**Mixing Instructions for 2.5% Gel:**',
            '• Option A: 3.5g calcium gluconate powder + 150 mL water-soluble lubricant (K-Y Jelly)',
            '• Option B: 1 ampule 10% calcium gluconate (10 mL) + 30 mL K-Y Jelly',
            '',
            '**STEP 3: Subcutaneous/Intradermal Injection**',
            '• Indication: Pain persists despite topical therapy',
            '• **Dose: 0.5 mL per cm² of affected skin**',
            '• Dilute 10% calcium gluconate to 5% with sterile saline (1:1)',
            '• Use 27-30 gauge needle',
            '• Maximum 0.5 mL per injection site',
            '• May repeat if pain recurs',
            '',
            '**STEP 4: Intra-Arterial Calcium (Hand/Digit Burns)**',
            '• Indication: Unresponsive to topical + subcutaneous',
            '• **Dose: 10 mL of 10% calcium gluconate in 40 mL NS**',
            '• Infuse via radial artery catheter over 4 hours',
            '• Requires vascular surgery or interventional radiology',
            '• Monitor for arterial spasm, compartment syndrome',
            '',
            '**STEP 5: Surgical Debridement**',
            '• Indication: All above measures fail',
            '• Excision of necrotic tissue',
            '• Burn surgery consultation',
        ];
        const systemicMonitoring = systemicRisk === 1 ? [
            '',
            '⚠️ **SYSTEMIC TOXICITY MONITORING REQUIRED**',
            '',
            '**Indications for systemic monitoring:**',
            '• Burns >25 cm² (size of patient\'s palm)',
            '• HF concentration >50%',
            '• Any signs of systemic toxicity',
            '',
            '**Monitoring protocol:**',
            '• Continuous cardiac telemetry',
            '• Serial ECG — watch for QT prolongation, widened QRS, bradycardia',
            '• Labs q2-4h: Ca, Mg, K, iCa',
            '• Treat hypocalcemia: calcium gluconate 10% IV 10-20 mL over 10 min',
            '• Treat hypomagnesemia: magnesium sulfate 2g IV',
            '• Treat hyperkalemia per standard protocol',
            '',
            '**Cardiac arrest risk:** Fluoride binds calcium/magnesium → severe electrolyte disturbances. Cardiac arrest from hypocalcemia, hyperkalemia, or dysrhythmia is the most common cause of death.',
        ] : [
            '',
            '✓ **Small burn, low systemic risk**',
            '• Outpatient management possible if pain controlled with topical therapy',
            '• Return precautions: worsening pain, paresthesias, weakness',
            '• Recheck in 24-48h to assess burn depth progression',
        ];
        const eyeProtocol = [
            '',
            '**EYE EXPOSURE (if applicable):**',
            '• Immediate irrigation with water or saline × 30 minutes',
            '• Follow with 1% calcium gluconate solution via Morgan lens × 20 min',
            '• **Mixing 1% solution:** 10 mL of 10% calcium gluconate + 90 mL sterile saline',
            '• Ophthalmology consult for slit lamp exam',
        ];
        const inhalationProtocol = [
            '',
            '**INHALATION EXPOSURE (if applicable):**',
            '• 100% O₂ via non-rebreather',
            '• Nebulized 2.5% calcium gluconate solution',
            '• **Mixing nebulizer solution:** 10 mL of 10% calcium gluconate + 30 mL sterile saline',
            '• Continuous monitoring for airway edema',
            '• Early intubation if stridor or respiratory distress',
        ];
        const fullProtocol = [
            ...protocol,
            ...systemicMonitoring,
            ...eyeProtocol,
            ...inhalationProtocol,
        ].join('\n');
        let colorVar = '--color-moderate';
        let riskLabel = 'Local Burn';
        if (systemicRisk === 1 || concentration === 3) {
            colorVar = '--color-critical';
            riskLabel = 'High Systemic Risk';
        }
        else if (burnSize === 2 || concentration === 2) {
            colorVar = '--color-severe';
            riskLabel = 'Moderate Risk';
        }
        return {
            value: riskLabel,
            label: 'HF Burn Protocol',
            description: fullProtocol,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// ABC Score Calculator — MTP Prediction
// -------------------------------------------------------------------
export const ABC_SCORE_CALCULATOR = {
    id: 'abc-score',
    title: 'ABC Score',
    subtitle: 'Assessment of Blood Consumption — MTP Prediction',
    description: 'The ABC Score predicts the need for massive transfusion in trauma patients. Each present variable scores 1 point. Score ≥2 indicates high likelihood of MTP need.',
    fields: [
        { name: 'mechanism', label: 'Penetrating mechanism', type: 'toggle', points: 1, description: 'Gunshot, stab, or impalement injury' },
        { name: 'sbp', label: 'Systolic BP ≤90 mmHg', type: 'toggle', points: 1, description: 'On ED arrival' },
        { name: 'hr', label: 'Heart rate ≥120 bpm', type: 'toggle', points: 1, description: 'On ED arrival' },
        { name: 'fast', label: 'Positive FAST exam', type: 'toggle', points: 1, description: 'Free fluid on bedside ultrasound' },
    ],
    results: [
        { min: -Infinity, max: 1, label: 'Score 0', risk: 'Low Risk', mortality: 'MTP unlikely (<5% probability)', colorVar: '--color-primary' },
        { min: 1, max: 2, label: 'Score 1', risk: 'Low-Moderate Risk', mortality: 'MTP ~10-15% probability', colorVar: '--color-primary' },
        { min: 2, max: 3, label: 'Score 2', risk: 'High Risk', mortality: 'MTP ~40-50% probability — Consider activation', colorVar: '--color-warning' },
        { min: 3, max: 4, label: 'Score 3', risk: 'Very High Risk', mortality: 'MTP ~70% probability — Activate MTP', colorVar: '--color-danger' },
        { min: 4, max: Infinity, label: 'Score 4', risk: 'Highest Risk', mortality: 'MTP >85% probability — Immediate MTP activation', colorVar: '--color-danger' },
    ],
    thresholdNote: 'ABC Score ≥2: Sensitivity 75%, Specificity 86% for MTP need. Activate MTP early — do not wait for lab confirmation of coagulopathy.',
    citations: [
        'Nunez TC, et al. Early prediction of massive transfusion in trauma: simple as ABC. J Trauma. 2009;66(2):346-352.',
        'Cotton BA, et al. Multicenter validation of a simplified score to predict massive transfusion. J Trauma. 2010;69 Suppl 1:S33-39.',
    ],
};
// -------------------------------------------------------------------
// MTP Component Calculator
// -------------------------------------------------------------------
export const MTP_COMPONENT_CALCULATOR = {
    id: 'mtp-component',
    title: 'MTP Component Calculator',
    subtitle: '1:1:1 Ratio — Blood Product Calculation',
    description: 'Calculates the corresponding FFP and platelet units needed to maintain 1:1:1 ratio based on pRBC units given. Standard MTP cooler contains 6 pRBC : 6 FFP : 1 apheresis platelet.',
    fields: [
        {
            name: 'prbc-units',
            label: 'pRBC Units to Transfuse',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'units',
            description: 'Number of packed red blood cell units',
        },
    ],
    results: [],
    thresholdNote: 'PROPPR Trial: 1:1:1 ratio improved hemostasis and reduced death from exsanguination vs 1:1:2. Each apheresis platelet = ~6 random donor units.',
    citations: [
        'Holcomb JB, et al. PROPPR: Transfusion of plasma, platelets, and red blood cells in a 1:1:1 ratio. JAMA. 2015;313(5):471-482.',
        'Cannon JW, et al. Damage Control Resuscitation (EAST Guidelines). J Trauma. 2017;82(3):605-617.',
    ],
    computeResult: (values) => {
        const prbc = values['prbc-units'] || 0;
        if (prbc <= 0) {
            return {
                value: '--',
                label: 'Enter pRBC units',
                description: 'Enter the number of pRBC units to calculate corresponding FFP and platelets for 1:1:1 ratio.',
                colorVar: '--color-text-muted',
            };
        }
        const ffp = prbc; // 1:1 ratio
        const apheresisPlatelets = Math.ceil(prbc / 6); // 1 apheresis per 6 pRBC
        const randomDonorPlatelets = prbc; // Alternative: 6-pack per 6 pRBC = 1:1
        const calciumGrams = Math.ceil(prbc / 4); // 1g CaCl per 4 units
        const caGluconateGrams = calciumGrams * 3; // 3g Ca gluconate = 1g CaCl
        return {
            value: `${prbc}:${ffp}:${apheresisPlatelets}`,
            label: 'pRBC : FFP : Apheresis Platelets',
            description: `**For ${prbc} units pRBCs (1:1:1 ratio):**\n\n• **FFP:** ${ffp} units\n• **Platelets:** ${apheresisPlatelets} apheresis unit(s) OR ${randomDonorPlatelets} random donor units\n\n**Calcium replacement:**\n• CaCl: ${calciumGrams} gram(s) IV (central line)\n• Ca gluconate: ${caGluconateGrams} gram(s) IV (peripheral OK)\n\n**Standard MTP coolers:**\n• ${Math.ceil(prbc / 6)} cooler(s) needed\n• Each cooler: 6 pRBC + 6 FFP + 1 apheresis platelet`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Calcium Replacement Calculator
// -------------------------------------------------------------------
export const CALCIUM_REPLACEMENT_CALCULATOR = {
    id: 'calcium-replacement',
    title: 'Calcium Replacement Calculator',
    subtitle: 'MTP — Citrate-Induced Hypocalcemia',
    description: 'Calculates calcium replacement needed during massive transfusion. Blood products contain citrate anticoagulant which chelates ionized calcium.',
    fields: [
        {
            name: 'units-transfused',
            label: 'Total Blood Product Units',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'units',
            description: 'Total pRBCs + FFP units transfused',
        },
        {
            name: 'access',
            label: 'IV Access Type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Central line — CaCl preferred', points: 1 },
                { label: 'Peripheral IV — Ca gluconate only', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Target iCa >1.0 mmol/L (ideally >1.1). Check iCa with each ABG during MTP. CaCl provides 3× more elemental calcium than Ca gluconate.',
    citations: [
        'Ho KM, Leonard AD. Concentration-dependent effect of hypocalcaemia on mortality in critical bleeding requiring massive transfusion. Anaesth Intensive Care. 2011;39(1):46-54.',
        'Giancarelli A, et al. Hypocalcemia in trauma patients receiving massive transfusion. J Surg Res. 2016;202(1):182-187.',
    ],
    computeResult: (values) => {
        const units = values['units-transfused'] || 0;
        const access = values['access'] || 1;
        if (units <= 0) {
            return {
                value: '--',
                label: 'Enter units transfused',
                description: 'Enter total blood product units to calculate calcium replacement.',
                colorVar: '--color-text-muted',
            };
        }
        const cacl = Math.ceil(units / 4); // 1g CaCl per 4 units
        const caGluconate = cacl * 3; // 3g Ca gluconate = 1g CaCl (same elemental Ca)
        if (access === 1) {
            return {
                value: `CaCl ${cacl}g`,
                label: 'Calcium Chloride (Central Line)',
                description: `**For ${units} blood product units:**\n\n• **Calcium Chloride:** ${cacl} gram(s) IV over 10-20 min\n  - Contains ~270 mg elemental Ca per gram\n  - **CENTRAL LINE REQUIRED** (severe tissue necrosis if extravasation)\n\n**Monitoring:**\n• Check iCa with each ABG\n• Target iCa >1.0 mmol/L (ideally >1.1)\n• Signs of hypocalcemia: QT prolongation, hypotension, tetany\n\n**Alternative:** ${caGluconate}g Ca gluconate IV (peripheral OK)`,
                colorVar: '--color-primary',
            };
        }
        else {
            return {
                value: `Ca Gluc ${caGluconate}g`,
                label: 'Calcium Gluconate (Peripheral OK)',
                description: `**For ${units} blood product units:**\n\n• **Calcium Gluconate:** ${caGluconate} gram(s) IV over 10-20 min\n  - Contains ~90 mg elemental Ca per gram\n  - Safe for peripheral IV administration\n  - Each gram = 10 mL of 10% solution\n\n**Why 3× the CaCl dose?**\nCa gluconate provides 1/3 the elemental calcium per gram.\n${caGluconate}g Ca gluconate ≈ ${cacl}g CaCl\n\n**Monitoring:**\n• Check iCa with each ABG\n• Target iCa >1.0 mmol/L (ideally >1.1)\n\n**If central access available:** ${cacl}g CaCl is more efficient`,
                colorVar: '--color-primary',
            };
        }
    },
};
// -------------------------------------------------------------------
// TEG/ROTEM Interpreter Calculator
// -------------------------------------------------------------------
export const TEG_INTERPRETER_CALCULATOR = {
    id: 'teg-interpreter',
    title: 'TEG/ROTEM Interpreter',
    subtitle: 'Goal-Directed Transfusion — Viscoelastic Assay',
    description: 'Interprets TEG (thromboelastography) or ROTEM parameters and recommends specific blood product therapy. Select the abnormalities present.',
    fields: [
        { name: 'r-time', label: 'R-time (TEG) or CT (ROTEM) prolonged', type: 'toggle', points: 1, description: 'R >10 min or CT >79 sec — delayed clot initiation' },
        { name: 'k-time', label: 'K-time/alpha angle abnormal', type: 'toggle', points: 2, description: 'K >3 min or low alpha angle — poor fibrin polymerization' },
        { name: 'ma-low', label: 'MA (TEG) or MCF (ROTEM) low', type: 'toggle', points: 4, description: 'MA <50 mm or MCF <50 mm — weak clot strength' },
        { name: 'ly30', label: 'LY30 (TEG) or ML (ROTEM) elevated', type: 'toggle', points: 8, description: 'LY30 >3% or ML >15% — hyperfibrinolysis' },
    ],
    results: [],
    thresholdNote: 'TEG/ROTEM results guide specific component therapy. Multiple abnormalities are common in massive hemorrhage.',
    citations: [
        'Gonzalez E, et al. Goal-directed hemostatic resuscitation of trauma-induced coagulopathy. Ann Surg. 2016;263(6):1051-1059.',
        'Baksaas-Aasen K, et al. ITACTIC: Viscoelastic haemostatic assay augmented protocols for major trauma haemorrhage. Intensive Care Med. 2021;47(1):49-59.',
    ],
    computeResult: (values) => {
        const rProlonged = values['r-time'] === 1;
        const kAbnormal = values['k-time'] === 2;
        const maLow = values['ma-low'] === 4;
        const ly30High = values['ly30'] === 8;
        const recommendations = [];
        const abnormalities = [];
        if (rProlonged) {
            abnormalities.push('R-time/CT prolonged');
            recommendations.push('• **FFP 10-15 mL/kg** — factor deficiency impairing clot initiation');
        }
        if (kAbnormal) {
            abnormalities.push('K-time/alpha angle abnormal');
            recommendations.push('• **Cryoprecipitate 10 units** — low fibrinogen (target >150-200 mg/dL)');
        }
        if (maLow) {
            abnormalities.push('MA/MCF low');
            recommendations.push('• **Platelets 1 apheresis unit** — platelet contribution to clot is inadequate');
        }
        if (ly30High) {
            abnormalities.push('LY30/ML elevated');
            recommendations.push('• **TXA 1g IV now** — hyperfibrinolysis, clot is breaking down');
        }
        if (recommendations.length === 0) {
            return {
                value: 'NORMAL',
                label: 'No TEG/ROTEM Abnormalities Selected',
                description: '**If all parameters are normal:**\n\nCoagulation cascade is functional. Continue current resuscitation.\n\n**If still bleeding with normal TEG/ROTEM:**\n• Surgical/procedural bleeding source\n• Platelet dysfunction (hypothermia, uremia)\n• Consider DDAVP 0.3 mcg/kg for platelet function\n• Rewarm patient (target >36°C)',
                colorVar: '--color-primary',
            };
        }
        const abnormCount = recommendations.length;
        const colorVar = abnormCount >= 3 ? '--color-danger' : abnormCount >= 2 ? '--color-warning' : '--color-warning';
        return {
            value: `${abnormCount} ABNORMAL`,
            label: abnormalities.join(' | '),
            description: `**Abnormalities detected:**\n${abnormalities.map(a => `• ${a}`).join('\n')}\n\n**Recommended treatment:**\n${recommendations.join('\n')}\n\n**Repeat TEG/ROTEM:**\n• Every 30-60 min during active MTP\n• After each round of product administration\n• Until bleeding controlled and values normalized`,
            colorVar,
        };
    },
};
// -------------------------------------------------------------------
// Emergency Blood Selection Tool
// -------------------------------------------------------------------
export const EMERGENCY_BLOOD_SELECTION_CALCULATOR = {
    id: 'emergency-blood-selection',
    title: 'Emergency Blood Selection',
    subtitle: 'ABO/Rh Compatibility — Product Selection',
    description: 'Recommends appropriate emergency release blood products based on patient sex, age, and Rh status. Helps conserve scarce O-negative blood.',
    fields: [
        {
            name: 'sex',
            label: 'Patient Sex',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Female', points: 1 },
                { label: 'Male', points: 2 },
            ],
        },
        {
            name: 'age',
            label: 'Age Group',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Childbearing potential (<50 years)', points: 10 },
                { label: 'Post-menopausal / ≥50 years', points: 20 },
                { label: 'Pediatric (<18 years)', points: 30 },
            ],
        },
        {
            name: 'rh-known',
            label: 'Rh Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Unknown', points: 0 },
                { label: 'Rh-positive confirmed', points: 100 },
                { label: 'Rh-negative confirmed', points: 200 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'O-negative blood is scarce (~7% of population). Use judiciously. Switch to type-specific blood when ABO/Rh confirmed (~10-15 min).',
    citations: [
        'AABB Technical Manual. 20th ed. Bethesda, MD: AABB; 2020.',
        'Cid J, Lozano M, Klein HG. Rh immunoglobulin: indications, dosing, and mechanism of action. Transfusion. 2017;57(6):1399-1408.',
    ],
    computeResult: (values) => {
        const sex = values['sex'] || 0;
        const age = values['age'] || 0;
        const rhKnown = values['rh-known'] || 0;
        if (sex === 0 || age === 0) {
            return {
                value: '--',
                label: 'Enter patient information',
                description: 'Select sex, age group, and Rh status (if known) to get blood product recommendations.',
                colorVar: '--color-text-muted',
            };
        }
        const isFemale = sex === 1;
        const isChildbearing = age === 10;
        const isPediatric = age === 30;
        const rhPositive = rhKnown === 100;
        const rhNegative = rhKnown === 200;
        let rbcRec;
        let rbcRationale;
        // Decision logic
        if (rhPositive) {
            rbcRec = 'O-POSITIVE pRBCs';
            rbcRationale = 'Rh-positive confirmed — no risk of alloimmunization to D antigen.';
        }
        else if (rhNegative) {
            rbcRec = 'O-NEGATIVE pRBCs';
            rbcRationale = 'Rh-negative confirmed — must use Rh-negative products.';
        }
        else if (isFemale && isChildbearing) {
            rbcRec = 'O-NEGATIVE pRBCs';
            rbcRationale = 'Female of childbearing age with unknown Rh — use O-negative to prevent D alloimmunization and hemolytic disease of fetus in future pregnancies.';
        }
        else if (isPediatric) {
            rbcRec = 'O-NEGATIVE pRBCs';
            rbcRationale = 'Pediatric patient with unknown Rh — use O-negative until typing available.';
            if (isFemale) {
                rbcRationale += ' Especially important for females with future pregnancy potential.';
            }
        }
        else {
            // Male or postmenopausal female with unknown Rh
            rbcRec = 'O-POSITIVE pRBCs';
            rbcRationale = isFemale
                ? 'Post-menopausal female — Rh sensitization not a concern for future pregnancy. O-positive conserves O-negative supply.'
                : 'Male patient — Rh sensitization has no clinical consequence. O-positive conserves O-negative supply.';
        }
        // RhoGAM consideration
        const needsRhogam = isFemale && isChildbearing && !rhNegative && !rhPositive;
        const rhogamNote = needsRhogam
            ? `\n\n**RhoGAM consideration:**\nIf this patient is later confirmed Rh-negative and received Rh-positive products, give RhoGAM 300 mcg IM per 15 mL Rh-positive RBCs received (within 72 hours).`
            : '';
        return {
            value: rbcRec.includes('NEGATIVE') ? 'O-NEG' : 'O-POS',
            label: rbcRec,
            description: `**Recommended pRBCs:** ${rbcRec}\n\n**Rationale:** ${rbcRationale}\n\n**Plasma:** AB plasma (universal donor — no anti-A or anti-B antibodies)\n\n**Platelets:** ABO-matched preferred but not required. Rh-match for Rh-negative females of childbearing age.\n\n**Switch to type-specific:** As soon as ABO/Rh typing completed (~10-15 min). Fully crossmatched blood takes ~45-60 min — not practical for MTP.${rhogamNote}`,
            colorVar: rbcRec.includes('NEGATIVE') ? '--color-warning' : '--color-primary',
        };
    },
};
// =====================================================================
// CERVICAL SPINE INJURY CALCULATORS
// =====================================================================
export const CSPINE_CCR_CALCULATOR = {
    id: 'cspine-ccr',
    title: 'Canadian C-Spine Rule',
    subtitle: 'Clinical clearance decision',
    description: 'The Canadian C-Spine Rule (CCR) determines whether cervical spine imaging is required. Sensitivity 99-100%, more sensitive than NEXUS.',
    fields: [
        {
            name: 'high-risk',
            label: 'Any HIGH-RISK factor?',
            type: 'select',
            points: 0,
            description: 'Age ≥65, dangerous mechanism, paresthesias',
            selectOptions: [
                { label: 'No high-risk factors', points: 0 },
                { label: 'Yes — age ≥65 years', points: 1 },
                { label: 'Yes — dangerous mechanism', points: 1 },
                { label: 'Yes — paresthesias in extremities', points: 1 },
            ],
        },
        {
            name: 'low-risk',
            label: 'Any LOW-RISK factor allowing ROM assessment?',
            type: 'select',
            points: 0,
            description: 'Simple rear-end MVC, sitting in ED, ambulatory, delayed pain onset, no midline tenderness',
            selectOptions: [
                { label: 'No — no low-risk factors', points: 0 },
                { label: 'Yes — low-risk factor present', points: 1 },
            ],
        },
        {
            name: 'rom',
            label: 'Can actively rotate neck 45° L and R?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not assessed', points: 0 },
                { label: 'Yes — full ROM 45° both directions', points: 1 },
                { label: 'No — unable to rotate 45°', points: 2 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'CCR sensitivity 99-100% — preferred over NEXUS. CCR includes mechanism and works in intoxicated alert patients.',
    citations: [
        'Stiell IG, et al. JAMA. 2001;286(15):1841-8.',
        'Stiell IG, et al. NEJM. 2003;349(26):2510-8.',
    ],
    computeResult: (values) => {
        const highRisk = values['high-risk'] || 0;
        const lowRisk = values['low-risk'] || 0;
        const rom = values['rom'] || 0;
        if (highRisk >= 1) {
            return {
                value: 'IMAGE',
                label: 'HIGH-RISK — Imaging required',
                description: '**Imaging Required**\n\nHigh-risk factor present:\n• Age ≥65 years, OR\n• Dangerous mechanism, OR\n• Paresthesias in extremities\n\n→ **Order CT C-spine** (occiput to T1)',
                colorVar: '--color-danger',
            };
        }
        if (lowRisk === 0) {
            return {
                value: 'IMAGE',
                label: 'No low-risk factors — Imaging required',
                description: '**Imaging Required**\n\nNo low-risk factors present to allow clinical clearance.\n\n→ **Order CT C-spine**',
                colorVar: '--color-warning',
            };
        }
        // Low-risk present, check ROM
        if (rom === 0) {
            return {
                value: 'ROM',
                label: 'Assess range of motion',
                description: '**Low-risk factors present**\n\nPatient can attempt active ROM:\n• Actively rotate neck 45° LEFT\n• Actively rotate neck 45° RIGHT\n\n⚠️ Patient must perform this actively.',
                colorVar: '--color-primary',
            };
        }
        if (rom === 1) {
            return {
                value: 'CLEAR',
                label: 'CLEARED — No imaging required',
                description: '**C-Spine Clinically Cleared**\n\n✅ No high-risk factors\n✅ Low-risk factor present\n✅ Full active ROM\n\n→ Remove collar\n→ Discharge with precautions',
                colorVar: '--color-success',
            };
        }
        return {
            value: 'IMAGE',
            label: 'Unable to rotate — Imaging required',
            description: '**Imaging Required**\n\nUnable to actively rotate neck 45° in both directions.\n\n→ **Order CT C-spine**',
            colorVar: '--color-warning',
        };
    },
};
export const CSPINE_NEXUS_CALCULATOR = {
    id: 'cspine-nexus',
    title: 'NEXUS Criteria',
    subtitle: 'C-spine clinical clearance',
    description: 'NEXUS Low-Risk Criteria for cervical spine clearance. ALL 5 criteria must be met to clear clinically. Sensitivity 90.7% vs 99.4% for CCR in the head-to-head study (Stiell 2003).',
    fields: [
        {
            name: 'tenderness',
            label: 'Midline cervical tenderness?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No midline tenderness', points: 0 },
                { label: 'Yes — midline tenderness present', points: 1 },
            ],
        },
        {
            name: 'neuro',
            label: 'Focal neurologic deficit?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No focal deficit', points: 0 },
                { label: 'Yes — focal deficit present', points: 1 },
            ],
        },
        {
            name: 'alertness',
            label: 'Altered alertness?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal alertness', points: 0 },
                { label: 'Yes — altered alertness', points: 1 },
            ],
        },
        {
            name: 'intoxication',
            label: 'Intoxication?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not intoxicated', points: 0 },
                { label: 'Yes — intoxicated', points: 1 },
            ],
        },
        {
            name: 'distraction',
            label: 'Painful distracting injury?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No distracting injury', points: 0 },
                { label: 'Yes — painful distracting injury', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'All 5 criteria must be met (score = 0) to clear clinically. NEXUS sensitivity 90.7% vs 99.4% for CCR in the head-to-head study (Stiell 2003) — consider CCR for higher sensitivity.',
    citations: [
        'Hoffman JR, et al. NEJM. 2000;343(2):94-9.',
        'Stiell IG, et al. The Canadian C-spine rule versus the NEXUS low-risk criteria in patients with trauma. N Engl J Med. 2003;349(26):2510-8.',
    ],
    computeResult: (values) => {
        const score = Object.values(values).reduce((sum, v) => sum + (v || 0), 0);
        if (score === 0) {
            return {
                value: 'CLEAR',
                label: 'All criteria met — Clinical clearance',
                description: '**C-Spine Clinically Cleared by NEXUS**\n\n✅ No midline tenderness\n✅ No focal neurologic deficit\n✅ Normal alertness\n✅ Not intoxicated\n✅ No distracting injury\n\n→ Remove collar\n→ Discharge with precautions\n\n⚠️ Note: NEXUS sensitivity 94% — less sensitive than CCR (99%)',
                colorVar: '--color-success',
            };
        }
        return {
            value: 'IMAGE',
            label: `${score} criterion/criteria not met — Imaging required`,
            description: '**Imaging Required**\n\nOne or more NEXUS criteria not met.\n\n→ **Order CT C-spine** (occiput to T1)',
            colorVar: '--color-warning',
        };
    },
};
export const CSPINE_SLIC_CALCULATOR = {
    id: 'cspine-slic',
    title: 'SLIC Score',
    subtitle: 'Subaxial Injury Classification',
    description: 'Subaxial Cervical Spine Injury Classification (SLIC) score guides surgical vs conservative management for C3-C7 injuries.',
    fields: [
        {
            name: 'morphology',
            label: 'Injury morphology',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No abnormality', points: 0 },
                { label: 'Compression fracture', points: 1 },
                { label: 'Burst fracture', points: 2 },
                { label: 'Distraction', points: 3 },
                { label: 'Rotation/Translation', points: 4 },
            ],
        },
        {
            name: 'dlc',
            label: 'Disco-ligamentous complex (DLC)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Intact', points: 0 },
                { label: 'Indeterminate', points: 1 },
                { label: 'Disrupted', points: 2 },
            ],
        },
        {
            name: 'neuro',
            label: 'Neurologic status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Intact', points: 0 },
                { label: 'Root injury', points: 1 },
                { label: 'Complete cord injury', points: 2 },
                { label: 'Incomplete cord injury', points: 3 },
            ],
        },
        {
            name: 'compression',
            label: 'Continuous cord compression?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No', points: 0 },
                { label: 'Yes — with neuro deficit', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Score 1-3: Conservative. Score 4: Surgeon discretion. Score ≥5: Surgical.',
    citations: [
        'Vaccaro AR, et al. Spine. 2007;32(21):2365-74.',
    ],
    computeResult: (values) => {
        const score = Object.values(values).reduce((sum, v) => sum + (v || 0), 0);
        if (score >= 5) {
            return {
                value: score.toString(),
                label: 'SLIC ≥5 — Surgical stabilization',
                description: `**SLIC Score: ${score}**\n\n🔴 **Surgical stabilization recommended**\n\n→ Consult spine surgery urgently\n→ Maintain collar immobilization\n→ Monitor neuro status closely`,
                colorVar: '--color-danger',
            };
        }
        if (score === 4) {
            return {
                value: score.toString(),
                label: 'SLIC 4 — Surgeon discretion',
                description: `**SLIC Score: ${score}**\n\n⚠️ **Management at surgeon discretion**\n\nConsider:\n• Patient factors (age, comorbidities)\n• Specific injury pattern\n• MRI findings\n\n→ Consult spine surgery`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: score.toString(),
            label: 'SLIC 1-3 — Conservative management',
            description: `**SLIC Score: ${score}**\n\n✅ **Conservative management appropriate**\n\n→ Rigid cervical collar\n→ Follow-up imaging\n→ Spine surgery follow-up`,
            colorVar: '--color-primary',
        };
    },
};
export const CSPINE_ODONTOID_CALCULATOR = {
    id: 'cspine-odontoid-class',
    title: 'Odontoid Classification',
    subtitle: 'Anderson-D\'Alonzo types',
    description: 'Classification and management of odontoid (dens) fractures based on Anderson-D\'Alonzo system.',
    fields: [
        {
            name: 'type',
            label: 'Fracture type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Type I — tip avulsion', points: 1 },
                { label: 'Type II — base of dens', points: 2 },
                { label: 'Type IIA — comminuted base', points: 3 },
                { label: 'Type III — extends into C2 body', points: 4 },
            ],
        },
        {
            name: 'displacement',
            label: 'Displacement (Type II)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not applicable / minimal', points: 0 },
                { label: '<5mm displacement', points: 0 },
                { label: '≥5mm displacement', points: 1 },
            ],
        },
        {
            name: 'age',
            label: 'Patient age',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '<65 years', points: 0 },
                { label: '≥65 years', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Type II is most common and has highest nonunion rate. Elderly patients have worse outcomes.',
    citations: [
        'Anderson LD, D\'Alonzo RT. J Bone Joint Surg Am. 1974;56(8):1663-74.',
    ],
    computeResult: (values) => {
        const type = values['type'] || 0;
        const displacement = values['displacement'] || 0;
        const age = values['age'] || 0;
        if (type === 1) {
            return {
                value: 'TYPE I',
                label: 'Type I — Tip avulsion — Usually stable',
                description: '**Type I Odontoid Fracture**\n\nAvulsion fracture above the transverse ligament.\n\n**Treatment:**\nRigid cervical collar\n\n**Prognosis:**\nGenerally stable, good healing',
                colorVar: '--color-primary',
            };
        }
        if (type === 2) {
            let rec = '**Type II Odontoid Fracture**\n\nFracture through the base of the dens.\n\n**Most common type — highest nonunion rate**\n\n';
            if (displacement === 1 || age === 1) {
                rec += '**Surgical fixation recommended:**\n';
                if (displacement === 1)
                    rec += '• Displacement ≥5mm\n';
                if (age === 1)
                    rec += '• Age ≥65 (22% mortality at 2 years in elderly)\n';
                return {
                    value: 'TYPE II',
                    label: 'Type II — Surgery likely indicated',
                    description: rec + '\n**Options:**\n• Anterior odontoid screw\n• Posterior C1-C2 fusion',
                    colorVar: '--color-danger',
                };
            }
            return {
                value: 'TYPE II',
                label: 'Type II — Non-displaced — Collar or halo',
                description: rec + '**Treatment Options:**\n• Rigid collar 8-12 weeks\n• Halo immobilization\n\n**Surgery if:**\n• Displacement >5mm\n• Angulation >10°\n• Gap >2mm\n• Nonunion',
                colorVar: '--color-warning',
            };
        }
        if (type === 3) {
            return {
                value: 'TYPE IIA',
                label: 'Type IIA — Comminuted — Usually surgical',
                description: '**Type IIA Odontoid Fracture**\n\nComminuted fracture at base of dens.\n\n**Treatment:**\nUsually requires surgical fixation due to instability and comminution.',
                colorVar: '--color-danger',
            };
        }
        if (type === 4) {
            return {
                value: 'TYPE III',
                label: 'Type III — Into C2 body — Usually stable',
                description: '**Type III Odontoid Fracture**\n\nFracture extends into C2 vertebral body.\n\n**Treatment:**\nUsually rigid collar — larger cancellous surface heals well\n\n**Surgery if:**\n• Significant displacement\n• Nonunion',
                colorVar: '--color-primary',
            };
        }
        return {
            value: '--',
            label: 'Select fracture type',
            description: 'Choose the fracture type for management guidance.',
            colorVar: '--color-text-muted',
        };
    },
};
export const CSPINE_HANGMAN_CALCULATOR = {
    id: 'cspine-hangman-class',
    title: 'Hangman\'s Classification',
    subtitle: 'Levine-Edwards types',
    description: 'Classification and management of Hangman\'s fractures (C2 pars interarticularis) based on Levine-Edwards system.',
    fields: [
        {
            name: 'type',
            label: 'Fracture type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Type I — <3mm subluxation, intact disc', points: 1 },
                { label: 'Type II — >4mm subluxation, disc disruption', points: 2 },
                { label: 'Type IIa — Flexion injury, angulation', points: 3 },
                { label: 'Type III — Bilateral facet dislocation', points: 4 },
            ],
        },
    ],
    results: [],
    thresholdNote: '⚠️ Type IIa: NO TRACTION — flexion injury worsens with distraction',
    citations: [
        'Levine AM, Edwards CC. J Bone Joint Surg Am. 1985;67(2):217-26.',
    ],
    computeResult: (values) => {
        const type = values['type'] || 0;
        if (type === 1) {
            return {
                value: 'TYPE I',
                label: 'Type I — Rigid collar 6-12 weeks',
                description: '**Type I Hangman\'s Fracture**\n\n<3mm subluxation, intact C2-C3 disc.\n\n**Treatment:**\nRigid cervical collar 6-12 weeks\n\n**Prognosis:**\n90% fusion rate with conservative treatment',
                colorVar: '--color-primary',
            };
        }
        if (type === 2) {
            return {
                value: 'TYPE II',
                label: 'Type II — Traction reduction, halo vs surgery',
                description: '**Type II Hangman\'s Fracture**\n\n>4mm subluxation, >11° angulation, disc disruption.\n\n**Treatment:**\n1. Cervical traction for reduction\n2. Halo immobilization, OR\n3. Surgical fixation\n\n**Prognosis:**\nGood with appropriate treatment',
                colorVar: '--color-warning',
            };
        }
        if (type === 3) {
            return {
                value: 'TYPE IIa',
                label: 'TYPE IIa — ⚠️ NO TRACTION',
                description: '**Type IIa Hangman\'s Fracture**\n\nMinimal translation, significant angulation, FLEXION injury.\n\n🔴 **DO NOT APPLY TRACTION**\n\nThis is a flexion injury — traction will worsen displacement!\n\n**Treatment:**\nHalo immobilization (not traction)',
                colorVar: '--color-danger',
            };
        }
        if (type === 4) {
            return {
                value: 'TYPE III',
                label: 'Type III — Surgical fixation required',
                description: '**Type III Hangman\'s Fracture**\n\nBilateral facet dislocation with C2-C3.\n\n**Treatment:**\nSurgical fixation required\n\nHighly unstable injury pattern.',
                colorVar: '--color-danger',
            };
        }
        return {
            value: '--',
            label: 'Select fracture type',
            description: 'Choose the fracture type for management guidance.',
            colorVar: '--color-text-muted',
        };
    },
};
// -------------------------------------------------------------------
// PECARN Cervical Spine Rule — id: 'cspine-pecarn'
// Tree: cervical-spine.ts → cspine-pediatric
// HIERARCHICAL TIERED RULE, NOT A SUM. One high-risk factor overrides
// any number of intermediate factors.
// -------------------------------------------------------------------
export const CSPINE_PECARN_CALCULATOR = {
    id: 'cspine-pecarn',
    title: 'PECARN C-Spine Rule',
    subtitle: 'Cervical spine imaging in children after blunt trauma (Leonard 2024)',
    description: 'Hierarchical imaging rule for cervical spine injury in children aged 0-17 after blunt trauma. This is NOT a point score \u2014 any single high-risk factor overrides any number of intermediate factors.',
    fields: [
        { name: 'gcs-3-8', label: 'HIGH RISK \u2014 GCS 3-8', type: 'toggle', points: 1 },
        { name: 'unresponsive', label: 'HIGH RISK \u2014 Unresponsive on AVPU (U)', type: 'toggle', points: 1 },
        { name: 'abc-abnormal', label: 'HIGH RISK \u2014 Abnormal airway, breathing, or circulation findings', type: 'toggle', points: 1 },
        { name: 'focal-deficit', label: 'HIGH RISK \u2014 Focal neurologic deficit', type: 'toggle', points: 1, description: 'Paresthesia, numbness, or weakness' },
        { name: 'neck-pain', label: 'INTERMEDIATE \u2014 Neck pain', type: 'toggle', points: 1 },
        { name: 'altered-ms', label: 'INTERMEDIATE \u2014 Altered mental status', type: 'toggle', points: 1, description: 'GCS 9-14, AVPU V or P, or other signs of AMS' },
        { name: 'substantial-head', label: 'INTERMEDIATE \u2014 Substantial head injury', type: 'toggle', points: 1, description: 'Substantial = requiring inpatient admission or surgical intervention' },
        { name: 'substantial-torso', label: 'INTERMEDIATE \u2014 Substantial torso injury', type: 'toggle', points: 1, description: 'Substantial = requiring inpatient admission or surgical intervention' },
        { name: 'midline-tender', label: 'INTERMEDIATE \u2014 Midline neck tenderness', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'Derived and validated in 22,430 children aged 0-17 evaluated for blunt trauma at 18 PECARN EDs (Leonard 2024); CSI prevalence 1.9%. NO EXTERNAL VALIDATION YET \u2014 derivation and validation cohorts came from the same dataset. Do NOT apply to: penetrating-only trauma; children with predisposing conditions (trisomy 21, Klippel-Feil, achondroplasia, other congenital or acquired cervical spine anomalies); or suspected non-accidental trauma (not validated). Performance is lower when factors are assessed by EMS prehospital (sensitivity 88.5%). "Substantial" head or torso injury means injury requiring inpatient admission or surgical intervention. In the intermediate tier, plain radiographs \u2014 not CT \u2014 are the recommended first study. Not the same rule as PECARN head injury (Kuppermann 2009) or NEXUS. "Diving", "axial load", and "predisposing condition" appear in the 2011 case-control precursor and are NOT variables in the final 2024 rule.',
    citations: [
        'Leonard JC, Harding M, Cook LJ, et al. PECARN prediction rule for cervical spine imaging of children presenting to the emergency department with blunt trauma: a multicentre prospective observational study. Lancet Child Adolesc Health. 2024;8(7):482-490. PMID 38843852. (Erratum: Lancet Child Adolesc Health. 2024;8(12):e17) \u2014 derivation and validation',
        'Leonard JC, Kuppermann N, Olsen C, et al. Factors associated with cervical spine injury in children after blunt trauma. Ann Emerg Med. 2011;58(2):145-155. PMID 21035905 \u2014 precursor case-control study (superseded)',
        'Patel MB, Humble SS, Cullinane DC, et al. Cervical spine collar clearance in the obtunded adult blunt trauma patient: a systematic review and practice management guideline from EAST. J Trauma Acute Care Surg. 2015;78(2):430-441. PMID 25757133',
    ],
    computeResult: (values) => {
        const high = [
            ['gcs-3-8', 'GCS 3-8'],
            ['unresponsive', 'Unresponsive on AVPU (U)'],
            ['abc-abnormal', 'Abnormal airway, breathing, or circulation findings'],
            ['focal-deficit', 'Focal neurologic deficit'],
        ];
        const inter = [
            ['neck-pain', 'Neck pain'],
            ['altered-ms', 'Altered mental status'],
            ['substantial-head', 'Substantial head injury'],
            ['substantial-torso', 'Substantial torso injury'],
            ['midline-tender', 'Midline neck tenderness'],
        ];
        const highPresent = high.filter((f) => values[f[0]]).map((f) => f[1]);
        const interPresent = inter.filter((f) => values[f[0]]).map((f) => f[1]);
        let tier;
        let risk;
        let imaging;
        let colorVar;
        if (highPresent.length > 0) {
            tier = 'HIGH RISK';
            risk = '12.1';
            imaging = '**CT cervical spine**';
            colorVar = '--color-danger';
        }
        else if (interPresent.length > 0) {
            tier = 'INTERMEDIATE RISK';
            risk = '2.8';
            imaging = '**Plain cervical radiographs** \u2014 CT only if the radiographs are abnormal or technically inadequate';
            colorVar = '--color-warning';
        }
        else {
            tier = 'LOW RISK';
            risk = '0.2';
            imaging = '**No imaging** \u2014 clinical clearance';
            colorVar = '--color-primary';
        }
        let factors = '';
        if (highPresent.length > 0) {
            factors += '\u2022 **High risk:** ' + highPresent.join(', ') + '\n';
        }
        if (interPresent.length > 0) {
            factors += '\u2022 **Intermediate:** ' + interPresent.join(', ') + '\n';
        }
        if (factors === '') {
            factors = '\u2022 None selected \u2014 confirm you have assessed all nine variables before clearing the collar\n';
        }
        let body = '**PECARN C-SPINE RULE: ' + tier + '**\n\n';
        body += '**CERVICAL SPINE INJURY RISK: ' + risk + '%**\n\n';
        body += '**RECOMMENDED IMAGING**\n\u2022 ' + imaging + '\n\n';
        body += '**FACTORS PRESENT**\n' + factors + '\n';
        body += '**RULE PERFORMANCE**\n';
        body += '\u2022 Sensitivity **94.3%** \u00b7 Specificity **60.4%** \u00b7 NPV **99.9%**\n';
        body += '\u2022 Derived and validated in **22,430 children aged 0-17** at 18 PECARN emergency departments; 433 (1.9%) had cervical spine injury\n\n';
        body += '**IMPORTANT**\n';
        body += '\u2022 This is a **hierarchical rule, not a point score** \u2014 a single high-risk factor overrides any number of intermediate factors.\n';
        body += '\u2022 Not the same as the PECARN head injury rule or NEXUS.\n';
        body += '\u2022 No external validation yet \u2014 derivation and validation cohorts came from the same dataset.';
        return {
            value: tier === 'HIGH RISK' ? 'CT' : tier === 'INTERMEDIATE RISK' ? 'XR' : 'NO IMAGING',
            label: tier + ' \u2014 CSI risk ' + risk + '%',
            description: body,
            colorVar,
        };
    },
};
