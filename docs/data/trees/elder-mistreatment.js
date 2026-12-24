// myMedKitt: Elder Abuse and Neglect
// 3 modules: Interview and Exam → Report → Safety and Disposition
// Reporting law is written for Texas. Other states differ.
export const ELDER_MISTREATMENT_CRITICAL_ACTIONS = [
    { text: 'Interview the patient alone, with a professional interpreter if needed', nodeId: 'elm-screen' },
    { text: 'Texas: report immediately on cause to believe; proof is not required', nodeId: 'elm-report' },
    { text: 'Record every injury on a body diagram with photographs', nodeId: 'elm-record' },
    { text: 'Unsafe to return and unable to decide: admit', nodeId: 'elm-safety' },
];
export const ELDER_MISTREATMENT_NODES = [
    {
        id: 'elm-start',
        type: 'info',
        module: 1,
        title: 'Elder Abuse & Neglect',
        body: `[Elder Abuse & Neglect Steps Summary](#/info/elder-mistreatment-steps)

**Think of it** [10]

• Unexplained or repeated injuries, or "accident prone"
• Delay between the injury or illness and care
• Repeat ED visits or many different doctors
• Missed medicines or appointments
• Weight loss, pressure injury, poor hygiene, or fear that does not fit the story

**First**

• Treat the injuries and the illness
• Immediate danger: call security or 911
• Get the caregiver out of the room for the history; do not use family to interpret [10]`,
        citation: [10],
        next: 'elm-screen',
        summary: 'Treat the injuries, then get the patient alone',
        safetyLevel: 'warning',
    },
    {
        id: 'elm-screen',
        type: 'info',
        module: 1,
        title: 'Private Interview and Screen',
        body: `**Elder Abuse Suspicion Index: the last 12 months** [6][7]

| No. | Question |
|---|---|
| 1 | Have you relied on people for bathing, dressing, shopping, banking or meals? |
| 2 | Has anyone prevented you from getting food, clothes, medicine, glasses, hearing aids or medical care, or from being with people you wanted to be with? |
| 3 | Have you been upset because someone talked to you in a way that made you feel shamed or threatened? |
| 4 | Has anyone tried to force you to sign papers or use your money against your will? |
| 5 | Has anyone made you afraid, touched you in ways you did not want, or hurt you physically? |
| 6 | Doctor: poor eye contact, withdrawal, malnutrition, poor hygiene, cuts, bruises, inappropriate clothing or medicine adherence problems? |

A yes to any of questions 2 to 6 raises concern. Sensitivity 47%, specificity 75%: a negative screen does not clear the patient. [6][7] It was validated in clinic patients with a Mini-Mental score of 24 or higher. [7]

**ED Senior AID: built for ED patients 65 and older** [8][9]

• Start with the AMT4 cognitive screen
• If you need help with daily tasks, is that person always there when you need them? (a "no" is concerning)
• Has anyone close to you threatened you or made you feel bad?
• Has anyone close to you called you names or put you down?
• Has anyone told you that you give them too much trouble?
• Has anyone tried to force you to sign papers or use your money against your will?
• Has anyone close to you tried to hurt you or harm you?

Sensitivity 94%, specificity 84%, with wide confidence intervals. [9] Examine the whole body if the patient cannot report, the answer is uncertain, or you suspect abuse. [8]`,
        citation: [6, 7, 8, 9],
        next: 'elm-exam',
        summary: 'Ask alone. A negative screen does not rule it out',
    },
    {
        id: 'elm-exam',
        type: 'question',
        module: 1,
        title: 'Is there cause for concern?',
        body: `**Undress and examine the whole body**

| Finding | What it suggests |
|---|---|
| Bruises over 5 cm; face, outer right arm, back, chest or buttocks [11] | Physical abuse |
| Injury of face, teeth or neck with no limb injury [13] | Physical abuse more than a fall |
| Neck, ear or left cheek injury [13] | Uncommon in unintentional falls |
| Patterned injuries, burns, wrist or ankle restraint marks, mouth injuries, scalp hematomas [10] | Physical abuse |
| Malnutrition, dehydration, pressure injuries, poor hygiene, long toenails, dirty clothing [10] | Neglect |
| Genital trauma or infection [8] | Sexual abuse: [Sexual assault workup](#/tree/dfsa-workup) |

Nearly 90% of accidental bruises in older adults are on the limbs, and color does not date a bruise. [12]

**Tests as the findings direct** [10]

• Blood count, chemistry and CK: anemia, dehydration, rhabdomyolysis
• Temperature: hypothermia or hyperthermia
• Drug levels when available: low levels suggest withheld medicine, high or unprescribed drugs suggest poisoning
• Image injuries; an injury that needs more force than the story gives is concerning`,
        citation: [8, 10, 11, 12, 13],
        options: [
            { label: 'Concern for abuse, neglect or exploitation', description: 'Includes self-neglect', next: 'elm-record', urgency: 'urgent' },
            { label: 'No concern after private history and exam', next: 'elm-noconcern' },
        ],
        summary: 'Compare every injury with the story',
    },
    {
        id: 'elm-record',
        type: 'info',
        module: 2,
        title: 'Record What You Found',
        body: `**Write** [7][10]

• The patient and caregiver accounts, in their own words, and where they differ
• Each injury on a body diagram: site, size, shape, stage of healing
• Photographs in the chart, following hospital policy
• Hygiene, clothing, nutrition, and how the patient and caregiver behave together

Where possible, have a second staff member present for the exam. [7]

**Do not accuse or confront the caregiver.** It can make the return home more dangerous.`,
        citation: [7, 10],
        next: 'elm-report',
        summary: 'Body diagram, photographs, and exact quotes',
    },
    {
        id: 'elm-report',
        type: 'info',
        module: 2,
        title: 'Report It',
        body: `**Texas law. Other states differ: check your own.**

Anyone with cause to believe that a person 65 or older, or an adult with a disability, is abused, neglected or exploited must report immediately. This includes physicians, even with confidential information. Self-neglect counts. [1]

| Where the patient lives | Report to |
|---|---|
| Home or community | Adult Protective Services: 1-800-252-5400 or txabusehotline.org [3] |
| Nursing home or assisted living | Texas HHSC: 800-458-9858, staffed weekdays 7 a.m. to 7 p.m.; report immediately by phone or online [2][4] |
| Emergency or immediate danger | 911 first [3] |

**Include** [1]

• Name, age and address of the patient
• Name and address of the caregiver
• Nature and extent of the condition
• How you know
• Anything else relevant

**Protections and penalties** [1]

• You are immune from civil and criminal liability unless you report in bad faith or with malice
• Your identity is confidential
• Knowingly failing to report is at least a Class A misdemeanor

**HIPAA** permits this report. Tell the patient it has been or will be made, unless telling would put them at risk of serious harm, or you would be telling a representative you believe is responsible. [5]

Calling the report does not replace police when a crime or immediate danger is present.`,
        citation: [1, 2, 3, 4, 5],
        next: 'elm-safety',
        summary: 'Texas: report now to 1-800-252-5400; you do not need proof',
        safetyLevel: 'critical',
    },
    {
        id: 'elm-safety',
        type: 'question',
        module: 3,
        title: 'Is it safe to go home tonight?',
        body: `Ask who will be there, who controls food, medicine and money, and whether a weapon or a threat is involved. Get social work or case management now.

A report alone does not protect the patient tonight. Texas requires APS to start an investigation within 24 hours, but its rules may set longer priorities for some reports. [1]`,
        citation: [1],
        options: [
            { label: 'Needs medical care or has no safe place', next: 'elm-admit', urgency: 'critical' },
            { label: 'Patient wants to return despite the risk', next: 'elm-capacity', urgency: 'urgent' },
            { label: 'Safe plan in place', description: 'Safe caregiver or other place to stay', next: 'elm-home' },
        ],
        summary: 'Decide where the patient sleeps tonight',
    },
    {
        id: 'elm-capacity',
        type: 'question',
        module: 3,
        title: 'Can the patient make this decision?',
        body: `Test capacity for this decision: [Capacity Assessment](#/tree/capacity-assessment). Ask psychiatry if you are unsure. [10]

Interview alone again. Fear or control by the other person can shape the answer.

**Threat to life or safety and no capacity:** APS can ask a probate court for an emergency protective order. The petition needs a physician report stating the threat and the incapacity. [1]`,
        citation: [1, 10],
        options: [
            { label: 'Has capacity', description: 'The choice is respected', next: 'elm-home' },
            { label: 'Lacks capacity or uncertain', next: 'elm-admit', urgency: 'critical' },
        ],
        summary: 'A patient with capacity may refuse help; the report still goes in',
    },
    {
        id: 'elm-admit',
        type: 'result',
        module: 3,
        title: 'Admit and Protect',
        body: `• Admit for the injuries or illness, or because there is no safe discharge [10]
• Tell the admitting team who must not visit and who holds decision authority; check any surrogate is not the suspected person
• Hand off the report confirmation number and the APS contact
• Social work follows until a safe destination exists`,
        recommendation: 'Admit. Keep the patient away from the suspected person, complete the report, and arrange a safe destination with social work and protective services.',
        citation: [1, 10],
        confidence: 'recommended',
    },
    {
        id: 'elm-home',
        type: 'result',
        module: 3,
        title: 'Discharge With a Safety Plan',
        body: `• Report already made [1]
• Safe place and safe transport confirmed
• Give 911 and the Texas Abuse Hotline, 1-800-252-5400, privately if a written copy could be found [3]
• Primary care follow-up within days; home health or community services as needed
• If the patient with capacity refuses help, record the risks you explained and that they may return at any time [10]`,
        recommendation: 'Discharge only with the report made, a safety plan, a private way to get help, and early follow-up.',
        citation: [1, 3, 10],
        confidence: 'recommended',
    },
    {
        id: 'elm-noconcern',
        type: 'result',
        module: 3,
        title: 'No Concern Found',
        body: `• Record the private history and exam
• Treat the presenting problem
• Caregiver strain or unmet needs: refer to social work
• New findings or a changed story: screen again. The screening questions miss cases. [6]`,
        recommendation: 'No report is needed if you have no cause to believe there is abuse, neglect or exploitation. Arrange help for unmet care needs.',
        citation: [1, 6],
        confidence: 'consider',
    },
];
export const ELDER_MISTREATMENT_NODE_COUNT = ELDER_MISTREATMENT_NODES.length;
export const ELDER_MISTREATMENT_MODULE_LABELS = ['Interview and Exam', 'Report', 'Safety and Disposition'];
export const ELDER_MISTREATMENT_CITATIONS = [
    { num: 1, text: 'Texas Human Resources Code, Chapter 48: sections 48.002, 48.051, 48.052, 48.054, 48.101, 48.151, 48.208. https://statutes.capitol.texas.gov/Docs/HR/htm/HR.48.htm' },
    { num: 2, text: 'Texas Health and Safety Code, Chapter 260A, sections 260A.001 and 260A.002. https://statutes.capitol.texas.gov/Docs/HS/htm/HS.260A.htm' },
    { num: 3, text: 'Texas Department of Family and Protective Services. Report Abuse. https://www.dfps.texas.gov/Contact_Us/report_abuse.asp' },
    { num: 4, text: 'Texas Health and Human Services. Complaint and Incident Intake. https://www.hhs.texas.gov/contact/complaints-appeals/complaint-incident-intake' },
    { num: 5, text: '45 CFR 164.512(c). Disclosures about victims of abuse, neglect, or domestic violence. https://www.law.cornell.edu/cfr/text/45/164.512' },
    { num: 6, text: 'Yaffe MJ, Wolfson C, Lithwick M, Weiss D. Development and validation of a tool to improve physician identification of elder abuse: the Elder Abuse Suspicion Index (EASI). J Elder Abuse Negl. 2008;20(3):276-300. https://pubmed.ncbi.nlm.nih.gov/18928055/' },
    { num: 7, text: 'Alqadiri S, MacLeod H, Huang SCC, Molnar F, Frank C. Key signs and strategies for recognizing elder abuse (reproduces the EASI). Can Fam Physician. 2022;68(10):746-747. https://pmc.ncbi.nlm.nih.gov/articles/PMC9833147/' },
    { num: 8, text: 'Platts-Mills TF, Dayaa JA, Reeve BB, et al. Development of the Emergency Department Senior Abuse Identification (ED Senior AID) tool. J Elder Abuse Negl. 2018;30(4):247-270. https://pmc.ncbi.nlm.nih.gov/articles/PMC6774613/' },
    { num: 9, text: 'Platts-Mills TF, Hurka-Richardson K, Shams RB, et al. Multicenter validation of an emergency department-based screening tool to identify elder abuse. Ann Emerg Med. 2020;76(3):280-290. https://pubmed.ncbi.nlm.nih.gov/32828327/' },
    { num: 10, text: 'Rosen T, Stern ME, Elman A, Mulcare MR. Identifying and initiating intervention for elder abuse and neglect in the emergency department. Clin Geriatr Med. 2018;34(3):435-451. https://pmc.ncbi.nlm.nih.gov/articles/PMC6057151/' },
    { num: 11, text: 'Wiglesworth A, Austin R, Corona M, et al. Bruising as a marker of physical elder abuse. J Am Geriatr Soc. 2009;57(7):1191-1196. https://pubmed.ncbi.nlm.nih.gov/19558476/' },
    { num: 12, text: 'Mosqueda L, Burnight K, Liao S. The life cycle of bruises in older adults. J Am Geriatr Soc. 2005;53(8):1339-1343. https://pubmed.ncbi.nlm.nih.gov/16078959/' },
    { num: 13, text: 'Rosen T, LoFaso VM, Bloemen EM, et al. Identifying injury patterns associated with physical elder abuse: analysis of legally adjudicated cases. Ann Emerg Med. 2020;76(3):266-276. https://pubmed.ncbi.nlm.nih.gov/32534832/' },
];
