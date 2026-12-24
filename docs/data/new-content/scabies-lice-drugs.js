// myMedKitt: Scabies and lice drugs: permethrin and ivermectin (both new entries).
const CDC_2021 = 'Workowski KA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187.';
const PERMETHRIN = {
    id: 'permethrin',
    name: 'Permethrin',
    genericName: 'Permethrin',
    drugClass: 'Topical pyrethroid scabicide and pediculicide',
    route: 'Topical',
    indications: ['Scabies', 'Crusted scabies', 'Head lice', 'Pubic lice'],
    dosing: [
        {
            indication: 'Scabies',
            regimen: '5% cream to the whole body from the neck down; wash off after 8 to 14 hours. Infants and older adults: include scalp, temples and forehead. About 30 g for an average adult. Labeled from age 2 months. Retreat if live mites are seen after 14 days.',
        },
        {
            indication: 'Crusted scabies',
            regimen: '5% cream, whole body, daily for 7 days, then twice a week until cured. Always with oral ivermectin.',
        },
        {
            indication: 'Head lice',
            regimen: '1% creme rinse to towel-dried hair and scalp for 10 minutes, then rinse. Second application if live lice 7 days or later. Not under age 2 months.',
        },
        {
            indication: 'Pubic lice',
            regimen: '1% creme rinse to affected areas; wash off after 10 minutes. Recheck in 1 week if symptoms persist.',
        },
    ],
    contraindications: ['Hypersensitivity to permethrin, another synthetic pyrethroid or pyrethrin'],
    cautions: ['Keep out of the eyes.', 'May briefly worsen itch, redness or swelling.'],
    monitoring: 'Live mites or lice on recheck. Itch alone can persist after cure.',
    citations: [
        'Permethrin cream 5%, prescribing information. DailyMed set id 0c92aca1-0daa-4b24-9348-f9d42fec478a.',
        'Permethrin 1% lice killing creme rinse, drug label. DailyMed set id 056fb377-34dd-4d33-83d7-c895b105f574.',
        CDC_2021,
    ],
};
const IVERMECTIN = {
    id: 'ivermectin',
    name: 'Ivermectin',
    genericName: 'Ivermectin',
    drugClass: 'Antiparasitic (avermectin)',
    route: 'PO',
    indications: ['Scabies', 'Crusted scabies', 'Pubic lice'],
    dosing: [
        {
            indication: 'Scabies',
            regimen: '200 mcg/kg PO with food, repeated in 14 days. Not established under 15 kg.',
            weightCalc: { dosePerKg: 0.2, unit: 'mg', label: 'Each dose, day 1 and day 14 (15 kg or more)' },
        },
        {
            indication: 'Crusted scabies',
            regimen: '200 mcg/kg PO with food on days 1, 2, 8, 9 and 15; severe cases also days 22 and 29. Always with a topical scabicide. Not established under 15 kg.',
            weightCalc: { dosePerKg: 0.2, unit: 'mg', label: 'Each dose (15 kg or more)' },
        },
        {
            indication: 'Pubic lice',
            regimen: '250 mcg/kg PO with food, repeated in 7 to 14 days. Alternative to permethrin. Not established under 15 kg.',
            weightCalc: { dosePerKg: 0.25, unit: 'mg', label: 'Each dose, two doses (15 kg or more)' },
        },
    ],
    contraindications: ['Hypersensitivity to ivermectin'],
    cautions: [
        'Safety under 15 kg is not established.',
        'Permethrin is preferred in pregnancy and breastfeeding; the US label advises against use in pregnancy.',
        'Neurotoxicity has been reported. With significant exposure in Loa loa areas of West or Central Africa, assess for loiasis first.',
        'Drug interactions, for example azithromycin, trimethoprim-sulfamethoxazole and cetirizine.',
        'Repeated doses in severe liver disease: safety unknown. No kidney adjustment.',
        'The strongyloidiasis label says empty stomach; CDC advises food for scabies and lice.',
    ],
    monitoring: 'Live mites or lice on recheck.',
    citations: [
        'Ivermectin tablets, prescribing information. DailyMed set id 014e33e7-c07d-4feb-a2cf-7cd160b1facd.',
        CDC_2021,
    ],
};
export const DRUGS_SCABIES_LICE = [PERMETHRIN, IVERMECTIN];
export const ADDITIONS_SCABIES_LICE = [];
