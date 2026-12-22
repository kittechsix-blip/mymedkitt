export const CALCIPHYLAXIS_CRITICAL_ACTIONS = [
    {
        text: "Suspected necrotizing infection requires immediate surgery consultation and IV antibiotics.",
        nodeId: "calciphylaxis-emergency"
    },
    {
        text: "Avoid biopsy through suspected infection or necrotic tissue.",
        nodeId: "calciphylaxis-biopsy"
    },
    {
        text: "Use sodium thiosulfate only under specialist direction. Monitor for acidosis.",
        nodeId: "calciphylaxis-sts"
    }
];
export const CALCIPHYLAXIS_MODULE_LABELS = [
    "Triage",
    "Diagnosis",
    "Management",
    "Disposition"
];
export const CALCIPHYLAXIS_CITATIONS = [
    {
        num: 1,
        text: "ERA CKD-MBD Working Group. Calciphylaxis diagnosis, management and future directions. 2025. https://doi.org/10.1093/ckj/sfaf338"
    },
    {
        num: 2,
        text: "Ten tips on how to deal with calciphylaxis patients. 2025. https://doi.org/10.1093/ckj/sfaf098"
    },
    {
        num: 3,
        text: "IDSA. Skin and soft tissue infections. https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
    },
    {
        num: 4,
        text: "Dutta et al. PLOS ONE 2019, Figure 2 A–C, cropped. CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ https://doi.org/10.1371/journal.pone.0218155.g002"
    },
    {
        num: 5,
        text: "Vancouver Coastal Health. Sodium thiosulfate IV monograph. https://pdtm.vch.ca/Documents/sodium%20thiosulfate%20NEW.pdf"
    }
];
export const CALCIPHYLAXIS_NODES = [
    {
        id: "calciphylaxis-start",
        type: "question",
        module: 1,
        title: "Calciphylaxis · Could this be deep infection?",
        body: "**Act immediately** for shock, systemic toxicity, rapidly expanding discoloration, hemorrhagic bullae, crepitus or concern for necrotizing infection. Fever and gas can be absent. Calciphylaxis and infection can coexist.\n\nSevere focal pain can precede visible skin change. Examine the entire skin surface, including skin folds, thighs, abdomen and buttocks. Palpate for firm, exquisitely tender plaques.",
        citation: [
            1,
            2,
            3
        ],
        options: [
            {
                label: "Unstable or deep infection possible",
                urgency: "urgent",
                next: "calciphylaxis-emergency"
            },
            {
                label: "Stable · evaluate for calciphylaxis",
                next: "calciphylaxis-assess"
            }
        ]
    },
    {
        id: "calciphylaxis-emergency",
        type: "info",
        module: 1,
        title: "Resuscitate and involve surgery now",
        body: "Call surgery immediately for suspected necrotizing infection. Start sepsis care, obtain blood cultures and lactate without delaying broad IV antibiotics. Cover MRSA, gram-negatives and anaerobes, for example vancomycin plus piperacillin/tazobactam. Coordinate renal dosing with pharmacy. Reassess perfusion and congestion during fluids. Escalate to ICU for shock or organ failure.\n\nUrgent operative exploration and source control take priority over CT, biopsy or a diagnostic score.\n\n[Necrotizing fasciitis](#/tree/necrotizing-fasciitis) · [Sepsis](#/tree/sepsis)",
        citation: [
            3
        ],
        summary: "Call surgery immediately for suspected necrotizing infection. Continue evaluation once stabilized.",
        next: "calciphylaxis-assess"
    },
    {
        id: "calciphylaxis-assess",
        type: "info",
        module: 1,
        title: "Suspected calciphylaxis · Workup",
        body: "Start analgesia. Call nephrology and dermatology today. Ask about dialysis schedule and missed sessions, recent warfarin changes, calcium binders, active vitamin D, steroids and injection trauma. Diabetes, obesity and hypoalbuminemia increase suspicion. Disease can occur without kidney failure.\n\nCheck pulses, temperature, capillary refill and sensation. Mark lesion extent and document pain trajectory. Check CBC, renal panel, bicarbonate, calcium with albumin or ionized calcium, phosphate, alkaline phosphatase, PTH, inflammatory markers and coagulation studies. Review trends. Normal calcium, phosphate or PTH cannot exclude disease.",
        citation: [
            1,
            2
        ],
        next: "calciphylaxis-lesions"
    },
    {
        id: "calciphylaxis-lesions",
        type: "info",
        module: 2,
        title: "Calciphylaxis lesion atlas",
        body: "Separate clinical examples. Appearance alone cannot establish the diagnosis. Tap to enlarge.",
        citation: [
            1,
            4
        ],
        images: [
            {
                src: "assets/calciphylaxis/purpura.png",
                alt: "Nonulcerated plaque with retiform purpura",
                caption: "Nonulcerated plaque with retiform purpura. Branching purpura surrounds a plaque. Severe pain can precede breakdown. Dutta et al., PLOS ONE 2019, Fig 2B (cropped). CC BY 4.0 [4]."
            },
            {
                src: "assets/calciphylaxis/erythema.png",
                alt: "Erythematous lower leg lesions",
                caption: "Erythematous lower leg lesions. Redness can mimic cellulitis. Check for induration and infection. Dutta et al., PLOS ONE 2019, Fig 2C (cropped). CC BY 4.0 [4]."
            },
            {
                src: "assets/calciphylaxis/eschar.png",
                alt: "Black eschar with a violaceous margin",
                caption: "Black eschar with a violaceous margin. Assess perfusion, infection and the need for source control urgently. Dutta et al., PLOS ONE 2019, Fig 2A (cropped). CC BY 4.0 [4]."
            }
        ],
        next: "calciphylaxis-mimics"
    },
    {
        id: "calciphylaxis-mimics",
        type: "info",
        module: 2,
        title: "Mimics and coexisting emergencies",
        body: "Acute cold limb, pulse deficit, sensory loss or weakness → emergency vascular consultation. Preserved pulses do not exclude small-vessel disease.\n\n**Necrotizing infection**\nRapid progression, deep tenderness beyond erythema, systemic illness or anesthesia. Disproportionate pain occurs in both. If concerned, call surgery now.\n\n**Cellulitis or abscess**\nWarm expanding erythema or a focal fluid collection. New drainage, spreading erythema or systemic illness can signal secondary infection of calciphylaxis. Assess for drainage and antibiotics.\n\n**Warfarin skin necrosis**\nOften within days of initiation or reloading. Chronic warfarin also increases calciphylaxis risk. Clarify timing and urgently review anticoagulation.\n\n**Cholesterol emboli or arterial ulcer**\nRecent vascular instrumentation, blue toes, livedo and renal decline suggest emboli. Distal punched-out wounds with cool skin or weak pulses suggest arterial disease.\n\n**Vasculitis or thrombotic vasculopathy**\nPalpable purpura, hematuria, systemic inflammation or a thrombosis history may redirect testing. Rapid purpura with shock or coagulopathy raises concern for purpura fulminans.\n\n**Pyoderma gangrenosum**\nUndermined purple edge, rapidly enlarging ulcer after trauma, inflammatory bowel disease or arthritis. Seek dermatology input before elective debridement because trauma may worsen lesions. Never delay surgery for suspected necrotizing infection.",
        citation: [
            1,
            2,
            3
        ],
        next: "calciphylaxis-biopsy"
    },
    {
        id: "calciphylaxis-biopsy",
        type: "info",
        module: 2,
        title: "When to biopsy or image",
        body: "Classic lesions in a high-risk patient may permit clinical diagnosis. Biopsy can enlarge the ulcer, introduce infection or heal poorly. If uncertainty would change therapy, ask dermatology to sample viable active margin deep enough to include subcutis. Avoid sites of suspected infection, necrotic centers and high-risk acral or genital sites. Discuss bleeding risk and consent.\n\nRequest evaluation for arteriolar calcification, intimal thickening and thrombosis, with calcium stains if needed. Sampling can miss disease. Calcification alone is nonspecific in kidney failure. Netlike subcutaneous calcification on radiographs may support the diagnosis when biopsy is unsafe. Negative imaging cannot exclude it.",
        citation: [
            1,
            2
        ],
        next: "calciphylaxis-wounds"
    },
    {
        id: "calciphylaxis-wounds",
        type: "input",
        module: 3,
        title: "Wound care and debridement",
        body: "**Dry, adherent eschar**\nAssess perfusion and infection first. Protect stable limited eschar. Avoid routine sharp ED debridement. Ask wound care and surgery to individualize management.\n\n**Wet necrosis or suspected infection**\nPurulence, increasing pain, spreading warmth or systemic deterioration require prompt reassessment. Obtain appropriate cultures, start antibiotics for clinical infection and arrange surgical source control as indicated. Avoid routine prophylactic antibiotics.",
        citation: [
            1,
            2,
            3
        ],
        inputs: [
            {
                name: "woundCare",
                type: "checkbox",
                label: "Bedside checklist · tap again to clear",
                options: [
                    {
                        label: "Premedicate before painful dressing changes",
                        value: "Premedicate before painful dressing changes"
                    },
                    {
                        label: "Document sites, dimensions, margins, drainage and pain",
                        value: "Document sites, dimensions, margins, drainage and pain"
                    },
                    {
                        label: "Apply atraumatic nonadherent dressings and manage exudate",
                        value: "Apply atraumatic nonadherent dressings and manage exudate"
                    },
                    {
                        label: "Offload pressure and avoid unnecessary trauma at involved sites",
                        value: "Offload pressure and avoid unnecessary trauma at involved sites"
                    },
                    {
                        label: "Arrange nutrition, wound care and dialysis follow-up",
                        value: "Arrange nutrition, wound care and dialysis follow-up"
                    }
                ]
            }
        ],
        next: "calciphylaxis-therapy"
    },
    {
        id: "calciphylaxis-therapy",
        type: "info",
        module: 3,
        title: "Pain control and renal management",
        body: "**Relieve pain early**\nAssess baseline and dressing-related pain. Use acetaminophen if appropriate. For severe pain in kidney failure, consider carefully titrated IV fentanyl with sedation and respiratory monitoring. Avoid morphine and codeine accumulation. Engage pain or palliative care early.\n\n**Address drivers with nephrology**\nReview dialysis adequacy and volume status. Treat persistent hyperphosphatemia with dietitian input and noncalcium binders such as sevelamer. Reassess calcium loading and active vitamin D. Treat significant secondary hyperparathyroidism with a calcimimetic when appropriate. Avoid excessive PTH suppression. Consider parathyroidectomy for refractory severe disease.\n\nReview warfarin urgently. Stop or substitute when safe with the anticoagulation team. Confirm indication and plan protection first, especially for mechanical valves. Do not substitute a DOAC for a mechanical valve.",
        citation: [
            1,
            2
        ],
        next: "calciphylaxis-sts"
    },
    {
        id: "calciphylaxis-sts",
        type: "info",
        module: 3,
        title: "Sodium thiosulfate · Off-label",
        body: "**Nephrology-directed adjunct.** Observational studies have not established improved wound healing or survival. Do not delay infection control or wound care.\n\nExample for adults receiving conventional thrice-weekly hemodialysis only. After dialysis, a published protocol uses **25 g IV over 60 minutes** after each session. For a pharmacy-verified 250 mg/mL product approved locally for undiluted infusion, 25 g = 100 mL. Infuse via pump at 100 mL/h for 1 hour. Verify formulation and local protocol before use. No IV push. [1,5]\n\n**Do not extrapolate to peritoneal dialysis, nondialysis patients or other schedules.** Individualize for small body size or intolerance. Check BP, volume status, ECG/QTc, electrolytes, bicarbonate and anion gap at baseline and serially. Hold and urgently reassess for significant acidosis, hypotension, QT prolongation or intolerance. Track pain and wound extent with nephrology and reconsider ongoing therapy if ineffective.",
        citation: [
            1,
            2,
            5
        ],
        next: "calciphylaxis-disposition"
    },
    {
        id: "calciphylaxis-disposition",
        type: "result",
        module: 4,
        title: "Admission and handoff",
        body: "Favor admission for new progressive disease, necrosis, suspected infection, uncontrolled pain, metabolic instability, impaired mobility or uncertain wound or dialysis support. Transfer if necessary expertise is unavailable. Consider outpatient care only for stable, limited disease with controlled pain, no infection or ischemia and a confirmed specialist, wound and dialysis plan. Return immediately for spreading lesions, increasing pain, drainage, fever, weakness or confusion.",
        citation: [
            1,
            2
        ],
        recommendation: "Coordinate nephrology, dermatology and wound care today."
    }
];
