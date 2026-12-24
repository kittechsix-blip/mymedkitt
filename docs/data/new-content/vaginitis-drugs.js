// myMedKitt: Vaginitis drugs. New entry (DRUGS_) and dosing rows added to fluconazole (ADDITIONS_).
// Source: CDC STI Treatment Guidelines 2021, Vulvovaginal Candidiasis.
const CDC_VVC = 'CDC. STI Treatment Guidelines 2021: Vulvovaginal Candidiasis. https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm';
const CLOTRIMAZOLE_VAGINAL = {
    id: 'clotrimazole-vaginal',
    name: 'Clotrimazole Vaginal Cream',
    genericName: 'Clotrimazole',
    drugClass: 'Imidazole antifungal (topical)',
    route: 'Intravaginal',
    indications: ['Vulvovaginal candidiasis (uncomplicated)', 'Vulvovaginal candidiasis (pregnancy)', 'Vulvovaginal candidiasis (complicated)'],
    dosing: [
        {
            indication: 'Vulvovaginal candidiasis, uncomplicated',
            regimen: '1% cream 5 g intravaginally daily for 7 to 14 days, or 2% cream 5 g intravaginally daily for 3 days.',
        },
        {
            indication: 'Vulvovaginal candidiasis in pregnancy',
            regimen: '1% cream 5 g intravaginally daily for 7 days. Only topical azoles, for 7 days, are recommended in pregnancy.',
        },
        {
            indication: 'Vulvovaginal candidiasis, complicated (severe or immune compromise)',
            regimen: '1% cream 5 g intravaginally daily for 7 to 14 days.',
        },
    ],
    contraindications: ['Hypersensitivity to clotrimazole'],
    cautions: ['Oil-based vaginal creams can weaken latex condoms and diaphragms.'],
    monitoring: 'Return for persistent symptoms or recurrence within 2 months.',
    citations: [CDC_VVC],
};
export const DRUGS_VAGINITIS = [CLOTRIMAZOLE_VAGINAL];
export const ADDITIONS_VAGINITIS = [
    {
        drugId: 'fluconazole',
        indications: ['Vulvovaginal candidiasis (uncomplicated)', 'Vulvovaginal candidiasis (severe)', 'Vulvovaginal candidiasis (recurrent)'],
        dosing: [
            {
                indication: 'Vulvovaginal candidiasis, uncomplicated',
                regimen: '150 mg by mouth once. Not in pregnancy. Check drug interactions.',
            },
            {
                indication: 'Vulvovaginal candidiasis, severe',
                regimen: '150 mg by mouth for 2 doses, the second 72 hours after the first. Not in pregnancy.',
            },
            {
                indication: 'Vulvovaginal candidiasis, recurrent (Candida albicans)',
                regimen: 'Induction: 100, 150 or 200 mg by mouth every third day for 3 doses (days 1, 4 and 7). Maintenance: 100, 150 or 200 mg weekly for 6 months. Recurrent means 3 or more episodes in under 1 year. Not in pregnancy.',
            },
        ],
    },
];
