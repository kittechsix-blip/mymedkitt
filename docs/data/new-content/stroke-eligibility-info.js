import { STROKE_RX_REFERENCES } from '../stroke-reperfusion.js';
export const STROKE_ELIGIBILITY_INFO_PAGES = {
    'stroke-eligibility-grid': {
        id: 'stroke-eligibility-grid',
        title: 'Stroke Intervention Eligibility Grid',
        subtitle: 'Who qualifies for tenecteplase (TNK) or alteplase (tPA), thrombectomy (EVT) criteria, DAPT for minor stroke, and tPA contraindications, by time window',
        sections: [
            {
                heading: 'How to use this',
                body: '• The [Stroke Intervention Calculator](#/calculator/stroke-reperfusion) answers for one patient, in plain questions. This page is the whole grid at a glance.\n• It follows the 2026 AHA/ASA guideline. It supports, and does not replace, stroke neurology and neuro-IR judgment. [1]\n• COR 1 = recommended, 2a = reasonable, 2b = may be considered, 3 = not recommended (No Benefit or Harm). Level of evidence in brackets where the guideline gives it.\n• Never delay IVT for CTA, CTP or MRI. Never delay EVT to watch the response to IVT. [1]',
            },
            {
                heading: 'Your questions, answered',
                body: '• How low can the NIHSS be for tenecteplase within 4.5 h? There is no NIHSS cutoff. The test is a disabling deficit; a low score can still be disabling (a leg too weak to walk can score 2). Mild non-disabling deficits get dual antiplatelet therapy, not IVT (COR 3: No Benefit). [1][2][3]\n• Is EVT decided by CTA alone? CTA (or MRA) shows the occlusion. Within 6 h that plus non-contrast CT ASPECTS is enough; no perfusion is needed. From 6 to 24 h, ICA or M1 occlusion with ASPECTS 6 or more qualifies on CT plus CTA (COR 1). [1]\n• Does the penumbra size matter? Only for the late window, and optionally. CTP or MRI mismatch can support EVT from 6 to 24 h (COR 2a, if immediately available) and is needed to extend IVT past 4.5 h. [1]\n• Is it FLAIR or CT perfusion? MRI DWI-FLAIR mismatch is the tool for wake-up or unknown-onset IVT. It is not needed to select standard EVT. Perfusion (CTP or MR DWI-PWI) is the tool for IVT at 4.5 to 9 h and for the optional EVT check at 6 to 24 h. [1][5][6]',
            },
            {
                heading: 'Who qualifies for TNK (tenecteplase) or tPA (alteplase)',
                body: 'Tenecteplase 0.25 mg/kg (maximum 25 mg) or alteplase 0.9 mg/kg (maximum 90 mg) are both COR 1; tenecteplase 0.4 mg/kg is not recommended (COR 3: No Benefit). [1][4]',
                comparisonTable: {
                    columns: [
                        { key: 'window', label: 'Window' },
                        { key: 'who', label: 'Who qualifies' },
                        { key: 'imaging', label: 'Imaging' },
                        { key: 'cor', label: 'COR' },
                    ],
                    rows: [
                        { cells: { window: '0 to 4.5 h', who: 'Disabling deficit at any NIHSS, no absolute contraindication. Relative contraindications are individualized. BP below 185/110 and glucose checked first. [1]', imaging: 'Non-contrast CT only. Do not wait for CTA, CTP or MRI.', cor: '1 (A)' } },
                        { cells: { window: '0 to 4.5 h, mild non-disabling', who: 'Not recommended (isolated sensory syndrome in many cases). Dual antiplatelet therapy instead. [1][2][3]', imaging: 'Non-contrast CT.', cor: '3: No Benefit (B-R)' } },
                        { cells: { window: '4.5 to 9 h, or wake-up within 9 h of the midpoint of sleep', who: 'Salvageable penumbra on automated perfusion imaging (EXTEND: penumbra to core ratio above 1.2, difference above 10 mL, core under 70 mL). [1][5]', imaging: 'Non-contrast CT, then automated CTP or MR DWI-PWI.', cor: '2a (B-R)' } },
                        { cells: { window: 'Wake-up or unknown onset, within 4.5 h of symptom recognition', who: 'MRI DWI lesion under one third of the MCA territory with no marked FLAIR change (WAKE-UP). [1][6]', imaging: 'MRI DWI-FLAIR.', cor: '2a (B-R)' } },
                        { cells: { window: '4.5 to 24 h with LVO and no EVT access', who: 'LVO with salvageable penumbra when EVT cannot be done in time (TRACE-III, tenecteplase 0.25 mg/kg, maximum 25 mg). Not beneficial when EVT is given (TIMELESS). [1][7][8]', imaging: 'Non-contrast CT, CTA, automated perfusion (ratio above 1.8, mismatch above 15 mL, core under 70 mL).', cor: '2b (B-R)' } },
                        { cells: { window: 'Over 24 h', who: 'No guideline recommendation. [1]', imaging: 'Not applicable.', cor: 'None' } },
                    ],
                },
            },
            {
                heading: 'EVT eligibility (thrombectomy criteria)',
                body: 'EVT needs an occlusion on CTA or MRA. If the patient is also IVT-eligible, give IVT as fast as possible and never delay EVT for it (COR 1, A). [1]',
                comparisonTable: {
                    columns: [
                        { key: 'window', label: 'Window and vessel' },
                        { key: 'who', label: 'Who qualifies' },
                        { key: 'imaging', label: 'Imaging' },
                        { key: 'cor', label: 'COR' },
                    ],
                    rows: [
                        { cells: { window: '0 to 6 h, ICA or M1', who: 'NIHSS 6 or more, pre-stroke mRS 0-1, ASPECTS 3 to 10 (large core included). [1][11][12]', imaging: 'Non-contrast CT plus CTA. No perfusion needed.', cor: '1 (A)' } },
                        { cells: { window: '0 to 6 h, ICA or M1, ASPECTS 0-2', who: 'Selected patients: age under 80, NIHSS 6 or more, mRS 0-1, no significant mass effect. [1][13]', imaging: 'Non-contrast CT plus CTA (LASTE selected most by MRI DWI).', cor: '2a (B-R)' } },
                        { cells: { window: '0 to 6 h, ICA or M1, pre-stroke mRS 2 or 3-4', who: 'NIHSS 6 or more and ASPECTS 6 or more. mRS 2 is reasonable; mRS 3-4 might be reasonable. [1]', imaging: 'Non-contrast CT plus CTA.', cor: '2a (mRS 2), 2b (mRS 3-4); B-NR' } },
                        { cells: { window: '0 to 6 h, dominant proximal M2', who: 'mRS 0-1, NIHSS 6 or more, ASPECTS 6 or more. Dominant means 50% or more of the MCA territory. Benefit uncertain. [1]', imaging: 'Non-contrast CT plus CTA.', cor: '2a (B-NR)' } },
                        { cells: { window: '6 to 24 h, ICA or M1, ASPECTS 6 or more', who: 'NIHSS 6 or more, mRS 0-1. The recommendation is ASPECTS-based; perfusion is not required. [1]', imaging: 'Non-contrast CT plus CTA. CTP or MRI optional, only if immediately available.', cor: '1 (A)' } },
                        { cells: { window: '6 to 24 h, ICA or M1, ASPECTS 3-5', who: 'Selected patients: age under 80, NIHSS 6 or more, mRS 0-1, no significant mass effect. Less generalizable with age 80 or over, renal failure, refractory hypertension (SBP 185 or DBP 110 or more), confounding comorbidity or life expectancy under 3 months. [1][11][12]', imaging: 'Non-contrast CT plus CTA.', cor: '1 (A)' } },
                        { cells: { window: '6 to 24 h, perfusion or DWI-FLAIR selection', who: 'CTP, MRI DWI-FLAIR or MR DWI-PWI with automated software can be useful if immediately available. DEFUSE-3 (6 to 16 h): core under 70 mL, mismatch ratio 1.8 or more, mismatch volume 15 mL or more. [1][10]', imaging: 'Automated CTP or MR perfusion.', cor: '2a (A)' } },
                        { cells: { window: 'Basilar, within 24 h', who: 'mRS 0-1, NIHSS 10 or more, pc-ASPECTS 6 or more. NIHSS 6 to 9 with pc-ASPECTS 6 or more: effectiveness not well established. [1][17][18]', imaging: 'Non-contrast CT plus CTA; pc-ASPECTS (CT or MRI).', cor: '1 (A); NIHSS 6-9: 2b (B-R)' } },
                        { cells: { window: 'Non-dominant or co-dominant M2, distal MCA, ACA, PCA', who: 'Not recommended (ESCAPE-MeVO, DISTAL). A 2026 NEJM medium-vessel trial (NIHSS 6 or more) was positive and post-dates the guideline: discuss with neuro-IR. [1][14][15][16]', imaging: 'CTA.', cor: '3: No Benefit (A)' } },
                    ],
                },
            },
            {
                heading: 'DAWN selection tiers (from secondary reviews)',
                body: '• These numeric tiers were read from two open-access secondary reviews, not from the NEJM paper. Confirm against the DAWN paper before relying on them. [9][22][23]\n• Age 80 or over, NIHSS 10 or more, infarct core under 21 mL.\n• Age under 80, NIHSS 10 or more, infarct core under 31 mL.\n• Age under 80, NIHSS 20 or more, infarct core 31 to under 51 mL.\n• Core measured on DWI-MRI or CTP rCBF under 30%; last known well 6 to 24 h; ICA or proximal MCA occlusion. [1][9]',
            },
            {
                heading: 'DAPT for minor stroke, and antiplatelet when IVT or EVT is not given',
                body: 'Aspirin is not a substitute for IVT or EVT in a patient who qualifies (COR 3: Harm). After IVT, with or without EVT, hold antiplatelets for 24 h and repeat CT or MRI first; early use is uncertain (COR 2b). Do not give IV aspirin within 90 minutes of IVT. [1]',
                comparisonTable: {
                    columns: [
                        { key: 'who', label: 'Patient' },
                        { key: 'rx', label: 'Treatment' },
                        { key: 'cor', label: 'COR' },
                    ],
                    rows: [
                        { cells: { who: 'Minor noncardioembolic stroke (NIHSS 3 or less) or high-risk TIA (ABCD2 4 or more), no IVT', rx: 'DAPT within 24 h of onset: aspirin plus clopidogrel with a clopidogrel loading dose for 21 days, then a single agent. [1][19][20]', cor: '1 (A)' } },
                        { cells: { who: 'NIHSS 5 or less, 24 to 72 h from onset (or NIHSS 4-5 within 24 h), presumed atherosclerotic cause, no IVT', rx: 'DAPT for 21 days, then single antiplatelet (INSPIRES). [1][21]', cor: '2a (B-R)' } },
                        { cells: { who: 'Any ischemic stroke not treated with IVT or EVT and not in the groups above', rx: 'Aspirin within 48 h of onset. [1]', cor: '1 (A)' } },
                    ],
                },
            },
            {
                heading: 'Stroke tPA contraindications: 2026 Table 8, three tiers',
                body: 'Flag for re-check: the Table 8 wording below was read from an image of a pre-print copy of the guideline. Verify against the published table. The older checklist [Thrombolysis Contraindication Checklist](#/info/stroke-contraindications) uses the 2019 list and differs. [1]',
            },
            {
                heading: 'Absolute tPA contraindications: do not give IVT',
                body: '• CT shows clear hypodensity in the region responsible for the symptoms.\n• CT shows acute intracranial hemorrhage.\n• Moderate to severe traumatic brain injury within 14 days (over 30 minutes unconscious and GCS under 13, or hemorrhage, contusion or skull fracture on imaging).\n• Intracranial or spinal surgery within 14 days.\n• Acute spinal cord injury within 3 months.\n• Intra-axial intracranial neoplasm.\n• Infective endocarditis.\n• Severe coagulopathy or thrombocytopenia: platelets under 100,000, INR above 1.7, aPTT above 40 s or PT above 15 s. Without recent warfarin or heparin, treatment can start before results and be stopped if they come back abnormal.\n• Aortic arch dissection, known or suspected.\n• Amyloid-related imaging abnormalities or amyloid immunotherapy: avoid IVT. [1]',
            },
            {
                heading: 'Relative tPA contraindications: individualize, do not auto-stop',
                body: '• Pre-existing disability or frailty.\n• DOAC exposure within 48 h: safety unknown; may be considered after a thorough individual risk-benefit review (timing of last dose, renal function, stroke severity, EVT access, reversal agent and DOAC-specific assay availability).\n• Ischemic stroke within 3 months.\n• Prior intracerebral hemorrhage (amyloid angiopathy higher risk than a modifiable cause).\n• Major non-CNS trauma 14 days to 3 months; major non-CNS surgery within 10 days.\n• GI or GU bleeding within 21 days (consult GI or urology).\n• Intracranial arterial dissection; unruptured untreated intracranial vascular malformation.\n• STEMI within 3 months (cardiology consult); acute pericarditis; left atrial or ventricular thrombus.\n• Systemic active malignancy.\n• Pregnancy or post-partum.\n• Dural puncture within 7 days; non-compressible arterial puncture within 7 days.\n• Moderate to severe TBI 14 days to 3 months; intracranial or spinal surgery 14 days to 3 months (neurosurgery consult). [1]',
            },
            {
                heading: 'Benefit generally greater than risk',
                body: '• Extracranial cervical artery dissection (reasonably safe within 4.5 h).\n• Extra-axial intracranial neoplasm.\n• Angiographic procedural stroke.\n• Unruptured intracranial aneurysm.\n• Remote GI or GU bleeding history that is stable.\n• Remote myocardial infarction.\n• Recreational drug use.\n• Stroke mimic uncertainty.\n• Moyamoya disease. [1]\n\nOther rules: IVT is still recommended on single or dual antiplatelet therapy; do not wait for coagulation or blood counts unless an abnormal result is suspected (COR 2a); check glucose first, and if disabling symptoms persist after correcting glucose, treat (severe glucose abnormality is typically under 50 or over 400 mg/dL). [1]',
            },
            {
                heading: 'BP and tenecteplase weight bands (Table 7)',
                body: '• Before IVT: SBP below 185 and DBP below 110 (COR 1).\n• After IVT: below 180/105 for at least 24 h (COR 1). Neuro and BP checks every 15 min for 2 h, every 30 min for 6 h, then hourly to 24 h.\n• EVT planned without IVT: reasonable to keep 185/110 or below before; 180/105 or below during and 24 h after (COR 2a).\n• Intensive SBP target under 140: not recommended after IVT (COR 3: No Benefit) and harmful after successful EVT (COR 3: Harm). [1]\n• Alteplase 0.9 mg/kg, maximum 90 mg, over 60 min with 10% as a 1-minute bolus. Do not delay for an exact weight. [1]',
                comparisonTable: {
                    columns: [
                        { key: 'weight', label: 'Weight' },
                        { key: 'dose', label: 'Tenecteplase dose' },
                        { key: 'volume', label: 'Volume' },
                    ],
                    rows: [
                        { cells: { weight: 'Under 60 kg', dose: '15 mg', volume: '3 mL' } },
                        { cells: { weight: '60 to under 70 kg', dose: '17.5 mg', volume: '3.5 mL' } },
                        { cells: { weight: '70 to under 80 kg', dose: '20 mg', volume: '4 mL' } },
                        { cells: { weight: '80 to under 90 kg', dose: '22.5 mg', volume: '4.5 mL' } },
                        { cells: { weight: '90 kg or more', dose: '25 mg', volume: '5 mL' } },
                    ],
                },
            },
        ],
        citations: STROKE_RX_REFERENCES,
    },
};
