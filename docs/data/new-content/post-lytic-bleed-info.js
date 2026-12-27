// myMedKitt — Bleeding After tPA / TNK: dose table, steps and stop pages.
// Same numbering and wording as POST_LYTIC_BLEED_CITATIONS; copied so the info pages do not pull in the consult file
// (scripts/post-lytic-bleed.test.ts keeps the two identical).
const CITATIONS = [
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
const cite = (...nums) => CITATIONS.filter((c) => nums.includes(c.num));
const DOSES = {
    id: 'post-lytic-bleed-doses',
    title: 'Lytic Reversal Doses: TXA and Cryoprecipitate After tPA / TNK',
    subtitle: 'Post-thrombolysis hemorrhage: lytic reversal dosing',
    sections: [
        {
            heading: 'Doses after tPA / TNK',
            body: '| Give | Dose |\n|---|---|\n| [Cryoprecipitate](#/drug/cryoprecipitate/tPA reversal) | 10 units IV over 10-30 min. Recheck fibrinogen; give more if below 150 mg/dL [1,2] |\n| [Tranexamic acid (TXA)](#/drug/tranexamic-acid/tPA) | 1 g (1,000 mg) IV over 10 min, once [1] |\n| OR [aminocaproic acid](#/drug/aminocaproic-acid/tPA) | 4-5 g IV over 1 hour, then 1 g/hour until bleeding is controlled (label: about 8 hours) [1,4] |\n| Fibrinogen concentrate, if no cryoprecipitate | 2 g IV, then dose by fibrinogen level [10] |\n| Fibrinogen goal | At least 150 mg/dL [1] |\n| [Platelets](#/drug/platelets/bleeding) | No guideline recommendation after a lytic. Consider if below 100,000 [2,12] |\n| [Protamine](#/drug/protamine/heparin reversal), heparin on board | 1 mg per 100 units given in the last 2-3 h, max 50 mg, over at least 10 min [2,8] |\n| [Protamine](#/drug/protamine/enoxaparin), enoxaparin on board | 1 mg per mg within 8 h; 0.5 mg per mg at 8-12 h. Max 50 mg [2,9] |\n| Warfarin on board, INR 1.4 or higher | [Vitamin K](#/drug/vitamin-k/warfarin) 10 mg IV plus [4-factor PCC](#/drug/pcc-4factor/warfarin ich) [2] |\n| Blood pressure, brain bleed | No guideline gives a number for a bleed after a lytic. Keep below 180/105; 130-150 systolic is the target for spontaneous ICH [1,3] |',
        },
        {
            heading: 'Order and cautions',
            body: 'Give cryoprecipitate first. If it is delayed, declined or contraindicated, give the antifibrinolytic without waiting. [1,2]\n\nTranexamic acid and aminocaproic acid are either/or. Tranexamic acid is off-label here. The aminocaproic acid label covers bleeding from fibrinolysis but does not name thrombolytics. Both can cause thrombosis. [4,5]\n\nFibrinogen concentrate at this dose comes from one neurocritical care protocol and may be off-label for your product. [10]\n\n[Brain bleed](#/tree/post-lytic-bleed/node/plb-ich) · [Bleeding elsewhere](#/tree/post-lytic-bleed/node/plb-systemic)',
        },
    ],
    citations: cite(1, 2, 3, 4, 5, 8, 9, 10, 12),
};
const STEPS = {
    id: 'post-lytic-bleed-steps',
    title: 'Steps: Bleeding After tPA / TNK',
    subtitle: 'Stop, check, reverse, call',
    sections: [
        {
            heading: '1. Stop',
            body: '- [Stop the alteplase infusion, heparin and antiplatelets](#/tree/post-lytic-bleed/node/plb-start)',
        },
        {
            heading: '2. Check',
            body: '- [Head CT for any neuro change. CBC, coags, fibrinogen, type and cross](#/tree/post-lytic-bleed/node/plb-start)',
        },
        {
            heading: '3. Reverse',
            body: '- [Cryoprecipitate 10 units, then tranexamic or aminocaproic acid](#/info/post-lytic-bleed-doses)',
        },
        {
            heading: '4. Call and recheck',
            body: '- [Neurosurgery, hematology, blood pressure, repeat fibrinogen](#/tree/post-lytic-bleed/node/plb-ich)',
        },
        {
            heading: '5. Bleeding elsewhere',
            body: '- [Pressure, massive transfusion if unstable, source control](#/tree/post-lytic-bleed/node/plb-systemic)',
        },
    ],
    citations: cite(1, 2),
};
const STOP = {
    id: 'post-lytic-bleed-stop',
    title: 'Bleeding After tPA / TNK: Do NOT',
    subtitle: 'Critical pitfalls to avoid',
    sections: [
        { heading: '🛑 Do NOT keep the alteplase running', body: 'Stop it when bleeding is suspected. [1,2] [First actions](#/tree/post-lytic-bleed/node/plb-start)' },
        { heading: '🛑 Do NOT give heparin or antiplatelets', body: 'Stop them with the lytic. [7] [First actions](#/tree/post-lytic-bleed/node/plb-start)' },
        { heading: '🛑 Do NOT wait on a delayed cryoprecipitate', body: 'If it is delayed, declined or contraindicated, give the antifibrinolytic. [1,2] [Brain bleed](#/tree/post-lytic-bleed/node/plb-ich)' },
        { heading: '🛑 Do NOT give platelets by reflex', body: 'No guideline recommends them after a lytic. [2] [Brain bleed](#/tree/post-lytic-bleed/node/plb-ich)' },
        { heading: '🛑 Do NOT place internal jugular or subclavian lines', body: 'Those sites cannot be compressed. No IM injections. [6,7] [Bleeding elsewhere](#/tree/post-lytic-bleed/node/plb-systemic)' },
        { heading: '🛑 Do NOT push protamine fast', body: 'Give it over at least 10 minutes, no more than 50 mg. It can cause severe hypotension and anaphylaxis. [8]' },
    ],
    citations: cite(1, 2, 6, 7, 8),
};
export const POST_LYTIC_BLEED_PAGES = {
    'post-lytic-bleed-doses': DOSES,
    'post-lytic-bleed-steps': STEPS,
    'post-lytic-bleed-stop': STOP,
};
