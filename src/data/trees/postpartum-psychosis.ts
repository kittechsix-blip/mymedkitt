// MedKitt: Postpartum Psychosis and Mania
// 4 modules: Danger → Assess → Treat → Disposition
// Agitation doses stay in acute-agitation; suicide care in suicidal-patient; seizure and severe blood pressure in eclampsia.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const POSTPARTUM_PSYCHOSIS_CRITICAL_ACTIONS = [
  { text: 'Never leave the patient alone with the baby', nodeId: 'ppp-baby' },
  { text: 'Psychosis or mania after birth is a psychiatric emergency: admit', nodeId: 'ppp-dispo' },
  { text: 'Look for a medical cause before calling it psychiatric', nodeId: 'ppp-mimics' },
  { text: 'Ask directly about suicide and harm to the baby', nodeId: 'ppp-baby' },
];

export const POSTPARTUM_PSYCHOSIS_NODES: DecisionNode[] = [
  {
    id: 'ppp-start',
    type: 'info',
    module: 1,
    title: 'Postpartum Psychosis and Mania',
    body: '[Postpartum Psychosis & Mania Steps Summary](#/info/postpartum-psychosis-steps)\n\n**First minutes**\n\n• One-to-one observation. Do not leave the patient alone with the baby [3]\n• Find out where the baby and any other children are and who is caring for them\n• Temperature, blood pressure, glucose and oxygen saturation\n• Call psychiatry and obstetrics now\n• Seizure or severe blood pressure: [Eclampsia](#/tree/eclampsia)\n• Fever or uterine or breast tenderness: [Peripartum Infection](#/tree/peripartum-infection) and [Sepsis](#/tree/sepsis)\n\n**Think of it** in the weeks after birth, most often the first 2 weeks: little or no sleep, racing or rapidly shifting mood, confusion, delusions that often involve the baby. It can look normal for a while and then worsen fast. [2][3]',
    citation: [2, 3],
    next: 'ppp-triage',
    summary: 'Protect the patient and baby, then call psychiatry and obstetrics',
    safetyLevel: 'critical',
  },
  {
    id: 'ppp-triage',
    type: 'question',
    module: 1,
    title: 'Which picture fits?',
    body: 'Collateral from the partner or family matters. Symptoms come and go, so a calm interview does not exclude psychosis. [3]',
    citation: [3],
    options: [
      { label: 'Psychosis, mania or confusion after birth', next: 'ppp-baby', urgency: 'critical' },
      { label: 'Low mood, anxiety or frightening thoughts, no psychosis', next: 'ppp-depression', urgency: 'urgent' },
      { label: 'Mania not related to a recent birth', next: 'ppp-mania', urgency: 'urgent' },
    ],
    summary: 'Any psychosis, mania or confusion after birth is the emergency path',
  },
  {
    id: 'ppp-baby',
    type: 'info',
    module: 1,
    title: 'Baby and Patient Safety',
    body: 'Psychosis or mania after birth carries a risk of suicide and of infant killing. [1] Risk changes by the hour. [3]\n\n**Keep them safe**\n\n• The patient and the baby are not left alone together. Visits are supervised [3]\n• Remove means of harm, use a safe room, search belongings per policy\n• Follow local child safeguarding rules if there is concern for a child [2]\n\n**Ask directly** [2][3]\n\n• Thoughts of ending your life, or of not waking up?\n• Thoughts of harming the baby, or of the baby being better off dead?\n• Do you believe something is wrong with the baby, or that the baby is not yours or is in danger?\n• Are voices telling you to do anything?\n• How are you sleeping? How do you feel toward the baby?\n\nScreen with the [Suicide Screen](#/calculator/cssrs-screen) and see [Suicidal Patient](#/tree/suicidal-patient). A denial does not clear a psychotic patient.',
    citation: [1, 2, 3],
    next: 'ppp-mimics',
    summary: 'No unsupervised time with the baby; ask about suicide and harm',
    safetyLevel: 'critical',
  },
  {
    id: 'ppp-mimics',
    type: 'info',
    module: 2,
    title: 'Look for a Medical Cause',
    body: 'Medical causes must be excluded in every patient. [3]\n\n| Cause | Clue | Test or next step |\n|---|---|---|\n| Preeclampsia or eclampsia | Blood pressure, headache, vision, seizure | [Eclampsia](#/tree/eclampsia) |\n| Infection | Fever, endometritis, mastitis | [Peripartum Infection](#/tree/peripartum-infection) |\n| Thyroid disease | Heart rate, tremor, goiter | TSH, free T4, thyroid peroxidase antibodies |\n| Autoimmune encephalitis | Seizure, abnormal movements, stiffness on antipsychotic | Serum NMDA antibodies and brain imaging |\n| Venous sinus thrombosis | Headache, seizure, deficit | CT or MR venography: [Venous Sinus Thrombosis](#/tree/cvst) |\n| Urea cycle disorder | Confusion, drowsiness, coma | Ammonia |\n| Drugs or withdrawal | History, pupils, vital signs | Urine drug screen, medication list |\n| Sheehan syndrome | Heavy bleeding at birth, slowed thinking | Pituitary hormones |\n\n**Order** [3]: blood count, chemistry, calcium, thyroid tests, urine drug screen, B12, folate, thiamine. Add urinalysis and others by the exam.\n\n**Image the brain** for headache, seizure, deficit, reduced consciousness or abnormal movements. Routine imaging without these is not supported. [3][5][6]\n\nAutoimmune encephalitis was found in 4 of 96 women with postpartum psychosis, 2 with NMDA receptor antibodies. [5] See [Autoimmune Encephalitis](#/tree/autoimmune-encephalitis). Thyroid: [Thyroid Emergencies](#/tree/thyroid). Ammonia can explain coma after delivery. [7]',
    citation: [3, 5, 6, 7],
    next: 'ppp-medicines',
    summary: 'Exclude eclampsia, infection, thyroid, clot and encephalitis',
  },
  {
    id: 'ppp-medicines',
    type: 'info',
    module: 3,
    title: 'Calming, Medicines and Breastfeeding',
    body: '**Calm the room first**: quiet, dim, one staff member, family support. Let the patient sleep. [3]\n\n**Agitation or no sleep**\n\n• Benzodiazepine: [Lorazepam](#/drug/lorazepam/agitation), preferred in breastfeeding [3]\n• Antipsychotic: [Olanzapine](#/drug/olanzapine/agitation) [3]\n• Do not give IM olanzapine with a parenteral benzodiazepine: excess sedation and cardiorespiratory depression [10]\n• Full agitation plan and doses: [Acute Agitation](#/tree/acute-agitation)\n\n**Watch** for stiffness or abnormal movements after haloperidol or other antipsychotics. It can point to NMDA receptor encephalitis. [5]\n\n**Lithium** has the best evidence and is usually added with an antipsychotic. [3][4] Psychiatry starts it, with levels, kidney and thyroid tests. [11] Do not start it from the ED.\n\n**Valproate**: avoid. [2]\n\n**Catatonia** is common. It needs lorazepam and psychiatry. [3]\n\n**ECT** is an option when fast response is needed or medicines fail. [3]\n\n**Breastfeeding**\n\n• Decide with psychiatry. Night feeding costs sleep, which can worsen psychosis [3]\n• Lorazepam: watch the baby for sedation, poor feeding and poor weight gain [9]\n• Olanzapine: low levels in milk; watch the baby for sedation [3][10]\n• Lithium: generally do not breastfeed [3][11]',
    citation: [2, 3, 4, 5, 9, 10, 11],
    next: 'ppp-dispo',
    summary: 'Lorazepam and an antipsychotic; psychiatry starts lithium',
    safetyLevel: 'warning',
  },
  {
    id: 'ppp-depression',
    type: 'question',
    module: 2,
    title: 'Depression, Anxiety or Intrusive Thoughts',
    body: '| Condition | What it looks like |\n|---|---|\n| Baby blues | Mood swings, tearful, poor sleep; settles in a few days [3] |\n| Postpartum depression | Low mood that persists; no psychosis. Onset very early is less typical [3] |\n| Intrusive thoughts | Unwanted, distressing thoughts of harm to the baby; common in new mothers [8] |\n| Psychosis | Rapid worsening, little sleep, confusion, delusions; may not see the thoughts as wrong [3] |\n\nUnwanted thoughts of harming the baby were reported by about 4 in 10 new mothers in one study and did not predict aggression. [8] This applies to distressing, unwanted thoughts in a patient who is not psychotic. A belief or plan is different.\n\nScreen mood with a validated tool such as the Edinburgh Postnatal Depression Scale or PHQ-9, and ask about self-harm. [2]',
    citation: [2, 3, 8],
    options: [
      { label: 'No psychosis, no suicidal intent, no intent to harm', next: 'ppp-outpatient' },
      { label: 'Suicidal intent or intent to harm the baby', next: 'ppp-dispo', urgency: 'critical' },
      { label: 'Any psychosis, mania or confusion', next: 'ppp-baby', urgency: 'critical' },
    ],
    summary: 'Unwanted thoughts differ from delusions; check for both',
  },
  {
    id: 'ppp-mania',
    type: 'question',
    module: 2,
    title: 'Mania Screen',
    body: '**Ask the patient and family**\n\n• Sleeping much less and not tired?\n• Unusually high, irritable or energetic?\n• Talking fast, racing thoughts, many new plans?\n• Spending, sexual or other risky behavior that is out of character?\n• Grandiose or paranoid beliefs?\n• How many days? Overactivity or disinhibition for 4 days or more needs a specialist assessment [12]\n\n**Before calling it bipolar**: exclude drugs, medicines such as steroids or stimulants, thyroid and neurologic disease. [13] Ask about antidepressants. [13]\n\nMania or severe depression, or danger to self or others, needs urgent specialist assessment. [12]',
    citation: [12, 13],
    options: [
      { label: 'Manic now, psychotic or unsafe', next: 'ppp-mania-care', urgency: 'critical' },
      { label: 'Past episodes only, well and safe now', next: 'ppp-mania-followup' },
    ],
    summary: 'Exclude drugs and medical causes, then get urgent psychiatry',
  },
  {
    id: 'ppp-mania-care',
    type: 'result',
    module: 4,
    title: 'Mania: Treat and Admit',
    body: '• Calm setting, sleep, one-to-one if unsafe\n• Agitation: [Acute Agitation](#/tree/acute-agitation)\n• Taking an antidepressant: stop or consider stopping it with psychiatry [12][13]\n• Not on an antipsychotic or mood stabilizer: psychiatry may offer haloperidol, olanzapine, quetiapine or risperidone [12]\n• Already on lithium: check a level [12]. Toxicity: [Lithium Toxicity](#/tree/lithium-toxicity)\n• Avoid valproate in anyone who could become pregnant [2][12]\n• Pregnancy test',
    recommendation: 'Get urgent psychiatry and admit a patient who is manic and psychotic or unsafe.',
    citation: [2, 12, 13],
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
  {
    id: 'ppp-mania-followup',
    type: 'result',
    module: 4,
    title: 'Past Mania, Stable Now',
    body: '• Refer to psychiatry and share the history with primary care [12]\n• Pregnant or planning pregnancy: the risk of relapse after birth is high. Refer to perinatal psychiatry to plan ahead [3]\n• Return for less sleep, racing thoughts, unusual behavior or any thought of harm',
    recommendation: 'Discharge with psychiatry follow-up if well, safe and supported.',
    citation: [3, 12],
    confidence: 'consider',
  },
  {
    id: 'ppp-dispo',
    type: 'result',
    module: 4,
    title: 'Admit: Psychiatric Emergency',
    body: '• Admit. A mother and baby unit is best where one exists; otherwise a psychiatric unit with supervised time with the baby [2][3]\n• Specialist assessment for sudden-onset symptoms within 4 hours of referral [2]\n• Do not discharge with outpatient follow-up\n• Medical cause not yet excluded: admit to medicine or obstetrics with psychiatry and one-to-one\n• Refusing care: follow local law for an emergency hold\n• Arrange safe care for the baby and children, and support the partner or family\n• Tell the obstetrician and primary care',
    recommendation: 'Admit with one-to-one safety and no unsupervised time with the baby.',
    citation: [1, 2, 3],
    confidence: 'definitive',
    safetyLevel: 'critical',
  },
  {
    id: 'ppp-outpatient',
    type: 'result',
    module: 4,
    title: 'Depression or Anxiety: Close Follow-Up',
    body: '**Only if** no psychosis or mania, no suicidal intent, no intent to harm, and a support person at home\n\n• Refer to perinatal mental health, or primary care and obstetrics, with a date [2]\n• Family history of severe perinatal illness, bipolar disorder or past psychosis: urgent psychiatry, since psychosis risk is higher [2][3]\n• Safety plan and crisis line\n• Return for not sleeping, confusion, strange beliefs, hearing voices, or thoughts of harm',
    recommendation: 'Discharge with prompt follow-up, a safety plan and return precautions the family understands.',
    citation: [2, 3],
    confidence: 'consider',
  },
];

export const POSTPARTUM_PSYCHOSIS_NODE_COUNT = POSTPARTUM_PSYCHOSIS_NODES.length;

export const POSTPARTUM_PSYCHOSIS_MODULE_LABELS = ['Danger', 'Assess', 'Treat', 'Disposition'];

export const POSTPARTUM_PSYCHOSIS_CITATIONS: Citation[] = [
  { num: 1, text: 'Bergink V, Rasgon N, Wisner KL. Postpartum psychosis: madness, mania, and melancholia in motherhood. Am J Psychiatry. 2016;173(12):1179-1188. https://pubmed.ncbi.nlm.nih.gov/27609245/' },
  { num: 2, text: 'National Institute for Health and Care Excellence. Antenatal and postnatal mental health: clinical management and service guidance. CG192. https://www.nice.org.uk/guidance/cg192/chapter/Recommendations' },
  { num: 3, text: 'Jairaj C, Seneviratne G, Bergink V, et al. Postpartum psychosis: a proposed treatment algorithm. J Psychopharmacol. 2023;37(10):960-970. https://pmc.ncbi.nlm.nih.gov/articles/PMC10612381/' },
  { num: 4, text: 'Bergink V, Burgerhout KM, Koorengevel KM, et al. Treatment of psychosis and mania in the postpartum period. Am J Psychiatry. 2015;172(2):115-123. https://pubmed.ncbi.nlm.nih.gov/25640930/' },
  { num: 5, text: 'Bergink V, Armangue T, Titulaer MJ, et al. Autoimmune encephalitis in postpartum psychosis. Am J Psychiatry. 2015;172(9):901-908. https://pmc.ncbi.nlm.nih.gov/articles/PMC4854531/' },
  { num: 6, text: 'Saposnik G, Bushnell C, Coutinho JM, et al. Diagnosis and management of cerebral venous thrombosis: a scientific statement from the American Heart Association. Stroke. 2024;55(3):e77-e90. https://pubmed.ncbi.nlm.nih.gov/38284265/' },
  { num: 7, text: 'Peterson DE. Acute postpartum mental status change and coma caused by previously undiagnosed ornithine transcarbamylase deficiency. Obstet Gynecol. 2003;102(5 Pt 2):1212-1215. https://pubmed.ncbi.nlm.nih.gov/14607061/' },
  { num: 8, text: 'Fairbrother N, Collardeau F, Woody SR, et al. Postpartum thoughts of infant-related harm and obsessive-compulsive disorder: relation to maternal physical aggression toward the infant. J Clin Psychiatry. 2022;83(2):21m14006. https://pubmed.ncbi.nlm.nih.gov/35235718/' },
  { num: 9, text: 'Ativan (lorazepam) injection prescribing information, lactation. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5fc0e987-61c9-40c4-b0d5-fcea07c8733e' },
  { num: 10, text: 'Zyprexa (olanzapine) prescribing information, warnings and lactation. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b418946a-1ab4-4d89-a012-d94fc361a3c4' },
  { num: 11, text: 'Lithobid (lithium carbonate) prescribing information, boxed warning and nursing mothers. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f7f5b69a-c2a1-4586-a189-1475d41387c0' },
  { num: 12, text: 'National Institute for Health and Care Excellence. Bipolar disorder: assessment and management. CG185. https://www.nice.org.uk/guidance/cg185/chapter/Recommendations' },
  { num: 13, text: 'Yatham LN, Kennedy SH, Parikh SV, et al. CANMAT and ISBD 2018 guidelines for the management of patients with bipolar disorder. Bipolar Disord. 2018;20(2):97-170. https://pmc.ncbi.nlm.nih.gov/articles/PMC5947163/' },
];
