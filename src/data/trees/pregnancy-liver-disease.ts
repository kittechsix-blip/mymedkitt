// MedKitt — Pregnancy Itch & Liver Disease
// 3 modules: Stabilize → Sort → Treat
// HELLP and preeclampsia care stays in htn-pregnancy.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const PREGNANCY_LIVER_DISEASE_CRITICAL_ACTIONS = [
  { text: 'Check glucose, INR and platelets in any sick pregnant patient with abnormal liver tests', nodeId: 'pld-start' },
  { text: 'Fatty liver of pregnancy: correct glucose and coagulopathy, then deliver', nodeId: 'pld-aflp-deliver' },
  { text: 'Bile acids 100 µmol/L or more: stillbirth risk, obstetrics now', nodeId: 'pld-icp-high' },
  { text: 'Fever with severe hepatitis: start IV acyclovir', nodeId: 'pld-viral' },
];

export const PREGNANCY_LIVER_DISEASE_NODES: DecisionNode[] = [
  {
    id: 'pld-start',
    type: 'info',
    module: 1,
    title: 'Pregnancy Itch & Liver Disease',
    body: '[Pregnancy Itch & Liver Disease Steps Summary](#/info/pregnancy-liver-disease-steps)\n\n**Get now**\n\n• Blood pressure, mental status, fingerstick glucose\n• CBC with platelets, AST, ALT, bilirubin, creatinine, uric acid\n• PT/INR, fibrinogen, ammonia, lactate if sick\n• Total serum bile acids for itch\n• Urine protein; viral hepatitis serologies\n• Fetal assessment and obstetrics early\n\n**Danger signs:** vomiting with abdominal pain in the third trimester, jaundice, confusion, low glucose, coagulopathy, severe hypertension, low platelets. [1][2]',
    citation: [1, 2],
    next: 'pld-screen',
    summary: 'Glucose, INR, platelets and blood pressure first; call obstetrics early',
    safetyLevel: 'warning',
  },
  {
    id: 'pld-screen',
    type: 'question',
    module: 2,
    title: 'What is the main problem?',
    body: 'Take the first line that fits. These conditions overlap, so keep checking blood pressure, platelets and glucose.',
    citation: [1, 2],
    options: [
      { label: 'Hypertension or low platelets', description: 'Think preeclampsia and HELLP', next: 'pld-hellp', urgency: 'critical' },
      { label: 'Sick, jaundiced or vomiting', description: 'Low glucose, coagulopathy or confusion', next: 'pld-aflp', urgency: 'critical' },
      { label: 'Fever or very high liver enzymes', description: 'Think viral or other hepatitis', next: 'pld-viral', urgency: 'urgent' },
      { label: 'Itch without a rash', next: 'pld-icp' },
    ],
    summary: 'Rule out HELLP and fatty liver before you call it itch',
  },
  {
    id: 'pld-icp',
    type: 'question',
    module: 2,
    title: 'Bile Acids',
    body: '**Cholestasis of pregnancy** is itch, raised bile acids (often with raised ALT) and no other cause. [1]\n\n• Itch is often worst on the hands and soles, with no rash apart from scratch marks [4]\n• Usually third trimester; it can start earlier [1]\n• Jaundice is uncommon and mild; marked bilirubin needs another explanation [1]\n\n**Order** total serum bile acids and transaminases [3]\n\n• A non-fasting sample is preferred by the European guideline: fasting samples miss most high peaks [1]\n• Normal level but the itch continues: repeat the test [4]\n\nHighest level so far:',
    citation: [1, 3, 4],
    options: [
      { label: '100 µmol/L or more', next: 'pld-icp-high', urgency: 'critical' },
      { label: '40 to 99 µmol/L', next: 'pld-icp-mid', urgency: 'urgent' },
      { label: 'Raised but below 40', next: 'pld-icp-low' },
      { label: 'Normal or still pending', next: 'pld-icp-pending' },
    ],
    summary: 'Bile acid level sets the fetal risk and the delivery week',
  },
  {
    id: 'pld-icp-high',
    type: 'result',
    module: 3,
    title: 'Bile Acids 100 or More',
    body: '**High stillbirth risk.** In singleton pregnancies stillbirth occurred in 3.44% at 100 µmol/L or more, against 0.28% at 40 to 99 and 0.13% below 40. [5] The risk rises sharply from about 35 to 36 weeks. [1]\n\n• Obstetrics or maternal-fetal medicine now\n• Offer delivery at 36 0/7 weeks [3]\n• Antenatal corticosteroids if delivery is before 37 0/7 weeks and none given yet [3]\n• Fetal surveillance [3]\n\n[Ursodiol](#/drug/ursodiol/cholestasis-of-pregnancy) treats the itch. [3]',
    recommendation: 'Call obstetrics now for fetal monitoring and delivery planning at 36 weeks. At or beyond 36 weeks, admit for delivery planning.',
    treatment: {
      firstLine: { drug: 'Ursodiol', dose: '500 mg', route: 'PO', frequency: 'Twice daily', duration: 'Until birth', notes: 'Dose used in the PITCHES trial; adjusted between 500 and 2,000 mg a day. Off-label in pregnancy.' },
      monitoring: 'Fetal surveillance. Once 100 µmol/L is reached, repeat bile acids add little.',
    },
    citation: [1, 3, 5, 6],
    confidence: 'recommended',
    safetyLevel: 'critical',
  },
  {
    id: 'pld-icp-mid',
    type: 'result',
    module: 3,
    title: 'Bile Acids 40 to 99',
    body: '**Higher risk of spontaneous preterm birth, meconium and fetal hypoxia.** [1]\n\n• Obstetric follow-up within days\n• Repeat bile acids at least weekly from 32 weeks; they can rise [1]\n• Delivery between 36 0/7 and 39 0/7 weeks [3]\n• Fetal surveillance as obstetrics directs [3]\n\n**Ursodiol:** the European guideline says offer it at 40 µmol/L or more to reduce spontaneous preterm birth. [1] The PITCHES trial found no reduction in its combined outcome of perinatal death, preterm birth or neonatal unit admission. [6]',
    recommendation: 'Start ursodiol with obstetrics, arrange weekly bile acids and plan delivery at 36 to 39 weeks.',
    treatment: {
      firstLine: { drug: 'Ursodiol', dose: '500 mg', route: 'PO', frequency: 'Twice daily', duration: 'Until birth', notes: 'Dose used in the PITCHES trial; adjusted between 500 and 2,000 mg a day. Off-label in pregnancy.' },
      monitoring: 'Bile acids and liver tests at least weekly from 32 weeks.',
    },
    citation: [1, 3, 6],
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
  {
    id: 'pld-icp-low',
    type: 'result',
    module: 3,
    title: 'Bile Acids Below 40',
    body: '**Stillbirth risk is similar to other pregnancies if bile acids are rechecked until delivery.** [5]\n\n• Obstetric follow-up within a week\n• Repeat bile acids; weekly from 32 weeks [1]\n• Delivery between 36 0/7 and 39 0/7 weeks [3]\n• [Ursodiol](#/drug/ursodiol/cholestasis-of-pregnancy) for itch; the effect on symptoms is small [1][3]\n\n**Return now** for reduced fetal movement, contractions, leaking fluid, jaundice, vomiting or abdominal pain.\n\n**After birth:** liver tests should return to normal within 3 months. If not, look for hepatitis C, autoimmune or other liver disease. [1]',
    recommendation: 'Discharge after fetal assessment if well, with ursodiol for itch, repeat bile acids and obstetric follow-up within a week.',
    citation: [1, 3, 5],
    confidence: 'recommended',
  },
  {
    id: 'pld-icp-pending',
    type: 'result',
    module: 3,
    title: 'Bile Acids Normal or Pending',
    body: '**Do not deliver early on itch alone.** SMFM advises against delivery before 37 weeks without a raised bile acid level. [3]\n\n• Look for a rash that explains the itch: [Generalized pruritus](#/tree/generalized-pruritus-hub)\n• Liver tests and blood pressure today\n• Obstetric follow-up within a week with a repeat bile acid if the itch continues [4]\n• Discuss ursodiol with obstetrics while waiting if the itch is severe\n\n**Return now** for reduced fetal movement, jaundice, vomiting, abdominal pain or headache.',
    recommendation: 'Discharge if well, with a named plan to follow the bile acid result and repeat it if itch continues.',
    citation: [3, 4],
    confidence: 'recommended',
  },
  {
    id: 'pld-aflp',
    type: 'info',
    module: 2,
    title: 'Acute Fatty Liver of Pregnancy',
    body: '**Medical and obstetric emergency.** Usually third trimester; some present after delivery. Nausea, vomiting, abdominal pain, fatigue, thirst and polyuria, then jaundice or confusion. [2]\n\n**Swansea criteria: 6 or more, with no other explanation** [7]\n\n| Group | Criteria |\n|---|---|\n| Symptoms | Vomiting; abdominal pain; polydipsia or polyuria; encephalopathy |\n| Bilirubin | Above 14 µmol/L (about 0.8 mg/dL) |\n| Glucose | Below 4 mmol/L (72 mg/dL) |\n| Uric acid | Above 340 µmol/L (5.7 mg/dL) |\n| White cells | Above 11 × 10⁹/L |\n| AST or ALT | Above 42 U/L |\n| Ammonia | Above 47 µmol/L |\n| Creatinine | Above 150 µmol/L (1.7 mg/dL) |\n| Clotting | PT above 14 seconds or aPTT above 34 seconds |\n| Ultrasound | Ascites or bright liver |\n| Biopsy | Microvesicular steatosis |\n\n**Intensive care** for encephalopathy, raised lactate, MELD 30 or more, or a Swansea score above 7. [2]',
    citation: [2, 7],
    next: 'pld-aflp-deliver',
    summary: 'Six or more Swansea criteria: treat as fatty liver of pregnancy and prepare for delivery',
    safetyLevel: 'critical',
  },
  {
    id: 'pld-aflp-deliver',
    type: 'result',
    module: 3,
    title: 'Stabilize and Deliver',
    body: '**Correct first, then deliver without delay** [2]\n\n1. Glucose: [Dextrose](#/drug/dextrose/hypoglycemia-adult), then recheck often\n2. Coagulopathy: blood products with obstetrics and anesthesia\n3. Metabolic acidosis\n4. Delivery, with the mode chosen jointly by obstetrics, hepatology and the team\n\n**Also** [2]\n\n• Intensive care; early call to a liver transplant center if liver failure is severe\n• N-acetylcysteine can be considered in intensive care; there is no direct evidence in this disease\n• Plasma exchange after delivery can be considered at experienced centers\n• Misoprostol may be less suitable for induction in liver failure; it is activated in the liver\n\nWatch for bleeding, kidney injury and diabetes insipidus after delivery. [2] Tell pediatrics: some cases are linked to a fetal fatty acid oxidation disorder. [2]',
    recommendation: 'Admit to intensive care, correct glucose and clotting, and deliver.',
    citation: [2],
    confidence: 'definitive',
    safetyLevel: 'critical',
  },
  {
    id: 'pld-hellp',
    type: 'result',
    module: 3,
    title: 'Preeclampsia or HELLP',
    body: '**Hemolysis, raised liver enzymes and low platelets.** It can start new up to 2 weeks after delivery. [2]\n\n• [HELLP criteria](#/tree/htn-pregnancy/node/htnp-hellp)\n• [HELLP management](#/tree/htn-pregnancy/node/htnp-hellp-mgmt)\n• Abdominal, epigastric or right shoulder pain: ultrasound for liver hematoma [2]\n\nAlso check glucose and INR. Low glucose or encephalopathy points toward [fatty liver of pregnancy](#/node/pld-aflp). [7]',
    recommendation: 'Manage as HELLP in the hypertension in pregnancy consult with obstetrics at the bedside.',
    citation: [2, 7],
    confidence: 'recommended',
    safetyLevel: 'critical',
  },
  {
    id: 'pld-viral',
    type: 'result',
    module: 3,
    title: 'Hepatitis in Pregnancy',
    body: '**Disseminated herpes:** in a pregnant woman with fever and unexplained severe hepatitis, start IV acyclovir while testing. Skin lesions may be absent. [8]\n\n• [Acyclovir](#/drug/acyclovir/disseminated-hsv-hepatitis) 5 to 10 mg/kg IV every 8 hours [8]\n\n**Hepatitis E** carries much higher maternal mortality in pregnancy: ask about travel and send testing. [2]\n\n**Also think of** hepatitis A and B, acetaminophen and other drugs, gallstones and autoimmune disease: [Hepatitis](#/tree/hepatitis), [Acute jaundice](#/tree/acute-jaundice-hub).',
    recommendation: 'Admit severe hepatitis with obstetrics and hepatology. Give IV acyclovir now if herpes is possible.',
    treatment: {
      firstLine: { drug: 'Acyclovir', dose: '5 to 10 mg/kg', route: 'IV', frequency: 'Every 8 hours', duration: 'Until improved, then oral to complete more than 10 days' },
      monitoring: 'Liver tests, INR, creatinine; HSV PCR.',
    },
    citation: [2, 8],
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
];

export const PREGNANCY_LIVER_DISEASE_NODE_COUNT = PREGNANCY_LIVER_DISEASE_NODES.length;

export const PREGNANCY_LIVER_DISEASE_MODULE_LABELS = ['Stabilize', 'Sort', 'Treat'];

export const PREGNANCY_LIVER_DISEASE_CITATIONS: Citation[] = [
  { num: 1, text: 'European Association for the Study of the Liver. EASL Clinical Practice Guidelines on the management of liver diseases in pregnancy: intrahepatic cholestasis of pregnancy. J Hepatol. 2023;79(3):768-828. https://www.journal-of-hepatology.eu/article/S0168-8278(23)00181-2/fulltext' },
  { num: 2, text: 'European Association for the Study of the Liver. EASL Clinical Practice Guidelines on the management of liver diseases in pregnancy: HELLP, acute fatty liver of pregnancy and viral hepatitis. J Hepatol. 2023;79(3):768-828. https://pubmed.ncbi.nlm.nih.gov/37394016/' },
  { num: 3, text: 'Society for Maternal-Fetal Medicine, Lee RH, Greenberg M, Metz TD, Pettker CM. Consult Series #53: Intrahepatic cholestasis of pregnancy. Am J Obstet Gynecol. 2021;224(2):B2-B9. https://pubmed.ncbi.nlm.nih.gov/33197417/' },
  { num: 4, text: 'Society for Maternal-Fetal Medicine. Intrahepatic Cholestasis of Pregnancy. Patient Education Series, updated April 2024. https://s3.amazonaws.com/resources.online.smfm/PatientEd+PDFs/ICP+PDF+2024.pdf' },
  { num: 5, text: 'Ovadia C, Seed PT, Sklavounos A, et al. Association of adverse perinatal outcomes of intrahepatic cholestasis of pregnancy with biochemical markers: results of aggregate and individual patient data meta-analyses. Lancet. 2019;393:899-909. https://pubmed.ncbi.nlm.nih.gov/30773280/' },
  { num: 6, text: 'Chappell LC, Bell JL, Smith A, et al. Ursodeoxycholic acid versus placebo in women with intrahepatic cholestasis of pregnancy (PITCHES): a randomised controlled trial. Lancet. 2019;394:849-860. https://pubmed.ncbi.nlm.nih.gov/31378395/' },
  { num: 7, text: 'Lan J, Feng W, Liao S, et al. Risk factors for acute fatty liver of pregnancy complicated by acute liver failure: a retrospective study of 133 cases. BMC Pregnancy Childbirth. 2025;25:960 (Swansea criteria as published by Chng CL et al, Gut 2002). https://pmc.ncbi.nlm.nih.gov/articles/PMC12487482/' },
  { num: 8, text: 'CDC. STI Treatment Guidelines 2021: Genital Herpes (hepatitis and severe disease). https://www.cdc.gov/std/treatment-guidelines/herpes.htm' },
];
