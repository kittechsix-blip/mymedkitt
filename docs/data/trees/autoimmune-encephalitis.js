export const AUTOIMMUNE_ENCEPHALITIS_NODES = [
    // MODULE 1: RECOGNITION AND CRITERIA
    {
        id: 'autoimmune-encephalitis-start',
        type: 'info',
        module: 1,
        title: 'When to Suspect Autoimmune Encephalitis',
        body: 'Treat as infectious encephalitis until infection is excluded: [start IV acyclovir and bacterial meningitis coverage](#/tree/autoimmune-encephalitis/node/autoimmune-encephalitis-antimicrobials) while CSF studies are pending. [1]\n\nSuspect autoimmune encephalitis when working memory (short-term memory) deficits, altered mental status or psychiatric symptoms progress rapidly, over less than 3 months. [3]\n\n**Supporting criteria**\n\u2022 New seizures not explained by a known seizure disorder [3]\n\u2022 CSF pleocytosis: more than 5 white cells per mm\u00B3 [3]\n\nThese are some of the criteria, not the full set. [3]\n\n**Children**\nRecognize it urgently: treatment delays worsen prognosis. [4]\n\n**Check now**\nRefractory status epilepticus, severe dysautonomia or respiratory compromise are ICU indications. [1] [ICU triggers](#/tree/autoimmune-encephalitis/node/autoimmune-encephalitis-disposition)\n\n[Altered mental status](#/tree/altered-mental-status-hub)',
        citation: [1, 3, 4],
        next: 'autoimmune-encephalitis-phenotypes',
    },
    {
        id: 'autoimmune-encephalitis-phenotypes',
        type: 'info',
        module: 1,
        title: 'Recognizable Presentations',
        body: '**Anti-NMDA receptor encephalitis**\nThe probable diagnosis calls for rapid onset (less than 3 months) of at least 4 of 6 major symptom groups. The full criteria are in the source. [3] The groups include:\n\u2022 Speech dysfunction: pressured speech, reduced speech or mutism [3]\n\u2022 Dyskinesias, rigidity or abnormal postures [3]\n\nIn one large cohort, 87% developed 4 or more of 8 symptom categories in the first month. [6]\n\n| Age group | Presentation in that cohort |\n|---|---|\n| Adults | Behavioral problems, 65% [6] |\n| Children under 12 years | Seizures or movement disorders, 50% [6] |\n\n**Faciobrachial dystonic seizures**\n\u2022 Very frequent: median maximum 32 per day [10]\n\u2022 Arm involved in 99%, face in 89% [10]',
        citation: [3, 6, 10],
        next: 'autoimmune-encephalitis-hsv',
    },
    // MODULE 2: DANGEROUS MIMICS
    {
        id: 'autoimmune-encephalitis-hsv',
        type: 'info',
        module: 2,
        title: 'Dangerous Mimics: Infection and Lymphoma',
        body: '**Herpes simplex encephalitis**\n\u2022 Send CSF HSV PCR. It can be falsely negative if done too early, for example within 24 h. [3]\n\u2022 Repeat the PCR if clinical suspicion remains high after a negative result. [3]\n\n**Bacterial meningitis**\n\u2022 Common practice is to cover it while CSF studies are pending. [1] [Meningitis](#/tree/meningitis)\n\n**Primary CNS lymphoma**\n\u2022 If it is on the differential (atypical or mass-like MRI lesion with biopsy being considered), delay corticosteroids so pathology results are not affected. [1]',
        citation: [1, 3],
        safetyLevel: 'critical',
        next: 'autoimmune-encephalitis-misdiagnosis',
    },
    {
        id: 'autoimmune-encephalitis-misdiagnosis',
        type: 'info',
        module: 2,
        title: 'Misdiagnosis: Look for Another Cause',
        body: 'Among adults misdiagnosed with autoimmune encephalitis, diagnoses included: [8]\n\u2022 Functional neurologic disorder, 25%\n\u2022 Neurodegenerative disease, 20.5%\n\n**Red flags for an alternative diagnosis**\n\u2022 Insidious onset [8]\n\u2022 Positive nonspecific serum antibody [8]\n\nOverinterpretation of positive serum antibodies was a potential contributor in 50% of misdiagnoses. [8]\n\nMisdiagnosis causes harm: 17 of 84 patients (20%) had adverse reactions from immunotherapies. [8]',
        citation: [8],
        safetyLevel: 'warning',
        next: 'autoimmune-encephalitis-workup',
    },
    // MODULE 3: ED WORKUP
    {
        id: 'autoimmune-encephalitis-workup',
        type: 'info',
        module: 3,
        title: 'LP, MRI and EEG',
        body: '**Lumbar puncture**\n\u2022 If MRI cannot be obtained promptly (for example agitation or limited access), do the LP after a screening head CT so that immunotherapy is not delayed. [1]\n\u2022 Send broad CSF viral studies, including HSV1/2 PCR and VZV PCR with IgG/IgM. [1]\n\n**MRI**\n\u2022 Brain MRI with and without gadolinium in all patients with suspected disease. [2]\n\u2022 A normal MRI does not exclude anti-NMDA receptor encephalitis. [6]\n\n**EEG**\n\u2022 In encephalopathic patients, obtain EEG to exclude subclinical status epilepticus. [1]\n\n| Test in anti-NMDA receptor encephalitis | Abnormal |\n|---|---|\n| MRI | 33% [6] |\n| EEG | 90% [6] |\n| CSF | 79% [6] |',
        citation: [1, 2, 6],
        next: 'autoimmune-encephalitis-antibodies',
    },
    {
        id: 'autoimmune-encephalitis-antibodies',
        type: 'info',
        module: 3,
        title: 'Paired Antibodies: CSF and Serum',
        body: '\u2022 Many patients need neuronal autoantibody testing in both CSF and serum. [1]\n\u2022 Serum alone can miss anti-NMDA receptor encephalitis: all 250 patients in one study had antibodies in CSF, but only 214 of 250 had them in serum. [7]\n\u2022 If clinical suspicion is high, send antibody panels even when the CSF is normal. [1]\n\nDo not wait for a positive antibody to start immunotherapy. [1]',
        citation: [1, 7],
        next: 'autoimmune-encephalitis-antimicrobials',
    },
    // MODULE 4: EMPIRIC ANTIMICROBIALS
    {
        id: 'autoimmune-encephalitis-antimicrobials',
        type: 'info',
        module: 4,
        title: 'Empiric Acyclovir and Antibiotics',
        body: 'Common practice is to start CNS-dose IV acyclovir plus standard bacterial meningitis coverage. [1]\n\n| Drug | Adult dose |\n|---|---|\n| [Acyclovir](#/drug/acyclovir/encephalitis) IV | 10 mg/kg every 8 h; adjust for renal function [12] |\n\n\u2022 Antibiotic selection: [Meningitis](#/tree/meningitis)\n\u2022 Antibiotics and acyclovir can be stopped later if CSF bacterial and HSV/VZV studies are negative. [1]\n\u2022 If suspicion of HSV remains high, repeat the CSF PCR. [3]',
        citation: [1, 3, 12],
        next: 'autoimmune-encephalitis-first-line',
    },
    // MODULE 5: IMMUNOTHERAPY
    {
        id: 'autoimmune-encephalitis-first-line',
        type: 'info',
        module: 5,
        title: 'First-Line Immunotherapy',
        body: 'Do not delay immunotherapy until a positive antibody confirms the diagnosis. [1] Early, aggressive immunotherapy is associated with better outcomes. [1]\n\n**Severe disease:** combination therapy that includes high-dose steroids. [2]\n\n| Therapy | Dose |\n|---|---|\n| [Methylprednisolone](#/drug/methylprednisolone) IV | 1 g per day for 3\u20137 days [1] |\n| [IVIg](#/drug/ivig) | 2 g/kg total over 2\u20135 days [1] |\n| Plasma exchange | 5\u201310 sessions, every other day [1] |\n\n**Before giving**\n\u2022 Infection: rule it out on the basic CSF results first, and continue acyclovir and antibiotics until the CSF studies are back. [1]\n\u2022 Primary CNS lymphoma on the differential (atypical or mass-like MRI lesion with biopsy being considered): delay corticosteroids so pathology results are not affected. [1]\n\u2022 Hyponatremia: IVIg may worsen it through volume expansion. [1]',
        citation: [1, 2],
        next: 'autoimmune-encephalitis-response',
    },
    {
        id: 'autoimmune-encephalitis-response',
        type: 'question',
        module: 5,
        title: 'Response to First-Line Treatment',
        body: 'In severe disease, lack of improvement or worsening 5\u201310 days after starting first-line treatment is the point to consider second-line therapy. [2]\n\nFor reference, 53% of patients analyzed in one anti-NMDA receptor encephalitis cohort improved within 4 weeks of initial treatment. [6]',
        citation: [2, 6],
        options: [
            {
                label: 'Severe disease, not improving or worsening at 5\u201310 days',
                next: 'autoimmune-encephalitis-second-line',
                urgency: 'urgent',
            },
            {
                label: 'Improving, not severe, or too early to judge',
                next: 'autoimmune-encephalitis-seizures',
            },
        ],
    },
    {
        id: 'autoimmune-encephalitis-second-line',
        type: 'info',
        module: 5,
        title: 'Second-Line Immunotherapy',
        body: 'Common regimens: [1]\n\n| Drug | Dose |\n|---|---|\n| Rituximab | 375 mg/m\u00B2 weekly for 4 weeks, or 1000 mg for two doses 2 weeks apart [1] |\n| Cyclophosphamide | 600\u20131000 mg/m\u00B2 [1] |',
        citation: [1, 2],
        next: 'autoimmune-encephalitis-seizures',
    },
    // MODULE 6: SEIZURES AND AGITATION
    {
        id: 'autoimmune-encephalitis-seizures',
        type: 'question',
        module: 6,
        title: 'Seizures and Status Epilepticus',
        body: '**Subclinical seizures:** obtain EEG in the encephalopathic patient. [1]\n\n**Faciobrachial dystonic seizures:** antiseizure drugs alone rarely stop them. Only 9 of 89 patients (10%) started on antiseizure drugs alone had cessation. [10] Expedited immunotherapy predicted reduced disability at 24 months. [10]',
        citation: [1, 10],
        options: [
            {
                label: 'Status epilepticus despite benzodiazepines',
                next: 'autoimmune-encephalitis-status',
                urgency: 'critical',
            },
            {
                label: 'No ongoing status epilepticus',
                next: 'autoimmune-encephalitis-agitation',
            },
        ],
    },
    {
        id: 'autoimmune-encephalitis-status',
        type: 'info',
        module: 6,
        title: 'Benzodiazepine-Refractory Status',
        body: '[Status epilepticus](#/tree/status-epilepticus)\n\n**Second-line antiseizure doses used in the ESETT trial** [13]\n\n| Drug | Dose | Maximum |\n|---|---|---|\n| [Levetiracetam](#/drug/levetiracetam/status epilepticus) | 60 mg/kg | 4500 mg [13] |\n| [Fosphenytoin](#/drug/fosphenytoin/status epilepticus) | 20 mg PE/kg | 1500 mg PE [13] |\n| [Valproate](#/drug/valproate/status epilepticus) | 40 mg/kg | 3000 mg [13] |\n\n**New-onset refractory status without a cause found**\n\u2022 Consider first-line immunotherapy within 72 hours of seizure onset. [5]\n\u2022 If steroids are given, the consensus dose is methylprednisolone 20\u201330 mg/kg per day (maximum 1 g) for 3\u20135 days. [5]',
        citation: [5, 13],
        safetyLevel: 'critical',
        next: 'autoimmune-encephalitis-agitation',
    },
    {
        id: 'autoimmune-encephalitis-agitation',
        type: 'info',
        module: 6,
        title: 'Agitation: Caution With Antipsychotics',
        body: 'Use extreme caution with antipsychotic drugs in anti-NMDA receptor encephalitis. [9] Take particular caution with high D2 receptor affinity agents such as haloperidol. [2]\n\n**Suspected antipsychotic intolerance** [9]\n\u2022 High temperature\n\u2022 Muscle rigidity\n\u2022 Mutism or coma\n\nAmong patients first hospitalized in psychiatry, 47% were transferred to a medical unit for suspected intolerance. [9]\n\n**Catatonia**\nBenzodiazepines can treat it. Use caution with hypoventilation or decreased arousal. [2]\n\n[NMS](#/tree/nms) \u00B7 [Catatonia](#/tree/catatonia) \u00B7 [Acute agitation](#/tree/acute-agitation)',
        citation: [2, 9],
        safetyLevel: 'warning',
        next: 'autoimmune-encephalitis-tumor',
    },
    // MODULE 7: TUMOR SCREENING
    {
        id: 'autoimmune-encephalitis-tumor',
        type: 'info',
        module: 7,
        title: 'Tumor Screening',
        body: 'Screen for neoplasm at every initial adult presentation. [2]\n\n| Target | Test |\n|---|---|\n| Initial screen | CT chest, abdomen and pelvis with contrast [1] |\n| Teratoma | Pelvic ultrasound, transvaginal or transabdominal [1] |\n\nAn underlying neoplasm was found in 38% of patients with anti-NMDA receptor encephalitis. [6]',
        citation: [1, 2, 6],
        next: 'autoimmune-encephalitis-disposition',
    },
    // MODULE 8: DISPOSITION AND ICU TRIGGERS
    {
        id: 'autoimmune-encephalitis-disposition',
        type: 'question',
        module: 8,
        title: 'Is There an ICU Trigger?',
        body: '**ICU indications** [1]\n\u2022 Refractory status epilepticus\n\u2022 Severe dysautonomia\n\u2022 Respiratory compromise, for example from brainstem involvement\n\n**Anti-NMDA receptor encephalitis**\n\u2022 77% of one large cohort were admitted to the ICU. [6]\n\u2022 Autonomic dysfunction occurred in 61.3% of another cohort. [11]\n\u2022 Watch breathing closely: central hypopnea was recorded in 26 patients (35.6%) with autonomic dysfunction. [11]',
        citation: [1, 6, 11],
        options: [
            {
                label: 'ICU trigger present',
                description: 'Refractory status, severe dysautonomia or respiratory compromise',
                next: 'autoimmune-encephalitis-icu',
                urgency: 'critical',
            },
            {
                label: 'No ICU trigger now',
                next: 'autoimmune-encephalitis-inpatient',
            },
        ],
    },
    {
        id: 'autoimmune-encephalitis-icu',
        type: 'result',
        module: 8,
        title: 'Admit to the ICU',
        body: '\u2022 Monitor breathing, including for central hypopnea. [11]\n\u2022 Severe dysrhythmia may need a temporary pacemaker until the dysautonomia improves. [1]\n\u2022 Continue the diagnostic workup and immunotherapy without waiting for antibody results. [1]',
        recommendation: 'Admit to the ICU for refractory status epilepticus, severe dysautonomia or respiratory compromise.',
        confidence: 'recommended',
        safetyLevel: 'critical',
        citation: [1, 11],
    },
    {
        id: 'autoimmune-encephalitis-inpatient',
        type: 'result',
        module: 8,
        title: 'Inpatient Workup and Treatment',
        body: '\u2022 Reassess for ICU triggers: refractory status epilepticus, severe dysautonomia, respiratory compromise. [1]\n\u2022 Continue the diagnostic workup and immunotherapy without waiting for antibody results. [1]\n\u2022 Follow up pending CSF bacterial and HSV/VZV studies before stopping antimicrobials. [1]',
        recommendation: 'No ICU trigger now: continue inpatient workup and treatment, and reassess breathing, heart rhythm and seizures.',
        confidence: 'recommended',
        citation: [1],
    },
];
export const AUTOIMMUNE_ENCEPHALITIS_NODE_COUNT = AUTOIMMUNE_ENCEPHALITIS_NODES.length;
export const AUTOIMMUNE_ENCEPHALITIS_MODULE_LABELS = [
    'Recognition',
    'Mimics',
    'ED Workup',
    'Antimicrobials',
    'Immunotherapy',
    'Seizures / Agitation',
    'Tumor Screen',
    'Disposition',
];
export const AUTOIMMUNE_ENCEPHALITIS_CRITICAL_ACTIONS = [
    {
        text: 'Start CNS-dose IV acyclovir and bacterial meningitis coverage while CSF studies are pending.',
        nodeId: 'autoimmune-encephalitis-antimicrobials',
    },
    {
        text: 'Do not delay immunotherapy for antibody results; delay steroids if CNS lymphoma is possible.',
        nodeId: 'autoimmune-encephalitis-first-line',
    },
    {
        text: 'Obtain EEG in the encephalopathic patient to exclude subclinical status epilepticus.',
        nodeId: 'autoimmune-encephalitis-workup',
    },
    {
        text: 'Use extreme caution with antipsychotics in anti-NMDA receptor encephalitis.',
        nodeId: 'autoimmune-encephalitis-agitation',
    },
    {
        text: 'ICU for refractory status, severe dysautonomia or respiratory compromise.',
        nodeId: 'autoimmune-encephalitis-disposition',
    },
];
export const AUTOIMMUNE_ENCEPHALITIS_CITATIONS = [
    {
        num: 1,
        text: 'Autoimmune encephalitis: proposed best practice recommendations for diagnosis and acute management (Abboud et al., J Neurol Neurosurg Psychiatry 2021). https://pmc.ncbi.nlm.nih.gov/articles/PMC8223680/',
    },
    {
        num: 2,
        text: 'Canadian Consensus Guidelines for the Diagnosis and Treatment of Autoimmune Encephalitis in Adults (Can J Neurol Sci 2024). https://doi.org/10.1017/cjn.2024.16',
    },
    {
        num: 3,
        text: 'A clinical approach to diagnosis of autoimmune encephalitis (Graus et al., Lancet Neurol 2016). https://pmc.ncbi.nlm.nih.gov/articles/PMC5066574/',
    },
    {
        num: 4,
        text: 'Clinical approach to the diagnosis of autoimmune encephalitis in the pediatric patient (Cellucci et al., Neurol Neuroimmunol Neuroinflamm 2020). https://pmc.ncbi.nlm.nih.gov/articles/PMC7051207/',
    },
    {
        num: 5,
        text: 'International consensus recommendations for management of new onset refractory status epilepticus including febrile infection-related epilepsy syndrome (Wickstrom et al., Epilepsia 2022). https://pmc.ncbi.nlm.nih.gov/articles/PMC9826478/',
    },
    {
        num: 6,
        text: 'Treatment and prognostic factors for long-term outcome in patients with anti-NMDA receptor encephalitis: an observational cohort study (Titulaer et al., Lancet Neurol 2013). https://pmc.ncbi.nlm.nih.gov/articles/PMC3563251/',
    },
    {
        num: 7,
        text: 'Antibody titres at diagnosis and during follow-up of anti-NMDA receptor encephalitis: a retrospective study (Gresa-Arribas et al., Lancet Neurol 2014). https://pmc.ncbi.nlm.nih.gov/articles/PMC4006368/',
    },
    {
        num: 8,
        text: 'Autoimmune Encephalitis Misdiagnosis in Adults (Flanagan et al., JAMA Neurol 2023). https://pmc.ncbi.nlm.nih.gov/articles/PMC9706400/',
    },
    {
        num: 9,
        text: 'Neuroleptic intolerance in patients with anti-NMDAR encephalitis (Lejuste et al., Neurol Neuroimmunol Neuroinflamm 2016). https://pmc.ncbi.nlm.nih.gov/articles/PMC5004531/',
    },
    {
        num: 10,
        text: 'The importance of early immunotherapy in patients with faciobrachial dystonic seizures (Thompson et al., Brain 2018). https://pmc.ncbi.nlm.nih.gov/articles/PMC5837230/',
    },
    {
        num: 11,
        text: 'Clinical Study of Autonomic Dysfunction in Patients With Anti-NMDA Receptor Encephalitis (Yan et al., Front Neurol 2021). https://pmc.ncbi.nlm.nih.gov/articles/PMC7894204/',
    },
    {
        num: 12,
        text: 'Compliance with international guidelines in adults with encephalitis (J Clin Virol 2020). https://pmc.ncbi.nlm.nih.gov/articles/PMC7194944/',
    },
    {
        num: 13,
        text: 'Randomized trial of three anticonvulsant medications for status epilepticus (ESETT; Kapur et al., N Engl J Med 2019). https://pmc.ncbi.nlm.nih.gov/articles/PMC7098487/',
    },
];
