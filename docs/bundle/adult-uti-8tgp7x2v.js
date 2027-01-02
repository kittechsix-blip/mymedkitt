import"./shared-5v15kf1h.js";var a=[{id:"uti-start",type:"info",module:1,title:"Adult UTI Assessment",body:`**Urinary Tract Infection** = infection involving bladder (cystitis), kidneys (pyelonephritis), or both. [1][2]

**UTI is one of the most common ED diagnoses, but also one of the most over-diagnosed and over-treated.**

**Key Principles:**
• Distinguish **symptomatic UTI** from **asymptomatic bacteriuria (ASB)**
• Classify as **uncomplicated** vs **complicated**
• Use appropriate diagnostic criteria before treating
• Choose antibiotics wisely (resistance is increasing)

**This consult covers:**
• History and physical findings
• UA interpretation
• Classification (uncomplicated/complicated/pyelo)
• Antibiotic selection
• Special populations (elderly, pregnant, catheterized)
• Disposition criteria`,citation:[1,2],next:"uti-history",summary:"UTI is over-diagnosed and over-treated — distinguish symptomatic from ASB, classify uncomplicated vs complicated",skippable:!0},{id:"uti-history",type:"info",module:1,title:"History & Physical",body:`**Classic UTI Symptoms:** [3][4]

**Lower UTI (Cystitis):**
• Dysuria (painful urination)
• Frequency (voiding small amounts often)
• Urgency (sudden compelling need to void)
• Suprapubic pain/pressure
• Hematuria

**Upper UTI (Pyelonephritis):**
• Fever (≥38°C / 100.4°F)
• Flank pain / CVA tenderness
• Nausea/vomiting
• ± Lower UTI symptoms

**Probability of UTI by Symptoms (Women):**
| Symptom Combination | Probability |
|---------------------|-------------|
| Dysuria + frequency, no vaginal discharge | 90% |
| Any single symptom | 50% |
| Vaginal discharge present | Much lower |

**Physical Exam:**
• Vital signs (fever, tachycardia = concern for sepsis)
• Abdominal exam (suprapubic tenderness)
• CVA tenderness (pyelonephritis)
• Consider pelvic exam if vaginal symptoms present
• Scrotal/prostate exam in men if indicated`,citation:[3,4],next:"uti-initial-decision",summary:"Dysuria+frequency without vaginal discharge = 90% UTI probability; fever+flank pain = pyelonephritis",skippable:!0},{id:"uti-initial-decision",type:"question",module:1,title:"Next Step",body:"What is the clinical scenario?",options:[{label:"Classic Symptoms - Order UA",description:"Dysuria, frequency, urgency",next:"uti-ua-interpretation"},{label:"Classic Cystitis - Treat Empirically",description:"Young woman, no complicating factors",next:"uti-uncomplicated"},{label:"Pyelonephritis Suspected",description:"Fever, flank pain, CVA tenderness",next:"uti-pyelonephritis"}],summary:"Classic cystitis in young women can be treated empirically; order UA for atypical or complicated presentations"},{id:"uti-ua-interpretation",type:"info",module:2,title:"UA Interpretation",body:`**Urinalysis Components:** [3][5]

**PYURIA (WBCs in urine):**
• Defined as ≥10 WBC/hpf on microscopy
• Dipstick: Leukocyte esterase (LE) positive
• **Most sensitive indicator of UTI**
• **Absence of pyuria strongly argues AGAINST UTI**

**BACTERIURIA:**
• Nitrites positive = Gram-negative bacteria present
• High specificity but low sensitivity (only ~25%)
• Many bacteria don't reduce nitrates (Staph, Enterococcus, Pseudomonas)

**HEMATURIA:**
• Common in UTI but non-specific
• Also: kidney stones, malignancy, trauma

**Test Performance:**
| Test | Sensitivity | Specificity |
|------|-------------|-------------|
| LE + | 75-90% | 95% |
| Nitrite + | 25-40% | 95-98% |
| Either + | 75-90% | 70% |

**Key Interpretation:**
• **LE negative AND Nitrite negative** → UTI unlikely (NPV >95%)
• **LE positive OR Nitrite positive** → UTI possible, correlate clinically
• **Pyuria + symptoms** = treat for UTI
• **Bacteriuria without symptoms** = ASB (usually don't treat)`,images:[{src:"images/adult-uti/bacteriuria-pyuria.jpg",alt:"Phase contrast microscopy of urine sediment showing numerous bacteria (bacteriuria) and white blood cells (pyuria) diagnostic of urinary tract infection",caption:"Urine microscopy — bacteriuria + pyuria (≥5-10 WBC/HPF). Dipstick leukocyte esterase sensitivity 75-90%; nitrites highly specific (95%) but low sensitivity (25-40%). Culture required for complicated UTI. (CC BY 3.0, Steven Fruitsmaak)"}],citation:[3,5],next:"uti-ua-result",summary:"LE neg AND nitrite neg = UTI unlikely (NPV>95%); pyuria is most sensitive indicator, absence strongly argues against UTI"},{id:"uti-ua-result",type:"question",module:2,title:"UA Results",body:"What do the UA results show?",options:[{label:"Pyuria Present (LE+ or WBC+)",description:"Supports UTI diagnosis",next:"uti-pyuria-present"},{label:"No Pyuria (LE- and WBC-)",description:"UTI unlikely",next:"uti-no-pyuria"},{label:"Need Culture",description:"Complicated case",next:"uti-culture"}],summary:"Route UA results to classification: pyuria present supports UTI, absent makes UTI unlikely"},{id:"uti-pyuria-present",type:"info",module:2,title:"Pyuria Present",body:`**Pyuria + Symptoms = UTI** [1][2]

Presence of pyuria supports the diagnosis of UTI when symptoms are present.

**Next Step: Classify the UTI**

**Questions to determine classification:**
1. Is the patient female AND non-pregnant?
2. Is there fever or flank pain (pyelonephritis)?
3. Are there complicating factors?

**Complicating Factors:**
• Male sex
• Pregnancy
• Structural abnormality (stones, stent, stricture)
• Indwelling catheter
• Recent urologic procedure
• Immunocompromised
• Diabetes mellitus
• Renal failure
• Recent antibiotic use
• Hospital-acquired infection`,citation:[1,2],next:"uti-classification-decision",summary:"Pyuria+symptoms = UTI — now classify: uncomplicated (non-pregnant woman) vs complicated (male, catheter, structural, DM)"},{id:"uti-classification-decision",type:"question",module:2,title:"UTI Classification",body:"Based on the clinical picture, what type of UTI?",options:[{label:"Uncomplicated Cystitis",description:"Non-pregnant woman, no complicating factors, no fever",next:"uti-uncomplicated"},{label:"Complicated UTI",description:"Male, catheter, structural abnormality, DM, immunocompromised",next:"uti-complicated"},{label:"Pyelonephritis",description:"Fever, flank pain, CVA tenderness",next:"uti-pyelonephritis"}],summary:"Classify: uncomplicated cystitis vs complicated UTI vs pyelonephritis — determines treatment duration and agent"},{id:"uti-no-pyuria",type:"info",module:2,title:"No Pyuria - Reconsider Diagnosis",body:`**Absence of pyuria makes UTI unlikely:** [3][5]

**NPV of negative LE and negative nitrite: >95%**

**Alternative Diagnoses to Consider:**

**Gynecologic:**
• Vulvovaginitis (candida, BV, trich)
• Cervicitis (gonorrhea, chlamydia)
• Atrophic vaginitis (postmenopausal)

**Urologic:**
• Urethritis (STI)
• Interstitial cystitis
• Kidney stones
• Bladder cancer (if hematuria)

**Other:**
• Prostatitis (men)
• Epididymitis (men)
• Reactive arthritis (Reiter's)

**Before Concluding "Not UTI":**
• Was specimen properly collected? (clean catch)
• Very dilute urine can have false negative LE
• Consider repeat UA if high clinical suspicion
• In elderly, symptoms may be atypical

**If symptoms classic for UTI but UA negative:**
Consider empiric treatment in selected cases (young woman, classic symptoms)`,citation:[3,5],next:"uti-no-pyuria-decision",summary:"No pyuria = UTI unlikely (NPV>95%) — consider vaginitis, STI, stones, IC; dilute urine may give false negative LE"},{id:"uti-no-pyuria-decision",type:"question",module:2,title:"No Pyuria - Next Step",body:"How do you want to proceed?",options:[{label:"Consider Alternative Diagnosis",description:"Pursue other workup",next:"uti-differential"},{label:"Treat Empirically Anyway",description:"Classic symptoms despite negative UA",next:"uti-uncomplicated"}],summary:"Pursue alternative diagnosis or consider empiric treatment if classic symptoms despite negative UA"},{id:"uti-differential",type:"info",module:2,title:"Differential Diagnosis",body:`**Differential for UTI-like Symptoms:**

**If Vaginal Discharge Present:**
• Vaginitis (candida, BV, trichomoniasis)
• Cervicitis (GC/CT)
• Consider pelvic exam and wet mount

**If STI Risk Factors:**
• Urethritis (gonorrhea, chlamydia)
• Test NAAT for GC/CT
• Treat empirically if high risk

**If Flank Pain:**
• Kidney stone
• Pyelonephritis
• Musculoskeletal pain
• Consider CT abdomen/pelvis

**If Hematuria Without Pyuria:**
• Kidney stone
• Malignancy (especially >40 years)
• Glomerulonephritis
• Trauma

**If Elderly with Non-Specific Symptoms:**
• Likely NOT UTI if:
  - No fever
  - No suprapubic pain
  - No dysuria/frequency
• Consider other sources of infection
• Confusion alone ≠ UTI

**Workup:**
• Pelvic exam if vaginal symptoms
• GC/CT NAAT if STI risk
• CT if stone suspected
• Consider urology referral for persistent hematuria`,citation:[2,4],next:"uti-start",summary:"Consider vaginitis, STI, stones, IC, prostatitis — confusion alone in elderly does NOT equal UTI",skippable:!0},{id:"uti-culture",type:"info",module:2,title:"Urine Culture",body:`**When to Send Urine Culture:** [1][6]

**SEND CULTURE FOR:**
• Complicated UTI
• Pyelonephritis
• Men (all UTIs)
• Pregnancy
• Catheter-associated UTI
• Recent UTI (<30 days)
• Recent antibiotic use
• Treatment failure

**DO NOT NEED CULTURE FOR:**
• Uncomplicated cystitis in young women
• First UTI with classic symptoms
• Reliable follow-up available

**Culture Thresholds:**
| Condition | Threshold |
|-----------|----------|
| Cystitis (women) | ≥10³ CFU/mL |
| Pyelonephritis | ≥10⁴ CFU/mL |
| Catheterized | ≥10⁵ CFU/mL |
| Men | ≥10³ CFU/mL |

**Common Pathogens:**
• **E. coli**: 75-95% of uncomplicated UTI
• **Staph saprophyticus**: 5-10% (young women)
• **Klebsiella, Proteus**: 5-10%
• **Enterococcus, Pseudomonas**: complicated UTI

**Resistance Patterns:**
• Know your local antibiogram
• TMP-SMX resistance varies widely (10-30%)
• FQ resistance increasing
• ESBL-producing organisms more common`,citation:[1,6],next:"uti-classification-decision",summary:"Send culture for complicated UTI, pyelo, men, pregnancy, catheter, treatment failure — not needed for simple cystitis",skippable:!0},{id:"uti-uncomplicated",type:"info",module:3,title:"Uncomplicated Cystitis",body:`**Uncomplicated cystitis** = lower UTI in non-pregnant premenopausal woman with no complicating factors. [1][2]

**Criteria (ALL must be met):**
• Female
• Non-pregnant
• No structural/functional urinary tract abnormalities
• No recent instrumentation
• Not immunocompromised
• Lower urinary tract symptoms only (no fever/flank pain)

**First-Line Treatment Options:**

**1. Nitrofurantoin** (PREFERRED)
• 100mg BID x 5 days
• Excellent E. coli coverage
• Low resistance rates
• Avoid if CrCl <30

**2. TMP-SMX**
• 1 DS tab BID x 3 days
• Use only if local resistance <20%
• Avoid if recent TMP-SMX use

**3. Fosfomycin**
• 3g single dose
• Slightly lower efficacy
• Good for compliance concerns

**4. Pivmecillinam** (Pivya — FDA-approved Apr 2024)
• 185mg PO TID x 3–7 days
• First-line per IDSA; minimal collateral damage to gut flora
• Useful when other first-line agents unsuitable (allergy, resistance)

**AVOID for uncomplicated cystitis:**
• Fluoroquinolones (reserve for complicated/pyelo)
• Beta-lactams other than pivmecillinam (lower cure rates)`,citation:[1,2],calculatorLinks:[{id:"crcl-cockcroft-gault",label:"CrCl Calculator"}],next:"uti-uncomplicated-treatment",summary:"Nitrofurantoin 100mg BID x5d preferred, TMP-SMX x3d if resistance <20%, fosfomycin single dose, pivmecillinam 185mg TID x3-7d — avoid FQ for cystitis"},{id:"uti-uncomplicated-treatment",type:"question",module:3,title:"Treatment Selection",body:"Which antibiotic do you want to prescribe?",options:[{label:"Nitrofurantoin",description:"First-line, low resistance",next:"uti-nitrofurantoin"},{label:"TMP-SMX",description:"If local resistance <20%",next:"uti-tmpsmx"},{label:"Fosfomycin",description:"Single dose option",next:"uti-disposition-uncomplicated"}],summary:"Select first-line agent: nitrofurantoin (lowest resistance), TMP-SMX (check local antibiogram), fosfomycin (single dose)"},{id:"uti-complicated",type:"info",module:3,title:"Complicated UTI",body:`**Complicated UTI** = UTI with factors increasing treatment failure or recurrence risk. [6][7]

**ALWAYS Complicated:**
• Male sex (all UTI in men are complicated)
• Pregnancy
• Structural abnormality
• Indwelling catheter
• Recent urologic procedure
• Renal transplant
• Immunocompromised

**Other Complicating Factors:**
• Diabetes mellitus
• Recent antibiotics
• Hospital-acquired
• Resistant organism history
• Renal insufficiency

**Workup for Complicated UTI:**
• Always send urine culture
• Consider imaging if:
  - No improvement in 48-72h
  - Suspected abscess
  - Suspected obstruction
• Labs: BMP (renal function)

**Treatment (7-14 days):**
• **Fluoroquinolone** (ciprofloxacin, levofloxacin)
• [TMP-SMX](#/drug/tmp-smx/pyelonephritis) (if susceptible)
• **Beta-lactam** (amoxicillin-clavulanate, cephalosporin)

**Men with UTI:**
• All are complicated by definition
• Treat 7 days minimum
• Consider prostatitis (treat 4-6 weeks)
• Urology referral if recurrent`,citation:[6,7],next:"uti-complicated-next",summary:"All male UTIs are complicated; always culture; FQ or TMP-SMX x7-14d; consider prostatitis if recurrent"},{id:"uti-complicated-next",type:"question",module:3,title:"Complicated UTI - Next Step",body:"What is the specific situation?",options:[{label:"Male UTI",description:"Consider prostatitis",next:"uti-male"},{label:"Catheter-Associated",description:"CAUTI management",next:"uti-cauti"},{label:"Standard Complicated",description:"Treat with FQ or culture-guided",next:"uti-fluoroquinolones"},{label:"Gas in the Kidney on CT",description:"Emphysematous pyelonephritis",next:"uti-epn",urgency:"critical"}],summary:"Route complicated UTI: male (consider prostatitis), catheter-associated (remove/change first), standard complicated"},{id:"uti-pyelonephritis",type:"info",module:3,title:"Pyelonephritis",body:`**Pyelonephritis** = upper urinary tract infection involving kidney parenchyma. [8][9]

**Clinical Features:**
• Fever (≥38°C / 100.4°F)
• Flank pain
• CVA tenderness
• Nausea/vomiting
• ± Cystitis symptoms

**Labs:**
• UA with culture (always)
• CBC (leukocytosis)
• BMP (creatinine)
• Blood cultures if septic

**Imaging:**
• NOT routine for uncomplicated pyelo
• CT if:
  - No improvement in 48-72h
  - Suspected obstruction (stone)
  - Diabetic ([emphysematous pyelo](#/node/uti-epn))
  - Immunocompromised
  - Suspected abscess

**Treatment Duration:**
• Outpatient: 5-7 days (FQ) or 10-14 days (TMP-SMX)
• Inpatient: 10-14 days total`,citation:[8,9],next:"uti-pyelo-disposition",summary:"Fever + flank pain + CVA tenderness — always culture; CT only if no improvement at 48-72h, DM, or suspected abscess"},{id:"uti-pyelo-disposition",type:"question",module:3,title:"Pyelonephritis Disposition",body:"Can this patient be treated as outpatient?",options:[{label:"Outpatient Treatment",description:"Tolerating PO, no sepsis, reliable follow-up",next:"uti-pyelo-outpatient"},{label:"Inpatient Treatment",description:"Septic, vomiting, pregnant, unreliable",next:"uti-pyelo-inpatient"},{label:"Gas in the Kidney on CT",description:"Emphysematous pyelonephritis",next:"uti-epn",urgency:"critical"}],summary:"Outpatient if tolerating PO, no sepsis, not pregnant, reliable follow-up — otherwise admit for IV antibiotics"},{id:"uti-pyelo-outpatient",type:"info",module:3,title:"Outpatient Pyelonephritis",body:`**Outpatient treatment criteria (ALL required):** [8][9]
• Able to tolerate PO intake
• No significant comorbidities
• No sepsis
• Not pregnant
• Reliable follow-up
• Home support

**First-Line Outpatient Regimens:**

**1. Fluoroquinolone (PREFERRED):**
• Ciprofloxacin 500mg BID x 7 days, OR
• Levofloxacin 750mg daily x 5 days

**2. TMP-SMX (if susceptible):**
• 1 DS tab BID x 14 days
• Give single dose ceftriaxone 1g IM first (covers while awaiting sensitivities)

**Alternative:**
• Ceftriaxone 1g IM x 1, then oral cephalosporin x 10-14 days

**⚠️ DO NOT use nitrofurantoin for pyelonephritis** - does not achieve adequate renal tissue levels

**Follow-Up:**
• Call/return if worsening or no improvement in 48-72h
• Repeat culture NOT needed if clinically improved
• PCP follow-up in 2-3 days`,citation:[8,9],next:"uti-disposition-pyelo",summary:"FQ x7d or TMP-SMX x14d with IM ceftriaxone bridge — do NOT use nitrofurantoin (no renal tissue levels)",safetyLevel:"warning"},{id:"uti-pyelo-inpatient",type:"info",module:3,title:"Inpatient Pyelonephritis",body:`**Admission Criteria:** [8][9]
• Unable to tolerate PO (vomiting)
• Sepsis or hemodynamic instability
• Pregnancy
• Complicated features (obstruction, abscess)
• Significant comorbidity (diabetes, immunocompromised)
• No reliable follow-up
• Failed outpatient therapy

**IV Antibiotic Options:**

**1. Fluoroquinolone:**
• Ciprofloxacin 400mg IV q12h, OR
• Levofloxacin 750mg IV daily

**2. Cephalosporin:**
• Ceftriaxone 1g IV daily

**3. Aminoglycoside-based:**
• Gentamicin 5mg/kg IV daily + Ampicillin 2g IV q4h
• For Enterococcus coverage or FQ allergy

**4. Carbapenem (severe/MDR):**
• Ertapenem 1g IV daily, OR
• Meropenem 1g IV q8h (Pseudomonas)

**Step-Down:**
• Convert to PO when:
  - Afebrile 24-48h
  - Tolerating PO
  - Clinically improving
• Complete 10-14 day total course

**If Not Improving:**
• CT to rule out obstruction/abscess
• Broaden antibiotics
• Consider resistant organism
• Urology consult if obstruction`,citation:[8,9],next:"uti-disposition-pyelo",summary:"Admit for IV FQ/ceftriaxone/gentamicin+ampicillin; step-down to PO when afebrile 24-48h and tolerating PO"},{id:"uti-epn",type:"info",module:3,title:"Emphysematous Pyelonephritis",body:`**Act now if sick**
• Resuscitate. Septic: antibiotics within 1 hour [25]. Give [Meropenem](#/drug/meropenem/sepsis) 1 g IV q8h: urosepsis needs ESBL cover [22][24]. Not septic: ceftriaxone 2 g IV daily [22][24]. No gentamicin and no empiric fluoroquinolone [21][22]. Adjust later doses to [kidney function](#/calculator/crcl-cockcroft-gault).
• Call urology and interventional radiology now for drainage [18][21]
• No stone or hydronephrosis is needed to drain [21]
• ICU for shock or organ failure that does not respond to medical treatment [19]

**Sick means any of** [17]
• Shock
• Low platelets
• Acute kidney injury
• Altered consciousness
• Class 3 or 4 with 2 or more of these: drainage plus antibiotics failed far more often (92% vs 15%). Have urology plan the next step now [17]

**Suspect it**
• Diabetic with UTI and worsening kidney function [27]
• Sepsis, or still febrile at 48 to 72 hours [24]
• Looks like any severe pyelonephritis [28]. Crepitus is uncommon (2 of 26 patients) [29]

**Image**
• CT without contrast shows the gas: do not wait for a creatinine to scan. Contrast adds detail on abscess and dead tissue if kidney function allows [23]
• Plain film and ultrasound miss many (accuracy about 53% and 68%) [19]
• Pregnant: ultrasound or MRI first [24]. Ultrasound can miss it, so go on to MRI or CT if still suspected [38]

**Evidence**
• Drainage rests on retrospective case series, with no trial. EAU 2026 and the IDSA 2025 guideline page give no treatment advice specific to this infection [19][24][26]`,citation:[17,18,19,21,22,23,24,25,26,27,28,29,38],options:[{label:"Sick: Drain and Treat",description:"Shock, low platelets, kidney injury or altered consciousness. No stone needed to drain",next:"uti-epn-treat",urgency:"critical"},{label:"CT Classes",description:"Huang and Tseng 1 to 4",next:"uti-epn-ct"},{label:"Gas Only in Bladder or Collecting System",description:"Emphysematous cystitis, pyelitis, other causes",next:"uti-gas-mimics"}],summary:"Gas in the kidney and sick: resuscitate, antibiotics within 1 hour, call urology and IR to drain now",safetyLevel:"critical"},{id:"uti-epn-ct",type:"info",module:3,title:"Emphysematous Pyelonephritis: CT Classes",body:`**Huang and Tseng**

| Class | CT shows | Usual treatment |
|---|---|---|
| 1 | Gas in the collecting system only | Antibiotics; drain if obstructed. The original series drained its survivors [17][35] |
| 2 | Gas in kidney tissue, none beyond the kidney | Antibiotics and drain [17]. Antibiotics alone only for a well patient with no obstruction, decided with urology [21][31] |
| 3A | Gas or abscess into the perinephric space | Antibiotics and drain. 2 or more risk factors: often fails [17] |
| 3B | Gas or abscess into the pararenal space | Antibiotics and drain, as for 3A [17] |
| 4 | Both kidneys, or a solitary kidney | Antibiotics and drain before any nephrectomy [31] |

• Perinephric: between the renal capsule and Gerota fascia. Pararenal: beyond the fascia or into nearby tissue such as psoas [28]
• Risk factors: low platelets, acute kidney injury, altered consciousness, shock [17]

**Wan** [30]
• Type I: tissue destruction with no fluid, or streaky or mottled gas. Died: 69% of type I in the original series, 32% pooled [19][30]
• Type II: renal or perirenal fluid with bubbly or loculated gas, or gas in the collecting system. Died: 18% of type II in the original series, 13% pooled [19][30]

**Mortality by Huang and Tseng class**
• Pooled: 5% for classes 1 and 2, 29.5% for classes 3 and 4 [19]
• Deaths for each single class are not reported in the pooled data [19]

**Transplant kidney**
• A separate 3-stage system applies. All stage 3 patients in one report had transplant nephrectomy. Call the transplant team [40]

[Image credits](#/info/uti-epn-credits)`,images:[{src:"images/adult-uti/ct-class2-right.jpg",alt:"Axial contrast CT with pockets of gas inside the right kidney",caption:"Class 2, right: gas inside the kidney tissue (arrow). Contrast CT; this patient also had renal tuberculosis. Image: El Alaoui A et al., Cureus 2025, CC BY 4.0.",sourceUrl:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12856362/",licenseUrl:"https://creativecommons.org/licenses/by/4.0/",belowDetails:!0},{src:"images/adult-uti/ct-class3a-right.jpg",alt:"Coronal and axial CT with gas in the right kidney tissue, spread beyond the kidney and gas in the renal pelvis",caption:"Class 3A, right: gas in the kidney tissue with spread beyond the kidney (arrows). Coronal above, axial below; the dotted arrow is gas in the renal pelvis. Image: Panda A et al., Abdom Radiol 2026, Fig. 13, CC BY 4.0, panels a and b stacked, panel b enlarged.",sourceUrl:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12830503/",licenseUrl:"https://creativecommons.org/licenses/by/4.0/",belowDetails:!0}],citation:[17,19,21,28,30,31,35,40],next:"uti-epn-treat",summary:"Class 1: collecting system. Class 2: kidney tissue. Class 3: beyond the kidney. Class 4: both or solitary."},{id:"uti-epn-treat",type:"info",module:3,title:"Emphysematous Pyelonephritis: Drainage, Antibiotics, Nephrectomy",body:`**Drainage**
• Percutaneous drain, CT guided and large bore; more than one if loculated [21]
• Critically ill: nephrostomy before ureteral stent [22]. The best route is not settled [21]
• Obstructed: relieve it with a stent or nephrostomy as well [39]
• Keep the drain until repeat CT shows resolution [21]
• Still febrile or unstable: repeat CT, drain again, change antibiotics [22]

**Antibiotics alone**
• Class 1 or 2 with no obstruction, and no shock, low platelets, altered consciousness or dialysis [31]
• Class 1 is disputed: antibiotics alone if not obstructed [35][36], but the original series drained its class 1 and 2 survivors [17]

**Antibiotic choice**
• Third or fourth generation cephalosporin, or carbapenem [21][22]
• Carbapenem if prior admission and antibiotics, emergency dialysis or DIC [22]
• No empiric fluoroquinolone (resistance over 20%) and no gentamicin, above all with kidney injury [21][22]
• Length not studied; one review advises 2 weeks [21]
• Control glucose with insulin [21]

**Nephrectomy**
• Not the first step: use it when drainage and medical treatment fail [19][21]
• Some differ: nephrectomy for 2 or more risk factors (Huang, as quoted in [32]), or emergency nephrectomy for shock with low platelets needing dialysis [33]
• After failed drainage, 7 of 8 survived nephrectomy in one series [17]; pooled, over 27% died [20]

• Deaths, pooled and all retrospective: antibiotics alone 10 to 50%, drain plus antibiotics 10 to 14%, emergency nephrectomy 25 to 33% [18][19][20]. The sickest often had surgery or antibiotics alone.

**Timing and disposition**
• No drainage time target exists for this infection. Surviving Sepsis 2026 suggests source control ideally within 6 hours (very low certainty) [25]
• Admit. ICU for shock or organ failure that does not respond to medical treatment [19]
• No urology or interventional radiology on site: transfer urgently [34]`,citation:[17,18,19,20,21,22,25,31,32,33,34,35,36,39],options:[{label:"Antibiotics: Sepsis, Resistance Possible",description:"Empiric regimen",next:"uti-resistant-sepsis"},{label:"Antibiotics: ESBL",description:"E. coli and Klebsiella",next:"uti-resistant-esbl"}],summary:"Sick: percutaneous drain plus antibiotics now; nephrectomy if drainage and medical treatment fail",safetyLevel:"critical"},{id:"uti-gas-mimics",type:"result",module:3,title:"Gas in the Bladder or Collecting System",body:`**Emphysematous cystitis** (gas in the bladder wall or bladder)
• Antibiotics, bladder catheter, glucose control [36][37]
• Surgery if that fails or the bladder perforates [36]
• Mortality about 7% to 10% [36][37]

**Emphysematous pyelitis** (gas in the collecting system only)
• Antibiotics alone if not obstructed [35]
• Obstructed: drain [39]
• Both kidneys or a solitary kidney counts as class 4 [17]
• Gas in kidney tissue is not pyelitis; it usually needs drainage or nephrectomy [35]

**Gas that is not infection**
• Recent surgery, biopsy, bladder catheter or nephrostomy [23]
• Air refluxed during instrumentation, or urinary diversion into bowel [23]
• Fistula to bowel [23][36]
• After tumor ablation or embolization [36]

[Gas in the kidney tissue: Emphysematous Pyelonephritis](#/node/uti-epn)`,recommendation:"Confirm the kidney tissue is spared. Bladder gas: antibiotics and catheter. Collecting system gas: antibiotics, and drain if obstructed.",confidence:"recommended",citation:[17,23,35,36,37,39],summary:"Emphysematous cystitis and pyelitis: antibiotics and drainage; exclude gas from instruments or fistula"},{id:"uti-nitrofurantoin",type:"info",module:4,title:"Nitrofurantoin",body:`**Nitrofurantoin - First-Line for Uncomplicated Cystitis** [1][2]

**Dosing:**
• Macrobid (monohydrate): 100mg BID x 5 days
• Macrodantin (macrocrystals): 50-100mg QID x 7 days
• **Macrobid preferred** (better GI tolerance)

**Advantages:**
• Excellent E. coli coverage
• Low resistance rates (<5%)
• Concentrated in urine
• Minimal collateral damage to gut flora

**Limitations:**
• **Do NOT use for pyelonephritis** (no renal tissue penetration)
• **Avoid if CrCl <30** (inadequate urine concentration)
• Not effective against Proteus, Pseudomonas, Serratia

**Side Effects:**
• GI upset (take with food)
• Headache
• Rare: pulmonary toxicity (chronic use)
• Rare: peripheral neuropathy

**Pregnancy:**
• Generally safe in 2nd/3rd trimester
• Avoid at term (theoretical hemolysis risk)
• Avoid in 1st trimester if alternatives available`,citation:[1,2],calculatorLinks:[{id:"crcl-cockcroft-gault",label:"CrCl Calculator"}],next:"uti-disposition-uncomplicated",summary:"Macrobid 100mg BID x5d — avoid if CrCl<30 or pyelonephritis; <5% E. coli resistance, minimal collateral damage"},{id:"uti-tmpsmx",type:"info",module:4,title:"TMP-SMX",body:`**TMP-SMX (Bactrim, Septra)** [1][2]

**Dosing:**
• 1 DS tablet (160/800mg) BID
• Uncomplicated cystitis: 3 days
• Pyelonephritis: 14 days
• Complicated UTI: 7-14 days

**Advantages:**
• Excellent tissue penetration
• Effective for pyelonephritis
• Inexpensive
• Once effective first-line

**Major Limitation: RESISTANCE**
• Use only if local resistance <20%
• Check your hospital antibiogram
• Many areas have 20-30% resistance

**Contraindications:**
• Sulfa allergy
• G6PD deficiency
• Pregnancy (1st trimester - teratogenic)
• Severe renal impairment

**Drug Interactions:**
• Warfarin (increased INR)
• Methotrexate (increased toxicity)
• ACE inhibitors (hyperkalemia)

**When to Use:**
• Local resistance <20%
• Culture confirms susceptibility
• Patient tolerates sulfa
• Not pregnant (1st trimester)`,citation:[1,2],next:"uti-disposition-uncomplicated",summary:"DS tab BID x3d for cystitis — only if local resistance <20%; avoid in pregnancy, sulfa allergy, G6PD deficiency"},{id:"uti-fluoroquinolones",type:"info",module:4,title:"Fluoroquinolones",body:`**Fluoroquinolones - Reserve for Complicated UTI / Pyelonephritis** [1][2]

**FDA Black Box Warning:**
• Tendon rupture/tendinitis
• Peripheral neuropathy
• CNS effects
• Reserve for when no alternatives

**Dosing:**
| Drug | Cystitis | Pyelonephritis |
|------|----------|----------------|
| Ciprofloxacin | 250mg BID x 3d | 500mg BID x 7d |
| Levofloxacin | 250mg daily x 3d | 750mg daily x 5d |

**When to Use:**
• Complicated UTI
• Pyelonephritis
• Male UTI
• Resistance/allergy to first-line agents
• Culture-confirmed susceptibility

**When NOT to Use:**
• Uncomplicated cystitis (unless no alternatives)
• Recent FQ use
• Known FQ resistance
• Pediatric/adolescent

**Resistance Concerns:**
• Increasing E. coli resistance (15-25%)
• Cross-resistance within class
• Promotes C. diff

**Special Populations:**
• Renal dosing required
• Avoid in pregnancy
• Caution in elderly (tendon rupture risk)`,citation:[1,2],next:"uti-disposition-complicated",summary:"Reserve FQ for complicated UTI/pyelo — FDA black box for tendon rupture, neuropathy, CNS effects; increasing resistance",safetyLevel:"warning"},{id:"uti-pregnancy",type:"info",module:5,title:"UTI in Pregnancy",body:`**Pregnancy makes ALL UTIs complicated:** [10]

**Key Principle: TREAT ASYMPTOMATIC BACTERIURIA (ASB)**
• ASB in pregnancy → 25-40% progress to pyelonephritis
• Pyelo in pregnancy → preterm labor, low birth weight
• Screen and treat ASB at first prenatal visit

**Safe Antibiotics in Pregnancy:**

**First-Line:**
• [Nitrofurantoin](#/drug/nitrofurantoin/pregnancy) 100mg BID x 5-7 days
  - Avoid at term (theoretical hemolysis)
  - Avoid in 1st trimester if alternatives
• [Cephalexin](#/drug/cephalexin/pediatric uti) 500mg QID x 7 days
• [Amoxicillin-Clavulanate](#/drug/amoxicillin-clavulanate/pediatric uti) 500mg TID x 7 days

**For Pyelonephritis:**
• **Admit for IV antibiotics**
• Ceftriaxone 1g IV daily
• Ampicillin + gentamicin

**AVOID in Pregnancy:**
• ❌ TMP-SMX (1st trimester - neural tube defects; 3rd trimester - kernicterus)
• ❌ Fluoroquinolones (cartilage damage)
• ❌ Tetracyclines

**Duration:**
• Cystitis: 7 days (longer than non-pregnant)
• Pyelonephritis: 10-14 days
• Consider suppressive therapy for recurrent UTI`,citation:[10],next:"uti-disposition-pregnant",summary:"TREAT ASB in pregnancy (25-40% → pyelo) — nitrofurantoin/cephalexin x7d; ADMIT ALL pregnant pyelo for IV abx",safetyLevel:"critical"},{id:"uti-elderly",type:"info",module:5,title:"UTI in Elderly",body:`**UTI in Elderly - Most Over-Diagnosed Condition:** [11]

**Key Principle: Asymptomatic bacteriuria is COMMON and should NOT be treated**

**ASB Prevalence:**
• Community-dwelling elderly: 15-50%
• Nursing home residents: 25-50%
• Catheterized: up to 100%

**DO NOT TREAT ASB (IDSA Guidelines):**
• Positive UA/culture WITHOUT symptoms ≠ UTI
• "Foul-smelling urine" alone is not a UTI
• "Cloudy urine" alone is not a UTI
• Non-specific symptoms (fatigue, weakness) are not UTI

**What IS Symptomatic UTI in Elderly:**
• Dysuria
• New frequency/urgency
• Fever without other source
• Suprapubic pain
• Gross hematuria
• New or worsening incontinence

**Altered Mental Status:**
• UTI causing delirium is OVER-DIAGNOSED
• Always look for other causes first
• UTI should be diagnosis of exclusion
• If treating, response to antibiotics should be rapid

**Treatment in Elderly:**
• Same antibiotics as younger adults
• Mind drug interactions
• Adjust for renal function
• Avoid FQ if possible (tendon risk)`,citation:[11],next:"uti-elderly-decision",summary:"Most over-diagnosed condition — foul/cloudy urine alone is NOT UTI; confusion alone is NOT UTI; do NOT treat ASB",safetyLevel:"warning"},{id:"uti-elderly-decision",type:"question",module:5,title:"Elderly - Assessment",body:"Does the elderly patient have true symptomatic UTI?",options:[{label:"Yes - True Symptoms",description:"Dysuria, frequency, fever + pyuria",next:"uti-complicated"},{label:"No - Likely ASB",description:"No symptoms, just positive UA",next:"uti-asb"}],summary:"True symptoms = dysuria, new frequency, fever without other source — positive UA alone without symptoms = ASB"},{id:"uti-asb",type:"result",module:5,title:"Asymptomatic Bacteriuria",body:`**Asymptomatic Bacteriuria (ASB):** [11]

**Definition:**
Significant bacterial growth in urine WITHOUT urinary symptoms

**TREAT ASB ONLY IN:**
• **Pregnancy** (screen and treat at first prenatal visit)
• **Before urologic procedures** that disrupt mucosa

**DO NOT TREAT ASB IN:**
• Elderly (regardless of living situation)
• Diabetics
• Catheterized patients
• Spinal cord injury
• Nursing home residents

**Evidence Against Treating ASB:**
• No reduction in symptomatic UTI
• No reduction in mortality
• Increases antibiotic resistance
• Increases adverse effects
• Increases C. diff risk

**Rationale:**
• ASB represents colonization, not infection
• Treatment selects for resistant organisms
• Bacteriuria often returns after treatment

**What to Do Instead:**
• Do not order UA if no symptoms
• Do not treat positive UA without symptoms
• Educate staff and families
• Remove unnecessary catheters`,recommendation:"Do NOT treat asymptomatic bacteriuria in this patient. No reduction in outcomes, increases resistance and adverse effects.",confidence:"recommended",citation:[11]},{id:"uti-cauti",type:"info",module:5,title:"Catheter-Associated UTI",body:`**Catheter-Associated UTI (CAUTI):** [12]

**Definition:**
Symptomatic UTI in patient with indwelling catheter or removed within 48h

**Symptoms of CAUTI (need ≥1):**
• Fever (no other source)
• New flank/suprapubic pain
• Costovertebral angle tenderness
• Altered mental status (if no other cause)
• New or worsening delirium

**⚠️ NOT CAUTI:**
• Positive culture alone (always positive if catheterized)
• Cloudy or foul-smelling urine
• Pyuria (universal in catheterized patients)

**Management:**

**1. REMOVE OR CHANGE CATHETER:**
• Remove if no longer needed (preferred)
• If still needed, change catheter before obtaining culture
• Biofilm on old catheter harbors resistant organisms

**2. Obtain Culture:**
• From new catheter if changed
• Or from freshly placed catheter

**3. Empiric Antibiotics:**
• FQ or cephalosporin (broader coverage)
• Tailor based on culture
• Duration: 7 days (10-14 if slow response)

**Prevention:**
• Remove catheters as soon as possible
• Alternatives: intermittent cath, condom cath
• Proper insertion technique
• Maintain closed drainage system`,citation:[12],next:"uti-disposition-complicated",summary:"REMOVE or change catheter first, culture from new catheter — positive culture alone is NOT CAUTI",safetyLevel:"warning"},{id:"uti-male",type:"info",module:5,title:"Male UTI",body:`**All UTI in Men Are Complicated:** [6][7]

**Reasons:**
• Anatomically longer urethra (UTI less common)
• When UTI occurs, often underlying cause
• Higher rate of treatment failure
• Prostatitis common

**Workup:**
• UA with culture (always)
• Consider prostate exam (tenderness = prostatitis)
• Consider STI testing (young, sexually active)
• Consider imaging if recurrent

**When to Consider Prostatitis:**
• Perineal or pelvic pain
• Voiding symptoms
• Tender prostate on exam
• Recurrent UTI

**Treatment:**

**Simple UTI in Men:**
• FQ or TMP-SMX x 7 days (minimum)
• Culture to guide therapy

**Prostatitis:**
• FQ x 4-6 weeks (tissue penetration)
• TMP-SMX x 4-6 weeks alternative
• Must have good prostate penetration

**Poor Prostate Penetration (avoid):**
• Nitrofurantoin
• Beta-lactams
• Aminoglycosides

**Referral:**
• Urology for recurrent UTI
• Evaluate for structural abnormality
• Consider PSA, post-void residual`,citation:[6,7],next:"uti-disposition-complicated",summary:"All male UTIs complicated — FQ/TMP-SMX x7d minimum; prostatitis = 4-6 weeks; avoid nitrofurantoin (no prostate penetration)"},{id:"uti-disposition-uncomplicated",type:"result",module:6,title:"Discharge - Uncomplicated UTI",body:`**Discharge Instructions for Uncomplicated Cystitis:** [1][2]

**Medications:**
• Nitrofurantoin 100mg BID x 5 days, OR
• TMP-SMX DS BID x 3 days, OR
• Fosfomycin 3g single dose

**Patient Instructions:**
• Take all antibiotics as prescribed
• Increase fluid intake
• Return if:
  - Fever develops
  - Flank pain develops
  - Symptoms worsen or don't improve in 48h
  - Vomiting (can't keep meds down)

**Follow-Up:**
• No routine follow-up needed if symptoms resolve
• PCP if symptoms persist after completing antibiotics
• Consider urology referral for ≥3 UTI/year

**Recurrent UTI Prevention:**
• Void after intercourse
• Adequate hydration
• Cranberry products (modest evidence)
• Consider prophylaxis if ≥3 UTI/year

**Test of Cure Culture:**
• NOT needed for uncomplicated cystitis
• Symptoms guide - if better, infection resolved`,recommendation:"Discharge with appropriate antibiotic (nitrofurantoin 5 days, TMP-SMX 3 days, or fosfomycin single dose). Return precautions for fever, flank pain, or worsening symptoms.",confidence:"recommended",citation:[1,2]},{id:"uti-disposition-complicated",type:"info",module:6,title:"Disposition - Complicated UTI",body:`**Complicated UTI Disposition:** [6][7]

**Outpatient Criteria (ALL required):**
• Stable vital signs
• Able to tolerate PO
• No sepsis
• Reliable follow-up
• Home support
• Not high-risk

**Outpatient Management:**
• FQ or TMP-SMX x 7-14 days
• Ensure culture sent
• Close follow-up in 48-72h
• Return precautions clearly explained

**Admission Criteria:**
• Sepsis or hemodynamic instability
• Unable to tolerate PO
• Significant comorbidity
• Failed outpatient therapy
• Obstruction or abscess suspected
• No reliable follow-up

**Follow-Up Plan:**
• PCP in 48-72h
• Culture results review
• Adjust antibiotics based on sensitivities
• Urology referral if:
  - Structural abnormality
  - Recurrent infections
  - Failed treatment

**Duration:**
• Simple complicated UTI: 7 days
• Prostatitis: 4-6 weeks
• With bacteremia: 10-14 days`,citation:[6,7],next:"uti-dispo-decision",summary:"Outpatient if stable, tolerating PO, reliable follow-up — admit if septic, vomiting, unreliable, or failed outpatient therapy"},{id:"uti-dispo-decision",type:"question",module:6,title:"Disposition Decision",body:"Based on clinical assessment, what is the disposition?",options:[{label:"Discharge Home",description:"Stable, tolerating PO, reliable follow-up",next:"uti-discharge-complicated"},{label:"Admit",description:"Septic, vomiting, unreliable, high-risk",next:"uti-admit"}],summary:"Discharge if stable with close follow-up for culture results; admit if septic or unable to tolerate PO"},{id:"uti-discharge-complicated",type:"result",module:6,title:"Discharge - Complicated UTI",body:`**Discharge with:**
• FQ (ciprofloxacin or levofloxacin) x 7 days, OR
• TMP-SMX x 7-14 days (if culture susceptible)

**Instructions:**
• Take all antibiotics
• Increase fluids
• Follow-up in 48-72h for culture results
• Return for: fever, worsening pain, vomiting, no improvement

**Culture Follow-Up:**
• Call patient with culture results
• Adjust antibiotics if resistant organism
• If not improving, may need admission`,recommendation:"Discharge with oral fluoroquinolone x 7 days or TMP-SMX x 7-14 days. Ensure culture sent. Follow-up in 48-72h.",confidence:"recommended",citation:[6,7]},{id:"uti-admit",type:"result",module:6,title:"Admission",body:`**Admit for:**
• IV antibiotics
• IV fluids
• Monitoring

**Initial IV Options:**
• Ceftriaxone 1g IV daily
• Ciprofloxacin 400mg IV q12h
• Levofloxacin 750mg IV daily

**Step-down to PO when:**
• Afebrile 24-48h
• Tolerating PO
• Clinically improved

**Complete total course:**
• 7-14 days depending on severity`,recommendation:"Admit for IV antibiotics. Start ceftriaxone 1g IV daily or fluoroquinolone IV. Step-down to PO when afebrile and tolerating oral intake.",confidence:"recommended",citation:[6,8]},{id:"uti-disposition-pyelo",type:"result",module:6,title:"Disposition - Pyelonephritis",body:`**Pyelonephritis Disposition:** [8][9]

**Outpatient Criteria:**
• Uncomplicated pyelonephritis
• Non-pregnant
• Able to tolerate PO fluids and medications
• No vomiting
• No sepsis
• Reliable follow-up within 24-48h
• Home support available

**Outpatient Regimen:**
• FQ x 5-7 days (ciprofloxacin or levofloxacin), OR
• TMP-SMX x 14 days (if susceptible, give ceftriaxone 1g IM first)
• Anti-emetic as needed
• Ensure culture sent

**Admission Criteria:**
• Pregnancy
• Sepsis
• Unable to tolerate PO
• Significant comorbidities
• Failed outpatient therapy
• Obstruction suspected
• Unreliable follow-up

**Red Flags Requiring Imaging:**
• No improvement in 48-72h
• Diabetes ([emphysematous pyelo](#/node/uti-epn))
• Known kidney stones
• History of urosepsis`,recommendation:"If outpatient: FQ x 5-7 days, anti-emetic, culture, 24-48h follow-up. If admission criteria met: IV antibiotics until afebrile 24-48h, then PO step-down.",confidence:"recommended",citation:[8,9]},{id:"uti-disposition-pregnant",type:"result",module:6,title:"Disposition - Pregnant",body:`**Pregnant UTI Disposition:** [10]

**Cystitis in Pregnancy:**
• Can treat outpatient if:
  - No fever
  - No vomiting
  - Able to tolerate PO
  - Reliable follow-up
• Nitrofurantoin or cephalexin x 7 days
• Follow-up culture recommended
• OB follow-up in 1 week

**Pyelonephritis in Pregnancy:**
• **ADMIT ALL CASES**
• IV antibiotics (ceftriaxone)
• Monitoring for preterm labor
• Fetal monitoring as appropriate for gestational age
• OB consultation

**After Treatment:**
• Test of cure culture
• Screening for recurrence
• Consider suppressive therapy if recurrent:
  - Nitrofurantoin 100mg daily
  - Cephalexin 250mg daily

**Red Flags in Pregnancy:**
• Preterm contractions
• Fever unresponsive to antibiotics
• Sepsis
• Renal function changes

**Communication:**
• Involve OB early
• Document fetal well-being
• Clear follow-up plan`,recommendation:"Cystitis: outpatient with nitrofurantoin or cephalexin x 7 days if stable. Pyelonephritis: ADMIT ALL pregnant patients for IV antibiotics and OB consultation.",confidence:"recommended",citation:[10]},{id:"uti-resistant-start",type:"info",module:7,title:"Resistant UTI Overview",body:`**When to Suspect Resistant UTI:** [13][14]

**High-Risk Factors:**
• Healthcare facility residence (SNF, LTAC)
• Recent hospitalization (within 90 days)
• Prior antibiotic exposure (strongest predictor)
• Indwelling urinary catheter or stent
• History of resistant organism (ESBL, MDR)
• Multiple prior UTIs
• Recent urologic procedure
• Immunosuppression

**Key Resistant Organisms:**
• **ESBL-E** - Extended-spectrum beta-lactamase producing E. coli/Klebsiella
• **DTR-Pseudomonas** - Difficult-to-treat resistant Pseudomonas
• **VRE** - Vancomycin-resistant Enterococcus
• **CRE** - Carbapenem-resistant Enterobacterales

**Critical Point:**
⚠️ **Piperacillin-tazobactam is NOT effective for ESBL** (12% vs 4% 30-day mortality compared to meropenem in bloodstream infections)`,citation:[13,14],next:"uti-resistant-pathway",summary:"SNF, prior abx, catheter, MDR history = suspect resistant organisms; pip-tazo NOT for ESBL (higher mortality)",safetyLevel:"warning"},{id:"uti-resistant-pathway",type:"question",module:7,title:"Resistant UTI Pathway",body:"What type of resistant organism is suspected or confirmed?",options:[{label:"Local Antibiogram",description:"Dell Seton ED resistance data",next:"uti-local-antibiogram"},{label:"Single-Dose Aminoglycoside",description:"No oral options, avoid admission",next:"uti-aminoglycoside-single"},{label:"ESBL-E (E. coli/Klebsiella)",description:"Most common resistant gram-negative",next:"uti-resistant-esbl"},{label:"DTR-Pseudomonas",description:"Catheter, hospital-acquired",next:"uti-resistant-pseudomonas"},{label:"VRE",description:"Vancomycin-resistant Enterococcus",next:"uti-resistant-vre"},{label:"Sepsis with Resistant UTI",description:"Empiric broad coverage needed",next:"uti-resistant-sepsis"}],summary:"Route by organism: local antibiogram, single-dose aminoglycoside, ESBL-E, DTR-Pseudomonas, VRE, or sepsis"},{id:"uti-resistant-esbl",type:"info",module:7,title:"ESBL-E Treatment",body:`**ESBL-Producing E. coli / Klebsiella Treatment:** [13][14]

**UNCOMPLICATED CYSTITIS (non-septic):**

**Preferred (in order):**
1. [Nitrofurantoin](#/drug/nitrofurantoin/uncomplicated cystitis) 100mg BID x 5 days (if susceptible)
2. [Fosfomycin](#/drug/fosfomycin/uncomplicated cystitis) 3g single dose (E. coli only)
3. [TMP-SMX](#/drug/tmp-smx/uncomplicated cystitis) DS BID x 3 days (if susceptible)

**Alternative:**
• Single-dose aminoglycoside (gentamicin 5mg/kg IV/IM once)
• Ciprofloxacin (if susceptible - reserve)

**PYELONEPHRITIS / COMPLICATED UTI:**

**Preferred:**
1. [Meropenem](#/drug/meropenem/sepsis) 1g IV q8h (7-10 days)
   - Extended infusion 2g over 3 hours q8h for severe
   - CrCl <50: 1g IV q12h
2. **Ertapenem** 1g IV q24h (7-10 days; 14 if bacteremic)
   - Lower cost, can give IM for outpatient
3. **Imipenem-cilastatin** 0.5-1g IV q6-8h

**Oral step-down (if susceptible):**
• Ciprofloxacin 500mg BID
• Levofloxacin 750mg daily
• TMP-SMX DS BID

**⚠️ DO NOT USE for ESBL:**
• Piperacillin-tazobactam (higher mortality)
• Fosfomycin for pyelo (poor renal penetration)
• Nitrofurantoin for pyelo`,citation:[13,14],next:"uti-resistant-dispo",summary:"ESBL cystitis: nitrofurantoin > fosfomycin > TMP-SMX; ESBL pyelo: meropenem 1g IV q8h (NOT pip-tazo)",safetyLevel:"warning"},{id:"uti-resistant-pseudomonas",type:"info",module:7,title:"DTR-Pseudomonas Treatment",body:`**Difficult-to-Treat Resistant Pseudomonas:** [13][14]

**Risk Factors:**
• Hospital-acquired infection
• Indwelling catheter
• Significant prior antibiotic exposure
• ICU stay
• Cystic fibrosis

**First-Line Agents:**
• **Ceftolozane-tazobactam** (preferred - reserve for DTR)
• **Ceftazidime-avibactam**
• **Imipenem-cilastatin-relebactam**
• **Cefiderocol** (novel siderophore cephalosporin)

**Alternative Agents:**
• **Tobramycin** 5mg/kg IV once daily (7-10 days)
  - Concentrates in renal tissue
  - Preferred over gentamicin for Pseudomonas
  - Requires TDM in severe illness
• **Amikacin** 15mg/kg IV once daily
  - Alternative if tobramycin-resistant
  - Monitor for nephrotoxicity

**Note:** Gentamicin has intrinsic gaps against Pseudomonas - prefer tobramycin/amikacin

**Duration:** 7-10 days for pyelonephritis; longer if bacteremic`,citation:[13,14],next:"uti-resistant-dispo",summary:"DTR-Pseudomonas: ceftolozane-tazobactam preferred; tobramycin 5mg/kg daily x7-10d alternative; NOT gentamicin"},{id:"uti-resistant-vre",type:"info",module:7,title:"VRE Treatment",body:`**Vancomycin-Resistant Enterococcus (VRE) UTI:** [15]

**Important:** VRE colonization ≠ infection. Only treat symptomatic UTI.

**VRE CYSTITIS (lower UTI):**
• [Fosfomycin](#/drug/fosfomycin/uncomplicated cystitis) 3g PO q48h x 3 doses
• [Nitrofurantoin](#/drug/nitrofurantoin/uncomplicated cystitis) 100mg BID x 5-7 days (if susceptible)
• [Doxycycline](#/drug/doxycycline/syphilis) 100mg BID (if susceptible - poor urinary excretion)

**VRE PYELONEPHRITIS / BACTEREMIA:**
• [Linezolid](#/drug/linezolid/mrsa sepsis) 600mg IV/PO q12h (7-10 days)
  - Excellent oral bioavailability
  - Monitor CBC (thrombocytopenia)
• [Daptomycin](#/drug/daptomycin/mrsa bacteremia) (if susceptible, higher doses for UTI)
• High-dose ampicillin/sulbactam (if ampicillin-susceptible)

**Key Points:**
• Remove/replace indwelling catheter if present
• Do NOT treat asymptomatic bacteriuria with VRE
• Linezolid = workhorse for VRE upper tract
• Consult ID for complex cases

**Duration:**
• Cystitis: 5-7 days
• Pyelonephritis: 7-10 days
• Bacteremia: 10-14 days`,citation:[15],next:"uti-resistant-dispo",summary:"VRE cystitis: fosfomycin 3g q48h x3 doses; VRE pyelo: linezolid 600mg q12h; do NOT treat VRE colonization"},{id:"uti-resistant-sepsis",type:"info",module:7,title:"Sepsis with Resistant UTI",body:`**Urosepsis with Suspected Resistant Organism:** [13][14]

**Empiric Therapy (before culture results):**

**Standard Approach:**
• [Vancomycin](#/drug/vancomycin/sepsis) 15-20mg/kg IV q8-12h
  PLUS
• [Meropenem](#/drug/meropenem/sepsis) 1g IV q8h
  (or extended infusion 2g over 3 hours q8h for critical illness)

**Rationale:** Covers gram-positive + broad gram-negative + ESBL. **Vancomycin does not cover VRE**: use [linezolid](#/node/uti-resistant-vre)

**If Pseudomonas Concern (catheter, hospital-acquired):**
• Add **tobramycin** 5mg/kg IV x1 or switch to [Cefepime](#/drug/cefepime/sepsis) 2g IV q8h + vanco

**De-escalation:**
• Once sensitivities available, narrow based on culture
• See organism-specific nodes for targeted therapy

**Sepsis Bundle:**
• Lactate
• Blood cultures x 2
• Broad-spectrum antibiotics within 1 hour
• Fluid resuscitation (30mL/kg crystalloid)
• Vasopressors if hypotensive despite fluids

**Imaging:**
• CT abdomen/pelvis if concern for abscess or obstruction
• Especially if diabetic ([emphysematous pyelonephritis](#/node/uti-epn))`,citation:[13,14],next:"uti-resistant-escalation",calculatorLinks:[{id:"adult-uti",kind:"tree",node:"uti-epn",label:"Gas in the Kidney on CT"}],summary:"Urosepsis empiric: vancomycin + meropenem; add tobramycin if Pseudomonas concern; de-escalate when cultures back",safetyLevel:"critical"},{id:"uti-resistant-escalation",type:"info",module:7,title:"When to Consult ID",body:`**Escalate to Infectious Disease Consult:** [13]

**Do NOT hesitate to consult for:**

**1. Multidrug-resistant organism without clear options:**
• ESBL or Pseudomonas requiring admission, unclear which agent
• VRE with borderline susceptibilities
• CRE (carbapenem-resistant)

**2. Sepsis with resistant organisms:**
• Urosepsis with known ESBL, CRE, or MDR Pseudomonas
• Uncertain appropriateness of empiric coverage

**3. Clinical failure:**
• No improvement after 48-72 hours despite appropriate therapy
• Recurrent UTIs in short interval
• Suppurative complications (abscess, [emphysematous pyelo](#/node/uti-epn))

**4. Complicated scenarios:**
• Renal transplant recipient
• Immunosuppressed patient
• Pregnancy with resistant organism
• Need for long-term suppressive therapy

**5. Bacteremia:**
• Any positive blood culture from urinary source
• Septic shock from UTI

**Local Antibiogram:**
• Request ED-stratified antibiogram from microbiology
• Resistance rates vary by patient population (SNF vs community)`,citation:[13],next:"uti-resistant-dispo",summary:"Consult ID for: MDR without clear options, sepsis with resistant organism, clinical failure at 48-72h, bacteremia"},{id:"uti-aminoglycoside-single",type:"info",module:7,title:"Single-Dose Aminoglycoside",body:`**Single-Dose Aminoglycoside Therapy for UTI:** [16]

**When to Use:**
• No susceptible oral options available
• Avoid inpatient admission
• Adherence concerns (~60% nonadherence in GU infections)
• ESBL or MDR organism with aminoglycoside susceptibility

**Pharmacology Rationale:**
• Achieves urinary concentrations up to **100× plasma levels** within 1 hour
• Maintains therapeutic urinary levels **≥72 hours** after single dose
• **No increased AKI risk** with one-time dosing (multiple studies)

**Weight Selection:**
• **>120% IBW** → Use Adjusted Body Weight
• **≤120% IBW** → Use Actual Body Weight

**Dosing (Single Dose IV/IM):**

**Gentamicin: 5 mg/kg**
• Round doses >200mg to nearest 40mg
• EHR has automatic calculator

**Tobramycin: 5 mg/kg**
• Consider local AST profile (may have better Pseudomonas coverage)
• Round doses >200mg to nearest 40mg

**Amikacin: 15 mg/kg**
• Use ONLY if resistance to gentamicin AND tobramycin
• Round doses >200mg to nearest 50mg

**Example (70kg patient):**
• Gentamicin: 350mg IV/IM x1
• Tobramycin: 350mg IV/IM x1
• Amikacin: 1050mg (round to 1000mg) IV x1

**Discharge Instructions:**
• Infection treated with single IV/IM antibiotic
• No oral antibiotics needed
• Return if: fever, worsening pain, not improving by 72h
• Follow-up culture results in 48-72h`,citation:[16],next:"uti-resistant-dispo",summary:"Single-dose gentamicin/tobramycin 5mg/kg or amikacin 15mg/kg — maintains urinary levels 72h, no AKI risk, avoids admission"},{id:"uti-local-antibiogram",type:"info",module:7,title:"Local Antibiogram (Dell Seton)",body:`**Dell Seton ED Antibiogram 2024-2025:** [16]

**E. coli (Urine) Susceptibilities:**
| Antibiotic | E. coli | ESBL |
|------------|---------|------|
| Ampicillin | 48% | — |
| Augmentin | 79% | 65% |
| Cefazolin | 94% | — |
| Ceftriaxone | 99% | — |
| Ciprofloxacin | 79% | 17% |
| TMP-SMX | 70% | 35% |
| **Nitrofurantoin** | **95%** | **93%** |

**MRSA (SSTI) Susceptibilities:**
| Antibiotic | MSSA | MRSA |
|------------|------|------|
| Oxacillin | 100% | — |
| Clindamycin | 84% | 77% |
| TMP-SMX | 71% | 71% |
| **Minocycline** | 91% | **88%** |
| Doxycycline | 87% | 78% |

**Key Takeaways:**

**1. Uncomplicated UTI:**
• Nitrofurantoin 95% (first-line)
• Cipro/TMP-SMX ~70-79% — consider alternatives

**2. ESBL UTI:**
• Nitrofurantoin 93% — only oral option for uncomplicated
• Carbapenems for complicated/pyelo

**3. MRSA SSTI:**
• Minocycline 88% — best oral option
• Minocycline 200mg x1 (ED), then 100mg BID x5-10d

**4. Resistant UTI Without Oral Options:**
• Single-dose aminoglycoside (see protocol)`,citation:[16],next:"uti-resistant-pathway",summary:"Dell Seton: nitrofurantoin 95% E.coli (first-line), ESBL 93%; cipro/TMP-SMX only ~70-79%; MRSA: minocycline 88%"},{id:"uti-resistant-dispo",type:"result",module:7,title:"Resistant UTI Disposition",body:`**Disposition for Resistant UTI:**

**ADMIT if:**
• Sepsis or hemodynamic instability
• Unable to tolerate PO
• Requires IV-only antibiotic (no oral option)
• Significant comorbidities
• Unreliable follow-up
• Bacteremia suspected/confirmed

**OUTPATIENT if (all required):**
• Stable vital signs
• Tolerating PO
• Oral antibiotic option available (based on susceptibilities)
• Reliable 48-72h follow-up
• Culture sent, will call with results

**Outpatient Options (if susceptible):**
• Oral fluoroquinolone (ciprofloxacin, levofloxacin)
• TMP-SMX DS
• Fosfomycin (cystitis only)
• Linezolid PO (for VRE)

**Follow-Up:**
• Call patient with culture results in 48-72h
• Adjust antibiotics based on sensitivities
• If not improving, may need admission
• Urology referral for structural issues
• Consider ID follow-up for recurrent MDR`,recommendation:"Admit if septic, vomiting, IV-only antibiotic needed, or bacteremic. Outpatient with close follow-up if stable with oral options. Always send culture for resistant UTI.",confidence:"recommended",citation:[13,14]}],b=["Initial Assessment","Diagnosis & UA Interpretation","UTI Classification","Antibiotic Selection","Special Populations","Disposition","Resistant UTI"],c=49,d=[{text:"All men = complicated UTI",nodeId:"uti-male"},{text:"Pyuria absent → unlikely UTI",nodeId:"uti-no-pyuria"},{text:"Nitrofurantoin: avoid if pyelo",nodeId:"uti-nitrofurantoin"},{text:"FQ: reserve for complicated",nodeId:"uti-fluoroquinolones"},{text:"Pregnant: treat ASB",nodeId:"uti-pregnancy"},{text:"Catheter: remove/change if possible",nodeId:"uti-cauti"},{text:"Pyelo: IV abx if toxic/vomiting",nodeId:"uti-pyelo-inpatient"},{text:"Gas in the kidney and sick: urology and IR to drain now",nodeId:"uti-epn"},{text:"Elderly: ASB common, don't overtreat",nodeId:"uti-elderly"},{text:"ESBL: NO pip-tazo (use carbapenems)",nodeId:"uti-resistant-esbl"},{text:"VRE: linezolid for upper tract",nodeId:"uti-resistant-vre"},{text:"Resistant sepsis: vanco + meropenem",nodeId:"uti-resistant-sepsis"},{text:"Single-dose aminoglycoside: avoid admission for resistant UTI",nodeId:"uti-aminoglycoside-single"},{text:"Dell Seton: nitrofurantoin 95%, cipro 79%, TMP-SMX 70%",nodeId:"uti-local-antibiogram"}],e=[{num:1,text:"Gupta K et al. IDSA Guidelines for Acute Uncomplicated Cystitis and Pyelonephritis. Clin Infect Dis 2011;52(5):e103-e120."},{num:2,text:"UpToDate: Acute simple cystitis in women: Treatment. uptodate.com"},{num:3,text:"Bent S et al. Does this woman have an acute uncomplicated UTI? JAMA 2002;287(20):2701-2710."},{num:4,text:"Hooton TM. Uncomplicated Urinary Tract Infection. N Engl J Med 2012;366(11):1028-1037."},{num:5,text:"Grigoryan L et al. Diagnosis and Management of UTI in the Emergency Department. Am J Emerg Med 2014;32(9):972-976."},{num:6,text:"Wagenlehner FM et al. Complicated Urinary Tract Infections. Nat Rev Dis Primers 2016;2:16038."},{num:7,text:"IDSA/AUA Guidelines on Recurrent Uncomplicated UTI 2024. idsociety.org"},{num:8,text:"Johnson JR, Russo TA. Acute Pyelonephritis in Adults. N Engl J Med 2018;378(1):48-59."},{num:9,text:"Colgan R et al. Diagnosis and Treatment of Acute Pyelonephritis in Women. Am Fam Physician 2011;84(5):519-526."},{num:10,text:"Smaill FM, Vazquez JC. Antibiotics for asymptomatic bacteriuria in pregnancy. Cochrane Database Syst Rev 2015."},{num:11,text:"Nicolle LE et al. Clinical Practice Guideline for the Management of Asymptomatic Bacteriuria: 2019 Update by IDSA. Clin Infect Dis 2019;68(10):e83-e110."},{num:12,text:"Hooton TM et al. Diagnosis, Prevention, and Treatment of Catheter-Associated UTI. Clin Infect Dis 2010;50(5):625-663."},{num:13,text:"Tamma PD et al. IDSA 2024 Guidance on the Treatment of Antimicrobial Resistant Gram-Negative Infections. Clin Infect Dis 2024."},{num:14,text:"Tamma PD et al. IDSA 2023 Guidance on ESBL-Producing Enterobacterales, CRE, and DTR-P. aeruginosa. Clin Infect Dis 2023;77(4):572-582."},{num:15,text:"Heintz BH et al. Treatment of VRE Urinary Tract Infections. Ann Pharmacother 2010;44(12):1930-1939."},{num:16,text:"Dell Seton ED Antibiogram 2024-2025. Randle K, Kim H. Ascension Rx Pharmacy."},{num:17,text:"Huang JJ, Tseng CC. Emphysematous pyelonephritis: clinicoradiological classification, management, prognosis, and pathogenesis. Arch Intern Med 2000;160(6):797-805. Abstract read. https://pubmed.ncbi.nlm.nih.gov/10737279/"},{num:18,text:"Somani BK et al. Is percutaneous drainage the new gold standard in the management of emphysematous pyelonephritis? Evidence from a systematic review. J Urol 2008;179(5):1844-1849. Abstract read. https://pubmed.ncbi.nlm.nih.gov/18353396/"},{num:19,text:"Aboumarzouk OM et al. Emphysematous pyelonephritis: time for a management plan with an evidence-based approach. Arab J Urol 2014;12(2):106-115. https://pmc.ncbi.nlm.nih.gov/articles/PMC4434438/"},{num:20,text:"Desai R, Batura D. A systematic review and meta-analysis of risk factors and treatment choices in emphysematous pyelonephritis. Int Urol Nephrol 2022;54:717. Abstract read. https://pubmed.ncbi.nlm.nih.gov/35103928/"},{num:21,text:"Wu SY et al. Emphysematous pyelonephritis: classification, management, and prognosis. Tzu Chi Med J 2022;34(3):297. https://pmc.ncbi.nlm.nih.gov/articles/PMC9333110/"},{num:22,text:"Lu YC et al. Recommended initial antimicrobial therapy for emphysematous pyelonephritis. Medicine 2016;95(21):e3573. https://pmc.ncbi.nlm.nih.gov/articles/PMC4902344/"},{num:23,text:"Sureka B, Thukral BB. Emphysematous infections of the urinary tract: a radiological perspective. Indian J Nephrol 2012;22(5):395. https://pmc.ncbi.nlm.nih.gov/articles/PMC3544067/"},{num:24,text:"EAU Guidelines on Urological Infections, limited update March 2026. https://d56bochluxqnz.cloudfront.net/documents/full-guideline/EAU-Guidelines-on-Urological-Infections-2026.pdf"},{num:25,text:"Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock, adult, 2026 (society web page read). https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026"},{num:26,text:"IDSA Complicated Urinary Tract Infections Guideline 2025 (web page read). https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/"},{num:27,text:"Mokabberi R, Ravakhah K. Emphysematous urinary tract infections: diagnosis, treatment and survival. Am J Med Sci 2007;333(2):111-116. Abstract read. https://pubmed.ncbi.nlm.nih.gov/17301591/"},{num:28,text:"Newcomer JB et al. Percutaneous drainage for non-operative management of emphysematous pyelonephritis. J Clin Imaging Sci 2022;12:59. https://pmc.ncbi.nlm.nih.gov/articles/PMC9805613/"},{num:29,text:"Misgar RA et al. Emphysematous pyelonephritis: a 10-year experience with 26 cases. Indian J Endocrinol Metab 2016;20(4):475. https://pmc.ncbi.nlm.nih.gov/articles/PMC4911836/"},{num:30,text:"Wan YL et al. Acute gas-producing bacterial renal infection: correlation between imaging findings and clinical outcome. Radiology 1996;198(2):433-438. Abstract read. https://pubmed.ncbi.nlm.nih.gov/8596845/"},{num:31,text:"El-Nahas AR et al. Kidney preservation protocol for management of emphysematous pyelonephritis. Arab J Urol 2011;9:185. https://pmc.ncbi.nlm.nih.gov/articles/PMC4150599/"},{num:32,text:"Fukunaga S et al. Indications for percutaneous drainage in patients with Huang class 3B emphysematous pyelonephritis: case report and literature review. Intern Med 2023;62:2871. https://pmc.ncbi.nlm.nih.gov/articles/PMC10602843/"},{num:33,text:"Rahoui M et al. Predictive factors for failure of conservative management in patients with emphysematous pyelonephritis. Ann Med Surg 2022;78:103930. Abstract read. https://pubmed.ncbi.nlm.nih.gov/35734716/"},{num:34,text:"Ananthapadmanabhan S et al. Severe emphysematous pyelonephritis managed with staged percutaneous drainage. Urol Case Rep 2025;60:103033. https://pmc.ncbi.nlm.nih.gov/articles/PMC11999346/"},{num:35,text:"Kua CH, Abdul Aziz YF. Air in the kidney: between emphysematous pyelitis and pyelonephritis. Biomed Imaging Interv J 2008;4(4):e24. https://pmc.ncbi.nlm.nih.gov/articles/PMC3097740/"},{num:36,text:"Panda A et al. Emphysematous conditions of the abdomen and pelvis: pearls and pitfalls. Abdom Radiol 2026;51:483. https://pmc.ncbi.nlm.nih.gov/articles/PMC12830503/"},{num:37,text:"Schicho A et al. Emphysematous cystitis: mortality, risk factors, and pathogens of a rare disease. Clin Pract 2017;7(2):930. https://pmc.ncbi.nlm.nih.gov/articles/PMC5432942/"},{num:38,text:"Kijima H et al. Emphysematous pyelonephritis at 29 weeks of gestation: a case report and review. Cureus 2024;16:e74943. https://pmc.ncbi.nlm.nih.gov/articles/PMC11693407/"},{num:39,text:"Trujillo-Santamaria H et al. A novel mortality risk score for emphysematous pyelonephritis. Curr Urol 2024;18:55. https://pmc.ncbi.nlm.nih.gov/articles/PMC10946659/"},{num:40,text:"Transplant kidney staging of Al-Geizawi 2010, read as quoted in: https://pmc.ncbi.nlm.nih.gov/articles/PMC9812942/"}];export{c as ADULT_UTI_NODE_COUNT,a as ADULT_UTI_NODES,b as ADULT_UTI_MODULE_LABELS,d as ADULT_UTI_CRITICAL_ACTIONS,e as ADULT_UTI_CITATIONS};
