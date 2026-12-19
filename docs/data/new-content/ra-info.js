import { RA_DRUGS } from './ra-drugs.js';
const nice = 'NICE NG100. https://www.nice.org.uk/guidance/ng100/chapter/Recommendations';
const acr = '2021 ACR treatment guideline. PMC9273041';
const sanjo = 'SANJO guideline. https://jbji.copernicus.org/articles/8/29/2023/';
const overview = 'Merck Manual Professional. Rheumatoid arthritis. https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/joint-disorders/rheumatoid-arthritis-ra';
const pregnancy = 'BSR pregnancy and breastfeeding guideline. PMC10070073';
const references = (sources) => sources.map((text, i) => ({ num: i + 1, text }));
function medicines(advanced) {
    const drugs = RA_DRUGS.filter(d => advanced === (d.route !== 'PO' || d.drugClass === 'JAK inhibitor'));
    return {
        id: advanced ? 'ra-advanced' : 'ra-dmards',
        title: advanced ? 'Biologics and JAK inhibitors' : 'Conventional DMARDs and steroids',
        subtitle: 'Adult RA · verify home therapy · no ED initiation',
        sections: [
            advanced ? {
                heading: 'Serious infection or new organ symptoms',
                body: 'Withhold the next biologic or JAK dose during serious infection and call the prescriber. Verify last infusion, TB and hepatitis B status. Check CBC, renal and hepatic function. Avoid live vaccines during substantial immunosuppression.\n\nUS RA use of the JAK drugs below follows inadequate response or intolerance to TNF blockade. Review thrombosis, smoking, malignancy and cardiovascular history.',
            } : {
                heading: 'What controls disease?',
                body: 'Disease-modifying antirheumatic drugs reduce progression over time. Methotrexate is a usual first choice for moderate or high activity. Hydroxychloroquine may suit low activity. Review disease activity and toxicity with rheumatology before changing therapy.\n\n**Pregnancy** → stop methotrexate or leflunomide exposure and contact obstetrics and rheumatology urgently. Discuss accelerated elimination for leflunomide. Hydroxychloroquine and sulfasalazine with appropriate folate are generally compatible. Avoid reflexively stopping all therapy.',
            },
            ...drugs.map(d => ({
                heading: d.name,
                body: '**' + d.drugClass + '** · ' + d.dosing[0].regimen + '\n\n' + d.cautions[0] + '\n\n' + d.monitoring +
                    '\n\n[Pharmacy details](#/drug/' + d.id + '/rheumatoid-arthritis)',
            })),
            ...advanced ? [] : [{
                    heading: 'Prednisone · symptom bridge only',
                    body: 'Specialist-directed low-dose examples studied in active RA include 5 mg or 10 mg PO once daily. These trial doses do not define an ED burst or taper. Only after excluding infection, agree on total daily dose, duration and return to baseline with the treating team. Do not add this to a home dose. Use the lowest effective dose for the shortest time.\n\nWatch glucose, mood, sleep, BP, GI bleeding and infection. Repeated courses increase fracture and adrenal suppression risk. Never abruptly discontinue chronic steroids.',
                }],
        ],
        citations: references([acr, pregnancy, ...drugs.flatMap(d => d.citations), ...(advanced ? [] : [
                'Active RA randomized trial, prednisone comparator arms. https://pubmed.ncbi.nlm.nih.gov/31168411/',
                'ESE / Endocrine Society. https://academic.oup.com/jcem/article/109/7/1657/7667842',
            ])]),
    };
}
export const RA_PAGES = {
    'ra-dmards': medicines(false),
    'ra-advanced': medicines(true),
    'ra-steps': {
        id: 'ra-steps', title: 'RA · red flags', subtitle: 'First actions before calling this a flare',
        sections: [
            { heading: 'Airway and cord', body: '[Stridor or new hoarseness](#/node/ra-airway) → oxygen, expert airway team and ENT now for stridor. Avoid neck extension.\n\n[New weakness or gait change](#/node/ra-cord) → protect the neck, urgent spine review and MRI for suspected myelopathy.' },
            { heading: 'Infection', body: '[Shock or neutropenic fever](#/node/ra-fever) → immediate sepsis treatment.\n\n[One hot joint](#/node/ra-hot) → aspirate urgently with antibiotics after sampling when stable without sepsis. Never delay antibiotics in sepsis.' },
            { heading: 'Vision, breathing and perfusion', body: '[Deep eye pain or vision loss](#/node/ra-eye) → emergency ophthalmology.\n\n[Hypoxia or chest pain](#/node/ra-chest) → evaluate ACS, PE and infection alongside lung disease.\n\n[Blue digit or foot drop](#/node/ra-vascular) → urgent vascular or neurologic assessment.' },
            { heading: 'Medication error', body: '[Daily methotrexate or mucositis](#/node/ra-mtx) → hold, call Poison Control now and check counts and renal function.' },
        ], citations: references([nice, sanjo, 'Anesthesia in RA. PMC9271718', 'Eye disease. PMC10461883', 'Methotrexate toxicity. PMC6464879', 'Systemic involvement. PMC5642136']),
    },
    'ra-workup': {
        id: 'ra-workup', title: 'Suspected RA', subtitle: 'Choose tests by the clinical question',
        sections: [
            { heading: 'Could this be septic?', body: 'Acutely swollen joint with infection risk → [sample promptly](#/node/ra-hot). Serum markers alone cannot exclude infection. Ask about procedures, implants, skin breaks, sexual exposures and recent antibiotics.' },
            { heading: 'Is there persistent synovitis?', body: 'Map tender and swollen joints separately. Compare wrists, MCPs, PIPs, knees and forefeet. Record morning stiffness, duration, grip and gait. Check tendon excursion and median nerve symptoms. Ask about dry eyes, rash, Raynaud symptoms, oral ulcers, fever and weight loss.' },
            { heading: 'Which blood tests change the plan?', body: 'CBC with differential for anemia, cytopenias and neutropenia. Creatinine and liver tests for drug safety. ESR and CRP support inflammation but may be normal. RF lacks specificity. Anti-CCP is more specific and predicts erosive risk. Neither test establishes a flare.\n\nUrinalysis and microscopy for systemic features. Order infection studies, CK, ANA or complement only when the history or exam suggests an alternative. Check pregnancy status when it changes management.' },
            { heading: 'Imaging and referral', body: 'Ultrasound can identify fluid and guide aspiration. Early films may show only swelling. Later changes include symmetric joint space loss, marginal erosions and periarticular osteopenia. Arrange hand and foot films for persistent synovitis without delaying referral.\n\nACR/EULAR classification weighs joint involvement, serology, acute phase response and duration after confirming unexplained synovitis. It is not an ED exclusion test.' },
        ], citations: references([nice, overview, sanjo, 'ACR/EULAR classification. https://doi.org/10.1136/ard.2010.138461']),
    },
    'ra-patterns': {
        id: 'ra-patterns', title: 'RA patterns and look-alikes', subtitle: 'Phenotypes, overlap syndromes and complications',
        sections: [
            { heading: 'Early or established · seropositive or negative', body: 'Small-joint synovitis often becomes symmetric. RF or anti-CCP positivity supports the diagnosis. Both can be negative. Refer persistent synovitis regardless of markers. Erosions, nodules, ulnar drift, swan-neck or boutonnière deformities suggest established damage. Assess new swelling separately.' },
            { heading: 'One joint or intermittent attacks', body: 'Early RA can involve one or a few joints. First exclude [infection](#/node/ra-hot) and crystals. Palindromic rheumatism causes self-limited attacks with well intervals. Some progress to persistent RA. Document attacks and arrange review.' },
            { heading: 'Older onset', body: 'Acute large-joint or shoulder-girdle disease can resemble polymyalgia rheumatica. Check for peripheral synovitis. Symmetric pitting hand edema suggests RS3PE, a distinct syndrome. New headache, jaw claudication or visual symptoms need immediate giant cell arteritis assessment.' },
            { heading: 'Nodular, pulmonary and overlap patterns', body: 'Extensor surface nodules may accompany seropositive disease. Lung nodules with coal or silica exposure suggest Caplan syndrome. Exclude infection and malignancy. Dry eyes and mouth suggest associated Sjögren disease. Photosensitive rash, cytopenias or active urine sediment prompt lupus or overlap workup.' },
            { heading: 'Severe systemic disease', body: '[Felty syndrome](#/node/ra-fever) → neutropenia with established RA, often splenomegaly. [Vasculitis](#/node/ra-vascular) → painful neuropathy, purpura, ulcers or ischemia. Check for [lung](#/node/ra-chest), [eye](#/node/ra-eye) and [cervical](#/node/ra-cord) involvement.' },
            { heading: 'Separate diagnoses', body: 'Quotidian fever, transient salmon rash and marked systemic inflammation suggest adult-onset Still disease after infection and other mimics are excluded. Juvenile idiopathic arthritis requires a [pediatric pathway](#/tree/pediatric-arthritis). Do not use adult doses.' },
        ], citations: references([nice, overview, 'Early RA. PMC7687323', 'Elderly onset. PMC10608066', 'Pulmonary patterns. PMC9970368', 'RA and Sjögren overlap. PMC5906669', 'Felty syndrome. doi:10.3389/fmed.2023.1238405']),
    },
    'rheumatoid-arthritis-stop': {
        id: 'rheumatoid-arthritis-stop', title: 'Stop · rheumatoid arthritis', subtitle: 'Avoid these errors',
        sections: [
            { heading: 'Do not anchor on a flare', body: '• [Do not clear a hot joint](#/node/ra-tap) with crystals, a low cell count or negative Gram stain.\n\n• [Do not wait for aspiration](#/node/ra-hot) to treat sepsis.\n\n• [Do not add steroids for presumed flare](#/node/ra-flare) while infection remains plausible. Give urgent stress coverage for [suspected adrenal crisis](#/node/ra-other) even with concurrent infection.' },
            { heading: 'Protect organs', body: '• [Do not force neck extension](#/node/ra-cord) with possible instability.\n\n• [Do not dismiss deep eye pain](#/node/ra-eye) as conjunctivitis.\n\n• [Do not attribute hypoxia](#/node/ra-chest) to chronic lung disease without evaluating acute causes.' },
            { heading: 'Prevent medication and referral errors', body: '• [Never give daily methotrexate for RA](#/node/ra-mtx).\n\n• [Never stop chronic steroids abruptly](#/node/ra-other).\n\n• [Do not delay referral](#/node/ra-refer) for negative serology.' },
        ], citations: references([nice, sanjo, 'Anesthesia in RA. PMC9271718', 'Methotrexate toxicity. PMC6464879', 'Eye disease. PMC10461883', 'ESE / Endocrine Society. doi:10.1210/clinem/dgae250']),
    },
};
