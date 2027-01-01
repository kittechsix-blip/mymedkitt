import"./shared-bhdkw3cb.js";var n=[{text:"Get the smear and clotting tests the same day",nodeId:"leuk-smear"},{text:"Possible APL: start ATRA now and correct the clotting",nodeId:"leuk-apl"},{text:"Chest film before lying flat or sedating",nodeId:"leuk-mediastinal"},{text:"No steroid before biopsy unless hematology asks",nodeId:"leuk-nodes"}],e=[{id:"leuk-start",type:"info",module:1,title:"New Leukemia or Lymphoma",body:`[New Leukemia or Lymphoma Steps Summary](#/info/new-leukemia-lymphoma-steps)

**Act now**

• Bleeding, widespread bruising or headache: think APL, [go now](#/node/leuk-apl)
• Cannot lie flat, face or arm swelling, stridor: [chest mass](#/node/leuk-mediastinal). Do not sedate
• Fever: [Febrile Neutropenia](#/tree/febrile-neutropenia)
• Hypoxia or confusion with a very high white count: [Leukostasis](#/tree/oncological-emergencies/node/onc-leuko-recognize)
• Back pain with leg weakness or bladder change: [Cord Compression](#/tree/oncological-emergencies/node/onc-mscc-recognize)

Call hematology early. Blasts on a smear is a phone call now, not a morning message.`,citation:[1],next:"leuk-smear",summary:"Look for bleeding, chest mass, fever and leukostasis first",safetyLevel:"critical"},{id:"leuk-smear",type:"info",module:1,title:"Same-Day Tests",body:`**Send today**

1. CBC with differential and a smear read by a person
2. PT, aPTT, fibrinogen, D-dimer: [DIC Score](#/calculator/dic-isth-score)
3. Potassium, phosphate, calcium, uric acid, creatinine, LDH: [Tumor Lysis](#/calculator/tls-cairo-bishop)
4. Type and screen, liver tests, blood cultures if febrile
5. Pregnancy test
6. Chest film

**For pathology** send your history, exam findings and the smear with the sample. Diagnosis needs morphology, flow cytometry, karyotype and often molecular tests. [2] Ask hematology which tubes to draw.`,citation:[2],next:"leuk-picture",summary:"Smear, clotting tests, tumor lysis labs and a chest film today"},{id:"leuk-picture",type:"question",module:2,title:"What Is the Picture?",body:"Start with the most dangerous. If more than one fits, take the highest on this list.",citation:[1],options:[{label:"Possible APL",description:"Bleeding, low fibrinogen, or promyelocytes on the smear",next:"leuk-apl",urgency:"critical"},{label:"Chest mass or orthopnea",next:"leuk-mediastinal",urgency:"critical"},{label:"Blasts or a very abnormal count",next:"leuk-blasts",urgency:"urgent"},{label:"Child with unexplained symptoms",next:"leuk-child",urgency:"urgent"},{label:"Nodes, sweats or weight loss, counts near normal",next:"leuk-nodes"}],summary:"APL and chest mass come first"},{id:"leuk-apl",type:"info",module:3,title:"Possible APL: a Bleeding Emergency",body:`**Do these on suspicion, before genetic confirmation** [1]

1. Call hematology now
2. Start [ATRA](#/drug/atra/apl) as soon as APL is suspected [1]
3. Give fibrinogen or cryoprecipitate, platelets and plasma for the coagulopathy at once [1]
4. Recheck platelets, PT, aPTT and fibrinogen at least daily, more often if needed [1]

| Keep | Target [1] |
|---|---|
| Fibrinogen | Above 100 to 150 mg/dL |
| Platelets | Above 30 to 50 × 10⁹/L |

**Avoid** [1]

• Central line, lumbar puncture, bronchoscopy and other invasive procedures
• Leukapheresis, which can cause fatal bleeding
• Routine heparin or tranexamic acid

**Confirm** with PML-RARA testing; anti-PML staining is rapid. [1]

High white count: hematology starts cytoreduction without delay. [1] Fever, hypoxia, weight gain or infiltrates after ATRA suggest differentiation syndrome: steroids start at once, dose on the [ATRA card](#/drug/atra/apl). [1]

More on the clotting: [APL and DIC](#/tree/dic/node/dic-apl).`,citation:[1],next:"leuk-transfuse",summary:"Start ATRA on suspicion and correct fibrinogen and platelets",safetyLevel:"critical"},{id:"leuk-blasts",type:"info",module:3,title:"Blasts or a Very Abnormal Count",body:`**Check each, then call hematology**

• **Fever or low neutrophils:** cultures and antibiotics now: [Febrile Neutropenia](#/tree/febrile-neutropenia)
• **Very high white count with lung or brain symptoms:** [Leukostasis](#/tree/oncological-emergencies/node/onc-leuko-recognize). Cytoreduction is decided with hematology: [Hydroxyurea](#/drug/hydroxyurea/leukostasis)
• **High uric acid, potassium or phosphate, or a bulky tumor:** [Tumor Lysis](#/tree/oncological-emergencies/node/onc-tls-recognize)
• **Abnormal clotting tests:** rule out [APL](#/node/leuk-apl) before anything else

**Hold steroids** unless hematology asks: [why](#/node/leuk-nodes).`,citation:[1,2],next:"leuk-transfuse",summary:"Screen for fever, leukostasis, tumor lysis and clotting failure",safetyLevel:"warning"},{id:"leuk-transfuse",type:"info",module:3,title:"Transfusion Cautions",body:`**Platelets** [3]

| Situation | Transfuse below |
|---|---|
| Not bleeding, low production, on chemotherapy | 10 × 10⁹/L |
| Lumbar puncture | 20 × 10⁹/L |
| Central line at a compressible site | 10 × 10⁹/L (adults) |

APL is different: keep platelets [above 30 to 50](#/node/leuk-apl). Active bleeding is treated as bleeding, not by these triggers.

**Red cells with a very high white count:** talk to hematology first. In a laboratory model, a higher hematocrit worsened leukostasis in lymphoblastic leukemia. [4] See [Leukostasis](#/tree/oncological-emergencies/node/onc-leuko-recognize).

**Tell the blood bank** about the suspected diagnosis and ask hematology whether products need irradiation or other special handling.`,citation:[3,4],next:"leuk-dispo",summary:"Transfuse to the trigger, and ask before red cells with a high count",safetyLevel:"warning"},{id:"leuk-mediastinal",type:"info",module:3,title:"Chest Mass",body:`**Chest film before lying flat or sedating.** CT only if the patient can tolerate the position.

**High risk for anesthesia complications** (118 children) [5]

• Orthopnea
• Upper body swelling
• Great vessel compression on imaging
• Main bronchus compression on imaging

Anesthesia complications occurred in 11 of 117. [5]

**Do**

• Keep the patient upright and breathing on their own
• Avoid sedation and paralysis; if unavoidable, the most senior airway doctor
• Ask for the least invasive way to get tissue: blood, marrow, effusion or a node
• Face or arm swelling: [SVC Syndrome](#/tree/oncological-emergencies/node/onc-svc-recognize)

**Steroids** may be needed for a threatened airway. That decision is made with hematology or oncology, because they can spoil the biopsy. [6]`,citation:[5,6],next:"leuk-dispo",summary:"Upright, no sedation, and get tissue the least invasive way",safetyLevel:"critical"},{id:"leuk-nodes",type:"info",module:2,title:"Nodes: Get Tissue Before Steroids",body:`**Worrying:** hard, fixed or widespread nodes, night sweats, fever, weight loss, or a persistent adult neck mass. [7]

**Biopsy** [8]

• Excisional or incisional biopsy is preferred
• Core needle when excision is not possible
• Fine needle aspiration is not enough for a first diagnosis

**Why hold steroids**

• Children given steroids before biopsy of mediastinal lymphoma: the diagnosis was delayed or impaired in 5 of 23 [6]
• Adults with diffuse large B-cell lymphoma: no lower biopsy yield in 320 patients, 48 of them on steroids [9]

So give none unless hematology asks or there is a threat to life.

Also check [HIV](#/tree/hiv), [Tuberculosis](#/tree/tuberculosis) and the full list in [Lymphadenopathy](#/tree/lymphadenopathy-hub). Infected tender node: [Lymph Node Infection](#/tree/acute-lymphadenitis).`,citation:[6,7,8,9],next:"leuk-dispo",summary:"Excisional biopsy, and no steroids before it",safetyLevel:"warning"},{id:"leuk-child",type:"info",module:2,title:"Children",body:`**Common at diagnosis** (33 studies, 3,084 children) [10]

| Finding | Frequency |
|---|---|
| Large liver | 64% |
| Large spleen | 61% |
| Pallor | 54% |
| Fever | 53% |
| Bruising | 52% |
| Limb pain | 43% |
| Large nodes | 41% |

• Limp, bone or joint pain can be the first sign: [Pediatric Arthritis](#/tree/pediatric-arthritis)
• Get a CBC, differential and smear before any steroid for unexplained joint pain
• Cough or orthopnea: [chest mass](#/node/leuk-mediastinal)
• Bleeding or abnormal clotting: [APL](#/node/leuk-apl)
• Fever with low neutrophils: [Febrile Neutropenia](#/tree/febrile-neutropenia)

Call pediatric hematology-oncology and transfer if your hospital has none.`,citation:[10],next:"leuk-dispo",summary:"Feel the abdomen, look at the skin and count the blood"},{id:"leuk-dispo",type:"question",module:4,title:"Where Does This Patient Go?",body:"Decide with hematology-oncology. Transfer early if your hospital cannot treat acute leukemia.",citation:[1],options:[{label:"Unstable, APL, leukostasis, airway or severe tumor lysis",next:"leuk-icu",urgency:"critical"},{label:"Blasts or acute leukemia, stable",next:"leuk-admit",urgency:"urgent"},{label:"Nodes only, well, normal counts and labs",next:"leuk-home"}],summary:"Blasts stay in the hospital; a well patient with nodes may go home"},{id:"leuk-icu",type:"result",module:4,title:"ICU With Hematology",body:`• Monitored transfer with blood products arranged
• Repeat clotting tests and tumor lysis labs on a set schedule
• Say APL out loud at handoff if it is on the list, and confirm [ATRA](#/node/leuk-apl) was given`,recommendation:"Admit to the ICU, or transfer to a center that treats acute leukemia.",citation:[1],confidence:"recommended"},{id:"leuk-admit",type:"result",module:4,title:"Admit to Hematology-Oncology",body:`• Repeat CBC, clotting tests and tumor lysis labs
• Fever plan written: [Febrile Neutropenia](#/tree/febrile-neutropenia)
• Tumor lysis prevention chosen with hematology: [Treatment](#/tree/oncological-emergencies/node/onc-tls-treat)
• No steroids unless hematology orders them`,recommendation:"Admit every new patient with blasts or suspected acute leukemia.",citation:[1,2],confidence:"recommended"},{id:"leuk-home",type:"result",module:4,title:"Home With Biopsy Booked",body:`**Only if all are true**

• Normal or near-normal counts with no blasts
• Clotting and tumor lysis labs normal
• No chest mass with symptoms, no fever needing workup
• A named doctor and a date for the [biopsy](#/node/leuk-nodes) or clinic visit

**Return now** for bleeding, bruising, fever, breathlessness, trouble lying flat, face swelling, leg weakness or confusion.

No steroids on the discharge prescription.`,recommendation:"Discharge only with biopsy and follow-up booked, and no steroids.",citation:[7,8],confidence:"recommended"}],t=e.length,o=["Assess","Identify","Treat","Disposition"],i=[{num:1,text:"Sanz MA, Fenaux P, Tallman MS, et al. Management of acute promyelocytic leukemia: updated recommendations from an expert panel of the European LeukemiaNet. Blood. 2019;133(15):1630-1643. https://pmc.ncbi.nlm.nih.gov/articles/PMC6509567/"},{num:2,text:"Arber DA, Borowitz MJ, Cessna M, et al. Initial diagnostic workup of acute leukemia: guideline from the College of American Pathologists and the American Society of Hematology. Arch Pathol Lab Med. 2017;141(10):1342-1393. https://pubmed.ncbi.nlm.nih.gov/28225303/"},{num:3,text:"Metcalf RA, Nahirniak S, Guyatt G, et al. Platelet transfusion: 2025 AABB and ICTMG international clinical practice guidelines. JAMA. 2025;334(7):606-617. https://pubmed.ncbi.nlm.nih.gov/40440268/"},{num:4,text:"Musick JO, Williams EK, Fibben KS, et al. Redefining hyperviscosity in acute leukemia: potential implications for red cell transfusions in the microvasculature. Am J Hematol. 2024;99(6):1103-1107. https://pubmed.ncbi.nlm.nih.gov/38572662/"},{num:5,text:"Anghelescu DL, Burgoyne LL, Liu T, et al. Clinical and diagnostic imaging findings predict anesthetic complications in children presenting with malignant mediastinal masses. Paediatr Anaesth. 2007;17(11):1090-1098. https://pubmed.ncbi.nlm.nih.gov/17897276/"},{num:6,text:"Borenstein SH, Gerstle T, Malkin D, Thorner P, Filler RM. The effects of prebiopsy corticosteroid treatment on the diagnosis of mediastinal lymphoma. J Pediatr Surg. 2000;35(6):973-976. https://pubmed.ncbi.nlm.nih.gov/10873047/"},{num:7,text:"Pynnonen MA, Gillespie MB, Roman B, et al. Clinical practice guideline: evaluation of the neck mass in adults. Otolaryngol Head Neck Surg. 2017;157(2 Suppl):S1-S30. https://pubmed.ncbi.nlm.nih.gov/28891406/"},{num:8,text:"Cheson BD, Fisher RI, Barrington SF, et al. Recommendations for initial evaluation, staging, and response assessment of Hodgkin and non-Hodgkin lymphoma: the Lugano classification. J Clin Oncol. 2014;32(27):3059-3068. https://pmc.ncbi.nlm.nih.gov/articles/PMC4979083/"},{num:9,text:"Madireddy S, Pou S, Mandi K, et al. Prebiopsy steroids and diagnostic yield in patients with diffuse large B-cell lymphoma. JAMA Netw Open. 2025;8(12):e2548617. https://pubmed.ncbi.nlm.nih.gov/41379445/"},{num:10,text:"Clarke RT, Van den Bruel A, Bankhead C, et al. Clinical presentation of childhood leukaemia: a systematic review and meta-analysis. Arch Dis Child. 2016;101(10):894-901. https://pubmed.ncbi.nlm.nih.gov/27647842/"}];export{t as NEW_LEUKEMIA_LYMPHOMA_NODE_COUNT,e as NEW_LEUKEMIA_LYMPHOMA_NODES,o as NEW_LEUKEMIA_LYMPHOMA_MODULE_LABELS,n as NEW_LEUKEMIA_LYMPHOMA_CRITICAL_ACTIONS,i as NEW_LEUKEMIA_LYMPHOMA_CITATIONS};
