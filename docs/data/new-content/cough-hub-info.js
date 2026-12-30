// myMedKitt: Cough Hub info pages.
// A copy of COUGH_HUB_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const COUGH_HUB_CITATIONS = [
    { "num": 1, "text": "Marchello CS, Ebell MH, Dale AP, et al. Signs and Symptoms That Rule out Community-Acquired Pneumonia in Outpatient Adults: A Systematic Review and Meta-Analysis. J Am Board Fam Med. 2019;32(2):234-247. doi:10.3122/jabfm.2019.02.180219. PMID: 30850460." },
    { "num": 2, "text": "Irwin RS, French CL, Chang AB, et al. Classification of Cough as a Symptom in Adults and Management Algorithms: CHEST Guideline and Expert Panel Report. Chest. 2018;153(1):196-209. doi:10.1016/j.chest.2017.10.016. PMID: 29080708." },
    { "num": 3, "text": "Altiner A, Wilm S, Daubener W, et al. Sputum colour for diagnosis of a bacterial infection in patients with acute cough. Scand J Prim Health Care. 2009;27(2):70-73. doi:10.1080/02813430902759663. PMID: 19242860." },
    { "num": 4, "text": "U.S. Food and Drug Administration. Drug Safety Communication: labeling changes for prescription opioid cough and cold medicines to limit their use to adults 18 years and older. January 11, 2018. https://www.fda.gov/media/110565/download" },
    { "num": 5, "text": "U.S. Food and Drug Administration. Use Caution When Giving Cough and Cold Products to Kids. https://www.fda.gov/drugs/special-features/use-caution-when-giving-cough-and-cold-products-kids" },
    { "num": 6, "text": "Centers for Disease Control and Prevention. Clinical Features of Pertussis. https://www.cdc.gov/pertussis/hcp/clinical-signs/index.html" },
    { "num": 7, "text": "Willwerth BM, Harper MB, Greenes DS. Identifying hospitalized infants who have bronchiolitis and are at high risk for apnea. Ann Emerg Med. 2006;48(4):441-447. doi:10.1016/j.annemergmed.2006.03.021. PMID: 16997681." },
    { "num": 8, "text": "Lim WS, van der Eerden MM, Laing R, et al. Defining community acquired pneumonia severity on presentation to hospital: an international derivation and validation study. Thorax. 2003;58(5):377-382. doi:10.1136/thorax.58.5.377. PMID: 12728155." },
    { "num": 9, "text": "Metlay JP, Waterer GW, Long AC, et al. Diagnosis and Treatment of Adults with Community-acquired Pneumonia. An Official Clinical Practice Guideline of the ATS and IDSA. Am J Respir Crit Care Med. 2019;200(7):e45-e67. doi:10.1164/rccm.201908-1581ST. PMID: 31573350." },
    { "num": 10, "text": "Dicpinigaitis PV. Angiotensin-converting enzyme inhibitor-induced cough: ACCP evidence-based clinical practice guidelines. Chest. 2006;129(1 Suppl):169S-173S. doi:10.1378/chest.129.1_suppl.169S. PMID: 16428706." },
    { "num": 11, "text": "Stein PD, Alavi A, Gottschalk A, et al. Usefulness of noninvasive diagnostic tools for diagnosis of acute pulmonary embolism in patients with a normal chest radiograph. Am J Cardiol. 1991;67(13):1117-1120. doi:10.1016/0002-9149(91)90875-l. PMID: 2024602." },
    { "num": 12, "text": "Palmieri F, Girardi E, Pellicelli AM, et al. Pulmonary tuberculosis in HIV-infected patients presenting with normal chest radiograph and negative sputum smear. Infection. 2002;30(2):68-74. doi:10.1007/s15010-002-2062-9. PMID: 12018472." },
    { "num": 13, "text": "Chen CH, Lai CL, Tsai TT, et al. Foreign body aspiration into the lower airway in Chinese adults. Chest. 1997;112(1):129-133. doi:10.1378/chest.112.1.129. PMID: 9228368." },
    { "num": 14, "text": "Colice GL. Detecting lung cancer as a cause of hemoptysis in patients with a normal chest radiograph: bronchoscopy vs CT. Chest. 1997;111(4):877-884. doi:10.1378/chest.111.4.877. PMID: 9106564." },
    { "num": 15, "text": "Siegel JD, Rhinehart E, Jackson M, et al. 2007 Guideline for Isolation Precautions, Appendix A: Type and Duration of Precautions. Centers for Disease Control and Prevention. https://www.cdc.gov/infection-control/hcp/isolation-precautions/appendix-a-type-duration.html" },
    { "num": 16, "text": "Evans ME, Twentyman E, Click ES, et al. Update: Interim Guidance for Health Care Professionals Evaluating and Caring for Patients with Suspected E-cigarette, or Vaping, Product Use-Associated Lung Injury. MMWR Morb Mortal Wkly Rep. 2020;68(5152):1189-1194. doi:10.15585/mmwr.mm685152e2. PMID: 31895915." },
    { "num": 17, "text": "Morice AH, Millqvist E, Bieksiene K, et al. ERS guidelines on the diagnosis and treatment of chronic cough in adults and children. Eur Respir J. 2020;55(1):1901136. doi:10.1183/13993003.01136-2019. PMID: 31515408." },
    { "num": 18, "text": "Anghelescu DL, Burgoyne LL, Liu T, et al. Clinical and diagnostic imaging findings predict anesthetic complications in children presenting with malignant mediastinal masses. Paediatr Anaesth. 2007;17(11):1090-1098. PMID: 17897276." },
    { "num": 19, "text": "Shrinath V, Tyagi R, Marwah V, et al. \"Scorched air\": a narrative review of inhalational injuries in fire onboard ships. Lung India. 2026;43(5):583-589. PMID: 42671417." },
    { "num": 20, "text": "Chang AB, Oppenheimer JJ, Irwin RS; CHEST Expert Cough Panel. Managing chronic cough as a symptom in children and management algorithms: CHEST guideline and expert panel report. Chest. 2020;158(1):303-329. PMID: 32179109." },
    { "num": 21, "text": "Raja AS, Greenberg JO, Qaseem A, et al. Evaluation of Patients With Suspected Acute Pulmonary Embolism: Best Practice Advice From the Clinical Guidelines Committee of the American College of Physicians. Ann Intern Med. 2015;163(9):701-711. PMID: 26414967." },
    { "num": 22, "text": "van der Pol LM, Tromeur C, Bistervels IM, et al. Pregnancy-Adapted YEARS Algorithm for Diagnosis of Suspected Pulmonary Embolism. N Engl J Med. 2019;380(12):1139-1149. PMID: 30893534." },
    { "num": 23, "text": "Bauersachs J, König T, van der Meer P, et al. Pathophysiology, diagnosis and management of peripartum cardiomyopathy: a position statement from the Heart Failure Association of the European Society of Cardiology Study Group on peripartum cardiomyopathy. Eur J Heart Fail. 2019;21(7):827-843. PMID: 31243866." },
];
const pick = (...nums) => COUGH_HUB_CITATIONS.filter((c) => nums.includes(c.num));
export const COUGH_HUB_INFO_PAGES = {
    'cough-stop': {
        id: 'cough-stop',
        title: 'Cough: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT discharge an infant with apnea or a coughing spell you have not explained', body: 'Apnea may be the only sign of pertussis. [Child with cough](#/node/cough-child)' },
            { heading: '🛑 Do NOT test before you mask and isolate', body: 'Possible TB or measles needs airborne precautions first. [Isolate](#/node/cough-isolate)' },
            { heading: '🛑 Do NOT clear the chest because the film is normal', body: 'Embolism, TB in HIV, cancer and inhaled foreign bodies can have a normal film. [Workup](#/node/cough-workup)' },
            { heading: '🛑 Do NOT treat green sputum as proof of bacterial infection', body: 'Color alone does not decide antibiotics. [Workup](#/node/cough-workup)' },
            { heading: '🛑 Do NOT use CURB-65 to diagnose a cough', body: 'It grades severity of confirmed pneumonia. [Workup](#/node/cough-workup)' },
            { heading: '🛑 Do NOT prescribe codeine or hydrocodone cough medicine to a child', body: 'Not for patients under 18 years. [Child with cough](#/node/cough-child)' },
            { heading: '🛑 Do NOT force a throat exam when the patient drools or has a muffled voice', body: 'Get the airway team. [Airway](#/node/cough-airway)' },
            { heading: '🛑 Do NOT miss the drug list', body: 'An ACE inhibitor or a cancer immunotherapy changes the answer. [Cough that lasts](#/node/cough-chronic)' },
        ],
        citations: pick(3, 4, 6, 8, 11, 12, 13, 14, 15),
    },
};
