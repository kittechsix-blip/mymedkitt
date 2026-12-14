// MedKitt — Deep Vein Thrombosis (DVT)
// Comprehensive DVT consult: diagnosis, treatment selection, special populations, disposition.
// Based on ACCP Guidelines, UpToDate, EB Medicine, CHEST 2021.
// 7 modules: Risk Stratification → D-dimer/Imaging → Ultrasound → Treatment Selection → Special Populations → Duration → Disposition.
export const DVT_CITATIONS = [
    { num: 1, text: 'Kearon C, et al. Antithrombotic Therapy for VTE Disease: CHEST Guideline and Expert Panel Report. Chest. 2016;149(2):315-352.' },
    { num: 2, text: 'Stevens SM, et al. Antithrombotic Therapy for VTE Disease: Second Update of the CHEST Guideline. Chest. 2021;160(6):e545-e608.' },
    { num: 3, text: 'Wells PS, et al. Evaluation of D-dimer in the diagnosis of suspected deep-vein thrombosis. N Engl J Med. 2003;349(13):1227-1235.' },
    { num: 4, text: 'Righini M, et al. Age-adjusted D-dimer cutoff levels to rule out pulmonary embolism: the ADJUST-PE study. JAMA. 2014;311(11):1117-1124.' },
    { num: 5, text: 'EINSTEIN Investigators. Oral rivaroxaban for symptomatic venous thromboembolism. N Engl J Med. 2010;363(26):2499-2510.' },
    { num: 6, text: 'Agnelli G, et al. Apixaban for extended treatment of venous thromboembolism. N Engl J Med. 2013;368(8):699-708.' },
    { num: 7, text: 'Carrier M, et al. Subsegmental pulmonary embolism diagnosed by computed tomography: incidence and clinical implications. A systematic review and meta-analysis. J Thromb Haemost. 2010;8(8):1716-1722.' },
    { num: 8, text: 'Bates SM, et al. VTE, thrombophilia, antithrombotic therapy, and pregnancy. Chest. 2012;141(2 Suppl):e691S-e736S.' },
    { num: 9, text: 'Raskob GE, et al. Edoxaban for the treatment of cancer-associated venous thromboembolism. N Engl J Med. 2018;378(7):615-624.' },
    { num: 10, text: 'Decousus H, et al. Factors at admission associated with bleeding risk in medical patients: findings from the IMPROVE investigators. Chest. 2011;139(1):69-79.' },
    { num: 11, text: 'Jaff MR, et al. Management of massive and submassive pulmonary embolism: PERT scientific statement. Circulation. 2011;123(16):1788-1830.' },
    { num: 12, text: 'UpToDate. Overview of the treatment of lower extremity deep vein thrombosis. 2024.' },
    { num: 13, text: 'EB Medicine. Evidence-Based Management of Deep Vein Thrombosis. 2023.' },
    { num: 14, text: "Ortel TL, et al. ASH 2020 guidelines: treatment of DVT and PE. Blood Adv. 2020;4:4693–4738. Recommendations 5 and 10–11; retrievable filter when anticoagulation is contraindicated. https://pmc.ncbi.nlm.nih.gov/articles/PMC7556153/" },
    { num: 15, text: "NICE NG158. Venous thromboembolic diseases: diagnosis, management and thrombophilia testing. Recommendations 1.7.1–1.7.4: IVC filters and documented retrieval strategy. https://www.nice.org.uk/guidance/ng158/chapter/recommendations" },
    { num: 16, text: "Society for Vascular Surgery. Perioperative Management Guide: Venous Thromboembolic Disease. Phlegmasia, early thrombus removal and anticoagulation. https://vascular.org/pmg/vascular-conditions/venous-thromboembolic-disease" },
    { num: 17, text: "Society of Interventional Radiology. Position Statement on the Endovascular Management of Acute Iliofemoral Deep Vein Thrombosis. J Vasc Interv Radiol. 2023. Endovascular thrombus removal in selected patients after individualized risk assessment. https://pubmed.ncbi.nlm.nih.gov/36375763/" },
    { num: 18, text: "Stevens SM, et al. Executive Summary: Antithrombotic Therapy for VTE Disease, Second Update of CHEST Guideline. Chest. 2021;160:2247–2259. Isolated distal DVT: serial imaging for 2 weeks versus anticoagulation according to symptoms and extension risk. https://doi.org/10.1016/j.chest.2021.07.056" },
    { num: 19, text: "Falanga A, et al. EHA Guidelines on Management of Antithrombotic Treatments in Thrombocytopenic Patients With Cancer. HemaSphere. 2022;6:e750. Cancer-specific framework, not a universal platelet cutoff. https://pmc.ncbi.nlm.nih.gov/articles/PMC9281983/" },
    { num: 20, text: "Cuker A, et al. ASH 2018 guidelines: heparin-induced thrombocytopenia. Blood Adv. 2018;2:3360\u20133392. https://pmc.ncbi.nlm.nih.gov/articles/PMC6258919/" },
    { num: 21, text: "Dexter DJ, et al. Safety and Effectiveness of Mechanical Thrombectomy From the Fully Enrolled Multicenter, Prospective CLOUT Registry. JSCAI. 2023. Inability to receive anticoagulation was an exclusion criterion. https://pmc.ncbi.nlm.nih.gov/articles/PMC11308834/" },
    { num: 22, text: "Lim W, et al. ASH 2018 guidelines: diagnosis of venous thromboembolism. Recommendations 5–7: D-dimer, proximal/whole-leg ultrasound and serial imaging. https://pmc.ncbi.nlm.nih.gov/articles/PMC6258916/" },
    { num: 23, text: "Bates SM, et al. Diagnosis of DVT: CHEST 9th edition guideline. Chest. 2012;141:e351S–e418S. Extensive unexplained swelling after negative ultrasound: image iliac veins; pregnancy/iliac recommendations. https://doi.org/10.1378/chest.11-2299" },
    { num: 24, text: "Needleman L, et al. Ultrasound for Lower Extremity Deep Venous Thrombosis: Society of Radiologists in Ultrasound Consensus Conference. Circulation. 2018;137:1505–1515. Table 2: iliocaval imaging versus serial duplex. https://doi.org/10.1161/CIRCULATIONAHA.117.030687" },
    { num: 25, text: "Bates SM, et al. ASH 2018 guidelines: VTE in pregnancy. Recommendation 31: additional investigation after negative ultrasound with iliac imaging. https://pmc.ncbi.nlm.nih.gov/articles/PMC6258928/" },
    { num: 26, text: "American College of Radiology. ACR Appropriateness Criteria: Suspected Lower Extremity DVT. Duplex first; selected CT/MR venography for pelvic/thigh evaluation. https://acsearch.acr.org/docs/69416/Narrative/" },
    { num: 27, text: 'Le Gal G, et al. Age-Adjusted D-Dimer Cutoff Levels to Rule Out Deep Vein Thrombosis: ADJUST-DVT. JAMA. 2026;335:416–424. Prospective ED outpatient management study in non-high/unlikely probability. https://doi.org/10.1001/jama.2025.21561' },
];
export const DVT_CRITICAL_ACTIONS = [
    { text: "Negative leg ultrasound + unexplained whole-leg swelling: assess pelvic/iliac veins", nodeId: "dvt-pelvic-clues" },
    { text: "Confirmed DVT: limb threat → anticoagulation safety → anatomy-specific treatment", nodeId: "dvt-confirmed-path" },
    { text: "If anticoagulation AND intervention are unsafe, assess filter feasibility and a monitored specialist plan", nodeId: "dvt-no-options" },
    { text: 'Use Wells score + D-dimer to guide imaging - DO NOT image everyone', nodeId: 'dvt-wells' },
    { text: 'Age-adjusted D-dimer: cutoff = age × 10 µg/L for patients >50 years', nodeId: 'dvt-ddimer' },
    { text: 'Repeat ultrasound in 5-7 days if initially negative with high clinical probability', nodeId: 'dvt-negative-us' },
    { text: 'LMWH is first-line for pregnancy - DOACs are CONTRAINDICATED', nodeId: 'dvt-pregnancy' },
    { text: 'Apixaban or LMWH preferred in active cancer - avoid warfarin', nodeId: 'dvt-cancer' },
    { text: 'Consider IVC filter ONLY if true anticoagulation contraindication - not for "high bleeding risk"', nodeId: 'dvt-ivc' },
];
export const DVT_MODULE_LABELS = [
    'Risk Stratification',
    'D-dimer & Imaging',
    'Ultrasound Findings',
    'Treatment Selection',
    'Special Populations',
    'Duration & Disposition',
];
export const DVT_NODES = [
    {
        id: "dvt-pregnancy-serial",
        type: "result",
        module: 3,
        title: "Pregnancy: Arrange Additional Imaging",
        summary: "A single negative study may be insufficient. Arrange additional ultrasound or MR investigation with radiology/obstetrics and document the follow-up owner.",
        body: "ASH recommends additional testing when pregnancy-associated DVT remains suspected after initial negative ultrasound with iliac imaging. CHEST describes serial proximal ultrasound on days 3 and 7 after the initial scan when that strategy is selected.\n\nThis is not a substitute for dedicated iliac imaging when pelvic clot is suspected. New or worsening symptoms require earlier reassessment. If testing is delayed, individualize interim therapeutic anticoagulation with the obstetric/specialist team after assessing bleeding risk.\n\n[Pelvic/iliac imaging](#/node/dvt-mr-order)",
        citation: [
            23,
            25
        ],
        recommendation: "Document additional imaging, timing and responsible clinician. Suspected iliac clot needs imaging of that territory.",
        confidence: "recommended"
    },
    {
        id: "dvt-pelvic-clues",
        type: "question",
        module: 3,
        title: "Think Above the Groin: Pelvic / Iliocaval Clues",
        summary: "Unexplained whole-leg swelling, thigh-predominant swelling, or abnormal common-femoral flow despite negative leg duplex: assess the pelvic veins.",
        body: "**Clinical clues that increase concern**\n• Marked unexplained swelling of the **entire leg**, often extending into the thigh/groin. Isolated iliac disease is often unilateral; bilateral swelling is not required.\n• Whole-leg swelling with buttock, flank, back or pelvic pain, especially during pregnancy. Pain alone is nonspecific.\n• Marked bilateral swelling can suggest IVC obstruction, but systemic causes remain common.\n• Pelvic cancer/mass or prior pelvic procedures can raise concern for compression or central obstruction. Left-sided disease may involve iliac compression (May-Thurner anatomy), but anatomy alone does not prove acute thrombosis.\n\n**Ask the sonographer/radiologist:** were the iliac veins and IVC actually assessed? A flat/continuous or asymmetric common-femoral venous waveform can suggest obstruction upstream from thrombus, scarring or external compression. It is a clue, not proof; normal waveforms do not independently exclude pelvic clot.\n\n**Teaching example:** a swollen whole left leg with negative femoropopliteal compression and iliac veins not visualized needs assessment of the missing territory. Repeating the same limited leg scan next week may not answer the question.\n\nThese clues guide clinical suspicion; they are not a validated score. If the pattern is convincing, obtain targeted iliocaval imaging during the current evaluation rather than defaulting to routine repeat leg ultrasound.",
        citation: [
            23,
            24,
            25
        ],
        options: [
            {
                label: "Pelvic/iliocaval concern: CT / MR / targeted duplex",
                next: "dvt-advanced-imaging"
            },
            {
                label: "Pregnant: dedicated imaging pathway",
                next: "dvt-pregnancy-imaging"
            },
            {
                label: "No pelvic clues: standard negative-US pathway",
                next: "dvt-negative-standard"
            },
            {
                label: "Cyanotic, tense, neurologic or perfusion change",
                next: "dvt-high-risk"
            }
        ]
    },
    {
        id: "dvt-negative-standard",
        type: "question",
        module: 3,
        title: "No Pelvic Clues: Match Follow-Up to the Study",
        summary: "Proximal-only negative scans may need repeat imaging. A complete negative whole-leg study can end testing in appropriate low/intermediate-risk patients.",
        body: "**First ensure there is no limb threat, pelvic/iliac concern, pregnancy-specific issue or technically inadequate examination.**\n\n• Negative proximal ultrasound with positive D-dimer or persistent likely/high suspicion: repeat proximal duplex in about 1 week, or obtain whole-leg duplex as appropriate.\n• Negative whole-leg ultrasound in low/intermediate probability: no routine further imaging is needed if technically adequate and the clinical picture fits.\n• High probability/persistent unexplained symptoms despite negative whole-leg study: ASH recommends serial ultrasound if no alternative diagnosis is identified. Reconsider pelvic imaging when the symptom pattern points there.\n• Low probability with adequate negative proximal imaging, or an appropriate negative proximal-US plus negative highly sensitive D-dimer strategy: follow the validated local exclusion pathway.\n\nA negative scan cannot be interpreted without knowing its scope. New/worsening findings require reassessment sooner.",
        citation: [
            15,
            22,
            24
        ],
        options: [
            {
                label: "Repeat / whole-leg ultrasound indicated",
                next: "dvt-repeat-imaging"
            },
            {
                label: "Appropriate rule-out strategy complete",
                next: "dvt-negative-complete"
            },
            {
                label: "Study limited or coverage uncertain",
                next: "dvt-incomplete-us"
            },
            {
                label: "Reconsider pelvic/iliac clues",
                next: "dvt-pelvic-clues"
            }
        ]
    },
    {
        id: "dvt-negative-complete",
        type: "result",
        module: 3,
        title: "DVT Evaluation Complete: Safety Net",
        summary: "Only close the workup when study quality, coverage and clinical probability support exclusion.",
        body: "Document the study performed and why no additional testing is needed. Evaluate other causes of symptoms and give follow-up and return precautions.\n\nPersistent unexplained whole-leg swelling, worsening pain, cyanosis or neurologic/perfusion changes reopen the assessment. Dyspnea, chest pain or syncope require urgent PE evaluation. A negative leg study does not exclude PE.\n\n[Reassess pelvic clues](#/node/dvt-pelvic-clues)",
        citation: [
            22,
            24
        ],
        recommendation: "No DVT-directed anticoagulation when the diagnostic strategy excludes DVT. Investigate alternative causes and reassess worsening symptoms.",
        confidence: "recommended"
    },
    {
        id: "dvt-incomplete-us",
        type: "question",
        module: 3,
        title: "Limited Scan Is Not a Negative Complete Study",
        summary: "Obtain an adequate diagnostic examination. If the missing territory is pelvic/iliac, select targeted imaging rather than merely repeating a limited leg scan.",
        body: "Discuss the missing segments and technical limitations with vascular ultrasound/radiology. Obtain formal complete duplex promptly when the initial examination was limited bedside compression or technically inadequate.\n\nIf iliac/IVC segments cannot be assessed and there are specific clinical clues, use targeted iliocaval duplex, CT venography or MR imaging. If timely diagnostic testing is unavailable, establish a supervised plan and assess bleeding risk before any interim therapeutic anticoagulation. Do not default to prophylactic dosing as DVT treatment.",
        citation: [
            15,
            23,
            24
        ],
        options: [
            {
                label: "Pelvic territory missing + clinical clues",
                next: "dvt-advanced-imaging"
            },
            {
                label: "Formal diagnostic ultrasound",
                next: "dvt-imaging"
            }
        ]
    },
    {
        id: "dvt-ct-order",
        type: "info",
        module: 3,
        title: "CT Venogram: State the Missing Territory",
        summary: "Discuss CT venography of the abdomen/pelvis with IV contrast, including the iliac veins and IVC. Radiology determines venous timing and coverage.",
        body: "**Suggested clinical question for the order:**\n“Concern for iliac/iliocaval DVT or venous outflow obstruction. Negative lower-extremity duplex; iliac/IVC veins not adequately visualized. Persistent [side] whole-leg/thigh swelling ± pelvic symptoms. Please evaluate iliac veins and IVC for thrombus and external compression using an appropriate venous-phase protocol.”\n\nInclude side, symptom duration, ultrasound findings/coverage and relevant pregnancy, renal or contrast-reaction history. Coordinate additional leg coverage with radiology when needed. A routine CT abdomen/pelvis or arterial CTA is not automatically equivalent to a diagnostic venogram.\n\nCT can delineate thrombus extent and a compressing pelvic process. Discuss AKI/renal impairment and prior severe iodinated-contrast reactions rather than applying a universal exclusion threshold. If CT is unsuitable, consider targeted ultrasound or MR imaging.\n\nIf limb viability is threatened, call vascular/IR immediately; the order must not delay consultation or transfer.",
        citation: [
            23,
            24,
            26
        ],
        next: "dvt-venogram-result"
    },
    {
        id: "dvt-mr-order",
        type: "info",
        module: 3,
        title: "MR Venography: Specify Contrast and Coverage",
        summary: "Request pelvic/iliocaval venous evaluation with radiology. Noncontrast MR techniques may be appropriate, especially in pregnancy.",
        body: "MR venography or direct thrombus MRI can evaluate a suspected clot outside ultrasound coverage. Tell radiology the territory and clinical concern; check availability, implants and patient tolerance.\n\n**Noncontrast MRI and contrast-enhanced MRV are not interchangeable orders.** Ask whether the locally available noncontrast technique will answer the question. If gadolinium is contemplated, assess pregnancy and renal risks with radiology. Avoid routine gadolinium in pregnancy.\n\nIf the preferred study is unavailable, arrange an alternative adequate examination or transfer based on urgency. Do not wait for MR in a threatened limb.\n\n[Pregnancy-specific next steps](#/node/dvt-pregnancy-imaging)",
        citation: [
            23,
            24,
            25,
            26
        ],
        next: "dvt-venogram-result"
    },
    {
        id: "dvt-pregnancy-imaging",
        type: "question",
        module: 3,
        title: "Pregnancy: Negative Ultrasound Is Not Always the End",
        summary: "Persistent suspicion after negative ultrasound warrants additional investigation. Whole-leg swelling with buttock/flank/back pain raises concern for iliac DVT.",
        body: "Confirm that iliac veins were assessed. If the iliac system is inadequately visualized and the clinical pattern suggests isolated iliac DVT, obtain dedicated iliac Doppler or suitable noncontrast MR imaging. Simply repeating femoropopliteal compression does not evaluate the missing pelvic territory.\n\nEven following negative ultrasound with iliac imaging, ASH suggests additional investigation, such as serial compression ultrasound or MR venography, when DVT is still suspected. Arrange radiology/obstetric input and a reliable follow-up plan.\n\nDo not apply the standard nonpregnant Wells/D-dimer rule-out pathway alone. Pregnancy-associated D-dimer elevation reduces specificity, and a negative result alone is not adequate reassurance in this setting.",
        citation: [
            23,
            25
        ],
        options: [
            {
                label: "Iliac/pelvic concern: MR or dedicated imaging",
                next: "dvt-mr-order"
            },
            {
                label: "No pelvic concern: specialist serial-US plan",
                next: "dvt-pregnancy-serial"
            },
            {
                label: "Clot confirmed",
                next: "dvt-confirmed-path"
            },
            {
                label: "Threatened limb",
                next: "dvt-high-risk"
            }
        ]
    },
    {
        id: "dvt-venogram-result",
        type: "question",
        module: 3,
        title: "Pelvic Imaging: Act on the Result",
        summary: "Do not jump from “CT/MR ordered” straight to anticoagulation. Confirm the finding and preserve the safety assessment.",
        body: "**Clot confirmed:** assess limb viability, anticoagulation safety and need for vascular/IR review.\n\n**Compression without acute clot:** does not automatically require anticoagulation; correlate symptoms and arrange appropriate vascular or specialty review.\n\n**Nondiagnostic or discordant negative study:** discuss image quality and the missing territory with radiology. Decide on alternative imaging or specialist review; do not close the case because a study was attempted.\n\n**Adequate negative study with a reassuring reassessment:** evaluate alternative causes and safety-net.",
        citation: [
            14,
            22,
            24
        ],
        options: [
            {
                label: "Acute proximal clot confirmed",
                next: "dvt-ac-safety"
            },
            {
                label: "Threatened limb",
                next: "dvt-high-risk"
            },
            {
                label: "Negative / compression only: reassess and plan",
                next: "dvt-negative-complete"
            },
            {
                label: "Nondiagnostic / still strongly suspicious",
                next: "dvt-advanced-imaging"
            }
        ]
    },
    {
        id: "dvt-calf-ac-safety",
        summary: "Treat calf DVT only after checking anticoagulation safety. If unsafe, arrange specialist assessment and serial ultrasound; no routine IVC filter.",
        type: "question",
        module: 4,
        title: "Calf DVT Selected for Treatment: Is Anticoagulation Safe?",
        body: "A decision to treat calf DVT does not override active bleeding or another anticoagulation contraindication.\n\nIf safe, use the same therapeutic regimen as proximal DVT. If unsafe or uncertain, obtain specialist assessment and arrange serial ultrasound rather than automatically placing an IVC filter.",
        citation: [
            18,
            14
        ],
        options: [
            {
                label: "Safe: choose anticoagulant",
                next: "dvt-treatment-selection"
            },
            {
                label: "Unsafe / uncertain: surveillance and specialist plan",
                next: "dvt-calf-surveillance"
            }
        ]
    },
    {
        id: "dvt-confirmed-path",
        summary: "First exclude limb threat and unstable PE. Then choose proximal versus isolated calf DVT.",
        type: "question",
        module: 4,
        title: "Confirmed DVT: Choose the Next Step",
        body: "**Lower-extremity DVT management shortcut.** If not yet confirmed, use [Wells / diagnostic workup](#/node/dvt-wells).\n\n**First: check limb viability and cardiopulmonary stability.** Severe pain with tense swelling, cyanosis, sensory/motor change or impaired perfusion requires emergency vascular assessment. Chest pain, dyspnea, syncope or hemodynamic instability requires concurrent [PE assessment](#/tree/pe-treatment).\n\nDo not start anticoagulation indiscriminately: distinguish proximal from isolated calf DVT and assess contraindications.",
        citation: [
            14,
            15,
            16
        ],
        options: [
            {
                label: "Limb threat / phlegmasia",
                next: "dvt-high-risk"
            },
            {
                label: "Proximal DVT (popliteal or above)",
                next: "dvt-ac-safety"
            },
            {
                label: "Isolated calf DVT",
                next: "dvt-calf"
            }
        ]
    },
    {
        id: "dvt-ac-safety",
        summary: "Active major bleeding or another true contraindication needs a protection plan. Higher bleeding risk alone is not an automatic exclusion.",
        type: "question",
        module: 4,
        title: "Can This Patient Receive Therapeutic Anticoagulation?",
        body: "For **acute proximal DVT**, anticoagulation is standard unless currently contraindicated. Review bleeding, recent procedures, platelet count, renal function and medication interactions.\n\n**Hold and urgently assess** active major bleeding, ongoing intracranial bleeding, or a recent critical-site operation/injury where therapeutic anticoagulation is judged unsafe.\n\n**High bleeding risk is not automatically an absolute contraindication.** See [Contraindication assessment](#/node/dvt-ac-contra). HIT excludes heparin, not all anticoagulants. Renal impairment and pregnancy require agent selection, not automatic withholding.",
        citation: [
            14,
            15,
            16, 19, 20
        ],
        options: [{ label: "Limb threat: emergency vascular assessment", next: "dvt-high-risk" },
            {
                label: "Safe to anticoagulate",
                next: "dvt-extent"
            },
            {
                label: "Contraindicated now",
                next: "dvt-ivc"
            },
            {
                label: "Uncertain / relative risk / thrombocytopenia",
                next: "dvt-ac-contra"
            }
        ]
    },
    {
        id: "dvt-ac-contra",
        summary: "Hold for active major bleeding or a specialist-confirmed unsafe lesion/procedure. Individualize relative risks; HIT excludes heparin, not all anticoagulation.",
        type: "question",
        module: 4,
        title: "Anticoagulation Contraindications: Hold vs Individualize",
        body: "**Currently unsafe: urgent specialist-led plan**\n• Active major or uncontrolled bleeding, including ongoing intracranial hemorrhage.\n• Recent intracranial/spinal surgery, critical-site trauma, or another lesion/procedure where the treating specialist judges therapeutic anticoagulation unsafe. There is no universal waiting interval for every procedure.\n\n**Individualize rather than automatically exclude**\n• Recent surgery or trauma with achieved hemostasis, prior bleeding, anemia, uncontrolled hypertension, frailty/falls, antiplatelet use or renal dysfunction. Assess severity and correct reversible contributors.\n• Severe thrombocytopenia or coagulopathy needs hematology input. A platelet count alone is not a universal all-or-none threshold; cause, active bleeding, clot burden and options for support or dose modification matter.\n• **HIT:** avoid heparin/LMWH and select a non-heparin anticoagulant with specialist input.\n• **Pregnancy or renal impairment:** avoid unsuitable agents and use the appropriate treatment pathway; these do not themselves prohibit all anticoagulation.\n\nDocument the specific reason, who will reassess, and when. Do not substitute prophylactic dosing or aspirin for indicated therapeutic treatment without a specialist plan.",
        citation: [
            14,
            15,
            16, 19, 20
        ],
        options: [
            {
                label: "Proximal DVT: anticoagulation unsafe",
                next: "dvt-ivc"
            },
            {
                label: "Proximal DVT: safe after assessment",
                next: "dvt-extent"
            },
            {
                label: "Calf-only DVT: surveillance decision",
                next: "dvt-calf"
            },
            {
                label: "Limb threat: emergency vascular assessment",
                next: "dvt-high-risk"
            }
        ]
    },
    {
        id: "dvt-extent",
        summary: "Anticoagulate if safe. Iliofemoral/iliocaval or extensive common-femoral disease merits assessment for selected early intervention.",
        type: "question",
        module: 4,
        title: "Proximal DVT: Is Early Intervention Assessment Needed?",
        body: "**Begin appropriate therapeutic anticoagulation when safe.** Do not postpone it solely while arranging a routine intervention opinion.\n\nFor most proximal DVT, anticoagulation alone is appropriate. Selected symptomatic iliofemoral DVT may benefit from early thrombus-removal assessment; referral does not mean a procedure is mandatory.\n\n**Iliofemoral = iliac and/or common femoral vein involvement.** Iliocaval extension or extensive clot involving the common femoral vein warrants specialist assessment. DVT confined below the common femoral vein generally does not need routine thrombus removal.\n\nThrombolysis and mechanical thrombectomy have different risks. A contraindication to thrombolysis is not necessarily a contraindication to mechanical treatment, but mechanical thrombectomy is not a way to avoid assessing anticoagulation safety.",
        citation: [
            14,
            15,
            16
        ],
        options: [
            {
                label: "Iliofemoral / iliocaval / extensive CFV involvement",
                next: "dvt-intervention"
            },
            {
                label: "Other proximal DVT",
                next: "dvt-treatment-selection"
            }
        ]
    },
    {
        id: "dvt-intervention",
        summary: "Mechanical thrombectomy avoids thrombolytics but generally still requires anticoagulation. Relative contraindications need individualized vascular review.",
        type: "question",
        module: 4,
        title: "Intervention: Mechanical Thrombectomy vs Thrombolysis",
        body: "**Consult vascular surgery / interventional radiology for individualized selection.** Most proximal DVT is managed with anticoagulation alone. Assess symptoms, extent, timing, functional status, bleeding risk, expected benefit and patient goals.\n\n**Mechanical thrombectomy without thrombolytics:** assess whether anticoagulation can be administered, bleeding disorders corrected, and the procedure tolerated with a meaningful expected benefit. Inability to receive anticoagulation was an exclusion criterion in the CLOUT registry; such patients require individualized specialist assessment rather than extrapolation from registry outcomes. Lack of thrombolytic drug does not eliminate procedural bleeding or the need for a peri-/postprocedural anticoagulation plan.\n\n**Relative considerations, not automatic exclusions:** positioning/access limitations, recent surgery/trauma, HIT, renal dysfunction/contrast allergy, pregnancy, anemia, suspected infection/septic thrombus, follow-up limitations or device-material allergy. The specialist may modify access, imaging, anticoagulant or procedure.\n\n**Thrombolysis:** additional lytic-specific bleeding exclusions apply. Do not apply lytic criteria as though they were identical to mechanical-thrombectomy criteria.\n\n**If intervention is unsuitable but anticoagulation is safe, treat with anticoagulation.** If both are unsafe, use the filter/bleeding pathway. Limb threat overrides routine scheduling.",
        citation: [
            14,
            16,
            17, 21
        ],
        options: [
            {
                label: "Potential intervention candidate: specialist assessment",
                next: "dvt-specialist-assessment"
            },
            {
                label: "No intervention; anticoagulation safe",
                next: "dvt-treatment-selection"
            },
            {
                label: "Both intervention and anticoagulation unsafe",
                next: "dvt-ivc"
            },
            {
                label: "Limb threat / phlegmasia",
                next: "dvt-high-risk"
            }
        ]
    },
    {
        id: "dvt-specialist-assessment",
        summary: "Selected symptomatic iliofemoral or iliocaval DVT warrants vascular/interventional assessment. Coordinate imaging and disposition according to severity and treatment needs.",
        type: "question",
        module: 4,
        title: "Specialist Assessment and Disposition",
        body: "**Request vascular surgery or interventional radiology assessment for selected patients with symptomatic iliofemoral or iliocaval DVT.** Most proximal DVT is treated with anticoagulation alone. Consider symptom severity, thrombus extent and duration, functional status, bleeding risk and patient preferences when assessing potential benefit from intervention.\n\n**Coordinate additional imaging with the treating specialist.** CT or MR venography may clarify iliac/IVC involvement or procedural anatomy when duplex is insufficient. Venography is not required for every proximal DVT.\n\n**Determine disposition from clinical needs.** Arrange observation or admission when urgent intervention, parenteral treatment, bleeding management or reliable monitoring is needed. Transfer if necessary expertise is unavailable. Stable patients appropriate for anticoagulation alone may be managed as outpatients when treatment access and follow-up are reliable.\n\n**Limb threat requires emergency vascular assessment.** Do not delay consultation while awaiting venography or an observation bed.\n\n**Assess anticoagulation safety independently.** If anticoagulation is contraindicated, use the contraindication pathway and establish a specialist management plan.",
        citation: [
            17,
            14,
            16
        ],
        options: [
            {
                label: "Anticoagulation safe: select agent",
                next: "dvt-treatment-selection"
            },
            {
                label: "Anticoagulation unsafe: protection plan",
                next: "dvt-ivc"
            },
            {
                label: "Return to DVT pathway",
                next: "dvt-confirmed-path"
            }
        ]
    },
    {
        id: "dvt-no-options",
        summary: "If anticoagulation and clot removal are unsafe, assess retrievable filter feasibility for proximal DVT/PE. If no option is feasible, arrange monitored specialist care and a reassessment plan.",
        type: "question",
        module: 4,
        title: "Anticoagulation and Thrombus Removal Unsafe: Next Actions",
        body: "**There is no risk-free substitute that treats the DVT.** An IVC filter is a separate procedure to reduce embolization risk, not thrombus removal and not treatment of the leg clot.\n\n**For acute proximal DVT or PE:** urgently involve vascular/IR and hematology or the admitting team to determine whether a retrievable IVC filter is feasible despite the reasons anticoagulation/thrombectomy cannot be used.\n\n**If a filter is also unsafe, infeasible, or offers no expected benefit:**\n1. Arrange monitored inpatient care or transfer appropriate to clot extent, bleeding and physiologic status; do not default to routine outpatient discharge of an untreated high-risk proximal DVT.\n2. Treat the bleeding source and reversible contraindications with the relevant team. Establish an explicit reassessment and anticoagulation-restart plan.\n3. Follow limb perfusion, pain/swelling and cardiopulmonary status. New limb threat or suspected PE triggers immediate reassessment.\n4. Agree on imaging follow-up, goals of care and the responsible clinician. Surveillance, elevation and symptom control do not replace anticoagulation for proximal DVT.\n\nFor **isolated calf DVT**, use the separate serial-ultrasound pathway. Do not place a filter routinely for calf-only disease.\n\nThis is an individualized multidisciplinary disposition plan, not a validated fixed algorithm for every bleeding scenario.",
        citation: [
            14,
            15,
            16
        ],
        options: [
            {
                label: "Filter can be considered",
                next: "dvt-ivc"
            },
            {
                label: "Calf-only DVT",
                next: "dvt-calf-surveillance"
            },
            {
                label: "Limb threat / deteriorating limb",
                next: "dvt-high-risk"
            },
            {
                label: "Admission planning",
                next: "dvt-dispo-admit"
            }
        ]
    },
    // =====================================================================
    // MODULE 1: RISK STRATIFICATION
    // =====================================================================
    {
        id: 'dvt-start',
        type: 'info',
        module: 1,
        title: 'Deep Vein Thrombosis (DVT)',
        body: '[Confirmed DVT: fast management pathway](#/node/dvt-confirmed-path)\n\n**Clinical Overview:**\n\nDVT affects ~1-2 per 1,000 adults annually. Up to 50% of untreated proximal DVT progresses to PE.\n\n**Key Principles:**\n• Clinical diagnosis alone is unreliable (50% of suspected DVT is ruled out)\n• Use validated clinical probability scores to guide testing\n• D-dimer is highly sensitive but nonspecific\n• Compression ultrasound is the diagnostic gold standard\n• Treatment should be risk-stratified by patient factors\n\n**This consult guides:**\n• Risk stratification with Wells score\n• D-dimer interpretation and imaging protocols\n• Treatment selection by patient profile\n• Special populations (pregnancy, cancer, renal failure)\n• IVC filter indications\n• Duration of therapy and safe disposition',
        citation: [1, 2, 12],
        next: 'dvt-wells',
        summary: 'DVT workup requires structured approach - Wells score guides need for D-dimer vs direct imaging',
    },
    {
        id: 'dvt-wells',
        type: 'info',
        module: 1,
        title: 'Wells Score for DVT',
        body: '[Wells DVT Calculator](#/calculator/wells-dvt)\n\n**Wells Criteria (modified):**\n\n| Criterion | Points |\n|-----------|--------|\n| Active cancer (treatment within 6 months or palliative) | +1 |\n| Paralysis, paresis, or recent cast of lower extremity | +1 |\n| Bedridden >3 days or major surgery within 12 weeks | +1 |\n| Localized tenderness along deep venous system | +1 |\n| Entire leg swollen | +1 |\n| Calf swelling >3 cm compared to asymptomatic leg | +1 |\n| Pitting edema (greater in symptomatic leg) | +1 |\n| Collateral superficial veins (non-varicose) | +1 |\n| Previously documented DVT | +1 |\n| Alternative diagnosis as likely or more likely | −2 |\n\n**Interpretation:**\n• **DVT Unlikely (score ≤1):** Check D-dimer → if negative, DVT excluded\n• **DVT Likely (score ≥2):** Proceed directly to compression ultrasound',
        citation: [3],
        calculatorLinks: [{ id: 'wells-dvt', label: 'Wells DVT Score' }],
        next: 'dvt-probability',
        summary: 'Wells score ≤1 is "unlikely" (use D-dimer), ≥2 is "likely" (go to ultrasound)',
    },
    {
        id: 'dvt-probability',
        type: 'question',
        module: 1,
        title: 'Clinical Probability Assessment',
        body: '**Based on Wells Score, classify pretest probability:**\n\n**DVT Unlikely (Wells ≤1):**\n• Prevalence ~6%\n• Negative D-dimer safely excludes DVT\n• False negative rate <1% if D-dimer negative\n\n**DVT Likely (Wells ≥2):**\n• Prevalence ~28%\n• D-dimer NOT sufficient to exclude\n• Proceed directly to imaging\n• If imaging negative with high suspicion, repeat in 5-7 days\n\n**Alternative scoring (three-tier):**\n• Low (0): 5% prevalence\n• Moderate (1-2): 17% prevalence\n• High (≥3): 53% prevalence',
        citation: [3, 13],
        options: [
            {
                label: 'DVT Unlikely (Wells ≤1)',
                description: 'Check D-dimer first',
                next: 'dvt-ddimer',
            },
            {
                label: 'DVT Likely (Wells ≥2)',
                description: 'Proceed directly to ultrasound',
                next: 'dvt-imaging',
            },
            {
                label: 'High-risk features present',
                description: 'Phlegmasia, unstable, massive swelling',
                next: 'dvt-high-risk',
                urgency: 'urgent',
            },
        ],
        summary: 'DVT unlikely → D-dimer first; DVT likely → go directly to ultrasound',
    },
    {
        id: 'dvt-high-risk',
        type: 'info',
        module: 1,
        title: 'High-Risk DVT Features',
        body: "**Phlegmasia / threatened limb is a vascular emergency.** Severe pain, massive tense swelling, cyanosis, sensory or motor deficit, or impaired perfusion warrants immediate vascular surgery/IR consultation and emergency transfer if unavailable.\n\n• Preserved pulses do not exclude early limb threat. Assess for compartment syndrome; emergency surgical decompression may be required.\n• Resuscitate and assess for concurrent PE or shock.\n• Elevate the limb, provide analgesia, and reassess perfusion and neurovascular status.\n• Initiate therapeutic anticoagulation **if safe**; if active bleeding or another contraindication exists, involve the team immediately rather than issuing an automatic anticoagulant order.\n• Urgent thrombus removal may require catheter-based or surgical treatment. Thrombolysis contraindications and mechanical-treatment feasibility are separate decisions.\n• **Do not delay emergency consultation for routine CTV, observation placement or completion of the standard diagnostic pathway.**\n\n[Anticoagulation contraindications](#/node/dvt-ac-contra) · [Both treatments unsafe](#/node/dvt-no-options)\n\nRelated: [Compartment Syndrome consult](#/tree/compartment-syndrome)",
        images: [{ src: "images/phlegmasia/cerulea-heilman.jpg", alt: "Clinical photograph of phlegmasia cerulea dolens: one leg is markedly swollen and purple compared with the opposite leg.", caption: "Phlegmasia cerulea dolens. James Heilman, MD, 2016. CC BY-SA 4.0. Original photograph, unmodified." }],
        calculatorLinks: [{ id: 'phlegmasia-photos', label: 'Cerulea / Alba Photos', kind: 'info' }],
        citation: [14, 16],
        next: "dvt-dispo-admit",
        summary: "Limb threat: emergency vascular assessment; anticoagulate only if safe; do not wait for routine imaging or observation.",
    },
    // =====================================================================
    // MODULE 2: D-DIMER & IMAGING
    // =====================================================================
    {
        id: "dvt-ddimer",
        type: "question",
        module: 2,
        title: "D-dimer: Useful Rule-Out, Not a Clot Locator",
        summary: "Use a highly sensitive D-dimer in a validated low-probability pathway. A positive result does not diagnose DVT or automatically justify CT.",
        body: "**Before imaging:** low/unlikely probability plus a negative highly sensitive assay can exclude DVT in the appropriate nonpregnant outpatient pathway. Likely/high probability starts with imaging.\n\n**After negative proximal ultrasound:** D-dimer can guide the standard pathway. Negative proximal ultrasound plus negative highly sensitive D-dimer can end testing when the complete clinical picture fits the validated pathway. Positive D-dimer generally calls for repeat proximal ultrasound or whole-leg duplex, not automatic CT.\n\n**Specific pelvic concern:** an unvisualized iliac/IVC territory with convincing symptoms is not resolved by casually applying the standard rule-out pathway. Do not delay targeted imaging just to obtain a D-dimer. CHEST specifically recommends iliac imaging for extensive unexplained swelling after negative ultrasound when D-dimer is positive or not obtained.\n\n**Limitations:** positive results are common in pregnancy, cancer, infection, hospitalization and after surgery. A positive result cannot identify clot location. Anticoagulation already started and other suboptimal testing conditions limit rule-out reliability. Do not use the usual Wells/D-dimer pathway alone to exclude pregnancy-associated DVT.\n\n[Assay units and age adjustment](#/node/dvt-age-adjusted)",
        citation: [
            15,
            22,
            23,
            25
        ],
        options: [
            {
                label: "Low/unlikely probability + negative valid assay",
                next: "dvt-ddimer-negative"
            },
            {
                label: "Positive assay / likely DVT: ultrasound",
                next: "dvt-imaging"
            },
            {
                label: "Ultrasound already negative",
                next: "dvt-negative-us"
            },
            {
                label: "Specific pelvic/iliac concern",
                next: "dvt-pelvic-clues"
            }
        ]
    },
    {
        id: "dvt-age-adjusted",
        type: "info",
        module: 2,
        title: "D-dimer: Check the Assay and Units",
        summary: "For patients older than 50, consider an age-adjusted threshold in an appropriate rule-out pathway. Confirm FEU versus DDU with your laboratory.",
        body: "NICE recommends considering age-adjusted D-dimer thresholds above age 50. For assays using a standard threshold of **500 µg/L FEU**, the commonly used age-adjusted threshold is **age × 10 µg/L FEU**. Example: age 70 → 700 µg/L FEU.\n\n500 µg/L FEU = 500 ng/mL FEU = 0.5 mg/L FEU. Do not apply the FEU formula unchanged to a DDU assay; use the laboratory-validated cutoff.\n\nUse only within an appropriate diagnostic pathway. Age adjustment does not convert a high-suspicion or incompletely imaged patient into a rule-out. The 2026 ADJUST-DVT prospective management study supports age adjustment in ED outpatients with non-high/unlikely clinical probability. This does not validate ruling out a suspected unexamined pelvic clot using D-dimer alone.",
        citation: [
            15,
            22,
            27
        ],
        next: "dvt-ddimer"
    },
    {
        id: "dvt-ddimer-negative",
        type: "result",
        module: 2,
        title: "Negative D-dimer in an Appropriate Rule-Out Pathway",
        summary: "Low/unlikely probability plus a valid negative highly sensitive D-dimer can exclude DVT. This result does not apply to every patient with a negative blood test.",
        body: "Confirm a validated low/unlikely-probability pathway, suitable assay/cutoff and no special population or discordant findings requiring another pathway. No DVT-directed anticoagulation or imaging is required when the rule-out strategy is satisfied.\n\n**Do not use this result for high clinical suspicion, a nondiagnostic scan, or unresolved pelvic/iliac concern.** Use [negative-ultrasound triage](#/node/dvt-negative-us) when imaging has already been performed. Pregnancy requires its own assessment.\n\nEvaluate alternative causes of swelling. Reassess persistent symptoms; return urgently for worsening leg symptoms, chest pain, dyspnea or syncope.",
        citation: [
            15,
            22,
            23
        ],
        recommendation: "No DVT-directed treatment when a validated rule-out pathway is satisfied. Reassess discordant or worsening symptoms.",
        confidence: "recommended"
    },
    {
        id: "dvt-imaging",
        type: "info",
        module: 2,
        title: "Ultrasound: Know Which Veins Were Examined",
        summary: "Compression ultrasonography (CUS) with duplex assessment is first-line. A negative leg scan may leave the iliac veins and IVC unassessed.",
        body: "**Proximal DVT** means popliteal vein or above, including femoral and iliac veins. The important ultrasound blind spot is **pelvic/iliac or iliocaval disease**, not every proximal clot.\n\n**Read the report:**\n• Was this limited bedside compression, formal proximal duplex, or whole-leg duplex?\n• Were all required segments adequately assessed?\n• Were iliac veins/IVC visualized if symptoms suggest central obstruction?\n• Are common-femoral Doppler waveforms abnormal or asymmetric?\n\nNoncompressibility is the key ultrasound sign of DVT; visible thrombus is not required. Complete duplex examines compressibility and flow. Whole-leg imaging adds calf veins but does not guarantee pelvic visualization.\n\n[Pelvic clues after negative ultrasound](#/node/dvt-pelvic-clues) · [CT / MR venography](#/node/dvt-advanced-imaging)",
        citation: [
            22,
            23,
            24
        ],
        next: "dvt-us-result"
    },
    {
        id: 'dvt-us-result',
        type: 'question',
        module: 2,
        title: 'Ultrasound Results',
        body: "A positive study requires location-specific management and an anticoagulation safety check. A negative study requires review of scan coverage, pretest probability and pelvic/iliac clues. A limited or nondiagnostic study is not a complete rule-out.",
        citation: [22, 23, 24],
        options: [
            {
                label: 'Positive: Proximal DVT',
                description: 'Popliteal or above - requires treatment',
                next: 'dvt-proximal',
                urgency: 'urgent',
            },
            {
                label: 'Positive: Isolated Calf DVT',
                description: 'Below popliteal only',
                next: 'dvt-calf',
            },
            {
                label: 'Negative / limited Ultrasound',
                description: 'No DVT identified',
                next: 'dvt-negative-us',
            },
        ],
        summary: 'Proximal DVT requires treatment; isolated calf DVT can consider serial imaging',
    },
    // =====================================================================
    // MODULE 3: ULTRASOUND FINDINGS
    // =====================================================================
    {
        id: 'dvt-proximal',
        type: 'info',
        module: 3,
        title: 'Proximal DVT Confirmed',
        body: "**Proximal DVT involves the popliteal vein or above.** Treat with anticoagulation unless currently contraindicated. Minimum treatment is generally 3 months, individualized thereafter.\n\n**First assess limb threat and anticoagulation safety.** Iliofemoral or iliocaval disease may warrant vascular/IR review; thrombus removal is not routine for all proximal DVT.\n\n[Confirmed DVT pathway](#/node/dvt-confirmed-path) · [Anticoagulation contraindications](#/node/dvt-ac-contra)",
        citation: [2, 14, 16],
        next: "dvt-ac-safety",
        summary: "Proximal DVT: check limb viability and anticoagulation safety before treatment.",
    },
    {
        id: 'dvt-calf',
        type: 'question',
        module: 3,
        title: 'Isolated Calf DVT',
        body: "**Isolated distal DVT is confined below the popliteal vein.** Check for limb threat and PE symptoms first.\n\n**Severe symptoms or risk of extension:** consider anticoagulation if safe. Factors include extensive thrombus, proximity to proximal veins, active cancer, prior VTE, persistent immobility or lack of a reversible provoking factor.\n\n**No severe symptoms or extension-risk factors:** serial duplex surveillance is favored over routine anticoagulation. High bleeding risk also weighs toward surveillance.\n\n**Surveillance:** ultrasound about weekly for 2 weeks and sooner for worsening symptoms. Monitor for extension, not for a previously positive study to become “negative.”\n\nIf anticoagulation is contraindicated despite high extension risk, obtain a specialist plan and close surveillance. **No routine IVC filter for calf-only DVT.**",
        citation: [18],
        options: [
            {
                label: 'Anticoagulate',
                description: 'Severe symptoms, high extension risk, or patient preference',
                next: 'dvt-calf-ac-safety',
            },
            {
                label: 'Serial imaging',
                description: 'Mild symptoms, low extension risk, high bleeding risk',
                next: 'dvt-calf-surveillance',
            },
        ],
        summary: "Calf-only DVT: choose surveillance or anticoagulation by symptoms, extension risk and bleeding risk.",
    },
    {
        id: 'dvt-calf-surveillance',
        type: 'result',
        module: 3,
        title: 'Calf DVT: Serial Imaging Protocol',
        body: "**Serial duplex about weekly for 2 weeks, and sooner for worsening symptoms.** Schedule follow-up before discharge.\n\n• No extension: continue surveillance; anticoagulation is not routinely needed.\n• Extension remaining distal: anticoagulation is generally suggested if safe; reassess symptoms, bleeding and extension risk.\n• Extension into popliteal or more proximal veins: therapeutic anticoagulation is recommended if safe. If contraindicated, urgently use the [proximal DVT filter/bleeding pathway](#/node/dvt-ivc).\n\n**If anticoagulation is currently unsafe:** obtain a specialist plan, address reversible bleeding risks and ensure imaging follow-up. No routine filter for calf-only disease.\n\nReturn immediately for dyspnea, chest pain, syncope, rapidly increasing swelling/pain, cyanosis or neurologic change. Unreliable follow-up needs an alternative supervised plan.",
        citation: [18, 14],
        recommendation: "Weekly duplex for 2 weeks; reassess sooner if worsening. Escalate extension according to anatomy and anticoagulation safety.",
        confidence: 'recommended',
        summary: "Calf surveillance tracks extension; proximal extension plus unsafe anticoagulation needs urgent filter assessment.",
    },
    {
        id: "dvt-negative-us",
        type: "question",
        module: 3,
        title: "Negative Ultrasound: What Might It Have Missed?",
        summary: "A negative leg study does not automatically exclude pelvic/iliac DVT. First check symptoms, scan coverage and study quality.",
        body: "**Check the report, not just “negative.”**\n• Limited bedside/two-point scan: not equivalent to a complete diagnostic duplex.\n• Proximal duplex: assesses leg veins above the calf, but may not visualize the pelvic iliac veins.\n• Whole-leg duplex: includes calf veins; “whole-leg” does not guarantee pelvic/IVC assessment.\n\n**Do not wait for repeat leg ultrasound if there is a specific concern for iliocaval obstruction.** Look for [pelvic clot clues](#/node/dvt-pelvic-clues). Severe pain, cyanosis, tense swelling or neurovascular changes require [emergency limb assessment](#/node/dvt-high-risk).\n\nPregnancy with persistent concern requires additional investigation after an initial negative study. A technically limited scan is not a rule-out.",
        citation: [
            22,
            23,
            24,
            25
        ],
        options: [
            {
                label: "Limb threat / rapidly deteriorating leg",
                next: "dvt-high-risk"
            },
            {
                label: "Whole-leg swelling or pelvic/iliac clues",
                next: "dvt-pelvic-clues"
            },
            {
                label: "Limited / nondiagnostic study",
                next: "dvt-incomplete-us"
            },
            {
                label: "No pelvic clues: interpret negative study",
                next: "dvt-negative-standard"
            },
            {
                label: "Pregnant with persistent suspicion",
                next: "dvt-pregnancy-imaging"
            }
        ]
    },
    {
        id: "dvt-repeat-imaging",
        type: "result",
        module: 3,
        title: "Repeat Ultrasound: When That Is the Right Next Test",
        summary: "No specific pelvic concern: repeat a negative proximal study in about 1 week when suspicion remains or D-dimer is positive. Worsening symptoms need earlier reassessment.",
        body: "**Serial ultrasound detects missed leg clot or interval extension.** ASH defines serial testing as one additional ultrasound in 1 week; NICE specifies 6–8 days after a negative proximal scan with positive D-dimer. Arrange the appointment and who will review it. Whole-leg duplex is another option in appropriate pathways.\n\n**This is not the pelvic-clot pathway.** If there is unexplained whole-leg swelling or other [iliocaval clues](#/node/dvt-pelvic-clues), evaluate those veins rather than repeating the same uninformative leg scan.\n\nDo not automatically prescribe prophylactic-dose anticoagulation for suspected DVT. NICE stops interim therapeutic anticoagulation after a negative proximal scan while awaiting routine repeat imaging (preserve treatment prescribed for another indication). If the initial examination is incomplete, suspicion is high, or definitive imaging is delayed, arrange urgent assessment and individualize interim **therapeutic** anticoagulation against bleeding risk using local protocol.\n\nReturn immediately for dyspnea, chest pain, syncope, worsening swelling, cyanosis or neurologic changes. Inability to obtain reliable follow-up requires an alternative supervised plan.",
        citation: [
            15,
            22,
            24
        ],
        recommendation: "Arrange repeat duplex in about 1 week when indicated, earlier for worsening symptoms. Specific pelvic suspicion requires targeted imaging now.",
        confidence: "recommended"
    },
    {
        id: "dvt-advanced-imaging",
        type: "question",
        module: 3,
        title: "CT or MR Venography: Choose the Study",
        summary: "Suspected iliac/IVC clot beyond ultrasound coverage: discuss targeted pelvic venous imaging with radiology. Do not order CT routinely after every negative ultrasound.",
        body: "**The clinical question is obstruction above the inguinal ligament.** Dedicated iliocaval duplex may answer it when promptly available and technically adequate; persistent suspicion after inadequate visualization warrants CT or MR venography.\n\n**CT VENOGRAPHY**\n• Useful for rapid pelvic/IVC assessment, thrombus extent, pelvic mass or compression.\n• Tradeoffs: radiation and iodinated contrast. Assess AKI/renal function and prior severe contrast reaction.\n\n**MR VENOGRAPHY / DIRECT THROMBUS MRI**\n• Useful to avoid radiation, in pregnancy or selected contrast concerns, and for pelvic assessment.\n• Tradeoffs: availability, duration and implant compatibility. Specify whether a noncontrast technique is suitable.\n\n**CTPA is not pelvic venography.** A routine abdominal CT or arterial CTA may not provide adequate venous opacification. Ask radiology to choose venous timing and coverage. Do not automatically append leg CTV to every PE study.\n\nMRI may use gadolinium or a noncontrast technique. MRV does not automatically mean contrast-free; in pregnancy, favor a suitable noncontrast protocol and avoid routine gadolinium. Life- or limb-threatening disease must not wait for the preferred modality.",
        citation: [
            23,
            24,
            25,
            26
        ],
        options: [
            {
                label: "CT venogram: what to order",
                next: "dvt-ct-order"
            },
            {
                label: "MRV / pregnancy / contrast concerns",
                next: "dvt-mr-order"
            },
            {
                label: "Imaging result / next action",
                next: "dvt-venogram-result"
            },
            {
                label: "Limb threat: consult now",
                next: "dvt-high-risk"
            }
        ]
    },
    // =====================================================================
    // MODULE 4: TREATMENT SELECTION
    // =====================================================================
    {
        id: 'dvt-treatment-selection',
        type: 'question',
        module: 4,
        title: 'Anticoagulant Selection',
        body: '**Use only after anticoagulation safety is established.** [Contraindications / bleeding](#/node/dvt-ac-contra) · [Confirmed DVT pathway](#/node/dvt-confirmed-path)\n\n[Anticoagulant Selection Tool](#/info/dvt-anticoag-tool)\n\n**First-Line: DOACs (Direct Oral Anticoagulants)**\n• Rivaroxaban, apixaban, edoxaban, dabigatran\n• CHEST 2021: DOACs preferred over warfarin for most patients\n• No bridging required (except edoxaban/dabigatran)\n\n**Consider patient factors:**\n• Renal function (CrCl)\n• Active cancer\n• Pregnancy/breastfeeding\n• Drug interactions\n• GI bleeding history\n• Antiphospholipid syndrome\n• Extreme body weight\n• Cost/insurance\n\n**Proceed to patient-specific pathway:**',
        citation: [2, 5, 6],
        options: [
            {
                label: 'Standard patient',
                description: 'No major complicating factors',
                next: 'dvt-standard-doac',
            },
            {
                label: 'Active cancer',
                description: 'Receiving cancer treatment or palliative',
                next: 'dvt-cancer',
            },
            {
                label: 'Pregnancy or breastfeeding',
                description: 'DOACs contraindicated',
                next: 'dvt-pregnancy',
            },
            {
                label: 'Renal impairment',
                description: 'CrCl <30 mL/min or on dialysis',
                next: 'dvt-renal',
            },
            {
                label: 'Special populations',
                description: 'APS, extremes of weight, bleeding risk',
                next: 'dvt-special-treatment',
            },
        ],
        summary: 'DOACs are first-line for most patients - select based on patient-specific factors',
    },
    {
        id: 'dvt-standard-doac',
        type: 'info',
        module: 4,
        title: 'DOAC Options for DVT',
        body: '**Preferred DOACs for DVT:**\n\n**Rivaroxaban (Xarelto):**\n• 15 mg BID × 21 days, then 20 mg daily\n• Take with food\n• No bridging needed\n• Single-drug approach\n\n**Apixaban (Eliquis):**\n• 10 mg BID × 7 days, then 5 mg BID\n• With or without food\n• No bridging needed\n• Lowest GI bleeding risk\n• Preferred if GI bleed history\n\n**Edoxaban (Savaysa):**\n• 60 mg daily (30 mg if CrCl 15-50 or ≤60 kg)\n• Requires 5-10 days of initial parenteral anticoag\n• Once-daily dosing\n\n**Dabigatran (Pradaxa):**\n• 150 mg BID\n• Requires 5-10 days of initial parenteral anticoag\n• Reversible with idarucizumab\n\n**My recommendation:** Rivaroxaban or apixaban (no bridging required)',
        citation: [2, 5, 6],
        next: 'dvt-duration',
        summary: 'Rivaroxaban or apixaban preferred - single-drug approach, no bridging required',
    },
    // =====================================================================
    // MODULE 5: SPECIAL POPULATIONS
    // =====================================================================
    {
        id: 'dvt-cancer',
        type: 'info',
        module: 5,
        title: 'Cancer-Associated DVT',
        body: '**CHEST 2021: DOACs or LMWH preferred over warfarin**\n\n**DOAC Options (preferred for most):**\n• [Apixaban](#/drug/apixaban/dvt treatment) - preferred, lowest GI bleeding\n  - 10 mg BID × 7 days → 5 mg BID\n  - Good option for GI malignancies (SELECT-D substudy)\n\n• [Edoxaban](#/drug/edoxaban/dvt treatment) - alternative\n  - Avoid in GI malignancies (higher GI bleed)\n  - 60 mg daily after 5+ days LMWH\n\n• [Rivaroxaban](#/drug/rivaroxaban/dvt treatment) - alternative\n  - Caution in GI malignancies\n\n**LMWH (if DOAC not suitable):**\n• Enoxaparin 1 mg/kg BID or 1.5 mg/kg daily\n• Dalteparin 200 U/kg daily × 30 days, then 150 U/kg daily\n• Preferred if:\n  - GI malignancy with high bleed risk\n  - Drug interactions with chemo\n  - Thrombocytopenia (hold if plt <50k)\n  - Poor oral intake\n\n**Duration:** Indefinite while cancer active, reassess periodically',
        citation: [2, 9],
        next: 'dvt-duration',
        summary: 'Cancer DVT: apixaban preferred, LMWH if GI malignancy or drug interactions. Indefinite treatment.',
    },
    {
        id: 'dvt-pregnancy',
        type: 'info',
        module: 5,
        title: 'DVT in Pregnancy',
        body: '**⚠️ DOACs and WARFARIN are CONTRAINDICATED in pregnancy**\n\n**Treatment: LMWH**\n• Enoxaparin 1 mg/kg BID (weight-based, use current weight)\n• Do NOT use once-daily dosing in pregnancy\n• Anti-Xa monitoring generally not needed (consider in extremes of weight)\n\n**Duration:**\n• Throughout pregnancy\n• Continue for at least 6 weeks postpartum\n• Minimum total duration: 3 months\n\n**Delivery Planning:**\n• Hold LMWH 24 hours before planned delivery\n• Neuraxial anesthesia: hold 24 hours (prophylactic dose: 12 hours)\n• Restart 6-12 hours after delivery (24 hours if epidural)\n\n**Postpartum:**\n• Can switch to warfarin (safe in breastfeeding)\n• DOACs: limited data in breastfeeding (generally avoided)\n\n**IVC filter:**\n• Only if true contraindication to anticoag (not for delivery)',
        citation: [8],
        next: 'dvt-duration',
        summary: 'Pregnancy DVT = LMWH BID. Continue through pregnancy + 6 weeks postpartum. No DOACs.',
    },
    {
        id: 'dvt-renal',
        type: 'info',
        module: 5,
        title: 'DVT with Renal Impairment',
        body: '**Anticoagulation in CKD:**\n\n**CrCl 30-50 mL/min:**\n• DOACs okay with dose adjustments\n• Apixaban: 5 mg BID (or 2.5 mg BID if 2 of 3: age ≥80, weight ≤60 kg, Cr ≥1.5)\n• Rivaroxaban: standard dosing okay\n• Edoxaban: 30 mg daily\n• Dabigatran: use with caution\n\n**CrCl 15-30 mL/min:**\n• **Apixaban:** 5 mg BID (preferred DOAC in severe CKD)\n• Rivaroxaban: 15 mg daily (limited data)\n• Avoid dabigatran, edoxaban not studied\n• LMWH: dose-reduce, consider anti-Xa monitoring\n• UFH: no renal adjustment needed\n\n**CrCl <15 mL/min or Dialysis:**\n• **Apixaban:** 5 mg BID (FDA approved, use with caution)\n• Or warfarin\n• Or UFH\n• Avoid LMWH (accumulates)\n\n**Note:** Dabigatran dialyzable; other DOACs are not.',
        citation: [2, 12],
        next: 'dvt-duration',
        summary: 'CrCl 15-30: apixaban preferred. CrCl <15/dialysis: apixaban, warfarin, or UFH.',
    },
    {
        id: 'dvt-special-treatment',
        type: 'info',
        module: 5,
        title: 'Other Special Populations',
        body: '**Antiphospholipid Syndrome (APS):**\n• ⚠️ DOACs are INFERIOR to warfarin\n• Use warfarin, target INR 2-3\n• Triple-positive APS: higher target (INR 3-4) may be needed\n• TRAPS trial: higher thrombosis with rivaroxaban vs warfarin\n\n**Extreme Body Weight:**\n• **>120 kg or BMI >40:**\n  - Standard DOAC dosing appears effective\n  - Consider drug-specific anti-Xa levels if concern\n  - Alternative: warfarin or LMWH with anti-Xa monitoring\n• **<50 kg:**\n  - Edoxaban: 30 mg daily\n  - Apixaban: may qualify for 2.5 mg BID dose\n  - LMWH: weight-based, usually appropriate\n\n**High Bleeding Risk:**\n• Apixaban has lowest GI bleeding\n• Consider LMWH (reversible with protamine partially)\n• Assess HAS-BLED or RIETE bleeding scores\n• May need shorter duration therapy\n\n**Drug Interactions:**\n• Strong CYP3A4 inhibitors/inducers\n• P-gp inhibitors\n• Check specific DOAC interactions',
        citation: [2, 10, 12],
        next: 'dvt-duration',
        summary: 'APS = warfarin only. Obesity: standard DOAC dosing likely okay. High bleed risk: apixaban or LMWH.',
    },
    {
        id: 'dvt-ivc',
        type: "question",
        module: 5,
        title: "Proximal DVT + Contraindicated Anticoagulation",
        body: "**Acute proximal DVT or PE with a true current contraindication to anticoagulation:** urgently consult vascular/IR and the admitting/hematology team to consider a **retrievable IVC filter**. This includes patients for whom thrombectomy is also unsuitable.\n\n**A filter is a separate feasibility decision.** It may reduce PE risk but does not dissolve the clot, relieve limb-threatening obstruction or replace anticoagulation once safe. Filters can cause thrombosis and other complications; do not add one routinely when therapeutic anticoagulation is possible.\n\n• Control the bleeding source and correct reversible contraindications.\n• Document why anticoagulation is withheld, reassessment timing and the responsible team.\n• If a filter is placed, assign a retrieval owner and follow-up plan at insertion. Start anticoagulation when safe and remove the filter when protection is no longer required.\n• Do not use a filter routinely for isolated calf DVT, high bleeding risk alone or poor cardiopulmonary reserve alone.\n\n**If filter placement is also infeasible:** use the [no safe treatment option pathway](#/node/dvt-no-options).",
        citation: [14, 15],
        summary: "Proximal DVT with unsafe anticoagulation: consider retrievable filter, treat contraindication, plan restart and retrieval.", options: [{ label: "Filter assessment / admission plan", next: "dvt-dispo-admit" }, { label: "Filter also unsafe, infeasible or no benefit", next: "dvt-no-options" }, { label: "Anticoagulation now safe", next: "dvt-extent" }, { label: "Actually calf-only DVT", next: "dvt-calf-surveillance" }],
    },
    {
        id: 'dvt-treatment-failure',
        type: 'info',
        module: 5,
        title: 'Treatment Failure / Recurrent VTE',
        body: '**Recurrent VTE on Anticoagulation:**\n\n**First: Confirm compliance and therapeutic levels**\n• Missed doses?\n• Drug interactions?\n• Absorption issues?\n• Check anti-Xa level (for LMWH) or drug level (for DOACs)\n\n**Management Options:**\n\n**On DOAC:**\n• Switch to LMWH\n• Or increase DOAC dose (limited data)\n• Or switch to different DOAC\n\n**On LMWH:**\n• Increase dose by 25-33%\n• Check anti-Xa (target 0.6-1.0 IU/mL)\n• Consider twice-daily dosing if on once-daily\n\n**On Warfarin:**\n• Switch to LMWH or DOAC\n• If remains on warfarin: higher INR target (3-4)\n\n**Additional considerations:**\n• IVC filter if recurs despite therapeutic anticoag\n• Evaluate for occult malignancy\n• Consider thrombophilia workup (APS)',
        citation: [2, 12],
        next: 'dvt-duration',
        summary: 'Treatment failure: verify compliance → switch to LMWH or increase dose → consider IVC filter if recurs on therapeutic anticoag',
    },
    // =====================================================================
    // MODULE 6: DURATION & DISPOSITION
    // =====================================================================
    {
        id: 'dvt-duration',
        type: 'info',
        module: 6,
        title: 'Duration of Anticoagulation',
        body: '**Minimum Duration: 3 months for all DVT**\n\n**Provoked DVT (transient risk factor):**\n• Major surgery, trauma, immobilization, hospitalization\n• **Duration: 3 months**, then stop\n• Low recurrence risk (<3% per year after stopping)\n\n**Minor Transient Risk Factor:**\n• Long flight, oral contraceptives, minor surgery\n• **Duration: 3 months**, consider extended\n• Intermediate recurrence risk (5% per year)\n\n**Unprovoked DVT (no identifiable risk factor):**\n• **Duration: Extended/indefinite** (preferred)\n• Or minimum 3 months, then reassess\n• Recurrence risk: 10% year 1, 30% at 5 years\n• Males have higher recurrence than females\n\n**Recurrent Unprovoked VTE:**\n• **Indefinite anticoagulation**\n\n**Cancer-Associated:**\n• **Indefinite** while cancer active\n• Reassess if cancer in remission\n\n**After 3 months:** Reassess bleeding risk vs thrombosis risk annually.',
        citation: [1, 2],
        next: 'dvt-extended-therapy',
        summary: 'Provoked = 3 months. Unprovoked = extended/indefinite. Cancer = indefinite while active.',
    },
    {
        id: 'dvt-extended-therapy',
        type: 'info',
        module: 6,
        title: 'Extended Therapy Considerations',
        body: '**Factors Favoring Extended Therapy (>3 months):**\n• Unprovoked DVT\n• Male sex (higher recurrence)\n• Positive D-dimer 1 month after stopping\n• Residual thrombus on imaging\n• Prior VTE\n• Active cancer\n• Antiphospholipid syndrome\n• Thrombophilia (moderate-strong)\n\n**Factors Favoring Stopping at 3 Months:**\n• Provoked DVT (major transient risk factor)\n• High bleeding risk\n• Patient preference\n• Falls risk\n• Poor compliance expected\n• Limited life expectancy (<3 months)\n\n**Extended Therapy Options:**\n• Continue full-dose DOAC (standard approach)\n• Reduced-dose DOAC (after 6 months):\n  - Apixaban 2.5 mg BID\n  - Rivaroxaban 10 mg daily\n  - Similar efficacy, lower bleeding (AMPLIFY-EXT, EINSTEIN-CHOICE)\n• Aspirin: inferior to anticoag but better than nothing if anticoag stopped',
        citation: [2, 6],
        next: 'dvt-disposition',
        summary: 'Extended therapy for unprovoked DVT - can consider reduced-dose DOAC after 6 months',
    },
    {
        id: 'dvt-disposition',
        type: 'question',
        module: 6,
        title: 'Disposition Decision',
        body: '**Most DVT patients can be treated as outpatients**\n\n**Outpatient Treatment Criteria:**\n✓ Hemodynamically stable\n✓ Low bleeding risk\n✓ No severe symptoms (phlegmasia)\n✓ No significant comorbidities requiring admission\n✓ Adequate renal function for chosen anticoag\n✓ Able to afford/obtain anticoagulation\n✓ Reliable follow-up available\n✓ Good social support\n✓ No concurrent PE requiring admission\n\n**Consider Admission If:**\n• Massive DVT (phlegmasia)\n• Concurrent high-risk PE\n• High bleeding risk requiring monitoring\n• Severe renal impairment\n• Unable to obtain anticoagulation\n• Social/compliance concerns\n• Need for parenteral anticoag bridge',
        citation: [12, 13],
        options: [
            {
                label: 'Outpatient treatment',
                description: 'Stable, low-risk, reliable follow-up',
                next: 'dvt-dispo-outpatient',
            },
            {
                label: 'Admit for treatment',
                description: 'High-risk features, social concerns, or need monitoring',
                next: 'dvt-dispo-admit',
            },
        ],
        summary: 'Most DVT patients can be treated as outpatients if stable with reliable follow-up',
    },
    {
        id: 'dvt-dispo-outpatient',
        type: 'result',
        module: 6,
        title: 'Outpatient DVT Treatment',
        body: '**Discharge Checklist:**\n\n✓ **Anticoagulation prescribed**\n  - First dose given in ED (if appropriate)\n  - Prescription sent to pharmacy\n  - Patient can afford medication\n\n✓ **Patient education provided**\n  - Medication dosing instructions\n  - Bleeding precautions\n  - Drug/food interactions\n  - Signs of PE (dyspnea, chest pain, syncope)\n\n✓ **Follow-up arranged**\n  - PCP or anticoagulation clinic in 1-2 weeks\n  - Labs if on warfarin (INR in 3-5 days)\n  - Hematology if complex\n\n✓ **Return precautions given**\n  - Shortness of breath\n  - Chest pain\n  - Syncope/presyncope\n  - Major bleeding\n  - Worsening leg swelling\n\n**Compression stockings:** Previously recommended, now optional (SOX trial showed no benefit for PTS prevention).',
        citation: [12, 13],
        recommendation: 'Discharge with DOAC (first dose in ED). Follow-up in 1-2 weeks. Return for PE symptoms, bleeding, or worsening swelling.',
        confidence: 'recommended',
        summary: 'Discharge with DOAC, first dose in ED, follow-up in 1-2 weeks, PE precautions',
    },
    {
        id: 'dvt-dispo-admit',
        type: 'result',
        module: 6,
        title: 'Inpatient DVT Treatment',
        body: "**Admit or transfer for limb threat, concurrent high-risk PE, active bleeding/unsafe anticoagulation, or other inpatient needs.**\n\n**Preserve the anticoagulation safety decision:**\n\u2022 If safe, initiate appropriate therapeutic anticoagulation promptly and monitor bleeding, renal function and clinical response.\n\u2022 If unsafe, manage the bleeding or reversible contraindication with the relevant specialists. For acute proximal DVT/PE, assess [retrievable IVC filter feasibility](#/node/dvt-ivc).\n\u2022 If anticoagulation, thrombus removal and filter placement are all unsafe or infeasible, use the [monitored specialist plan](#/node/dvt-no-options). No equivalent substitute treats the clot. Assign an owner and timing for reassessment and restart when safe.\n\u2022 Phlegmasia requires emergency vascular/IR management and assessment for compartment syndrome.\n\n**Discharge is individualized:** clinical stability, an explicit treatment or surveillance plan, medication access where indicated, documented follow-up and filter retrieval responsibility. Do not use a fixed discharge timeline for ongoing bleeding, untreated proximal DVT or threatened limb.",
        citation: [14, 15, 16],
        recommendation: 'Admit/transfer as indicated. Anticoagulate only when safe; otherwise document bleeding management, filter assessment and reassessment responsibility.',
        confidence: 'recommended',
        summary: 'Specialist disposition; preserve contraindications and assign treatment/reassessment ownership.',
    },
];
