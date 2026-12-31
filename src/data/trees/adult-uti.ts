// MedKitt — Adult UTI Diagnostic Decision Tree
// Comprehensive ED management: uncomplicated vs complicated UTI,
// UA interpretation, antibiotic selection, special populations, disposition
// 6 modules: Initial Assessment → Diagnosis & UA Interpretation → UTI Classification → Antibiotic Selection → Special Populations → Disposition
// Sources: IDSA 2024 Guidelines, UpToDate, EB Medicine

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const ADULT_UTI_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: INITIAL ASSESSMENT
  // =====================================================================

  {
    id: 'uti-start',
    type: 'info',
    module: 1,
    title: 'Adult UTI Assessment',
    body: '**Urinary Tract Infection** = infection involving bladder (cystitis), kidneys (pyelonephritis), or both. [1][2]\n\n**UTI is one of the most common ED diagnoses, but also one of the most over-diagnosed and over-treated.**\n\n**Key Principles:**\n• Distinguish **symptomatic UTI** from **asymptomatic bacteriuria (ASB)**\n• Classify as **uncomplicated** vs **complicated**\n• Use appropriate diagnostic criteria before treating\n• Choose antibiotics wisely (resistance is increasing)\n\n**This consult covers:**\n• History and physical findings\n• UA interpretation\n• Classification (uncomplicated/complicated/pyelo)\n• Antibiotic selection\n• Special populations (elderly, pregnant, catheterized)\n• Disposition criteria',
    citation: [1, 2],
    next: 'uti-history',

    summary: 'UTI is over-diagnosed and over-treated — distinguish symptomatic from ASB, classify uncomplicated vs complicated',
    skippable: true,
  },

  {
    id: 'uti-history',
    type: 'info',
    module: 1,
    title: 'History & Physical',
    body: '**Classic UTI Symptoms:** [3][4]\n\n**Lower UTI (Cystitis):**\n• Dysuria (painful urination)\n• Frequency (voiding small amounts often)\n• Urgency (sudden compelling need to void)\n• Suprapubic pain/pressure\n• Hematuria\n\n**Upper UTI (Pyelonephritis):**\n• Fever (≥38°C / 100.4°F)\n• Flank pain / CVA tenderness\n• Nausea/vomiting\n• ± Lower UTI symptoms\n\n**Probability of UTI by Symptoms (Women):**\n| Symptom Combination | Probability |\n|---------------------|-------------|\n| Dysuria + frequency, no vaginal discharge | 90% |\n| Any single symptom | 50% |\n| Vaginal discharge present | Much lower |\n\n**Physical Exam:**\n• Vital signs (fever, tachycardia = concern for sepsis)\n• Abdominal exam (suprapubic tenderness)\n• CVA tenderness (pyelonephritis)\n• Consider pelvic exam if vaginal symptoms present\n• Scrotal/prostate exam in men if indicated',
    citation: [3, 4],
    next: 'uti-initial-decision',

    summary: 'Dysuria+frequency without vaginal discharge = 90% UTI probability; fever+flank pain = pyelonephritis',
    skippable: true,
  },

  {
    id: 'uti-initial-decision',
    type: 'question',
    module: 1,
    title: 'Next Step',
    body: 'What is the clinical scenario?',
    options: [
      { label: 'Classic Symptoms - Order UA', description: 'Dysuria, frequency, urgency', next: 'uti-ua-interpretation' },
      { label: 'Classic Cystitis - Treat Empirically', description: 'Young woman, no complicating factors', next: 'uti-uncomplicated' },
      { label: 'Pyelonephritis Suspected', description: 'Fever, flank pain, CVA tenderness', next: 'uti-pyelonephritis' },
    ],

    summary: 'Classic cystitis in young women can be treated empirically; order UA for atypical or complicated presentations',
  },

  // =====================================================================
  // MODULE 2: DIAGNOSIS & UA INTERPRETATION
  // =====================================================================

  {
    id: 'uti-ua-interpretation',
    type: 'info',
    module: 2,
    title: 'UA Interpretation',
    body: '**Urinalysis Components:** [3][5]\n\n**PYURIA (WBCs in urine):**\n• Defined as ≥10 WBC/hpf on microscopy\n• Dipstick: Leukocyte esterase (LE) positive\n• **Most sensitive indicator of UTI**\n• **Absence of pyuria strongly argues AGAINST UTI**\n\n**BACTERIURIA:**\n• Nitrites positive = Gram-negative bacteria present\n• High specificity but low sensitivity (only ~25%)\n• Many bacteria don\'t reduce nitrates (Staph, Enterococcus, Pseudomonas)\n\n**HEMATURIA:**\n• Common in UTI but non-specific\n• Also: kidney stones, malignancy, trauma\n\n**Test Performance:**\n| Test | Sensitivity | Specificity |\n|------|-------------|-------------|\n| LE + | 75-90% | 95% |\n| Nitrite + | 25-40% | 95-98% |\n| Either + | 75-90% | 70% |\n\n**Key Interpretation:**\n• **LE negative AND Nitrite negative** → UTI unlikely (NPV >95%)\n• **LE positive OR Nitrite positive** → UTI possible, correlate clinically\n• **Pyuria + symptoms** = treat for UTI\n• **Bacteriuria without symptoms** = ASB (usually don\'t treat)',
    images: [{ src: 'images/adult-uti/bacteriuria-pyuria.jpg', alt: 'Phase contrast microscopy of urine sediment showing numerous bacteria (bacteriuria) and white blood cells (pyuria) diagnostic of urinary tract infection', caption: 'Urine microscopy — bacteriuria + pyuria (≥5-10 WBC/HPF). Dipstick leukocyte esterase sensitivity 75-90%; nitrites highly specific (95%) but low sensitivity (25-40%). Culture required for complicated UTI. (CC BY 3.0, Steven Fruitsmaak)' }],
    citation: [3, 5],
    next: 'uti-ua-result',

    summary: 'LE neg AND nitrite neg = UTI unlikely (NPV>95%); pyuria is most sensitive indicator, absence strongly argues against UTI',
  },

  {
    id: 'uti-ua-result',
    type: 'question',
    module: 2,
    title: 'UA Results',
    body: 'What do the UA results show?',
    options: [
      { label: 'Pyuria Present (LE+ or WBC+)', description: 'Supports UTI diagnosis', next: 'uti-pyuria-present' },
      { label: 'No Pyuria (LE- and WBC-)', description: 'UTI unlikely', next: 'uti-no-pyuria' },
      { label: 'Need Culture', description: 'Complicated case', next: 'uti-culture' },
    ],

    summary: 'Route UA results to classification: pyuria present supports UTI, absent makes UTI unlikely',
  },

  {
    id: 'uti-pyuria-present',
    type: 'info',
    module: 2,
    title: 'Pyuria Present',
    body: '**Pyuria + Symptoms = UTI** [1][2]\n\nPresence of pyuria supports the diagnosis of UTI when symptoms are present.\n\n**Next Step: Classify the UTI**\n\n**Questions to determine classification:**\n1. Is the patient female AND non-pregnant?\n2. Is there fever or flank pain (pyelonephritis)?\n3. Are there complicating factors?\n\n**Complicating Factors:**\n• Male sex\n• Pregnancy\n• Structural abnormality (stones, stent, stricture)\n• Indwelling catheter\n• Recent urologic procedure\n• Immunocompromised\n• Diabetes mellitus\n• Renal failure\n• Recent antibiotic use\n• Hospital-acquired infection',
    citation: [1, 2],
    next: 'uti-classification-decision',

    summary: 'Pyuria+symptoms = UTI — now classify: uncomplicated (non-pregnant woman) vs complicated (male, catheter, structural, DM)',
  },

  {
    id: 'uti-classification-decision',
    type: 'question',
    module: 2,
    title: 'UTI Classification',
    body: 'Based on the clinical picture, what type of UTI?',
    options: [
      { label: 'Uncomplicated Cystitis', description: 'Non-pregnant woman, no complicating factors, no fever', next: 'uti-uncomplicated' },
      { label: 'Complicated UTI', description: 'Male, catheter, structural abnormality, DM, immunocompromised', next: 'uti-complicated' },
      { label: 'Pyelonephritis', description: 'Fever, flank pain, CVA tenderness', next: 'uti-pyelonephritis' },
    ],

    summary: 'Classify: uncomplicated cystitis vs complicated UTI vs pyelonephritis — determines treatment duration and agent',
  },

  {
    id: 'uti-no-pyuria',
    type: 'info',
    module: 2,
    title: 'No Pyuria - Reconsider Diagnosis',
    body: '**Absence of pyuria makes UTI unlikely:** [3][5]\n\n**NPV of negative LE and negative nitrite: >95%**\n\n**Alternative Diagnoses to Consider:**\n\n**Gynecologic:**\n• Vulvovaginitis (candida, BV, trich)\n• Cervicitis (gonorrhea, chlamydia)\n• Atrophic vaginitis (postmenopausal)\n\n**Urologic:**\n• Urethritis (STI)\n• Interstitial cystitis\n• Kidney stones\n• Bladder cancer (if hematuria)\n\n**Other:**\n• Prostatitis (men)\n• Epididymitis (men)\n• Reactive arthritis (Reiter\'s)\n\n**Before Concluding "Not UTI":**\n• Was specimen properly collected? (clean catch)\n• Very dilute urine can have false negative LE\n• Consider repeat UA if high clinical suspicion\n• In elderly, symptoms may be atypical\n\n**If symptoms classic for UTI but UA negative:**\nConsider empiric treatment in selected cases (young woman, classic symptoms)',
    citation: [3, 5],
    next: 'uti-no-pyuria-decision',

    summary: 'No pyuria = UTI unlikely (NPV>95%) — consider vaginitis, STI, stones, IC; dilute urine may give false negative LE',
  },

  {
    id: 'uti-no-pyuria-decision',
    type: 'question',
    module: 2,
    title: 'No Pyuria - Next Step',
    body: 'How do you want to proceed?',
    options: [
      { label: 'Consider Alternative Diagnosis', description: 'Pursue other workup', next: 'uti-differential' },
      { label: 'Treat Empirically Anyway', description: 'Classic symptoms despite negative UA', next: 'uti-uncomplicated' },
    ],

    summary: 'Pursue alternative diagnosis or consider empiric treatment if classic symptoms despite negative UA',
  },

  {
    id: 'uti-differential',
    type: 'info',
    module: 2,
    title: 'Differential Diagnosis',
    body: '**Differential for UTI-like Symptoms:**\n\n**If Vaginal Discharge Present:**\n• Vaginitis (candida, BV, trichomoniasis)\n• Cervicitis (GC/CT)\n• Consider pelvic exam and wet mount\n\n**If STI Risk Factors:**\n• Urethritis (gonorrhea, chlamydia)\n• Test NAAT for GC/CT\n• Treat empirically if high risk\n\n**If Flank Pain:**\n• Kidney stone\n• Pyelonephritis\n• Musculoskeletal pain\n• Consider CT abdomen/pelvis\n\n**If Hematuria Without Pyuria:**\n• Kidney stone\n• Malignancy (especially >40 years)\n• Glomerulonephritis\n• Trauma\n\n**If Elderly with Non-Specific Symptoms:**\n• Likely NOT UTI if:\n  - No fever\n  - No suprapubic pain\n  - No dysuria/frequency\n• Consider other sources of infection\n• Confusion alone ≠ UTI\n\n**Workup:**\n• Pelvic exam if vaginal symptoms\n• GC/CT NAAT if STI risk\n• CT if stone suspected\n• Consider urology referral for persistent hematuria',
    citation: [2, 4],
    next: 'uti-start',

    summary: 'Consider vaginitis, STI, stones, IC, prostatitis — confusion alone in elderly does NOT equal UTI',
    skippable: true,
  },

  {
    id: 'uti-culture',
    type: 'info',
    module: 2,
    title: 'Urine Culture',
    body: '**When to Send Urine Culture:** [1][6]\n\n**SEND CULTURE FOR:**\n• Complicated UTI\n• Pyelonephritis\n• Men (all UTIs)\n• Pregnancy\n• Catheter-associated UTI\n• Recent UTI (<30 days)\n• Recent antibiotic use\n• Treatment failure\n\n**DO NOT NEED CULTURE FOR:**\n• Uncomplicated cystitis in young women\n• First UTI with classic symptoms\n• Reliable follow-up available\n\n**Culture Thresholds:**\n| Condition | Threshold |\n|-----------|----------|\n| Cystitis (women) | ≥10³ CFU/mL |\n| Pyelonephritis | ≥10⁴ CFU/mL |\n| Catheterized | ≥10⁵ CFU/mL |\n| Men | ≥10³ CFU/mL |\n\n**Common Pathogens:**\n• **E. coli**: 75-95% of uncomplicated UTI\n• **Staph saprophyticus**: 5-10% (young women)\n• **Klebsiella, Proteus**: 5-10%\n• **Enterococcus, Pseudomonas**: complicated UTI\n\n**Resistance Patterns:**\n• Know your local antibiogram\n• TMP-SMX resistance varies widely (10-30%)\n• FQ resistance increasing\n• ESBL-producing organisms more common',
    citation: [1, 6],
    next: 'uti-classification-decision',

    summary: 'Send culture for complicated UTI, pyelo, men, pregnancy, catheter, treatment failure — not needed for simple cystitis',
    skippable: true,
  },

  // =====================================================================
  // MODULE 3: UTI CLASSIFICATION
  // =====================================================================

  {
    id: 'uti-uncomplicated',
    type: 'info',
    module: 3,
    title: 'Uncomplicated Cystitis',
    body: '**Uncomplicated cystitis** = lower UTI in non-pregnant premenopausal woman with no complicating factors. [1][2]\n\n**Criteria (ALL must be met):**\n• Female\n• Non-pregnant\n• No structural/functional urinary tract abnormalities\n• No recent instrumentation\n• Not immunocompromised\n• Lower urinary tract symptoms only (no fever/flank pain)\n\n**First-Line Treatment Options:**\n\n**1. Nitrofurantoin** (PREFERRED)\n• 100mg BID x 5 days\n• Excellent E. coli coverage\n• Low resistance rates\n• Avoid if CrCl <30\n\n**2. TMP-SMX**\n• 1 DS tab BID x 3 days\n• Use only if local resistance <20%\n• Avoid if recent TMP-SMX use\n\n**3. Fosfomycin**\n• 3g single dose\n• Slightly lower efficacy\n• Good for compliance concerns\n\n**4. Pivmecillinam** (Pivya — FDA-approved Apr 2024)\n• 185mg PO TID x 3–7 days\n• First-line per IDSA; minimal collateral damage to gut flora\n• Useful when other first-line agents unsuitable (allergy, resistance)\n\n**AVOID for uncomplicated cystitis:**\n• Fluoroquinolones (reserve for complicated/pyelo)\n• Beta-lactams other than pivmecillinam (lower cure rates)',
    citation: [1, 2],
    calculatorLinks: [
      { id: 'crcl-cockcroft-gault', label: 'CrCl Calculator' },
    ],
    next: 'uti-uncomplicated-treatment',

    summary: 'Nitrofurantoin 100mg BID x5d preferred, TMP-SMX x3d if resistance <20%, fosfomycin single dose, pivmecillinam 185mg TID x3-7d — avoid FQ for cystitis',
  },

  {
    id: 'uti-uncomplicated-treatment',
    type: 'question',
    module: 3,
    title: 'Treatment Selection',
    body: 'Which antibiotic do you want to prescribe?',
    options: [
      { label: 'Nitrofurantoin', description: 'First-line, low resistance', next: 'uti-nitrofurantoin' },
      { label: 'TMP-SMX', description: 'If local resistance <20%', next: 'uti-tmpsmx' },
      { label: 'Fosfomycin', description: 'Single dose option', next: 'uti-disposition-uncomplicated' },
    ],

    summary: 'Select first-line agent: nitrofurantoin (lowest resistance), TMP-SMX (check local antibiogram), fosfomycin (single dose)',
  },

  {
    id: 'uti-complicated',
    type: 'info',
    module: 3,
    title: 'Complicated UTI',
    body: '**Complicated UTI** = UTI with factors increasing treatment failure or recurrence risk. [6][7]\n\n**ALWAYS Complicated:**\n• Male sex (all UTI in men are complicated)\n• Pregnancy\n• Structural abnormality\n• Indwelling catheter\n• Recent urologic procedure\n• Renal transplant\n• Immunocompromised\n\n**Other Complicating Factors:**\n• Diabetes mellitus\n• Recent antibiotics\n• Hospital-acquired\n• Resistant organism history\n• Renal insufficiency\n\n**Workup for Complicated UTI:**\n• Always send urine culture\n• Consider imaging if:\n  - No improvement in 48-72h\n  - Suspected abscess\n  - Suspected obstruction\n• Labs: BMP (renal function)\n\n**Treatment (7-14 days):**\n• **Fluoroquinolone** (ciprofloxacin, levofloxacin)\n• [TMP-SMX](#/drug/tmp-smx/pyelonephritis) (if susceptible)\n• **Beta-lactam** (amoxicillin-clavulanate, cephalosporin)\n\n**Men with UTI:**\n• All are complicated by definition\n• Treat 7 days minimum\n• Consider prostatitis (treat 4-6 weeks)\n• Urology referral if recurrent',
    citation: [6, 7],
    next: 'uti-complicated-next',

    summary: 'All male UTIs are complicated; always culture; FQ or TMP-SMX x7-14d; consider prostatitis if recurrent',
  },

  {
    id: 'uti-complicated-next',
    type: 'question',
    module: 3,
    title: 'Complicated UTI - Next Step',
    body: 'What is the specific situation?',
    options: [
      { label: 'Male UTI', description: 'Consider prostatitis', next: 'uti-male' },
      { label: 'Catheter-Associated', description: 'CAUTI management', next: 'uti-cauti' },
      { label: 'Standard Complicated', description: 'Treat with FQ or culture-guided', next: 'uti-fluoroquinolones' },
      { label: 'Gas in the Kidney on CT', description: 'Emphysematous pyelonephritis', next: 'uti-epn', urgency: 'critical' },
    ],

    summary: 'Route complicated UTI: male (consider prostatitis), catheter-associated (remove/change first), standard complicated',
  },

  {
    id: 'uti-pyelonephritis',
    type: 'info',
    module: 3,
    title: 'Pyelonephritis',
    body: '**Pyelonephritis** = upper urinary tract infection involving kidney parenchyma. [8][9]\n\n**Clinical Features:**\n• Fever (≥38°C / 100.4°F)\n• Flank pain\n• CVA tenderness\n• Nausea/vomiting\n• ± Cystitis symptoms\n\n**Labs:**\n• UA with culture (always)\n• CBC (leukocytosis)\n• BMP (creatinine)\n• Blood cultures if septic\n\n**Imaging:**\n• NOT routine for uncomplicated pyelo\n• CT if:\n  - No improvement in 48-72h\n  - Suspected obstruction (stone)\n  - Diabetic ([emphysematous pyelo](#/node/uti-epn))\n  - Immunocompromised\n  - Suspected abscess\n\n**Treatment Duration:**\n• Outpatient: 5-7 days (FQ) or 10-14 days (TMP-SMX)\n• Inpatient: 10-14 days total',
    citation: [8, 9],
    next: 'uti-pyelo-disposition',

    summary: 'Fever + flank pain + CVA tenderness — always culture; CT only if no improvement at 48-72h, DM, or suspected abscess',
  },

  {
    id: 'uti-pyelo-disposition',
    type: 'question',
    module: 3,
    title: 'Pyelonephritis Disposition',
    body: 'Can this patient be treated as outpatient?',
    options: [
      { label: 'Outpatient Treatment', description: 'Tolerating PO, no sepsis, reliable follow-up', next: 'uti-pyelo-outpatient' },
      { label: 'Inpatient Treatment', description: 'Septic, vomiting, pregnant, unreliable', next: 'uti-pyelo-inpatient' },
      { label: 'Gas in the Kidney on CT', description: 'Emphysematous pyelonephritis', next: 'uti-epn', urgency: 'critical' },
    ],

    summary: 'Outpatient if tolerating PO, no sepsis, not pregnant, reliable follow-up — otherwise admit for IV antibiotics',
  },

  {
    id: 'uti-pyelo-outpatient',
    type: 'info',
    module: 3,
    title: 'Outpatient Pyelonephritis',
    body: '**Outpatient treatment criteria (ALL required):** [8][9]\n• Able to tolerate PO intake\n• No significant comorbidities\n• No sepsis\n• Not pregnant\n• Reliable follow-up\n• Home support\n\n**First-Line Outpatient Regimens:**\n\n**1. Fluoroquinolone (PREFERRED):**\n• Ciprofloxacin 500mg BID x 7 days, OR\n• Levofloxacin 750mg daily x 5 days\n\n**2. TMP-SMX (if susceptible):**\n• 1 DS tab BID x 14 days\n• Give single dose ceftriaxone 1g IM first (covers while awaiting sensitivities)\n\n**Alternative:**\n• Ceftriaxone 1g IM x 1, then oral cephalosporin x 10-14 days\n\n**⚠️ DO NOT use nitrofurantoin for pyelonephritis** - does not achieve adequate renal tissue levels\n\n**Follow-Up:**\n• Call/return if worsening or no improvement in 48-72h\n• Repeat culture NOT needed if clinically improved\n• PCP follow-up in 2-3 days',
    citation: [8, 9],
    next: 'uti-disposition-pyelo',

    summary: 'FQ x7d or TMP-SMX x14d with IM ceftriaxone bridge — do NOT use nitrofurantoin (no renal tissue levels)',
    safetyLevel: 'warning',
  },

  {
    id: 'uti-pyelo-inpatient',
    type: 'info',
    module: 3,
    title: 'Inpatient Pyelonephritis',
    body: '**Admission Criteria:** [8][9]\n• Unable to tolerate PO (vomiting)\n• Sepsis or hemodynamic instability\n• Pregnancy\n• Complicated features (obstruction, abscess)\n• Significant comorbidity (diabetes, immunocompromised)\n• No reliable follow-up\n• Failed outpatient therapy\n\n**IV Antibiotic Options:**\n\n**1. Fluoroquinolone:**\n• Ciprofloxacin 400mg IV q12h, OR\n• Levofloxacin 750mg IV daily\n\n**2. Cephalosporin:**\n• Ceftriaxone 1g IV daily\n\n**3. Aminoglycoside-based:**\n• Gentamicin 5mg/kg IV daily + Ampicillin 2g IV q4h\n• For Enterococcus coverage or FQ allergy\n\n**4. Carbapenem (severe/MDR):**\n• Ertapenem 1g IV daily, OR\n• Meropenem 1g IV q8h (Pseudomonas)\n\n**Step-Down:**\n• Convert to PO when:\n  - Afebrile 24-48h\n  - Tolerating PO\n  - Clinically improving\n• Complete 10-14 day total course\n\n**If Not Improving:**\n• CT to rule out obstruction/abscess\n• Broaden antibiotics\n• Consider resistant organism\n• Urology consult if obstruction',
    citation: [8, 9],
    next: 'uti-disposition-pyelo',

    summary: 'Admit for IV FQ/ceftriaxone/gentamicin+ampicillin; step-down to PO when afebrile 24-48h and tolerating PO',
  },

  {
    id: 'uti-epn',
    type: 'info',
    module: 3,
    title: 'Emphysematous Pyelonephritis',
    body: '**Act now if sick**\n• Resuscitate. Septic: antibiotics within 1 hour [25]. Give [Meropenem](#/drug/meropenem/sepsis) 1 g IV q8h: urosepsis needs ESBL cover [22][24]. Not septic: ceftriaxone 2 g IV daily [22][24]. No gentamicin and no empiric fluoroquinolone [21][22]. Adjust later doses to [kidney function](#/calculator/crcl-cockcroft-gault).\n• Call urology and interventional radiology now for drainage [18][21]\n• No stone or hydronephrosis is needed to drain [21]\n• ICU for shock or organ failure that does not respond to medical treatment [19]\n\n**Sick means any of** [17]\n• Shock\n• Low platelets\n• Acute kidney injury\n• Altered consciousness\n• Class 3 or 4 with 2 or more of these: drainage plus antibiotics failed far more often (92% vs 15%). Have urology plan the next step now [17]\n\n**Suspect it**\n• Diabetic with UTI and worsening kidney function [27]\n• Sepsis, or still febrile at 48 to 72 hours [24]\n• Looks like any severe pyelonephritis [28]. Crepitus is uncommon (2 of 26 patients) [29]\n\n**Image**\n• CT without contrast shows the gas: do not wait for a creatinine to scan. Contrast adds detail on abscess and dead tissue if kidney function allows [23]\n• Plain film and ultrasound miss many (accuracy about 53% and 68%) [19]\n• Pregnant: ultrasound or MRI first [24]. Ultrasound can miss it, so go on to MRI or CT if still suspected [38]\n\n**Evidence**\n• Drainage rests on retrospective case series, with no trial. EAU 2026 and the IDSA 2025 guideline page give no treatment advice specific to this infection [19][24][26]',
    citation: [17, 18, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29, 38],
    options: [
      { label: 'Sick: Drain and Treat', description: 'Shock, low platelets, kidney injury or altered consciousness. No stone needed to drain', next: 'uti-epn-treat', urgency: 'critical' },
      { label: 'CT Classes', description: 'Huang and Tseng 1 to 4', next: 'uti-epn-ct' },
      { label: 'Gas Only in Bladder or Collecting System', description: 'Emphysematous cystitis, pyelitis, other causes', next: 'uti-gas-mimics' },
    ],
    summary: 'Gas in the kidney and sick: resuscitate, antibiotics within 1 hour, call urology and IR to drain now',
    safetyLevel: 'critical',
  },

  {
    id: 'uti-epn-ct',
    type: 'info',
    module: 3,
    title: 'Emphysematous Pyelonephritis: CT Classes',
    body: '**Huang and Tseng**\n\n| Class | CT shows | Usual treatment |\n|---|---|---|\n| 1 | Gas in the collecting system only | Antibiotics; drain if obstructed. The original series drained its survivors [17][35] |\n| 2 | Gas in kidney tissue, none beyond the kidney | Antibiotics and drain [17]. Antibiotics alone only for a well patient with no obstruction, decided with urology [21][31] |\n| 3A | Gas or abscess into the perinephric space | Antibiotics and drain. 2 or more risk factors: often fails [17] |\n| 3B | Gas or abscess into the pararenal space | Antibiotics and drain, as for 3A [17] |\n| 4 | Both kidneys, or a solitary kidney | Antibiotics and drain before any nephrectomy [31] |\n\n• Perinephric: between the renal capsule and Gerota fascia. Pararenal: beyond the fascia or into nearby tissue such as psoas [28]\n• Risk factors: low platelets, acute kidney injury, altered consciousness, shock [17]\n\n**Wan** [30]\n• Type I: tissue destruction with no fluid, or streaky or mottled gas. Died: 69% of type I in the original series, 32% pooled [19][30]\n• Type II: renal or perirenal fluid with bubbly or loculated gas, or gas in the collecting system. Died: 18% of type II in the original series, 13% pooled [19][30]\n\n**Mortality by Huang and Tseng class**\n• Pooled: 5% for classes 1 and 2, 29.5% for classes 3 and 4 [19]\n• Deaths for each single class are not reported in the pooled data [19]\n\n**Transplant kidney**\n• A separate 3-stage system applies. All stage 3 patients in one report had transplant nephrectomy. Call the transplant team [40]\n\n[Image credits](#/info/uti-epn-credits)',
    images: [
      { src: 'images/adult-uti/ct-class2-right.jpg', alt: 'Axial contrast CT with pockets of gas inside the right kidney', caption: 'Class 2, right: gas inside the kidney tissue (arrow). Contrast CT; this patient also had renal tuberculosis. Image: El Alaoui A et al., Cureus 2025, CC BY 4.0.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12856362/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
      { src: 'images/adult-uti/ct-class3a-right.jpg', alt: 'Coronal and axial CT with gas in the right kidney tissue, spread beyond the kidney and gas in the renal pelvis', caption: 'Class 3A, right: gas in the kidney tissue with spread beyond the kidney (arrows). Coronal above, axial below; the dotted arrow is gas in the renal pelvis. Image: Panda A et al., Abdom Radiol 2026, Fig. 13, CC BY 4.0, panels a and b stacked, panel b enlarged.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12830503/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
    ],
    citation: [17, 19, 21, 28, 30, 31, 35, 40],
    next: 'uti-epn-treat',
    summary: 'Class 1: collecting system. Class 2: kidney tissue. Class 3: beyond the kidney. Class 4: both or solitary.',
  },

  {
    id: 'uti-epn-treat',
    type: 'info',
    module: 3,
    title: 'Emphysematous Pyelonephritis: Drainage, Antibiotics, Nephrectomy',
    body: '**Drainage**\n• Percutaneous drain, CT guided and large bore; more than one if loculated [21]\n• Critically ill: nephrostomy before ureteral stent [22]. The best route is not settled [21]\n• Obstructed: relieve it with a stent or nephrostomy as well [39]\n• Keep the drain until repeat CT shows resolution [21]\n• Still febrile or unstable: repeat CT, drain again, change antibiotics [22]\n\n**Antibiotics alone**\n• Class 1 or 2 with no obstruction, and no shock, low platelets, altered consciousness or dialysis [31]\n• Class 1 is disputed: antibiotics alone if not obstructed [35][36], but the original series drained its class 1 and 2 survivors [17]\n\n**Antibiotic choice**\n• Third or fourth generation cephalosporin, or carbapenem [21][22]\n• Carbapenem if prior admission and antibiotics, emergency dialysis or DIC [22]\n• No empiric fluoroquinolone (resistance over 20%) and no gentamicin, above all with kidney injury [21][22]\n• Length not studied; one review advises 2 weeks [21]\n• Control glucose with insulin [21]\n\n**Nephrectomy**\n• Not the first step: use it when drainage and medical treatment fail [19][21]\n• Some differ: nephrectomy for 2 or more risk factors (Huang, as quoted in [32]), or emergency nephrectomy for shock with low platelets needing dialysis [33]\n• After failed drainage, 7 of 8 survived nephrectomy in one series [17]; pooled, over 27% died [20]\n\n• Deaths, pooled and all retrospective: antibiotics alone 10 to 50%, drain plus antibiotics 10 to 14%, emergency nephrectomy 25 to 33% [18][19][20]. The sickest often had surgery or antibiotics alone.\n\n**Timing and disposition**\n• No drainage time target exists for this infection. Surviving Sepsis 2026 suggests source control ideally within 6 hours (very low certainty) [25]\n• Admit. ICU for shock or organ failure that does not respond to medical treatment [19]\n• No urology or interventional radiology on site: transfer urgently [34]',
    citation: [17, 18, 19, 20, 21, 22, 25, 31, 32, 33, 34, 35, 36, 39],
    options: [
      { label: 'Antibiotics: Sepsis, Resistance Possible', description: 'Empiric regimen', next: 'uti-resistant-sepsis' },
      { label: 'Antibiotics: ESBL', description: 'E. coli and Klebsiella', next: 'uti-resistant-esbl' },
    ],
    summary: 'Sick: percutaneous drain plus antibiotics now; nephrectomy if drainage and medical treatment fail',
    safetyLevel: 'critical',
  },

  {
    id: 'uti-gas-mimics',
    type: 'result',
    module: 3,
    title: 'Gas in the Bladder or Collecting System',
    body: '**Emphysematous cystitis** (gas in the bladder wall or bladder)\n• Antibiotics, bladder catheter, glucose control [36][37]\n• Surgery if that fails or the bladder perforates [36]\n• Mortality about 7% to 10% [36][37]\n\n**Emphysematous pyelitis** (gas in the collecting system only)\n• Antibiotics alone if not obstructed [35]\n• Obstructed: drain [39]\n• Both kidneys or a solitary kidney counts as class 4 [17]\n• Gas in kidney tissue is not pyelitis; it usually needs drainage or nephrectomy [35]\n\n**Gas that is not infection**\n• Recent surgery, biopsy, bladder catheter or nephrostomy [23]\n• Air refluxed during instrumentation, or urinary diversion into bowel [23]\n• Fistula to bowel [23][36]\n• After tumor ablation or embolization [36]\n\n[Gas in the kidney tissue: Emphysematous Pyelonephritis](#/node/uti-epn)',
    recommendation: 'Confirm the kidney tissue is spared. Bladder gas: antibiotics and catheter. Collecting system gas: antibiotics, and drain if obstructed.',
    confidence: 'recommended',
    citation: [17, 23, 35, 36, 37, 39],
    summary: 'Emphysematous cystitis and pyelitis: antibiotics and drainage; exclude gas from instruments or fistula',
  },

  // =====================================================================
  // MODULE 4: ANTIBIOTIC SELECTION
  // =====================================================================

  {
    id: 'uti-nitrofurantoin',
    type: 'info',
    module: 4,
    title: 'Nitrofurantoin',
    body: '**Nitrofurantoin - First-Line for Uncomplicated Cystitis** [1][2]\n\n**Dosing:**\n• Macrobid (monohydrate): 100mg BID x 5 days\n• Macrodantin (macrocrystals): 50-100mg QID x 7 days\n• **Macrobid preferred** (better GI tolerance)\n\n**Advantages:**\n• Excellent E. coli coverage\n• Low resistance rates (<5%)\n• Concentrated in urine\n• Minimal collateral damage to gut flora\n\n**Limitations:**\n• **Do NOT use for pyelonephritis** (no renal tissue penetration)\n• **Avoid if CrCl <30** (inadequate urine concentration)\n• Not effective against Proteus, Pseudomonas, Serratia\n\n**Side Effects:**\n• GI upset (take with food)\n• Headache\n• Rare: pulmonary toxicity (chronic use)\n• Rare: peripheral neuropathy\n\n**Pregnancy:**\n• Generally safe in 2nd/3rd trimester\n• Avoid at term (theoretical hemolysis risk)\n• Avoid in 1st trimester if alternatives available',
    citation: [1, 2],
    calculatorLinks: [
      { id: 'crcl-cockcroft-gault', label: 'CrCl Calculator' },
    ],
    next: 'uti-disposition-uncomplicated',

    summary: 'Macrobid 100mg BID x5d — avoid if CrCl<30 or pyelonephritis; <5% E. coli resistance, minimal collateral damage',
  },

  {
    id: 'uti-tmpsmx',
    type: 'info',
    module: 4,
    title: 'TMP-SMX',
    body: '**TMP-SMX (Bactrim, Septra)** [1][2]\n\n**Dosing:**\n• 1 DS tablet (160/800mg) BID\n• Uncomplicated cystitis: 3 days\n• Pyelonephritis: 14 days\n• Complicated UTI: 7-14 days\n\n**Advantages:**\n• Excellent tissue penetration\n• Effective for pyelonephritis\n• Inexpensive\n• Once effective first-line\n\n**Major Limitation: RESISTANCE**\n• Use only if local resistance <20%\n• Check your hospital antibiogram\n• Many areas have 20-30% resistance\n\n**Contraindications:**\n• Sulfa allergy\n• G6PD deficiency\n• Pregnancy (1st trimester - teratogenic)\n• Severe renal impairment\n\n**Drug Interactions:**\n• Warfarin (increased INR)\n• Methotrexate (increased toxicity)\n• ACE inhibitors (hyperkalemia)\n\n**When to Use:**\n• Local resistance <20%\n• Culture confirms susceptibility\n• Patient tolerates sulfa\n• Not pregnant (1st trimester)',
    citation: [1, 2],
    next: 'uti-disposition-uncomplicated',

    summary: 'DS tab BID x3d for cystitis — only if local resistance <20%; avoid in pregnancy, sulfa allergy, G6PD deficiency',
  },

  {
    id: 'uti-fluoroquinolones',
    type: 'info',
    module: 4,
    title: 'Fluoroquinolones',
    body: '**Fluoroquinolones - Reserve for Complicated UTI / Pyelonephritis** [1][2]\n\n**FDA Black Box Warning:**\n• Tendon rupture/tendinitis\n• Peripheral neuropathy\n• CNS effects\n• Reserve for when no alternatives\n\n**Dosing:**\n| Drug | Cystitis | Pyelonephritis |\n|------|----------|----------------|\n| Ciprofloxacin | 250mg BID x 3d | 500mg BID x 7d |\n| Levofloxacin | 250mg daily x 3d | 750mg daily x 5d |\n\n**When to Use:**\n• Complicated UTI\n• Pyelonephritis\n• Male UTI\n• Resistance/allergy to first-line agents\n• Culture-confirmed susceptibility\n\n**When NOT to Use:**\n• Uncomplicated cystitis (unless no alternatives)\n• Recent FQ use\n• Known FQ resistance\n• Pediatric/adolescent\n\n**Resistance Concerns:**\n• Increasing E. coli resistance (15-25%)\n• Cross-resistance within class\n• Promotes C. diff\n\n**Special Populations:**\n• Renal dosing required\n• Avoid in pregnancy\n• Caution in elderly (tendon rupture risk)',
    citation: [1, 2],
    next: 'uti-disposition-complicated',

    summary: 'Reserve FQ for complicated UTI/pyelo — FDA black box for tendon rupture, neuropathy, CNS effects; increasing resistance',
    safetyLevel: 'warning',
  },

  // =====================================================================
  // MODULE 5: SPECIAL POPULATIONS
  // =====================================================================

  {
    id: 'uti-pregnancy',
    type: 'info',
    module: 5,
    title: 'UTI in Pregnancy',
    body: '**Pregnancy makes ALL UTIs complicated:** [10]\n\n**Key Principle: TREAT ASYMPTOMATIC BACTERIURIA (ASB)**\n• ASB in pregnancy → 25-40% progress to pyelonephritis\n• Pyelo in pregnancy → preterm labor, low birth weight\n• Screen and treat ASB at first prenatal visit\n\n**Safe Antibiotics in Pregnancy:**\n\n**First-Line:**\n• [Nitrofurantoin](#/drug/nitrofurantoin/pregnancy) 100mg BID x 5-7 days\n  - Avoid at term (theoretical hemolysis)\n  - Avoid in 1st trimester if alternatives\n• [Cephalexin](#/drug/cephalexin/pediatric uti) 500mg QID x 7 days\n• [Amoxicillin-Clavulanate](#/drug/amoxicillin-clavulanate/pediatric uti) 500mg TID x 7 days\n\n**For Pyelonephritis:**\n• **Admit for IV antibiotics**\n• Ceftriaxone 1g IV daily\n• Ampicillin + gentamicin\n\n**AVOID in Pregnancy:**\n• ❌ TMP-SMX (1st trimester - neural tube defects; 3rd trimester - kernicterus)\n• ❌ Fluoroquinolones (cartilage damage)\n• ❌ Tetracyclines\n\n**Duration:**\n• Cystitis: 7 days (longer than non-pregnant)\n• Pyelonephritis: 10-14 days\n• Consider suppressive therapy for recurrent UTI',
    citation: [10],
    next: 'uti-disposition-pregnant',

    summary: 'TREAT ASB in pregnancy (25-40% → pyelo) — nitrofurantoin/cephalexin x7d; ADMIT ALL pregnant pyelo for IV abx',
    safetyLevel: 'critical',
  },

  {
    id: 'uti-elderly',
    type: 'info',
    module: 5,
    title: 'UTI in Elderly',
    body: '**UTI in Elderly - Most Over-Diagnosed Condition:** [11]\n\n**Key Principle: Asymptomatic bacteriuria is COMMON and should NOT be treated**\n\n**ASB Prevalence:**\n• Community-dwelling elderly: 15-50%\n• Nursing home residents: 25-50%\n• Catheterized: up to 100%\n\n**DO NOT TREAT ASB (IDSA Guidelines):**\n• Positive UA/culture WITHOUT symptoms ≠ UTI\n• "Foul-smelling urine" alone is not a UTI\n• "Cloudy urine" alone is not a UTI\n• Non-specific symptoms (fatigue, weakness) are not UTI\n\n**What IS Symptomatic UTI in Elderly:**\n• Dysuria\n• New frequency/urgency\n• Fever without other source\n• Suprapubic pain\n• Gross hematuria\n• New or worsening incontinence\n\n**Altered Mental Status:**\n• UTI causing delirium is OVER-DIAGNOSED\n• Always look for other causes first\n• UTI should be diagnosis of exclusion\n• If treating, response to antibiotics should be rapid\n\n**Treatment in Elderly:**\n• Same antibiotics as younger adults\n• Mind drug interactions\n• Adjust for renal function\n• Avoid FQ if possible (tendon risk)',
    citation: [11],
    next: 'uti-elderly-decision',

    summary: 'Most over-diagnosed condition — foul/cloudy urine alone is NOT UTI; confusion alone is NOT UTI; do NOT treat ASB',
    safetyLevel: 'warning',
  },

  {
    id: 'uti-elderly-decision',
    type: 'question',
    module: 5,
    title: 'Elderly - Assessment',
    body: 'Does the elderly patient have true symptomatic UTI?',
    options: [
      { label: 'Yes - True Symptoms', description: 'Dysuria, frequency, fever + pyuria', next: 'uti-complicated' },
      { label: 'No - Likely ASB', description: 'No symptoms, just positive UA', next: 'uti-asb' },
    ],

    summary: 'True symptoms = dysuria, new frequency, fever without other source — positive UA alone without symptoms = ASB',
  },

  {
    id: 'uti-asb',
    type: 'result',
    module: 5,
    title: 'Asymptomatic Bacteriuria',
    body: '**Asymptomatic Bacteriuria (ASB):** [11]\n\n**Definition:**\nSignificant bacterial growth in urine WITHOUT urinary symptoms\n\n**TREAT ASB ONLY IN:**\n• **Pregnancy** (screen and treat at first prenatal visit)\n• **Before urologic procedures** that disrupt mucosa\n\n**DO NOT TREAT ASB IN:**\n• Elderly (regardless of living situation)\n• Diabetics\n• Catheterized patients\n• Spinal cord injury\n• Nursing home residents\n\n**Evidence Against Treating ASB:**\n• No reduction in symptomatic UTI\n• No reduction in mortality\n• Increases antibiotic resistance\n• Increases adverse effects\n• Increases C. diff risk\n\n**Rationale:**\n• ASB represents colonization, not infection\n• Treatment selects for resistant organisms\n• Bacteriuria often returns after treatment\n\n**What to Do Instead:**\n• Do not order UA if no symptoms\n• Do not treat positive UA without symptoms\n• Educate staff and families\n• Remove unnecessary catheters',
    recommendation: 'Do NOT treat asymptomatic bacteriuria in this patient. No reduction in outcomes, increases resistance and adverse effects.',
    confidence: 'recommended',
    citation: [11],
  },

  {
    id: 'uti-cauti',
    type: 'info',
    module: 5,
    title: 'Catheter-Associated UTI',
    body: '**Catheter-Associated UTI (CAUTI):** [12]\n\n**Definition:**\nSymptomatic UTI in patient with indwelling catheter or removed within 48h\n\n**Symptoms of CAUTI (need ≥1):**\n• Fever (no other source)\n• New flank/suprapubic pain\n• Costovertebral angle tenderness\n• Altered mental status (if no other cause)\n• New or worsening delirium\n\n**⚠️ NOT CAUTI:**\n• Positive culture alone (always positive if catheterized)\n• Cloudy or foul-smelling urine\n• Pyuria (universal in catheterized patients)\n\n**Management:**\n\n**1. REMOVE OR CHANGE CATHETER:**\n• Remove if no longer needed (preferred)\n• If still needed, change catheter before obtaining culture\n• Biofilm on old catheter harbors resistant organisms\n\n**2. Obtain Culture:**\n• From new catheter if changed\n• Or from freshly placed catheter\n\n**3. Empiric Antibiotics:**\n• FQ or cephalosporin (broader coverage)\n• Tailor based on culture\n• Duration: 7 days (10-14 if slow response)\n\n**Prevention:**\n• Remove catheters as soon as possible\n• Alternatives: intermittent cath, condom cath\n• Proper insertion technique\n• Maintain closed drainage system',
    citation: [12],
    next: 'uti-disposition-complicated',

    summary: 'REMOVE or change catheter first, culture from new catheter — positive culture alone is NOT CAUTI',
    safetyLevel: 'warning',
  },

  {
    id: 'uti-male',
    type: 'info',
    module: 5,
    title: 'Male UTI',
    body: '**All UTI in Men Are Complicated:** [6][7]\n\n**Reasons:**\n• Anatomically longer urethra (UTI less common)\n• When UTI occurs, often underlying cause\n• Higher rate of treatment failure\n• Prostatitis common\n\n**Workup:**\n• UA with culture (always)\n• Consider prostate exam (tenderness = prostatitis)\n• Consider STI testing (young, sexually active)\n• Consider imaging if recurrent\n\n**When to Consider Prostatitis:**\n• Perineal or pelvic pain\n• Voiding symptoms\n• Tender prostate on exam\n• Recurrent UTI\n\n**Treatment:**\n\n**Simple UTI in Men:**\n• FQ or TMP-SMX x 7 days (minimum)\n• Culture to guide therapy\n\n**Prostatitis:**\n• FQ x 4-6 weeks (tissue penetration)\n• TMP-SMX x 4-6 weeks alternative\n• Must have good prostate penetration\n\n**Poor Prostate Penetration (avoid):**\n• Nitrofurantoin\n• Beta-lactams\n• Aminoglycosides\n\n**Referral:**\n• Urology for recurrent UTI\n• Evaluate for structural abnormality\n• Consider PSA, post-void residual',
    citation: [6, 7],
    next: 'uti-disposition-complicated',

    summary: 'All male UTIs complicated — FQ/TMP-SMX x7d minimum; prostatitis = 4-6 weeks; avoid nitrofurantoin (no prostate penetration)',
  },

  // =====================================================================
  // MODULE 6: DISPOSITION
  // =====================================================================

  {
    id: 'uti-disposition-uncomplicated',
    type: 'result',
    module: 6,
    title: 'Discharge - Uncomplicated UTI',
    body: '**Discharge Instructions for Uncomplicated Cystitis:** [1][2]\n\n**Medications:**\n• Nitrofurantoin 100mg BID x 5 days, OR\n• TMP-SMX DS BID x 3 days, OR\n• Fosfomycin 3g single dose\n\n**Patient Instructions:**\n• Take all antibiotics as prescribed\n• Increase fluid intake\n• Return if:\n  - Fever develops\n  - Flank pain develops\n  - Symptoms worsen or don\'t improve in 48h\n  - Vomiting (can\'t keep meds down)\n\n**Follow-Up:**\n• No routine follow-up needed if symptoms resolve\n• PCP if symptoms persist after completing antibiotics\n• Consider urology referral for ≥3 UTI/year\n\n**Recurrent UTI Prevention:**\n• Void after intercourse\n• Adequate hydration\n• Cranberry products (modest evidence)\n• Consider prophylaxis if ≥3 UTI/year\n\n**Test of Cure Culture:**\n• NOT needed for uncomplicated cystitis\n• Symptoms guide - if better, infection resolved',
    recommendation: 'Discharge with appropriate antibiotic (nitrofurantoin 5 days, TMP-SMX 3 days, or fosfomycin single dose). Return precautions for fever, flank pain, or worsening symptoms.',
    confidence: 'recommended',
    citation: [1, 2],
  },

  {
    id: 'uti-disposition-complicated',
    type: 'info',
    module: 6,
    title: 'Disposition - Complicated UTI',
    body: '**Complicated UTI Disposition:** [6][7]\n\n**Outpatient Criteria (ALL required):**\n• Stable vital signs\n• Able to tolerate PO\n• No sepsis\n• Reliable follow-up\n• Home support\n• Not high-risk\n\n**Outpatient Management:**\n• FQ or TMP-SMX x 7-14 days\n• Ensure culture sent\n• Close follow-up in 48-72h\n• Return precautions clearly explained\n\n**Admission Criteria:**\n• Sepsis or hemodynamic instability\n• Unable to tolerate PO\n• Significant comorbidity\n• Failed outpatient therapy\n• Obstruction or abscess suspected\n• No reliable follow-up\n\n**Follow-Up Plan:**\n• PCP in 48-72h\n• Culture results review\n• Adjust antibiotics based on sensitivities\n• Urology referral if:\n  - Structural abnormality\n  - Recurrent infections\n  - Failed treatment\n\n**Duration:**\n• Simple complicated UTI: 7 days\n• Prostatitis: 4-6 weeks\n• With bacteremia: 10-14 days',
    citation: [6, 7],
    next: 'uti-dispo-decision',

    summary: 'Outpatient if stable, tolerating PO, reliable follow-up — admit if septic, vomiting, unreliable, or failed outpatient therapy',
  },

  {
    id: 'uti-dispo-decision',
    type: 'question',
    module: 6,
    title: 'Disposition Decision',
    body: 'Based on clinical assessment, what is the disposition?',
    options: [
      { label: 'Discharge Home', description: 'Stable, tolerating PO, reliable follow-up', next: 'uti-discharge-complicated' },
      { label: 'Admit', description: 'Septic, vomiting, unreliable, high-risk', next: 'uti-admit' },
    ],

    summary: 'Discharge if stable with close follow-up for culture results; admit if septic or unable to tolerate PO',
  },

  {
    id: 'uti-discharge-complicated',
    type: 'result',
    module: 6,
    title: 'Discharge - Complicated UTI',
    body: '**Discharge with:**\n• FQ (ciprofloxacin or levofloxacin) x 7 days, OR\n• TMP-SMX x 7-14 days (if culture susceptible)\n\n**Instructions:**\n• Take all antibiotics\n• Increase fluids\n• Follow-up in 48-72h for culture results\n• Return for: fever, worsening pain, vomiting, no improvement\n\n**Culture Follow-Up:**\n• Call patient with culture results\n• Adjust antibiotics if resistant organism\n• If not improving, may need admission',
    recommendation: 'Discharge with oral fluoroquinolone x 7 days or TMP-SMX x 7-14 days. Ensure culture sent. Follow-up in 48-72h.',
    confidence: 'recommended',
    citation: [6, 7],
  },

  {
    id: 'uti-admit',
    type: 'result',
    module: 6,
    title: 'Admission',
    body: '**Admit for:**\n• IV antibiotics\n• IV fluids\n• Monitoring\n\n**Initial IV Options:**\n• Ceftriaxone 1g IV daily\n• Ciprofloxacin 400mg IV q12h\n• Levofloxacin 750mg IV daily\n\n**Step-down to PO when:**\n• Afebrile 24-48h\n• Tolerating PO\n• Clinically improved\n\n**Complete total course:**\n• 7-14 days depending on severity',
    recommendation: 'Admit for IV antibiotics. Start ceftriaxone 1g IV daily or fluoroquinolone IV. Step-down to PO when afebrile and tolerating oral intake.',
    confidence: 'recommended',
    citation: [6, 8],
  },

  {
    id: 'uti-disposition-pyelo',
    type: 'result',
    module: 6,
    title: 'Disposition - Pyelonephritis',
    body: '**Pyelonephritis Disposition:** [8][9]\n\n**Outpatient Criteria:**\n• Uncomplicated pyelonephritis\n• Non-pregnant\n• Able to tolerate PO fluids and medications\n• No vomiting\n• No sepsis\n• Reliable follow-up within 24-48h\n• Home support available\n\n**Outpatient Regimen:**\n• FQ x 5-7 days (ciprofloxacin or levofloxacin), OR\n• TMP-SMX x 14 days (if susceptible, give ceftriaxone 1g IM first)\n• Anti-emetic as needed\n• Ensure culture sent\n\n**Admission Criteria:**\n• Pregnancy\n• Sepsis\n• Unable to tolerate PO\n• Significant comorbidities\n• Failed outpatient therapy\n• Obstruction suspected\n• Unreliable follow-up\n\n**Red Flags Requiring Imaging:**\n• No improvement in 48-72h\n• Diabetes ([emphysematous pyelo](#/node/uti-epn))\n• Known kidney stones\n• History of urosepsis',
    recommendation: 'If outpatient: FQ x 5-7 days, anti-emetic, culture, 24-48h follow-up. If admission criteria met: IV antibiotics until afebrile 24-48h, then PO step-down.',
    confidence: 'recommended',
    citation: [8, 9],
  },

  {
    id: 'uti-disposition-pregnant',
    type: 'result',
    module: 6,
    title: 'Disposition - Pregnant',
    body: '**Pregnant UTI Disposition:** [10]\n\n**Cystitis in Pregnancy:**\n• Can treat outpatient if:\n  - No fever\n  - No vomiting\n  - Able to tolerate PO\n  - Reliable follow-up\n• Nitrofurantoin or cephalexin x 7 days\n• Follow-up culture recommended\n• OB follow-up in 1 week\n\n**Pyelonephritis in Pregnancy:**\n• **ADMIT ALL CASES**\n• IV antibiotics (ceftriaxone)\n• Monitoring for preterm labor\n• Fetal monitoring as appropriate for gestational age\n• OB consultation\n\n**After Treatment:**\n• Test of cure culture\n• Screening for recurrence\n• Consider suppressive therapy if recurrent:\n  - Nitrofurantoin 100mg daily\n  - Cephalexin 250mg daily\n\n**Red Flags in Pregnancy:**\n• Preterm contractions\n• Fever unresponsive to antibiotics\n• Sepsis\n• Renal function changes\n\n**Communication:**\n• Involve OB early\n• Document fetal well-being\n• Clear follow-up plan',
    recommendation: 'Cystitis: outpatient with nitrofurantoin or cephalexin x 7 days if stable. Pyelonephritis: ADMIT ALL pregnant patients for IV antibiotics and OB consultation.',
    confidence: 'recommended',
    citation: [10],
  },

  // =====================================================================
  // MODULE 7: RESISTANT UTI
  // =====================================================================

  {
  id: 'uti-resistant-start',
  type: 'info',
  module: 7,
  title: 'Resistant UTI Overview',
  body: '**When to Suspect Resistant UTI:** [13][14]\n\n**High-Risk Factors:**\n• Healthcare facility residence (SNF, LTAC)\n• Recent hospitalization (within 90 days)\n• Prior antibiotic exposure (strongest predictor)\n• Indwelling urinary catheter or stent\n• History of resistant organism (ESBL, MDR)\n• Multiple prior UTIs\n• Recent urologic procedure\n• Immunosuppression\n\n**Key Resistant Organisms:**\n• **ESBL-E** - Extended-spectrum beta-lactamase producing E. coli/Klebsiella\n• **DTR-Pseudomonas** - Difficult-to-treat resistant Pseudomonas\n• **VRE** - Vancomycin-resistant Enterococcus\n• **CRE** - Carbapenem-resistant Enterobacterales\n\n**Critical Point:**\n⚠️ **Piperacillin-tazobactam is NOT effective for ESBL** (12% vs 4% 30-day mortality compared to meropenem in bloodstream infections)',
  citation: [13, 14],
  next: 'uti-resistant-pathway',

  summary: 'SNF, prior abx, catheter, MDR history = suspect resistant organisms; pip-tazo NOT for ESBL (higher mortality)',
  safetyLevel: 'warning',
},

{
  id: 'uti-resistant-pathway',
  type: 'question',
  module: 7,
  title: 'Resistant UTI Pathway',
  body: 'What type of resistant organism is suspected or confirmed?',
  options: [
    { label: 'Local Antibiogram', description: 'Dell Seton ED resistance data', next: 'uti-local-antibiogram' },
    { label: 'Single-Dose Aminoglycoside', description: 'No oral options, avoid admission', next: 'uti-aminoglycoside-single' },
    { label: 'ESBL-E (E. coli/Klebsiella)', description: 'Most common resistant gram-negative', next: 'uti-resistant-esbl' },
    { label: 'DTR-Pseudomonas', description: 'Catheter, hospital-acquired', next: 'uti-resistant-pseudomonas' },
    { label: 'VRE', description: 'Vancomycin-resistant Enterococcus', next: 'uti-resistant-vre' },
    { label: 'Sepsis with Resistant UTI', description: 'Empiric broad coverage needed', next: 'uti-resistant-sepsis' },
  ],

  summary: 'Route by organism: local antibiogram, single-dose aminoglycoside, ESBL-E, DTR-Pseudomonas, VRE, or sepsis',
},

{
  id: 'uti-resistant-esbl',
  type: 'info',
  module: 7,
  title: 'ESBL-E Treatment',
  body: '**ESBL-Producing E. coli / Klebsiella Treatment:** [13][14]\n\n**UNCOMPLICATED CYSTITIS (non-septic):**\n\n**Preferred (in order):**\n1. [Nitrofurantoin](#/drug/nitrofurantoin/uncomplicated cystitis) 100mg BID x 5 days (if susceptible)\n2. [Fosfomycin](#/drug/fosfomycin/uncomplicated cystitis) 3g single dose (E. coli only)\n3. [TMP-SMX](#/drug/tmp-smx/uncomplicated cystitis) DS BID x 3 days (if susceptible)\n\n**Alternative:**\n• Single-dose aminoglycoside (gentamicin 5mg/kg IV/IM once)\n• Ciprofloxacin (if susceptible - reserve)\n\n**PYELONEPHRITIS / COMPLICATED UTI:**\n\n**Preferred:**\n1. [Meropenem](#/drug/meropenem/sepsis) 1g IV q8h (7-10 days)\n   - Extended infusion 2g over 3 hours q8h for severe\n   - CrCl <50: 1g IV q12h\n2. **Ertapenem** 1g IV q24h (7-10 days; 14 if bacteremic)\n   - Lower cost, can give IM for outpatient\n3. **Imipenem-cilastatin** 0.5-1g IV q6-8h\n\n**Oral step-down (if susceptible):**\n• Ciprofloxacin 500mg BID\n• Levofloxacin 750mg daily\n• TMP-SMX DS BID\n\n**⚠️ DO NOT USE for ESBL:**\n• Piperacillin-tazobactam (higher mortality)\n• Fosfomycin for pyelo (poor renal penetration)\n• Nitrofurantoin for pyelo',
  citation: [13, 14],
  next: 'uti-resistant-dispo',

  summary: 'ESBL cystitis: nitrofurantoin > fosfomycin > TMP-SMX; ESBL pyelo: meropenem 1g IV q8h (NOT pip-tazo)',
  safetyLevel: 'warning',
},

{
  id: 'uti-resistant-pseudomonas',
  type: 'info',
  module: 7,
  title: 'DTR-Pseudomonas Treatment',
  body: '**Difficult-to-Treat Resistant Pseudomonas:** [13][14]\n\n**Risk Factors:**\n• Hospital-acquired infection\n• Indwelling catheter\n• Significant prior antibiotic exposure\n• ICU stay\n• Cystic fibrosis\n\n**First-Line Agents:**\n• **Ceftolozane-tazobactam** (preferred - reserve for DTR)\n• **Ceftazidime-avibactam**\n• **Imipenem-cilastatin-relebactam**\n• **Cefiderocol** (novel siderophore cephalosporin)\n\n**Alternative Agents:**\n• **Tobramycin** 5mg/kg IV once daily (7-10 days)\n  - Concentrates in renal tissue\n  - Preferred over gentamicin for Pseudomonas\n  - Requires TDM in severe illness\n• **Amikacin** 15mg/kg IV once daily\n  - Alternative if tobramycin-resistant\n  - Monitor for nephrotoxicity\n\n**Note:** Gentamicin has intrinsic gaps against Pseudomonas - prefer tobramycin/amikacin\n\n**Duration:** 7-10 days for pyelonephritis; longer if bacteremic',
  citation: [13, 14],
  next: 'uti-resistant-dispo',

  summary: 'DTR-Pseudomonas: ceftolozane-tazobactam preferred; tobramycin 5mg/kg daily x7-10d alternative; NOT gentamicin',
},

{
  id: 'uti-resistant-vre',
  type: 'info',
  module: 7,
  title: 'VRE Treatment',
  body: '**Vancomycin-Resistant Enterococcus (VRE) UTI:** [15]\n\n**Important:** VRE colonization ≠ infection. Only treat symptomatic UTI.\n\n**VRE CYSTITIS (lower UTI):**\n• [Fosfomycin](#/drug/fosfomycin/uncomplicated cystitis) 3g PO q48h x 3 doses\n• [Nitrofurantoin](#/drug/nitrofurantoin/uncomplicated cystitis) 100mg BID x 5-7 days (if susceptible)\n• [Doxycycline](#/drug/doxycycline/syphilis) 100mg BID (if susceptible - poor urinary excretion)\n\n**VRE PYELONEPHRITIS / BACTEREMIA:**\n• [Linezolid](#/drug/linezolid/mrsa sepsis) 600mg IV/PO q12h (7-10 days)\n  - Excellent oral bioavailability\n  - Monitor CBC (thrombocytopenia)\n• [Daptomycin](#/drug/daptomycin/mrsa bacteremia) (if susceptible, higher doses for UTI)\n• High-dose ampicillin/sulbactam (if ampicillin-susceptible)\n\n**Key Points:**\n• Remove/replace indwelling catheter if present\n• Do NOT treat asymptomatic bacteriuria with VRE\n• Linezolid = workhorse for VRE upper tract\n• Consult ID for complex cases\n\n**Duration:**\n• Cystitis: 5-7 days\n• Pyelonephritis: 7-10 days\n• Bacteremia: 10-14 days',
  citation: [15],
  next: 'uti-resistant-dispo',

  summary: 'VRE cystitis: fosfomycin 3g q48h x3 doses; VRE pyelo: linezolid 600mg q12h; do NOT treat VRE colonization',
},

{
  id: 'uti-resistant-sepsis',
  type: 'info',
  module: 7,
  title: 'Sepsis with Resistant UTI',
  body: '**Urosepsis with Suspected Resistant Organism:** [13][14]\n\n**Empiric Therapy (before culture results):**\n\n**Standard Approach:**\n• [Vancomycin](#/drug/vancomycin/sepsis) 15-20mg/kg IV q8-12h\n  PLUS\n• [Meropenem](#/drug/meropenem/sepsis) 1g IV q8h\n  (or extended infusion 2g over 3 hours q8h for critical illness)\n\n**Rationale:** Covers gram-positive + broad gram-negative + ESBL. **Vancomycin does not cover VRE**: use [linezolid](#/node/uti-resistant-vre)\n\n**If Pseudomonas Concern (catheter, hospital-acquired):**\n• Add **tobramycin** 5mg/kg IV x1 or switch to [Cefepime](#/drug/cefepime/sepsis) 2g IV q8h + vanco\n\n**De-escalation:**\n• Once sensitivities available, narrow based on culture\n• See organism-specific nodes for targeted therapy\n\n**Sepsis Bundle:**\n• Lactate\n• Blood cultures x 2\n• Broad-spectrum antibiotics within 1 hour\n• Fluid resuscitation (30mL/kg crystalloid)\n• Vasopressors if hypotensive despite fluids\n\n**Imaging:**\n• CT abdomen/pelvis if concern for abscess or obstruction\n• Especially if diabetic ([emphysematous pyelonephritis](#/node/uti-epn))',
  citation: [13, 14],
  next: 'uti-resistant-escalation',
  calculatorLinks: [
    { id: 'adult-uti', kind: 'tree', node: 'uti-epn', label: 'Gas in the Kidney on CT' },
  ],

  summary: 'Urosepsis empiric: vancomycin + meropenem; add tobramycin if Pseudomonas concern; de-escalate when cultures back',
  safetyLevel: 'critical',
},

{
  id: 'uti-resistant-escalation',
  type: 'info',
  module: 7,
  title: 'When to Consult ID',
  body: '**Escalate to Infectious Disease Consult:** [13]\n\n**Do NOT hesitate to consult for:**\n\n**1. Multidrug-resistant organism without clear options:**\n• ESBL or Pseudomonas requiring admission, unclear which agent\n• VRE with borderline susceptibilities\n• CRE (carbapenem-resistant)\n\n**2. Sepsis with resistant organisms:**\n• Urosepsis with known ESBL, CRE, or MDR Pseudomonas\n• Uncertain appropriateness of empiric coverage\n\n**3. Clinical failure:**\n• No improvement after 48-72 hours despite appropriate therapy\n• Recurrent UTIs in short interval\n• Suppurative complications (abscess, [emphysematous pyelo](#/node/uti-epn))\n\n**4. Complicated scenarios:**\n• Renal transplant recipient\n• Immunosuppressed patient\n• Pregnancy with resistant organism\n• Need for long-term suppressive therapy\n\n**5. Bacteremia:**\n• Any positive blood culture from urinary source\n• Septic shock from UTI\n\n**Local Antibiogram:**\n• Request ED-stratified antibiogram from microbiology\n• Resistance rates vary by patient population (SNF vs community)',
  citation: [13],
  next: 'uti-resistant-dispo',

  summary: 'Consult ID for: MDR without clear options, sepsis with resistant organism, clinical failure at 48-72h, bacteremia',
},

{
  id: 'uti-aminoglycoside-single',
  type: 'info',
  module: 7,
  title: 'Single-Dose Aminoglycoside',
  body: '**Single-Dose Aminoglycoside Therapy for UTI:** [16]\n\n**When to Use:**\n• No susceptible oral options available\n• Avoid inpatient admission\n• Adherence concerns (~60% nonadherence in GU infections)\n• ESBL or MDR organism with aminoglycoside susceptibility\n\n**Pharmacology Rationale:**\n• Achieves urinary concentrations up to **100× plasma levels** within 1 hour\n• Maintains therapeutic urinary levels **≥72 hours** after single dose\n• **No increased AKI risk** with one-time dosing (multiple studies)\n\n**Weight Selection:**\n• **>120% IBW** → Use Adjusted Body Weight\n• **≤120% IBW** → Use Actual Body Weight\n\n**Dosing (Single Dose IV/IM):**\n\n**Gentamicin: 5 mg/kg**\n• Round doses >200mg to nearest 40mg\n• EHR has automatic calculator\n\n**Tobramycin: 5 mg/kg**\n• Consider local AST profile (may have better Pseudomonas coverage)\n• Round doses >200mg to nearest 40mg\n\n**Amikacin: 15 mg/kg**\n• Use ONLY if resistance to gentamicin AND tobramycin\n• Round doses >200mg to nearest 50mg\n\n**Example (70kg patient):**\n• Gentamicin: 350mg IV/IM x1\n• Tobramycin: 350mg IV/IM x1\n• Amikacin: 1050mg (round to 1000mg) IV x1\n\n**Discharge Instructions:**\n• Infection treated with single IV/IM antibiotic\n• No oral antibiotics needed\n• Return if: fever, worsening pain, not improving by 72h\n• Follow-up culture results in 48-72h',
  citation: [16],
  next: 'uti-resistant-dispo',

  summary: 'Single-dose gentamicin/tobramycin 5mg/kg or amikacin 15mg/kg — maintains urinary levels 72h, no AKI risk, avoids admission',
},

{
  id: 'uti-local-antibiogram',
  type: 'info',
  module: 7,
  title: 'Local Antibiogram (Dell Seton)',
  body: '**Dell Seton ED Antibiogram 2024-2025:** [16]\n\n**E. coli (Urine) Susceptibilities:**\n| Antibiotic | E. coli | ESBL |\n|------------|---------|------|\n| Ampicillin | 48% | — |\n| Augmentin | 79% | 65% |\n| Cefazolin | 94% | — |\n| Ceftriaxone | 99% | — |\n| Ciprofloxacin | 79% | 17% |\n| TMP-SMX | 70% | 35% |\n| **Nitrofurantoin** | **95%** | **93%** |\n\n**MRSA (SSTI) Susceptibilities:**\n| Antibiotic | MSSA | MRSA |\n|------------|------|------|\n| Oxacillin | 100% | — |\n| Clindamycin | 84% | 77% |\n| TMP-SMX | 71% | 71% |\n| **Minocycline** | 91% | **88%** |\n| Doxycycline | 87% | 78% |\n\n**Key Takeaways:**\n\n**1. Uncomplicated UTI:**\n• Nitrofurantoin 95% (first-line)\n• Cipro/TMP-SMX ~70-79% — consider alternatives\n\n**2. ESBL UTI:**\n• Nitrofurantoin 93% — only oral option for uncomplicated\n• Carbapenems for complicated/pyelo\n\n**3. MRSA SSTI:**\n• Minocycline 88% — best oral option\n• Minocycline 200mg x1 (ED), then 100mg BID x5-10d\n\n**4. Resistant UTI Without Oral Options:**\n• Single-dose aminoglycoside (see protocol)',
  citation: [16],
  next: 'uti-resistant-pathway',

  summary: 'Dell Seton: nitrofurantoin 95% E.coli (first-line), ESBL 93%; cipro/TMP-SMX only ~70-79%; MRSA: minocycline 88%',
},

{
  id: 'uti-resistant-dispo',
  type: 'result',
  module: 7,
  title: 'Resistant UTI Disposition',
  body: '**Disposition for Resistant UTI:**\n\n**ADMIT if:**\n• Sepsis or hemodynamic instability\n• Unable to tolerate PO\n• Requires IV-only antibiotic (no oral option)\n• Significant comorbidities\n• Unreliable follow-up\n• Bacteremia suspected/confirmed\n\n**OUTPATIENT if (all required):**\n• Stable vital signs\n• Tolerating PO\n• Oral antibiotic option available (based on susceptibilities)\n• Reliable 48-72h follow-up\n• Culture sent, will call with results\n\n**Outpatient Options (if susceptible):**\n• Oral fluoroquinolone (ciprofloxacin, levofloxacin)\n• TMP-SMX DS\n• Fosfomycin (cystitis only)\n• Linezolid PO (for VRE)\n\n**Follow-Up:**\n• Call patient with culture results in 48-72h\n• Adjust antibiotics based on sensitivities\n• If not improving, may need admission\n• Urology referral for structural issues\n• Consider ID follow-up for recurrent MDR',
  recommendation: 'Admit if septic, vomiting, IV-only antibiotic needed, or bacteremic. Outpatient with close follow-up if stable with oral options. Always send culture for resistant UTI.',
  confidence: 'recommended',
  citation: [13, 14],
},
];

// =====================================================================
// MODULE LABELS
// =====================================================================

export const ADULT_UTI_MODULE_LABELS = [
  'Initial Assessment',
  'Diagnosis & UA Interpretation',
  'UTI Classification',
  'Antibiotic Selection',
  'Special Populations',
  'Disposition',
  'Resistant UTI',
];

export const ADULT_UTI_NODE_COUNT = 49;

// =====================================================================
// CRITICAL ACTIONS
// =====================================================================

export const ADULT_UTI_CRITICAL_ACTIONS = [
  { text: 'All men = complicated UTI', nodeId: 'uti-male' },
  { text: 'Pyuria absent → unlikely UTI', nodeId: 'uti-no-pyuria' },
  { text: 'Nitrofurantoin: avoid if pyelo', nodeId: 'uti-nitrofurantoin' },
  { text: 'FQ: reserve for complicated', nodeId: 'uti-fluoroquinolones' },
  { text: 'Pregnant: treat ASB', nodeId: 'uti-pregnancy' },
  { text: 'Catheter: remove/change if possible', nodeId: 'uti-cauti' },
  { text: 'Pyelo: IV abx if toxic/vomiting', nodeId: 'uti-pyelo-inpatient' },
  { text: 'Gas in the kidney and sick: urology and IR to drain now', nodeId: 'uti-epn' },
  { text: 'Elderly: ASB common, don\'t overtreat', nodeId: 'uti-elderly' },
  { text: 'ESBL: NO pip-tazo (use carbapenems)', nodeId: 'uti-resistant-esbl' },
  { text: 'VRE: linezolid for upper tract', nodeId: 'uti-resistant-vre' },
  { text: 'Resistant sepsis: vanco + meropenem', nodeId: 'uti-resistant-sepsis' },
  { text: 'Single-dose aminoglycoside: avoid admission for resistant UTI', nodeId: 'uti-aminoglycoside-single' },
  { text: 'Dell Seton: nitrofurantoin 95%, cipro 79%, TMP-SMX 70%', nodeId: 'uti-local-antibiogram' },
];

// =====================================================================
// CITATIONS
// =====================================================================

export const ADULT_UTI_CITATIONS: Citation[] = [
  {
    num: 1,
    text: 'Gupta K et al. IDSA Guidelines for Acute Uncomplicated Cystitis and Pyelonephritis. Clin Infect Dis 2011;52(5):e103-e120.',
  },
  {
    num: 2,
    text: 'UpToDate: Acute simple cystitis in women: Treatment. uptodate.com',
  },
  {
    num: 3,
    text: 'Bent S et al. Does this woman have an acute uncomplicated UTI? JAMA 2002;287(20):2701-2710.',
  },
  {
    num: 4,
    text: 'Hooton TM. Uncomplicated Urinary Tract Infection. N Engl J Med 2012;366(11):1028-1037.',
  },
  {
    num: 5,
    text: 'Grigoryan L et al. Diagnosis and Management of UTI in the Emergency Department. Am J Emerg Med 2014;32(9):972-976.',
  },
  {
    num: 6,
    text: 'Wagenlehner FM et al. Complicated Urinary Tract Infections. Nat Rev Dis Primers 2016;2:16038.',
  },
  {
    num: 7,
    text: 'IDSA/AUA Guidelines on Recurrent Uncomplicated UTI 2024. idsociety.org',
  },
  {
    num: 8,
    text: 'Johnson JR, Russo TA. Acute Pyelonephritis in Adults. N Engl J Med 2018;378(1):48-59.',
  },
  {
    num: 9,
    text: 'Colgan R et al. Diagnosis and Treatment of Acute Pyelonephritis in Women. Am Fam Physician 2011;84(5):519-526.',
  },
  {
    num: 10,
    text: 'Smaill FM, Vazquez JC. Antibiotics for asymptomatic bacteriuria in pregnancy. Cochrane Database Syst Rev 2015.',
  },
  {
    num: 11,
    text: 'Nicolle LE et al. Clinical Practice Guideline for the Management of Asymptomatic Bacteriuria: 2019 Update by IDSA. Clin Infect Dis 2019;68(10):e83-e110.',
  },
  {
    num: 12,
    text: 'Hooton TM et al. Diagnosis, Prevention, and Treatment of Catheter-Associated UTI. Clin Infect Dis 2010;50(5):625-663.',
  },
  {
    num: 13,
    text: 'Tamma PD et al. IDSA 2024 Guidance on the Treatment of Antimicrobial Resistant Gram-Negative Infections. Clin Infect Dis 2024.',
  },
  {
    num: 14,
    text: 'Tamma PD et al. IDSA 2023 Guidance on ESBL-Producing Enterobacterales, CRE, and DTR-P. aeruginosa. Clin Infect Dis 2023;77(4):572-582.',
  },
  {
    num: 15,
    text: 'Heintz BH et al. Treatment of VRE Urinary Tract Infections. Ann Pharmacother 2010;44(12):1930-1939.',
  },
  {
    num: 16,
    text: 'Dell Seton ED Antibiogram 2024-2025. Randle K, Kim H. Ascension Rx Pharmacy.',
  },
  {
    num: 17,
    text: 'Huang JJ, Tseng CC. Emphysematous pyelonephritis: clinicoradiological classification, management, prognosis, and pathogenesis. Arch Intern Med 2000;160(6):797-805. Abstract read. https://pubmed.ncbi.nlm.nih.gov/10737279/',
  },
  {
    num: 18,
    text: 'Somani BK et al. Is percutaneous drainage the new gold standard in the management of emphysematous pyelonephritis? Evidence from a systematic review. J Urol 2008;179(5):1844-1849. Abstract read. https://pubmed.ncbi.nlm.nih.gov/18353396/',
  },
  {
    num: 19,
    text: 'Aboumarzouk OM et al. Emphysematous pyelonephritis: time for a management plan with an evidence-based approach. Arab J Urol 2014;12(2):106-115. https://pmc.ncbi.nlm.nih.gov/articles/PMC4434438/',
  },
  {
    num: 20,
    text: 'Desai R, Batura D. A systematic review and meta-analysis of risk factors and treatment choices in emphysematous pyelonephritis. Int Urol Nephrol 2022;54:717. Abstract read. https://pubmed.ncbi.nlm.nih.gov/35103928/',
  },
  {
    num: 21,
    text: 'Wu SY et al. Emphysematous pyelonephritis: classification, management, and prognosis. Tzu Chi Med J 2022;34(3):297. https://pmc.ncbi.nlm.nih.gov/articles/PMC9333110/',
  },
  {
    num: 22,
    text: 'Lu YC et al. Recommended initial antimicrobial therapy for emphysematous pyelonephritis. Medicine 2016;95(21):e3573. https://pmc.ncbi.nlm.nih.gov/articles/PMC4902344/',
  },
  {
    num: 23,
    text: 'Sureka B, Thukral BB. Emphysematous infections of the urinary tract: a radiological perspective. Indian J Nephrol 2012;22(5):395. https://pmc.ncbi.nlm.nih.gov/articles/PMC3544067/',
  },
  {
    num: 24,
    text: 'EAU Guidelines on Urological Infections, limited update March 2026. https://d56bochluxqnz.cloudfront.net/documents/full-guideline/EAU-Guidelines-on-Urological-Infections-2026.pdf',
  },
  {
    num: 25,
    text: 'Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock, adult, 2026 (society web page read). https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026',
  },
  {
    num: 26,
    text: 'IDSA Complicated Urinary Tract Infections Guideline 2025 (web page read). https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/',
  },
  {
    num: 27,
    text: 'Mokabberi R, Ravakhah K. Emphysematous urinary tract infections: diagnosis, treatment and survival. Am J Med Sci 2007;333(2):111-116. Abstract read. https://pubmed.ncbi.nlm.nih.gov/17301591/',
  },
  {
    num: 28,
    text: 'Newcomer JB et al. Percutaneous drainage for non-operative management of emphysematous pyelonephritis. J Clin Imaging Sci 2022;12:59. https://pmc.ncbi.nlm.nih.gov/articles/PMC9805613/',
  },
  {
    num: 29,
    text: 'Misgar RA et al. Emphysematous pyelonephritis: a 10-year experience with 26 cases. Indian J Endocrinol Metab 2016;20(4):475. https://pmc.ncbi.nlm.nih.gov/articles/PMC4911836/',
  },
  {
    num: 30,
    text: 'Wan YL et al. Acute gas-producing bacterial renal infection: correlation between imaging findings and clinical outcome. Radiology 1996;198(2):433-438. Abstract read. https://pubmed.ncbi.nlm.nih.gov/8596845/',
  },
  {
    num: 31,
    text: 'El-Nahas AR et al. Kidney preservation protocol for management of emphysematous pyelonephritis. Arab J Urol 2011;9:185. https://pmc.ncbi.nlm.nih.gov/articles/PMC4150599/',
  },
  {
    num: 32,
    text: 'Fukunaga S et al. Indications for percutaneous drainage in patients with Huang class 3B emphysematous pyelonephritis: case report and literature review. Intern Med 2023;62:2871. https://pmc.ncbi.nlm.nih.gov/articles/PMC10602843/',
  },
  {
    num: 33,
    text: 'Rahoui M et al. Predictive factors for failure of conservative management in patients with emphysematous pyelonephritis. Ann Med Surg 2022;78:103930. Abstract read. https://pubmed.ncbi.nlm.nih.gov/35734716/',
  },
  {
    num: 34,
    text: 'Ananthapadmanabhan S et al. Severe emphysematous pyelonephritis managed with staged percutaneous drainage. Urol Case Rep 2025;60:103033. https://pmc.ncbi.nlm.nih.gov/articles/PMC11999346/',
  },
  {
    num: 35,
    text: 'Kua CH, Abdul Aziz YF. Air in the kidney: between emphysematous pyelitis and pyelonephritis. Biomed Imaging Interv J 2008;4(4):e24. https://pmc.ncbi.nlm.nih.gov/articles/PMC3097740/',
  },
  {
    num: 36,
    text: 'Panda A et al. Emphysematous conditions of the abdomen and pelvis: pearls and pitfalls. Abdom Radiol 2026;51:483. https://pmc.ncbi.nlm.nih.gov/articles/PMC12830503/',
  },
  {
    num: 37,
    text: 'Schicho A et al. Emphysematous cystitis: mortality, risk factors, and pathogens of a rare disease. Clin Pract 2017;7(2):930. https://pmc.ncbi.nlm.nih.gov/articles/PMC5432942/',
  },
  {
    num: 38,
    text: 'Kijima H et al. Emphysematous pyelonephritis at 29 weeks of gestation: a case report and review. Cureus 2024;16:e74943. https://pmc.ncbi.nlm.nih.gov/articles/PMC11693407/',
  },
  {
    num: 39,
    text: 'Trujillo-Santamaria H et al. A novel mortality risk score for emphysematous pyelonephritis. Curr Urol 2024;18:55. https://pmc.ncbi.nlm.nih.gov/articles/PMC10946659/',
  },
  {
    num: 40,
    text: 'Transplant kidney staging of Al-Geizawi 2010, read as quoted in: https://pmc.ncbi.nlm.nih.gov/articles/PMC9812942/',
  },
];
