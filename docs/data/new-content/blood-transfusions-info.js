// myMedKitt - Blood Transfusions: Transfusion Reaction Checklist (info page).
// Reached from the blood-transfusions toolbar ("Reaction") and from links on the reaction nodes.
// Registered in INFO_PAGES via the spread in info-pages.ts. Citations are inlined (own numbering,
// independent of BLOOD_TRANSFUSIONS_CITATIONS) so this module does not import the tree.
// Evidence file: BSH 2023 (open access) is the backbone; see per-section [n] tags.
const BT_REACTION_CITATIONS = [
    { num: 1, text: 'Soutar R, McSporran W, Tomlinson T, Booth C, Grey S. Guideline on the investigation and management of acute transfusion reactions (British Society for Haematology). Br J Haematol. 2023;201(5). doi:10.1111/bjh.18789. Recommendations on immediate management, tiering, Table 1 (investigations by symptom), bacterial contamination, NT-proBNP/echo, tryptase, IgA.' },
    { num: 2, text: 'CDC National Healthcare Safety Network. Biovigilance Component, Hemovigilance Module Protocol v3.0, January 2026. Table 4 (acute hemolytic reaction case definition) and glossary. cdc.gov/nhsn/pdfs/biovigilance/bv-hv-protocol-current.pdf' },
    { num: 3, text: 'Suddock JT, Crookston KP. Transfusion Reactions. StatPearls. Updated 2023-08-08. NCBI Bookshelf NBK482202.' },
    { num: 4, text: 'Rout P, Harewood J, Ramsey A, Master SR. Hemolytic Transfusion Reaction. StatPearls. Updated 2023-09-12. NCBI Bookshelf NBK448158.' },
    { num: 5, text: 'Ackfeld T, Schmutz T, Guechi Y, Le Terrier C. Blood Transfusion Reactions: A Comprehensive Review of the Literature including a Swiss Perspective. J Clin Med. 2022. doi:10.3390/jcm11102859. PMID 35628985.' },
    { num: 6, text: 'Shmookler AD, Flanagan MB. Educational Case: Febrile Nonhemolytic Transfusion Reaction. Acad Pathol. 2020. doi:10.1177/2374289520934097. PMID 32728618.' },
    { num: 7, text: 'Desai DS, Shah KS, Shah SA. Educational Case: Transfusion reactions: TACO vs TRALI. Acad Pathol. 2022. doi:10.1016/j.acpath.2022.100022. PMID 35770198.' },
    { num: 8, text: 'Falguiere C, Allali S, et al. Delayed hemolytic transfusion reaction in children with sickle cell disease: first 5-year retrospective study in mainland France. Haematologica. 2023. doi:10.3324/haematol.2022.281050. PMID 36325889.' },
    { num: 9, text: 'Lukin R, Law JY, Lokhandwala PM. Utility of hemoglobin electrophoresis to distinguish between severe delayed hemolytic transfusion reaction versus hyperhemolysis syndrome. Transfus Apher Sci. 2024:103919. doi:10.1016/j.transci.2024.103919. PMID 38582651. (Abstract.)' },
    { num: 10, text: 'Panch SR, Montemayor-Garcia C, Klein HG. Hemolytic Transfusion Reactions. N Engl J Med. 2019;381:150-162. doi:10.1056/NEJMra1802338. PMID 31291517. Contains the acute and delayed hemolytic reaction algorithm (link only; figure not reproduced).' },
    { num: 11, text: 'Delaney M, Wendel S, Bercovitz RS, et al. Transfusion reactions: prevention, diagnosis, and treatment. Lancet. 2016;388:2825-2836. doi:10.1016/S0140-6736(15)01313-6. PMID 27083327. (Abstract; paywalled.)' },
];
export const INFO_PAGES_BT_REACTION = {
    'bt-reaction-checklist': {
        id: 'bt-reaction-checklist',
        title: 'Transfusion Reaction Checklist',
        subtitle: 'What to do now, and which labs to send',
        citations: BT_REACTION_CITATIONS,
        sections: [
            {
                heading: 'Do this now',
                body: '• Stop the transfusion. Keep IV access (venous access maintained). [1][3]\n• Recheck patient/unit identification. [1][3]\n• Send a post-transfusion blood sample plus the implicated bag and tubing to the blood bank. [3]\n• Severe reaction: disconnect and keep the component and giving set. [1]',
            },
            {
                heading: 'How much workup',
                body: '• Workup is tiered by how the reaction presents. [1]\n• Mild allergic reactions (urticaria only) or mild febrile reactions that resolve quickly usually need no lab workup. [1]\n• Moderate or severe reactions get a standard panel, then tests matched to the symptoms. [1]',
            },
            {
                heading: 'Core blood bank tests (all moderate/severe reactions)',
                body: '• Clerical check and visual inspection of post-transfusion plasma for hemolysis (pink or red plasma). [6]\n• Repeat ABO/Rh typing on pre- and post-transfusion samples.\n• Direct antiglobulin test (DAT) on pre- and post-transfusion samples. If the DAT is new or stronger, do an eluate. [1][2]\n• Antibody screen and repeat crossmatch on pre- and post-transfusion samples. [1][5]',
            },
            {
                heading: 'Standard labs',
                body: '• CBC, renal function/BMP (watch for hyperkalemia), and liver enzymes. [1][4]',
            },
            {
                heading: 'Hemolysis markers (fever, rigors, flank/back pain, hypotension, dark urine)',
                body: '• LDH, haptoglobin, bilirubin (indirect), plasma free hemoglobin, and blood smear. [2][4]\n• Urinalysis for hemoglobinuria. [1][4]\n• Plasma free hemoglobin clears quickly, so draw it early.\n• Coagulation panel (PT, aPTT, fibrinogen, D-dimer) to look for DIC. [2][4]\n• Acute and delayed hemolytic reaction algorithm: [Panch SR et al. N Engl J Med 2019;381:150-162](https://doi.org/10.1056/NEJMra1802338). [10]\n• [Acute hemolytic reaction](#/tree/blood-transfusions/node/bt-ahtr).',
            },
            {
                heading: 'Suspected bacterial contamination (fever ≥39 °C or a rise of ≥2 °C, and/or rigors; hypotension also raises concern)',
                body: '• Patient blood cultures, then start broad-spectrum antibiotics. [1]\n• Gram stain and culture of the returned unit. [1][5]\n• Tell the blood supplier so that co-components from the same donation can be withdrawn. [1]',
            },
            {
                heading: 'Respiratory symptoms (concern for TRALI, TACO, or anaphylaxis)',
                body: '• SpO2/ABG and a chest X-ray (required if symptoms are severe). [1]\n• BNP/NT-proBNP helps distinguish TACO from TRALI (BSH: pre- and post-transfusion NT-proBNP with echocardiography). [1][7]\n• [TACO vs TRALI](#/tree/blood-transfusions/node/bt-taco-trali).',
            },
            {
                heading: 'Anaphylaxis',
                body: '• Serial mast cell tryptase: right away, at 1 to 2 h, and at 24 h. [1]\n• IgA level after anaphylaxis or after recurrent severe reactions within the first 15 min of transfusion. [1]\n• [Allergic reactions](#/tree/blood-transfusions/node/bt-allergic).',
            },
            {
                heading: 'Suspected delayed hemolytic reaction (days to weeks later)',
                body: '• CBC, reticulocytes, LDH, bilirubin, haptoglobin, DAT, and antibody screen with identification of new alloantibodies. [2][4][9]\n• In sickle cell disease, add serial HbA% (Hb electrophoresis/HPLC). [8][9]\n• [Sickle cell consult](#/tree/sickle-cell).\n• Algorithm: [Panch SR et al. N Engl J Med 2019;381:150-162](https://doi.org/10.1056/NEJMra1802338). [10]',
            },
            {
                heading: 'Further reading',
                body: '• Testing and management algorithm for acute and delayed hemolytic reactions: [Panch SR et al. N Engl J Med 2019;381:150-162](https://doi.org/10.1056/NEJMra1802338). [10]\n• Reaction types, prevention, diagnosis, treatment: [Delaney M et al. Lancet 2016](https://doi.org/10.1016/S0140-6736(15)01313-6). [11]\n• Full guideline: [BSH 2023](https://doi.org/10.1111/bjh.18789). [1]\n• Back to the [Transfusion complications overview](#/tree/blood-transfusions/node/bt-complications-overview).',
            },
        ],
    },
};
