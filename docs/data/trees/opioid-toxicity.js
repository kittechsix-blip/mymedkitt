export const OPIOID_TOXICITY_NODES = [
    // MODULE 1: RECOGNITION
    {
        id: 'opioid-toxicity-start',
        type: 'info',
        module: 1,
        title: 'Airway Before Naloxone',
        body: '**Open the airway and assist ventilation before giving naloxone.**\n\n**Suspect opioids**\nIn altered mental status, these findings were highly sensitive for a response to naloxone:\n\n\u2022 Respirations of 12 or less\n\u2022 Or any one of: slow respirations, miotic pupils, circumstantial evidence of opioid use',
        citation: [1, 2, 8],
        next: 'opioid-toxicity-airway',
    },
    // MODULE 2: AIRWAY AND VENTILATION
    {
        id: 'opioid-toxicity-airway',
        type: 'question',
        module: 2,
        title: 'Airway and Ventilation First',
        body: 'Prioritize the primary survey (airway, breathing, circulation) over naloxone. Open the airway and assist ventilation.',
        citation: [1, 2],
        safetyLevel: 'critical',
        options: [
            {
                label: 'Respiratory depression, not intubated, has a pulse',
                next: 'opioid-toxicity-population',
                urgency: 'critical',
            },
            {
                label: 'Cardiac arrest or already intubated',
                next: 'opioid-toxicity-arrest',
                urgency: 'critical',
            },
            {
                label: 'Breathing adequately',
                next: 'opioid-toxicity-ecg',
            },
        ],
    },
    {
        id: 'opioid-toxicity-arrest',
        type: 'info',
        module: 2,
        title: 'Cardiac Arrest or Intubated',
        body: '**Cardiac arrest:** follow [Cardiac Arrest](#/tree/cardiac-arrest).\n\nKeep the priority on airway, breathing and circulation.\n\nNaloxone is not recommended in the hospital for an intubated patient or during cardiac arrest from an opioid.',
        citation: [1],
        safetyLevel: 'critical',
        next: 'opioid-toxicity-admit',
    },
    // MODULE 3: NALOXONE DOSING
    {
        id: 'opioid-toxicity-population',
        type: 'question',
        module: 3,
        title: 'Choose the Starting Dose',
        body: 'Titrate to reversal of respiratory depression.\n\nIn pregnancy, naloxone can and should be given for overdose to save the mother\u2019s life.',
        citation: [1, 5],
        options: [
            {
                label: 'Adult, opioid dependence not suspected',
                next: 'opioid-toxicity-adult-dose',
            },
            {
                label: 'Adult with suspected opioid dependence',
                next: 'opioid-toxicity-dependent-dose',
            },
            {
                label: 'Child',
                next: 'opioid-toxicity-peds-dose',
            },
        ],
    },
    {
        id: 'opioid-toxicity-adult-dose',
        type: 'info',
        module: 3,
        title: 'Adult Naloxone',
        body: '[Naloxone](#/drug/naloxone/opioid toxicity) 0.1 to 0.4 mg direct IV. Titrate every 2\u20133 min as needed until respiratory depression reverses.\n\n**No IV access**\nNaloxone is also effective IM, subcutaneously and intranasally. Doses from the FDA labels ([injection](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e6467385-6990-498c-8a0e-f4a40ef33cb7), [nasal spray](https://www.accessdata.fda.gov/drugsatfda_docs/label/2015/208411lbl.pdf)):\n\u2022 IM or subcutaneous: 0.4\u20132 mg. May repeat every 2\u20133 min.\n\u2022 Intranasal: 4 mg, one spray in one nostril. May repeat in the other nostril every 2\u20133 min. The spray is a fixed dose and cannot be titrated.\n\n**Nitazenes**\nFor nitazene exposures in two Australian toxicosurveillance systems, standard naloxone dosing appeared effective in most cases.',
        citation: [1, 2, 13],
        next: 'opioid-toxicity-harms',
    },
    {
        id: 'opioid-toxicity-dependent-dose',
        type: 'info',
        module: 3,
        title: 'Adult With Suspected Dependence',
        body: 'Start [naloxone](#/drug/naloxone/opioid toxicity) at 0.04\u20130.05 mg direct IV. Titrate until respiratory depression reverses.',
        citation: [1],
        next: 'opioid-toxicity-harms',
    },
    {
        id: 'opioid-toxicity-peds-dose',
        type: 'info',
        module: 3,
        title: 'Pediatric Naloxone',
        body: '**Dependence not suspected**\nNaloxone 0.01 mg/kg (max 0.4 mg) direct IV. Titrate by increasing the dose every 2\u20133 min as needed until reversal.\n\n**Suspected opioid dependence**\nStart naloxone at 0.001\u20130.005 mg/kg (max 0.04 mg) direct IV and titrate until respiratory depression reverses.\n\nThese are low starting doses, to be titrated. The [naloxone](#/drug/naloxone/opioid toxicity) card lists a higher pediatric dose, 0.1 mg/kg (max 2 mg). Start low when dependence is possible. If breathing does not recover, increase the dose every 2\u20133 min.',
        citation: [1],
        next: 'opioid-toxicity-harms',
    },
    {
        id: 'opioid-toxicity-harms',
        type: 'info',
        module: 3,
        title: 'Withdrawal and Other Antidote Harms',
        body: '| Comparison or exposure | Finding |\n|---|---|\n| Higher vs lower dose regimens | More withdrawal, and reversal achieved more often |\n| Intranasal 8 mg vs 4 mg by law enforcement: survival | Similar: 99.0% vs 99.2% |\n| Intranasal 8 mg vs 4 mg by law enforcement: withdrawal signs | 37.6% vs 19.4% |\n| Out-of-hospital dose above 4.4 mg | 62% more likely to have a pulmonary complication; causality unproven |',
        citation: [10, 7, 11],
        next: 'opioid-toxicity-response',
    },
    {
        id: 'opioid-toxicity-response',
        type: 'question',
        module: 3,
        title: 'Is Breathing Restored?',
        body: 'Reassess breathing and level of consciousness.\n\nIf there is no response after a total naloxone dose of 10 mg, consider another diagnosis.',
        citation: [1, 2, 3],
        options: [
            {
                label: 'Breathing and consciousness recovering',
                next: 'opioid-toxicity-recurrence',
            },
            {
                label: 'Little or no response',
                next: 'opioid-toxicity-mimics',
                urgency: 'critical',
            },
            {
                label: 'Sedation persists despite adequate opioid reversal',
                next: 'opioid-toxicity-mimics',
                urgency: 'urgent',
            },
        ],
    },
    // MODULE 4: RECURRENCE AND INFUSION
    {
        id: 'opioid-toxicity-recurrence',
        type: 'question',
        module: 4,
        title: 'Watch for Recurrent Toxicity',
        body: 'Naloxone\u2019s half-life is short relative to most opioids. Repeat dosing is often needed to prevent recurrent respiratory depression.',
        citation: [9],
        safetyLevel: 'warning',
        options: [
            {
                label: 'Respiratory depression recurs',
                next: 'opioid-toxicity-infusion',
                urgency: 'urgent',
            },
            {
                label: 'No recurrence so far',
                next: 'opioid-toxicity-ecg',
            },
        ],
    },
    {
        id: 'opioid-toxicity-infusion',
        type: 'info',
        module: 4,
        title: 'Infusion for Recurrent Toxicity',
        body: '**Give a naloxone loading dose first, then start the infusion immediately.** [1]\n\nInfuse two-thirds of the effective [naloxone](#/drug/naloxone/opioid toxicity) bolus each hour. This was modeled to keep naloxone levels at or above those present 30 minutes after the bolus.\n\n**Toxicity returns on the infusion**\nGive 50% of the effective bolus as a loading dose and increase the infusion rate by 50%. Repeat if needed. [1]\n\n**Withdrawal on the infusion**\nIn an opioid-dependent patient, stop the infusion immediately and keep monitoring for recurrent toxicity.',
        citation: [9, 1],
        safetyLevel: 'warning',
        next: 'opioid-toxicity-admit',
    },
    // MODULE 5: MIMICS AND ADULTERANTS
    {
        id: 'opioid-toxicity-mimics',
        type: 'info',
        module: 5,
        title: 'Mimics and Adulterants',
        body: 'Keep supporting the airway and ventilation while you work through these.\n\n**Medetomidine**\n\u2022 Consider it, or other polydrug intoxication, when sedation persists after adequate opioid reversal\n\u2022 Check heart rate: bradycardia and lack of response to naloxone defined a Chicago medetomidine\u2013opioid cluster\n\u2022 In 12 confirmed cases, 11 (92%) had partial or no improvement after naloxone\n\u2022 Reversal medications do not reverse medetomidine, but an illegal opioid, usually fentanyl, is nearly always co-involved\n\n**Xylazine**\n\u2022 Detected in 90 patients (28.0%) in a multicenter ED study of opioid overdose\n\u2022 [Xylazine toxicity](#/tree/xylazine-toxicity)\n\n**Potent novel opioids**\n\u2022 In one ED cohort, both of the 2 patients with metonitazene presented in cardiac arrest\n\n**Clonidine or guanfacine**\n\u2022 [Clonidine & Guanfacine Toxicity](#/tree/clonidine-toxicity)\n\n**Another diagnosis**\n\u2022 Consider it if there is no response after 10 mg total naloxone\n\u2022 Check glucose and treat if below 72 mg/dL (4 mmol/L): [Hypoglycemia](#/tree/hypoglycemia)\n\u2022 [Altered mental status workup](#/tree/altered-mental-status-hub)',
        citation: [3, 6, 17, 16, 1, 2, 19],
        safetyLevel: 'warning',
        next: 'opioid-toxicity-admit',
    },
    // MODULE 6: CO-INGESTANTS AND ECG
    {
        id: 'opioid-toxicity-ecg',
        type: 'info',
        module: 6,
        title: 'Co-Ingestants and ECG',
        body: '**ECG**\nObtain an ECG. QTc prolongation is an adverse effect of methadone or opium overdose.\n\n**Acetaminophen**\nScreen for [acetaminophen](#/tree/acetaminophen) in intentional overdose or altered mental status from suspected overdose. Study authors could not recommend stopping this screening, especially in high-risk suicidal patients.',
        citation: [18, 14],
        next: 'opioid-toxicity-exposure',
    },
    // MODULE 7: OBSERVATION AND DISPOSITION
    {
        id: 'opioid-toxicity-exposure',
        type: 'question',
        module: 7,
        title: 'Set the Observation Period',
        body: 'After naloxone, closely observe consciousness and breathing until full recovery.\n\nIf respiratory depression recurs or a naloxone infusion is needed: [admit](#/node/opioid-toxicity-admit)',
        citation: [2, 1],
        options: [
            {
                label: 'Buprenorphine, transdermal fentanyl, body packer or stuffer',
                next: 'opioid-toxicity-special-exposure',
                urgency: 'critical',
            },
            {
                label: 'Sustained-release ingestion (with or without naloxone)',
                next: 'opioid-toxicity-sustained-release',
                urgency: 'urgent',
            },
            {
                label: 'Naloxone given and breathing has stayed normal, or asymptomatic with no naloxone',
                next: 'opioid-toxicity-observe',
            },
            {
                label: 'Prehospital naloxone, assessing for early discharge',
                next: 'opioid-toxicity-early-discharge',
            },
        ],
    },
    {
        id: 'opioid-toxicity-special-exposure',
        type: 'info',
        module: 7,
        title: 'Contact the Poison Center',
        body: 'Contact the poison center to direct monitoring and disposition.\n\nApplies to buprenorphine exposure, transdermal fentanyl exposure, body packers and body stuffers.\n\nIf respiratory depression recurs: [admit](#/node/opioid-toxicity-admit)\n\n[Drug packer or stuffer](#/tree/drug-packer-stuffer)',
        safetyLevel: 'warning',
        citation: [1],
        next: 'opioid-toxicity-oud',
    },
    {
        id: 'opioid-toxicity-sustained-release',
        type: 'info',
        module: 7,
        title: 'Sustained-Release Ingestion',
        body: 'Observe at least 12 hours, including when no naloxone was needed. If naloxone was given, also observe at least 6 hours after the last IV dose. Both conditions must be met.\n\nIf respiratory depression recurs: [admit](#/node/opioid-toxicity-admit)',
        citation: [1],
        safetyLevel: 'warning',
        next: 'opioid-toxicity-oud',
    },
    {
        id: 'opioid-toxicity-observe',
        type: 'info',
        module: 7,
        title: 'Observe to Full Recovery',
        body: '**Naloxone given**\nObserve symptomatic patients at least 6 hours after the last IV or IM naloxone dose, or after the infusion stops. If methadone or a novel synthetic opioid (such as a nitazene) is reported or suspected, the observation period may need to be extended up to 12 hours.\n\n**Asymptomatic, no naloxone given**\n\n| Exposure | Monitor |\n|---|---|\n| Injected, smoked or insufflated | 2 hours |\n| Ingested, regular release (short acting) | 4 hours |\n| Ingested methadone or another long-acting opioid, any formulation | 12 hours |\n| Ingested, sustained release | 12 hours |\n\nWatch consciousness and breathing until full recovery. If respiratory depression recurs: [admit](#/node/opioid-toxicity-admit)',
        citation: [1, 2],
        next: 'opioid-toxicity-oud',
    },
    {
        id: 'opioid-toxicity-early-discharge',
        type: 'info',
        module: 7,
        title: 'Early Discharge After Prehospital Naloxone',
        body: 'A normal 1-hour evaluation after prehospital naloxone may be used to risk stratify for early discharge. Normal means the patient can walk as usual and has normal oxygen saturation (the validation study used a 95% threshold), respiratory rate, temperature, heart rate and Glasgow Coma Scale score.\n\nThe rule is not a guarantee: in the validation study it was 84.1% sensitive for adverse events, with a negative predictive value of 95.6%. Only one patient with a normal evaluation later received more naloxone, after presumed heroin overdose.\n\nA separate study found delayed intubation after 4 hours of monitoring exceedingly rare in presumed opioid overdose.\n\nThe longer observation periods for symptomatic patients, sustained-release ingestion, methadone or other long-acting opioids, suspected novel synthetic opioids and special exposures still apply.',
        citation: [12, 15, 1],
        next: 'opioid-toxicity-oud',
    },
    {
        id: 'opioid-toxicity-admit',
        type: 'result',
        module: 7,
        title: 'Admit: ICU or Step-Down Unit',
        body: '**ICU**\n\u2022 Respiratory failure, coma or intubation\n\u2022 After cardiac arrest: [Post-Cardiac Arrest Care](#/tree/post-rosc)\n\n**ICU or step-down unit**\n\u2022 Naloxone infusion\n\u2022 Recurrent toxicity\n\u2022 Little or no response to naloxone, or sedation that persists: keep looking for [another cause](#/node/opioid-toxicity-mimics)\n\n**Monitor**\nConsciousness, respiratory rate and pulse oximetry. Add capnography if the patient is on oxygen.\n\n**Also needed**\n\u2022 ECG for QTc prolongation\n\u2022 [Acetaminophen](#/tree/acetaminophen) screen\n\u2022 After a naloxone infusion stops: observe at least 6 more hours\n\u2022 Before the patient leaves the hospital: treatment for opioid use disorder if present, and take-home naloxone',
        recommendation: 'Admit. Respiratory failure, coma, intubation or cardiac arrest needs the ICU. Do not send this patient home from the ED.',
        citation: [1, 4, 14, 18, 20],
        safetyLevel: 'critical',
        confidence: 'recommended',
    },
    // MODULE 8: OUD TREATMENT AND HARM REDUCTION
    {
        id: 'opioid-toxicity-oud',
        type: 'question',
        module: 8,
        title: 'Before Discharge: Opioid Use Disorder',
        body: 'Discharge only when observation is complete and breathing has stayed normal. If not: [admit](#/node/opioid-toxicity-admit)\n\nIdentify opioid use disorder and plan treatment and overdose prevention.',
        citation: [4],
        options: [
            {
                label: 'Opioid use disorder',
                next: 'opioid-toxicity-oud-treatment',
            },
            {
                label: 'No opioid use disorder identified',
                next: 'opioid-toxicity-discharge',
            },
        ],
    },
    {
        id: 'opioid-toxicity-oud-treatment',
        type: 'result',
        module: 8,
        title: 'Start Treatment and Harm Reduction',
        body: '**Opioid agonist therapy**\n[Buprenorphine](#/drug/buprenorphine) and [methadone](#/drug/methadone) are both standard first-line options. Do not offer withdrawal management alone.\n\n**Harm reduction**\n\u2022 Take-home naloxone kit\n\u2022 Overdose prevention education\n\u2022 Sterile consumption equipment\n\n[Opioid withdrawal](#/tree/opioid-withdrawal) | [ED methadone](#/tree/ed-methadone)',
        recommendation: 'Offer opioid agonist therapy and send the patient home with naloxone and overdose prevention education.',
        confidence: 'recommended',
        citation: [4],
    },
    {
        id: 'opioid-toxicity-discharge',
        type: 'result',
        module: 8,
        title: 'Overdose Prevention at Discharge',
        body: 'Harm reduction includes overdose prevention education and take-home naloxone kits.',
        recommendation: 'Provide take-home naloxone and overdose prevention education.',
        confidence: 'recommended',
        citation: [4],
    },
];
export const OPIOID_TOXICITY_NODE_COUNT = OPIOID_TOXICITY_NODES.length;
export const OPIOID_TOXICITY_MODULE_LABELS = [
    'Recognition',
    'Airway and ventilation',
    'Naloxone dosing',
    'Recurrence and infusion',
    'Mimics and adulterants',
    'Co-ingestants and ECG',
    'Observation and disposition',
    'OUD treatment and harm reduction',
];
export const OPIOID_TOXICITY_CRITICAL_ACTIONS = [
    {
        text: 'Manage airway and ventilation before naloxone.',
        nodeId: 'opioid-toxicity-airway',
    },
    {
        text: 'Titrate naloxone to reversal of respiratory depression.',
        nodeId: 'opioid-toxicity-population',
    },
    {
        text: 'Watch for recurrent respiratory depression after naloxone wears off.',
        nodeId: 'opioid-toxicity-recurrence',
    },
    {
        text: 'No response after 10 mg total naloxone: consider another diagnosis.',
        nodeId: 'opioid-toxicity-mimics',
    },
    {
        text: 'Set the observation period by exposure and last naloxone dose.',
        nodeId: 'opioid-toxicity-exposure',
    },
];
export const OPIOID_TOXICITY_CITATIONS = [
    {
        num: 1,
        text: 'Naloxone (in-hospital administration), Canadian antidote guide, Sant\u00E9 Qu\u00E9bec Capitale-Nationale. https://www.ciusss-capitalenationale.gouv.qc.ca/en/antidotes/naloxone-hospital-administration',
    },
    {
        num: 2,
        text: 'WHO-UNODC Stop Overdose Safely (S-O-S) initiative: WHO recommendations on community management of opioid overdose. https://www.who.int/initiatives/joint-unodc-who-programme-on-drug-dependence-treatment-and-care/S-O-S-initiative',
    },
    {
        num: 3,
        text: 'CDC Health Alert Network notice 00527: medetomidine (2026). https://www.cdc.gov/han/php/notices/han00527.html',
    },
    {
        num: 4,
        text: 'Management of opioid use disorder: 2024 update to the national clinical practice guideline. https://pmc.ncbi.nlm.nih.gov/articles/PMC11573384/',
    },
    {
        num: 5,
        text: 'American Society of Addiction Medicine (ASAM) National Practice Guideline for the Use of Medications in the Treatment of Addiction Involving Opioid Use. https://pmc.ncbi.nlm.nih.gov/articles/PMC4605275/',
    },
    {
        num: 6,
        text: 'Overdoses Involving Medetomidine Mixed with Opioids \u2014 Chicago, Illinois, May 2024. https://www.cdc.gov/mmwr/volumes/74/wr/mm7415a1.htm',
    },
    {
        num: 7,
        text: 'Comparison of Administration of 8-Milligram and 4-Milligram Intranasal Naloxone by Law Enforcement During Response to Suspected Opioid Overdose \u2014 New York, March 2022\u2013August 2023. https://www.cdc.gov/mmwr/volumes/73/wr/mm7305a4.htm',
    },
    {
        num: 8,
        text: 'The empiric use of naloxone in patients with altered mental status: a reappraisal. https://pubmed.ncbi.nlm.nih.gov/1996818/',
    },
    {
        num: 9,
        text: 'A dosing nomogram for continuous infusion intravenous naloxone. https://pubmed.ncbi.nlm.nih.gov/3963538/',
    },
    {
        num: 10,
        text: 'Comparison of rates of opioid withdrawal symptoms and reversal of opioid toxicity in patients treated with two naloxone dosing regimens: a retrospective cohort study. https://pubmed.ncbi.nlm.nih.gov/32401548/',
    },
    {
        num: 11,
        text: 'Pulmonary Complications of Opioid Overdose Treated With Naloxone. https://pubmed.ncbi.nlm.nih.gov/31182316/',
    },
    {
        num: 12,
        text: 'Hospital Observation Upon Reversal (HOUR) With Naloxone: A Prospective Clinical Prediction Rule Validation Study. https://pubmed.ncbi.nlm.nih.gov/30592101/',
    },
    {
        num: 13,
        text: 'Clinical toxicity of nitazene detections in two Australian emergency department toxicosurveillance systems. https://pubmed.ncbi.nlm.nih.gov/39828943/',
    },
    {
        num: 14,
        text: 'The clinical value of screening for acetaminophen in all patients with intentional overdose or altered mental status suspected to be secondary to overdose. https://pubmed.ncbi.nlm.nih.gov/40808679/',
    },
    {
        num: 15,
        text: 'Risk of Delayed Intubation After Presumed Opioid Overdose in the Emergency Department. https://pmc.ncbi.nlm.nih.gov/articles/PMC12955731/',
    },
    {
        num: 16,
        text: 'Naloxone Use in Novel Potent Opioid and Fentanyl Overdoses in Emergency Department Patients. https://pmc.ncbi.nlm.nih.gov/articles/PMC10466160/',
    },
    {
        num: 17,
        text: 'Opioid Overdoses Involving Xylazine in Emergency Department Patients: A Multicenter Study. https://pmc.ncbi.nlm.nih.gov/articles/PMC10074294/',
    },
    {
        num: 18,
        text: 'Drug-induced prolonged corrected QT interval in patients with methadone and opium overdose. https://pmc.ncbi.nlm.nih.gov/articles/PMC6383250/',
    },
    {
        num: 19,
        text: 'Brazilian Psychiatric Association Consensus for the Management of Acute Intoxication: general management and specific interventions for drugs of abuse. https://pmc.ncbi.nlm.nih.gov/articles/PMC11332681/',
    },
    {
        num: 20,
        text: 'Management of pharmaceutical and recreational drug poisoning (Ann Intensive Care 2020). https://pmc.ncbi.nlm.nih.gov/articles/PMC7683636/',
    },
];
