// myMedKitt: Eczema and Contact Dermatitis info pages: steps and stop.
// Citation numbers match ECZEMA_CONTACT_DERMATITIS_CITATIONS.
// A copy of ECZEMA_CONTACT_DERMATITIS_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const ECZEMA_CONTACT_DERMATITIS_CITATIONS = [
    { "num": 1, "text": "National Institute for Health and Care Excellence. Atopic eczema in under 12s: diagnosis and management. NICE guideline CG57. https://www.nice.org.uk/guidance/cg57/chapter/Recommendations" },
    { "num": 2, "text": "National Institute for Health and Care Excellence. Secondary bacterial infection of eczema and other common skin conditions: antimicrobial prescribing. NICE guideline NG190. 2021. https://www.nice.org.uk/guidance/ng190/chapter/Recommendations" },
    { "num": 3, "text": "Aronson PL, Yan AC, Mittal MK, Mohamad Z, Shah SS. Delayed acyclovir and outcomes of children hospitalized with eczema herpeticum. Pediatrics. 2011;128(6):1161-1167. https://pubmed.ncbi.nlm.nih.gov/22084327/" },
    { "num": 4, "text": "NHS Greater Glasgow and Clyde. Management of eczema / dermatitis. Adult therapeutics handbook (accessed December 2026). https://handbook.ggcmedicines.org.uk/guidelines/dermatology/management-of-eczema-dermatitis/" },
    { "num": 5, "text": "Perth Children's Hospital, Children's Antimicrobial Management Program. Aciclovir monograph (reviewed March 2026). https://pch.health.wa.gov.au/~/media/Files/Hospitals/PCH/General%20documents/Health%20professionals/ChAMP%20Monographs/Aciclovir.pdf" },
    { "num": 6, "text": "Fonacier L, Bernstein DI, Pacheco K, et al. Contact dermatitis: a practice parameter, update 2015. J Allergy Clin Immunol Pract. 2015;3(3 Suppl):S1-S39. https://www.aaaai.org/Aaaai/media/MediaLibrary/PDF%20Documents/Practice%20and%20Parameters/Contact-dermatitis-2015.pdf" },
    { "num": 7, "text": "Curtis G, Lewis AC. Treatment of severe poison ivy: a randomized, controlled trial of long versus short course oral prednisone. J Clin Med Res. 2014;6(6):429-434. https://pmc.ncbi.nlm.nih.gov/articles/PMC4169084/" },
    { "num": 8, "text": "CDC, National Institute for Occupational Safety and Health. Poisonous plants and outdoor workers. https://www.cdc.gov/niosh/outdoor-workers/about/poisonous-plants.html" },
    { "num": 9, "text": "Long CC, Finlay AY. The finger-tip unit: a new practical measure. Clin Exp Dermatol. 1991;16(6):444-447. https://pubmed.ncbi.nlm.nih.gov/1806320/" },
    { "num": 10, "text": "Mastorino L, Leo F, Frigatti G, et al. Management of erythrodermic psoriasis with systemic therapies: a systematic review. Am J Clin Dermatol. 2025;26(6):877-893. https://pubmed.ncbi.nlm.nih.gov/40856907/" },
    { "num": 11, "text": "Choubey S, Mruthyunjaya P, Raj C, Behera D, Ahmed S. Erythroderma as a presenting feature of dermatomyositis: case-based review. Rheumatol Int. 2025;45(7):164. https://pubmed.ncbi.nlm.nih.gov/40613922/" },
    { "num": 12, "text": "Butt M, Flamm A, Marks JG, Flamm A. Poison ivy dermatitis treatment patterns and utilization: a retrospective claims-based analysis. West J Emerg Med. 2022;23(4):481-488. https://pmc.ncbi.nlm.nih.gov/articles/PMC9391006/" },
];
const pick = (...nums) => ECZEMA_CONTACT_DERMATITIS_CITATIONS.filter((c) => nums.includes(c.num));
export const ECZEMA_CONTACT_DERMATITIS_INFO_PAGES = {
    'eczema-contact-dermatitis-steps': {
        id: 'eczema-contact-dermatitis-steps',
        title: 'Eczema & Contact Dermatitis: Steps Summary',
        subtitle: 'Danger rash, cause, steroid, discharge',
        sections: [
            { heading: '1 · Danger rash', body: 'Look for herpes, bacterial infection and erythroderma. [1][10] Open [Danger rash](#/node/ecz-danger).' },
            { heading: '2 · Treat the dangerous one', body: '[Eczema herpeticum](#/node/ecz-herpeticum): acyclovir now. [Infected eczema](#/node/ecz-infected): antibiotic only if unwell. [Erythroderma](#/node/ecz-erythroderma): admit. [1][2]' },
            { heading: '3 · Name the cause', body: 'Atopic, contact or plant. [6] Open [Type](#/node/ecz-type) and [Contact](#/node/ecz-contact).' },
            { heading: '4 · Plant dermatitis', body: 'Severe disease needs a tapered oral steroid. [7] Open [Plant rash](#/node/ecz-plant) and [Severe course](#/node/ecz-plant-severe).' },
            { heading: '5 · Topical steroid', body: 'Match potency to site and age. [1][6] Open [Steroid by site](#/node/ecz-topical).' },
            { heading: '6 · Discharge', body: 'Emollient, return precautions, follow-up. [1] Open [Discharge](#/node/ecz-discharge).' },
            { heading: 'Image Credits', body: '• **Eczema herpeticum, trunk and arms:** Lomelí-Valdez R, Orozco-Covarrubias L, Sáez-de-Ocariz M, "Skin and systemic infections in children with atopic dermatitis: review of the current evidence", Front Pediatr 2025, Figure 3. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC12116442/) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: unchanged.' },
        ],
        citations: pick(1, 2, 6, 7, 10),
    },
    'eczema-contact-dermatitis-stop': {
        id: 'eczema-contact-dermatitis-stop',
        title: 'Eczema & Contact Dermatitis: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT call painful punched-out eczema a flare', body: 'Start systemic acyclovir immediately. [Eczema herpeticum](#/node/ecz-herpeticum)' },
            { heading: '🛑 Do NOT miss the eye', body: 'Herpes around the eyes needs same-day ophthalmology. [Eczema herpeticum](#/node/ecz-herpeticum)' },
            { heading: '🛑 Do NOT give an antibiotic for crusts alone in a well patient', body: 'Routine antibiotics are not advised. [Infected eczema](#/node/ecz-infected)' },
            { heading: '🛑 Do NOT discharge widespread red skin', body: 'Erythroderma is admitted. [Erythroderma](#/node/ecz-erythroderma)' },
            { heading: '🛑 Do NOT treat severe poison ivy with a short steroid burst', body: 'More patients needed extra medicine after 5 days than after 15. [Severe plant dermatitis](#/node/ecz-plant-severe)' },
            { heading: '🛑 Do NOT put a potent steroid on the face, folds or an infant', body: 'Thin skin and babies need mild steroids. [Steroid by site](#/node/ecz-topical)' },
            { heading: '🛑 Do NOT use oral steroids for long-term dermatitis', body: 'Find the cause and refer. [Contact dermatitis](#/node/ecz-contact)' },
        ],
        citations: pick(1, 2, 4, 6, 7),
    },
};
