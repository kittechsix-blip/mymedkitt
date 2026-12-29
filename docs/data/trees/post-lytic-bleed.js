// myMedKitt — Bleeding After tPA / TNK
// First actions → brain bleed → bleeding elsewhere. Dose table: info page post-lytic-bleed-doses.
export const POST_LYTIC_BLEED_NODES = [
    {
        id: 'plb-start',
        type: 'question',
        module: 1,
        title: 'Bleeding After tPA / TNK',
        summary: 'Stop alteplase, heparin and antiplatelets. Head CT for neuro change. Coags, fibrinogen, type and cross. Order cryo.',
        body: '1. Stop the alteplase infusion. Tenecteplase is a 5-second bolus, so there is nothing to stop. [1,7]\n2. Stop heparin and antiplatelets. [2,7]\n3. Stat non-contrast head CT for new headache, vomiting, rising BP or any neuro decline. [1]\n4. Send CBC, PT/INR, aPTT, fibrinogen, type and cross. [1]\n5. Order [cryoprecipitate](#/drug/cryoprecipitate/tPA reversal) now. [1,2]',
        options: [
            { label: 'Brain bleed', description: 'ICB on head CT', next: 'plb-ich', urgency: 'critical' },
            { label: 'Bleeding elsewhere', description: 'GI, groin, puncture site', next: 'plb-systemic', urgency: 'critical' },
        ],
        calculatorLinks: [
            { id: 'angioedema', node: 'angio-tpa', label: 'Tongue or lip swelling', kind: 'tree', slot: 'choices', tone: 'urgent' },
            { id: 'post-lytic-bleed-doses', label: 'Doses', kind: 'info', slot: 'choices' },
        ],
        citation: [1, 2, 7],
    },
    {
        id: 'plb-ich',
        type: 'info',
        module: 2,
        title: 'Brain Bleed (ICH) After tPA / TNK',
        body: '**Reverse the lytic now**\nReversal is reasonable within the first 24 hours after the lytic. [2]\n\n| Give | Dose |\n|---|---|\n| [Cryoprecipitate](#/drug/cryoprecipitate/tPA reversal) | 10 units IV over 10-30 min [1,2] |\n| [Tranexamic acid](#/drug/tranexamic-acid/tPA reversal) | 1 g (1,000 mg) IV over 10 min, once [1] |\n| OR [aminocaproic acid](#/drug/aminocaproic-acid/tPA) | 4-5 g IV over 1 hour, then 1 g/hour until bleeding is controlled (label: about 8 hours) [1,4] |\n\nGive cryoprecipitate first. If it is delayed, declined or contraindicated, give the antifibrinolytic without waiting. AHA/ASA 2026 notes possible benefit in all patients. [1,2]\n\nTranexamic acid and aminocaproic acid are either/or. Tranexamic acid is off-label here. The aminocaproic acid label covers bleeding from fibrinolysis but does not name thrombolytics. Both can cause thrombosis. [4,5]\n\n**Heparin or enoxaparin on board**\n[Protamine](#/drug/protamine/heparin reversal) 1 mg per 100 units of heparin given in the last 2-3 h, max 50 mg, over at least 10 min. Enoxaparin: 1 mg per mg within 8 h, 0.5 mg per mg at 8-12 h, max 50 mg. [2,8,9]\n\n**Call**\n- Neurosurgery and hematology. [1]\n- No neurosurgeon on site: start the transfer. [10]\n\n**Blood pressure**\nNo guideline gives a number for a bleed after a lytic. Keep below 180/105; 130-140 systolic is the target for spontaneous ICH presenting with a systolic of 140-220 (AHA/ASA 2026); do not aim below 130. [1,3]\nManage ICP, temperature and glucose. [1]\n\n**Recheck**\n- Fibrinogen after cryoprecipitate. Give more if below 150 mg/dL. [1,2]\n- Neuro checks and vital signs every 15 min. Repeat head CT for further decline. [1,10]\n\n**On a blood thinner too**\n- Warfarin: doses in the [dose table](#/info/post-lytic-bleed-doses).\n- Platelets: no guideline recommendation after a lytic. Consider if below 100,000. [2,12]\n\n**Small bleed on routine CT, no symptoms**\nDecide case by case. Weigh the benefit of reversal against its risks. [2,10]',
        calculatorLinks: [
            { id: 'post-lytic-bleed-doses', label: 'Doses', kind: 'info', slot: 'top' },
        ],
        citation: [1, 2, 3, 4, 5, 8, 9, 10, 12],
        safetyLevel: 'critical',
    },
    {
        id: 'plb-systemic',
        type: 'info',
        module: 3,
        title: 'Major Bleeding Elsewhere After tPA / TNK',
        body: '**Control the bleeding**\n- Direct pressure. At a compressible arterial puncture, hold at least 30 minutes. [6,7]\n- Unstable: start the [massive transfusion protocol](#/tree/massive-transfusion).\n- Call the service that can control the source.\n- No IM injections and no internal jugular or subclavian punctures. [6,7]\n\n**Heparin or enoxaparin on board (PE and STEMI: nearly always)**\n[Protamine](#/drug/protamine/heparin reversal) 1 mg per 100 units of heparin given in the last 2-3 h, max 50 mg, over at least 10 min. Enoxaparin: 1 mg per mg within 8 h, 0.5 mg per mg at 8-12 h, max 50 mg. [2,8,9]\n\n**Reverse the lytic**\nFor serious bleeding that pressure does not control. [7]\n\n| Give | Dose |\n|---|---|\n| [Cryoprecipitate](#/drug/cryoprecipitate/tPA reversal) | 10 units IV over 10-30 min. Recheck fibrinogen; give more if below 150 mg/dL [1,2] |\n| [Tranexamic acid](#/drug/tranexamic-acid/tPA reversal) | 1 g (1,000 mg) IV over 10 min, once [1] |\n| OR [aminocaproic acid](#/drug/aminocaproic-acid/tPA) | 4-5 g IV over 1 hour, then 1 g/hour until bleeding is controlled (label: about 8 hours) [1,4] |\n\nNo controlled trial supports these after a lytic outside the brain. The doses come from the brain bleed guidance. [11]\n\nTranexamic acid is off-label here. Both antifibrinolytics can cause thrombosis: weigh this in PE, STEMI and stroke. [4,5]',
        calculatorLinks: [
            { id: 'post-lytic-bleed-doses', label: 'Doses', kind: 'info', slot: 'top' },
        ],
        citation: [1, 2, 4, 5, 6, 7, 8, 9, 11],
        safetyLevel: 'critical',
    },
];
export const POST_LYTIC_BLEED_NODE_COUNT = POST_LYTIC_BLEED_NODES.length;
export const POST_LYTIC_BLEED_MODULE_LABELS = ['First Actions', 'Brain Bleed', 'Other Bleeding'];
export const POST_LYTIC_BLEED_CRITICAL_ACTIONS = [
    { text: 'Stop the lytic, heparin and antiplatelets', nodeId: 'plb-start' },
    { text: 'Stat head CT for headache, vomiting, rising BP or neuro decline', nodeId: 'plb-start' },
    { text: 'Brain bleed: cryoprecipitate 10 units, then neurosurgery and hematology', nodeId: 'plb-ich' },
    { text: 'Bleeding elsewhere: pressure, and massive transfusion if unstable', nodeId: 'plb-systemic' },
];
export const POST_LYTIC_BLEED_CITATIONS = [
    { num: 1, text: 'Prabhakaran S, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke: AHA/ASA. Stroke. 2026;57:e316-e436. Table 5. doi:10.1161/STR.0000000000000513' },
    { num: 2, text: 'Frontera JA, et al. Guideline for Reversal of Antithrombotics in Intracranial Hemorrhage (NCS/SCCM). Neurocrit Care. 2016;24:6-46.' },
    { num: 3, text: 'Greenberg SM, et al. 2022 Guideline for the Management of Patients With Spontaneous Intracerebral Hemorrhage (AHA/ASA). Stroke. 2022;53:e282-e361.' },
    { num: 4, text: 'Aminocaproic Acid Injection prescribing information (Hospira), 2026. DailyMed.' },
    { num: 5, text: 'Cyklokapron (tranexamic acid) prescribing information (Pfizer), 2025. DailyMed.' },
    { num: 6, text: 'Activase (alteplase) prescribing information (Genentech), 2025. DailyMed.' },
    { num: 7, text: 'TNKase (tenecteplase) prescribing information, 2025. DailyMed.' },
    { num: 8, text: 'Protamine Sulfate Injection prescribing information (Fresenius Kabi), 2024. DailyMed.' },
    { num: 9, text: 'Lovenox (enoxaparin) prescribing information (Sanofi), 2026. DailyMed.' },
    { num: 10, text: 'Neurocritical Care Society. Emergency Neurological Life Support: Acute Ischemic Stroke protocol (Hinduja, Ahmed).' },
    { num: 11, text: 'Stewart LK, Kline JA. Fibrinolytics for the treatment of pulmonary embolism. Transl Res. 2020. PMC7487055.' },
    { num: 12, text: 'Yaghi S, et al. Treatment and Outcome of Hemorrhagic Transformation After Intravenous Alteplase in Acute Ischemic Stroke (AHA/ASA statement). Stroke. 2017;48:e343-e361.' },
];
