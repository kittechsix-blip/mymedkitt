export const MAOI_TYRAMINE_MODULE_LABELS = [
    "Recognition",
    "Organ injury",
    "BP therapy",
    "Differential",
    "Disposition",
    "Case"
];
export const MAOI_TYRAMINE_CITATIONS = [
    {
        num: 1,
        text: "Pfizer · Nardil prescribing information https://labeling.pfizer.com/ShowLabeling.aspx?id=638"
    },
    {
        num: 2,
        text: "ACEP · Acute headache and SAH https://www.acep.org/siteassets/sites/acep/blocks/equal/webinar_imagingw4_policy_headache.pdf#page=20"
    },
    {
        num: 3,
        text: "Merck · Hypertensive emergencies https://www.merckmanuals.com/professional/cardiovascular-disorders/hypertension/hypertensive-emergencies"
    },
    {
        num: 4,
        text: "Van den Eynde et al. · Tyramine pressor reactions https://pmc.ncbi.nlm.nih.gov/articles/PMC9172554/"
    },
    {
        num: 5,
        text: "DailyMed · Phentolamine contraindications https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e146c7ee-d2fa-433c-8768-0945e4ff0990"
    },
    {
        num: 6,
        text: "LITFL · MAOI toxicity https://litfl.com/maoi-toxicity/"
    },
    {
        num: 7,
        text: "StatPearls · MAOI toxicity https://www.ncbi.nlm.nih.gov/books/NBK459386/"
    },
    {
        num: 8,
        text: "Merck · Serotonin syndrome https://www.merckmanuals.com/en-ca/professional/injuries-poisoning/heat-illness/serotonin-syndrome"
    },
    {
        num: 9,
        text: "AHA · Acute care BP management https://professional.heart.org/en/science-news/management-of-elevated-blood-pressure-in-the-acute-care-setting/top-things-to-know"
    },
    {
        num: 10,
        text: "Austin Health, Australia · MAOI disposition (2025) https://www.austin.org.au/Assets/Files/MAOI_jan2025.pdf"
    },
    {
        num: 11,
        text: "US Poison Control https://www.poison.org/contact-us"
    }
];
export const MAOI_TYRAMINE_CRITICAL_ACTIONS = [
    {
        text: "Evaluate thunderclap headache urgently.",
        nodeId: "maoi-tyramine-screen"
    },
    {
        text: "Check coronary contraindications before slow IV phentolamine.",
        nodeId: "maoi-tyramine-alpha"
    },
    {
        text: "Separate overdose from isolated dietary reactions.",
        nodeId: "maoi-tyramine-dispo"
    }
];
export const MAOI_TYRAMINE_NODES = [
    {
        id: "maoi-tyramine-start",
        module: 1,
        title: "MAOI–tyramine hypertensive crisis",
        body: "**Severe occipital headache, sweating and palpitations after aged cheese or tap beer on phenelzine?** Suspect a catecholamine surge. Hold the MAOI. Assess ABCs, repeat BP now, monitor ECG and SpO₂, obtain IV access and evaluate thunderclap headache urgently.\n**Persistent severe crisis** → check coronary contraindications before phentolamine 5 mg slowly IV. Avoid isolated beta blockade. Call US Poison Control 1-800-222-1222.",
        citation: [
            1,
            2,
            4,
            5,
            7,
            11
        ],
        type: "question",
        options: [
            {
                label: "Screen for acute organ injury",
                next: "maoi-tyramine-screen"
            },
            {
                label: "BP treatment and drugs to avoid",
                next: "maoi-tyramine-bp"
            },
            {
                label: "Exposure and differential",
                next: "maoi-tyramine-clues"
            },
            {
                label: "Observation or admission",
                next: "maoi-tyramine-dispo"
            },
            {
                label: "Case challenge • 228/132",
                next: "maoi-tyramine-case"
            }
        ],
        calculatorLinks: [
            {
                kind: "tree",
                id: "hypertensive-emergency-adult",
                node: "hypertensive-emergency-adult-exc-pheo",
                label: "Adult catecholamine crisis"
            }
        ],
        safetyLevel: "critical"
    },
    {
        id: "maoi-tyramine-screen",
        module: 2,
        title: "Thunderclap headache and organ injury",
        body: "**Urgent noncontrast head CT** for suspected hemorrhage. A normal exam does not exclude SAH. If risk persists after negative CT, pursue LP or CTA per headache pathway.\nCheck mentation, vision, focal deficits, temperature, pulses, chest or back pain, dyspnea and pulmonary edema. Obtain ECG, electrolytes, creatinine and urinalysis. Add serial troponin for suspected ischemia and urgent aortic imaging for possible dissection. Repeat BP and exams frequently. Treat evolving injury in parallel.",
        citation: [
            2,
            3,
            9
        ],
        type: "info",
        next: "maoi-tyramine-bp",
        safetyLevel: "critical"
    },
    {
        id: "maoi-tyramine-bp",
        module: 3,
        title: "BP trajectory and drugs to avoid",
        body: "**Avoid isolated beta blockade** including metoprolol during this surge. Unopposed alpha vasoconstriction may worsen BP. Avoid immediate-release nifedipine and rapid normalization. Dietary reactions can resolve abruptly. Continue monitoring and discuss treatment with Poison Control.",
        citation: [
            1,
            4,
            7
        ],
        type: "question",
        options: [
            {
                label: "Improving without organ injury",
                next: "maoi-tyramine-improving"
            },
            {
                label: "Persistent severe symptomatic hypertension",
                next: "maoi-tyramine-alpha"
            },
            {
                label: "Organ injury or instability",
                next: "maoi-tyramine-icu"
            }
        ],
        safetyLevel: "critical"
    },
    {
        id: "maoi-tyramine-improving",
        module: 3,
        title: "Improving without organ injury",
        body: "Continue monitored reassessment. Consider a benzodiazepine for significant anxiety or agitation under monitoring. Avoid overshoot hypotension as the surge subsides. Exclude overdose and mixed toxicity.",
        citation: [
            4,
            7
        ],
        type: "info",
        next: "maoi-tyramine-dispo",
        safetyLevel: "critical"
    },
    {
        id: "maoi-tyramine-alpha",
        module: 3,
        title: "Persistent crisis • phentolamine",
        body: "**Do not give** with prior or current MI, coronary insufficiency, angina, other evidence of CAD or relevant hypersensitivity.\n**Eligible adult with persistent severe tyramine crisis** → phentolamine 5 mg slowly IV under close hemodynamic monitoring. Alpha blockade reverses vasoconstriction. Reassess BP, rhythm, perfusion and symptoms immediately and frequently. Watch for abrupt hypotension, reflex tachycardia and ischemia.\nNo automatic repeat. If refractory, contraindicated or unavailable, obtain immediate toxicology and critical care guidance for a titratable IV vasodilator tailored to organ injury.",
        citation: [
            1,
            4,
            5,
            7
        ],
        type: "info",
        next: "maoi-tyramine-dispo",
        safetyLevel: "critical"
    },
    {
        id: "maoi-tyramine-clues",
        module: 4,
        title: "Which exposure fits?",
        body: "Ask about the meal, last dose, extra tablets, cold remedies and recent medication changes. Review phenelzine, tranylcypromine and isocarboxazid.\n**Dietary tyramine** in aged cheese, cured meats or tap beer escapes intestinal and hepatic metabolism during MAO inhibition and triggers norepinephrine release. Sudden hypertension, sweating and headache with normal tone and no clonus support this mechanism.\n**Serotonin toxicity** • Look for clonus, hyperreflexia, tremor and rising temperature after SSRIs, dextromethorphan or meperidine. Escalate for rigidity or hyperthermia. Mixed toxicity is possible.\n**Other triggers** • Check cocaine, amphetamines and decongestants. Recurrent unprovoked spells suggest pheochromocytoma. Evaluate thunderclap headache independently.",
        citation: [
            1,
            2,
            4,
            7,
            8
        ],
        type: "question",
        options: [
            {
                label: "Extra dose or uncertain ingestion",
                next: "maoi-tyramine-overdose"
            },
            {
                label: "Evaluate headache and organ injury",
                next: "maoi-tyramine-screen"
            }
        ],
        calculatorLinks: [
            {
                kind: "tree",
                id: "hyperthermia-hub",
                node: "hyper-cooling",
                label: "Hyperthermia Hub • Cooling Principles"
            }
        ]
    },
    {
        id: "maoi-tyramine-dispo",
        module: 5,
        title: "MAOI crisis • observation or admission",
        body: "**ICU** for acute organ injury, ongoing IV BP control, unstable BP, hyperthermia, seizures or altered consciousness.\n**Suspected overdose or mixed toxicity** requires immediate toxicology input and hospital monitoring. Do not use dietary observation timing.\n**Isolated dietary reaction only** • Austin Health suggests 4 hours of monitored observation after complete symptom resolution. Confirm with Poison Control. Admit for recurrence or persistent severe BP.",
        citation: [
            1,
            3,
            7,
            9,
            10
        ],
        type: "question",
        options: [
            {
                label: "Unstable or acute organ injury",
                next: "maoi-tyramine-icu"
            },
            {
                label: "Possible overdose or co-ingestion",
                next: "maoi-tyramine-overdose"
            },
            {
                label: "Isolated dietary reaction",
                next: "maoi-tyramine-observe"
            }
        ],
        calculatorLinks: [
            {
                kind: "tree",
                id: "hypertensive-emergency-adult",
                node: "hypertensive-emergency-adult-dispo",
                label: "Hypertensive emergency • ICU disposition"
            }
        ],
        safetyLevel: "critical"
    },
    {
        id: "maoi-tyramine-icu",
        module: 5,
        title: "Immediate critical care",
        body: "Activate critical care now for acute organ injury, ongoing IV BP control, labile hemodynamics, hyperthermia, seizures or altered consciousness. Tailor IV treatment and targets to organ injury and perfusion. Avoid beta blockers, including for reflex tachycardia. Transfer if monitoring or treatment is unavailable.",
        citation: [
            3,
            6,
            7,
            9
        ],
        type: "result",
        recommendation: "Confirm disposition with Poison Control. Escalate immediately for deterioration.",
        confidence: "recommended",
        safetyLevel: "critical"
    },
    {
        id: "maoi-tyramine-overdose",
        module: 5,
        title: "Overdose or mixed toxicity",
        body: "Hospitalize immediately for suspected phenelzine overdose even if initially well. Severe effects may peak at 24 to 48 hours. Maintain continuous monitoring through this risk period with Poison Control. Assess intent and safety. For co-ingestion, obtain urgent toxicology guidance on monitoring and duration. Escalate to ICU for instability, seizures, hyperthermia or altered consciousness.",
        citation: [
            1,
            6,
            7,
            10
        ],
        type: "result",
        recommendation: "Confirm disposition with Poison Control. Escalate immediately for deterioration.",
        confidence: "recommended",
        safetyLevel: "critical"
    },
    {
        id: "maoi-tyramine-observe",
        module: 5,
        title: "Isolated dietary reaction • observation",
        body: "Austin Health, Australia, suggests **4 hours after symptoms fully resolve** in monitored ED or observation care. Timing begins at resolution, irrespective of meal or arrival time. Repeat BP and neurologic checks. Confirm duration with local Poison Control, especially after IV treatment.\nReassess and admit for recurrence or persistent severe BP. Escalate for instability or organ injury. Continue monitored care for incomplete evaluation. Admit if follow-up is unsafe.",
        citation: [
            4,
            10,
            11
        ],
        type: "info",
        next: "maoi-tyramine-aftercare",
        safetyLevel: "critical"
    },
    {
        id: "maoi-tyramine-aftercare",
        module: 5,
        title: "Discharge safeguards",
        body: "Exclude overdose, mixed toxicity, organ injury and dangerous causes of headache. Require sustained symptom resolution and stable serial BP off IV therapy. Time alone does not establish safety. [Disposition checklist](#/calculator/maoi-dispo)\nArrange prompt BP and psychiatric follow-up. Coordinate with the prescriber before restarting. Maintain phenelzine food and drug precautions for two weeks after stopping. Review aged and fermented foods, tap beer, decongestants, dextromethorphan and serotonergic drugs with pharmacy.\nCall emergency services for recurrent severe headache, chest pain, dyspnea, weakness, confusion, syncope or fever.",
        citation: [
            1,
            7,
            10
        ],
        type: "result",
        recommendation: "Confirm disposition with Poison Control. Escalate immediately for deterioration.",
        confidence: "recommended",
        safetyLevel: "critical"
    },
    {
        id: "maoi-tyramine-case",
        module: 6,
        title: "Wine and cheese tasting • 228/132",
        body: "A 48-year-old taking phenelzine for four months develops abrupt occipital headache, palpitations and sweats after aged cheese and draft beer. Symptoms persist at 45 minutes. HR 112, T 37.6 °C, pupils 6 mm. Alert, nonfocal, normal tone and reflexes, no clonus or tremor. CT shows no bleed. Sinus tachycardia, negative initial troponin, Cr 0.8. Which agent directly treats the persistent pressor crisis?",
        citation: [
            1,
            4,
            7
        ],
        type: "question",
        options: [
            {
                label: "A · Metoprolol 5 mg IV",
                next: "maoi-tyramine-answer-0"
            },
            {
                label: "B · Dantrolene 2.5 mg/kg IV",
                next: "maoi-tyramine-answer-1"
            },
            {
                label: "C · Phentolamine 5 mg IV",
                next: "maoi-tyramine-answer-2"
            },
            {
                label: "D · Cyproheptadine 12 mg PO",
                next: "maoi-tyramine-answer-3"
            },
            {
                label: "E · Haloperidol 5 mg IV",
                next: "maoi-tyramine-answer-4"
            }
        ]
    },
    {
        id: "maoi-tyramine-answer-0",
        module: 6,
        title: "C • Phentolamine 5 mg IV",
        body: "Avoid isolated beta blockade. Alpha-mediated vasoconstriction can intensify. Give slowly after checking coronary contraindications. Alpha blockade targets the norepinephrine surge. Continue the headache evaluation. Avoid isolated beta blockade during the surge.",
        citation: [
            1,
            4,
            5,
            7,
            8
        ],
        type: "info",
        next: "maoi-tyramine-screen"
    },
    {
        id: "maoi-tyramine-answer-1",
        module: 6,
        title: "C • Phentolamine 5 mg IV",
        body: "No anesthetic trigger, rigidity or significant hyperthermia to suggest malignant hyperthermia. Give slowly after checking coronary contraindications. Alpha blockade targets the norepinephrine surge. Continue the headache evaluation. Avoid isolated beta blockade during the surge.",
        citation: [
            1,
            4,
            5,
            7,
            8
        ],
        type: "info",
        next: "maoi-tyramine-screen"
    },
    {
        id: "maoi-tyramine-answer-2",
        module: 6,
        title: "C • Phentolamine 5 mg IV",
        body: "Correct. Give slowly after checking coronary contraindications. Alpha blockade targets the norepinephrine surge. Continue the headache evaluation.  Avoid isolated beta blockade during the surge.",
        citation: [
            1,
            4,
            5,
            7,
            8
        ],
        type: "info",
        next: "maoi-tyramine-screen"
    },
    {
        id: "maoi-tyramine-answer-3",
        module: 6,
        title: "C • Phentolamine 5 mg IV",
        body: "The exam lacks clonus, tremor and hyperreflexia. Serotonin antagonism does not address this pressor mechanism. Give slowly after checking coronary contraindications. Alpha blockade targets the norepinephrine surge. Continue the headache evaluation. Avoid isolated beta blockade during the surge.",
        citation: [
            1,
            4,
            5,
            7,
            8
        ],
        type: "info",
        next: "maoi-tyramine-screen"
    },
    {
        id: "maoi-tyramine-answer-4",
        module: 6,
        title: "C • Phentolamine 5 mg IV",
        body: "The patient is alert and oriented. Antipsychotic sedation does not reverse catecholamine-mediated vasoconstriction. Give slowly after checking coronary contraindications. Alpha blockade targets the norepinephrine surge. Continue the headache evaluation. Avoid isolated beta blockade during the surge.",
        citation: [
            1,
            4,
            5,
            7,
            8
        ],
        type: "info",
        next: "maoi-tyramine-screen"
    }
];
