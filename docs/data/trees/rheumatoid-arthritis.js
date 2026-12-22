export const RHEUMATOID_ARTHRITIS_NODES = [
    {
        id: "ra-start",
        summary: "Treat sepsis immediately. Protect the neck with stridor or cord signs. Screen for infection before flare steroids.",
        type: "question",
        module: 1,
        title: "Rheumatoid arthritis · what changed?",
        body: "**Unstable?** Resuscitate now. Treat suspected [sepsis](#/tree/sepsis) immediately. Stridor or cord signs need a neutral neck and expert help now.\n\n**Before steroids** ask which joint is different, last immune therapy and usual steroid dose. Fever and CRP may be muted.\n\n[Red flags](#/info/ra-steps) · [Variants](#/info/ra-patterns) · [Children](#/tree/pediatric-arthritis)",
        citation: [
            1,
            2,
            4,
            9,
            12
        ],
        options: [
            {
                label: "Hot joint or infection possible",
                next: "ra-hot"
            },
            {
                label: "Airway, neck, eye, chest or ischemia",
                next: "ra-organ"
            },
            {
                label: "Drug reaction or dosing error",
                next: "ra-tox"
            },
            {
                label: "New or uncertain inflammatory arthritis",
                next: "ra-new"
            },
            {
                label: "Established RA · possible flare",
                next: "ra-flare"
            }
        ]
    },
    {
        id: "ra-hot",
        summary: "Sepsis → immediate antibiotics. Stable without sepsis → sample the joint before antibiotics. Call orthopedics early.",
        type: "question",
        module: 1,
        title: "Infection can look like a flare",
        body: "A newly dominant joint, marked pain on passive movement, bacteremia risk or systemic decline warrants urgent evaluation even with several painful joints. Examine skin, wounds, recent injections and implants.\n\n**Shock or suspected sepsis** → cultures if immediately feasible, prompt IV antibiotics and resuscitation. Never wait for a tap. Involve orthopedics early.",
        citation: [
            2,
            3,
            12
        ],
        options: [
            {
                label: "Native joint · possible infection",
                next: "ra-tap"
            },
            {
                label: "Prosthetic joint or hardware",
                next: "ra-implant"
            },
            {
                label: "Systemic illness or neutropenia",
                next: "ra-fever"
            }
        ]
    },
    {
        id: "ra-tap",
        type: "result",
        module: 1,
        title: "Native joint · sample promptly",
        body: "If stable without sepsis, aspirate before antibiotics. Use ultrasound for a small or deep effusion. If sampling stalls, escalate now to orthopedics or radiology and reassess antibiotic timing.\n\n| Sample | What to send |\n|---|---|\n| Joint fluid | Culture first, then cell count with differential, crystals and Gram stain |\n| Blood | Two culture sets for fever or suspected bacteremia |\n\nA negative stain, crystals or low synovial WBC cannot clear infection, especially on immunosuppression.\n\nAfter sampling, start empiric IV therapy for suspected infection per [Septic Arthritis](#/tree/septic-arthritis) and local resistance risks. Arrange urgent drainage. Do not inject steroid.",
        citation: [
            2
        ],
        recommendation: "Admit or transfer for suspected septic arthritis. Assign responsibility for all pending cultures.",
        confidence: "recommended",
        safetyLevel: "critical"
    },
    {
        id: "ra-implant",
        type: "result",
        module: 1,
        title: "Painful prosthesis · call orthopedics",
        body: "Ask when implanted, recent antibiotics, prior infection, drainage and change in function. Examine for sinus tract or dehiscence. Obtain radiographs, CBC, CRP/ESR and blood cultures for systemic illness or acute onset.\n\nCoordinate sterile aspiration and deep cultures with the implant team before antibiotics if clinically stable. Avoid superficial swab-directed therapy and native-joint WBC cutoffs. In sepsis start antibiotics immediately.",
        citation: [
            2,
            16
        ],
        recommendation: "Obtain an urgent orthopedic plan and admit or transfer for acute suspected infection.",
        confidence: "recommended",
        safetyLevel: "critical"
    },
    {
        id: "ra-fever",
        type: "result",
        module: 1,
        title: "Fever, hypothermia or unexplained decline",
        body: "Check perfusion, oxygenation, CBC with differential and ANC, renal and liver tests. Culture blood and suspected sites, check lactate if sepsis is possible and image for a source. Look for pneumonia, zoster, joint infection and line infection.\n\n**Fever with severe neutropenia or clinical sepsis** → immediate broad IV therapy with antipseudomonal coverage for febrile neutropenia under local protocol. Do not wait for results.\n\nLongstanding erosive RA + neutropenia suggests Felty syndrome even without palpable splenomegaly. Also investigate drug suppression, infection and large granular lymphocytic leukemia.",
        citation: [
            3,
            6,
            12,
            17,
            18
        ],
        recommendation: "Admit high-risk or neutropenic patients. Involve hematology and rheumatology. Review biologic and JAK holds and preserve needed steroid coverage.",
        confidence: "recommended",
        safetyLevel: "critical"
    },
    {
        id: "ra-organ",
        summary: "Stridor or cord signs → neutral neck and immediate expert help. Assess infection and vascular causes in parallel.",
        type: "question",
        module: 2,
        title: "Which organ is at risk?",
        body: "Prioritize airway, breathing and circulation. Evaluate infection and vascular causes in parallel. An RA history alone cannot establish an inflammatory cause.",
        citation: [
            3,
            4,
            5,
            6
        ],
        options: [
            {
                label: "Stridor, voice change or dysphagia",
                next: "ra-airway"
            },
            {
                label: "Neck pain, gait change or weakness",
                next: "ra-cord"
            },
            {
                label: "Painful red eye or vision change",
                next: "ra-eye"
            },
            {
                label: "Dyspnea, hypoxia or chest pain",
                next: "ra-chest"
            },
            {
                label: "Purpura, foot drop or ischemic digit",
                next: "ra-vascular"
            },
            {
                label: "Fever or neutropenia",
                next: "ra-fever"
            }
        ]
    },
    {
        id: "ra-airway",
        type: "result",
        module: 2,
        title: "Stridor · anticipate a difficult airway",
        body: "Hoarseness, painful swallowing and stridor can reflect cricoarytenoid inflammation with vocal cord fixation. Consider anaphylaxis, deep neck infection and other obstruction simultaneously.\n\nOxygenate, monitor and call anesthesia and ENT immediately. Minimize neck motion and prepare emergency front-of-neck access. If stable, flexible laryngoscopy can define narrowing. An expert awake technique with a smaller tube may be needed. Do not delay rescue for imaging.",
        citation: [
            4
        ],
        recommendation: "Monitored admission for threatened obstruction. Plan extubation with the airway team because swelling can recur.",
        confidence: "recommended",
        safetyLevel: "critical"
    },
    {
        id: "ra-cord",
        type: "result",
        module: 2,
        title: "Protect C1–C2",
        body: "Occipital pain, hand clumsiness, hyperreflexia, gait change, sphincter symptoms or electric shocks with movement raise concern for atlantoaxial instability, pannus or subaxial disease. Instability can be silent.\n\nSupport the neck in a tolerated neutral position. Avoid provocative flexion, extension and forced airway positioning. Document motor, sensory and long tract findings. Consider epidural infection and trauma.\n\n**Suspected myelopathy** → immediate spine call and urgent cervical MRI. CT defines fracture or bony alignment but cannot exclude cord compression.",
        citation: [
            1,
            4
        ],
        recommendation: "Admit or transfer for suspected instability or cord compromise. Alert the airway team before sedation.",
        confidence: "recommended",
        safetyLevel: "critical"
    },
    {
        id: "ra-eye",
        type: "result",
        module: 2,
        title: "Deep pain or corneal change threatens vision",
        body: "Check acuity in each eye, pupils, fields and ocular motility. Examine with slit lamp and fluorescein when safe. Deep boring pain or pain with movement suggests scleritis. Peripheral crescentic ulceration or thinning suggests corneal melt. Severe thinning may be painless.\n\nConsider microbial keratitis, uveitis and angle closure. If perforation possible, shield without pressure and avoid tonometry. Avoid empiric steroid drops before ophthalmic assessment.",
        citation: [
            5,
            6
        ],
        recommendation: "Immediate ophthalmology for visual change, severe pain, suspected scleritis or corneal involvement. Transfer if unavailable.",
        confidence: "recommended",
        safetyLevel: "critical"
    },
    {
        id: "ra-chest",
        type: "result",
        module: 2,
        title: "Hypoxia or chest pain · widen the search",
        body: "Monitor, support oxygenation and obtain ECG, chest imaging and targeted labs. Assess ACS, pulmonary embolism, pneumothorax, bacterial or opportunistic pneumonia and pericarditis with tamponade. Use troponin, bedside echo and PE imaging as indicated.\n\nDry cough, crackles and desaturation can reflect RA interstitial lung disease, drug pneumonitis or Pneumocystis. Review methotrexate, steroid burden and recent therapy. CT and microbiologic evaluation may be needed despite a bland film.\n\nHold suspected offending therapy and consult pulmonary and infectious diseases before escalating immunosuppression when feasible.",
        citation: [
            3,
            6,
            7,
            9,
            19
        ],
        recommendation: "Admit for new hypoxia, progression or suspected serious pulmonary toxicity. Treat suspected sepsis promptly.",
        confidence: "recommended",
        safetyLevel: "critical"
    },
    {
        id: "ra-vascular",
        type: "result",
        module: 2,
        title: "Ischemia, ulcers or asymmetric nerve loss",
        body: "Examine pulses, temperature, capillary refill, skin and individual nerve territories. A painful blue digit or pulseless limb needs emergency vascular review. Acute focal deficits also require stroke assessment.\n\nPainful asymmetric neuropathy, wrist or foot drop, palpable purpura and deep ulcers suggest rheumatoid vasculitis. Evaluate emboli, endocarditis, thrombosis and infection. Check CBC, kidney function, urine sediment and inflammatory markers. Culture if infection possible and pursue vascular imaging as indicated.",
        citation: [
            3,
            6,
            19
        ],
        recommendation: "Admit for threatened tissue, acute motor deficit or systemic disease. Coordinate rheumatology and organ specialists urgently.",
        confidence: "recommended",
        safetyLevel: "critical"
    },
    {
        id: "ra-tox",
        summary: "Stop a culprit infusion. Treat anaphylaxis immediately. Methotrexate taken daily for RA needs Poison Control now.",
        type: "question",
        module: 3,
        title: "Which medication signal?",
        body: "Verify generic name, formulation, last dose, schedule, recent antibiotics, kidney function and pregnancy possibility. Review [conventional DMARDs](#/info/ra-dmards) and [biologics / JAK](#/info/ra-advanced).\n\n**Anaphylaxis** needs immediate emergency treatment. Stop an active culprit infusion. For suspected overdose contact Poison Control now (US 1-800-222-1222).",
        citation: [
            8,
            9,
            10,
            11,
            12,
            19
        ],
        options: [
            {
                label: "Methotrexate error, ulcers or cytopenias",
                next: "ra-mtx"
            },
            {
                label: "Fever or infection on immune therapy",
                next: "ra-fever"
            },
            {
                label: "Abdominal pain, clot, rash or steroid interruption",
                next: "ra-other"
            },
            {
                label: "New respiratory symptoms",
                next: "ra-chest"
            }
        ]
    },
    {
        id: "ra-mtx",
        type: "result",
        module: 3,
        title: "Methotrexate · daily instead of weekly?",
        body: "**Stop methotrexate and call toxicology now**, even if initially well after repeated dosing. Verify tablet strength, total doses and dates. Ask about dehydration, renal decline and trimethoprim-sulfamethoxazole.\n\nLook for stomatitis, diarrhea, bruising, bleeding, fever and dyspnea. Check serial CBC with differential, creatinine, electrolytes and hepatic tests. Treat febrile neutropenia immediately. A low or undetectable level does not exclude low-dose toxicity.\n\nDiscuss immediate folinic acid rescue with toxicology. Routine folic acid is inadequate rescue. Pregnancy exposure warrants urgent obstetric and teratology input.",
        citation: [
            9,
            10,
            11,
            17
        ],
        recommendation: "Admit symptomatic or repeated dosing errors for monitored care and serial counts. Clear any exposure with Poison Control before discharge.",
        confidence: "recommended",
        safetyLevel: "critical"
    },
    {
        id: "ra-other",
        type: "result",
        module: 3,
        title: "Medication emergencies beyond infection",
        body: "**Abdominal pain on IL-6 or JAK blockade** → evaluate perforation urgently, including CT and surgical review when suspected. CRP can be misleading.\n\n**Chest pain, dyspnea, unilateral swelling or focal deficit on JAK therapy** → activate the appropriate ACS, VTE or stroke pathway. New blistering rash or mucosal injury requires immediate culprit withdrawal and emergency assessment.\n\n**Current or recent steroids + shock, vomiting or missed doses** → consider [adrenal crisis](#/tree/adrenal-insufficiency). Give parenteral stress steroids and IV fluids immediately if suspected. Treat infection concurrently.",
        citation: [
            12,
            13,
            19
        ],
        recommendation: "Admit for suspected serious toxicity. Establish a specific hold and restart plan with the prescribing team.",
        confidence: "recommended",
        safetyLevel: "critical"
    },
    {
        id: "ra-new",
        summary: "Check for boggy swelling and limited passive motion. A single hot joint needs an infection assessment first.",
        type: "question",
        module: 4,
        title: "Is there objective synovitis?",
        body: "Look for soft boggy swelling, warmth and limited motion at wrists, MCP, PIP and MTP joints. Prolonged morning stiffness and difficulty making a fist support inflammation. Early disease may be asymmetric or involve few joints.\n\nCheck skin, nails, entheses and tendon sheaths. Compare active and passive movement. New loss of finger extension can indicate tendon rupture and needs urgent hand review.\n\n[Patterns and mimics](#/info/ra-patterns) · [Focused testing](#/info/ra-workup)",
        citation: [
            1,
            3,
            14,
            15
        ],
        options: [
            {
                label: "Hot joint or infection possible",
                next: "ra-hot"
            },
            {
                label: "Persistent or recurrent swelling",
                next: "ra-refer"
            },
            {
                label: "No clear synovitis or atypical pattern",
                next: "ra-mimic"
            },
            {
                label: "Organ danger or new neurologic deficit",
                next: "ra-organ"
            }
        ]
    },
    {
        id: "ra-refer",
        summary: "Document swollen joints → refer urgently → send targeted tests without delaying review",
        type: "question",
        module: 4,
        title: "Refer while tests are pending",
        body: "Arrange urgent rheumatology for suspected persistent synovitis, especially hands or feet, multiple joints or delayed presentation. Do not wait six weeks for classification criteria.\n\nCheck RF and consider anti-CCP if RF negative. Obtain ESR/CRP, CBC, renal and liver tests as appropriate. Hand and foot films can establish a baseline but may be normal early. [Workup guide](#/info/ra-workup)\n\nDisease-modifying therapy limits structural damage. Rheumatology should select it early and reassess to remission or low activity.",
        citation: [
            1,
            3,
            8
        ],
        options: [
            {
                label: "Reassess function and disposition",
                next: "ra-dispo"
            },
            {
                label: "Hot joint or infection possible",
                next: "ra-hot"
            }
        ]
    },
    {
        id: "ra-mimic",
        summary: "A positive RF alone cannot diagnose RA. Reassess during swelling and check for skin, tendon or infectious clues.",
        type: "question",
        module: 4,
        title: "When the pattern does not fit",
        body: "DIP disease and bony enlargement suggest osteoarthritis or psoriatic disease. Dactylitis, nail pits, inflammatory back pain, recent diarrhea or urethritis redirect the differential. Abrupt attacks may be crystal related. Viral illness can mimic symmetric RA.\n\nFor episodic swelling ask for dated photos and arrange review during an attack. Document functional change and repeat the exam. Avoid labeling unexplained arthralgia as RA from a positive RF alone.\n\n[Acute monoarthritis](#/tree/acute-monoarthritis-hub) · [Variants](#/info/ra-patterns)",
        citation: [
            1,
            3,
            14,
            15
        ],
        options: [
            {
                label: "Hot joint or infection possible",
                next: "ra-hot"
            },
            {
                label: "Organ danger or new neurologic deficit",
                next: "ra-organ"
            },
            {
                label: "Reassess function and disposition",
                next: "ra-dispo"
            }
        ]
    },
    {
        id: "ra-flare",
        summary: "Screen for infection → check organ symptoms → reconcile drugs before flare treatment",
        type: "question",
        module: 4,
        title: "Does this match prior flares?",
        body: "**Pause before treatment.** New dominant joint, systemic illness, recent procedure, focal neurologic signs, dyspnea or medication errors need their own pathway. Immunosuppression can mask fever.\n\nCompare current swelling and distribution with baseline. Check adherence, missed infusions, steroid changes, pregnancy possibility, renal function and interacting drugs. Pain without synovitis may reflect damage, tendon disease or sensitization.",
        citation: [
            1,
            2,
            3,
            8
        ],
        options: [
            {
                label: "Hot joint or infection possible",
                next: "ra-hot"
            },
            {
                label: "Organ danger or new neurologic deficit",
                next: "ra-organ"
            },
            {
                label: "Drug reaction or dosing error",
                next: "ra-tox"
            },
            {
                label: "Typical inflammatory flare · threats unlikely",
                next: "ra-bridge"
            }
        ]
    },
    {
        id: "ra-bridge",
        summary: "Only for a typical flare after excluding infection and organ threats. Check renal, GI, cardiovascular and medication risks.",
        type: "question",
        module: 4,
        title: "Short-term relief · established adult RA",
        body: "Support painful joints briefly, use cold packs and encourage gentle range of motion as tolerated. Avoid prolonged immobilization.\n\n**Low-risk adult** → [naproxen](#/drug/naproxen/ra-flare) 250–500 mg PO twice daily with food, max 1,000 mg/day here. Use the lowest effective dose for the shortest time with gastroprotection per local guidance. Avoid with AKI, significant CKD, GI bleeding or ulcer, anticoagulation, heart failure, high CV risk, NSAID reaction, pregnancy or another NSAID. Check methotrexate interactions.\n\n**Disabling flare despite this or NSAID unsuitable** → after excluding infection, discuss a short oral glucocorticoid bridge or targeted joint injection with the treating team. Account for baseline steroids, diabetes, psychiatric effects and infection risk. Avoid stacking steroids and NSAIDs. [Dose context](#/info/ra-dmards)",
        citation: [
            1,
            8,
            11,
            13,
            20
        ],
        options: [
            {
                label: "Reassess function and disposition",
                next: "ra-dispo"
            },
            {
                label: "Worse or newly focal",
                next: "ra-hot"
            }
        ]
    },
    {
        id: "ra-dispo",
        type: "result",
        module: 4,
        title: "Can this patient function safely?",
        body: "**Observe, admit or transfer** for unresolved infection risk, organ threat, important toxicity, uncontrolled pain, unsafe walking or inability to manage medications or self-care.\n\n**Home only if stable** with no red flags, controlled pain, safe mobility and reliable follow-up. Document grip, transfers and gait after treatment. Reconcile the next scheduled dose and pending results. Do not abruptly stop chronic steroids.\n\nArrange prompt rheumatology contact for flare or urgent referral for new synovitis. Confirm an interim clinician and a callback plan if access is delayed.",
        citation: [
            1,
            2,
            8,
            13
        ],
        recommendation: "Return immediately for fever, one worsening joint, breathlessness, chest pain, visual symptoms, weakness, mouth ulcers, bleeding or loss of function.",
        confidence: "recommended"
    }
];
export const RHEUMATOID_ARTHRITIS_MODULE_LABELS = ['Infection', 'Organ threats', 'Drug toxicity', 'Joint care'];
export const RHEUMATOID_ARTHRITIS_CITATIONS = [
    {
        num: 1,
        text: "NICE NG100. Rheumatoid arthritis in adults, recommendations. https://www.nice.org.uk/guidance/ng100/chapter/Recommendations"
    },
    {
        num: 2,
        text: "Ravn et al. SANJO native joint guideline. https://jbji.copernicus.org/articles/8/29/2023/"
    },
    {
        num: 3,
        text: "Merck Manual Professional. Rheumatoid arthritis. https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/joint-disorders/rheumatoid-arthritis-ra"
    },
    {
        num: 4,
        text: "Perioperative and anesthetic management of patients with RA. PMC9271718"
    },
    {
        num: 5,
        text: "Inflammatory Eye Disease for Rheumatologists. PMC10461883"
    },
    {
        num: 6,
        text: "Extraarticular involvement in RA and management. PMC5642136"
    },
    {
        num: 7,
        text: "Tomographic pleuropulmonary manifestations in RA. PMC9970368"
    },
    {
        num: 8,
        text: "ACR 2021 RA treatment guideline. PMC9273041"
    },
    {
        num: 9,
        text: "Low-dose methotrexate toxicity. CMAJ. PMC6464879"
    },
    {
        num: 10,
        text: "EXTRIP. Methotrexate poisoning. PMC8993465"
    },
    {
        num: 11,
        text: "BSR pregnancy and breastfeeding guideline. PMC10070073"
    },
    {
        num: 12,
        text: "CRP during infection on tocilizumab. PMC3822052"
    },
    {
        num: 13,
        text: "ESE and Endocrine Society. Glucocorticoid-induced adrenal insufficiency. https://academic.oup.com/jcem/article/109/7/1657/7667842"
    },
    {
        num: 14,
        text: "Early rheumatoid arthritis. PMC7687323"
    },
    {
        num: 15,
        text: "Elderly-onset rheumatoid arthritis. PMC10608066"
    },
    {
        num: 16,
        text: "IDSA prosthetic joint infection guideline. https://doi.org/10.1093/cid/cis803"
    },
    {
        num: 17,
        text: "IDSA neutropenic fever guideline (oncology population, extrapolation). https://doi.org/10.1093/cid/cir073"
    },
    {
        num: 18,
        text: "Felty syndrome. https://doi.org/10.3389/fmed.2023.1238405"
    },
    {
        num: 19,
        text: "DailyMed US prescribing information. Actemra https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2e5365ff-cb2a-4b16-b2c7-e35c6bf2de13 Xeljanz https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cf74ba2f-afc5-4baa-8594-979c889a5831 Rinvoq https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2966aec7-2ef0-923c-d8ff-fe1a957bf095"
    },
    {
        num: 20,
        text: "DailyMed. Naproxen tablets. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d8726a3f-03d5-4a5a-a780-f760faaaecf3"
    }
];
