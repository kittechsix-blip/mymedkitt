export const HCM_MODULE_LABELS = [
    "Shock",
    "ECG",
    "Echo",
    "Rhythm",
    "Dispo"
];
export const HCM_CITATIONS = [
    {
        "num": 1,
        "text": "2024 AHA/ACC HCM guideline · slide 64 https://professional.heart.org/-/media/PHD-Files-2/Science-News/2/2024/2024-Guideline-for-HCM-Slide-Set.pdf#page=64"
    },
    {
        "num": 2,
        "text": "ACC · Diagnosis, arrhythmia and family screening https://www.acc.org/Latest-in-Cardiology/ten-points-to-remember/2024/05/06/15/12/2024-hypertrophic-cardiomyopathy-gl"
    },
    {
        "num": 3,
        "text": "British Society of Echocardiography · Adult HCM https://pmc.ncbi.nlm.nih.gov/articles/PMC8243716/"
    },
    {
        "num": 4,
        "text": "ECG features of HCM https://pmc.ncbi.nlm.nih.gov/articles/PMC10132576/"
    },
    {
        "num": 5,
        "text": "ACC/AHA/HRS · Syncope https://www.acc.org/about-acc/press-releases/2017/03/09/13/51/experts-release-guidelines-for-evaluating-and-managing-syncope"
    },
    {
        "num": 6,
        "text": "AHA · Adult advanced life support https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support"
    },
    {
        "num": 7,
        "text": "Inferolateral Q waves · © Harris et al. 2010 · Fig. 2 · CC BY 3.0 · Unchanged · https://doi.org/10.4061/2010/697269 · https://creativecommons.org/licenses/by/3.0/"
    },
    {
        "num": 8,
        "text": "High voltage and lateral Q waves · © Antoun et al. 2025 · Indian Heart Rhythm Society · Fig. 4 · CC BY 4.0 · Unchanged · https://doi.org/10.1016/j.ipej.2025.09.005 · https://creativecommons.org/licenses/by/4.0/"
    },
    {
        "num": 9,
        "text": "Apical HCM · A different pattern · © Antoun et al. 2025 · Fig. 1 · CC BY 4.0 · Unchanged · https://doi.org/10.1002/ccd.70265 · https://creativecommons.org/licenses/by/4.0/"
    },
    {
        "num": 10,
        "text": "SAM and the late systolic peak · © Dalsania et al. 2025 · Fig. 3 · CC BY 4.0 · Unchanged · https://doi.org/10.3390/jcm14082606 · https://creativecommons.org/licenses/by/4.0/"
    },
    {
        "num": 11,
        "text": "Measure myocardium only · © Dalsania et al. 2025 · Fig. 1 · CC BY 4.0 · Unchanged · https://doi.org/10.3390/jcm14082606 · https://creativecommons.org/licenses/by/4.0/"
    }
];
export const HCM_CRITICAL_ACTIONS = [
    {
        "text": "Persistent hypotension from obstructive HCM after fluids • IV phenylephrine.",
        "nodeId": "hcm-start"
    },
    {
        "text": "Assess for dynamic obstruction and SAM.",
        "nodeId": "hcm-echo"
    },
    {
        "text": "Escalate shock to cardiac intensive care.",
        "nodeId": "hcm-dispo"
    }
];
export const HCM_NODES = [
    {
        "id": "hcm-start",
        "module": 1,
        "title": "Obstructive HCM • Shock",
        "body": "Still hypotensive after fluids?\n\n**Start IV [phenylephrine](#/drug/phenylephrine) infusion** for persistent hypotension from obstructive HCM. Titrate to perfusion per local protocol. Call cardiology and critical care now. Class I, C-LD\n\nStop nitrates. Supine if tolerated. Monitor ECG and BP continuously, place defibrillator pads, establish IV access and obtain an urgent bedside echo. Reassess mentation, perfusion, lung congestion and LV filling after each intervention.\n\nIf underfilled without congestion, give cautious isotonic crystalloid and reassess. After the case’s ineffective liter, start vasoconstriction promptly. Avoid repeated blind boluses.\n\n**Avoid in this shock state** · [Dobutamine](#/drug/dobutamine), [milrinone](#/drug/milrinone), diuresis for a dry patient, vasodilators and [verapamil](#/drug/verapamil) can worsen obstruction or hypotension.",
        "citation": [
            1,
            2
        ],
        "type": "question",
        "options": [
            {
                "label": "Persistent shock and escalation",
                "next": "hcm-escalate"
            },
            {
                "label": "Stable presentation and workup",
                "next": "hcm-workup"
            },
            {
                "label": "Basketball case • Next drug",
                "next": "hcm-case"
            },
            {
                "label": "ECG atlas",
                "next": "hcm-ecg"
            },
            {
                "label": "Echo and LVOT gradient",
                "next": "hcm-echo"
            },
            {
                "label": "Rhythm management",
                "next": "hcm-rhythm"
            },
            {
                "label": "Syncope risk and disposition",
                "next": "hcm-dispo"
            }
        ],
        "safetyLevel": "critical",
        "calculatorLinks": [
            {
                "kind": "info",
                "id": "hypertrophic-cardiomyopathy-steps",
                "label": "Steps summary"
            }
        ]
    },
    {
        "id": "hcm-escalate",
        "module": 1,
        "title": "Dynamic obstruction • Escalation",
        "body": "Reduced venous return shrinks the LV. Lower afterload, tachycardia and increased contractility favor mitral leaflet movement toward the septum. Dynamic narrowing limits forward flow and can cause severe mitral regurgitation (MR).\n\n[Phenylephrine](#/drug/phenylephrine) raises vascular resistance without direct inotropy. Another vasoconstrictor without inotropic activity is an alternative. Monitor for bradycardia, ischemia and falling output. If tachycardia and obstruction persist, consider expert-guided short-acting beta blockade with pressure support and close monitoring. Avoid empiric beta blockade in undifferentiated shock.\n\nRefractory shock or pulmonary edema warrants immediate expert echo, arterial monitoring and shock-team escalation. Evaluate acute MR, ischemia, PE, tamponade, bleeding and other causes. Do not extrapolate this pressor choice to all cardiogenic shock.",
        "citation": [
            1,
            3
        ],
        "type": "info",
        "next": "hcm-echo"
    },
    {
        "id": "hcm-workup",
        "module": 1,
        "title": "Stable presentation",
        "body": "Ask about exertional symptoms, palpitations before collapse, sudden deaths, ICDs and cardiomyopathy across three generations. Check volume status and medications. A murmur that intensifies with standing supports dynamic obstruction. Do not provoke symptoms in unstable patients.\n\n12-lead ECG, telemetry and TTE. With chest pain obtain serial ECGs and high-sensitivity troponins per ACS pathway. Check glucose, CBC, electrolytes, magnesium and renal function as indicated. Consider coronary anomalies in a young athlete.",
        "citation": [
            1,
            2,
            5
        ],
        "type": "info",
        "next": "hcm-ecg"
    },
    {
        "id": "hcm-case",
        "module": 1,
        "title": "Basketball case • Which medication next?",
        "body": "Age 24. Exertional chest tightness and presyncope, two prior near-syncopal spells during exercise. Father died suddenly at 38. After aspirin and 0.4 mg SL [nitroglycerin](#/drug/nitroglycerin), BP 76/44, HR 118. Clear lungs, no jugular venous distention, harsh systolic murmur at the lower left sternal border, louder upright.\n\nSpO₂ 98% on room air. Sinus tachycardia, high LV voltage and narrow inferolateral Q waves without ST elevation. Troponin pending. Small hyperdynamic LV, septum 24 mm and systolic anterior motion (SAM) of the mitral valve.\n\n**After 1 L saline · 78/46, HR 116**",
        "citation": [
            1
        ],
        "type": "question",
        "options": [
            {
                "label": "A · Dobutamine",
                "next": "hcm-case0"
            },
            {
                "label": "B · IV furosemide",
                "next": "hcm-case1"
            },
            {
                "label": "C · IV verapamil",
                "next": "hcm-case2"
            },
            {
                "label": "D · Milrinone",
                "next": "hcm-case3"
            },
            {
                "label": "E · IV phenylephrine infusion",
                "next": "hcm-case4"
            }
        ]
    },
    {
        "id": "hcm-case0",
        "module": 1,
        "title": "A · Dobutamine",
        "body": "Increased contractility can intensify obstruction. Choose E · IV phenylephrine infusion.",
        "citation": [
            1
        ],
        "type": "info",
        "next": "hcm-escalate"
    },
    {
        "id": "hcm-case1",
        "module": 1,
        "title": "B · IV furosemide",
        "body": "Reduced filling may deepen shock in this patient without overt congestion. Choose E · IV phenylephrine infusion.",
        "citation": [
            1
        ],
        "type": "info",
        "next": "hcm-escalate"
    },
    {
        "id": "hcm-case2",
        "module": 1,
        "title": "C · IV verapamil",
        "body": "Vasodilation can further lower BP. Potentially harmful in hypotensive obstructive HCM. Choose E · IV phenylephrine infusion.",
        "citation": [
            1
        ],
        "type": "info",
        "next": "hcm-escalate"
    },
    {
        "id": "hcm-case3",
        "module": 1,
        "title": "D · Milrinone",
        "body": "Inotropy and vasodilation both favor a higher dynamic gradient. Choose E · IV phenylephrine infusion.",
        "citation": [
            1
        ],
        "type": "info",
        "next": "hcm-escalate"
    },
    {
        "id": "hcm-case4",
        "module": 1,
        "title": "E · IV phenylephrine infusion",
        "body": "Correct. Increase vascular resistance without increasing contractility. Reassess perfusion and LVOT physiology continuously. Admit to intensive care.",
        "citation": [
            1
        ],
        "type": "info",
        "next": "hcm-escalate"
    },
    {
        "id": "hcm-ecg",
        "module": 2,
        "title": "ECG • Inferolateral Q waves and LVH",
        "body": "Published examples from different patients.\n\n**Read in sequence**\n\nCheck rhythm, voltage, initial QRS deflections and ST-T segments. Look for deep, narrow Q waves in I, aVL, V5–V6 and II, III, aVF. LVH voltage alone is nonspecific in athletes. A normal tracing does not exclude HCM.\n\nDo not dismiss ischemia\n\nCompare old tracings. Dynamic changes, ongoing pain or a concerning distribution require acute coronary evaluation. Q-wave width alone cannot separate HCM from infarction. Look for pre-excitation, QT abnormalities, Brugada pattern and ventricular arrhythmias in exertional syncope.",
        "citation": [
            2,
            4,
            5,
            7,
            8,
            9
        ],
        "type": "info",
        "next": "hcm-echo",
        "images": [
            {
                "src": "images/hypertrophic-cardiomyopathy/hcm-q.jpg",
                "alt": "Inferolateral Q waves",
                "caption": "Inferolateral Q waves · Panel A at age 14 shows inferior and lateral Q waves. Inspect II, III, aVF and V5–V6. Panel B one year later has an additional conduction abnormality. This adolescent example illustrates morphology only. © Harris et al. 2010 · Fig. 2 · CC BY 3.0 · Unchanged. See references for source and license."
            },
            {
                "src": "images/hypertrophic-cardiomyopathy/hcm-v.jpg",
                "alt": "High voltage and lateral Q waves",
                "caption": "High voltage and lateral Q waves · Start at the deep S in V2 and tall R in V4–V5. Look for a narrow negative deflection before the lateral R wave. Distinguish that initial Q from a terminal S. © Antoun et al. 2025 · Indian Heart Rhythm Society · Fig. 4 · CC BY 4.0 · Unchanged. See references for source and license."
            },
            {
                "src": "images/hypertrophic-cardiomyopathy/hcm-t.jpg",
                "alt": "Apical HCM · A different pattern",
                "caption": "Apical HCM · A different pattern · Inspect the symmetric negative T waves in V3–V6 and the inferior leads. Consider apical HCM and assess for ischemia in parallel. © Antoun et al. 2025 · Fig. 1 · CC BY 4.0 · Unchanged. See references for source and license."
            }
        ]
    },
    {
        "id": "hcm-echo",
        "module": 3,
        "title": "Echo • SAM and LVOT obstruction",
        "body": "Is the outflow tract obstructed?\n\nPLAX and apical long-axis views: look for asymmetric septal hypertrophy, small hyperdynamic LV, anterior mitral leaflet motion toward the septum in systole, color aliasing in the LVOT and often posteriorly directed MR. Also assess aortic cusp opening, RV, effusion and lung congestion.\n\nSAM can occur with hypovolemia or catecholamine excess without chronic HCM. Urgent formal Doppler echo is needed.\n\nLocalize acceleration with pulsed Doppler. Align continuous-wave Doppler parallel to flow in apical five- or three-chamber views. Exclude MR and serial stenoses first.\n\nInput range >0 to 8 m/s, up to two decimal places. Record rest or provocation. ≥30 mmHg defines obstruction. ≥50 mmHg is a threshold for considering advanced therapy in appropriately selected symptomatic patients. Never provoke in shock. Septal thickness cannot supply velocity.",
        "citation": [
            1,
            3,
            10
        ],
        "type": "info",
        "next": "hcm-measure",
        "images": [
            {
                "src": "images/hypertrophic-cardiomyopathy/hcm-d.jpg",
                "alt": "SAM and the late systolic peak",
                "caption": "SAM and the late systolic peak · A–C show the elongated leaflet, SAM and turbulent outflow. Compare D at rest (16 mmHg) with E during exercise (about 100 mmHg). F shows MR contamination with a longer, faster signal. These are stable laboratory images. © Dalsania et al. 2025 · Fig. 3 · CC BY 4.0 · Unchanged. See references for source and license."
            }
        ],
        "calculatorLinks": [
            {
                "kind": "calculator",
                "id": "hcm-gradient",
                "label": "LVOT gradient · 4v²"
            }
        ]
    },
    {
        "id": "hcm-measure",
        "module": 3,
        "title": "Wall thickness and mimics",
        "body": "Diagnosis, mimics and next imaging\n\nMeasure the thickest LV segment in end diastole, perpendicular to myocardium, base to apex. In adults, unexplained thickness ≥15 mm supports HCM. At 13–14 mm, family or genetic evidence can support the diagnosis. Exclude loading conditions. The vignette’s 24 mm septum exceeds the usual diagnostic threshold.\n\nDistinguish fixed aortic stenosis, hypertensive remodeling, athletic adaptation, amyloidosis and Fabry disease. A normal basal septum may miss apical HCM. Request contrast echo or CMR for poor apical definition, uncertain morphology, scar or apical aneurysm.\n\nWhen stable, if resting gradient is below 50 mmHg assess provoked gradients. If still below 50 with symptoms, consider exercise echo under specialist supervision.",
        "citation": [
            1,
            2,
            3,
            11
        ],
        "type": "info",
        "next": "hcm-rhythm",
        "images": [
            {
                "src": "images/hypertrophic-cardiomyopathy/hcm-m.jpg",
                "alt": "Measure myocardium only",
                "caption": "Measure myocardium only · A–B echo: including RV trabeculae gives 28 mm in red instead of 17 mm in green. C–D cardiac MRI: obliquity overestimates thickness (29 vs 24 mm). © Dalsania et al. 2025 · Fig. 1 · CC BY 4.0 · Unchanged. See references for source and license."
            }
        ],
        "calculatorLinks": [
            {
                "kind": "calculator",
                "id": "hcm-gradient",
                "label": "LVOT gradient · 4v²"
            }
        ]
    },
    {
        "id": "hcm-rhythm",
        "module": 4,
        "title": "Rhythm • Select the presentation",
        "body": "Is the rhythm driving instability? Assess for a pulse and initiate resuscitation immediately if absent.",
        "citation": [
            1,
            6
        ],
        "type": "question",
        "options": [
            {
                "label": "Sinus tachycardia",
                "next": "hcm-rhythm0"
            },
            {
                "label": "Unstable AF or monomorphic VT with pulse",
                "next": "hcm-rhythm1"
            },
            {
                "label": "Sustained polymorphic VT or VF / pulseless VT",
                "next": "hcm-rhythm2"
            },
            {
                "label": "Stable AF",
                "next": "hcm-rhythm3"
            }
        ]
    },
    {
        "id": "hcm-rhythm0",
        "module": 4,
        "title": "Sinus tachycardia",
        "body": "Treat shock and its trigger. Check bleeding, volume loss, infection, pain and ischemia. Do not cardiovert compensatory sinus tachycardia.",
        "citation": [
            1,
            6
        ],
        "type": "info",
        "next": "hcm-af"
    },
    {
        "id": "hcm-rhythm1",
        "module": 4,
        "title": "Unstable AF or monomorphic VT with pulse",
        "body": "If causing instability, perform immediate synchronized cardioversion. Sedate if feasible without delay. Address anticoagulation promptly in AF.",
        "citation": [
            1,
            6
        ],
        "type": "info",
        "next": "hcm-af"
    },
    {
        "id": "hcm-rhythm2",
        "module": 4,
        "title": "Sustained polymorphic VT or VF / pulseless VT",
        "body": "Immediate unsynchronized shock. If pulseless start CPR and follow ACLS. Treat reversible causes and involve electrophysiology.",
        "citation": [
            1,
            6
        ],
        "type": "info",
        "next": "hcm-af"
    },
    {
        "id": "hcm-rhythm3",
        "module": 4,
        "title": "Stable AF",
        "body": "Assess congestion, BP, ventricular function, timing and anticoagulation. Consider a nonvasodilating beta blocker if tolerated and no pre-excitation. For irregular wide complexes suspect pre-excited AF, avoid AV nodal blockers and obtain urgent expert help.",
        "citation": [
            1,
            6
        ],
        "type": "info",
        "next": "hcm-af"
    },
    {
        "id": "hcm-af",
        "module": 4,
        "title": "AF and stroke prevention",
        "body": "AF and stroke prevention\n\nLoss of atrial contraction can abruptly reduce LV filling. For HCM with clinical AF or a single device-detected AF episode lasting over 24 hours, recommend anticoagulation regardless of CHA₂DS₂-VASc unless contraindicated. A DOAC is generally preferred when eligible. For shorter subclinical episodes, individualize decisions with cardiology. Review bleeding, renal function, interactions and valve disease. Discuss early rhythm control with cardiology.",
        "citation": [
            1,
            2
        ],
        "type": "info",
        "next": "hcm-stable"
    },
    {
        "id": "hcm-stable",
        "module": 4,
        "title": "Stable obstructive HCM therapy",
        "body": "Stable obstructive HCM therapy\n\nFor symptoms attributable to obstruction, nonvasodilating beta blockers are first line. If ineffective or intolerable, cardiology may substitute [verapamil](#/drug/verapamil) or [diltiazem](#/drug/diltiazem). Avoid [verapamil](#/drug/verapamil) in hypotension, severe dyspnea at rest or very high resting gradients. Avoid routine combination of these calcium channel blockers with beta blockers.\n\nPersistent symptoms warrant HCM-center evaluation for myosin inhibition in adults, disopyramide with an AV nodal blocker, or septal reduction. Cautious low-dose diuresis may be appropriate for documented congestion after stabilization. New systolic dysfunction requires a separate heart failure evaluation.",
        "citation": [
            1,
            2
        ],
        "type": "info",
        "next": "hcm-dispo"
    },
    {
        "id": "hcm-dispo",
        "module": 5,
        "title": "Disposition • Select the highest risk",
        "body": "Assess for ongoing instability, exertional symptoms, arrhythmia and premature sudden death in the family.",
        "citation": [
            1,
            2,
            5
        ],
        "type": "question",
        "options": [
            {
                "label": "Shock, severe HF or unstable arrhythmia",
                "next": "hcm-dispo0"
            },
            {
                "label": "Exertional syncope or concerning presyncope",
                "next": "hcm-dispo1"
            },
            {
                "label": "Incidental finding, asymptomatic and stable",
                "next": "hcm-dispo2"
            }
        ]
    },
    {
        "id": "hcm-dispo0",
        "module": 5,
        "title": "Shock, severe HF or unstable arrhythmia",
        "body": "Resuscitation bay → cardiac ICU. Urgent cardiology, formal echo and transfer to a capable center if needed. This is the basketball case.",
        "citation": [
            1,
            2,
            5
        ],
        "type": "info",
        "next": "hcm-risk"
    },
    {
        "id": "hcm-dispo1",
        "module": 5,
        "title": "Exertional syncope or concerning presyncope",
        "body": "Monitored hospital evaluation, telemetry and urgent cardiology for suspected cardiac syncope. Do not discharge solely because BP or troponin normalizes.",
        "citation": [
            1,
            2,
            5
        ],
        "type": "info",
        "next": "hcm-risk"
    },
    {
        "id": "hcm-dispo2",
        "module": 5,
        "title": "Incidental finding, asymptomatic and stable",
        "body": "Exclude acute disease and high-risk history first. If safe after assessment, arrange prompt outpatient echo and cardiology with explicit precautions.",
        "citation": [
            1,
            2,
            5
        ],
        "type": "info",
        "next": "hcm-risk"
    },
    {
        "id": "hcm-risk",
        "module": 5,
        "title": "Sudden death risk and follow-up",
        "body": "Do not miss arrhythmic risk\n\nPrior arrest or sustained VT warrants secondary prevention ICD evaluation. Review suspected arrhythmic syncope, premature HCM-related family sudden death, wall thickness ≥30 mm, LV apical aneurysm, LVEF below 50%, nonsustained VT and extensive CMR scar with the HCM team.\n\n**Basketball case** · Presyncope is a warning, distinct from unexplained loss of consciousness. Verify the father’s cause of death. A 24 mm septum alone does not meet the massive hypertrophy criterion. No single finding here determines ICD placement.\n\nFollow-up and return to play\n\nArrange expedited HCM cardiology review, ambulatory ECG and formal echo. Discuss genetic counseling and ECG/echo screening of first-degree relatives. Offer cascade testing when a pathogenic or likely pathogenic familial variant is known.\n\nAfter exertional collapse or near-collapse, withhold intense exercise and competitive sport pending specialist evaluation. Long-term activity decisions are individualized. Return immediately for syncope, chest pain, sustained palpitations or breathlessness.",
        "citation": [
            1,
            2,
            5
        ],
        "type": "result",
        "calculatorLinks": [
            {
                "kind": "tree",
                "id": "syncope",
                "label": "Syncope evaluation"
            }
        ]
    }
];
