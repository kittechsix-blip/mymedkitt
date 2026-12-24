// myMedKitt: Acute Bronchitis info pages: steps and stop.
// Citation numbers match ACUTE_BRONCHITIS_CITATIONS.
// A copy of ACUTE_BRONCHITIS_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const ACUTE_BRONCHITIS_CITATIONS = [
    { "num": 1, "text": "Smith MP, Lown M, Singh S, et al. Acute cough due to acute bronchitis in immunocompetent adult outpatients: CHEST Expert Panel Report. Chest. 2020;157(5):1256-1265. https://pubmed.ncbi.nlm.nih.gov/32092323/" },
    { "num": 2, "text": "Harris AM, Hicks LA, Qaseem A. Appropriate antibiotic use for acute respiratory tract infection in adults: advice for high-value care from the ACP and CDC. Ann Intern Med. 2016;164(6):425-434. https://pubmed.ncbi.nlm.nih.gov/26785402/" },
    { "num": 3, "text": "Centers for Disease Control and Prevention. Adult Outpatient Treatment Recommendations: acute uncomplicated bronchitis. https://www.cdc.gov/antibiotic-use/hcp/clinical-care/adult-outpatient.html" },
    { "num": 4, "text": "Metlay JP, Kapoor WN, Fine MJ. Does this patient have community-acquired pneumonia? Diagnosing pneumonia by history and physical examination. JAMA. 1997;278(17):1440-1445. https://pubmed.ncbi.nlm.nih.gov/9356004/" },
    { "num": 5, "text": "Smith SM, Fahey T, Smucny J, Becker LA. Antibiotics for acute bronchitis. Cochrane Database Syst Rev. 2017;6:CD000245. https://pubmed.ncbi.nlm.nih.gov/28626858/" },
    { "num": 6, "text": "Little P, Stuart B, Moore M, et al. Amoxicillin for acute lower-respiratory-tract infection in primary care when pneumonia is not suspected: a 12-country, randomised, placebo-controlled trial. Lancet Infect Dis. 2013;13(2):123-129. https://pubmed.ncbi.nlm.nih.gov/23265995/" },
    { "num": 7, "text": "Hay AD, Little P, Harnden A, et al. Effect of oral prednisolone on symptom duration and severity in nonasthmatic adults with acute lower respiratory tract infection. JAMA. 2017;318(8):721-730. https://pubmed.ncbi.nlm.nih.gov/28829884/" },
    { "num": 8, "text": "Becker LA, Hom J, Villasis-Keever M, van der Wouden JC. Beta2-agonists for acute cough or a clinical diagnosis of acute bronchitis. Cochrane Database Syst Rev. 2015;(9):CD001726. https://pubmed.ncbi.nlm.nih.gov/26333656/" },
    { "num": 9, "text": "Smith SM, Schroeder K, Fahey T. Over-the-counter (OTC) medications for acute cough in children and adults in community settings. Cochrane Database Syst Rev. 2014;(11):CD001831. https://pubmed.ncbi.nlm.nih.gov/25420096/" },
    { "num": 10, "text": "Ebell MH, Lundgren J, Youngpairoj S. How long does a cough last? Comparing patients' expectations with data from a systematic review of the literature. Ann Fam Med. 2013;11(1):5-13. https://pubmed.ncbi.nlm.nih.gov/23319500/" },
    { "num": 11, "text": "Braman SS. Postinfectious cough: ACCP evidence-based clinical practice guidelines. Chest. 2006;129(1 Suppl):138S-146S. https://pubmed.ncbi.nlm.nih.gov/16428703/" },
    { "num": 12, "text": "Morice AH, Millqvist E, Bieksiene K, et al. ERS guidelines on the diagnosis and treatment of chronic cough in adults and children. Eur Respir J. 2020;55(1):1901136. https://pmc.ncbi.nlm.nih.gov/articles/PMC6942543/" },
    { "num": 13, "text": "Dicpinigaitis PV. Angiotensin-converting enzyme inhibitor-induced cough: ACCP evidence-based clinical practice guidelines. Chest. 2006;129(1 Suppl):169S-173S. https://pubmed.ncbi.nlm.nih.gov/16428706/" },
    { "num": 14, "text": "Pratter MR. Chronic upper airway cough syndrome secondary to rhinosinus diseases: ACCP evidence-based clinical practice guidelines. Chest. 2006;129(1 Suppl):63S-71S. https://pubmed.ncbi.nlm.nih.gov/16428694/" },
    { "num": 15, "text": "Kahrilas PJ, Altman KW, Chang AB, et al. Chronic cough due to gastroesophageal reflux in adults: CHEST Guideline and Expert Panel Report. Chest. 2016;150(6):1341-1360. https://pubmed.ncbi.nlm.nih.gov/27614002/" },
    { "num": 16, "text": "Irwin RS, French CL, Chang AB, Altman KW. Classification of cough as a symptom in adults and management algorithms: CHEST Guideline and Expert Panel Report. Chest. 2018;153(1):196-209. https://pubmed.ncbi.nlm.nih.gov/29080708/" },
];
const pick = (...nums) => ACUTE_BRONCHITIS_CITATIONS.filter((c) => nums.includes(c.num));
export const ACUTE_BRONCHITIS_INFO_PAGES = {
    'acute-bronchitis-steps': {
        id: 'acute-bronchitis-steps',
        title: 'Acute Bronchitis: Steps Summary',
        subtitle: 'Exclude pneumonia, no antibiotic, follow the cough',
        sections: [
            { heading: '1 · Look for another cause', body: 'Vital signs, oxygen, lung exam. [1][3] [Start](#/node/bron-start).' },
            { heading: '2 · Chest film or not', body: 'Film for abnormal vital signs or focal findings. [3][4] [Chest film](#/node/bron-xray) and [what the film changes](#/node/bron-film).' },
            { heading: '3 · No antibiotic', body: 'Explain the course and relieve symptoms. [1][5][10] [Treatment](#/node/bron-treat).' },
            { heading: '4 · Red flags', body: 'Cancer, tuberculosis, blood. [12] [Red flags](#/node/bron-danger).' },
            { heading: '5 · Over 3 weeks', body: 'Film, then pertussis, ACE inhibitor, nose, asthma, reflux. [11] [3 to 8 weeks](#/node/bron-persistent), [over 8 weeks](#/node/bron-chronic), [ACE inhibitor](#/node/bron-ace).' },
            { heading: '6 · Disposition', body: '[Choose](#/node/bron-dispo): [admit](#/node/bron-admit), [home with follow-up](#/node/bron-clinic), [discharge](#/node/bron-home).' },
        ],
        citations: pick(1, 3, 4, 5, 10, 11, 12),
    },
    'acute-bronchitis-stop': {
        id: 'acute-bronchitis-stop',
        title: 'Acute Bronchitis: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT prescribe an antibiotic for uncomplicated bronchitis', body: 'Benefit is about half a day of cough, with more side effects. [5] [Treatment](#/node/bron-treat)' },
            { heading: '🛑 Do NOT treat green or yellow sputum as bacterial', body: 'Sputum color does not indicate bacterial infection. [3] [Chest film](#/node/bron-xray)' },
            { heading: '🛑 Do NOT send home abnormal vital signs without looking for pneumonia', body: '[3][4] [Chest film](#/node/bron-xray)' },
            { heading: '🛑 Do NOT give an oral steroid to an adult without asthma', body: 'It did not shorten or ease the illness. [7] [Treatment](#/node/bron-treat)' },
            { heading: '🛑 Do NOT give a beta-agonist by routine', body: 'Little benefit in adults without airflow limitation, and tremor. [8] [Treatment](#/node/bron-treat)' },
            { heading: '🛑 Do NOT miss the ACE inhibitor on the drug list', body: 'Cough can start months after the first dose. [13] [ACE inhibitor](#/node/bron-ace)' },
            { heading: '🛑 Do NOT call a lingering cough bronchitis without a film', body: 'Post-infectious cough assumes a normal film. [11] [3 to 8 weeks](#/node/bron-persistent)' },
            { heading: '🛑 Do NOT miss pertussis', body: 'Coughing fits, vomiting after cough or whoop mean test and treat. [11] [3 to 8 weeks](#/node/bron-persistent)' },
        ],
        citations: pick(3, 4, 5, 7, 8, 11, 13),
    },
};
