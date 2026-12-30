// myMedKitt: Extremity Pain (No Injury) Hub info page: Stop.
// Citation numbers match EXTREMITY_PAIN_HUB_CITATIONS.
// A copy of EXTREMITY_PAIN_HUB_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/cchub4-info-citations.test.ts fails if the two lists differ.
const EXTREMITY_PAIN_HUB_CITATIONS = [
    { "num": 1, "text": "British Orthopaedic Association. BOASt: Diagnosis and Management of Compartment Syndrome of the Extremities (updated July 2025). https://www.boa.ac.uk/resource/boast-10-pdf.html" },
    { "num": 2, "text": "Ulmer T. The clinical diagnosis of compartment syndrome of the lower leg: are clinical findings predictive of the disorder? J Orthop Trauma. 2002;16(8):572-577." },
    { "num": 3, "text": "Fernando SM, Tran A, Cheng W, et al. Necrotizing soft tissue infection: diagnostic accuracy of physical examination, imaging, and LRINEC score: a systematic review and meta-analysis. Ann Surg. 2019;269(1):58-65." },
    { "num": 4, "text": "Ravn C, Neyt J, Benito N, et al. Guideline for management of septic arthritis in native joints (SANJO). J Bone Jt Infect. 2023;8(1):29-37. doi:10.5194/jbji-8-29-2023" },
    { "num": 5, "text": "National Institute for Health and Care Excellence. Venous thromboembolic diseases: diagnosis, management and thrombophilia testing (NG158). https://www.nice.org.uk/guidance/ng158" },
    { "num": 6, "text": "Wells PS, Anderson DR, Rodger M, et al. Evaluation of D-dimer in the diagnosis of suspected deep-vein thrombosis. N Engl J Med. 2003;349(13):1227-1235." },
    { "num": 7, "text": "Swap CJ, Nagurney JT. Value and limitations of chest pain history in the evaluation of patients with suspected acute coronary syndromes. JAMA. 2005;294(20):2623-2629." },
    { "num": 8, "text": "Isselbacher EM, Preventza O, Hamilton Black J 3rd, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334-e482. doi:10.1161/CIR.0000000000001106" },
    { "num": 9, "text": "Davis DP, Wold RM, Patel RJ, et al. The clinical presentation and impact of diagnostic delays on emergency department patients with spinal epidural abscess. J Emerg Med. 2004;26(3):285-291." },
    { "num": 10, "text": "Davis DP, Salazar A, Chan TC, Vilke GM. Prospective evaluation of a clinical decision guideline to diagnose spinal epidural abscess in patients who present to the emergency department with spine pain. J Neurosurg Spine. 2011;14(6):765-770." },
    { "num": 11, "text": "Expert Panel on Musculoskeletal Imaging; Morrison WB, Deely D, Fox MG, et al. ACR Appropriateness Criteria: Stress (Fatigue-Insufficiency) Fracture Including Sacrum, 2024 Update. J Am Coll Radiol. 2024;21(11S):S490-S503." },
    { "num": 12, "text": "Sode J, Obel N, Hallas J, Lassen A. Use of fluroquinolone and risk of Achilles tendon rupture: a population-based cohort study. Eur J Clin Pharmacol. 2007;63(5):499-503." },
    { "num": 13, "text": "Dinh MT, Abad CL, Safdar N. Diagnostic accuracy of the physical examination and imaging tests for osteomyelitis underlying diabetic foot ulcers: meta-analysis. Clin Infect Dis. 2008;47(4):519-527." },
    { "num": 14, "text": "Rutherford RB, Baker JD, Ernst C, et al. Recommended standards for reports dealing with lower extremity ischemia: revised version. J Vasc Surg. 1997;26(3):517-538." },
    { "num": 15, "text": "Jones OY, Spencer CH, Bowyer SL, et al. A multicenter case-control study on predictive factors distinguishing childhood leukemia from juvenile rheumatoid arthritis. Pediatrics. 2006;117(5):e840-e844." },
    { "num": 16, "text": "NHS. Symptoms of ectopic pregnancy. https://www.nhs.uk/conditions/ectopic-pregnancy/symptoms/" },
    { "num": 17, "text": "Chinsakchai K, Ten Duis K, Moll FL, de Borst GJ. Trends in management of phlegmasia cerulea dolens. Vasc Endovascular Surg. 2011;45(1):5-14. PMID: 21193462." },
    { "num": 18, "text": "Alheti OTA. Asymptomatic Charcot foot in longstanding diabetes. Surg Pract Sci. 2026;26:100356. doi:10.1016/j.sipas.2026.100356" },
    { "num": 19, "text": "Dasgupta B, Cimmino MA, Maradit-Kremers H, et al. 2012 provisional classification criteria for polymyalgia rheumatica: a EULAR/ACR collaborative initiative. Ann Rheum Dis. 2012;71(4):484-492. PMID: 22388996." },
    { "num": 20, "text": "Lavonas EJ, Ruha AM, Banner W, et al. Unified treatment algorithm for the management of crotaline snakebite in the United States: results of an evidence-informed consensus workshop. BMC Emerg Med. 2011;11:2. PMID: 21291549." },
    { "num": 21, "text": "Kontos MC, de Lemos JA, Deitelzweig SB, et al. 2022 ACC Expert Consensus Decision Pathway on the Evaluation and Disposition of Acute Chest Pain in the Emergency Department. J Am Coll Cardiol. 2022;80(20):1925-1960. PMID: 36241466." },
    { "num": 22, "text": "National Institute for Health and Care Excellence. Suspected sepsis in people aged 16 or over: recognition, assessment and early management (NG253). 2025, updated 2026. https://www.nice.org.uk/guidance/ng253" },
    { "num": 23, "text": "Sartelli M, Guirao X, Hardcastle TC, et al. 2018 WSES/SIS-E consensus conference: recommendations for the management of skin and soft-tissue infections. World J Emerg Surg. 2018;13:58." },
    { "num": 24, "text": "Simonart T, Simonart JM, Derdelinckx I, et al. Value of standard laboratory tests for the early recognition of group A beta-hemolytic streptococcal necrotizing fasciitis. Clin Infect Dis. 2001;32(1):E9-E12. PMID: 11202110." },
    { "num": 25, "text": "Gornik HL, Aronow HD, Goodney PP, et al. 2024 ACC/AHA/AACVPR/APMA/ABC/SCAI/SVM/SVN/SVS/SIR/VESS Guideline for the Management of Lower Extremity Peripheral Artery Disease. Circulation. 2024;149(24):e1313-e1410. doi:10.1161/CIR.0000000000001251" },
];
const pick = (...nums) => EXTREMITY_PAIN_HUB_CITATIONS.filter((c) => nums.includes(c.num));
export const EXTREMITY_PAIN_HUB_INFO_PAGES = {
    'limb-stop': {
        id: 'limb-stop',
        title: 'Limb Pain: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '🛑 Do NOT wait for a lost pulse to suspect compartment syndrome', body: 'Pain out of proportion and pain on passive stretch are the key findings. Measure pressure when the exam is unclear. [1][2] [Compartment syndrome](#/node/limb-compartment)' },
            { heading: '🛑 Do NOT use a normal CT or a low LRINEC score to exclude necrotizing infection', body: 'LRINEC of 6 or more was only 68% sensitive and CT 88.5%. High suspicion means early surgical consultation. [3] [Infection or clot](#/node/limb-infection)' },
            { heading: '🛑 Do NOT give antibiotics before tapping a suspected septic joint in a stable patient', body: 'Aspirate and draw blood cultures first. In sepsis or septic shock, give antibiotics as soon as possible. [4] [Infection or clot](#/node/limb-infection)' },
            { heading: '🛑 Do NOT call arm pain musculoskeletal without thinking of the heart and aorta', body: 'Pain spreading to the arms raises the chance of acute coronary syndrome. A pulse deficit with abrupt pain points to dissection. ST elevation, or an equivalent: call the cath lab now and open [STEMI](#/tree/stemi); otherwise [NSTEMI](#/tree/nstemi). [7][8][21] [Arm pain with chest or back symptoms](#/node/limb-chest)' },
            { heading: '🛑 Do NOT wait for fever and weakness to suspect an epidural abscess', body: 'Spine pain, fever and deficit together were present in only 13% at the first visit. Use risk factors, ESR, CRP and MRI. [9][10] [Weakness or nerve pain](#/node/limb-nerve)' },
            { heading: '🛑 Do NOT accept a normal film as the end of persistent bone pain', body: 'Early stress fracture and osteomyelitis can be missed on plain films. Get MRI. [11][13] [Workup](#/node/limb-workup)' },
            { heading: '🛑 Do NOT call it growing pains with fever, a limp, night pain that wakes with pallor, or abnormal counts', body: 'Leukemia can present as limb pain with no blasts on the smear. [15] [Child with limb pain](#/node/limb-child)' },
        ],
        citations: pick(1, 2, 3, 4, 7, 8, 9, 10, 11, 13, 15, 21),
    },
};
