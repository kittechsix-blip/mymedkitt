// myMedKitt: Scabies and lice info pages: steps and stop. Citation numbers match SCABIES_LICE_CITATIONS.
// A copy of SCABIES_LICE_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const SCABIES_LICE_CITATIONS = [
    { "num": 1, "text": "Workowski KA, Bachmann LH, Chan PA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187. https://pmc.ncbi.nlm.nih.gov/articles/PMC8344968/" },
    { "num": 2, "text": "Siegel JD, Rhinehart E, Jackson M, Chiarello L. 2007 Guideline for Isolation Precautions: Preventing Transmission of Infectious Agents in Health Care Settings. Am J Infect Control. 2007;35(10 Suppl 2):S65-S164. https://pmc.ncbi.nlm.nih.gov/articles/PMC7119119/" },
    { "num": 3, "text": "Permethrin cream 5%, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0c92aca1-0daa-4b24-9348-f9d42fec478a" },
    { "num": 4, "text": "Ivermectin tablets, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=014e33e7-c07d-4feb-a2cf-7cd160b1facd" },
    { "num": 5, "text": "Natroba (spinosad) topical suspension, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=72cf38f4-9ef4-4b0e-b085-b02f399e2592" },
    { "num": 6, "text": "Permethrin 1% lice killing creme rinse, over-the-counter drug label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=056fb377-34dd-4d33-83d7-c895b105f574" },
    { "num": 7, "text": "Sklice (ivermectin) lotion, drug label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7579bdfe-a538-4bff-b7c7-df2c4b6f13db" },
    { "num": 8, "text": "Ovide (malathion) lotion 0.5%, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=945f46fa-4b79-49fd-a890-477f251e2164" },
    { "num": 9, "text": "Brouqui P, Lascola B, Roux V, Raoult D. Chronic Bartonella quintana bacteremia in homeless patients. N Engl J Med. 1999;340(3):184-189. doi:10.1056/NEJM199901213400303" },
    { "num": 10, "text": "Foucault C, Ranque S, Badiaga S, et al. Oral ivermectin in the treatment of body lice. J Infect Dis. 2006;193(3):474-476. doi:10.1086/499279" },
    { "num": 11, "text": "Salavastru CM, Chosidow O, Boffa MJ, Janier M, Tiplica GS. European guideline for the management of scabies. J Eur Acad Dermatol Venereol. 2017;31(8):1248-1253. doi:10.1111/jdv.14351" },
];
const pick = (...nums) => SCABIES_LICE_CITATIONS.filter((c) => nums.includes(c.num));
export const SCABIES_LICE_INFO_PAGES = {
    'scabies-lice-steps': {
        id: 'scabies-lice-steps',
        title: 'Scabies and Lice: Steps Summary',
        subtitle: 'Protect staff, identify, treat, contacts',
        sections: [
            { heading: '1 · Protect staff', body: 'Gown and gloves; check for crusted scabies and skin infection. [1][2] Open [Start](#/node/scab-start).' },
            { heading: '2 · Identify', body: 'Scabies, head, pubic or body lice. [1] Open [What did you find](#/node/scab-type).' },
            { heading: '3 · Scabies', body: 'Crusts or immunosuppression: [crusted](#/node/scab-crusted). Otherwise permethrin 5% or ivermectin twice. [1] Open [Treatment](#/node/scab-treat).' },
            { heading: '4 · Lice', body: 'Open [Head](#/node/scab-head), [Pubic](#/node/scab-pubic) or [Body](#/node/scab-body). [1]' },
            { heading: '5 · Contacts and laundry', body: 'Past month contacts; hot wash or 72 hours away. [1] Open [Contacts](#/node/scab-contacts).' },
            { heading: '6 · Follow-up', body: 'Itch can outlast cure. [1][3] Open [Follow-up](#/node/scab-followup).' },
        ],
        citations: pick(1, 2, 3),
    },
    'scabies-lice-stop': {
        id: 'scabies-lice-stop',
        title: 'Scabies and Lice: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT miss crusted scabies', body: 'Crusts with little itch in a frail or immunosuppressed patient. One cream or one pill often fails. [Crusted?](#/node/scab-crusted)' },
            { heading: '🛑 Do NOT give a single ivermectin dose for scabies', body: 'Repeat on day 14. [Scabies](#/node/scab-adult)' },
            { heading: '🛑 Do NOT give oral ivermectin under 15 kg', body: 'Safety is not established; use permethrin. [Small children](#/node/scab-permethrin)' },
            { heading: '🛑 Do NOT use lindane', body: 'Neurotoxicity and aplastic anemia have been reported. [Treatment](#/node/scab-treat)' },
            { heading: '🛑 Do NOT retreat for itch alone in the first 2 weeks', body: 'Look for live mites first. [Follow-up](#/node/scab-followup)' },
            { heading: '🛑 Do NOT treat only the patient', body: 'Examine contacts and clean clothing and bedding. [Contacts](#/node/scab-contacts)' },
            { heading: '🛑 Do NOT let malathion near heat or flame', body: 'It is flammable and is not for infants. [Head lice](#/node/scab-head)' },
            { heading: '🛑 Do NOT stop at pubic lice', body: 'Test for other sexually transmitted infections and treat partners. [Pubic lice](#/node/scab-pubic)' },
        ],
        citations: pick(1, 3, 4, 8),
    },
};
