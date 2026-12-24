// myMedKitt: Bone metastasis and pathologic fracture
// 4 modules: Danger → Films → Risk → Disposition
// Cord compression stays in oncological-emergencies; calcium treatment in calcium-disorders; broken hip in hip-fracture.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const BONE_METASTASIS_CRITICAL_ACTIONS = [
  { text: 'Weakness, numbness or bladder change with back pain: treat as cord compression', nodeId: 'bmet-start' },
  { text: 'No known cancer or a single lesion: no fixation before the biopsy plan', nodeId: 'bmet-unknown' },
  { text: 'Score every long-bone lesion with Mirels before radiation', nodeId: 'bmet-risk' },
  { text: 'Check serum calcium', nodeId: 'bmet-films' },
];

export const BONE_METASTASIS_NODES: DecisionNode[] = [
  {
    id: 'bmet-start',
    type: 'info',
    module: 1,
    title: 'Bone Metastasis',
    body: '[Bone Metastasis & Pathologic Fracture Steps Summary](#/info/bone-metastasis-steps)\n\n**First minutes**\n\n• New weakness, numbness, or bladder or bowel change: [Cord compression](#/tree/oncological-emergencies/node/onc-mscc-recognize) now [11]\n• Back pain that is worse lying down or at night can be spinal metastasis [11]\n• Treat the pain now\n• Limb, hip or pain with weight: keep weight off it until the films are read\n\n**Do not miss** cord compression, high calcium, and a bone about to break. [7][11]',
    citation: [7, 11],
    next: 'bmet-films',
    summary: 'Ask about the cord, protect the limb, treat the pain',
    safetyLevel: 'critical',
  },
  {
    id: 'bmet-films',
    type: 'info',
    module: 2,
    title: 'Films and Labs',
    body: '**Plain films first** [7]\n\n• Two views at right angles, with the joints above and below [7]\n• A normal film does not exclude a bone tumor. Persistent pain or a mass needs MRI [10]\n• Night pain is a warning sign [10]\n\n**Labs**\n\n• Calcium: high levels can cause kidney failure and arrhythmia [7]. Grade it with [Calcium](#/calculator/hyperca-severity); treat per [Calcium Disorders](#/tree/calcium-disorders)\n• Protein electrophoresis; PSA in men [7]',
    citation: [7, 10],
    next: 'bmet-source',
    summary: 'Two views of the whole bone, then calcium',
  },
  {
    id: 'bmet-source',
    type: 'question',
    module: 2,
    title: 'What did you find?',
    body: 'A single bone lesion is not a metastasis until proven, even with a past cancer.',
    citation: [8, 10],
    options: [
      { label: 'Bone is already broken', next: 'bmet-broken', urgency: 'critical' },
      { label: 'No known cancer, or only one bone lesion', next: 'bmet-unknown', urgency: 'urgent' },
      { label: 'Known metastatic cancer, bone intact', next: 'bmet-risk' },
    ],
    summary: 'Broken, unknown primary, or known metastases?',
  },
  {
    id: 'bmet-broken',
    type: 'info',
    module: 3,
    title: 'Pathologic Fracture',
    body: '**Splint, treat pain, call orthopedics.**\n\n• Hip or proximal femur: [Hip Fracture, abnormal bone](#/tree/hip-fracture/node/hfx-patho)\n• One lesion or no known cancer: say so on the phone. Fixation should wait for the biopsy plan [8]\n• Spine fracture: assess the cord: [Cord compression](#/tree/oncological-emergencies/node/onc-mscc-recognize) [11]',
    citation: [8, 11],
    next: 'bmet-dispo',
    summary: 'Splint and call; no rush to fix a lesion nobody has biopsied',
    safetyLevel: 'warning',
  },
  {
    id: 'bmet-unknown',
    type: 'info',
    module: 3,
    title: 'New or Single Lesion',
    body: '**Do not let anyone fix or biopsy it before it is staged.**\n\nSurgery through an unsuspected bone sarcoma can cost the limb. [7]\n\n**Staging** [9] [10]\n\n• History and exam\n• Chest film and CT of chest, abdomen and pelvis\n• Whole-skeleton imaging\n• Myeloma screen and calcium\n\nHistory, films, bone scan and CT found the primary in 85% of 40 patients before biopsy. [9]\n\n• Single lesion, or under 40: bone sarcoma center [10]\n• Solitary proximal femur lesion: biopsy before fixation, even with a past cancer [8]',
    citation: [7, 8, 9, 10],
    next: 'bmet-risk',
    summary: 'Stage first, biopsy next, fix last',
    safetyLevel: 'warning',
  },
  {
    id: 'bmet-risk',
    type: 'info',
    module: 3,
    title: 'Will It Break?',
    body: '**Score a long-bone lesion:** [Mirels Score](#/calculator/mirels)\n\n| Item | 1 | 2 | 3 |\n|---|---|---|---|\n| Site | Upper limb | Lower limb | Peritrochanteric |\n| Pain | Mild | Moderate | Functional |\n| Lesion | Blastic | Mixed | Lytic |\n| Size (share of width) | Under 1/3 | 1/3 to 2/3 | Over 2/3 |\n\n[1] [2]\n\n**Limits**\n\n• Sensitivity 91%, specificity 35% in one femur study [3]\n• Upper limb: a cutoff of 9 caught only 14% of fractures in one study [4]\n• Femur: cortex involved over 30 mm along the shaft predicted fracture; 30 mm or less had a 97% negative predictive value [5]',
    citation: [1, 2, 3, 4, 5],
    next: 'bmet-plan',
    summary: 'Mirels 8 or more: call orthopedics before radiation',
    safetyLevel: 'warning',
  },
  {
    id: 'bmet-plan',
    type: 'info',
    module: 3,
    title: 'Surgery or Radiation First',
    body: '| Situation | Next step |\n|---|---|\n| Mirels 8 or more [1] | Orthopedics for fixation, then radiation [1] [6] |\n| Mirels 7 or less [1] | Radiation oncology [1] [6] |\n| Femur cortex over 30 mm [5] | Orthopedics [5] |\n\n**Radiation** relieves pain. A single 8 Gy treatment is one of the recommended courses. [6]\n\n**After fixation** postoperative radiation is recommended. [6]\n\nWeigh life expectancy and goals of care with oncology. [6] [7]',
    citation: [1, 5, 6, 7],
    next: 'bmet-dispo',
    summary: 'Fix a bone at risk before radiating it',
  },
  {
    id: 'bmet-dispo',
    type: 'question',
    module: 4,
    title: 'Where does this patient go?',
    body: 'Reassess pain and walking after analgesia.',
    citation: [1, 11],
    options: [
      { label: 'Fracture, high fracture risk, cord signs, high calcium or uncontrolled pain', next: 'bmet-admit', urgency: 'urgent' },
      { label: 'Low risk, pain controlled, can manage at home', next: 'bmet-home' },
    ],
    summary: 'Admit for a broken or threatened bone, cord signs, calcium or pain',
  },
  {
    id: 'bmet-admit',
    type: 'result',
    module: 4,
    title: 'Admit',
    body: '• Orthopedics for a broken or threatened long bone\n• Spine surgery and radiation oncology for cord compression [6]\n• Oncology\n• Keep weight off the limb until orthopedics clears it',
    recommendation: 'Admit for pathologic fracture, high fracture risk, cord compression, significant hypercalcemia or pain not controlled by mouth.',
    citation: [1, 6, 7],
    confidence: 'recommended',
    safetyLevel: 'critical',
  },
  {
    id: 'bmet-home',
    type: 'result',
    module: 4,
    title: 'Discharge with Oncology Follow-up',
    body: '• Call oncology before discharge; arrange radiation oncology\n• Crutches or walker if the leg hurts with weight\n• Return for new weakness, numbness, bladder or bowel change, sudden pain or inability to walk, confusion or heavy thirst',
    recommendation: 'Discharge only with intact bone at low fracture risk, no cord signs, calcium safe and pain controlled, with oncology follow-up arranged.',
    citation: [1, 7, 11],
    confidence: 'consider',
  },
];

export const BONE_METASTASIS_NODE_COUNT = BONE_METASTASIS_NODES.length;

export const BONE_METASTASIS_MODULE_LABELS = ['Danger', 'Films', 'Risk', 'Disposition'];

export const BONE_METASTASIS_CITATIONS: Citation[] = [
  { num: 1, text: 'Mirels H. Metastatic disease in long bones. A proposed scoring system for diagnosing impending pathologic fractures. Clin Orthop Relat Res. 1989;(249):256-264. https://pubmed.ncbi.nlm.nih.gov/2684463/' },
  { num: 2, text: 'Kimura T, Torigoe T, Watanabe T, et al. Discrepancy between X-ray and CT assessment in the Mirels score for long bone metastasis. BMC Musculoskelet Disord. 2025;27:24. https://pmc.ncbi.nlm.nih.gov/articles/PMC12797479/' },
  { num: 3, text: 'Damron TA, Morgan H, Prakash D, et al. Critical evaluation of Mirels\' rating system for impending pathologic fractures. Clin Orthop Relat Res. 2003;(415 Suppl):S201-S207. https://pubmed.ncbi.nlm.nih.gov/14600611/' },
  { num: 4, text: 'Hoban KA, Downie S, Adamson DJA, et al. Mirels\' score for upper limb metastatic lesions: do we need a different cutoff for recommending prophylactic fixation? JSES Int. 2022;6:675-681. https://pmc.ncbi.nlm.nih.gov/articles/PMC9264023/' },
  { num: 5, text: 'van der Linden YM, Kroon HM, Dijkstra SP, et al. Simple radiographic parameter predicts fracturing in metastatic femoral bone lesions: results from a randomised trial. Radiother Oncol. 2003;69(1):21-31. https://pubmed.ncbi.nlm.nih.gov/14597353/' },
  { num: 6, text: 'Alcorn S, Cortés ÁA, Bradfield L, et al. External beam radiation therapy for palliation of symptomatic bone metastases: an ASTRO clinical practice guideline. Pract Radiat Oncol. 2024;14(5):377-397. https://pubmed.ncbi.nlm.nih.gov/38788923/' },
  { num: 7, text: 'Gonzalez MR, Bryce-Alberti M, Pretell-Mazzini J. Management of long bones metastatic disease: concepts that we all know but not always remember. Orthop Res Rev. 2022;14:393-406. https://pmc.ncbi.nlm.nih.gov/articles/PMC9661996/' },
  { num: 8, text: 'Verspoor FGM, Hannink G, Parry M, et al. The importance of awaiting biopsy results in solitary pathological proximal femoral fractures. Ann Surg Oncol. 2023;30(12):7882-7891. https://pubmed.ncbi.nlm.nih.gov/37505350/' },
  { num: 9, text: 'Rougraff BT, Kneisl JS, Simon MA. Skeletal metastases of unknown origin. A prospective study of a diagnostic strategy. J Bone Joint Surg Am. 1993;75(9):1276-1281. https://pubmed.ncbi.nlm.nih.gov/8408149/' },
  { num: 10, text: 'Gerrand C, Amary F, Anwar HA, et al. UK guidelines for the management of bone sarcomas. Br J Cancer. 2025;132:32-48. https://pmc.ncbi.nlm.nih.gov/articles/PMC11723950/' },
  { num: 11, text: 'Singer E, Elsayem A, Nassif T, et al. Initial management and disposition of metastatic spinal cord compression in the emergency department: a review of the literature. Ann Med. 2025;57:2568117. https://pmc.ncbi.nlm.nih.gov/articles/PMC12490351/' },
];
