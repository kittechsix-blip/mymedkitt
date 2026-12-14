import { PSYCHOGENIC_POLYDIPSIA_CITATIONS as refs } from './trees/psychogenic-polydipsia.js';
const number = (name, label, unit = 'mmol/L') => ({ name, label, unit, type: 'number', points: 0, valueIsPoints: true });
const choice = (name, label, labels) => ({
    name, label, type: 'select', points: 0, hideOptionPoints: true,
    selectOptions: labels.map((label, points) => ({ label, points })),
});
const result = (value, label, description, urgent = false) => ({ value, label, description, colorVar: urgent ? '--color-critical' : '--color-warning' });
const valid = (x) => Number.isFinite(x) && x > 0;
export const POLYDIPSIA_LABS = {
    id: 'polydipsia-labs', title: 'Lab Split', subtitle: 'Adult • Paired serum and urine',
    description: 'Severe symptoms take priority. Do not delay treatment for urine results. Use contemporaneous samples before fluids when feasible.',
    fields: [
        number('na', 'Serum sodium'), number('serum', 'Measured serum Osm', 'mOsm/kg'),
        number('urine', 'Urine Osm', 'mOsm/kg'),
        choice('una', 'Urine sodium (mmol/L)', ['Pending', '≤30', '>30']),
        choice('diet', 'Low protein or salt intake?', ['Unknown', 'Yes', 'No']),
    ],
    results: [], citations: [0, 3, 5, 6].map(i => refs[i].text),
    thresholdNote: 'Dilute urine alone cannot diagnose compulsive drinking. Review medications, diet, volume status and kidney function.',
    computeResult({ na, serum, urine, una, diet }) {
        if (!valid(na))
            return result('Na', 'Enter serum sodium', 'Check glucose and measured tonicity.');
        if (na >= 135)
            return result('≥135', 'No measured hyponatremia', 'Confirm polyuria. Review glucose, calcium, potassium and renal function. Consider diabetes insipidus before restricting water. Avoid unsupervised water deprivation or diagnostic DDAVP.');
        if (!valid(serum))
            return result('Osm', 'Check measured serum Osm', 'Assess glucose and effective tonicity.');
        if (serum >= 275)
            return result('≥275', 'Hypotonicity unconfirmed', 'Review glucose, urea, exogenous osmoles and pseudohyponatremia. Confirm effective tonicity.');
        if (!valid(urine))
            return result('<275', 'Hypotonic hyponatremia', 'Obtain paired urine osmolality and sodium.');
        if (urine <= 100)
            return result('≤100', 'Relative water excess', (diet === 1
                ? 'Low solute likely contributes. Feeding can provoke brisk diuresis.'
                : 'Verify excess intake and assess for low solute intake.') + ' Monitor urine output and sodium as drinking stops.');
        return result('>100', 'Impaired dilution or AVP stimulus', (una === 1
            ? 'Urine Na ≤30 suggests low effective arterial volume. Assess perfusion and congestion.'
            : una === 2 ? 'Consider SIAD after excluding diuretics, adrenal, thyroid and renal causes.' : 'Obtain urine sodium.') + ' Excess intake can coexist.');
    },
};
export const POLYDIPSIA_TREND = {
    id: 'polydipsia-trend', title: 'Na Trend', subtitle: 'Adult • Measured change from baseline',
    description: 'Include prior treatment. Use the lowest reliable pretreatment Na. High ODS risk includes Na ≤105, malnutrition, severe hypokalemia, alcohol use disorder or advanced liver disease.',
    fields: [
        number('first', 'Pretreatment Na'), number('last', 'Current Na'), number('hours', 'Elapsed time', 'h'),
        choice('risk', 'Osmotic demyelination risk', ['Unknown • use high-risk limits', 'High', 'Standard']),
        choice('flow', 'Urine output', ['Unknown', 'Brisk or suddenly rising', 'Stable']),
    ],
    results: [], citations: refs.slice(0, 3).map(r => r.text),
    thresholdNote: 'Two points miss peaks and rolling limits. Review ALL values. Severe symptoms require immediate assessment. No automatic relowering in proven isolated acute water intoxication without ODS risk.',
    computeResult({ first, last, hours, risk, flow }) {
        if (![first, last, hours].every(valid))
            return result('Na', 'Enter both sodium values and hours', 'All three must be positive.');
        const delta = Number((last - first).toFixed(2));
        const value = (delta > 0 ? '+' : '') + delta + ' mmol/L';
        const high = first <= 105 || risk !== 2;
        const limit = hours <= 24 ? (high ? 8 : 10) : (high ? 16 : 18);
        const rise = flow === 1 ? ' Brisk diuresis requires immediate reassessment and Na every 1–2 h.' : '';
        if (first >= 135)
            return result(value, 'Baseline ≥135', 'Hyponatremia correction limits do not apply.' + rise);
        if (delta < 0)
            return result(value, 'Falling sodium', 'Reassess neurologic status and intake now.' + rise, true);
        if (hours > 48)
            return result(value, 'Review each interval', 'Check all 24 and 48 h changes separately.' + rise, true);
        const reached = delta >= limit;
        const limits = high ? 'High or unknown risk. Aim for +4–6 in 24 h. Ceiling +8 in any 24 h.'
            : 'Ceilings +10 in the first 24 h, +8 per subsequent day and +18 in 48 h.';
        const label = reached ? 'Ceiling reached or exceeded' : flow === 1 ? 'Brisk diuresis' : delta >= 4 ? 'Reassess correction now' : 'Review serial values';
        return result(value, label, hours + ' h. ' + limits + rise + ' If at goal or approaching limits, stop active correction and call ICU and nephrology. See Rescue.', reached || flow === 1 || delta >= 4);
    },
};
