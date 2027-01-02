// MedKitt — Abnormal Uterine Bleeding (AUB)
// Based on ACOG Committee Opinion 557 (2013, reaffirmed 2019) + Mendez ER Lecture
// Stability → Workup → PALM-COEIN → Treatment → Disposition
// 5 modules, 24 pathway nodes and 7 Rapid destinations.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const AUB_CRITICAL_ACTIONS = [
  { text: 'Hemorrhagic shock: activate MTP, give emergency blood and mobilize OB/GYN, anesthesia and OR now.', nodeId: 'aub-hemodynamic' },
  { text: 'No empiric estrogen for unexplained or postmenopausal bleeding. Avoid concurrent TXA. Plan progestin after estrogen.', nodeId: 'aub-rx-estrogen' },
  { text: 'Identify the source before tamponade. Use Bakri only for postpartum bleeding.', nodeId: 'aub-hemodynamic' },
  { text: 'Unstable postmenopausal bleeding requires emergency GYN care. Avoid empiric estrogen.', nodeId: 'aub-pmb-unstable' },
  { text: 'Before menopause, exclude pregnancy and assess cause and contraindications before hormonal treatment.', nodeId: 'aub-pregnancy' },
  { text: 'Postmenopausal bleeding usually needs TVUS and sampling, even with a thin stripe. Before menopause, use age and risk.', nodeId: 'aub-imaging' },
  { text: 'Up to 20% of heavy menstrual bleeding has underlying coagulopathy (vWD most common)', nodeId: 'aub-coagulopathy' },
  { text: 'AVOID NSAIDs if coagulopathy - impair platelet aggregation', nodeId: 'aub-coagulopathy' },
  { text: 'All hormonal treatments contraindicated in pregnancy - check hCG first', nodeId: 'aub-pregnancy' },
  { text: 'Ovulatory dysfunction (AUB-O) is most common cause - treat with OCPs or MPA', nodeId: 'aub-classify' },
] as const;

export const AUB_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: INITIAL ASSESSMENT
  // =====================================================================

  {
    id: 'aub-start',
    type: 'info',
    module: 1,
    title: 'Abnormal Uterine Bleeding',
    body: 'Assess stability first. **Postmenopausal bleeding** has a separate evaluation. [Endometrial stripe and biopsy guide](#/info/aub-endo-cancer-risk)\n\nFor nonpregnant reproductive-age patients, evaluate acute AUB as follows.\n\nAcute AUB refers to heavy bleeding requiring immediate intervention to prevent further blood loss. May occur spontaneously or within the context of chronic AUB (present >6 months).\n\n**Etiologies classified by PALM-COEIN:**\n• **PALM** (structural) — Polyp, Adenomyosis, Leiomyoma, Malignancy/hyperplasia\n• **COEIN** (non-structural) — Coagulopathy, Ovulatory dysfunction, Endometrial, Iatrogenic, Not classified\n\nUp to **13% of women** with heavy menstrual bleeding have von Willebrand disease; up to **20%** have an underlying coagulopathy.',
    citation: [1, 2, 4, 11],
    next: 'aub-hemodynamic',

    summary: 'Acute AUB in nonpregnant reproductive-age women — PALM-COEIN classification, 20% have underlying coagulopathy',
    skippable: true,
  },

  {
    id: 'aub-hemodynamic',
    type: 'question',
    module: 1,
    title: 'Hemodynamic Assessment',
    body: 'Assess vitals for signs of hemodynamic instability:\n• **Tachycardia** (HR >100)\n• **Hypotension** (SBP <90)\n• **Orthostatic changes** (SBP drop >20 or HR rise >20 on standing)\n• **Altered mental status**\n\nSigns of significant hemorrhage: pallor, diaphoresis, delayed capillary refill, cool extremities.',
    citation: [1, 3, 11],
    options: [
      {
        label: 'Unstable · postmenopausal bleeding',
        description: 'Resuscitate and call GYN immediately. Use this path if menopausal status is uncertain.',
        next: 'aub-pmb-unstable',
        urgency: 'critical',
      },
      {
        label: 'Unstable · reproductive age or perimenopause',
        description: 'Tachycardia, hypotension, orthostasis, or active hemorrhage',
        next: 'aub-unstable',
        urgency: 'critical',
      },
      {
        label: 'Stable · postmenopausal bleeding',
        description: 'Bleeding or spotting ≥12 months after the final natural period',
        next: 'aub-pmb',
        urgency: 'urgent',
      },
      {
        label: 'Stable · reproductive age or perimenopause',
        description: 'Exclude pregnancy before continuing',
        next: 'aub-pregnancy',
      },
    ],

    summary: 'Assess hemodynamic stability — tachycardia, hypotension, orthostasis route to emergent resuscitation',
  },

  {
    id: 'aub-pmb-unstable',
    type: 'result',
    module: 1,
    title: 'Unstable bleeding · Postmenopausal or uncertain status',
    recommendation: 'Resuscitate now. Call GYN and the blood bank immediately. Activate the local massive transfusion protocol for massive hemorrhage. Do not delay source control for ultrasound or biopsy.',
    body: "**Establish large-bore IV access and continuous monitoring.** Send CBC, coagulation studies, fibrinogen and type and crossmatch. Give emergency blood as indicated. Check hCG immediately if pregnancy is possible. [3]\n\n**Identify the bleeding source with GYN** and mobilize operative support. Avoid empiric estrogen for undiagnosed bleeding. [3,16]\n\n**After stabilization**, arrange prompt TVUS and tissue evaluation for postmenopausal bleeding. [11] [Endometrial stripe and biopsy](#/info/aub-endo-cancer-risk)",
    confidence: 'recommended',
    safetyLevel: 'warning',
    citation: [3, 11, 16],
  },

  {
    id: 'aub-unstable',
    type: 'info',
    module: 1,
    title: 'Unstable AUB · Premenopausal only',
    body: "**Activate massive transfusion for hemorrhagic shock. Call OB/GYN, anesthesia and the OR now.** Begin transfer during resuscitation if local capability is limited. [2,3]\n\nTwo large-bore IVs or IO, warmed emergency-release RBCs and balanced components per protocol. Send hCG if pregnancy is possible, type and crossmatch, CBC, coagulation studies, fibrinogen and ionized calcium. Do not wait for hemoglobin or imaging. [Resuscitation details](#/node/aub-rapid-blood)\n\n**Identify the source during resuscitation.** [Pregnancy or recent delivery](#/node/aub-rapid-source) requires obstetric evaluation. Early pregnancy with shock raises concern for ruptured ectopic. [Postpartum hemorrhage](#/node/aub-rapid-birth) requires its own treatment bundle. [17,18]\n\n**Control bleeding now.** Apply direct pressure to visible tears. [Packing or intrauterine Foley](#/node/aub-rapid-pressure) depends on source and operator expertise. Do not pack the uterine cavity blindly. [Bakri](#/node/aub-rapid-bakri) is for postpartum bleeding only. [19,20,24]\n\n[Review anticoagulants and reverse in parallel](#/node/aub-rapid-reverse). Escalate ongoing shock directly to surgery. Alert IR early for potential embolization. [2,20,26]\n\n**Avoid concurrent [IV estrogen](#/drug/conjugated-estrogen/unstable aub) and [TXA](#/drug/tranexamic-acid/aub).** No empiric estrogen for unexplained or postmenopausal bleeding. [Check drug eligibility](#/node/aub-rapid-aub) before selecting an adjunct. [22,23]",
    citation: [2, 3, 17, 18, 19, 20, 22, 23, 24, 26],
    images: [
      { src: 'images/aub/aub-tamponade.jpg', alt: 'Intrauterine balloon tamponade on a sectioned pelvic model: the catheter passes through the cervix, a balloon is inflated in the uterine cavity and gloved hands work the syringe', caption: 'Intrauterine balloon tamponade — Foley catheter inserted through cervical os and inflated in uterine cavity, where it compresses the bleeding endometrium.', uncapped: true },
    ],

    next: 'aub-treatment-unstable',

    summary: "Emergency blood and OB/GYN source control now. Check pregnancy, recent delivery, anticoagulants and drug exclusions in parallel.",
    safetyLevel: 'critical',
  },

  {
    id: 'aub-pmb',
    type: 'result',
    module: 1,
    title: 'Postmenopausal bleeding · When to sample',
    body: "**Most patients need both transvaginal ultrasound (TVUS) and endometrial sampling** during initial evaluation. Identify cervical, vaginal or other bleeding sources. Arrange prompt GYN evaluation even after one episode of spotting. [11]\n\n**Stripe >4 mm, incompletely seen or suspicious** → obtain tissue. A focal lesion warrants hysteroscopy with directed sampling. [11,12]\n\n**Stripe ≤4 mm** → consider TVUS alone only for a single resolved episode, a fully seen uniform lining, no strong cancer risk factors, reliable prompt GYN access and counseling to return immediately for further bleeding. [11,15]\n\n**Persistent or recurrent bleeding at any thickness** → immediate reevaluation and histology. If prior blind sampling was benign or insufficient, pursue hysteroscopic evaluation. [11,14]\n\n[How to measure the stripe, assess morphology and review risks](#/info/aub-endo-cancer-risk)",
    recommendation: 'Arrange prompt GYN evaluation with TVUS and sampling for most patients. Persistent or recurrent bleeding requires histology even at ≤4 mm. Do not start empiric AUB hormones. Return immediately for recurrent bleeding, heavy loss, syncope or weakness.',
    confidence: 'recommended',
    citation: [11, 12, 14, 15],
    safetyLevel: 'warning',
  },

  {
    id: 'aub-pregnancy',
    type: 'question',
    module: 1,
    title: 'Pregnancy Excluded?',
    body: '**Pregnancy MUST be ruled out** before initiating any hormonal therapy.\n\n• Urine hCG (qualitative) — rapid screening\n• Serum beta-hCG (quantitative) — if clinical suspicion despite negative urine test\n\nAll hormonal treatments for AUB (estrogen, progestins, OCPs) are **contraindicated in pregnancy**.',
    citation: [1, 3],
    options: [
      {
        label: 'Pregnancy excluded (hCG negative)',
        description: 'Proceed with AUB workup',
        next: 'aub-history',
      },
      {
        label: 'Pregnant (hCG positive)',
        description: 'This consult does not apply — evaluate per OB differential',
        next: 'aub-pregnant-exit',
      },
    ],

    summary: 'Must rule out pregnancy before any hormonal therapy — all hormonal treatments contraindicated in pregnancy',
    safetyLevel: 'critical',
  },

  {
    id: 'aub-pregnant-exit',
    type: 'result',
    module: 1,
    title: 'Pregnancy Confirmed — Consult Does Not Apply',
    body: 'This AUB consult covers **nonpregnant reproductive-aged women** only.\n\nFor vaginal bleeding in pregnancy, evaluate per trimester:\n• **1st trimester:** Ectopic pregnancy, threatened/missed abortion, [molar pregnancy](#/tree/molar-pregnancy)\n• **2nd/3rd trimester:** Placenta previa, placental abruption, preterm labor\n\nSee **Pregnancy Bleeding** consult (coming soon).\n\nObtain **OB consultation**. Consider Rh status (RhoGAM if Rh-negative).',
    recommendation: 'Evaluate pregnancy-related vaginal bleeding per trimester-specific differential. OB consult.',
    confidence: 'definitive',
    citation: [1, 3],
  },

  // =====================================================================
  // MODULE 2: WORKUP
  // =====================================================================

  {
    id: 'aub-history',
    type: 'info',
    module: 2,
    title: 'Focused History & Exam',
    body: '**Bleeding history:**\n• Amount — pads/tampons per hour, passage of clots\n• Duration — days of current episode\n• Timing — relation to menstrual cycle, LMP\n• Chronic vs acute — AUB >6 months is chronic\n\n**Screen for coagulopathy:**\n• Heavy menstrual bleeding since menarche?\n• PPH, surgical/dental bleeding?\n• Easy bruising, epistaxis, family history of bleeding disorder?\n\n**Associated symptoms:**\n• Fever/chills → infection (PID, UTI)\n• Pelvic pain → ovarian cyst, torsion, adenomyosis\n• Weight gain, hirsutism, irregular periods → **PCOS**\n• Fatigue, cold intolerance, constipation → hypothyroidism\n\n**Medications:** anticoagulants, HRT, OCPs, IUD, tamoxifen\n\n**Pelvic exam:**\n• **Speculum** — identify source of bleeding, cervical lesions, foreign body, discharge\n• **Bimanual** — uterine size/contour, adnexal mass/tenderness, CMT',
    citation: [1, 2, 3],
    next: 'aub-labs',

    summary: 'Focused history: bleeding amount/duration/timing, coagulopathy screen, PCOS features, pelvic exam with speculum',
  },

  {
    id: 'aub-labs',
    type: 'info',
    module: 2,
    title: 'Laboratory Workup',
    body: '**Core labs:**\n• **CBC** with platelets — assess anemia severity\n• **Type & screen**\n• **Pregnancy test** (if not already done)\n• **TSH** — thyroid dysfunction is common contributor\n• **Iron studies** (ferritin) — if anemia present\n• Low hemoglobin: [Anemia Workup](#/tree/anemia-workup)\n• **Chlamydia** screening\n\n**If coagulopathy suspected:**\n• PT / PTT / INR / fibrinogen\n• [Coagulopathy Screening Tool](#/info/aub-coag-screen) — ACOG structured screening questions\n• If screen positive → **vWF antigen**, **ristocetin cofactor**, **Factor VIII**\n\n**Consider:** LFTs (liver disease), prolactin (pituitary), serum hCG (quantitative)',
    citation: [2, 5],
    next: 'aub-imaging',

    summary: 'CBC, T&S, TSH, pregnancy test, coag studies if screen positive — vWF/ristocetin/Factor VIII if coagulopathy suspected',
  },

  {
    id: 'aub-imaging',
    type: 'question',
    module: 2,
    title: 'TVUS · Endometrial stripe and biopsy',
    body: "**Before menopause, including perimenopause, no validated stripe cutoff determines biopsy.** Thickness changes with the menstrual cycle. A thin lining cannot cancel an indication for sampling. [13,14]\n\n**Sample at age ≥45 with AUB.** Under 45, sample for persistent bleeding, failed therapy or increased endometrial cancer risk such as obesity, chronic anovulation, PCOS or unopposed estrogen. [13,14]\n\n**Read the TVUS morphology.** Check for a focal mass, asymmetric thickening, heterogeneous tissue, an irregular endometrial–myometrial junction or disorganized vessels. Evaluate the cavity even if a fibroid is also present. [12]\n\n[Stripe measurement and biopsy guide](#/info/aub-endo-cancer-risk) · [Postmenopausal bleeding](#/node/aub-pmb)",
    citation: [11, 12, 13, 14],
    options: [
      {
        label: 'Postmenopausal bleeding',
        description: 'Use the postmenopausal pathway even if the stripe is ≤4 mm',
        next: 'aub-pmb',
      },
      {
        label: 'Sampling indicated or suspicious endometrium',
        description: 'Age, risk, persistent bleeding or focal cavity lesion. Prioritize this even with a fibroid.',
        next: 'aub-endometrial-sampling',
      },
      {
        label: 'Other structural finding without biopsy criteria',
        description: 'Fibroid, adenomyosis or other structural pathology',
        next: 'aub-structural',
      },
      {
        label: 'No structural finding or sampling indication',
        description: 'Adequate imaging and no biopsy criteria. Classify other causes.',
        next: 'aub-classify',
      },
    ],
    summary: 'Before menopause, use age and risk for biopsy. Postmenopausal bleeding usually needs TVUS and tissue sampling.',
  },

  {
    id: 'aub-endometrial-sampling',
    type: 'info',
    module: 2,
    title: 'Endometrial Sampling',
    body: "**Control hemorrhage first and exclude pregnancy before biopsy.** Arrange expedited GYN follow-up and identify who will review pathology. [2,14]\n\n**Diffuse change or age/risk indication** → office endometrial biopsy (Pipelle) is often appropriate. [13,14]\n\n**Focal lesion or irregular cavity** → refer for hysteroscopy with directed sampling or polypectomy. A blind sample can miss a focal lesion. [12,14]\n\n**Insufficient specimen or persistent bleeding after benign biopsy** → further GYN evaluation, often hysteroscopy. Do not close the workup on a reassuring stripe alone. [14]\n\n[Endometrial stripe and biopsy guide](#/info/aub-endo-cancer-risk)",
    citation: [2, 12, 13, 14],
    next: 'aub-classify',

    summary: 'Biopsy to rule out hyperplasia/malignancy — do NOT delay bleeding management for biopsy, arrange GYN follow-up',
  },

  // =====================================================================
  // MODULE 3: ETIOLOGY (PALM-COEIN)
  // =====================================================================

  {
    id: 'aub-classify',
    type: 'question',
    module: 3,
    title: 'PALM-COEIN Classification',
    body: 'Classify the most likely etiology to guide treatment.\n\n[PALM-COEIN Classification](#/info/aub-palm-coein) — full classification with clinical features\n\n**Structural causes (PALM)** often need procedural intervention.\n**Non-structural causes (COEIN)** are typically managed medically.\n\n**Ovulatory dysfunction** (AUB-O) is the **most common cause** of non-structural AUB — responsible for ~80% of dysfunctional uterine bleeding. Common in obesity, PCOS, extremes of reproductive age.',
    citation: [2, 4],
    options: [
      {
        label: 'Structural (Polyp, Adenomyosis, Leiomyoma, Malignancy)',
        description: 'US findings suggest anatomic cause',
        next: 'aub-structural',
      },
      {
        label: 'Coagulopathy suspected',
        description: 'Positive coag screening, known bleeding disorder, or abnormal labs',
        next: 'aub-coagulopathy',
      },
      {
        label: 'Ovulatory dysfunction (most common)',
        description: 'Anovulatory bleeding — PCOS, obesity, perimenarchal, perimenopausal',
        next: 'aub-treatment-medical',
      },
      {
        label: 'Endometrial / Iatrogenic / Not classified',
        description: 'Endometrial cause, medication-related, or no clear etiology',
        next: 'aub-treatment-medical',
      },
    ],

    summary: 'Classify etiology by PALM-COEIN — ovulatory dysfunction (AUB-O) is most common cause (~80% of dysfunctional bleeding)',
  },

  {
    id: 'aub-structural',
    type: 'info',
    module: 3,
    title: 'Structural Causes (PALM)',
    body: '**Polyp (AUB-P):**\nEndometrial or cervical polyps. Hysteroscopic polypectomy is definitive treatment. Often found incidentally on US.\n\n**Adenomyosis (AUB-A):**\nEndometrial tissue within myometrium. Presents with dysmenorrhea + heavy bleeding. Diffuse uterine enlargement on exam. Medical management or hysterectomy for refractory cases.\n\n**Leiomyoma (AUB-L):**\n**Submucosal fibroids** most likely to cause AUB. Size and location guide management. May require myomectomy or uterine artery embolization.\n\n**Malignancy/Hyperplasia (AUB-M):**\nEndometrial biopsy is **mandatory**. Risk factors: age >45, obesity, PCOS, unopposed estrogen, tamoxifen, Lynch syndrome. **GYN oncology referral** if malignancy confirmed.\n\nAll structural causes warrant **GYN referral** for definitive management. In the ED, control acute bleeding, then arrange follow-up. If malignancy or hyperplasia is suspected, do not start estrogen or progestin empirically (contraindicated with known or suspected hormone-dependent neoplasia and undiagnosed genital bleeding); use tranexamic acid if eligible and get urgent GYN input.',
    citation: [1, 2, 4],
    next: 'aub-treatment-medical',

    summary: 'Structural PALM causes need GYN referral — submucosal fibroids most likely to cause AUB, malignancy needs biopsy',
    skippable: true,
  },

  {
    id: 'aub-coagulopathy',
    type: 'info',
    module: 3,
    title: 'Coagulopathy-Related AUB',
    body: 'Up to **20% of women** with heavy menstrual bleeding have an underlying bleeding disorder. **von Willebrand disease** is most common (up to 13%).\n\n**Testing:**\n• vWF antigen, ristocetin cofactor activity, Factor VIII\n• Consult hematology for interpretation\n\n**Treatment of AUB with coagulopathy:**\n• [Tranexamic Acid](#/drug/tranexamic-acid/aub) — Oral tranexamic acid (TXA) is contraindicated with combined hormonal contraception (pill, patch or ring) because of thrombotic risk.\n• [Desmopressin (DDAVP)](#/drug/desmopressin/vwd aub) 0.3 mcg/kg IV — for known vWD responders. Use with caution: risk of fluid retention and hyponatremia. Do NOT give with massive hemorrhage + IV fluid resuscitation.\n• Recombinant factor VIII and vWF concentrate for severe vWD\n• Hormonal therapy (OCPs, progestins) also effective\n• **Avoid NSAIDs** — impair platelet aggregation\n\n**Hematology consult** recommended for all confirmed coagulopathies.',
    citation: [2, 5, 6],
    treatment: {
      firstLine: {
        drug: 'Tranexamic Acid',
        dose: '1.3 g',
        route: 'PO',
        frequency: 'TID (three times daily)',
        duration: '5 days',
        notes: 'Oral tranexamic acid (TXA) is contraindicated with combined hormonal contraception (pill, patch or ring) because of thrombotic risk.',
      },
      alternative: {
        drug: 'Desmopressin (DDAVP)',
        dose: '0.3 mcg/kg',
        route: 'IV',
        frequency: 'Once',
        duration: 'Single dose',
        notes: 'For known vWD responders only. Caution: fluid retention, hyponatremia. Avoid with massive hemorrhage + IV fluids.',
      },
      monitoring: 'Serial CBC, vWF levels, sodium (if DDAVP given). Hematology consult for all confirmed coagulopathies.',
    },
    next: 'aub-treatment-medical',

    summary: 'vWD in up to 13% — TXA first-line, DDAVP for known responders; AVOID NSAIDs with coagulopathy',
    safetyLevel: 'warning',
  },

  // =====================================================================
  // MODULE 4: TREATMENT
  // =====================================================================

  {
    id: 'aub-treatment-unstable',
    type: 'question',
    module: 4,
    title: 'Ongoing Unstable Bleeding',
    body: "Reassess perfusion, ongoing loss and transfusion needs continuously. Continued shock or brisk bleeding requires immediate operative management. Do not wait for medication or tamponade failure. [2,20]\n\nOnce stable, confirm nonpregnant uterine bleeding and determine the cause before choosing ongoing therapy. Unexplained postmenopausal bleeding requires urgent GYN assessment and tissue diagnosis.",
    citation: [2, 20, 22],
    options: [
      {
        label: 'Bleeding controlled',
        description: 'Stable with confirmed nonpregnant reproductive-age AUB. Review eligibility.',
        next: 'aub-treatment-medical',
      },
      {
        label: 'Refractory — needs procedural intervention',
        description: 'Ongoing hemorrhage or shock. Do not delay for a medication trial.',
        next: 'aub-surgical',
        urgency: 'critical',
      },
    ],

    summary: "Persistent instability requires emergency source control. Select ongoing therapy only after stabilization and diagnosis.",
  },

  {
    id: 'aub-treatment-medical',
    type: 'question',
    module: 4,
    title: 'Medical Management Selection',
    body: 'Medical therapy is the **preferred initial treatment** for most patients with acute AUB.\n\n[Pill Guide: compare active tablets](#/info/aub-ocp-guide)\nOral tranexamic acid (TXA) is contraindicated with combined hormonal contraception (pill, patch or ring) because of thrombotic risk.\n\n[AUB Treatment Regimens](#/info/aub-treatment-table) — comparison table with dosing, efficacy, and contraindications\n\nChoose regimen based on severity, contraindications, and patient factors. Confirm pregnancy exclusion. Unexplained or postmenopausal bleeding requires GYN evaluation before treatment.',
    citation: [1, 2],
    options: [
      {
        label: 'IV Conjugated Estrogen (Premarin)',
        description: 'Confirmed hormonal AUB only. Exclude thrombotic risks and concurrent TXA.',
        next: 'aub-rx-estrogen',
        urgency: 'urgent',
      },
      {
        label: 'Combined OCPs',
        description: 'Moderate bleeding, no estrogen contraindications (88% efficacy)',
        next: 'aub-rx-ocp',
      },
      {
        label: 'Medroxyprogesterone (MPA)',
        description: 'If eligible for progestin after separate screening (76% efficacy)',
        next: 'aub-rx-mpa',
      },
      {
        label: 'Tranexamic Acid (TXA)',
        description: 'Nonhormonal option. Do not combine oral TXA with combined contraception.',
        next: 'aub-rx-txa',
      },
    ],

    summary: 'Select regimen: IV estrogen (72% efficacy 8h), OCPs (88%), MPA only after separate eligibility screening (76%), TXA after screening',
  },

  {
    id: 'aub-rx-estrogen',
    type: 'info',
    module: 4,
    title: 'IV Conjugated Estrogen (Premarin)',
    body: "**Eligibility first.** Only for confirmed hormonal AUB without organic pathology. No empiric estrogen for unexplained or postmenopausal bleeding. Exclude pregnancy, current or prior VTE, stroke or MI, thrombophilia, breast cancer history or suspicion, estrogen-dependent malignancy, hepatic disease and allergy. Avoid concurrent TXA. [22,23]\n\n**[Conjugated estrogen](#/drug/conjugated-estrogen/unstable aub)** 25 mg IV slowly once. May repeat in 6–12 hours if needed after reassessment. [22]\n\nAfter control, arrange progestin therapy with GYN. Check [medroxyprogesterone eligibility](#/drug/medroxyprogesterone/post-iv estrogen stabilization) independently before prescribing. [20,34]\n\nPersistent shock requires urgent procedural control. Do not wait for a repeat dose.",
    citation: [2, 7, 20, 22, 23, 34],
    treatment: {
      "firstLine": {
        "drug": "Conjugated Estrogen (Premarin)",
        "dose": "25 mg",
        "route": "IV",
        "frequency": "Administer slowly once. Repeat in 6–12 hours only if needed after reassessment.",
        "notes": "Only for confirmed hormonal AUB without organic pathology. No empiric estrogen for unexplained or postmenopausal bleeding. Exclude pregnancy, current or prior VTE, stroke or MI, thrombophilia, breast cancer history or suspicion, estrogen-dependent malignancy, hepatic disease and allergy. Avoid concurrent TXA.",
        "duration": "Single dose with reassessment before any repeat"
      },
      "monitoring": "Reassess perfusion, ongoing bleeding and thrombosis risk. After control, arrange progestin therapy with GYN. Screen for progestin contraindications independently."
    },
    next: 'aub-disposition',

    summary: "IV estrogen only for eligible hormonal AUB. Avoid concurrent TXA. Arrange progestin after control.",
    safetyLevel: 'warning',
  },

  {
    id: 'aub-rx-ocp',
    type: 'info',
    module: 4,
    title: 'Combined OCP Regimen',
    body: '**Monophasic** means the same estrogen and progestin doses in every active tablet. **Alyacen 1/35** contains norethindrone 1 mg plus ethinyl estradiol (EE) 35 mcg (0.035 mg).\n\n**1 active tablet three times daily for 7 days**, then 1 active tablet daily. Skip reminders. [Pill Guide: compare active tablets](#/info/aub-ocp-guide)\nOral tranexamic acid (TXA) is contraindicated with combined hormonal contraception (pill, patch or ring) because of thrombotic risk.\n\n**Efficacy:** In a small randomized trial, 88% of the combined pill group stopped bleeding. Median time to cessation was 3 days.\n\nPreferred for **ovulatory dysfunction AUB** — provides cycle regulation as well as acute control. Can transition directly to daily OCP use for long-term maintenance.\n\n**Estrogen risk screen (CDC contraceptive eligibility criteria; restrictions vary by condition):**\n• Age ≥35 + cigarette smoking (review eligibility by smoking intensity)\n• Hypertension, including adequately controlled (category 3; category 4 if systolic ≥160 or diastolic ≥100, or vascular disease)\n• History of stroke, current or past ischemic heart disease, or complicated valvular heart disease\n• Less than 21 days postpartum\n• History of DVT/PE or known thrombophilia\n• Migraine with aura\n• Current or past breast cancer\n• Severe liver disease\n• Major surgery with prolonged immobilization\n\nConsult CDC Medical Eligibility Criteria (MEC) for comprehensive list.',
    citation: [2, 8],
    treatment: {
      firstLine: {
        drug: 'Norethindrone 1 mg + ethinyl estradiol 35 mcg (monophasic)',
        dose: '1 tablet',
        route: 'PO',
        frequency: 'TID (three times daily)',
        duration: '7 days, then taper to 1 tablet daily',
        notes: 'Trial: 88% stopped bleeding, median 3 days. Preferred for ovulatory dysfunction. Can continue daily for maintenance.',
      },
      monitoring: 'Assess bleeding response at 48-72h. Monitor for VTE symptoms. Check contraindications per CDC MEC.',
    },
    next: 'aub-disposition',

    summary: 'Alyacen 1/35 example: each active tablet contains norethindrone 1 mg and ethinyl estradiol 35 mcg. Check estrogen eligibility.',
  },

  {
    id: 'aub-rx-mpa',
    type: 'info',
    module: 4,
    title: 'Medroxyprogesterone Acetate (MPA)',
    body: '**Screen before prescribing** (DailyMed, PROVERA tablets). Do not use oral medroxyprogesterone with active or prior DVT, PE or arterial thrombosis, suspected or prior/current breast cancer, liver impairment or disease, known or suspected pregnancy, undiagnosed genital bleeding, known or suspected estrogen- or progesterone-dependent neoplasia or prior anaphylaxis or angioedema with PROVERA. Isolated thrombophilia warrants individualized gynecology review.\n\nFor evaluated, stable, nonpregnant patients who cannot take estrogen (e.g., migraine with aura) and are eligible for a progestin, [Medroxyprogesterone](#/drug/medroxyprogesterone/aub) **20 mg PO TID × 7 days** was the initial off-label trial regimen. Bleeding stopped in 76% with a median of 3 days. Arrange follow-up and a maintenance plan.',
    citation: [2, 8],
    treatment: {
      firstLine: {
        drug: 'Medroxyprogesterone Acetate (MPA)',
        dose: '20 mg',
        route: 'PO',
        frequency: 'TID (three times daily)',
        duration: '7 days',
        notes: '76% efficacy within median 3 days. Do not use oral medroxyprogesterone with active or prior DVT, PE or arterial thrombosis, suspected or prior/current breast cancer, liver impairment or disease, known or suspected pregnancy, undiagnosed genital bleeding, known or suspected estrogen- or progesterone-dependent neoplasia or prior anaphylaxis or angioedema with PROVERA.',
      },
      alternative: {
        drug: 'Norethindrone Acetate',
        dose: '5-10 mg',
        route: 'PO',
        frequency: 'TID',
        duration: '7 days',
        notes: 'Alternative progestin if MPA unavailable.',
      },
      monitoring: 'Assess bleeding response at 48-72h. Follow up for long-term cycle management.',
    },
    next: 'aub-disposition',

    summary: 'MPA 20mg TID x7d — 76% efficacy, only after checking oral MPA contraindications',
  },

  {
    id: 'aub-rx-txa',
    type: 'info',
    module: 4,
    title: 'Tranexamic Acid (TXA)',
    body: '[Tranexamic Acid](#/drug/tranexamic-acid/aub) — antifibrinolytic that prevents fibrin degradation.\n\n**Dosing:**\n• **Oral:** 1.3 g PO TID × 5 days\n• **IV:** 10 mg/kg IV (max 600 mg/dose) q8h per MSF (rate ≤100 mg/min). Off-label. Avoid concurrent estrogen, active intravascular clotting, SAH and hypersensitivity. Check renal dosing. Never neuraxial. [21,23,37]\n\n**Efficacy:** Reduces menstrual blood loss **30-55%**.\n\nOral tranexamic acid (TXA) is contraindicated with combined hormonal contraception (pill, patch or ring) because of thrombotic risk. Avoid oral TXA with active or prior thrombosis or intrinsic thrombotic risk. Check renal dosing. [Pill Guide](#/info/aub-ocp-guide)\n\nDoes not affect fertility or cycle regularity.\n\n**Contraindications:**\n• Active thromboembolic disease (DVT, PE)\n• Impaired color vision\n• Subarachnoid hemorrhage\n\nCheck all current contraceptives before prescribing oral TXA.',
    citation: [2, 9, 21, 23, 37],
    treatment: {
      firstLine: {
        drug: 'Tranexamic Acid (Lysteda)',
        dose: '1.3 g (two 650 mg tablets)',
        route: 'PO',
        frequency: 'TID (three times daily)',
        duration: '5 days (during menses)',
        notes: 'Reduces bleeding 30-55%. Oral tranexamic acid (TXA) is contraindicated with combined hormonal contraception (pill, patch or ring) because of thrombotic risk.',
      },
      alternative: {
        drug: 'Tranexamic Acid',
        dose: '10 mg/kg (max 600 mg/dose)',
        route: 'IV',
        frequency: 'Every 8 hours at ≤100 mg/min',
        duration: 'Reassess bleeding and renal function before repeat dosing',
        notes: 'Off-label for selected AUB. Avoid concurrent estrogen. Check renal function and thrombotic risk.',
      },
      monitoring: 'Monitor for VTE symptoms. Oral tranexamic acid (TXA) is contraindicated with combined hormonal contraception (pill, patch or ring) because of thrombotic risk.',
    },
    next: 'aub-disposition',

    summary: 'TXA 1.3g PO TID x5d reduces bleeding 30-55% — Oral tranexamic acid (TXA) is contraindicated with combined hormonal contraception (pill, patch or ring) because of thrombotic risk.',
  },

  {
    id: 'aub-surgical',
    type: 'result',
    module: 4,
    title: 'Surgical / Procedural Management',
    body: '[Surgical Management Options](#/info/aub-surgical) — procedure comparison table\n\n**Indications for surgical management:**\n• Hemodynamically unstable at presentation or during care\n• Failure of medical management\n• Suspected structural pathology requiring tissue diagnosis\n• Contraindications to all medical therapies\n\n**Options (GYN to determine):**\n• **D&C with hysteroscopy** — diagnostic + therapeutic, preferred if intrauterine pathology suspected\n• **Endometrial ablation** — only if childbearing complete and malignancy excluded\n• **Uterine artery embolization (UAE)** — for fibroids or refractory bleeding\n• **Hysterectomy** — definitive treatment for refractory cases\n\nD&C alone (without hysteroscopy) is inadequate for evaluation and provides only temporary reduction in bleeding.',
    recommendation: 'Emergent GYN consult. Admit for procedural intervention.',
    confidence: 'definitive',
    citation: [1, 2],
  },

  // =====================================================================
  // MODULE 5: DISPOSITION
  // =====================================================================

  {
    id: 'aub-disposition',
    type: 'question',
    module: 5,
    title: 'Disposition',
    body: '**Admit if:**\n• Hemodynamic instability\n• Hgb <7 g/dL (or symptomatic anemia requiring transfusion)\n• Failed outpatient management\n• Need for procedural intervention\n• Suspected malignancy requiring urgent workup\n\n**Discharge if:**\n• Hemodynamically stable\n• Bleeding controlled or significantly improved\n• Hgb stable and adequate\n• Reliable GYN follow-up available\n\n[Long-term Maintenance Options](#/info/aub-maintenance) — levonorgestrel IUD, cyclic OCPs, progestins',
    citation: [1, 2],
    options: [
      {
        label: 'Admit',
        description: 'Unstable, severe anemia, procedural need, or suspected malignancy',
        next: 'aub-admit',
        urgency: 'urgent',
      },
      {
        label: 'Discharge with GYN follow-up',
        description: 'Stable, bleeding controlled, reliable follow-up',
        next: 'aub-discharge',
      },
    ],

    summary: 'Admit if unstable/Hgb <7/failed outpatient/suspected malignancy; discharge if stable with GYN follow-up in 1-2 weeks',
  },

  {
    id: 'aub-admit',
    type: 'result',
    module: 5,
    title: 'Admit',
    body: "**Admit with GYN.** Shock or ongoing major blood loss requires immediate source control, blood products and critical care support. Do not wait for a hemoglobin threshold. [2,3]\n\nMaintain a current crossmatch. Follow bleeding, perfusion, CBC, coagulation studies and fibrinogen. Involve hematology for suspected coagulopathy. [5,6]\n\nContinue only the selected, eligible treatment after reassessment. Avoid IV estrogen with TXA. If estrogen was given, coordinate progestin follow-up. [20,22,23]",
    recommendation: "Admit with GYN. Reassess source control and eligibility before further medication.",
    confidence: 'recommended',
    citation: [2, 3, 5, 6, 20, 22, 23],

  },

  {
    id: 'aub-discharge',
    type: 'result',
    module: 5,
    title: 'Discharge with GYN Follow-up',
    body: '[AUB Discharge Instructions](#/info/aub-discharge) — shareable patient handout\n\n**Discharge with:**\n• Continue only the selected regimen after checking eligibility. Document the stop date or maintenance plan. **Do not combine oral TXA with combined hormonal contraception.**\n• For the multidose monophasic pill regimen only, switch on day 8 to one active tablet daily for 21 days. Skip reminder tablets. See [Pill Guide](#/info/aub-ocp-guide).\n• **Iron supplementation** — ferrous sulfate 325 mg PO daily if anemic until iron stores are replete\n• GYN follow-up within **1-2 weeks**\n• All patients with significant anemia should be started on iron\n• [Iron deficiency](#/tree/anemia-workup/node/anemia-iron)\n\n**Return precautions:**\n• Soaking >1 pad/hour for 2+ consecutive hours\n• Lightheadedness, dizziness, or syncope\n• Persistent heavy bleeding despite completing prescribed regimen\n• Fever\n\n**Obese/PCOS patients:** Emphasize need for long-term hormonal management to prevent endometrial hyperplasia and reduce cancer risk.',
    recommendation: 'Continue the selected treatment, add iron if anemic and arrange gynecology follow-up in 1-2 weeks.',
    confidence: 'recommended',
    citation: [1, 2],
  },

  // Direct destinations for the AUB Rapid card. Keep emergency branches independent.
  {
    "id": "aub-rapid-blood",
    "type": "result",
    "module": 1,
    "title": "Activate MTP and mobilize the OR",
    "body": "**OB/GYN + anesthesia + OR**\n- Activate massive transfusion and OR. Give emergency RBCs now. Call OB/GYN and anesthesia to bedside. Start transfer if unavailable.\n- Support airway and oxygenation. Two large IVs or IO. Give warmed emergency-release RBCs now, then balanced products per MTP. Do not wait for Hb.\n- Send type/cross, CBC, PT/INR, aPTT, fibrinogen, ionized calcium, lactate and stat hCG if pregnancy possible. Repeat during active loss.\n- Quantify ongoing loss. Recheck perfusion, temperature and calcium after each pack. Correct hypocalcemia per MTP. Alert IR and blood bank early.\n- Persistent shock or escalating blood needs → operative control now. Do not wait for imaging, reversal, balloon response or IR availability.\n\n**Sources** [2, 3, 17, 18]",
    "citation": [2, 3, 17, 18],
    "safetyLevel": "critical",
    "recommendation": "Activate massive transfusion and OR. Give emergency RBCs now. Call OB/GYN and anesthesia to bedside. Start transfer if unavailable.",
    "confidence": "recommended"
  },
  {
    "id": "aub-rapid-source",
    "type": "result",
    "module": 1,
    "title": "Identify the bleeding source",
    "body": "**Pregnant or postpartum?**\n- Check recent birth, miscarriage or procedure. Bedside US for free fluid, pregnancy location and uterine contents while blood runs.\n- Early pregnancy or unknown location with shock → presume ruptured ectopic until excluded. Emergency laparoscopy or laparotomy even with scant vaginal loss.\n- Later pregnancy → left uterine displacement for a large uterus, OB, neonatal team and urgent delivery assessment. No digital exam until previa excluded.\n- Painful rigid uterus → consider abruption and DIC even with little visible blood. A normal ultrasound cannot exclude abruption.\n- Loss or abortion with retained tissue → urgent suction evacuation by trained team. Suspected perforation → surgery. Sepsis → IV broad-spectrum antibiotics now.\n- Nonpregnant → suction and speculum to distinguish vaginal injury, cervical mass and bleeding through the os. Apply direct pressure to a visible source.\n- Postmenopausal bleeding → no empiric estrogen. Urgent GYN for exam under anesthesia, hemostasis and tissue diagnosis. Engage GYN oncology for a mass.\n\n**Sources** [2, 3, 18, 20, 25]",
    "citation": [2, 3, 18, 20, 25],
    "safetyLevel": "critical",
    "recommendation": "Check recent birth, miscarriage or procedure. Bedside US for free fluid, pregnancy location and uterine contents while blood runs.",
    "confidence": "recommended"
  },
  {
    "id": "aub-rapid-pressure",
    "type": "result",
    "module": 1,
    "title": "Direct pressure, packing and uterine tamponade",
    "body": "**Pack vs uterine Foley**\n- Vaginal tear → direct pressure and repair under visualization. Deep or expanding injury → OR. Friable tumor → avoid blind clamps or sutures.\n- Vaginal or cervical bleeding → under vision pack continuous gauze firmly against the source. Consider TXA-soaked gauze per local protocol only.\n- Topical TXA is off-label with limited evidence and no standard vaginal dose. Do not blindly pack the uterus. Place a urinary Foley for drainage.\n- Count packs, leave a retrieval tail, record time and removal owner. Monitor for concealed loss. Persistent bleeding → immediate OR or arterial embolization.\n- Refractory nonpregnant uterine bleeding through the os → GYN-guided intrauterine Foley as a bridge only. Limited case evidence.\n- Exclude pregnancy, infection, perforation and distorted cavity. Trained operator under US guidance may pass a 30 mL balloon Foley through the cervix.\n- Confirm intrauterine position, fill incrementally within rated volume to effect. Stop for resistance or pain. Monitor drainage and shock. GYN directs removal.\n- GYN may perform hysteroscopy with D&C for intracavitary pathology. Suspected AVM → avoid curettage, call IR. Refractory loss → embolization or hysterectomy.\n\n**Sources** [2, 3, 20, 24, 25]",
    "citation": [2, 3, 20, 24, 25],
    "safetyLevel": "critical",
    "recommendation": "Vaginal tear → direct pressure and repair under visualization. Deep or expanding injury → OR. Friable tumor → avoid blind clamps or sutures.",
    "confidence": "recommended"
  },
  {
    "id": "aub-rapid-aub",
    "type": "result",
    "module": 1,
    "title": "Acute AUB medication eligibility",
    "body": "**No empiric estrogen**\n- No empiric estrogen for postmenopausal or unexplained bleeding. Exclude pregnancy and recent delivery. Source control continues.\n- Before estrogen exclude organic disease, estrogen-sensitive cancer, liver disease and thrombophilia.\n- Avoid estrogen with current or prior VTE, stroke or MI. Screen for severe HTN, migraine with aura, smoking at age ≥35 and drug allergy.\n- Eligible hormonal AUB only → GYN may give conjugated estrogens 25 mg IV slowly. Label allows repeat in 6–12 h if needed. Plan progestin after control.\n- Selected nonpregnant AUB only, off-label TXA 10 mg/kg IV every 8 h (max 600 mg/dose, rate ≤100 mg/min) per MSF dosing. Check renal and clot risk.\n- Avoid TXA with active intravascular clotting, SAH or allergy. Never neuraxial. Avoid with estrogen. Oral TXA plus combined contraception is contraindicated.\n- Stable only → oral medroxyprogesterone 20 mg three times daily for 7 days then 20 mg daily for 3 weeks if eligible. No oral regimen rescues shock.\n- No MPA for unexplained bleeding, pregnancy, VTE or arterial events (even prior), breast or hormone-dependent cancer, liver disease or allergy.\n\n**Sources** [2, 3, 20, 21, 22, 23, 33, 34, 37]",
    "citation": [2, 3, 20, 21, 22, 23, 33, 34, 37],
    "safetyLevel": "critical",
    "recommendation": "No empiric estrogen for postmenopausal or unexplained bleeding. Exclude pregnancy and recent delivery. Source control continues.",
    "confidence": "recommended"
  },
  {
    "id": "aub-rapid-reverse",
    "type": "result",
    "module": 1,
    "title": "Reversal and factor replacement",
    "body": "**Check last dose**\n- Hold anticoagulant. Call pharmacy and hematology. Warfarin → vitamin K + PCC if eligible. Dabigatran → idarucizumab. Check time, dose and renal function.\n- Warfarin → vitamin K 10 mg IV over 30 min plus 4F-PCC. INR 2 to <4, 4–6, >6 → 25, 35, 50 units/kg IV respectively, cap weight at 100 kg. Recheck INR.\n- If PCC unavailable use plasma for warfarin. Avoid Kcentra in HIT, DIC or severe component allergy. PCC carries thrombosis risk. Do not stack reversal agents.\n- Active apixaban, rivaroxaban or edoxaban → 4F-PCC per protocol (UW example 2,000 units IV off-label). Andexxa sales ended in the US in 2025.\n- Dabigatran → idarucizumab 5 g IV as two consecutive 2.5 g doses. Monitor rebound. If unavailable discuss dialysis or PCC with hematology.\n- UFH → protamine 1 mg per 100 units just given, reduce for elapsed time. For either heparin give slowly IV, max 50 mg over 10 min. Watch for anaphylaxis.\n- Enoxaparin <8 h → protamine 1 mg per mg, 8–12 h → 0.5 mg per mg. Dalteparin use same ratios per 100 units. Partial reversal. Check renal delay.\n- PPH fibrinogen <200 mg/dL → cryoprecipitate to ≥200. Active microvascular bleeding with platelets <50,000/μL → platelets. Treat DIC trigger now.\n\n**Other exposures and factor disorders**\n- Normal INR does not exclude DOAC activity. Send drug-specific assays when available.\n- Fondaparinux → no specific antidote. Discuss off-label rFVIIa only with hematology for refractory hemorrhage. Argatroban or bivalirudin → stop infusion, monitor aPTT.\n- Recent alteplase or tenecteplase → stop any infusion. Activate local lytic-bleed pathway, check fibrinogen urgently and discuss immediate cryoprecipitate. Evidence extrapolated from intracranial bleeding.\n- Aspirin or P2Y12 inhibitor → no universal antidote. Consult transfusion medicine for platelet support based on count, drug, timing and planned surgery. Involve cardiology for a recent stent.\n- Known severe von Willebrand disease → VWF concentrate per emergency plan. Avoid empiric DDAVP in massive fluid resuscitation, type 2B or type 3 disease.\n- Hemophilia A or B without inhibitors → immediate factor VIII or IX per emergency plan. With inhibitors on emicizumab prefer rFVIIa and avoid activated PCC.\n- New isolated prolonged aPTT with postpartum soft tissue or vaginal bleeding → suspect acquired factor VIII inhibitor. Send FVIII and inhibitor assay. Hematology may select rFVIIa, activated PCC or recombinant porcine FVIII.\n- DIC → correct the cause and replace depleted components with blood bank guidance. Follow platelets, PT/aPTT and fibrinogen serially. Plasma for bleeding factor deficiency, cryoprecipitate for low fibrinogen.\n\n**Sources** [2, 3, 17, 26, 27, 28, 29, 30, 31, 32, 35, 36]",
    "citation": [2, 3, 17, 26, 27, 28, 29, 30, 31, 32, 35, 36],
    "safetyLevel": "critical",
    "recommendation": "Hold anticoagulant. Call pharmacy and hematology. Warfarin → vitamin K + PCC if eligible. Dabigatran → idarucizumab. Check time, dose and renal function.",
    "confidence": "recommended"
  },
  {
    "id": "aub-rapid-birth",
    "type": "result",
    "module": 1,
    "title": "Postpartum hemorrhage only",
    "body": "**TXA ≤3 h from birth**\n- PPH → assess tone, trauma, tissue and clotting. TXA within 3 h of birth if eligible. Replace inversion before uterotonics. Rupture → OR.\n- Boggy uterus → empty bladder, massage and bimanual compression. Oxytocin 10 units IM or 20–40 units in 1 L IV infusion per protocol. No rapid IV push.\n- PPH within 3 h of birth → TXA 1 g IV over 10 min now unless contraindicated. Repeat 1 g once if still bleeding at 30 min or rebleeding within 24 h.\n- Avoid TXA with known thromboembolic event in pregnancy, active clotting, SAH or allergy. Never neuraxial. Check renal impairment.\n- Persistent atony → methylergonovine 0.2 mg IM unless HTN or preeclampsia, or carboprost 250 mcg IM every 15–90 min up to 8 doses. Avoid in asthma.\n- Avoid carboprost in active cardiac, pulmonary, renal or hepatic disease. Misoprostol 800 mcg sublingual once is an alternative if oxytocin fails or unavailable.\n- Repair tears, remove retained tissue with OB. Do not force a nonseparating placenta. Escalate to balloon, compression sutures, ligation or hysterectomy.\n\n**Sources** [2, 3, 17, 18, 23]",
    "citation": [2, 3, 17, 18, 23],
    "safetyLevel": "critical",
    "recommendation": "PPH → assess tone, trauma, tissue and clotting. TXA within 3 h of birth if eligible. Replace inversion before uterotonics. Rupture → OR.",
    "confidence": "recommended"
  },
  {
    "id": "aub-rapid-bakri",
    "type": "result",
    "module": 1,
    "title": "Postpartum atony only | Bakri balloon",
    "body": "**Refractory atony**\n- Use only with trained staff, blood, continuous monitoring and immediate surgery available. Exclude retained tissue, trauma and rupture first.\n- Do not use in pregnancy, DIC, purulent genital infection, cervical cancer, untreated uterine anomaly or an operative site preventing tamponade.\n- Arterial source requiring surgery or embolization, or hysterectomy indicated → bypass balloon. Continue compression while arranging definitive care.\n- After delivery and cavity clearance, pass deflated balloon fully above internal os under guidance. Place urinary Foley. Confirm position by ultrasound.\n- Fill with sterile saline to effect per device instructions, maximum 500 mL, never gas. Connect drainage port to collection bag and verify patency.\n- Track output, fundal height, vitals and urine. Shock despite low drainage may mean concealed loss. Escalate immediately for failure. Remove within 24 h.\n\n**Sources** [2, 3, 17, 19]",
    "citation": [2, 3, 17, 19],
    "safetyLevel": "critical",
    "recommendation": "Use only with trained staff, blood, continuous monitoring and immediate surgery available. Exclude retained tissue, trauma and rupture first.",
    "confidence": "recommended"
  },

];

export const AUB_MODULE_LABELS = [
  'Initial Assessment',
  'Workup',
  'Etiology',
  'Treatment',
  'Disposition',
];

export const AUB_CITATIONS: Citation[] = [
  { num: 1, text: 'Mendez K. ER Evaluation of Abnormal Uterine Bleeding: Special Focus in the Obese Patient. OB/GYN-UPR Lecture Series.' },
  { num: 2, text: 'ACOG Committee Opinion No. 557. Management of Acute Abnormal Uterine Bleeding in Nonpregnant Reproductive-Aged Women. Obstet Gynecol. 2013;121(4):891-896. Reaffirmed 2019.' },
  { num: 3, text: 'Tintinalli JE, et al. Emergency Medicine: A Comprehensive Study Guide. 9th ed. McGraw-Hill; 2020. Chapter 98: Vaginal Bleeding.' },
  { num: 4, text: 'Munro MG, Critchley HOD, Broder MS, Fraser IS. FIGO classification system (PALM-COEIN) for causes of abnormal uterine bleeding in nongravid women of reproductive age. Int J Gynaecol Obstet. 2011;113(1):3-13.' },
  { num: 5, text: 'Kouides PA, Conard J, Peyvandi F, et al. Hemostasis and menstruation: appropriate investigation for underlying disorders of hemostasis in women with excessive menstrual bleeding. Fertil Steril. 2005;84(5):1345-1351.' },
  { num: 6, text: 'James AH, Kouides PA, Abdul-Kadir R, et al. Evaluation and management of acute menorrhagia in women with and without underlying bleeding disorders: consensus from an international expert panel. Eur J Obstet Gynecol Reprod Biol. 2011;158:124-134.' },
  { num: 7, text: 'DeVore GR, Owens O, Kase N. Use of intravenous Premarin in the treatment of dysfunctional uterine bleeding — a double-blind randomized control study. Obstet Gynecol. 1982;59(3):285-291.' },
  { num: 8, text: 'Munro MG, Mainor N, Basu R, Brisinger M, Barreda L. Oral medroxyprogesterone acetate and combination oral contraceptives for acute uterine bleeding: a randomized controlled trial. Obstet Gynecol. 2006;108:924-929.' },
  { num: 9, text: 'Lethaby A, Farquhar C, Cooke I. Antifibrinolytics for heavy menstrual bleeding. Cochrane Database Syst Rev. 2000;(4):CD000249.' },
  { num: 10, text: 'Singh S, Best C, Dunn S, et al. No. 292 — Abnormal Uterine Bleeding in Pre-Menopausal Women. J Obstet Gynaecol Can. 2018;40(5):e391-e415.' },
  { num: 11, text: "ACOG. Updated Guidance Regarding the Role of Transvaginal Ultrasonography in Evaluating the Endometrium of Individuals With Postmenopausal Bleeding. Obstet Gynecol. 2026. doi:10.1097/AOG.0000000000006275. PMID 41990335." },
  { num: 12, text: "ISUOG Consensus Statement on sonographic assessment of the endometrium. Ultrasound Obstet Gynecol. 2026. doi:10.1002/uog.70163. PMID 41542753. Imaging technique and morphology." },
  { num: 13, text: "Executive Summary of the Uterine Cancer Evidence Review Conference. Obstet Gynecol. 2022. PMCID PMC8936160. Premenopausal AUB and risk-based sampling." },
  { num: 14, text: "Williams PM, Gaddey HL. Endometrial Biopsy: Tips and Pitfalls. Am Fam Physician. 2020;101:551-556. Indications before menopause and limitations of blind sampling." },
  { num: 15, text: "VA/DoD Clinical Practice Guideline for Menopause. 2026. Appendix p. 165. Risk factors in postmenopausal bleeding. https://www.healthquality.va.gov/HEALTHQUALITY/guidelines/WH/menopause/Menopause-CPG_2026-Guideline_v1_20260910.pdf#page=165" },
  { num: 16, text: 'Premarin Intravenous. US prescribing information. Contraindications include undiagnosed abnormal genital bleeding. https://www.pfizermedical.com/patient/premarin-intravenous' },
  { num: 17, text: "WHO 2025 · PPH bundle and component therapy https://www.who.int/publications/i/item/9789240115637/" },
  { num: 18, text: "FIGO 2022 · PPH drugs, compression and surgery https://pmc.ncbi.nlm.nih.gov/articles/PMC9313855/" },
  { num: 19, text: "CooperSurgical · Bakri indications and exclusions https://www.coopersurgical.com/wp-content/uploads/2025/05/Bakri-Instructions-for-Use.pdf" },
  { num: 20, text: "Munro et al. · acute AUB, tamponade and procedures https://pmc.ncbi.nlm.nih.gov/articles/PMC3783080/" },
  { num: 21, text: "Clinics 2025 · acute AUB and IV TXA https://pmc.ncbi.nlm.nih.gov/articles/PMC11931224/" },
  { num: 22, text: "Pfizer · Premarin IV labeling https://labeling.pfizer.com/showlabeling.aspx?id=467" },
  { num: 23, text: "DailyMed · TXA injection labeling https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=80465b90-3f92-4e35-b2ba-69871bbd4a7f" },
  { num: 24, text: "RCEM Learning · packing and topical TXA https://www.rcemlearning.org/modules/vaginal-bleeding-in-the-non-pregnant-patient/lessons/management-81/topic/unstable-patients/" },
  { num: 25, text: "ESGO · malignant bleeding https://pmc.ncbi.nlm.nih.gov/articles/PMC10247855/" },
  { num: 26, text: "UW Medicine May 2026 · reversal protocols https://bpb-us-e1.wpmucdn.com/sites.uw.edu/dist/8/9473/files/2026/05/GUIDELINES-FOR-REVERSAL-OF-ANTICOAGULANTS-May-2026.pdf" },
  { num: 27, text: "FDA · Kcentra labeling https://www.fda.gov/media/85512/download" },
  { num: 28, text: "FDA · Andexxa US safety update https://www.fda.gov/vaccines-blood-biologics/safety-availability-biologics/update-safety-andexxa" },
  { num: 29, text: "ASH · VWD management https://www.hematology.org/-/media/hematology/files/clinicians/guidelines/update-vwd-resources-01_2024/management-executive-summary/vwd-guidelines_management-summary_english_nov-2023.pdf" },
  { num: 30, text: "MASAC · bleeding disorders https://www.bleeding.org/healthcare-professionals/guidelines-on-care/emergency-management" },
  { num: 31, text: "International recommendations · acquired hemophilia https://pmc.ncbi.nlm.nih.gov/articles/PMC7327664/" },
  { num: 32, text: "AHA · lytic-associated hemorrhage, indirect evidence https://www.stroke.org/-/media/files/affiliates/gra/gra-qsi/2019-scbc-presentations/4--emergency-management-of-the-hemorrhage-patient-v2.pdf" },
  { num: 33, text: "Munro et al. · stable oral regimens https://pubmed.ncbi.nlm.nih.gov/17012455/" },
  { num: 34, text: "DailyMed · medroxyprogesterone exclusions https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=a586be28-96af-4fed-a13f-9b94fd4c7405" },
  { num: 35, text: "DailyMed · idarucizumab https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c7400f8a-dcf4-a6df-6d07-983081b1bf34" },
  { num: 36, text: "DailyMed · protamine https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=c76876da-b9a8-45d0-9278-7df3288d3a06" },
  { num: 37, text: "MSF Clinical Guidelines. Abnormal uterine bleeding (in the absence of pregnancy), p. 323. https://medicalguidelines.msf.org/sites/default/files/2025-07/guideline-170-en.pdf#page=323" },
];
