// MedKitt — Abnormal Uterine Bleeding (AUB)
// Based on ACOG Committee Opinion 557 (2013, reaffirmed 2019) + Mendez ER Lecture
// Stability → Workup → PALM-COEIN → Treatment → Disposition
// 5 modules, 23 nodes total.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const AUB_CRITICAL_ACTIONS = [
  { text: 'Unstable bleeding requires immediate resuscitation, blood bank activation and emergency GYN assessment for source control.', nodeId: 'aub-hemodynamic' },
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
    body: '**Immediate resuscitation:**\n• 2 large-bore IVs, IV crystalloid bolus\n• **Type & crossmatch** — prepare for PRBC transfusion\n• Activate MTP if massive hemorrhage\n• **hCG stat** — must rule out pregnancy\n\n**Acute hemostatic therapy:**\n• [Tranexamic Acid](#/drug/tranexamic-acid/aub) 1 g IV over 10 min\n• [Conjugated Estrogen (Premarin)](#/drug/conjugated-estrogen/unstable aub) 25 mg IV q4-6h\n• **Emergent GYN consult**\n\n**If GYN unavailable — intrauterine tamponade:**\n• 26F Foley catheter — inflate balloon with **30 mL saline** in uterine cavity\n• Bakri balloon (up to 300 mL) if available or uterus enlarged\n• Alternative: gauze packing impregnated with **5000 units thrombin** in 5 mL sterile saline\n• Stabilize cervix with tenaculum or ring forceps before insertion\n• Thread balloon/gauze through cervical os into uterus',
    citation: [1, 3, 6, 7],
    images: [
      { src: 'images/aub/aub-tamponade.svg', alt: 'Schematic of the uterus with an inflated intrauterine balloon filling the cavity above the internal os; the catheter passes through the cervix and vagina to a saline syringe', caption: 'Intrauterine balloon tamponade: the inflated balloon fills the uterine cavity and compresses the bleeding endometrium; the catheter exits through the cervix (original diagram).', uncapped: true },
    ],
    treatment: {
      firstLine: {
        drug: 'Tranexamic Acid',
        dose: '1 g',
        route: 'IV',
        frequency: 'Once, over 10 minutes',
        duration: 'Single dose',
        notes: 'Antifibrinolytic for acute hemostasis',
      },
      alternative: {
        drug: 'Conjugated Estrogen (Premarin)',
        dose: '25 mg',
        route: 'IV',
        frequency: 'Every 4-6 hours',
        duration: 'Up to 24 hours (max 6 doses)',
        notes: 'Give concurrently with TXA. Must follow with progestin.',
      },
      monitoring: 'Serial vitals, CBC q4-6h, urine output. Activate MTP if ongoing hemorrhage.',
    },
    next: 'aub-treatment-unstable',

    summary: 'TXA 1g IV + conjugated estrogen 25mg IV, activate MTP if massive — Foley balloon tamponade 30mL if GYN unavailable',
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
    body: 'This AUB consult covers **nonpregnant reproductive-aged women** only.\n\nFor vaginal bleeding in pregnancy, evaluate per trimester:\n• **1st trimester:** Ectopic pregnancy, threatened/missed abortion, molar pregnancy\n• **2nd/3rd trimester:** Placenta previa, placental abruption, preterm labor\n\nSee **Pregnancy Bleeding** consult (coming soon).\n\nObtain **OB consultation**. Consider Rh status (RhoGAM if Rh-negative).',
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
    body: '**Core labs:**\n• **CBC** with platelets — assess anemia severity\n• **Type & screen**\n• **Pregnancy test** (if not already done)\n• **TSH** — thyroid dysfunction is common contributor\n• **Iron studies** (ferritin) — if anemia present\n• **Chlamydia** screening\n\n**If coagulopathy suspected:**\n• PT / PTT / INR / fibrinogen\n• [Coagulopathy Screening Tool](#/info/aub-coag-screen) — ACOG structured screening questions\n• If screen positive → **vWF antigen**, **ristocetin cofactor**, **Factor VIII**\n\n**Consider:** LFTs (liver disease), prolactin (pituitary), serum hCG (quantitative)',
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
    body: '**Polyp (AUB-P):**\nEndometrial or cervical polyps. Hysteroscopic polypectomy is definitive treatment. Often found incidentally on US.\n\n**Adenomyosis (AUB-A):**\nEndometrial tissue within myometrium. Presents with dysmenorrhea + heavy bleeding. Diffuse uterine enlargement on exam. Medical management or hysterectomy for refractory cases.\n\n**Leiomyoma (AUB-L):**\n**Submucosal fibroids** most likely to cause AUB. Size and location guide management. May require myomectomy or uterine artery embolization.\n\n**Malignancy/Hyperplasia (AUB-M):**\nEndometrial biopsy is **mandatory**. Risk factors: age >45, obesity, PCOS, unopposed estrogen, tamoxifen, Lynch syndrome. **GYN oncology referral** if malignancy confirmed.\n\nAll structural causes warrant **GYN referral** for definitive management. In the ED, control acute bleeding medically, then arrange follow-up.',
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
    body: 'Reassess hemodynamics after initial resuscitation and IV conjugated estrogen.\n\n**If bleeding controlled:** transition to oral medical management.\n**If refractory** despite IV estrogen and tamponade: emergent procedural intervention needed.',
    citation: [1, 3],
    options: [
      {
        label: 'Bleeding controlled',
        description: 'Hemodynamics improved — proceed to oral medical management',
        next: 'aub-treatment-medical',
      },
      {
        label: 'Refractory — needs procedural intervention',
        description: 'Ongoing hemorrhage despite medical therapy and tamponade',
        next: 'aub-surgical',
        urgency: 'critical',
      },
    ],

    summary: 'Reassess after resuscitation — bleeding controlled moves to oral therapy, refractory needs procedural intervention',
  },

  {
    id: 'aub-treatment-medical',
    type: 'question',
    module: 4,
    title: 'Medical Management Selection',
    body: 'Medical therapy is the **preferred initial treatment** for most patients with acute AUB.\n\n[Pill Guide: compare active tablets](#/info/aub-ocp-guide)\nOral tranexamic acid (TXA) is contraindicated with combined hormonal contraception (pill, patch or ring) because of thrombotic risk.\n\n[AUB Treatment Regimens](#/info/aub-treatment-table) — comparison table with dosing, efficacy, and contraindications\n\nChoose regimen based on severity, contraindications, and patient factors. All hormonal therapies require **pregnancy exclusion** (already confirmed).',
    citation: [1, 2],
    options: [
      {
        label: 'IV Conjugated Estrogen (Premarin)',
        description: 'Heavy active bleeding — most rapid onset (72% efficacy in 8h)',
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
    body: '[Conjugated Estrogen](#/drug/conjugated-estrogen/unstable aub) **25 mg IV** q4-6h for up to **24 hours** (max 6 doses).\n\n**Efficacy:** 72% stop bleeding within 8 hours.\n\nOnly FDA-approved treatment for acute AUB.\n\n**MUST follow with progestin** — [Medroxyprogesterone](#/drug/medroxyprogesterone/post-estrogen stabilization) 10 mg PO daily × 10 days after bleeding controlled. Unopposed estrogen risks endometrial hyperplasia and rebound bleeding.\n\n**Start antiemetic prophylactically** (ondansetron) — IV estrogen causes significant nausea.\n\n**Contraindications:**\n• Active or past VTE/PE\n• Breast cancer (estrogen-receptor positive)\n• Active hepatic disease\n• Known thrombophilia\n\nUse with **caution** in patients with cardiovascular or thromboembolic risk factors.',
    citation: [2, 7],
    treatment: {
      firstLine: {
        drug: 'Conjugated Estrogen (Premarin)',
        dose: '25 mg',
        route: 'IV',
        frequency: 'Every 4-6 hours',
        duration: 'Up to 24 hours (max 6 doses)',
        notes: 'Only FDA-approved treatment for acute AUB. 72% efficacy within 8 hours. Give antiemetic prophylaxis.',
      },
      alternative: {
        drug: 'Medroxyprogesterone Acetate',
        dose: '10 mg',
        route: 'PO',
        frequency: 'Daily',
        duration: '10 days',
        notes: 'REQUIRED follow-up after IV estrogen to prevent endometrial hyperplasia and rebound bleeding.',
      },
      monitoring: 'Serial vitals, CBC. Monitor for nausea, VTE symptoms. Reassess hemostasis q4-6h.',
    },
    next: 'aub-disposition',

    summary: 'IV Premarin 25mg q4-6h (max 24h) — MUST follow with progestin to prevent rebound; contraindicated in VTE/thrombophilia',
    safetyLevel: 'warning',
  },

  {
    id: 'aub-rx-ocp',
    type: 'info',
    module: 4,
    title: 'Combined OCP Regimen',
    body: '**Monophasic** means the same estrogen and progestin doses in every active tablet. **Alyacen 1/35** contains norethindrone 1 mg plus ethinyl estradiol (EE) 35 mcg (0.035 mg).\n\n**1 active tablet three times daily for 7 days**, then 1 active tablet daily. Skip reminders. [Pill Guide: compare active tablets](#/info/aub-ocp-guide)\nOral tranexamic acid (TXA) is contraindicated with combined hormonal contraception (pill, patch or ring) because of thrombotic risk.\n\n**Efficacy:** In a small randomized trial, 88% of the combined pill group stopped bleeding. Median time to cessation was 3 days.\n\nPreferred for **ovulatory dysfunction AUB** — provides cycle regulation as well as acute control. Can transition directly to daily OCP use for long-term maintenance.\n\n**Estrogen risk screen (CDC contraceptive eligibility criteria; restrictions vary by condition):**\n• Age ≥35 + cigarette smoking (review eligibility by smoking intensity)\n• Uncontrolled hypertension\n• History of DVT/PE or known thrombophilia\n• Migraine with aura\n• Current or past breast cancer\n• Severe liver disease\n• Major surgery with prolonged immobilization\n\nConsult CDC Medical Eligibility Criteria (MEC) for comprehensive list.',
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
    body: '[Tranexamic Acid](#/drug/tranexamic-acid/aub) — antifibrinolytic that prevents fibrin degradation.\n\n**Dosing:**\n• **Oral:** 1.3 g PO TID × 5 days\n• **IV:** 10 mg/kg IV (max 600 mg/dose) q8h\n\n**Efficacy:** Reduces menstrual blood loss **30-55%**.\n\nOral tranexamic acid (TXA) is contraindicated with combined hormonal contraception (pill, patch or ring) because of thrombotic risk. Avoid oral TXA with active or prior thrombosis or intrinsic thrombotic risk. Check renal dosing. [Pill Guide](#/info/aub-ocp-guide)\n\nDoes not affect fertility or cycle regularity.\n\n**Contraindications:**\n• Active thromboembolic disease (DVT, PE)\n• Impaired color vision\n• Subarachnoid hemorrhage\n\nCheck all current contraceptives before prescribing oral TXA.',
    citation: [2, 9],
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
        frequency: 'Every 8 hours',
        duration: 'Until bleeding controlled',
        notes: 'IV route for acute severe bleeding or when PO not tolerated.',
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
    body: '[Surgical Management Options](#/info/aub-surgical) — procedure comparison table\n\n**Indications for surgical management:**\n• Hemodynamically unstable despite medical therapy\n• Failure of medical management\n• Suspected structural pathology requiring tissue diagnosis\n• Contraindications to all medical therapies\n\n**Options (GYN to determine):**\n• **D&C with hysteroscopy** — diagnostic + therapeutic, preferred if intrauterine pathology suspected\n• **Endometrial ablation** — only if childbearing complete and malignancy excluded\n• **Uterine artery embolization (UAE)** — for fibroids or refractory bleeding\n• **Hysterectomy** — definitive treatment for refractory cases\n\nD&C alone (without hysteroscopy) is inadequate for evaluation and provides only temporary reduction in bleeding.',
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
    body: '**Admission orders:**\n• GYN consult (or Medicine with GYN consult)\n• Continue medical management (IV estrogen, TXA, progestins as indicated)\n• Serial CBC q6-8h\n• Type & crossmatch — keep active\n• Transfuse PRBCs if Hgb <7 or symptomatic\n• Reassess need for procedural intervention\n• Hematology consult if coagulopathy identified\n• VTE prophylaxis once hemostasis achieved',
    recommendation: 'Admit to GYN or Medicine. Continue IV hormonal therapy. Serial Hgb monitoring.',
    confidence: 'recommended',
    citation: [1],
    treatment: {
      firstLine: {
        drug: 'Conjugated Estrogen (Premarin)',
        dose: '25 mg',
        route: 'IV',
        frequency: 'Every 4-6 hours',
        duration: 'Until bleeding controlled (max 24h)',
        notes: 'Continue IV estrogen until stable. Transition to oral therapy when controlled.',
      },
      alternative: {
        drug: 'Tranexamic Acid',
        dose: '1 g',
        route: 'IV',
        frequency: 'Every 8 hours',
        duration: 'Until bleeding controlled',
        notes: 'Can be used as adjunct to hormonal therapy.',
      },
      monitoring: 'Serial CBC q6-8h. Keep type & crossmatch active. Transfuse PRBCs if Hgb <7 or symptomatic. VTE prophylaxis once hemostasis achieved.',
    },
  },

  {
    id: 'aub-discharge',
    type: 'result',
    module: 5,
    title: 'Discharge with GYN Follow-up',
    body: '[AUB Discharge Instructions](#/info/aub-discharge) — shareable patient handout\n\n**Discharge with:**\n• Continue only the selected regimen after checking eligibility. Document the stop date or maintenance plan. **Do not combine oral TXA with combined hormonal contraception.**\n• For the multidose monophasic pill regimen only, switch on day 8 to one active tablet daily for 21 days. Skip reminder tablets. See [Pill Guide](#/info/aub-ocp-guide).\n• **Iron supplementation** — ferrous sulfate 325 mg PO daily if anemic until iron stores are replete\n• GYN follow-up within **1-2 weeks**\n• All patients with significant anemia should be started on iron\n\n**Return precautions:**\n• Soaking >1 pad/hour for 2+ consecutive hours\n• Lightheadedness, dizziness, or syncope\n• Persistent heavy bleeding despite completing prescribed regimen\n• Fever\n\n**Obese/PCOS patients:** Emphasize need for long-term hormonal management to prevent endometrial hyperplasia and reduce cancer risk.',
    recommendation: 'Continue the selected treatment, add iron if anemic and arrange gynecology follow-up in 1-2 weeks.',
    confidence: 'recommended',
    citation: [1, 2],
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
];
