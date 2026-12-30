export const RENAL_COLIC_NODES = [
    {
        id: 'renal-colic-start',
        type: 'question',
        module: 1,
        title: 'Renal Colic: Immediate Safety Check',
        body: '[Steps](#/info/renal-colic-steps)\n\nAdult ED pathway. Treat pain while evaluating the cause. Check vital signs, perfusion, temperature and urine output before routine stone care. [Stop criteria](#/info/renal-colic-stop)',
        citation: [
            1,
            10
        ],
        safetyLevel: 'critical',
        options: [
            {
                label: 'Shock or hemodynamic instability',
                next: 'renal-colic-unstable'
            },
            {
                label: 'Systemic infection with possible obstruction',
                next: 'renal-colic-infected'
            },
            {
                label: 'Anuria, AKI or bilateral obstruction',
                next: 'renal-colic-renal-threat'
            },
            {
                label: 'Stable without immediate renal threat',
                next: 'renal-colic-population'
            }
        ]
    },
    {
        id: 'renal-colic-unstable',
        type: 'question',
        module: 1,
        title: 'Resuscitate and Identify the Cause of Shock',
        body: 'Begin immediate resuscitation and evaluate the cause in parallel. Do not attribute shock to pain or an incidental stone. Consider aortic catastrophe, hemorrhage and other nonurinary emergencies.',
        citation: [
            1,
            10,
            17
        ],
        safetyLevel: 'critical',
        options: [
            {
                label: 'Urinary infection with possible obstruction',
                next: 'renal-colic-infected'
            },
            {
                label: 'Alternative cause or shock remains unexplained',
                next: 'renal-colic-alternative'
            }
        ]
    },
    {
        id: 'renal-colic-infected',
        type: 'result',
        module: 1,
        title: 'Suspected Infected Obstruction: Drain Urgently',
        body: 'Obtain urine/blood cultures when feasible without delaying treatment. Start appropriate IV antibiotics and resuscitation, and contact urology immediately for urgent drainage. Do not await culture confirmation or rely on antibiotics alone.\n\n[Sepsis](#/tree/sepsis) | [Pyelonephritis antibiotics](#/tree/adult-uti/node/uti-pyelonephritis) | [Drainage options](#/info/renal-colic-procedures) | [Gas in the kidney on CT](#/tree/adult-uti/node/uti-epn)',
        citation: [
            1,
            10
        ],
        recommendation: 'Admit; critical care for shock or organ failure. Arrange transfer if urgent drainage is unavailable.',
        safetyLevel: 'critical',
        confidence: 'recommended'
    },
    {
        id: 'renal-colic-renal-threat',
        type: 'result',
        module: 1,
        title: 'Threatened Renal Function',
        body: 'Urgent imaging and urology assessment for decompression. Assess renal trends, electrolytes and urine output; avoid routine NSAIDs during AKI. [Renal complications](#/info/renal-colic-complications)',
        citation: [
            1,
            10
        ],
        recommendation: 'Hospital assessment and treatment of the obstruction; no routine outpatient trial of passage.',
        safetyLevel: 'critical',
        confidence: 'recommended'
    },
    {
        id: 'renal-colic-population',
        type: 'question',
        module: 1,
        title: 'Does the Adult Routine Pathway Apply?',
        body: 'Identify pregnancy, age and renal anatomy before selecting imaging and medication.',
        citation: [
            1,
            10
        ],
        options: [
            {
                label: 'Pregnant or pediatric patient',
                next: 'renal-colic-special-population'
            },
            {
                label: 'Solitary functioning or transplant kidney',
                next: 'renal-colic-single-kidney'
            },
            {
                label: 'Nonpregnant adult with two functioning kidneys',
                next: 'renal-colic-diagnosis'
            }
        ]
    },
    {
        id: 'renal-colic-special-population',
        type: 'result',
        module: 1,
        title: 'Specialist-Directed Evaluation',
        body: 'Use ultrasound first and coordinate obstetric or pediatric/urologic care. Further imaging and medications require an individualized plan. [Diagnostic reference](#/info/renal-colic-diagnosis)',
        citation: [
            2,
            9,
            10
        ],
        recommendation: 'Disposition follows specialist assessment; do not automatically apply adult MET or discharge regimens.',
        confidence: 'recommended'
    },
    {
        id: 'renal-colic-single-kidney',
        type: 'info',
        module: 1,
        title: 'Solitary / Transplant Kidney',
        body: 'Obtain urgent imaging and discuss with urology. Obstruction or worsening function may require admission and drainage; an incidental nonobstructing stone alone is not automatic admission.',
        citation: [
            1,
            10
        ],
        safetyLevel: 'warning',
        next: 'renal-colic-diagnosis'
    },
    {
        id: 'renal-colic-diagnosis',
        type: 'info',
        module: 2,
        title: 'Establish the Cause and Renal Risk',
        body: 'Obtain urinalysis, creatinine/electrolytes and pregnancy testing when relevant. Send culture if infection is suspected; add CBC/sepsis studies as indicated. Record prior stones, baseline renal function and analgesics already taken.\n\n[Imaging and alternative diagnoses](#/info/renal-colic-diagnosis)',
        citation: [
            10,
            17
        ],
        next: 'renal-colic-nsaid-check'
    },
    {
        id: 'renal-colic-nsaid-check',
        type: 'question',
        module: 3,
        title: 'Is an NSAID Suitable?',
        body: 'Review [NSAID eligibility and pain treatment](#/info/renal-colic-pain), current medicines, kidney function and volume status. Do not delay rescue for uncontrolled pain.',
        citation: [
            2,
            3,
            4
        ],
        options: [
            {
                label: 'Eligible after safety review',
                next: 'renal-colic-nsaid'
            },
            {
                label: 'Contraindicated or renal/bleeding risk unresolved',
                next: 'renal-colic-nonopioid'
            }
        ]
    },
    {
        id: 'renal-colic-nsaid',
        type: 'info',
        module: 3,
        title: 'NSAID First-Line',
        body: 'Use [ketorolac](#/drug/ketorolac/renal colic) when parenteral treatment is needed, or [ibuprofen](#/drug/ibuprofen/renal colic) when oral treatment is suitable. Select one NSAID and reassess response.',
        citation: [
            2,
            3,
            4,
            5,
            6
        ],
        next: 'renal-colic-pain-response'
    },
    {
        id: 'renal-colic-nonopioid',
        type: 'info',
        module: 3,
        title: 'NSAID Unsuitable: Alternative Analgesia',
        body: 'Use [acetaminophen](#/drug/acetaminophen/renal colic) if appropriate. If pain remains severe or nonopioids cannot be used, proceed promptly to monitored rescue. [Pain Rx](#/info/renal-colic-pain)',
        citation: [
            2,
            3,
            7
        ],
        next: 'renal-colic-pain-response'
    },
    {
        id: 'renal-colic-pain-response',
        type: 'question',
        module: 3,
        title: 'Is Analgesia Adequate?',
        body: 'Reassess after the initial medication has had an opportunity to act, earlier if symptoms worsen. Persistent distress should not wait through rigid medication intervals.',
        citation: [
            2,
            3
        ],
        options: [
            {
                label: 'Adequate relief',
                next: 'renal-colic-support'
            },
            {
                label: 'Inadequate relief or nonopioids unsuitable',
                next: 'renal-colic-rescue'
            }
        ]
    },
    {
        id: 'renal-colic-rescue',
        type: 'info',
        module: 3,
        title: 'Prompt Monitored Rescue',
        body: 'Add [acetaminophen](#/drug/acetaminophen/renal colic) if not already given and appropriate. Use titrated [hydromorphone](#/drug/hydromorphone/renal colic) when needed with ventilation, sedation and blood-pressure monitoring. Follow local monitored titration policy.',
        citation: [
            2,
            3,
            7,
            8
        ],
        next: 'renal-colic-support'
    },
    {
        id: 'renal-colic-support',
        type: 'info',
        module: 3,
        title: 'Treat Nausea and Volume Loss',
        body: 'Use [ondansetron](#/drug/ondansetron/renal colic) when appropriate. Replace clinical volume losses; do not force fluids or give diuretics to promote passage. Continue diagnostic evaluation alongside symptom treatment.',
        citation: [
            10,
            13
        ],
        next: 'renal-colic-imaging'
    },
    {
        id: 'renal-colic-imaging',
        type: 'question',
        module: 2,
        title: 'What Does the Evaluation Show?',
        body: 'Review stone size, ureteral location, obstruction and the contralateral kidney. Escalate incomplete imaging when clinical concern persists. [Imaging selection](#/info/renal-colic-diagnosis)',
        citation: [
            1,
            2,
            10,
            17
        ],
        options: [
            {
                label: 'Stone/obstruction established',
                next: 'renal-colic-infection-check'
            },
            {
                label: 'Cause uncertain or alternative emergency suspected',
                next: 'renal-colic-alternative'
            }
        ]
    },
    {
        id: 'renal-colic-alternative',
        type: 'result',
        module: 2,
        title: 'Reconsider the Diagnosis',
        body: 'An incidental nonobstructing stone does not explain every severe pain syndrome. Evaluate the leading alternative diagnosis and choose targeted imaging or specialty assessment. [Mimics](#/info/renal-colic-diagnosis)',
        citation: [
            10,
            17
        ],
        recommendation: 'Disposition follows the confirmed or suspected cause; do not discharge with an unsubstantiated renal-colic label.',
        confidence: 'recommended'
    },
    {
        id: 'renal-colic-infection-check',
        type: 'question',
        module: 4,
        title: 'Is Infection Suspected?',
        body: 'Interpret urine findings with symptoms, vital signs and systemic features. Do not dismiss infection because analgesia worked. [Infection assessment](#/info/renal-colic-diagnosis)',
        citation: [
            1,
            10
        ],
        options: [
            {
                label: 'Infection with obstruction present or not excluded',
                next: 'renal-colic-infected'
            },
            {
                label: 'Infection, obstruction confidently excluded',
                next: 'renal-colic-infection-only'
            },
            {
                label: 'No clinical infection',
                next: 'renal-colic-renal-check'
            }
        ]
    },
    {
        id: 'renal-colic-infection-only',
        type: 'result',
        module: 4,
        title: 'Treat Urinary Infection',
        body: 'Use the [adult pyelonephritis pathway](#/tree/adult-uti/node/uti-pyelonephritis) for antimicrobial selection and severity-based disposition. Revisit imaging when clinical findings and reported anatomy disagree.',
        citation: [
            10
        ],
        recommendation: 'Do not infer outpatient safety from absence of obstruction alone; assess infection severity and follow-up.',
        confidence: 'recommended'
    },
    {
        id: 'renal-colic-renal-check',
        type: 'question',
        module: 4,
        title: 'Has Evaluation Identified Renal Threat?',
        body: 'Compare creatinine with baseline and assess actual urine output. [Renal injury and obstruction](#/info/renal-colic-complications)',
        citation: [
            1,
            10
        ],
        options: [
            {
                label: 'AKI, anuria or bilateral obstruction',
                next: 'renal-colic-renal-threat'
            },
            {
                label: 'Solitary/transplant kidney without established safe plan',
                next: 'renal-colic-specialist-review'
            },
            {
                label: 'Renal status acceptable and special risks addressed',
                next: 'renal-colic-symptom-check'
            }
        ]
    },
    {
        id: 'renal-colic-specialist-review',
        type: 'result',
        module: 4,
        title: 'Complete Urology Disposition Review',
        body: 'Review imaging, renal function and follow-up feasibility with urology before deciding on observation versus intervention. [Procedural options](#/info/renal-colic-procedures)',
        citation: [
            1,
            10
        ],
        recommendation: 'Document an individualized plan; admit or transfer if renal safety or timely reassessment cannot be secured.',
        confidence: 'recommended'
    },
    {
        id: 'renal-colic-symptom-check',
        type: 'question',
        module: 4,
        title: 'Symptoms Controlled After Treatment?',
        body: 'Repeat the examination and reassess oral intake. Persistent pain or vomiting warrants more than repeated analgesic escalation.',
        citation: [
            1,
            3,
            10
        ],
        options: [
            {
                label: 'Pain or vomiting persists despite appropriate treatment',
                next: 'renal-colic-refractory'
            },
            {
                label: 'Comfortable and tolerating oral intake',
                next: 'renal-colic-disposition'
            }
        ]
    },
    {
        id: 'renal-colic-refractory',
        type: 'result',
        module: 4,
        title: 'Refractory Colic: Urology and Hospital Care',
        body: 'Recheck the diagnosis, infection, renal function and administered treatments. Consult urology for drainage or ureteroscopic removal; provide monitored analgesia while arranging care. [Procedures](#/info/renal-colic-procedures)',
        citation: [
            1,
            2,
            3,
            10
        ],
        recommendation: 'Observation/admission until symptoms and the obstruction plan are controlled.',
        safetyLevel: 'warning',
        confidence: 'recommended'
    },
    {
        id: 'renal-colic-disposition',
        type: 'question',
        module: 4,
        title: 'Is an Outpatient Plan Feasible?',
        body: 'Use [Admit?](#/calculator/renal-colic-disposition) as a structured checklist, not a validated score. Confirm reliable follow-up, medication access and ability to return; unresolved findings require further assessment.',
        citation: [
            1,
            10
        ],
        calculatorLinks: [
            {
                id: 'renal-colic-disposition',
                label: 'Admit?'
            }
        ],
        options: [
            {
                label: 'Follow-up/support inadequate or assessment incomplete',
                next: 'renal-colic-observe'
            },
            {
                label: 'Outpatient support and safety assessment complete',
                next: 'renal-colic-passage'
            }
        ]
    },
    {
        id: 'renal-colic-observe',
        type: 'result',
        module: 4,
        title: 'Observe / Admit and Resolve the Barrier',
        body: 'Continue reassessment and arrange necessary testing, symptom control or support. Seek urology input when obstruction remains clinically significant.',
        citation: [
            1,
            10
        ],
        recommendation: 'Do not discharge until the patient can safely carry out a specific outpatient plan.',
        confidence: 'recommended'
    },
    {
        id: 'renal-colic-passage',
        type: 'question',
        module: 5,
        title: 'Is Observation an Appropriate Stone Strategy?',
        body: 'Review size, location, persistent obstruction and patient preference. [Passage and MET evidence](#/info/renal-colic-met)',
        citation: [
            1,
            10
        ],
        options: [
            {
                label: 'Stone unlikely to pass, persistent obstruction or procedure preferred',
                next: 'renal-colic-early-procedure'
            },
            {
                label: 'Uncomplicated distal stone around 5–10 mm',
                next: 'renal-colic-met-choice'
            },
            {
                label: 'Other stone suitable for observation',
                next: 'renal-colic-conservative'
            }
        ]
    },
    {
        id: 'renal-colic-early-procedure',
        type: 'result',
        module: 6,
        title: 'Arrange Early Definitive Treatment',
        body: 'Discuss the timing and method with urology. Ongoing intolerable pain or a stone unlikely to pass warrants early treatment, rather than waiting for an arbitrary passage deadline. [Procedure comparison and timing](#/info/renal-colic-procedures)',
        citation: [
            1,
            2,
            10
        ],
        recommendation: 'Document the urology plan and decide inpatient versus expedited outpatient care from clinical stability and access.',
        confidence: 'recommended'
    },
    {
        id: 'renal-colic-met-choice',
        type: 'question',
        module: 5,
        title: 'Discuss Off-Label MET',
        body: 'Offer a shared decision about [tamsulosin](#/drug/tamsulosin/renal colic). Review adverse effects, interactions and the patient’s preference. [Benefits and limits](#/info/renal-colic-met)',
        citation: [
            1,
            10,
            11,
            12
        ],
        options: [
            {
                label: 'Accepts MET and no significant treatment risk',
                next: 'renal-colic-met'
            },
            {
                label: 'Declines or medication unsuitable',
                next: 'renal-colic-conservative'
            }
        ]
    },
    {
        id: 'renal-colic-met',
        type: 'info',
        module: 5,
        title: 'Add Tamsulosin to the Passage Plan',
        body: 'Use the [renal-colic dosing card](#/drug/tamsulosin/renal colic) for regimen and stopping instructions. MET does not provide immediate analgesia or override an indication for intervention.',
        citation: [
            1,
            10,
            11,
            12
        ],
        next: 'renal-colic-followup'
    },
    {
        id: 'renal-colic-conservative',
        type: 'info',
        module: 5,
        title: 'Observation Without MET',
        body: 'Continue a tolerable oral analgesic plan using [ibuprofen](#/drug/ibuprofen/renal colic) if eligible and/or [acetaminophen](#/drug/acetaminophen/renal colic). Do not prescribe antibiotics for uncomplicated sterile colic.',
        citation: [
            2,
            3,
            10
        ],
        next: 'renal-colic-followup'
    },
    {
        id: 'renal-colic-followup',
        type: 'info',
        module: 7,
        title: 'Close the Loop on Passage',
        body: 'Give a strainer and arrange stone analysis. Set a named follow-up appointment, generally within 1–2 weeks as a practical ED plan, sooner for higher risk. Confirm passage with captured stone or appropriate follow-up imaging; symptom resolution alone is insufficient.\n\nIf not passed by roughly 4–6 weeks, establish definitive treatment rather than renewing observation indefinitely. [Stop criteria](#/info/renal-colic-stop)',
        citation: [
            10
        ],
        next: 'renal-colic-prevention'
    },
    {
        id: 'renal-colic-prevention',
        type: 'info',
        module: 7,
        title: 'Plan Recurrence Prevention',
        body: 'After the acute episode, review [stone composition and prevention](#/info/renal-colic-prevention). Arrange metabolic evaluation for recurrent/high-risk stone formers; do not empirically prescribe chronic preventive medicines for every first stone.',
        citation: [
            14,
            18,
            19
        ],
        next: 'renal-colic-discharge'
    },
    {
        id: 'renal-colic-discharge',
        type: 'result',
        module: 7,
        title: 'Discharge With a Specific Return Plan',
        body: 'Return immediately for fever/rigors, worsening or uncontrolled pain, persistent vomiting, reduced urine or syncope. Provide the medication plan and confirm understanding of the follow-up arrangement. [Complications](#/info/renal-colic-complications)',
        citation: [
            1,
            10
        ],
        recommendation: 'Discharge only after the clinical safety, symptom-control and follow-up checks are complete.',
        confidence: 'recommended'
    }
];
export const RENAL_COLIC_MODULE_LABELS = [
    'Safety',
    'Diagnosis',
    'Pain Control',
    'Disposition',
    'Passage / MET',
    'Procedures',
    'Follow-Up'
];
export const RENAL_COLIC_CRITICAL_ACTIONS = [
    {
        text: 'Infected obstruction requires antibiotics and urgent drainage.',
        nodeId: 'renal-colic-infected'
    },
    {
        text: 'Anuria, AKI or bilateral obstruction needs urgent urology assessment.',
        nodeId: 'renal-colic-renal-threat'
    },
    {
        text: 'Check NSAID eligibility and rescue uncontrolled pain promptly.',
        nodeId: 'renal-colic-nsaid-check'
    },
    {
        text: 'Persistent pain or vomiting requires reassessment and escalation.',
        nodeId: 'renal-colic-refractory'
    }
];
export const RENAL_COLIC_CITATIONS = [
    {
        num: 1,
        text: 'EAU Urolithiasis guideline (2026): acute care, MET and intervention. https://uroweb.org/guidelines/urolithiasis/chapter/guidelines'
    },
    {
        num: 2,
        text: 'NICE NG118: pain ladder, imaging and treatment timing. https://www.nice.org.uk/guidance/ng118/chapter/Recommendations'
    },
    {
        num: 3,
        text: 'CARI (2025): acute pain management of kidney stones. https://www.cariguidelines.org/stones-pain/'
    },
    {
        num: 4,
        text: 'Ketorolac injection: US prescribing information. https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=5e42914f-de71-4176-819b-9fa26a8bdce6'
    },
    {
        num: 5,
        text: 'Motov et al. (2017): IV ketorolac 10, 15 and 30 mg randomized trial. https://pubmed.ncbi.nlm.nih.gov/27993418/'
    },
    {
        num: 6,
        text: 'Eidinejad et al. (2021): renal-colic ketorolac dose trial. https://pubmed.ncbi.nlm.nih.gov/33370510/'
    },
    {
        num: 7,
        text: 'Acetaminophen injection: US prescribing information. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8481d9f3-d2a5-457f-b92c-99445d063c8f'
    },
    {
        num: 8,
        text: 'Hydromorphone injection: US prescribing information (2026). https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/200403s061lbl.pdf'
    },
    {
        num: 9,
        text: 'FDA: NSAID precautions from 20 weeks of pregnancy. https://www.fda.gov/drugs/drug-safety-and-availability/fda-recommends-avoiding-use-nsaids-pregnancy-20-weeks-or-later-because-they-can-result-low-amniotic'
    },
    {
        num: 10,
        text: 'CUA guideline (2021): ureteral calculi, follow-up and special populations. https://pmc.ncbi.nlm.nih.gov/articles/PMC8631842/'
    },
    {
        num: 11,
        text: 'Furyk et al. (2016): tamsulosin randomized trial. https://pubmed.ncbi.nlm.nih.gov/26194935/'
    },
    {
        num: 12,
        text: 'Ye et al. (2018): tamsulosin randomized trial. https://pubmed.ncbi.nlm.nih.gov/29137830/'
    },
    {
        num: 13,
        text: 'Cochrane (2012): fluids and diuretics for acute ureteric colic. https://pmc.ncbi.nlm.nih.gov/articles/PMC11531897/'
    },
    {
        num: 14,
        text: 'EAU (2026): metabolic evaluation and recurrence prevention. https://uroweb.org/guidelines/urolithiasis/chapter/metabolic-evaluation-and-recurrence-prevention'
    },
    {
        num: 15,
        text: 'NIDDK: kidney-stone procedures and treatment. https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/treatment'
    },
    {
        num: 16,
        text: 'NIDDK: eating, diet and nutrition for kidney stones. https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/eating-diet-nutrition'
    },
    {
        num: 17,
        text: 'CARI (2025): diagnosis and risk factors. https://www.cariguidelines.org/wp-content/uploads/2025/08/CARI-Guideline-Diagnosis-V11-CLEAN-3.pdf'
    },
    {
        num: 18,
        text: 'CARI (2025): nutrition therapy for prevention. https://www.cariguidelines.org/guidelines/kidney-stones/nutrition-therapy-for-the-prevention-of-kidney-stones/'
    },
    {
        num: 19,
        text: 'CARI (2025): pharmacological prevention. https://www.cariguidelines.org/wp-content/uploads/2025/01/CARI-Stones-Guideline-Pharmacological-Prevention-V14_CLEAN.pdf'
    },
    {
        num: 20,
        text: 'Morgan et al. (2017): forniceal rupture cohort. https://pubmed.ncbi.nlm.nih.gov/28801219/'
    },
    {
        num: 21,
        text: 'Al-mujalhem et al. (2017): forniceal rupture series. https://pmc.ncbi.nlm.nih.gov/articles/PMC5308037/'
    }
];
export const RENAL_COLIC_NODE_COUNT = RENAL_COLIC_NODES.length;
