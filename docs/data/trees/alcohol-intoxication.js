export const ALCOHOL_INTOXICATION_NODES = [
    // MODULE 1: RECOGNITION AND RED FLAGS
    {
        id: 'alcohol-intoxication-start',
        type: 'info',
        module: 1,
        title: 'Alcohol Intoxication: Immediate Checks',
        body: 'Airway protection and maintenance of breathing come first.\n\n1. Assess the airway and breathing.\n2. Check pulse, respiratory rate, blood pressure, temperature and oxygen saturation.\n3. Measure blood glucose.\n\n[Airway and intubation decision](#/tree/alcohol-intoxication/node/alcohol-intoxication-airway) | [Low glucose](#/tree/alcohol-intoxication/node/alcohol-intoxication-hypoglycemia)',
        citation: [1],
        safetyLevel: 'critical',
        next: 'alcohol-intoxication-red-flags'
    },
    {
        id: 'alcohol-intoxication-red-flags',
        type: 'info',
        module: 1,
        title: 'Red Flags for Critical Illness',
        body: 'In a large ED cohort presenting for acute alcohol intoxication, 325 encounters (1%) used critical care resources. These findings were associated with critical illness:\n\n| Finding | Adjusted odds ratio |\n|---|---|\n| Hypoglycemia | 9.2 |\n| Fever | 7.6 |\n| Hypothermia | 4.2 |\n| Hypotension | 3.8 |\n| Hypoxia | 3.8 |\n| Parenteral sedation | 2.4 |\n| Tachycardia | 1.8 |',
        citation: [7],
        safetyLevel: 'warning',
        next: 'alcohol-intoxication-level'
    },
    {
        id: 'alcohol-intoxication-level',
        type: 'info',
        module: 1,
        title: 'Blood Alcohol Level and Its Limits',
        body: 'In drinkers without tolerance:\n\n| Blood alcohol (mg/dL) | Effect |\n|---|---|\n| 150\u2013250 | Clinically apparent intoxication |\n| 350 | Stupor and coma |\n| Above 450 | Can be fatal |\n\nIn ED patients, clinical features of intoxication correlated poorly with the ethanol level.',
        citation: [1, 12],
        next: 'alcohol-intoxication-mimics'
    },
    // MODULE 2: MIMICS AND CO-INGESTIONS
    {
        id: 'alcohol-intoxication-mimics',
        type: 'info',
        module: 2,
        title: 'Mimics and Altered Mental Status',
        body: '**Metabolic causes**\n\u2022 Hypoglycemia\n\u2022 Electrolyte imbalance\n\u2022 Hyperosmolar state\n\n**Encephalopathy and other substances**\n\u2022 Encephalopathies\n\u2022 Methanol\n\u2022 Lithium\n\u2022 Barbiturates\n\u2022 Benzodiazepines\n\u2022 Isoniazid\n\n**Critical diagnoses found in patients who presented as intoxicated**\n\n| Diagnosis | Per 1,000 ED encounters |\n|---|---|\n| Acute hypoxic respiratory failure | 3.1 |\n| Alcohol withdrawal | 1.7 |\n| Sepsis or infection | 1.1 |\n| Intracranial hemorrhage | 1.0 |\n\n[Altered mental status](#/tree/altered-mental-status-hub)',
        citation: [1, 7],
        next: 'alcohol-intoxication-opioid'
    },
    {
        id: 'alcohol-intoxication-opioid',
        type: 'question',
        module: 2,
        title: 'Is Opioid Co-Ingestion Suspected?',
        body: 'Consider other substances alongside alcohol.',
        citation: [1],
        options: [
            {
                label: 'Opioid intoxication suspected',
                next: 'alcohol-intoxication-naloxone',
                urgency: 'urgent'
            },
            {
                label: 'Opioid intoxication not suspected',
                next: 'alcohol-intoxication-head'
            }
        ]
    },
    {
        id: 'alcohol-intoxication-naloxone',
        type: 'info',
        module: 2,
        title: 'Opioid Co-Ingestion: Naloxone',
        body: '[Naloxone](#/drug/naloxone/opioid) | [Opioid toxicity](#/tree/opioid-toxicity)\n\n| Situation | IV dose |\n|---|---|\n| Opioid intoxication | 0.2\u20130.4 mg |\n| Apnea or cardiorespiratory arrest | 1\u20132 mg |\n| Repeat | Every 2\u20133 minutes |\n| Maximum | 10 mg |',
        citation: [1],
        safetyLevel: 'warning',
        next: 'alcohol-intoxication-head'
    },
    // MODULE 3: HEAD AND CERVICAL SPINE INJURY
    {
        id: 'alcohol-intoxication-head',
        type: 'info',
        module: 3,
        title: 'Occult Head Injury',
        body: 'An unresponsive intoxicated patient may have an occult head injury. Consider head CT to detect intracranial pathology when the sensorium is altered.\n\n[Head trauma](#/tree/head-trauma)\n\n| Population | Head CT finding |\n|---|---|\n| Intoxicated blunt trauma patients selected for CT | Intracranial injury in 231 of 3,356 (6.9%) |\n| Frequent ED users with alcohol use disorders | 3% of scans positive for acute intracranial hemorrhage |',
        citation: [1, 13, 14],
        safetyLevel: 'warning',
        next: 'alcohol-intoxication-cspine'
    },
    {
        id: 'alcohol-intoxication-cspine',
        type: 'info',
        module: 3,
        title: 'Cervical Spine in the Intoxicated Patient',
        body: 'When the cervical spine needs evaluation, CT-based clearance in intoxicated patients appears safe and may avoid unnecessary prolonged immobilization.\n\n[Cervical spine injuries](#/tree/cervical-spine)',
        citation: [15],
        next: 'alcohol-intoxication-airway'
    },
    // MODULE 4: AIRWAY AND SUPPORTIVE CARE
    {
        id: 'alcohol-intoxication-airway',
        type: 'question',
        module: 4,
        title: 'Airway Protection and Intubation Decision',
        body: 'Respiratory depression from alcohol can be fatal. Base the intubation decision on aspiration risk factors. Absent protective reflexes are associated with a significantly higher risk of aspiration.\n\nA low GCS alone does not mandate intubation: among alcohol-intoxicated patients with GCS < 9 and no traumatic brain injury, 110 (75.9%) had no secured airway. Use special caution with trauma, other intoxications or other diseases.\n\nIn a randomized trial of comatose patients with suspected acute poisoning, withholding intubation gave a clinical benefit on the primary end point (win ratio 1.85).',
        citation: [1, 8, 9, 10],
        safetyLevel: 'critical',
        options: [
            {
                label: 'Breathing inadequate, reflexes absent or other aspiration risk',
                next: 'alcohol-intoxication-airway-risk',
                urgency: 'critical'
            },
            {
                label: 'Breathing adequate and no aspiration risk factor found',
                next: 'alcohol-intoxication-supportive'
            }
        ]
    },
    {
        id: 'alcohol-intoxication-airway-risk',
        type: 'info',
        module: 4,
        title: 'Airway at Risk',
        body: 'Protect the airway and maintain breathing first. Decide on intubation from the aspiration risk factors, not from the GCS alone.\n\nSeverely intoxicated patients should be admitted to a setting that can provide high-dependency or intensive care.',
        citation: [1, 8, 9],
        safetyLevel: 'critical',
        next: 'alcohol-intoxication-supportive'
    },
    {
        id: 'alcohol-intoxication-supportive',
        type: 'info',
        module: 4,
        title: 'Supportive Care and IV Fluids',
        body: '\u2022 Measure blood glucose, plasma electrolytes and blood gases, and repeat them as often as possible.\n\u2022 Give IV fluids to counter dehydration and maintain urine output.\n\u2022 In uncomplicated intoxication, adding IV normal saline to observation does not shorten ED length of stay.',
        citation: [1, 11],
        next: 'alcohol-intoxication-agitation'
    },
    // MODULE 5: AGITATION AND SEDATION
    {
        id: 'alcohol-intoxication-agitation',
        type: 'question',
        module: 5,
        title: 'Agitation or Violence?',
        body: 'Start with a concerned, non-threatening approach.',
        citation: [1],
        options: [
            {
                label: 'Agitation or violence needing medication',
                next: 'alcohol-intoxication-sedation',
                urgency: 'urgent'
            },
            {
                label: 'No medication needed for agitation',
                next: 'alcohol-intoxication-hypoglycemia'
            }
        ]
    },
    {
        id: 'alcohol-intoxication-sedation',
        type: 'info',
        module: 5,
        title: 'Agitation and Sedation Doses',
        body: 'Use sedatives judiciously to avoid over-sedation. Parenteral sedation was associated with critical illness in patients presenting for alcohol intoxication.\n\n| Option | Dose |\n|---|---|\n| [Droperidol](#/drug/droperidol/agitation) IM | 5 mg (median dose studied) |\n| [Olanzapine](#/drug/olanzapine/agitation) IM | 10 mg (median dose studied) |\n\nIM droperidol and olanzapine did not differ in time to adequate sedation. In that ED study, 1,086 patients (86%) were agitated because of alcohol intoxication.\n\n[Acute agitation](#/tree/acute-agitation)',
        citation: [1, 7, 16],
        safetyLevel: 'warning',
        next: 'alcohol-intoxication-hypoglycemia'
    },
    // MODULE 6: GLUCOSE, THIAMINE AND WITHDRAWAL
    {
        id: 'alcohol-intoxication-hypoglycemia',
        type: 'info',
        module: 6,
        title: 'Hypoglycemia: Detect and Treat',
        body: 'Measure blood glucose and repeat it as often as possible.\n\n**Low glucose**\n\u2022 [Dextrose](#/drug/dextrose/hypoglycemia) 10%: 5 g (50 mL) IV aliquots, to a maximum of 25 g. This regimen was tested in unresponsive adults out of hospital. The dextrose card lists D50W 50 mL (25 g) for adults and D10W 5 mL/kg for children.\n\u2022 Where practical, give [thiamine](#/drug/thiamine/Wernicke) before any carbohydrate load, but do not hold dextrose to wait for it.\n\n**Children**\nMuch smaller amounts cause intoxication in children and young adolescents, with a higher risk of death. [1] Check glucose early and dose dextrose by weight.\n\n[Hypoglycemia](#/tree/hypoglycemia)',
        citation: [1, 2, 17],
        safetyLevel: 'critical',
        next: 'alcohol-intoxication-wernicke'
    },
    {
        id: 'alcohol-intoxication-wernicke',
        type: 'question',
        module: 6,
        title: 'Is Wernicke Encephalopathy Suspected?',
        body: 'Wernicke encephalopathy may be mistaken for intoxication, withdrawal, head injury or other causes of confusion.',
        citation: [3],
        options: [
            {
                label: 'Wernicke encephalopathy suspected',
                next: 'alcohol-intoxication-thiamine',
                urgency: 'urgent'
            },
            {
                label: 'Not suspected at this time',
                next: 'alcohol-intoxication-withdrawal'
            }
        ]
    },
    {
        id: 'alcohol-intoxication-thiamine',
        type: 'info',
        module: 6,
        title: 'Treat Suspected Wernicke Encephalopathy',
        body: '| Drug | Dose | Duration |\n|---|---|---|\n| Parenteral [thiamine](#/drug/thiamine/Wernicke) | At least 500 mg daily | At least 3\u20135 days |\n\nWhere practical, give thiamine before any carbohydrate load.\n\n**The drug card differs**\nThe thiamine card lists a higher regimen: 500 mg IV three times daily for 3 days, then 250 mg IV daily for 3\u20135 days.\n\n[Wernicke encephalopathy](#/tree/wernicke-encephalopathy)',
        citation: [2],
        safetyLevel: 'warning',
        next: 'alcohol-intoxication-withdrawal'
    },
    {
        id: 'alcohol-intoxication-withdrawal',
        type: 'question',
        module: 6,
        title: 'Is Withdrawal Starting?',
        body: 'Withdrawal usually begins 6\u201324 hours after the last drink. It can start while the blood alcohol level is falling, even if the patient is still intoxicated.',
        citation: [4],
        options: [
            {
                label: 'Signs of withdrawal',
                next: 'alcohol-intoxication-withdrawal-active',
                urgency: 'urgent'
            },
            {
                label: 'No signs of withdrawal at this time',
                next: 'alcohol-intoxication-toxic'
            }
        ]
    },
    {
        id: 'alcohol-intoxication-withdrawal-active',
        type: 'info',
        module: 6,
        title: 'Withdrawal While Still Intoxicated',
        body: 'A measurable or high blood alcohol level does not exclude withdrawal.\n\n[Alcohol withdrawal](#/tree/alcohol-withdrawal)',
        citation: [4],
        safetyLevel: 'warning',
        next: 'alcohol-intoxication-toxic'
    },
    // MODULE 7: TOXIC ALCOHOLS
    {
        id: 'alcohol-intoxication-toxic',
        type: 'question',
        module: 7,
        title: 'Could This Be a Toxic Alcohol?',
        body: 'Early ethylene glycol poisoning mimics ethanol ingestion, with inebriation and ataxia. Methanol is also on the differential.',
        citation: [1, 5],
        options: [
            {
                label: 'Toxic alcohol possible or not yet excluded',
                next: 'alcohol-intoxication-toxic-workup',
                urgency: 'urgent'
            },
            {
                label: 'No concern for toxic alcohol',
                next: 'alcohol-intoxication-disposition'
            }
        ]
    },
    {
        id: 'alcohol-intoxication-toxic-workup',
        type: 'question',
        module: 7,
        title: 'Toxic Alcohol Workup',
        body: 'Check blood gases, electrolytes and anion gap, and repeat them.\n\n\u2022 With ethylene glycol, metabolic acidemia appears only after a latent period of about 3\u20136 h. An early normal pH does not exclude it.\n\u2022 The osmol gap is a poor screening test for ethylene glycol, especially when the gap is low.\n\n**Indications for extracorporeal treatment covered here**\n\n| Poisoning | Indication |\n|---|---|\n| Ethylene glycol | Anion gap > 27 mmol/L |\n| Methanol | Coma, seizures or new vision deficits |\n| Methanol | Blood pH \u2264 7.15 |\n\nThese are indications for dialysis only. The antidote decision, levels and the rest of the workup are in [Toxic alcohols](#/tree/toxic-alcohols).',
        citation: [1, 5, 6],
        safetyLevel: 'warning',
        options: [
            {
                label: 'An extracorporeal treatment indication is present',
                next: 'alcohol-intoxication-ectr',
                urgency: 'critical'
            },
            {
                label: 'None of these indications at this time',
                description: 'Toxic alcohol is not excluded: finish the Toxic alcohols consult before disposition',
                next: 'alcohol-intoxication-disposition'
            }
        ]
    },
    {
        id: 'alcohol-intoxication-ectr',
        type: 'result',
        module: 7,
        title: 'Toxic Alcohol: Extracorporeal Treatment Indicated',
        body: '| Poisoning | Indication |\n|---|---|\n| Ethylene glycol | Anion gap > 27 mmol/L |\n| Methanol | Coma, seizures or new vision deficits |\n| Methanol | Blood pH \u2264 7.15 |\n\n[Toxic alcohols](#/tree/toxic-alcohols)',
        citation: [5, 6],
        recommendation: 'Call nephrology for hemodialysis, and give the antidote as in the Toxic alcohols consult.',
        safetyLevel: 'critical',
        confidence: 'recommended'
    },
    // MODULE 8: OBSERVATION AND DISPOSITION
    {
        id: 'alcohol-intoxication-disposition',
        type: 'question',
        module: 8,
        title: 'Observation and Disposition',
        body: 'Ethanol elimination in an ED population averaged 19.6 mg/dL/h.\n\nConsider admission for:\n\u2022 Severe intoxication\n\u2022 Medical complications such as Wernicke encephalopathy, alcoholic hepatitis, dysrhythmias or convulsions\n\u2022 Persistent disorientation\n\u2022 Continued cardiopulmonary abnormality',
        citation: [1, 12],
        options: [
            {
                label: 'Severe intoxication, complication or persistent abnormality',
                next: 'alcohol-intoxication-admit',
                urgency: 'urgent'
            },
            {
                label: 'Mild or moderate, consciousness not impaired, no significant medical issue',
                next: 'alcohol-intoxication-observe'
            }
        ]
    },
    {
        id: 'alcohol-intoxication-admit',
        type: 'result',
        module: 8,
        title: 'Admit',
        body: 'Admission can be considered for severe intoxication, medical complications (Wernicke encephalopathy, alcoholic hepatitis, dysrhythmias or convulsions), persistent disorientation or continued cardiopulmonary abnormality.',
        citation: [1],
        recommendation: 'Admit. Severe intoxication needs a setting that can provide high-dependency or intensive care.',
        safetyLevel: 'warning',
        confidence: 'recommended'
    },
    {
        id: 'alcohol-intoxication-observe',
        type: 'result',
        module: 8,
        title: 'Mild or Moderate Intoxication: Observe',
        body: 'This applies when consciousness is not impaired and there is no significant medical issue. Reassess for withdrawal, which can start while the blood alcohol level is falling.\n\n**Before discharge**\n\u2022 Re-examine until the patient is clinically sober. Do not discharge on a blood alcohol number: clinical features correlate poorly with the level. [12]\n\u2022 Persistent disorientation or a continued cardiopulmonary abnormality: admit and look for another cause. [1]\n\n[Alcohol withdrawal](#/tree/alcohol-withdrawal)',
        citation: [1, 4, 12],
        recommendation: 'Observe with repeat exams until clinically sober. Little medical intervention is needed.',
        confidence: 'recommended'
    }
];
export const ALCOHOL_INTOXICATION_NODE_COUNT = ALCOHOL_INTOXICATION_NODES.length;
export const ALCOHOL_INTOXICATION_MODULE_LABELS = [
    'Recognition and red flags',
    'Mimics and co-ingestions',
    'Head and cervical spine injury',
    'Airway and supportive care',
    'Agitation and sedation',
    'Glucose, thiamine and withdrawal',
    'Toxic alcohols',
    'Observation and disposition'
];
export const ALCOHOL_INTOXICATION_CRITICAL_ACTIONS = [
    {
        text: 'Protect the airway and breathing first; base intubation on aspiration risk, not GCS alone.',
        nodeId: 'alcohol-intoxication-airway'
    },
    {
        text: 'Measure glucose and treat hypoglycemia.',
        nodeId: 'alcohol-intoxication-hypoglycemia'
    },
    {
        text: 'Consider head CT when the sensorium is altered.',
        nodeId: 'alcohol-intoxication-head'
    },
    {
        text: 'Early toxic alcohol poisoning can look like ethanol intoxication.',
        nodeId: 'alcohol-intoxication-toxic'
    },
    {
        text: 'Suspected Wernicke encephalopathy needs parenteral thiamine at least 500 mg daily.',
        nodeId: 'alcohol-intoxication-thiamine'
    }
];
export const ALCOHOL_INTOXICATION_CITATIONS = [
    {
        num: 1,
        text: 'Clinical Practice Guidelines for Assessment and Management of Patients with Substance Intoxication Presenting to the Emergency Department. https://pmc.ncbi.nlm.nih.gov/articles/PMC10096213/'
    },
    {
        num: 2,
        text: 'Guidelines for the Treatment of Alcohol Problems (Australia): Preventing and Treating Wernicke\u2019s Encephalopathy. https://alcoholtreatmentguidelines.com.au/wernickekorsakoffs-syndrome/preventing-and-treating-wernickes-encephalopathy'
    },
    {
        num: 3,
        text: 'Guidelines for the Treatment of Alcohol Problems (Australia): Wernicke-Korsakoff\u2019s Syndrome, Clinical Presentation and Diagnosis. https://alcoholtreatmentguidelines.com.au/wernickekorsakoffs-syndrome/clinical-presentation-and-diagnosis'
    },
    {
        num: 4,
        text: 'Guidelines for the Treatment of Alcohol Problems (Australia): Onset and Duration of Withdrawal Symptoms. https://alcoholtreatmentguidelines.com.au/chapter-8-alcohol-withdrawal/onset-and-duration-of-withdrawal-symptoms'
    },
    {
        num: 5,
        text: 'Extracorporeal treatment for ethylene glycol poisoning: systematic review and recommendations from the EXTRIP workgroup. https://pmc.ncbi.nlm.nih.gov/articles/PMC9921105/'
    },
    {
        num: 6,
        text: 'Roberts et al. (2015): EXTRIP workgroup recommendations on extracorporeal treatment for acute methanol poisoning. https://pubmed.ncbi.nlm.nih.gov/25493973/'
    },
    {
        num: 7,
        text: 'Unsuspected Critical Illness Among Emergency Department Patients Presenting for Acute Alcohol Intoxication. https://pubmed.ncbi.nlm.nih.gov/28844504/'
    },
    {
        num: 8,
        text: 'Intubation in acute alcohol intoxications at the emergency department. https://pmc.ncbi.nlm.nih.gov/articles/PMC7011261/'
    },
    {
        num: 9,
        text: 'Aspiration risk in relation to Glasgow Coma Scale score and clinical parameters in patients with severe acute alcohol intoxication: a single-centre, retrospective study. https://pmc.ncbi.nlm.nih.gov/articles/PMC8488741/'
    },
    {
        num: 10,
        text: 'Effect of Noninvasive Airway Management of Comatose Patients With Acute Poisoning: A Randomized Clinical Trial. https://pubmed.ncbi.nlm.nih.gov/38019968/'
    },
    {
        num: 11,
        text: 'Intravenous 0.9% sodium chloride therapy does not reduce length of stay of alcohol-intoxicated patients in the emergency department: a randomised controlled trial. https://pmc.ncbi.nlm.nih.gov/articles/PMC4253317/'
    },
    {
        num: 12,
        text: 'Ethanol elimination rates in an ED population. https://pubmed.ncbi.nlm.nih.gov/7755817/'
    },
    {
        num: 13,
        text: 'Effect of intoxication among blunt trauma patients selected for head computed tomography scanning. https://pubmed.ncbi.nlm.nih.gov/17141144/'
    },
    {
        num: 14,
        text: 'Imaging of Frequent Emergency Department Users with Alcohol Use Disorders. https://pmc.ncbi.nlm.nih.gov/articles/PMC5690979/'
    },
    {
        num: 15,
        text: 'Western Trauma Association multi-institutional trial: cervical spine evaluation and clearance in the intoxicated patient. https://pubmed.ncbi.nlm.nih.gov/28723840/'
    },
    {
        num: 16,
        text: 'A prospective study of intramuscular droperidol or olanzapine for acute agitation in the emergency department. https://pubmed.ncbi.nlm.nih.gov/33846015/'
    },
    {
        num: 17,
        text: 'Dextrose 10% or 50% in the treatment of hypoglycaemia out of hospital? A randomised controlled trial. https://pubmed.ncbi.nlm.nih.gov/15983093/'
    }
];
