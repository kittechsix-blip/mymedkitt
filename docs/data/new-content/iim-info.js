import { IIM_DRUGS, IIM_SOURCES } from './iim-drugs.js';
function sheet(id, title, subtitle, rows, refs) {
    return { id, title, subtitle, sections: rows.map(([heading, body]) => ({ heading, body })),
        citations: refs.map((n, index) => ({ num: index + 1, text: IIM_SOURCES[n - 1] })) };
}
export const IIM_PAGES = {
    'iim-exam': sheet('iim-exam', 'Localize the weakness', 'Compare both sides and document a baseline', [
        ['Ventilation first', 'Check speech, cough, secretions, orthopnea, respiratory effort and neck flexion. Obtain gas and serial FVC and NIF if safe. A reassuring saturation does not assess ventilation. [Respiratory rescue](#/tree/inflammatory-myopathies/node/iim-vent)'],
        ['Proximal versus distal', 'Compare shoulder abduction and hip flexion against resistance. Test knee extension and deep finger flexion separately. Observe a supported chair rise only if safe. Ask about stairs, overhead tasks, opening jars and falls. Recheck after pain relief when needed.'],
        ['Grade each movement', 'MRC 0 = no contraction. 1 = flicker. 2 = movement with gravity eliminated. 3 = against gravity. 4 = against some resistance. 5 = normal power. Record pain, fatigue and effort limitations alongside the grade.'],
        ['Find the level', 'Myopathy usually preserves sensation and initially preserves reflexes. Fatigable ocular signs favor junction disease. Sensory symptoms and diminished reflexes suggest neuropathy. A sensory level, sphincter change or upper motor neuron signs need urgent central evaluation. [Proximal weakness pathway](#/tree/proximal-weakness-hub)'],
    ], [2, 3, 6, 9, 10]),
    'iim-ck': sheet('iim-ck', 'Interpreting CK', 'Interpret the trend alongside strength and organ function', [
        ['First blood and urine', 'CK, creatinine, potassium, calcium, phosphate, bicarbonate, glucose, AST/ALT, CBC, urinalysis and TSH. Add aldolase, LDH, inflammatory markers and targeted infection testing. Check ECG and cardiac troponin I when cardiac involvement is possible.'],
        ['Normal or minimally elevated', 'Consider skin-predominant dermatomyositis, antisynthetase lung disease, steroid myopathy, inclusion body myositis and nonmuscular causes. A normal CK does not clear breathing or swallowing dysfunction. Check aldolase and seek specialist evaluation for objective weakness.'],
        ['Marked or rising', 'A CK above five times the upper limit of normal or above 1,000 U/L is a common laboratory definition of rhabdomyolysis. The value alone does not predict AKI or establish autoimmune disease. Repeat after an early sample if injury may still be evolving. Review exertion, trauma, drugs, infection and seizures. [Rhabdomyolysis care](#/tree/rhabdomyolysis)'],
        ['Unexpected combinations', 'AST and ALT may come from injured muscle. Review bilirubin, GGT, symptoms and enzyme trends before assigning a hepatic source. Heme-positive urine with few RBCs supports pigment release. Falling CK with worsening power needs reassessment for damage, treatment toxicity or another diagnosis.'],
        ['Confirmation', 'MRI edema can guide biopsy but is nonspecific. EMG supports localization. Select targeted antibodies and coordinate muscle or skin biopsy with specialists when the phenotype remains uncertain. [Antibody guide](#/info/iim-antibodies)'],
    ], [1, 2, 3, 4, 6, 7, 13]),
    'iim-types': sheet('iim-types', 'Compare myopathy patterns', 'Start with tempo, distribution and organ involvement', [
        ['Dermatomyositis', 'Weeks to months of symmetric shoulder and hip weakness with knuckle papules or eyelid eruption. Skin-predominant disease may lack objective weakness. Ask about cough, dysphagia and weight loss. [Skin signs](#/info/iim-skin)'],
        ['Antisynthetase syndrome', 'ILD, inflammatory arthritis, mechanic’s hands, Raynaud symptoms and myositis may emerge at different times. Isolated lung disease is possible. [Pulmonary assessment](#/tree/inflammatory-myopathies/node/iim-ild)'],
        ['Immune-mediated necrotizing myopathy', 'Severe proximal weakness with marked CK elevation. Check anti-HMGCR and anti-SRP. Statin exposure supports one subset. Persistent decline after withdrawal argues against simple toxicity. [Statin assessment](#/tree/inflammatory-myopathies/node/iim-statin)'],
        ['Inclusion body myositis', 'Slow, often asymmetric finger flexor and quadriceps weakness, falls and dysphagia. CK may be modest. Review function and aspiration risk. [IBM assessment](#/tree/inflammatory-myopathies/node/iim-ibm)'],
        ['Polymyositis and overlap', 'True polymyositis is a diagnosis of exclusion after neuromuscular assessment. Ask about sclerodactyly, arthritis and other connective tissue features. Review drugs, inherited disease and thyroid function. [Confirm the subtype](#/tree/inflammatory-myopathies/node/iim-confirm)'],
        ['Toxic and steroid mimics', 'Statin toxicity often improves after stopping exposure. Chronic steroid myopathy typically causes painless pelvic-girdle weakness with normal CK. Reassess disease activity and medication history before prescribing more steroid.'],
    ], [1, 2, 3, 4, 5, 6, 7, 8]),
    'iim-skin': sheet('iim-skin', 'Skin signs of myositis', 'Inspect the distribution, surface and nailfolds', [
        ['Hands and extensor surfaces', 'Gottron papules are raised, often scaly lesions over MCP and interphalangeal joints. Gottron sign describes flat changes over extensor joints including knees and elbows. Inspect for ragged cuticles, nailfold erythema and dilated capillaries. Psoriasis and lupus can mimic these findings.'],
        ['Eyelids and photoexposed skin', 'Look for dusky or violaceous eyelid discoloration with edema, a V-shaped upper chest eruption, a shawl distribution across the posterior shoulders and a pruritic scaly scalp. Examine texture, edema and pigment change when erythema is subtle.'],
        ['Fissures, ulcers and lungs', 'Mechanic’s hands are rough, fissured finger margins, often most apparent along the radial index finger. Ask about inflammatory arthritis and dyspnea. Painful palmar papules, ulceration or new cough raise concern for anti-MDA5 disease. [Urgent lung evaluation](#/tree/inflammatory-myopathies/node/iim-ild)'],
        ['Clinical photo reference', '[View the published clinical photographs in Figures 1–3](https://pmc.ncbi.nlm.nih.gov/articles/PMC10924937/). Cassard and colleagues, 2024. External article requires internet access.'],
    ], [2, 4, 5, 11]),
    'iim-antibodies': sheet('iim-antibodies', 'Myositis antibody guide', 'Use the clinical pattern to select and interpret tests', [
        ['Before ordering', 'Check which antibodies the local panel includes. Anti-HMGCR may need a separate order. A negative screen cannot exclude myositis. Weak or unexpected results can be false positives. Review with the laboratory and specialist. Do not wait for results to treat organ threats.'],
        ['Lung or joint pattern', 'Anti-Jo-1, PL-7, PL-12, EJ and OJ support antisynthetase syndrome. Anti-MDA5 raises concern for rapidly progressive ILD even with little muscle disease. New hypoxia needs immediate assessment regardless of antibody status.'],
        ['Severe CK elevation', 'Anti-HMGCR and anti-SRP support immune-mediated necrotizing myopathy with compatible weakness. Anti-HMGCR can occur without statin exposure. Avoid screening uncomplicated transient statin aches.'],
        ['Dermatomyositis', 'Anti-Mi-2 often accompanies classic skin and muscle disease. Anti-TIF1γ and anti-NXP2 are IMACS cancer risk factors in adults. Antibody status alone does not diagnose cancer. [Screening plan](#/info/iim-cancer)'],
        ['Overlap and IBM', 'Anti-PM/Scl and Ku can accompany connective tissue overlap. Anti-cN1A may support IBM in the right clinical pattern but lacks adequate sensitivity and specificity to stand alone.'],
    ], [1, 2, 3, 4, 5, 6, 8, 12]),
    'iim-cancer': sheet('iim-cancer', 'Cancer risk in adult myositis', 'Arrange ownership of screening at diagnosis', [
        ['ED priorities', 'Investigate unexplained weight loss, bleeding, persistent fever, night sweats, lymphadenopathy or progressive dysphagia on their own merits. Do not attribute every symptom to myositis. Document who will coordinate screening.'],
        ['Who needs formal assessment?', 'IMACS recommendations apply to adults diagnosed within three years of symptom onset. Malignancy risk clusters around onset, including the three years before and after. Continue routine age- and sex-appropriate screening. Verified IBM does not require additional myositis-specific screening.'],
        ['High-risk features', 'Dermatomyositis, anti-TIF1γ, anti-NXP2, onset after age 40, persistent high activity despite treatment, moderate to severe dysphagia and skin necrosis or ulceration are high-risk factors. Two or more high-risk factors place a patient in the high-risk group. One high-risk factor alone confers at least moderate risk. Use the full IMACS framework for other combinations.'],
        ['What to hand off', 'For high risk, coordinate basic and enhanced screening at diagnosis and yearly basic screening for three years. Moderate risk warrants both at diagnosis. Standard risk warrants basic screening at diagnosis. Enhanced screening may include CT of neck, chest, abdomen and pelvis and selected organ-specific testing. This is a specialist plan, not automatic ED pan-scanning.'],
    ], [1, 4, 6, 12]),
    'iim-drugs': {
        id: 'iim-drugs', title: 'Myositis medications', subtitle: 'Adult specialist regimens and ED toxicities',
        sections: [
            { heading: 'Before treatment', body: 'Confirm phenotype, severity, infection, pregnancy, renal function and prior immunosuppression. Treat airway and organ threats first. Avoid empiric steroid trials for undifferentiated weakness. For checkpoint exposure use [oncology management](#/tree/onc-drug-side-effects/node/odse-tox-myositis-overlap). For respiratory deterioration use [urgent lung assessment](#/tree/inflammatory-myopathies/node/iim-ild).' },
            ...IIM_DRUGS.map(d => ({
                heading: d.name,
                body: d.dosing[0].regimen + '\n\n' + d.cautions[0] + '\n\n' + d.monitoring +
                    '\n\n[Pharmacy details](#/drug/' + d.id + '/' + d.dosing[0].indication.split(' · ')[0].toLowerCase().replace(/ /g, '-') + ')',
            })),
        ],
        citations: [...new Set(IIM_DRUGS.flatMap(d => d.citations).concat(IIM_SOURCES[9], IIM_SOURCES[10]))].map((text, i) => ({ num: i + 1, text })),
    },
    'inflammatory-myopathies-stop': sheet('inflammatory-myopathies-stop', 'Stop · myositis', 'Avoid these errors', [
        ['Airway and lung', '• [Do not rely on normal SpO₂ to exclude hypoventilation](#/tree/inflammatory-myopathies/node/iim-vent).\n• [Do not test an unsafe swallow with water](#/tree/inflammatory-myopathies/node/iim-swallow).\n• [Do not wait for a high CK before evaluating ILD](#/tree/inflammatory-myopathies/node/iim-ild).'],
        ['Dangerous alternatives', '• [Do not miss checkpoint myocarditis or myasthenia](#/tree/inflammatory-myopathies/node/iim-ici).\n• [Do not dismiss renal or potassium complications](#/tree/rhabdomyolysis).'],
        ['Treatment traps', '• [Do not assume all steroid-associated weakness is a flare](#/tree/inflammatory-myopathies/node/iim-steroid).\n• [Do not give weekly methotrexate daily](#/info/iim-drugs).'],
    ], [1, 2, 7, 9, 10, 11, 13, 17]),
};
