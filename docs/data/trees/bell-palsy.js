export const BELL_PALSY_NODES = [
    {
        id: "bell-palsy-start",
        type: "question",
        module: 1,
        title: "New Facial Weakness: Screen for Emergencies",
        body: "[Steps summary](#/info/bell-palsy-steps)\n\nAssess onset, cranial nerves, limbs, gait and bulbar function. **Forehead involvement does not exclude pontine stroke.** Acute facial weakness with other neurologic findings or an uncertain central localization needs emergency assessment.\n\nAssess eye closure and begin [corneal protection](#/info/bell-palsy-eye-care) while investigating the cause.",
        citation: [
            1,
            10,
            11
        ],
        options: [
            {
                label: "Central concern or associated neurologic deficit",
                next: "bell-palsy-central"
            },
            {
                label: "No emergency neurologic findings",
                next: "bell-palsy-phenotype"
            }
        ],
        safetyLevel: "warning",
        pearls: "Abrupt maximal symptoms, diplopia, gaze abnormalities, dysarthria, dysphagia, limb weakness or sensory change, and severe imbalance warrant particular attention. Forehead sparing supports a supranuclear lesion but is not a stand-alone diagnostic test."
    },
    {
        id: "bell-palsy-central",
        type: "result",
        module: 1,
        title: "Emergency Neurologic Assessment",
        body: "Activate the [stroke pathway](#/tree/stroke) when indicated and obtain appropriate emergency imaging. Do not defer assessment for presumed Bell palsy treatment. Other emergency neurologic causes require directed evaluation.",
        citation: [
            1,
            11
        ],
        recommendation: "Urgent neurologic evaluation; disposition follows the suspected cause.",
        confidence: "recommended",
        safetyLevel: "critical"
    },
    {
        id: "bell-palsy-phenotype",
        type: "question",
        module: 2,
        title: "Does the Presentation Fit Isolated Bell Palsy?",
        body: "Document forehead movement, eye closure and lower facial movement. Examine the ears, oral cavity and parotid region. Bell palsy typically evolves to maximal unilateral peripheral facial weakness within 72 hours, with no identified alternative cause.\n\n[Diagnostic mimics and targeted imaging](#/info/bell-palsy-mimics)",
        citation: [
            1,
            5,
            6,
            13
        ],
        options: [
            {
                label: "Bilateral weakness",
                next: "bell-palsy-bilateral"
            },
            {
                label: "Severe otalgia, vesicles, hearing change or vertigo",
                next: "bell-palsy-vzv"
            },
            {
                label: "Recurrence, progression beyond 72 hours, mass, trauma or other atypical findings",
                next: "bell-palsy-atypical"
            },
            {
                label: "Isolated unilateral peripheral pattern",
                next: "bell-palsy-lyme-screen"
            }
        ]
    },
    {
        id: "bell-palsy-bilateral",
        type: "result",
        module: 2,
        title: "Bilateral Palsy: Investigate a Systemic Cause",
        body: "Assess reflexes, limb strength, bulbar function, respiratory symptoms and autonomic instability. Weakness, areflexia, dyspnea or dysautonomia raises concern for [Guillain–Barré syndrome](#/tree/guillain-barre) and requires emergency neurologic assessment and monitoring.\n\nOtherwise obtain prompt directed evaluation for [Lyme disease](#/info/bell-palsy-lyme), HIV, sarcoidosis and other inflammatory/systemic disorders. Maintain [eye protection](#/info/bell-palsy-eye-care).",
        citation: [
            5,
            7,
            13
        ],
        recommendation: "Do not use the routine Bell palsy discharge pathway for bilateral weakness.",
        confidence: "recommended",
        safetyLevel: "warning"
    },
    {
        id: "bell-palsy-vzv",
        type: "result",
        module: 2,
        title: "Possible Ramsay Hunt Syndrome / VZV",
        body: "Inspect the external canal and palate. Vesicles may appear later or be absent; prominent pain and audiovestibular symptoms support a VZV differential. Arrange prompt ENT assessment and VZV-directed antiviral treatment, with corticosteroids individualized to the patient.\n\n[Valacyclovir](#/drug/valacyclovir/herpes zoster) | [Mimics](#/info/bell-palsy-mimics) | [Eye care](#/info/bell-palsy-eye-care)",
        citation: [
            10,
            13
        ],
        recommendation: "Treat suspected VZV facial neuropathy through a cause-specific pathway rather than the optional-antiviral Bell palsy pathway.",
        confidence: "recommended",
        safetyLevel: "warning"
    },
    {
        id: "bell-palsy-atypical",
        type: "result",
        module: 5,
        title: "Targeted Workup Before an Idiopathic Diagnosis",
        body: "Recurrent same-side palsy, branch-limited weakness, progression beyond the initial 72 hours, multiple cranial neuropathies or a mass warrants prompt specialist assessment and targeted investigation. Usually consider MRI along the facial nerve course; temporal-bone CT may be appropriate for trauma or bony/ear disease.\n\nDo not wait 3 months when a red flag is already present. [Workup and differential](#/info/bell-palsy-mimics)",
        citation: [
            5,
            6,
            13
        ],
        recommendation: "Evaluate the suspected structural, infectious or inflammatory cause and maintain corneal protection.",
        confidence: "recommended"
    },
    {
        id: "bell-palsy-lyme-screen",
        type: "question",
        module: 5,
        title: "Is Lyme Disease Clinically Plausible?",
        body: "Ask about residence or travel in endemic regions, outdoor exposure, erythema migrans/febrile illness, meningitic symptoms and radicular pain. A recalled tick bite is not required.\n\n[Lyme testing and treatment](#/info/bell-palsy-lyme)",
        citation: [
            7,
            8
        ],
        options: [
            {
                label: "Compatible exposure or other Lyme features",
                next: "bell-palsy-lyme-testing"
            },
            {
                label: "Low clinical probability",
                next: "bell-palsy-eye-assessment"
            }
        ]
    },
    {
        id: "bell-palsy-lyme-testing",
        type: "question",
        module: 5,
        title: "Obtain Targeted Lyme Testing",
        body: "Order recommended two-tier serum antibody testing for compatible cranial neuropathy with plausible exposure. Early serology can be negative; interpret by timing and clinical probability. CSF testing depends on meningitis/CNS features and diagnostic needs, not isolated palsy alone.\n\n[Testing limitations](#/info/bell-palsy-lyme)",
        citation: [
            7
        ],
        options: [
            {
                label: "Probable/confirmed Lyme or systemic/CNS manifestations",
                next: "bell-palsy-lyme-treatment"
            },
            {
                label: "Otherwise typical Bell palsy; serology pending without objective Lyme evidence",
                next: "bell-palsy-eye-assessment"
            }
        ],
        pearls: "Avoid indiscriminate Lyme testing at very low probability and routine blood PCR screening. Do not automatically lose the 72-hour steroid window solely while serology is pending in an otherwise typical Bell presentation."
    },
    {
        id: "bell-palsy-lyme-treatment",
        type: "result",
        module: 5,
        title: "Lyme Facial Palsy: Treat the Infection",
        body: "Use a Lyme-directed regimen such as [doxycycline for facial palsy](#/drug/doxycycline/lyme facial palsy) when appropriate. Pregnancy, allergy, oral intolerance or CNS manifestations need a tailored plan; meningitis or severe systemic disease requires urgent assessment.\n\nUS guidance identifies a knowledge gap for adjunct steroids in established Lyme palsy; the German neuroborreliosis guideline recommends against them in probable/confirmed neuroborreliosis. Seek specialist advice rather than automatically applying the Bell regimen. [Lyme reference](#/info/bell-palsy-lyme)",
        citation: [
            7,
            8,
            9
        ],
        recommendation: "Cause-specific antimicrobial therapy, eye protection and documented follow-up. [Lyme consult](#/tree/lyme-disease)",
        confidence: "recommended"
    },
    {
        id: "bell-palsy-eye-assessment",
        type: "question",
        module: 3,
        title: "Can the Patient Protect the Cornea?",
        body: "Assess visual acuity, eyelid closure and ocular symptoms. Examine for exposure injury when indicated. Eye pain, photophobia, reduced vision, corneal staining/ulceration, reduced corneal sensation or failed conservative protection requires urgent ocular assessment.",
        citation: [
            10,
            13
        ],
        options: [
            {
                label: "Ocular symptoms, injury or protection cannot be achieved",
                next: "bell-palsy-eye-urgent"
            },
            {
                label: "Incomplete closure without urgent ocular findings",
                next: "bell-palsy-eye-protection"
            },
            {
                label: "Complete closure without ocular symptoms",
                next: "bell-palsy-population"
            }
        ]
    },
    {
        id: "bell-palsy-eye-urgent",
        type: "info",
        module: 3,
        title: "Urgent Ophthalmology: Protect Vision",
        body: "Provide immediate lubrication and coordinate urgent ophthalmology. Severe exposure may require temporary tarsorrhaphy or another protective eyelid procedure. Continue etiologic assessment in parallel; routine outpatient discharge is inappropriate until the corneal risk has been addressed.\n\n[Eye care and escalation](#/info/bell-palsy-eye-care)",
        citation: [
            10
        ],
        next: "bell-palsy-population",
        safetyLevel: "critical",
        summary: "Urgent eye assessment takes priority; continue the facial palsy treatment decision in parallel."
    },
    {
        id: "bell-palsy-eye-protection",
        type: "info",
        module: 3,
        title: "Demonstrate Lubrication and Overnight Closure",
        body: "Provide regular artificial tears during the day and lubricating ophthalmic ointment at night. Demonstrate gentle complete eyelid closure with skin-safe tape; avoid adhesive on the ocular surface or pressure on the globe. A patch over an open eye is insufficient.\n\n[Detailed technique and patient instructions](#/info/bell-palsy-eye-care)",
        citation: [
            10,
            13
        ],
        next: "bell-palsy-population",
        summary: "Verify that the patient or caregiver can protect the eye before discharge."
    },
    {
        id: "bell-palsy-population",
        type: "question",
        module: 4,
        title: "Which Treatment Population?",
        body: "The AAO-HNS steroid recommendation applies to patients **16 years and older** with typical Bell palsy. Younger children and pregnancy need individualized decisions. Do not extend adult trial results automatically to these groups.",
        citation: [
            1,
            12,
            13
        ],
        options: [
            {
                label: "Age 16 or older, not pregnant",
                next: "bell-palsy-onset"
            },
            {
                label: "Pregnant",
                next: "bell-palsy-pregnancy"
            },
            {
                label: "Younger than 16 years",
                next: "bell-palsy-pediatric"
            }
        ]
    },
    {
        id: "bell-palsy-pregnancy",
        type: "info",
        module: 4,
        title: "Pregnancy: Coordinate the Treatment Decision",
        body: "Assess blood pressure and symptoms of hypertensive disease. Discuss early corticosteroid benefits and maternal risks with obstetrics, including glycemic monitoring when appropriate. Preserve eye protection and evaluate atypical findings.\n\n[Pregnancy and medication considerations](#/info/bell-palsy-treatment)",
        citation: [
            1,
            10
        ],
        next: "bell-palsy-onset",
        summary: "Pregnancy requires individualized obstetric input, not automatic exclusion from treatment."
    },
    {
        id: "bell-palsy-pediatric",
        type: "info",
        module: 4,
        title: "Children: Individualize With Pediatrics / ENT",
        body: "A pediatric randomized trial did not establish a significant 1-month recovery benefit from corticosteroids, and spontaneous recovery was high. Do not automatically prescribe the adult regimen. Reassess the differential and coordinate pediatric/ENT management.\n\n[Treatment reference](#/info/bell-palsy-treatment)",
        citation: [
            12,
            13
        ],
        next: "bell-palsy-followup",
        summary: "Eye care remains essential even when the steroid benefit is uncertain."
    },
    {
        id: "bell-palsy-onset",
        type: "question",
        module: 4,
        title: "Time From Symptom Onset?",
        body: "Use the actual onset of facial weakness, not the time of diagnosis. Typical new Bell palsy does not require routine head CT, MRI or a broad laboratory panel before treatment.",
        citation: [
            1,
            6
        ],
        options: [
            {
                label: "72 hours or less",
                next: "bell-palsy-steroid-safety"
            },
            {
                label: "More than 72 hours or onset uncertain",
                next: "bell-palsy-late"
            }
        ]
    },
    {
        id: "bell-palsy-steroid-safety",
        type: "question",
        module: 4,
        title: "Assess Corticosteroid Safety",
        body: "Review glucose control, prior serious steroid reaction or psychiatric effects, active serious infection and other major patient-specific risks. **Diabetes is not an automatic contraindication.**\n\n[Risk assessment and regimens](#/info/bell-palsy-treatment)",
        citation: [
            1,
            4,
            10
        ],
        options: [
            {
                label: "No substantial treatment risk",
                next: "bell-palsy-steroids"
            },
            {
                label: "Diabetes or concern about glycemic control",
                next: "bell-palsy-diabetes"
            },
            {
                label: "Major contraindication or risk outweighs likely benefit",
                next: "bell-palsy-steroid-defer"
            }
        ]
    },
    {
        id: "bell-palsy-diabetes",
        type: "question",
        module: 4,
        title: "Diabetes: Is a Safe Monitoring Plan Feasible?",
        body: "Check glucose and clinical stability. Arrange more frequent glucose monitoring, a medication-adjustment plan and prompt follow-up. There is no validated Bell-palsy-specific glucose cutoff for withholding steroids.",
        citation: [
            1,
            10
        ],
        options: [
            {
                label: "Stable with feasible monitoring and adjustment",
                next: "bell-palsy-steroids"
            },
            {
                label: "DKA/HHS or uncontrolled symptomatic hyperglycemia",
                next: "bell-palsy-metabolic"
            },
            {
                label: "Risk or follow-up remains uncertain",
                next: "bell-palsy-steroid-defer"
            }
        ]
    },
    {
        id: "bell-palsy-metabolic",
        type: "result",
        module: 4,
        title: "Stabilize the Metabolic Problem First",
        body: "Treat the acute metabolic illness and coordinate a case-specific steroid decision. Do not issue a routine outpatient steroid prescription without addressing the hyperglycemic emergency and the monitoring plan.\n\n[Eye protection](#/info/bell-palsy-eye-care) | [Steroid risk review](#/info/bell-palsy-treatment)",
        citation: [
            1,
            10
        ],
        recommendation: "Disposition follows metabolic severity; reassess Bell palsy treatment promptly with the treating team.",
        confidence: "recommended",
        safetyLevel: "critical"
    },
    {
        id: "bell-palsy-steroids",
        type: "info",
        module: 4,
        title: "Bell Palsy: Steroid Dose and Early Treatment",
        body: "Offer [prednisolone: Bell palsy regimen](#/drug/prednisolone/bell palsy) within 72 hours after the safety review. Select one complete regimen and provide written instructions.\n\n[Regimen comparison and evidence](#/info/bell-palsy-treatment)",
        citation: [
            1,
            2,
            3
        ],
        next: "bell-palsy-antiviral",
        summary: "Early oral corticosteroids are first-line treatment for eligible patients with typical Bell palsy."
    },
    {
        id: "bell-palsy-antiviral",
        type: "question",
        module: 4,
        title: "Discuss an Optional Antiviral Adjunct",
        body: "An antiviral may be offered with corticosteroids after discussion of a small or uncertain additional recovery benefit, particularly for severe or complete palsy. **Antiviral monotherapy is not effective treatment for idiopathic Bell palsy.** Routine HSV serology/PCR is not needed.",
        citation: [
            1,
            3,
            4,
            5
        ],
        options: [
            {
                label: "Severe/complete palsy or patient elects adjunct after discussion",
                next: "bell-palsy-antiviral-add"
            },
            {
                label: "Proceed with corticosteroid alone",
                next: "bell-palsy-followup"
            }
        ]
    },
    {
        id: "bell-palsy-antiviral-add",
        type: "info",
        module: 4,
        title: "Optional Adjunct: Check Renal Function",
        body: "Use [valacyclovir: Bell palsy adjunct](#/drug/valacyclovir/bell palsy) with the prescribed corticosteroid regimen. Review renal function and adjust dosing when required.\n\n[Benefits, limitations and dosing](#/info/bell-palsy-treatment)",
        citation: [
            3,
            4
        ],
        next: "bell-palsy-followup",
        summary: "Adjunctive antiviral treatment is optional; do not promise improved recovery."
    },
    {
        id: "bell-palsy-steroid-defer",
        type: "info",
        module: 4,
        title: "Individualize or Defer Corticosteroids",
        body: "Obtain timely specialist input when major treatment risks prevent the usual early regimen. A steroid contraindication does not create a role for antiviral monotherapy. Document the reason, maintain eye care and arrange reassessment.\n\n[Treatment risk reference](#/info/bell-palsy-treatment)",
        citation: [
            1,
            4
        ],
        next: "bell-palsy-followup"
    },
    {
        id: "bell-palsy-late",
        type: "info",
        module: 4,
        title: "Late Presentation: Benefit Is Less Certain",
        body: "After 72 hours, evidence for initiating corticosteroids is less certain. Individualize treatment and follow-up rather than promising the benefit established for early therapy. Reassess progressive or atypical symptoms instead of repeatedly prescribing steroids.\n\n[Referral guidance](#/info/bell-palsy-referral)",
        citation: [
            1,
            2,
            3,
            5
        ],
        next: "bell-palsy-followup"
    },
    {
        id: "bell-palsy-followup",
        type: "question",
        module: 6,
        title: "Assess Recovery and Referral Needs",
        body: "Record baseline facial movement, closure and functional impact. Use the [prognosis and counseling tool](#/calculator/bell-palsy-prognosis) to explain recovery without inventing an individual recovery percentage.\n\n[Referral and surgical care](#/info/bell-palsy-referral)",
        citation: [
            1,
            2,
            5,
            10
        ],
        calculatorLinks: [
            {
                id: "bell-palsy-prognosis",
                label: "Prognosis & Patient Counseling"
            }
        ],
        options: [
            {
                label: "New/worsening findings or no improvement over the initial weeks",
                next: "bell-palsy-reassess"
            },
            {
                label: "Incomplete recovery at 3 months or persistent synkinesis",
                next: "bell-palsy-persistent"
            },
            {
                label: "Complete paralysis, uncertain diagnosis or early specialty needs",
                next: "bell-palsy-early-ent"
            },
            {
                label: "Typical new palsy with a reliable treatment plan",
                next: "bell-palsy-discharge"
            }
        ]
    },
    {
        id: "bell-palsy-reassess",
        type: "result",
        module: 6,
        title: "Reassess the Diagnosis",
        body: "New neurologic or ocular findings require urgent reassessment. Progressive weakness or absent improvement over the initial weeks warrants review for alternative causes and targeted testing; do not simply refill steroids.\n\n[Imaging and mimics](#/info/bell-palsy-mimics) | [Referral](#/info/bell-palsy-referral)",
        citation: [
            1,
            5,
            6
        ],
        recommendation: "Set the urgency by the new findings and obtain specialist assessment when recovery is atypical.",
        confidence: "recommended"
    },
    {
        id: "bell-palsy-persistent",
        type: "result",
        module: 6,
        title: "Persistent Deficit: Facial-Nerve Specialist",
        body: "Incomplete recovery at 3 months needs facial-nerve specialist assessment. Facial retraining, selected botulinum toxin treatment and reconstructive options may address persistent impairment or synkinesis.\n\nFacial-nerve decompression is not routine Bell palsy care. Protective eyelid procedures and later facial reanimation address different indications. [Surgery and rehabilitation](#/info/bell-palsy-referral)",
        citation: [
            1,
            5,
            10
        ],
        recommendation: "Refer for diagnostic reassessment, rehabilitation and individualized procedural options.",
        confidence: "recommended"
    },
    {
        id: "bell-palsy-early-ent",
        type: "info",
        module: 6,
        title: "Arrange Early ENT / Facial-Nerve Review",
        body: "Complete paralysis or diagnostic uncertainty merits early specialty review. Electrodiagnostic testing may be considered in complete paralysis; it is not routine for incomplete palsy and does not establish an automatic surgical indication.\n\n[Referral and surgery](#/info/bell-palsy-referral)",
        citation: [
            1,
            5
        ],
        next: "bell-palsy-discharge",
        summary: "Coordinate specialist follow-up while preserving appropriate early treatment and corneal protection."
    },
    {
        id: "bell-palsy-discharge",
        type: "result",
        module: 6,
        title: "Confirm Safe Disposition and Follow-Up",
        body: "Discharge a clinically stable patient only after alternative emergencies have been addressed, eye protection is feasible and medication risks are managed. Document the treatment decision and a specific reassessment plan.\n\nGive urgent return precautions for neurologic change, eye pain, photophobia or reduced vision. [Patient counseling tool](#/calculator/bell-palsy-prognosis) | [Eye instructions](#/info/bell-palsy-eye-care)",
        citation: [
            1,
            10,
            13
        ],
        recommendation: "Outpatient care with reliable eye protection, treatment instructions and follow-up; escalate if these cannot be achieved.",
        confidence: "recommended"
    }
];
export const BELL_PALSY_MODULE_LABELS = ["Safety", "Phenotype", "Eye Protection", "Early Treatment", "Directed Workup", "Recovery & Disposition"];
export const BELL_PALSY_CRITICAL_ACTIONS = [
    {
        text: "Offer corticosteroids within 72 hours for eligible typical Bell palsy; assess treatment risks.",
        nodeId: "bell-palsy-steroid-safety"
    },
    {
        text: "Protect an incompletely closing eye; ocular symptoms require urgent assessment.",
        nodeId: "bell-palsy-eye-assessment"
    },
    {
        text: "Forehead involvement does not exclude pontine stroke; assess the complete neurologic examination.",
        nodeId: "bell-palsy-start"
    },
    {
        text: "Antivirals are optional adjuncts, never monotherapy for idiopathic Bell palsy.",
        nodeId: "bell-palsy-antiviral"
    }
];
export const BELL_PALSY_CITATIONS = [
    {
        num: 1,
        text: "Baugh RF, Basura GJ, Ishii LE, et al. Clinical practice guideline: Bell’s palsy. Otolaryngol Head Neck Surg. 2013;149(3_suppl):S1-S27. https://www.entnet.org/wp-content/uploads/files/Bulletin_BellsExecSummary_Final_102313.pdf"
    },
    {
        num: 2,
        text: "Sullivan FM, Swan IRC, Donnan PT, et al. A randomised controlled trial of the use of aciclovir and/or prednisolone for the early treatment of Bell’s palsy: the BELLS study. Health Technol Assess. 2009;13(47). https://pubmed.ncbi.nlm.nih.gov/19833052/"
    },
    {
        num: 3,
        text: "Engström M, Berg T, Stjernquist-Desatnik A, et al. Prednisolone and valaciclovir in Bell’s palsy: a randomised, double-blind, placebo-controlled, multicentre trial. Lancet Neurol. 2008;7:993-1000. https://pubmed.ncbi.nlm.nih.gov/18849193/"
    },
    {
        num: 4,
        text: "Gronseth GS, Paduga R. Evidence-based guideline update: steroids and antivirals for Bell palsy. Neurology. 2012;79:2209-2213. https://www.aan.com/Guidelines/Home/GetGuidelineContent/574"
    },
    {
        num: 5,
        text: "de Almeida JR, Guyatt GH, Sud S, et al. Management of Bell palsy: clinical practice guideline. CMAJ. 2014;186:917-922. https://pmc.ncbi.nlm.nih.gov/articles/PMC4150706/"
    },
    {
        num: 6,
        text: "AAO-HNS. AAO13: Bell’s Palsy, Inappropriate Use of MRI or CT Scan. 2026 quality measure. https://www.entnet.org/resource/aao13-bells-palsy-inappropriate-use-of-magnetic-resonance-imaging-or-computed-tomography-scan-2026/"
    },
    {
        num: 7,
        text: "IDSA/AAN/ACR. 2020 Guidelines for the Prevention, Diagnosis and Treatment of Lyme Disease. Neurologic manifestations and facial palsy recommendations. https://www.idsociety.org/practice-guideline/lyme-disease/"
    },
    {
        num: 8,
        text: "CDC neurologic Lyme treatment. https://www.cdc.gov/lyme/hcp/clinical-care/neurologic-lyme-disease.html"
    },
    {
        num: 9,
        text: "German Society of Neurology. Guidelines for diagnosis and treatment in neurology: Lyme neuroborreliosis. Updated guideline, 2025. https://pmc.ncbi.nlm.nih.gov/articles/PMC12584707/"
    },
    {
        num: 10,
        text: "AAO eye care. https://www.aao.org/eyenet/article/diagnosis-and-management-of-bell-palsy"
    },
    {
        num: 11,
        text: "Pontine strokes mimicking Bell palsy. https://link.springer.com/article/10.1186/s12883-019-1440-1"
    },
    {
        num: 12,
        text: "Babl FE, et al. Efficacy of Prednisolone for Bell Palsy in Children: A Randomized, Double-Blind, Placebo-Controlled, Multicenter Trial. Neurology. 2022. https://pubmed.ncbi.nlm.nih.gov/36008143/"
    },
    {
        num: 13,
        text: "RCH facial palsy guidance. https://www.rch.org.au/clinicalguide/guideline_index/Facial_weakness_and_Bells_palsy/"
    }
];
export const BELL_PALSY_NODE_COUNT = BELL_PALSY_NODES.length;
