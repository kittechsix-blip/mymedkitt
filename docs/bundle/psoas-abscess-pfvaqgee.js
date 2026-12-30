import"./shared-ak41wf4b.js";var i=[{text:"Shock, crepitus or rapid spread: call surgery for necrotizing infection",nodeId:"psoas-nsti"},{text:"Two sets of blood cultures before antibiotics",nodeId:"psoas-abx"},{text:"Image with CT or MRI; the psoas sign is usually absent",nodeId:"psoas-imaging"},{text:"Drain pus and find the source",nodeId:"psoas-drain"}],e=[{id:"psoas-start",type:"info",module:1,title:"Psoas Abscess & Pyomyositis",body:`[Psoas Abscess & Pyomyositis Steps Summary](#/info/psoas-abscess-steps)

**Think of it** with fever plus back, flank, hip, groin or deep muscle pain.

• In 176 emergency department patients, flank or back pain was present in 74% and fever in 55%. Fever, pain and limp together: only 26% [2]
• The psoas sign (pain on passive hip extension) was positive in only 7% in one series. A negative sign does not rule it out [5]
• Deep pyomyositis may not be fluctuant: the muscle can feel firm and woody [1]

**Risk:** diabetes, HIV, injection drug use, bloodstream or urinary infection, recent spine procedure, bowel disease. [1][7]

**First minutes:** vital signs, lactate, two sets of blood cultures, blood count, ESR, CRP, creatinine, glucose, INR, pain control. Septic: [Sepsis](#/tree/sepsis).`,citation:[1,2,5,7],next:"psoas-triage",summary:"Fever with back, flank or hip pain: the psoas sign is often absent",safetyLevel:"warning"},{id:"psoas-triage",type:"question",module:1,title:"Is there a more urgent problem?",body:"Check these before imaging the muscle.",citation:[1,3,7],options:[{label:"Shock with crepitus, bullae, skin necrosis or rapid spread",next:"psoas-nsti",urgency:"critical"},{label:"New weakness, numbness or bladder trouble",next:"psoas-spine",urgency:"critical"},{label:"Anticoagulant, hemophilia or a sudden fall in hemoglobin",next:"psoas-bleed",urgency:"urgent"},{label:"None of these",next:"psoas-imaging"}],summary:"Rule out necrotizing infection, cord compression and bleeding"},{id:"psoas-nsti",type:"result",module:1,title:"Treat as Necrotizing Infection",body:`Open [Necrotizing Fasciitis](#/tree/necrotizing-fasciitis) now. Surgery should not wait for imaging when the exam is convincing. [1]

A gas-forming psoas abscess often needs aggressive drainage and went with longer admissions. [2]`,recommendation:"Call surgery now, start broad-spectrum antibiotics and resuscitate.",citation:[1,2],confidence:"definitive",safetyLevel:"critical"},{id:"psoas-spine",type:"result",module:1,title:"Neurologic Deficit: Image the Spine Now",body:`Emergency MRI of the spine and spine surgery call: [Spinal Epidural Abscess](#/tree/spinal-epidural-abscess). [7]

With neurologic compromise, the guideline advises immediate surgery and empiric antibiotics. Draw blood cultures first. [7]

In one series, 44% of secondary psoas abscesses had an epidural abscess. [3]`,recommendation:"Emergency spine MRI, spine surgery consultation, blood cultures and empiric antibiotics.",citation:[3,7],confidence:"definitive",safetyLevel:"critical"},{id:"psoas-bleed",type:"result",module:1,title:"Bleeding Into the Muscle",body:`• Hemophilia: factor targets and doses are in [Iliopsoas hemorrhage](#/tree/hemophilia/node/hemo-iliopsoas)
• On an anticoagulant: [Anticoagulation Reversal](#/tree/anticoag-reversal)
• CT shows the collection and its size
• Check femoral nerve function

Fever with a known hematoma: consider an infected collection and come back to [imaging](#/node/psoas-imaging).`,recommendation:"Treat as a muscle hematoma: correct the coagulation problem and follow hemoglobin and the femoral nerve.",citation:[2],confidence:"consider",safetyLevel:"warning"},{id:"psoas-imaging",type:"info",module:2,title:"CT or MRI",body:`| Question | Study |
|---|---|
| Psoas or iliacus collection | CT abdomen and pelvis with IV contrast |
| Pyomyositis | MRI, the recommended test |
| Spine as the source | MRI of the spine |
| Superficial muscle | Ultrasound can help |

• CT is the usual first test for psoas abscess and also guides drainage [3]
• Pyomyositis: MRI shows muscle inflammation and abscess best; CT is useful if MRI cannot be done, with less detail [1]
• Look for rim enhancement, gas, septations, bone or disc change, bowel and kidney disease [2]

A normal hip film does not exclude it.`,citation:[1,2,3],next:"psoas-find",summary:"CT with contrast for psoas; MRI for muscle and spine"},{id:"psoas-find",type:"question",module:2,title:"What did imaging show?",body:"Choose the closest fit.",citation:[1,2],options:[{label:"Psoas or iliacus abscess",next:"psoas-abx",urgency:"urgent"},{label:"Infection in another muscle (pyomyositis)",next:"psoas-pyo",urgency:"urgent"},{label:"Hematoma",next:"psoas-bleed"},{label:"No collection and no muscle inflammation",next:"psoas-neg"}],summary:"Abscess, pyomyositis, blood or neither"},{id:"psoas-neg",type:"result",module:2,title:"No Muscle Infection on Imaging",body:`Look elsewhere for the pain and fever:

• Hip joint: [Septic Arthritis](#/tree/septic-arthritis)
• Spine: [Spinal Epidural Abscess](#/tree/spinal-epidural-abscess)
• Kidney, appendix, bowel, aorta and pelvis on the same CT

Early disease can be missed. If suspicion stays high after a CT, get an MRI. [1]`,recommendation:"Work up another source; get an MRI if muscle or spine infection is still suspected.",citation:[1],confidence:"consider"},{id:"psoas-pyo",type:"info",module:3,title:"Pyomyositis",body:`**Pus within a muscle, mostly from *Staphylococcus aureus*** (about 90%). Group A strep, pneumococcus and gram-negative rods are less common. [1]

• Blood cultures are positive in only 5% to 30% [1]
• CK is often normal with a single site [1]
• Look for other sites: bone, joint, venous clot [1]
• Children: fever, painful limp and local pain; iliopsoas, obturator and gluteal muscles lead. MRSA carried more complications [9]

**Drain pus early.** Blood and abscess cultures. [1]

**Course:** 2 to 3 weeks. IV first; oral once improved if bacteremia cleared promptly and there is no endocarditis or metastatic abscess. [1]`,citation:[1,9],next:"psoas-abx",summary:"Cover MRSA, culture, drain early, 2 to 3 weeks"},{id:"psoas-abx",type:"info",module:3,title:"Antibiotics",body:`**Two sets of blood cultures first.** [1][7]

| Patient | Empiric choice |
|---|---|
| All | [Vancomycin](#/drug/vancomycin/sepsis-mrsa-coverage) |
| Immunocompromised, comorbid, open trauma, or bowel or urinary source | Add gram-negative cover: [Piperacillin-tazobactam](#/drug/piperacillin-tazobactam/sepsis-empiric) |
| Culture shows MSSA | Change to Cefazolin or an antistaphylococcal penicillin |

Ampicillin-sulbactam or a carbapenem are the other guideline partners for vancomycin. [1]

**When to start** [7]

• Sepsis, instability or neurologic deficit: now, after cultures
• Stable, normal neuro exam, spine infection suspected: the vertebral osteomyelitis guideline suggests holding antibiotics until blood cultures or a biopsy name the organism

In 176 patients with iliopsoas abscess, gram-positive cocci led and MRSA was 27% of *S. aureus* blood isolates. Bowel and urinary sources brought gram-negative rods. [2]`,citation:[1,2,7],next:"psoas-drain",summary:"Cultures, then vancomycin; add gram-negative cover for gut or urine"},{id:"psoas-drain",type:"info",module:3,title:"Drain",body:`**Antibiotics plus drainage is the usual treatment.** Call interventional radiology for CT-guided drainage, or surgery. Send pus for Gram stain and culture. [2]

**Favors surgery or early drainage** [2][6]

• Gas, loculations or a large collection
• Bowel or retroperitoneal disease to repair
• Dialysis or immune compromise
• Cervical or thoracic vertebral osteomyelitis, or another musculoskeletal infection

**Small collections:** in 63 patients with bloodstream-spread abscess first treated with antibiotics alone, none shorter than 5 cm failed. This is one retrospective study; decide with radiology and follow closely. [6]

Pyomyositis with pus: drain early. [1]`,citation:[1,2,6],next:"psoas-source",summary:"Ask radiology or surgery to drain; send the pus for culture"},{id:"psoas-source",type:"info",module:3,title:"Find the Source",body:`**Most psoas abscesses spread from something next door.** Secondary cases were 72% in two series. [2][3] In a Hong Kong series, fever was present at presentation in only 41% of community cases. [4]

| Source | Look with |
|---|---|
| Vertebra or disc (commonest) | Spine MRI, neuro exam |
| Bowel (including Crohn disease) | CT, surgical review |
| Kidney and urinary tract | Urinalysis, culture, CT |
| Heart valve | Echocardiogram, murmur, bacteremia |
| Hip joint | Exam, ultrasound, aspiration |
| Tuberculosis | Exposure history, IGRA, chest film, mycobacterial culture |

• Spine source: usually 6 weeks of antibiotics [7]
• Tuberculosis was the leading cause in a North Indian series; send mycobacterial testing for risk or slow illness [7][8]
• Before any change to oral antibiotics, make sure there is no endocarditis or metastatic abscess: [Endocarditis](#/tree/infectious-endocarditis) [1]`,citation:[1,2,3,4,7,8],next:"psoas-dispo",summary:"Look at spine, bowel, kidney, heart and TB risk"},{id:"psoas-dispo",type:"result",module:4,title:"Admit",body:`**ICU** for septic shock or a failing organ. In one series, age over 65, heart failure, low platelets and septic shock predicted death. [2]

**Consult** interventional radiology or surgery for drainage, infectious disease, and spine surgery if the spine is involved.

**Follow:** cultures, repeat blood cultures until clear, and repeat imaging if bacteremia persists or fever returns. [1]

Transfer if drainage or spine surgery is not available.`,recommendation:"Admit every psoas abscess and any pyomyositis that needs IV antibiotics or drainage.",citation:[1,2],confidence:"recommended",safetyLevel:"warning",treatment:{firstLine:{drug:"Vancomycin",dose:"Weight-based loading dose, then level-guided",route:"IV",frequency:"By kidney function",duration:"Pyomyositis 2 to 3 weeks; spine source usually 6 weeks",notes:"Load 25 to 30 mg/kg, then 15 to 20 mg/kg every 8 to 12 hours, adjusted for kidney function. Narrow to cultures. [Dosing](#/drug/vancomycin/sepsis-mrsa-coverage)"},alternative:{drug:"Add piperacillin-tazobactam",dose:"4.5 g",route:"IV",frequency:"By kidney function",duration:"Until cultures allow narrowing",notes:"For immune compromise, comorbidity, open trauma, or a bowel or urinary source. Load over 30 minutes, then every 6 hours, each dose over 4 hours. Ask about penicillin allergy. [Dosing](#/drug/piperacillin-tazobactam/sepsis-empiric)"},monitoring:"Vital signs, neuro exam, hemoglobin, creatinine, vancomycin levels and repeat blood cultures."}}],s=e.length,o=["Danger","Image","Treat","Disposition"],n=[{num:1,text:"Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America (Pyomyositis). Clin Infect Dis. 2014;59(2):147-159. https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"},{num:2,text:"Lee YC, Li JJ, Hsiao CH, Yen CC. Clinical characteristics and in-hospital outcomes in patients with iliopsoas abscess: a multicenter study. J Clin Med. 2023;12(8):2760. https://pubmed.ncbi.nlm.nih.gov/37109097/"},{num:3,text:"Sato T, Kudo D, Kushimoto S. Epidemiological features and outcomes of patients with psoas abscess: a retrospective cohort study. Ann Med Surg (Lond). 2021;62:114-118. https://pubmed.ncbi.nlm.nih.gov/33520205/"},{num:4,text:"Wong OF, Ho PL, Lam SK. Retrospective review of clinical presentations, microbiology, and outcomes of patients with psoas abscess. Hong Kong Med J. 2013;19(5):416-423. https://pubmed.ncbi.nlm.nih.gov/23603777/"},{num:5,text:"Thai KL, Pham NH, Nguyen TT, Tran-Ngoc N, et al. Clinical characteristics and factors associated with in-hospital mortality in psoas abscess: a retrospective cohort study from Vietnam. BMC Infect Dis. 2026;26. https://pubmed.ncbi.nlm.nih.gov/42001027/"},{num:6,text:"Shoji H, Ohashi M, Yajiri Y, et al. Indication for drainage for a hematogenous iliopsoas abscess: analysis of patients initially treated without drainage. J Orthop Sci. 2021;26(6):1130-1134. https://pubmed.ncbi.nlm.nih.gov/33317896/"},{num:7,text:"Berbari EF, Kanj SS, Kowalski TJ, et al. 2015 Infectious Diseases Society of America clinical practice guidelines for the diagnosis and treatment of native vertebral osteomyelitis in adults. Clin Infect Dis. 2015;61(6):e26-e46. https://www.idsociety.org/practice-guideline/vertebral-osteomyelitis/"},{num:8,text:"Thakral A, Prasad D, Katyal S, Kumar A. Characteristics and outcomes of psoas abscess: experience from a tertiary care center in North India. Cureus. 2022;14(1):e21358. https://pubmed.ncbi.nlm.nih.gov/35198272/"},{num:9,text:"Vij N, Ranade AS, Kang P, Belthur MV. Primary bacterial pyomyositis in children: a systematic review. J Pediatr Orthop. 2021;41(9):e849-e854. https://pubmed.ncbi.nlm.nih.gov/34411048/"}];export{s as PSOAS_ABSCESS_NODE_COUNT,e as PSOAS_ABSCESS_NODES,o as PSOAS_ABSCESS_MODULE_LABELS,i as PSOAS_ABSCESS_CRITICAL_ACTIONS,n as PSOAS_ABSCESS_CITATIONS};
