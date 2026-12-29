export const SEDATIVE_HYPNOTIC_TOXICITY_NODES = [
    // MODULE 1: RECOGNITION AND SEVERITY
    {
        id: 'sedative-hypnotic-toxicity-start',
        type: 'info',
        module: 1,
        title: 'Sedative-Hypnotic Toxicity',
        body: 'Check airway and breathing first.\n\n\u2022 Benzodiazepine poisoning ranges from mild drowsiness to profound coma [11].\n\u2022 In older adults with benzodiazepine poisoning, respiratory failure and aspiration pneumonia are more frequent [12].\n\u2022 Toxicology screening tests alone do not establish the diagnosis or prognosis [1].',
        citation: [1, 11, 12],
        safetyLevel: 'critical',
        next: 'sedative-hypnotic-toxicity-mimics',
    },
    // MODULE 2: MIMICS AND CO-INGESTANTS
    {
        id: 'sedative-hypnotic-toxicity-mimics',
        type: 'info',
        module: 2,
        title: 'Mimics and Co-ingestants',
        body: '| Consider | How to work it up |\n|---|---|\n| Opioid overdose | In a comatose patient with suspected opioid overdose, give naloxone [1] |\n| Hypoglycemia | Bedside glucose testing [18]; [Hypoglycemia](#/tree/hypoglycemia) |\n| Cyclic antidepressant | Rule out before any flumazenil [10]: [TCA toxidrome](#/tree/tca-toxidrome) |\n| Bromazolam | Ask about pressed tablets; call the poison center [17] |\n\n**Naloxone titration**\n\nTitrate [naloxone](#/drug/naloxone/opioid) to adequate breathing, not to waking. Adult and pediatric doses, and observation: [Opioid toxicity](#/tree/opioid-toxicity/node/opioid-toxicity-population).\n\n**Notes on the evidence**\n\n\u2022 The bedside glucose evidence comes from trauma patients [18].\n\u2022 Among reported flumazenil-associated seizure cases, 42% of patients had overdosed on cyclic antidepressants [10].\n\u2022 Pressed tablets believed to be alprazolam can contain bromazolam [17].',
        citation: [1, 10, 17, 18],
        next: 'sedative-hypnotic-toxicity-airway',
    },
    // MODULE 3: AIRWAY AND SUPPORTIVE CARE
    {
        id: 'sedative-hypnotic-toxicity-airway',
        type: 'question',
        module: 3,
        title: 'Airway and Supportive Care',
        body: 'In comatose patients (GCS 8 or below) with suspected acute poisoning, a conservative strategy of withholding intubation was associated with greater clinical benefit [7]. The trial excluded patients with respiratory distress or SpO2 below 90% on oxygen, shock, a witnessed seizure, acute brain injury, suspected cardiotropic drug poisoning, QRS or QT prolongation, or sole poisoning with a toxin that has an antidote. Its result does not apply to them.\n\nThis is not a reason to delay an intubation that is indicated. If intubation remains indicated despite flumazenil, do it without delay [1].',
        citation: [1, 7],
        safetyLevel: 'critical',
        options: [
            {
                label: 'Intubation indicated now',
                next: 'sedative-hypnotic-toxicity-intubate',
                urgency: 'critical',
            },
            {
                label: 'Intubation not indicated now',
                next: 'sedative-hypnotic-toxicity-flumazenil-check',
            },
        ],
    },
    {
        id: 'sedative-hypnotic-toxicity-intubate',
        type: 'info',
        module: 3,
        title: 'Secure the Airway',
        body: 'Intubate without delay and continue supportive care.\n\nContinue the search for co-ingestants and other causes of coma.',
        citation: [1],
        safetyLevel: 'critical',
        next: 'sedative-hypnotic-toxicity-decontamination',
    },
    // MODULE 4: FLUMAZENIL DECISION AND DOSING
    {
        id: 'sedative-hypnotic-toxicity-flumazenil-check',
        type: 'question',
        module: 4,
        title: 'Is Flumazenil Appropriate?',
        body: 'Do not use flumazenil routinely in suspected benzodiazepine intoxication [8]. It is contraindicated when a proconvulsive drug was co-ingested or the patient has a known history of epilepsy [1].\n\n| Serious adverse events | Patients |\n|---|---|\n| Flumazenil | 12/498 |\n| Placebo | 2/492 |\n\nRisk ratio 3.81 (95% CI 1.28\u201311.39) [8].\n\nAsk about regular benzodiazepine use. Major side effects of flumazenil are seen in patients with chronic high-dose benzodiazepine use [1]. Benzodiazepines should not be discontinued abruptly in patients likely to have physical dependence [2].',
        citation: [1, 2, 8],
        safetyLevel: 'warning',
        options: [
            {
                label: 'Proconvulsive co-ingestant or known epilepsy',
                description: 'Flumazenil is contraindicated',
                next: 'sedative-hypnotic-toxicity-flumazenil-withhold',
                urgency: 'critical',
            },
            {
                label: 'Not using flumazenil',
                description: 'Routine use is not advised',
                next: 'sedative-hypnotic-toxicity-flumazenil-withhold',
            },
            {
                label: 'Selected for flumazenil',
                description: 'No proconvulsive co-ingestant or signs of serious cyclic antidepressant overdose, no known epilepsy, no benzodiazepine given to control a life-threatening condition (status epilepticus, raised intracranial pressure), no hypersensitivity to flumazenil or benzodiazepines, no chronic high-dose benzodiazepine use; risks weighed',
                next: 'sedative-hypnotic-toxicity-flumazenil-dose',
            },
        ],
    },
    {
        id: 'sedative-hypnotic-toxicity-flumazenil-withhold',
        type: 'info',
        module: 4,
        title: 'Supportive Care Without Flumazenil',
        body: 'Continue airway and breathing support and reassess. If intubation becomes indicated, do it without delay [1].',
        citation: [1, 8],
        next: 'sedative-hypnotic-toxicity-decontamination',
    },
    {
        id: 'sedative-hypnotic-toxicity-flumazenil-dose',
        type: 'info',
        module: 4,
        title: 'Flumazenil Dosing and Monitoring',
        body: 'Titrate flumazenil 0.1 mg every 30 s until the patient wakes up [1]. The maximum dose in a benzodiazepine overdose trial was 3 mg [9]. These are adult doses. For a child, get the dose from the poison center.\n\n**After a response**\n\n\u2022 Monitor continuously [1].\n\u2022 Watch for resedation: it occurred in 61% of initial responders [9].\n\u2022 The elimination half-life is about 40\u201380 min, much shorter than that of many benzodiazepines [11].\n\n**If intubation is still indicated**\n\n\u2022 Intubate without delay [1].',
        citation: [1, 9, 11],
        safetyLevel: 'warning',
        next: 'sedative-hypnotic-toxicity-decontamination',
    },
    // MODULE 5: CHARCOAL AND DIALYSIS
    {
        id: 'sedative-hypnotic-toxicity-decontamination',
        type: 'info',
        module: 5,
        title: 'Charcoal and Dialysis',
        body: '**Activated charcoal**\n\n\u2022 Do not give [activated charcoal](#/drug/activated-charcoal) when the airway is not protected [1].\n\u2022 It is appropriate up to 6 h after ingestion for many poisons [5].\n\n**Multiple-dose charcoal**\n\n\u2022 Consider it only after a life-threatening ingestion of specific drugs, including phenobarbital [6].\n\n**Extracorporeal treatment for barbiturates**\n\n\u2022 Restrict it to severe long-acting barbiturate poisoning [3].\n\u2022 Intermittent hemodialysis is the preferred mode [3].',
        citation: [1, 3, 5, 6],
        next: 'sedative-hypnotic-toxicity-agent',
    },
    // MODULE 6: AGENT-SPECIFIC PEARLS
    {
        id: 'sedative-hypnotic-toxicity-agent',
        type: 'question',
        module: 6,
        title: 'Which Agent Is Suspected?',
        body: 'Choose an agent for specific points. With mixed ingestions, review each one that applies.',
        citation: [13, 14, 15, 16],
        options: [
            {
                label: 'GHB',
                next: 'sedative-hypnotic-toxicity-ghb',
            },
            {
                label: 'Baclofen',
                next: 'sedative-hypnotic-toxicity-baclofen',
            },
            {
                label: 'Zolpidem (Z-drug)',
                next: 'sedative-hypnotic-toxicity-zdrug',
            },
            {
                label: 'Alprazolam or pressed tablets',
                next: 'sedative-hypnotic-toxicity-alprazolam',
            },
            {
                label: 'Other, mixed or unknown',
                next: 'sedative-hypnotic-toxicity-withdrawal',
            },
        ],
    },
    {
        id: 'sedative-hypnotic-toxicity-ghb',
        type: 'info',
        module: 6,
        title: 'GHB',
        body: 'From one emergency department series of acute GHB toxicity [15]:\n\n\u2022 Median time to regain consciousness was 90 min.\n\u2022 Only 15% of patients with coma were intubated.\n\nContinue to monitor airway and breathing while the patient is unresponsive.',
        citation: [15],
        next: 'sedative-hypnotic-toxicity-withdrawal',
    },
    {
        id: 'sedative-hypnotic-toxicity-baclofen',
        type: 'info',
        module: 6,
        title: 'Baclofen',
        body: 'Ingestions greater than 200 mg predict delirium, coma and seizures [16].\n\n**Extracorporeal treatment (EXTRIP)**\n\n| Setting | Suggestion |\n|---|---|\n| Acute baclofen poisoning | Suggests against adding it to standard care [4] |\n| Toxicity from therapeutic dosing with kidney impairment | Suggests performing it [4] |',
        citation: [4, 16],
        safetyLevel: 'warning',
        next: 'sedative-hypnotic-toxicity-withdrawal',
    },
    {
        id: 'sedative-hypnotic-toxicity-zdrug',
        type: 'info',
        module: 6,
        title: 'Zolpidem',
        body: 'Acute zolpidem overdose is generally benign and needs no specific therapeutic measures [14].\n\nThis finding is for zolpidem. Still assess for co-ingestants.',
        citation: [14],
        next: 'sedative-hypnotic-toxicity-withdrawal',
    },
    {
        id: 'sedative-hypnotic-toxicity-alprazolam',
        type: 'info',
        module: 6,
        title: 'Alprazolam and Bromazolam',
        body: '\u2022 Alprazolam was significantly more toxic in overdose than other benzodiazepines [13].\n\u2022 Pressed tablets believed to be alprazolam can contain bromazolam [17].\n\u2022 If bromazolam exposure is suspected, call the poison center [17].',
        citation: [13, 17],
        safetyLevel: 'warning',
        next: 'sedative-hypnotic-toxicity-withdrawal',
    },
    // MODULE 7: WITHDRAWAL RISK
    {
        id: 'sedative-hypnotic-toxicity-withdrawal',
        type: 'info',
        module: 7,
        title: 'Withdrawal Risk',
        body: 'Ask about regular benzodiazepine use before discharge or admission orders.\n\nDo not stop benzodiazepines abruptly in patients likely to have physical dependence [2].',
        citation: [2],
        safetyLevel: 'warning',
        next: 'sedative-hypnotic-toxicity-disposition',
    },
    // MODULE 8: DISPOSITION
    {
        id: 'sedative-hypnotic-toxicity-disposition',
        type: 'question',
        module: 8,
        title: 'Disposition',
        body: 'After a suicide attempt, an initial psychiatric assessment must be done in the emergency department [1].',
        citation: [1, 19],
        options: [
            {
                label: 'Reduced consciousness, breathing problem or aspiration',
                next: 'sedative-hypnotic-toxicity-admit',
                urgency: 'critical',
            },
            {
                label: 'Flumazenil was given',
                next: 'sedative-hypnotic-toxicity-post-flumazenil',
                urgency: 'urgent',
            },
            {
                label: 'Asymptomatic and no flumazenil given',
                next: 'sedative-hypnotic-toxicity-release',
            },
        ],
    },
    {
        id: 'sedative-hypnotic-toxicity-admit',
        type: 'result',
        module: 8,
        title: 'Continue Monitored Care',
        body: 'In older adults with benzodiazepine poisoning, respiratory failure and aspiration pneumonia are more frequent [12].\n\nAfter a suicide attempt, an initial psychiatric assessment must be done in the emergency department [1].',
        recommendation: 'Do not discharge while consciousness or breathing is impaired. Continue monitored supportive care and admit to the level of care the patient needs.',
        citation: [1, 12],
        safetyLevel: 'critical',
        confidence: 'recommended',
    },
    {
        id: 'sedative-hypnotic-toxicity-post-flumazenil',
        type: 'result',
        module: 8,
        title: 'Monitor for Resedation',
        body: 'Resedation occurred in 61% of initial responders [9]. The half-life of flumazenil (about 40\u201380 min) is much shorter than that of many benzodiazepines [11].\n\nAfter a suicide attempt, an initial psychiatric assessment must be done in the emergency department [1].',
        recommendation: 'Continue monitoring. Waking after flumazenil does not by itself make the patient ready for discharge.',
        citation: [1, 9, 11],
        safetyLevel: 'warning',
        confidence: 'recommended',
    },
    {
        id: 'sedative-hypnotic-toxicity-release',
        type: 'result',
        module: 8,
        title: 'Asymptomatic: End of Medical Observation',
        body: 'Asymptomatic patients with selected acute intentional ingestions can be released from medical observation in less than six hours [19].\n\nThis does not cover every agent. For phenobarbital or another long-acting barbiturate, baclofen, an extended-release product or suspected bromazolam, call the poison center for the observation period before release.\n\nAfter a suicide attempt, an initial psychiatric assessment must be done in the emergency department [1].\n\nIf the patient is likely to be physically dependent, do not stop benzodiazepines abruptly [2].',
        recommendation: 'Medical release can be considered for selected asymptomatic patients. Complete the psychiatric assessment when self-harm is involved.',
        citation: [1, 2, 19],
        confidence: 'recommended',
    },
];
export const SEDATIVE_HYPNOTIC_TOXICITY_NODE_COUNT = SEDATIVE_HYPNOTIC_TOXICITY_NODES.length;
export const SEDATIVE_HYPNOTIC_TOXICITY_MODULE_LABELS = [
    'Recognition',
    'Mimics',
    'Airway',
    'Flumazenil',
    'Charcoal / Dialysis',
    'Agents',
    'Withdrawal',
    'Disposition',
];
export const SEDATIVE_HYPNOTIC_TOXICITY_CRITICAL_ACTIONS = [
    {
        text: 'Intubate without delay when intubation is indicated.',
        nodeId: 'sedative-hypnotic-toxicity-airway',
    },
    {
        text: 'Check for opioid overdose, hypoglycemia and co-ingestants.',
        nodeId: 'sedative-hypnotic-toxicity-mimics',
    },
    {
        text: 'No routine flumazenil; contraindicated with a proconvulsive co-ingestant or known epilepsy.',
        nodeId: 'sedative-hypnotic-toxicity-flumazenil-check',
    },
    {
        text: 'No activated charcoal with an unprotected airway.',
        nodeId: 'sedative-hypnotic-toxicity-decontamination',
    },
    {
        text: 'Do not stop benzodiazepines abruptly when dependence is likely.',
        nodeId: 'sedative-hypnotic-toxicity-withdrawal',
    },
];
export const SEDATIVE_HYPNOTIC_TOXICITY_CITATIONS = [
    {
        num: 1,
        text: 'Management of pharmaceutical and recreational drug poisoning (Ann Intensive Care 2020). https://pmc.ncbi.nlm.nih.gov/articles/PMC7683636/',
    },
    {
        num: 2,
        text: 'Joint Clinical Practice Guideline on Benzodiazepine Tapering: Considerations When Risks Outweigh Benefits (2025). https://pmc.ncbi.nlm.nih.gov/articles/PMC12463801/',
    },
    {
        num: 3,
        text: 'Extracorporeal treatment for barbiturate poisoning: recommendations from the EXTRIP Workgroup (2014). https://pubmed.ncbi.nlm.nih.gov/24998037/',
    },
    {
        num: 4,
        text: 'Recommendations from the EXTRIP workgroup on extracorporeal treatment for baclofen poisoning (2021). https://pubmed.ncbi.nlm.nih.gov/34358487/',
    },
    {
        num: 5,
        text: 'Recommendations from the Clinical Toxicology Recommendations Collaborative on the administration of activated charcoal in acute oral overdose (2026). https://pubmed.ncbi.nlm.nih.gov/41906697/',
    },
    {
        num: 6,
        text: 'Position statement and practice guidelines on the use of multi-dose activated charcoal in the treatment of acute poisoning (1999). https://pubmed.ncbi.nlm.nih.gov/10584586/',
    },
    {
        num: 7,
        text: 'Effect of Noninvasive Airway Management of Comatose Patients With Acute Poisoning: A Randomized Clinical Trial (2023). https://pubmed.ncbi.nlm.nih.gov/38019968/',
    },
    {
        num: 8,
        text: 'Adverse Events Associated with Flumazenil Treatment for the Management of Suspected Benzodiazepine Intoxication: A Systematic Review with Meta-Analyses of Randomised Trials (2016). https://pubmed.ncbi.nlm.nih.gov/26096314/',
    },
    {
        num: 9,
        text: 'Treatment of benzodiazepine overdose with flumazenil (1992). https://pubmed.ncbi.nlm.nih.gov/1286503/',
    },
    {
        num: 10,
        text: 'Flumazenil and seizures: analysis of 43 cases (1992). https://pubmed.ncbi.nlm.nih.gov/1611650/',
    },
    {
        num: 11,
        text: 'Continuous Flumazenil Infusion and Time to Consciousness Recovery in Benzodiazepine Poisoning: A Retrospective Cohort Study (2025). https://pmc.ncbi.nlm.nih.gov/articles/PMC12429454/',
    },
    {
        num: 12,
        text: 'Benzodiazepine poisoning in elderly (2016). https://pubmed.ncbi.nlm.nih.gov/27295906/',
    },
    {
        num: 13,
        text: 'Alprazolam is relatively more toxic than other benzodiazepines in overdose (2004). https://pubmed.ncbi.nlm.nih.gov/15206998/',
    },
    {
        num: 14,
        text: 'Acute zolpidem poisoning: analysis of 344 cases (1994). https://pubmed.ncbi.nlm.nih.gov/8057398/',
    },
    {
        num: 15,
        text: 'Presentations to an urban emergency department in Switzerland due to acute \u03b3-hydroxybutyrate toxicity (2016). https://pmc.ncbi.nlm.nih.gov/articles/PMC5007834/',
    },
    {
        num: 16,
        text: 'Baclofen overdose: defining the spectrum of toxicity. https://pubmed.ncbi.nlm.nih.gov/16454779/',
    },
    {
        num: 17,
        text: 'Notes from the Field: Seizures, Hyperthermia, and Myocardial Injury in Three Young Adults Who Consumed Bromazolam Disguised as Alprazolam (MMWR 2024). https://www.cdc.gov/mmwr/volumes/72/wr/mm725253a5.htm',
    },
    {
        num: 18,
        text: 'Hypoglycemia in multiple trauma victims. https://pubmed.ncbi.nlm.nih.gov/9928686/',
    },
    {
        num: 19,
        text: 'Emergency department observation of poisoned patients: how long is necessary? (1999). https://pubmed.ncbi.nlm.nih.gov/10490249/',
    },
];
