export const HEPATIC_ENCEPHALOPATHY_NODES = [
    // MODULE 1: RECOGNITION AND WEST HAVEN GRADE
    {
        id: 'hepatic-encephalopathy-start',
        type: 'question',
        module: 1,
        title: 'Glucose, Trigger and Grade',
        body: '**Check glucose now, and look for the trigger:** infection, GI bleeding, electrolyte abnormalities, constipation or sedatives [1][4]. [Precipitants](#/node/hepatic-encephalopathy-precipitants)\n\nConsider hepatic encephalopathy (HE) in any patient with altered mental status [1]. Overt HE is a diagnosis of exclusion [1].\n\n**West Haven criteria (grades 0\u20134)** [3]\n\n| Grade | Features |\n|---|---|\n| 1 | Trivial clinical signs: mild cognitive impairment, decreased attention span; counted as covert HE [3] [1] |\n| 2 | Lethargy or apathy, personality change, mild disorientation to time or place [3] |\n| 3 | Apparent disorientation to time or place, abnormal behavior, semi-stupor to stupor but responsive [3] |\n| 4 | Coma: no response to verbal or external stimuli [3] |\n\nWhat needs attention first?',
        citation: [1, 3, 4],
        options: [
            {
                label: 'Coma (West Haven grade 4)',
                description: 'Address the airway, then continue the workup',
                next: 'hepatic-encephalopathy-airway',
                urgency: 'critical',
            },
            {
                label: 'Dangerous agitation',
                description: 'Control symptoms, then continue the workup',
                next: 'hepatic-encephalopathy-agitation',
                urgency: 'urgent',
            },
            {
                label: 'Neither: continue the workup',
                next: 'hepatic-encephalopathy-mimics',
            },
        ],
    },
    // MODULE 6: AIRWAY AND AGITATION
    {
        id: 'hepatic-encephalopathy-airway',
        type: 'info',
        module: 6,
        title: 'Airway Protection in Coma',
        body: 'In grade 4 HE (coma), consider orotracheal intubation [4].\n\n**Individualize the decision.** Observational data suggest that ventilation solely for airway protection in grade IV HE may be associated with higher in-hospital mortality. This does not prove harm [7].\n\nContinue the search for mimics and precipitants.',
        citation: [4, 7],
        safetyLevel: 'critical',
        next: 'hepatic-encephalopathy-mimics',
    },
    {
        id: 'hepatic-encephalopathy-agitation',
        type: 'info',
        module: 6,
        title: 'Sedation for Dangerous Agitation',
        body: 'For dangerous agitation, a benzodiazepine or [propofol](#/drug/propofol) can be used to control symptoms [3].\n\nIf a sedative is needed, give a **reduced dose by slow IV infusion** [3]. Sedatives can themselves precipitate HE; with propofol, monitor oxygen saturation and respiratory rate for respiratory depression [3].\n\n**Flumazenil**\nIt can be used when a benzodiazepine caused the HE [2], but it can cause seizures. Do not give it to a patient with epilepsy or a proconvulsant co-ingestion [9]. Avoid it with chronic high-dose benzodiazepine use: seizures and ventricular arrhythmias are seen mainly in that group and with tricyclic co-ingestion [9]. Decision and dose: [Sedative-Hypnotic Toxicity](#/tree/sedative-hypnotic-toxicity/node/sedative-hypnotic-toxicity-flumazenil-check)\n\n[Alcohol withdrawal: HE caution](#/tree/alcohol-withdrawal/node/aw-he-warning)',
        citation: [2, 3, 9],
        safetyLevel: 'warning',
        next: 'hepatic-encephalopathy-mimics',
    },
    // MODULE 2: MIMICS AND HEAD CT
    {
        id: 'hepatic-encephalopathy-mimics',
        type: 'info',
        module: 2,
        title: 'Exclude Dangerous Mimics',
        body: 'Diagnosing overt HE requires excluding other causes of altered mental status [1].\n\n**Metabolic** [1]\n\u2022 [Hypoglycemia](#/tree/hypoglycemia), [hyponatremia](#/tree/sodium), [hypercalcemia](#/tree/calcium-disorders), uremia: measure and exclude each\n\u2022 Hypercapnia: assess and exclude\n\n**Infection** [1]\n\u2022 [Sepsis](#/tree/sepsis) and [CNS infection](#/tree/meningitis): evaluate for each\n\n**Neurologic** [1]\n\u2022 [Intracranial bleeding](#/tree/ich) or [stroke](#/tree/stroke): see head CT on the next card\n\u2022 [Nonconvulsive seizures](#/tree/status-epilepticus): evaluate and exclude\n\n**Toxic and psychiatric** [1]\n\u2022 Alcohol intoxication or [withdrawal](#/tree/alcohol-withdrawal)\n\u2022 Medication adverse effects\n\u2022 Psychiatric disorders\n\n[Altered mental status hub](#/tree/altered-mental-status-hub)',
        citation: [1],
        next: 'hepatic-encephalopathy-ct',
    },
    {
        id: 'hepatic-encephalopathy-ct',
        type: 'info',
        module: 2,
        title: 'Head CT: When to Image',
        body: 'Consider head CT when confusion is unexplained, to exclude intracranial pathology such as subdural hematoma [4].\n\n**One retrospective study of cirrhosis with HE** [6]\n\n| Indication | Head CTs per acute finding |\n|---|---|\n| High-risk: trauma or fall, syncope, focal neurological deficit, headache | 14 |\n| Low-risk | 82 |\n\nAspirin use before presentation was also associated with acute intracranial pathology (adjusted odds ratio 4.6) [6].',
        citation: [4, 6],
        next: 'hepatic-encephalopathy-ammonia',
    },
    // MODULE 3: AMMONIA
    {
        id: 'hepatic-encephalopathy-ammonia',
        type: 'info',
        module: 3,
        title: 'Ammonia: What It Can and Cannot Tell You',
        body: '\u2022 A normal ammonia level does not fully exclude HE [3].\n\u2022 If ammonia is normal in suspected HE, look for another diagnosis [2].\n\u2022 Do not trend ammonia: repeat levels are neither predictive nor cost-effective [1].\n\u2022 In a retrospective inpatient study, lactulose dose did not correlate with ammonia level [8].',
        citation: [1, 2, 3, 8],
        next: 'hepatic-encephalopathy-precipitants',
    },
    // MODULE 4: PRECIPITANTS AND PARACENTESIS
    {
        id: 'hepatic-encephalopathy-precipitants',
        type: 'info',
        module: 4,
        title: 'Find and Treat the Precipitant',
        body: 'Finding and treating the precipitant is essential: nearly 90% of patients improve when precipitating factors are corrected [1].\n\n**Look for**\n\u2022 Infection, including spontaneous bacterial peritonitis (SBP) and urinary tract infection [1]\n\u2022 GI bleeding, electrolyte abnormalities, acute kidney injury, hypovolemia [1]\n\u2022 Constipation and sedative drugs [4]\n\n**Correct** potassium and sodium disturbances: hypokalemia, hyperkalemia, hyponatremia, hypernatremia [3].\n\n[Upper GI bleed](#/tree/upper-gi-bleed) | [Sepsis](#/tree/sepsis)',
        citation: [1, 3, 4],
        next: 'hepatic-encephalopathy-ascites',
    },
    {
        id: 'hepatic-encephalopathy-ascites',
        type: 'question',
        module: 4,
        title: 'Is There Clinically Detectable Ascites?',
        body: 'Perform a diagnostic paracentesis in every patient with decompensated cirrhosis and clinically detectable ascites [4]. Up to 10% of patients with overt HE also have SBP [1].',
        citation: [1, 4],
        options: [
            {
                label: 'Ascites detectable',
                description: 'Paracentesis for SBP',
                next: 'hepatic-encephalopathy-paracentesis',
                urgency: 'urgent',
            },
            {
                label: 'No clinically detectable ascites',
                next: 'hepatic-encephalopathy-route',
            },
        ],
    },
    {
        id: 'hepatic-encephalopathy-paracentesis',
        type: 'info',
        module: 4,
        title: 'Diagnostic Paracentesis for SBP',
        body: 'Diagnose SBP when ascitic fluid polymorphonuclear (PMN) cells exceed 250/mm\u00B3 [4].\n\nCoagulopathy is not a contraindication to diagnostic paracentesis [4].\n\n[Paracentesis](#/tree/paracentesis)',
        citation: [4],
        next: 'hepatic-encephalopathy-route',
    },
    // MODULE 5: LACTULOSE, PEG AND RIFAXIMIN
    {
        id: 'hepatic-encephalopathy-route',
        type: 'question',
        module: 5,
        title: 'Choose the Lactulose Route',
        body: 'Oral dosing is for overt HE [2]. If the patient is intubated, give lactulose by nasogastric tube [1]. Rectal dosing is advised for severe HE in a patient who is not intubated [1].',
        citation: [1, 2],
        options: [
            {
                label: 'Can take lactulose by mouth, or intubated with a nasogastric tube',
                next: 'hepatic-encephalopathy-lactulose-oral',
            },
            {
                label: 'Rectal route: severe HE, not intubated',
                next: 'hepatic-encephalopathy-lactulose-rectal',
            },
        ],
    },
    {
        id: 'hepatic-encephalopathy-lactulose-oral',
        type: 'info',
        module: 5,
        title: 'Oral Lactulose',
        body: '| Drug | Dose | Interval |\n|---|---|---|\n| Lactulose PO | 30\u201345 mL (20\u201330 g) | Every 1\u20132 hours until at least 2 bowel movements a day [2] |\n\nIf the patient is intubated, give lactulose 30\u201345 mL (20\u201330 g) by nasogastric tube every 1\u20132 hours until mental status improves [1].',
        citation: [1, 2],
        next: 'hepatic-encephalopathy-peg',
    },
    {
        id: 'hepatic-encephalopathy-lactulose-rectal',
        type: 'info',
        module: 5,
        title: 'Rectal Lactulose',
        body: '| Source | Regimen | Frequency |\n|---|---|---|\n| ACEP panel: severe HE, not intubated [1] | Lactulose 200 g rectally | Every hour until mental status improves |\n| Korean guideline [2] | Enema: 300 mL lactulose in 700 mL water | 3\u20134 times per day |\n\nRetain the enema for at least 30 minutes [2].\n\nRecommended frequency varies, as shown.',
        citation: [1, 2],
        next: 'hepatic-encephalopathy-peg',
    },
    {
        id: 'hepatic-encephalopathy-peg',
        type: 'info',
        module: 5,
        title: 'PEG 3350: Alternative or Adjunct',
        body: 'In severe HE (grade 4 or obtunded), PEG-3350 4 L by nasogastric tube can be added to lactulose as adjunctive therapy [1].\n\n**HELP randomized trial** [5]\n\u2022 PEG was given as a single dose over 4 hours\n\u2022 Median time to HE resolution: 1 day with PEG, 2 days with standard lactulose therapy\n\n**Monitor potassium** during cathartic therapy: six patients in each group developed potassium below 3.5 mEq/L (3.5 mmol/L) [5].',
        citation: [1, 5],
        next: 'hepatic-encephalopathy-rifaximin',
    },
    {
        id: 'hepatic-encephalopathy-rifaximin',
        type: 'info',
        module: 5,
        title: 'Rifaximin Add-On',
        body: 'Once the patient can take oral medication, consider adding **rifaximin 550 mg BID** to prevent recurrence [1].',
        citation: [1],
        next: 'hepatic-encephalopathy-disposition',
    },
    // MODULE 7: DISPOSITION AND RECURRENCE PREVENTION
    {
        id: 'hepatic-encephalopathy-disposition',
        type: 'question',
        module: 7,
        title: 'Disposition by Grade and Complications',
        body: 'Match West Haven grade, mental status, and metabolic disarray or complications [1].',
        citation: [1],
        options: [
            {
                label: 'Grade 4, obtundation, or severe metabolic disarray or complication',
                next: 'hepatic-encephalopathy-icu',
                urgency: 'critical',
            },
            {
                label: 'Grade 2\u20133, arousable and redirectable, minimal or moderate disarray or complications',
                next: 'hepatic-encephalopathy-admit',
                urgency: 'urgent',
            },
            {
                label: 'Known HE, grade 2, near-normal mental status and/or mild disarray or complications; or grade 1 with barriers to follow-up',
                next: 'hepatic-encephalopathy-observation',
            },
            {
                label: 'Covert HE, grade 1, no metabolic disarray or complications',
                next: 'hepatic-encephalopathy-discharge',
            },
        ],
    },
    {
        id: 'hepatic-encephalopathy-icu',
        type: 'result',
        module: 7,
        title: 'ICU Admission',
        body: 'ICU criteria: West Haven grade 4, obtundation, and severe metabolic disarray or complication [1].',
        citation: [1],
        recommendation: 'Admit to the ICU.',
        safetyLevel: 'critical',
        confidence: 'recommended',
    },
    {
        id: 'hepatic-encephalopathy-admit',
        type: 'result',
        module: 7,
        title: 'Inpatient Admission',
        body: 'Admission criteria: West Haven grade 2\u20133, arousable and redirectable, with minimal or moderate metabolic disarray or complications [1].\n\nContinue treating the precipitant [1].',
        citation: [1],
        recommendation: 'Admit to an inpatient bed.',
        confidence: 'recommended',
    },
    {
        id: 'hepatic-encephalopathy-observation',
        type: 'result',
        module: 7,
        title: 'Observation',
        body: 'Observation status can suit known HE at West Haven grade 2 with near-normal mental status and/or mild metabolic disarray or complications, or West Haven grade 1 with barriers to follow-up [1].',
        citation: [1],
        recommendation: 'Consider observation status.',
        confidence: 'consider',
    },
    {
        id: 'hepatic-encephalopathy-discharge',
        type: 'result',
        module: 7,
        title: 'Discharge and Prevent Recurrence',
        body: 'Discharge can suit covert HE at West Haven grade 1 with no metabolic disarray or complications [1].\n\n**Follow-up**\n\u2022 If covert HE is related to the ED visit, arrange gastroenterology or hepatology follow-up within 7 days, if available [1]\n\u2022 If covert HE is related to the ED visit, consider a discharge prescription for rifaximin 550 mg BID [1]\n\u2022 If covert HE is unrelated to the ED visit, arrange primary care follow-up within 14 days [1]\n\n**Maintenance**\n\u2022 Titrate lactulose to two to three soft stools per day [2]\n\u2022 Educate the patient and caregivers to reduce recurrence of overt HE [2]\n\u2022 Avoid long-term protein restriction: it can cause protein catabolism, hepatic dysfunction and sarcopenia [2]',
        citation: [1, 2],
        recommendation: 'Discharge can suit covert HE (grade 1) without metabolic disarray or complications.',
        confidence: 'recommended',
    },
];
export const HEPATIC_ENCEPHALOPATHY_NODE_COUNT = HEPATIC_ENCEPHALOPATHY_NODES.length;
export const HEPATIC_ENCEPHALOPATHY_MODULE_LABELS = [
    'Recognition',
    'Mimics / CT',
    'Ammonia',
    'Precipitants',
    'Lactulose / PEG',
    'Airway / Agitation',
    'Disposition',
];
export const HEPATIC_ENCEPHALOPATHY_CRITICAL_ACTIONS = [
    {
        text: 'Exclude other causes of altered mental status before calling it overt HE.',
        nodeId: 'hepatic-encephalopathy-mimics',
    },
    {
        text: 'Find and treat the precipitant.',
        nodeId: 'hepatic-encephalopathy-precipitants',
    },
    {
        text: 'Perform paracentesis for clinically detectable ascites in decompensated cirrhosis.',
        nodeId: 'hepatic-encephalopathy-ascites',
    },
    {
        text: 'In coma, consider intubation and individualize the decision.',
        nodeId: 'hepatic-encephalopathy-airway',
    },
];
export const HEPATIC_ENCEPHALOPATHY_CITATIONS = [
    {
        num: 1,
        text: 'Emergency Department Evaluation and Care of Hepatic Encephalopathy: ACEP Expert Panel Recommendations (2026). https://pmc.ncbi.nlm.nih.gov/articles/PMC13660559/',
    },
    {
        num: 2,
        text: 'KASL clinical practice guidelines for liver cirrhosis: Varices, hepatic encephalopathy, and related complications (2020). https://pmc.ncbi.nlm.nih.gov/articles/PMC7160350/',
    },
    {
        num: 3,
        text: 'Chinese Guidelines on the Management of Hepatic Encephalopathy in Cirrhosis (2024). https://pmc.ncbi.nlm.nih.gov/articles/PMC11894390/',
    },
    {
        num: 4,
        text: 'Response to the NCEPOD report: development of a care bundle for patients admitted with decompensated cirrhosis-the first 24 h (2016). https://pmc.ncbi.nlm.nih.gov/articles/PMC4717433/',
    },
    {
        num: 5,
        text: 'Lactulose vs polyethylene glycol 3350-electrolyte solution for treatment of overt hepatic encephalopathy: the HELP randomized clinical trial (2014). https://pmc.ncbi.nlm.nih.gov/articles/PMC5609454/',
    },
    {
        num: 6,
        text: 'Low yield of head CT in cirrhotic patients presenting with hepatic encephalopathy (2021). https://pmc.ncbi.nlm.nih.gov/articles/PMC8174513/',
    },
    {
        num: 7,
        text: 'Early mechanical ventilation for grade IV hepatic encephalopathy is associated with increased mortality among patients with cirrhosis: an exploratory study (2022). https://pmc.ncbi.nlm.nih.gov/articles/PMC9475156/',
    },
    {
        num: 8,
        text: 'Ammonia Levels Do Not Guide Clinical Management of Patients With Hepatic Encephalopathy Caused by Cirrhosis (2020). https://pubmed.ncbi.nlm.nih.gov/31658104/',
    },
    {
        num: 9,
        text: 'Management of pharmaceutical and recreational drug poisoning (Ann Intensive Care 2020). https://pmc.ncbi.nlm.nih.gov/articles/PMC7683636/',
    },
];
