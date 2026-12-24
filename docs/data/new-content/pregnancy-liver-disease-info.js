// myMedKitt: Pregnancy Itch & Liver Disease info pages: steps and stop.
// Citation numbers match PREGNANCY_LIVER_DISEASE_CITATIONS.
// A copy of PREGNANCY_LIVER_DISEASE_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub3-info-citations.test.ts fails if the two lists differ.
const PREGNANCY_LIVER_DISEASE_CITATIONS = [
    { "num": 1, "text": "European Association for the Study of the Liver. EASL Clinical Practice Guidelines on the management of liver diseases in pregnancy: intrahepatic cholestasis of pregnancy. J Hepatol. 2023;79(3):768-828. https://www.journal-of-hepatology.eu/article/S0168-8278(23)00181-2/fulltext" },
    { "num": 2, "text": "European Association for the Study of the Liver. EASL Clinical Practice Guidelines on the management of liver diseases in pregnancy: HELLP, acute fatty liver of pregnancy and viral hepatitis. J Hepatol. 2023;79(3):768-828. https://pubmed.ncbi.nlm.nih.gov/37394016/" },
    { "num": 3, "text": "Society for Maternal-Fetal Medicine, Lee RH, Greenberg M, Metz TD, Pettker CM. Consult Series #53: Intrahepatic cholestasis of pregnancy. Am J Obstet Gynecol. 2021;224(2):B2-B9. https://pubmed.ncbi.nlm.nih.gov/33197417/" },
    { "num": 4, "text": "Society for Maternal-Fetal Medicine. Intrahepatic Cholestasis of Pregnancy. Patient Education Series, updated April 2024. https://s3.amazonaws.com/resources.online.smfm/PatientEd+PDFs/ICP+PDF+2024.pdf" },
    { "num": 5, "text": "Ovadia C, Seed PT, Sklavounos A, et al. Association of adverse perinatal outcomes of intrahepatic cholestasis of pregnancy with biochemical markers: results of aggregate and individual patient data meta-analyses. Lancet. 2019;393:899-909. https://pubmed.ncbi.nlm.nih.gov/30773280/" },
    { "num": 6, "text": "Chappell LC, Bell JL, Smith A, et al. Ursodeoxycholic acid versus placebo in women with intrahepatic cholestasis of pregnancy (PITCHES): a randomised controlled trial. Lancet. 2019;394:849-860. https://pubmed.ncbi.nlm.nih.gov/31378395/" },
    { "num": 7, "text": "Lan J, Feng W, Liao S, et al. Risk factors for acute fatty liver of pregnancy complicated by acute liver failure: a retrospective study of 133 cases. BMC Pregnancy Childbirth. 2025;25:960 (Swansea criteria as published by Chng CL et al, Gut 2002). https://pmc.ncbi.nlm.nih.gov/articles/PMC12487482/" },
    { "num": 8, "text": "CDC. STI Treatment Guidelines 2021: Genital Herpes (hepatitis and severe disease). https://www.cdc.gov/std/treatment-guidelines/herpes.htm" },
];
const pick = (...nums) => PREGNANCY_LIVER_DISEASE_CITATIONS.filter((c) => nums.includes(c.num));
export const PREGNANCY_LIVER_DISEASE_INFO_PAGES = {
    'pregnancy-liver-disease-steps': {
        id: 'pregnancy-liver-disease-steps',
        title: 'Pregnancy Itch & Liver Disease: Steps Summary',
        subtitle: 'Stabilize, sort, deliver when needed',
        sections: [
            { heading: '1 · First tests', body: 'Blood pressure, mental status, glucose, platelets, liver tests, INR, fibrinogen, bile acids, fetal assessment. Open [Start](#/node/pld-start). [1][2]' },
            { heading: '2 · Sort', body: 'HELLP, fatty liver, hepatitis or cholestasis. Open [main problem](#/node/pld-screen), [HELLP](#/node/pld-hellp) and [hepatitis](#/node/pld-viral). [2]' },
            { heading: '3 · Fatty liver', body: 'Swansea criteria, correct glucose and clotting, deliver. Open [criteria](#/node/pld-aflp) and [stabilize and deliver](#/node/pld-aflp-deliver). [2][7]' },
            { heading: '4 · Cholestasis', body: 'The bile acid level sets risk and delivery week. Open [bile acids](#/node/pld-icp): [100 or more](#/node/pld-icp-high), [40 to 99](#/node/pld-icp-mid), [below 40](#/node/pld-icp-low), [normal or pending](#/node/pld-icp-pending). [1][3]' },
            { heading: '5 · Follow-up', body: 'Weekly bile acids from 32 weeks. Liver tests should be normal within 3 months of birth. [Below 40](#/node/pld-icp-low) [1]' },
        ],
        citations: pick(1, 2, 3, 7),
    },
    'pregnancy-liver-disease-stop': {
        id: 'pregnancy-liver-disease-stop',
        title: 'Pregnancy Itch & Liver Disease: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT call third-trimester vomiting and abdominal pain gastritis without labs', body: 'Fatty liver of pregnancy starts this way. [Fatty liver](#/node/pld-aflp) [2]' },
            { heading: '🛑 Do NOT skip the glucose', body: 'Hypoglycemia must be corrected before delivery. [Stabilize and deliver](#/node/pld-aflp-deliver) [2]' },
            { heading: '🛑 Do NOT wait on a biopsy to act on fatty liver', body: 'Use the Swansea criteria, correct glucose and clotting, and move to delivery. [Criteria](#/node/pld-aflp) [2][7]' },
            { heading: '🛑 Do NOT clear HELLP on a near-normal blood pressure', body: 'Check platelets, hemolysis labs and liver enzymes; it can start after delivery. [HELLP](#/node/pld-hellp) [2]' },
            { heading: '🛑 Do NOT clear cholestasis on one normal bile acid', body: 'Repeat it if the itch continues. [Normal or pending](#/node/pld-icp-pending) [4]' },
            { heading: '🛑 Do NOT push delivery before 37 weeks without a raised bile acid level', body: 'SMFM advises against it. [Normal or pending](#/node/pld-icp-pending) [3]' },
            { heading: '🛑 Do NOT wait for skin lesions before acyclovir', body: 'Herpes hepatitis in pregnancy may have none. Fever with severe hepatitis gets IV acyclovir. [Hepatitis](#/node/pld-viral) [8]' },
            { heading: '🛑 Do NOT promise that ursodiol protects the baby', body: 'A large trial found no reduction in adverse perinatal outcomes. Keep checking bile acids. [40 to 99](#/node/pld-icp-mid) [6]' },
        ],
        citations: pick(2, 3, 4, 6, 7, 8),
    },
};
