// myMedKitt: Molar Pregnancy (tree id molar-pregnancy).
// Start -> Suspect -> Workup -> Emergencies -> Evacuation -> Rh -> Disposition -> After a Mole.
// Built 2026-12-28 from /tmp/molar/sources.md only. Pending clinical sign-off.
// Treatment that lives elsewhere (massive transfusion, thyroid storm, severe BP, magnesium, torsion, RhoGAM) is linked, not repeated.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const MOLAR_PREGNANCY_CITATIONS: Citation[] = [
  { num: 1, text: 'Tidy J, Seckl M, Hancock BW. Management of Gestational Trophoblastic Disease. RCOG Green-top Guideline No. 38. BJOG 2021;128:e1-e27. https://doi.org/10.1111/1471-0528.16266' },
  { num: 2, text: 'Ngan HYS, Seckl MJ, Berkowitz RS, et al. Diagnosis and management of gestational trophoblastic disease: 2025 update. Int J Gynecol Obstet 2025;171(S1):78-86. https://pmc.ncbi.nlm.nih.gov/articles/PMC12411817/' },
  { num: 3, text: 'FIGO staging for gestational trophoblastic neoplasia: 2026. Int J Gynecol Obstet 2026. A correction published 2026-12-25 has not been reviewed. https://pmc.ncbi.nlm.nih.gov/articles/PMC13505264/' },
  { num: 4, text: 'Lok C, van Trommel N, Braicu EI, et al. Practical guidelines for the treatment of gestational trophoblastic disease (EOTTD, ESGO, GCIG, ISSTD). J Clin Oncol 2025. https://doi.org/10.1200/JCO-24-02326' },
  { num: 5, text: 'Soper JT. Gestational trophoblastic disease: current evaluation and management. Obstet Gynecol 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC7813445/' },
  { num: 6, text: 'Joyce CM, et al. Advances in the diagnosis and early management of gestational trophoblastic disease. BMJ Medicine 2022. https://pmc.ncbi.nlm.nih.gov/articles/PMC9978730/' },
  { num: 7, text: 'Braga A, et al. Diagnosis and surgical treatment of hydatidiform mole. Diagnostics 2025. https://pmc.ncbi.nlm.nih.gov/articles/PMC12386084/' },
  { num: 8, text: 'NHS Greater Glasgow and Clyde. Gestational trophoblastic disease (molar pregnancy), guideline 423, version 3, reviewed 25 March 2026. https://www.rightdecisions.scot.nhs.uk/ggc-clinical-guidelines/gynaecology/gynaecology-guidelines/guidelines-a-z-all-gynaecology-guidelines/gestational-trophoblastic-disease-molar-pregnancy-423/' },
  { num: 9, text: 'King Edward Memorial Hospital, Western Australia. Gestational trophoblastic disease guideline, version 1.1, June 2026. https://www.kemh.health.wa.gov.au/~/media/HSPs/NMHS/Hospitals/WNHS/Documents/Clinical-guidelines/Obs-Gyn-Guidelines/Gestational-Trophoblastic-Disease.pdf' },
  { num: 10, text: 'NHS Lanarkshire. Contraception after pregnancy, version 1, approved 17 December 2025. https://www.rightdecisions.scot.nhs.uk/media/h3rh33ke/guideline-contraception-after-pregnancy.pdf' },
  { num: 11, text: 'Rhophylac, Rho(D) immune globulin prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c1b5d801-336f-4541-a7d9-a8d4a110a4cc' },
  { num: 12, text: 'Lang J, Byars D, Martin C 3rd, et al. Hook effect in gestational trophoblastic disease: an emergency department case presentation. JACEP Open 2022. https://pmc.ncbi.nlm.nih.gov/articles/PMC9597097/' },
  { num: 13, text: 'ACOG Clinical Practice Update: Rh D immune globulin administration after abortion or pregnancy loss at less than 12 weeks. Obstet Gynecol 2024;144, as quoted in its supplemental appendix. https://cdn-links.lww.com/permalink/aog/d/aog_144_6_2024_08_26_cpggynecology_24-1499_sdc1.pdf' },
  { num: 14, text: 'Winder AD, Mora AS, Berry E, et al. The "hook effect" causing a negative pregnancy test in a patient with an advanced molar pregnancy. Gynecol Oncol Rep 2017. https://pmc.ncbi.nlm.nih.gov/articles/PMC5475266/' },
];

export const MOLAR_PREGNANCY_CRITICAL_ACTIONS = [
  { text: 'Heavy bleeding with instability: resuscitate, crossmatch and call gynecology for urgent suction evacuation', nodeId: 'molar-emergency' },
  { text: 'A normal hCG or a normal-looking ultrasound does not exclude a mole', nodeId: 'molar-suspect' },
  { text: 'Call gynecology from the ED for every suspected mole', nodeId: 'molar-dispo' },
  { text: 'Do not biopsy a vaginal lesion: it can bleed heavily', nodeId: 'molar-emergency' },
];

export const MOLAR_PREGNANCY_NODES: DecisionNode[] = [
  {
    id: 'molar-start',
    type: 'question',
    module: 1,
    title: 'Molar Pregnancy: Is She Unstable?',
    summary: 'Unstable or in severe pain? Treat that first and call gynecology.',
    body: '[Molar Pregnancy Steps Summary](#/info/molar-steps)\n\n**Treat first** [1][5][7]\n• Heavy vaginal bleeding or shock\n• Severe-range blood pressure or seizure\n• Thyroid storm\n• Respiratory distress\n• Severe pain from a twisted or ruptured ovarian cyst',
    options: [
      { label: 'Unstable or in severe pain', description: 'Bleeding, BP, seizure, thyroid, breathing or pain', next: 'molar-emergency', urgency: 'critical' },
      { label: 'Suspected mole', description: 'Bleeding, severe vomiting, large uterus or very high hCG', next: 'molar-suspect' },
      { label: 'Mole seen on ultrasound', description: 'Workup before suction evacuation', next: 'molar-workup' },
      { label: 'Bleeding or rising hCG after a mole', description: 'Also after any other pregnancy', next: 'molar-after' },
    ],
    citation: [1, 5, 7],
    safetyLevel: 'critical',
  },
  {
    id: 'molar-suspect',
    type: 'info',
    module: 1,
    title: 'Suspect a Mole',
    summary: 'Send quantitative hCG and a pelvic ultrasound. A normal hCG or a normal-looking scan does not exclude a mole.',
    body: '**Clues**\n\n| Clue | Detail |\n|---|---|\n| Vaginal bleeding | Commonest, about 60% of presentations [1] |\n| Severe vomiting | Hyperemesis [1] |\n| Large uterus | Bigger than dates [1] |\n| Early preeclampsia | Before 20 weeks [7] |\n| Hyperthyroidism | Including tachycardia [7] |\n| Very high hCG | Over 100,000 IU/L [6][7] |\n| Grape-like vesicles passed | Rare, pathognomonic [7] |\n\nRarely hemoptysis or seizure from lung or brain metastases. [1]\n\n**Risk**\n• Under 15 years about 1 in 500 pregnancies; over 50 years about 1 in 8 [1]\n• Teenagers and women over 35: twice the risk; over 40: 5 to 7 times [2]\n• After one mole: recurrence 0.6 to 2% [2]; after two: 15 to 20% [6]\n\n**Complete or partial:** a complete mole has no fetal tissue. A partial mole is usually triploid with a fetus or fetal red cells. [1]\n\nCystic placenta with a live fetus: [Mesenchymal dysplasia](#/tree/placental-disorders/node/plac-names)',
    citation: [1, 2, 6, 7],
    next: 'molar-workup',
  },
  {
    id: 'molar-workup',
    type: 'info',
    module: 2,
    title: 'Workup',
    summary: 'Send quantitative hCG, CBC, PT and PTT, kidney and liver tests, type and crossmatch, and Rh. Get a pelvic ultrasound.',
    body: '**Also**\n• TSH and free T4 if hyperthyroidism is suspected [5][7]\n• hCG that does not fit the picture: ask the lab to dilute the sample. [Hook effect](#/info/molar-hcg) [7]\n• [Ultrasound findings and look-alikes](#/info/molar-us)\n• Severe vomiting: [Hyperemesis treatment](#/tree/hyperemesis/node/hg-treatment)\n• ECG and echocardiogram for severe distress, especially with a uterus over 16 cm [7]\n\n**Chest film: sources differ.** Obtain it before evacuation (Soper, Braga); the European guideline says if metastases are suspected, or as a baseline. [4][5][7]',
    citation: [4, 5, 7],
    next: 'molar-treatment',
  },
  {
    id: 'molar-emergency',
    type: 'result',
    module: 3,
    title: 'Emergencies',
    recommendation: 'Resuscitate and call gynecology now. Heavy bleeding with instability needs urgent suction evacuation.',
    body: '**Heavy bleeding or shock**\n• Look for free fluid. A ruptured ectopic is still possible: [Unstable: Assume Ruptured Ectopic](#/tree/first-trimester/node/ft-unstable-ectopic)\n• Type and crossmatch; [Massive Transfusion](#/tree/massive-transfusion)\n• Gynecology now for urgent suction evacuation [1]\n• Consider tranexamic acid [9]\n• No routine oxytocin before evacuation. Life-threatening bleeding is the exception: it may be used while the OR is readied, weighed against embolizing trophoblast. [1]\n• Bleeding continues: balloon tamponade or uterine artery embolization. [1]\n\n**Preeclampsia or seizure before 20 weeks** [1][7]\n• [Severe blood pressure treatment](#/tree/htn-pregnancy/node/htnp-severe-acute)\n• [Magnesium loading dose](#/tree/eclampsia/node/eclampsia-mag-loading)\n• A seizure can also come from brain metastases or bleeding into them [1][12]\n\n**Hyperthyroidism**\n• [Thyroid storm](#/tree/thyroid/node/thyroid-storm-confirm)\n• Tell anesthesia and gynecology before evacuation: induction can bring on a storm [7]\n\n**Respiratory distress**\n• Far more likely with a uterus above 14 to 16 weeks size (over 20% around evacuation) [5]\n• Think trophoblastic emboli, heart failure from anemia or hyperthyroidism, preeclampsia, fluid overload [5]\n\n**Severe pain**\n• Theca lutein cysts can twist or rupture: [Ovarian Torsion](#/tree/ovarian-torsion) [5][7]\n\n**Vaginal lesion**\n• Do not biopsy. Pack it if it bleeds [1][5]\n\n**Next:** [Workup](#/node/molar-workup) · [Evacuation](#/node/molar-treatment)',
    citation: [1, 5, 7, 9, 12],
    confidence: 'recommended',
    safetyLevel: 'critical',
  },
  {
    id: 'molar-treatment',
    type: 'info',
    module: 4,
    title: 'Evacuation',
    summary: 'Suction evacuation by gynecology as an inpatient. Avoid medical evacuation. Send all tissue to pathology.',
    body: '• Complete and partial mole: suction evacuation [1][8]\n• Exception: a partial mole with fetal parts too large for suction may need medical removal [1]\n• Medical removal has been linked to a 16-fold higher chance of needing chemotherapy [1]\n• Stable patient: no oxytocin, misoprostol or ergometrine in the ED [1][8]',
    citation: [1, 8],
    next: 'molar-rh',
  },
  {
    id: 'molar-rh',
    type: 'info',
    module: 4,
    title: 'Rh Negative',
    summary: 'Rh negative: give Rho(D) immune globulin 300 mcg IM within 72 hours of evacuation.',
    body: '[Molar pregnancy RhoGAM dosing](#/tree/rhogam-early-pregnancy/node/rhogam-molar) [11]\n\n**Sources differ for complete mole.** RCOG says it is not needed once a complete mole is proven; FIGO 2025, Glasgow and Western Australia give it. [1][2][8][9]\n\nIf a complete mole is not proven within 72 hours, give it. [1]\n\nACOG\'s 2024 advice to skip it under 12 weeks after pregnancy loss or abortion does not name molar pregnancy. [13]',
    calculatorLinks: [{ kind: 'tree', id: 'rhogam-early-pregnancy', node: 'rhogam-molar', label: 'Molar RhoGAM dose' }],
    citation: [1, 2, 8, 9, 11, 13],
    next: 'molar-dispo',
  },
  {
    id: 'molar-dispo',
    type: 'result',
    module: 5,
    title: 'Disposition',
    recommendation: 'Call gynecology from the ED for every suspected mole. Do not call it a simple miscarriage without tissue sent to pathology.',
    body: '• Planned care is inpatient suction evacuation [8]\n• No guideline we found says when a suspected mole may go home before evacuation, or how soon it must be done. Gynecology decides.\n• Send any passed tissue to pathology as urgent [8]\n\n**Return precautions**\n• Heavy vaginal bleeding or severe pain [8]\n• Shortness of breath or coughing blood [1][7]\n• Seizure or new weakness [1]\n\n**Next:** [After a mole](#/node/molar-after)',
    citation: [1, 7, 8],
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
  {
    id: 'molar-after',
    type: 'result',
    module: 5,
    title: 'After a Mole',
    recommendation: 'Check hCG for abnormal bleeding after any pregnancy. A plateau or rise can mean neoplasia: call gynecologic oncology.',
    body: '**Gestational trophoblastic neoplasia (GTN), FIGO 2026** [3]\n\n| Finding | Definition |\n|---|---|\n| hCG plateau | Under 10% change over 4 values, 3 weeks or longer (days 1, 7, 14, 21) |\n| hCG rise | Over 10% over 3 weekly values, 2 weeks or longer (days 1, 7, 14) |\n| Histology | Choriocarcinoma, PSTT or ETT |\n\n• Risk after a complete mole about 13 to 20%; partial 0.5 to 5% [2]\n• Abnormal bleeding after any pregnancy: check hCG now. [5][9] RCOG makes a urine hCG mandatory once bleeding lasts beyond 8 weeks. [1]\n• Chest film [4]\n• Do not biopsy a vaginal lesion [1][5]\n• Breathlessness, hemoptysis, seizure or paralysis: think metastases [1]\n• Metastases with no known primary before menopause: think choriocarcinoma [5]\n\n**hCG follow-up (gynecology sets it):** complete mole normal within 56 days: from 6 months (RCOG 2020; FIGO 2025) down to one more test (Glasgow and Western Australia 2026). Partial: one more test about a month later. [1][2][8][9]\n\n**Contraception**\n• No pregnancy until follow-up is complete [1]\n• No IUD until hCG is normal, unless the specialist advises it while hCG is falling [10]\n• Hormonal methods are safe [2][10]',
    citation: [1, 2, 3, 4, 5, 8, 9, 10],
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
];

export const MOLAR_PREGNANCY_NODE_COUNT = MOLAR_PREGNANCY_NODES.length;

export const MOLAR_PREGNANCY_MODULE_LABELS = ['Recognize', 'Workup', 'Emergencies', 'Evacuation', 'Follow-up'];
