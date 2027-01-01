// myMedKitt: Anemia, Workup and Evaluation
// Low hemoglobin in the ED. Hemolysis, TTP, sickle cell and transfusion practice stay in their own consults and are linked.
export const ANEMIA_WORKUP_CRITICAL_ACTIONS = [
    { text: 'Major bleeding: a normal early hemoglobin does not exclude it. Resuscitate and crossmatch', nodeId: 'anemia-bleed' },
    { text: 'Schistocytes, blasts or falling cell lines: look at the smear and call hematology', nodeId: 'anemia-danger' },
    { text: 'Draw anemia labs before blood when you can; never delay urgent blood', nodeId: 'anemia-labs' },
    { text: 'Transfuse for symptoms and bleeding, not the number alone', nodeId: 'anemia-transfuse' },
    { text: 'Neurologic signs with low B12: draw and treat, never folate alone', nodeId: 'anemia-b12' },
];
export const ANEMIA_WORKUP_NODES = [
    // ---------------------------------------------------------------- 1 First Look
    {
        id: 'anemia-start',
        type: 'question',
        module: 1,
        title: 'Low Hemoglobin: What Now?',
        images: [
            { "src": "images/anemia-workup/anemia-map.svg", "alt": "Flow chart: hemoglobin low, then bleeding or unstable, then reticulocytes high or low, then MCV low, normal or high with the common causes and red cells drawn to relative size", "caption": "Ask in this order: is the patient bleeding or unstable, are reticulocytes high or low, then what is the MCV. High reticulocytes mean blood loss or hemolysis. Low or normal means the marrow is not keeping up, and cell size narrows the cause. Illustration: Kittech Six.", "note": "In the first days after a bleed, reticulocytes have not risen yet. Use the corrected count or the absolute count.", "belowDetails": true },
        ],
        body: `[Anemia Steps Summary](#/info/anemia-workup-steps)

**First**

• Vital signs
• Bleeding
• Chest pain, dyspnea, syncope
• Anticoagulant or antiplatelet
• Last hemoglobin

**Anemia by WHO 2024** [1]

| Patient | Hemoglobin, g/dL |
|---|---|
| Men | Under 13 |
| Nonpregnant women | Under 12 |
| Pregnancy | Under 11 |
| Pregnancy, 2nd trimester | Under 10.5 |
| 6 to 23 months | Under 10.5 |
| 24 to 59 months | Under 11 |
| 5 to 11 years | Under 11.5 |

**Go elsewhere**

• Sickle cell disease: [Sickle Cell](#/tree/sickle-cell)
• Fever with neutropenia: [Febrile Neutropenia](#/tree/febrile-neutropenia)`,
        citation: [1],
        options: [
            { label: 'Bleeding, shock or ischemia', next: 'anemia-bleed', urgency: 'critical' },
            { label: 'Low platelets or white cells, blasts, or hemolysis', next: 'anemia-danger', urgency: 'urgent' },
            { label: 'Stable: find the cause', next: 'anemia-labs' },
            { label: 'Do they need blood?', next: 'anemia-transfuse' },
        ],
        summary: 'Check vitals, bleeding, chest pain, syncope, anticoagulant and the last hemoglobin',
    },
    {
        id: 'anemia-bleed',
        type: 'info',
        module: 1,
        title: 'Bleeding, Shock or Ischemia',
        body: `**A normal or near-normal hemoglobin does not exclude major bleeding**

• Without volume replacement the concentration stays the same early [2]
• Crystalloid alone lowers it: after a 500 mL blood donation, 2 L took the mean from 13.2 to about 12.1 g/dL [3]

**Do**

• Resuscitate and crossmatch
• On an anticoagulant: [Reverse it](#/tree/anticoag-reversal)
• Massive bleeding: [Massive Transfusion](#/tree/massive-transfusion)
• GI source: [GI Bleed](#/tree/gi-bleed-hub)
• Vaginal source: [Vaginal Bleeding](#/tree/vaginal-bleeding-hub)
• No visible source: think retroperitoneal and ectopic pregnancy (clinical judgement)
• Stool guaiac barely changes the odds in ED GI bleeding: positive likelihood ratio 1.00 to 1.23 [4]

**Ischemia without bleeding:** go to [Do they need blood?](#/node/anemia-transfuse)`,
        citation: [2, 3, 4],
        safetyLevel: 'critical',
        summary: 'Resuscitate and crossmatch now; an early normal hemoglobin does not exclude major bleeding',
        next: 'anemia-transfuse',
    },
    {
        id: 'anemia-danger',
        type: 'info',
        module: 1,
        title: 'Anemia That Cannot Wait',
        body: `| Finding | Think | Go |
|---|---|---|
| Schistocytes and low platelets | TTP or other thrombotic microangiopathy | [TTP](#/tree/ttp) |
| High LDH, low haptoglobin | Hemolysis | [Hemolytic Anemia](#/tree/hemolytic-anemia) |
| Blasts, suspected APL or DIC | Acute leukemia | [New Leukemia](#/tree/new-leukemia-lymphoma) |
| Pancytopenia [5] | Marrow failure or infiltration | Smear and early hematology |
| Hemolysis, reticulocytes do not rise [6] | Hematologic emergency | Transfuse and call hematology |
| Myeloid precursors and nucleated red cells [7] | Marrow infiltration, myelofibrosis, hemolysis, hemorrhage, infection | [Smear findings](#/node/anemia-smear) |

**Pancytopenia:** hemoglobin under 10 g/dL, WBC under 4 or ANC under 1.5, platelets under 100 (x10^9/L). [5]

[Do they need blood?](#/node/anemia-transfuse)`,
        citation: [5, 6, 7],
        safetyLevel: 'critical',
        summary: 'Ask for a smear now and call hematology for schistocytes, blasts or falling cell lines',
        next: 'anemia-labs',
    },
    // ---------------------------------------------------------------- 2 Labs
    {
        id: 'anemia-labs',
        type: 'info',
        module: 2,
        title: 'Draw These Before Blood',
        images: [
            { "src": "images/anemia-workup/draw-before-blood.svg", "alt": "Tray of six blood tubes with the tests to send before transfusion: CBC with differential, reticulocytes and smear; type and crossmatch; ferritin, iron and TIBC; B12 and folate; LDH, bilirubin and haptoglobin; DAT if hemolysis is suspected", "caption": "Draw first if you can. Never delay urgent blood for it. Donor blood can change these results and make the cause harder to find. Illustration: Kittech Six.", "note": "Each tube stands for a group of tests, not a tube count. Caps are plain on purpose: follow your lab's tube guide.", "belowDetails": true },
        ],
        body: `**First set** [8]

• CBC with differential
• Reticulocytes
• Smear
• Ferritin, iron, TIBC (gives TSAT)

**Also**

• Type and screen
• Creatinine

**Add when**

| When | Send |
|---|---|
| Macrocytosis or neurologic signs | B12 and folate |
| Hemolysis suspected | LDH, haptoglobin, bilirubin, DAT |
| Could be pregnant | Pregnancy test |

**Draw before transfusion when you can. NEVER delay urgent blood for it.** [9]

**Blood already given**

• Still send them: 97% of iron-deficient patients still had low ferritin or TSAT 48 to 72 hours later [10]
• Reticulocytes, ferritin, TSAT, folate and bilirubin shift [10]
• Serum iron and TSAT can read high for 24 to 36 hours [9]
• For 3 months a positive DAT may come from antibody against the donor cells [6]

[Smear findings](#/node/anemia-smear)`,
        citation: [6, 8, 9, 10],
        summary: 'Send CBC, retics, smear, iron studies and type and screen before blood if it can wait',
        next: 'anemia-retic',
    },
    {
        id: 'anemia-retic',
        type: 'question',
        module: 2,
        title: 'Is the Marrow Responding?',
        body: `**Reticulocyte production index (RPI)** = retic % x (Hct / 45) / maturation factor [11]

[Reticulocyte Index](#/calculator/reticulocyte-index)

• Some sources call only an RPI over 3 a normal response, and under 2 inadequate [11]
• Not reliable in children [12]
• Hemolysis with reticulocytes that do not rise is a hematologic emergency [6]`,
        citation: [6, 11, 12],
        options: [
            { label: 'RPI 2 or more', next: 'anemia-loss' },
            { label: 'RPI under 2', next: 'anemia-mcv' },
        ],
        summary: 'Calculate the reticulocyte production index',
    },
    {
        id: 'anemia-loss',
        type: 'info',
        module: 2,
        title: 'Marrow Responding: Loss or Hemolysis',
        body: `Think recent blood loss or hemolysis.

• [Hemolysis labs](#/calculator/hemolysis-labs)
• [Hemolytic Anemia](#/tree/hemolytic-anemia)
• [Sickle Cell](#/tree/sickle-cell)
• Bleeding now: [Bleeding, shock or ischemia](#/node/anemia-bleed)

In the first days the index can still be low.`,
        summary: 'Look for bleeding and send hemolysis labs',
        next: 'anemia-smear',
    },
    // ---------------------------------------------------------------- 3 Cell Size
    {
        id: 'anemia-mcv',
        type: 'question',
        module: 3,
        title: 'What Size Are the Cells?',
        images: [
            { "src": "images/anemia-workup/cell-size.svg", "alt": "Three red cells drawn to scale beside a small lymphocyte nucleus: a small pale cell below 80 fL, a normal cell from 80 to 100 fL and a large oval cell above 100 fL", "caption": "A normal red cell is about as wide as the nucleus of a small lymphocyte. Clearly smaller is microcytic, clearly larger is macrocytic. A normal MCV can hide a mix of small and large cells, so check the RDW and the smear. Illustration: Kittech Six.", "belowDetails": true },
        ],
        body: `• High RDW with a normal MCV: think mixed deficiency [13]

**Lab traps**

| Trap | What it distorts | Fix |
|---|---|---|
| Cold agglutinins [14] | Hct, MCV, MCHC (not Hb) | Rewarm to 37 C |
| Lipemia [15] | Hb and MCHC read high | Ask the lab to correct it |`,
        citation: [13, 14, 15],
        options: [
            { label: 'MCV under 80', next: 'anemia-micro' },
            { label: 'MCV 80 to 100', next: 'anemia-normo' },
            { label: 'MCV over 100', next: 'anemia-macro' },
        ],
        summary: 'Sort by MCV: under 80, 80 to 100, over 100',
    },
    {
        id: 'anemia-micro',
        type: 'question',
        module: 3,
        title: 'Microcytic Anemia',
        body: `• [Iron studies](#/calculator/anemia-iron-studies)
• [Mentzer index](#/calculator/mentzer-index): MCV / RBC under 13 suggests thalassemia trait. In children sensitivity was 74% and specificity 63%. [16] It does not replace ferritin or hemoglobin electrophoresis.
• [Borderline ferritin](#/node/anemia-iron)`,
        citation: [16],
        options: [
            { label: 'Ferritin low', next: 'anemia-iron' },
            { label: 'Ferritin normal, with Mentzer under 13 or family history', next: 'anemia-thal' },
            { label: 'Ferritin 45 to 100, or unexplained', next: 'anemia-iron' },
            { label: 'Inflammation or CKD', next: 'anemia-normo' },
        ],
        summary: 'Treat as iron deficiency until shown otherwise; check ferritin',
    },
    {
        id: 'anemia-iron',
        type: 'info',
        module: 3,
        title: 'Iron Deficiency',
        images: [
            { "src": "images/anemia-workup/iron-patterns.svg", "alt": "Table of ferritin, serum iron, TIBC and transferrin saturation in iron deficiency, inflammation, both together and thalassemia trait", "caption": "Low ferritin means iron deficiency. A normal or high ferritin does not rule it out when the patient has inflammation, because inflammation raises ferritin. Then look at transferrin saturation and the whole picture. Illustration: Kittech Six.", "note": "Typical patterns. Results overlap between patients.", "belowDetails": true },
        ],
        body: `| Ferritin, ng/mL | Meaning |
|---|---|
| Under 15 | Specificity 99% [17] |
| Under 30 | Low iron stores [17] |
| Under 45 | AGA cut-off: sensitivity 85%, specificity 92% [18] |
| Up to 100 | Can still be deficient with inflammation [19] |
| Over 150 | Absolute deficiency unlikely [17] |

**TSAT under 20%:** iron-restricted. [17]

| Patient | Treat when |
|---|---|
| CKD not on hemodialysis [8] | Ferritin under 100 with TSAT under 40%, or 100 to 299 with TSAT under 25% |
| Heart failure [20] | Ferritin under 100, or 100 to 299 with TSAT under 20% |

In heart failure, TSAT under 20% predicts response to IV iron better than ferritin. [20]

**Then find the source**, and [treat with iron](#/node/anemia-iron-rx).

[Iron studies](#/calculator/anemia-iron-studies)`,
        citation: [8, 17, 18, 19, 20],
        summary: 'Confirm with ferritin and TSAT, then find the source and replace iron',
        next: 'anemia-gi',
    },
    {
        id: 'anemia-gi',
        type: 'info',
        module: 3,
        title: 'Find the Source of Iron Loss',
        body: `| Patient | Workup |
|---|---|
| Men and postmenopausal women | Upper and lower endoscopy [17][18] |
| Premenopausal women | AGA favors endoscopy [18]; BSG only with added features [17] |
| All | Celiac serology and H. pylori [17][18] |

• No stool guaiac is needed to refer (clinical judgement)
• Active GI bleeding: [GI Bleed](#/tree/gi-bleed-hub)
• Heavy menses: [Vaginal Bleeding](#/tree/vaginal-bleeding-hub)

[Disposition](#/node/anemia-dispo)`,
        citation: [17, 18],
        summary: 'Arrange endoscopy for men and postmenopausal women with iron deficiency',
        next: 'anemia-iron-rx',
    },
    {
        id: 'anemia-thal',
        type: 'info',
        module: 3,
        title: 'Possible Thalassemia Trait',
        images: [
            { "src": "images/anemia-workup/smear-target-cells.jpg", "alt": "Blood smear with many red cells that have a dark dot in the middle of a pale ring, four marked with black arrows", "caption": "Target cells (arrows): a dark center inside a pale ring. With a low MCV and normal iron studies, think thalassemia and send hemoglobin analysis. Liver disease, hemoglobin C and splenectomy also cause them. Image: Zhu Y et al., Front Genet 2026, CC BY 4.0, cropped and enlarged.", "note": "This patient had alpha-thalassemia and also LCAT deficiency, a rare lipid disorder that causes target cells by itself. A normal hemoglobin analysis does not rule out alpha-thalassemia trait.", "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13132501/", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "belowDetails": true },
        ],
        body: `• Confirm with hemoglobin electrophoresis and HbA2 [19]
• No iron unless ferritin is low (clinical judgement)
• Outpatient hematology
• Genetic counselling`,
        citation: [19],
        summary: 'Send hemoglobin electrophoresis; no iron unless ferritin is low',
        next: 'anemia-dispo',
    },
    {
        id: 'anemia-normo',
        type: 'info',
        module: 3,
        title: 'Normocytic, Inflammation or CKD',
        body: `| Cause | Clue |
|---|---|
| Acute bleed | Hemoglobin lags |
| CKD | Creatinine |
| Inflammation | Low iron, low TIBC, normal or high ferritin [13] |
| Marrow failure | Other cell lines low |
| Early deficiency | Iron studies, B12, folate |
| Pregnancy | Pregnancy test |
| Mixed | High RDW [13] |

• Other lines low: [Anemia that cannot wait](#/node/anemia-danger)
• CKD or heart failure with low iron: [Iron thresholds](#/node/anemia-iron)`,
        citation: [13],
        summary: 'Look for bleeding, CKD, inflammation, marrow failure or a mixed deficiency',
        next: 'anemia-dispo',
    },
    {
        id: 'anemia-macro',
        type: 'question',
        module: 3,
        title: 'Macrocytic Anemia',
        body: `**Causes** [21]

• B12 or folate deficiency
• Alcohol (MCV generally under 110)
• Liver disease
• Hypothyroidism
• Myelodysplasia
• Reticulocytosis
• Drugs: methotrexate, anticonvulsants, HIV reverse transcriptase inhibitors, TMP-SMX, metformin`,
        citation: [21],
        options: [
            { label: 'Other cell lines low', next: 'anemia-danger', urgency: 'urgent' },
            { label: 'Low B12, neurologic signs or nitrous oxide', next: 'anemia-b12', urgency: 'urgent' },
            { label: 'None of these', next: 'anemia-dispo' },
        ],
        summary: 'Send B12, folate and reticulocytes; review alcohol, liver, thyroid and drugs',
    },
    {
        id: 'anemia-b12',
        type: 'result',
        module: 3,
        title: 'B12 Deficiency',
        images: [
            { "src": "images/anemia-workup/smear-megaloblastic.jpg", "alt": "Blood smear with a neutrophil whose nucleus has many lobes, marked by a green arrow, and large oval red cells", "caption": "Hypersegmented neutrophil (arrow) with large oval red cells. This patient had combined B12 and folate deficiency. Send both levels. Do not give folate alone until B12 deficiency is excluded or treated. Image: Sheikh A et al., Cureus 2025, CC BY 4.0, unchanged.", "note": "This patient had severe pancytopenia that looked like marrow failure.", "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12758943/", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "belowDetails": true },
        ],
        body: `| Total B12, ng/L [22] | Meaning |
|---|---|
| Under 180 | Deficient |
| 180 to 350 | Indeterminate |
| Over 350 | Unlikely |

• **Neurologic signs: draw the blood and treat. Do not wait.** [22]
• **Never give folate alone.** [24]
• Watch potassium closely in the first 48 hours [26]
• Nitrous oxide: total B12 can mislead. Send homocysteine or methylmalonic acid. [22]

**Drug:** [Hydroxocobalamin IM](#/drug/hydroxocobalamin-b12/B12 deficiency), or [Cyanocobalamin](#/drug/cyanocobalamin/pernicious anemia) by its own label.

**The rest of the workup and treatment:** [B12 Deficiency](#/tree/b12-deficiency)`,
        recommendation: 'Neurologic signs or symptoms: draw B12, then give the first IM dose without waiting for the result. Never folate alone.',
        treatment: {
            firstLine: {
                drug: 'Hydroxocobalamin IM (vitamin B12)',
                dose: '1000 mcg',
                route: 'IM',
                frequency: 'Alternate days',
                duration: 'Until no further improvement, then every 3 months',
                notes: 'Neurologic or symptomatic deficiency. [25] This is not the 5 g IV cyanide antidote.',
            },
            monitoring: 'Potassium closely for the first 48 hours. [26]',
        },
        citation: [22, 24, 25, 26],
        confidence: 'recommended',
        safetyLevel: 'warning',
    },
    // ---------------------------------------------------------------- 4 Smear & Exam
    {
        id: 'anemia-smear',
        type: 'info',
        module: 4,
        title: 'Smear Findings',
        images: [
            { "src": "images/anemia-workup/smear-normal.jpg", "alt": "Normal adult blood smear with evenly sized round red cells, each with a small pale center, and one white cell", "caption": "Normal adult smear. Red cells are close to the same size, round, with a small pale center. Compare the patient's smear with this one first. Image: Keith Chambers, Wikimedia Commons 2011, CC BY-SA 3.0, cropped and enlarged.", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Normal_Adult_Blood_Smear.JPG", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "belowDetails": true },
            { "src": "images/anemia-workup/smear-blasts.jpg", "alt": "Two panels, each with one large blast that has a big purple nucleus. White arrows mark a thin rod in the cytoplasm", "caption": "Bone marrow: blasts in acute myeloid leukemia. White arrows: Auer rods, thin needles in the cytoplasm that mark a myeloid blast. Tap to enlarge. Call hematology now. Send PT, fibrinogen, potassium, uric acid and phosphate. Image: Azizi M et al., Cureus 2026, CC BY 4.0, cropped to panels B and C.", "note": "The figure title says bone marrow, while the article also reports circulating blasts with Auer rods on the blood smear. Auer rods with bleeding or a low fibrinogen: treat as acute promyelocytic leukemia until excluded.", "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13491528/", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "belowDetails": true },
            { src: 'images/hemolytic-anemia/schistocytes-smear.jpg', alt: 'Peripheral blood smear: mostly round red cells with pale centres, plus several small fragmented and helmet-shaped red cells (schistocytes) scattered among them.', caption: 'Schistocytes (fragmented red cells) among normal cells; cropped. (CC0, Prof. Osaro Erhabor, via Wikimedia Commons.)', belowDetails: true },
            { "src": "images/anemia-workup/smear-agglutination.jpg", "alt": "Blood smear with irregular clumps of red cells marked by three black arrows, between single red cells", "caption": "Red cells in irregular clumps (arrows), not neat stacks. This patient had cold agglutinin disease. A falsely high MCV is a clue: ask the lab to warm the sample and repeat the count. Send a DAT, keep the patient warm and tell the blood bank. Image: Zhang AH et al., Cureus 2025, CC BY 4.0, unchanged.", "note": "Lower magnification than the other smears (40x objective).", "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12096779/", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "belowDetails": true },
            { "src": "images/anemia-workup/smear-spherocytes.jpg", "alt": "Blood smear with small, round, dense red cells that have no pale center, three marked with arrows, next to larger paler red cells and a neutrophil", "caption": "Spherocytes (arrows): small, round, dense, no pale center. This was warm autoimmune hemolysis with a positive DAT, hemoglobin 6.7 g/dL. Send a DAT, LDH, bilirubin and haptoglobin, and call the blood bank early. Crossmatch can be difficult. Image: Ed Uthman, Wikimedia Commons 2008, CC BY 2.0, cropped, arrows added.", "note": "Hereditary spherocytosis looks the same on a smear. The DAT is what separates them.", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Warm_Autoimmune_Hemolytic_Anemia_(2989438061).jpg", "licenseUrl": "https://creativecommons.org/licenses/by/2.0/", "belowDetails": true },
            { "src": "images/anemia-workup/smear-bite-cells.jpg", "alt": "Blood smear with magnified insets: a blister cell at upper left, a bite cell at lower left and a pale hemolyzed cell at upper right", "caption": "G6PD deficiency after one dose of rasburicase. Upper left: blister cell. Lower left: bite cell. Upper right: hemolyzed cell. Stop the trigger drug and check a methemoglobin level. Avoid methylene blue in G6PD deficiency. Image: Yu R et al., J Med Case Rep 2022, CC BY 4.0, unchanged.", "note": "A G6PD level can be falsely normal during acute hemolysis. Repeat it later if you still suspect it.", "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8919902/", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "belowDetails": true },
            { "src": "images/anemia-workup/smear-teardrops.jpg", "alt": "Blood smear with many red cells drawn out to a single point like teardrops, pointing in different directions", "caption": "Teardrop cells: one drawn-out tail. Many of them suggest marrow fibrosis or infiltration. Look for nucleated red cells, early white cells and a large spleen, and refer to hematology. Image: Paulo Henrique Orlandi Mourao, Wikimedia Commons 2009, CC BY-SA 3.0, cropped.", "note": "Tails that all point the same way can be a smear artifact. The source does not give this patient's diagnosis.", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Teardrop_Cells_smear_2009-09-22.JPG", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "belowDetails": true },
            { "src": "images/anemia-workup/smear-rouleaux.jpg", "alt": "Blood smear with several red cells overlapping in a line like a stack of coins", "caption": "Rouleaux: red cells stacked like coins (left of center). This patient had myeloma. Check calcium, creatinine and total protein, and send serum protein electrophoresis with free light chains. Image: Gabriel Caponetti, Wikimedia Commons 2012, CC BY-SA 3.0, cropped and enlarged.", "note": "Inflammation can also cause rouleaux, and so can the thick part of any smear.", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rouleaux.jpg", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "belowDetails": true },
            { "src": "images/anemia-workup/smear-basophilic-stippling.jpg", "alt": "Blood smear with a red cell full of coarse blue-purple dots marked by a black arrow", "caption": "Coarse basophilic stippling (arrow): blue dots spread through the red cell. This was lead poisoning, from an unlabeled supplement, missed on the first read and mistaken for autoimmune hemolysis. Ask about exposures and supplements, and send a venous lead level. Image: Chew and Klose, Cureus 2026, CC BY 4.0, unchanged.", "note": "Stippling is not specific to lead. Thalassemia and sideroblastic anemia can also cause it.", "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12949993/", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "belowDetails": true },
            { "src": "images/anemia-workup/smear-target-cells.jpg", "alt": "Blood smear with many red cells that have a dark dot in the middle of a pale ring, four marked with black arrows", "caption": "Target cells (arrows): a dark center inside a pale ring. With a low MCV and normal iron studies, think thalassemia and send hemoglobin analysis. Liver disease, hemoglobin C and splenectomy also cause them. Image: Zhu Y et al., Front Genet 2026, CC BY 4.0, cropped and enlarged.", "note": "This patient had alpha-thalassemia and also LCAT deficiency, a rare lipid disorder that causes target cells by itself. A normal hemoglobin analysis does not rule out alpha-thalassemia trait.", "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13132501/", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "belowDetails": true },
            { "src": "images/anemia-workup/smear-iron-deficiency.jpg", "alt": "Blood smear with small red cells that have wide pale centers and thin rims, an arrow on a narrow elongated cell, and a dark lymphocyte at lower right", "caption": "Severe iron deficiency, MCV 55 fL. Small red cells with wide pale centers and thin rims. Arrow: a narrow, elongated cell. Send ferritin, iron and TIBC, then look for the source of blood loss. Image: Ed Uthman, Wikimedia Commons 2010, CC BY 2.0, cropped, arrow added.", "note": "The photographer notes this is a poor-quality smear of a very advanced case. Milder iron deficiency looks less obvious.", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Iron-deficiency_Anemia,_Peripheral_Blood_Smear_(4422704616).jpg", "licenseUrl": "https://creativecommons.org/licenses/by/2.0/", "belowDetails": true },
            { "src": "images/anemia-workup/smear-megaloblastic.jpg", "alt": "Blood smear with a neutrophil whose nucleus has many lobes, marked by a green arrow, and large oval red cells", "caption": "Hypersegmented neutrophil (arrow) with large oval red cells. This patient had combined B12 and folate deficiency. Send both levels. Do not give folate alone until B12 deficiency is excluded or treated. Image: Sheikh A et al., Cureus 2025, CC BY 4.0, unchanged.", "note": "This patient had severe pancytopenia that looked like marrow failure.", "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12758943/", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "belowDetails": true },
        ],
        body: `| Finding | Think | Urgency |
|---|---|---|
| Schistocytes (over 1%) [27] | Thrombotic microangiopathy | Now: [TTP](#/tree/ttp) |
| Blasts, with or without Auer rods [5] | Acute leukemia | Early hematology |
| Leukoerythroblastic film [5][7] | Marrow infiltration, myelofibrosis, hemolysis, hemorrhage, infection | Early hematology if suspicious for cancer |
| Teardrop cells [5] | Marrow disease | Early hematology |
| Spherocytes [6] | Autoimmune hemolysis or hereditary spherocytosis | [Hemolytic Anemia](#/tree/hemolytic-anemia) |
| Sickle cells | Sickle cell disease | [Sickle Cell](#/tree/sickle-cell) |
| Target cells | Thalassemia, liver disease, hemoglobin C, splenectomy | See picture |
| Bite and blister cells | Oxidant hemolysis, G6PD deficiency | [Hemolytic Anemia](#/tree/hemolytic-anemia) |
| Red cells in clumps | Cold agglutinins | [Hemolytic Anemia](#/tree/hemolytic-anemia) |
| Rouleaux | Myeloma or inflammation | See picture |
| Coarse stippling | Lead, thalassemia, sideroblastic anemia | See picture |
| Hypersegmented neutrophils, large oval cells [21] | B12 or folate deficiency | Check for neurologic signs |
| Small pale cells [19] | Iron deficiency | Check ferritin |

The over 1% cut-off applies when other severe red cell shape changes are absent. [27]`,
        citation: [5, 6, 7, 19, 21, 27],
        summary: 'Schistocytes or blasts change management now',
        next: 'anemia-exam',
    },
    {
        id: 'anemia-exam',
        type: 'info',
        module: 4,
        title: 'Pallor and Iron Signs',
        images: [
            { "src": "images/anemia-workup/sign-conjunctival-pallor.jpg", "alt": "Two lower eyelids pulled down. Left, hemoglobin 6.7, the inner lid is pale. Right, hemoglobin 14.0, the inner lid is pink-red", "caption": "Pull the lower lid down and look at the inner surface. Left: hemoglobin 6.7 g/dL, pale. Right: hemoglobin 14.0 g/dL, pink-red. Pallor raises suspicion. A pink lid does not rule out anemia, so send the CBC. Image: Zhao L et al., PLoS One 2024, CC BY 4.0, two eyes cropped and placed side by side, labels added.", "note": "Two different patients from one emergency department study. Lighting was not tightly controlled, so compare the lining of the lid, not the skin.", "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11090304/", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/" },
            { "src": "images/anemia-workup/sign-koilonychia.jpg", "alt": "Close view of a finger with a thin nail that dips in the middle and turns up at the edges like a spoon", "caption": "Koilonychia: the nail dips in the middle and the edges turn up. It suggests long-standing iron deficiency. Send ferritin, iron and TIBC, and look for blood loss. Image: CHeitz, Wikimedia Commons 2014, CC BY 2.0, cropped.", "note": "Uncommon, and normal nails do not rule out iron deficiency.", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Koilonychia_iron_deficiency_anemia.jpg", "licenseUrl": "https://creativecommons.org/licenses/by/2.0/", "belowDetails": true },
            { "src": "images/anemia-workup/sign-glossitis.jpg", "alt": "Tongue put out, swollen and pink, with smooth shiny areas at the front and sides", "caption": "Glossitis in confirmed iron deficiency: a swollen tongue with smooth, shiny areas where the papillae are lost. Send ferritin, B12 and folate. B12 and folate deficiency can look the same. Image: Chainwit., Wikimedia Commons 2025, CC BY 4.0, cropped to the tongue.", "note": "Heavy menstrual bleeding was the suspected cause. The tongue slowly improved with iron and folic acid.", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Glossitis_in_Iron-deficiency_Anaemia,_a_Thai_female_patient_(2025).jpg", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "belowDetails": true },
            { "src": "images/anemia-workup/sign-angular-cheilitis.jpg", "alt": "Open mouth with red, cracked skin at both corners", "caption": "Angular cheilitis: red, cracked skin at both corners of the mouth. This patient had iron deficiency anemia, and also dentures and a dry mouth. Send ferritin, B12 and folate, and check for candida and poorly fitting dentures. Image: Matthew Ferguson 57, Wikimedia Commons 2015, CC BY-SA 3.0, resized.", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Angular_cheilitis1.jpg", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "belowDetails": true },
        ],
        body: `| Sign | Hemoglobin | Likelihood ratio |
|---|---|---|
| Conjunctival pallor present [28] | 9 g/dL or less | 4.5 |
| Conjunctival pallor absent [28] | 9 g/dL or less | 0.6 |
| Severe palm pallor [29] | Under 9 g/dL | 5.9 |
| Severe tongue pallor [29] | Under 9 g/dL | 7.6 |

• Absent pallor does not rule out anemia. Check a CBC.
• Examiners often disagreed about pallor in the second study [29]
• Look for koilonychia, glossitis and angular cheilitis`,
        citation: [28, 29],
        summary: 'Pallor raises the odds of severe anemia; its absence does not rule it out',
        next: 'anemia-dispo',
    },
    // ---------------------------------------------------------------- 5 Treat
    {
        id: 'anemia-transfuse',
        type: 'info',
        module: 5,
        title: 'Do They Need Blood?',
        body: `**Symptoms and bleeding beat the number.**

| Patient | Threshold, g/dL |
|---|---|
| Stable adult [30] | 7 |
| Cardiac surgery [30] | 7.5 |
| Orthopedic surgery or existing heart disease [30] | 8 |
| Hematology or oncology [30] | 7 |
| Critically ill stable child [30] | 7 |
| Acute MI [31][32] | Liberal, keep about 10 (conditional) |
| Upper GI bleed [33] | 7 |
| Acute brain injury [34][35][36] | Individualize. Trials favor or allow 9 to 10 |
| Pregnancy [37] | Under 6, severe symptoms or fetal indications |

[Transfusion threshold calculator](#/calculator/anemia-transfusion-threshold)

**How**

• Adult: one unit, then recheck [38]
• Child under 20 kg: mL = weight (kg) x 0.5 x desired rise in g/L (g/dL x 10). So 10 mL/kg is about 2 g/dL. [39]
• Child rate 5 mL/kg/h, finished within 4 hours [39]
• TACO risk (older age, heart or kidney disease, positive fluid balance): go slowly, one unit, watch [38][40]
• Chronic severe anemia: go slowly (clinical judgement)
• Do not transfuse stable iron deficiency [41]: [give iron](#/node/anemia-iron-rx)

Products, rates and reactions: [Blood Transfusions](#/tree/blood-transfusions)

**Declines blood:** [What can be done](#/node/anemia-declines)`,
        citation: [30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41],
        summary: 'Transfuse for symptoms or bleeding; stable adults under 7 g/dL, one unit then recheck',
        next: 'anemia-labs',
    },
    {
        id: 'anemia-iron-rx',
        type: 'result',
        module: 5,
        title: 'Iron Replacement',
        body: `**IV iron, by product**

| Product | Label dose and time |
|---|---|
| [Ferric carboxymaltose](#/drug/ferric-carboxymaltose/iron deficiency) [42] | 50 kg or more: 15 mg/kg (max 1000 mg) once, or 750 mg twice at least 7 days apart. 1000 mg over 15 minutes |
| [Ferric derisomaltose](#/drug/ferric-derisomaltose/iron deficiency) [43] | 50 kg or more: 1000 mg. Under 50 kg: 20 mg/kg (max 1000 mg). Over at least 20 minutes |
| [Ferumoxytol](#/drug/ferumoxytol/iron deficiency) [46] | 510 mg over at least 15 minutes, repeat in 3 to 8 days. Boxed anaphylaxis warning |
| [Iron sucrose](#/drug/iron-sucrose/chronic kidney disease) [45] | 200 mg doses; labelled for CKD |
| Iron dextran, low molecular weight [44] | Test dose. Boxed warning. A single 1000 mg infusion is off-label |

• Hypophosphatemia: about 75% with carboxymaltose vs 8% with derisomaltose [47]
• ED study, stable adults 18 to 55 with Hb under 8: with carboxymaltose 13% were transfused vs 40% without; Hb rose 2.8 g/dL in 2 weeks [41]

**Do not give IV iron**

• First trimester [48]
• Systemic infection [49]

**Fishbane reaction** (flushing, truncal myalgia, about 1 in 100) [48]

• Usually settles on its own within minutes
• Stop at least 15 minutes; if better, restart at half rate or less
• Benefit of antihistamines is unclear

**Oral iron**

• One tablet once daily or on alternate days. In iron-depleted women, fractional absorption was 21.8% on alternate days vs 16.3% daily [50]
• Child 9 to 48 months: ferrous sulfate 3 mg/kg elemental iron once daily [51]

[Iron deficit](#/calculator/iron-deficit) · [Disposition](#/node/anemia-dispo)`,
        recommendation: 'Stable and able to take it: oral iron. Intolerance or failed oral iron: IV iron. Stable severe anemia: IV iron can avoid transfusion.',
        treatment: {
            firstLine: {
                drug: 'Ferrous sulfate',
                dose: '325 mg tablet (65 mg elemental iron)',
                route: 'PO',
                frequency: 'Once daily or on alternate days',
                duration: '3 months after hemoglobin is normal',
                notes: 'Not with tea, coffee, calcium or antacids. [17]',
            },
            alternative: {
                drug: 'Ferric carboxymaltose',
                dose: '15 mg/kg (max 1000 mg), adults 50 kg or more',
                route: 'IV',
                frequency: 'Once',
                duration: 'Over at least 15 minutes',
                notes: 'Intolerance or failed oral iron. [42] Stable severe anemia in the ED. [41] Check phosphate before any repeat course.',
            },
            monitoring: 'Hemoglobin should rise 1 g/dL within 2 weeks on oral iron. [17] After IV iron, observe at least 30 minutes for hypersensitivity. [42][43]',
        },
        citation: [17, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51],
        confidence: 'recommended',
    },
    {
        id: 'anemia-declines',
        type: 'info',
        module: 5,
        title: 'Declines Blood',
        body: `• Ask the patient what is acceptable
• [IV iron](#/node/anemia-iron-rx), with an erythropoiesis-stimulating agent through hematology [52]
• Small-volume tubes [52]
• Antifibrinolytic if bleeding [52]
• The surgical label dose of epoetin is not for ED use
• Erythropoiesis-stimulating agents carry a boxed thrombosis warning [53]

**Deaths after surgery by lowest hemoglobin, patients who declined blood** [54]

| Lowest hemoglobin, g/dL | Died |
|---|---|
| 7.1 to 8 | 0% |
| 4.1 to 5 | 34.4% |

[Jehovah's Witness options](#/tree/blood-transfusions/node/bt-jehovah)`,
        citation: [52, 53, 54],
        summary: 'Ask what is acceptable, then give iron, limit blood draws and call hematology',
        next: 'anemia-dispo',
    },
    // ---------------------------------------------------------------- 6 Disposition
    {
        id: 'anemia-dispo',
        type: 'result',
        module: 6,
        title: 'Admit or Home',
        body: `No published ED admission criteria were found. This is clinical judgement.

**Admit**

• Active bleeding
• Ischemia, syncope or dyspnea at rest
• Transfusion with ongoing need
• New hemolysis or thrombotic microangiopathy
• Blasts or pancytopenia
• Neurologic B12 deficiency
• Unsafe follow-up

**Home**

• Stable
• The cause has a plan
• Iron started or arranged
• CBC recheck within 1 to 2 weeks
• Return for bleeding, black stool, syncope, chest pain or dyspnea`,
        recommendation: 'Admit for bleeding, ischemia, ongoing transfusion need, new hemolysis, blasts, pancytopenia or neurologic B12 deficiency. Otherwise home with a plan and a CBC in 1 to 2 weeks.',
        confidence: 'recommended',
    },
];
export const ANEMIA_WORKUP_NODE_COUNT = ANEMIA_WORKUP_NODES.length;
export const ANEMIA_WORKUP_MODULE_LABELS = ['First Look', 'Labs', 'Cell Size', 'Smear & Exam', 'Treat', 'Disposition'];
const DM = 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=';
const MERCK = 'https://www.merckmanuals.com/professional/hematology-and-oncology/';
export const ANEMIA_WORKUP_CITATIONS = [
    { num: 1, text: 'Khurana R, et al. Revised WHO guidelines on hemoglobin cutoffs to define anemia in individuals and populations. Indian Pediatr. 2024. https://indianpediatrics.net/epub062024/UPDATE-00658.pdf' },
    { num: 2, text: 'Gutierrez G, Reines HD, Wulf-Gutierrez ME. Clinical review: hemorrhagic shock. Crit Care. 2004;8:373-381. doi:10.1186/cc2851' },
    { num: 3, text: 'Ross SW, et al. Defining dogma: quantifying crystalloid hemodilution in a prospective randomized control trial with blood donation as a model for hemorrhage. J Am Coll Surg. 2018;227:321-331. doi:10.1016/j.jamcollsurg.2018.05.005' },
    { num: 4, text: 'Teijido J, Lee H, Gurke M. Evaluation of the test characteristics of fecal occult blood testing for gastrointestinal bleeding in the emergency department. Am J Emerg Med. 2026;112:208-212. doi:10.1016/j.ajem.2026.12.002' },
    { num: 5, text: 'Chew S, Kamangar M. Approach to pancytopenia: from blood tests to the bedside. Clin Med. 2024;24:100235. doi:10.1016/j.clinme.2024.100235' },
    { num: 6, text: `Merck Manual Professional. Overview of Hemolytic Anemia. ${MERCK}anemias-caused-by-hemolysis/overview-of-hemolytic-anemia` },
    { num: 7, text: 'Langabeer SE. Assessing the contribution of myelofibrosis to a leukoerythroblastic blood picture. Hematol Transfus Cell Ther. 2025;47:103735. doi:10.1016/j.htct.2025.103735' },
    { num: 8, text: 'KDIGO 2026 Clinical Practice Guideline for the Management of Anemia in Chronic Kidney Disease. Kidney Int. 2026;109(1S):S1-S99. https://kdigo.org/wp-content/uploads/2026/04/KDIGO-2026-Anemia-in-CKD-Guideline.pdf' },
    { num: 9, text: 'Rajamohan S, Juman Bilalaga S. Interpreting iron studies after intravenous iron and red cell transfusion: a narrative review. Cureus. 2026. doi:10.7759/cureus.119742' },
    { num: 10, text: 'Froissart A, et al. Effect of a red blood cell transfusion on biological markers used to determine the cause of anemia: a prospective study. Am J Med. 2018;131:319-322. doi:10.1016/j.amjmed.2017.10.005' },
    { num: 11, text: 'MSD Manual. Reticulocyte Production Index calculator. https://www.msdmanuals.com/medical-calculators/ReticProdIndex-en.htm' },
    { num: 12, text: 'Bracho FJ, Osorio IA. Evaluation of the reticulocyte production index in the pediatric population. Am J Clin Pathol. 2020;154:70-77. doi:10.1093/ajcp/aqaa020' },
    { num: 13, text: `Merck Manual Professional. Evaluation of Anemia. ${MERCK}approach-to-the-patient-with-anemia/evaluation-of-anemia` },
    { num: 14, text: 'Ercan S, Caliskan M, Koptur E. 70-year old female patient with mismatch between hematocrit and hemoglobin values: the effects of cold agglutinin on complete blood count. Biochem Med. 2014;24:391-395. doi:10.11613/BM.2014.042' },
    { num: 15, text: 'Zhang X, Zhang J, Wu Y. Clinical utility of optical scatter-derived red blood cell parameters for the rapid identification and correction of lipemic interference. Front Med. 2026;13:1835266. doi:10.3389/fmed.2026.1835266' },
    { num: 16, text: 'Althumairi A, et al. Diagnostic test performance of the Mentzer index in evaluating Saudi children with microcytosis. Front Med. 2024;11:1361805. doi:10.3389/fmed.2024.1361805' },
    { num: 17, text: 'Snook J, et al. British Society of Gastroenterology guidelines for the management of iron deficiency anaemia in adults. Gut. 2021;70:2030-2051. doi:10.1136/gutjnl-2021-325210' },
    { num: 18, text: 'Rockey DC, et al. AGA technical review on gastrointestinal evaluation of iron deficiency anemia. Gastroenterology. 2020;159:1097-1119. doi:10.1053/j.gastro.2020.06.045' },
    { num: 19, text: `Merck Manual Professional. Iron Deficiency Anemia. ${MERCK}anemias-caused-by-deficient-erythropoiesis/iron-deficiency-anemia` },
    { num: 20, text: 'Graham FJ, et al. Treating iron deficiency in patients with heart failure: what, why, when, how, where and who. Heart. 2024;110:1201-1207. doi:10.1136/heartjnl-2022-322030' },
    { num: 21, text: 'Kaferle J, Strzoda CE. Evaluation of macrocytosis. Am Fam Physician. 2009;79:203-208. https://www.aafp.org/pubs/afp/issues/2009/0201/p203.html' },
    { num: 22, text: 'NICE guideline NG239. Vitamin B12 deficiency in over 16s: diagnosis and management. 2024. https://www.nice.org.uk/guidance/ng239/chapter/Recommendations' },
    { num: 24, text: `Folic acid tablets prescribing information. DailyMed. ${DM}a4fd896d-0a44-4e53-bbb0-d716765e58b1` },
    { num: 25, text: 'Bedz D, Forsyth C. Vitamin B12 deficiency: testing and treatment. Aust Prescr. 2026;49:55-60. doi:10.18773/austprescr.2026.012' },
    { num: 26, text: `Cyanocobalamin injection prescribing information. DailyMed. ${DM}c6436212-9246-4e29-8540-9af992b667eb` },
    { num: 27, text: 'Zini G, et al. ICSH recommendations for identification, diagnostic value, and quantitation of schistocytes. Int J Lab Hematol. 2012;34:107-116. doi:10.1111/j.1751-553X.2011.01380.x' },
    { num: 28, text: 'Sheth TN, et al. The relation of conjunctival pallor to the presence of anemia. J Gen Intern Med. 1997;12:102-106. doi:10.1046/j.1525-1497.1997.00014.x' },
    { num: 29, text: 'Kalantri A, et al. Accuracy and reliability of pallor for detecting anaemia: a hospital-based diagnostic accuracy study. PLoS One. 2010;5:e8545. doi:10.1371/journal.pone.0008545' },
    { num: 30, text: 'Carson JL, et al. Red blood cell transfusion: 2023 AABB international guidelines. JAMA. 2023;330:1892-1902. doi:10.1001/jama.2023.12914' },
    { num: 31, text: 'Pagano MB, et al. Red cell transfusion in acute myocardial infarction: AABB international clinical practice guidelines. Ann Intern Med. 2025;178:1469-1477. doi:10.7326/annals-25-00706' },
    { num: 32, text: 'Carson JL, et al. Restrictive or liberal transfusion strategy in myocardial infarction and anemia (MINT). N Engl J Med. 2023;389:2446-2456. doi:10.1056/NEJMoa2307983' },
    { num: 33, text: 'Villanueva C, et al. Transfusion strategies for acute upper gastrointestinal bleeding. N Engl J Med. 2013;368:11-21. doi:10.1056/NEJMoa1211801' },
    { num: 34, text: 'Turgeon AF, et al. Liberal or restrictive transfusion strategy in patients with traumatic brain injury (HEMOTION). N Engl J Med. 2024;391:722-735. doi:10.1056/NEJMoa2404360' },
    { num: 35, text: 'Taccone FS, et al. Restrictive vs liberal transfusion strategy in patients with acute brain injury: the TRAIN randomized clinical trial. JAMA. 2024;332:1623-1633. doi:10.1001/jama.2024.20424' },
    { num: 36, text: 'English SW, et al. Liberal or restrictive transfusion strategy in aneurysmal subarachnoid hemorrhage (SAHaRA). N Engl J Med. 2025;392:1079-1088. doi:10.1056/NEJMoa2410962' },
    { num: 37, text: 'MSD Manual Professional. Anemia in Pregnancy. https://www.msdmanuals.com/professional/gynecology-and-obstetrics/pregnancy-complicated-by-disease/anemia-in-pregnancy' },
    { num: 38, text: 'AABB Association Bulletin 15-02. Transfusion-associated circulatory overload (TACO). Updated February 2023 and March 2026.' },
    { num: 39, text: 'The Royal Children’s Hospital Melbourne. Blood product prescription guideline. Updated November 2023. https://www.rch.org.au/clinicalguide/guideline_index/Blood_product_prescription/' },
    { num: 40, text: 'Rotin L, et al. How much furosemide should be administered to prevent transfusion-associated circulatory overload? Results of a dose-finding study. Vox Sang. 2025;120:683-693. doi:10.1111/vox.70038' },
    { num: 41, text: 'Motta I, et al. Treatment with ferric carboxymaltose in stable patients with severe iron deficiency anemia in the emergency department. Intern Emerg Med. 2020;15:629-634. doi:10.1007/s11739-019-02223-z' },
    { num: 42, text: `Injectafer (ferric carboxymaltose) prescribing information. DailyMed. ${DM}517b4a19-45b3-4286-9f6a-ced4e10447de` },
    { num: 43, text: `Monoferric (ferric derisomaltose) prescribing information. DailyMed. ${DM}55859d2d-0456-4fa9-b41f-f535accc97db` },
    { num: 44, text: `INFeD (iron dextran) prescribing information. DailyMed. ${DM}99bf34be-cb8a-46d1-9637-5544dc2da287` },
    { num: 45, text: `Venofer (iron sucrose) prescribing information. DailyMed. ${DM}626dc9e5-c6b4-4f9c-9bf4-774fd3ae619a` },
    { num: 46, text: `Feraheme (ferumoxytol) prescribing information. DailyMed. ${DM}32b0e320-a739-11dc-a704-0002a5d5c51b` },
    { num: 47, text: 'Wolf M, et al. Effects of iron isomaltoside vs ferric carboxymaltose on hypophosphatemia in iron-deficiency anemia: two randomized clinical trials. JAMA. 2020;323:432-443. doi:10.1001/jama.2019.22450' },
    { num: 48, text: 'Rampton D, et al. Hypersensitivity reactions to intravenous iron: guidance for risk minimization and management. Haematologica. 2014;99:1671-1676. doi:10.3324/haematol.2014.111492' },
    { num: 49, text: 'Portolés J, et al. Position statement of the SEN Anemia Working Group: adaptation of the KDIGO 2026 anemia guidelines. Nefrologia. 2026;46:501576. doi:10.1016/j.nefroe.2026.501576' },
    { num: 50, text: 'Stoffel NU, et al. Iron absorption from oral iron supplements given on consecutive versus alternate days. Lancet Haematol. 2017;4:e524-e533. doi:10.1016/S2352-3026(17)30182-5' },
    { num: 51, text: 'Powers JM, et al. Effect of low-dose ferrous sulfate vs iron polysaccharide complex on hemoglobin concentration in young children with nutritional iron-deficiency anemia (BESTIRON). JAMA. 2017;317:2297-2304. doi:10.1001/jama.2017.6846' },
    { num: 52, text: 'Abib A, et al. What to do when you can’t transfuse: update on optimizing outcomes for Jehovah’s Witness patients. Hematol Rep. 2026;18:69. doi:10.3390/hematolrep18050069' },
    { num: 53, text: `Retacrit (epoetin alfa-epbx) prescribing information. DailyMed. ${DM}3af26b0d-8ad0-44e1-a538-8bdb5ab39374` },
    { num: 54, text: 'Carson JL, et al. Mortality and morbidity in patients with very low postoperative Hb levels who decline blood transfusion. Transfusion. 2002;42:812-818. doi:10.1046/j.1537-2995.2002.00123.x' },
    { num: 55, text: 'Koch TA, Myers J, Goodnough LT. Intravenous iron therapy in patients with iron deficiency anemia: dosing considerations. Anemia. 2015;2015:763576. doi:10.1155/2015/763576' },
];
