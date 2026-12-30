// myMedKitt: Diarrhea Hub info pages. Citation numbers match DIARRHEA_HUB_CITATIONS.
// A copy of DIARRHEA_HUB_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const DIARRHEA_HUB_CITATIONS = [
    { "num": 1, "text": "Shane AL, Mody RK, Crump JA, et al. 2017 Infectious Diseases Society of America Clinical Practice Guidelines for the Diagnosis and Management of Infectious Diarrhea. Clin Infect Dis. 2017;65(12):e45-e80. https://www.idsociety.org/practice-guideline/infectious-diarrhea/" },
    { "num": 2, "text": "McDonald LC, Gerding DN, Johnson S, et al. Clinical Practice Guidelines for Clostridium difficile Infection in Adults and Children: 2017 Update by IDSA and SHEA. Clin Infect Dis. 2018;66(7):e1-e48. https://www.idsociety.org/practice-guideline/clostridium-difficile/" },
    { "num": 3, "text": "Bala M, Kashuk J, Moore EE, et al. Acute mesenteric ischemia: guidelines of the World Society of Emergency Surgery. World J Emerg Surg. 2017;12:38." },
    { "num": 4, "text": "Arlt W; Society for Endocrinology Clinical Committee. Emergency management of acute adrenal insufficiency (adrenal crisis) in adult patients. Endocr Connect. 2016;5(5):G1-G3. doi:10.1530/EC-16-0054." },
    { "num": 5, "text": "Eddleston M, Buckley NA, Eyer P, Dawson AH. Management of acute organophosphorus pesticide poisoning. Lancet. 2008;371(9612):597-607. doi:10.1016/S0140-6736(07)61202-1." },
    { "num": 6, "text": "Miehlke S, Guagnozzi D, Zabana Y, et al. European guidelines on microscopic colitis: United European Gastroenterology and European Microscopic Colitis Group statements and recommendations. United European Gastroenterol J. 2021. doi:10.1177/2050640620951905." },
    { "num": 7, "text": "Montoro MA, Brandt LJ, Santolaria S, et al. Clinical patterns and outcomes of ischaemic colitis: results of the CIE study. Scand J Gastroenterol. 2011;46(2):236-246. doi:10.3109/00365521.2010.525794." },
    { "num": 8, "text": "Rubio-Tapia A, Hill ID, Semrad C, et al. American College of Gastroenterology Guidelines Update: Diagnosis and Management of Celiac Disease. Am J Gastroenterol. 2023;118(1):59-76. doi:10.14309/ajg.0000000000002075." },
    { "num": 9, "text": "Lacy BE, Pimentel M, Brenner DM, et al. ACG Clinical Guideline: Management of Irritable Bowel Syndrome. Am J Gastroenterol. 2021;116(1):17-44. doi:10.14309/ajg.0000000000001036." },
    { "num": 10, "text": "Centers for Disease Control and Prevention. CDC Yellow Book: Food Poisoning from Marine Toxins. https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/food-poisoning-from-marine-toxins.html" },
    { "num": 11, "text": "Centers for Disease Control and Prevention. CDC Yellow Book: Malaria. https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/malaria.html" },
    { "num": 12, "text": "Gorschlüter M, Mey U, Strehl J, et al. Neutropenic enterocolitis in adults: systematic analysis of evidence quality. Eur J Haematol. 2005;75(1):1-13. doi:10.1111/j.1600-0609.2005.00442.x." },
    { "num": 13, "text": "Costa AP, Pereira CL, Garção A, Rodrigues A. Transfusion practices in gastrointestinal bleeding: a tertiary care single-centre analysis. Clin Appl Thromb Hemost. 2022;28:10760296221087219. doi:10.1177/10760296221087219" },
    { "num": 14, "text": "Horwitz JR, Gursoy M, Jaksic T, Lally KP. Importance of diarrhea as a presenting symptom of appendicitis in very young children. Am J Surg. 1997;173(2):80-82. PMID: 9074368." },
    { "num": 15, "text": "Cardona V, Ansotegui IJ, Ebisawa M, et al. World Allergy Organization anaphylaxis guidance 2020. World Allergy Organ J. 2020;13(10):100472. doi:10.1016/j.waojou.2020.100472" },
    { "num": 16, "text": "Strate LL, Gralnek IM. ACG Clinical Guideline: Management of Patients With Acute Lower Gastrointestinal Bleeding. Am J Gastroenterol. 2016;111(4):459-474. PMID: 26925883." },
    { "num": 17, "text": "Brandt LJ, Feuerstadt P, Longstreth GF, Boley SJ. ACG clinical guideline: epidemiology, risk factors, patterns of presentation, diagnosis, and management of colon ischemia. Am J Gastroenterol. 2015;110(1):18-44. PMID: 25559486." },
    { "num": 18, "text": "Lamb CA, Kennedy NA, Raine T, et al. British Society of Gastroenterology consensus guidelines on the management of inflammatory bowel disease in adults. Gut. 2019;68(Suppl 3):s1-s106. PMID: 31562236." },
    { "num": 19, "text": "Arasaradnam RP, Brown S, Forbes A, et al. Guidelines for the investigation of chronic diarrhoea in adults: British Society of Gastroenterology, 3rd edition. Gut. 2018;67(8):1380-1399. PMID: 29653941." },
    { "num": 20, "text": "American College of Obstetricians and Gynecologists. Committee Opinion No. 614: Management of pregnant women with presumptive exposure to Listeria monocytogenes. Obstet Gynecol. 2014;124(6):1241-1244. doi:10.1097/01.AOG.0000457501.73326.6c" },
];
export const DIARRHEA_HUB_INFO_PAGES = {
    'dhub-stop': {
        id: 'dhub-stop',
        title: 'Diarrhea: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT call it gastroenteritis when pain is severe', body: 'Pain out of proportion or a rigid belly needs a surgical and vascular workup first. [Open](#/node/dhub-belly)' },
            { heading: '🛑 Do NOT give antibiotics while STEC is possible', body: 'Hold them for STEC O157, Shiga toxin 2 strains or an unknown toxin type. [Open](#/node/dhub-blood)' },
            { heading: '🛑 Do NOT give loperamide to a child, or with fever or possible toxic megacolon', body: 'No antimotility drugs under 18 at all. [Open](#/node/dhub-blood)' },
            { heading: '🛑 Do NOT let a normal lactate clear the bowel', body: 'A normal lactate does not exclude mesenteric ischemia. Get CT angiography when the story fits. [Open](#/node/dhub-belly)' },
            { heading: '🛑 Do NOT send a C. difficile test without the right story', body: 'Test with 3 or more unformed stools in 24 h and a risk. A positive PCR alone can be colonization. [Open](#/node/dhub-workup)' },
            { heading: '🛑 Do NOT wait on a cortisol result', body: 'Steroid use or adrenal disease with shock: give hydrocortisone now. [Open](#/node/dhub-shock)' },
            { heading: '🛑 Do NOT call vomiting and diarrhea in a child gastroenteritis before looking for mimics', body: 'Surgical belly, DKA, sepsis, raised brain pressure, urine infection and poisoning can look the same. [Open](#/node/dhub-child)' },
        ],
        citations: DIARRHEA_HUB_CITATIONS.filter((c) => [1, 2, 3, 4].includes(c.num)),
    },
};
