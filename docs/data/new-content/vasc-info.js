import { VASC_DRUGS, VASC_SOURCES } from './vasc-drugs.js';
function sheet(id, title, subtitle, rows, refs) {
    return { id, title, subtitle, sections: rows.map(([heading, body]) => ({ heading, body })),
        citations: refs.map((n, index) => ({ num: index + 1, text: VASC_SOURCES[n - 1] })) };
}
export const VASC_PAGES = {
    'vasc-steps': sheet('vasc-steps', 'Vasculitis workup', 'Send now and narrow by syndrome', [
        ['First draw and urine', 'CBC with differential and platelets, creatinine and electrolytes, hepatic panel, ESR and CRP. Compare prior values. Measure BP and oxygen, urine output, urinalysis with microscopy and spot protein/creatinine. Check pregnancy when relevant. Add gas, lactate, coagulation, type and screen and cultures in severe illness.'],
        ['Pulmonary or renal injury', 'Send antigen-specific PR3-ANCA and MPO-ANCA plus urgent anti-GBM, C3/C4, ANA and anti-dsDNA. Draw before exchange if feasible. Chest radiograph and CT as stability permits. [Hemorrhage](#/node/vasc-lung) · [Kidney injury](#/node/vasc-rpgn)'],
        ['Interpret results in context', 'PR3 favors GPA and MPO favors MPA. Either can occur in other syndromes. Negative ANCA cannot exclude localized GPA or EGPA. Infection and drugs can yield positive results. Do not intensify therapy on a rising titer alone.'],
        ['Endocarditis or drug exposure?', 'Murmur, emboli or persistent fever → blood cultures and echo. Treat probable sepsis immediately. Ask about hydralazine, propylthiouracil and levamisole-adulterated cocaine. Ear necrosis and neutropenia suggest levamisole exposure. Review suspected triggers with toxicology and the prescriber.'],
        ['Immune complexes', 'Low C4 with purpura and neuropathy → cryoglobulins, rheumatoid factor, hepatitis C with RNA confirmation, HBV and HIV testing. Call the lab before drawing cryoglobulins for warm handling through serum separation. Consider [lupus](#/tree/systemic-lupus-erythematosus) and infection. [Biopsy](#/info/vasc-biopsy)'],
    ], [2, 3, 4, 5, 7, 10, 11, 14, 21, 22]),
    'vasc-types': sheet('vasc-types', 'Compare vasculitis patterns', 'Clues to guide the next test', [
        ['GPA · granulomatosis with polyangiitis', 'Destructive sinus disease, otitis, orbital inflammation, airway narrowing, cavitating lung nodules and nephritis. PR3 is common. [Stridor or eye pain](#/node/vasc-ent)'],
        ['MPA · microscopic polyangiitis', 'Lung capillaritis, pulmonary fibrosis or rapidly progressive glomerulonephritis with little destructive ENT disease. Often MPO. [Pulmonary hemorrhage](#/node/vasc-lung)'],
        ['EGPA · eosinophilic granulomatosis with polyangiitis', 'Adult asthma, nasal polyps, eosinophilia, migrating infiltrates and neuropathy. ANCA often negative. Ask about recent steroids. Look for [cardiac involvement](#/node/vasc-heart).'],
        ['IgA and cryoglobulinemic disease', 'Palpable purpura plus arthralgias, crampy abdomen and hematuria suggests IgA vasculitis. Low C4, neuropathy, purpura and hepatitis C suggest mixed cryoglobulinemia. Screen for renal disease in both. [Skin workup](#/node/vasc-skin)'],
        ['PAN · polyarteritis nodosa', 'Medium arteries → livedo, tender nodules, nerve infarcts, abdominal ischemia and renovascular hypertension. Glomerulonephritis argues for another process. Test for HBV. Discuss vascular imaging or deep tissue biopsy. For severe non-HBV PAN, specialists often use glucocorticoids plus cyclophosphamide. HBV-associated disease requires a separate antiviral plan.'],
        ['Large vessels', 'Pulse or BP asymmetry, bruits and arm claudication suggest Takayasu arteritis. New headache with jaw claudication or visual symptoms after age 50 → [giant cell arteritis](#/tree/giant-cell-arteritis-pmr). [Acute malperfusion](#/node/vasc-aorta)'],
    ], [1, 2, 3, 8, 9, 10, 11, 13, 20]),
    'vasc-biopsy': sheet('vasc-biopsy', 'Biopsy and IgA follow-up', 'Choose the site and specimen', [
        ['Skin · two specimens', 'Coordinate with dermatology and pathology. For routine histology sample a palpable purpuric papule about 24–48 hours old. For direct immunofluorescence sample a separate fresh partly blanching macule, ideally under 24 hours. Use the lab’s DIF transport medium, never formalin for DIF. A late negative DIF does not exclude IgA disease.'],
        ['Depth matters', 'Livedo, nodules or suspected PAN may need a deep specimen extending into subcutis. Leukocytoclastic vasculitis is a histologic pattern with multiple causes. Look for medications, infection and organ involvement.'],
        ['Kidney', 'Arrange urgent nephrology review for active sediment, impaired function or progression. In adults with suspected IgA vasculitis, KDIGO biopsy indications include impaired kidney function, rapidly progressive nephritis or proteinuria ≥0.5 g/day persisting over 4 weeks. Never wait four weeks with deteriorating function.'],
        ['After an initially normal screen', 'Kidney involvement can appear weeks to months later. Book early review and serial BP, creatinine and urine testing over subsequent months. Quantify new proteinuria and escalate abnormal results promptly. Do not prescribe systemic steroids solely to prevent IgA nephritis. [Disposition](#/node/vasc-dispo)'],
    ], [2, 6, 7, 8, 9, 20]),
    'vasc-rescue': sheet('vasc-rescue', 'Induction and plasma exchange', 'Adult specialist emergency decisions', [
        ['Work in parallel', 'Call ICU, rheumatology and the affected organ team now for threatened organ function. Draw cultures, PR3/MPO and anti-GBM promptly. Treat likely serious infection immediately. Obtain tissue when safe. Do not delay urgent treatment for biopsy in a compelling, rapidly deteriorating presentation.'],
        ['Severe GPA or MPA', 'Combine glucocorticoids with rituximab or cyclophosphamide. ACR conditionally favors rituximab. In severe kidney failure, evidence for rituximab alone is limited. Involve nephrology for regimen selection. Selected critical cases may receive [IV methylprednisolone](#/drug/methylprednisolone-vasc/severe-aav). Use a specialist reduced-exposure taper when appropriate.'],
        ['Severe EGPA', 'Organ-threatening disease requires glucocorticoids plus cyclophosphamide or rituximab. Cardiac involvement often favors cyclophosphamide. Mepolizumab is for selected nonsevere disease. [Drug doses](#/info/vasc-drugs)'],
        ['ANCA disease · selective PLEX', 'Avoid routine plasma exchange for every nephritis or lung hemorrhage. KDIGO suggests considering it with creatinine >3.4 mg/dL, dialysis, rapidly rising creatinine or DAH with hypoxemia. Weigh infection risk and uncertain benefit with nephrology. ACR advises against routine addition for DAH.'],
        ['Anti-GBM · separate emergency', 'Start treatment on strong suspicion before confirmation. Contact nephrology and apheresis now for plasma exchange, glucocorticoids and cyclophosphamide. Include exchange for ANCA and anti-GBM overlap. Nephrology assesses exceptions for irreversible renal injury without lung hemorrhage. Transfer urgently if unavailable.'],
        ['Before handoff', 'Document oxygen and renal trends, infection treatment, previous steroid doses, pregnancy, fertility risks and pending biopsy. Coordinate HBV screening and Pneumocystis prophylaxis before prolonged immunosuppression.'],
    ], [1, 2, 3, 4, 5, 10, 14, 15, 16, 17]),
    'vasc-drugs': {
        id: 'vasc-drugs', title: 'Vasculitis medications', subtitle: 'Adult specialist regimens and toxicity',
        sections: [
            { heading: 'Before dosing', body: 'Confirm syndrome, infection risk, kidney function, pregnancy, previous treatment and local protocol. These are specialist regimens. [Induction and exchange](#/info/vasc-rescue)' },
            { heading: 'Avacopan (Tavneos) · liver alert', body: 'FDA has reported fatal liver injury and proposed withdrawal of approval. Verify current status. Promptly discontinue and evaluate if ALT or AST exceeds 3 times the upper limit of normal, alkaline phosphatase exceeds 2 times that limit, or symptomatic cholestasis develops, including jaundice or pruritus. Contact the treating team urgently.' },
            ...VASC_DRUGS.map(d => ({
                heading: d.name,
                body: d.dosing[0].regimen + '\n\n' + d.cautions[0] + '\n\n' + d.monitoring +
                    '\n\n[Pharmacy details](#/drug/' + d.id + '/' + d.dosing[0].indication.split(' · ')[0].toLowerCase().replace(/ /g, '-') + ')',
            })),
        ],
        citations: [...new Set([VASC_SOURCES[18], VASC_SOURCES[22], ...VASC_DRUGS.flatMap(d => d.citations)])].map((text, i) => ({ num: i + 1, text })),
    },
    'systemic-vasculitis-stop': sheet('systemic-vasculitis-stop', 'Stop · vasculitis', 'Avoid these errors', [
        ['Time-critical', '• [Do not require hemoptysis for lung hemorrhage](#/node/vasc-lung).\n• [Do not delay anti-GBM treatment for confirmation](#/info/vasc-rescue).\n• [Do not mistake stridor for asthma](#/node/vasc-ent).'],
        ['False reassurance', '• [Do not clear bowel ischemia with lactate](#/node/vasc-bowel).\n• [Do not skip urine testing for purpura](#/node/vasc-skin).\n• [Do not diagnose relapse by ANCA alone](#/node/vasc-mimics).'],
        ['Treatment risks', '• [Do not miss infection before steroids](#/node/vasc-infection).\n• [Do not order routine exchange for all DAH](#/info/vasc-rescue).'],
    ], [1, 2, 3, 4, 5, 6, 8, 10, 12, 14]),
};
