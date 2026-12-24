// myMedKitt: Postpartum Psychosis and Mania info pages: steps and stop.
// Citation numbers match POSTPARTUM_PSYCHOSIS_CITATIONS.
// A copy of POSTPARTUM_PSYCHOSIS_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const POSTPARTUM_PSYCHOSIS_CITATIONS = [
    { "num": 1, "text": "Bergink V, Rasgon N, Wisner KL. Postpartum psychosis: madness, mania, and melancholia in motherhood. Am J Psychiatry. 2016;173(12):1179-1188. https://pubmed.ncbi.nlm.nih.gov/27609245/" },
    { "num": 2, "text": "National Institute for Health and Care Excellence. Antenatal and postnatal mental health: clinical management and service guidance. CG192. https://www.nice.org.uk/guidance/cg192/chapter/Recommendations" },
    { "num": 3, "text": "Jairaj C, Seneviratne G, Bergink V, et al. Postpartum psychosis: a proposed treatment algorithm. J Psychopharmacol. 2023;37(10):960-970. https://pmc.ncbi.nlm.nih.gov/articles/PMC10612381/" },
    { "num": 4, "text": "Bergink V, Burgerhout KM, Koorengevel KM, et al. Treatment of psychosis and mania in the postpartum period. Am J Psychiatry. 2015;172(2):115-123. https://pubmed.ncbi.nlm.nih.gov/25640930/" },
    { "num": 5, "text": "Bergink V, Armangue T, Titulaer MJ, et al. Autoimmune encephalitis in postpartum psychosis. Am J Psychiatry. 2015;172(9):901-908. https://pmc.ncbi.nlm.nih.gov/articles/PMC4854531/" },
    { "num": 6, "text": "Saposnik G, Bushnell C, Coutinho JM, et al. Diagnosis and management of cerebral venous thrombosis: a scientific statement from the American Heart Association. Stroke. 2024;55(3):e77-e90. https://pubmed.ncbi.nlm.nih.gov/38284265/" },
    { "num": 7, "text": "Peterson DE. Acute postpartum mental status change and coma caused by previously undiagnosed ornithine transcarbamylase deficiency. Obstet Gynecol. 2003;102(5 Pt 2):1212-1215. https://pubmed.ncbi.nlm.nih.gov/14607061/" },
    { "num": 8, "text": "Fairbrother N, Collardeau F, Woody SR, et al. Postpartum thoughts of infant-related harm and obsessive-compulsive disorder: relation to maternal physical aggression toward the infant. J Clin Psychiatry. 2022;83(2):21m14006. https://pubmed.ncbi.nlm.nih.gov/35235718/" },
    { "num": 9, "text": "Ativan (lorazepam) injection prescribing information, lactation. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5fc0e987-61c9-40c4-b0d5-fcea07c8733e" },
    { "num": 10, "text": "Zyprexa (olanzapine) prescribing information, warnings and lactation. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b418946a-1ab4-4d89-a012-d94fc361a3c4" },
    { "num": 11, "text": "Lithobid (lithium carbonate) prescribing information, boxed warning and nursing mothers. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f7f5b69a-c2a1-4586-a189-1475d41387c0" },
    { "num": 12, "text": "National Institute for Health and Care Excellence. Bipolar disorder: assessment and management. CG185. https://www.nice.org.uk/guidance/cg185/chapter/Recommendations" },
    { "num": 13, "text": "Yatham LN, Kennedy SH, Parikh SV, et al. CANMAT and ISBD 2018 guidelines for the management of patients with bipolar disorder. Bipolar Disord. 2018;20(2):97-170. https://pmc.ncbi.nlm.nih.gov/articles/PMC5947163/" },
];
const pick = (...nums) => POSTPARTUM_PSYCHOSIS_CITATIONS.filter((c) => nums.includes(c.num));
export const POSTPARTUM_PSYCHOSIS_INFO_PAGES = {
    'postpartum-psychosis-steps': {
        id: 'postpartum-psychosis-steps',
        title: 'Postpartum Psychosis & Mania: Steps Summary',
        subtitle: 'Safety, medical causes, calm, admit',
        sections: [
            { heading: '1 · Safety first', body: 'One-to-one, patient not alone with the baby, call psychiatry and obstetrics. [3] Open [Start](#/node/ppp-start) and [Which picture](#/node/ppp-triage).' },
            { heading: '2 · Ask about harm', body: 'Suicide, harm to the baby, delusions about the baby, voices, sleep. [2][3] Open [Baby safety](#/node/ppp-baby). Tool: [Suicide Screen](#/calculator/cssrs-screen).' },
            { heading: '3 · Medical causes', body: 'Eclampsia, infection, thyroid, venous sinus thrombosis, encephalitis, ammonia, drugs. [3][5] Open [Medical causes](#/node/ppp-mimics).' },
            { heading: '4 · Calm and treat', body: 'Quiet room, sleep, benzodiazepine and antipsychotic. Psychiatry starts lithium. [3] Open [Medicines](#/node/ppp-medicines).' },
            { heading: '5 · Admit', body: 'Psychosis after birth is admitted, to a mother and baby unit where one exists. [2] Open [Admit](#/node/ppp-dispo).' },
            { heading: '6 · Other pictures', body: 'Open [Depression or intrusive thoughts](#/node/ppp-depression) and [Mania screen](#/node/ppp-mania).' },
        ],
        citations: pick(2, 3, 5),
    },
    'postpartum-psychosis-stop': {
        id: 'postpartum-psychosis-stop',
        title: 'Postpartum Psychosis & Mania: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT leave the patient alone with the baby', body: 'Risk changes by the hour. [Baby safety](#/node/ppp-baby)' },
            { heading: '🛑 Do NOT be reassured by a calm interview', body: 'Symptoms come and go. Get the family’s account. [Which picture](#/node/ppp-triage)' },
            { heading: '🛑 Do NOT discharge psychosis or mania after birth', body: 'Admit, even if the patient denies any plan. [Admit](#/node/ppp-dispo)' },
            { heading: '🛑 Do NOT call it psychiatric before excluding medical causes', body: 'Eclampsia, infection, thyroid disease, venous sinus thrombosis and encephalitis can look the same. [Medical causes](#/node/ppp-mimics)' },
            { heading: '🛑 Do NOT ignore new stiffness or abnormal movements on an antipsychotic', body: 'Think of NMDA receptor encephalitis. [Medicines](#/node/ppp-medicines)' },
            { heading: '🛑 Do NOT give IM olanzapine with a parenteral benzodiazepine', body: 'Excess sedation and cardiorespiratory depression. [Medicines](#/node/ppp-medicines)' },
            { heading: '🛑 Do NOT start valproate', body: 'Avoid it in anyone who could become pregnant. [Medicines](#/node/ppp-medicines)' },
            { heading: '🛑 Do NOT treat unwanted thoughts and delusions as the same thing', body: 'Distressing intrusive thoughts without psychosis are common; a belief or plan is an emergency. [Intrusive thoughts](#/node/ppp-depression)' },
        ],
        citations: pick(1, 2, 3, 5, 8, 10),
    },
};
