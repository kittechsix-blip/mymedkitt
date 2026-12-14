export const ALPHA_GAL_SYNDROME_MODULE_LABELS = [
    "Stabilize",
    "Exposure",
    "Recognition",
    "Differential",
    "Testing",
    "Disposition"
];
export const ALPHA_GAL_SYNDROME_CITATIONS = [
    {
        "num": 1,
        "text": "RCUK · Emergency treatment of anaphylaxis https://www.resus.org.uk/sites/default/files/2021-05/Emergency%20Treatment%20of%20Anaphylaxis%20May%202021_0.pdf"
    },
    {
        "num": 2,
        "text": "RCUK 2025 · Adult anaphylaxis https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines"
    },
    {
        "num": 3,
        "text": "CDC · Symptoms https://www.cdc.gov/alpha-gal-syndrome/signs-symptoms/index.html"
    },
    {
        "num": 4,
        "text": "Commins · Experience with 2,500 patients https://pmc.ncbi.nlm.nih.gov/articles/PMC8344025/"
    },
    {
        "num": 5,
        "text": "CDC · Managing AGS https://www.cdc.gov/alpha-gal-syndrome/managing/index.html"
    },
    {
        "num": 6,
        "text": "CDC Yellow Book · Scombroid https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/food-poisoning-from-marine-toxins.html"
    },
    {
        "num": 7,
        "text": "WAO · Hereditary angioedema https://pmc.ncbi.nlm.nih.gov/articles/PMC13184495/"
    },
    {
        "num": 8,
        "text": "Food-dependent exercise-induced anaphylaxis review https://pmc.ncbi.nlm.nih.gov/articles/PMC10606284/"
    },
    {
        "num": 9,
        "text": "AAAAI/ACAAI · Anaphylaxis practice parameter https://www.aaaai.org/Aaaai/media/Media-Library-PDFs/Allergist%20Resources/Statements%20and%20Practice%20Parameters/Anaphylaxis-Practice-Paramaters-2023.pdf"
    },
    {
        "num": 10,
        "text": "CDC · Diagnosis and testing https://www.cdc.gov/alpha-gal-syndrome/hcp/diagnosis-testing/index.html"
    }
];
export const ALPHA_GAL_SYNDROME_CRITICAL_ACTIONS = [
    {
        "text": "Treat anaphylaxis immediately with IM epinephrine.",
        "nodeId": "ags-shock"
    },
    {
        "text": "Ask about the preceding evening meal and tick exposure.",
        "nodeId": "ags-history"
    },
    {
        "text": "Confirm auto-injector access and teach-back before discharge.",
        "nodeId": "ags-home"
    }
];
export const ALPHA_GAL_SYNDROME_NODES = [
    {
        "id": "alpha-gal-syndrome-start",
        "module": 1,
        "title": "Delayed reaction after mammalian meat",
        "body": "**Adult with hives and BP 88/54 after dinner? Treat anaphylaxis now.**\n\n**Epinephrine 0.5 mg IM** (0.5 mL of 1 mg/mL) in the anterolateral thigh. Repeat after 5 minutes if airway, breathing or circulation problems persist. [1,2]\n\n[Open Anaphylaxis Management](#/tree/anaphylaxis)\n\nA delayed onset fits this allergy. Airway compromise, bronchospasm or shock can occur without a rash. Do not wait for testing.",
        "citation": [
            1,
            2,
            3
        ],
        "safetyLevel": "critical",
        "calculatorLinks": [
            {
                "id": "anaphylaxis",
                "label": "Anaphylaxis",
                "kind": "tree"
            }
        ],
        "type": "question",
        "options": [
            {
                "label": "Active anaphylaxis or shock",
                "next": "ags-shock",
                "urgency": "critical"
            },
            {
                "label": "Stable after assessment or historical episodes",
                "next": "ags-history"
            }
        ]
    },
    {
        "id": "ags-shock",
        "module": 1,
        "title": "Resuscitate immediately",
        "body": "**Adult with hives and BP 88/54 after dinner? Treat anaphylaxis now.**\n\n**Epinephrine 0.5 mg IM** (0.5 mL of 1 mg/mL) in the anterolateral thigh. Repeat after 5 minutes if airway, breathing or circulation problems persist. [1,2]\n\n[Open Anaphylaxis Management](#/tree/anaphylaxis)\n\nA delayed onset fits this allergy. Airway compromise, bronchospasm or shock can occur without a rash. Do not wait for testing.\n\nCall for help. Keep supine with legs elevated if tolerated. Adapt for respiratory distress. Do not let the patient stand. Give oxygen, monitor ECG, SpO₂ and BP, obtain IV access and give rapid isotonic crystalloid for shock. Reassess continuously.\n\nPersistent compromise after two appropriate IM doses warrants immediate critical care support for a monitored epinephrine infusion. Continue IM dosing per protocol until the infusion is running. Antihistamines only relieve skin symptoms.",
        "citation": [
            1,
            2
        ],
        "safetyLevel": "critical",
        "type": "info",
        "next": "ags-history"
    },
    {
        "id": "ags-history",
        "module": 2,
        "title": "Ask what they ate before bed",
        "body": "7 PM pork → 1 AM hives and hypotension. The six-hour interval, recurrent episodes after beef or pork and repeated tick bites favor IgE to galactose-α-1,3-galactose, a mammalian carbohydrate. Symptoms commonly begin 2–6 hours after ingestion. Timing and severity vary.\n\nIn the US, lone star tick bites are the leading association. A recalled bite is not required. [3,4]\n\n[Check meal-to-symptom interval](#/calculator/ags-timeline)",
        "citation": [
            3,
            4
        ],
        "images": [
            {
                "src": "images/alpha-gal-syndrome/Amblyomma_americanum_P1210460b.jpg",
                "alt": "Brown adult female lone star tick with a single pale dorsal spot on a grass blade",
                "caption": "Lone star tick (Amblyomma americanum). The adult female has a pale dorsal spot. Robert Webster / xpda.com · Wikimedia Commons · CC-BY-SA-4.0. Resized and compressed for mobile. No crop."
            }
        ],
        "calculatorLinks": [
            {
                "id": "ags-timeline",
                "label": "Timeline",
                "kind": "calculator"
            }
        ],
        "type": "info",
        "options": [
            { "label": "Reconstruct the meal and cofactors", "next": "ags-exposure" },
            { "label": "History complete • Review symptoms", "next": "ags-recognize" }
        ]
    },
    {
        "id": "ags-exposure",
        "module": 2,
        "title": "Reconstruct the exposure",
        "body": "Ask specifically about beef, pork, lamb, venison, organ meat, broth, gravy, lard, gelatin and dairy. Compare prior episodes, tolerated meals and symptom-free intervals. Ask about alcohol, NSAIDs and exertion that may lower the reaction threshold.\n\nAsk about outdoor exposure and itchy tick bites. Reactions to injected products such as cetuximab may begin immediately.",
        "citation": [
            4,
            5
        ],
        "type": "info",
        "next": "ags-recognize"
    },
    {
        "id": "ags-recognize",
        "module": 3,
        "title": "Look beyond hives",
        "body": "Ask about fleeting itchy wheals, lip or tongue swelling, cramping, diarrhea, vomiting, wheezing and syncope. GI symptoms may occur alone. Consider other causes of abdominal pain and shock.\n\nIf airway, breathing or circulation deteriorates, treat [anaphylaxis](#/tree/anaphylaxis) immediately. [Image credits](#/info/ags-steps)",
        "citation": [
            1,
            3,
            4
        ],
        "images": [
            {
                "src": "images/alpha-gal-syndrome/Cold_Urticaria.jpg",
                "alt": "Multiple raised wheals on an erythematous forearm after cold exposure",
                "caption": "Cold urticaria on a forearm. Wheal morphology only. The rash cannot identify the trigger. Rylan7667 · Wikimedia Commons · CC0-1.0. Unmodified."
            }
        ],
        "type": "question",
        "options": [
            {
                "label": "Delayed mammalian exposure fits",
                "next": "ags-testing"
            },
            {
                "label": "Uncertain trigger or competing diagnosis",
                "next": "ags-differential"
            }
        ]
    },
    {
        "id": "ags-differential",
        "module": 4,
        "title": "What separates the mimics?",
        "body": "**Scombroid toxicity**\nFlushing, headache and GI symptoms 10–60 minutes after improperly chilled fish. Other diners may be ill. Repeated delayed reactions after pork or beef argue against it.\n\n**Hereditary angioedema**\nRecurrent nonpruritic swelling or abdominal attacks, usually without wheals. Bradykinin-mediated swelling typically responds poorly to epinephrine. Prioritize airway safety. Give IM epinephrine if anaphylaxis remains plausible.\n\n**Food-dependent exercise-induced anaphylaxis**\nSymptoms cluster when food and exertion coincide, often with wheat. No exertion makes the classic pattern less likely. Exercise can also amplify alpha-gal reactions.\n\n**Conventional food allergy**\nOften begins within minutes to two hours. Rapid isolated pork reactions with cat allergy suggest pork-cat syndrome.\n\n**Idiopathic anaphylaxis**\nA diagnosis of exclusion. Reconstruct meals and cofactors before labeling recurrent overnight events unexplained.\n\n**Clonal mast-cell disease**\nConsider with recurrent severe hypotension, unexplained episodes or persistently elevated baseline tryptase. An identified food trigger does not exclude coexistence.",
        "citation": [
            1,
            4,
            6,
            7,
            8,
            9
        ],
        "type": "info",
        "next": "ags-testing"
    },
    {
        "id": "ags-testing",
        "module": 5,
        "title": "Interpret specific IgE in context",
        "body": "Order serum alpha-gal–specific IgE or arrange through Allergy. Document timing, exact exposures, cofactors and objective findings. Assign responsibility for follow-up.\n\n**Positive result**\nCompatible symptoms plus exposure and specific IgE support AGS. Positivity alone can reflect asymptomatic sensitization. The titer cannot predict reaction severity.\n\n**Negative despite a convincing pattern**\nRecheck history, possible alternative triggers and timing with Allergy. Avoid a home challenge. Commercial meat skin-prick tests may miss AGS.\n\n**Tryptase**\nIn severe, recurrent or unexplained anaphylaxis, draw acute serum tryptase as soon as feasible, ideally within 2 hours of symptom onset. Obtain a baseline when well at least 24 hours after resolution. A normal result cannot exclude food anaphylaxis. Do not delay treatment.",
        "citation": [
            1,
            4,
            9,
            10
        ],
        "type": "info",
        "next": "ags-disposition"
    },
    {
        "id": "ags-disposition",
        "module": 6,
        "title": "Hypotension raises risk",
        "body": "Continue monitored observation after resolution. Shock, severe respiratory involvement, repeated epinephrine, a late-night presentation or limited access to help favor prolonged observation or admission. Follow local policy. Ongoing instability, infusion or airway support requires critical care.",
        "citation": [
            1,
            9
        ],
        "type": "question",
        "options": [
            {
                "label": "Unstable or needs further observation",
                "next": "ags-observe"
            },
            {
                "label": "Sustained resolution and cleared for discharge",
                "next": "ags-home"
            }
        ]
    },
    {
        "id": "ags-observe",
        "module": 6,
        "title": "Continue monitored care",
        "body": "Continue monitored observation after resolution. Shock, severe respiratory involvement, repeated epinephrine, a late-night presentation or limited access to help favor prolonged observation or admission. Follow local policy. Ongoing instability, infusion or airway support requires critical care.\n\n[Anaphylaxis Management](#/tree/anaphylaxis)",
        "citation": [
            1,
            9
        ],
        "recommendation": "Reassess for recurrence. Escalate ongoing airway or circulatory compromise immediately.",
        "safetyLevel": "warning",
        "type": "result",
        "confidence": "recommended"
    },
    {
        "id": "ags-home",
        "module": 6,
        "title": "Prevent recurrence",
        "body": "[Discharge checklist](#/calculator/ags-discharge)\n\n• Provide epinephrine auto-injectors, ideally two available. Demonstrate use and verify teach-back.\n\n• Give a written action plan. For recurrent anaphylaxis use epinephrine immediately and call EMS. Seek emergency care for recurrence.\n\n• Avoid mammalian meat, organs, lard and meat-based stocks pending evaluation. Discuss cross-contact. Poultry and fish lack alpha-gal.\n\n• Review gelatin and dairy tolerance individually. Flag the suspected allergy for pharmacy and procedural teams. Review cetuximab and mammalian-derived products before exposure. Do not stop essential medications without medical review.\n\n• Arrange Allergy follow-up, IgE result review, tick prevention and dietary support. Use repellent, protective clothing and tick checks. New bites can renew sensitivity.",
        "citation": [
            1,
            4,
            5,
            9
        ],
        "recommendation": "Confirm access to epinephrine, return precautions and Allergy follow-up.",
        "calculatorLinks": [
            {
                "id": "ags-discharge",
                "label": "Discharge",
                "kind": "calculator"
            }
        ],
        "type": "result",
        "confidence": "recommended"
    }
];
