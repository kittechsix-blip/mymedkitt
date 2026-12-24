// myMedKitt: bone metastasis tools. Mirels score for a metastasis in a long bone.
// Structural calculator definition only (no imports, to avoid a registry cycle).
const opts = (a, b, c) => [
    { label: 'Choose', points: 0 },
    { label: `${a} (1)`, points: 1 },
    { label: `${b} (2)`, points: 2 },
    { label: `${c} (3)`, points: 3 },
];
export const MIRELS_CALCULATOR = {
    id: 'mirels',
    title: 'Mirels Score',
    subtitle: 'Fracture risk of a long-bone metastasis',
    description: 'For a metastasis in a long bone. Score the site, pain, lesion type and size on plain films. It does not apply to the spine or pelvis. Each item scores 1 to 3; total 4 to 12.',
    fields: [
        { name: 'site', label: 'Site', type: 'select', points: 0, hideOptionPoints: true,
            selectOptions: opts('Upper limb', 'Lower limb', 'Peritrochanteric') },
        { name: 'pain', label: 'Pain', type: 'select', points: 0, hideOptionPoints: true,
            description: 'Functional means pain with use of the limb.',
            selectOptions: opts('Mild', 'Moderate', 'Functional') },
        { name: 'lesion', label: 'Lesion on film', type: 'select', points: 0, hideOptionPoints: true,
            selectOptions: opts('Blastic', 'Mixed', 'Lytic') },
        { name: 'size', label: 'Size, share of bone width', type: 'select', points: 0, hideOptionPoints: true,
            description: 'Judge on plain films. CT tends to read smaller.',
            selectOptions: opts('Under 1/3', '1/3 to 2/3', 'Over 2/3') },
    ],
    results: [
        { min: 4, max: 8, label: '4 to 7', risk: 'Lower fracture risk',
            mortality: 'Mirels: can be irradiated without prophylactic fixation. Upper limb: one study found many fractures at these scores, so ask orthopedics if it hurts.', colorVar: '--color-primary' },
        { min: 8, max: 9, label: '8', risk: 'Borderline',
            mortality: 'The original paper advises fixation before radiation at 8 or more; later authors call 8 borderline. Ask orthopedics now.', colorVar: '--color-warning' },
        { min: 9, max: 13, label: '9 to 12', risk: 'High fracture risk',
            mortality: 'Orthopedics for prophylactic fixation before radiation. No weight on the limb meanwhile.', colorVar: '--color-danger' },
    ],
    computeResult(values) {
        const items = [values.site, values.pain, values.lesion, values.size];
        if (items.some((v) => !v)) {
            return { value: '--', label: 'Choose all four items', colorVar: '--color-text-muted',
                description: '**NO SCORE YET:** choose site, pain, lesion type and size.' };
        }
        const score = items.reduce((sum, v) => sum + v, 0);
        const band = this.results.find((r) => score >= r.min && score < r.max);
        return { value: String(score), label: band.risk, colorVar: band.colorVar, description: band.mortality };
    },
    thresholdNote: 'The score is sensitive but not specific (91% and 35% in one study of femur lesions). It does not replace the surgeon.',
    citations: [
        'Mirels H. Metastatic disease in long bones. A proposed scoring system for diagnosing impending pathologic fractures. Clin Orthop Relat Res. 1989;(249):256-264.',
        'Kimura T, Torigoe T, Watanabe T, et al. Discrepancy between X-ray and CT assessment in the Mirels score for long bone metastasis. BMC Musculoskelet Disord. 2025;27:24.',
        'Damron TA, Morgan H, Prakash D, et al. Critical evaluation of Mirels\' rating system for impending pathologic fractures. Clin Orthop Relat Res. 2003;(415 Suppl):S201-S207.',
        'Hoban KA, Downie S, Adamson DJA, et al. Mirels\' score for upper limb metastatic lesions. JSES Int. 2022;6:675-681.',
    ],
};
