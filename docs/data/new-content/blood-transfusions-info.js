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
                body: '• Stop the transfusion. Keep IV access open with 0.9% saline. [1][3]\n• Recheck identity: patient, ID band, and the compatibility label on the unit. Look at the unit and the patient. [1][3]\n• Draw a post-transfusion blood sample. Send it with the bag and tubing to the blood bank. [3]\n• Severe or life-threatening: call a doctor now. Disconnect the unit and giving set from the patient and keep them for investigation. [1]\n• Anaphylaxis: IM epinephrine. [1]',
            },
            {
                heading: 'How much workup',
                body: '• Mild allergic (itch or hives only) or mild febrile reaction that settles quickly: usually no lab workup, unless the patient has had similar reactions before. [1]\n• Mild febrile = temp ≥38 but <39 °C and/or rise ≥1 but <2 °C from baseline. [1]\n• Moderate or severe: send the core panel below plus the tests matched to the symptoms. [1]',
            },
            {
                heading: 'Core blood bank tests (moderate or severe)',
                body: '• Clerical check: patient identity against the unit label. [6]\n• Repeat ABO/Rh and antibody screen on pre- and post-transfusion samples. [1][5]\n• Direct antiglobulin test (DAT/direct Coombs) on pre- and post-transfusion samples. If the post sample is positive or stronger, ask for an elution. [1][2]\n• Visual check of the post-transfusion plasma for pink or red discoloration (hemolysis) and icterus. [6]\n• Allergic features only: repeat compatibility testing is not needed. [1]',
            },
            {
                heading: 'Standard labs (moderate or severe)',
                body: '• CBC. [1]\n• Renal function / BMP. Watch the potassium. [1][4]\n• Liver enzymes. [1]',
            },
            {
                heading: 'Suspected hemolysis (fever, rigors, flank or back pain, hypotension, dark urine)',
                body: '• LDH, haptoglobin, indirect bilirubin. [2][4]\n• Plasma free hemoglobin and a peripheral smear. [2][4]\n• Urinalysis for hemoglobin in the urine. [1][4]\n• Draw the free hemoglobin early, it clears quickly. [4]\n• PT, aPTT, fibrinogen and D-dimer for DIC. [2][4]\n• Two or more of: low haptoglobin, low fibrinogen, high LDH, high bilirubin, hemoglobinemia, hemoglobinuria, spherocytes meet the hemolysis definition. [2]\n• Algorithm for acute and delayed hemolytic reactions: [Panch SR et al. N Engl J Med 2019;381:150-162](https://doi.org/10.1056/NEJMra1802338). [10]\n• Hemolytic reaction node: [Acute hemolytic reaction](#/tree/blood-transfusions/node/bt-ahtr).',
            },
            {
                heading: 'Suspected bacterial contamination',
                body: '• Think of it with temp ≥39 °C or a rise ≥2 °C, and/or rigors, chills, myalgia, nausea or vomiting. Hypotension adds concern. Hemolysis is on the same differential. [1]\n• Blood cultures from the patient (peripheral and central line if present) before antibiotics. [1]\n• Then start broad-spectrum IV antibiotics. [1]\n• Gram stain and culture of the returned unit. [1][5]\n• Call the blood bank and blood supplier now so other components from the same donation are pulled. [1]',
            },
            {
                heading: 'Respiratory symptoms (TRALI, TACO, anaphylaxis)',
                body: '• SpO2 or blood gas. Chest X-ray (mandatory if severe). [1]\n• Not anaphylaxis: check for left atrial hypertension with echocardiography and pre- and post-transfusion NT-proBNP. [1]\n• BNP is raised in TACO. It supports the call, it does not settle it alone. [7]\n• [TACO vs TRALI](#/tree/blood-transfusions/node/bt-taco-trali).',
            },
            {
                heading: 'Anaphylaxis',
                body: '• Mast cell tryptase (plain tube): immediately, at 1 to 2 h and at 24 h. Consider in severe allergy or anaphylaxis. A normal level does not rule it out. [1][5]\n• IgA level after anaphylaxis, or after recurrent severe reactions within the first 15 min. If IgA deficient, discuss future transfusions with transfusion medicine. [1]\n• [Allergic reactions](#/tree/blood-transfusions/node/bt-allergic).',
            },
            {
                heading: 'Suspected delayed hemolytic reaction (days to weeks later)',
                body: '• CBC with reticulocyte count. [9]\n• LDH, haptoglobin, indirect bilirubin. [2][4]\n• DAT. [2][4]\n• Antibody screen, repeated and compared with the pre-transfusion sample. [4]\n• Sickle cell disease: add serial HbA% by hemoglobin electrophoresis. A big fall in HbA means the transfused cells are being destroyed. [8][9]\n• [Sickle cell consult](#/tree/sickle-cell).\n• Algorithm: [Panch SR et al. N Engl J Med 2019;381:150-162](https://doi.org/10.1056/NEJMra1802338). [10]',
            },
            {
                heading: 'Further reading',
                body: '• Review of prevention, diagnosis and treatment of each reaction type: [Delaney M et al. Lancet 2016](https://doi.org/10.1016/S0140-6736(15)01313-6). [11]\n• Full guideline: [BSH 2023](https://doi.org/10.1111/bjh.18789). [1]\n• Back to the [Transfusion complications overview](#/tree/blood-transfusions/node/bt-complications-overview).',
            },
        ],
    },
};
