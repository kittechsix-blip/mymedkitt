// myMedKitt: Gastroenteritis in children: steps and stop pages.
// Citation numbers match PEDS_GASTROENTERITIS_CITATIONS.
// A copy of PEDS_GASTROENTERITIS_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const PEDS_GASTROENTERITIS_CITATIONS = [
    { "num": 1, "text": "National Institute for Health and Care Excellence. Diarrhoea and vomiting caused by gastroenteritis in under 5s: diagnosis and management. Clinical guideline CG84, 2009. https://www.nice.org.uk/guidance/cg84/chapter/Recommendations" },
    { "num": 2, "text": "Guarino A, Ashkenazi S, Gendrel D, Lo Vecchio A, Shamir R, Szajewska H. ESPGHAN/ESPID evidence-based guidelines for the management of acute gastroenteritis in children in Europe: update 2014. J Pediatr Gastroenterol Nutr. 2014;59(1):132-152. https://pubmed.ncbi.nlm.nih.gov/24739189/" },
    { "num": 3, "text": "Canadian Paediatric Society, Acute Care Committee. Oral ondansetron for acute gastroenteritis in infants and children (practice point). https://cps.ca/en/documents/position/oral-ondansetron" },
    { "num": 4, "text": "Freedman SB, Adler M, Seshadri R, Powell EC. Oral ondansetron for gastroenteritis in a pediatric emergency department. N Engl J Med. 2006;354(16):1698-1705. https://pubmed.ncbi.nlm.nih.gov/16625009/" },
    { "num": 5, "text": "Goldman RD, Friedman JN, Parkin PC. Validation of the clinical dehydration scale for children with acute gastroenteritis. Pediatrics. 2008;122(3):545-549. https://pubmed.ncbi.nlm.nih.gov/18762524/" },
    { "num": 6, "text": "Pringle K, Shah SP, Umulisa I, et al. Comparing the accuracy of the three popular clinical dehydration scales in children with diarrhea (table of Clinical Dehydration Scale signs). Int J Emerg Med. 2011;4:58. https://pmc.ncbi.nlm.nih.gov/articles/PMC3182880/" },
    { "num": 7, "text": "Falszewska A, Szajewska H, Dziechciarz P. Diagnostic accuracy of three clinical dehydration scales: a systematic review. Arch Dis Child. 2018;103(4):383-388. https://pubmed.ncbi.nlm.nih.gov/29089317/" },
    { "num": 8, "text": "Freedman SB, Willan AR, Boutis K, Schuh S. Effect of dilute apple juice and preferred fluids vs electrolyte maintenance solution on treatment failure among children with mild gastroenteritis: a randomized clinical trial. JAMA. 2016;315(18):1966-1974. https://pubmed.ncbi.nlm.nih.gov/27131100/" },
    { "num": 9, "text": "Freedman SB, Parkin PC, Willan AR, Schuh S. Rapid versus standard intravenous rehydration in paediatric gastroenteritis: pragmatic blinded randomised clinical trial. BMJ. 2011;343:d6976. https://pubmed.ncbi.nlm.nih.gov/22094316/" },
    { "num": 10, "text": "Schnadower D, Tarr PI, Casper TC, et al. Lactobacillus rhamnosus GG versus placebo for acute gastroenteritis in children. N Engl J Med. 2018;379(21):2002-2014. https://pubmed.ncbi.nlm.nih.gov/30462938/" },
    { "num": 11, "text": "National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital. NICE guideline NG29. https://www.nice.org.uk/guidance/ng29/chapter/Recommendations" },
    { "num": 12, "text": "American Heart Association. 2020 PALS Science Summary Table (initial bolus 20 mL/kg for shock; 10 or 20 mL/kg aliquots with frequent reassessment in septic shock). https://cpr.heartandstroke.ca/resource/PALS2020ScienceSummaryTableEN Guideline: Topjian AA, et al. Circulation. 2020;142(16 suppl 2):S469-S523. doi:10.1161/CIR.0000000000000901" },
    { "num": 13, "text": "Shane AL, Mody RK, Crump JA, et al. 2017 Infectious Diseases Society of America Clinical Practice Guidelines for the Diagnosis and Management of Infectious Diarrhea. Clin Infect Dis. 2017;65(12):e45-e80. https://pmc.ncbi.nlm.nih.gov/articles/PMC5850553/" },
];
const pick = (...nums) => PEDS_GASTROENTERITIS_CITATIONS.filter((c) => nums.includes(c.num));
export const PEDS_GASTROENTERITIS_INFO_PAGES = {
    'peds-gastroenteritis-steps': {
        id: 'peds-gastroenteritis-steps',
        title: 'Gastroenteritis in Children: Steps Summary',
        subtitle: 'Shock, mimics, dehydration, fluids, disposition',
        sections: [
            { heading: '1 · Shock first', body: 'Mottled skin, cold extremities, weak pulses, slow refill or decreased consciousness. [1] Bolus 10 mL/kg rapidly (NICE) or 20 mL/kg (PALS); reassess and repeat. [1][12] Open [Start](#/node/pge-start) and [IV fluids](#/node/pge-iv).' },
            { heading: '2 · Be sure of the diagnosis', body: 'Green vomit, severe pain, high fever, fast breathing or altered mental status point elsewhere. [1] Open [Is it really gastroenteritis](#/node/pge-mimics).' },
            { heading: '3 · Grade dehydration', body: 'Four signs, score 0 to 8. [5] Tool: [Dehydration Scale](#/calculator/peds-dehydration-scale). Open [How dry](#/node/pge-grade).' },
            { heading: '4 · Ondansetron, then drink', body: 'One oral dose from 6 months, fluids 15 to 30 minutes later. [3] 50 mL/kg over 4 hours plus maintenance, by tube if needed. [1] Open [Ondansetron](#/node/pge-ondansetron) and [Oral rehydration](#/node/pge-ors).' },
            { heading: '5 · Special cases', body: '[High or low sodium](#/node/pge-sodium), [blood in the stool](#/node/pge-blood), [young infant](#/node/pge-infant).' },
            { heading: '6 · Disposition', body: '[Home or stay](#/node/pge-dispo): [admit](#/node/pge-admit) or [discharge](#/node/pge-home).' },
        ],
        citations: pick(1, 3, 5, 12),
    },
    'peds-gastroenteritis-stop': {
        id: 'peds-gastroenteritis-stop',
        title: 'Gastroenteritis in Children: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT call green vomit gastroenteritis', body: 'Bile-stained vomit needs urgent surgical review. [1] [Mimics](#/node/pge-mimics)' },
            { heading: '🛑 Do NOT skip the glucose in a vomiting, breathing-fast or sleepy child', body: 'Think diabetic ketoacidosis, sepsis, poisoning. [1] [Mimics](#/node/pge-mimics)' },
            { heading: '🛑 Do NOT start with an IV when the child is not in shock', body: 'Oral or tube rehydration comes first. [1][2] [Oral rehydration](#/node/pge-ors)' },
            { heading: '🛑 Do NOT rehydrate with juice or soft drinks', body: 'Use low-osmolarity rehydration solution in a dehydrated child. [1] [Oral rehydration](#/node/pge-ors)' },
            { heading: '🛑 Do NOT give antidiarrheal drugs', body: 'NICE advises against them in children. [1] [Blood in the stool](#/node/pge-blood)' },
            { heading: '🛑 Do NOT give routine antibiotics', body: 'Bloody stool needs testing and an eye on HUS. [1] [Blood in the stool](#/node/pge-blood)' },
            { heading: '🛑 Do NOT correct a high sodium quickly', body: 'Get expert advice and replace the deficit slowly. [1] [Sodium](#/node/pge-sodium)' },
            { heading: '🛑 Do NOT clear dehydration on a low score alone', body: 'A low Dehydration Scale score does not rule out 6% or more fluid loss. [7] [How dry](#/node/pge-grade)' },
            { heading: '🛑 Do NOT label an infant under 3 months without looking further', body: 'Fever or green vomit changes everything. [1] [Young infant](#/node/pge-infant)' },
        ],
        citations: pick(1, 2, 7),
    },
};
