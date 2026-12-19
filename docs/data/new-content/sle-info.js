import { SLE_DRUGS, SLE_SOURCES } from './sle-drugs.js';
function sheet(id, title, subtitle, rows, refs) {
    return { id, title, subtitle, sections: rows.map(([heading, body]) => ({ heading, body })),
        citations: refs.map((n, index) => ({ num: index + 1, text: SLE_SOURCES[n - 1] })) };
}
export const SLE_PAGES = {
    'sle-steps': sheet('sle-steps', 'Lupus workup', 'Identify infection and organ injury in parallel', [
        ['Immediate threats', 'Shock, respiratory failure, acute confusion or rapidly progressive illness → [resuscitate](#/node/sle-unstable). Check temperature, BP, oxygenation, glucose and perfusion. Ask about pregnancy, prior nephritis, clot history, steroid interruption and recent immune therapy.'],
        ['Suspected systemic activity', 'CBC with differential and platelets, creatinine and electrolytes, liver tests, albumin, urinalysis with microscopy and urine protein/creatinine ratio. Compare prior values. Obtain pregnancy testing when relevant. Add ESR, CRP, C3, C4 and anti-dsDNA for activity assessment. Do not wait for send-outs to make urgent decisions.'],
        ['Fever or deterioration', 'Obtain cultures and lactate when sepsis is possible. Look for pulmonary, urinary, skin, catheter, joint and CNS sources. Start time-critical antimicrobials without waiting for samples if collection would delay treatment. [Infection pathway](#/node/sle-fever)'],
        ['Interpreting discordant results', 'ESR can rise with either process. CRP can rise with infection or inflammatory serositis. Falling complement with rising anti-dsDNA supports activity but may precede symptoms. Compare personal trends, urine sediment and clinical findings. No single marker clears infection or justifies a steroid increase.'],
        ['Test the affected organ', '[Kidney](#/node/sle-renal) · [Chest](#/node/sle-chest) · [Brain and spinal cord](#/node/sle-neuro) · [Blood counts](#/node/sle-blood) · [Abdomen](#/node/sle-abdomen) · [New SLE](#/info/sle-new)'],
    ], [1, 2, 3, 4, 5, 6, 11]),
    'sle-new': sheet('sle-new', 'Could this be the first presentation?', 'Look for a pattern across organ systems', [
        ['Clinical clues', 'Photosensitive malar or other inflammatory rash, painless oral ulcers, nonscarring alopecia, inflammatory joint symptoms, unexplained cytopenias, serositis or glomerular urine abnormalities. Ask about thrombosis, pregnancy morbidity and medications associated with drug-induced lupus.'],
        ['Focused serology', 'Order ANA when there is a compatible syndrome. A positive ANA alone is common and nonspecific. Consider anti-dsDNA, anti-Sm, complement, urine evaluation and targeted antiphospholipid testing. ANA is not a flare marker. EULAR/ACR classification criteria support research classification and cannot independently exclude a clinical diagnosis.'],
        ['Look beyond lupus', 'Consider viral illness, endocarditis, drug reactions, malignancy, [rheumatoid arthritis](#/tree/rheumatoid-arthritis), vasculitis and microangiopathy. Kidney, pulmonary or CNS injury warrants urgent organ-directed management before a definitive label. Ensure the follow-up clinician receives the results.'],
    ], [1, 2, 3, 5, 23]),
    'sle-kidney': sheet('sle-kidney', 'Nephritis and biopsy', 'Consult early · do not infer biopsy class from urine alone', [
        ['Read the units', 'A UPCR of 0.5 g/g equals 500 mg/g. ACR conditionally recommends biopsy for proteinuria above 0.5 g/g or impaired kidney function without another explanation. Active casts or an evolving nephritic picture require review even below this threshold. This is not a discharge rule.'],
        ['Which pattern?', 'Class I–II are mesangial patterns. Classes III–IV are focal or diffuse proliferative disease. Class V is membranous and can cause marked protein loss with preserved filtration. Mixed classes occur. Class VI reflects advanced sclerosis. Only histology defines class, activity and chronic damage.'],
        ['While awaiting biopsy', 'Call nephrology and rheumatology now for active disease. Assess infection, pregnancy, BP, platelets and anticoagulation. Arrange prompt glucocorticoids when active nephritis is suspected. [Severe disease](#/info/sle-rescue) · [Urgent renal care](#/node/sle-renal-urgent)'],
        ['Understand the home regimen', 'For active proliferative disease, ACR favors combination therapy. Examples include glucocorticoids with mycophenolate plus belimumab or a calcineurin inhibitor, or low-dose cyclophosphamide plus belimumab. Kidney function, infection, pregnancy and biopsy class govern selection. These are specialist regimens. [Drug details](#/info/sle-drugs)'],
        ['After IV pulses', 'ACR lower-dose approach for selected active nephritis → [prednisone](#/drug/prednisone-sle/lupus-nephritis) 0.5 mg/kg PO daily, maximum 40 mg/day, with a supervised taper toward 5 mg/day or less by 6 months. Do not use for an undifferentiated flare.'],
    ], [3, 4, 11, 12]),
    'sle-rescue': sheet('sle-rescue', 'Organ-threatening inflammatory SLE', 'Urgent multidisciplinary treatment · adult reference', [
        ['Start parallel care', 'For suspected infection obtain cultures promptly and treat sepsis immediately. Call ICU, rheumatology and the relevant organ specialist now. Consider thrombosis, drug toxicity and bleeding. Do not let serologies or pending cultures postpone lifesaving treatment.'],
        ['Pulse glucocorticoids', 'For organ- or life-threatening disease attributed to active SLE, ACR conditionally favors [methylprednisolone sodium succinate](#/drug/methylprednisolone-sle/severe-sle) **250–1,000 mg IV daily for 1–3 days** followed by oral taper. Select dose and additional therapy by syndrome with specialists. Use a monitored infusion, never rapid push. Check glucose, BP, rhythm, mental status and infection.'],
        ['Additional treatment depends on the cause', 'Severe inflammatory myelitis or myocarditis often requires additional immunosuppression. In life-threatening lupus vasculitis such as alveolar hemorrhage or mesenteric vasculitis, ACR conditionally supports adding plasma exchange and/or IVIG to glucocorticoids and immunosuppression. Evidence is limited. Distinguish TTP, APS and infection urgently.'],
        ['Avoid a dosing error', 'The Euro-Lupus cyclophosphamide schedule in Pharmacy is a kidney regimen. Do not extrapolate it to neurologic or pulmonary emergencies. Check the drug, route, dose and time already given. An IV pulse may already provide stress coverage. Avoid duplicate dosing. For suspected [adrenal crisis](#/tree/adrenal-insufficiency) with inadequate or uncertain coverage give immediate parenteral stress therapy and IV fluids.'],
    ], [1, 2, 3, 6, 7, 9, 10, 13, 15, 20]),
    'sle-serositis': sheet('sle-serositis', 'Pleuritis and pericarditis', 'Exclude organ threats before anti-inflammatory treatment', [
        ['First exclude danger', 'Check ECG, troponin, oxygenation, chest imaging and echo as indicated. [Tamponade or myocardial injury](#/node/sle-heart), [pulmonary bleeding](#/node/sle-lung), PE, ACS and infection require separate treatment. Admit high-risk pericarditis including patients with immunosuppression, fever, large effusion, anticoagulation or myocardial injury.'],
        ['Confirmed uncomplicated first pericarditis', 'ESC example for a selected nonpregnant adult with normal renal and hepatic function, no interactions and low bleeding risk. [Ibuprofen](#/drug/ibuprofen-sle/acute-pericarditis) **600 mg PO every 8 hours** with gastroprotection for up to 2 weeks, then clinical review and taper. Avoid NSAIDs with nephritis, AKI, anticoagulation, ulcer bleeding or heart failure.'],
        ['Colchicine for pericarditis', 'ESC 0.5 mg formulation for a first episode. Below 70 kg give [colchicine](#/drug/colchicine-sle/acute-pericarditis) **0.5 mg PO daily**. At or above 70 kg give **0.5 mg PO twice daily**. Continue 3 months. Confirm local tablet strength. Diarrhea, myopathy and cytopenias can signal toxicity.'],
        ['Interaction check', 'Do not combine colchicine with strong CYP3A4 or P-gp inhibitors in renal or hepatic impairment. Review macrolides, azoles, transplant drugs and statins with pharmacy. Do not rely on a blanket dose reduction.'],
        ['Isolated pleuritis', 'Do not automatically apply a 3-month pericarditis course to isolated pleuritic pain. Assess the cause of any effusion. Select anti-inflammatory therapy with rheumatology and reassess early if symptoms persist.'],
    ], [1, 7, 8, 21, 24]),
    'sle-aps': sheet('sle-aps', 'APS and pregnancy', 'Thrombosis and obstetric emergencies', [
        ['Acute clot or multiorgan ischemia', 'Activate the appropriate emergency pathway. [Catastrophic APS](#/node/sle-clot) can mimic DIC, TTP or a severe flare. Assess for active bleeding before anticoagulation. Treat triggers and do not wait for serologic confirmation.'],
        ['Antiphospholipid tests', '[Full clot and pregnancy pathway](#/tree/antiphospholipid-syndrome). Lupus anticoagulant, anticardiolipin IgG/IgM and anti-beta-2 glycoprotein I IgG/IgM. Anticoagulants may distort lupus anticoagulant testing. A single positive result cannot establish APS. Arrange repeat testing at least 12 weeks later to document persistence.'],
        ['Pregnant or postpartum', '[Urgent maternal assessment](#/node/sle-ob). New hypertension and proteinuria after 20 weeks or postpartum can reflect preeclampsia. Active sediment, falling complement or rising anti-dsDNA support nephritis. Complement normally rises during pregnancy, so compare with baseline. Both disorders can coexist.'],
        ['Medication exposures', 'Continue established hydroxychloroquine unless contraindicated. Mycophenolate and methotrexate exposure require immediate specialist contact to stop and replace contraindicated therapy safely. Review cyclophosphamide and anticoagulants urgently. Avoid unsupervised NSAIDs or steroid changes. Coordinate obstetrics, rheumatology and nephrology.'],
    ], [3, 10, 11, 12, 17, 18]),
    'sle-drugs': {
        id: 'sle-drugs', title: 'Lupus medications', subtitle: 'Adult doses · match the indication and last dose',
        sections: [
            { heading: 'Before changing therapy', body: 'Verify infection, pregnancy, kidney function, interactions and the next planned dose. Do not initiate long-term immunosuppression from this list. [Suspected toxicity or severe rash](#/node/sle-toxicity) [Severe disease](#/info/sle-rescue) · [Pericarditis](#/info/sle-serositis)' },
            ...SLE_DRUGS.map(d => ({
                heading: d.name,
                body: d.dosing[0].regimen + '\n\n' + d.cautions[0] + '\n\n' + d.monitoring +
                    '\n\n[Pharmacy details](#/drug/' + d.id + '/' + d.dosing[0].indication.split(' · ')[0].toLowerCase().replace(/ /g, '-') + ')',
            })),
        ],
        citations: [...new Set(SLE_DRUGS.flatMap(d => d.citations))].map((text, i) => ({ num: i + 1, text })),
    },
    'systemic-lupus-erythematosus-stop': sheet('systemic-lupus-erythematosus-stop', 'Stop · lupus', 'Avoid these errors', [
        ['Infection and steroids', '• [Do not assume fever is a flare](#/node/sle-fever).\n• [Do not wait for serology to treat sepsis](#/node/sle-infection).\n• [Do not abruptly stop chronic steroids](#/node/sle-unstable).'],
        ['Organ injury', '• [Do not clear nephritis with normal creatinine](#/node/sle-renal).\n• [Do not call every pleuritic pain serositis](#/node/sle-chest).\n• [Do not require hemoptysis for alveolar hemorrhage](#/node/sle-lung).'],
        ['Time-sensitive alternatives', '• [Do not wait for ADAMTS13 to treat likely TTP](#/node/sle-blood).\n• [Do not assume new psychosis is inflammatory](#/node/sle-neuro).\n• [Do not choose between preeclampsia and nephritis prematurely](#/node/sle-ob).'],
    ], [1, 3, 5, 6, 7, 9, 11, 12, 13, 15]),
};
