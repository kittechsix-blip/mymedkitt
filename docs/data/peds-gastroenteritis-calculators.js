// myMedKitt: Clinical Dehydration Scale for children (Friedman 2004; validated Goldman 2008).
// Sign descriptions as tabulated in Pringle 2011. Structural calculator definition (no registry import).
const sel = (name, label, zero, one, two) => ({
    name,
    label,
    type: 'select',
    points: 0,
    selectOptions: [
        { label: zero, points: 0 },
        { label: one, points: 1 },
        { label: two, points: 2 },
    ],
});
export const PEDS_DEHYDRATION_SCALE_CALCULATOR = {
    id: 'peds-dehydration-scale',
    title: 'Clinical Dehydration Scale',
    subtitle: 'Children with gastroenteritis',
    description: 'Score four signs, 0 to 2 each. Derived in children 1 to 36 months and validated from 1 month to 5 years. Examine before fluids are given.',
    fields: [
        sel('appearance', 'General appearance', 'Normal', 'Thirsty, restless, or lethargic but irritable when touched', 'Drowsy, limp, cold, sweaty, or comatose'),
        sel('eyes', 'Eyes', 'Normal', 'Slightly sunken', 'Very sunken'),
        sel('mucosa', 'Mucous membranes', 'Moist', 'Sticky', 'Dry'),
        sel('tears', 'Tears', 'Tears present', 'Decreased tears', 'No tears'),
    ],
    results: [
        {
            min: -Infinity, max: 1,
            label: 'Score 0',
            risk: 'No dehydration',
            mortality: '**NEXT:** usual feeds and extra fluids. A low score does not exclude dehydration: weigh it with urine output and intake.',
            colorVar: '--color-primary',
        },
        {
            min: 1, max: 5,
            label: 'Score 1 to 4',
            risk: 'Some dehydration',
            mortality: '**NEXT:** oral rehydration solution 50 mL/kg over 4 hours plus maintenance (NICE CG84). Single oral ondansetron if vomiting and 6 months or older.',
            colorVar: '--color-warning',
        },
        {
            min: 5, max: Infinity,
            label: 'Score 5 to 8',
            risk: 'Moderate to severe dehydration',
            mortality: '**NEXT:** check for shock. Shock needs IV normal saline 10 mL/kg now. Otherwise oral or tube rehydration with close reassessment.',
            colorVar: '--color-danger',
        },
    ],
    thresholdNote: '0 = none, 1 to 4 = some, 5 to 8 = moderate to severe. In high-income countries a score in the top band raised the chance of 6% or more fluid loss (positive likelihood ratio 3.9 to 11.8) but a low score did not rule it out (negative likelihood ratio 0.55 to 0.71). Accuracy was limited in low-income settings.',
    citations: [
        'Goldman RD, Friedman JN, Parkin PC. Validation of the clinical dehydration scale for children with acute gastroenteritis. Pediatrics. 2008;122(3):545-549.',
        'Pringle K, Shah SP, Umulisa I, et al. Int J Emerg Med. 2011;4:58 (table of the four signs).',
        'Falszewska A, Szajewska H, Dziechciarz P. Arch Dis Child. 2018;103(4):383-388.',
        'NICE CG84. Diarrhoea and vomiting caused by gastroenteritis in under 5s. 2009.',
    ],
};
