export const WERNICKE_ENCEPHALOPATHY_NODES = [
    // MODULE 1: GLUCOSE
    {
        id: 'wernicke-encephalopathy-start',
        type: 'question',
        module: 1,
        title: 'Suspected Wernicke: Check Glucose Now',
        body: 'Wernicke encephalopathy is a medical emergency: treat on suspicion with parenteral [thiamine](#/drug/thiamine/Wernicke encephalopathy). [1][2]\n\nCheck glucose in the patient who appears intoxicated, and treat a value below 72 mg/dL (4 mmol/L). [4]',
        citation: [1, 2, 4],
        safetyLevel: 'critical',
        options: [
            {
                label: 'Glucose below 72 mg/dL (4 mmol/L)',
                next: 'wernicke-encephalopathy-hypoglycemia',
                urgency: 'critical',
            },
            {
                label: 'Glucose 72 mg/dL (4 mmol/L) or above',
                next: 'wernicke-encephalopathy-recognition',
            },
        ],
    },
    {
        id: 'wernicke-encephalopathy-hypoglycemia',
        type: 'info',
        module: 1,
        title: 'Hypoglycemia: Do Not Delay Glucose',
        body: 'Do not delay treatment of hypoglycemia in order to give thiamine first. [12]\n\n**Adults**\nOnce hypoglycemia is confirmed in an obtunded, comatose or convulsing patient: [50% dextrose](#/drug/dextrose/Hypoglycemia) 50\u2013100 mL IV bolus. [4]\n\n**Children**\nAvoid D50W. Doses from the drug card:\n\u2022 Child: D10W 5 mL/kg IV, which is 0.5 g/kg\n\u2022 Neonate: D10W 2 mL/kg IV\n\n[Hypoglycemia](#/tree/hypoglycemia)\n\n**Thiamine**\nGive parenteral [thiamine](#/drug/thiamine/Wernicke encephalopathy) immediately as well. [1][2]\n\n**Why thiamine goes in with the glucose**\n\u2022 EFNS: give thiamine before any carbohydrate. [1]\n\u2022 Bariatric surgery guidance warns that glucose given to a thiamine-deficient patient can precipitate Wernicke\u2013Korsakoff syndrome. [3] That is the reason to give thiamine now. It is not a reason to withhold glucose from a hypoglycemic patient. [12]\n\u2022 A veterans study of dextrose given before thiamine identified no cases of Wernicke encephalopathy. [12]',
        citation: [1, 2, 3, 4, 12],
        safetyLevel: 'critical',
        next: 'wernicke-encephalopathy-recognition',
    },
    // MODULE 2: RECOGNITION
    {
        id: 'wernicke-encephalopathy-recognition',
        type: 'info',
        module: 2,
        title: 'Recognize It Without the Full Triad',
        body: 'In patients with alcohol use, diagnose clinically when **two of four** signs are present. [1]\n\n| Sign | Finding |\n|---|---|\n| 1 | Dietary deficiency |\n| 2 | Eye signs |\n| 3 | Cerebellar dysfunction |\n| 4 | Altered mental state or mild memory impairment |\n\nDo not wait for the full triad. In a necropsy-diagnosed series only 16% had the classical triad, and 19% had no documented clinical signs. [7]\n\nSigns differ between patients with and without alcohol use; take this into account. [1]',
        citation: [1, 7],
        next: 'wernicke-encephalopathy-risk',
    },
    // MODULE 3: RISK
    {
        id: 'wernicke-encephalopathy-risk',
        type: 'info',
        module: 3,
        title: 'Who Is at Risk, With or Without Alcohol',
        body: '**Alcohol use**\n\u2022 In alcohol withdrawal, look for risk factors for Wernicke\u2013Korsakoff syndrome. [2]\n\n**Without alcohol use**\n\u2022 Nonalcoholic patients were diagnosed later: median 4 days versus 1 day with alcohol use. [8]\n\n**After bariatric surgery**\n\u2022 Prolonged vomiting or dysphagia signals a risk of thiamine deficiency. [3]\n\n**Hyperemesis gravidarum**\n\u2022 In a series of 12 cases of Wernicke encephalopathy with hyperemesis, altered mental status was the most frequent feature of the classical triad. [10]\n\n[Hyperemesis](#/tree/hyperemesis)',
        citation: [2, 3, 8, 10],
        next: 'wernicke-encephalopathy-suspicion',
    },
    {
        id: 'wernicke-encephalopathy-suspicion',
        type: 'question',
        module: 3,
        title: 'Which Patient Is This?',
        body: 'Thiamine is indicated for suspected as well as manifest disease. [1] All at-risk patients admitted to the emergency department should receive parenteral thiamine. [1]',
        citation: [1, 2],
        options: [
            {
                label: 'Wernicke suspected or present',
                next: 'wernicke-encephalopathy-treatment',
                urgency: 'critical',
            },
            {
                label: 'Alcohol withdrawal with risk factors, not suspected',
                next: 'wernicke-encephalopathy-withdrawal',
                urgency: 'urgent',
            },
            {
                label: 'Other at-risk patient, not suspected',
                next: 'wernicke-encephalopathy-at-risk',
                urgency: 'urgent',
            },
            {
                label: 'Not suspected and not known to be at risk',
                next: 'wernicke-encephalopathy-other-cause',
            },
        ],
    },
    {
        id: 'wernicke-encephalopathy-withdrawal',
        type: 'result',
        module: 3,
        title: 'Alcohol Withdrawal With Risk Factors',
        body: 'Offer parenteral [thiamine](#/drug/thiamine/Wernicke encephalopathy) 300–1500 mg/day for 3–5 days. [2]\n\nIf Wernicke encephalopathy becomes suspected, treat it as a medical emergency with immediate parenteral thiamine. [2]\n\n[Alcohol withdrawal](#/tree/alcohol-withdrawal)',
        citation: [1, 2, 14],
        recommendation: 'Give parenteral thiamine 300\u20131500 mg/day for 3\u20135 days.',
        confidence: 'recommended',
        treatment: {
            firstLine: {
                drug: 'Thiamine',
                dose: '300\u20131500 mg/day',
                route: 'IV',
                frequency: 'Total daily dose',
                duration: '3\u20135 days',
                notes: 'BAP guideline, alcohol withdrawal with risk factors for Wernicke\u2013Korsakoff syndrome. BAP specifies parenteral thiamine; IV is one parenteral route. [2]',
            },
            monitoring: 'Watch for anaphylaxis with IV thiamine; have treatment and resuscitation facilities available. [14]',
        },
    },
    {
        id: 'wernicke-encephalopathy-at-risk',
        type: 'result',
        module: 3,
        title: 'At Risk: Give Parenteral Thiamine',
        body: 'Give parenteral [thiamine](#/drug/thiamine/Wernicke encephalopathy) to all at-risk patients admitted to the emergency department. [1] EFNS gives no dose for this group. For comparison, the BAP range in alcohol withdrawal with risk factors is parenteral 300\u20131500 mg/day for 3\u20135 days. [2]\n\nAfter bariatric surgery with prolonged vomiting or poor intake, consider admission and immediate parenteral thiamine. Do not delay pending blood results. [3]\n\nIV thiamine: have anaphylaxis treatment and resuscitation facilities available. [14]',
        citation: [1, 2, 3, 14],
        recommendation: 'Give parenteral thiamine. Return to this consult if Wernicke encephalopathy becomes suspected.',
        confidence: 'recommended',
    },
    // MODULE 4: THIAMINE
    {
        id: 'wernicke-encephalopathy-treatment',
        type: 'info',
        module: 4,
        title: 'Give Parenteral Thiamine Now',
        body: '[Thiamine](#/drug/thiamine/Wernicke encephalopathy) **200 mg three times daily, preferably IV, before any carbohydrate.** [1] Do not delay glucose for hypoglycemia. [12]\n\nIf total blood thiamine is measured, draw the sample immediately before the dose. [1] After bariatric surgery, do not hold treatment for blood results. [3]\n\n**Published dosing**\n\n| Source | Population | Thiamine |\n|---|---|---|\n| EFNS [1] | Suspected or manifest Wernicke | 200 mg three times daily |\n| BAP [2] | Alcohol withdrawal with risk factors | Parenteral 300\u20131500 mg/day for 3\u20135 days |\n\n**The drug card differs**\nThe [thiamine](#/drug/thiamine/Wernicke encephalopathy) card lists a higher regimen: 500 mg IV three times daily for 3 days, then 250 mg IV daily for 3\u20135 days\n\nThat is 1500 mg/day at the start, the top of the BAP range. Both regimens are in use; follow local protocol.\n\n**Dose comparison trial**\nSymptomatic patients (N = 127) received 100 mg, 300 mg or 500 mg, each three times daily for 5 days. There was no clear benefit of high-dose thiamine over intermediate or lower doses. [5]\n\nOne trial site\u2019s protocol gave 100 mg IV in a 100 mL bag of 0.9% saline. [5]\n\n**Magnesium**\nRemember magnesium: it is required to convert thiamine to its active form. [2]',
        citation: [1, 2, 3, 5, 12],
        safetyLevel: 'critical',
        next: 'wernicke-encephalopathy-safety',
    },
    // MODULE 5: SAFETY
    {
        id: 'wernicke-encephalopathy-safety',
        type: 'info',
        module: 5,
        title: 'IV Thiamine Safety',
        body: 'IV thiamine is well tolerated: a prospective safety study reported 12 adverse reactions (1.1%). [13]\n\nAnaphylaxis can occur. A case report describes cardiac arrest from anaphylactic shock after IV thiamine. [14]\n\nHave anaphylaxis treatment and resuscitation facilities available. [14]\n\n[Anaphylaxis](#/tree/anaphylaxis)',
        citation: [13, 14],
        safetyLevel: 'warning',
        next: 'wernicke-encephalopathy-mimics',
    },
    // MODULE 6: MIMICS
    {
        id: 'wernicke-encephalopathy-mimics',
        type: 'info',
        module: 6,
        title: 'Mimics and Coexisting Causes',
        body: 'Thiamine is indicated for suspected as well as manifest Wernicke encephalopathy. [1]\n\n| Condition | What to know | Work up |\n|---|---|---|\n| Hypoglycemia | Can accompany apparent intoxication [4] | Check glucose; treat below 72 mg/dL (4 mmol/L) [4] |\n| Hepatic encephalopathy | Can hide Wernicke: four-sign criteria sensitivity fell to 50% with both [6] | Do not let it exclude Wernicke [6] |\n| Artery of Percheron infarction | Altered mental status, memory impairment, coma, vertical gaze palsy [15] | Consider stroke evaluation [15] |\n\n[Stroke](#/tree/stroke) | [Altered mental status](#/tree/altered-mental-status-hub)',
        citation: [1, 4, 6, 15],
        next: 'wernicke-encephalopathy-testing',
    },
    {
        id: 'wernicke-encephalopathy-other-cause',
        type: 'result',
        module: 6,
        title: 'Work Up Other Causes and Reassess',
        body: 'Missing signs do not exclude the diagnosis: 19% of a necropsy-diagnosed series had no documented clinical signs. [7]\n\n\u2022 Hypoglycemia: check glucose. [4]\n\u2022 Artery of Percheron infarction: altered mental status, memory impairment, coma, vertical gaze palsy. [15]\n\n[Altered mental status](#/tree/altered-mental-status-hub) | [Stroke](#/tree/stroke)',
        citation: [1, 4, 7, 15],
        recommendation: 'Evaluate other causes. If Wernicke encephalopathy becomes suspected, or a risk factor appears, give parenteral thiamine.',
        confidence: 'recommended',
    },
    // MODULE 7: MRI AND LABS
    {
        id: 'wernicke-encephalopathy-testing',
        type: 'info',
        module: 7,
        title: 'MRI and Laboratory Testing',
        body: '**MRI**\nUse MRI to support the diagnosis of acute Wernicke encephalopathy, with or without alcohol use. [1]\n\n\u2022 Typical finding: symmetric medial thalamic lesions, seen in 80% of patients in one imaging series. [9]\n\u2022 MRI can miss cases: in a hyperemesis series, consistent lesions were seen in only 66.6% (8/12). [10]\n\n**Blood thiamine**\nIf total blood thiamine is measured, draw it immediately before giving thiamine. [1] Do not hold treatment for the result after bariatric surgery. [3]',
        citation: [1, 3, 9, 10],
        next: 'wernicke-encephalopathy-disposition',
    },
    // MODULE 8: DISPOSITION
    {
        id: 'wernicke-encephalopathy-disposition',
        type: 'result',
        module: 8,
        title: 'Disposition and Prognosis',
        body: 'Untreated, about 80% of cases progress to Korsakoff psychosis. [2]\n\nAfter bariatric surgery with prolonged vomiting or poor intake, consider admission and immediate parenteral thiamine. [3]\n\n**Spanish admissions with Wernicke as the main diagnosis** [11]\n\u2022 In-hospital mortality: 3.7% (n = 91).\n\u2022 Independently associated with death: malnutrition (OR 1.64), cancer (OR 2.11), active infection (OR 5.79).',
        citation: [1, 2, 3, 11, 12, 14],
        recommendation: 'Medical emergency: admit and continue parenteral thiamine three times daily. Do not wait for test results to confirm the suspicion.',
        safetyLevel: 'critical',
        confidence: 'recommended',
        treatment: {
            firstLine: {
                drug: 'Thiamine',
                dose: '200 mg',
                route: 'IV',
                frequency: 'Three times daily',
                duration: 'No fixed duration in EFNS',
                notes: 'EFNS: IV is the preferred route. Give before any carbohydrate, without delaying treatment of hypoglycemia. [1][12]',
            },
            otherOption: {
                drug: 'Thiamine',
                dose: '300\u20131500 mg/day',
                route: 'IV',
                frequency: 'Total daily dose',
                duration: '3\u20135 days',
                notes: 'BAP, for alcohol withdrawal with risk factors for Wernicke\u2013Korsakoff syndrome. BAP specifies parenteral thiamine; IV is one parenteral route. [2]',
            },
            monitoring: 'Watch for anaphylaxis with IV thiamine; have treatment and resuscitation facilities available. [14]',
        },
    },
];
export const WERNICKE_ENCEPHALOPATHY_NODE_COUNT = WERNICKE_ENCEPHALOPATHY_NODES.length;
export const WERNICKE_ENCEPHALOPATHY_MODULE_LABELS = [
    'Glucose',
    'Recognition',
    'Risk',
    'Thiamine',
    'Safety',
    'Mimics',
    'MRI and Labs',
    'Disposition',
];
export const WERNICKE_ENCEPHALOPATHY_CRITICAL_ACTIONS = [
    {
        text: 'Treat suspected Wernicke encephalopathy immediately with parenteral thiamine.',
        nodeId: 'wernicke-encephalopathy-treatment',
    },
    {
        text: 'Do not delay treatment of hypoglycemia to give thiamine first.',
        nodeId: 'wernicke-encephalopathy-hypoglycemia',
    },
    {
        text: 'Do not wait for the full triad.',
        nodeId: 'wernicke-encephalopathy-recognition',
    },
    {
        text: 'Give parenteral thiamine to at-risk emergency department admissions.',
        nodeId: 'wernicke-encephalopathy-at-risk',
    },
];
export const WERNICKE_ENCEPHALOPATHY_CITATIONS = [
    {
        num: 1,
        text: 'EFNS guidelines for diagnosis, therapy and prevention of Wernicke encephalopathy. https://pubmed.ncbi.nlm.nih.gov/20642790/',
    },
    {
        num: 2,
        text: 'Evidence-based consensus guidelines for the pharmacological management of substance dependence (British Association for Psychopharmacology, 2026). https://pmc.ncbi.nlm.nih.gov/articles/PMC13222391/',
    },
    {
        num: 3,
        text: 'British Obesity and Metabolic Surgery Society Guidelines on perioperative and postoperative biochemical monitoring and micronutrient replacement (2020). https://pmc.ncbi.nlm.nih.gov/articles/PMC7583474/',
    },
    {
        num: 4,
        text: 'Brazilian Psychiatric Association Consensus for the Management of Acute Intoxication (2024). https://pmc.ncbi.nlm.nih.gov/articles/PMC11332681/',
    },
    {
        num: 5,
        text: 'What is the optimum thiamine dose to treat or prevent Wernicke\u2019s encephalopathy or Wernicke-Korsakoff syndrome? Results of a randomized controlled trial. https://pmc.ncbi.nlm.nih.gov/articles/PMC9321884/',
    },
    {
        num: 6,
        text: 'Operational criteria for the classification of chronic alcoholics: identification of Wernicke\u2019s encephalopathy. https://pubmed.ncbi.nlm.nih.gov/9010400/',
    },
    {
        num: 7,
        text: 'Clinical signs in the Wernicke-Korsakoff complex: a retrospective analysis of 131 cases diagnosed at necropsy. https://pubmed.ncbi.nlm.nih.gov/3701343/',
    },
    {
        num: 8,
        text: 'Differences Between Alcoholic and Nonalcoholic Patients With Wernicke Encephalopathy: A Multicenter Observational Study. https://pubmed.ncbi.nlm.nih.gov/28578781/',
    },
    {
        num: 9,
        text: 'MR imaging findings in 56 patients with Wernicke encephalopathy: nonalcoholics may differ from alcoholics. https://pubmed.ncbi.nlm.nih.gov/18945789/',
    },
    {
        num: 10,
        text: 'Wernicke Encephalopathy Related to Hyperemesis Gravidarum: A Retrospective Study of 12 Cases. https://pmc.ncbi.nlm.nih.gov/articles/PMC11824303/',
    },
    {
        num: 11,
        text: 'Increasing Hospitalizations for Wernicke Encephalopathy in Spain: A Nationwide Population-Based Study. https://pmc.ncbi.nlm.nih.gov/articles/PMC12941529/',
    },
    {
        num: 12,
        text: 'Prevalence of Wernicke\u2019s Encephalopathy When Receiving Dextrose Before Thiamine: A National Study of Veterans. https://pubmed.ncbi.nlm.nih.gov/40873301/',
    },
    {
        num: 13,
        text: 'A toxicity study of parenteral thiamine hydrochloride. https://pubmed.ncbi.nlm.nih.gov/2757284/',
    },
    {
        num: 14,
        text: 'Anaphylactic shock and cardiac arrest caused by thiamine infusion. https://pubmed.ncbi.nlm.nih.gov/23853017/',
    },
    {
        num: 15,
        text: 'Acute Onset of Hypersomnolence and Aphasia Secondary to an Artery of Percheron Infarct and a Proposed Emergency Room Evaluation. https://pubmed.ncbi.nlm.nih.gov/31093385/',
    },
];
