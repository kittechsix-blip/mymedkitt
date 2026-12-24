// MedKitt: Lung Cancer and Lung Nodule
// 4 modules: Danger → Workup → Plan → Disposition
// Heavy bleeding stays in massive-hemoptysis; SVC, cord and calcium in oncological-emergencies; sodium in sodium.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const LUNG_MASS_CRITICAL_ACTIONS = [
  { text: 'Look for bleeding, airway, SVC, cord, sodium, calcium and brain spread', nodeId: 'lmass-emergency' },
  { text: 'Contrast CT of chest, liver, adrenals and lower neck before biopsy', nodeId: 'lmass-workup' },
  { text: 'Check the Fleischner exclusions before using the nodule table', nodeId: 'lmass-nodule' },
  { text: 'Name who orders the next test and tell the patient', nodeId: 'lmass-arrange' },
];

export const LUNG_MASS_NODES: DecisionNode[] = [
  {
    id: 'lmass-start',
    type: 'info',
    module: 1,
    title: 'Lung Cancer and Lung Nodule',
    body: '[Lung Cancer & Lung Nodule Steps Summary](#/info/lung-mass-steps)\n\n**Act now**\n\n• Vital signs, oxygen saturation, work of breathing, voice and stridor\n• Coughing up more than streaks of blood: [Massive Hemoptysis](#/tree/massive-hemoptysis)\n• New leg weakness, numbness or bladder change: [Spinal cord compression](#/tree/oncological-emergencies/node/onc-mscc-recognize)\n• Fever, night sweats or TB exposure: isolate and see [Tuberculosis](#/tree/tuberculosis)\n\nTwo different patients use this consult: one with symptoms or a mass, and one with a small nodule found by chance on CT.',
    citation: [1],
    next: 'lmass-emergency',
    summary: 'Rule out the emergencies first, then sort mass from nodule',
    safetyLevel: 'warning',
  },
  {
    id: 'lmass-emergency',
    type: 'info',
    module: 1,
    title: 'Emergencies',
    body: '| Look for | Go to |\n|---|---|\n| Heavy bleeding | [Massive Hemoptysis](#/tree/massive-hemoptysis) |\n| Stridor, one-sided wheeze, lung collapse | Airway plan below |\n| Face or arm swelling, distended neck veins | [SVC syndrome](#/tree/oncological-emergencies/node/onc-svc-recognize) |\n| Back pain with weakness or numbness | [Cord compression](#/tree/oncological-emergencies/node/onc-mscc-recognize) |\n| Confusion, constipation, dehydration | [High calcium](#/tree/oncological-emergencies/node/onc-hyperca-recognize) |\n| Confusion or seizure with low sodium | [Sodium](#/tree/sodium) |\n| New headache, seizure or focal deficit | Brain CT or MRI now |\n\n**Blocked central airway**\n\n• Keep the patient upright. Call the most experienced airway operator and thoracic surgery or interventional pulmonology early\n• Therapeutic bronchoscopy, including rigid bronchoscopy under general anesthesia, debulking and stents, can relieve it. Transfer if your hospital cannot do this [11]',
    citation: [2, 11],
    next: 'lmass-route',
    summary: 'Any of these changes the plan today',
    safetyLevel: 'critical',
  },
  {
    id: 'lmass-route',
    type: 'question',
    module: 2,
    title: 'What did you find?',
    body: 'A lung nodule is a rounded opacity up to 3 cm. Anything larger is a mass, and is cancer until proven otherwise. [7]',
    citation: [7],
    options: [
      { label: 'An emergency from the list', next: 'lmass-admit', urgency: 'critical' },
      { label: 'Mass, or symptoms that suggest cancer', next: 'lmass-workup', urgency: 'urgent' },
      { label: 'Nodule up to 3 cm found by chance', next: 'lmass-nodule' },
    ],
    summary: 'Over 3 cm is a mass; up to 3 cm is a nodule',
  },
  {
    id: 'lmass-workup',
    type: 'info',
    module: 2,
    title: 'What to Order Today',
    body: '**When to think of it** (age 40 and over) [1]\n\n• Unexplained cough, fatigue, shortness of breath, chest pain, weight loss or appetite loss: urgent chest X-ray for two or more, or one in anyone who has ever smoked\n• Also consider a film for recurrent chest infection, clubbing, neck or supraclavicular nodes, or a high platelet count\n• A suspicious chest X-ray, or unexplained hemoptysis: refer on the suspected cancer pathway\n\n**Today**\n\n1. History and exam, including weight loss, bone pain and headache [2]\n2. Blood count, electrolytes, calcium and liver tests [2]\n3. Contrast CT of the chest that includes the liver, adrenals and lower neck, before any biopsy. Use contrast with care in kidney disease [4]\n4. Imaging of any site with symptoms, such as brain or bone [2]\n\n**Later, with the specialist:** lung function, PET/CT and tissue. Biopsy choice depends on where the lesion is and on staging, so do not send sputum or order a biopsy without that plan [3][4]',
    citation: [1, 2, 3, 4],
    next: 'lmass-refer',
    summary: 'CT with contrast, blood count, chemistry and calcium',
  },
  {
    id: 'lmass-nodule',
    type: 'info',
    module: 2,
    title: 'Incidental Nodule Follow-Up',
    body: '**The table does NOT apply** to lung cancer screening, immunosuppression or a known primary cancer [6], or to patients under 35 [8]\n\nOpen [Nodule Follow-Up](#/calculator/fleischner-nodule). Size is the average of the long and short axes. [6]\n\n**Solid** [5][6]\n\n| Nodule | Under 6 mm | 6 to 8 mm | Over 8 mm |\n|---|---|---|---|\n| Single, low risk | None | CT 6-12 mo, consider 18-24 mo | Consider CT 3 mo, PET/CT or biopsy |\n| Single, high risk | Optional CT 12 mo | CT 6-12 mo, then 18-24 mo | Consider CT 3 mo, PET/CT or biopsy |\n| Multiple, low risk | None | CT 3-6 mo, consider 18-24 mo | CT 3-6 mo, consider 18-24 mo |\n| Multiple, high risk | Optional CT 12 mo | CT 3-6 mo, then 18-24 mo | CT 3-6 mo, then 18-24 mo |\n\n**Subsolid** [5][6]\n\n| Nodule | Under 6 mm | 6 mm or more |\n|---|---|---|\n| Single ground glass | None | CT 6-12 mo, then every 2 yr to 5 yr |\n| Single part solid | None | CT 3-6 mo; solid under 6 mm: yearly to 5 yr |\n| Multiple | CT 3-6 mo, consider 2 and 4 yr | CT 3-6 mo, then by the worst nodule |\n\nA persistent part-solid nodule with a solid part of 6 mm or more is highly suspicious: refer. [6]\n\n**High risk** features: older age, heavy smoking, irregular or spiculated edge, upper lobe. [7]',
    citation: [5, 6, 7, 8],
    next: 'lmass-arrange',
    summary: 'Check the exclusions, then follow by size, number and risk',
  },
  {
    id: 'lmass-refer',
    type: 'info',
    module: 3,
    title: 'Refer and Arrange',
    body: '• Suspicious imaging: refer now on your suspected cancer pathway to the lung nodule or lung cancer clinic [1]\n• Lung cancer care is planned by a team: pulmonology, thoracic surgery, oncology, radiation oncology [2]\n• Timely care is the goal. Book the appointment before the patient leaves if you can [2]\n• Send the CT report, the images and a working phone number\n• Current smoker: advise stopping and offer help\n• Severe symptoms, no safe way to get the workup, or cannot manage at home: admit',
    citation: [1, 2],
    next: 'lmass-tell',
    summary: 'Refer now, with a named clinic and a date',
  },
  {
    id: 'lmass-tell',
    type: 'info',
    module: 3,
    title: 'Telling the Patient',
    body: 'Say what the scan shows and what is not yet known. Do not call it cancer before there is tissue, and do not call it nothing.\n\n**SPIKES, six steps** [10]\n\n1. Setting: sit down, private, the person they want present\n2. Perception: ask what they already understand\n3. Invitation: ask how much they want to know\n4. Knowledge: say it in plain words, a little at a time\n5. Emotions: stop and respond to what they feel\n6. Strategy and summary: what happens next, and when\n\nUse a qualified interpreter, not family, when you do not share a language.',
    citation: [10],
    next: 'lmass-outpatient',
    summary: 'Plain words, what is unknown, and the next step',
  },
  {
    id: 'lmass-arrange',
    type: 'info',
    module: 3,
    title: 'Make the Follow-Up Happen',
    body: 'Nodule follow-up is often missed. In one health system about 3 in 10 patients who needed follow-up imaging had none even with structured radiology advice, and emergency patients were at higher risk. [9]\n\n1. Tell the patient they have a nodule, its size, and that most need only a repeat scan\n2. Write the interval and the next test in the discharge papers\n3. Name who will order it: primary care or a nodule clinic. Send them the report\n4. No primary care: book one, or enter the patient in your department follow-up list\n5. Document that you told them\n\n**Return** for coughing blood, new shortness of breath, chest pain, weight loss or a hoarse voice.',
    citation: [9],
    next: 'lmass-nodule-dc',
    summary: 'Tell the patient and name who orders the next CT',
  },
  {
    id: 'lmass-admit',
    type: 'result',
    module: 4,
    title: 'Admit for an Emergency',
    body: '• Treat the emergency in its own consult: [Massive Hemoptysis](#/tree/massive-hemoptysis), [Oncologic Emergencies](#/tree/oncological-emergencies), [Sodium](#/tree/sodium)\n• Ask oncology and pulmonology to plan tissue diagnosis during the stay\n• Once stable, get the [staging CT](#/node/lmass-workup)',
    recommendation: 'Treat the emergency now and admit.',
    citation: [2, 11],
    confidence: 'recommended',
    safetyLevel: 'critical',
  },
  {
    id: 'lmass-outpatient',
    type: 'result',
    module: 4,
    title: 'Discharge with Urgent Referral',
    body: '**Only if all are true**\n\n• No emergency, stable oxygen level, pain controlled\n• Calcium and sodium acceptable\n• Referral made, with a named clinic and a way to reach the patient\n• Patient knows what was found\n\n**Return** for coughing blood, trouble breathing, face swelling, new weakness, seizure or confusion.',
    recommendation: 'Discharge with an urgent suspected lung cancer referral and clear return precautions.',
    citation: [1, 2],
    confidence: 'recommended',
  },
  {
    id: 'lmass-nodule-dc',
    type: 'result',
    module: 4,
    title: 'Discharge with Nodule Follow-Up',
    body: '• Nodule needs no follow-up: say so in the record and why\n• Nodule needs a scan: interval written, person responsible named, patient told\n• Outside the table (screening, cancer, immunosuppression, under 35): the treating specialist sets the plan [6][8]',
    recommendation: 'Discharge with the follow-up interval written down and a named clinician who will order it.',
    citation: [5, 6, 8, 9],
    confidence: 'recommended',
  },
];

export const LUNG_MASS_NODE_COUNT = LUNG_MASS_NODES.length;

export const LUNG_MASS_MODULE_LABELS = ['Danger', 'Workup', 'Plan', 'Disposition'];

export const LUNG_MASS_CITATIONS: Citation[] = [
  { num: 1, text: 'National Institute for Health and Care Excellence. Suspected cancer: recognition and referral. NG12, lung cancer recommendations. https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer' },
  { num: 2, text: 'Ost DE, Jim Yeung SC, Tanoue LT, Gould MK. Clinical and organizational factors in the initial evaluation of patients with lung cancer: ACCP evidence-based clinical practice guidelines, 3rd ed. Chest. 2013;143(5 Suppl):e121S-e141S. https://pubmed.ncbi.nlm.nih.gov/23649435/' },
  { num: 3, text: 'Rivera MP, Mehta AC, Wahidi MM. Establishing the diagnosis of lung cancer: ACCP evidence-based clinical practice guidelines, 3rd ed. Chest. 2013;143(5 Suppl):e142S-e165S. https://pubmed.ncbi.nlm.nih.gov/23649436/' },
  { num: 4, text: 'National Institute for Health and Care Excellence. Lung cancer: diagnosis and management. NG122. https://www.nice.org.uk/guidance/ng122/chapter/Diagnosis-and-staging' },
  { num: 5, text: 'MacMahon H, Naidich DP, Goo JM, et al. Guidelines for management of incidental pulmonary nodules detected on CT images: from the Fleischner Society 2017. Radiology. 2017;284(1):228-243. https://pubmed.ncbi.nlm.nih.gov/28240562/' },
  { num: 6, text: 'Masci GM, Giuliani L, Romiti R, et al. Incidental pulmonary findings on CT in daily practice: the nodule and the interstitial lung abnormalities. Radiol Med. 2026;131(3):440-457 (Table 2, Fleischner 2017, adapted with permission). https://pmc.ncbi.nlm.nih.gov/articles/PMC12982265/' },
  { num: 7, text: 'Loverdos K, Fotiadis A, Kontogianni C, et al. Lung nodules: a comprehensive review on current approach and management. Ann Thorac Med. 2019;14(4):226-238. https://pmc.ncbi.nlm.nih.gov/articles/PMC6784443/' },
  { num: 8, text: 'Ye Z, Li L, Zhang M, et al. Pulmonary nodules: classification, biomarkers, signaling pathways, diseases, early diagnosis and management. Signal Transduct Target Ther. 2026;11. https://pmc.ncbi.nlm.nih.gov/articles/PMC13661900/' },
  { num: 9, text: 'Bagga B, Fansiwala K, Thomas S, et al. Outcomes of incidental lung nodules with structured recommendations and electronic tracking. J Am Coll Radiol. 2022;19(3):407-414. https://pubmed.ncbi.nlm.nih.gov/34896068/' },
  { num: 10, text: 'Baile WF, Buckman R, Lenzi R, et al. SPIKES: a six-step protocol for delivering bad news: application to the patient with cancer. Oncologist. 2000;5(4):302-311. https://academic.oup.com/oncolo/article/5/4/302/6386019' },
  { num: 11, text: 'Mahmood K, Frazer-Green L, Gonzalez AV, et al. Management of central airway obstruction: an American College of Chest Physicians clinical practice guideline. Chest. 2025;167(1):283-295. https://pubmed.ncbi.nlm.nih.gov/39029785/' },
];
