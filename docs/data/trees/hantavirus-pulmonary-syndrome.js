export const HPS_MODULE_LABELS = ['Triage', 'Films', 'Shock', 'ECMO', 'Tests'];
export const HPS_CRITICAL_ACTIONS = [
    { text: 'Start ICU care for suspected HPS before serology returns.', nodeId: 'hps-start' },
    { text: 'Use cautious fluids and early vasopressors for shock.', nodeId: 'hps-shock' },
    { text: 'Call an ECMO center at the first deterioration.', nodeId: 'hps-ecmo' }
];
export const HPS_CITATIONS = [
    { num: 1, text: 'CDC • Clinician Brief: Hantavirus Pulmonary Syndrome https://www.cdc.gov/hantavirus/hcp/clinical-overview/hps.html' },
    { num: 2, text: 'PAHO • Clinical management of hantavirus infection, 2026 https://www.paho.org/sites/default/files/2026/05/updatedhantavirusguideclinical-managepaho.pdf' },
    { num: 3, text: 'CDC • Andes virus precautions https://www.cdc.gov/infection-control/hcp/isolation-precautions/appendix-a-type-duration.html' },
    { num: 4, text: 'CDC PHIL • HPS chest radiograph 6075 https://wwwn.cdc.gov/phil/Details.aspx?pid=6075' },
    { num: 5, text: 'CDC PHIL • HPS chest radiograph 6076 https://wwwn.cdc.gov/phil/Details.aspx?pid=6076' },
    { num: 6, text: 'CDC • About hantavirus and symptom onset https://www.cdc.gov/hantavirus/about/' }
];
export const HPS_NODES = [
    {
        id: 'hps-start', type: 'question', module: 1, citation: [1, 2],
        title: 'Suspect hantavirus pulmonary syndrome?',
        body: `[Hantavirus Pulmonary Syndrome Steps Summary](#/info/hantavirus-pulmonary-syndrome-steps)

**Start ICU care now. Do not wait for serology.** Give oxygen, monitor continuously and call critical care.

**Rising oxygen needs or poor perfusion?**
• Call an ECMO center now.
• Arrange early transfer if unavailable locally.
• For shock, limit fluids and start vasopressors early.

**Pattern**
• Rodent exposure, fever and severe myalgias followed by abrupt dyspnea and pulmonary edema.
• Look for falling platelets with rising hematocrit.`,
        options: [
            { label: 'Hypoxemia or shock', next: 'hps-shock', urgency: 'urgent' },
            { label: 'Assess exposure and mimics', next: 'hps-clues' },
            { label: 'Testing and precautions', next: 'hps-tests' }
        ]
    },
    {
        id: 'hps-clues', type: 'info', module: 1, citation: [1, 2, 3, 6],
        title: 'Ask about dust, cabins and contacts',
        body: `**Exposure**
• Ask about sweeping rodent droppings, opening a closed cabin or working in barns in the past 1–8 weeks.
• US cases can occur without travel.
• Ask about close contact with an Andes virus case anywhere, including after travel, and isolate promptly if suspected.

**Early illness**
• Fever, thigh or back pain and GI symptoms may precede cough.
• Recheck respiratory rate, saturation and perfusion even if the initial film is reassuring.

**Keep alternatives open**
• Cover severe bacterial pneumonia or sepsis empirically.
• Consider leptospirosis after floodwater exposure, dengue after mosquito exposure and malaria after endemic travel.
• See [Traveler Infections](#/tree/traveler-infections).`,
        next: 'hps-tests'
    },
    {
        id: 'hps-films', type: 'info', module: 2, citation: [1, 2, 4, 5],
        title: 'HPS on chest X-ray',
        body: `Two CDC examples. Look for bilateral interstitial edema, then more confluent airspace opacities. Pleural effusions may occur. These findings are nonspecific. An early normal film does not exclude HPS.`,
        images: [
            {
                src: "assets/hantavirus-pulmonary-syndrome/6075.jpg",
                alt: "Chest radiograph with subtle bilateral lower lung opacities",
                caption: "CDC / D. Loren Ketai, MD • PHIL 6075 • Public domain • Free from CDC.gov",
                sourceUrl: "https://wwwn.cdc.gov/phil/Details.aspx?pid=6075",
                note: "Inspect both bases. Mild interstitial changes can precede severe hypoxemia. Reassess the oxygen requirement frequently.",
                uncapped: true
            },
            {
                src: "assets/hantavirus-pulmonary-syndrome/6076.jpg",
                alt: "Chest radiograph with extensive bilateral central and lower lung opacities",
                caption: "CDC / D. Loren Ketai, MD • PHIL 6076 • Public domain • Free from CDC.gov",
                sourceUrl: "https://wwwn.cdc.gov/phil/Details.aspx?pid=6076",
                note: "Compare the extent of airspace filling. In HPS, capillary leak can flood the lungs while circulating volume falls. Check perfusion before assuming fluid overload.",
                uncapped: true
            }
        ],
        next: 'hps-shock'
    },
    {
        id: 'hps-shock', type: 'info', module: 3, citation: [1, 2],
        title: 'Hantavirus pulmonary syndrome • Management of shock',
        body: `**Call the ECMO center in parallel.** Pulmonary capillary leak can coexist with intravascular depletion and myocardial depression.

**Perfusion**
• If hypoperfused and likely fluid responsive, give a small bolus, for example 250 mL of balanced crystalloid.
• Reassess BP, capillary refill, oxygenation and bedside echo immediately.
• Stop if no benefit or respiratory status worsens.
• Avoid large boluses and reflex diuresis during shock.

**Pressors**
• **Start [norepinephrine](#/drug/norepinephrine/septic shock) early** if hypotension persists or fluids are poorly tolerated.
• Trend lactate and urine output.
• Assess cardiac output with echo and discuss inotropic support for persistent low output with ICU.

**Breathing**
• Escalate oxygen for hypoxemia.
• Prepare for hemodynamic collapse around intubation. Have [push-dose pressors](#/tree/push-dose-pressors) ready.
• Use an experienced airway team, pressor support and lung-protective ventilation for respiratory failure.

**Antimicrobials**
• Give empiric broad-spectrum antibiotics promptly.
• IV ribavirin has no demonstrated benefit in HPS. Evidence of possible benefit comes from early disease in the kidney form (HFRS) and is indirect for HPS. [1][2]`,
        next: 'hps-ecmo'
    },
    {
        id: 'hps-ecmo', type: 'info', module: 4, citation: [1, 2],
        title: 'ECMO transfer call',
        body: `**Call at first deterioration**
• Rising oxygen needs, increasing work of breathing, falling BP or worsening perfusion warrant immediate discussion.
• Arrange critical care transfer before transport becomes unsafe.
• If unstable to move, discuss mobile retrieval.

**Report**
• Symptom trajectory, current and prior oxygen support, BP and pressor trend.
• Blood gas, lactate, echo findings, platelet count, bleeding and possible Andes exposure.
• Send available data without delaying the call.

**Escalation**
• Refractory hypoxemia or shock despite support warrants urgent ECMO evaluation.
• **Call for ECMO:** shock refractory to fluid restriction and escalating pressors, lactate >4.0 mmol/L, P/F <60 despite optimized ventilation, or arrest or peri-arrest. [2]
• VA is preferred when shock dominates. [2]
• The receiving team selects mode and timing.
• [ECMO consult](#/tree/ecmo)`,
        next: 'hps-dispo'
    },
    {
        id: 'hps-tests', type: 'question', module: 5, citation: [1, 2, 3],
        title: 'Testing and infection control',
        body: `**US hantaviruses (Sin Nombre and others) do not spread person to person: standard precautions. [3]**

**Possible Andes virus**
• Relevant South American exposure or close contact with a case warrants immediate infection prevention review.
• Use an airborne infection isolation room, N95 or higher, eye protection, gown and gloves for suspected Andes infection.

**Send now**
• CBC with differential and smear, chemistry, renal and liver tests, coagulation studies.
• Blood gas, lactate, cultures and chest X-ray.
• Trend platelets and hematocrit.
• Look for leukocytosis with a left shift and immunoblasts.

**Notify public health**
• Coordinate serum hantavirus IgM ELISA and reference lab PCR if available.
• Early negative serology can miss infection. Arrange repeat testing with public health if suspicion persists.
• Continue ICU support and empiric antibiotics while awaiting results.`,
        options: [
            { label: 'Review chest films', next: 'hps-films' },
            { label: 'Disposition and handoff', next: 'hps-dispo' }
        ]
    },
    {
        id: 'hps-dispo', type: 'result', module: 5, citation: [1, 2, 3],
        title: 'ICU disposition',
        recommendation: 'Admit suspected HPS to intensive care. Confirm the ECMO referral plan.',
        body: `Even modest oxygen needs can escalate rapidly. Do not discharge pending serology. Continue frequent respiratory and hemodynamic reassessment during any transfer delay.

**Before transfer or handoff**
• Confirm receiving ICU acceptance, a plan for deterioration and who will follow pending tests.
• Communicate infection precautions to transport and receiving teams.
• Coordinate exposure investigation with public health.

**Children** • Pediatric ICU. Discuss possible ECMO immediately with a pediatric ECMO center. [2]

**Pregnancy** • OB and ICU together. Consider continuous fetal monitoring in the cardiopulmonary phase when fetal intervention is feasible. [2]

**Fever and pain** • Acetaminophen. Avoid NSAIDs with low platelets, bleeding, kidney injury, hypovolemia or hemodynamic instability. [2]

**Andes contacts** • Follow for up to 6 weeks with public health. [2]`
    }
];
