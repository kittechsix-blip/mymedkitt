// myMedKitt: Lymphadenopathy Hub info page: Stop.
// Citation numbers match LYMPHADENOPATHY_HUB_CITATIONS.
// A copy of LYMPHADENOPATHY_HUB_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const LYMPHADENOPATHY_HUB_CITATIONS = [
    { "num": 5, "text": "Panel on Antiretroviral Guidelines for Adults and Adolescents. Guidelines for the Use of Antiretroviral Agents in Adults and Adolescents With HIV: Acute and Recent (Early) HIV Infection. US Department of Health and Human Services. https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-arv/acute-and-recent-early-hiv-infection" },
    { "num": 6, "text": "Lewinsohn DM, Leonard MK, LoBue PA, et al. Official ATS/IDSA/CDC Clinical Practice Guidelines: Diagnosis of Tuberculosis in Adults and Children. Clin Infect Dis. 2017;64(2):e1-e33." },
    { "num": 7, "text": "McCrindle BW, Rowley AH, Newburger JW, et al. Diagnosis, Treatment, and Long-Term Management of Kawasaki Disease: AHA Scientific Statement. Circulation. 2017;135(17):e927-e999." },
    { "num": 8, "text": "Pynnonen MA, Gillespie MB, Roman B, et al. Clinical Practice Guideline: Evaluation of the Neck Mass in Adults. Otolaryngol Head Neck Surg. 2017;157(2_suppl):S1-S30. doi:10.1177/0194599817722550." },
    { "num": 9, "text": "Fox CP, Chaganti S, McIlroy G, et al. The management of newly diagnosed large B-cell lymphoma: A British Society for Haematology Guideline. Br J Haematol. 2024. doi:10.1111/bjh.19273." },
    { "num": 10, "text": "UNASYN (ampicillin sodium and sulbactam sodium) US prescribing information. https://www.accessdata.fda.gov/drugsatfda_docs/label/2008/050608s029lbl.pdf" },
    { "num": 11, "text": "Huang TT, Liu TC, Chen PR, et al. Deep neck infection: analysis of 185 cases. Head Neck. 2004;26(10):854-860. doi:10.1002/hed.20014." },
    { "num": 12, "text": "Bass JW, Freitas BC, Freitas AD, et al. Prospective randomized double blind placebo-controlled evaluation of azithromycin for treatment of cat-scratch disease. Pediatr Infect Dis J. 1998;17(6):447-452." },
    { "num": 13, "text": "Stevens DL, Bisno AL, Chambers HF, et al. Practice Guidelines for the Diagnosis and Management of Skin and Soft Tissue Infections: 2014 Update by the IDSA. Clin Infect Dis. 2014;59(2):e10-e52." },
    { "num": 14, "text": "Fijten GH, Blijham GH. Unexplained lymphadenopathy in family practice. J Fam Pract. 1988;27(4):373-376. PMID: 3049914." },
    { "num": 15, "text": "Toti JMA, Gatti B, Hunjan I, et al. Splenic rupture or infarction associated with Epstein-Barr virus infectious mononucleosis: a systematic literature review. Swiss Med Wkly. 2023;153:40081. doi:10.57187/smw.2023.40081." },
    { "num": 16, "text": "Chovel-Sella A, Ben Tov A, Lahav E, et al. Incidence of rash after amoxicillin treatment in children with infectious mononucleosis. Pediatrics. 2013;131(5):e1424-e1427. doi:10.1542/peds.2012-1575." },
    { "num": 17, "text": "Gorelik M, Chung SA, Ardalan K, et al. 2021 American College of Rheumatology/Vasculitis Foundation Guideline for the Management of Kawasaki Disease. Arthritis Care Res. 2022;74(4):538-548. doi:10.1002/acr.24838." },
    { "num": 18, "text": "Borenstein SH, Gerstle T, Malkin D, et al. The effects of prebiopsy corticosteroid treatment on the diagnosis of mediastinal lymphoma. J Pediatr Surg. 2000;35(6):973-976. doi:10.1053/jpsu.2000.6945." },
    { "num": 19, "text": "Coiffier B, Altman A, Pui CH, et al. Guidelines for the management of pediatric and adult tumor lysis syndrome: an evidence-based review. J Clin Oncol. 2008;26(16):2767-2778. doi:10.1200/JCO.2007.15.0177." },
    { "num": 20, "text": "Kucukardali Y, Solmazgul E, Kunter E, et al. Kikuchi-Fujimoto Disease: analysis of 244 cases. Clin Rheumatol. 2007;26(1):50-54. doi:10.1007/s10067-006-0230-5." },
    { "num": 21, "text": "Crouser ED, Maier LA, Wilson KC, et al. Diagnosis and Detection of Sarcoidosis. An Official American Thoracic Society Clinical Practice Guideline. Am J Respir Crit Care Med. 2020;201(8):e26-e51." },
    { "num": 22, "text": "Centers for Disease Control and Prevention. Clinical Overview of Kawasaki Disease. https://www.cdc.gov/kawasaki/hcp/clinical-overview/index.html" },
    { "num": 23, "text": "National Cancer Institute. Adult Hodgkin Lymphoma Treatment (PDQ), Health Professional Version. https://www.cancer.gov/types/lymphoma/hp/adult-hodgkin-treatment-pdq" },
    { "num": 24, "text": "Centers for Disease Control and Prevention. Antiretroviral Postexposure Prophylaxis After Sexual, Injection Drug Use, or Other Nonoccupational Exposure to HIV: CDC Recommendations, United States, 2025. MMWR Recomm Rep. 2025." },
    { "num": 25, "text": "Brüggen MC, Walsh S, Ameri MM, et al. Management of Adult Patients With Drug Reaction With Eosinophilia and Systemic Symptoms: A Delphi-Based International Consensus. JAMA Dermatol. 2024;160(1):37-44. doi:10.1001/jamadermatol.2023.4450" },
    { "num": 26, "text": "Anghelescu DL, Burgoyne LL, Liu T, et al. Clinical and diagnostic imaging findings predict anesthetic complications in children presenting with malignant mediastinal masses. Paediatr Anaesth. 2007;17(11):1090-1098. PMID: 17897276." },
    { "num": 27, "text": "Birindelli A, Sartelli M, Di Saverio S, et al. 2017 update of the WSES guidelines for emergency repair of abdominal wall hernias. World J Emerg Surg. 2017;12:37. doi:10.1186/s13017-017-0149-y." },
];
const pick = (...nums) => LYMPHADENOPATHY_HUB_CITATIONS.filter((c) => nums.includes(c.num));
export const LYMPHADENOPATHY_HUB_INFO_PAGES = {
    'lymphadenopathy-hub-stop': {
        id: 'lymphadenopathy-hub-stop',
        title: 'Swollen Glands: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT work up a threatened airway as a swollen gland', body: 'Trismus, drooling, stridor or neck swelling: protect the airway first, give antibiotics, then CT once the airway is safe. [11] [Deep-space features](#/node/lad-deepneck-entry)' },
            { heading: '🛑 Do NOT give antibiotics for an adult neck mass without signs of bacterial infection', body: 'An adult neck mass without an infection to explain it needs a cancer workup, not a course of antibiotics. [8] [Workup](#/node/lad-workup)' },
            { heading: '🛑 Do NOT give steroids to an undiagnosed node', body: 'Empiric steroids can obscure lymphoma histology. [18] [Suspected nodal malignancy](#/node/lad-malignancy-verdict)' },
            { heading: '🛑 Do NOT rely on needle aspiration to exclude lymphoma', body: 'Plan an excisional biopsy; a core biopsy is acceptable if excision is not practical. [9] [Suspected nodal malignancy](#/node/lad-malignancy-verdict)' },
            { heading: '🛑 Do NOT exclude acute HIV with an early antibody test', body: 'Send HIV RNA with the antigen/antibody test when acute infection is suspected. [5] [Acute HIV](#/node/lad-hiv-entry)' },
            { heading: '🛑 Do NOT allow contact sport or give amoxicillin in mononucleosis', body: 'Counsel splenic precautions and avoid amoxicillin because of rash. [15][16] [Treat the source](#/node/lad-reactive-verdict)' },
            { heading: '🛑 Do NOT wait for day 10 to treat Kawasaki disease', body: 'Treat as soon as the diagnosis is made. [17] [Kawasaki suspected](#/node/lad-peds-kawasaki)' },
            { heading: '🛑 Do NOT sit on a persistent adult neck mass', body: '2 weeks old or more without an infection to explain it, firm, fixed, over 1.5 cm or ulcerating: contrast CT and ENT now. [8] [Negative workup](#/node/lad-negative)' },
        ],
        citations: pick(5, 8, 9, 11, 15, 16, 17, 18),
    },
};
