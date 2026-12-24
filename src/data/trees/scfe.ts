// myMedKitt: SCFE and Perthes disease
// 4 modules: Assess → Films → Treat → Disposition
// Septic hip, Kocher scoring and transient synovitis stay in pediatric-arthritis.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const SCFE_CRITICAL_ACTIONS = [
  { text: 'Hip, groin, thigh or knee pain in an adolescent: examine the hip and film both hips', nodeId: 'scfe-start' },
  { text: 'Suspected slip: no weight on the leg', nodeId: 'scfe-start' },
  { text: 'Cannot walk even with crutches: unstable slip, call orthopedics now', nodeId: 'scfe-unstable' },
  { text: 'Do not try to reduce the slip in the ED', nodeId: 'scfe-ortho' },
];

export const SCFE_NODES: DecisionNode[] = [
  {
    id: 'scfe-start',
    type: 'info',
    module: 1,
    title: 'SCFE and Perthes Disease',
    body: '[SCFE & Perthes Disease Steps Summary](#/info/scfe-steps)\n\n**First minutes**\n\n• Suspect a slip: no weight on the leg, wheelchair or stretcher [8]\n• Slipped capital femoral epiphysis (SCFE) hurts in the groin, thigh or knee, with a limp if the child can walk [2]\n• Examine the hip in every child with knee or thigh pain. Those presentations are diagnosed later [3]\n• Fever or a sick child: work up the hip for infection first: [Pediatric Hip](#/tree/pediatric-arthritis/node/peds-arth-hip-approach)\n\n**Do not miss** a slip presenting as knee pain. In one prospective series, 26% of hips had knee pain and 43% had pain somewhere other than the hip. [4]',
    citation: [2, 3, 4, 8],
    next: 'scfe-films',
    summary: 'Knee or thigh pain can be the hip. No weight, then film both hips',
    safetyLevel: 'critical',
  },
  {
    id: 'scfe-films',
    type: 'info',
    module: 2,
    title: 'X-ray Views',
    body: '**Order both hips**\n\n| Child | Views |\n|---|---|\n| Can walk | AP pelvis and frog-leg lateral |\n| Cannot walk | AP pelvis and cross-table lateral |\n\n• The head slips backward, so the lateral view shows it best [2]\n• Choose frog-leg or cross-table lateral by the symptoms [7]\n\n**Reading the AP film**\n\n• Draw a line along the top of the femoral neck (Klein line). On a normal hip it crosses the epiphysis [6]\n• The classic sign (line misses the epiphysis) found only 40% of slips [6]\n• Compare sides: 2 mm less epiphysis outside the line than on the other hip suggests a slip [6]\n\nIn one series the frog-leg lateral showed all 23 slips; the classic Klein line on the AP film found 9. [5] Do not clear the hip on the AP film alone.',
    citation: [2, 5, 6, 7],
    next: 'scfe-read',
    summary: 'Both hips, two views. The AP film alone misses slips',
    safetyLevel: 'warning',
  },
  {
    id: 'scfe-read',
    type: 'question',
    module: 2,
    title: 'What do the films and history show?',
    body: 'Read the lateral view and compare with the other hip.',
    citation: [5, 14],
    options: [
      { label: 'Slip on either view', next: 'scfe-stability', urgency: 'critical' },
      { label: 'Young child, weeks of limp, Perthes on film or still suspected', next: 'scfe-perthes', urgency: 'urgent' },
      { label: 'No slip seen, pain or limp persists', next: 'scfe-negative' },
    ],
    summary: 'Look for a slip first, then for Perthes',
  },
  {
    id: 'scfe-stability',
    type: 'question',
    module: 3,
    title: 'Can the child walk, even with crutches?',
    body: '**Judge by the history and what you saw.** Do not walk a child with a slip to find out.\n\nThis is the Loder classification. Avascular necrosis developed in 47% of unstable hips and in no stable hip in the original series. [1]',
    citation: [1, 2],
    options: [
      { label: 'No: cannot bear weight even with crutches (unstable)', next: 'scfe-unstable', urgency: 'critical' },
      { label: 'Yes: walks with or without crutches (stable)', next: 'scfe-ortho', urgency: 'urgent' },
    ],
    summary: 'Unable to walk means unstable, with a high risk of avascular necrosis',
    safetyLevel: 'critical',
  },
  {
    id: 'scfe-unstable',
    type: 'info',
    module: 3,
    title: 'Unstable Slip',
    body: '**Call orthopedics now.** [2]\n\n• Keep the child on the stretcher, no weight on the leg [8]\n• Do not try to reduce the slip [8]\n• Do not force a frog-leg position; get a cross-table lateral [7]\n• Treat pain\n\nAvascular necrosis developed in 47% of unstable slips in the original series. [1]',
    citation: [1, 2, 7, 8],
    next: 'scfe-ortho',
    summary: 'Stretcher, no reduction, orthopedics now',
    safetyLevel: 'critical',
  },
  {
    id: 'scfe-ortho',
    type: 'info',
    module: 3,
    title: 'Same-Day Orthopedics',
    body: '**Every slip gets orthopedics before leaving the ED.**\n\n| Slip | Usual operation | Timing |\n|---|---|---|\n| Stable | Single screw in situ [2] | Scheduled; protect from weight until then [8] |\n| Unstable | Aspiration, reduction and screw fixation in the operating room, or open realignment [2] [8] | Urgent; one group operates within 24 hours [8] |\n\n**Timing of unstable slips is not settled.** A meta-analysis of 434 hips found avascular necrosis in 22% with surgery within 24 hours, 42% from 24 hours to 7 days and 18% after 7 days. The differences were not statistically significant. [9]\n\n**No reduction in the ED.** [8]',
    citation: [2, 8, 9],
    next: 'scfe-cause',
    summary: 'Orthopedics the same day; no ED reduction',
  },
  {
    id: 'scfe-cause',
    type: 'info',
    module: 3,
    title: 'Other Hip and Underlying Cause',
    body: '**Check the other hip**\n\n• Film it now and ask about pain on that side\n• Reported rates of slips on both sides run from 12% to 80% [10]\n• Higher risk of a second slip: younger age, BMI at or above the 95th percentile, endocrine disease [10]. Orthopedics decides on preventive pinning\n\n**Age-weight test** [11]\n\n| Result | Who | Chance |\n|---|---|---|\n| Negative | Under 16 and weight at or above the 50th percentile | 93% idiopathic |\n| Positive | Outside those limits | 52% atypical cause |\n\nAlso think of an atypical cause under age 10. [11]\n\n**If atypical**\n\n• Hypothyroidism and growth hormone deficiency were the commonest endocrine causes: check thyroid function and ask about growth [12]\n• Kidney failure with secondary hyperparathyroidism: creatinine, calcium, phosphate, PTH. In that group 95% of slips were on both sides [13]',
    citation: [10, 11, 12, 13],
    next: 'scfe-dispo',
    summary: 'Film the other hip; look for a hormone or kidney cause if age or weight do not fit',
  },
  {
    id: 'scfe-perthes',
    type: 'info',
    module: 3,
    title: 'Perthes Disease',
    body: '**Loss of blood supply to the femoral head in a child.** [14]\n\n• Usual onset 3 to 12 years, peak 5 to 7 [14]\n• Limp, and usually pain: 84% of children aged 6 to 10 had pain at presentation [15]\n• Early films can look normal. MRI shows the disease before the film does [14]\n• Film both hips: AP pelvis and frog-leg lateral\n• Rule out septic hip and other causes first: [Pediatric Hip](#/tree/pediatric-arthritis/node/peds-arth-hip-approach)\n\n**Refer to pediatric orthopedics.** Age at onset and how much of the head is involved drive outcome; over age 8, some hips do better with surgery. [16]',
    citation: [14, 15, 16],
    next: 'scfe-perthes-dispo',
    summary: 'Slow limp in a young child; a normal early film does not exclude it',
  },
  {
    id: 'scfe-negative',
    type: 'result',
    module: 4,
    title: 'No Slip on These Films',
    body: '• Confirm you have a lateral view of both hips [5]\n• Persistent pain or limp: discuss with orthopedics before discharge\n• Young child: [Perthes](#/node/scfe-perthes)\n• Fever, or unable to bear weight: [Pediatric Hip](#/tree/pediatric-arthritis/node/peds-arth-hip-approach)',
    recommendation: 'A normal AP film does not exclude a slip. Get the lateral view, and if suspicion stays, keep weight off the leg and arrange orthopedics.',
    citation: [5, 14],
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
  {
    id: 'scfe-perthes-dispo',
    type: 'result',
    module: 4,
    title: 'Perthes: Referral',
    body: '• Pediatric orthopedics follow-up\n• Treat pain\n• Return for fever, refusal to walk or worsening pain',
    recommendation: 'Discharge the well child with suspected Perthes to prompt pediatric orthopedic follow-up once infection and a slip are excluded.',
    citation: [14, 16],
    confidence: 'consider',
  },
  {
    id: 'scfe-dispo',
    type: 'result',
    module: 4,
    title: 'Admit for Fixation',
    body: '• No weight on the leg, including on the way to the ward [8]\n• Hand off: walking or not, both hips’ films, symptom duration, age and weight percentile, endocrine or kidney history\n• Transfer by stretcher if your hospital has no pediatric orthopedics',
    recommendation: 'Admit every child with a slipped epiphysis under orthopedics for fixation. Do not send the child home walking.',
    citation: [2, 7, 8],
    confidence: 'recommended',
    safetyLevel: 'critical',
  },
];

export const SCFE_NODE_COUNT = SCFE_NODES.length;

export const SCFE_MODULE_LABELS = ['Assess', 'Films', 'Treat', 'Disposition'];

export const SCFE_CITATIONS: Citation[] = [
  { num: 1, text: 'Loder RT, Richards BS, Shapiro PS, Reznick LR, Aronson DD. Acute slipped capital femoral epiphysis: the importance of physeal stability. J Bone Joint Surg Am. 1993;75(8):1134-1140. https://pubmed.ncbi.nlm.nih.gov/8354671/' },
  { num: 2, text: 'Aronsson DD, Loder RT, Breur GJ, Weinstein SL. Slipped capital femoral epiphysis: current concepts. J Am Acad Orthop Surg. 2006;14(12):666-679. https://pubmed.ncbi.nlm.nih.gov/17077339/' },
  { num: 3, text: 'Kocher MS, Bishop JA, Weed B, et al. Delay in diagnosis of slipped capital femoral epiphysis. Pediatrics. 2004;113(4):e322-e325. https://pubmed.ncbi.nlm.nih.gov/15060261/' },
  { num: 4, text: 'Uvodich M, Schwend R, Stevanovic O, et al. Patterns of pain in adolescents with slipped capital femoral epiphysis. J Pediatr. 2019;206:184-189. https://pubmed.ncbi.nlm.nih.gov/30454962/' },
  { num: 5, text: 'Pinkowsky GJ, Hennrikus WL. Klein line on the anteroposterior radiograph is not a sensitive diagnostic radiologic test for slipped capital femoral epiphysis. J Pediatr. 2013;162(4):804-807. https://pubmed.ncbi.nlm.nih.gov/23149177/' },
  { num: 6, text: 'Green DW, Mogekwu N, Scher DM, et al. A modification of Klein\'s line to improve sensitivity of the anterior-posterior radiograph in slipped capital femoral epiphysis. J Pediatr Orthop. 2009;29(5):449-453. https://pubmed.ncbi.nlm.nih.gov/19568015/' },
  { num: 7, text: 'Fischer-Colbrie ME, Louer CR, Bomar JD, et al. Predicting epiphyseal stability of slipped capital femoral epiphysis with preoperative CT imaging. J Child Orthop. 2020;14:68-75. https://pmc.ncbi.nlm.nih.gov/articles/PMC7043117/' },
  { num: 8, text: 'Mahran MA, Baraka MM, Hefny HM. Slipped capital femoral epiphysis: a review of management in the hip impingement era. SICOT J. 2017;3:35. https://pmc.ncbi.nlm.nih.gov/articles/PMC5434664/' },
  { num: 9, text: 'Ibrahim T, Ball M, Riaz M, Kenawey M. Avascular necrosis and time to surgery for unstable slipped capital femoral epiphysis: a systematic review and meta-analysis. J Pediatr Orthop. 2022;42(10):545-551. https://pubmed.ncbi.nlm.nih.gov/35941089/' },
  { num: 10, text: 'Swarup I, Goodbody C, Goto R, Sankar WN, Fabricant PD. Risk factors for contralateral slipped capital femoral epiphysis: a meta-analysis of cohort and case-control studies. J Pediatr Orthop. 2020;40(6):e446-e453. https://pubmed.ncbi.nlm.nih.gov/32501913/' },
  { num: 11, text: 'Loder RT, Greenfield ML. Clinical characteristics of children with atypical and idiopathic slipped capital femoral epiphysis: description of the age-weight test. J Pediatr Orthop. 2001;21(4):481-487. https://pubmed.ncbi.nlm.nih.gov/11433161/' },
  { num: 12, text: 'Loder RT, Wittenberg B, DeSilva G. Slipped capital femoral epiphysis associated with endocrine disorders. J Pediatr Orthop. 1995;15(3):349-356. https://pubmed.ncbi.nlm.nih.gov/7790494/' },
  { num: 13, text: 'Loder RT, Hensinger RN. Slipped capital femoral epiphysis associated with renal failure osteodystrophy. J Pediatr Orthop. 1997;17(2):205-211. https://pubmed.ncbi.nlm.nih.gov/9075097/' },
  { num: 14, text: 'Braun S, Adolf S, Brenneis M, et al. Legg-Calvé-Perthes disease: surgical treatment options. Arch Orthop Trauma Surg. 2025;145:186. https://pmc.ncbi.nlm.nih.gov/articles/PMC11903597/' },
  { num: 15, text: 'Laine JC, Novotny SA, Tis JE, et al. Demographics and clinical presentation of early-stage Legg-Calvé-Perthes disease: a prospective, multicenter, international study. J Am Acad Orthop Surg. 2021;29(2):e85-e91. https://pubmed.ncbi.nlm.nih.gov/32868700/' },
  { num: 16, text: 'Herring JA, Kim HT, Browne R. Legg-Calvé-Perthes disease. Part II: prospective multicenter study of the effect of treatment on outcome. J Bone Joint Surg Am. 2004;86(10):2121-2134. https://pubmed.ncbi.nlm.nih.gov/15466720/' },
];
