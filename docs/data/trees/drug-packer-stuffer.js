export const DRUG_PACKER_STUFFER_MODULE_LABELS = [
    "Triage",
    "Resus",
    "Imaging",
    "Consent",
    "Dispo"
];
export const DRUG_PACKER_STUFFER_CITATIONS = [
    {
        "num": 1,
        "text": "MSD Manual Professional · Body packing and stuffing https://www.msdmanuals.com/professional/special-subjects/illicit-drugs-and-intoxicants/body-packing-and-body-stuffing"
    },
    {
        "num": 2,
        "text": "RCEM · Management of suspected internal drug trafficking, 2020 (UK clinical guidance) https://rcem.ac.uk/wp-content/uploads/2021/10/Management_of_Suspected_Internal_Drug_Trafficker_December_2020.pdf"
    },
    {
        "num": 3,
        "text": "ESGE · Foreign bodies and packet retrieval, recommendation 6 https://pubmed.ncbi.nlm.nih.gov/26862844/"
    },
    {
        "num": 4,
        "text": "AHA · Life-threatening poisoning and resuscitation, 2025 https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-and-pediatric-special-circumstances-of-resuscitation"
    },
    {
        "num": 5,
        "text": "Utah Poison Control · Body stuffers only https://poisoncontrol.utah.edu/sites/g/files/zrelqx281/files/media/documents/2024/FF-BodyStuffers_042723_NEW.pdf"
    },
    {
        "num": 6,
        "text": "Chao et al. · US ED patients in custody, 2024 https://pmc.ncbi.nlm.nih.gov/articles/PMC10960077/"
    },
    {
        "num": 7,
        "text": "Merck Manual · Cocaine toxicity https://www.merckmanuals.com/professional/special-subjects/illicit-drugs-and-intoxicants/cocaine"
    },
    {
        "num": 8,
        "text": "DailyMed · Lorazepam injection, adult status https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4084fa74-9fd2-45ef-9d56-27bfa31d4e46"
    },
    {
        "num": 9,
        "text": "DailyMed · Naloxone injection https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=21d20dff-6efe-481e-a5a0-9c80ded73ca9"
    },
    {
        "num": 10,
        "text": "CT with and without oral contrast in packers and stuffers https://pubmed.ncbi.nlm.nih.gov/26065361/"
    },
    {
        "num": 11,
        "text": "Shahnazi et al. · Body Packing and Its Radiologic Manifestations, 2011 https://brieflands.com/journals/ijradiology/articles/75117"
    },
    {
        "num": 12,
        "text": "de Bakker et al. · Indications for surgery and operative techniques https://pmc.ncbi.nlm.nih.gov/articles/PMC3224221/"
    },
    {
        "num": 13,
        "text": "AACT/EAPCCT · Whole-bowel irrigation position paper https://pubmed.ncbi.nlm.nih.gov/25511637/"
    },
    {
        "num": 14,
        "text": "Austin Health · Whole bowel irrigation protocol, 2024 https://www.austin.org.au/Assets/Files/WBI%20Guideline%20V4%2012-2024.pdf"
    },
    {
        "num": 15,
        "text": "Management of Body Packers in the Emergency Department · Oil cathartics https://doi.org/10.1177/102490790501200203"
    },
    {
        "num": 16,
        "text": "ACEP · The four abilities of capacity https://www.acep.org/geriatrics/newsroom/newsroom-articles/dec2019/the-capacity-to-understand-capacity/"
    },
    {
        "num": 17,
        "text": "AMA Code of Medical Ethics · Informed consent and emergencies https://code-medical-ethics.ama-assn.org/ethics-opinions/informed-consent"
    },
    {
        "num": 18,
        "text": "Moreira et al. · Cocaine stuffing observation study https://pubmed.ncbi.nlm.nih.gov/20825819/"
    },
    {
        "num": 19,
        "text": "ACEP Toxicology Section · Asymptomatic adult opioid stuffers https://www.acep.org/toxicology/newsroom/Oct2020/passing-the-time-after-opioid-stuffing-in-asymptomatic-adults/"
    },
    {
        "num": 20,
        "text": "Prospective residual packet study in 138 cocaine packers https://pubmed.ncbi.nlm.nih.gov/23508274/"
    },
    {
        "num": 21,
        "text": "US poison-center analysis · Body stuffing outcomes, 2026 https://pubmed.ncbi.nlm.nih.gov/42720310/"
    },
    {
        "num": 22,
        "text": "US Poison Control · 1-800-222-1222 https://www.poison.org/contact-us"
    },
    {
        "num": 23,
        "text": "ASAM/AAAP · Stimulant intoxication and agitation https://pmc.ncbi.nlm.nih.gov/articles/PMC11105801/"
    }
];
export const DRUG_PACKER_STUFFER_CRITICAL_ACTIONS = [
    {
        "text": "Activate emergency surgery for a suspected leak.",
        "nodeId": "drug-packer-stuffer-start"
    },
    {
        "text": "Support ventilation and treat toxicity.",
        "nodeId": "drug-packer-stuffer-tox"
    },
    {
        "text": "Check clearance and disposition.",
        "nodeId": "drug-packer-stuffer-setting"
    }
];
export const DRUG_PACKER_STUFFER_NODES = [
    {
        "id": "drug-packer-stuffer-start",
        "module": 1,
        "title": "Drug Packer/Stuffer • Adult",
        "body": "Known packer with seizure, hyperthermia or severe agitation?\n\nCall emergency surgery, anesthesia and medical toxicology **now**. Treat as packet rupture while resuscitating. A soft abdomen cannot exclude leakage.\n\n**Severe cocaine toxicity in a packer requires emergent operative removal.**\n\n**Stimulant toxicity** → IV benzodiazepines, active cooling and IV fluids as indicated.\n\n**Hypoventilation** → ventilate immediately and give [naloxone](#/drug/naloxone). Prepare for recurrent toxicity.\n\nNPO. Defer enteral decontamination in severe toxicity. Do not delay the OR for repeat imaging or a drug screen.\n\nUS Poison Control 1-800-222-1222.",
        "citation": [
            1,
            2,
            3,
            4,
            5,
            22
        ],
        "type": "question",
        "options": [
            {
                "label": "Resuscitate now",
                "next": "drug-packer-stuffer-tox"
            },
            {
                "label": "Packer, stuffer or inserted packet?",
                "next": "drug-packer-stuffer-kind"
            },
            {
                "label": "Imaging and packet removal",
                "next": "drug-packer-stuffer-imaging"
            },
            {
                "label": "Consent or refusal in custody",
                "next": "drug-packer-stuffer-capacity"
            },
            {
                "label": "Observation and disposition",
                "next": "drug-packer-stuffer-setting"
            },
            {
                "label": "Airport case • Choose the next step",
                "next": "drug-packer-stuffer-case"
            }
        ],
        "safetyLevel": "critical",
        "calculatorLinks": [
            { "kind": "info", "id": "drug-packer-stuffer-steps", "label": "Steps summary" },
            {
                "kind": "tree",
                "id": "unknown-ingestion-hub",
                "label": "Unknown ingestion"
            }
        ]
    },
    {
        "id": "drug-packer-stuffer-kind",
        "module": 1,
        "title": "Exposure and packaging",
        "body": "Ask privately about route, timing, substances, quantity, damaged packets, co-ingestions, vomiting, stool passage, pain, prior GI surgery and coercion. Obtain a professional interpreter. Record who supplied each fact.\n\nAbdominal pain or failure to progress\n\nNew pain, vomiting, distention, obstipation, tenderness, GI bleeding or peritonitis warrants immediate surgical assessment. Consider obstruction, ischemia and perforation. Hold irrigation. Obtain contrast CT for complications if stable and it will not delay surgery.",
        "citation": [
            1,
            2,
            3,
            5,
            6
        ],
        "type": "question",
        "options": [
            {
                "label": "Unclear or mixed exposure",
                "next": "drug-packer-stuffer-kind0"
            },
            {
                "label": "Packer · planned ingestion",
                "next": "drug-packer-stuffer-kind1"
            },
            {
                "label": "Stuffer · hurried ingestion",
                "next": "drug-packer-stuffer-kind2"
            },
            {
                "label": "Insertion · rectal or vaginal",
                "next": "drug-packer-stuffer-kind3"
            }
        ]
    },
    {
        "id": "drug-packer-stuffer-kind0",
        "module": 1,
        "title": "Unclear or mixed exposure",
        "body": "Use the higher-risk pathway until quantity, route and packaging are clear. Monitor closely. Escalate immediately for toxicity or abdominal findings.",
        "citation": [
            1,
            2,
            3,
            5,
            6
        ],
        "type": "info",
        "next": "drug-packer-stuffer-imaging"
    },
    {
        "id": "drug-packer-stuffer-kind1",
        "module": 1,
        "title": "Packer · planned ingestion",
        "body": "Numerous similar, deliberately wrapped packets. Large cumulative dose. Early surgery and toxicology involvement even if initially well. Verify complete passage.",
        "citation": [
            1,
            2,
            3,
            5,
            6
        ],
        "type": "info",
        "next": "drug-packer-stuffer-imaging"
    },
    {
        "id": "drug-packer-stuffer-kind2",
        "module": 1,
        "title": "Stuffer · hurried ingestion",
        "body": "Usually fewer, poorly wrapped or loose drugs. Leakage may occur early or be delayed. Monitor for toxicity regardless of imaging. Treat the toxidrome. A stuffer does not automatically require laparotomy.",
        "citation": [
            1,
            2,
            3,
            5,
            6
        ],
        "type": "info",
        "next": "drug-packer-stuffer-imaging"
    },
    {
        "id": "drug-packer-stuffer-kind3",
        "module": 1,
        "title": "Insertion · rectal or vaginal",
        "body": "Rectal or vaginal concealment can produce systemic toxicity or local injury. Confirm clinical indication and consent. Involve surgery or gynecology for unsafe or inaccessible removal.",
        "citation": [
            1,
            2,
            3,
            5,
            6
        ],
        "type": "info",
        "next": "drug-packer-stuffer-capacity"
    },
    {
        "id": "drug-packer-stuffer-case",
        "module": 1,
        "title": "Airport case • Next step?",
        "body": "**39.1 °C** · **196/112** · **HR 148**\n\nA 29-year-old in customs custody has approximately 70 uniform packets on CT throughout the small and large bowel. After 30 minutes of agitation and sweating, he has a 40-second generalized seizure that stops after [lorazepam](#/drug/lorazepam) 4 mg IV. Pupils 7 mm, RR 24, SpO₂ 97% on room air. Abdomen soft with normal bowel sounds.\n\nSinus tachycardia, QRS 96 ms, glucose 112 mg/dL. Urine cocaine metabolites detected. More benzodiazepines, active cooling and IV fluids are underway. What comes next?",
        "citation": [
            1,
            2,
            3,
            4,
            13,
            15
        ],
        "type": "question",
        "options": [
            {
                "label": "A · NG whole-bowel irrigation",
                "next": "drug-packer-stuffer-case0"
            },
            {
                "label": "B · Charcoal every four hours",
                "next": "drug-packer-stuffer-case1"
            },
            {
                "label": "C · Observation and serial films",
                "next": "drug-packer-stuffer-case2"
            },
            {
                "label": "D · Emergent surgical removal",
                "next": "drug-packer-stuffer-case3"
            },
            {
                "label": "E · Oral mineral oil",
                "next": "drug-packer-stuffer-case4"
            }
        ]
    },
    {
        "id": "drug-packer-stuffer-case0",
        "module": 1,
        "title": "A · NG whole-bowel irrigation",
        "body": "Too slow for a toxic packer. Seizure and agitation also create aspiration risk.\n\nActivate emergency surgery now. CT establishes packet burden. Seizure, hyperthermia and adrenergic toxicity justify presuming a leak. The urine result alone cannot confirm rupture. Continue benzodiazepines and cooling through transfer to the OR.",
        "citation": [
            1,
            2,
            3,
            4,
            13,
            15
        ],
        "type": "info",
        "next": "drug-packer-stuffer-tox"
    },
    {
        "id": "drug-packer-stuffer-case1",
        "module": 1,
        "title": "B · Charcoal every four hours",
        "body": "Repeated [charcoal](#/drug/activated-charcoal) cannot stop a continuing leak and could be aspirated.\n\nActivate emergency surgery now. CT establishes packet burden. Seizure, hyperthermia and adrenergic toxicity justify presuming a leak. The urine result alone cannot confirm rupture. Continue benzodiazepines and cooling through transfer to the OR.",
        "citation": [
            1,
            2,
            3,
            4,
            13,
            15
        ],
        "type": "info",
        "next": "drug-packer-stuffer-tox"
    },
    {
        "id": "drug-packer-stuffer-case2",
        "module": 1,
        "title": "C · Observation and serial films",
        "body": "A benign abdominal exam cannot exclude catastrophic systemic poisoning.\n\nActivate emergency surgery now. CT establishes packet burden. Seizure, hyperthermia and adrenergic toxicity justify presuming a leak. The urine result alone cannot confirm rupture. Continue benzodiazepines and cooling through transfer to the OR.",
        "citation": [
            1,
            2,
            3,
            4,
            13,
            15
        ],
        "type": "info",
        "next": "drug-packer-stuffer-tox"
    },
    {
        "id": "drug-packer-stuffer-case3",
        "module": 1,
        "title": "D · Emergent surgical removal",
        "body": "Correct. Activate emergency surgery now. CT establishes packet burden. Seizure, hyperthermia and adrenergic toxicity justify presuming a leak. The urine result alone cannot confirm rupture. Continue benzodiazepines and cooling through transfer to the OR.",
        "citation": [
            1,
            2,
            3,
            4,
            13,
            15
        ],
        "type": "info",
        "next": "drug-packer-stuffer-tox"
    },
    {
        "id": "drug-packer-stuffer-case4",
        "module": 1,
        "title": "E · Oral mineral oil",
        "body": "Oil can weaken latex wrapping and increase leakage.\n\nActivate emergency surgery now. CT establishes packet burden. Seizure, hyperthermia and adrenergic toxicity justify presuming a leak. The urine result alone cannot confirm rupture. Continue benzodiazepines and cooling through transfer to the OR.",
        "citation": [
            1,
            2,
            3,
            4,
            13,
            15
        ],
        "type": "info",
        "next": "drug-packer-stuffer-tox"
    },
    {
        "id": "drug-packer-stuffer-tox",
        "module": 2,
        "title": "Resuscitation • Choose the syndrome",
        "body": "Mobilize the OR while treating toxicity\n\nSevere cocaine toxicity in a confirmed packer requires immediate operative removal. If unavailable, activate emergency transfer with critical care transport now. Continue resuscitation during transfer.\n\n**ABCs and monitoring**\n\nOxygen as indicated, suction and bag-mask ventilation ready. Establish IV access. Continuous ECG and SpO₂, waveform capnography for hypoventilation or sedation, serial BP, core temperature, glucose and mental status. Intubate for failing ventilation, loss of airway protection or refractory seizures.",
        "citation": [
            1,
            2,
            3,
            4,
            5,
            7,
            8,
            9,
            23
        ],
        "type": "question",
        "options": [
            {
                "label": "Stimulant · hot, agitated, hypertensive",
                "next": "drug-packer-stuffer-tox0"
            },
            {
                "label": "Opioid · slow or absent respirations",
                "next": "drug-packer-stuffer-tox1"
            },
            {
                "label": "Mixed or uncertain syndrome",
                "next": "drug-packer-stuffer-tox2"
            },
            {
                "label": "Seizure, cooling and cardiovascular toxicity",
                "next": "drug-packer-stuffer-complications"
            }
        ],
        "safetyLevel": "critical"
    },
    {
        "id": "drug-packer-stuffer-tox0",
        "module": 2,
        "title": "Stimulant · hot, agitated, hypertensive",
        "body": "Give escalating IV benzodiazepines to control agitation and muscle activity. Titrate promptly to calm and control of muscle activity under continuous respiratory and hemodynamic monitoring. Prepare to assist ventilation. Escalate immediately for refractory agitation, hyperthermia or seizures. Use the seizure pathway for status.",
        "citation": [
            1,
            2,
            3,
            4,
            5,
            7,
            8,
            9,
            23
        ],
        "type": "info",
        "next": "drug-packer-stuffer-complications"
    },
    {
        "id": "drug-packer-stuffer-tox1",
        "module": 2,
        "title": "Opioid · slow or absent respirations",
        "body": "Open the airway and provide bag-mask ventilation immediately. For severe respiratory depression give [naloxone](#/drug/naloxone) 0.4–2 mg IV, repeating every 2–3 minutes as needed to restore ventilation. Titrate to breathing. Recurrent depression may require infusion or intubation and ICU. In a packer engage surgery immediately even after response. If pulseless, prioritize CPR and ACLS.",
        "citation": [
            1,
            2,
            3,
            4,
            5,
            7,
            8,
            9,
            23
        ],
        "type": "info",
        "next": "drug-packer-stuffer-complications"
    },
    {
        "id": "drug-packer-stuffer-tox2",
        "module": 2,
        "title": "Mixed or uncertain syndrome",
        "body": "Support airway and circulation. Check glucose, core temperature and ECG. Treat opioid hypoventilation and stimulant toxicity as present. A mixed ingestion may change rapidly. Call Poison Control, surgery for a suspected packer leak and ICU for severe toxicity.",
        "citation": [
            1,
            2,
            3,
            4,
            5,
            7,
            8,
            9,
            23
        ],
        "type": "info",
        "next": "drug-packer-stuffer-complications"
    },
    {
        "id": "drug-packer-stuffer-complications",
        "module": 2,
        "title": "Seizures, heat and cardiovascular toxicity",
        "body": "**Ongoing convulsive status** • Adult [lorazepam](#/drug/lorazepam) 4 mg IV over 2 minutes with respiratory support available. If seizures persist or recur, escalate immediately per status protocol. No routine additional seizure dose once stopped.\n\n**Hyperthermia** • Remove excess clothing, start rapid external cooling, suppress muscle activity and follow core temperature continuously. Use evaporative cooling with fans and mist or immersion if safe. Avoid prolonged physical restraint without sedation.\n\n**Persistent hypertensive emergency or vasospasm** despite adequate sedation → titratable vasodilator such as IV nitrates or [phentolamine](#/drug/phentolamine) with toxicology guidance. Avoid beta blockade in life-threatening cocaine poisoning. Evaluate ACS, aortic and neurologic emergencies.\n\n**Wide-complex tachycardia or arrest from cocaine** → consider IV [sodium bicarbonate](#/drug/sodium-bicarbonate) with resuscitation. A QRS of 96 ms with sinus tachycardia alone does not warrant it. Follow ACLS for arrest.\n\nWorkup and complications\n\nObtain ECG, glucose, electrolytes, renal function, CK, blood gas and lactate as indicated. Check for hyperkalemia, acidosis, rhabdomyolysis, AKI, aspiration and ischemia. Follow urine output and repeat abnormal tests. Add troponin for cardiac concerns, pregnancy testing when relevant, and preoperative labs with type and screen. Avoid diagnostic anchoring on intoxication.\n\nOR handoff · Airport case\n\n“Known packer with approximately 70 bowel packets, new sympathomimetic toxicity and seizure. Suspect active cocaine leak. Benzodiazepines and cooling underway. Request emergency exploration and removal now.” Include current airway status, response, core temperature, ECG, labs, last oral intake, CT images and capacity assessment.",
        "citation": [
            1,
            2,
            4,
            7,
            8,
            23
        ],
        "type": "info",
        "next": "drug-packer-stuffer-imaging",
        "calculatorLinks": [
            {
                "kind": "tree",
                "id": "seizure-hub",
                "label": "Seizure management"
            },
            {
                "kind": "tree",
                "id": "hyperthermia-hub",
                "label": "Cooling principles",
                "node": "hyper-cooling"
            }
        ]
    },
    {
        "id": "drug-packer-stuffer-imaging",
        "module": 3,
        "title": "Imaging and removal",
        "body": "**Removal decision**\n\nSuspect rupture, obstruction or perforation? Get surgical assessment now. Severe stimulant toxicity in a packer means emergent operative removal. A stable patient with packets that stop progressing needs surgical review. Retention time alone does not dictate laparotomy.\n\nMap the burden and look for complications\n\n**Suspected packer** • Discuss low-dose noncontrast CT abdomen/pelvis with radiology. Avoid routine oral contrast. Suspected ischemia, obstruction or perforation may require IV contrast. Call surgery first if unstable.\n\n**Suspected stuffer** • Small packets can be missed by CT and X-ray. A negative scan cannot clear a stuffer. A positive urine screen cannot establish rupture.",
        "citation": [
            1,
            2,
            3,
            5,
            10,
            11,
            12
        ],
        "type": "question",
        "options": [
            {
                "label": "Radiology atlas • 3 scans",
                "next": "drug-packer-stuffer-atlas"
            },
            {
                "label": "How to remove packets",
                "next": "drug-packer-stuffer-removal"
            },
            {
                "label": "Irrigation and charcoal",
                "next": "drug-packer-stuffer-wbi"
            },
            {
                "label": "Disposition",
                "next": "drug-packer-stuffer-setting"
            }
        ]
    },
    {
        "id": "drug-packer-stuffer-atlas",
        "module": 3,
        "title": "Radiology atlas • Published cases",
        "body": "These examples are from separate cases. A negative study cannot exclude stuffing. Tap to enlarge.\n\nOriginal figures https://pmc.ncbi.nlm.nih.gov/articles/PMC3522363/ · https://creativecommons.org/licenses/by/4.0/",
        "citation": [
            10,
            11
        ],
        "type": "info",
        "next": "drug-packer-stuffer-removal",
        "images": [
            {
                "src": "images/drug-packer-stuffer/fig5.jpg",
                "alt": "Radiograph and axial CT",
                "caption": "Compare the repeated oval shadows on radiograph A with the sharply outlined packets on axial CT images B and C. Shape and distribution suggest packing. The images alone cannot establish wrapper integrity. Fig. 5 · Shahnazi, Sanei Taheri & Pourghorban, Iran J Radiol 2011. © 2011 Tehran University of Medical Sciences and Iranian Society of Radiology. CC BY 4.0 · Unmodified."
            },
            {
                "src": "images/drug-packer-stuffer/fig2.jpg",
                "alt": "Abdominal radiograph · Packet burden",
                "caption": "Multiple similar rounded opacities extend through the abdomen. This conspicuous example illustrates a positive film. A normal film cannot exclude retained packets. Fig. 2 · Shahnazi, Sanei Taheri & Pourghorban, Iran J Radiol 2011. © 2011 Tehran University of Medical Sciences and Iranian Society of Radiology. CC BY 4.0 · Unmodified."
            },
            {
                "src": "images/drug-packer-stuffer/fig7.jpg",
                "alt": "CT · Suspected packet opening",
                "caption": "The authors describe irregular dense material mixed with bowel contents from opened opium packets. This appearance is nonspecific. Treat a clinical leak even without visible disruption. Fig. 7 · Shahnazi, Sanei Taheri & Pourghorban, Iran J Radiol 2011. © 2011 Tehran University of Medical Sciences and Iranian Society of Radiology. CC BY 4.0 · Unmodified."
            }
        ]
    },
    {
        "id": "drug-packer-stuffer-removal",
        "module": 3,
        "title": "Removal by location",
        "body": "**Removal decision**\n\nSuspect rupture, obstruction or perforation? Get surgical assessment now. Severe stimulant toxicity in a packer means emergent operative removal. A stable patient with packets that stop progressing needs surgical review. Retention time alone does not dictate laparotomy.\n\n**GI tract** • Avoid routine endoscopic retrieval of swallowed drug packets. Instrumentation risks tearing the wrapper. Surgeons may explore the abdomen and use gastrotomy or enterotomy according to location, assess bowel viability and check for retained packets. Continue monitoring for ongoing absorption after removal.\n\n**Rectal or vaginal insertion** • Obtain consent for each step and offer a chaperone. If medically indicated, only attempt removal when accessible and feasible without damaging the packet. Avoid blind manipulation, squeezing or puncture. Stop for resistance, pain, bleeding or uncertain location. Involve surgery or gynecology early.",
        "citation": [
            1,
            2,
            3,
            6,
            12
        ],
        "type": "info",
        "next": "drug-packer-stuffer-wbi"
    },
    {
        "id": "drug-packer-stuffer-wbi",
        "module": 3,
        "title": "Whole-bowel irrigation • Eligibility",
        "body": "**Hold whole-bowel irrigation after gastric bypass or with other surgically altered GI anatomy pending toxicology and surgical review.**\n\nHold for suspected leak, obstruction, perforation, ileus, persistent vomiting, instability, inability to cooperate or compromised airway without protection.\n\nNever use mineral oil or oil-based laxatives. They can weaken latex. Avoid induced emesis and blind extraction.\n\nActivated [charcoal](#/drug/activated-charcoal) · Limited role\n\nFor a recent, potentially toxic ingestion by an alert, cooperative adult stuffer with intact airway and no GI contraindication, discuss a single 50 g oral dose with toxicology. Avoid if vomiting, sedated, at risk for seizure or aspiration, or surgery is imminent. Multidose [charcoal](#/drug/activated-charcoal) cannot control ongoing packet leakage.",
        "citation": [
            1,
            2,
            3,
            5,
            13,
            14,
            15
        ],
        "type": "question",
        "options": [
            {
                "label": "Unknown or unsafe conditions",
                "next": "drug-packer-stuffer-wbi0"
            },
            {
                "label": "Stable asymptomatic packer",
                "next": "drug-packer-stuffer-wbi1"
            },
            {
                "label": "Stuffer",
                "next": "drug-packer-stuffer-wbi2"
            },
            {
                "label": "Symptoms or contraindication",
                "next": "drug-packer-stuffer-wbi3"
            }
        ]
    },
    {
        "id": "drug-packer-stuffer-wbi0",
        "module": 3,
        "title": "Unknown or unsafe conditions",
        "body": "Defer irrigation. Confirm airway safety, stable hemodynamics, GI function, consent and absence of toxicity with toxicology and surgery.",
        "citation": [
            1,
            2,
            3,
            5,
            13,
            14,
            15
        ],
        "type": "info",
        "next": "drug-packer-stuffer-setting"
    },
    {
        "id": "drug-packer-stuffer-wbi1",
        "module": 3,
        "title": "Stable asymptomatic packer",
        "body": "**Hold whole-bowel irrigation after gastric bypass or with other surgically altered GI anatomy pending toxicology and surgical review.**\n\nConsider PEG-electrolyte lavage with toxicology after exclusions. Outcome benefit remains uncertain. Austin Health protocol for adults uses 1–2 L/h via a confirmed NG or OG tube. Elevate head ≥45°, provide 1:1 nursing, serial abdominal exams and check electrolytes every two hours. Stop for vomiting, distention, absent sounds, toxicity or instability. Clear effluent alone cannot confirm packet clearance.",
        "citation": [
            1,
            2,
            3,
            5,
            13,
            14,
            15
        ],
        "type": "info",
        "next": "drug-packer-stuffer-setting"
    },
    {
        "id": "drug-packer-stuffer-wbi2",
        "module": 3,
        "title": "Stuffer",
        "body": "Avoid routine irrigation for stuffers. Discuss single-dose [charcoal](#/drug/activated-charcoal) eligibility and monitored observation with Poison Control.",
        "citation": [
            1,
            2,
            3,
            5,
            13,
            14,
            15
        ],
        "type": "info",
        "next": "drug-packer-stuffer-setting"
    },
    {
        "id": "drug-packer-stuffer-wbi3",
        "module": 3,
        "title": "Symptoms or contraindication",
        "body": "Do not start. Stop any ongoing irrigation. Reassess airway, perfusion and abdomen. Activate surgery now for suspected rupture, obstruction or perforation.",
        "citation": [
            1,
            2,
            3,
            5,
            13,
            14,
            15
        ],
        "type": "info",
        "next": "drug-packer-stuffer-tox-end"
    },
    {
        "id": "drug-packer-stuffer-tox-end",
        "module": 3,
        "title": "Reassess immediately",
        "body": "Mobilize the OR while treating toxicity\n\nSevere cocaine toxicity in a confirmed packer requires immediate operative removal. If unavailable, activate emergency transfer with critical care transport now. Continue resuscitation during transfer.\n\n**ABCs and monitoring**\n\nOxygen as indicated, suction and bag-mask ventilation ready. Establish IV access. Continuous ECG and SpO₂, waveform capnography for hypoventilation or sedation, serial BP, core temperature, glucose and mental status. Intubate for failing ventilation, loss of airway protection or refractory seizures.",
        "citation": [
            1,
            2,
            3,
            4,
            5
        ],
        "type": "result",
        "safetyLevel": "critical"
    },
    {
        "id": "drug-packer-stuffer-capacity",
        "module": 4,
        "title": "Consent and capacity in custody",
        "body": "Separate medical care from evidence collection\n\nProvide an appropriate medical screening exam and stabilize emergencies. Custody alone does not transfer medical decision-making authority to officers.\n\n**Choice** • “What do you want us to do?”\n\n**Understanding** • “What could happen if a packet opens? What are your options?”\n\n**Appreciation** • “How could that affect you personally if you leave now?”\n\n**Reasoning** • “How are you weighing surgery or observation against refusing care?”\n\nOrientation alone is insufficient. Assess voluntariness, language barriers, coercion, intoxication, hypoxia, postictal state and sedation. Reassess when the decision or condition changes.",
        "citation": [
            6,
            16,
            17
        ],
        "type": "question",
        "options": [
            {
                "label": "Patient can decide and refuses",
                "next": "drug-packer-stuffer-capacity0"
            },
            {
                "label": "Immediate danger and lacks capacity",
                "next": "drug-packer-stuffer-capacity1"
            },
            {
                "label": "Capacity uncertain, time permits",
                "next": "drug-packer-stuffer-capacity2"
            },
            {
                "label": "Officer requests a search or evidence",
                "next": "drug-packer-stuffer-capacity3"
            }
        ],
        "calculatorLinks": [
            {
                "kind": "tree",
                "id": "capacity-assessment",
                "label": "Capacity assessment"
            }
        ]
    },
    {
        "id": "drug-packer-stuffer-capacity0",
        "module": 4,
        "title": "Patient can decide and refuses",
        "body": "Respect an informed, voluntary refusal by a capable adult, subject to applicable law. Explain sudden death, bowel injury, alternatives and consequences. Document teach-back, offer ongoing care and make a safe handoff. Declining one intervention does not decline all care.",
        "citation": [
            6,
            16,
            17
        ],
        "type": "info",
        "next": "drug-packer-stuffer-privacy"
    },
    {
        "id": "drug-packer-stuffer-capacity1",
        "module": 4,
        "title": "Immediate danger and lacks capacity",
        "body": "If delay threatens life or serious harm, capacity is absent and no authorized surrogate or applicable directive is available in time, provide necessary emergency care under local law and policy. Document urgency and attempts to reach a surrogate. Reassess and obtain ongoing consent as soon as possible.",
        "citation": [
            6,
            16,
            17
        ],
        "type": "info",
        "next": "drug-packer-stuffer-privacy"
    },
    {
        "id": "drug-packer-stuffer-capacity2",
        "module": 4,
        "title": "Capacity uncertain, time permits",
        "body": "Correct reversible barriers, use an interpreter and reassess. Check directives and legally authorized surrogates. Consult ethics or legal counsel if unresolved. Defer nonurgent invasive procedures. Custody status does not make an officer the surrogate.",
        "citation": [
            6,
            16,
            17
        ],
        "type": "info",
        "next": "drug-packer-stuffer-privacy"
    },
    {
        "id": "drug-packer-stuffer-capacity3",
        "module": 4,
        "title": "Officer requests a search or evidence",
        "body": "Separate medical necessity from forensic goals. Do not perform a nonindicated, nonconsensual scan, cavity search, specimen collection or extraction solely at officer request. Route any warrant or court order to hospital legal counsel promptly to verify authority, scope and professional obligations. Continue medically necessary emergency care.",
        "citation": [
            6,
            16,
            17
        ],
        "type": "info",
        "next": "drug-packer-stuffer-privacy"
    },
    {
        "id": "drug-packer-stuffer-privacy",
        "module": 4,
        "title": "Privacy, restraints and evidence",
        "body": "Seek a private history outside officers’ hearing and request recording devices be turned off when safe. Explain limits of confidentiality. Ask officers to adjust restraints that interfere with care. Use the least restrictive safe measures. Screen privately for trafficking, threats and immediate safety needs.\n\nDocument objective findings, indications, consent or refusal, who was present and information disclosed. Share clinically necessary handoff information with receiving clinicians. Limit disclosure to officers to what is authorized or required. Route forensic requests through policy and counsel.\n\nFor recovered packets, avoid handling or opening them. Keep bystanders away and involve designated hospital safety staff. Follow local handling and chain-of-custody policy. Never ask clinical staff to search stool for law enforcement.",
        "citation": [
            6,
            16,
            17
        ],
        "type": "info",
        "next": "drug-packer-stuffer-setting"
    },
    {
        "id": "drug-packer-stuffer-setting",
        "module": 5,
        "title": "Disposition • Select the clinical course",
        "body": "Do not use a stuffer observation interval to clear a packer. Any symptoms require immediate reassessment. No fixed interval clears a packer.",
        "citation": [
            1,
            2,
            3,
            5,
            18,
            19,
            20,
            21
        ],
        "type": "question",
        "options": [
            {
                "label": "Symptoms, toxicity or instability",
                "next": "drug-packer-stuffer-setting0"
            },
            {
                "label": "Asymptomatic packer",
                "next": "drug-packer-stuffer-setting1"
            },
            {
                "label": "Always asymptomatic stuffer",
                "next": "drug-packer-stuffer-setting2"
            },
            {
                "label": "Symptoms resolved after treatment",
                "next": "drug-packer-stuffer-setting3"
            },
            {
                "label": "Inserted packet or uncertain history",
                "next": "drug-packer-stuffer-setting4"
            },
            {
                "label": "Why 6, 8 or 12 hours?",
                "next": "drug-packer-stuffer-time"
            }
        ],
        "calculatorLinks": [
            {
                "kind": "calculator",
                "id": "packet-clearance",
                "label": "Pre-transfer checklist"
            }
        ]
    },
    {
        "id": "drug-packer-stuffer-setting0",
        "module": 5,
        "title": "Symptoms, toxicity or instability",
        "body": "Severe toxicity, seizures, ventilatory support, ongoing antidote infusion or instability → ICU. Suspected cocaine packet rupture in a packer → OR now with ICU care afterward. Any symptoms require active reassessment and monitored treatment.",
        "citation": [
            1,
            2,
            3,
            5,
            18,
            19,
            20,
            21
        ],
        "type": "info",
        "next": "drug-packer-stuffer-tox-end"
    },
    {
        "id": "drug-packer-stuffer-setting1",
        "module": 5,
        "title": "Asymptomatic packer",
        "body": "Proposed conservative US pathway • monitored hospital care with ready surgical access until clearance. Serial vitals, abdominal exams and clinical passage history. Confirm clearance with radiology, generally low-dose noncontrast CT before release. In a prospective study, 14 of 138 cocaine packers still had one packet on CT after two packet-free stools. At least one radiograph reader missed the retained packet in 10 of those 14 patients. Reconsult surgery for stalled transit.",
        "citation": [
            1,
            2,
            3,
            5,
            18,
            19,
            20,
            21
        ],
        "type": "info",
        "next": "drug-packer-stuffer-transfer"
    },
    {
        "id": "drug-packer-stuffer-setting2",
        "module": 5,
        "title": "Always asymptomatic stuffer",
        "body": "Use at least 12 monitored hours from ED assessment as the conservative working plan. Continuous ECG, SpO₂ and capnography. Confirm timing with Poison Control. Routine proof of packet passage is unnecessary for an unequivocal stuffer who remains well and meets all other criteria.",
        "citation": [
            1,
            2,
            3,
            5,
            18,
            19,
            20,
            21
        ],
        "type": "info",
        "next": "drug-packer-stuffer-time"
    },
    {
        "id": "drug-packer-stuffer-setting3",
        "module": 5,
        "title": "Symptoms resolved after treatment",
        "body": "The asymptomatic observation rule does not apply. Continue monitored care until sustained recovery beyond the treatment effect. Assess recurrence risk with toxicology. Admit after significant toxicity or recurrent symptoms. Verify packer clearance independently.",
        "citation": [
            1,
            2,
            3,
            5,
            18,
            19,
            20,
            21
        ],
        "type": "info",
        "next": "drug-packer-stuffer-transfer"
    },
    {
        "id": "drug-packer-stuffer-setting4",
        "module": 5,
        "title": "Inserted packet or uncertain history",
        "body": "Clarify route, retained packets, trauma and toxicity. Obtain specialist assessment. Observe longer for uncertainty. Use the packer pathway if a large retained load is possible.",
        "citation": [
            1,
            2,
            3,
            5,
            18,
            19,
            20,
            21
        ],
        "type": "info",
        "next": "drug-packer-stuffer-transfer"
    },
    {
        "id": "drug-packer-stuffer-time",
        "module": 5,
        "title": "Asymptomatic stuffers • Observation",
        "body": "**6 h** • Selected cocaine cohorts and ACEP opioid commentary support six hours in some asymptomatic adults. A 2026 US poison-center review reported two initially asymptomatic patients among 94 total cases who developed symptoms beyond six hours after ED presentation.\n\n**8 h** • RCEM recommends eight hours after ingestion for asymptomatic stuffers and pushers.\n\n**12 h** • Utah Poison Control recommends at least 12 hours of continuous monitoring for entirely asymptomatic stuffers. This conservative approach uses 12 monitored hours starting at ED assessment. Obtain individualized Poison Control advice.\n\nExtend observation or admit for uncertain timing, mixed or long-acting drugs, unreliable history, impaired GI motility, concerning packaging, inadequate monitoring or difficult access to emergency care. Any symptoms require reassessment. No fixed interval clears a packer.",
        "citation": [
            1,
            2,
            5,
            18,
            19,
            21
        ],
        "type": "info",
        "next": "drug-packer-stuffer-transfer"
    },
    {
        "id": "drug-packer-stuffer-transfer",
        "module": 5,
        "title": "Before discharge or custody transfer",
        "body": "• Exposure classified and required monitoring completed with toxicology input.\n• Sustained normal mentation, ventilation, temperature and vital signs. No concerning abdominal symptoms or complications.\n• Packer clearance documented if applicable. No unresolved retained-packet concern.\n• Capacity, safe receiving environment, observer, transport and access to emergency care confirmed.\n\nGive verbal instructions to the patient and direct handoff to receiving medical staff. Describe timing, remaining risks, reassessments, follow-up and access to EMS. Provide [naloxone](#/drug/naloxone) and observer training if opioid exposure is possible. An unmonitored cell is unsafe while monitoring is needed.\n\n**Immediate EMS return** for sedation, slow breathing, agitation, sweating, fever, seizure, chest or abdominal pain, vomiting, distention, bleeding or collapse. Monitor for recurrent toxicity after apparent improvement.",
        "citation": [
            1,
            2,
            5,
            6,
            19,
            20
        ],
        "type": "result",
        "calculatorLinks": [
            {
                "kind": "calculator",
                "id": "packet-clearance",
                "label": "Pre-transfer checklist"
            }
        ]
    }
];
