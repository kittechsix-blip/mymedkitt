// myMedKitt: Superficial & Arm Vein Thrombosis info pages (Steps, Stop).
// Citation numbers match SUPERFICIAL_VEIN_THROMBOSIS_CITATIONS.
// A copy of SUPERFICIAL_VEIN_THROMBOSIS_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const SUPERFICIAL_VEIN_THROMBOSIS_CITATIONS = [
    { "num": 1, "text": "Kakkos SK, Gohel M, Baekgaard N, et al. European Society for Vascular Surgery (ESVS) 2021 Clinical Practice Guidelines on the Management of Venous Thrombosis. Eur J Vasc Endovasc Surg. 2021;61(1):9-82. https://doi.org/10.1016/j.ejvs.2020.09.023" },
    { "num": 2, "text": "Decousus H, Prandoni P, Mismetti P, et al. Fondaparinux for the treatment of superficial-vein thrombosis in the legs. N Engl J Med. 2010;363(13):1222-1232. https://pubmed.ncbi.nlm.nih.gov/20860504/" },
    { "num": 3, "text": "Beyer-Westendorf J, Schellong SM, Gerlach H, et al. Prevention of thromboembolic complications in patients with superficial-vein thrombosis given rivaroxaban or fondaparinux (SURPRISE). Lancet Haematol. 2017;4(3):e105-e113. https://pubmed.ncbi.nlm.nih.gov/28219692/" },
    { "num": 4, "text": "Di Nisio M, Wichers IM, Middeldorp S. Treatment for superficial thrombophlebitis of the leg. Cochrane Database Syst Rev. 2018;2:CD004982. https://pubmed.ncbi.nlm.nih.gov/29478266/" },
    { "num": 5, "text": "Mermel LA, Allon M, Bouza E, et al. Clinical practice guidelines for the diagnosis and management of intravascular catheter-related infection: 2009 update by the Infectious Diseases Society of America. Clin Infect Dis. 2009;49(1):1-45. https://pubmed.ncbi.nlm.nih.gov/19489710/" },
    { "num": 6, "text": "Fondaparinux sodium injection prescribing information (Mylan Institutional), DailyMed set id 4b65f642-87f7-4da5-a9c9-02cd1f8d9d16. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4b65f642-87f7-4da5-a9c9-02cd1f8d9d16" },
    { "num": 7, "text": "Bates SM, Greer IA, Middeldorp S, et al. VTE, thrombophilia, antithrombotic therapy, and pregnancy: Antithrombotic Therapy and Prevention of Thrombosis, 9th ed: American College of Chest Physicians guidelines. Chest. 2012;141(2 Suppl):e691S-e736S (low molecular weight heparin in pregnancy; no oral direct factor Xa inhibitor while breastfeeding). https://pmc.ncbi.nlm.nih.gov/articles/PMC3278054/" },
    { "num": 8, "text": "XARELTO (rivaroxaban) prescribing information, Janssen, DailyMed set id 10db92f9-2300-4a80-836b-673e1ae91610 (pregnancy and lactation). https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10db92f9-2300-4a80-836b-673e1ae91610" },
];
const pick = (...nums) => SUPERFICIAL_VEIN_THROMBOSIS_CITATIONS.filter((c) => nums.includes(c.num));
export const SUPERFICIAL_VEIN_THROMBOSIS_INFO_PAGES = {
    'superficial-vein-thrombosis-steps': {
        id: 'superficial-vein-thrombosis-steps',
        title: 'Superficial & Arm Vein Thrombosis: Steps Summary',
        subtitle: 'Scan, measure, treat, send home safely',
        sections: [
            { heading: '1 · Danger signs', body: 'Chest symptoms, a whole swollen limb, fever or pus. [1][5] Open [Start](#/node/supv-start) and [Which vein](#/node/supv-where).' },
            { heading: '2 · Scan', body: 'Whole-leg ultrasound: deep clot, clot length, distance to the deep vein. [1] Open [Ultrasound](#/node/supv-ultrasound).' },
            { heading: '3 · Treat the leg', body: '3 cm or less from a deep vein: therapeutic dose. 3 cm or more away and 5 cm or longer: fondaparinux 2.5 mg daily for 45 days. Short and low risk: no anticoagulation. [1][2] Open [Treat](#/node/supv-treat).' },
            { heading: '4 · Arm', body: 'IV phlebitis: remove the IV. Deep clot: anticoagulate 3 months and decide about the line. [1][5] Open [Arm clot](#/node/supv-arm) and [IV phlebitis](#/node/supv-iv).' },
            { heading: '5 · Infected vein', body: 'Cultures, catheter out, antibiotics, surgery for pus or spread. [5] Open [Infected vein](#/node/supv-infected).' },
            { heading: '6 · Disposition', body: 'Return precautions, follow-up and a cancer history when the clot is unexplained. [1] Open [Home with a plan](#/node/supv-dispo).' },
        ],
        citations: pick(1, 2, 5),
    },
    'superficial-vein-thrombosis-stop': {
        id: 'superficial-vein-thrombosis-stop',
        title: 'Superficial & Arm Vein Thrombosis: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT call a leg cord benign without a whole-leg scan', body: 'Deep clot can be present in another segment. [Ultrasound](#/node/supv-ultrasound)' },
            { heading: '🛑 Do NOT give the low dose to a clot near the junction', body: '3 cm or less from a deep vein needs therapeutic anticoagulation. [Full dose](#/node/supv-full)' },
            { heading: '🛑 Do NOT rely on anti-inflammatories to prevent thromboembolism', body: 'They ease pain only. A long clot needs an anticoagulant. [Treat](#/node/supv-treat)' },
            { heading: '🛑 Do NOT prescribe antibiotics for a red cord alone', body: 'Superficial vein thrombosis is often mistaken for infection. [Start](#/node/supv-start)' },
            { heading: '🛑 Do NOT give fondaparinux without checking kidneys and weight', body: 'Creatinine clearance under 30 mL/min or weight under 50 kg rules it out. [Dosing](#/node/supv-proph)' },
            { heading: '🛑 Do NOT pull a needed, working central line by reflex', body: 'Anticoagulate and remove it for the listed reasons. [Catheter clot](#/node/supv-arm-cath)' },
            { heading: '🛑 Do NOT miss effort thrombosis in a young athlete', body: 'Early vascular referral keeps thrombolysis possible. [Effort clot](#/node/supv-arm-primary)' },
            { heading: '🛑 Do NOT discharge persistent bacteremia with a tender vein', body: 'Treat as an infected vein and admit. [Infected vein](#/node/supv-infected)' },
        ],
        citations: pick(1, 4, 5, 6),
    },
};
