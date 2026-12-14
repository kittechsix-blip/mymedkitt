export const PSYCHOGENIC_POLYDIPSIA_MODULE_LABELS = [
    "First minutes",
    "Recognition",
    "Paired labs",
    "Treatment",
    "Monitoring",
    "Disposition"
];
export const PSYCHOGENIC_POLYDIPSIA_CRITICAL_ACTIONS = [
    {
        "text": "Treat severe hyponatremic encephalopathy immediately with 3% saline.",
        "nodeId": "pp-bolus"
    },
    {
        "text": "Watch for rapid aquaresis when drinking stops.",
        "nodeId": "pp-monitor"
    },
    {
        "text": "Avoid DDAVP with uncontrolled drinking. Escalate threatened correction limits.",
        "nodeId": "pp-rescue-now"
    }
];
export const PSYCHOGENIC_POLYDIPSIA_CITATIONS = [
    {
        "num": 1,
        "text": "European clinical guideline on hyponatremia. https://academic.oup.com/ejendo/article/170/3/G1/6668028"
    },
    {
        "num": 2,
        "text": "Hypertonic saline and avoiding harm. https://pmc.ncbi.nlm.nih.gov/articles/PMC10332848/"
    },
    {
        "num": 3,
        "text": "Sterns et al. Treatment Guidelines for Hyponatremia. https://pmc.ncbi.nlm.nih.gov/articles/PMC10843202/"
    },
    {
        "num": 4,
        "text": "Endocrine Reviews • SIAD and overcorrection. https://pmc.ncbi.nlm.nih.gov/articles/PMC10502587/"
    },
    {
        "num": 5,
        "text": "DailyMed • desmopressin acetate injection. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2a2a6eba-c5bf-4ee4-bb18-c992ae59dce5"
    },
    {
        "num": 6,
        "text": "Primary polydipsia update. https://pmc.ncbi.nlm.nih.gov/articles/PMC7683824/"
    },
    {
        "num": 7,
        "text": "Endotext • diabetes insipidus testing. https://www.ncbi.nlm.nih.gov/books/NBK537591/"
    },
    {
        "num": 8,
        "text": "Therapeutic relowering after excessive correction. https://pmc.ncbi.nlm.nih.gov/articles/PMC7015090/"
    },
    {
        "num": 9,
        "text": "Verbalis et al. US expert-panel recommendations. https://pubmed.ncbi.nlm.nih.gov/24074529/"
    }
];
export const PSYCHOGENIC_POLYDIPSIA_NODES = [
    {
        "id": "psychogenic-polydipsia-start",
        "module": 1,
        "title": "Adult water intoxication • Assess severity",
        "body": "Support airway and ventilation, monitor, check bedside glucose and obtain urgent sodium. Treat active seizures and pursue other causes of altered mental status in parallel.\n\n**Severe symptoms attributable to hypotonic hyponatremia** require immediate hypertonic saline. Do not wait for urine results, psychiatric history or central access. [1,2,3]\n\n[3% saline bolus](#/info/pp-saline) · [Altered mental status](#/tree/altered-mental-status-hub)\n\nStopping water intake can trigger sudden dilute diuresis. Record hourly urine volume and serial sodium. Avoid reflex desmopressin when drinking cannot be controlled. [2,3,4,5]",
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
                "label": "Severe hyponatremic encephalopathy",
                "next": "pp-bolus",
                "urgency": "critical"
            },
            {
                "label": "New confusion, headache or nausea",
                "next": "pp-moderate"
            },
            {
                "label": "Stable or cause unclear • Evaluate intake and losses",
                "next": "pp-history"
            }
        ]
    },
    {
        "id": "pp-bolus",
        "module": 1,
        "title": "Severe symptoms • 3% sodium chloride",
        "body": "For seizures, coma or respiratory compromise attributed to hyponatremia. Support ABCs, treat seizures and call ICU and nephrology concurrently. [2,3]\n**100 mL IV over 10 min**\n\nUse a functioning peripheral IV if necessary. Verify the concentration. Reassess neurologic status and check sodium after each bolus. Count any doses already administered.\n\n**Repeat only for persistent severe symptoms** while below the initial goal, up to two additional boluses (three total). Aim for an initial 4–6 mmol/L rise within the first hour. Stop boluses earlier if severe symptoms improve or the initial goal is reached. Do not normalize sodium rapidly. [2,3,9]\n\nIf severe symptoms persist after the initial rise or bolus limit, urgently reassess other neurologic causes and obtain critical care guidance. Do not automatically continue boluses.\n\n[Rapid rise or goal achieved](#/info/pp-rescue)",
        "citation": [
            2,
            3,
            9
        ],
        "safetyLevel": "critical",
        "type": "info",
        "next": "pp-monitor"
    },
    {
        "id": "pp-moderate",
        "module": 1,
        "title": "Symptomatic • Monitor now",
        "body": "New symptoms with acute hyponatremia can deteriorate. Arrange immediate monitored medical assessment, repeat sodium and discuss symptom-directed hypertonic treatment with the senior clinician under the local protocol. Do not send to psychiatric care for isolated fluid restriction. [1,2]\n\nIf deterioration suggests severe hyponatremic encephalopathy, open [3% saline](#/info/pp-saline) immediately.",
        "citation": [
            1,
            2
        ],
        "safetyLevel": "warning",
        "type": "info",
        "next": "pp-history"
    },
    {
        "id": "pp-history",
        "module": 2,
        "title": "Did drinking or polyuria come first?",
        "body": "Ask how much was consumed, over what time, why, and when intake stopped. Ask staff or family about repeated refilling, hidden sources, abrupt weight gain, confusion, falls, vomiting or seizures. Obtain prior sodium and time of last known normal.\n\nDistinguish compulsive intake from thirst driven by large urine losses. Ask about nocturia, diabetes, lithium, pituitary disease, exercise, MDMA, diet, heavy beer intake and recent medication changes. Review thiazides, SSRIs, antipsychotics, carbamazepine and desmopressin. Psychiatric history alone cannot establish the cause. [1,4,6,7]",
        "citation": [
            1,
            4,
            6,
            7
        ],
        "type": "info",
        "next": "pp-labs"
    },
    {
        "id": "pp-labs",
        "module": 3,
        "title": "Pair serum and urine samples",
        "body": "Send BMP including glucose, potassium, BUN and creatinine, measured serum osmolality, urine osmolality and urine sodium from the same time point if feasible before fluids. Assess volume status, renal function and diet. Check cortisol and thyroid studies when indicated. [1,4]\n\nInterpret simultaneous samples before therapy when safe. A dilute urine alone cannot diagnose psychogenic polydipsia. [1,4,6,7]\n\nFor Na <135 mmol/L with serum osmolality <275 mOsm/kg, use urine osmolality to assess water excretion. Mixed causes are common. Repeat discordant studies and review timing of treatment.",
        "citation": [
            1,
            4,
            6,
            7
        ],
        "calculatorLinks": [
            {
                "id": "polydipsia-labs",
                "label": "Lab Split"
            }
        ],
        "type": "question",
        "options": [
            {
                "label": "Hypotonic • Urine Osm ≤100 mOsm/kg",
                "next": "pp-dilute"
            },
            {
                "label": "Hypotonic • Urine Osm >100 or pending",
                "next": "pp-mixed"
            },
            {
                "label": "Normal or high sodium, or hypotonicity unclear",
                "next": "pp-other"
            }
        ]
    },
    {
        "id": "pp-dilute",
        "module": 3,
        "title": "Water load or low solute?",
        "body": "Dilute urine suggests vasopressin suppression. Confirm observed excess intake and assess protein and salt intake. Low osmole delivery limits water clearance even with dilute urine. Heavy beer intake, malnutrition and restricted diets may coexist with compulsive drinking. Check for rapidly rising sodium as water intake stops. [1,3,6]",
        "citation": [
            1,
            3,
            6
        ],
        "type": "info",
        "next": "pp-stable"
    },
    {
        "id": "pp-mixed",
        "module": 3,
        "title": "Evaluate impaired water excretion",
        "body": "Urine Osm >100 suggests vasopressin activity or impaired dilution. Excess intake may coexist. Urine Na ≤30 mmol/L suggests low effective arterial volume. Above 30, review diuretics, renal failure and adrenal insufficiency before diagnosing SIAD. Assess thyroid function, nausea, pain and drugs. Pending tests cannot confirm primary polydipsia. Treat shock or severe symptoms immediately. [Sodium Disorders](#/tree/sodium)",
        "citation": [
            1,
            4
        ],
        "type": "info",
        "next": "pp-monitor"
    },
    {
        "id": "pp-other",
        "module": 3,
        "title": "Reassess tonicity and urine volume",
        "body": "Normal or high sodium with high-volume dilute urine raises concern for AVP deficiency or resistance (diabetes insipidus). Check glucose, kidney function, calcium and potassium. Preserve access to water when appropriate. Do not perform unsupervised water deprivation or give a diagnostic DDAVP dose in the ED. [7]\n\nWith low Na and measured Osm ≥275, evaluate glucose, other osmoles, ineffective osmoles such as urea and lab artifact. Confirm effective tonicity and consider direct ion-selective measurement. [Sodium Disorders](#/tree/sodium)",
        "citation": [
            1,
            7
        ],
        "recommendation": "Avoid empiric fluid restriction for unexplained polyuria. Seek endocrine or renal input for suspected diabetes insipidus.",
        "type": "result",
        "confidence": "recommended"
    },
    {
        "id": "pp-stable",
        "module": 4,
        "title": "Stable isolated water excess",
        "body": "Pause excess free water under observation. Supervise beverages, sink access and visitors’ fluids respectfully. Stop unnecessary hypotonic infusions. Document all intake and urine output. Set an individualized, reassessed fluid plan. Avoid empiric normal saline for isolated water excess. Resuscitate shock when present. [1,4,6]\n\nWith low solute intake, even feeding or saline may provoke a brisk diuresis. Coordinate nutrition and electrolyte replacement with renal input. Potassium replacement also contributes to the rise in sodium. [2,3]",
        "citation": [
            1,
            2,
            3,
            4,
            6
        ],
        "type": "info",
        "next": "pp-monitor"
    },
    {
        "id": "pp-monitor",
        "module": 5,
        "title": "Track spontaneous correction",
        "body": "Reassess neurologic status and urine output hourly during active correction. Check sodium after each bolus and every 1–2 h during rapid changes or rescue. A sudden urine output rise above 100 mL/h is a warning to check sodium at least every 2 h until stable. Review all prehospital treatment. [1,2,3,4]\n\nBaseline Na ≤105 mmol/L, severe hypokalemia, malnutrition, alcohol use disorder or advanced liver disease. For chronic or uncertain duration at high risk, aim for 4–6 mmol/L in 24 h and avoid exceeding 8 in any 24 h. At standard risk, use a conservative ceiling of 10 in the first 24 h, 8 per subsequent 24 h and 18 in 48 h. Limits are ceilings, not targets. [1,3]\n\nReview [paired labs](#/calculator/polydipsia-labs) after stabilization. Continue the underlying cause workup.",
        "citation": [
            1,
            2,
            3,
            4
        ],
        "calculatorLinks": [
            {
                "id": "polydipsia-trend",
                "label": "Na Trend"
            }
        ],
        "type": "question",
        "options": [
            {
                "label": "Brisk diuresis, rapid rise or threatened limit",
                "next": "pp-rescue-now"
            },
            {
                "label": "Stable trajectory • Review disposition",
                "next": "pp-dispo"
            }
        ]
    },
    {
        "id": "pp-rescue-now",
        "module": 5,
        "title": "Rapid rise • Call ICU and nephrology",
        "body": "Confirm the sodium and timing, review the highest measured rise, count potassium and all fluids, and measure urine output hourly. If the intended rise is reached or limits are threatened, stop active sodium-raising treatment and call ICU and nephrology. Continue urgent resuscitation when indicated. [1,2,3,4]\n\n**No routine DDAVP clamp in primary polydipsia.** The injection label lists polydipsia and hyponatremia as contraindications. Do not give it when oral intake cannot be reliably restricted. Water retention during continued drinking can worsen cerebral edema. Patients already receiving desmopressin need urgent specialist review before changing therapy. [4,5]\n\nUse chronic correction limits for unknown duration or onset ≥48 h. If limits are threatened or exceeded, discuss replacing free-water losses with IV D5W and, when indicated, controlled relowering to just below the correction ceiling. Recheck sodium every 1–2 h and reassess glucose and fluid balance. Specialist-directed desmopressin rescue for uncontrolled aquaresis is off-label and requires reliable control of intake. [1,3,4,5,8]\n\nWhen onset is documented to be under 48 hours with a previously normal sodium, no chronic component and no major ODS risk, spontaneous correction is common. US/Irish experts generally do not recommend automatic relowering in this group. Continue close monitoring. Psychiatric history alone does not establish acute onset. [3,6]",
        "citation": [
            1,
            2,
            3,
            4,
            5,
            6,
            8
        ],
        "safetyLevel": "critical",
        "type": "info",
        "next": "pp-dispo"
    },
    {
        "id": "pp-dispo",
        "module": 6,
        "title": "Disposition and relapse prevention",
        "body": "**ICU or equivalent** for severe symptoms, repeated boluses, rapid correction, relowering or need for close neurologic monitoring. Admit for significant or unstable hyponatremia, uncertain cause, ongoing drinking or unreliable monitoring. Obtain early nephrology input.\n\nConsider discharge only after medical causes are addressed, symptoms resolve, serial sodium and urine output are stable without active intervention, drinking can be safely supervised and a specific repeat sodium check is booked. No psychiatric transfer during active correction.\n\nCoordinate psychiatry, primary care and facility staff. Review dry mouth and medication effects, triggers, supervised intake, morning and afternoon weights in monitored settings, and a written relapse plan. Return immediately for headache, vomiting, confusion, gait change, seizure or recurrent uncontrolled drinking. [1,3,6]\n\nNew dysarthria, dysphagia, weakness or altered consciousness days after apparent recovery warrants emergency neurologic evaluation for osmotic demyelination and alternative diagnoses. [3]",
        "citation": [
            1,
            3,
            6
        ],
        "recommendation": "Confirm medical stability and a safe intake and follow-up plan before discharge or psychiatric transfer.",
        "type": "result",
        "confidence": "recommended"
    }
];
