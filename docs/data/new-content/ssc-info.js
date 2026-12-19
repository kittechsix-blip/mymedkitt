import { SSC_DRUGS, SSC_SOURCES } from './ssc-drugs.js';
function sheet(id, title, subtitle, rows, refs) {
    return { id, title, subtitle, sections: rows.map(([heading, body]) => ({ heading, body })),
        citations: refs.map((n, index) => ({ num: index + 1, text: SSC_SOURCES[n - 1] })) };
}
export const SSC_PAGES = {
    'ssc-steps': sheet('ssc-steps', 'Systemic sclerosis workup', 'Choose tests by presenting threat', [
        ['First assessment', 'Repeat BP with the correct cuff and compare with usual values. Verify oxygen signal, check perfusion, inspect digits, measure urine output and review steroid exposure and PAH medications. Ask about pregnancy and recent delivery.'],
        ['Suspected renal crisis', 'Call nephrology now. Send creatinine, potassium, bicarbonate, CBC, platelets, urine microscopy and protein/creatinine ratio. Review prior values. Check fundi, ECG and cardiopulmonary status. New or relative hypertension with AKI is concerning. [Normal BP and AKI](#/node/ssc-normal) · [ACE inhibitor](#/info/ssc-drugs)'],
        ['Microangiopathy', 'Add smear, LDH, reticulocytes, bilirubin, haptoglobin, direct antiglobulin test and coagulation panel. Hemolysis can be absent early. [TTP or renal crisis](#/node/ssc-tma) · [Pregnancy](#/node/ssc-ob)'],
        ['Respiratory or chest symptoms', 'ECG, troponin, natriuretic peptide, chest radiograph and echo as indicated. Target gas analysis, cultures and advanced imaging to severity and differential. Check the infusion first for patients on prostacyclin. [Cardiopulmonary pathway](#/node/ssc-chest)'],
        ['New suspected systemic sclerosis', 'Arrange early rheumatology evaluation including ANA, disease-specific antibodies and nailfold capillaroscopy. Baseline HRCT and pulmonary function including DLCO help detect ILD. Arrange PAH screening with echo, pulmonary function and natriuretic peptide. Right heart catheterization confirms PAH. Do not wait for antibody results to treat organ threats.'],
    ], [1, 3, 4, 5, 7, 13, 14]),
    'ssc-types': sheet('ssc-types', 'Variants and antibodies', 'Patterns overlap and antibodies support risk assessment', [
        ['Limited cutaneous disease', 'Skin thickening distal to elbows and knees, sometimes involving the face. CREST describes calcinosis, Raynaud phenomenon, esophageal dysmotility, sclerodactyly and telangiectasia. Anticentromere antibodies often accompany this phenotype. Screen for pulmonary arterial hypertension.'],
        ['Diffuse cutaneous disease', 'Skin involvement proximal to elbows or knees or over the trunk. Rapid early progression raises renal concern. Anti-RNA polymerase III is associated with renal crisis. Anti-topoisomerase I (Scl-70) raises concern for interstitial lung disease across phenotypes.'],
        ['Sine scleroderma and overlap', 'Internal organ disease can occur without typical skin thickening. Weakness, inflammatory arthritis or active urine sediment may signal overlap with myositis, lupus or vasculitis. [Review atypical kidney injury](#/node/ssc-normal)'],
        ['Localized scleroderma', 'Morphea is a distinct localized disorder. A plaque alone does not establish systemic sclerosis. New vascular or organ symptoms warrant independent assessment.'],
    ], [1, 3, 5]),
    'ssc-pump': sheet('ssc-pump', 'PAH infusion emergency', 'Act before decompensation', [
        ['Protect drug delivery', 'Call the pulmonary hypertension center, ICU and pharmacist now. Keep a functioning pump running. Never flush, bolus, draw blood from or give another medication through a dedicated prostacyclin line. Obtain separate access.'],
        ['If delivery has stopped', 'Identify the drug, concentration, prescribed dose, dosing weight, pump rate, last delivery and interruption duration. Verify with the patient, pump record and PH team. Arrange immediate restoration using trained personnel, appropriate backup equipment and an alternative dedicated route when needed. Do not guess the rate or give a catch-up bolus.'],
        ['During transfer', 'Secure spare supplies and backup power. Communicate the verified regimen, line status and monitoring plan directly to the receiving team. Use specialist transport. [RV failure](#/node/ssc-pah) · [Pulmonary hypertension](#/tree/pulmonary-hypertension)'],
    ], [1, 7]),
    'ssc-drugs': {
        id: 'ssc-drugs', title: 'Scleroderma medications', subtitle: 'Adult dosing, hazards and monitoring',
        sections: [
            { heading: 'Renal crisis first', body: 'Start ACE inhibition promptly for suspected crisis when safe. [Acute neurologic or cardiac injury](#/node/ssc-severe), [pregnancy](#/node/ssc-ob) and [normal or low BP](#/node/ssc-normal) need individualized emergency management. Do not use a prophylactic ACE inhibitor solely to prevent crisis.' },
            ...SSC_DRUGS.map(d => ({
                heading: d.name,
                body: d.dosing[0].regimen + '\n\n' + d.cautions[0] + '\n\n' + d.monitoring +
                    '\n\n[Pharmacy details](#/drug/' + d.id + '/' + d.dosing[0].indication.split(' · ')[0].toLowerCase().replace(/ /g, '-') + ')',
            })),
            { heading: 'Sildenafil (Revatio) · established PAH', body: 'Usual adult labeled PAH dose is 20 mg PO three times daily. Confirm the prescribed regimen with the PH team. Do not start empirically for undifferentiated dyspnea. Never combine with nitrates, including topical nitroglycerin, or riociguat. Check hypotension, flushing, headache and new visual or hearing symptoms. [Home PAH therapy](#/drug/sildenafil/home-sildenafil) · [Pump safety](#/info/ssc-pump)' },
            { heading: 'Glucocorticoids', body: 'Minimize systemic exposure with rheumatology. Check BP, creatinine and glucose. Review infection and adrenal suppression risk. Do not abruptly discontinue chronic therapy. [Steroid and medication triage](#/node/ssc-meds)' },
        ],
        citations: [...SSC_SOURCES.slice(0, 12), SSC_SOURCES[14]].map((text, i) => ({ num: i + 1, text })),
    },
    'systemic-sclerosis-stop': sheet('systemic-sclerosis-stop', 'Stop · systemic sclerosis', 'Avoid these errors', [
        ['Renal crisis', '• [Do not dismiss AKI with normal BP](#/node/ssc-normal).\n• [Do not wait for antibodies to start indicated therapy](#/node/ssc-ace).\n• [Do not miss TTP](#/node/ssc-tma).\n• [Do not assume pregnancy hypertension has one cause](#/node/ssc-ob).'],
        ['Vasodilators and perfusion', '• [Never flush a prostacyclin line](#/info/ssc-pump).\n• [Do not mix nitrates with PDE5 inhibitors or riociguat](#/info/ssc-drugs).\n• [Do not send home fixed digital ischemia](#/node/ssc-ischemia).'],
        ['Steroids', '• [Avoid reflex steroid escalation and abrupt withdrawal](#/node/ssc-meds).'],
    ], [1, 2, 3, 4, 6, 7, 10, 12, 14]),
};
