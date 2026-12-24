// myMedKitt: TMJ disorder dosing rows for existing drugs. Doses are the trial doses (Ta 2004; Herman 2002).
export const DRUGS_TMJ_DISORDER = [];
export const ADDITIONS_TMJ_DISORDER = [
    {
        drugId: 'naproxen',
        indications: ['TMJ pain (adult)'],
        dosing: [
            {
                indication: 'TMJ joint pain (adult)',
                regimen: '500 mg PO twice daily. Trial dose for 6 weeks in painful joints with disc displacement and clicking (Ta and Dionne, 2004). Check kidney, stomach, heart and pregnancy risks.',
            },
        ],
    },
    {
        drugId: 'cyclobenzaprine',
        indications: ['TMJ muscle pain on waking (adult)'],
        dosing: [
            {
                indication: 'TMJ muscle pain on waking (adult)',
                regimen: '10 mg PO at bedtime, with self-care. Trial dose for 3 weeks (Herman, 2002). Sedating; avoid in older adults where possible.',
            },
        ],
    },
];
