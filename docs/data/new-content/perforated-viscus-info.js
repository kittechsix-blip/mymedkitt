// myMedKitt: Perforated Viscus info pages (steps, stop). Citation numbers match PERFORATED_VISCUS_CITATIONS.
// A copy of PERFORATED_VISCUS_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const PERFORATED_VISCUS_CITATIONS = [
    { "num": 1, "text": "Tarasconi A, Coccolini F, Biffl WL, et al. Perforated and bleeding peptic ulcer: WSES guidelines. World J Emerg Surg. 2020;15:3. https://pmc.ncbi.nlm.nih.gov/articles/PMC6947898/" },
    { "num": 2, "text": "Sartelli M, Chichom-Mefire A, Labricciosa FM, et al. The management of intra-abdominal infections from a global perspective: 2017 WSES guidelines. World J Emerg Surg. 2017;12:29. https://pmc.ncbi.nlm.nih.gov/articles/PMC5504840/" },
    { "num": 3, "text": "Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47:1181-1247. https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/" },
    { "num": 4, "text": "Solomkin JS, Mazuski JE, Bradley JS, et al. Diagnosis and management of complicated intra-abdominal infection in adults and children: guidelines by the Surgical Infection Society and IDSA. Clin Infect Dis. 2010;50:133-164. https://academic.oup.com/cid/article/50/2/133/327316" },
    { "num": 5, "text": "de'Angelis N, Di Saverio S, Chiara O, et al. 2017 WSES guidelines for the management of iatrogenic colonoscopy perforation. World J Emerg Surg. 2018;13:5. https://pmc.ncbi.nlm.nih.gov/articles/PMC5784542/" },
    { "num": 6, "text": "Piperacillin and tazobactam for injection, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2c8f06a2-49b2-4169-94ef-182d13d248bf" },
    { "num": 7, "text": "Pantoprazole sodium for injection, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=014f9762-6948-46b7-8659-5c89f35ad8bf" },
    { "num": 8, "text": "Pappas PG, Kauffman CA, Andes DR, et al. Clinical practice guideline for the management of candidiasis: 2016 update by IDSA. Clin Infect Dis. 2016;62:e1-e50. https://www.idsociety.org/practice-guideline/candidiasis/" },
];
const pick = (...nums) => PERFORATED_VISCUS_CITATIONS.filter((c) => nums.includes(c.num));
export const PERFORATED_VISCUS_INFO_PAGES = {
    'perforated-viscus-steps': {
        id: 'perforated-viscus-steps',
        title: 'Perforated Viscus: Steps Summary',
        subtitle: 'Resuscitate, image, antibiotics, surgeon',
        sections: [
            { heading: '1 · Resuscitate', body: 'Monitor, two IVs, lactate, cultures, nothing by mouth, fluids, stomach tube. [1][3] Open [Start](#/node/perf-start) and [Resuscitate](#/node/perf-resus).' },
            { heading: '2 · Confirm', body: 'CT. A normal upright film does not exclude it. [1] Open [Imaging](#/node/perf-imaging) and [soft belly or negative CT](#/node/perf-occult).' },
            { heading: '3 · Antibiotics', body: 'Within 1 hour in septic shock. [3] Open [Antibiotics](#/node/perf-antibiotics).' },
            { heading: '4 · Source', body: 'Open [Where is the hole](#/node/perf-source), [colon](#/node/perf-colon), [small bowel](#/node/perf-smallbowel), [after colonoscopy](#/node/perf-endoscopy).' },
            { heading: '5 · Surgeon', body: 'Peritonitis, significant free air or contrast leak: operate. [1] Open [Surgery](#/node/perf-surgery). A proven sealed leak: [contained](#/node/perf-contained).' },
        ],
        citations: pick(1, 3),
    },
    'perforated-viscus-stop': {
        id: 'perforated-viscus-stop',
        title: 'Perforated Viscus: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT exclude perforation with a normal upright film', body: 'Free air shows in only 30-85%. [1] [Imaging](#/node/perf-imaging)' },
            { heading: '🛑 Do NOT exclude it because the belly is soft', body: 'Peritonitis is present in only about two thirds. [1] [Soft belly](#/node/perf-occult)' },
            { heading: '🛑 Do NOT hold the surgeon for a CT in a patient with peritonitis and free air on film', body: 'That is enough to explore. [1] [Imaging](#/node/perf-imaging)' },
            { heading: '🛑 Do NOT delay antibiotics for imaging or cultures in septic shock', body: 'Give within 1 hour. [3] [Antibiotics](#/node/perf-antibiotics)' },
            { heading: '🛑 Do NOT add an antifungal to every perforation', body: 'Keep it for high-risk patients. [1] [Antibiotics](#/node/perf-antibiotics)' },
            { heading: '🛑 Do NOT watch an ulcer perforation without proof it has sealed', body: 'Surgery is the standard; a water-soluble contrast study must show the seal. [1] [Contained leak](#/node/perf-contained)' },
            { heading: '🛑 Do NOT send pain after colonoscopy home on a normal film', body: 'Get CT and a surgeon. [5] [After colonoscopy](#/node/perf-endoscopy)' },
        ],
        citations: pick(1, 3, 5),
    },
};
