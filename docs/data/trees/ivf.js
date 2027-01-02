// myMedKitt: IVF Complications (tree id ivf). First Look -> Cycle Stage -> Retrieval -> Torsion and OHSS -> Early Pregnancy -> Clots, Drugs, Hand-off
// Built 2026-12-17 from /tmp/ivf/sources.md only. Pending clinical sign-off. Based on the Ob/Gyn-Kitt art-hub evidence file; nothing is ported from older myMedKitt consults.
// Citation numbers match the numbered reference list in sources.md (gaps are references that were read but not used here).
// OHSS treatment (fluids, albumin, paracentesis technique) is NOT stated here: the OHSS consult owns it. RCOG 2026 and that consult disagree on fluids; flagged for Andy.
// Practical prompts that are not study findings are labeled "App prompt" in the text.
export const IVF_CITATIONS = [
    { num: 1, text: 'ASRM Practice Committee · Prevention of moderate and severe ovarian hyperstimulation syndrome: a guideline. Fertil Steril 2024;121(2):230-245 https://pubmed.ncbi.nlm.nih.gov/38099867/' },
    { num: 2, text: 'RCOG · The Management of Ovarian Hyperstimulation Syndrome, Green-top Guideline No. 5, 4th ed. BJOG 2026;133:e50-e69 https://doi.org/10.1111/1471-0528.70195' },
    { num: 3, text: 'RCOG · Reducing the Risk of Venous Thromboembolism during Pregnancy and the Puerperium, Green-top Guideline 37a (2015, amended 2023) https://www.rcog.org.uk/media/m4mbpjwi/gtg-no37a-2015_amended-2023.pdf' },
    { num: 4, text: 'ASRM Practice Committee · Prevention and treatment of moderate and severe ovarian hyperstimulation syndrome. Fertil Steril 2016;106(7):1634-1647 https://doi.org/10.1016/j.fertnstert.2016.08.048' },
    { num: 5, text: 'ESHRE · Ovarian stimulation for IVF/ICSI guideline, 2025 update. Hum Reprod 2026 https://pmc.ncbi.nlm.nih.gov/articles/PMC13061131/' },
    { num: 6, text: 'Levi-Setti PE et al. · Appraisal of clinical complications after 23,827 oocyte retrievals. Fertil Steril 2018;109(6):1038-1043 https://pubmed.ncbi.nlm.nih.gov/29871795/' },
    { num: 7, text: "D'Angelo A et al. · Recommendations for good practice in ultrasound: oocyte pick up. Hum Reprod Open 2019 https://pmc.ncbi.nlm.nih.gov/articles/PMC6903452/" },
    { num: 8, text: 'Ludwig AK et al. · Perioperative and post-operative complications of transvaginal ultrasound-guided oocyte retrieval: prospective study of more than 1000 retrievals. Hum Reprod 2006;21(12):3235-3240 https://pubmed.ncbi.nlm.nih.gov/16877373/' },
    { num: 9, text: 'Ozaltin S, Kumbasar S, Savan K · Complications developing during and after transvaginal ultrasound-guided oocyte retrieval. Ginekol Pol 2018;89(1):1-6 https://pubmed.ncbi.nlm.nih.gov/29411339/' },
    { num: 10, text: 'Bodri D et al. · Complications related to ovarian stimulation and oocyte retrieval in 4052 oocyte donor cycles. Reprod Biomed Online 2008;17(2):237-243 https://pubmed.ncbi.nlm.nih.gov/18681998/' },
    { num: 11, text: 'Cirillo F et al. · Hemoperitoneum after oocyte retrieval in women undergoing ART, 2017-2022. Eur J Obstet Gynecol Reprod Biol 2026;325:115339 https://pubmed.ncbi.nlm.nih.gov/42526230/' },
    { num: 12, text: 'Chen et al. · Intra-abdominal hemorrhage following ultrasound-guided transvaginal oocyte retrieval: 25 cases. AJOG Glob Rep 2025 https://pmc.ncbi.nlm.nih.gov/articles/PMC12206148/' },
    { num: 13, text: 'Kalaitzopoulos DR et al. · Fertility preservation in women with endometriosis. J Int Med Res 2026;54(2) https://pmc.ncbi.nlm.nih.gov/articles/PMC12924948/' },
    { num: 14, text: 'Tramontano L et al. · Fertility Preservation in Women with Endometriosis. Medicina 2026;62(10):1899 https://pmc.ncbi.nlm.nih.gov/articles/PMC13706754/' },
    { num: 15, text: 'Kwan I, Wang R, Pearce E, Bhattacharya S · Pain relief for women undergoing oocyte retrieval for assisted reproduction. Cochrane Database Syst Rev 2018;5:CD004829 https://pubmed.ncbi.nlm.nih.gov/29761478/' },
    { num: 16, text: 'Perkins KM, Boulet SL, Kissin DM, Jamieson DJ · Risk of ectopic pregnancy associated with assisted reproductive technology in the United States, 2001-2011. Obstet Gynecol 2015;125(1):70-78 https://pubmed.ncbi.nlm.nih.gov/25560107/' },
    { num: 17, text: 'Clayton HB et al. · Heterotopic and intrauterine-only pregnancy outcomes after ART, US 1999-2002. Fertil Steril 2007;87(2):303-309 https://pubmed.ncbi.nlm.nih.gov/17113092/' },
    { num: 18, text: 'Tal J, Haddad S, Gordon N, Timor-Tritsch I · Heterotopic pregnancy after ovulation induction and ART: literature review 1971-1993. Fertil Steril 1996;66(1):1-12 https://pubmed.ncbi.nlm.nih.gov/8752602/' },
    { num: 19, text: 'Li XH, Ouyang Y, Lu GX · Value of transvaginal sonography in diagnosing heterotopic pregnancy after IVF-ET. Ultrasound Obstet Gynecol 2013;41(5):563-569 https://pubmed.ncbi.nlm.nih.gov/23610036/' },
    { num: 20, text: 'Farren J, Al Wattar BH, Jurkovic D · The diagnosis and management of extrauterine and uterine ectopic pregnancy. Hum Reprod Update 2026;32(1):2-32 https://pmc.ncbi.nlm.nih.gov/articles/PMC12922837/' },
    { num: 21, text: 'Elsayed et al. · Heterotopic Pregnancy: Case Series and Review. Case Rep Obstet Gynecol 2023 https://pmc.ncbi.nlm.nih.gov/articles/PMC10181901/' },
    { num: 23, text: 'Dooley WM et al. · Single-visit protocol for pregnancy of unknown location following IVF. Hum Reprod 2024;39(3):509-515 https://pubmed.ncbi.nlm.nih.gov/38265302/' },
    { num: 24, text: 'ACOG · Committee Opinion No. 783: Adnexal Torsion in Adolescents. Obstet Gynecol 2019;134(2):e56-e63 https://pubmed.ncbi.nlm.nih.gov/31348225/' },
    { num: 25, text: 'Albayram F, Hamper UM · Ovarian and adnexal torsion: spectrum of sonographic findings with pathologic correlation. J Ultrasound Med 2001;20(10):1083-1089 https://pubmed.ncbi.nlm.nih.gov/11587015/' },
    { num: 26, text: 'Nizar K et al. · Doppler studies of the ovarian venous blood flow in the diagnosis of adnexal torsion. J Clin Ultrasound 2009;37(8):436-439 https://pubmed.ncbi.nlm.nih.gov/19670236/' },
    { num: 27, text: 'Grunau GL, Harris A, Buckley J, Todd NJ · Diagnosis of Ovarian Torsion: Is It Time to Forget About Doppler? J Obstet Gynaecol Can 2018;40(7):871-875 https://pubmed.ncbi.nlm.nih.gov/29681508/' },
    { num: 28, text: 'Berkkanoglu M et al. · Risk of ovarian torsion is reduced in GnRH agonist triggered freeze-all cycles. J Obstet Gynaecol 2019;39(2):212-217 https://pubmed.ncbi.nlm.nih.gov/30230393/' },
    { num: 31, text: 'Chan WS, Ginsberg JS · A review of upper extremity deep vein thrombosis in pregnancy: unmasking the ART behind the clot. J Thromb Haemost 2006;4(8):1673-1677 https://pubmed.ncbi.nlm.nih.gov/16879207/' },
    { num: 32, text: 'Hansen AT, Kesmodel US, Juul S, Hvas AM · Increased venous thrombosis incidence in pregnancies after in vitro fertilization. Hum Reprod 2014;29(3):611-617 https://pubmed.ncbi.nlm.nih.gov/24399508/' },
    { num: 33, text: 'Sachar P, Rajamani K · Young Ischemic Stroke in Association with Ovarian Hyperstimulation Syndrome. J Stroke Cerebrovasc Dis 2016;25(9):e134-e140 https://pubmed.ncbi.nlm.nih.gov/27396697/' },
    { num: 34, text: 'Huang KL et al. · Right neck venous thrombosis following OHSS in a patient with protein S deficiency. Taiwan J Obstet Gynecol 2021;60(1):148-151 https://pubmed.ncbi.nlm.nih.gov/33494991/' },
    { num: 36, text: 'van der Linden M et al. · Luteal phase support for assisted reproduction cycles. Cochrane Database Syst Rev 2015;(7):CD009154 https://pubmed.ncbi.nlm.nih.gov/26148507/' },
    { num: 39, text: 'Bloch M et al. · GnRH-agonist induced depressive and anxiety symptoms during in vitro fertilization-embryo transfer cycles. Fertil Steril 2011 https://pubmed.ncbi.nlm.nih.gov/20801439/' },
    { num: 40, text: 'Shi J, Wu L, Xu Z, Lou X · Subchorionic hematoma in the first trimester and outcomes of singleton ART pregnancies: systematic review and meta-analysis. J Assist Reprod Genet 2024;41(10):2549-2556 https://pubmed.ncbi.nlm.nih.gov/39026123/' },
    { num: 41, text: 'Du R et al. · Is intrauterine hematoma associated with adverse pregnancy and obstetric outcomes of ART singletons? Hum Fertil 2023;26(6):1553-1561 https://pubmed.ncbi.nlm.nih.gov/37257490/' },
    { num: 42, text: 'ACOG · Committee Opinion No. 723: Guidelines for Diagnostic Imaging During Pregnancy and Lactation. Obstet Gynecol 2017;130(4):e210-e216 https://pubmed.ncbi.nlm.nih.gov/28937575/' },
    { num: 44, text: 'Ovidrel (choriogonadotropin alfa) prescribing information. DailyMed, 28 Dec 2023 https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=a683e58a-63ea-44b8-a326-1a99a537bcf2' },
    { num: 45, text: 'ACOG · Clinical Consensus No. 11: Management of Positive hCG Test Results in Nonpregnant Patients. Obstet Gynecol 2026;147(2):e32-e38 https://doi.org/10.1097/AOG.0000000000006155' },
    { num: 46, text: 'ASRM / ReproductiveFacts.org · Progesterone supplementation during IVF (patient fact sheet) https://www.reproductivefacts.org/news-and-publications/fact-sheets-and-infographics/progesterone-supplementation-during-ivf/' },
    { num: 47, text: 'Clomiphene citrate tablet label (Cosette Pharmaceuticals). DailyMed setid 72719958-7454-4c54-9bb4-f3054d0c5d82 https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=72719958-7454-4c54-9bb4-f3054d0c5d82' },
    { num: 48, text: 'Menopur (menotropins) prescribing information, Ferring. DailyMed setid 22c8db95-c3db-1770-8086-31356fbabe35, 11 May 2026' },
    { num: 49, text: 'Cetrotide (cetrorelix) prescribing information, EMD Serono. DailyMed setid aca7768e-28a7-4027-b1d8-e66247665f79, 29 Sep 2025' },
    { num: 50, text: 'Ganirelix acetate injection prescribing information, Amphastar. DailyMed setid 9c286f64-8039-44ec-8fdd-d1a2f52b4c3c, 7 Dec 2026' },
    { num: 51, text: 'Leuprolide acetate injection prescribing information, Endo USA (prostate cancer indication; IVF use is off-label). DailyMed setid 290b0716-2fd5-43a1-8d3c-4857c1b2eefa, 30 Jun 2026' },
    { num: 52, text: 'Estradiol valerate injection prescribing information, Xiromed. DailyMed setid 2e5c7559-7420-168d-6272-92bb4d20035d, 7 Jul 2026' },
    { num: 53, text: 'Endometrin (progesterone) vaginal insert prescribing information, Ferring. DailyMed setid 2ba50fa9-b349-40cb-9a4b-1af8faa4ec09, 5 Aug 2026' },
    { num: 54, text: 'Novarel (chorionic gonadotropin) prescribing information, Ferring. DailyMed setid ac6918ff-9dc3-40d9-8619-54b26e4bdfc8, 25 Sep 2025' },
    { num: 55, text: 'Letrozole tablets prescribing information (breast cancer indication; fertility use is off-label). DailyMed setid 32d7dd83-a3ef-41fe-e063-6394a90ae62a, 17 Nov 2026' },
    { num: 58, text: 'Shenoy et al. · OHSS: An Unusual Cause of Abdominal Pain Presenting to the ED. Cureus 2026 https://pmc.ncbi.nlm.nih.gov/articles/PMC13399540/' },
    { num: 59, text: 'Okun N, Sierra S (SOGC) · Pregnancy outcomes after assisted human reproduction. J Obstet Gynaecol Can 2014;36(1):64-83 https://pubmed.ncbi.nlm.nih.gov/24444289/' },
    { num: 60, text: 'ACOG · Committee Opinion No. 671: Perinatal Risks Associated With Assisted Reproductive Technology. Obstet Gynecol 2016;128(3):e61-e68 https://doi.org/10.1097/AOG.0000000000001643' },
    { num: 61, text: 'CDC · National ART Summary, 2023 data https://www.cdc.gov/art/php/national-summary/index.html' },
    { num: 62, text: 'Paul RC et al. · Monozygotic twinning following assisted reproductive technology. Hum Reprod 2025;40(9):1744-1752 https://pmc.ncbi.nlm.nih.gov/articles/PMC12408896/' },
    { num: 63, text: 'Qin J et al. · Assisted reproductive technology and the risk of pregnancy-related complications in singletons: meta-analysis. Fertil Steril 2016;105(1):73-85 https://pubmed.ncbi.nlm.nih.gov/26453266/' },
    { num: 64, text: 'Vermey BG et al. · ART singleton pregnancies and placental anomalies. BJOG 2019;126(2):209-218 https://pubmed.ncbi.nlm.nih.gov/29740927/' },
    { num: 65, text: 'ACOG · Committee Opinion No. 660: Family Building Through Gestational Surrogacy. Obstet Gynecol 2016 https://doi.org/10.1097/AOG.0000000000001352' },
    { num: 68, text: 'Gullo G et al. · Ovarian Hyperstimulation Syndrome: Narrative Review and Legal Implications. J Pers Med 2024 https://pmc.ncbi.nlm.nih.gov/articles/PMC11433561/' },
    { num: 69, text: 'van Bentem K et al. · The risk for the development of hypertensive complications in oocyte donation pregnancy: systematic review and individual participant data meta-analysis (DONOR IPD). Hum Reprod Update 2026;32(4):488-508 https://pmc.ncbi.nlm.nih.gov/articles/PMC13319335/' },
    { num: 70, text: 'Zaat TR et al. · Obstetric and neonatal outcomes after natural versus artificial cycle frozen embryo transfer and the role of luteal phase support: systematic review and meta-analysis. Hum Reprod Update 2023;29(5):634-654 https://pmc.ncbi.nlm.nih.gov/articles/PMC10477943/' },
    { num: 71, text: 'US Preventive Services Task Force · Aspirin Use to Prevent Preeclampsia and Related Morbidity and Mortality: Preventive Medication. Final recommendation statement, 28 Sep 2021 https://www.uspreventiveservicestaskforce.org/uspstf/document/RecommendationStatementFinal/low-dose-aspirin-use-for-the-prevention-of-morbidity-and-mortality-from-preeclampsia-preventive-medication' },
    { num: 72, text: 'ACOG with SMFM · Practice Advisory: Low-Dose Aspirin Use for the Prevention of Preeclampsia and Related Morbidity and Mortality, Dec 2021 https://www.acog.org/clinical/clinical-guidance/practice-advisory/articles/2021/12/low-dose-aspirin-use-for-the-prevention-of-preeclampsia-and-related-morbidity-and-mortality' },
    { num: 73, text: 'Sarmon KG et al. · Assisted reproductive technologies and the risk of stillbirth in singleton pregnancies: systematic review and meta-analysis. Fertil Steril 2021;116(3):784-792 https://pubmed.ncbi.nlm.nih.gov/34023069/' },
    { num: 74, text: 'Theisen ACW et al. · In Vitro Fertilization and Placenta Accreta (spectrum): A Systematic Review. JBRA Assist Reprod 2026;30(2):364-370 https://pmc.ncbi.nlm.nih.gov/articles/PMC13318279/' },
    { num: 75, text: 'Pandey S et al. · Obstetric and perinatal outcomes in singleton pregnancies resulting from IVF/ICSI: systematic review and meta-analysis. Hum Reprod Update 2012;18(5):485-503 https://pubmed.ncbi.nlm.nih.gov/22611174/' },
    { num: 76, text: 'Matsuzaki S et al. · Obstetric Characteristics and Outcomes of Gestational Carrier Pregnancies: systematic review and meta-analysis. JAMA Netw Open 2024;7(7):e2422634 https://pmc.ncbi.nlm.nih.gov/articles/PMC11267414/' },
    { num: 77, text: 'ASRM Ethics Committee · Consideration of the gestational carrier: an Ethics Committee opinion. Fertil Steril 2023;119(4):583-588 https://pubmed.ncbi.nlm.nih.gov/36863967/' },
];
export const IVF_MODULE_LABELS = [
    'First Look',
    'Cycle Stage',
    'Retrieval',
    'Torsion, OHSS',
    'Early Pregnancy',
    'Clots, Drugs, Hand-off',
];
export const IVF_CRITICAL_ACTIONS = [
    { text: 'After retrieval or with a positive test, shock or a rigid belly is bleeding or a ruptured ectopic or heterotopic pregnancy: call gynecology now', nodeId: 'ivf-hemoperitoneum' },
    { text: 'A normal Doppler does not exclude torsion in stimulated ovaries. Torsion is a surgical diagnosis', nodeId: 'ivf-torsion' },
    { text: 'An intrauterine pregnancy on ultrasound does not exclude an ectopic pregnancy after IVF', nodeId: 'ivf-iup-seen' },
    { text: 'Do not give methotrexate while a viable intrauterine pregnancy is present', nodeId: 'ivf-heterotopic' },
    { text: 'Suspected venous clot with OHSS (arm, neck, leg, lung): RCOG advises therapeutic anticoagulation while imaging is arranged', nodeId: 'ivf-vte-upper' },
    { text: 'This consult states no OHSS fluid plan. Open the OHSS consult for treatment', nodeId: 'ivf-ohss' },
    { text: 'Call the fertility clinic early with the trigger date, retrieval date and number of embryos transferred', nodeId: 'ivf-dispo' },
];
export const IVF_NODES = [
    // ------------------------------------------------------------------ Module 1: First look
    {
        id: 'ivf-start',
        type: 'question',
        module: 1,
        title: 'IVF Complications: what was done, and when?',
        body: `[IVF Complications Steps Summary](#/info/ivf-steps)

**Ask these 5 questions**
1. Where is she in the cycle: stimulating, retrieved, transferred or pregnant?
2. When was the egg retrieval?
3. How many eggs were retrieved? More than 15 is an OHSS risk factor. [1]
4. Which trigger, hCG or GnRH agonist, and when? An hCG trigger can make a pregnancy test positive. [1, 44]
5. When was the transfer, and how many embryos? Ectopic risk rises with embryo number. [16]

Jargon: [Questions and decoder](#/info/ivf-history).

**Call her fertility clinic (REI) early.** RCOG advises specialist advice for severe abdominal pain or fever after fertility treatment. [2] [What to tell them](#/info/ivf-rei-call)`,
        options: [
            { label: 'Shock, fainting or a rigid belly', description: 'After retrieval, or with a positive pregnancy test', next: 'ivf-hemoperitoneum', urgency: 'critical' },
            { label: 'Sudden severe one-sided pain with vomiting', description: 'Possible ovarian torsion', next: 'ivf-torsion', urgency: 'critical' },
            { label: 'Bloated, weight gain, little urine or short of breath', description: 'Possible OHSS', next: 'ivf-ohss', urgency: 'urgent' },
            { label: 'Swollen leg, arm or neck, or chest pain', description: 'Possible clot, including the upper body', next: 'ivf-vte', urgency: 'urgent' },
            { label: 'Bleeding or pain after transfer, or a positive test', description: 'Ectopic, heterotopic or unknown location', next: 'ivf-early-preg', urgency: 'urgent' },
            { label: 'Fever or pelvic pain days after retrieval', description: 'Infection, organ injury, bleeding', next: 'ivf-retrieval-fever', urgency: 'urgent' },
            { label: 'Not sure where she is in the cycle', description: 'Which emergency fits which stage', next: 'ivf-stage' },
            { label: 'Medication side effects, or what is she taking', description: 'Hormones and fertility drugs', next: 'ivf-meds-start' },
            { label: 'Gestational carrier or donor eggs', description: 'She is the patient: who decides, who is told', next: 'ivf-carrier' },
            { label: 'Ready to hand off', description: 'Call the fertility clinic, return precautions, imaging safety', next: 'ivf-dispo' },
        ],
        citation: [1, 2, 16, 44],
        summary: 'Rule out bleeding, torsion, ectopic, OHSS and clots first, ask the 5 questions, then call the fertility clinic.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'ivf-cycle-day', label: 'Cycle day' },
        ],
    },
    // ------------------------------------------------------------------ Module 2: Where in the cycle
    {
        id: 'ivf-stage',
        type: 'question',
        module: 2,
        title: 'Where is she in the cycle?',
        body: `Cycle order: Stimulation → trigger (day 0) → retrieval → transfer → luteal support → pregnancy test

Each stage has its own emergencies. Count days since the trigger with the **Cycle Day** tool. The drawn version is on the [timeline page](#/info/ivf-timeline).

| Stage | What to fear |
|---|---|
| Stimulating | OHSS, torsion, clots, drug reactions [48, 49, 50] |
| Retrieval, first 12 hours | Bleeding into the belly [12] |
| Days after the trigger | Early OHSS 4 to 7 days (ASRM) or within 7 days (RCOG); late OHSS 9 or more days (ASRM) or 10 or more days (RCOG) [1, 2] |
| Transfer done, test pending or positive | Ectopic or heterotopic pregnancy, bleeding [20, 21] |
| Established pregnancy | Heterotopic pregnancy, late OHSS (more severe with pregnancy), clots [1, 2, 44] |

Day 8 to 9 sits between the two OHSS labels. Go by days since the trigger.`,
        options: [
            { label: 'Stimulating: injections, no retrieval yet', description: 'OHSS, torsion, clots', next: 'ivf-ohss', urgency: 'urgent' },
            { label: 'Retrieval in the last 12 hours', description: 'Bleeding into the belly', next: 'ivf-hemoperitoneum', urgency: 'critical' },
            { label: 'Retrieval more than 12 hours ago', description: 'Fever, infection, torsion, OHSS', next: 'ivf-retrieval-fever', urgency: 'urgent' },
            { label: 'Embryo transferred: test pending or positive', description: 'Ectopic, heterotopic, bleeding', next: 'ivf-early-preg', urgency: 'urgent' },
            { label: 'Established pregnancy after IVF', description: 'Heterotopic, late OHSS, clots', next: 'ivf-iup-seen', urgency: 'urgent' },
        ],
        citation: [1, 2, 12, 20, 21, 44, 48, 49, 50],
        summary: 'Pick her stage: each stage has its own emergencies. Count days since the trigger in the Cycle Day tool.',
        calculatorLinks: [
            { id: 'ivf-cycle-day', label: 'Cycle day' },
        ],
    },
    // ------------------------------------------------------------------ Module 3: Retrieval complications
    {
        id: 'ivf-hemoperitoneum',
        type: 'question',
        module: 3,
        title: 'Shock or peritonism: retrieval bleeding or a ruptured ectopic',
        body: `**Timing**
Symptoms of bleeding after retrieval typically start within 12 hours: 92% of symptomatic cases in a 25-case series. One late case came at 4 days, after endometriosis surgery and PID. [12]

**How common, as each source states it**

| Report | Hemorrhage after retrieval |
|---|---|
| Large series, 23,827 retrievals | 0.23% (54 of 23,827) [6, 7] |
| 25-case series | 0.05% (95% CI 0.03% to 0.07%) [12] |
| Hemoperitoneum series | 0.379% (50 of 13,192): 44 admitted, 20 surgery, 12 transfused [11] |
| Earlier reports | 0.06% to 0.27% [12], and 0.1% to 0.5% [13] |
| Ludwig, 1,058 retrievals | No intra-abdominal bleeding [8] |
| Bodri, 4,052 donor retrievals | 14 intra-abdominal bleeds (0.35%) [10] |
| Ozaltin, 1,031 retrievals | No intra-abdominal bleeding [9] |

The sources do not agree on one rate. Rates depend on the series.

With a positive pregnancy test or a transfer, a ruptured ectopic or heterotopic pregnancy gives the same picture. [20, 21]`,
        options: [
            { label: 'Positive pregnancy test, or an embryo was transferred', description: 'Ruptured ectopic or heterotopic pregnancy', next: 'ivf-ectopic', urgency: 'critical' },
            { label: 'Not pregnant: bleeding after retrieval', description: 'Intra-abdominal hemorrhage', next: 'ivf-bleed', urgency: 'critical' },
        ],
        citation: [6, 7, 8, 9, 11, 12, 13, 20, 21],
        summary: 'Shock or a rigid belly after retrieval is bleeding until proven otherwise; with a positive test, add ruptured ectopic.',
        safetyLevel: 'critical',
    },
    {
        id: 'ivf-bleed',
        type: 'result',
        module: 3,
        title: 'Intra-abdominal hemorrhage after retrieval',
        body: `**App prompt, not a study finding:** bedside ultrasound or FAST for free fluid, CBC, type and screen, then call gynecology and the fertility clinic. In the 25-case series, conservative care was bed rest, fluid resuscitation and serial hemoglobin, hematocrit and ultrasound checks; surgery was considered for a progressive hemoglobin fall, hemodynamic instability or ultrasound evidence of ongoing bleeding. [12] The paper prints its hemoglobin cut-offs in inconsistent units, so they are not repeated here. Transfusion thresholds are not in our sources: follow your local protocol.

**What happened in the 25-case series**
17 of 25 were managed conservatively and 8 needed surgery. [12]

**Risk factors in that series**
The late case (4 days) followed endometriosis surgery and PID. Overall retrieval complications correlated with age, BMI, number of oocytes retrieved and duration of retrieval. [6, 12]`,
        recommendation: 'Treat shock or peritonism after retrieval as intra-abdominal hemorrhage: look for free fluid, check CBC and type and screen, and call gynecology and the fertility clinic now.',
        confidence: 'recommended',
        citation: [6, 12],
        summary: 'Look for free fluid, send CBC and type and screen, and call gynecology and the fertility clinic now.',
        safetyLevel: 'critical',
    },
    {
        id: 'ivf-retrieval-fever',
        type: 'question',
        module: 3,
        title: 'Fever or pelvic pain after retrieval',
        body: `RCOG: after fertility treatment with severe abdominal pain or fever, rule out pelvic infection, ovarian torsion and ectopic pregnancy, and get advice from the fertility specialists. [2]

**Infection and abscess, as each source states it**

| Report | Pelvic infection or abscess |
|---|---|
| Review | 0.03% to 0.24% [13] |
| Large series, 23,827 retrievals | 10 cases (0.04%) [7] |
| Endometrioma, with antibiotic prophylaxis | 6 of 1,668 (0.36%) [14] |
| Ludwig, 1,058 retrievals | None [8] |
| Ozaltin, 1,031 retrievals | Two pelvic abscesses (about 0.2%) [9] |
| Bodri, 4,052 donor retrievals | None [10] |

**Vaginal bleeding after retrieval**

| Report | Rate |
|---|---|
| One series | 8.6% (only 0.8% lost over 100 mL) [12] |
| Ozaltin | 3.1% [9] |
| Ludwig | 2.8% [8] |
| Levi-Setti, via ESHRE | 0.01% [7] |`,
        options: [
            { label: 'Shock or a rigid belly', description: 'Bleeding pathway', next: 'ivf-hemoperitoneum', urgency: 'critical' },
            { label: 'Sudden severe one-sided pain', description: 'Torsion', next: 'ivf-torsion', urgency: 'critical' },
            { label: 'Positive pregnancy test', description: 'Early pregnancy after ART', next: 'ivf-early-preg', urgency: 'urgent' },
            { label: 'Fever and pelvic tenderness, not pregnant', description: 'Infection or abscess', next: 'ivf-infection', urgency: 'urgent' },
            { label: 'Heavy vaginal bleeding, or bowel, bladder or vessel injury suspected', description: 'Organ injury, sedation, pain', next: 'ivf-injury', urgency: 'urgent' },
        ],
        citation: [2, 7, 8, 9, 10, 12, 13, 14],
        summary: 'Fever or pelvic pain after retrieval: rule out infection, torsion and ectopic, and call the fertility clinic.',
        safetyLevel: 'warning',
        calculatorLinks: [{ kind: 'tree', id: 'pid', label: 'PID consult' }],
    },
    {
        id: 'ivf-infection',
        type: 'result',
        module: 3,
        title: 'Pelvic infection or abscess after retrieval',
        body: `Rule out pelvic infection, ovarian torsion and ectopic pregnancy, and get advice from the fertility specialists. [2]

**Who may be at higher risk**
ESHRE advises antibiotics around retrieval, according to local protocols, for endometriosis, PID, adhesions, dermoids or prior pelvic surgery. [7] An endometrioma was infected in 6 of 1,668 retrievals even with prophylaxis. [14]

The choice of antibiotic is not in our sources. Use your pelvic infection protocol: [PID consult](#/tree/pid).`,
        recommendation: 'Fever or pelvic pain after retrieval: rule out pelvic infection, torsion and ectopic pregnancy, and get advice from the fertility specialists.',
        confidence: 'recommended',
        citation: [2, 7, 14],
        summary: 'Rule out pelvic infection, torsion and ectopic pregnancy, then call the fertility specialists and use your PID protocol.',
        safetyLevel: 'warning',
        calculatorLinks: [{ kind: 'tree', id: 'pid', label: 'PID consult' }],
    },
    {
        id: 'ivf-injury',
        type: 'result',
        module: 3,
        title: 'Organ injury, sedation and pain after retrieval',
        body: `**Injury to pelvic organs, as each source states it**

| Report | Finding |
|---|---|
| Levi-Setti, 23,827 retrievals | Injury of pelvic structures 2 (0.01%) [7] |
| Ludwig, 1,058 retrievals | One ureteral lesion (about 0.1%) [8] |
| Bodri, 4,052 donor retrievals | None [10] |
| Ozaltin, 1,031 retrievals | None needing surgery [9] |

No source reports bowel and bladder injury as separate categories.

**Sedation and anesthesia**
Ludwig (1,058) and Ozaltin (1,031) reported no complications caused by sedation or general anesthesia; Bodri reported none in 4,052. [8, 9, 10] Incidence of aspiration, hypoxia or allergic reaction is not in our sources. A Cochrane review of 24 trials compared sedation methods for pain with low or very low quality evidence. [15]

**Pain afterward**
Ludwig: 3% had severe to very severe pain after retrieval, 2% still severe at 2 days, 0.7% were hospitalized for pain. Ozaltin: 2% severe. [8, 9]

**Overall**
In 23,827 retrievals, complications were 0.4% per retrieval, with admission 0.29% and surgery 0.1%. [6]`,
        recommendation: 'Minor vaginal bleeding and pain are common after retrieval and organ injury is rare. Shock or peritonism goes to the bleeding pathway.',
        confidence: 'recommended',
        citation: [6, 7, 8, 9, 10, 15],
        summary: 'Minor bleeding and pain are common after retrieval, organ injury is rare; shock or a rigid belly goes to the bleeding pathway.',
        safetyLevel: 'warning',
    },
    // ------------------------------------------------------------------ Module 4: Torsion and OHSS
    {
        id: 'ivf-torsion',
        type: 'result',
        module: 4,
        title: 'Ovarian torsion with stimulated ovaries',
        body: `**Doppler flow cannot clear her. The studies disagree with each other**

| Study | What it found |
|---|---|
| Albayram 2001, 15 proven cases | Doppler abnormal in 14 (93%), normal in 1. Flow present does not exclude torsion [25] |
| Grunau 2018, 55 proven torsions, 48 controls | Normal flow in 61% of right and 27% of left torsions. Ultrasound sensitivity 70%, specificity 87% [27] |
| Nizar 2009, 199 with a mass and pain | Absent arterial flow: sensitivity 76%, specificity 99%. Absent or abnormal venous flow: 100% and 97% [26] |

None of these studies tested stimulated or OHSS ovaries. We found no study of Doppler accuracy in OHSS.

ACOG (adolescent opinion, applied to adults here by extrapolation): "Adnexal torsion is a surgical diagnosis", and Doppler flow alone should not guide decisions. [24]

**Why stimulated ovaries**
Menopur label: torsion has been reported with gonadotropins and may relate to OHSS, pregnancy, prior abdominal surgery, prior torsion, ovarian cysts or polycystic ovaries. [48] RCOG: risk of torsion or rupture appears increased in OHSS, especially with pregnancy. [2] Per cycle, 0.13% after an hCG trigger in fresh cycles versus 0.018% after a GnRH agonist trigger with freeze-all (15,577 cycles, one center). [28]

**Handle with care**
Enlarged OHSS ovaries are friable and vascular. RCOG says paracentesis should avoid trauma to them. [2]

See [Ovarian Torsion](#/tree/ovarian-torsion)`,
        recommendation: 'Keep torsion on the list even with normal Doppler flow in stimulated ovaries. Call gynecology early: torsion is a surgical diagnosis.',
        confidence: 'recommended',
        citation: [2, 24, 25, 26, 27, 28, 48],
        summary: 'A normal Doppler does not exclude torsion in stimulated ovaries; call gynecology early, torsion is a surgical diagnosis.',
        safetyLevel: 'critical',
        calculatorLinks: [{ kind: 'tree', id: 'pelvic-pain-female-hub', node: 'ppf-torsion', label: 'Pelvic pain hub: torsion' }],
    },
    {
        id: 'ivf-ohss',
        type: 'question',
        module: 4,
        title: 'OHSS: recognize it, then open the OHSS consult',
        body: `**Stage by features (ASRM)**

| Stage | Features |
|---|---|
| Mild | Bloating or discomfort, mild nausea or vomiting, mild dyspnea, diarrhea, enlarged ovaries [1] |
| Moderate | Mild features plus ascites on ultrasound; Hct above 41%; WBC above 15,000 [1] |
| Severe | Clinical ascites, hydrothorax, severe dyspnea, oliguria or anuria, intractable vomiting, low blood or central venous pressure, weight gain over 1 kg in 24 hours, syncope, severe abdominal pain, venous thrombosis; Hct above 45%, WBC above 25,000, CrCl below 50 mL/min, creatinine above 1.6 mg/dL, sodium below 135, potassium above 5, raised liver enzymes [1] |
| Critical | Anuria or acute renal failure, arrhythmia, thromboembolism, pericardial effusion, ARDS, sepsis [1] |

**Early or late: the two societies disagree**

| | ASRM 2024 | RCOG 2026 |
|---|---|---|
| Early OHSS | 4 to 7 days after the trigger | Within 7 days of the hCG injection |
| Late OHSS | 9 or more days after | 10 or more days after |

Day 8 to 9 sits between the labels. Go by days since the trigger. Late OHSS follows the rising hCG of pregnancy and is more severe. [1, 2, 44]

The two societies also use different severity cut-offs. Name the scheme you used when you call the fertility clinic. [1, 2]

**Not everything is OHSS**
The differential for abdominal pain in OHSS patients still includes ectopic pregnancy, cyst rupture, pelvic abscess, nephrolithiasis, pulmonary embolism, mesenteric ischemia, bowel obstruction, cholecystitis and appendicitis. [58]

**This consult gives no fluid plan.** RCOG 2026 favors oral fluids guided by thirst and warns vigorous IV crystalloid may worsen ascites; ASRM 2016 calls fluid resuscitation the mainstay. The OHSS consult follows the latter. [2, 4] Treatment steps are in the [OHSS consult](#/tree/ohss).

Image credits: [Timeline page](#/info/ivf-timeline).`,
        images: [
            {
                src: 'images/ivf/ohss-us-sagittal.jpg',
                alt: 'Transvaginal ultrasound, sagittal view, in mild OHSS: an enlarged ovary, the uterus, and a 33 mm collection of fluid in the recto-uterine pouch',
                caption: 'Mild OHSS: enlarged ovary and 33 mm of fluid behind the uterus. This is mild disease, not severe ascites. Image: Mikael Häggström, Wikimedia Commons, CC0, unmodified.',
            },
            {
                src: 'images/ivf/ohss-diagram-coronal.png',
                alt: 'Schematic of transvaginal ultrasound in OHSS showing the enlarged ovary, uterus, bladder and the vaginal transducer',
                caption: 'Schematic, not a scan: where the probe sits and what it sees. Image: BruceBlaus, Wikimedia Commons, CC BY 3.0, resized.',
            },
        ],
        options: [
            { label: 'Severe features', description: 'Short of breath, oliguria, syncope, tense belly, clot', next: 'ivf-ohss-severe', urgency: 'critical' },
            { label: 'Mild or moderate features', description: 'Bloated, nauseated, enlarged ovaries', next: 'ivf-ohss-mild', urgency: 'urgent' },
            { label: 'Sudden severe one-sided pain', description: 'Do not stop at OHSS: torsion', next: 'ivf-torsion', urgency: 'critical' },
        ],
        citation: [1, 2, 4, 44, 58],
        summary: 'Count days since the trigger, stage by features, then open the OHSS consult. This consult gives no fluid plan.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { kind: 'tree', id: 'pelvic-pain-female-hub', label: 'Pelvic pain hub' },
            { id: 'ohss-severity', label: 'OHSS severity' },
            { id: 'ivf-cycle-day', label: 'Cycle day' },
            { kind: 'tree', id: 'ohss', node: 'ohss-start', label: 'OHSS consult' },
        ],
    },
    {
        id: 'ivf-ohss-severe',
        type: 'result',
        module: 4,
        title: 'Severe or critical OHSS',
        body: `**Care setting: the sources differ**
• RCOG: outpatient care is appropriate for mild or moderate OHSS and in selected cases of severe OHSS. [2]
• Ovidrel label: if severe OHSS occurs, the patient should be hospitalized. [44]
• RCOG, on admission: outpatient care needs "clear criteria with patient selection and access to hospital admission", and admission is "crucial in the care of those with critical OHSS, and those who may be at imminent risk of complications". [2]
• The app's OHSS consult admits all severe cases. The ED reading is to treat severe OHSS as an admission unless the fertility unit takes over outpatient care. That reading is an app prompt, not RCOG text.

**Labs that stage it**
CBC (Hct, WBC), BMP (sodium, potassium, creatinine), liver tests, albumin and urine output. RCOG: under 300 mL in 24 hours suggests severe OHSS. [1, 2]

**Pain medicine**
RCOG: avoid NSAIDs because of renal function. [2, 58]

**Clots**
Thrombosis in OHSS may involve the upper body and arteries. See [Clot risk after IVF](#/node/ivf-vte). [2]

Fluids, albumin and paracentesis: use the [OHSS consult](#/tree/ohss). This consult states no fluid plan.`,
        recommendation: 'Severe OHSS: open the OHSS consult now and call the fertility clinic. RCOG allows outpatient care only in selected severe cases; the Ovidrel label says hospitalize.',
        confidence: 'recommended',
        citation: [1, 2, 44, 58],
        summary: 'Open the OHSS consult now and call the fertility clinic; avoid NSAIDs; check Hct, sodium, creatinine and urine output.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { kind: 'tree', id: 'ohss', node: 'ohss-branch-severity', label: 'OHSS consult: severity' },
            { id: 'ohss-severity', label: 'OHSS severity' },
            { id: 'ohss-vte', label: 'OHSS clot prophylaxis' },
        ],
    },
    {
        id: 'ivf-ohss-mild',
        type: 'result',
        module: 4,
        title: 'Mild or moderate OHSS',
        body: `RCOG: outpatient care is appropriate for mild or moderate OHSS, with clear criteria. [2]

**Consider admission if** she cannot attend follow-up, cannot control pain, cannot keep fluids down, or worsens despite outpatient care. RCOG: it is "not possible to be categorical". Needing paracentesis is not by itself a reason to admit. [2]

**Medical review triggers (RCOG)**
Urine output under 1,000 mL in 24 hours (this may be amended if she weighs under 60 kg), or a positive fluid balance over 1,000 mL in 24 hours. [2]

**Pain medicine**
Avoid NSAIDs. [2, 58]

**Follow-up**
The Ovidrel label says to follow her for at least two weeks after hCG. [44] Return precautions are on the [hand-off page](#/node/ivf-dispo).

Treatment steps are in the [OHSS consult](#/tree/ohss).`,
        recommendation: 'Mild or moderate OHSS can be managed as an outpatient with clear criteria. Open the OHSS consult for the plan and call the fertility clinic.',
        confidence: 'recommended',
        citation: [2, 44, 58],
        summary: 'Outpatient care can be appropriate; admit if she cannot follow up, control pain or keep fluids down. Open the OHSS consult.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { kind: 'tree', id: 'ohss', node: 'ohss-start', label: 'OHSS consult' },
            { id: 'ohss-severity', label: 'OHSS severity' },
        ],
    },
    // ------------------------------------------------------------------ Module 5: Early pregnancy after ART
    {
        id: 'ivf-early-preg',
        type: 'question',
        module: 5,
        title: 'Bleeding or pain after transfer, or a positive test',
        body: `**Bleeding with pain after transfer is ectopic or heterotopic until proven otherwise.** This is the app's reading of sources [20, 21], not a quoted rule.

**An intrauterine pregnancy on ultrasound does not exclude an ectopic.** Once an IUP is found, the adnexa may not be examined with the necessary diligence and an ectopic may be missed. [20]

**Progesterone supplementation changes the work-up.** Serum progesterone is unreliable on supplementation, and different diagnostic algorithms should be used. [20, 23]

See [First Trimester Emergencies](#/tree/first-trimester) and [Early Pregnancy RhoGAM Guidelines](#/tree/rhogam-early-pregnancy). Serial hCG: [how to read the trend](#/info/ft-loss-hcg).

Very high hCG or cystic tissue in the uterus: [Molar Pregnancy](#/tree/molar-pregnancy).`,
        options: [
            { label: 'Shock, rigid belly or free fluid', description: 'Ruptured ectopic or heterotopic pregnancy', next: 'ivf-ectopic', urgency: 'critical' },
            { label: 'Intrauterine pregnancy seen', description: 'Is the search over?', next: 'ivf-iup-seen', urgency: 'urgent' },
            { label: 'No pregnancy seen yet', description: 'Pregnancy of unknown location', next: 'ivf-pul', urgency: 'urgent' },
            { label: 'Bleeding with a subchorionic hematoma on ultrasound', description: 'Hematoma after ART', next: 'ivf-sch' },
            { label: 'Twins or more', description: 'Multiple gestation', next: 'ivf-multiple' },
            { label: 'Established pregnancy: what runs higher after ART', description: 'Previa, abruption, preeclampsia, stillbirth, aspirin', next: 'ivf-preg-risks' },
        ],
        citation: [20, 21, 23],
        summary: 'Bleeding with pain after transfer is ectopic or heterotopic until proven otherwise; an intrauterine pregnancy does not exclude it.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { kind: 'tree', id: 'first-trimester', node: 'ft-us-eval', label: 'First trimester: ultrasound' },
            { kind: 'tree', id: 'rhogam-early-pregnancy', label: 'Early pregnancy RhoGAM' },
        ],
    },
    {
        id: 'ivf-ectopic',
        type: 'result',
        module: 5,
        title: 'Ruptured ectopic or heterotopic pregnancy',
        body: `After a transfer or with a positive test, shock, peritonism or free fluid means ectopic or heterotopic pregnancy until proven otherwise. [20, 21]

**Do not stop at an intrauterine pregnancy.** A heterotopic pregnancy is an intrauterine and an extrauterine pregnancy together, and ART is its greatest risk factor. [21]

Incidence, the methotrexate guardrail and the schematic are on the [heterotopic page](#/info/ivf-heterotopic). Management steps for an unstable ectopic are in [First Trimester Emergencies](#/tree/first-trimester/node/ft-unstable-ectopic).`,
        recommendation: 'Shock, peritonism or free fluid after transfer or with a positive test: treat as ectopic or heterotopic rupture and call gynecology now. An intrauterine pregnancy does not exclude it.',
        confidence: 'recommended',
        citation: [20, 21],
        summary: 'Call gynecology now. An intrauterine pregnancy on ultrasound does not exclude a ruptured ectopic after IVF.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { kind: 'tree', id: 'first-trimester', node: 'ft-unstable-ectopic', label: 'First trimester: unstable ectopic' },
        ],
    },
    {
        id: 'ivf-iup-seen',
        type: 'question',
        module: 5,
        title: 'Intrauterine pregnancy seen: is the search over?',
        body: `**No. After ART, finding an IUP is not the end of the adnexal exam.** A heterotopic pregnancy may be missed once a correctly placed pregnancy is found. [20, 21]

• A tubal pregnancy may be misread as a luteal cyst. [21]
• Look for multiple corpora lutea and count the embryos transferred. [20]
• Transvaginal ultrasound by an experienced sonographer: sensitivity 92.4%, specificity 100% for heterotopic pregnancy after IVF-ET. [19]

[Heterotopic page: incidence and guardrail](#/info/ivf-heterotopic)`,
        options: [
            { label: 'Adnexal mass or ring, free fluid, or unexplained pain', description: 'Heterotopic pregnancy', next: 'ivf-heterotopic', urgency: 'critical' },
            { label: 'Adnexa examined and normal', description: 'Still not zero risk', next: 'ivf-iup-ok' },
        ],
        citation: [19, 20, 21],
        summary: 'An intrauterine pregnancy does not end the search after IVF: examine both adnexa and count the corpora lutea and embryos.',
        safetyLevel: 'critical',
    },
    {
        id: 'ivf-heterotopic',
        type: 'result',
        module: 5,
        title: 'Heterotopic pregnancy: the methotrexate guardrail',
        body: `**Methotrexate is contraindicated with a simultaneous intrauterine pregnancy.** It should be avoided because of its teratogenic effects on the viable intrauterine pregnancy. [21]

Specialists have used potassium chloride or hyperosmolar glucose as embryo-toxic drugs for the ectopic part. [21] Local potassium chloride has been used with later live birth of the intrauterine pregnancy. [20] This is a gynecology decision, not an ED one.

The clomiphene label notes that conception can include coexisting tubal and intrauterine pregnancy. [47]

All incidence figures and the schematic: [heterotopic page](#/info/ivf-heterotopic). The [methotrexate](#/drug/methotrexate/ectopic pregnancy) card is for an ectopic with no viable intrauterine pregnancy.`,
        recommendation: 'Do not give methotrexate while a viable intrauterine pregnancy is present. Call gynecology and the fertility clinic now.',
        confidence: 'recommended',
        citation: [20, 21, 47],
        summary: 'Never give methotrexate with a viable intrauterine pregnancy. Call gynecology and the fertility clinic now.',
        safetyLevel: 'critical',
    },
    {
        id: 'ivf-iup-ok',
        type: 'result',
        module: 5,
        title: 'Intrauterine pregnancy, adnexa normal',
        body: `A normal adnexal exam lowers the risk but does not remove it. In one center, 10 of 184 heterotopic pregnancies were missed on early transvaginal ultrasound. [19]

Ectopic risk rises with the number of embryos transferred (fresh, nondonor ART): 1.6% with 1 embryo, 1.7% with 2, 2.2% with 3 and 2.5% with 4 or more. [16]

Give return precautions for pain, heavy bleeding or fainting, and arrange follow-up with OB or the fertility clinic.`,
        recommendation: 'A normal adnexal exam does not remove the risk: 10 of 184 heterotopic pregnancies were missed on early ultrasound in one series. Give return precautions and arrange follow-up.',
        confidence: 'recommended',
        citation: [16, 19],
        summary: 'A normal adnexal exam lowers but does not remove the risk; give return precautions and arrange follow-up.',
        safetyLevel: 'warning',
    },
    {
        id: 'ivf-pul',
        type: 'result',
        module: 5,
        title: 'No pregnancy seen yet after IVF',
        body: `Treat this as a pregnancy of unknown location, not as a benign result. After IVF, 30 of 210 women (14.0%, 95% CI 9.9% to 19.8%) needed surgical intervention in one single-visit protocol study. [23]

Serum progesterone is unreliable on supplementation. [20, 23]

Management steps and follow-up rules: [First Trimester Emergencies, pregnancy of unknown location](#/tree/first-trimester/node/ft-pul). Serial hCG: [how to read the trend](#/info/ft-loss-hcg).`,
        recommendation: 'After IVF, no pregnancy seen yet is a pregnancy of unknown location: 14.0% needed surgery in one study. Arrange gynecology or fertility clinic follow-up.',
        confidence: 'recommended',
        citation: [20, 23],
        summary: 'Treat as pregnancy of unknown location, not benign: 14.0% needed surgery in one study; arrange gynecology follow-up.',
        safetyLevel: 'warning',
        calculatorLinks: [{ kind: 'tree', id: 'first-trimester', node: 'ft-pul', label: 'First trimester: PUL' }],
    },
    {
        id: 'ivf-sch',
        type: 'result',
        module: 5,
        title: 'Subchorionic hematoma after ART',
        body: `**Two meta-analyses, side by side**

| Outcome | Shi 2024 (9 cohorts, singletons) | Du 2023 (6 studies) |
|---|---|---|
| Preterm birth | OR 1.01 (0.83 to 1.22), similar | Higher risk, shorter gestation |
| Low birth weight | OR 1.01 (0.59 to 1.73), similar | Not associated |
| Early pregnancy loss | OR 1.39 (0.97 to 2.01), similar | Not associated (intrauterine hematoma) |
| Live birth | OR 0.77 (0.55 to 1.08), similar | Not stated |

Du 2023 found retroplacental hematoma associated with miscarriage. [40, 41]

Both were read as abstracts only. Our sources give no ED management for a hematoma after ART.

Still examine and image the adnexa: after ART a heterotopic or ectopic pregnancy can coexist with an intrauterine finding. See [IUP seen](#/node/ivf-iup-seen). [19, 20, 21]`,
        recommendation: 'The two meta-analyses disagree on preterm birth and our sources give no ED management for a hematoma. Involve OB or the fertility clinic.',
        confidence: 'consider',
        citation: [19, 20, 21, 40, 41],
        summary: 'Two meta-analyses disagree on preterm birth; no ED management is sourced, so involve OB or the fertility clinic.',
    },
    {
        id: 'ivf-multiple',
        type: 'result',
        module: 5,
        title: 'Multiple gestation after IVF',
        body: `SOGC: "Multiple pregnancy is the most powerful predictive factor for adverse maternal, obstetrical, and perinatal outcomes." [59]

One embryo can still make twins: monozygotic twinning was 1.5% of live births after single embryo transfer, higher after blastocyst transfer (aOR 1.99, 1.71 to 2.31). [62]

CDC 2023: 93.1% of ART infants were singletons and 88.8% of transfers were single embryo. Preterm birth was 12.3% of singletons and 63.6% of twins. [61]

**Placenta previa and abruption: sources differ**

| Source | Previa | Abruption |
|---|---|---|
| ACOG CO 671 | OR 6.0 | OR 2.4 |
| Qin 2016, pooled | RR 3.71 (2.67 to 5.16) | RR 1.83 |
| Vermey 2019, pooled | OR 3.76 (3.09 to 4.59) | OR 1.87 |

Part of the excess is infertility itself: previa OR 2.51 against subfertile women who conceived without ART. [60, 63, 64]

In 40 OHSS pregnancies versus 80 IVF controls, preeclampsia was 21.2% versus 9.2% and preterm birth 36% versus 10.7%. [2, 68]

More risks that run higher after ART, and aspirin: [What runs higher after ART](#/node/ivf-preg-risks). Hypertension pathway: [Hypertension in Pregnancy](#/tree/htn-pregnancy).`,
        recommendation: 'Multiple gestation is the strongest predictor of adverse outcomes after ART. Tell OB and the fertility clinic.',
        confidence: 'consider',
        citation: [2, 59, 60, 61, 62, 63, 64, 68],
        summary: 'Twins or more are the strongest predictor of adverse outcomes after ART; tell OB and the fertility clinic.',
    },
    {
        id: 'ivf-preg-risks',
        type: 'result',
        module: 5,
        title: 'Pregnancy after fertility treatment: what runs higher',
        body: `ACOG CO 671 (2016, reaffirmed 2024) says "it remains unclear to what extent these associations might be related to the underlying cause(s) of infertility". Its numbers, ART versus pregnancies without ART, from older studies: [60]

| Risk | ACOG CO 671 |
|---|---|
| Placenta previa | OR 6.0 |
| Abruption | OR 2.4 |
| Preeclampsia | OR 2.7 |
| Cesarean | OR 2.3 |
| Vasa previa | 1 in 250 with IVF vs 1 in 2,500 without |
| Stillbirth | 16.2 per 1,000 after IVF/ICSI vs 3.7 per 1,000 in fertile women (source cohort, Wisborg 2010: OR 4.44, 2.38 to 8.28; the 2.3 per 1,000 figure is its non-IVF fertility treatment group) |

**Pooled analyses give smaller ratios (ART vs spontaneous singletons; abstracts)**

| Outcome | Pooled estimate |
|---|---|
| Stillbirth | OR 1.82 (1.37 to 2.42) [73] |
| Morbidly adherent placenta (accreta spectrum) | OR 2.27 (1.79 to 2.87) [64] |
| Antepartum hemorrhage (IVF/ICSI singletons) | RR 2.49 (2.30 to 2.69) [75] |
| Hypertensive disorders | RR 1.49 (1.39 to 1.59) [75] |
| Preterm delivery | RR 1.54 (1.47 to 1.62) [75] |
| Gestational diabetes | RR 1.48 (1.33 to 1.66) [75] |
| Perinatal mortality | RR 1.87 (1.48 to 2.37) [75] |

Accreta in single studies varies widely (RR 2.12 to 13.2), and some find frozen transfer above fresh (RR 3.89 vs 1.46 in one). [74]

Part of the excess is infertility itself. ART against subfertile women who conceived without ART: previa OR 2.51 (2.12 to 2.98), abruption OR 1.61 (1.33 to 1.95). [64]

**What changes the risk**

| Factor | Finding |
|---|---|
| Donor eggs | Preeclampsia, oocyte donation vs autologous pregnancies: aOR 2.28 (1.88 to 2.78) one-stage and 2.39 (1.94 to 2.94) two-stage. Two estimates of the same comparison; high certainty [69] |
| Natural vs artificial cycle frozen transfer | Preeclampsia OR 0.50 (0.42 to 0.60), hypertensive disorders OR 0.60, preterm birth OR 0.80, placenta previa OR 0.84, postpartum hemorrhage OR 0.43. Programmed (artificial) cycles carried more of each. Quality of evidence very low to moderate [70] |

SOGC: donor oocytes "can increase the risks of low birth weight and preeclampsia". [59]

**Aspirin**
The ACOG/SMFM Practice Advisory (Dec 2021) lists "In vitro fertilization" among the moderate-risk factors; low-dose aspirin (81 mg/d) is recommended for pregnant individuals with more than one of several moderate-risk factors. [72] USPSTF lists "In vitro conception" as a moderate-risk factor and says those with 2 or more "may also benefit from low-dose aspirin", with less certain evidence. [71] Use clinical judgment and OB input. See [Hypertension in Pregnancy](#/tree/htn-pregnancy/node/htnp-asa-prophylaxis).`,
        recommendation: 'Tell OB and the fertility clinic this is an ART pregnancy. Previa, abruption, preeclampsia, stillbirth and accreta run higher, and part of that is infertility itself.',
        confidence: 'consider',
        citation: [59, 60, 64, 69, 70, 71, 72, 73, 74, 75],
        summary: 'Tell OB this is an ART pregnancy: previa, abruption, preeclampsia, stillbirth and accreta run higher; IVF is a moderate aspirin factor.',
        calculatorLinks: [{ kind: 'tree', id: 'htn-pregnancy', label: 'Hypertension in pregnancy' }],
    },
    // ------------------------------------------------------------------ Module 6: Clots, drugs, hand-off
    {
        id: 'ivf-vte',
        type: 'question',
        module: 6,
        title: 'Clot risk after IVF: leg, arm, neck or chest, and stroke symptoms',
        body: `RCOG: women with OHSS are particularly prone to VTE in the upper body. [3] Thrombosis in OHSS may affect upper body sites and often involves arteries. Be vigilant for unusual symptoms such as dizziness, loss of vision and neck pain. It can present several weeks after OHSS seems to have resolved. If suspected, start therapeutic anticoagulation while imaging is arranged. [2]

**How much risk, as each source states it**

| Report | Figure |
|---|---|
| Swedish data via RCOG, first trimester | 0.2 per 1,000 non-IVF; 0.8 per 1,000 IVF without OHSS (OR 4.8); 16.8 per 1,000 with OHSS (OR 99.7) [2] |
| Hansen 2014, 18,787 IVF pregnancies | 28.6 vs 10.7 per 10,000 pregnancy-years (IRR 3.0, 2.1 to 4.3) [32] |
| Chan 2006, case reports | Upper-limb DVT in 0.08% to 0.11% of ART cycles (an estimate); jugular more than subclavian [31] |

**Prophylaxis wording differs**

| Source | Wording |
|---|---|
| RCOG GTG 5 (2026) | LMWH for the first trimester with OHSS and pregnancy; severe OHSS that conceives, at least to the end of the first trimester |
| RCOG GTG 37a | LMWH "should be considered" |
| ASRM 2016 | Prophylaxis warranted in severe OHSS from diagnosis through the first trimester |

Prophylaxis dose and how long to continue after OHSS without pregnancy are not in our sources: ask the fertility clinic and hematology. [enoxaparin](#/drug/enoxaparin/VTE prophylaxis) [2, 3, 4]`,
        options: [
            { label: 'Leg swelling, chest pain or shortness of breath', description: 'DVT or PE', next: 'ivf-vte-pe', urgency: 'urgent' },
            { label: 'Arm or neck swelling, dizziness, visual loss or neurologic symptoms', description: 'Upper-body or arterial clot', next: 'ivf-vte-upper', urgency: 'critical' },
        ],
        citation: [2, 3, 4, 31, 32],
        summary: 'OHSS clots favor the upper body and arteries; dizziness, visual loss or neck pain count. Open Wells PE or OHSS clot prophylaxis.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'wells-pe', label: 'Wells PE' },
            { id: 'ohss-vte', label: 'OHSS clot prophylaxis' },
        ],
    },
    {
        id: 'ivf-vte-pe',
        type: 'result',
        module: 6,
        title: 'Leg swelling, chest pain or shortness of breath after IVF',
        body: `Work it up as VTE. Score with **Wells PE**, or use [PE in Pregnancy](#/tree/pe-pregnancy) if she is pregnant. For a leg, see the [DVT consult](#/tree/dvt).

RCOG: in OHSS, if thrombosis is suspected, start therapeutic anticoagulation while appropriate imaging is arranged. [2]

Menopur, Novarel and estradiol valerate labels each describe thromboembolic events. [48, 52, 54]`,
        recommendation: 'Work up as VTE with Wells PE, or PE in Pregnancy if she is pregnant. With OHSS and a suspected clot, RCOG advises therapeutic anticoagulation while imaging is arranged.',
        confidence: 'recommended',
        citation: [2, 48, 52, 54],
        summary: 'Work up as VTE: Wells PE, or PE in Pregnancy if pregnant. With OHSS, RCOG says anticoagulate while imaging is arranged.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'wells-pe', label: 'Wells PE' },
            { kind: 'tree', id: 'pe-pregnancy', label: 'PE in pregnancy' },
            { kind: 'tree', id: 'dvt', label: 'DVT consult' },
        ],
    },
    {
        id: 'ivf-vte-upper',
        type: 'result',
        module: 6,
        title: 'Upper-body or arterial clot after IVF',
        body: `**What the sources describe**
• Right neck venous thrombosis (jugular and subclavian) 8 weeks after OHSS, in a patient with protein S deficiency. [34]
• Young ischemic stroke with OHSS: a review of 27 cerebral infarctions and 7 cerebral venous sinus thromboses, mean ages 31 and 34, middle cerebral artery most often, including central retinal artery and vein occlusion. [33]
• Upper-limb DVT is not always preceded by OHSS. Extension despite anticoagulation has been reported. [31]

**Recent retrieval or bleeding**
Our sources give no rule for anticoagulation after a recent retrieval or with bleeding. Decide with gynecology and the fertility clinic.

**Venous clot (arm, neck, leg, lung)**
RCOG advises therapeutic anticoagulation while imaging is arranged. [2]

**Neurologic deficit or visual loss**
Brain imaging first; open [Stroke](#/tree/stroke) or [CVST](#/tree/cvst). Our sources give no rule for anticoagulation before imaging in suspected stroke.`,
        recommendation: 'Venous clot with OHSS (arm, neck, leg, lung): RCOG advises therapeutic anticoagulation while imaging is arranged. Neurologic deficit or visual loss: brain imaging first; open [Stroke](#/tree/stroke) or [CVST](#/tree/cvst). Our sources give no rule for anticoagulation before imaging in suspected stroke. After recent retrieval or with bleeding, decide with gynecology and the fertility clinic.',
        confidence: 'recommended',
        citation: [2, 31, 33, 34],
        summary: 'Venous clot in OHSS: RCOG says anticoagulate while imaging is arranged. Neuro or visual loss: image the brain first.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'ohss-vte', label: 'OHSS clot prophylaxis' }],
    },
    {
        id: 'ivf-meds-start',
        type: 'question',
        module: 6,
        title: 'What is she taking, and what does it do?',
        body: `Stimulation and luteal-support drugs share a few ED problems: OHSS, torsion, clots and injection reactions. The [medication table](#/info/ivf-meds) lists each drug, its class and its label effects.

**Ask what she is taking, and what dose she names:** progesterone (vaginal, injection or oral), estradiol, low-dose aspirin, LMWH.

**App prompt, not a study finding:** do not change or stop luteal support (progesterone, estradiol) without speaking to her fertility clinic. The ASRM patient fact sheet says that if a pregnancy takes place, progesterone "may continue throughout the first trimester". [46] Aspirin and LMWH: continue or stop per the fertility clinic and OB. If she bleeds on LMWH or aspirin, tell both which drug and when it was last taken.

Pick the symptom.`,
        options: [
            { label: 'Headache or visual symptoms', description: 'Clomiphene, pituitary apoplexy, OHSS clots', next: 'ivf-meds-visual', urgency: 'urgent' },
            { label: 'Positive pregnancy test soon after the trigger', description: 'hCG can cause it', next: 'ivf-hcg-false' },
            { label: 'Mood, hot flashes, injection reactions or allergy', description: 'Label effects by drug', next: 'ivf-meds-effects' },
        ],
        citation: [44, 46, 47, 48, 51],
        summary: 'Gonadotropins, antagonists, trigger, estradiol, progesterone: pick the symptom; the table lists each drug and its label effects.',
    },
    {
        id: 'ivf-hcg-false',
        type: 'result',
        module: 6,
        title: 'A positive test after an hCG trigger',
        body: `The Ovidrel label says the product may interfere with the interpretation of pregnancy tests. Its mean terminal half-life is about 29 hours (SD 6). [44]

ACOG: exogenous hCG levels should decrease within 24 to 48 hours after administration, provided no later doses were taken. [45]

**Not in our sources:** how many days until a home test is reliably negative, and which day to test beta-hCG after transfer. Ask the fertility clinic for the trigger date, dose and timing. Serial hCG: [how to read the trend](#/info/ft-loss-hcg).

A positive test can be a real pregnancy (transfer, IUI or intercourse after the trigger). With pain or bleeding, work up for ectopic: [bleeding or pain after transfer](#/node/ivf-early-preg).`,
        recommendation: 'A positive test can be a real pregnancy (transfer, IUI or intercourse after the trigger). With pain or bleeding, work up for ectopic: [bleeding or pain after transfer](#/node/ivf-early-preg). No source gives a number of days, so ask the fertility clinic for the trigger date and timing.',
        confidence: 'recommended',
        citation: [44, 45],
        summary: 'An hCG trigger can make a test positive, but it can be a real pregnancy: with pain or bleeding, work up for ectopic.',
        safetyLevel: 'warning',
    },
    {
        id: 'ivf-meds-visual',
        type: 'result',
        module: 6,
        title: 'Headache or visual symptoms on fertility drugs',
        body: `**Sourced causes to match against her drugs**

| Cause | What the source says |
|---|---|
| Clomiphene | Blurring, spots or flashes, scintillating scotomata, more often with higher total dose or longer therapy. One patient on 200 mg daily had blurring on day 7 and severe loss of acuity by day 10 [47] |
| GnRH agonist (leuprolide label) | Pituitary apoplexy: sudden headache, vomiting, visual changes, ophthalmoplegia, altered mental status. The label read is for prostate cancer; IVF use is off-label [51] |
| OHSS thrombosis | Dizziness, loss of vision and neck pain [2]; cerebral infarction, venous sinus thrombosis, central retinal artery or vein occlusion [33] |
| Gonadotropins | Headache is a common adverse reaction in ART [48] |

Clot pathway: [Clot risk after IVF](#/node/ivf-vte). Medication table: [Medication table](#/info/ivf-meds).`,
        recommendation: 'Visual loss, sudden severe headache or neck pain on fertility drugs: think of OHSS clots, pituitary apoplexy and clomiphene visual effects, and call the fertility clinic.',
        confidence: 'consider',
        citation: [2, 33, 47, 48, 51],
        summary: 'Visual loss, sudden severe headache or neck pain: think OHSS clots, pituitary apoplexy, clomiphene effects; call the clinic.',
        safetyLevel: 'warning',
    },
    {
        id: 'ivf-meds-effects',
        type: 'result',
        module: 6,
        title: 'Label effects: mood, injections, allergy',
        body: `**Hypersensitivity**
Cetrotide label: hypersensitivity, including anaphylactoid reactions, with the first dose. [49] Ganirelix label: hypersensitivity (anaphylaxis, angioedema, urticaria) as early as the first dose. [50]

**Mood**
In a randomized study of 108 women, depression and anxiety symptoms rose between the hypogonadal phase and the peak of gonadotropin stimulation. The hypogonadal phase from the GnRH agonist itself was not associated with a significant increase. [39] Mood effects of estradiol, progesterone and gonadotropins are not in our sources.

**Vaginal progesterone (Endometrin label, ART study)**
Pain after retrieval 28% and 25% in the two arms, abdominal pain 12%, nausea 8% and 7%, OHSS 7%. The label warns of thromboembolic disorders and says to watch women with a history of depression. It lists ectopic pregnancy as a contraindication, so it gives no rule on holding progesterone. [53]

**Estradiol (valerate injection label)**
Boxed content from postmenopausal women: MI, stroke, breast cancer, PE and DVT. Retinal vascular thrombosis reported. Contraindicated with active DVT or PE. The label does not say how this applies to IVF doses. [52]

**Letrozole**
The label read is for breast cancer; fertility use is off-label. Pregnancy is a contraindication. Fatigue, dizziness, somnolence. Side effects in ovulation induction are not in our sources. [55]

**Progesterone in oil (IM)**
Injection-site problems and oil allergy are not in our sources. Cochrane: IM versus vaginal or rectal progesterone, OR 1.24 (1.03 to 1.5) for live birth or ongoing pregnancy, very low quality evidence. [36]

All drugs side by side: [Medication table](#/info/ivf-meds).`,
        recommendation: 'Most label effects are local or mild. Flag anaphylaxis (first dose of a GnRH antagonist), OHSS, and clots, and call the fertility clinic about any change.',
        confidence: 'consider',
        citation: [36, 39, 49, 50, 52, 53, 55],
        summary: 'Most label effects are local or mild; flag anaphylaxis with GnRH antagonists, OHSS and clots, and call the fertility clinic.',
    },
    {
        id: 'ivf-carrier',
        type: 'result',
        module: 6,
        title: 'Gestational carrier or donor eggs: she is the patient',
        body: `**The carrier is your patient.** ACOG CO 660: clinicians caring for a pregnant gestational carrier "should communicate clearly to the patient the primacy of her right to autonomous decision making related to her health and her pregnancy, which includes the right to choose what information she does and does not wish to receive or share." [65]
• **Medical decisions are hers:** "The obstetrician should not look for input from the intended parent(s) when medical decisions are being made during pregnancy, labor, or delivery." [65]
• **Sharing information:** only "with the express consent of the pregnant patient". The contract often holds that consent; "In the absence of such a provision, the treating physician must obtain the pregnant patient's informed consent before any disclosure regarding the health of the patient or fetus is made to the intended parent(s)." [65]
• **ASRM Ethics Committee (2023):** carriers "have autonomy in making their own decisions regarding medical care and should be free from undue influences by the stakeholders involved". [77]

**App prompt, not a quote:** confirm who she wants involved before you share with intended parents, an agency or a clinic.

**Outcomes in carrier pregnancies (6 studies)**

| Compared with | Hypertensive disorders |
|---|---|
| General pregnancies (non-carrier ART and non-ART) | aOR 1.44 (1.13 to 1.84) |
| Non-carrier ART pregnancies | aOR 0.86 (0.45 to 1.64) |

Cesarean risk was comparable with general pregnancies (aOR 1.06, 0.90 to 1.25). Severe maternal morbidity and mortality were rare. [76]

**Donor-egg pregnancies have higher preeclampsia risk.** SOGC: donor oocytes "can increase the risks of low birth weight and preeclampsia". [59] The 2026 DONOR analysis found aORs for preeclampsia of 2.28 (one-stage) and 2.39 (two-stage), two estimates of the same comparison, versus autologous pregnancies. [69] That evidence is for donor-oocyte pregnancies; it does not say every carrier pregnancy is affected.

**Ask:** the clinic and agency contact, and who holds the medical record for the pregnancy.`,
        recommendation: 'The carrier is the patient. Confirm who she wants involved before you share anything with the intended parents, an agency or a clinic.',
        confidence: 'recommended',
        citation: [59, 65, 69, 76, 77],
        summary: 'She is the patient: confirm who she wants involved before you share anything with intended parents, an agency or a clinic.',
        calculatorLinks: [{ kind: 'tree', id: 'htn-pregnancy', label: 'Hypertension in pregnancy' }],
    },
    {
        id: 'ivf-dispo',
        type: 'result',
        module: 6,
        title: 'Hand-off: call the fertility clinic, return precautions, imaging',
        body: `**Call the fertility clinic (REI) before she goes or is admitted.** RCOG advises specialist advice for severe abdominal pain or fever after fertility treatment. [2] [What to tell them](#/info/ivf-rei-call)

**Return precautions, anchored to the sources**
Shortness of breath; very little urine (RCOG: under 300 mL in 24 hours suggests severe OHSS); fainting; severe one-sided pain; heavy bleeding; fever; a swollen arm, neck or leg; dizziness, visual loss or neck pain. [1, 2, 3, 12]

**Imaging safety once she is pregnant (ACOG CO 723)**
"Ultrasonography and magnetic resonance imaging are not associated with risk and are the imaging techniques of choice for the pregnant patient." With few exceptions, radiation from radiography, CT or nuclear medicine is at a dose much lower than the exposure associated with fetal harm and should not be withheld if needed. Breastfeeding should not be interrupted after gadolinium. [42] Gadolinium in pregnancy and CT dose numbers are not in our sources.

If she is not yet pregnant (stimulation, after retrieval), that opinion does not apply directly. Bedside ultrasound first for blood, torsion, ectopic or ascites is the app's inference.

**Tell her, in plain words**
• Why you are worried and what you found.
• A positive test soon after a trigger shot can be the injection. [44]
• A pregnancy in the uterus does not rule out one outside it. [21]
• OHSS can last longer if she is pregnant. [44]
• Who to call, and when to come back.

**A loss or a complication after months or years of treatment is heavy.** Say so plainly. If the pregnancy ends: [First Trimester Emergencies](#/tree/first-trimester).

**Gestational carrier or donor eggs**
ACOG: the carrier has primacy of autonomy. Share information with the intended parents only with her consent. [65] More: [Gestational carrier or donor eggs](#/node/ivf-carrier).`,
        recommendation: 'Call the fertility clinic before disposition, give return precautions, and do not withhold needed imaging in a pregnant patient.',
        confidence: 'recommended',
        citation: [1, 2, 3, 12, 21, 42, 44, 65],
        summary: 'Call the fertility clinic before disposition, give return precautions, and do not withhold needed imaging in pregnancy.',
    },
];
export const IVF_NODE_COUNT = IVF_NODES.length;
