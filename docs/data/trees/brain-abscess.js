export const BRAIN_ABSCESS_NODES = [
    // MODULE 1: RECOGNITION AND RISK FACTORS
    {
        id: 'brain-abscess-start',
        type: 'info',
        module: 1,
        title: 'Brain Abscess: Do Not Wait for the Triad',
        body: '**Suspected brain abscess**\n\u2022 [Get an MRI with diffusion imaging](#/node/brain-abscess-imaging)\n\u2022 [Call neurosurgery](#/node/brain-abscess-source)\n\u2022 [Do not do a lumbar puncture](#/node/brain-abscess-lp)\n\n**The classic triad of fever, headache and focal deficit was present in only 131 of 668 patients (20%).** Its absence does not exclude brain abscess. [4]\n\n**Adults in a Danish nationwide cohort** [5]\n\n| Finding | Present |\n|---|---|\n| Neurological deficit | 82% |\n| Headache | 66% |\n| Fever | 54% |',
        citation: [4, 5],
        safetyLevel: 'warning',
        next: 'brain-abscess-risk',
    },
    {
        id: 'brain-abscess-risk',
        type: 'info',
        module: 1,
        title: 'Look for a Source',
        body: '\u2022 A predisposing condition was present in 86% of patients, mostly a contiguous or metastatic focus of infection. [4]\n\u2022 Examine for a dental source (19% of adult cases) and an ear, nose or throat source (14%). [5]\n\n**Inflammatory markers**\nNormal markers do not exclude brain abscess: two thirds of patients had a raised CRP, but only one half had leukocytosis. [6]',
        citation: [4, 5, 6],
        next: 'brain-abscess-imaging',
    },
    // MODULE 2: IMAGING AND LUMBAR PUNCTURE HAZARD
    {
        id: 'brain-abscess-imaging',
        type: 'info',
        module: 2,
        title: 'Get an MRI With Diffusion Imaging',
        body: 'MRI is the recommended imaging test for diagnosing brain abscess. [1]\n\n**Diffusion-weighted MRI against histopathology** [7]\n\n| Measure | Result |\n|---|---|\n| Sensitivity | 85.64% |\n| Specificity | 95.88% |\n\nDiagnosis is often delayed, particularly when CT rather than MRI is the first study. [6]',
        citation: [1, 6, 7],
        next: 'brain-abscess-lp',
    },
    {
        id: 'brain-abscess-lp',
        type: 'info',
        module: 2,
        title: 'Avoid Lumbar Puncture',
        body: '**Avoid lumbar puncture when brain abscess is suspected.**\n\n\u2022 It adds little diagnostically, and fatal brain stem herniation after the procedure has been reported. [8]\n\u2022 CSF culture has a low yield: positive in 6 of 36 patients (17%). [6]',
        citation: [6, 8],
        safetyLevel: 'critical',
        next: 'brain-abscess-imaging-result',
    },
    {
        id: 'brain-abscess-imaging-result',
        type: 'question',
        module: 2,
        title: 'What Does Imaging Show?',
        body: 'MRI with diffusion imaging is the recommended test. [1] It does not settle every case: see the mimics if the diagnosis is uncertain. [9]',
        citation: [1, 9],
        options: [
            {
                label: 'Findings indicate brain abscess',
                next: 'brain-abscess-source',
                urgency: 'critical',
            },
            {
                label: 'Diagnosis uncertain: abscess, tumor or stroke',
                next: 'brain-abscess-mimics',
                urgency: 'urgent',
            },
        ],
    },
    // MODULE 3: MIMICS
    {
        id: 'brain-abscess-mimics',
        type: 'question',
        module: 3,
        title: 'Dangerous Mimics: Tumor and Stroke',
        body: '| Consider | How to work it up |\n|---|---|\n| Brain abscess | MRI with diffusion imaging [1] |\n| Brain tumor | MRI with diffusion imaging; a negative study does not exclude abscess [9] |\n| Stroke | [Stroke pathway](#/tree/stroke); MRI with diffusion imaging if abscess is possible [1] |\n\n\u2022 In one series, the initial CT was read as compatible with brain tumor or stroke in 10 patients. [6]\n\u2022 MRI can miss brain abscess: about 1 in 10 patients is a false negative and may be misidentified as having a brain tumor. [9]\n\u2022 Immunocompromised patients are particularly vulnerable to this misdiagnosis. [9]',
        citation: [1, 6, 9],
        safetyLevel: 'warning',
        options: [
            {
                label: 'Abscess confirmed or still possible',
                next: 'brain-abscess-source',
                urgency: 'critical',
            },
            {
                label: 'Another diagnosis established',
                next: 'brain-abscess-alternative',
            },
        ],
    },
    {
        id: 'brain-abscess-alternative',
        type: 'result',
        module: 3,
        title: 'Treat the Established Diagnosis',
        body: 'Reconsider brain abscess if the course does not fit: an initial CT can be read as tumor or stroke [6], and MRI can misidentify an abscess as a tumor. [9]\n\n[Stroke pathway](#/tree/stroke)',
        citation: [6, 9],
        recommendation: 'Follow the pathway for the confirmed diagnosis. Return to the brain abscess workup if doubt remains.',
        confidence: 'consider',
    },
    // MODULE 4: NEUROSURGICAL SOURCE CONTROL AND ANTIBIOTIC TIMING
    {
        id: 'brain-abscess-source',
        type: 'info',
        module: 4,
        title: 'Call Neurosurgery for Source Control',
        body: '**Aspiration or excision is recommended whenever feasible.** [1]\n\nThe exception is toxoplasmosis. [1]',
        citation: [1],
        safetyLevel: 'critical',
        next: 'brain-abscess-timing',
    },
    {
        id: 'brain-abscess-timing',
        type: 'question',
        module: 4,
        title: 'Can Antibiotics Wait for Surgical Samples?',
        body: 'Antibiotics may be withheld until aspiration or excision only if the patient does not have severe disease and neurosurgery can be done soon, preferably within 24 hours. [1]\n\nIn stable patients, obtain surgical samples before starting antibiotics. [2]',
        citation: [1, 2],
        options: [
            {
                label: 'Severe disease, or surgery not possible soon',
                description: 'Give empiric antibiotics without waiting for surgery',
                next: 'brain-abscess-setting',
                urgency: 'critical',
            },
            {
                label: 'No severe disease and surgery soon',
                description: 'Preferably within 24 hours',
                next: 'brain-abscess-samples',
            },
        ],
    },
    {
        id: 'brain-abscess-samples',
        type: 'info',
        module: 4,
        title: 'Sample First, Then Treat',
        body: 'Neurosurgery aspirates or excises \u2192 samples obtained \u2192 empiric antibiotics start\n\n\u2022 This applies without severe disease, with surgery preferably within 24 hours. [1]\n\u2022 If the patient develops severe disease or surgery is delayed, the reason to withhold antibiotics no longer applies. [1]',
        citation: [1, 2],
        next: 'brain-abscess-setting',
    },
    // MODULE 5: EMPIRIC ANTIBIOTICS AND DOSES
    {
        id: 'brain-abscess-setting',
        type: 'question',
        module: 5,
        title: 'Which Empiric Regimen?',
        body: 'Choose by how the abscess was acquired and immune status. [1] Doses differ for adults and children.',
        citation: [1],
        options: [
            {
                label: 'Community-acquired, immunocompetent adult',
                next: 'brain-abscess-abx-adult',
            },
            {
                label: 'Community-acquired, immunocompetent child',
                next: 'brain-abscess-abx-child',
            },
            {
                label: 'Severe immunocompromise',
                next: 'brain-abscess-abx-immunocompromised',
            },
            {
                label: 'After neurosurgery',
                next: 'brain-abscess-abx-postop',
            },
        ],
    },
    {
        id: 'brain-abscess-abx-adult',
        type: 'info',
        module: 5,
        title: 'Adult: Cephalosporin Plus Metronidazole',
        body: 'Give a 3rd-generation cephalosporin plus metronidazole. [1]\n\n| Drug | Adult dose |\n|---|---|\n| [Ceftriaxone](#/drug/ceftriaxone/adult meningitis) | 2 g IV every 12 hours [2] |\n| [Metronidazole](#/drug/metronidazole) | 500 mg IV every 8 hours [2] |\n\n**Increased pseudomonal risk**\nUse [ceftazidime](#/drug/ceftazidime) 2 g IV every 8 hours instead of ceftriaxone. [2]\n\n**Add IV [vancomycin](#/drug/vancomycin/meningitic adult) when S. aureus, including MRSA, is likely**\n\u2022 Known MRSA positive [2]\n\u2022 Penetrating head trauma: S. aureus is relatively more common [1]\n\nUse the CNS (meningitis) dose on the vancomycin card. After neurosurgery, use the [post-neurosurgical regimen](#/node/brain-abscess-abx-postop).',
        citation: [1, 2],
        next: 'brain-abscess-edema',
    },
    {
        id: 'brain-abscess-abx-child',
        type: 'info',
        module: 5,
        title: 'Child: Cephalosporin, Metronidazole and Vancomycin',
        body: 'Give ceftriaxone AND metronidazole AND vancomycin to every child older than 3 months with a community-onset abscess. Stop vancomycin if MRSA is not identified. [3]\n\n**Community-onset pediatric doses, older than 3 months** [3]\n\n| Drug | Pediatric dose |\n|---|---|\n| [Ceftriaxone](#/drug/ceftriaxone) | 50 mg/kg/dose IV every 12 hours (max 2000 mg/dose) |\n| [Metronidazole](#/drug/metronidazole) | 10 mg/kg/dose IV every 8 hours (max 500 mg/dose) |\n| [Vancomycin](#/drug/vancomycin/meningitic pediatric) | CNS (meningitis) dose on the vancomycin card |\n\nInfant 3 months old or younger: this regimen does not apply. Call pediatric infectious diseases now for the regimen. Do not delay antibiotics in severe disease.\n\nFor an immunocompromised child, a hospital-acquired abscess, or one after neurosurgery or trauma, call infectious diseases for the regimen. [3]\n\nVancomycin in a larger child or adolescent: confirm the maximum dose with pharmacy.\n\n[Post-neurosurgical regimen](#/node/brain-abscess-abx-postop)',
        citation: [3],
        next: 'brain-abscess-edema',
    },
    {
        id: 'brain-abscess-abx-immunocompromised',
        type: 'info',
        module: 5,
        title: 'Severe Immunocompromise: Broaden Coverage',
        body: 'Give a 3rd-generation cephalosporin plus metronidazole, **and add trimethoprim-sulfamethoxazole and [voriconazole](#/drug/voriconazole)**. [1]\n\n| Drug | Adult dose | Pediatric dose |\n|---|---|---|\n| Ceftriaxone | 2 g IV every 12 hours [2] | 50 mg/kg/dose IV every 12 hours, max 2000 mg/dose [3] |\n| Metronidazole | 500 mg IV every 8 hours [2] | 10 mg/kg/dose IV every 8 hours, max 500 mg/dose [3] |\n\nTrimethoprim-sulfamethoxazole and voriconazole: get the dose from infectious diseases or pharmacy. The drug cards do not list a brain abscess dose.\n\nAspiration or excision is not the recommended approach for toxoplasmosis. [1]\n\n**Add IV vancomycin when S. aureus, including MRSA, is likely**\n\u2022 Known MRSA positive [2]\n\u2022 Penetrating head trauma: S. aureus is relatively more common [1]\n\nUse the CNS (meningitis) dose on the vancomycin card: [adult](#/drug/vancomycin/meningitic adult) or [pediatric](#/drug/vancomycin/meningitic pediatric).',
        citation: [1, 2, 3],
        safetyLevel: 'warning',
        next: 'brain-abscess-edema',
    },
    {
        id: 'brain-abscess-abx-postop',
        type: 'info',
        module: 5,
        title: 'After Neurosurgery: Carbapenem Plus MRSA-Active Drug',
        body: 'Give a carbapenem (such as [meropenem](#/drug/meropenem/nosocomial meningitis)) combined with [vancomycin](#/drug/vancomycin/meningitic adult) or [linezolid](#/drug/linezolid/mrsa sepsis). [1]\n\nUse the CNS (meningitis) doses on the meropenem and vancomycin drug cards, not the standard doses. Confirm doses with infectious diseases or pharmacy: there is no dose specific to brain abscess on the drug cards.',
        citation: [1],
        next: 'brain-abscess-edema',
    },
    // MODULE 6: EDEMA, HERNIATION AND SEIZURES
    {
        id: 'brain-abscess-edema',
        type: 'info',
        module: 6,
        title: 'Edema or Impending Herniation: Give Glucocorticoids',
        body: 'Give adjunctive glucocorticoids for severe symptoms from perifocal edema or for impending herniation. [1]\n\nAdjunctive corticosteroids for symptomatic perifocal edema were not associated with increased mortality. [5]\n\n[Dexamethasone](#/drug/dexamethasone/cerebral edema) | [Brain herniation](#/tree/brain-herniation)',
        citation: [1, 5],
        safetyLevel: 'critical',
        next: 'brain-abscess-seizure',
    },
    {
        id: 'brain-abscess-seizure',
        type: 'info',
        module: 6,
        title: 'No Primary Seizure Prophylaxis',
        body: 'Primary prophylaxis with antiepileptics is not recommended. [1]\n\nIn brain abscess survivors, starting antiseizure medication was not associated with a lower risk of epilepsy. [11]\n\nIf the patient seizes: [Status epilepticus](#/tree/status-epilepticus)',
        citation: [1, 11],
        next: 'brain-abscess-rupture',
    },
    // MODULE 7: INTRAVENTRICULAR RUPTURE
    {
        id: 'brain-abscess-rupture',
        type: 'question',
        module: 7,
        title: 'Has the Abscess Ruptured Into a Ventricle?',
        body: 'Deep, multiloculated abscesses close to the ventricle wall are at risk of rupture. In that group, each 1 mm less distance to the ventricle raises the rupture rate by 10%. [13]',
        citation: [13],
        options: [
            {
                label: 'Intraventricular rupture',
                next: 'brain-abscess-ruptured',
                urgency: 'critical',
            },
            {
                label: 'No rupture identified',
                next: 'brain-abscess-disposition',
            },
        ],
    },
    {
        id: 'brain-abscess-ruptured',
        type: 'result',
        module: 7,
        title: 'Intraventricular Rupture',
        body: 'Reported in-hospital mortality is 27\u201385%, with a frequent need for intraventricular drainage. [12]\n\nPlan antimicrobial treatment for 6\u20138 weeks. [1]\n\nNext \u2192 [Admit With Neurosurgery and Infectious Diseases](#/node/brain-abscess-disposition)',
        citation: [1, 12],
        recommendation: 'Escalate to neurosurgery now for possible intraventricular drainage, and admit.',
        safetyLevel: 'critical',
        confidence: 'recommended',
    },
    // MODULE 8: CONSULTS AND DISPOSITION
    {
        id: 'brain-abscess-disposition',
        type: 'result',
        module: 8,
        title: 'Admit With Neurosurgery and Infectious Diseases',
        body: '\u2022 Obtain neurosurgery and infectious diseases consultation. [3]\n\u2022 The recommended antimicrobial duration is 6\u20138 weeks. [1]\n\n**Markers of poor outcome** [6]\n\u2022 Decreased GCS\n\u2022 Comorbidities\n\u2022 Intraventricular rupture',
        citation: [1, 3, 6],
        recommendation: 'Admit, with neurosurgery and infectious diseases involved.',
        confidence: 'recommended',
    },
];
export const BRAIN_ABSCESS_NODE_COUNT = BRAIN_ABSCESS_NODES.length;
export const BRAIN_ABSCESS_MODULE_LABELS = [
    'Recognition',
    'Imaging and LP',
    'Mimics',
    'Source Control',
    'Antibiotics',
    'Edema and Seizures',
    'Rupture',
    'Disposition',
];
export const BRAIN_ABSCESS_CRITICAL_ACTIONS = [
    {
        text: 'Avoid lumbar puncture when brain abscess is suspected.',
        nodeId: 'brain-abscess-lp',
    },
    {
        text: 'Call neurosurgery for aspiration or excision whenever feasible, except in toxoplasmosis.',
        nodeId: 'brain-abscess-source',
    },
    {
        text: 'Withhold antibiotics for sampling only without severe disease and with surgery soon.',
        nodeId: 'brain-abscess-timing',
    },
    {
        text: 'Give glucocorticoids for severe edema symptoms or impending herniation.',
        nodeId: 'brain-abscess-edema',
    },
];
export const BRAIN_ABSCESS_CITATIONS = [
    {
        num: 1,
        text: 'European Society of Clinical Microbiology and Infectious Diseases guidelines on diagnosis and treatment of brain abscess in children and adults. https://pubmed.ncbi.nlm.nih.gov/37648062/',
    },
    {
        num: 2,
        text: 'NHS Lothian antimicrobial prescribing guideline: Cerebral abscess/subdural empyema. https://www.rightdecisions.scot.nhs.uk/antimicrobial-prescribing-nhs-lothian/specialty-guidelines/neurosurgical-infections/community-infections/cerebral-abscesssubdural-empyema',
    },
    {
        num: 3,
        text: 'UCSF Infectious Diseases Management Program: Intracranial abscess (pediatric empiric therapy guideline). https://idmp.ucsf.edu/content/intracranial-abscess',
    },
    {
        num: 4,
        text: 'Clinical characteristics and outcome of brain abscess: systematic review and meta-analysis. https://pubmed.ncbi.nlm.nih.gov/24477107/',
    },
    {
        num: 5,
        text: 'Clinical features and prognostic factors in adults with brain abscess. https://pubmed.ncbi.nlm.nih.gov/36037264/',
    },
    {
        num: 6,
        text: 'Pyogenic brain abscess, a 15 year survey. https://pmc.ncbi.nlm.nih.gov/articles/PMC3536615/',
    },
    {
        num: 7,
        text: 'Diagnostic Accuracy of Echo-planar Diffusion-weighted Imaging in the Diagnosis of Intra-cerebral Abscess by Taking Histopathological Findings as the Gold Standard. https://pmc.ncbi.nlm.nih.gov/articles/PMC6634348/',
    },
    {
        num: 8,
        text: 'Intracranial abscesses in adults: an analysis of 54 consecutive cases. https://pubmed.ncbi.nlm.nih.gov/3363298/',
    },
    {
        num: 9,
        text: 'Brain Abscess Mimicking Brain Tumors: A Systematic Review of Individual Patient\u2019s Data. https://pmc.ncbi.nlm.nih.gov/articles/PMC12136936/',
    },
    {
        num: 10,
        text: 'Brain abscess: management and outcome analysis of a computed tomography era experience with 973 patients. https://pubmed.ncbi.nlm.nih.gov/21704942/',
    },
    {
        num: 11,
        text: 'Initiation of Antiseizure Medications in Patients With Brain Abscess. https://pmc.ncbi.nlm.nih.gov/articles/PMC12317356/',
    },
    {
        num: 12,
        text: 'Randomised trial protocol: early switch to oral antibiotics versus continued intravenous antibiotics for bacterial brain abscess. https://pmc.ncbi.nlm.nih.gov/articles/PMC8588941/',
    },
    {
        num: 13,
        text: 'Clinical features and predictive factors of intraventricular rupture in patients who have bacterial brain abscesses. https://pubmed.ncbi.nlm.nih.gov/17012340/',
    },
];
