export const APS_SOURCES = [
    'British Society for Haematology. Investigation and management of antiphospholipid syndrome, 2024. https://b-s-h.org.uk/guidelines/guidelines/guidelines-on-the-investigation-and-management-of-antiphospholipid-syndrome',
    'EULAR management recommendations for adults with antiphospholipid syndrome. https://pmc.ncbi.nlm.nih.gov/articles/PMC11034817/',
    'ASH Education Program. Catastrophic antiphospholipid syndrome, 2024. https://pmc.ncbi.nlm.nih.gov/articles/PMC11665682/',
    'ASH Education Program. Warfarin and heparin monitoring in antiphospholipid syndrome, 2024. https://pmc.ncbi.nlm.nih.gov/articles/PMC11665698/',
    'Kazzaz et al. Treatment of catastrophic antiphospholipid syndrome. https://pmc.ncbi.nlm.nih.gov/articles/PMC4958413/',
    'DailyMed. Lovenox prescribing information. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5017a927-2a24-4f27-89f9-27c805bf7d59',
    'ISTH guidelines for diagnosis of thrombotic thrombocytopenic purpura. https://pmc.ncbi.nlm.nih.gov/articles/PMC8146131/',
    'American Society of Hematology guideline for heparin-induced thrombocytopenia. https://pmc.ncbi.nlm.nih.gov/articles/PMC6258919/',
    'ISTH communication on oral factor Xa inhibitor interference in heparin monitoring. https://www.jthjournal.org/article/S1538-7836%2825%2900125-4/fulltext',
    'American Heart Association. Acute pulmonary embolism guideline, 2026. https://professional.heart.org/en/science-news/2026-guideline-for-the-evaluation-and-management-of-acute-pulmonary-embolism-in-adults',
];
function sheet(id, title, subtitle, rows, refs) {
    return { id, title, subtitle, sections: rows.map(([heading, body]) => ({ heading, body })),
        citations: refs.map((n, i) => ({ num: i + 1, text: APS_SOURCES[n - 1] })) };
}
export const APS_PAGES = {
    'aps-panel': sheet('aps-panel', 'Which antibody tests?', 'Send the complete panel when the result will change care', [
        ['Three test groups', '1. Lupus anticoagulant, a functional clotting panel.\n2. Anticardiolipin IgG and IgM.\n3. Anti-beta-2 glycoprotein I IgG and IgM.\n\nAsk the lab for its validated assay and report. A routine aPTT alone cannot detect or exclude lupus anticoagulant.'],
        ['When to draw', 'If feasible, draw before anticoagulation or plasma exchange without delaying emergency care. Record acute infection, last anticoagulant, dose, timing and renal function. Heparin, warfarin and direct oral anticoagulants can distort lupus anticoagulant testing. Discuss the sample with coagulation medicine. Never interrupt needed anticoagulation just to obtain a test.'],
        ['What counts?', 'Confirm a compatible clinical event and persistent qualifying antibodies on samples at least 12 weeks apart. A transient low result during infection does not establish APS. Triple positivity means all three groups are positive and carries higher risk. Review titers and assay reliability with hematology.'],
        ['What if negative?', 'A reliable negative complete panel lowers suspicion. Check for interference or incomplete testing before closing the differential. Persistent valid negative tests argue against conventional APS. Research classification scores cannot rule out an emergency.'],
    ], [1, 2, 4]),
    'aps-mimics': sheet('aps-mimics', 'Clots with low platelets', 'Investigate competing emergencies together', [
        ['Fragmented red cells', 'Falling hemoglobin, high LDH, low haptoglobin and schistocytes suggest microangiopathic hemolysis. Severe thrombocytopenia with neurologic findings may be [TTP](#/tree/ttp). Send ADAMTS13 before plasma if possible and call hematology immediately. Do not await results to initiate indicated treatment.'],
        ['Infection and consumption', 'Check cultures, lactate, serial PT, aPTT, fibrinogen and D-dimer. [Sepsis](#/tree/sepsis) with [DIC](#/tree/dic) may coexist with catastrophic APS. A normal early fibrinogen does not exclude consumption.'],
        ['Recent heparin', 'Review platelet trajectory, exposure timing and thrombosis. With intermediate or high probability of heparin-induced thrombocytopenia stop all heparin including flushes, send appropriate tests and discuss non-heparin anticoagulation immediately. [Platelet pathway](#/tree/thrombocytopenia)'],
        ['Pregnancy or recent delivery', 'Check blood pressure, urine protein, liver injury, platelets and hemolysis. Consider [preeclampsia and HELLP](#/tree/htn-pregnancy), TTP and complement-mediated microangiopathy. Call obstetrics and hematology now.'],
        ['Other explanations', 'Evaluate cardiac emboli, endocarditis, malignancy, atherosclerosis and [vasculitis](#/tree/systemic-vasculitis). A positive antibody does not identify the cause of every event.'],
    ], [1, 3, 5, 7, 8]),
    'aps-monitor': sheet('aps-monitor', 'Can I trust the clotting time?', 'Check the drug, last dose and assay', [
        ['Heparin infusion', 'A prolonged baseline aPTT can reflect lupus anticoagulant. It does not prove bleeding or adequate anticoagulation. Prefer a validated heparin-calibrated anti-Xa assay for IV unfractionated heparin, especially with an abnormal baseline aPTT. Typical therapeutic range 0.3–0.7 IU/mL. Use the local nomogram.'],
        ['Recent factor Xa inhibitor', 'Residual apixaban or rivaroxaban can falsely elevate heparin anti-Xa activity. Contact the coagulation lab and pharmacist before changing the infusion. Check renal function and timing.'],
        ['Warfarin', 'Confirm unexpected fingerstick INR with venous laboratory INR. If recurrent thrombosis or results conflict with dosing, review thromboplastin sensitivity with hematology. Chromogenic factor X may help in selected cases.'],
        ['Bleeding or falling platelets', 'Trend hemoglobin, platelets, kidney function and the bleeding site. Review for heparin-induced thrombocytopenia. [Major hemorrhage](#/tree/anticoag-reversal)'],
    ], [1, 4, 9]),
    'aps-drugs': sheet('aps-drugs', 'Anticoagulants and rescue drugs', 'Adult examples for specialist-guided care', [
        ['Before the first dose', 'Identify the event, bleeding, platelet trend, pregnancy, renal function, actual weight, prior heparin reactions and last antithrombotic doses. Reperfusion decisions come first in stroke. These regimens are alternatives for specific presentations. Do not stack anticoagulants.'],
        ['Unfractionated heparin', 'For eligible nonpregnant adults with acute venous thrombosis, use the [heparin infusion protocol](#/tree/heparin-infusion/node/ufhinf-vte). Monitor bleeding, platelets and [assay reliability](#/info/aps-monitor). Avoid in suspected heparin-induced thrombocytopenia. For catastrophic disease individualize bolus and infusion with critical care and hematology.'],
        ['Enoxaparin', 'Nonpregnant adult example for acute deep vein thrombosis with stable renal function and creatinine clearance at least 30 mL/min, [enoxaparin](#/drug/enoxaparin/pe / dvt treatment) 1 mg/kg subcutaneously every 12 hours. Do not use this schedule in severe renal impairment. Avoid in active major bleeding or suspected heparin-induced thrombocytopenia. Check prior immune reactions and neuraxial procedures. Monitor for bleeding and thrombocytopenia.'],
        ['Warfarin', 'For established APS after first unprovoked venous thrombosis, long-term warfarin with target INR 2–3 is usual. Initiation requires therapeutic parenteral overlap for acute venous thrombosis and individualized dosing. Monitor for bleeding and rare skin necrosis. Review diet and interactions. Avoid warfarin for APS during pregnancy. Do not start warfarin alone for an acute clot.'],
        ['Rescue for catastrophic disease', 'Specialist pulse example, methylprednisolone 500–1,000 mg IV daily for 3 days, then individualized glucocorticoid therapy. Monitor infection, glucose, blood pressure and mental status. Steroid alone is inadequate.'],
        ['Immunoglobulin', 'One specialist IVIG regimen is 0.4 g/kg IV daily for 5 days. If also exchanging plasma, give after the exchange course to avoid removing it. Verify product, dosing weight, infusion rate and prior reactions. Monitor thrombosis, hemolysis, renal injury, fluid load and anaphylaxis.'],
    ], [2, 3, 4, 5, 6, 8]),
    'aps-long': sheet('aps-long', 'Secondary prevention', 'Separate acute treatment from long-term decisions', [
        ['Venous event', 'For first unprovoked venous thrombosis in definite APS, warfarin with INR 2–3 is generally continued long term. For provoked events, review duration and ongoing risk with hematology.'],
        ['Arterial event', 'Specialists generally favor a vitamin K antagonist. Intensity and any antiplatelet therapy depend on bleeding and recurrence risk. Do not assume every stroke is due to APS.'],
        ['Direct oral anticoagulants', 'Avoid these agents in high-risk triple-positive or arterial APS. A new event on a direct oral anticoagulant needs urgent specialist review and a supervised transition without a treatment gap.'],
        ['Apparent failure', 'Verify imaging, adherence, drug interactions, INR history and assay validity. Look for cancer, infection or another source. Do not empirically raise the INR target or add aspirin.'],
    ], [1, 2, 4]),
    'antiphospholipid-syndrome-stop': sheet('antiphospholipid-syndrome-stop', 'Stop · antiphospholipid syndrome', 'Avoid preventable harm', [
        ['Timing', '• [Do not wait for antibody results in multiorgan failure](#/tree/antiphospholipid-syndrome/node/aps-caps).\n• [Do not delay stroke evaluation to give heparin](#/tree/stroke).'],
        ['Testing', '• [Do not diagnose APS from one positive test](#/info/aps-panel).\n• [Do not titrate heparin blindly from a prolonged baseline aPTT](#/info/aps-monitor).'],
        ['Treatment', '• [Do not overlook bleeding or a heparin reaction](#/info/aps-mimics).\n• [Do not switch high-risk patients to a direct oral anticoagulant for convenience](#/info/aps-long).'],
    ], [1, 2, 3, 4]),
};
