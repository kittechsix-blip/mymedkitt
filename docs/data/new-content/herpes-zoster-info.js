// myMedKitt: Herpes Zoster info pages: steps and stop. Citation numbers match HERPES_ZOSTER_CITATIONS.
// A copy of HERPES_ZOSTER_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const HERPES_ZOSTER_CITATIONS = [
    { "num": 1, "text": "Centers for Disease Control and Prevention. Clinical overview of shingles (herpes zoster). Updated June 27, 2024. https://www.cdc.gov/shingles/hcp/clinical-overview/index.html" },
    { "num": 2, "text": "Werner RN, Nikkels AF, Marinovic B, et al. European consensus-based (S2k) guideline on the management of herpes zoster, part 2: treatment. J Eur Acad Dermatol Venereol. 2017;31(1):20-29. doi:10.1111/jdv.13957" },
    { "num": 3, "text": "VALTREX (valacyclovir) prescribing information. FDA label 020487s022, 2021." },
    { "num": 4, "text": "FAMVIR (famciclovir) prescribing information. FDA label 020363s047, 2016." },
    { "num": 5, "text": "Acyclovir tablets prescribing information (Camber). DailyMed set id 0910335b-6796-459f-b97e-d7ef5439a060." },
    { "num": 6, "text": "Acyclovir injection prescribing information. DailyMed set id badf347b-eeee-4239-9c74-966f262925aa." },
    { "num": 7, "text": "Centers for Disease Control and Prevention. Infection control in healthcare personnel: varicella-zoster virus. Updated March 23, 2026. https://www.cdc.gov/infection-control/hcp/healthcare-personnel-epidemiology-control/varicella.html" },
    { "num": 8, "text": "Centers for Disease Control and Prevention. Isolation precautions, appendix A: type and duration of precautions. https://www.cdc.gov/infection-control/hcp/isolation-precautions/appendix-a-type-duration.html" },
    { "num": 9, "text": "Centers for Disease Control and Prevention. Manual for the surveillance of vaccine-preventable diseases, chapter 17: varicella. https://www.cdc.gov/surv-manual/php/table-of-contents/chapter-17-varicella.html" },
    { "num": 10, "text": "Zaal MJ, Volker-Dieben HJ, D'Amaro J. Prognostic value of Hutchinson's sign in acute herpes zoster ophthalmicus. Graefes Arch Clin Exp Ophthalmol. 2003;241(3):187-191. doi:10.1007/s00417-002-0609-1" },
    { "num": 11, "text": "Jiang X, Li Y, Chen N, Zhou M, He L. Corticosteroids for preventing postherpetic neuralgia. Cochrane Database Syst Rev. 2023;12:CD005582. doi:10.1002/14651858.CD005582.pub5" },
    { "num": 12, "text": "Dworkin RH, Barbano RL, Tyring SK, et al. A randomized, placebo-controlled trial of oxycodone and of gabapentin for acute pain in herpes zoster. Pain. 2009;142(3):209-217. doi:10.1016/j.pain.2008.12.022" },
];
const pick = (...nums) => HERPES_ZOSTER_CITATIONS.filter((c) => nums.includes(c.num));
export const HERPES_ZOSTER_INFO_PAGES = {
    'herpes-zoster-steps': {
        id: 'herpes-zoster-steps',
        title: 'Herpes Zoster: Steps Summary',
        subtitle: 'Danger signs, diagnosis, antiviral, pain, isolation',
        sections: [
            { heading: '1 · Danger signs', body: 'Eye, ear and face, spread, immune status, brain and lungs. [1][7][10] Open [Which danger sign](#/node/zos-danger), [eye](#/node/zos-eye), [ear](#/node/zos-ear) and [severe disease](#/node/zos-severe).' },
            { heading: '2 · Confirm', body: 'Clinical diagnosis; PCR if atypical. [1][7] Open [Confirm](#/node/zos-confirm).' },
            { heading: '3 · Antiviral', body: 'Within 72 hours, later if complicated or immunocompromised. [2] Valacyclovir 1 g three times daily for 7 days. [3] Open [Who to treat](#/node/zos-antiviral), [kidney dosing](#/node/zos-renal) and [oral antiviral](#/node/zos-oral).' },
            { heading: '4 · Pain', body: 'Early systemic analgesia, stepped up. [2] Open [Pain plan](#/node/zos-pain).' },
            { heading: '5 · Special groups and isolation', body: 'Open [Pregnancy](#/node/zos-pregnancy) and [Isolation and exposure](#/node/zos-exposure).' },
            { heading: '6 · Disposition', body: 'Admit disseminated, immunocompromised with spread risk, or neurologic disease. Others go home with return precautions. Open [Discharge](#/node/zos-dispo).' },
        ],
        citations: pick(1, 2, 3, 7, 10),
    },
    'herpes-zoster-stop': {
        id: 'herpes-zoster-stop',
        title: 'Herpes Zoster: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT send home forehead or nose zoster without an eye exam', body: 'Rash on the nose predicted eye inflammation. [10] [Eye](#/node/zos-eye)' },
            { heading: '🛑 Do NOT stop at the rash in a patient with facial weakness or ear pain', body: 'Look in the ear and mouth for vesicles. [Ear and face](#/node/zos-ear)' },
            { heading: '🛑 Do NOT withhold an antiviral just because 72 hours have passed', body: 'Eye or ear disease, dissemination, complications and immunocompromise are still treated. [2] [Who to treat](#/node/zos-antiviral)' },
            { heading: '🛑 Do NOT give a full dose without checking kidney function when impairment is possible', body: 'Excess drug causes confusion and kidney injury. [3] [Kidney dosing](#/node/zos-renal)' },
            { heading: '🛑 Do NOT treat disseminated or immunocompromised zoster like routine zoster', body: 'IV acyclovir with airborne and contact precautions. [6][8] [Severe disease](#/node/zos-severe)' },
            { heading: '🛑 Do NOT push IV acyclovir quickly or into a dry patient', body: 'Infuse over at least 1 hour with hydration to protect the renal tubules. [6] [Severe disease](#/node/zos-severe)' },
            { heading: '🛑 Do NOT put anesthetic patches or capsaicin on acute zoster', body: 'The European guideline advises against them. [2] [Pain plan](#/node/zos-pain)' },
            { heading: '🛑 Do NOT skip exposure advice', body: 'Uncrusted lesions can give chickenpox to non-immune contacts, including pregnant women and newborns. [7] [Isolation](#/node/zos-exposure)' },
        ],
        citations: pick(2, 3, 6, 7, 8, 10),
    },
};
