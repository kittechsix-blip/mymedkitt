// -------------------------------------------------------------------
// Toxic Alcohol Calculators
// -------------------------------------------------------------------
export const TOX_ALC_OSMOLAR_CALCULATOR = {
    id: 'tox-alc-osmolar',
    title: 'Osmolar Gap',
    subtitle: 'Toxic Alcohol Screening',
    description: 'Calculates osmolar gap and estimates toxic alcohol level. Gap >10 suggests toxic alcohol. Gap inversely correlates with anion gap over time.',
    fields: [
        { name: 'measured-osm', label: 'Measured Osmolality', type: 'number', valueIsPoints: true, points: 0, unit: 'mOsm/kg' },
        { name: 'sodium', label: 'Sodium', type: 'number', valueIsPoints: true, points: 0, unit: 'mEq/L' },
        { name: 'glucose', label: 'Glucose', type: 'number', valueIsPoints: true, points: 0, unit: 'mg/dL' },
        { name: 'bun', label: 'BUN', type: 'number', valueIsPoints: true, points: 0, unit: 'mg/dL' },
        { name: 'etoh', label: 'Ethanol (if measured)', type: 'number', valueIsPoints: true, points: 0, unit: 'mg/dL', description: 'Enter 0 if unknown' },
    ],
    results: [],
    thresholdNote: 'Gap >10 = elevated. Early: high osmolar gap. Late: high anion gap (as metabolites accumulate).',
    citations: ['Kraut JA, Kurtz I. Toxic alcohol ingestions. Clin J Am Soc Nephrol. 2008;3(1):208-225.'],
    computeResult: (values) => {
        const measOsm = values['measured-osm'] || 0;
        const na = values['sodium'] || 0;
        const glucose = values['glucose'] || 0;
        const bun = values['bun'] || 0;
        const etoh = values['etoh'] || 0;
        if (measOsm <= 0 || na <= 0) {
            return { value: '--', label: 'Enter Values', description: 'Enter measured osmolality and sodium.', colorVar: '--color-text-muted' };
        }
        let calcOsm = 2 * na + glucose / 18 + bun / 2.8;
        if (etoh > 0)
            calcOsm += etoh / 4.6;
        calcOsm = Math.round(calcOsm * 10) / 10;
        const gap = Math.round((measOsm - calcOsm) * 10) / 10;
        // Estimate toxic alcohol levels from gap (rough approximations)
        const estMethanol = Math.round((gap - 10) * 3.2); // MW 32
        const estEG = Math.round((gap - 10) * 6.2); // MW 62
        let label;
        let colorVar;
        let interpretation;
        if (gap <= 10) {
            label = 'Normal';
            colorVar = '--color-primary';
            interpretation = 'Osmolar gap normal. Toxic alcohol unlikely EARLY, but late presentations may have closed gap (metabolites formed).';
        }
        else if (gap <= 25) {
            label = 'Elevated';
            colorVar = '--color-warning';
            interpretation = `Elevated gap — consider toxic alcohol.\n\n**Estimated levels (if gap = toxic alcohol):**\n• Methanol: ~${estMethanol > 0 ? estMethanol : 0} mg/dL\n• Ethylene glycol: ~${estEG > 0 ? estEG : 0} mg/dL`;
        }
        else {
            label = 'Highly Elevated';
            colorVar = '--color-danger';
            interpretation = `Gap >25 — strongly suggests toxic alcohol. Start fomepizole empirically.\n\n**Estimated levels:**\n• Methanol: ~${estMethanol} mg/dL (treat if >20)\n• Ethylene glycol: ~${estEG} mg/dL (treat if >20-25)`;
        }
        return {
            value: `${gap} mOsm/kg`,
            label,
            description: `**Calculated Osm:** ${calcOsm} mOsm/kg\n**Measured Osm:** ${measOsm} mOsm/kg\n**Osmolar Gap:** ${gap}\n\n${interpretation}`,
            colorVar,
        };
    },
};
export const TOX_ALC_WHICH_CALCULATOR = {
    id: 'tox-alc-which',
    title: 'Which Toxic Alcohol?',
    subtitle: 'Clinical Differentiation',
    description: 'Helps differentiate between methanol, ethylene glycol, isopropanol, and propylene glycol based on clinical findings.',
    fields: [
        { name: 'visual', label: 'Visual symptoms (blurred, snow, photophobia)', type: 'toggle', points: 10 },
        { name: 'renal', label: 'Acute kidney injury', type: 'toggle', points: 8 },
        { name: 'hypoca', label: 'Hypocalcemia', type: 'toggle', points: 8 },
        { name: 'crystals', label: 'Ca-oxalate crystals on UA', type: 'toggle', points: 10 },
        { name: 'ketones', label: 'Ketones positive', type: 'toggle', points: 5 },
        { name: 'no-acidosis', label: 'No anion gap acidosis', type: 'toggle', points: 5 },
        { name: 'icu-drip', label: 'ICU patient on benzo/phenytoin drip', type: 'toggle', points: 7 },
        { name: 'lactic', label: 'Lactic acidosis', type: 'toggle', points: 3 },
    ],
    results: [],
    thresholdNote: 'Visual = methanol. Renal/hypocalcemia/crystals = EG. Ketones without acidosis = isopropanol. ICU drip + lactic = propylene glycol.',
    citations: ['Kraut JA, Kurtz I. Toxic alcohol ingestions. Clin J Am Soc Nephrol. 2008;3(1):208-225.'],
    computeResult: (values) => {
        const visual = values['visual'] || 0;
        const renal = values['renal'] || 0;
        const hypoca = values['hypoca'] || 0;
        const crystals = values['crystals'] || 0;
        const ketones = values['ketones'] || 0;
        const noAcidosis = values['no-acidosis'] || 0;
        const icuDrip = values['icu-drip'] || 0;
        const lactic = values['lactic'] || 0;
        // Decision logic uses raw findings directly (scores removed - unused)
        let likely;
        let color;
        let details;
        if (visual) {
            likely = 'METHANOL';
            color = '--color-danger';
            details = '**Visual symptoms are pathognomonic for methanol toxicity.**\n\n• Formic acid damages retina/optic nerve\n• Start fomepizole + folic acid immediately\n• Urgent dialysis if level >50-70 mg/dL or severe acidosis\n• Urgent ophthalmology consult';
        }
        else if (crystals || (renal && hypoca)) {
            likely = 'ETHYLENE GLYCOL';
            color = '--color-danger';
            details = '**Calcium-oxalate crystals + renal failure + hypocalcemia = classic EG.**\n\n• Oxalic acid precipitates with calcium\n• Start fomepizole + thiamine/pyridoxine\n• Dialysis if level >310 mg/dL or AKI\n• Replace calcium if symptomatic hypocalcemia';
        }
        else if (ketones && noAcidosis) {
            likely = 'ISOPROPANOL';
            color = '--color-warning';
            details = '**Ketosis WITHOUT acidosis suggests isopropanol.**\n\n• Metabolized to acetone (not toxic)\n• NO fomepizole needed\n• Supportive care only\n• Dialysis rarely indicated';
        }
        else if (icuDrip && lactic) {
            likely = 'PROPYLENE GLYCOL';
            color = '--color-warning';
            details = '**ICU patient on benzo/phenytoin drip + lactic acidosis suggests propylene glycol.**\n\n• Stop the offending drip\n• Switch to midazolam or propofol\n• Fomepizole may help\n• Dialysis for severe cases';
        }
        else {
            likely = 'UNCERTAIN';
            color = '--color-text-muted';
            details = 'No pathognomonic features identified.\n\n**If osmolar gap elevated:**\n• Start fomepizole empirically\n• Send methanol/EG levels\n• Treat as presumed methanol or EG until excluded';
        }
        return {
            value: likely,
            label: 'Most Likely',
            description: details,
            colorVar: color,
        };
    },
};
export const TOX_ALC_FOMEPIZOLE_CALCULATOR = {
    id: 'tox-alc-fomepizole',
    title: 'Fomepizole Dosing',
    subtitle: 'Antizol® Protocol',
    description: 'Fomepizole dosing for methanol and ethylene glycol poisoning. Adjust dosing during hemodialysis.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg' },
        { name: 'on-hd', label: 'Currently on hemodialysis', type: 'toggle', points: 1 },
        { name: 'dose-num', label: 'Which dose? (1 = loading)', type: 'number', points: 0, description: '1-4 = maintenance 10mg/kg, ≥5 = maintenance 15mg/kg' },
    ],
    results: [],
    thresholdNote: 'During HD: give Q4H (auto-induction). After 4 doses, increase to 15 mg/kg Q12H.',
    citations: ['Brent J, et al. Fomepizole for ethylene glycol poisoning. NEJM. 1999;340(11):832-838.'],
    computeResult: (values) => {
        const weight = values['weight'] || 70;
        const onHD = values['on-hd'] || 0;
        const doseNum = values['dose-num'] || 1;
        const loadingDose = Math.round(weight * 15); // 15 mg/kg
        let maintenanceDose;
        let interval;
        if (doseNum <= 1) {
            maintenanceDose = loadingDose;
            interval = onHD ? 'then 10 mg/kg Q4H during HD' : 'then 10 mg/kg Q12H';
        }
        else if (doseNum <= 4) {
            maintenanceDose = Math.round(weight * 10); // 10 mg/kg
            interval = onHD ? 'Q4H (during HD)' : 'Q12H';
        }
        else {
            maintenanceDose = Math.round(weight * 15); // 15 mg/kg (auto-induction)
            interval = onHD ? 'Q4H (during HD)' : 'Q12H (auto-induction after dose 4)';
        }
        const hdNote = onHD
            ? '\n\n**DURING HEMODIALYSIS:**\n• Give Q4H instead of Q12H\n• If last dose >6h ago, give supplemental dose at HD start\n• Alternative: 1-1.5 mg/kg/hr continuous infusion'
            : '';
        return {
            value: doseNum <= 1 ? `${loadingDose} mg` : `${maintenanceDose} mg`,
            label: doseNum <= 1 ? 'Loading Dose' : `Dose #${doseNum}`,
            description: `**Dose ${doseNum}:** ${doseNum <= 1 ? loadingDose : maintenanceDose} mg IV over 30 minutes\n**Interval:** ${interval}\n\n**Protocol:**\n• Loading: 15 mg/kg\n• Doses 2-4: 10 mg/kg Q12H\n• Doses 5+: 15 mg/kg Q12H (auto-induction)${hdNote}\n\n**Continue until:**\n• Toxic alcohol <20 mg/dL AND\n• pH normal AND\n• Patient asymptomatic`,
            colorVar: '--color-warning',
        };
    },
};
export const TOX_ALC_LETHAL_CALCULATOR = {
    id: 'tox-alc-lethal',
    title: 'Lethal Dose Guide',
    subtitle: 'Toxic Alcohol Thresholds',
    description: 'Reference for treatment thresholds and lethal doses of toxic alcohols.',
    fields: [
        { name: 'alcohol', label: 'Which toxic alcohol?', type: 'select', points: 0, selectOptions: [
                { label: 'Methanol', points: 1 },
                { label: 'Ethylene Glycol', points: 2 },
                { label: 'Isopropanol', points: 3 },
            ] },
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg', description: 'For volume calculations' },
    ],
    results: [],
    thresholdNote: 'These are approximate values. Individual variation exists. Treat based on clinical status.',
    citations: ['Barceloux DG, et al. AACT Practice Guidelines. J Toxicol Clin Toxicol. 1999-2002.'],
    computeResult: (values) => {
        const alcohol = values['alcohol'] || 1;
        const weight = values['weight'] || 70;
        let title;
        let details;
        let color;
        if (alcohol === 1) {
            // Methanol
            const lethalVol = Math.round(100 * (weight / 70)); // ~100 mL for 70 kg
            title = 'METHANOL';
            details = `**Treatment Threshold:** ≥20 mg/dL\n**Dialysis Threshold:** ≥50-70 mg/dL (or with severe acidosis)\n\n**Lethal Dose:**\n• As little as 30 mL can cause blindness\n• ~100-250 mL often fatal (~${lethalVol} mL for ${weight} kg)\n\n**Sources:** Windshield washer fluid (30-50%), paint thinner, moonshine\n\n**Key toxicity:** Formic acid → retinal damage → blindness`;
            color = '--color-danger';
        }
        else if (alcohol === 2) {
            // Ethylene Glycol
            const lethalVol = Math.round(1.5 * weight); // 1-1.5 mL/kg
            title = 'ETHYLENE GLYCOL';
            details = `**Treatment Threshold:** ≥20-25 mg/dL\n**Dialysis Threshold:** ≥310 mg/dL (or with renal failure)\n\n**Lethal Dose:**\n• 1-1.5 mL/kg (~${lethalVol} mL for ${weight} kg)\n• ~100 mL in adults typically fatal\n\n**Sources:** Antifreeze (95-100%, sweet taste), brake fluid\n\n**Key toxicity:** Oxalic acid → Ca-oxalate crystals → renal failure`;
            color = '--color-danger';
        }
        else {
            // Isopropanol
            const lethalVol = Math.round(3 * weight); // 2-4 mL/kg
            title = 'ISOPROPANOL';
            details = `**Treatment Threshold:** Supportive care only\n**Dialysis Threshold:** Rarely needed; consider if >500 mg/dL\n\n**Lethal Dose:**\n• 2-4 mL/kg (~${lethalVol} mL for ${weight} kg)\n• ~240 mL can be lethal, but survival documented with >1L\n\n**Sources:** Rubbing alcohol (70%), hand sanitizer\n\n**Key point:** Metabolized to acetone (NOT toxic). Fomepizole NOT needed.`;
            color = '--color-warning';
        }
        return {
            value: title,
            label: 'Toxic Alcohol',
            description: details,
            colorVar: color,
        };
    },
};
export const TOX_ALC_DIALYSIS_CALCULATOR = {
    id: 'tox-alc-dialysis-criteria',
    title: 'Dialysis Criteria',
    subtitle: 'EXTRIP Guidelines',
    description: 'Hemodialysis indications for toxic alcohol poisoning based on EXTRIP recommendations.',
    fields: [
        { name: 'alcohol', label: 'Toxic alcohol', type: 'select', points: 0, selectOptions: [
                { label: 'Methanol', points: 1 },
                { label: 'Ethylene Glycol', points: 2 },
                { label: 'Isopropanol', points: 3 },
            ] },
        { name: 'level-high', label: 'Level >50-70 (MeOH) or >310 (EG) mg/dL', type: 'toggle', points: 5 },
        { name: 'severe-acidosis', label: 'Severe metabolic acidosis (pH <7.25)', type: 'toggle', points: 4 },
        { name: 'vision', label: 'Vision changes', type: 'toggle', points: 5 },
        { name: 'renal', label: 'Acute kidney injury', type: 'toggle', points: 4 },
        { name: 'coma-seizure', label: 'Coma or seizures', type: 'toggle', points: 5 },
        { name: 'refractory', label: 'Deteriorating despite treatment', type: 'toggle', points: 4 },
    ],
    results: [],
    thresholdNote: 'Dialysis removes both parent compound AND toxic metabolites. Half-life drops dramatically with HD.',
    citations: ['Roberts DM, et al. EXTRIP workgroup recommendations. Clin Toxicol. 2015-2019.'],
    computeResult: (values) => {
        const alcohol = values['alcohol'] || 1;
        const levelHigh = values['level-high'] || 0;
        const acidosis = values['severe-acidosis'] || 0;
        const vision = values['vision'] || 0;
        const renal = values['renal'] || 0;
        const comaSeizure = values['coma-seizure'] || 0;
        const refractory = values['refractory'] || 0;
        const criteriaCount = (levelHigh ? 1 : 0) + (acidosis ? 1 : 0) + (vision ? 1 : 0) + (renal ? 1 : 0) + (comaSeizure ? 1 : 0) + (refractory ? 1 : 0);
        let recommendation;
        let color;
        let details;
        if (alcohol === 3) {
            // Isopropanol
            recommendation = 'DIALYSIS RARELY NEEDED';
            color = '--color-primary';
            details = '**Isopropanol:** Acetone is not highly toxic.\n\n**Consider HD only if:**\n• Persistent hypotension unresponsive to fluids\n• Serum isopropanol >500 mg/dL\n• Concurrent lactic acidosis\n\nMost patients recover with supportive care alone.';
        }
        else if (criteriaCount >= 1 || vision || comaSeizure) {
            recommendation = 'DIALYSIS RECOMMENDED';
            color = '--color-danger';
            let criteria = [];
            if (levelHigh)
                criteria.push('• Elevated toxic alcohol level');
            if (acidosis)
                criteria.push('• Severe metabolic acidosis');
            if (vision)
                criteria.push('• Vision changes (methanol)');
            if (renal)
                criteria.push('• Acute kidney injury (EG)');
            if (comaSeizure)
                criteria.push('• Coma or seizures');
            if (refractory)
                criteria.push('• Deteriorating despite treatment');
            details = `**Dialysis criteria met:**\n${criteria.join('\n')}\n\n**Benefits of HD:**\n• Methanol t½: 71h → 2.5h\n• EG t½: 16h → 2.7h\n• Removes toxic metabolites (formate, glycolate)\n\n**Contact nephrology urgently.**`;
        }
        else {
            recommendation = 'DIALYSIS MAY NOT BE NEEDED';
            color = '--color-warning';
            details = 'No clear dialysis criteria met.\n\n**Fomepizole alone may suffice if:**\n• Level <50 mg/dL (methanol) or <310 mg/dL (EG)\n• Minimal acidosis (pH >7.30)\n• No vision changes or renal failure\n• No altered mental status\n\n**Continue close monitoring.** Reassess if any deterioration.';
        }
        return {
            value: recommendation,
            label: 'Dialysis Decision',
            description: details,
            colorVar: color,
        };
    },
};
export const TOX_ALC_ETHANOL_CALCULATOR = {
    id: 'tox-alc-ethanol',
    title: 'Ethanol Dosing',
    subtitle: 'Alternative Antidote',
    description: 'Ethanol dosing when fomepizole is unavailable. Target serum ethanol 100-150 mg/dL.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg' },
        { name: 'chronic-drinker', label: 'Chronic alcohol user', type: 'toggle', points: 1, description: 'Needs higher maintenance' },
        { name: 'baseline-etoh', label: 'Current ethanol level', type: 'number', points: 0, unit: 'mg/dL', description: 'Enter 0 if unknown' },
    ],
    results: [],
    thresholdNote: 'Fomepizole preferred. Ethanol has 19% error rate vs 7% for fomepizole. Monitor levels Q1H initially.',
    citations: ['Brent J. Fomepizole for ethylene glycol and methanol poisoning. NEJM. 2009;360(21):2216-2223.'],
    computeResult: (values) => {
        const weight = values['weight'] || 70;
        const chronic = values['chronic-drinker'] || 0;
        const baseline = values['baseline-etoh'] || 0;
        const target = 100; // 100-150 mg/dL
        const deficit = Math.max(0, target - baseline);
        const vd = 0.6; // Volume of distribution for ethanol
        // Loading dose to reach target
        const loadingGrams = (deficit * vd * weight) / 1000;
        const loadingDose = Math.round(loadingGrams * 10) / 10;
        // Maintenance rate (varies with chronic drinking)
        const baseMetabolism = chronic ? 175 : 100; // mg/kg/hr (higher in chronic drinkers)
        const maintenanceGrams = (baseMetabolism * weight) / 1000;
        const maintenanceHourly = Math.round(maintenanceGrams * 100) / 100;
        // Convert to IV ethanol (10% solution = 100 mg/mL)
        const ivLoadingML = Math.round(loadingDose * 10); // 10% ethanol
        const ivMaintenanceMLHr = Math.round(maintenanceHourly * 10);
        // Convert to oral (80-proof = 40% = 400 mg/mL)
        const poLoadingML = Math.round(loadingDose * 2.5);
        const poMaintenanceMLHr = Math.round(maintenanceHourly * 2.5);
        let note = '';
        if (baseline >= 100) {
            note = '\n\n**Note:** Patient already at therapeutic ethanol level. Maintain current level with infusion only.';
        }
        return {
            value: `${loadingDose}g loading`,
            label: 'Ethanol Protocol',
            description: `**Target:** Ethanol 100-150 mg/dL\n**Current level:** ${baseline} mg/dL\n\n**LOADING DOSE:**\n• IV 10% ethanol: ${ivLoadingML} mL over 30-60 min\n• PO 80-proof liquor: ${poLoadingML} mL (~${Math.round(poLoadingML / 44)} shots)\n\n**MAINTENANCE:**\n• IV 10% ethanol: ${ivMaintenanceMLHr} mL/hr\n• PO: ${poMaintenanceMLHr} mL/hr (~${Math.round(poMaintenanceMLHr / 44)} shots/hr)\n${chronic ? '*(Higher rate for chronic drinker)*' : ''}${note}\n\n**Monitor ethanol level Q1H** initially, then Q2-4H once stable.\n\n**⚠️ Fomepizole is preferred** — ethanol has higher error and adverse event rates.`,
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// Salicylate Toxicity Management Guide
// -------------------------------------------------------------------
export const SAL_TOX_GUIDE_CALCULATOR = {
    id: 'sal-tox-guide',
    title: 'Salicylate Toxicity Management Guide',
    subtitle: 'Treatment tier based on EXTRIP guidelines + clinical severity',
    description: 'Integrates salicylate level, pH, clinical status, chronicity, and renal function to recommend treatment tier (observation \u2192 alkalinization \u2192 hemodialysis). Based on EXTRIP workgroup guidelines and IBCC/LITFL clinical frameworks.',
    fields: [
        {
            name: 'sal-level',
            label: 'Salicylate Level (mg/dL)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not yet available', points: 0 },
                { label: '< 30 mg/dL (subtherapeutic/therapeutic)', points: 1 },
                { label: '30-50 mg/dL (mild toxicity)', points: 2 },
                { label: '50-80 mg/dL (moderate toxicity)', points: 3 },
                { label: '80-100 mg/dL (severe toxicity)', points: 4 },
                { label: '> 100 mg/dL (potentially lethal)', points: 5 },
            ],
        },
        {
            name: 'serum-ph',
            label: 'Serum pH',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '> 7.45 (alkalemic)', points: 0 },
                { label: '7.35-7.45 (normal)', points: 1 },
                { label: '7.20-7.34 (mild acidemia)', points: 2 },
                { label: '< 7.20 (severe acidemia)', points: 3 },
            ],
        },
        {
            name: 'mental-status',
            label: 'Mental Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Alert and oriented', points: 0 },
                { label: 'Confused or agitated', points: 1 },
                { label: 'Obtunded, seizures, or coma', points: 2 },
            ],
        },
        {
            name: 'respiratory',
            label: 'Respiratory Status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal or tachypneic (compensating)', points: 0 },
                { label: 'Tiring or losing tachypnea', points: 1 },
                { label: 'Pulmonary edema or respiratory failure', points: 2 },
            ],
        },
        {
            name: 'chronicity',
            label: 'Exposure Type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Acute (single ingestion)', points: 0 },
                { label: 'Chronic (repeated dosing)', points: 1 },
            ],
        },
        {
            name: 'renal-function',
            label: 'Renal Function',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal', points: 0 },
                { label: 'Impaired (Cr > 1.5 or oliguria)', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Decision-logic tool based on EXTRIP guidelines + clinical severity. Priority: HD indications > alkalinization > observation.',
    citations: [
        'Juurlink DN, et al. EXTRIP Workgroup. Ann Emerg Med. 2015;66(2):165-181.',
        'Farkas J. Salicylate Intoxication. IBCC/EMCrit. 2025.',
        'Long N. Salicylate Toxicity. LITFL. 2020.',
        'Palmer BF, Clegg DJ. Salicylate Toxicity. NEJM. 2020;382(26):2544-2555.',
    ],
    computeResult: (values) => {
        const level = values['sal-level'] || 0;
        const ph = values['serum-ph'] || 0;
        const ms = values['mental-status'] || 0;
        const resp = values['respiratory'] || 0;
        const chronic = values['chronicity'] || 0;
        const renal = values['renal-function'] || 0;
        // --- EMERGENT HD tier ---
        if (level >= 5) {
            return { value: 'EMERGENT HD', label: 'Level > 100 mg/dL \u2014 emergent hemodialysis', description: 'EXTRIP: Strongly recommended. Level > 100 mg/dL (7.2 mmol/L) in acute ingestion.\nCall nephrology STAT. Continue NaHCO3 during and after HD.\nAnticipate post-HD rebound from tissue redistribution.', colorVar: '--color-danger' };
        }
        if (ph >= 3) {
            return { value: 'EMERGENT HD', label: 'Severe acidemia (pH < 7.20) \u2014 emergent hemodialysis', description: 'EXTRIP: Strongly recommended for pH \u2264 7.20 despite resuscitation.\nContinue NaHCO3. HD corrects acidosis AND removes salicylate simultaneously.\nDo NOT delay \u2014 acidemia drives CNS salicylate penetration (death spiral).', colorVar: '--color-danger' };
        }
        if (ms >= 2) {
            return { value: 'EMERGENT HD', label: 'Obtundation / seizures \u2014 emergent hemodialysis', description: 'Severe CNS toxicity. BZDs for seizures. D50W for neuroglycopenia.\nContinue NaHCO3. Call nephrology STAT.\nAVOID intubation if possible \u2014 death spiral risk.\nIf must intubate: pre-bolus bicarb, RR 30-35, target pH not pCO2.', colorVar: '--color-danger' };
        }
        if (resp >= 2) {
            return { value: 'EMERGENT HD', label: 'Pulmonary edema / respiratory failure \u2014 emergent hemodialysis', description: 'Non-cardiogenic pulmonary edema from direct capillary injury.\nVolume-restrict. BiPAP may temporize. HD is definitive treatment.\nAVOID intubation if possible \u2014 death spiral risk.', colorVar: '--color-danger' };
        }
        // --- HD RECOMMENDED tier ---
        if (level >= 4 && renal >= 1) {
            return { value: 'HD RECOMMENDED', label: 'Level 80-100 + renal impairment \u2014 HD recommended', description: 'EXTRIP: Recommended. Impaired renal clearance means alkalinization alone may be insufficient.\nEarly nephrology consult. Continue NaHCO3 while arranging HD.', colorVar: '--color-danger' };
        }
        if (level >= 4 && ms >= 1) {
            return { value: 'HD RECOMMENDED', label: 'Level 80-100 + altered mental status \u2014 HD recommended', description: 'EXTRIP: Recommended when elevated level with clinical toxicity.\nCall nephrology early. Continue alkalinization while arranging HD.', colorVar: '--color-danger' };
        }
        if (chronic === 1 && level >= 2 && (ms >= 1 || ph >= 2)) {
            return { value: 'HD RECOMMENDED', label: 'Chronic toxicity with clinical deterioration \u2014 HD recommended', description: 'Chronic salicylate toxicity is lethal at LOWER levels than acute.\nAMS or acidemia in chronic toxicity = severe poisoning.\nDo NOT rely on level alone. Early HD is safer than watching deterioration.', colorVar: '--color-danger' };
        }
        if (resp >= 1) {
            return { value: 'HD RECOMMENDED', label: 'Respiratory fatigue \u2014 losing compensatory tachypnea', description: 'CRITICAL: A patient who stops hyperventilating is DECOMPENSATING.\nThis is the beginning of the death spiral.\nConsider emergent HD. Push NaHCO3 boluses.\nPrepare for possible intubation with extreme caution.', colorVar: '--color-warning' };
        }
        // --- ALKALINIZE tier ---
        if (level >= 2) {
            return { value: 'ALKALINIZE', label: 'Start urinary alkalinization with NaHCO3', description: 'NaHCO3 150 mEq in 1L D5W at 150-200 mL/hr.\nTarget urine pH 7.5-8.0. Serum pH 7.45-7.55.\nMUST replete K+ (\u2265 4.0 mEq/L) or alkalinization will fail.\nAdd D5W to all fluids. Monitor urine pH hourly, ABG/BMP q2h, sal levels q2h.', colorVar: '--color-warning' };
        }
        // --- OBSERVATION tier ---
        if (level === 1) {
            return { value: 'OBSERVE', label: 'Observation with serial levels', description: 'Level < 30 mg/dL and asymptomatic.\nRepeat salicylate level at 2h and 4h.\nEnteric-coated: observe 12h minimum (delayed absorption).\nIf levels declining and asymptomatic, may discharge with precautions.\nPsychiatric evaluation if intentional ingestion.', colorVar: '--color-decision-active' };
        }
        // --- Default ---
        return { value: '\u2014', label: 'Select all fields', description: 'Complete all fields to generate a treatment recommendation.', colorVar: '--color-text-muted' };
    },
};
// -------------------------------------------------------------------
// QRS Risk Stratifier (TCA Overdose)
// -------------------------------------------------------------------
export const QRS_RISK_CALCULATOR = {
    id: 'qrs-risk',
    title: 'QRS Risk Stratifier',
    subtitle: 'TCA Overdose ECG Risk Assessment',
    description: 'Stratifies risk of seizures and ventricular arrhythmias in TCA overdose based on QRS duration and R wave in aVR. Based on Boehnert & Lovejoy 1985 (NEJM) and Liebelt et al 1995 (Ann Emerg Med).',
    fields: [
        {
            name: 'qrs',
            label: 'QRS Duration',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'ms',
            description: 'Measured from 12-lead ECG',
        },
        {
            name: 'avr',
            label: 'R wave in aVR > 3 mm',
            type: 'toggle',
            points: 0,
            description: 'Terminal R wave amplitude in lead aVR (Liebelt 1995)',
        },
    ],
    results: [],
    thresholdNote: 'In the context of poisoning, "wide QRS" is anything >100 ms (not >120 ms)',
    citations: [
        'Boehnert MT, Lovejoy FH Jr. Value of the QRS duration versus the serum drug level in predicting seizures and ventricular arrhythmias after an acute overdose of tricyclic antidepressants. N Engl J Med. 1985;313(8):474-479.',
        'Liebelt EL, et al. ECG lead aVR versus QRS interval in predicting seizures and arrhythmias in acute tricyclic antidepressant toxicity. Ann Emerg Med. 1995;26(2):195-201.',
    ],
    computeResult: (values) => {
        const qrs = values['qrs'] || 0;
        const avr = values['avr'] || 0;
        if (qrs === 0) {
            return {
                value: '—',
                label: 'Enter QRS Duration',
                description: 'Measure QRS duration from 12-lead ECG to assess risk.',
                colorVar: '--color-text-secondary',
            };
        }
        if (qrs < 100 && avr === 0) {
            return {
                value: qrs + ' ms',
                label: 'Low Risk',
                description: 'Normal QRS, no aVR findings.\n\n• Monitor with serial ECGs q15-30 min for first 2 hours\n• Continuous telemetry × 6 hours minimum\n• Toxicity can still develop rapidly — do not be reassured\n• If QRS widens at any point → immediate sodium bicarbonate',
                colorVar: '--color-decision-active',
            };
        }
        if (qrs < 100 && avr === 1) {
            return {
                value: qrs + ' ms + aVR+',
                label: 'Moderate Risk',
                description: 'QRS normal but R wave in aVR >3 mm suggests subclinical sodium channel blockade.\n\n• Consider prophylactic sodium bicarbonate\n• Serial ECGs q15-30 min\n• Lower threshold for treatment\n• aVR may be more sensitive than QRS alone (Liebelt 1995)',
                colorVar: '--color-warning',
            };
        }
        if (qrs >= 100 && qrs < 120) {
            return {
                value: qrs + ' ms',
                label: 'Moderate Risk — Seizure Risk ~10%',
                description: 'QRS 100-120 ms indicates sodium channel blockade.\n\n• Administer sodium bicarbonate 1-2 mEq/kg IV push\n• Target serum pH 7.50-7.55\n• Serial ECGs q15 min to assess response\n• ~33% chance of seizures at QRS >100 ms (Boehnert 1985)',
                colorVar: '--color-warning',
            };
        }
        if (qrs >= 120 && qrs <= 160) {
            return {
                value: qrs + ' ms',
                label: 'High Risk — Seizure Risk ~30%',
                description: 'Significant sodium channel blockade.\n\n• Aggressive sodium bicarbonate therapy — repeat boluses q3-5 min\n• Continuous infusion after QRS narrows\n• Prepare for seizures and ventricular arrhythmias\n• Consider early lidocaine if QRS not responding to bicarb\n• ICU admission mandatory',
                colorVar: '--color-danger',
            };
        }
        // qrs > 160
        return {
            value: qrs + ' ms',
            label: 'Critical Risk — High VT/VF Risk',
            description: '~50% risk of ventricular arrhythmias at QRS >160 ms.\n\n• Immediate sodium bicarbonate bolus + infusion\n• If intubated: hyperventilate simultaneously\n• Consider lidocaine 1-1.5 mg/kg IV for refractory widening\n• Prepare for cardiovascular collapse\n• Have lipid emulsion and ECMO consultation available\n• Massive bicarb doses may be needed (case report: 2650 mEq)',
            colorVar: '--color-danger',
        };
    },
};
// -------------------------------------------------------------------
// (ALT)(APAP) Product
// -------------------------------------------------------------------
export const ALT_APAP_PRODUCT_CALCULATOR = {
    id: 'alt-apap-product',
    title: '(ALT)(APAP) Product',
    subtitle: 'Hepatotoxicity Prediction',
    description: 'Predicts hepatotoxicity risk using the product of ALT and APAP concentration. Most useful for chronic/repeated supratherapeutic ingestion or delayed presentation where the Rumack-Matthew nomogram does not apply.',
    fields: [
        {
            name: 'alt',
            label: 'ALT (Alanine Aminotransferase)',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'IU/L',
        },
        {
            name: 'apap',
            label: 'APAP Concentration',
            type: 'number',
            points: 0,
            valueIsPoints: true,
            unit: 'mcg/mL',
        },
    ],
    results: [],
    thresholdNote: 'The (ALT)(APAP) product is particularly useful when the Rumack-Matthew nomogram cannot be applied: chronic/repeated ingestion, unknown timing, delayed presentation, or unreliable history. A product >10,000 is strongly associated with hepatotoxicity. A product <1,500 makes significant hepatotoxicity very unlikely.',
    citations: [
        'Chidiac AS, et al. Paracetamol (acetaminophen) overdose and hepatotoxicity: mechanism, treatment, prevention measures, and estimates of burden of disease. Expert Opin Drug Metab Toxicol. 2023;19(5):297-317. PMID 37436926',
        'Internet Book of Critical Care: Acetaminophen Toxicity. Josh Farkas, PulmCrit/IBCC. Updated August 2025.',
    ],
    computeResult: (values) => {
        const alt = values['alt'];
        const apap = values['apap'];
        if (!alt && alt !== 0 || !apap && apap !== 0)
            return { value: '--', label: 'Enter values', description: 'Enter ALT and APAP concentration', colorVar: '--color-text-muted' };
        if (alt === 0 || apap === 0) {
            if (alt === 0 && apap === 0)
                return { value: '0', label: 'Both values are zero', description: 'If APAP is undetectable and ALT is normal, hepatotoxicity from acetaminophen is very unlikely. Consider other diagnoses if clinical concern persists.', colorVar: '--color-primary' };
            return { value: '0', label: 'Product is zero', description: alt === 0 ? 'ALT is normal. If APAP is detectable, monitor with serial labs q6h.' : 'APAP is undetectable. If ALT is elevated, consider other causes of hepatitis. NAC may still be indicated if recent APAP history.', colorVar: '--color-primary' };
        }
        const product = alt * apap;
        const formatted = product.toLocaleString();
        if (product > 10000) {
            return {
                value: formatted,
                label: 'HIGH RISK — Hepatotoxicity Likely',
                description: `(ALT)(APAP) product = ${formatted} (>10,000)\n\n**Strongly associated with hepatotoxicity.**\n• Start NAC immediately if not already initiated\n• Serial labs q6h (APAP, AST/ALT, INR, BMP)\n• If massive ingestion: high-dose NAC, consider fomepizole\n• Monitor for progression to hepatic failure`,
                colorVar: '--color-danger',
            };
        }
        if (product >= 1500) {
            return {
                value: formatted,
                label: 'INTERMEDIATE RISK',
                description: `(ALT)(APAP) product = ${formatted} (1,500–10,000)\n\n**Intermediate risk — clinical correlation required.**\n• Consider starting NAC (when in doubt, treat)\n• Serial labs q6h\n• Consult toxicology/poison control\n• Reassess with repeat (ALT)(APAP) product in 4-6 hours`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: formatted,
            label: 'LOW RISK — Hepatotoxicity Unlikely',
            description: `(ALT)(APAP) product = ${formatted} (<1,500)\n\n**Hepatotoxicity very unlikely.**\n• Continue monitoring with serial labs\n• Consider discharge if APAP trending down, normal INR, and clinically well\n• If chronic ingestion with risk factors (alcoholism, CYP2E1 inducers), maintain lower threshold for treatment`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
export const COWS_CALCULATOR = {
    id: 'cows',
    title: 'COWS Score',
    subtitle: 'Clinical Opioid Withdrawal Scale',
    description: 'The COWS is an 11-item clinician-administered scale that rates common signs and symptoms of opioid withdrawal. It is used to assess the severity of opioid withdrawal and guide initiation of medications for opioid use disorder (MOUD), particularly buprenorphine.',
    fields: [
        {
            name: 'pulse',
            label: 'Resting Pulse Rate',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Pulse rate ≤ 80', points: 0 },
                { label: 'Pulse rate 81–100', points: 1 },
                { label: 'Pulse rate 101–120', points: 2 },
                { label: 'Pulse rate > 120', points: 4 },
            ],
        },
        {
            name: 'sweating',
            label: 'Sweating',
            type: 'select',
            points: 0,
            description: 'Over past half hour, not accounted for by room temperature or patient activity',
            selectOptions: [
                { label: 'No report of chills or flushing', points: 0 },
                { label: 'Subjective report of chills or flushing', points: 1 },
                { label: 'Flushed or observable moisture on face', points: 2 },
                { label: 'Beads of sweat on brow or face', points: 3 },
                { label: 'Sweat streaming off face', points: 4 },
            ],
        },
        {
            name: 'restlessness',
            label: 'Restlessness',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Able to sit still', points: 0 },
                { label: 'Reports difficulty sitting still, but is able to do so', points: 1 },
                { label: 'Frequent shifting or extraneous movements of legs/arms', points: 3 },
                { label: 'Unable to sit still for more than a few seconds', points: 5 },
            ],
        },
        {
            name: 'pupils',
            label: 'Pupil Size',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Pupils pinned or normal size for room light', points: 0 },
                { label: 'Pupils possibly larger than normal for room light', points: 1 },
                { label: 'Pupils moderately dilated', points: 2 },
                { label: 'Pupils so dilated that only the rim of the iris is visible', points: 5 },
            ],
        },
        {
            name: 'boneJoint',
            label: 'Bone or Joint Aches',
            type: 'select',
            points: 0,
            description: 'If patient was having pain previously, only the additional component attributed to opioid withdrawal is scored',
            selectOptions: [
                { label: 'Not present', points: 0 },
                { label: 'Mild diffuse discomfort', points: 1 },
                { label: 'Patient reports severe diffuse aching of joints/muscles', points: 2 },
                { label: 'Patient is rubbing joints or muscles and unable to sit still because of discomfort', points: 4 },
            ],
        },
        {
            name: 'nose',
            label: 'Runny Nose or Tearing',
            type: 'select',
            points: 0,
            description: 'Not accounted for by cold symptoms or allergies',
            selectOptions: [
                { label: 'Not present', points: 0 },
                { label: 'Nasal stuffiness or unusually moist eyes', points: 1 },
                { label: 'Nose running or tearing', points: 2 },
                { label: 'Nose constantly running or tears streaming down cheeks', points: 4 },
            ],
        },
        {
            name: 'gi',
            label: 'GI Upset',
            type: 'select',
            points: 0,
            description: 'Over last half hour',
            selectOptions: [
                { label: 'No GI symptoms', points: 0 },
                { label: 'Stomach cramps', points: 1 },
                { label: 'Nausea or loose stool', points: 2 },
                { label: 'Vomiting or diarrhea', points: 3 },
                { label: 'Multiple episodes of diarrhea or vomiting', points: 5 },
            ],
        },
        {
            name: 'tremor',
            label: 'Tremor',
            type: 'select',
            points: 0,
            description: 'Observation of outstretched hands',
            selectOptions: [
                { label: 'No tremor', points: 0 },
                { label: 'Tremor can be felt, but not observed', points: 1 },
                { label: 'Slight tremor observable', points: 2 },
                { label: 'Gross tremor or muscle twitching', points: 4 },
            ],
        },
        {
            name: 'yawning',
            label: 'Yawning',
            type: 'select',
            points: 0,
            description: 'Observation during assessment',
            selectOptions: [
                { label: 'No yawning', points: 0 },
                { label: 'Yawning once or twice during assessment', points: 1 },
                { label: 'Yawning three or more times during assessment', points: 2 },
                { label: 'Yawning several times per minute', points: 4 },
            ],
        },
        {
            name: 'anxiety',
            label: 'Anxiety or Irritability',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Patient reports increasing irritability or anxiousness', points: 1 },
                { label: 'Patient obviously irritable or anxious', points: 2 },
                { label: 'Patient so irritable or anxious that participation is difficult', points: 4 },
            ],
        },
        {
            name: 'gooseflesh',
            label: 'Gooseflesh Skin',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Skin is smooth', points: 0 },
                { label: 'Piloerection of skin can be felt or hairs standing up on arms', points: 3 },
                { label: 'Prominent piloerection', points: 5 },
            ],
        },
    ],
    results: [
        { min: 0, max: 5, label: 'No Withdrawal', risk: 'COWS 0\u20134', mortality: 'Observe. Do not initiate buprenorphine. Reassess in 1\u20132 hours if concern for evolving withdrawal.', colorVar: '--color-primary' },
        { min: 5, max: 13, label: 'Mild Withdrawal', risk: 'COWS 5\u201312', mortality: 'Consider buprenorphine induction (COWS \u2265 8) or symptomatic treatment with non-opioid adjuncts.', colorVar: '--color-primary' },
        { min: 13, max: 25, label: 'Moderate Withdrawal', risk: 'COWS 13\u201324', mortality: 'Initiate opioid agonist therapy. Safe threshold for buprenorphine induction, including fentanyl-dependent patients.', colorVar: '--color-warning' },
        { min: 25, max: 37, label: 'Moderately Severe', risk: 'COWS 25\u201336', mortality: 'Aggressive treatment indicated. High-dose buprenorphine induction (up to 32 mg) or methadone + adjunctive therapy.', colorVar: '--color-danger' },
        { min: 37, max: 48, label: 'Severe Withdrawal', risk: 'COWS 37\u201347', mortality: 'Emergent treatment. High-dose buprenorphine or methadone. IV fluids. Monitor closely for dehydration and hemodynamic instability.', colorVar: '--color-danger' },
    ],
    thresholdNote: 'COWS \u2265 8: Generally safe for standard buprenorphine induction. COWS \u2265 13: Recommended threshold for fentanyl-dependent patients to reduce risk of buprenorphine-precipitated withdrawal.',
    citations: [
        'Wesson DR, Ling W. The Clinical Opiate Withdrawal Scale (COWS). J Psychoactive Drugs. 2003;35(2):253-259.',
        'Tompkins DA, Bigelow GE, Harrison JA, et al. Concurrent Validation of the Clinical Opiate Withdrawal Scale (COWS) and Single-Item Indices Against the Clinical Institute Narcotic Assessment (CINA) Opioid Withdrawal Instrument. Drug Alcohol Depend. 2009;105(1-2):154-159.',
        'Herring AA, Vosooghi AA, Luftig J, et al. High-Dose Buprenorphine Induction in the Emergency Department for Treatment of Opioid Use Disorder. JAMA Netw Open. 2021;4(7):e2117128.',
    ],
};
// ---------------------------------------------------------------------------
// Snakebite Severity Score Calculator
// ---------------------------------------------------------------------------
export const SNAKE_SEVERITY_CALCULATOR = {
    id: 'snake-severity',
    title: 'Snakebite Severity Score',
    subtitle: 'Pit Viper Envenomation Assessment',
    description: 'Assesses severity of pit viper envenomation. Change of 1 point = clinically significant.',
    fields: [
        {
            name: 'pulmonary',
            label: 'Pulmonary',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Dyspnea, mild bronchospasm', points: 1 },
                { label: 'Respiratory distress, stridor, accessory muscle use', points: 2 },
                { label: 'Cyanosis, respiratory failure, intubated', points: 3 },
            ],
        },
        {
            name: 'cardiovascular',
            label: 'Cardiovascular',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Tachycardia (HR 100-120), mild hypotension (SBP 80-100)', points: 1 },
                { label: 'HR 120-180, SBP 70-80', points: 2 },
                { label: 'HR >180 or <40, SBP <70, cardiac arrest', points: 3 },
            ],
        },
        {
            name: 'local',
            label: 'Local Wound',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None or minimal swelling', points: 0 },
                { label: 'Swelling confined to bite area', points: 1 },
                { label: 'Swelling crosses major joint', points: 2 },
                { label: 'Swelling entire limb, significant necrosis', points: 3 },
            ],
        },
        {
            name: 'gi',
            label: 'GI',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Pain, nausea, vomiting, diarrhea', points: 1 },
                { label: 'Repeated vomiting/diarrhea', points: 2 },
            ],
        },
        {
            name: 'heme',
            label: 'Hematologic',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal', points: 0 },
                { label: 'Slight coag abnormalities, no bleeding', points: 1 },
                { label: 'Abnormal PT/INR, PTT >50, fibrinogen <100, platelets <50k', points: 2 },
                { label: 'Uncontrollable bleeding, severe coagulopathy', points: 3 },
            ],
        },
        {
            name: 'neuro',
            label: 'Neurologic',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Apprehension, paresthesias, headache', points: 1 },
                { label: 'Confusion, fasciculations, mild weakness', points: 2 },
                { label: 'Seizures, coma, paralysis', points: 3 },
            ],
        },
    ],
    results: [
        { min: -Infinity, max: 1, label: 'Score 0', risk: 'Dry Bite / No Envenomation', mortality: 'Observe 8-12h, repeat labs', colorVar: '--color-primary' },
        { min: 1, max: 4, label: 'Score 1-3', risk: 'Mild Envenomation', mortality: 'Consider observation vs antivenom', colorVar: '--color-primary' },
        { min: 4, max: 8, label: 'Score 4-7', risk: 'Moderate Envenomation', mortality: 'Antivenom indicated', colorVar: '--color-warning' },
        { min: 8, max: Infinity, label: 'Score 8+', risk: 'Severe Envenomation', mortality: 'Prompt antivenom + ICU assessment; dose by immediate life threats', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Change of 1 point = clinically significant worsening. Score alone does not select 8-12 initial CroFab vials; reserve that dose for immediately life-threatening effects such as shock or serious active bleeding (Lavonas 2011).',
    citations: [
        'Dart RC, et al. A prospective study of Crotalidae polyvalent immune Fab antivenom. Ann Emerg Med. 2001.',
        'EB Medicine. Evidence-Based Management of Snake Envenomations. 2023.',
    ],
};
// ---------------------------------------------------------------------------
// Snake Antivenom Dosing Calculator
// ---------------------------------------------------------------------------
export const SNAKE_ANTIVENOM_CALCULATOR = {
    id: 'snake-antivenom',
    title: 'Antivenom Dosing',
    subtitle: 'CroFab / Anavip for Pit Viper Bites',
    description: 'Calculates antivenom dosing with reconstitution instructions. Pediatric dose = adult dose. Severity grade alone does not select the higher initial CroFab dose.',
    fields: [
        {
            name: 'antivenom',
            label: 'Antivenom Available',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'CroFab (Ovine Fab)', points: 1 },
                { label: 'Anavip (Equine F(ab\')2)', points: 2 },
            ],
        },
        {
            name: 'lifeThreatening',
            label: 'Immediately life-threatening venom effects?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No: progression or coagulopathy without immediate life threat', points: 1 },
                { label: 'Yes: e.g., shock or serious active bleeding', points: 2 },
            ],
        },
        { name: 'pediatric', label: 'Pediatric patient', type: 'toggle', points: 0, description: 'Same dose as adults - based on venom amount' },
        { name: 'allergicRisk', label: 'Papain/papaya/bromelain allergy (CroFab risk)', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Lavonas EJ, et al. Unified treatment algorithm. BMC Emerg Med. 2011;11:2. https://pmc.ncbi.nlm.nih.gov/articles/PMC3042971/',
        'CroFab Prescribing Information. BTG International.',
        'Anavip Prescribing Information. Instituto Bioclon.',
    ],
    computeResult: (values) => {
        const antivenom = values.antivenom || 1;
        const lifeThreatening = values.lifeThreatening === 2;
        const pediatric = values.pediatric || 0;
        const allergicRisk = values.allergicRisk || 0;
        const pedsNote = pediatric ? '\n\n**Pediatric Note:** Same dose as adults. Adjust dilution volume for small children (100-150 mL for infants).' : '';
        const allergyNote = allergicRisk ? '\n\n**⚠️ Allergy Risk:** Higher reaction risk with papain/papaya/bromelain allergies. Have epinephrine ready. Benefits usually outweigh risks.' : '';
        if (antivenom === 1) {
            // CroFab
            const initialDose = lifeThreatening ? '8-12 vials' : '4-6 vials';
            return {
                value: initialDose,
                label: 'CroFab Initial Dose',
                description: `**CroFab Protocol:**

**Reconstitution:**
1. Reconstitute each vial with 18 mL NS
2. Mix by continuous inversion (1-2/sec) — **DO NOT SHAKE**
3. Should take < 7 minutes
4. Dilute total to 250 mL NS
5. Use within 4 hours

**Initial Dose:** ${initialDose} IV

**Dose selection:** 4-6 vials when indicated for progression or coagulopathy without immediate life threats. Reserve 8-12 vials for immediately life-threatening venom effects such as shock or serious active bleeding. Severity grade alone does not justify the higher initial dose.

**Administration:**
• Start slow: 25-50 mL/hr × 10 min
• If no reaction: increase to 250 mL/hr
• Total infusion ~60 min

**Maintenance (Controversial):**
• 2 vials at 6, 12, and 18 hours
• Consult Poison Control

**Reassess** 30-60 min post-infusion. Repeat if inadequate.${pedsNote}${allergyNote}`,
                colorVar: lifeThreatening ? '--color-danger' : '--color-warning',
            };
        }
        else {
            // Anavip
            return {
                value: '10 vials',
                label: 'Anavip Initial Dose',
                description: `**Anavip Protocol:**

**Reconstitution:**
1. Reconstitute each vial with 10 mL NS
2. Dilute total to 250 mL NS

**Initial Dose:** 10 vials IV over 60 min

**Administration:**
• Infuse over 60 minutes
• Monitor for anaphylaxis

**Repeat Dosing:**
• Repeat 10 vials every hour until control
• No scheduled maintenance required
• For recurrence: 4 vials as needed

**Advantages:**
• Longer half-life
• Lower recurrence rates
• No maintenance schedule${pedsNote}${allergyNote}`,
                colorVar: lifeThreatening ? '--color-danger' : '--color-warning',
            };
        }
    },
};
// ---------------------------------------------------------------------------
// Snakebite Recurrence Monitor Calculator
// ---------------------------------------------------------------------------
export const SNAKE_RECURRENCE_CALCULATOR = {
    id: 'snake-recurrence',
    title: 'Recurrence Monitor',
    subtitle: 'Late Coagulopathy After Antivenom',
    description: 'Identifies lab thresholds requiring retreatment. CroFab has 32-50% recurrence rate.',
    fields: [
        { name: 'inr', label: 'INR', type: 'number', valueIsPoints: true, points: 0 },
        { name: 'ptt', label: 'PTT (seconds)', type: 'number', valueIsPoints: true, points: 0 },
        { name: 'platelets', label: 'Platelets (thousands)', type: 'number', valueIsPoints: true, points: 0, description: 'e.g., enter 25 for 25,000' },
        { name: 'fibrinogen', label: 'Fibrinogen (mg/dL)', type: 'number', valueIsPoints: true, points: 0 },
        { name: 'daysPost', label: 'Days since antivenom', type: 'number', valueIsPoints: true, points: 0 },
        { name: 'bleeding', label: 'Any clinical bleeding', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Boyer LV, et al. Recurrence phenomena after immunoglobulin therapy. Ann Emerg Med. 2001.',
        'EB Medicine. Snake Envenomation Management. 2023.',
    ],
    computeResult: (values) => {
        const inr = values.inr || 0;
        const ptt = values.ptt || 0;
        const platelets = values.platelets || 999;
        const fibrinogen = values.fibrinogen || 999;
        const daysPost = values.daysPost || 0;
        const bleeding = values.bleeding || 0;
        const thresholds = [];
        let needsRetreat = false;
        if (inr > 3.0) {
            thresholds.push('INR > 3.0');
            needsRetreat = true;
        }
        if (ptt > 50) {
            thresholds.push('PTT > 50 sec');
            needsRetreat = true;
        }
        if (platelets < 25) {
            thresholds.push('Platelets < 25,000');
            needsRetreat = true;
        }
        if (fibrinogen < 50) {
            thresholds.push('Fibrinogen < 50 mg/dL');
            needsRetreat = true;
        }
        const multiComponent = thresholds.length >= 2;
        if (multiComponent)
            needsRetreat = true;
        const peakRisk = daysPost >= 2 && daysPost <= 7;
        if (bleeding && needsRetreat) {
            return {
                value: 'URGENT RETREAT',
                label: 'Active Bleeding + Coagulopathy',
                description: `**⛔ RETREATMENT INDICATED — ACTIVE BLEEDING**

**Abnormal parameters:**
${thresholds.map(t => `• ${t}`).join('\n')}

**Management:**
1. **Repeat antivenom** (CroFab 2-4 vials or Anavip 4 vials)
2. Blood products for SIGNIFICANT bleeding:
   • FFP for INR
   • Platelets if < 50k
   • Cryoprecipitate for fibrinogen < 100
3. Serial labs q4-6h
4. Consider admission/readmission

**Blood products alone only temporarily correct coagulopathy** — antivenom addresses underlying cause.

**Poison Control:** 1-800-222-1222`,
                colorVar: '--color-danger',
            };
        }
        if (needsRetreat) {
            return {
                value: 'RETREAT INDICATED',
                label: 'Lab Thresholds Met',
                description: `**RETREATMENT INDICATED**

**Abnormal parameters:**
${thresholds.map(t => `• ${t}`).join('\n')}
${multiComponent ? '\n**Multi-component coagulopathy present.**' : ''}

**No active bleeding — antivenom only:**
• CroFab: 2-4 vials
• Anavip: 4 vials

**Timeline:** ${peakRisk ? '**Peak risk period (days 2-7)**' : `Day ${daysPost} post-antivenom`}

**Follow-up labs:**
• Repeat in 6-12 hours
• Continue monitoring until stable

**Poison Control:** 1-800-222-1222`,
                colorVar: '--color-warning',
            };
        }
        // No retreatment needed
        const followUp = daysPost < 2 ? 'Schedule labs for days 2-3 and days 5-7.' :
            daysPost < 5 ? 'Repeat labs at days 5-7.' :
                daysPost < 7 ? 'One more check recommended around day 7.' :
                    'Past peak risk period. Clinical follow-up as needed.';
        return {
            value: 'MONITOR',
            label: 'Labs Acceptable',
            description: `**No retreatment currently indicated.**

**Current values within acceptable range.**

**Retreatment thresholds:**
• INR > 3.0
• PTT > 50 seconds
• Platelets < 25,000
• Fibrinogen < 50 mg/dL
• Multi-component coagulopathy

**Timing:** ${peakRisk ? '**Currently in peak risk period (days 2-7)**' : `Day ${daysPost} post-antivenom`}

**Follow-up:** ${followUp}

**Return precautions:** Bleeding, easy bruising, hematuria`,
            colorVar: '--color-primary',
        };
    },
};
// ---------------------------------------------------------------------------
// Coral Snake Protocol Calculator
// ---------------------------------------------------------------------------
export const CORAL_SNAKE_CALCULATOR = {
    id: 'coral-snake',
    title: 'Coral Snake Protocol',
    subtitle: 'Elapidae Envenomation Management',
    description: 'Coral snake evaluation and antivenom guidance. All patients require ICU admission.',
    fields: [
        { name: 'confirmed', label: 'Confirmed/suspected coral snake bite', type: 'toggle', points: 0 },
        { name: 'hoursPost', label: 'Hours since bite', type: 'number', points: 0 },
        {
            name: 'neuroSx',
            label: 'Neurotoxicity Signs',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None', points: 0 },
                { label: 'Ptosis, diplopia (early)', points: 1 },
                { label: 'Dysarthria, dysphagia, weakness', points: 2 },
                { label: 'Respiratory depression/failure', points: 3 },
            ],
        },
        { name: 'antivenomAvailable', label: 'Antivenom available at facility', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'FDA. Coral Snake Antivenin Lot Extension. 2024.',
        'StatPearls. Coral Snake Toxicity. 2024.',
    ],
    computeResult: (values) => {
        const neuroSx = values.neuroSx || 0;
        const hoursPost = values.hoursPost || 0;
        const antivenomAvailable = values.antivenomAvailable || 0;
        if (neuroSx >= 3) {
            return {
                value: 'RESPIRATORY FAILURE',
                label: 'Critical — Airway Emergency',
                description: `**⛔ RESPIRATORY FAILURE / IMPENDING**

**IMMEDIATE ACTIONS:**
1. **Intubate now** — do NOT wait
2. Prepare for prolonged mechanical ventilation (may be weeks)
3. Antivenom if available (may not reverse established toxicity)

**Antivenom (if available):**
• North American Coral Snake Antivenin (NACSA)
• 3-5 vials IV
• May not reverse established neurotoxicity (presynaptic toxin)

**Supportive care:**
• Full ICU support
• Paralysis may be prolonged
• Recovery possible with supportive care

**Poison Control:** 1-800-222-1222
• Coordinate antivenom acquisition
• Guidance on Coralmyn (Mexican alternative)`,
                colorVar: '--color-danger',
            };
        }
        if (neuroSx >= 1) {
            return {
                value: 'NEUROTOXICITY',
                label: 'Early Neurotoxicity — Give Antivenom',
                description: `**NEUROTOXICITY DEVELOPING — ANTIVENOM NOW**

**Signs present:** ${neuroSx === 1 ? 'Ptosis, diplopia (early signs)' : 'Dysarthria, dysphagia, weakness'}

**Antivenom:**
${antivenomAvailable ?
                    `• NACSA 3-5 vials IV
• Give at FIRST sign of neurotoxicity
• Earlier = better (presynaptic toxin may be irreversible once established)` :
                    `**⚠️ ANTIVENOM NOT AVAILABLE AT FACILITY**
• Contact Poison Control IMMEDIATELY: 1-800-222-1222
• Coordinate transfer or antivenom acquisition
• Coralmyn (Mexican) available through FDA investigational protocol`}

**Monitoring:**
• Neuro checks q1h
• Prepare for intubation
• ICU admission mandatory

**Once neurotoxicity develops, it may not fully reverse** — presynaptic toxin.`,
                colorVar: '--color-warning',
            };
        }
        // No symptoms yet
        const delayedRisk = hoursPost < 12 ? '**⚠️ Neurotoxicity may be delayed up to 12+ hours.** Patient is still at risk.' :
            hoursPost < 24 ? 'Approaching 24-hour mark. If no symptoms, good prognosis.' :
                'Past 24 hours without symptoms — low risk for delayed toxicity.';
        return {
            value: 'OBSERVE ICU',
            label: 'No Neurotoxicity — ICU Observation',
            description: `**ALL CORAL SNAKE BITES REQUIRE ICU ADMISSION**

**Current status:** No neurotoxicity yet (${hoursPost}h post-bite)

**Key Points:**
• Do NOT give antivenom prophylactically
• Give at FIRST sign of neurotoxicity
• Once symptoms start, progression can be rapid

${delayedRisk}

**ICU Monitoring:**
• Neuro checks q1-2h
• Respiratory monitoring
• Bedside spirometry if available
• Low threshold for intubation

**Watch for:**
• Ptosis (earliest sign)
• Diplopia
• Dysarthria, dysphagia
• Limb weakness
• Respiratory decline

**Minimum observation:** 24 hours ICU

**Poison Control:** 1-800-222-1222`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Caustic Ingestion Calculators
// -------------------------------------------------------------------
export const ZARGAR_CALCULATOR = {
    id: 'zargar',
    title: 'Zargar Classification',
    subtitle: 'Endoscopic Grading of Caustic Injury',
    description: 'Zargar classification grades endoscopic findings after caustic ingestion to predict stricture risk, guide management, and estimate prognosis.',
    fields: [
        {
            name: 'grade',
            label: 'Endoscopic Findings',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Grade 0: Normal mucosa', points: 0 },
                { label: 'Grade 1: Edema and hyperemia only', points: 1 },
                { label: 'Grade 2a: Friability, hemorrhages, superficial ulcers, blisters', points: 2 },
                { label: 'Grade 2b: Deep or circumferential ulceration', points: 3 },
                { label: 'Grade 3a: Focal areas of necrosis', points: 4 },
                { label: 'Grade 3b: Extensive necrosis', points: 5 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Zargar SA, et al. The role of fiberoptic endoscopy in the management of corrosive ingestion. Gastrointest Endosc. 1991;37(2):165-169.',
        'Contini S, Scarpignato C. Caustic injury of the upper gastrointestinal tract: a comprehensive review. World J Gastroenterol. 2013;19(25):3918-3930.',
    ],
    computeResult: (values) => {
        const grade = values['grade'] || 0;
        const grades = {
            0: {
                label: 'Grade 0 — Normal',
                stricture: 'Stricture risk: 0%',
                mortality: 'Mortality: Minimal',
                disposition: '**Disposition:** Discharge after observation. Advance diet as tolerated.',
                colorVar: '--color-primary',
            },
            1: {
                label: 'Grade 1 — Superficial',
                stricture: 'Stricture risk: 0%',
                mortality: 'Mortality: Minimal',
                disposition: '**Disposition:** Discharge with PPI. Liquid diet 24-48h, advance as tolerated. Follow-up in 1-2 weeks.',
                colorVar: '--color-primary',
            },
            2: {
                label: 'Grade 2a — Transmucosal',
                stricture: 'Stricture risk: <1%',
                mortality: 'Mortality: Low',
                disposition: '**Disposition:** Admit for observation. NPO initially, advance slowly. PPI + sucralfate. No routine steroids.',
                colorVar: '--color-warning',
            },
            3: {
                label: 'Grade 2b — Circumferential',
                stricture: 'Stricture risk: 70-100%',
                mortality: 'Mortality: Moderate (up to 12%)',
                disposition: '**Disposition:** ICU admission. NPO, TPN consideration. High stricture risk — early GI/surgery consult. Esophageal stent may be considered.',
                colorVar: '--color-danger',
            },
            4: {
                label: 'Grade 3a — Focal Necrosis',
                stricture: 'Stricture risk: High',
                mortality: 'Mortality: High (up to 65%)',
                disposition: '**Disposition:** ICU admission. Surgical consultation mandatory. Monitor for perforation. Consider emergent laparotomy if peritonitis.',
                colorVar: '--color-danger',
            },
            5: {
                label: 'Grade 3b — Extensive Necrosis',
                stricture: 'Stricture risk: Near 100% (if survival)',
                mortality: 'Mortality: Very High (>65%)',
                disposition: '**Disposition:** ICU admission. EMERGENT surgical exploration. Esophagectomy/gastrectomy may be required. High mortality without intervention.',
                colorVar: '--color-danger',
            },
        };
        const result = grades[grade];
        const description = `${result.stricture}\n\n${result.mortality}\n\n---\n\n${result.disposition}\n\n---\n\n**EGD Timing:**\n• Perform within 12-24 hours of ingestion\n• AVOID days 5-15 (perforation risk highest)\n• Repeat at 3 weeks if Grade 2b+ to assess stricture`;
        return {
            value: `Grade ${grade === 0 ? '0' : grade === 1 ? '1' : grade === 2 ? '2a' : grade === 3 ? '2b' : grade === 4 ? '3a' : '3b'}`,
            label: result.label,
            description,
            colorVar: result.colorVar,
        };
    },
};
export const CAUSTIC_AGENT_CALCULATOR = {
    id: 'caustic-agent',
    title: 'Caustic Agent Identifier',
    subtitle: 'Acid vs Alkali Characteristics',
    description: 'Identify the caustic agent type based on exposure history and expected injury pattern.',
    fields: [
        {
            name: 'agent',
            label: 'Agent Type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Alkali (e.g., drain cleaner, lye, ammonia, bleach)', points: 1 },
                { label: 'Acid (e.g., toilet bowl cleaner, battery acid, muriatic acid)', points: 2 },
                { label: 'Unknown', points: 3 },
            ],
        },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Contini S, Scarpignato C. Caustic injury of the upper gastrointestinal tract. World J Gastroenterol. 2013;19(25):3918-3930.',
        'Hoffman RS, et al. Caustics. In: Goldfrank\'s Toxicologic Emergencies. 11th ed. McGraw-Hill; 2019.',
    ],
    computeResult: (values) => {
        const agent = values['agent'] || 3;
        if (agent === 1) {
            return {
                value: 'Alkali',
                label: 'Alkali (Base) Ingestion',
                description: `**Mechanism:** Liquefactive necrosis\n• Penetrates DEEP into tissues\n• Saponifies fats, dissolves proteins\n• Damage continues until diluted\n\n**Injury Pattern:**\n• Esophagus > stomach (alkali is slippery, passes quickly)\n• Often WORSE than appearance suggests\n• Perforation risk higher\n\n**Common Agents:**\n• Drain cleaners (Drano, Liquid-Plumr)\n• Oven cleaners\n• Lye/caustic soda (NaOH)\n• Ammonia\n• Bleach (NaOCl)\n• Dishwasher detergent pods\n\n**Key Point:** Alkali injuries are typically MORE SEVERE than acid`,
                colorVar: '--color-danger',
            };
        }
        else if (agent === 2) {
            return {
                value: 'Acid',
                label: 'Acid Ingestion',
                description: `**Mechanism:** Coagulative necrosis\n• Forms protective eschar\n• Limits depth of penetration\n• Damage somewhat self-limiting\n\n**Injury Pattern:**\n• Stomach > esophagus (acid pools in stomach)\n• Gastric antrum/pylorus most affected\n• Eschar may hide underlying injury\n\n**Common Agents:**\n• Toilet bowl cleaners (HCl, H₂SO₄)\n• Battery acid (H₂SO₄)\n• Muriatic acid (HCl)\n• Rust removers\n• Pool chemicals\n\n**Key Point:** Coagulum formation provides some protection, but gastric injury may be severe`,
                colorVar: '--color-warning',
            };
        }
        else {
            return {
                value: 'Unknown',
                label: 'Unknown Agent',
                description: `**Management Approach:**\n• Treat as ALKALI (assume worst case)\n• Attempt to identify agent:\n  - Product container/label\n  - Poison Control: 1-800-222-1222\n  - Material Safety Data Sheet (MSDS)\n\n**Do NOT attempt to neutralize:**\n• No acids for alkali ingestion\n• No bases for acid ingestion\n• Exothermic reaction causes additional thermal injury\n\n**EGD is diagnostic** — will reveal injury pattern`,
                colorVar: '--color-warning',
            };
        }
    },
};
// -------------------------------------------------------------------
// Digoxin Toxicity Calculators
// -------------------------------------------------------------------
export const DIG_FAB_DOSING_CALCULATOR = {
    id: 'dig-fab-dosing',
    title: 'DigiFab Dosing',
    subtitle: 'Digoxin Immune Fab Calculation',
    description: 'Calculate DigiFab (Digibind) dosing for digoxin toxicity. Use KNOWN level method when available, otherwise estimate from ingested amount.',
    fields: [
        { name: 'method', label: 'Calculation Method', type: 'select', points: 0, selectOptions: [
                { label: 'Known digoxin level', points: 1 },
                { label: 'Estimated from ingestion', points: 2 },
                { label: 'Empiric (unknown)', points: 3 },
            ] },
        { name: 'level', label: 'Serum Digoxin (ng/mL)', type: 'number', valueIsPoints: true, points: 0, unit: 'ng/mL', description: 'If using level method' },
        { name: 'weight', label: 'Patient Weight', type: 'number', valueIsPoints: true, points: 0, unit: 'kg' },
        { name: 'ingested', label: 'Amount Ingested (mg)', type: 'number', valueIsPoints: true, points: 0, unit: 'mg', description: 'If using ingestion method' },
    ],
    results: [],
    thresholdNote: 'Each vial binds ~0.5 mg digoxin',
    citations: ['DigiFab prescribing information. BTG International Inc.'],
    computeResult: (values) => {
        const method = values['method'] || 1;
        const weight = values['weight'] || 70;
        const level = values['level'] || 0;
        const ingested = values['ingested'] || 0;
        let vials = 0;
        let calcMethod = '';
        if (method === 1 && level > 0) {
            // Known level: vials = (level ng/mL × weight kg) / 100
            vials = Math.ceil((level * weight) / 100);
            calcMethod = `Level method: (${level} × ${weight}) / 100`;
        }
        else if (method === 2 && ingested > 0) {
            // Ingestion: vials = ingested mg × 0.8 / 0.5, round up
            vials = Math.ceil((ingested * 0.8) / 0.5);
            calcMethod = `Ingestion method: (${ingested} × 0.8) / 0.5`;
        }
        else {
            // Empiric: 10-20 vials for life-threatening toxicity
            vials = 10;
            calcMethod = 'Empiric: 10 vials (range 10-20 for life-threatening)';
        }
        return {
            value: `${vials} vials`,
            label: 'DigiFab Dose',
            description: `**Calculation:** ${calcMethod}\n\n**Administration:**\n- Reconstitute each vial with 4 mL sterile water\n- Further dilute in NS to convenient volume\n- Infuse over 30 minutes (can give IV push if cardiac arrest)\n\n**Monitoring:**\n- Free digoxin levels will be FALSELY ELEVATED\n- Follow clinical response, K+, ECG\n- May repeat in 2-4 hours if needed`,
            colorVar: vials >= 10 ? '--color-danger' : '--color-warning',
        };
    },
};
export const DIG_ECG_CALCULATOR = {
    id: 'dig-ecg',
    title: 'Digoxin ECG Findings',
    subtitle: 'ECG Pattern Recognition Guide',
    description: 'Interactive guide to digoxin-related ECG changes. Distinguishes therapeutic effect from toxicity.',
    fields: [
        { name: 'scooped-st', label: 'Scooped ST segments (Salvador Dali)', type: 'toggle', points: 1, description: 'Downsloping ST depression with characteristic shape' },
        { name: 'short-qt', label: 'Shortened QTc', type: 'toggle', points: 1 },
        { name: 'flat-t', label: 'Flattened/Inverted T waves', type: 'toggle', points: 1 },
        { name: 'pvcs', label: 'Frequent PVCs', type: 'toggle', points: 2, description: 'Especially bigeminy' },
        { name: 'brady', label: 'Sinus bradycardia', type: 'toggle', points: 2 },
        { name: 'heart-block', label: 'AV block (any degree)', type: 'toggle', points: 3 },
        { name: 'junctional', label: 'Junctional rhythm', type: 'toggle', points: 3 },
        { name: 'bidirectional-vt', label: 'Bidirectional VT', type: 'toggle', points: 5, description: 'PATHOGNOMONIC for dig toxicity' },
        { name: 'afib-slow', label: 'AFib with slow/regular ventricular response', type: 'toggle', points: 4, description: 'Suggests complete heart block' },
    ],
    results: [
        { min: -Infinity, max: 3, label: 'Therapeutic Effect', risk: 'Normal dig effect', mortality: 'Not toxic', colorVar: '--color-primary' },
        { min: 3, max: 6, label: 'Possible Toxicity', risk: 'Consider toxicity', mortality: 'Check level, symptoms', colorVar: '--color-warning' },
        { min: 6, max: Infinity, label: 'Likely Toxicity', risk: 'High suspicion', mortality: 'Treat empirically', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Bidirectional VT is pathognomonic. "Regularized AFib" = complete heart block.',
    citations: ['Ma G, et al. Electrocardiographic manifestations: digitalis toxicity. J Emerg Med. 2001;20(2):145-152.'],
};
export const DIG_ACUTE_CHRONIC_CALCULATOR = {
    id: 'dig-acute-chronic',
    title: 'Acute vs Chronic Dig Toxicity',
    subtitle: 'Distinguish Presentation Patterns',
    description: 'Key differences between acute ingestion and chronic accumulation guide treatment approach.',
    fields: [
        { name: 'timing', label: 'Exposure Type', type: 'select', points: 0, selectOptions: [
                { label: 'Acute ingestion (single large dose)', points: 1 },
                { label: 'Chronic accumulation (daily use)', points: 2 },
            ] },
        { name: 'hyperkalemia', label: 'Hyperkalemia present', type: 'toggle', points: 1, description: 'K+ > 5.0 mEq/L' },
        { name: 'hypokalemia', label: 'Hypokalemia present', type: 'toggle', points: 0, description: 'K+ < 3.5 mEq/L' },
        { name: 'renal', label: 'Renal insufficiency', type: 'toggle', points: 0 },
        { name: 'gi-symptoms', label: 'Prominent GI symptoms', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Potassium is key: hyperK = acute, hypoK = chronic',
    citations: ['Hauptman PJ, Kelly RA. Digitalis. Circulation. 1999;99(9):1265-1270.'],
    computeResult: (values) => {
        const timing = values['timing'] || 0;
        const hyperK = values['hyperkalemia'] || 0;
        if (timing === 1 || hyperK) {
            return {
                value: 'ACUTE',
                label: 'Acute Digoxin Toxicity',
                description: '**Acute Pattern:**\n- Hyperkalemia (Na/K-ATPase blocked)\n- GI symptoms prominent early\n- Level may be very high but timing matters\n- More likely to need DigiFab\n- Activated charcoal if <2 hours\n\n**Key:** Treat hyperkalemia but AVOID calcium (stone heart controversy)',
                colorVar: '--color-danger',
            };
        }
        return {
            value: 'CHRONIC',
            label: 'Chronic Digoxin Toxicity',
            description: '**Chronic Pattern:**\n- Hypokalemia often present (potentiates toxicity)\n- Subtle symptoms, visual changes common\n- Lower levels may still be toxic\n- Often due to drug interaction or AKI\n- Replete K+ and Mg2+ aggressively\n\n**Key:** Address precipitant (dehydration, new drug, etc)',
            colorVar: '--color-warning',
        };
    },
};
export const DIG_ARRHYTHMIA_CALCULATOR = {
    id: 'dig-arrhythmia',
    title: 'Dig Toxicity Arrhythmias',
    subtitle: 'Arrhythmia Management Guide',
    description: 'Management approach for specific digoxin-related arrhythmias.',
    fields: [
        { name: 'rhythm', label: 'Arrhythmia Type', type: 'select', points: 0, selectOptions: [
                { label: 'Sinus bradycardia', points: 1 },
                { label: 'AV block (2nd/3rd degree)', points: 2 },
                { label: 'Atrial tachycardia with block', points: 3 },
                { label: 'Junctional tachycardia', points: 4 },
                { label: 'Ventricular ectopy / VT', points: 5 },
                { label: 'Bidirectional VT', points: 6 },
            ] },
        { name: 'unstable', label: 'Hemodynamically unstable', type: 'toggle', points: 5 },
    ],
    results: [],
    thresholdNote: 'DigiFab is first-line for life-threatening arrhythmias',
    citations: ['Lapostolle F, et al. Dig-specific Fab fragments. Intensive Care Med. 2008;34(6):1092-1098.'],
    computeResult: (values) => {
        const rhythm = values['rhythm'] || 0;
        const unstable = values['unstable'] || 0;
        if (unstable || rhythm >= 5) {
            return {
                value: 'DigiFab NOW',
                label: 'Life-Threatening - Immediate DigiFab',
                description: '**Immediate Actions:**\n1. DigiFab empiric dosing (10-20 vials)\n2. Treat hyperkalemia (insulin/glucose, bicarb)\n3. Atropine for bradyarrhythmias\n4. Pacing may be needed (but may not capture)\n5. Lidocaine or phenytoin for VT (not amiodarone!)\n\n**AVOID:**\n- Cardioversion if possible\n- Calcium (controversial)\n- Amiodarone\n- Procainamide',
                colorVar: '--color-danger',
            };
        }
        if (rhythm >= 2) {
            return {
                value: 'Consider DigiFab',
                label: 'Significant Arrhythmia',
                description: '**Management:**\n- Hold digoxin\n- Check level, electrolytes\n- Replete K+ and Mg2+\n- Atropine for symptomatic bradycardia\n- DigiFab if not improving or worsening\n\n**Monitoring:**\n- Continuous telemetry\n- Repeat ECG frequently\n- Serial potassium levels',
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'Supportive',
            label: 'Mild Arrhythmia',
            description: '**Management:**\n- Hold digoxin\n- Supportive care\n- Check level, electrolytes\n- Replete K+ and Mg2+\n- Monitor closely\n\n**Disposition:**\n- Telemetry admission\n- Reassess dig indication',
            colorVar: '--color-primary',
        };
    },
};
export const DIG_DRUG_INTERACTIONS_CALCULATOR = {
    id: 'dig-drug-interactions',
    title: 'Digoxin Drug Interactions',
    subtitle: 'Common Precipitants of Toxicity',
    description: 'Quick reference for drugs that increase digoxin levels or potentiate toxicity.',
    fields: [
        { name: 'amiodarone', label: 'Amiodarone', type: 'toggle', points: 2, description: 'Increases dig level 70-100%' },
        { name: 'verapamil', label: 'Verapamil/Diltiazem', type: 'toggle', points: 2, description: 'Increases dig level 50-75%' },
        { name: 'quinidine', label: 'Quinidine', type: 'toggle', points: 2, description: 'Doubles dig level' },
        { name: 'spironolactone', label: 'Spironolactone', type: 'toggle', points: 1, description: 'Increases dig level 25%' },
        { name: 'clarithromycin', label: 'Clarithromycin/Erythromycin', type: 'toggle', points: 1 },
        { name: 'diuretics', label: 'Loop/Thiazide diuretics', type: 'toggle', points: 1, description: 'Cause hypokalemia' },
        { name: 'renal', label: 'Acute kidney injury', type: 'toggle', points: 2, description: 'Reduced clearance' },
    ],
    results: [
        { min: -Infinity, max: 2, label: 'Low Risk', risk: 'Minimal interaction', mortality: 'Routine monitoring', colorVar: '--color-primary' },
        { min: 2, max: 4, label: 'Moderate Risk', risk: 'Significant interaction', mortality: 'Check level, consider dose reduction', colorVar: '--color-warning' },
        { min: 4, max: Infinity, label: 'High Risk', risk: 'Major interaction', mortality: 'Reduce dose 50%, frequent monitoring', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Multiple interactions are additive. Always check recent medication changes.',
    citations: ['Fromm MF, et al. Inhibition of P-glycoprotein-mediated drug transport. Circulation. 1999;99(4):552-557.'],
};
// -------------------------------------------------------------------
// Beta-Blocker Overdose Calculators
// -------------------------------------------------------------------
export const BB_HIET_CALCULATOR = {
    id: 'bb-hiet',
    title: 'High-Dose Insulin (HIET)',
    subtitle: 'Beta-Blocker/CCB Overdose',
    description: 'High-dose insulin euglycemic therapy (HIET) dosing for beta-blocker and CCB overdose.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg' },
        { name: 'current-dose', label: 'Current insulin rate (if running)', type: 'number', points: 0, unit: 'units/hr' },
    ],
    results: [],
    thresholdNote: 'Start dextrose before or with insulin. Check glucose q15-30 min initially.',
    citations: ['Engebretsen KM, et al. High-dose insulin therapy in beta-blocker and calcium channel-blocker poisoning. Clin Toxicol. 2011;49(4):277-283.'],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        if (!(weight > 0)) {
            return { value: '--', label: 'Enter weight', description: 'Enter the patient weight in kg. No dose is shown without a weight.', colorVar: '--color-text-muted' };
        }
        const current = values['current-dose'] || 0;
        const bolusDose = weight; // 1 unit/kg
        const startRate = weight; // 1 unit/kg/hr
        const maxRate = weight * 10; // up to 10 units/kg/hr in severe cases
        const dextroseRate = Math.round(weight * 0.5); // 0.5 g/kg/hr D10
        return {
            value: `${bolusDose} units`,
            label: 'HIET Protocol',
            description: `**Initial Bolus:** ${bolusDose} units IV (1 unit/kg)\n\n**Infusion:** Start ${startRate} units/hr (1 unit/kg/hr)\n- Titrate by 1-2 units/kg/hr every 10-15 min\n- Max: ${maxRate} units/hr (10 units/kg/hr) if refractory\n${current > 0 ? `\n**Current rate:** ${current} units/hr - consider increasing` : ''}\n\n**Dextrose:** D10 at ${dextroseRate} g/hr (~${Math.round(dextroseRate * 10)} mL/hr D10)\n- Check glucose q15-30 min initially\n- Target glucose 100-200 mg/dL\n- May need D20 or D25 via central line\n\n**Potassium:** Check q1h initially, replete aggressively\n\n**Duration:** Continue 24-48h, wean slowly`,
            colorVar: '--color-warning',
        };
    },
};
export const BB_GLUCAGON_CALCULATOR = {
    id: 'bb-glucagon',
    title: 'Glucagon Dosing',
    subtitle: 'Beta-Blocker Overdose',
    description: 'Glucagon dosing for beta-blocker overdose. Second-line to HIET in severe poisoning.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg' },
        { name: 'severe', label: 'Severe toxicity (SBP <90, HR <50)', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'Glucagon effect is transient. HIET is preferred for sustained effect.',
    citations: ['Bailey B. Glucagon in beta-blocker and calcium channel blocker overdoses. Clin Toxicol. 2003;41(5):595-602.'],
    computeResult: (values) => {
        const weight = values['weight'] || 70;
        const severe = values['severe'] || 0;
        const bolusDose = severe ? Math.min(10, Math.round(weight * 0.15)) : Math.min(5, Math.round(weight * 0.05));
        const infusionRate = bolusDose;
        return {
            value: `${bolusDose} mg IV`,
            label: 'Glucagon Protocol',
            description: `**Bolus:** ${bolusDose} mg IV over 1 minute\n- May repeat in 5-10 min if no response\n- Max single dose: 10 mg\n\n**Infusion:** ${infusionRate} mg/hr (equal to effective bolus dose/hr)\n\n**Preparation:**\n- Reconstitute each 1 mg vial with 1 mL diluent\n- Can dilute in NS for infusion\n- Large volumes needed - anticipate supply issues\n\n**Side Effects:**\n- Nausea/vomiting (common)\n- Hyperglycemia\n- Hypokalemia\n\n**Note:** Effect often transient (minutes). Start HIET for sustained inotropy.`,
            colorVar: severe ? '--color-danger' : '--color-warning',
        };
    },
};
export const BB_INTRALIPID_CALCULATOR = {
    id: 'bb-intralipid',
    title: 'Intralipid (ILE)',
    subtitle: 'Lipid Emulsion Therapy',
    description: 'Intravenous lipid emulsion for lipophilic drug toxicity (local anesthetics, beta-blockers, CCBs).',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg' },
        { name: 'cardiac-arrest', label: 'Cardiac arrest', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'Use 20% lipid emulsion. Most evidence for local anesthetic toxicity.',
    citations: ['AACT/ACMT lipid emulsion therapy workgroup. Clin Toxicol. 2016;54(10):1028-1032.'],
    computeResult: (values) => {
        const weight = values['weight'] || 70;
        const arrest = values['cardiac-arrest'] || 0;
        const bolusVolume = Math.round(weight * 1.5); // 1.5 mL/kg
        const infusionRate = Math.round(weight * 0.25 * 60); // 0.25 mL/kg/min in mL/hr
        const maxDose = Math.round(weight * 12); // 12 mL/kg max
        return {
            value: `${bolusVolume} mL`,
            label: 'Intralipid 20% Protocol',
            description: `**Initial Bolus:** ${bolusVolume} mL IV over 1 min (1.5 mL/kg)\n- May repeat bolus 1-2 times for persistent instability\n\n**Infusion:** ${infusionRate} mL/hr (0.25 mL/kg/min)\n- Continue for at least 10 min after stability achieved\n- Can double rate to 0.5 mL/kg/min if refractory\n\n**Maximum Dose:** ${maxDose} mL (12 mL/kg) in first 30 min\n\n${arrest ? '**CARDIAC ARREST:**\n- Give bolus during CPR\n- Continue ACLS\n- Consider ECMO if refractory\n' : ''}**Monitoring:**\n- Lipemic serum may affect lab values\n- Watch for pancreatitis, ARDS (rare)\n\n**Note:** Continue other resuscitation measures. ILE is rescue, not replacement.`,
            colorVar: arrest ? '--color-danger' : '--color-warning',
        };
    },
};
export const BB_PRESSORS_CALCULATOR = {
    id: 'bb-pressors',
    title: 'Vasopressor Selection',
    subtitle: 'Beta-Blocker Shock',
    description: 'Vasopressor choice and dosing for beta-blocker induced shock.',
    fields: [
        { name: 'sbp', label: 'Systolic BP', type: 'number', points: 0, unit: 'mmHg' },
        { name: 'hr', label: 'Heart Rate', type: 'number', points: 0, unit: 'bpm' },
        { name: 'shock-type', label: 'Predominant Shock', type: 'select', points: 0, selectOptions: [
                { label: 'Cardiogenic (low CO, adequate SVR)', points: 1 },
                { label: 'Vasodilatory (low SVR, adequate CO)', points: 2 },
                { label: 'Mixed/Unclear', points: 3 },
            ] },
    ],
    results: [],
    thresholdNote: 'HIET provides sustained inotropy. Pressors bridge to HIET effect.',
    citations: ['Levine M, et al. Critical Care Toxicology. 2017.'],
    computeResult: (values) => {
        const shockType = values['shock-type'] || 3;
        const hr = values['hr'] || 60;
        if (shockType === 1) {
            // Cardiogenic
            return {
                value: 'Epinephrine',
                label: 'Cardiogenic Shock Protocol',
                description: `**First-Line: Epinephrine**\n- Start 0.05-0.1 mcg/kg/min\n- Titrate to SBP >90, MAP >65\n- Provides both inotropy and chronotropy\n\n**Alternative: Dobutamine**\n- 5-20 mcg/kg/min\n- Better if SVR adequate\n- May cause hypotension (beta-2 effect)\n\n${hr < 50 ? '**Bradycardia:** Consider isoproterenol 2-10 mcg/min or pacing\n' : ''}\n**Key Point:** Start HIET concurrently - pressors alone often fail in severe poisoning.`,
                colorVar: '--color-danger',
            };
        }
        else if (shockType === 2) {
            // Vasodilatory
            return {
                value: 'Norepinephrine',
                label: 'Vasodilatory Shock Protocol',
                description: '**First-Line: Norepinephrine**\n- Start 0.1 mcg/kg/min\n- Titrate to MAP >65\n- Primarily alpha, some beta\n\n**Add Vasopressin if refractory:**\n- 0.04 units/min fixed dose\n- Catecholamine-sparing\n\n**Note:** If cardiogenic component develops, add epinephrine or dobutamine.\n\n**Key Point:** Pure vasodilatory shock less common in BB OD - reassess if not responding.',
                colorVar: '--color-warning',
            };
        }
        // Mixed
        return {
            value: 'Epinephrine + Norepinephrine',
            label: 'Mixed Shock Protocol',
            description: '**Start Both:**\n\n**Epinephrine:** 0.05-0.1 mcg/kg/min\n- Titrate for inotropy/chronotropy\n\n**Norepinephrine:** 0.05-0.1 mcg/kg/min\n- Titrate for SVR\n\n**Add:** Vasopressin 0.04 units/min if refractory\n\n**Key Point:**\n- HIET is cornerstone therapy\n- High-dose pressors often required\n- Consider early ECMO if not responding',
            colorVar: '--color-danger',
        };
    },
};
export const BB_AGENT_GUIDE_CALCULATOR = {
    id: 'bb-agent-guide',
    title: 'Beta-Blocker Agent Guide',
    subtitle: 'Drug-Specific Considerations',
    description: 'Important pharmacologic differences between beta-blockers affecting toxicity management.',
    fields: [
        { name: 'agent', label: 'Beta-Blocker', type: 'select', points: 0, selectOptions: [
                { label: 'Propranolol', points: 1 },
                { label: 'Sotalol', points: 2 },
                { label: 'Metoprolol/Atenolol', points: 3 },
                { label: 'Carvedilol/Labetalol', points: 4 },
                { label: 'Other/Unknown', points: 5 },
            ] },
    ],
    results: [],
    thresholdNote: 'Propranolol and sotalol are most dangerous in overdose.',
    citations: ['Love JN, et al. A comparison of combined amitriptyline/propranolol and amitriptyline/atenolol toxicity. J Toxicol Clin Toxicol. 2000;38(4):403-407.'],
    computeResult: (values) => {
        const agent = values['agent'] || 5;
        if (agent === 1) {
            return {
                value: 'PROPRANOLOL',
                label: 'High Risk - Membrane Stabilizing',
                description: '**Propranolol Toxicity:**\n\n**Unique Dangers:**\n- Sodium channel blockade (like TCA)\n- QRS widening, seizures\n- Highly lipophilic - crosses BBB\n- Most lethal beta-blocker in OD\n\n**Treatment Additions:**\n- Sodium bicarbonate for QRS >100ms\n- Seizure precautions, benzos PRN\n- Intralipid may help (lipophilic)\n\n**Standard Treatment + NaHCO3 boluses**',
                colorVar: '--color-danger',
            };
        }
        if (agent === 2) {
            return {
                value: 'SOTALOL',
                label: 'High Risk - QT Prolongation',
                description: '**Sotalol Toxicity:**\n\n**Unique Dangers:**\n- Class III antiarrhythmic (blocks K+ channels)\n- QT prolongation, Torsades de Pointes\n- Renally cleared - prolonged in AKI\n\n**Treatment Additions:**\n- Magnesium 2g IV, repeat at 5-15 min if TdP persists, then infusion\n- Isoproterenol or pacing to overdrive\n- Avoid QT-prolonging drugs\n- Hemodialysis can remove (if refractory)\n\n**Standard Treatment + Mg + Watch for TdP**',
                colorVar: '--color-danger',
            };
        }
        if (agent === 4) {
            return {
                value: 'CARVEDILOL/LABETALOL',
                label: 'Combined Alpha-Beta Blockade',
                description: '**Alpha + Beta Blockade:**\n\n**Unique Dangers:**\n- Combined alpha + beta blockade\n- More vasodilation than pure BB\n- Carvedilol highly lipophilic\n\n**Treatment Considerations:**\n- May need more vasopressors (alpha blockade)\n- Glucagon may be less effective\n- Intralipid may help (carvedilol)\n\n**Standard Treatment + Higher Pressor Doses**',
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'STANDARD BB',
            label: 'Typical Beta-Blocker',
            description: '**Standard Treatment Protocol:**\n\n**1. Supportive Care**\n- IV access, monitoring, fluids\n\n**2. HIET** (First-line for severe)\n- 1 unit/kg bolus, 1 unit/kg/hr infusion\n- Check glucose, K+ frequently\n\n**3. Glucagon** (Bridge while starting HIET)\n- 3-10 mg IV bolus, may repeat\n- Infusion at effective bolus dose/hr\n\n**4. Vasopressors** (Per shock type)\n- Epi for cardiogenic, norepi for vasodilatory\n\n**5. Intralipid** (Consider for lipophilic agents)\n\n**6. Consider ECMO** if refractory',
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// CCB Overdose Calculators
// -------------------------------------------------------------------
export const CCB_SHOCK_TYPE_CALCULATOR = {
    id: 'ccb-shock-type',
    title: 'CCB Shock Phenotype',
    subtitle: 'Vasodilatory vs Cardiogenic',
    description: 'CCB toxicity can cause vasodilatory or cardiogenic shock. Pattern guides treatment.',
    fields: [
        { name: 'agent', label: 'CCB Type', type: 'select', points: 0, selectOptions: [
                { label: 'Dihydropyridine (amlodipine, nifedipine)', points: 1 },
                { label: 'Non-DHP (verapamil, diltiazem)', points: 2 },
                { label: 'Unknown', points: 0 },
            ] },
        { name: 'hr', label: 'Heart Rate', type: 'number', points: 0, unit: 'bpm' },
        { name: 'sbp', label: 'Systolic BP', type: 'number', points: 0, unit: 'mmHg' },
        { name: 'skin', label: 'Warm, flushed skin', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'DHP = vasodilatory; Non-DHP = cardiogenic + vasodilatory',
    citations: ['St-Onge M, et al. Treatment for calcium channel blocker poisoning: systematic review. Clin Toxicol. 2014;52(9):926-944.'],
    computeResult: (values) => {
        const agent = values['agent'] || 0;
        const hr = values['hr'] || 80;
        if (agent === 1) {
            return {
                value: 'VASODILATORY',
                label: 'Dihydropyridine Pattern',
                description: '**DHP CCBs (Amlodipine, Nifedipine):**\n\n**Expected Pattern:**\n- Vasodilation (warm, flushed)\n- Reflex tachycardia (usually)\n- Less cardiac depression\n\n**Treatment Focus:**\n- Norepinephrine first-line\n- Vasopressin adjunct\n- HIET still beneficial\n- Calcium may help\n\n**Pearl:** DHPs are vascular-selective at therapeutic doses but lose selectivity in OD.',
                colorVar: '--color-warning',
            };
        }
        if (agent === 2 || hr < 60) {
            return {
                value: 'CARDIOGENIC',
                label: 'Non-DHP / Mixed Pattern',
                description: '**Non-DHP CCBs (Verapamil, Diltiazem):**\n\n**Expected Pattern:**\n- Bradycardia (often severe)\n- Conduction block (AV nodal depression)\n- Negative inotropy\n- Vasodilation also present\n\n**Treatment Focus:**\n- HIET is cornerstone therapy\n- Epinephrine for inotropy + chronotropy\n- Adult dose: calcium chloride 1-3g IV\n- Atropine (usually ineffective)\n- Pacing if refractory bradycardia\n\n**Child:** do not use the adult calcium dose.\n[Child: pediatric doses](#/tree/ccb-od/node/ccb-pediatric)\n\n**Pearl:** Verapamil more cardiodepressant than diltiazem.',
                colorVar: '--color-danger',
            };
        }
        return {
            value: 'ASSESS',
            label: 'Shock Pattern Unclear',
            description: '**Assessment:**\n- POCUS for cardiac function\n- Arterial line for waveform\n- PA catheter in severe cases\n\n**Treatment:** Start empiric treatment while assessing:\n- HIET (benefits both patterns)\n- Calcium boluses\n- Vasopressors based on presentation\n\n**DHP:** More vasodilation, reflex tachy\n**Non-DHP:** More cardiodepression, bradycardia',
            colorVar: '--color-warning',
        };
    },
};
export const CCB_CALCIUM_CALCULATOR = {
    id: 'ccb-calcium',
    title: 'Calcium Dosing',
    subtitle: 'CCB Toxicity',
    description: 'Adult doses. Calcium partially overcomes CCB receptor blockade. Use calcium chloride via central line when possible.',
    fields: [
        { name: 'access', label: 'IV Access', type: 'select', points: 0, selectOptions: [
                { label: 'Central line available', points: 1 },
                { label: 'Peripheral only', points: 2 },
            ] },
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg' },
    ],
    results: [],
    thresholdNote: 'Calcium chloride: 3x more elemental calcium than gluconate.',
    citations: ['Graudins A, et al. Calcium channel blocker and beta-blocker overdose: antidotes and adjunct therapies. Br J Clin Pharmacol. 2016;81(3):453-461.'],
    computeResult: (values) => {
        const access = values['access'] || 2;
        // The gram doses below are adult doses: say so, loudly for a child's weight.
        const weight = values['weight'] || 0;
        const child = weight > 0 && weight < 40;
        const note = child
            ? '**Weight under 40 kg: these gram doses are ADULT doses. Do not give them to a child.**\n[Child: pediatric doses](#/tree/ccb-od/node/ccb-pediatric)\n\n'
            : '**Adult doses.** For a child, do not use these.\n[Child: pediatric doses](#/tree/ccb-od/node/ccb-pediatric)\n\n';
        if (access === 1) {
            return {
                value: 'CaCl2',
                label: child ? 'Adult doses only: not for this weight' : 'Calcium Chloride Protocol',
                description: note + '**Calcium Chloride 10% (central line):**\n\n**Bolus:** 1-2g (10-20 mL) slow IV push\n- Can repeat every 10-20 min\n- Typical max: 3-4 boluses\n\n**Infusion:** 0.2-0.4 mL/kg/hr (20-40 mg/kg/hr)\n- Titrate to response\n- Monitor ionized calcium\n\n**Target:** iCa 2x normal (~2.0-2.5 mmol/L)\n\n**Monitoring:**\n- Ionized calcium q2-4h\n- Watch for hypercalcemia symptoms\n- Tissue necrosis if extravasates\n\n**Pearl:** 1g CaCl2 = 3g Ca gluconate',
                colorVar: child ? '--color-danger' : '--color-warning',
            };
        }
        return {
            value: 'Ca Gluconate',
            label: child ? 'Adult doses only: not for this weight' : 'Calcium Gluconate Protocol',
            description: note + '**Calcium Gluconate 10% (peripheral OK):**\n\n**Bolus:** 3-6g (30-60 mL) slow IV\n- Can repeat every 10-20 min\n- Safer for peripheral lines\n\n**Infusion:** 0.6-1.2 mL/kg/hr\n- Titrate to response\n- Monitor ionized calcium\n\n**Conversion:** 1g CaCl2 ≈ 3g Ca gluconate\n\n**Pearl:** Gluconate safer peripherally but requires 3x volume for same calcium delivery. Switch to chloride via central line when available.',
            colorVar: child ? '--color-danger' : '--color-warning',
        };
    },
};
export const CCB_PRESSORS_CALCULATOR = {
    id: 'ccb-pressors',
    title: 'CCB Vasopressor Guide',
    subtitle: 'Pressor Selection & Dosing',
    description: 'Vasopressor selection for CCB overdose based on shock phenotype.',
    fields: [
        { name: 'pattern', label: 'Shock Pattern', type: 'select', points: 0, selectOptions: [
                { label: 'Cardiogenic (low CO)', points: 1 },
                { label: 'Vasodilatory (low SVR)', points: 2 },
                { label: 'Mixed', points: 3 },
            ] },
    ],
    results: [],
    thresholdNote: 'High doses often required. HIET + calcium are primary therapies.',
    citations: ['St-Onge M, et al. Expert consensus on CCB poisoning. Crit Care Med. 2017;45(3):e306-e315.'],
    computeResult: (values) => {
        const pattern = values['pattern'] || 3;
        if (pattern === 1) {
            return {
                value: 'Epinephrine',
                label: 'Cardiogenic - Epinephrine First',
                description: '**Epinephrine:**\n- Start 0.05-0.1 mcg/kg/min\n- Titrate to effect (may need high doses)\n- Provides inotropy + chronotropy\n\n**Alternative:** Dobutamine 5-20 mcg/kg/min\n- Pure inotrope\n- May cause hypotension (beta-2)\n\n**Add norepinephrine if:**\n- Vasodilatory component\n- Hypotension persists despite adequate CO',
                colorVar: '--color-danger',
            };
        }
        if (pattern === 2) {
            return {
                value: 'Norepinephrine',
                label: 'Vasodilatory - Norepinephrine First',
                description: '**Norepinephrine:**\n- Start 0.1-0.2 mcg/kg/min\n- Titrate to MAP >65\n\n**Add Vasopressin:**\n- Adult dose: 0.04 units/min fixed\n- Catecholamine-sparing\n\n**Add Phenylephrine if:**\n- Pure alpha needed\n- Refractory vasodilation\n- Adult dose: 100-200 mcg/min\n\n**Child:** the vasopressin and phenylephrine doses are adult doses. Get the child dose from the poison center.\n[Child: pediatric doses](#/tree/ccb-od/node/ccb-pediatric)',
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'Combination',
            label: 'Mixed - Multi-Agent Approach',
            description: '**Start Both:**\n\n**Norepinephrine:** 0.1 mcg/kg/min\n- Titrate for SVR\n\n**Epinephrine:** 0.05 mcg/kg/min\n- Titrate for inotropy\n\n**Add Vasopressin (adult dose):** 0.04 units/min\n- Child: get the dose from the poison center\n[Child: pediatric doses](#/tree/ccb-od/node/ccb-pediatric)\n\n**Refractory?**\n- Methylene blue 1-2 mg/kg (vasoplegia)\n- ECMO consult\n\n**Remember:** Pressors bridge to HIET. Keep escalating HIET.',
            colorVar: '--color-danger',
        };
    },
};
export const CCB_INTRALIPID_CALCULATOR = {
    id: 'ccb-intralipid',
    title: 'Intralipid for CCB',
    subtitle: 'Lipid Emulsion Rescue',
    description: 'ILE may benefit lipophilic CCBs (verapamil) in refractory cases. Same protocol as local anesthetic toxicity.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg' },
        { name: 'agent', label: 'CCB Agent', type: 'select', points: 0, selectOptions: [
                { label: 'Verapamil (lipophilic)', points: 2 },
                { label: 'Diltiazem (moderate)', points: 1 },
                { label: 'DHP / Amlodipine (high lipophilicity)', points: 2 },
                { label: 'Unknown', points: 1 },
            ] },
    ],
    results: [],
    thresholdNote: 'Consider for refractory cases, especially lipophilic agents.',
    citations: ['Cave G, Harvey M. Lipid emulsion may augment early blood pressure recovery in CCB poisoning. J Med Toxicol. 2009;5(3):120-125.'],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        if (!(weight > 0)) {
            return { value: '--', label: 'Enter weight', description: 'Enter the patient weight in kg. No dose is shown without a weight.', colorVar: '--color-text-muted' };
        }
        const bolus = Math.round(weight * 1.5);
        const infusion = Math.round(weight * 0.25 * 60);
        const max = Math.round(weight * 12);
        return {
            value: `${bolus} mL`,
            label: 'Intralipid 20% Protocol',
            description: `**Bolus:** ${bolus} mL IV over 1 min (1.5 mL/kg)\n- May repeat 1-2x if persistent instability\n\n**Infusion:** ${infusion} mL/hr (0.25 mL/kg/min)\n- Continue 10+ min after stabilization\n\n**Max:** ${max} mL in first 30 min\n\n**When to Use:**\n- After HIET, calcium, pressors initiated\n- Refractory shock\n- Especially verapamil or amlodipine\n\n**Caution:**\n- May interfere with labs\n- Pancreatitis risk (rare)`,
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// Iron Overdose Calculators
// -------------------------------------------------------------------
export const IRON_CALC_CALCULATOR = {
    id: 'iron-calc',
    title: 'Elemental Iron Calculator',
    subtitle: 'Convert to Elemental Iron',
    description: 'Different iron salts contain different amounts of elemental iron. Calculate total elemental iron ingested.',
    fields: [
        { name: 'salt', label: 'Iron Salt', type: 'select', points: 0, selectOptions: [
                { label: 'Ferrous sulfate (20% elemental)', points: 20 },
                { label: 'Ferrous gluconate (12% elemental)', points: 12 },
                { label: 'Ferrous fumarate (33% elemental)', points: 33 },
                { label: 'Carbonyl iron (100% elemental)', points: 100 },
            ] },
        { name: 'amount', label: 'Amount Ingested', type: 'number', points: 0, unit: 'mg' },
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg' },
    ],
    results: [],
    thresholdNote: '>20 mg/kg = GI symptoms; >60 mg/kg = systemic toxicity risk',
    citations: ['Manoguerra AS, et al. Iron ingestion: AAPCC expert consensus guideline. Clin Toxicol. 2005;43(6):553-570.'],
    computeResult: (values) => {
        const saltPct = values['salt'] || 20;
        const amount = values['amount'] || 0;
        const weight = values['weight'] || 1;
        const elementalMg = Math.round(amount * saltPct / 100);
        const mgPerKg = Math.round(elementalMg / weight * 10) / 10;
        let risk = 'Low';
        let color = '--color-primary';
        let action = 'Observation at home may be appropriate';
        if (mgPerKg >= 60) {
            risk = 'Severe';
            color = '--color-danger';
            action = 'ED evaluation, likely deferoxamine';
        }
        else if (mgPerKg >= 40) {
            risk = 'Moderate-Severe';
            color = '--color-danger';
            action = 'ED evaluation, consider deferoxamine';
        }
        else if (mgPerKg >= 20) {
            risk = 'Mild-Moderate';
            color = '--color-warning';
            action = 'ED evaluation recommended';
        }
        return {
            value: `${mgPerKg} mg/kg`,
            label: `Elemental Iron: ${elementalMg} mg total`,
            description: `**Risk Level:** ${risk}\n\n**Calculation:**\n${amount} mg × ${saltPct}% = ${elementalMg} mg elemental iron\n${elementalMg} mg ÷ ${weight} kg = ${mgPerKg} mg/kg\n\n**Toxicity Thresholds:**\n- <20 mg/kg: Usually non-toxic\n- 20-40 mg/kg: GI symptoms likely\n- 40-60 mg/kg: Moderate toxicity\n- >60 mg/kg: Severe, systemic toxicity\n\n**Recommendation:** ${action}`,
            colorVar: color,
        };
    },
};
export const IRON_LEVEL_CALCULATOR = {
    id: 'iron-level',
    title: 'Serum Iron Interpretation',
    subtitle: 'Peak Level Guide',
    description: 'Serum iron levels guide management. Draw 4-6 hours post-ingestion for peak.',
    fields: [
        { name: 'level', label: 'Serum Iron', type: 'number', valueIsPoints: true, points: 0, unit: 'mcg/dL' },
        { name: 'tibc', label: 'TIBC (if available)', type: 'number', valueIsPoints: true, points: 0, unit: 'mcg/dL' },
        { name: 'timing', label: 'Hours Post-Ingestion', type: 'number', valueIsPoints: true, points: 0, unit: 'hours' },
    ],
    results: [],
    thresholdNote: 'Peak iron at 4-6h. Level >500 mcg/dL = severe toxicity.',
    citations: ['Tenenbein M. Unit-dose packaging of iron supplements and reduction of iron poisoning. Arch Pediatr Adolesc Med. 2005;159(6):557-560.'],
    computeResult: (values) => {
        const level = values['level'] || 0;
        const timing = values['timing'] || 4;
        let severity = 'Normal';
        let color = '--color-primary';
        let rec = 'No chelation needed';
        if (level > 1000) {
            severity = 'Severe';
            color = '--color-danger';
            rec = 'Deferoxamine indicated. ICU admission.';
        }
        else if (level > 500) {
            severity = 'Moderate-Severe';
            color = '--color-danger';
            rec = 'Strong indication for deferoxamine';
        }
        else if (level > 350) {
            severity = 'Moderate';
            color = '--color-warning';
            rec = 'Consider deferoxamine if symptomatic';
        }
        else if (level > 150) {
            severity = 'Mild';
            color = '--color-warning';
            rec = 'Monitor, supportive care';
        }
        return {
            value: `${level} mcg/dL`,
            label: `${severity} Toxicity`,
            description: `**Interpretation:**\n- Normal: 50-150 mcg/dL\n- Mild toxicity: 150-350 mcg/dL\n- Moderate: 350-500 mcg/dL\n- Severe: >500 mcg/dL\n\n${timing < 4 ? '**⚠️ Level drawn early** - may not reflect peak. Repeat at 4-6h post-ingestion.\n' : ''}\n**Recommendation:** ${rec}\n\n**Note:** TIBC is NOT useful for predicting toxicity. Don\'t wait for iron > TIBC to treat.`,
            colorVar: color,
        };
    },
};
export const IRON_DFO_CALCULATOR = {
    id: 'iron-dfo',
    title: 'Deferoxamine Dosing',
    subtitle: 'Iron Chelation Protocol',
    description: 'Deferoxamine chelates free iron. Indicated for severe iron toxicity.',
    fields: [
        { name: 'weight', label: 'Patient Weight', type: 'number', points: 0, unit: 'kg' },
        { name: 'severity', label: 'Severity', type: 'select', points: 0, selectOptions: [
                { label: 'Moderate (symptomatic, iron 350-500)', points: 1 },
                { label: 'Severe (iron >500, shock, AMS)', points: 2 },
            ] },
    ],
    results: [],
    thresholdNote: 'Max 6g/24h in adults. Vin rosé urine confirms iron binding.',
    citations: ['Howland MA. Deferoxamine. In: Nelson LS, et al. Goldfrank\'s Toxicologic Emergencies. 11th ed.'],
    computeResult: (values) => {
        const weight = values['weight'] || 70;
        const severity = values['severity'] || 1;
        const rate = 15; // mg/kg/hr
        const hourlyDose = Math.round(weight * rate);
        return {
            value: `${hourlyDose} mg/hr`,
            label: 'Deferoxamine Protocol',
            description: `**Infusion Rate:** ${hourlyDose} mg/hr (15 mg/kg/hr)\n- Start at 5 mg/kg/hr, increase as tolerated\n- Max rate: 15 mg/kg/hr\n- Max daily dose: 6g/24h\n\n**Administration:**\n- IV infusion only (not IM for acute)\n- Dilute in NS or D5W\n- Slow initial rate, watch for hypotension\n\n**Duration:**\n- Continue until:\n  - Vin rosé urine clears\n  - Iron level <150 mcg/dL\n  - Clinically improved\n  - Usually 24-48h\n\n**Monitoring:**\n- BP (hypotension common if too fast)\n- Urine color (vin rosé = working)\n- Pulmonary status if >24h (ARDS risk)\n\n${severity === 2 ? '**Severe toxicity:** Consider continuous infusion, ICU admission' : ''}`,
            colorVar: severity === 2 ? '--color-danger' : '--color-warning',
        };
    },
};
export const IRON_WBI_CALCULATOR = {
    id: 'iron-wbi',
    title: 'Whole Bowel Irrigation',
    subtitle: 'GI Decontamination for Iron',
    description: 'WBI with PEG solution for significant iron ingestion. Iron is not adsorbed by activated charcoal.',
    fields: [
        { name: 'age', label: 'Patient Age', type: 'select', points: 0, selectOptions: [
                { label: 'Child (1-5 years)', points: 1 },
                { label: 'Child (6-12 years)', points: 2 },
                { label: 'Adolescent/Adult', points: 3 },
            ] },
    ],
    results: [],
    thresholdNote: 'WBI indicated for significant ingestion with tablets visible on XR.',
    citations: ['Position paper: Whole bowel irrigation. J Toxicol Clin Toxicol. 2004;42(6):843-854.'],
    computeResult: (values) => {
        const age = values['age'] || 3;
        let rate = '1.5-2 L/hr';
        if (age === 1)
            rate = '500 mL/hr';
        else if (age === 2)
            rate = '1 L/hr';
        return {
            value: rate,
            label: 'WBI Protocol',
            description: `**Rate:** ${rate} via NG tube\n\n**Solution:** GoLYTELY, CoLyte, or NuLYTELY\n\n**Endpoint:** Clear rectal effluent AND tablets cleared on repeat XR\n\n**Contraindications:**\n- Ileus or obstruction\n- GI hemorrhage\n- Unprotected airway\n- Hemodynamic instability\n\n**Tips:**\n- Elevate HOB 45°\n- Ondansetron for nausea\n- May take 4-6+ hours\n- Confirm iron tablets on initial XR\n\n**Note:** Activated charcoal does NOT bind iron.`,
            colorVar: '--color-warning',
        };
    },
};
export const IRON_STAGES_CALCULATOR = {
    id: 'iron-stages',
    title: 'Iron Toxicity Stages',
    subtitle: 'Clinical Progression',
    description: 'Classic 5-stage progression of iron poisoning. Guides assessment and prognosis.',
    fields: [
        { name: 'timing', label: 'Hours Since Ingestion', type: 'number', points: 0, unit: 'hours' },
        { name: 'symptoms', label: 'Current Symptoms', type: 'select', points: 0, selectOptions: [
                { label: 'GI (N/V, diarrhea, abdominal pain)', points: 1 },
                { label: 'Apparent improvement / latent', points: 2 },
                { label: 'Shock, metabolic acidosis, AMS', points: 3 },
                { label: 'Hepatotoxicity (RUQ pain, coagulopathy)', points: 4 },
                { label: 'GI scarring / obstruction (late)', points: 5 },
            ] },
    ],
    results: [],
    thresholdNote: 'Quiescent phase can be misleading. Anticipate stage 3 in serious ingestions.',
    citations: ['Anderson BD, et al. Iron poisoning. In: Critical Care Toxicology. 2017.'],
    computeResult: (values) => {
        const timing = values['timing'] || 0;
        const symptoms = values['symptoms'] || 1;
        let stage = '1';
        let desc = '';
        if (symptoms === 5 || timing > 72) {
            stage = '5';
            desc = '**Stage 5: GI Scarring (2-8 weeks)**\n- Gastric outlet obstruction\n- Small bowel strictures\n- May require surgical intervention\n- Result of direct mucosal injury';
        }
        else if (symptoms === 4 || timing > 48) {
            stage = '4';
            desc = '**Stage 4: Hepatotoxicity (2-3 days)**\n- Hepatic necrosis\n- Coagulopathy\n- Hypoglycemia\n- Elevated LFTs\n- May progress to hepatic failure';
        }
        else if (symptoms === 3 || (timing > 12 && timing <= 48)) {
            stage = '3';
            desc = '**Stage 3: Shock (12-48h)**\n- Cardiovascular collapse\n- Severe metabolic acidosis\n- Coagulopathy\n- Renal failure\n- ARDS\n- This is when deaths occur';
        }
        else if (symptoms === 2 || (timing > 6 && timing <= 12)) {
            stage = '2';
            desc = '**Stage 2: Quiescent (6-24h)**\n- GI symptoms resolve\n- Appears to improve\n- ⚠️ MISLEADING - free iron redistributing\n- Check iron level, lactate\n- Do NOT discharge during this phase';
        }
        else {
            stage = '1';
            desc = '**Stage 1: GI (0-6h)**\n- Nausea, vomiting\n- Abdominal pain\n- Diarrhea (may be bloody)\n- Direct corrosive effect\n- Severity predicts systemic toxicity';
        }
        return {
            value: `Stage ${stage}`,
            label: 'Iron Toxicity Stage',
            description: desc + '\n\n**Management by Stage:**\n- Stage 1-2: GI decon, monitor, check level\n- Stage 3-4: Aggressive DFO, ICU, supportive\n- Stage 5: Surgical consultation',
            colorVar: parseInt(stage) >= 3 ? '--color-danger' : '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// CO Toxicity Calculators
// -------------------------------------------------------------------
export const CO_LEVEL_CALCULATOR = {
    id: 'co-level',
    title: 'COHb Interpretation',
    subtitle: 'Carboxyhemoglobin Level Guide',
    description: 'Interpret carboxyhemoglobin levels in context. Symptoms don\'t always correlate with level.',
    fields: [
        { name: 'cohb', label: 'COHb Level', type: 'number', points: 0, unit: '%' },
        { name: 'smoker', label: 'Active smoker', type: 'toggle', points: 0 },
        { name: 'symptoms', label: 'Severe symptoms (AMS, syncope, chest pain)', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Level does NOT predict outcome. Treat based on symptoms + exposure.',
    citations: ['Hampson NB. U.S. mortality from carbon monoxide poisoning. Ann Emerg Med. 2016;68(1):37-43.'],
    computeResult: (values) => {
        const cohb = values['cohb'] || 0;
        const smoker = values['smoker'] || 0;
        const symptoms = values['symptoms'] || 0;
        let severity = 'Normal';
        let color = '--color-primary';
        let expected = '< 3%';
        if (smoker)
            expected = '3-10% (smoker baseline)';
        if (cohb > 25 || symptoms) {
            severity = 'Severe';
            color = '--color-danger';
        }
        else if (cohb > 15) {
            severity = 'Moderate';
            color = '--color-warning';
        }
        else if (cohb > 10) {
            severity = 'Mild';
            color = '--color-warning';
        }
        else if (cohb > 3 && !smoker) {
            severity = 'Elevated';
            color = '--color-warning';
        }
        return {
            value: `${cohb}%`,
            label: `${severity} COHb`,
            description: `**Normal Range:** ${expected}\n\n**COHb Correlation:**\n- <10%: Often asymptomatic\n- 10-20%: Headache, nausea\n- 20-30%: Confusion, dizziness\n- 30-40%: Syncope, tachycardia\n- 40-60%: Coma, seizures\n- >60%: Death\n\n**⚠️ Important:**\n- Level may be low if O2 given pre-hospital\n- Symptoms don't always correlate\n- Delayed neuro sequelae possible even with "mild" levels\n- Check lactate (co-ingestion with cyanide)`,
            colorVar: color,
        };
    },
};
export const CO_HBO_CALCULATOR = {
    id: 'co-hbo',
    title: 'HBO Criteria',
    subtitle: 'Hyperbaric Oxygen Indications',
    description: 'Indications for hyperbaric oxygen therapy in CO poisoning. Evidence is debated but HBO may reduce delayed neurologic sequelae.',
    fields: [
        { name: 'loc', label: 'Loss of consciousness', type: 'toggle', points: 3 },
        { name: 'neuro', label: 'Neurologic symptoms (confusion, ataxia)', type: 'toggle', points: 2 },
        { name: 'cardiac', label: 'Cardiac ischemia/arrhythmia', type: 'toggle', points: 3 },
        { name: 'cohb25', label: 'COHb > 25%', type: 'toggle', points: 2 },
        { name: 'pregnant', label: 'Pregnant', type: 'toggle', points: 3 },
        { name: 'metabolic', label: 'Severe metabolic acidosis', type: 'toggle', points: 2 },
    ],
    results: [
        { min: -Infinity, max: 2, label: 'NBO2', risk: 'HBO not indicated', mortality: '100% O2 via NRB', colorVar: '--color-primary' },
        { min: 2, max: 4, label: 'Consider HBO', risk: 'May benefit', mortality: 'Discuss with HBO center', colorVar: '--color-warning' },
        { min: 4, max: Infinity, label: 'HBO Indicated', risk: 'Strong indication', mortality: 'Contact HBO center', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Contact HBO center early. Transport time matters.',
    citations: ['Weaver LK, et al. Hyperbaric oxygen for acute CO poisoning. N Engl J Med. 2002;347(14):1057-1067.'],
};
export const CO_HALF_LIFE_CALCULATOR = {
    id: 'co-half-life',
    title: 'COHb Half-Life',
    subtitle: 'Elimination by Oxygen Type',
    description: 'CO elimination depends on oxygen concentration. Higher FiO2 = faster clearance.',
    fields: [
        { name: 'o2type', label: 'Oxygen Therapy', type: 'select', points: 0, selectOptions: [
                { label: 'Room air (21%)', points: 1 },
                { label: 'NRB mask (100% at 1 ATA)', points: 2 },
                { label: 'HBO (100% at 2.5-3 ATA)', points: 3 },
            ] },
        { name: 'cohb', label: 'Current COHb', type: 'number', points: 0, unit: '%' },
    ],
    results: [],
    thresholdNote: 'HBO shortens half-life to 20-30 min. NRB is standard treatment.',
    citations: ['Weaver LK. Carbon monoxide poisoning. N Engl J Med. 2009;360(12):1217-1225.'],
    computeResult: (values) => {
        const o2type = values['o2type'] || 2;
        const cohb = values['cohb'] || 20;
        let halfLife = 320; // room air
        let o2desc = 'Room Air';
        if (o2type === 2) {
            halfLife = 74;
            o2desc = '100% O2 NRB';
        }
        else if (o2type === 3) {
            halfLife = 23;
            o2desc = 'HBO (2.5-3 ATA)';
        }
        // Estimate time to reach <5%
        const timeTo5 = Math.round(Math.log(cohb / 5) / Math.log(2) * halfLife);
        return {
            value: `${halfLife} min`,
            label: `Half-Life on ${o2desc}`,
            description: `**COHb Half-Life by O2 Delivery:**\n- Room air: ~320 min (5-6 hours)\n- 100% NRB: ~74 min (~1.25 hours)\n- HBO: ~23 min\n\n**Estimated Time to COHb <5%:**\nFrom ${cohb}% → ${timeTo5} minutes (~${Math.round(timeTo5 / 60)} hours)\n\n**Treatment:**\n- Start 100% O2 immediately\n- Continue until symptoms resolve AND COHb <5%\n- Minimum 6 hours O2 even if asymptomatic\n- HBO if indicated (see criteria)`,
            colorVar: '--color-primary',
        };
    },
};
export const CO_PREGNANCY_CALCULATOR = {
    id: 'co-pregnancy',
    title: 'CO in Pregnancy',
    subtitle: 'Fetal Considerations',
    description: 'Fetal hemoglobin has higher CO affinity. Maternal COHb underestimates fetal exposure.',
    fields: [
        { name: 'maternal-cohb', label: 'Maternal COHb', type: 'number', points: 0, unit: '%' },
        { name: 'ga', label: 'Gestational Age', type: 'number', points: 0, unit: 'weeks' },
        { name: 'symptoms', label: 'Maternal symptoms present', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'Lower threshold for HBO in pregnancy. Fetal COHb peaks later.',
    citations: ['Elkharrat D, et al. Acute CO intoxication and hyperbaric oxygen in pregnancy. Intensive Care Med. 1991;17(5):289-292.'],
    computeResult: (values) => {
        const cohb = values['maternal-cohb'] || 0;
        const symptoms = values['symptoms'] || 0;
        return {
            value: 'LOWER THRESHOLD',
            label: 'Pregnancy CO Exposure',
            description: `**Maternal COHb:** ${cohb}%\n\n**Key Points:**\n- Fetal Hb has HIGHER CO affinity\n- Fetal COHb may be 10-15% higher than maternal\n- Fetal COHb peaks 4-6h AFTER maternal peak\n- Fetal elimination slower (longer half-life)\n\n**Treatment:**\n- Prolonged high-flow O2 (minimum 5× maternal treatment time)\n- Lower threshold for HBO consideration\n- OB consultation\n- Fetal monitoring\n\n**HBO in Pregnancy:**\n- Generally considered safe\n- Strong indication if any maternal symptoms\n- May prevent fetal demise, preterm labor\n\n${cohb > 15 || symptoms ? '**⚠️ HBO STRONGLY RECOMMENDED** given pregnancy' : '**Continue 100% O2**, consider HBO consultation'}`,
            colorVar: cohb > 15 || symptoms ? '--color-danger' : '--color-warning',
        };
    },
};
export const CO_CYANIDE_CALCULATOR = {
    id: 'co-cyanide',
    title: 'CO + Cyanide',
    subtitle: 'Smoke Inhalation Coexposure',
    description: 'Structure fires produce both CO and cyanide. Combined toxicity is synergistic.',
    fields: [
        { name: 'fire', label: 'Enclosed space fire', type: 'toggle', points: 2 },
        { name: 'soot', label: 'Soot in airway/nares', type: 'toggle', points: 2 },
        { name: 'lactate', label: 'Lactate > 10 mmol/L', type: 'toggle', points: 3 },
        { name: 'refractory', label: 'Refractory hypotension', type: 'toggle', points: 2 },
        { name: 'ams', label: 'Coma / profound AMS', type: 'toggle', points: 2 },
    ],
    results: [
        { min: -Infinity, max: 3, label: 'Low Suspicion', risk: 'CO likely predominant', mortality: 'Standard CO treatment', colorVar: '--color-primary' },
        { min: 3, max: 6, label: 'Moderate Suspicion', risk: 'Consider cyanide coexposure', mortality: 'Empiric hydroxocobalamin if severe', colorVar: '--color-warning' },
        { min: 6, max: Infinity, label: 'High Suspicion', risk: 'Likely cyanide toxicity', mortality: 'Give hydroxocobalamin', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Lactate > 10 with smoke inhalation = empiric hydroxocobalamin.',
    citations: ['Baud FJ, et al. Elevated blood cyanide concentrations in victims of smoke inhalation. N Engl J Med. 1991;325(25):1761-1766.'],
};
// -------------------------------------------------------------------
// Methemoglobinemia Tools
// -------------------------------------------------------------------
export const METHB_LEVEL_CALCULATOR = {
    id: 'methb-level',
    title: 'MetHb Level Interpreter',
    subtitle: 'Symptom Severity by Level',
    description: 'Interprets methemoglobin level and expected symptoms. Helps guide treatment decisions.',
    fields: [
        { name: 'methb', label: 'MetHb Level', type: 'number', points: 0, valueIsPoints: true, unit: '%' },
    ],
    results: [],
    thresholdNote: 'Treat if symptomatic at ANY level, or MetHb >30% even if asymptomatic.',
    citations: [
        'Cortazzo JA, Lichtman AD. Methemoglobinemia: A Review and Recommendations for Management. J Cardiothorac Vasc Anesth. 2014;28(4):1043-1047.',
    ],
    computeResult: (values) => {
        const methb = values['methb'] || 0;
        if (methb <= 0)
            return { value: '--', label: 'Enter MetHb %', description: 'Enter co-oximetry MetHb level.', colorVar: '--color-text-muted' };
        if (methb < 3)
            return { value: methb + '%', label: 'Normal', description: 'Normal MetHb level (<3%).\nNo treatment needed.', colorVar: '--color-primary' };
        if (methb < 15)
            return { value: methb + '%', label: 'Mild', description: 'Mild elevation (3-15%).\nMay have subtle cyanosis.\nRemove offending agent, supportive care.\nMonitor for symptom development.', colorVar: '--color-info' };
        if (methb < 30)
            return { value: methb + '%', label: 'Moderate', description: 'Moderate (15-30%).\nFatigue, headache, dyspnea, tachycardia.\nConsider methylene blue if symptomatic.\nCheck G6PD status.', colorVar: '--color-warning' };
        if (methb < 50)
            return { value: methb + '%', label: 'Severe', description: 'Severe (30-50%).\nConfusion, syncope, chest pain, severe dyspnea.\nMETHYLENE BLUE INDICATED.\n1-2 mg/kg IV over 5 min.', colorVar: '--color-danger' };
        if (methb < 70)
            return { value: methb + '%', label: 'Life-Threatening', description: 'Life-threatening (50-70%).\nArrhythmias, seizures, coma.\nIMMEDIATE methylene blue.\nConsider exchange transfusion if G6PD+ or refractory.', colorVar: '--color-danger' };
        return { value: methb + '%', label: 'Usually Fatal', description: 'Usually fatal (>70%).\nExchange transfusion may be required.\nMaximal resuscitative efforts.', colorVar: '--color-danger' };
    },
};
export const METHB_BLUE_DOSING_CALCULATOR = {
    id: 'methb-blue-dosing',
    title: 'Methylene Blue Dosing',
    subtitle: 'Weight-Based MB Calculation',
    description: 'Calculates methylene blue dose for methemoglobinemia. Standard: 1-2 mg/kg IV.',
    fields: [
        { name: 'weight', label: 'Weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg' },
    ],
    results: [],
    thresholdNote: 'Max total dose: 7 mg/kg. Higher doses can paradoxically CAUSE MetHb. Contraindicated in G6PD deficiency.',
    citations: [
        'Skold A, et al. Methemoglobinemia: Pathogenesis, Diagnosis, and Management. South Med J. 2011;104(11):757-761.',
    ],
    computeResult: (values) => {
        const weight = values['weight'] || 0;
        if (weight <= 0)
            return { value: '--', label: 'Enter weight', description: 'Enter patient weight in kg.', colorVar: '--color-text-muted' };
        const dose1 = Math.round(weight * 1);
        const dose2 = Math.round(weight * 2);
        const maxDose = Math.round(weight * 7);
        const volume1 = Math.round(dose1 / 10 * 10) / 10; // 1% solution = 10 mg/mL
        const volume2 = Math.round(dose2 / 10 * 10) / 10;
        return {
            value: dose1 + '-' + dose2 + ' mg',
            label: 'Methylene Blue Dose',
            description: 'Standard dose: 1-2 mg/kg IV over 5 minutes\n\nFor ' + weight + ' kg patient:\n• 1 mg/kg = ' + dose1 + ' mg (' + volume1 + ' mL of 1% solution)\n• 2 mg/kg = ' + dose2 + ' mg (' + volume2 + ' mL of 1% solution)\n\nMax total dose: ' + maxDose + ' mg (7 mg/kg)\n\nMay repeat in 30-60 min if no response.\nExpect blue-green urine (normal).',
            colorVar: '--color-primary',
        };
    },
};
export const METHB_FUNCTIONAL_HB_CALCULATOR = {
    id: 'methb-functional-hb',
    title: 'Functional Hemoglobin',
    subtitle: 'True O2-Carrying Capacity',
    description: 'Calculates functional hemoglobin = Total Hb × (1 - MetHb%). Determines actual oxygen-carrying capacity.',
    fields: [
        { name: 'hb', label: 'Total Hemoglobin', type: 'number', points: 0, valueIsPoints: true, unit: 'g/dL' },
        { name: 'methb', label: 'MetHb Level', type: 'number', points: 0, valueIsPoints: true, unit: '%' },
    ],
    results: [],
    thresholdNote: 'Functional Hb <7 g/dL may need transfusion in addition to methylene blue.',
    citations: [
        'Cortazzo JA, Lichtman AD. Methemoglobinemia: A Review and Recommendations for Management. J Cardiothorac Vasc Anesth. 2014;28(4):1043-1047.',
    ],
    computeResult: (values) => {
        const hb = values['hb'] || 0;
        const methb = values['methb'] || 0;
        if (hb <= 0 || methb < 0)
            return { value: '--', label: 'Enter values', description: 'Enter total Hb and MetHb %.', colorVar: '--color-text-muted' };
        const functionalHb = Math.round(hb * (1 - methb / 100) * 10) / 10;
        let interpretation = '';
        let colorVar = '--color-primary';
        if (functionalHb < 5) {
            interpretation = 'CRITICAL: Severe anemia with inadequate O2 delivery. Immediate intervention required.';
            colorVar = '--color-danger';
        }
        else if (functionalHb < 7) {
            interpretation = 'Significant impairment. Consider transfusion if symptomatic or hemodynamically unstable.';
            colorVar = '--color-danger';
        }
        else if (functionalHb < 10) {
            interpretation = 'Moderate impairment. May tolerate if young/healthy. Lower threshold to treat MetHb in this patient.';
            colorVar = '--color-warning';
        }
        else {
            interpretation = 'Adequate O2-carrying capacity. Treat MetHb per standard thresholds.';
            colorVar = '--color-primary';
        }
        return {
            value: functionalHb + ' g/dL',
            label: 'Functional Hemoglobin',
            description: 'Functional Hb = ' + hb + ' × (1 - ' + methb + '/100) = ' + functionalHb + ' g/dL\n\nThis represents the TRUE oxygen-carrying capacity.\n\n' + interpretation,
            colorVar,
        };
    },
};
// ─────────────────────────────────────────────────────────────────────────────
// Marine Envenomation Calculators
// ─────────────────────────────────────────────────────────────────────────────
export const MARINE_CREATURE_ID_CALCULATOR = {
    id: 'marine-creature-id',
    title: 'Creature Identification',
    subtitle: 'Marine Envenomation',
    description: 'Identify likely marine creature based on geographic location, mechanism, wound pattern, and symptoms.',
    fields: [
        {
            name: 'location',
            label: 'Geographic Location',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Tropical Australia (north of Bundaberg)', points: 1 },
                { label: 'Indo-Pacific (excl. Australia)', points: 2 },
                { label: 'Caribbean / Florida / Gulf', points: 3 },
                { label: 'Hawaii', points: 4 },
                { label: 'Mediterranean', points: 5 },
                { label: 'Other / Unknown', points: 6 },
            ],
        },
        {
            name: 'mechanism',
            label: 'Mechanism of Injury',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Stepped on something in water', points: 1 },
                { label: 'Brushed against tentacles while swimming', points: 2 },
                { label: 'Picked up or handled creature', points: 3 },
                { label: 'Bitten by aquatic creature', points: 4 },
                { label: 'Unknown', points: 5 },
            ],
        },
        {
            name: 'wound-pattern',
            label: 'Wound Pattern',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Long whip-like marks / linear welts', points: 1 },
                { label: 'Single puncture wound', points: 2 },
                { label: 'Multiple small punctures', points: 3 },
                { label: 'Minimal visible wound', points: 4 },
                { label: 'Deep laceration with barb', points: 5 },
            ],
        },
        {
            name: 'symptoms',
            label: 'Primary Symptom',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Intense local pain (immediate)', points: 1 },
                { label: 'Cardiac arrhythmias / arrest', points: 2 },
                { label: 'Delayed HTN + sense of doom', points: 3 },
                { label: 'Ascending paralysis', points: 4 },
                { label: 'Rhabdomyolysis + weakness', points: 5 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Custom identification logic based on clinical pattern matching',
    citations: [
        'Diaz JH. Marine Envenomation: Current Concepts. Wilderness Environ Med. 2023;34(1):e72-e88.',
        'Lippmann JM, et al. Marine Stingers: Review of an Under-Recognized Global Threat. Emerg Med J. 2022;39(8):621-629.',
    ],
    computeResult: (values) => {
        // Map points back to meaningful values
        const location = values['location'];
        const mechanism = values['mechanism'];
        const wound = values['wound-pattern'];
        const symptoms = values['symptoms'];
        let creatures = [];
        let treatment = '';
        let colorVar = '--color-primary';
        // Logic for identification using point values
        // symptoms: 1=local-pain, 2=cardiac, 3=irukandji, 4=paralysis, 5=myotoxic
        // mechanism: 1=stepped, 2=tentacles, 3=handled, 4=bitten, 5=unknown
        // wound: 1=whip, 2=single-puncture, 3=multi-puncture, 4=minimal, 5=barb
        // location: 1=tropical-aus, 2=indo-pacific, 3=caribbean, 4=hawaii, 5=med, 6=other
        if (symptoms === 2 && wound === 1) { // cardiac + whip
            creatures = ['Box Jellyfish (Chironex fleckeri)'];
            treatment = '**VINEGAR 30 sec** → Antivenom → Cardiac monitoring\n\nUp to 6 ampoules IV push if arrest';
            colorVar = '--color-danger';
        }
        else if (symptoms === 3) { // irukandji
            creatures = ['Irukandji Syndrome (Carukia barnesi)'];
            treatment = '**Vinegar** → IV fentanyl → GTN for HTN → Mg for refractory pain\n\nNo antivenom available';
            colorVar = '--color-danger';
        }
        else if (symptoms === 4) { // paralysis
            if (mechanism === 3) { // handled
                creatures = ['Blue-ringed Octopus', 'Cone Snail'];
            }
            else if (mechanism === 4) { // bitten
                creatures = ['Sea Snake'];
            }
            else {
                creatures = ['Blue-ringed Octopus', 'Cone Snail', 'Sea Snake'];
            }
            treatment = '**PRESSURE IMMOBILIZATION** → Prepare for intubation\n\nNo antivenom for octopus/cone snail; Sea Snake Antivenom available';
            colorVar = '--color-danger';
        }
        else if (symptoms === 5) { // myotoxic
            creatures = ['Sea Snake'];
            treatment = '**PRESSURE IMMOBILIZATION** → Check CK, renal\n\nSea Snake Antivenom 1 vial IV (diluted 1:10)';
            colorVar = '--color-danger';
        }
        else if (symptoms === 1) { // local-pain
            if (mechanism === 1) { // stepped
                if (wound === 5 || wound === 2) { // barb or single-puncture
                    creatures = ['Stingray'];
                    treatment = '**HOT WATER 40-45°C** → X-ray for barb → Antibiotics\n\nNo antivenom needed';
                }
                else if (wound === 3) { // multi-puncture
                    if (location === 1 || location === 2) { // tropical-aus or indo-pacific
                        creatures = ['Stonefish', 'Sea Urchin'];
                        treatment = '**HOT WATER 40-45°C** → Consider Stonefish Antivenom if severe pain\n\nRemove visible spines';
                    }
                    else {
                        creatures = ['Sea Urchin', 'Lionfish/Scorpionfish'];
                        treatment = '**HOT WATER 40-45°C** → Remove visible spines\n\nNo antivenom for lionfish';
                    }
                }
                else {
                    creatures = ['Stonefish', 'Stingray', 'Sea Urchin'];
                    treatment = '**HOT WATER 40-45°C** is first-line for all fish envenomations';
                }
                colorVar = '--color-warning';
            }
            else if (mechanism === 2) { // tentacles
                if (location === 1) { // tropical-aus
                    creatures = ['Box Jellyfish', 'Irukandji', 'Bluebottle'];
                    treatment = '**VINEGAR for box jelly/Irukandji** | **HOT WATER for bluebottle** (no vinegar)';
                }
                else {
                    creatures = ['Bluebottle / Portuguese Man-of-War', 'Other Jellyfish'];
                    treatment = '**HOT WATER 43-45°C** (no vinegar for bluebottle)';
                }
                colorVar = '--color-warning';
            }
        }
        if (creatures.length === 0) {
            creatures = ['Unable to identify - consider symptoms and geographic clues'];
            treatment = 'Supportive care, contact Poison Control';
            colorVar = '--color-warning';
        }
        let result = `**Most Likely Creature(s):**\n`;
        creatures.forEach(c => { result += `• ${c}\n`; });
        result += `\n**Recommended First Aid/Treatment:**\n${treatment}`;
        return {
            value: creatures[0],
            label: creatures.length === 1 ? creatures[0] : `${creatures.length} possibilities`,
            description: result,
            colorVar,
        };
    },
};
export const MARINE_IRUKANDJI_SEVERITY_CALCULATOR = {
    id: 'marine-irukandji-severity',
    title: 'Irukandji Severity',
    subtitle: 'Symptom Assessment',
    description: 'Assess severity of Irukandji syndrome based on clinical features. Guides aggressiveness of treatment.',
    fields: [
        { name: 'doom', label: 'Sense of impending doom', type: 'toggle', points: 2 },
        { name: 'severe-pain', label: 'Severe pain (back, limbs, abdomen)', type: 'toggle', points: 2 },
        { name: 'hypertension', label: 'Hypertension (SBP >160)', type: 'toggle', points: 2 },
        { name: 'tachycardia', label: 'Tachycardia (HR >100)', type: 'toggle', points: 1 },
        { name: 'diaphoresis', label: 'Diaphoresis / restlessness', type: 'toggle', points: 1 },
        { name: 'nausea', label: 'Nausea / vomiting', type: 'toggle', points: 1 },
        { name: 'pulm-edema', label: 'Pulmonary edema', type: 'toggle', points: 3 },
        { name: 'cardiac-dysfunction', label: 'Cardiac dysfunction on echo', type: 'toggle', points: 3 },
    ],
    results: [
        { min: 0, max: 4, label: 'Mild', risk: 'Low Risk', mortality: 'Supportive care, observation', colorVar: '--color-primary' },
        { min: 4, max: 8, label: 'Moderate', risk: 'Moderate Risk', mortality: 'IV analgesia, GTN for HTN, consider Mg', colorVar: '--color-warning' },
        { min: 8, max: Infinity, label: 'Severe', risk: 'High Risk', mortality: 'ICU, aggressive BP control, echo, may need inotropes', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Score ≥8: Severe (ICU required). Score 4-7: Moderate. Score 0-3: Mild.',
    citations: [
        'Fenner PJ, et al. Irukandji syndrome: a devastating syndrome caused by a north Australian jellyfish. Med J Aust. 1986;145:636-638.',
        'Nickson CP, et al. Irukandji Syndrome Case Series from Australia. Ann Emerg Med. 2009;54:395-403.',
    ],
    computeResult: (values) => {
        let score = 0;
        if (values['doom'])
            score += 2;
        if (values['severe-pain'])
            score += 2;
        if (values['hypertension'])
            score += 2;
        if (values['tachycardia'])
            score += 1;
        if (values['diaphoresis'])
            score += 1;
        if (values['nausea'])
            score += 1;
        if (values['pulm-edema'])
            score += 3;
        if (values['cardiac-dysfunction'])
            score += 3;
        let severity;
        let treatment;
        let colorVar;
        if (score >= 8) {
            severity = 'Severe';
            treatment = `**ICU admission required**

• IV fentanyl 1-2 mcg/kg q10min
• GTN infusion for SBP >160
• IV magnesium 10 mmol for refractory pain
• Bedside echo for cardiomyopathy
• Consider inotropes if cardiac dysfunction`;
            colorVar = '--color-danger';
        }
        else if (score >= 4) {
            severity = 'Moderate';
            treatment = `**Close monitoring required**

• IV fentanyl 0.5-1 mcg/kg q10min
• GTN infusion if SBP >160
• IV ondansetron for nausea
• Consider Mg for refractory pain
• Echo if cardiac concerns`;
            colorVar = '--color-warning';
        }
        else {
            severity = 'Mild';
            treatment = `**Supportive care**

• Oral analgesia may suffice
• IV access, cardiac monitoring
• Observe 4-6 hours minimum
• Upgrade if symptoms progress`;
            colorVar = '--color-primary';
        }
        return {
            value: String(score),
            label: `${severity} (Score: ${score})`,
            description: treatment,
            colorVar,
        };
    },
};
export const MARINE_HOT_WATER_CALCULATOR = {
    id: 'marine-hot-water',
    title: 'Hot Water Immersion',
    subtitle: 'Timer & Protocol',
    description: 'Hot water immersion protocol for heat-labile fish venoms. Temperature and duration guidance.',
    fields: [
        {
            name: 'creature',
            label: 'Creature Type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Stingray', points: 1 },
                { label: 'Stonefish', points: 2 },
                { label: 'Lionfish / Scorpionfish', points: 3 },
                { label: 'Sea Urchin', points: 4 },
                { label: 'Bluebottle / Man-of-War', points: 5 },
                { label: 'Other fish spine', points: 6 },
            ],
        },
        {
            name: 'pain-level',
            label: 'Current Pain Level (0-10)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Mild (1-3)', points: 1 },
                { label: 'Moderate (4-6)', points: 2 },
                { label: 'Severe (7-10)', points: 3 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'All fish venoms are heat-labile. Hot water denatures venom proteins.',
    citations: [
        'Burnett JW. Treatment of Marine Envenomations. Clin Toxicol. 2022;60(7):794-806.',
        'Loten C, et al. A randomised controlled trial of hot water (45°C) immersion versus ice packs for pain relief in bluebottle stings. Med J Aust. 2006;184:329-333.',
    ],
    computeResult: (values) => {
        // creature: 1=stingray, 2=stonefish, 3=lionfish, 4=urchin, 5=bluebottle, 6=other
        // pain: 1=mild, 2=moderate, 3=severe
        const creature = values['creature'];
        const pain = values['pain-level'];
        let temp = '40-45°C (104-113°F)';
        let duration = '30-90 minutes';
        let notes = '';
        // creature: 1=stingray, 2=stonefish, 3=lionfish, 4=urchin, 5=bluebottle, 6=other
        if (creature === 2) { // stonefish
            temp = '40-42°C (104-108°F)';
            duration = '20+ minutes (often 60-90 min)';
            notes = `**Stonefish - Most Potent Fish Venom**

• Hot water is first-line but often insufficient
• Consider regional nerve block
• Stonefish Antivenom if pain uncontrolled:
  - 1 ampoule per 2 spine punctures
  - Max 3 ampoules initially
  - IV diluted in 100mL NS over 20 min`;
        }
        else if (creature === 1) { // stingray
            temp = '40-45°C (104-113°F)';
            duration = '30-90 minutes';
            notes = `**Stingray Protocol**

• Test water on unaffected limb first
• Immerse until significant pain relief
• X-ray to rule out retained barb
• Antibiotics recommended for all stingray injuries
• Watch for deep penetrating trauma`;
        }
        else if (creature === 3) { // lionfish
            temp = '40-45°C (104-113°F)';
            duration = '30-60 minutes';
            notes = `**Lionfish / Scorpionfish**

• 94% achieve complete or moderate relief
• No antivenom available
• Remove visible spines carefully
• Watch for necrosis at days-weeks`;
        }
        else if (creature === 4) { // urchin
            temp = '40-46°C (104-115°F)';
            duration = '30-90 minutes';
            notes = `**Sea Urchin Protocol**

• Remove visible spines after hot water
• Shaving cream + razor for pedicellariae
• X-ray if retained spines suspected
• Watch for granuloma formation weeks later
• Surgical consult for spines near joints`;
        }
        else if (creature === 5) { // bluebottle
            temp = '43-45°C (109-113°F)';
            duration = 'Up to 30 minutes';
            notes = `**Bluebottle / Portuguese Man-of-War**

⚠️ **DO NOT USE VINEGAR** - causes nematocyst discharge

• Rinse with seawater, remove tentacles
• Hot water is treatment of choice
• Ice if hot water unavailable
• Rarely causes systemic symptoms`;
        }
        else {
            notes = `**General Fish Envenomation**

• All fish venoms are heat-labile
• Hot water denatures venom proteins
• Test on unaffected limb to avoid burns
• Repeat as needed if pain returns`;
        }
        let result = `**Temperature:** ${temp}\n**Duration:** ${duration}\n\n${notes}`;
        // pain: 1=mild, 2=moderate, 3=severe
        if (pain === 3) {
            result += `\n\n**For Severe Pain:**\n• IV opioids in addition to hot water\n• Consider regional nerve block\n• May need antivenom if stonefish`;
        }
        return {
            value: duration,
            label: `${temp} for ${duration}`,
            description: result,
            colorVar: '--color-warning',
        };
    },
};
export const MARINE_ADMISSION_CRITERIA_CALCULATOR = {
    id: 'marine-admission-criteria',
    title: 'Admission Decision',
    subtitle: 'Marine Envenomation',
    description: 'Determine disposition based on clinical criteria for marine envenomation patients.',
    fields: [
        { name: 'antivenom', label: 'Received antivenom', type: 'toggle', points: 3 },
        { name: 'resp-distress', label: 'Respiratory distress or paralysis', type: 'toggle', points: 3 },
        { name: 'cardiac', label: 'Cardiac arrhythmias or arrest', type: 'toggle', points: 3 },
        { name: 'hypotension', label: 'Hypotension requiring fluids/pressors', type: 'toggle', points: 3 },
        { name: 'irukandji', label: 'Irukandji syndrome with ongoing symptoms', type: 'toggle', points: 3 },
        { name: 'blue-ring', label: 'Blue-ringed octopus or cone snail exposure', type: 'toggle', points: 3 },
        { name: 'or-needed', label: 'Penetrating trauma requiring OR', type: 'toggle', points: 3 },
        { name: 'iv-analgesia', label: 'Requiring ongoing IV analgesia', type: 'toggle', points: 2 },
        { name: 'severe-cramping', label: 'Severe muscle cramping', type: 'toggle', points: 2 },
        { name: 'iv-antibiotics', label: 'IV antibiotics for severe infection', type: 'toggle', points: 2 },
    ],
    results: [
        { min: 0, max: 1, label: 'Discharge', risk: 'Low Risk', mortality: 'Safe for discharge with precautions', colorVar: '--color-primary' },
        { min: 1, max: 3, label: 'Consider Admission', risk: 'Moderate Risk', mortality: 'Extended observation or floor admission', colorVar: '--color-warning' },
        { min: 3, max: Infinity, label: 'Admit', risk: 'High Risk', mortality: 'Admission required', colorVar: '--color-danger' },
    ],
    thresholdNote: 'Score ≥3: Admit. Score 1-2: Consider admission. Score 0: May discharge.',
    citations: [
        'Lippmann JM, et al. Marine Envenomation: Current Emergency Management. Emerg Med Clin North Am. 2021;39(2):369-390.',
        'Australian Resuscitation Council Guideline 9.4.5 Envenomation - Marine Stings. 2021.',
    ],
    computeResult: (values) => {
        let score = 0;
        const reasons = [];
        if (values['antivenom']) {
            score += 3;
            reasons.push('Antivenom administered');
        }
        if (values['resp-distress']) {
            score += 3;
            reasons.push('Respiratory compromise');
        }
        if (values['cardiac']) {
            score += 3;
            reasons.push('Cardiac involvement');
        }
        if (values['hypotension']) {
            score += 3;
            reasons.push('Hemodynamic instability');
        }
        if (values['irukandji']) {
            score += 3;
            reasons.push('Irukandji syndrome');
        }
        if (values['blue-ring']) {
            score += 3;
            reasons.push('Potential tetrodotoxin');
        }
        if (values['or-needed']) {
            score += 3;
            reasons.push('Surgical intervention needed');
        }
        if (values['iv-analgesia']) {
            score += 2;
            reasons.push('IV analgesia required');
        }
        if (values['severe-cramping']) {
            score += 2;
            reasons.push('Severe cramping');
        }
        if (values['iv-antibiotics']) {
            score += 2;
            reasons.push('IV antibiotics needed');
        }
        let disposition;
        let details;
        let colorVar;
        if (score >= 3) {
            disposition = 'ADMIT';
            if (values['antivenom'] || values['resp-distress'] || values['cardiac'] || values['blue-ring']) {
                details = '**ICU Admission Required**\n\n';
            }
            else {
                details = '**Floor Admission**\n\n';
            }
            details += `**Reasons:**\n`;
            reasons.forEach(r => { details += `• ${r}\n`; });
            colorVar = '--danger';
        }
        else if (score >= 1) {
            disposition = 'Extended Observation';
            details = `**Consider 6-12 hour observation or admission**\n\n`;
            details += `**Concerns:**\n`;
            reasons.forEach(r => { details += `• ${r}\n`; });
            details += `\n**Reassess for:**\n• Delayed systemic symptoms\n• Pain requiring IV meds\n• New respiratory symptoms`;
            colorVar = '--warning';
        }
        else {
            disposition = 'Safe for Discharge';
            details = `**Discharge Criteria Met:**
• Pain controlled with oral analgesics
• No systemic symptoms after 3-4 hour observation
• Wound care instructions provided
• Tetanus prophylaxis complete

**Discharge With:**
• Written wound care instructions
• Return precautions (infection, worsening pain, breathing difficulty)
• Antibiotic prescription if indicated (stingray, deep puncture)
• Follow-up in 48-72 hours if deep wound`;
            colorVar = '--success';
        }
        return {
            value: String(score),
            label: disposition,
            description: details,
            colorVar,
        };
    },
};
// =====================================================================
// SEROTONIN SYNDROME CALCULATORS
// =====================================================================
export const HUNTER_CRITERIA_CALCULATOR = {
    id: 'hunter-criteria',
    title: 'Hunter Criteria',
    subtitle: 'Hunter Serotonin Toxicity Criteria',
    description: 'Diagnostic decision rules for serotonin syndrome. Requires serotonergic drug exposure PLUS one of five clinical criteria combinations. Sensitivity 84%, specificity 97% — superior to Sternbach criteria.',
    fields: [
        {
            name: 'spontaneous_clonus',
            label: 'Spontaneous Clonus',
            type: 'select',
            points: 0,
            description: 'Rhythmic involuntary muscle contractions without stimulation',
            selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Present — DIAGNOSTIC alone', points: 4 },
            ],
        },
        {
            name: 'inducible_clonus',
            label: 'Inducible Clonus',
            type: 'select',
            points: 0,
            description: 'Clonus elicited by dorsiflexion of ankle or patella tap',
            selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Present', points: 2 },
            ],
        },
        {
            name: 'ocular_clonus',
            label: 'Ocular Clonus',
            type: 'select',
            points: 0,
            description: 'Slow roving eye movements, continuous horizontal nystagmus',
            selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Present', points: 2 },
            ],
        },
        {
            name: 'agitation_diaphoresis',
            label: 'Agitation OR Diaphoresis',
            type: 'select',
            points: 0,
            description: 'Required with inducible or ocular clonus for diagnosis',
            selectOptions: [
                { label: 'Neither present', points: 0 },
                { label: 'Present (agitation and/or diaphoresis)', points: 1 },
            ],
        },
        {
            name: 'tremor_hyperreflexia',
            label: 'Tremor + Hyperreflexia',
            type: 'select',
            points: 0,
            description: 'Both tremor AND hyperreflexia must be present together',
            selectOptions: [
                { label: 'Absent or only one present', points: 0 },
                { label: 'Both tremor AND hyperreflexia present', points: 4 },
            ],
        },
        {
            name: 'hypertonia_temp',
            label: 'Hypertonia + Temperature >38°C',
            type: 'select',
            points: 0,
            description: 'Muscle rigidity with fever — requires ocular or inducible clonus',
            selectOptions: [
                { label: 'Absent', points: 0 },
                { label: 'Both hypertonia AND temp >38°C', points: 2 },
            ],
        },
    ],
    results: [
        {
            min: -Infinity,
            max: 2,
            label: 'Criteria NOT Met',
            risk: 'Serotonin Syndrome Unlikely',
            mortality: 'Hunter Criteria not satisfied. Consider alternative diagnoses: NMS, anticholinergic toxicity, sympathomimetic toxicity, sepsis, meningitis, heat stroke.',
            colorVar: '--color-primary',
        },
        {
            min: 2,
            max: 4,
            label: 'Possible — Verify Combinations',
            risk: 'Possible Serotonin Syndrome',
            mortality: 'Findings present but verify correct combinations: inducible/ocular clonus requires agitation OR diaphoresis; hypertonia + fever requires clonus. If combinations valid, treat as serotonin syndrome.',
            colorVar: '--color-warning',
        },
        {
            min: 4,
            max: Infinity,
            label: 'HUNTER CRITERIA POSITIVE',
            risk: 'Serotonin Syndrome Diagnosed',
            mortality: 'Hunter Criteria met. Diagnose serotonin syndrome. Immediate management: STOP all serotonergic agents, benzodiazepines for agitation, cyproheptadine for moderate-severe, aggressive cooling if hyperthermic.',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: 'Hunter Criteria require serotonergic agent exposure + clinical findings. Spontaneous clonus alone is diagnostic. Tremor + hyperreflexia is diagnostic. All other combinations require specific pairings.',
    citations: [
        'Dunkley EJC, et al. The Hunter Serotonin Toxicity Criteria: simple and accurate diagnostic decision rules for serotonin toxicity. QJM. 2003;96(9):635-642.',
        'Boyer EW, Shannon M. The Serotonin Syndrome. N Engl J Med. 2005;352(11):1112-1120.',
    ],
};
export const SS_DRUG_LIST_CALCULATOR = {
    id: 'ss-drug-list',
    title: 'Serotonergic Drug List',
    subtitle: 'Serotonergic Agents by Mechanism',
    description: 'Reference lookup for drugs that increase serotonergic activity. Organized by mechanism of action. MAOI combinations carry the highest risk of severe serotonin syndrome.',
    fields: [
        {
            name: 'mechanism',
            label: 'Drug Category Involved',
            type: 'select',
            points: 0,
            description: 'Select the drug mechanism category to see specific agents',
            selectOptions: [
                { label: 'SSRI — Fluoxetine, Sertraline, Paroxetine, Citalopram, Escitalopram, Fluvoxamine', points: 1 },
                { label: 'SNRI — Venlafaxine, Duloxetine, Desvenlafaxine, Milnacipran', points: 1 },
                { label: 'MAOI — Phenelzine, Tranylcypromine, Selegiline, Isocarboxazid, Linezolid, Methylene blue', points: 2 },
                { label: 'TCA — Amitriptyline, Clomipramine, Imipramine, Nortriptyline, Doxepin', points: 1 },
                { label: 'Opioid — Tramadol, Fentanyl, Meperidine, Methadone, Tapentadol', points: 1 },
                { label: 'Triptans — Sumatriptan, Rizatriptan, Zolmitriptan, Eletriptan', points: 1 },
                { label: 'Recreational — MDMA, Cocaine, Amphetamines, LSD, Mescaline', points: 1 },
                { label: 'Other Rx — Buspirone, Lithium, Ondansetron, Metoclopramide, Trazodone, Mirtazapine', points: 1 },
                { label: 'OTC/Supplements — Dextromethorphan, St. John\'s Wort, SAMe, Tryptophan, 5-HTP', points: 1 },
            ],
        },
        {
            name: 'combination',
            label: 'Drug Combination Risk',
            type: 'select',
            points: 0,
            description: 'Multiple serotonergic agents greatly increase risk',
            selectOptions: [
                { label: 'Single serotonergic agent', points: 0 },
                { label: 'Two agents from SAME class', points: 1 },
                { label: 'Two agents from DIFFERENT classes', points: 2 },
                { label: 'MAOI + any serotonergic agent', points: 3 },
            ],
        },
    ],
    results: [
        {
            min: -Infinity,
            max: 2,
            label: 'Low Risk',
            risk: 'Low Combination Risk',
            mortality: 'Single agent or mild combination. SS rare with monotherapy at therapeutic doses. Monitor for early symptoms: tremor, agitation, myoclonus.',
            colorVar: '--color-primary',
        },
        {
            min: 2,
            max: 4,
            label: 'Moderate Risk',
            risk: 'Moderate Combination Risk',
            mortality: 'Multiple serotonergic agents increase risk. Watch for onset within hours of dose change. Most cases are moderate and self-limiting with drug removal.',
            colorVar: '--color-warning',
        },
        {
            min: 4,
            max: Infinity,
            label: 'HIGH RISK',
            risk: 'High Risk Combination',
            mortality: 'MAOI combinations carry highest risk of SEVERE serotonin syndrome. MAOI + SSRI/SNRI is the most dangerous combination. 2-week washout required between MAOIs and serotonergic agents (5 weeks for fluoxetine due to long half-life).',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: 'MAOI combinations are the most dangerous. Linezolid and methylene blue are "hidden" MAOIs. Fentanyl and tramadol are commonly overlooked serotonergic opioids. Always check the full medication list including OTC and supplements.',
    citations: [
        'Boyer EW, Shannon M. The Serotonin Syndrome. N Engl J Med. 2005;352(11):1112-1120.',
        'Foong A-L, et al. Demystifying serotonin syndrome (or serotonin toxicity). Can Fam Physician. 2018;64(10):720-727.',
    ],
};
export const SS_VS_NMS_CALCULATOR = {
    id: 'ss-vs-nms',
    title: 'SS vs NMS',
    subtitle: 'Serotonin Syndrome vs Neuroleptic Malignant Syndrome Differentiator',
    description: 'Side-by-side comparison tool to differentiate serotonin syndrome from neuroleptic malignant syndrome. These two conditions have similar presentations but require different treatments — bromocriptine (NMS) is contraindicated in SS.',
    fields: [
        {
            name: 'onset',
            label: 'Onset Timeline',
            type: 'select',
            points: 0,
            description: 'Time from drug change to symptom onset',
            selectOptions: [
                { label: 'Rapid — hours (within 24h of drug change)', points: 0 },
                { label: 'Slow — days to weeks', points: 2 },
            ],
        },
        {
            name: 'drug_class',
            label: 'Causative Drug Class',
            type: 'select',
            points: 0,
            description: 'Drug most likely responsible',
            selectOptions: [
                { label: 'Serotonergic agent (SSRI, SNRI, MAOI, tramadol, etc.)', points: 0 },
                { label: 'Dopamine antagonist (haloperidol, risperidone, metoclopramide)', points: 2 },
                { label: 'Unclear / both classes involved', points: 1 },
            ],
        },
        {
            name: 'muscle_tone',
            label: 'Muscle Findings',
            type: 'select',
            points: 0,
            description: 'Characteristic muscle examination findings',
            selectOptions: [
                { label: 'Hyperkinetic — clonus, tremor, hyperreflexia (lower > upper)', points: 0 },
                { label: '"Lead-pipe" rigidity — diffuse, bradyreflexia', points: 2 },
                { label: 'Mixed or unclear', points: 1 },
            ],
        },
        {
            name: 'pupils',
            label: 'Pupils',
            type: 'select',
            points: 0,
            description: 'Pupil examination',
            selectOptions: [
                { label: 'Dilated (mydriasis)', points: 0 },
                { label: 'Normal', points: 2 },
            ],
        },
        {
            name: 'bowel_sounds',
            label: 'Bowel Sounds',
            type: 'select',
            points: 0,
            description: 'Abdominal auscultation',
            selectOptions: [
                { label: 'Hyperactive', points: 0 },
                { label: 'Normal or decreased', points: 2 },
            ],
        },
        {
            name: 'ck',
            label: 'CK Elevation',
            type: 'select',
            points: 0,
            description: 'Creatine kinase level',
            selectOptions: [
                { label: 'Mild-moderate elevation (<1000 U/L)', points: 0 },
                { label: 'Very high (>1000 U/L, often >10,000)', points: 2 },
            ],
        },
    ],
    results: [
        {
            min: -Infinity,
            max: 3,
            label: 'Favors Serotonin Syndrome',
            risk: 'Serotonin Syndrome Likely',
            mortality: 'Rapid onset, hyperkinetic (clonus), dilated pupils, hyperactive bowels — classic SS. Treatment: STOP serotonergic agent, benzodiazepines, cyproheptadine. Do NOT give bromocriptine. Resolves in 24-72 hours.',
            colorVar: '--color-warning',
        },
        {
            min: 3,
            max: 7,
            label: 'Overlapping Features',
            risk: 'Unclear — Consider Both',
            mortality: 'Mixed features. Consider: Was a serotonergic AND dopamine antagonist involved? Timeline may be the strongest differentiator. Toxicology consult recommended. Supportive care with benzodiazepines is safe for both.',
            colorVar: '--color-warning',
        },
        {
            min: 7,
            max: Infinity,
            label: 'Favors NMS',
            risk: 'Neuroleptic Malignant Syndrome Likely',
            mortality: 'Slow onset, lead-pipe rigidity, normal pupils, high CK — classic NMS. Treatment: STOP antipsychotic, dantrolene for rigidity, bromocriptine (dopamine agonist). ICU for moderate-severe. Recovery takes days to weeks.',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: 'Key differentiator: SS = hyperkinetic (clonus), NMS = rigid (lead-pipe). Bromocriptine treats NMS but is CONTRAINDICATED in SS. When uncertain, benzodiazepines are safe for both.',
    citations: [
        'Perry PJ, Wilborn CA. Serotonin syndrome vs neuroleptic malignant syndrome: a contrast of causes, diagnoses, and management. Ann Clin Psychiatry. 2012;24(2):155-162.',
        'Boyer EW, Shannon M. The Serotonin Syndrome. N Engl J Med. 2005;352(11):1112-1120.',
    ],
};
export const CYPROHEPTADINE_DOSE_CALCULATOR = {
    id: 'cyproheptadine-dose',
    title: 'Cyproheptadine Dosing',
    subtitle: 'Serotonin Antagonist Dosing for Serotonin Syndrome',
    description: 'Cyproheptadine is the specific serotonin antagonist used for moderate-severe serotonin syndrome. Only available as oral formulation — can be crushed for NG tube administration.',
    fields: [
        {
            name: 'severity',
            label: 'SS Severity',
            type: 'select',
            points: 0,
            description: 'Severity determines initial dosing strategy',
            selectOptions: [
                { label: 'Mild — tremor, hyperreflexia, alert', points: 0 },
                { label: 'Moderate — agitation, confusion, temp 38.5-40°C', points: 1 },
                { label: 'Severe — temp >40°C, rigidity, seizures, rhabdo', points: 2 },
            ],
        },
        {
            name: 'population',
            label: 'Patient Population',
            type: 'select',
            points: 0,
            description: 'Dosing adjustment for special populations',
            selectOptions: [
                { label: 'Adult', points: 0 },
                { label: 'Pediatric', points: 0 },
                { label: 'Elderly (>65)', points: 0 },
            ],
        },
    ],
    results: [
        {
            min: -Infinity,
            max: 1,
            label: 'Mild SS',
            risk: 'Generally Not Required',
            mortality: 'Cyproheptadine usually not needed for mild SS. Observation + drug removal + benzodiazepines usually sufficient. If symptoms persist: 4 mg PO once, may repeat in 2 hours.',
            colorVar: '--color-primary',
        },
        {
            min: 1,
            max: 2,
            label: 'Moderate SS',
            risk: 'Recommended',
            mortality: 'Loading: 12 mg PO/NG once. Maintenance: 2 mg PO q2h until response. After improvement: 4-8 mg PO q6h for 24-48h. Max: 32 mg/24h. Only available PO — crush tablets for NG tube.',
            colorVar: '--color-warning',
        },
        {
            min: 2,
            max: Infinity,
            label: 'Severe SS',
            risk: 'Give Immediately',
            mortality: 'Loading: 12 mg via NG tube immediately. Maintenance: 2 mg q2h until improvement (max 32 mg/day). Continue 4-8 mg q6h for 24-48h after resolution. Less effective in severe cases — benzodiazepines and cooling are primary. Paralysis may be needed for refractory hyperthermia.',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: 'Cyproheptadine is ONLY available orally — crush for NG. Anticholinergic side effects: sedation, dry mouth (actually beneficial for agitation). Do NOT rely on cyproheptadine alone for severe SS — benzos + cooling are primary.',
    citations: [
        'Graudins A, et al. Treatment of the serotonin syndrome with cyproheptadine. J Emerg Med. 1998;16(4):615-619.',
        'Boyer EW, Shannon M. The Serotonin Syndrome. N Engl J Med. 2005;352(11):1112-1120.',
    ],
};
// =====================================================================
// XYLAZINE TOXICITY CALCULATORS
// =====================================================================
export const XYL_WOUND_STAGING_CALCULATOR = {
    id: 'xyl-wound-staging',
    title: 'Wound Staging',
    subtitle: 'Xylazine-Associated Wound Classification (Philadelphia Consensus)',
    description: 'Classifies xylazine-associated wounds using the Philadelphia Consensus staging system. Guides treatment intensity from conservative wound care to surgical evaluation. Key principle: avoid aggressive debridement — islands of healthy tissue represent healing potential.',
    fields: [
        {
            name: 'depth',
            label: 'Wound Depth',
            type: 'select',
            points: 0,
            description: 'Deepest tissue layer involved',
            selectOptions: [
                { label: 'Superficial — partial or full thickness skin only', points: 0 },
                { label: 'Moderate — exposed or compromised muscle/tendon', points: 1 },
                { label: 'Severe — exposed bone, possible osteomyelitis', points: 2 },
            ],
        },
        {
            name: 'function',
            label: 'Limb Function',
            type: 'select',
            points: 0,
            description: 'Functional status of affected extremity',
            selectOptions: [
                { label: 'Normal function preserved', points: 0 },
                { label: 'Reduced but meaningful function', points: 1 },
                { label: 'No meaningful function preserved', points: 2 },
            ],
        },
        {
            name: 'infection',
            label: 'Infection Signs',
            type: 'select',
            points: 0,
            description: 'Signs of wound infection (warmth, erythema, purulence, fever)',
            selectOptions: [
                { label: 'No infection signs', points: 0 },
                { label: 'Local infection (cellulitis, purulence)', points: 1 },
                { label: 'Systemic signs (fever, leukocytosis, sepsis)', points: 2 },
            ],
        },
    ],
    results: [
        {
            min: -Infinity,
            max: 2,
            label: 'Stage 1 — Superficial',
            risk: 'Conservative Wound Care',
            mortality: 'Soap/water cleansing, sterile nonadherent gauze, daily dressing changes. AVOID aggressive debridement. If infected: TMP-SMX 1-2 DS tabs PO BID (MRSA coverage — 56% prevalence). Discharge with wound care follow-up.',
            colorVar: '--color-primary',
        },
        {
            min: 2,
            max: 4,
            label: 'Stage 2 — Moderate',
            risk: 'Wound Care + Antibiotics',
            mortality: 'Autolytic debridement preferred. Topical silver sulfadiazine (broad spectrum, active 72+ hours). Systemic: TMP-SMX + amoxicillin (MRSA + GAS). Consider excisional debridement + STSG only after 3+ months abstinence. Refer to wound care clinic.',
            colorVar: '--color-warning',
        },
        {
            min: 4,
            max: Infinity,
            label: 'Stage 3 — Severe',
            risk: 'Admit for IV Antibiotics + Surgical Eval',
            mortality: 'Stage 3A (function preserved): Aggressive debridement + biologic template if abstinent. Stage 3B (no function): Amputation may be recommended. IV antibiotics: Vancomycin + Pip-Tazo. Admit for surgical evaluation. X-ray/MRI for osteomyelitis workup. Do NOT misdiagnose chronic XAW as NSTI.',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: 'Key principle: AVOID aggressive debridement of xylazine wounds — islands of healthy tissue represent healing potential. Differentiate from NSTI (chronic XAW ≠ acute necrotizing fasciitis). Culture data: 56% MRSA, 37% GAS.',
    citations: [
        'Friedman SR, et al. Xylazine and the US Drug Supply: A Comprehensive Review. Drug Alcohol Depend. 2024;256:111090.',
        'Philadelphia Department of Public Health. Xylazine-Associated Wounds: Clinical Guidance. 2023.',
    ],
};
// -------------------------------------------------------------------
// Ciguatera Fish Poisoning Tools
// -------------------------------------------------------------------
// Tool 1: Fish Risk Checker
export const CIG_FISH_RISK_CALCULATOR = {
    id: 'cig-fish-risk',
    title: 'Fish Risk Checker',
    subtitle: 'Ciguatera Risk by Species',
    description: 'Identify high-risk fish species for ciguatera poisoning.',
    results: [],
    thresholdNote: '',
    citations: [
        'Friedman MA, et al. An Updated Review of Ciguatera Fish Poisoning. Mar Drugs. 2017;15(3):72.',
        'CDC Yellow Book 2024. Food Poisoning from Marine Toxins.',
    ],
    fields: [
        {
            name: 'barracuda',
            label: 'Barracuda',
            description: 'HIGHEST risk — most common culprit',
            type: 'toggle',
            points: 100,
        },
        {
            name: 'moray',
            label: 'Moray eel',
            description: 'HIGHEST risk — extremely toxic',
            type: 'toggle',
            points: 100,
        },
        {
            name: 'amberjack',
            label: 'Amberjack',
            description: 'HIGH risk',
            type: 'toggle',
            points: 80,
        },
        {
            name: 'grouper',
            label: 'Grouper',
            description: 'HIGH risk',
            type: 'toggle',
            points: 70,
        },
        {
            name: 'snapper',
            label: 'Red snapper',
            description: 'HIGH risk',
            type: 'toggle',
            points: 70,
        },
        {
            name: 'seabass',
            label: 'Sea bass',
            description: 'MODERATE risk',
            type: 'toggle',
            points: 50,
        },
        {
            name: 'large',
            label: 'Fish >5-6 lbs',
            description: 'Larger fish concentrate more toxin',
            type: 'toggle',
            points: 30,
        },
        {
            name: 'organs',
            label: 'Ate head/liver/organs',
            description: 'Highest toxin concentration',
            type: 'toggle',
            points: 40,
        },
        {
            name: 'tropical',
            label: 'Tropical/reef source',
            description: 'Caribbean, Pacific, Hawaii, Florida',
            type: 'toggle',
            points: 20,
        },
    ],
    computeResult: (values) => {
        const score = Object.values(values).reduce((a, b) => a + b, 0);
        const risks = [];
        if (values['barracuda'])
            risks.push('**Barracuda** — most common ciguatera source');
        if (values['moray'])
            risks.push('**Moray eel** — extremely high toxin levels');
        if (values['amberjack'])
            risks.push('**Amberjack** — CDC warns against');
        if (values['grouper'])
            risks.push('**Grouper** — common reef predator');
        if (values['snapper'])
            risks.push('**Red snapper** — high-risk reef fish');
        if (values['seabass'])
            risks.push('**Sea bass** — moderate risk');
        if (values['large'])
            risks.push('**Large fish** — bioaccumulation');
        if (values['organs'])
            risks.push('**Ate organs** — highest toxin load');
        if (values['tropical'])
            risks.push('**Tropical source** — endemic area');
        if (score >= 100) {
            return {
                value: 'VERY HIGH',
                label: '🚨 Very High Risk',
                description: `**VERY HIGH CIGUATERA RISK**\n\n${risks.map(r => '• ' + r).join('\n')}\n\n---\n\n**Clinical Action:**\n• High suspicion for ciguatera if symptomatic\n• Ask about hot-cold reversal specifically\n• Monitor for cardiovascular symptoms\n• Consider early treatment`,
                colorVar: '--color-danger',
            };
        }
        if (score >= 50) {
            return {
                value: 'HIGH',
                label: '⚠️ High Risk',
                description: `**HIGH CIGUATERA RISK**\n\n${risks.map(r => '• ' + r).join('\n')}\n\n---\n\n**Clinical Suspicion:**\n• Ciguatera likely if compatible symptoms\n• GI symptoms + neuro = classic presentation\n• Ask about temperature reversal\n• Cardiac monitoring if any CV symptoms`,
                colorVar: '--color-warning',
            };
        }
        if (score > 0) {
            return {
                value: 'MODERATE',
                label: 'Moderate Risk',
                description: `**MODERATE CIGUATERA RISK**\n\n${risks.map(r => '• ' + r).join('\n')}\n\n---\n\nCiguatera possible if compatible symptoms.\n\n**Consider also:**\n• Scombroid (histamine — flushing, rapid onset)\n• Bacterial gastroenteritis\n• Other marine toxins`,
                colorVar: '--color-primary',
            };
        }
        return {
            value: 'LOW',
            label: '✓ Low Risk',
            description: `**LOW CIGUATERA RISK**\n\n**Low-Risk Fish:**\n• Pelagic species (tuna, mahi-mahi, salmon)\n• Open-ocean fish\n• Small reef fish\n• Shellfish (different toxins)\n\n**If symptoms present**, consider:\n• Scombroid poisoning\n• Bacterial gastroenteritis\n• Shellfish toxins\n• Other food poisoning`,
            colorVar: '--color-primary',
        };
    },
};
// Tool 2: Symptom Assessment
export const CIG_SYMPTOM_CALCULATOR = {
    id: 'cig-symptom-assessment',
    title: 'Symptom Assessment',
    subtitle: 'GI, Neuro, Cardiac Staging',
    description: 'Assess symptom severity and system involvement.',
    results: [],
    thresholdNote: '',
    citations: [
        'Pearn J. Neurology of ciguatera. J Neurol Neurosurg Psychiatry. 2001;70(1):4-8.',
    ],
    fields: [
        {
            name: 'gi',
            label: 'GI symptoms',
            description: 'Nausea, vomiting, diarrhea',
            type: 'toggle',
            points: 10,
        },
        {
            name: 'paresthesias',
            label: 'Paresthesias',
            description: 'Tingling lips, fingers, toes',
            type: 'toggle',
            points: 15,
        },
        {
            name: 'hotcold',
            label: 'Hot-cold reversal',
            description: 'PATHOGNOMONIC — cold feels hot',
            type: 'toggle',
            points: 30,
        },
        {
            name: 'myalgias',
            label: 'Myalgias/fatigue',
            description: 'Muscle aches, weakness, exhaustion',
            type: 'toggle',
            points: 10,
        },
        {
            name: 'pruritus',
            label: 'Pruritus',
            description: 'Itching, cold allodynia',
            type: 'toggle',
            points: 10,
        },
        {
            name: 'bradycardia',
            label: 'Bradycardia (HR <50)',
            description: 'Slow heart rate',
            type: 'toggle',
            points: 40,
        },
        {
            name: 'hypotension',
            label: 'Hypotension (SBP <90)',
            description: 'Low blood pressure',
            type: 'toggle',
            points: 40,
        },
        {
            name: 'ataxia',
            label: 'Ataxia/weakness',
            description: 'Motor involvement — SEVERE',
            type: 'toggle',
            points: 50,
        },
        {
            name: 'ams',
            label: 'Altered mental status',
            description: 'Confusion, seizures — SEVERE',
            type: 'toggle',
            points: 60,
        },
    ],
    computeResult: (values) => {
        const score = Object.values(values).reduce((a, b) => a + b, 0);
        const symptoms = [];
        if (values['gi'])
            symptoms.push('GI: nausea/vomiting/diarrhea');
        if (values['paresthesias'])
            symptoms.push('Neuro: paresthesias');
        if (values['hotcold'])
            symptoms.push('Neuro: **HOT-COLD REVERSAL** (pathognomonic)');
        if (values['myalgias'])
            symptoms.push('Neuro: myalgias/fatigue');
        if (values['pruritus'])
            symptoms.push('Neuro: pruritus');
        if (values['bradycardia'])
            symptoms.push('**Cardiac: bradycardia**');
        if (values['hypotension'])
            symptoms.push('**Cardiac: hypotension**');
        if (values['ataxia'])
            symptoms.push('**SEVERE: motor weakness/ataxia**');
        if (values['ams'])
            symptoms.push('**SEVERE: altered mental status**');
        const hasCardiac = values['bradycardia'] || values['hypotension'];
        const hasSevereNeuro = values['ataxia'] || values['ams'];
        if (hasSevereNeuro) {
            return {
                value: 'SEVERE',
                label: '🚨 SEVERE — ICU Admission',
                description: `**SEVERE CIGUATERA — ICU REQUIRED**\n\n${symptoms.map(s => '• ' + s).join('\n')}\n\n---\n\n**Immediate Actions:**\n• Continuous cardiac monitoring\n• Airway assessment\n• IV mannitol 1 g/kg over 30-45 min\n• Neurology consult\n• Consider intubation if respiratory weakness`,
                colorVar: '--color-danger',
            };
        }
        if (hasCardiac) {
            return {
                value: 'MODERATE-SEVERE',
                label: '⚠️ Cardiac Involvement',
                description: `**MODERATE-SEVERE — CARDIAC SYMPTOMS**\n\n${symptoms.map(s => '• ' + s).join('\n')}\n\n---\n\n**Management:**\n• Continuous cardiac monitoring\n• For bradycardia: Atropine 0.5-1 mg IV\n• For hypotension: NS/LR 20 mL/kg bolus\n• Consider observation/admission\n• ECG and troponin`,
                colorVar: '--color-warning',
            };
        }
        if (values['hotcold'] || score >= 30) {
            return {
                value: 'MODERATE',
                label: 'Moderate — Classic Ciguatera',
                description: `**MODERATE CIGUATERA**\n\n${symptoms.map(s => '• ' + s).join('\n')}\n\n---\n\n**Management:**\n• Supportive care\n• Consider IV mannitol if within 72 hours\n• Amitriptyline 25 mg for neuropathy\n• Antiemetics as needed\n• Most can be discharged with precautions`,
                colorVar: '--color-warning',
            };
        }
        if (score > 0) {
            return {
                value: 'MILD',
                label: '✓ Mild Symptoms',
                description: `**MILD CIGUATERA**\n\n${symptoms.map(s => '• ' + s).join('\n')}\n\n---\n\n**Management:**\n• Supportive care\n• IV fluids for dehydration\n• Antiemetics\n• Monitor for progression\n\n**Ask specifically about:**\n• Hot-cold reversal\n• Cardiac symptoms\n\nMay progress over 24-48 hours.`,
                colorVar: '--color-primary',
            };
        }
        return {
            value: 'ASSESS',
            label: 'Assess Symptoms Above',
            description: `**SELECT SYMPTOMS TO ASSESS SEVERITY**\n\n**Typical Timeline:**\n• GI: 1-6 hours (first)\n• Neuro: 6-24 hours (classic)\n• Cardiac: variable\n\n**Pathognomonic:** Hot-cold reversal (ask specifically!)\n\n**Red Flags:**\n• Bradycardia\n• Hypotension\n• Motor weakness\n• Altered mental status`,
            colorVar: '--color-text-secondary',
        };
    },
};
// Tool 3: Mannitol Protocol
export const CIG_MANNITOL_CALCULATOR = {
    id: 'cig-mannitol-protocol',
    title: 'Mannitol Protocol',
    subtitle: 'Dosing & Monitoring',
    description: 'IV mannitol protocol for ciguatera neurological symptoms.',
    results: [],
    thresholdNote: '',
    citations: [
        'Palafox NA, et al. Successful treatment of ciguatera with IV mannitol. JAMA. 1988;259(18):2740-2742.',
        'Schnorf H, et al. Ciguatera fish poisoning: double-blind RCT of mannitol. Neurology. 2002;58(6):873-880.',
    ],
    fields: [
        {
            name: 'within72',
            label: 'Within 72 hours of ingestion',
            description: 'Best evidence for early use',
            type: 'toggle',
            points: 10,
        },
        {
            name: 'neuro',
            label: 'Moderate-severe neuro symptoms',
            description: 'Paresthesias, hot-cold reversal, weakness',
            type: 'toggle',
            points: 10,
        },
        {
            name: 'euvolemic',
            label: 'Adequately hydrated',
            description: 'Not severely dehydrated',
            type: 'toggle',
            points: 10,
        },
        {
            name: 'renal-ok',
            label: 'Normal renal function',
            description: 'No oliguric/anuric renal failure',
            type: 'toggle',
            points: 10,
        },
    ],
    computeResult: (values) => {
        const score = Object.values(values).reduce((a, b) => a + b, 0);
        if (score >= 40) {
            return {
                value: 'GIVE',
                label: '✓ Mannitol Indicated',
                description: `**IV MANNITOL PROTOCOL**\n\n**Dosing:**\n• 25% mannitol 1.0 g/kg IV over 30-45 minutes\n• May repeat in 3-4 hours if partial response\n• Maximum 2 doses in 24 hours\n\n**Monitoring (REQUIRED):**\n• Strict intake/output\n• Serum osmolality (keep <320 mOsm/kg)\n• Electrolytes q4-6h\n• Renal function\n\n**Fluid Replacement:**\n• Replace urine output with isotonic crystalloid\n• Mannitol causes significant diuresis\n\n**Evidence:**\nPalafox 1988: case series showed benefit.\nSchnorf 2002 RCT: no difference vs saline.\n\nReasonable if given early (within 72h).`,
                colorVar: '--color-primary',
            };
        }
        if (score >= 20 && !values['within72']) {
            return {
                value: 'LATE',
                label: '⚠️ >72 Hours — Limited Benefit',
                description: `**LATE PRESENTATION — MANNITOL LESS EFFECTIVE**\n\nBest evidence is within 72 hours of ingestion.\n\n**Options:**\n• May still try if symptoms severe\n• Focus on supportive care\n• Amitriptyline 25-50 mg for neuropathy\n• Gabapentin for paresthesias\n\n**Long-term management** may be needed for chronic symptoms.`,
                colorVar: '--color-warning',
            };
        }
        if (!values['euvolemic'] || !values['renal-ok']) {
            return {
                value: 'CONTRAINDICATED',
                label: '⛔ Contraindication Present',
                description: `**MANNITOL CONTRAINDICATED**\n\n**Absolute Contraindications:**\n• Oliguric or anuric renal failure\n• Severe dehydration (correct first)\n• Pulmonary edema or CHF\n• Active intracranial hemorrhage\n\n**Action:**\n• Correct dehydration first\n• Supportive care\n• Amitriptyline for neuropathy\n• Gabapentin for paresthesias`,
                colorVar: '--color-danger',
            };
        }
        return {
            value: 'ASSESS',
            label: 'Complete Assessment Above',
            description: `**MANNITOL CRITERIA**\n\nBest used when:\n• Within 72 hours of ingestion\n• Moderate-severe neuro symptoms\n• Adequately hydrated\n• Normal renal function\n\n**Mechanism:**\nOsmotic effect may reduce neuronal edema and abnormal depolarization.\n\n**Evidence is mixed** — one RCT showed no benefit, but case series suggest improvement.`,
            colorVar: '--color-text-secondary',
        };
    },
};
// Tool 4: Disposition Guide
export const CIG_DISPOSITION_CALCULATOR = {
    id: 'cig-disposition',
    title: 'Disposition Guide',
    subtitle: 'Admit vs Discharge',
    description: 'Disposition criteria for ciguatera poisoning.',
    results: [],
    thresholdNote: '',
    citations: [
        'Friedman MA, et al. An Updated Review of Ciguatera Fish Poisoning. Mar Drugs. 2017;15(3):72.',
    ],
    fields: [
        {
            name: 'vitals-stable',
            label: 'Stable vital signs',
            description: 'HR >50, SBP >90, no arrhythmias',
            type: 'toggle',
            points: 10,
        },
        {
            name: 'neuro-mild',
            label: 'No severe neuro symptoms',
            description: 'No ataxia, weakness, or AMS',
            type: 'toggle',
            points: 10,
        },
        {
            name: 'tolerating-po',
            label: 'Tolerating oral fluids',
            description: 'Can maintain hydration at home',
            type: 'toggle',
            points: 10,
        },
        {
            name: 'safe-home',
            label: 'Safe discharge environment',
            description: 'Not alone, reliable follow-up',
            type: 'toggle',
            points: 10,
        },
        {
            name: 'brady-atropine',
            label: 'Required atropine',
            description: 'Symptomatic bradycardia treated',
            type: 'toggle',
            points: -30,
        },
        {
            name: 'hypotension-fluids',
            label: 'Required IV fluids for hypotension',
            description: 'Hemodynamic support needed',
            type: 'toggle',
            points: -20,
        },
        {
            name: 'mannitol-given',
            label: 'Mannitol administered',
            description: 'Needs monitoring',
            type: 'toggle',
            points: -15,
        },
        {
            name: 'seizure',
            label: 'Seizure or respiratory symptoms',
            description: 'Severe manifestation',
            type: 'toggle',
            points: -50,
        },
    ],
    computeResult: (values) => {
        const score = Object.values(values).reduce((a, b) => a + b, 0);
        if (values['seizure'] || values['brady-atropine']) {
            return {
                value: 'ADMIT',
                label: '🏥 Admit to Telemetry/ICU',
                description: `**ADMISSION REQUIRED**\n\n**Indications Present:**\n${values['seizure'] ? '• Seizure or respiratory symptoms\n' : ''}${values['brady-atropine'] ? '• Required atropine for bradycardia\n' : ''}${values['hypotension-fluids'] ? '• Required IV fluids for hypotension\n' : ''}\n---\n\n**Monitoring:**\n• Continuous cardiac monitoring x 24-48h\n• Serial vitals q1h initially\n• Neuro checks q2h\n• Serial electrolytes`,
                colorVar: '--color-danger',
            };
        }
        if (values['mannitol-given'] || values['hypotension-fluids']) {
            return {
                value: 'OBSERVE',
                label: '👁 Observation (23-hour)',
                description: `**OBSERVATION RECOMMENDED**\n\n**Indications:**\n${values['mannitol-given'] ? '• Mannitol administered — needs I/O monitoring\n' : ''}${values['hypotension-fluids'] ? '• Required IV fluids — assess stability\n' : ''}\n---\n\n**Discharge when:**\n• Stable vitals x 6 hours\n• Symptoms stable or improving\n• Tolerating PO\n• No cardiac arrhythmias`,
                colorVar: '--color-warning',
            };
        }
        if (score >= 30) {
            return {
                value: 'DISCHARGE',
                label: '✓ Safe for Discharge',
                description: `**DISCHARGE WITH PRECAUTIONS**\n\n**Medications:**\n• Ondansetron ODT PRN nausea\n• Amitriptyline 25 mg qHS for neuropathy\n• NSAIDs PRN for myalgias\n\n**STRICT AVOIDANCE (6+ months):**\n• ALL fish and seafood\n• Alcohol (triggers recurrence)\n• Caffeine, nuts, chocolate\n\n**Follow-up:**\n• PCP within 48-72 hours\n• Neurology if symptoms persist >2 weeks\n\n**Return if:**\n• Worsening neuro symptoms\n• Bradycardia or palpitations\n• Syncope`,
                colorVar: '--color-primary',
            };
        }
        return {
            value: 'ASSESS',
            label: 'Complete Assessment',
            description: `**ASSESS DISCHARGE CRITERIA**\n\n**Required for discharge:**\n☐ Stable vital signs\n☐ No severe neuro symptoms\n☐ Tolerating oral fluids\n☐ Safe discharge environment\n\n**Admission if:**\n• Required atropine\n• Required IV fluids for hypotension\n• Seizures or respiratory symptoms\n• Unable to maintain hydration`,
            colorVar: '--color-text-secondary',
        };
    },
};
// ---------------------------------------------------------------------------
// Wave D — Tier 3 dosing batch C (added 2026-08-24)
//
// Governing discipline (same as batches A and B): every number the research
// pass flagged UNSOURCED is OMITTED, and the qualitative warning that number
// was propping up is RETAINED. Where two sourced positions genuinely disagree,
// BOTH are shown with their sources named. Nothing is silently split.
//
// xyl-wound-antibiotics — discrepancies handled:
//   #16 "56% MRSA / 37% GAS" -> the exact percentages are OMITTED. No
//       peer-reviewed culture series was located; the probable source is a
//       Philadelphia DPH municipal document. The clinical consequence the
//       figures propped up — polymicrobial, cover MRSA AND GAS — is RETAINED
//       and rests on IDSA 2014 instead.
//   #17 Philadelphia Consensus is cited as SurgiColl 2025;3(2), which is what
//       it is. It is NOT cited as Annals of Surgery, and its non-PubMed-indexed
//       status is stated on screen wherever the staging drives a decision.
//   #18 OFID 2025 daptomycin-over-vancomycin is a RECOMMENDATION-LEVEL change
//       awaiting owner sign-off. It is therefore presented as a named,
//       sourced consideration — NOT as the app's instruction, and NOT as the
//       default regimen. No daptomycin dose is printed: the OFID paper's own
//       stated dose was not verified in the research pass.
//   Tedizolid and dalbavancin are NAMED with no doses, per the same rule.
//
// ohss-fluid — discrepancies handled:
//   #19 No haematocrit/creatinine/urine-output threshold triggers albumin.
//       The calculator computes NO albumin trigger. Albumin is positioned as
//       an option with its RCOG level-4 and ASRM Grade-C weakness on screen.
//   #20 The "1-2 L bolus", "2-3 L/day", "NS or LR" and "avoid dextrose" have
//       NO located source -> ALL OMITTED (spec option (a)). Output says
//       "titrated to urine output and haematocrit" with no volume and no
//       fluid type, and carries RCOG's warning that vigorous crystalloid
//       worsens ascites. RCOG's actual position — oral fluid to thirst is
//       first-line — leads the fluid block.
//   #21 Diuretics: absolute prohibition headlined, RCOG's narrow
//       multidisciplinary exception in fine print. No diuretic field exists
//       and no diuretic dose is ever computed.
//   #22/#23 Every creatinine band is attributed to Navot 1992, not to RCOG.
//       RCOG Table 3 contains no creatinine criterion.
//   #23e CVP 8-12 mmHg -> OMITTED. It appears in no OHSS guideline.
//   #24 The app previously cited Hum Reprod Update 2016;22(6):682-698, which
//       does not exist; the correct citation is Hum Reprod 2016;31(9):1997-2004.
//       Both RCOG editions are cited and the anchor edition is named on screen.
//   #26 No paracentesis volume, no rate, no post-drainage g/L figure. RCOG's
//       observed volumes are shown as observations, explicitly not targets.
//
// Also deliberately absent, because each is a plausible-looking fabrication a
// future contributor may try to add: any haematocrit-to-volume-deficit
// formula, any new named score, any early-vs-late OHSS split, dopamine, HES,
// furosemide, mannitol.
// ---------------------------------------------------------------------------
export const XYL_WOUND_ANTIBIOTICS_CALCULATOR = {
    id: 'xyl-wound-antibiotics',
    title: 'Xylazine Wound Antibiotic Guide',
    subtitle: 'Stage \u00d7 infection signs \u2014 including the "no antibiotics" answer',
    description: 'Decides whether a xylazine-associated wound needs systemic antibiotics at all, and if so which regimen. The most important output is the **no antibiotics indicated** branch: xylazine wounds commonly are not infected early, and a static reference page would be read as an antibiotic menu.',
    fields: [
        {
            name: 'wound-stage',
            label: 'Wound stage',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            description: 'Philadelphia Consensus staging (SurgiColl 2025;3(2), doi:10.58616/001c.140602). Note this consensus is not PubMed-indexed.',
            selectOptions: [
                { label: '\u2014 Select stage \u2014', points: 0 },
                { label: 'Stage 1 \u2014 superficial: partial or full thickness skin loss, no exposed tendon, muscle or bone; function preserved', points: 1 },
                { label: 'Stage 2 \u2014 moderate: exposed or compromised muscle/tendon, function preserved', points: 2 },
                { label: 'Stage 3A \u2014 severe: exposed bone, osteomyelitis likely, limb salvage possible', points: 3 },
                { label: 'Stage 3B \u2014 severe: exposed bone with osteomyelitis, no meaningful function', points: 4 },
            ],
        },
        {
            name: 'infection-signs',
            label: 'Signs of infection',
            type: 'select',
            points: 0,
            hideOptionPoints: true,
            selectOptions: [
                { label: '\u2014 Select \u2014', points: 0 },
                { label: 'None \u2014 colonized wound only: no erythema beyond the wound edge, no purulence, no systemic signs', points: 1 },
                { label: 'Local infection \u2014 erythema >1 cm from the wound edge, purulence, warmth, tenderness', points: 2 },
                { label: 'Systemic signs \u2014 fever, tachycardia, leukocytosis, SIRS', points: 3 },
                { label: 'Sepsis or necrotizing features \u2014 hypotension, crepitus, pain out of proportion, rapid progression, bullae, skin sloughing', points: 4 },
            ],
        },
        { name: 'sulfa-allergy', label: 'Sulfa allergy', type: 'toggle', points: 1 },
        { name: 'renal-impairment', label: 'AKI or CrCl <30 mL/min', type: 'toggle', points: 1 },
        {
            name: 'prior-pseudomonas',
            label: 'Prior Pseudomonas isolate, or recent broad-spectrum / healthcare exposure',
            type: 'toggle',
            points: 1,
        },
        {
            name: 'discharge-risk',
            label: 'High likelihood of patient-directed discharge',
            type: 'toggle',
            points: 1,
        },
        { name: 'body-weight', label: 'Body weight', type: 'number', points: 0, valueIsPoints: true, unit: 'kg' },
    ],
    results: [],
    thresholdNote: '**Most xylazine wounds are not infected early \u2014 the default answer is wound care, not antibiotics.** Give systemic antibiotics only for erythema >1 cm beyond the wound edge, purulence, or systemic signs. Cover MRSA **and** group A Streptococcus when cellulitis is present: TMP-SMX and tetracyclines have unreliable streptococcal coverage and must not be used alone unless purulence is present (IDSA 2014). **Do not aggressively debride** \u2014 chronic xylazine wounds mimic necrotizing fasciitis and aggressive debridement worsens outcomes; islands of healthy tissue carry healing potential. Exposed bone means assume osteomyelitis: debride bone, obtain **bone culture**, avoid hardware, treat **6 weeks**. Sepsis or true necrotizing features is a **surgical emergency** \u2014 antibiotics do not substitute for source control. Antibiotics never heal the wound: recurrence is near-certain without substance use disorder treatment, and definitive coverage or reconstruction should follow **3+ months of abstinence**, inside addiction management rather than acute care.',
    citations: [
        'Yang WT, Meisner JA, Maguire C, et al. Multidisciplinary Guidance to Care for Persons With Xylazine-Associated Wounds. Open Forum Infect Dis. 2025;12(6):ofaf299. PMID 40453883. PMC12125673.',
        'Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the IDSA. Clin Infect Dis. 2014;59(2):e10-e52. PMID 24947530. Erratum Clin Infect Dis. 2015;60(9):1448.',
        'Ilyas AM, Ramtin S, Ilyas EN, et al. Philadelphia Consensus on the Surgical Management of Xylazine-Associated Wounds in People Who Use Drugs. SurgiColl. 2025;3(2). doi:10.58616/001c.140602. \u2014 source of the staging system used here. NOT published in Annals of Surgery and NOT PubMed-indexed.',
        'Rybak MJ, et al. Therapeutic monitoring of vancomycin for serious MRSA infections: revised consensus guideline of ASHP, IDSA, PIDS and SIDP. Am J Health Syst Pharm. 2020;77(11):835-864.',
        'Philadelphia Department of Public Health. Xylazine (Tranq) Wound Best Practices. PennCAMP. 2023. \u2014 municipal guidance, not a peer-reviewed culture series.',
    ],
    computeResult: (values) => {
        const stage = Number(values['wound-stage']) || 0;
        const signs = Number(values['infection-signs']) || 0;
        const sulfa = !!values['sulfa-allergy'];
        const renal = !!values['renal-impairment'];
        const pseudo = !!values['prior-pseudomonas'];
        const dischargeRisk = !!values['discharge-risk'];
        const wt = Number(values['body-weight']) || 0;
        if (stage === 0 || signs === 0) {
            const missing = [];
            if (stage === 0)
                missing.push('wound stage');
            if (signs === 0)
                missing.push('signs of infection');
            return {
                value: '\u2014',
                label: 'Select stage and infection signs',
                description: 'Missing: **' + missing.join('** and **') + '**.\n\n' +
                    'Antibiotic need in a xylazine wound is decided by **stage \u00d7 infection signs together.** Stage alone does not indicate antibiotics \u2014 a Stage 3 wound with no infection signs still does not get systemic antibiotics.\n\n' +
                    '**REGARDLESS OF THE ANSWER:** do not aggressively debride, and refer to addiction medicine. Antibiotics do not heal this wound.',
                colorVar: '--color-text-muted',
            };
        }
        // Shared closing block, present on every non-guard output.
        const closing = '**ANTIBIOTICS DO NOT HEAL THIS WOUND.** They treat superinfection only. Definitive coverage or reconstruction should follow **3+ months of abstinence**, and surgical intervention belongs inside addiction management rather than acute care \u2014 recurrence risk without treating the substance use disorder is high.\n\n' +
            '**DO NOT AGGRESSIVELY DEBRIDE.** Chronic xylazine wounds are routinely mistaken for necrotizing fasciitis. Islands of healthy tissue are healing potential.\n\n' +
            '**THE REAL INTERVENTION:** addiction medicine referral and low-barrier wound clinic follow-up.';
        // Osteomyelitis block for exposed bone, appended wherever it applies.
        const osteo = stage >= 3
            ? '**EXPOSED BONE \u2014 ASSUME OSTEOMYELITIS**\n' +
                '\u2022 Debride bone and obtain a **bone culture** \u2014 do not treat off a wound swab\n' +
                '\u2022 **Avoid hardware**\n' +
                '\u2022 Treat **6 weeks**\n' +
                '\u2022 A synthetic dermal substitute can temporize the wound bed and may delay or prevent amputation\n' +
                '\u2022 Staging is from the Philadelphia Consensus (SurgiColl 2025), which is **not PubMed-indexed** \u2014 weigh it as consensus, not as trial evidence\n\n'
            : '';
        // ---- BRANCH 0: no infection signs, any stage -> no systemic antibiotics ----
        if (signs === 1) {
            return {
                value: 'NO ABX',
                label: 'No systemic antibiotics indicated',
                description: '**NO SYSTEMIC ANTIBIOTICS INDICATED**\n\n' +
                    'Stage ' + (stage === 4 ? '3B' : stage === 3 ? '3A' : String(stage)) + ' wound with **no signs of infection.** Xylazine-associated wounds commonly are not infected in the early stage. Reflexive antibiotics drive resistance and do not accelerate healing.\n\n' +
                    '**WOUND CARE:**\n' +
                    '\u2022 Cleanse with soap and water or normal saline\n' +
                    '\u2022 Non-adherent dressing \u2014 **Xeroform** for a drier bed, **Adaptic** for a moist bed\n' +
                    '\u2022 **Silver sulfadiazine 1%** if the bed is contaminated; petroleum ointment (Aquaphor, A&D) if it is clean\n' +
                    '\u2022 Daily dressing changes, **autolytic debridement**\n' +
                    '\u2022 **AVOID AGGRESSIVE DEBRIDEMENT**\n\n' +
                    '**START ANTIBIOTICS ONLY IF:** erythema extends >1 cm from the wound edge, purulence appears, or systemic signs develop.\n\n' +
                    osteo +
                    closing,
                colorVar: stage >= 3 ? '--color-warning' : '--color-primary',
            };
        }
        // ---- BRANCH 3: sepsis or necrotizing features -> surgical ----
        if (signs === 4) {
            return {
                value: 'SURGERY',
                label: 'Surgical emergency \u2014 antibiotics do not substitute for source control',
                description: '**THIS IS A SURGICAL PROBLEM \u2014 CALL SURGERY NOW**\n\n' +
                    'Antibiotics do not substitute for source control. Start broad IV antibiotics **and** obtain immediate surgical consultation in parallel; neither waits for the other.\n\n' +
                    '**BROAD IV COVER:**\n' +
                    '\u2022 **Vancomycin 25-30 mg/kg IV load**' +
                    (wt > 0 ? ' = **' + Math.round(wt * 25) + '-' + Math.round(wt * 30) + ' mg** at ' + wt + ' kg' : '') +
                    ', then dose to levels (ASHP/IDSA 2020)\n' +
                    '\u2022 **Piperacillin-tazobactam 4.5 g IV q8h** (extended infusion) \u2014 gram-negative and anaerobic cover' +
                    (pseudo ? ' \u2014 this already covers Pseudomonas' : '') +
                    '\n' +
                    '\u2022 If necrotizing infection is genuinely suspected, add **clindamycin 900 mg IV q8h** for the antitoxin effect\n\n' +
                    '**\u26a0 COUNTER-WARNING, IN THE SAME BREATH:** do **not** misdiagnose a chronic xylazine wound as necrotizing fasciitis. These wounds mimic it. Aggressive debridement of a chronic xylazine wound worsens outcomes. The features that should make you believe it is genuinely necrotizing are **crepitus, pain out of proportion, rapid progression over hours, bullae and skin sloughing with systemic toxicity** \u2014 not the chronic appearance of the wound bed itself.\n\n' +
                    (renal
                        ? '**RENAL IMPAIRMENT RECORDED:** vancomycin plus piperacillin-tazobactam carries a well-described additive nephrotoxicity signal. Involve pharmacy; do not simply proceed on the standard pairing.\n\n'
                        : '') +
                    osteo +
                    closing,
                colorVar: '--color-danger',
            };
        }
        // ---- BRANCH 2: systemic signs, or stage 3A/3B with any infection -> IV ----
        if (signs === 3 || stage >= 3) {
            let body = '**REGIMEN \u2014 INPATIENT IV**\n\n';
            body +=
                signs === 3
                    ? 'Systemic signs are present.\n\n'
                    : 'Stage ' + (stage === 4 ? '3B' : '3A') + ' with infection \u2014 exposed bone plus infection is an inpatient problem.\n\n';
            if (renal) {
                body +=
                    '**CONSULT REGIMEN (renal impairment recorded):** **vancomycin** dosed to levels **plus ceftriaxone**.\n' +
                        '\u2022 **\u26a0 Be explicit about what ceftriaxone does not cover:** it gives **no anaerobic and no pseudomonal cover.** If either matters in this wound, ceftriaxone is the wrong partner drug.\n';
                if (pseudo) {
                    body += '\u2022 **Prior Pseudomonas / broad-spectrum exposure recorded \u2014 substitute cefepime 2 g IV q8h for ceftriaxone.**\n';
                }
                body += '\u2022 Vancomycin in AKI needs pharmacy dosing and level-guided adjustment, not a fixed schedule.\n\n';
            }
            else {
                body +=
                    '**CONSULT REGIMEN:** **vancomycin 25-30 mg/kg IV load**' +
                        (wt > 0 ? ' = **' + Math.round(wt * 25) + '-' + Math.round(wt * 30) + ' mg** at ' + wt + ' kg' : '') +
                        ', then per levels (ASHP/IDSA 2020), **plus piperacillin-tazobactam 4.5 g IV q8h** by extended infusion.\n' +
                        '\u2022 Covers MRSA, group A Strep, gram-negatives and anaerobes\n' +
                        (pseudo ? '\u2022 **Prior Pseudomonas / broad-spectrum exposure recorded** \u2014 piperacillin-tazobactam already covers Pseudomonas; no change needed\n' : '') +
                        '\n';
            }
            body +=
                '**CONSIDERATION FROM OFID 2025 \u2014 NOT THIS APP\u2019S RECOMMENDATION, AND NOT YET ADOPTED HERE:**\n' +
                    'The multidisciplinary xylazine-wound guidance (Open Forum Infect Dis 2025;12(6):ofaf299, PMID 40453883) recommends preferring **IV daptomycin over vancomycin in people who use drugs**, specifically to avoid the repeated phlebotomy that vancomycin therapeutic drug monitoring requires. That is a change to what is recommended, not a formatting change, so it is surfaced here with its source rather than applied silently. **No daptomycin dose is printed** \u2014 the dose stated in that paper was not verified in the research behind this calculator. If you choose daptomycin, take the dose from your formulary, not from this screen.\n\n';
            if (dischargeRisk) {
                body +=
                    '**HIGH LIKELIHOOD OF PATIENT-DIRECTED DISCHARGE \u2014 BUILD THE CONTINGENCY BEFORE SHE LEAVES, NOT AFTER**\n' +
                        '\u2022 **Linezolid 600 mg PO BID** is the oral option with a dose this calculator can source\n' +
                        '\u2022 **Tedizolid** and **dalbavancin** are also named in OFID 2025 as options in this exact scenario. **Their doses were not verified in the research behind this calculator and are deliberately not printed** \u2014 get them from pharmacy\n' +
                        '\u2022 Write the plan, the follow-up and the prescription **now.** A patient who leaves at 3 a.m. with no script gets nothing\n\n';
            }
            body += osteo;
            body +=
                '**DURATION:** driven by the infection, not by the wound. ' +
                    (stage >= 3 ? 'With exposed bone, plan **6 weeks** for osteomyelitis.' : 'Reassess at 48-72 hours and de-escalate on culture.') +
                    '\n\n';
            body += closing;
            return {
                value: 'IV',
                label: stage === 4 ? 'Inpatient IV \u2014 Stage 3B, involve surgery early' : 'Inpatient IV antibiotics',
                description: body,
                colorVar: stage === 4 ? '--color-danger' : '--color-warning',
            };
        }
        // ---- BRANCH 1: local infection, stage 1 or 2 -> outpatient oral ----
        let body = '**REGIMEN \u2014 OUTPATIENT, LOCAL INFECTION**\n\n';
        if (sulfa) {
            body +=
                '**SULFA ALLERGY RECORDED \u2014 TMP-SMX IS OUT.** Two options:\n' +
                    '\u2022 **Doxycycline 100 mg PO BID** for MRSA, **plus a \u03b2-lactam** (cephalexin 500 mg PO QID, or amoxicillin 500 mg PO TID) for group A Strep\n' +
                    '\u2022 **or clindamycin 300-450 mg PO QID** as single-agent MRSA + GAS cover (IDSA 2014)\n\n';
        }
        else {
            body +=
                '**MRSA:** **TMP-SMX 1-2 DS (160/800 mg) PO BID** \u2014 2 DS BID for larger or moderate-severe lesions.\n' +
                    (wt > 0
                        ? '\u2022 Paediatric equivalent, if this is a child: 8-12 mg/kg/day of the TMP component divided BID = **' +
                            Math.round(wt * 8) + '-' + Math.round(wt * 12) + ' mg/day TMP** at ' + wt + ' kg\n'
                        : '') +
                    '**GAS:** add an oral \u03b2-lactam \u2014 **cephalexin 500 mg PO QID** or amoxicillin 500 mg PO TID.\n\n';
        }
        body +=
            '**WHY BOTH DRUGS:** xylazine wound infections are commonly polymicrobial, with both MRSA and group A Streptococcus represented. **IDSA 2014:** TMP-SMX and the tetracyclines have **unreliable streptococcal coverage** and should not be used alone unless purulence is present. Clindamycin is the exception \u2014 it covers both, which is why it stands alone above.\n' +
                '\u2022 *Provenance note:* a specific MRSA-versus-group-A-Strep percentage breakdown for Philadelphia xylazine wounds is widely quoted in talks and handouts. **No peer-reviewed culture series supporting those figures was located**; the probable source is a municipal health-department document. The percentages are therefore not printed here. The recommendation to cover both organisms does not depend on them \u2014 it rests on IDSA 2014.\n\n';
        body +=
            '**TOPICAL:** silver sulfadiazine 1% (active 72+ hours). Mupirocin for decolonization.\n\n' +
                '**DURATION:** **7-10 days.**\n\n';
        if (renal) {
            body +=
                '**AKI OR CrCl <30 RECORDED:** TMP-SMX needs renal dose adjustment and carries a hyperkalaemia and creatinine-rise signal in renal impairment. Involve pharmacy, and recheck potassium and creatinine.\n\n';
        }
        if (pseudo) {
            body +=
                '**PRIOR PSEUDOMONAS / BROAD-SPECTRUM EXPOSURE RECORDED:** none of the oral regimens above cover Pseudomonas. If Pseudomonas is genuinely in play in an infected wound, that is an argument for culture and for reconsidering outpatient oral management.\n\n';
        }
        if (dischargeRisk) {
            body +=
                '**HIGH LIKELIHOOD OF PATIENT-DIRECTED DISCHARGE:** give the prescription in hand before the patient leaves, and arrange low-barrier wound clinic follow-up rather than a standard clinic appointment.\n\n';
        }
        body +=
            '**WOUND CARE CONTINUES ALONGSIDE:** cleanse, non-adherent dressing, daily changes, autolytic debridement.\n\n' +
                '**ESCALATE IF:** systemic signs develop, the erythema advances on treatment, or bone becomes exposed.\n\n' +
                closing;
        return {
            value: 'ORAL',
            label: 'Outpatient oral \u2014 cover MRSA and group A Strep',
            description: body,
            colorVar: '--color-primary',
        };
    },
};
