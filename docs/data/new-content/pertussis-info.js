// myMedKitt: Pertussis info pages: steps and stop.
// Citation numbers match PERTUSSIS_CITATIONS.
// A copy of PERTUSSIS_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const PERTUSSIS_CITATIONS = [
    { "num": 1, "text": "Centers for Disease Control and Prevention. Clinical Care of Pertussis. https://www.cdc.gov/pertussis/hcp/clinical-care/index.html" },
    { "num": 2, "text": "Tiwari T, Murphy TV, Moran J. Recommended antimicrobial agents for the treatment and postexposure prophylaxis of pertussis: 2005 CDC guidelines. MMWR Recomm Rep. 2005;54(RR-14):1-16. https://www.cdc.gov/mmwr/preview/mmwrhtml/rr5414a1.htm" },
    { "num": 3, "text": "Centers for Disease Control and Prevention. Postexposure Antimicrobial Prophylaxis for Pertussis (2025). https://www.cdc.gov/pertussis/php/postexposure-prophylaxis/index.html" },
    { "num": 4, "text": "Centers for Disease Control and Prevention. Laboratory Testing for Pertussis. https://www.cdc.gov/pertussis/php/laboratories/index.html" },
    { "num": 5, "text": "Centers for Disease Control and Prevention. Best Practices for Use of Polymerase Chain Reaction for Diagnosing Pertussis. https://www.cdc.gov/pertussis/php/pcr-bestpractices/index.html" },
    { "num": 6, "text": "Centers for Disease Control and Prevention. Manual for the Surveillance of Vaccine-Preventable Diseases, Chapter 10: Pertussis. https://www.cdc.gov/surv-manual/php/table-of-contents/chapter-10-pertussis.html" },
    { "num": 7, "text": "Centers for Disease Control and Prevention. Isolation Precautions, Appendix A: Type and Duration of Precautions. https://www.cdc.gov/infection-control/hcp/isolation-precautions/appendix-a-type-duration.html" },
    { "num": 8, "text": "Centers for Disease Control and Prevention. Infection Control in Healthcare Personnel: Pertussis. https://www.cdc.gov/infection-control/hcp/healthcare-personnel-epidemiology-control/pertussis.html" },
    { "num": 9, "text": "Centers for Disease Control and Prevention. Clinical Overview of Pertussis. https://www.cdc.gov/pertussis/hcp/clinical-overview/index.html" },
    { "num": 10, "text": "Centers for Disease Control and Prevention. Pertussis Vaccine Recommendations (2025). https://www.cdc.gov/pertussis/hcp/vaccine-recommendations/index.html" },
    { "num": 11, "text": "Centers for Disease Control and Prevention. Symptoms of Whooping Cough. https://www.cdc.gov/pertussis/signs-symptoms/index.html" },
    { "num": 12, "text": "Berger JT, Carcillo JA, Shanley TP, et al. Critical pertussis illness in children: a multicenter prospective cohort study. Pediatr Crit Care Med. 2013;14(4):356-365. https://pmc.ncbi.nlm.nih.gov/articles/PMC3885763/" },
    { "num": 13, "text": "Rowlands HE, Goldman AP, Harrington K, et al. Impact of rapid leukodepletion on the outcome of severe clinical pertussis in young infants. Pediatrics. 2010;126(4):e816-e827. https://pubmed.ncbi.nlm.nih.gov/20819895/" },
    { "num": 14, "text": "Eberly MD, Eide MB, Thompson JL, Nylund CM. Azithromycin in early infancy and pyloric stenosis. Pediatrics. 2015;135(3):483-488. https://pubmed.ncbi.nlm.nih.gov/25687145/" },
    { "num": 15, "text": "Altunaiji S, Kukuruzovic R, Curtis N, Massie J. Antibiotics for whooping cough (pertussis). Cochrane Database Syst Rev. 2007;(3):CD004404. https://pubmed.ncbi.nlm.nih.gov/17636756/" },
    { "num": 16, "text": "Centers for Disease Control and Prevention. Epidemiology and Prevention of Vaccine-Preventable Diseases (Pink Book), Chapter 16: Pertussis. https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-16-pertussis.html" },
];
const pick = (...nums) => PERTUSSIS_CITATIONS.filter((c) => nums.includes(c.num));
export const PERTUSSIS_INFO_PAGES = {
    'pertussis-steps': {
        id: 'pertussis-steps',
        title: 'Pertussis: Steps Summary',
        subtitle: 'Protect, test, treat, contacts, disposition',
        sections: [
            { heading: '1 · Protect', body: 'Mask, droplet precautions, monitor any infant. [7] [Recognize](#/node/pert-start).' },
            { heading: '2 · Test', body: 'Nasopharyngeal culture and PCR early, serology later. [4][5] [Which test](#/node/pert-test).' },
            { heading: '3 · Treat', body: 'Azithromycin within 3 weeks of cough onset, 6 weeks for infants and pregnancy. [1][2] [Antibiotic](#/node/pert-treat).' },
            { heading: '4 · Infant and pregnancy', body: 'Apnea, white count, pulmonary hypertension. [11][12] [Dangerous infant](#/node/pert-infant) and [pregnancy and newborn](#/node/pert-preg).' },
            { heading: '5 · Contacts', body: 'Household and high-risk contacts. [3] [Prophylaxis](#/node/pert-contacts).' },
            { heading: '6 · Public health', body: 'Isolation, report, vaccine. [6][10] [Isolation and reporting](#/node/pert-control).' },
            { heading: '7 · Disposition', body: '[Choose level of care](#/node/pert-dispo): [intensive care](#/node/pert-icu), [admit](#/node/pert-admit), [discharge](#/node/pert-home).' },
        ],
        citations: pick(1, 2, 3, 4, 5, 6, 7, 10, 11, 12),
    },
    'pertussis-stop': {
        id: 'pertussis-stop',
        title: 'Pertussis: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT wait for the PCR to treat a high-risk patient', body: 'Treat now when the history is strong or the patient, or a contact, is high risk. [1] [Testing](#/node/pert-test)' },
            { heading: '🛑 Do NOT rule out pertussis in an infant because there is no whoop', body: 'Young infants may have only apnea. [6] [Recognize](#/node/pert-start)' },
            { heading: '🛑 Do NOT send a throat or front-of-nose swab', body: 'DNA recovery is unacceptably low. Use the nasopharynx. [5] [Testing](#/node/pert-test)' },
            { heading: '🛑 Do NOT test contacts who have no symptoms', body: 'It raises false positives and should not decide prophylaxis. [5] [Contacts](#/node/pert-contacts)' },
            { heading: '🛑 Do NOT skip prophylaxis because the household is vaccinated', body: 'Household spread is high even when vaccines are current. [3] [Contacts](#/node/pert-contacts)' },
            { heading: '🛑 Do NOT give TMP-SMX in pregnancy, breastfeeding or under 2 months', body: 'Use a macrolide. [2] [Antibiotic](#/node/pert-treat)' },
            { heading: '🛑 Do NOT ignore a high white count in a young infant', body: 'It goes with pulmonary hypertension and death. Call intensive care. [12] [Dangerous infant](#/node/pert-infant)' },
            { heading: '🛑 Do NOT end droplet precautions before 5 days of antibiotic', body: '[7] [Isolation](#/node/pert-control)' },
        ],
        citations: pick(1, 2, 3, 5, 6, 7, 12),
    },
};
