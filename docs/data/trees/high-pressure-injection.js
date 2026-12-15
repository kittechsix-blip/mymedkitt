export const HIGH_PRESSURE_INJECTION_MODULE_LABELS = [
    "First actions",
    "ED care",
    "Material",
    "Imaging",
    "Surgery",
    "Painter case"
];
export const HIGH_PRESSURE_INJECTION_CITATIONS = [
    {
        "num": 1,
        "text": "Verhoeven & Hierner · Case and literature review, 2008 https://link.springer.com/article/10.1007/s11751-008-0029-9"
    },
    {
        "num": 2,
        "text": "Amsdell & Hammert · Current treatment concepts https://pubmed.ncbi.nlm.nih.gov/24076706/"
    },
    {
        "num": 3,
        "text": "Hogan & Ruland · Review of 435 cases https://pubmed.ncbi.nlm.nih.gov/16891944/"
    },
    {
        "num": 4,
        "text": "StatPearls · Hand High Pressure Injury https://www.ncbi.nlm.nih.gov/books/NBK542210/"
    },
    {
        "num": 5,
        "text": "CDC · Wound prophylaxis and TIG https://www.cdc.gov/tetanus/hcp/clinical-guidance/"
    },
    {
        "num": 6,
        "text": "Pertea et al. · High-pressure injection injury of the hand, figures 1 and 3 https://pmc.ncbi.nlm.nih.gov/articles/PMC11721198/"
    },
    {
        "num": 7,
        "text": "Multicenter retrospective timing study https://pubmed.ncbi.nlm.nih.gov/31744068/"
    },
    {
        "num": 8,
        "text": "High-pressure water injection injuries of the hand https://pubmed.ncbi.nlm.nih.gov/29377050/"
    },
    {
        "num": 9,
        "text": "AAFP · Acute hand infections https://www.aafp.org/pubs/afp/issues/2019/0215/p228.html"
    },
    {
        "num": 10,
        "text": "StatPearls · Acute compartment syndrome https://www.ncbi.nlm.nih.gov/books/NBK448124/"
    },
    {
        "num": 11,
        "text": "CDC · Adult tetanus vaccination and catch-up https://www.cdc.gov/vaccines/hcp/imz-schedules/adult-notes.html"
    }
];
export const HIGH_PRESSURE_INJECTION_CRITICAL_ACTIONS = [
    {
        "text": "Call hand surgery immediately. Transfer if unavailable.",
        "nodeId": "high-pressure-injection-start"
    },
    {
        "text": "Avoid digital block, ice, solvents and compression.",
        "nodeId": "hpi-avoid"
    },
    {
        "text": "Start IV antibiotics and assess tetanus without delaying surgery.",
        "nodeId": "hpi-care"
    }
];
export const HIGH_PRESSURE_INJECTION_NODES = [
    {
        "id": "high-pressure-injection-start",
        "module": 1,
        "title": "Paint, oil or grease injection",
        "body": "**Call hand surgery now for wide operative exploration and debridement.** NPO. Transfer immediately if unavailable.\n\n**Avoid** digital blocks, ice, solvent, observation alone and irrigation followed by discharge.\n\n**Start IV antibiotics**, check tetanus, splint loosely and elevate if perfused. Heart level if ischemia or compartment syndrome suspected. X-ray for spread without delaying transfer. [1–5]",
        "citation": [
            1,
            2,
            3,
            4,
            5
        ],
        "safetyLevel": "critical",
        "type": "question",
        "options": [
            {
                "label": "Immediate ED care",
                "next": "hpi-care"
            },
            {
                "label": "Other or unknown material",
                "next": "hpi-material"
            },
            {
                "label": "Painter case • Test yourself",
                "next": "hpi-case"
            }
        ]
    },
    {
        "id": "hpi-care",
        "module": 2,
        "title": "Protect the digit while arranging surgery",
        "body": "IV access, systemic analgesia, fasting, loose sterile dressing and nonconstrictive splint. Elevate gently if perfusion is intact. Keep at heart level if ischemia or compartment syndrome is suspected. Remove surface debris gently with saline. Leave the wound open.\n\nStart IV antibiotics promptly with gram-positive and gram-negative coverage for industrial liquid injection. A third-generation cephalosporin is commonly used. Follow local trauma protocols and adjust for allergy, contamination and water exposure. Obtain tetanus history. Antibiotics cannot remove injected material.\n\n[Check tetanus and TIG](#/calculator/hpi-tetanus)",
        "citation": [
            1,
            2,
            4,
            5,
            10
        ],
        "calculatorLinks": [
            {
                "id": "hpi-tetanus",
                "label": "Tetanus",
                "kind": "calculator"
            }
        ],
        "type": "info",
        "next": "hpi-exam"
    },
    {
        "id": "hpi-exam",
        "module": 2,
        "title": "Document serial neurovascular exams",
        "body": "Assess ABCs, other trauma and systemic exposure. Remove rings. Record time, dominance, entry site, swelling, color, warmth, refill, two-point discrimination, active motion and pain with passive stretch. Compare sides. Examine hand, wrist and forearm for proximal spread. Repeat and time-stamp findings while awaiting transfer.\n\nEscalating pain, tense swelling, pallor, coolness, delayed refill, numbness, weakness or pain on passive stretch warrant immediate notification of the surgeon. Preserved pulses do not exclude [compartment syndrome](#/tree/compartment-syndrome).\n\n[Entry wounds and X-rays](#/info/hpi-images)",
        "citation": [
            1,
            4,
            6,
            10
        ],
        "calculatorLinks": [
            {
                "id": "compartment-syndrome",
                "label": "Compartment Syndrome",
                "kind": "tree"
            }
        ],
        "type": "info",
        "next": "hpi-avoid"
    },
    {
        "id": "hpi-avoid",
        "module": 2,
        "title": "Avoid additional injury",
        "body": "No digital or ring block. Extra volume in a tense digit can further impair perfusion. Use systemic analgesia.\n\nNo ice or compression. Avoid vasoconstriction, tight dressings and primary closure.\n\nNo solvents, forced tract irrigation, squeezing or ED exploration. Solvents can add tissue injury. Surface cleaning cannot clear deep deposits.\n\nNo discharge on oral antibiotics, buddy taping or observation alone for this paint injury. Minimal pain or a benign early exam cannot establish safety.",
        "citation": [
            1,
            2,
            4
        ],
        "safetyLevel": "warning",
        "type": "info",
        "next": "hpi-imaging"
    },
    {
        "id": "hpi-material",
        "module": 3,
        "title": "Identify the product without delaying transfer",
        "body": "Call hand surgery now for all suspected injections. Obtain the label or safety data sheet. Record time, pressure and volume if known.\n\n**Oil-based paint or solvent**\nEmergency exploration and debridement. Solvents and oil-based paints can cause severe chemical necrosis in addition to pressure injury. Do not wait for abnormal perfusion.\n\n**Water-based paint**\nLiquid paint still requires emergency hand evaluation for operative removal. Water-based formulations may be less cytotoxic than oil-based paint, but contain pigments and additives. Do not manage as clean water.\n\n**Grease or hydraulic fluid**\nViscous grease can cause compression and later granuloma. Hydraulic products vary in toxicity. Urgent operative assessment is necessary even with little pain.\n\n**Water or pressure washer**\nDo not assume clean water. Assess pressure, contamination, additives and deep injury. Infection, compartment syndrome and amputation are reported. Only hand surgery should select monitored nonoperative care with serial exams.\n\n**Compressed air only**\nIf isolated air is confirmed, perfusion is preserved and compartment syndrome is excluded, the hand team may select close observation with serial exams. Worsening pain or swelling requires immediate reassessment.\n\n**Unknown or mixed product**\nAssume a potentially destructive injection. Expedite operative evaluation and obtain the product details in parallel.\n\nConsult toxicology for unusual or systemic exposures. Escalate any deterioration immediately.",
        "citation": [
            1,
            2,
            4,
            6,
            8
        ],
        "calculatorLinks": [
            {
                "id": "hpi-material",
                "label": "Material",
                "kind": "calculator"
            }
        ],
        "type": "info",
        "next": "hpi-care"
    },
    {
        "id": "hpi-imaging",
        "module": 4,
        "title": "Map proximal spread",
        "body": "Obtain orthogonal radiographs of the affected finger and hand, extending proximally as indicated. Look for radiopaque tracks, soft-tissue gas, foreign bodies and fracture. Radiolucent material may be occult. A negative film cannot exclude injection or define a safe boundary for surgery.\n\nMechanical dissection and chemical injury extend along tissue planes and neurovascular bundles. Edema and vasospasm may impair perfusion before the skin declares the extent of injury.\n\n[Compare punctures and films](#/info/hpi-images)",
        "citation": [
            1,
            4,
            6
        ],
        "images": [
            {
                "src": "images/high-pressure-injection/figure-1.png",
                "alt": "Three clinical hand photographs with blue arrows marking small entry wounds on the index finger and palm",
                "caption": "Arrows mark punctures on the index finger and palm. Pertea et al., J Clin Med, Fig. 1. CC BY 4.0, unchanged."
            }
        ],
        "type": "question",
        "options": [
            {
                "label": "Review operative priorities",
                "next": "hpi-surgery"
            },
            {
                "label": "Compare other hand presentations",
                "next": "hpi-differential"
            }
        ]
    },
    {
        "id": "hpi-differential",
        "module": 4,
        "title": "Mimics and associated emergencies",
        "body": "Simple puncture lacks a pressurized injection mechanism. A tiny hole alone cannot distinguish it.\n\nFlexor sheath infection may produce fusiform swelling, flexed posture, sheath tenderness and passive extension pain. Infection can coexist with injection injury.\n\nCompartment syndrome is a possible complication. Never wait for all classic signs before calling.",
        "citation": [
            4,
            9,
            10
        ],
        "type": "info",
        "next": "hpi-surgery"
    },
    {
        "id": "hpi-surgery",
        "module": 5,
        "title": "Expedite definitive care",
        "body": "Observational evidence links debridement within six hours to fewer amputations after organic solvent injection. This is neither a waiting period nor a cutoff. Expedite surgery at any elapsed time. Risk depends on material, anatomy and tissue injury.\n\nHand surgery may decompress affected compartments, explore the full extent of spread, remove foreign material and nonviable tissue, irrigate and plan repeat debridement or delayed coverage. Counsel about necrosis, infection, possible amputation, stiffness, sensory loss and the need for hand therapy.\n\n[Operative views and radiographs • Graphic](#/info/hpi-images)",
        "citation": [
            1,
            2,
            3,
            6,
            7
        ],
        "type": "info",
        "next": "hpi-handoff"
    },
    {
        "id": "hpi-handoff",
        "module": 5,
        "title": "Example handoff • Oil-based paint",
        "body": "“Suspected high-pressure oil-based paint injection to the left index finger three hours ago. Increasing tightness and swelling. X-ray shows volar tracking to the proximal phalanx. Refill two seconds, sensation intact. Request immediate hand surgery evaluation for operative debridement.”\n\n[Transfer checklist](#/calculator/hpi-transfer)",
        "citation": [
            1,
            2,
            4
        ],
        "recommendation": "Secure immediate hand surgery evaluation. Recheck perfusion and relay changes or delays directly to the receiving surgeon.",
        "calculatorLinks": [
            {
                "id": "hpi-transfer",
                "label": "Transfer",
                "kind": "calculator"
            }
        ],
        "type": "result",
        "confidence": "recommended"
    },
    {
        "id": "hpi-case",
        "module": 6,
        "title": "Painter • Choose the next step",
        "body": "A 41-year-old right-handed painter presents three hours after an airless sprayer injected oil-based enamel into his left index pad. Little initial pain, now throbbing and tight. He wants to return to work. T 36.9 °C, HR 82, BP 136/84, RR 14, SpO₂ 99% on room air.\n\nA 2-mm volar puncture contains paint. Swelling reaches the proximal phalanx. Refill 2 seconds, two-point discrimination intact, full but uncomfortable motion. X-ray shows proximal volar tracking to the proximal phalanx. Last tetanus booster four years ago.",
        "citation": [
            1,
            2,
            3,
            4,
            5
        ],
        "type": "question",
        "options": [
            {
                "label": "A · Digital block, irrigation and oral cephalexin",
                "next": "hpi-answer-0"
            },
            {
                "label": "B · Buddy tape and review in 48 hours",
                "next": "hpi-answer-1"
            },
            {
                "label": "C · Elevate, ice and observe for six hours",
                "next": "hpi-answer-2"
            },
            {
                "label": "D · Dissolve paint with solvent",
                "next": "hpi-answer-3"
            },
            {
                "label": "E · Emergency hand surgery consultation",
                "next": "hpi-answer-4"
            }
        ]
    },
    {
        "id": "hpi-answer-0",
        "module": 6,
        "title": "E • Emergent hand surgery consultation",
        "body": "A ring block may compromise perfusion. Surface washout leaves deep deposits.\n\n**Answer E.** Emergent hand surgery consult for wide operative exploration and debridement. Transfer immediately if unavailable. A tiny wound and normal refill can mask deep injury. Mechanical dissection and chemical injury extend along tissue planes and neurovascular bundles. Edema and vasospasm may impair perfusion before the skin declares the extent of injury.\n\nStart IV antibiotics. With a complete primary series and booster four years ago, no booster is due. Check for HIV or severe immunodeficiency before excluding TIG. [Tetanus tool](#/calculator/hpi-tetanus)",
        "citation": [
            1,
            2,
            3,
            4,
            5
        ],
        "type": "info",
        "next": "hpi-care"
    },
    {
        "id": "hpi-answer-1",
        "module": 6,
        "title": "E • Emergent hand surgery consultation",
        "body": "Delay permits ischemia and tissue necrosis.\n\n**Answer E.** Emergent hand surgery consult for wide operative exploration and debridement. Transfer immediately if unavailable. A tiny wound and normal refill can mask deep injury. Mechanical dissection and chemical injury extend along tissue planes and neurovascular bundles. Edema and vasospasm may impair perfusion before the skin declares the extent of injury.\n\nStart IV antibiotics. With a complete primary series and booster four years ago, no booster is due. Check for HIV or severe immunodeficiency before excluding TIG. [Tetanus tool](#/calculator/hpi-tetanus)",
        "citation": [
            1,
            2,
            3,
            4,
            5
        ],
        "type": "info",
        "next": "hpi-care"
    },
    {
        "id": "hpi-answer-2",
        "module": 6,
        "title": "E • Emergent hand surgery consultation",
        "body": "Ice may worsen vasospasm. Waiting risks irreversible injury.\n\n**Answer E.** Emergent hand surgery consult for wide operative exploration and debridement. Transfer immediately if unavailable. A tiny wound and normal refill can mask deep injury. Mechanical dissection and chemical injury extend along tissue planes and neurovascular bundles. Edema and vasospasm may impair perfusion before the skin declares the extent of injury.\n\nStart IV antibiotics. With a complete primary series and booster four years ago, no booster is due. Check for HIV or severe immunodeficiency before excluding TIG. [Tetanus tool](#/calculator/hpi-tetanus)",
        "citation": [
            1,
            2,
            3,
            4,
            5
        ],
        "type": "info",
        "next": "hpi-care"
    },
    {
        "id": "hpi-answer-3",
        "module": 6,
        "title": "E • Emergent hand surgery consultation",
        "body": "Solvent adds chemical injury.\n\n**Answer E.** Emergent hand surgery consult for wide operative exploration and debridement. Transfer immediately if unavailable. A tiny wound and normal refill can mask deep injury. Mechanical dissection and chemical injury extend along tissue planes and neurovascular bundles. Edema and vasospasm may impair perfusion before the skin declares the extent of injury.\n\nStart IV antibiotics. With a complete primary series and booster four years ago, no booster is due. Check for HIV or severe immunodeficiency before excluding TIG. [Tetanus tool](#/calculator/hpi-tetanus)",
        "citation": [
            1,
            2,
            3,
            4,
            5
        ],
        "type": "info",
        "next": "hpi-care"
    },
    {
        "id": "hpi-answer-4",
        "module": 6,
        "title": "E • Emergent hand surgery consultation",
        "body": "Correct. Arrange immediate operative assessment for exploration and debridement while starting IV antibiotics and checking tetanus status.\n\n**Answer E.** Emergent hand surgery consult for wide operative exploration and debridement. Transfer immediately if unavailable. A tiny wound and normal refill can mask deep injury. Mechanical dissection and chemical injury extend along tissue planes and neurovascular bundles. Edema and vasospasm may impair perfusion before the skin declares the extent of injury.\n\nStart IV antibiotics. With a complete primary series and booster four years ago, no booster is due. Check for HIV or severe immunodeficiency before excluding TIG. [Tetanus tool](#/calculator/hpi-tetanus)",
        "citation": [
            1,
            2,
            3,
            4,
            5
        ],
        "type": "info",
        "next": "hpi-care"
    }
];
