// myMedKitt: Elder Abuse and Neglect info pages: steps and stop.
// Citation numbers match ELDER_MISTREATMENT_CITATIONS.
// A copy of ELDER_MISTREATMENT_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const ELDER_MISTREATMENT_CITATIONS = [
    { "num": 1, "text": "Texas Human Resources Code, Chapter 48: sections 48.002, 48.051, 48.052, 48.054, 48.101, 48.151, 48.208. https://statutes.capitol.texas.gov/Docs/HR/htm/HR.48.htm" },
    { "num": 2, "text": "Texas Health and Safety Code, Chapter 260A, sections 260A.001 and 260A.002. https://statutes.capitol.texas.gov/Docs/HS/htm/HS.260A.htm" },
    { "num": 3, "text": "Texas Department of Family and Protective Services. Report Abuse. https://www.dfps.texas.gov/Contact_Us/report_abuse.asp" },
    { "num": 4, "text": "Texas Health and Human Services. Complaint and Incident Intake. https://www.hhs.texas.gov/contact/complaints-appeals/complaint-incident-intake" },
    { "num": 5, "text": "45 CFR 164.512(c). Disclosures about victims of abuse, neglect, or domestic violence. https://www.law.cornell.edu/cfr/text/45/164.512" },
    { "num": 6, "text": "Yaffe MJ, Wolfson C, Lithwick M, Weiss D. Development and validation of a tool to improve physician identification of elder abuse: the Elder Abuse Suspicion Index (EASI). J Elder Abuse Negl. 2008;20(3):276-300. https://pubmed.ncbi.nlm.nih.gov/18928055/" },
    { "num": 7, "text": "Alqadiri S, MacLeod H, Huang SCC, Molnar F, Frank C. Key signs and strategies for recognizing elder abuse (reproduces the EASI). Can Fam Physician. 2022;68(10):746-747. https://pmc.ncbi.nlm.nih.gov/articles/PMC9833147/" },
    { "num": 8, "text": "Platts-Mills TF, Dayaa JA, Reeve BB, et al. Development of the Emergency Department Senior Abuse Identification (ED Senior AID) tool. J Elder Abuse Negl. 2018;30(4):247-270. https://pmc.ncbi.nlm.nih.gov/articles/PMC6774613/" },
    { "num": 9, "text": "Platts-Mills TF, Hurka-Richardson K, Shams RB, et al. Multicenter validation of an emergency department-based screening tool to identify elder abuse. Ann Emerg Med. 2020;76(3):280-290. https://pubmed.ncbi.nlm.nih.gov/32828327/" },
    { "num": 10, "text": "Rosen T, Stern ME, Elman A, Mulcare MR. Identifying and initiating intervention for elder abuse and neglect in the emergency department. Clin Geriatr Med. 2018;34(3):435-451. https://pmc.ncbi.nlm.nih.gov/articles/PMC6057151/" },
    { "num": 11, "text": "Wiglesworth A, Austin R, Corona M, et al. Bruising as a marker of physical elder abuse. J Am Geriatr Soc. 2009;57(7):1191-1196. https://pubmed.ncbi.nlm.nih.gov/19558476/" },
    { "num": 12, "text": "Mosqueda L, Burnight K, Liao S. The life cycle of bruises in older adults. J Am Geriatr Soc. 2005;53(8):1339-1343. https://pubmed.ncbi.nlm.nih.gov/16078959/" },
    { "num": 13, "text": "Rosen T, LoFaso VM, Bloemen EM, et al. Identifying injury patterns associated with physical elder abuse: analysis of legally adjudicated cases. Ann Emerg Med. 2020;76(3):266-276. https://pubmed.ncbi.nlm.nih.gov/32534832/" },
];
const pick = (...nums) => ELDER_MISTREATMENT_CITATIONS.filter((c) => nums.includes(c.num));
export const ELDER_MISTREATMENT_INFO_PAGES = {
    'elder-mistreatment-steps': {
        id: 'elder-mistreatment-steps',
        title: 'Elder Abuse & Neglect: Steps Summary',
        subtitle: 'Interview, examine, record, report, make safe',
        sections: [
            { heading: '1 · Treat and separate', body: 'Treat injuries and illness. Get the patient alone; use a professional interpreter. [10] Open [Start](#/node/elm-start).' },
            { heading: '2 · Screen', body: 'Ask the Elder Abuse Suspicion Index or ED Senior AID questions. A negative screen does not clear the patient. [6][9] Open [Screen](#/node/elm-screen).' },
            { heading: '3 · Examine', body: 'Whole body. Compare each injury with the story. [11][13] Open [Exam](#/node/elm-exam).' },
            { heading: '4 · Record', body: 'Body diagram, photographs, exact quotes. [10] Open [Record](#/node/elm-record).' },
            { heading: '5 · Report', body: 'Texas: immediately, 1-800-252-5400; nursing home or assisted living, HHSC 800-458-9858. Other states differ. [1][3][4] Open [Report](#/node/elm-report).' },
            { heading: '6 · Safety and capacity', body: 'Decide where the patient sleeps tonight. Test capacity if they want to return despite risk. [1][10] Open [Safety](#/node/elm-safety) and [Capacity](#/node/elm-capacity).' },
            { heading: '7 · Disposition', body: '[Admit](#/node/elm-admit), [discharge with a safety plan](#/node/elm-home), or [no concern found](#/node/elm-noconcern).' },
        ],
        citations: pick(1, 3, 4, 6, 9, 10, 11, 13),
    },
    'elder-mistreatment-stop': {
        id: 'elder-mistreatment-stop',
        title: 'Elder Abuse & Neglect: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT take the history with the caregiver in the room', body: 'Family and caregivers do not interpret, even when not suspected. [Screen](#/node/elm-screen)' },
            { heading: '🛑 Do NOT clear the patient on a negative screen', body: 'The Elder Abuse Suspicion Index misses about half of cases. [Screen](#/node/elm-screen)' },
            { heading: '🛑 Do NOT date a bruise by its color', body: 'Color does not tell the age of a bruise. [Exam](#/node/elm-exam)' },
            { heading: '🛑 Do NOT wait for proof before reporting', body: 'In Texas, cause to believe is enough and the report is immediate. [Report](#/node/elm-report)' },
            { heading: '🛑 Do NOT leave the report to someone else', body: 'The duty is yours, even with confidential information. [Report](#/node/elm-report)' },
            { heading: '🛑 Do NOT confront the suspected person', body: 'It can make the return home more dangerous. [Record](#/node/elm-record)' },
            { heading: '🛑 Do NOT assume dementia means the story is wrong', body: 'Examine the whole body when the patient cannot report. [Exam](#/node/elm-exam)' },
            { heading: '🛑 Do NOT discharge to an unsafe home a patient who cannot decide', body: 'Admit and involve protective services. [Capacity](#/node/elm-capacity)' },
        ],
        citations: pick(1, 6, 7, 8, 10, 12),
    },
};
