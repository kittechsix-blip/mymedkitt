import { GCA_SOURCES } from '../new-content/gca-drugs.js';
export const GIANT_CELL_ARTERITIS_PMR_NODES = [
    {
        id: 'gca-start', type: 'question', module: 1, title: 'GCA or PMR · any ischemia?',
        summary: 'Ask about even brief vision loss. Strongly suspected giant cell arteritis needs steroids now, before confirmation.',
        body: 'Usually age 50 or older. Ask about a curtain or dimming in either eye, double vision, chewing fatigue, new headache and shoulder or hip stiffness. GCA can present without headache.\n\nSudden focal deficits, a cold limb or abrupt chest or back pain need parallel emergency care regardless of age.\n\n[First assessment](#/info/gca-steps) · [Steroid selection](#/info/gca-doses)',
        citation: [1, 2, 3, 11, 13],
        options: [
            { label: 'Vision change or diplopia, even if resolved', next: 'gca-eye', urgency: 'critical' },
            { label: 'Stroke signs, threatened limb or acute aortic pain', next: 'gca-emergency', urgency: 'critical' },
            { label: 'Headache, jaw fatigue or scalp tenderness', next: 'gca-cranial' },
            { label: 'Arm fatigue, unequal pressures or systemic illness', next: 'gca-large' },
            { label: 'Bilateral shoulder or hip stiffness', next: 'gca-pmr' },
            { label: 'On treatment · symptoms returning', next: 'gca-relapse' },
        ],
    },
    {
        id: 'gca-eye', type: 'result', module: 1, title: 'Protect the fellow eye',
        recommendation: 'Suspected GCA with threatened, transient or established visual loss → give IV methylprednisolone now. Call ophthalmology and rheumatology immediately. Admit or transfer.',
        body: '**Any new diplopia or visual change** needs immediate assessment, even after recovery. With strong GCA suspicion treat immediately. Isolated diplopia warrants urgent specialist assessment of ischemic risk. If vision is not threatened, use [high-dose oral therapy](#/info/gca-doses).\n\n1. Record last known well, each eye’s acuity, fields, pupils, color and eye movements. Look for a relative afferent pupillary defect and pale disc edema. A normal early fundus cannot exclude ischemia.\n2. Activate [stroke](#/tree/stroke) evaluation for acute retinal or cerebral ischemia. Assess [CRAO](#/tree/crao) and [transient monocular loss](#/tree/amaurosis-fugax) in parallel.\n3. Draw ESR, CRP, CBC with platelets and glucose if immediately available. Do not wait for results, imaging or biopsy.\n\n**IV delayed and safe to swallow** → [prednisolone](#/drug/prednisolone-gca/gca-with-visual-loss) 60–100 mg PO now while arranging immediate transfer. Communicate dose and time to avoid duplication. [Pulse details](#/drug/methylprednisolone-gca/gca-with-threatened-vision) · [Confirm GCA](#/info/gca-confirm)',
        treatment: {
            firstLine: { drug: 'Methylprednisolone (Solu-Medrol · GCA)', dose: '500–1,000 mg', route: 'IV infusion', frequency: 'Now, then every 24 hours', duration: '3 total doses', notes: 'Use sodium succinate, never acetate. For threatened or lost vision from suspected GCA. Avoid rapid push. Transition to high-dose oral therapy with rheumatology.' },
            monitoring: 'Monitor rhythm, BP, glucose, mental status and vision in both eyes. Pulse preference is conditional. Prevent further loss even if recovery is unlikely.',
        },
        citation: [1, 2, 8, 11, 13], safetyLevel: 'critical', confidence: 'recommended',
    },
    {
        id: 'gca-emergency', type: 'result', module: 1, title: 'Organ ischemia or aortic emergency',
        recommendation: 'Activate stroke or vascular care immediately. Treat strongly suspected GCA in parallel. Admit or transfer.',
        body: 'New focal deficit, ataxia or transient neurologic symptoms → [acute stroke evaluation](#/tree/stroke) including emergency brain and vascular imaging. Record onset. Do not delay reperfusion assessment.\n\nAbrupt chest or back pain, pulse loss, shock or a cold limb → emergency vascular or cardiothoracic input. Assess [aortic dissection](#/tree/aortic-dissection) and embolic disease. Obtain urgent targeted angiography if stable.\n\n**Strongly suspected cranial ischemia from GCA** → urgent rheumatology and neurology input. Consider [methylprednisolone](#/drug/methylprednisolone-gca/gca-with-threatened-vision) 500–1,000 mg IV daily for 3 days followed by oral treatment. Evidence for pulses outside ocular ischemia is limited. For other suspected active GCA arrange immediate specialist-directed high-dose steroids. Steroids do not repair dissection or restore an occluded artery.',
        citation: [1, 2, 3, 11], safetyLevel: 'critical', confidence: 'recommended',
    },
    {
        id: 'gca-cranial', type: 'question', module: 2, title: 'How convincing is cranial GCA?',
        summary: 'New headache with jaw or tongue claudication, an abnormal temporal artery or PMR increases suspicion. Normal ESR and CRP cannot exclude it.',
        body: 'Ask whether chewing provokes aching or fatigue that improves with rest. Compare tenderness, thickening and pulsation over both temporal arteries. Look for scalp ischemia and tongue discoloration. Recheck visual symptoms.\n\nObtain [focused labs and examination](#/info/gca-steps). Thunderclap onset, meningismus or focal deficit requires a separate emergency workup. There is no single diagnostic ESR cutoff.',
        citation: [1, 2, 3, 11],
        options: [
            { label: 'Visual symptoms at any point', next: 'gca-eye' },
            { label: 'Neurologic deficit or tissue ischemia', next: 'gca-emergency' },
            { label: 'Strong suspicion without acute ischemia', next: 'gca-treat' },
            { label: 'Uncertain probability or another cause likely', next: 'gca-uncertain' },
        ],
    },
    {
        id: 'gca-large', type: 'question', module: 2, title: 'Large-vessel GCA can spare the temples',
        summary: 'Check both arm pressures, pulses and bruits. Ask about exertional arm fatigue, unexplained fever and weight loss.',
        body: 'Look for asymmetric pulses, limb claudication, unexplained anemia and persistent inflammation. Examine for infection, endocarditis and malignancy before attributing systemic symptoms to vasculitis.\n\nArrange [vascular imaging](#/info/gca-confirm). Negative temporal artery testing alone cannot exclude extracranial disease. Once diagnosed, document baseline large-vessel involvement and a surveillance plan.',
        citation: [1, 2, 3, 4],
        options: [
            { label: 'Acute chest or back pain, limb or brain ischemia', next: 'gca-emergency' },
            { label: 'Visual symptoms', next: 'gca-eye' },
            { label: 'Strong suspicion, clinically stable', next: 'gca-treat' },
            { label: 'Systemic illness or alternative diagnosis possible', next: 'gca-uncertain' },
        ],
    },
    {
        id: 'gca-treat', type: 'result', module: 2, title: 'Strong suspicion · no acute ischemia',
        recommendation: 'Give high-dose oral prednisone now. Secure specialist assessment within 24 hours and arrange confirmation before discharge.',
        body: 'Use one regimen. The order below follows ACR/VF. EULAR recommends 40–60 mg prednisone equivalent daily. Follow the agreed local protocol. [Calculate the ACR dose](#/drug/prednisone-gca/gca-without-acute-ischemia).\n\n**Admit or observe** for evolving symptoms, inability to take oral therapy, high treatment risk, major diagnostic uncertainty or unreliable urgent follow-up.\n\n**Home only if stable** after exclusion of ischemia and other emergencies, with medication in hand, specialist access within 24 hours, [ultrasound or biopsy booked](#/info/gca-confirm) and an identified clinician reviewing results. Return immediately for visual change, jaw or tongue symptoms, weakness, fever, chest or back pain.',
        treatment: {
            firstLine: { drug: 'Prednisone (GCA and PMR)', dose: '1 mg/kg (maximum 80 mg)', route: 'PO', frequency: 'Once daily, start now', duration: 'Until specialist-directed taper', notes: 'Adult GCA without acute ischemia. Do not use a short burst or a PMR dose.' },
            monitoring: 'Baseline and follow-up glucose and BP. Review infection, GI, psychiatric and fracture risk. Confirm the next dose and prescriber.',
        },
        citation: [1, 2, 3, 4], safetyLevel: 'warning', confidence: 'recommended',
    },
    {
        id: 'gca-uncertain', type: 'result', module: 2, title: 'Uncertain GCA · resolve the risk today',
        recommendation: 'Discuss residual suspicion with the urgent GCA service today. If suspicion is strong, start high-dose steroids immediately.',
        body: 'Review [alternative diagnoses](#/info/gca-mimics), including dangerous [secondary headaches](#/tree/headache-hub). Obtain ESR, CRP and platelets. Arrange expert [imaging or biopsy](#/info/gca-confirm) and assessment within 24 hours for suspected GCA. Observe or transfer if timely evaluation cannot be secured.\n\nA negative scan after steroids, a normal ESR or a nontender temporal artery alone cannot exclude disease. If new ischemic symptoms develop, escalate immediately. Give written return precautions even if an alternative diagnosis seems more likely.',
        citation: [1, 2, 3, 4], confidence: 'recommended',
    },
    {
        id: 'gca-pmr', type: 'question', module: 3, title: 'PMR · stiffness or true weakness?',
        summary: 'Ask about vision, headache and jaw fatigue. PMR often causes bilateral shoulder pain, long morning stiffness and preserved power.',
        body: 'Typical onset after age 50 over days to weeks. Ask about morning stiffness over 45 minutes, lifting arms to dress, turning in bed and rising from a chair. Hip girdle symptoms often accompany shoulder pain. Isolated hip symptoms are less typical.\n\n| Finding | Think beyond PMR |\n|---|---|\n| Objective weakness | Myopathy or neurologic disease |\n| Swollen small joints | Elderly-onset RA |\n| Fever or single hot joint | Infection or crystals |\n| Focal night pain | Malignancy or structural lesion |\n\nCheck [baseline testing](#/info/gca-steps) and [mimics](#/info/gca-mimics). A steroid response is nonspecific.',
        citation: [3, 5, 6, 7],
        options: [
            { label: 'Visual symptoms, including diplopia', next: 'gca-eye' },
            { label: 'New headache, jaw fatigue or scalp symptoms', next: 'gca-cranial' },
            { label: 'Vascular symptoms or systemic inflammation', next: 'gca-large' },
            { label: 'Typical isolated PMR, stable', next: 'gca-isolated' },
            { label: 'Atypical findings or mimic possible', next: 'gca-mimic' },
        ],
    },
    {
        id: 'gca-isolated', type: 'result', module: 3, title: 'Isolated PMR · arrange confirmation',
        recommendation: 'If stable and GCA is unlikely, arrange prompt diagnostic confirmation. Most suspected PMR can wait for confirmation before steroids.',
        body: '**After confirmation and exclusion of infection** → agree on [prednisone](#/drug/prednisone-gca/isolated-pmr) 15 mg PO each morning as a common adult starting dose. Individualize with rheumatology. This dose is inadequate for GCA.\n\nDocument dressing, walking and chair rise. Arrange review in 1–2 weeks or sooner if worsening. Inadequate response warrants diagnostic review before increasing therapy. [Taper and monitoring](#/info/gca-doses) · [Treatment risks](#/info/gca-risks)\n\nHome requires safe transfers, support and a named follow-up clinician. Observe or admit for severe functional loss or concerning systemic features. New headache, chewing fatigue, visual symptoms or neurologic change require immediate reassessment.',
        citation: [3, 5, 6, 7], confidence: 'recommended',
    },
    {
        id: 'gca-mimic', type: 'result', module: 3, title: 'Investigate before a steroid trial',
        recommendation: 'Address dangerous alternatives first. Arrange urgent specialist assessment for weakness, systemic features, atypical age or uncertain diagnosis.',
        body: 'Assess a [hot joint](#/tree/septic-arthritis) urgently. Fever with a murmur, embolic signs or systemic decline warrants cultures and evaluation for endocarditis or sepsis.\n\nCheck strength after pain control. With objective weakness, check CK, renal function, electrolytes, urine and medication history. Dysphagia, respiratory weakness or rapid progression warrants emergency admission.\n\nPersistent peripheral synovitis suggests [rheumatoid arthritis](#/tree/rheumatoid-arthritis). Atypical symptoms with normal markers warrant specialist review. [More mimics](#/info/gca-mimics)',
        citation: [3, 6, 7], confidence: 'recommended',
    },
    {
        id: 'gca-relapse', type: 'question', module: 4, title: 'Symptoms during treatment or taper',
        summary: 'Recheck ischemia first. Infection and adrenal insufficiency can mimic relapse. IL-6 blockade can suppress CRP.',
        body: 'Verify indication, baseline and current steroid dose, missed doses, last injection, prior testing and response. Examine for infection and treatment toxicity. A rise in markers alone does not establish GCA relapse.',
        citation: [1, 3, 4, 5, 9, 10, 12],
        options: [
            { label: 'New visual symptoms', next: 'gca-eye' },
            { label: 'Acute neurologic, limb or aortic symptoms', next: 'gca-emergency' },
            { label: 'New headache, jaw fatigue or scalp symptoms', next: 'gca-cranial' },
            { label: 'Shock, infection, vomiting or severe toxicity', next: 'gca-toxic' },
            { label: 'Stable recurrent stiffness or elevated markers alone', next: 'gca-review' },
        ],
    },
    {
        id: 'gca-toxic', type: 'result', module: 4, title: 'Infection or adrenal crisis',
        recommendation: 'Treat shock immediately. Give parenteral stress glucocorticoids and IV fluids for suspected adrenal crisis, even with concurrent infection.',
        body: 'Start [sepsis treatment](#/tree/sepsis) when indicated. Current or recent steroid exposure plus hypotension, vomiting or missed doses warrants [adrenal crisis assessment](#/tree/adrenal-insufficiency). Do not wait for cortisol results if unstable.\n\nNew abdominal pain on IL-6 blockade requires urgent evaluation for perforation. Interrupt the biologic during serious infection. Assess glucose, electrolytes and mental status. Admit for serious illness or inability to retain needed steroids.',
        citation: [9, 10, 12], safetyLevel: 'critical', confidence: 'recommended',
    },
    {
        id: 'gca-review', type: 'result', module: 4, title: 'Stable relapse · verify the original diagnosis',
        recommendation: 'Contact the treating team before changing therapy. Reassess for occult GCA, infection and adrenal insufficiency first.',
        body: '**Confirmed isolated PMR relapse** → the prescribing clinician may return to the effective pre-relapse dose and taper back over 4–8 weeks. Repeated relapses warrant steroid-sparing review.\n\n**Known GCA** → recurrent girdle symptoms can be a manifestation of active arteritis. Obtain same-day advice. New vascular symptoms need urgent assessment and targeted imaging. On IL-6 blockade, normal markers are particularly unreliable.\n\n**Rising markers alone** → investigate infection and other causes, monitor and reassess clinically. Do not escalate immunosuppression solely on a lab result. [Steroid-sparing drugs](#/info/gca-risks)',
        citation: [1, 3, 4, 5, 6, 9, 10], confidence: 'recommended',
    },
];
export const GIANT_CELL_ARTERITIS_PMR_MODULE_LABELS = ['Ischemia', 'Suspected GCA', 'PMR', 'Relapse'];
export const GIANT_CELL_ARTERITIS_PMR_CITATIONS = GCA_SOURCES.map((text, i) => ({ num: i + 1, text }));
