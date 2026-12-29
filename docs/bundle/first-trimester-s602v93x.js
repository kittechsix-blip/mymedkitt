import"./shared-qab3xfew.js";var a=[{text:"Pregnancy test in ALL reproductive-age women with abd pain/bleeding",nodeId:"ft-start"},{text:"Unstable patient: assume ruptured ectopic until proven otherwise",nodeId:"ft-unstable-ectopic"},{text:"Type and screen, activate MTP if hemorrhage",nodeId:"ft-unstable-ectopic"},{text:"STAT transvaginal ultrasound for all pregnant patients with bleeding",nodeId:"ft-stable-branch"},{text:"Quantitative hCG + ultrasound to localize pregnancy",nodeId:"ft-us-eval"},{text:"Confirm intrauterine nonviability before miscarriage medication or evacuation; hCG alone is insufficient",nodeId:"ft-loss-diagnostic-gate"},{text:"Rh-negative pregnancy loss: use the <12-week ACOG shared-decision pathway; RhIg remains indicated for ≥12 weeks; ectopic pregnancy follows a separate protocol",nodeId:"ft-rh-rhogam"}],b=[{id:"ft-start",type:"info",module:1,title:"First Trimester Emergencies",body:`[First Trimester Emergency Steps](#/info/ft-summary) — quick reference.

ED approach to pregnancy-related emergencies in the **first trimester** (<14 weeks).

Common presentations:
• **Vaginal bleeding** — miscarriage (7-27%), ectopic pregnancy (2%)
• **Nausea/vomiting** — NVP (85%), hyperemesis gravidarum (3%)
• **Dysuria/flank pain** — UTI, asymptomatic bacteriuria, pyelonephritis
• **Abdominal pain** — appendicitis, ovarian torsion, ectopic

**Step 1: Pregnancy test** in ALL reproductive-age women with abdominal pain or vaginal bleeding. [1]`,citation:[1,2],next:"ft-stability",summary:"Pregnancy test ALL reproductive-age women with abdominal pain or vaginal bleeding",safetyLevel:"warning"},{id:"ft-stability",type:"question",module:1,title:"Hemodynamic Assessment",body:`Assess for hemodynamic instability:
• Hypotension (SBP <90)
• Tachycardia (HR >100)
• Altered mental status
• Signs of peritonitis

**Paradoxical bradycardia** may occur with hemoperitoneum due to vagal stimulation from peritoneal blood irritation. [3]`,citation:[1,3],options:[{label:"Hemodynamically unstable",next:"ft-unstable-ectopic",urgency:"critical"},{label:"Hemodynamically stable",next:"ft-stable-branch"}],summary:"Paradoxical bradycardia may occur with hemoperitoneum — do not be reassured by normal HR",safetyLevel:"warning"},{id:"ft-unstable-ectopic",type:"info",module:1,title:"Unstable — Assume Ruptured Ectopic",body:`**Unstable first trimester patient = ruptured ectopic until proven otherwise.** [1]

**Immediate actions:**
• 2 large-bore IVs, aggressive fluid resuscitation
• Type & crossmatch, activate MTP if needed
• **Bedside FAST exam** — free intraperitoneal fluid?
• **Bedside pelvic ultrasound** — IUP present?

**If free fluid + no IUP → ruptured ectopic:**
• O-negative blood transfusion
• **Emergent OB consult for surgical intervention**
• Do NOT delay for beta-hCG or formal imaging

94% of all ectopic pregnancy-related deaths are from hemorrhagic shock due to rupture. [2]

Rupture can occur at **very low beta-hCG levels**. Beta-hCG <1500 mIU/mL carries 2× higher risk of ectopic. [4]`,citation:[1,2,4],next:"ft-ectopic-surgical",summary:"Unstable first trimester = ruptured ectopic until proven otherwise — emergent OB, do NOT delay",safetyLevel:"critical"},{id:"ft-stable-branch",type:"question",module:1,title:"Chief Complaint",body:`Determine the primary presentation to guide workup.

All stable patients need:
• Urine pregnancy test (if not done)
• Focused obstetric history — **gravida/parity (TPAL)**, prior ectopic, assisted reproductive technology
• Focused physical exam including pelvic if indicated

Severe vomiting, a uterus large for dates or a very high hCG: think mole, [Molar Pregnancy](#/tree/molar-pregnancy). [52]`,citation:[1,52],options:[{label:"Vaginal bleeding or pelvic pain",description:"Evaluate for ectopic vs miscarriage",next:"ft-us-eval"},{label:"Nausea and vomiting",description:"NVP vs hyperemesis gravidarum",next:"ft-nvp-assess"},{label:"Dysuria, flank pain, or fever",description:"UTI, pyelonephritis evaluation",next:"ft-uti-eval"},{label:"Right lower quadrant pain",description:"Appendicitis evaluation in pregnancy",next:"ft-appendicitis"}],summary:"Determine chief complaint: vaginal bleeding/pain, nausea/vomiting, dysuria, or RLQ pain"},{id:"ft-us-eval",type:"question",module:2,title:"Ultrasound & Beta-hCG",body:`**Bedside or formal transvaginal ultrasound** + quantitative beta-hCG.

Emergency physicians have **99.96% negative predictive value** for ectopic when IUP identified on bedside US. [5]

[Ectopic Pregnancy Sites & Risk Factors](#/info/ft-ectopic-risk)

[High-Risk Ultrasound Findings for Ectopic](#/info/ft-us-ectopic-signs) — diagnostic clues when no IUP seen.

**Risk factors:** prior ectopic, PID/STI history, salpingitis, IUD in situ, smoking (>1 pack/day OR 4), assisted reproductive technology.

Nearly **half of patients** with ectopic will have NO risk factors. [1]

Cystic tissue in the uterus or a very high hCG: think mole, [Molar Pregnancy](#/tree/molar-pregnancy). [52]

Related: [IVF Complications](#/tree/ivf).`,citation:[1,5,6,52],images:[{src:"images/first-trimester/ectopic-sites.png",alt:"Model of the uterus, tube and ovary with ectopic implantation sites marked, each with its patient count, and a table showing tubal sites as 97.72 percent",caption:"Ectopic pregnancy implantation sites — 97.72% tubal (Breen, 1970).",uncapped:!0}],options:[{label:"Definitive IUP on ultrasound",description:"Gestational sac with yolk sac or embryo in uterus",next:"ft-iup-confirmed"},{label:"No definitive IUP; location unknown",description:"PUL requires follow-up regardless of the initial hCG",next:"ft-pul"},{label:"No IUP — beta-hCG above discriminatory zone",description:"Higher hCG without IUP: prompt specialist review, not automatic treatment",next:"ft-no-iup-high"},{label:"High-risk US findings for ectopic",description:"Adnexal mass, tubal ring sign, or free fluid without IUP",next:"ft-us-high-risk",urgency:"urgent"},{label:"Definitive ectopic on ultrasound",description:"Extrauterine yolk sac or embryo identified",next:"ft-ectopic-confirmed",urgency:"urgent"}],summary:"TVUS establishes location and viability; hCG alone cannot diagnose ectopic or pregnancy loss"},{id:"ft-us-high-risk",type:"info",module:2,title:"High-Risk US Findings for Ectopic",body:`**Ultrasound findings highly suggestive of ectopic pregnancy** (even without definitive extrauterine embryo):

**Adnexal findings:**
• **Tubal ring sign** (88% specific) — hyperechoic ring around extrauterine gestational sac, separate from ovary [38]
• **Adnexal mass** separate from ovary — especially if tender on transvaginal probe pressure ("probe tenderness")
• **Complex adnexal mass** with cystic and solid components
• **Blob sign** — inhomogeneous adnexal mass without clear ring

**Free fluid:**
• **Echogenic free fluid** in cul-de-sac — suggests hemoperitoneum (blood clots), NOT simple ascites [39]
• **Moderate-large free fluid** without IUP — assume ruptured ectopic until proven otherwise
• **FAST exam positive** in unstable patient = OR

**Uterine findings suggestive of NO IUP:**
• **Pseudosac** — intrauterine fluid collection WITHOUT double decidual sign or yolk sac. Seen in 10-20% of ectopic pregnancies. [40]
• **Trilaminar endometrium** — normal endometrial stripe pattern without gestational sac

**Combined findings increase specificity:**
• Adnexal mass + free fluid + no IUP → **PPV 97%** for ectopic [41]
• Even small amounts of free fluid with adnexal mass significantly raise ectopic probability

**Management:** These findings warrant urgent OB consultation even if beta-hCG is low. Do not discharge without definitive plan.`,citation:[38,39,40,41],next:"ft-ectopic-confirmed",summary:"Tubal ring, adnexal mass, echogenic free fluid, pseudosac — urgent OB consult even with low hCG",safetyLevel:"warning"},{id:"ft-iup-confirmed",type:"question",module:2,title:"Intrauterine Pregnancy Confirmed",body:`A gestational sac containing a yolk sac or embryo in the uterus establishes an IUP. An empty fluid collection alone is insufficient. [45,46]

An IUP does not exclude a concurrent ectopic pregnancy. Consider heterotopic pregnancy with assisted reproduction, disproportionate unilateral pain, an adnexal mass or free fluid. [7,46]

Bleeding, absent cardiac activity or a concerning prior scan should enter the diagnostic criteria pathway, including patients without bleeding.`,citation:[7,45,46],summary:"Intrauterine Pregnancy Confirmed",options:[{label:"Bleeding or concern about viability",next:"ft-loss-diagnostic-gate"},{label:"No viability concern; other complaint",next:"ft-nonob-branch"}],safetyLevel:"warning"},{id:"ft-pul",type:"info",module:2,title:"Pregnancy of Unknown Location: Follow Until Resolved",body:`A positive pregnancy test with neither a definitive IUP nor an ectopic on TVUS is **pregnancy of unknown location (PUL)**, regardless of hCG level. Possibilities include an early IUP, ectopic pregnancy or resolving pregnancy. [8,46]

Repeat quantitative hCG approximately 48 hours later and arrange repeat TVUS according to symptoms, initial imaging and the trend. A single value or a reassuring rise cannot establish location. Falling hCG does not exclude ectopic or rupture. [10,46,47]

**Symptoms take priority over the trend.** Do not give miscarriage medication or methotrexate solely because hCG rises slowly, declines or exceeds a discriminatory threshold without an IUP. Specialist-directed diagnostic pathways may be needed. [8,46]

[Interpret the hCG trend](#/info/ft-loss-hcg)`,citation:[8,10,46,47],summary:"Pregnancy of Unknown Location: Follow Until Resolved",next:"ft-dispo-pul",safetyLevel:"warning"},{id:"ft-no-iup-high",type:"info",module:2,title:"No IUP at Higher hCG: Urgent Diagnostic Review",body:`No IUP with hCG ≥3500 mIU/mL raises concern, but **does not by itself prove ectopic pregnancy or a failed IUP**. The discriminatory level is a conservative aid, not a treatment threshold. [8,45]

Review scan quality, dating and symptoms with OB; obtain expert TVUS and serial hCG as appropriate. If stable and unresolved, follow the PUL pathway. Do not automatically route to methotrexate or evacuation. [8,46]

[Quantitative hCG: limits and next steps](#/info/ft-loss-hcg)

No intrauterine pregnancy with hCG over 100,000, or cystic tissue in the uterus: think mole as well as ectopic. Do not send her out on a pregnancy-of-unknown-location plan. Get OB and a formal ultrasound now. [Molar Pregnancy](#/tree/molar-pregnancy). [52]`,citation:[8,45,46,52],summary:"No IUP at Higher hCG: Urgent Diagnostic Review",next:"ft-pul",safetyLevel:"warning"},{id:"ft-ectopic-confirmed",type:"question",module:2,title:"Ectopic Pregnancy — Management",body:`Confirmed or highly suspected ectopic pregnancy.

**All management in consultation with OB.**

Determine if patient is a candidate for medical vs surgical management.`,citation:[1,11],options:[{label:"Stable — medical management candidate",description:"Hemodynamically stable, reliable for follow-up",next:"ft-ectopic-medical"},{label:"Unstable or medical therapy contraindicated",description:"Hemodynamic instability, high beta-hCG, or contraindications to methotrexate",next:"ft-ectopic-surgical",urgency:"critical"}],summary:"Confirmed ectopic — determine medical (methotrexate) vs surgical management with OB"},{id:"ft-ectopic-medical",type:"result",module:2,title:"Methotrexate for Ectopic Pregnancy",body:`[Methotrexate](#/drug/methotrexate/ectopic pregnancy) — single-dose IM regimen in consultation with OB.

**Candidates (all must apply):**
• Hemodynamically stable
• No fetal cardiac activity (FCA has OR 9.1 for failure) [12]
• Beta-hCG <5000 mIU/mL (>5000 has OR 5.45 for failure) [11]
• Reliable for follow-up
• No contraindications to methotrexate

**Absolute contraindications to methotrexate:**
• Immunodeficiency
• Cytopenia (anemia, leukopenia, thrombocytopenia)
• Active pulmonary disease
• Active peptic ulcer disease
• Hepatic or renal dysfunction
• Breastfeeding [13]

**Follow-up:** Serial beta-hCG at day 4 and day 7 post-injection. Expect decline. If inadequate decline, repeat dose or surgical intervention.`,recommendation:"Medical management with IM [methotrexate](#/drug/methotrexate/ectopic) in consultation with OB. Requires reliable follow-up for serial beta-hCG monitoring.",confidence:"recommended",citation:[11,12,13],treatment:{firstLine:{drug:"Methotrexate",dose:"50 mg/m² BSA",route:"IM",frequency:"Single dose",duration:"One-time",notes:"Requires baseline CBC, BMP, LFTs. Single-dose protocol preferred. Repeat dose at day 7 if beta-hCG decline <15%."},alternative:{drug:"Methotrexate (two-dose protocol)",dose:"50 mg/m² BSA",route:"IM",frequency:"Day 0 and Day 4",duration:"Two doses",notes:"Consider if beta-hCG 5000-10000 or large ectopic mass. Check beta-hCG on day 4 and 7."},monitoring:"Serial beta-hCG on day 4 and day 7. Expect 15% decline between day 4 and 7. Weekly beta-hCG until undetectable. Avoid NSAIDs, folic acid, intercourse, and alcohol during treatment."},summary:"Methotrexate 50mg/m2 IM if stable, no fetal cardiac activity, hCG <5000, reliable follow-up"},{id:"ft-ectopic-surgical",type:"result",module:2,title:"Surgical Management — Ectopic",body:`**Emergent OB consult for surgical intervention.**

**Indications:**
• Hemodynamic instability / ruptured ectopic
• Contraindications to methotrexate
• Beta-hCG >5000 mIU/mL
• Fetal cardiac activity present
• Failed medical management
• Unreliable for follow-up

**Procedures (OB to determine):**
• **Salpingostomy** — removes ectopic, preserves tube (consider if contralateral tube damaged)
• **Salpingectomy** — removes entire tube with ectopic (preferred in most cases)

For ruptured ectopic: **emergent laparotomy**. Do not delay for additional workup.`,recommendation:"Emergent OB surgical consultation. Salpingostomy or salpingectomy. Laparotomy for ruptured ectopic with hemoperitoneum.",confidence:"definitive",citation:[1,13],summary:"Emergent salpingectomy for ruptured ectopic or unstable patient — do NOT delay for workup",safetyLevel:"critical"},{id:"ft-miscarriage-type",type:"question",module:3,title:"Classify the Confirmed Pregnancy Loss",body:`**First confirm diagnosis, then classify what remains.** Cervical findings support assessment but do not substitute for reliable ultrasound and pregnancy localization. [42,45,46]

**Missed loss:** nonviable intrauterine embryo or anembryonic gestation remains; cervix usually closed, bleeding may be absent.
**Incomplete loss:** some tissue passed, some remains; bleeding/cramping continue, cervix may be open.
**Complete loss:** all tissue passed from a previously documented IUP and symptoms improve. An empty uterus without prior IUP remains PUL.
**Inevitable miscarriage:** bleeding with cervical dilation; urgent OB assessment, particularly if cardiac activity persists or diagnosis is uncertain. [42,46]

[Compare diagnoses and treatment options](#/info/ft-loss-options)

A mole often looks like a miscarriage on ultrasound: [Molar Pregnancy](#/tree/molar-pregnancy). [52]`,citation:[42,45,46,52],summary:"Classify the Confirmed Pregnancy Loss",options:[{label:"Missed or incomplete loss; stable",next:"ft-nonviable-mgmt"},{label:"Complete loss after documented IUP",next:"ft-complete"},{label:"Heavy bleeding, instability or severe symptoms",next:"ft-loss-urgent",urgency:"critical"},{label:"Fever, uterine tenderness or purulent discharge",next:"ft-septic",urgency:"critical"},{label:"Diagnosis or viability remains uncertain",next:"ft-loss-diagnostic-gate"}]},{id:"ft-threatened",type:"result",module:3,title:"Threatened Miscarriage: IUP With Cardiac Activity",body:`Bleeding with an IUP showing cardiac activity and a closed cervix is threatened miscarriage, **not confirmed pregnancy loss**. Do not offer miscarriage evacuation or abortifacient medication for this diagnosis. Prognosis depends on bleeding severity and ultrasound findings; avoid a universal low-risk percentage. [15,42]

Arrange obstetric follow-up and return precautions. Bed rest has not shown benefit. New severe pain, syncope or heavy bleeding needs reassessment even with an IUP. [42,46]

NICE recommends discussing vaginal micronized progesterone for bleeding with a scan-confirmed IUP and a previous miscarriage; this is a distinct obstetric pathway, not treatment of confirmed loss. [46]

For Rh-negative patients with ongoing-pregnancy bleeding, use the appropriate obstetric protocol; ACOG’s <12-week loss/abortion update should not be automatically applied to threatened bleeding.

Collection beside the sac: [Subchorionic hematoma](#/tree/placental-disorders/node/plac-sch)`,citation:[15,42,46],summary:"Threatened Miscarriage: IUP With Cardiac Activity",recommendation:"Arrange obstetric follow-up for an ongoing pregnancy, with urgent reassessment for worsening symptoms. Do not use confirmed-loss medications or discharge instructions.",confidence:"recommended"},{id:"ft-complete",type:"info",module:3,title:"Complete Miscarriage: Confirm Resolution",body:`Tissue passage, improving symptoms and an empty uterus **after a previously documented IUP** support completed miscarriage. No routine evacuation is needed when clinically well. Endometrial thickness alone is not an indication for surgery. [42,46]

Without prior definitive IUP, an empty uterus must remain PUL until resolved. Persistent pain, heavy bleeding or a positive follow-up test requires reassessment for retained tissue, ectopic or another diagnosis. [46]

[Recovery and confirmation](#/info/ft-loss-recovery)`,citation:[42,46],summary:"Complete loss requires prior localization; empty uterus alone is not proof of completed miscarriage",next:"ft-rh-rhogam"},{id:"ft-nonviable-mgmt",type:"question",module:3,title:"Confirmed Loss: Choose Management With the Patient",body:`For a stable patient with **confirmed intrauterine nonviability**, expectant care, medication and uterine aspiration are reasonable choices. Long-term fertility outcomes are similar. [42]

**Favor a procedure/monitored care** for hemorrhage, infection, clinically significant anemia, a bleeding disorder/anticoagulation, important comorbidity, failed treatment or inability to access urgent follow-up. Assess severity rather than applying an unsupported universal hemoglobin cutoff. [42,46]

Patient preference matters: waiting at home, more predictable medication timing, or rapid completion with aspiration. Provide a rescue plan with every option. [42,46]

[Compare benefits, risks and success](#/info/ft-loss-options)`,citation:[42,46],summary:"Confirmed Loss: Choose Management With the Patient",options:[{label:"Expectant care",next:"ft-expectant",description:"Unpredictable timing; initial reassessment in 7–14 days"},{label:"Medication",next:"ft-loss-medication-type",description:"Regimen differs for missed versus incomplete loss"},{label:"Uterine aspiration / suction D&C",next:"ft-surgical-miscarriage",description:"Most rapid and predictable completion"},{label:"Unstable, infected or actively hemorrhaging",next:"ft-loss-urgent",urgency:"critical"}]},{id:"ft-expectant",type:"info",module:3,title:"Expectant Care: Time, Follow-up and Rescue",body:`**What is the chance waiting will not work?**

Across the ACOG estimate, about **20 in 100 have not completed with expectant care despite up to 8 weeks**. That is not the rate of emergency surgery. [42]

At 2 weeks in an observational cohort, noncompletion was approximately **16% for incomplete loss, 41% for missed loss and 48% for anembryonic loss**. Time and diagnosis matter. [51]

If stable at the 7–14-day review, discuss more time, medication or aspiration. Hemorrhage, infection or uncontrolled symptoms require urgent reassessment, not continued waiting. [46]

[Chances & Risks: study context and counseling](#/info/ft-loss-counseling) · [Normal versus abnormal course](#/info/ft-loss-expectant)`,citation:[42,46,51],next:"ft-loss-reassessment"},{id:"ft-medical-miscarriage",type:"info",module:3,title:"Missed Loss: Mifepristone Plus Misoprostol",body:`Use the linked [mifepristone](#/drug/mifepristone/early pregnancy loss) and [misoprostol](#/drug/misoprostol/missed miscarriage) regimens. The ACOG-supported combination uses mifepristone followed **24 hours** later by vaginal misoprostol; NICE uses **48 hours**. Follow one documented protocol. Misoprostol-only is an alternative when mifepristone is unavailable or unsuitable. [42,46]

In the Schreiber trial of missed/anembryonic loss, success after one misoprostol dose at the first follow-up with no further intervention through 30 days was **84% with pretreatment versus 67% without**; aspiration occurred in **9% versus 24%**. These are specific trial outcomes, not universal failure rates. [48]

Expect cramps, bleeding, nausea/diarrhea and transient chills. Provide analgesia, antiemetic access and written safety instructions. [42,46]

[Chances & Risks: side-effect rates and serious events](#/info/ft-loss-counseling) · [Contraindications and follow-up](#/info/ft-loss-medication)`,citation:[42,46,48,50],next:"ft-loss-reassessment"},{id:"ft-surgical-miscarriage",type:"info",module:3,title:"Uterine Aspiration / Suction D&C",body:`**Rapid, predictable completion, approaching 99% success.** Offer for patient preference or failed conservative treatment; urgent evacuation is usually needed for significant hemorrhage or infection. [42]

Manual or electric vacuum aspiration may be performed with local anesthesia in an appropriate outpatient setting; operating-room suction evacuation with sedation/anesthesia is another option. Routine sharp curettage after suction is not needed. [42,46]

Discuss pain, bleeding, infection, retained tissue/repeat procedure, rare uterine perforation or cervical injury, anesthesia risks and rare clinically significant adhesions. Use procedural antibiotic prophylaxis per OB protocol. [42,49]

[Procedure choices, benefits and recovery](#/info/ft-loss-procedure)`,citation:[42,46,49],summary:"Vacuum aspiration / suction D&C is most predictable; individualize setting and anesthesia",next:"ft-loss-reassessment"},{id:"ft-septic",type:"result",module:3,title:"Septic Abortion",body:`**Intrauterine infection** in the setting of miscarriage or therapeutic abortion.

**Presentation:** fever, uterine tenderness, purulent cervical discharge.

**EMERGENT management:**
• Large-bore IV access, fluid resuscitation
• Blood cultures
• Broad-spectrum IV antibiotics (gentamicin + clindamycin + ampicillin)
• **Emergent OB consult for surgical evacuation**
• May progress rapidly to sepsis/septic shock

Do not delay surgical evacuation for antibiotic therapy to take effect.

See [Pregnancy & Postpartum Infection](#/tree/peripartum-infection)`,recommendation:"Emergent OB consult. IV broad-spectrum antibiotics and surgical evacuation. ICU admission if septic.",confidence:"definitive",citation:[1],treatment:{firstLine:{drug:"Gentamicin + Clindamycin + Ampicillin (triple therapy)",dose:"Gentamicin 5 mg/kg IV + Clindamycin 900 mg IV + Ampicillin 2 g IV",route:"IV",frequency:"Gentamicin q24h, Clindamycin q8h, Ampicillin q6h",duration:"Until afebrile 48 hours post-surgical evacuation",notes:"Start immediately. Do not delay surgical evacuation for antibiotics to take effect."},alternative:{drug:"Piperacillin-tazobactam",dose:"3.375 g IV",route:"IV",frequency:"Every 6 hours",duration:"Until afebrile 48 hours post-surgical evacuation",notes:"Alternative if triple therapy components unavailable."},monitoring:"Continuous vitals monitoring. Lactate, CBC, BMP q6-8h. Blood cultures before antibiotics. ICU admission if septic shock (vasopressors required)."},summary:"Septic abortion: emergent broad-spectrum IV antibiotics AND surgical evacuation — do NOT delay",safetyLevel:"critical"},{id:"ft-rh-rhogam",type:"info",module:3,title:"Rh Status & Anti-D Immune Globulin",body:`**Rh(D)-negative and unsensitized patients:** apply the clinical scenario and current local OB policy.

**Pregnancy loss or abortion <12 weeks:** ACOG 2024 suggests that routine Rh testing and RhIg prophylaxis can be forgone, including with uterine aspiration; RhIg may still be offered after shared decision-making. SMFM remains more cautious and supports testing/RhIg when feasible.

**Do not use the <12-week pathway for:**
• Ectopic pregnancy
• Abdominal trauma or other events with meaningful fetomaternal hemorrhage risk

For these situations, discuss/administer RhIg with OB according to local policy. **At ≥12 weeks after pregnancy loss or abortion, RhIg is recommended.**

**If indicated:**
• [Rh(D) Immune Globulin](#/drug/rh-immune-globulin/first trimester) 50 mcg IM within 72 hours when a first-trimester dose is appropriate
• If 50 mcg is unavailable, 300 mcg can be substituted

For isolated threatened bleeding with a viable pregnancy, follow local OB guidance because the 2024 ACOG update specifically addresses abortion and pregnancy loss.`,citation:[20,43,44],next:"ft-dispo-miscarriage",treatment:{firstLine:{drug:"Rh(D) Immune Globulin (RhoGAM)",dose:"50 mcg (250 IU)",route:"IM",frequency:"Single dose",duration:"When indicated, within 72 hours of the qualifying event",notes:"Use when indicated after considering gestational age and clinical scenario. Only for Rh(D)-negative, unsensitized patients. Confirm negative antibody screen before administration."},alternative:{drug:"Rh(D) Immune Globulin (standard dose)",dose:"300 mcg (1500 IU)",route:"IM",frequency:"Single dose",duration:"One-time, within 72 hours",notes:"Use if 50 mcg dose unavailable. Standard dose provides adequate coverage for first trimester."},monitoring:"Document Rh status, antibody screen, gestational age, clinical scenario, and shared decision/local OB rationale. Ensure OB aware for repeat dosing at 28 weeks if pregnancy continues."},summary:"RhIg is not routine for pregnancy loss/abortion <12 weeks under ACOG 2024, but remains recommended at ≥12 weeks and relevant for ectopic pregnancy or other higher-risk events",safetyLevel:"warning"},{id:"ft-loss-diagnostic-gate",type:"question",module:3,title:"Confirm Location and Nonviability Before Treatment",body:`**One quantitative hCG + a questionable ultrasound is NOT enough.** Do not choose confirmed loss until a reliable diagnostic criterion is documented. [42,45,46]

**SRU: ANY ONE of these findings on adequate transvaginal ultrasound establishes nonviability:**

1. **CRL ≥7 mm** with **no cardiac activity**.
2. **Mean sac diameter ≥25 mm** with **no embryo**.
3. Prior sac **with a yolk sac**: **≥11 days later**, no embryo with cardiac activity.
4. Prior sac **without a yolk sac**: **≥14 days later**, no embryo with cardiac activity. [45]

These are alternatives, not four requirements. A clearly diagnostic single TVUS can meet SRU criteria without serial hCG. **If images, measurements or scan dates are uncertain, do not declare loss.** NICE adds second opinion and/or repeat TVUS ≥7 days at the size thresholds. [42,46]

CRL <7 mm without heartbeat, an empty sac <25 mm, LMP dates or abnormal hCG trends alone do not establish loss. [45,46]

[Definitions, examples and patient discussion](#/info/ft-loss-diagnosis) · [hCG limitations](#/info/ft-loss-hcg)`,citation:[42,45,46],options:[{label:"Confirmed IUP and nonviability established",next:"ft-miscarriage-type"},{label:"IUP with cardiac activity and bleeding",next:"ft-threatened"},{label:"Intrauterine findings, viability uncertain",next:"ft-loss-uncertain"},{label:"Location unknown or no previously documented IUP",next:"ft-pul"}],safetyLevel:"warning"},{id:"ft-loss-uncertain",type:"result",module:3,title:"Pregnancy of Uncertain Viability",body:`**Avoid irreversible treatment while viability remains uncertain.** Arrange expert TVUS review and repeat imaging, usually in 7–10 days; the definitive time-based SRU criteria still require ≥11 days after a yolk sac or ≥14 days after an empty gestational sac. Further imaging may be needed. Transabdominal uncertainty requires a longer interval, generally ≥14 days. [42,45,46]

CRL <7 mm without cardiac activity, MSD 16–24 mm without an embryo, slow cardiac rate or a subchorionic hematoma are concerning, not independently diagnostic. LMP alone is insufficient. [42,45]

Worsening pain, syncope or bleeding changes urgency immediately. [46]

[Diagnostic checklist](#/info/ft-loss-diagnosis)`,citation:[42,45,46],summary:"Pregnancy of Uncertain Viability",recommendation:"Arrange a documented repeat-TVUS appointment and urgent return access. No routine mifepristone, misoprostol or evacuation for presumed loss until diagnosis is secure.",confidence:"recommended",safetyLevel:"warning"},{id:"ft-loss-urgent",type:"result",module:3,title:"Hemorrhage or Infection: Urgent OB Management",body:`**Do not discharge into an expectant or medication pathway.** Resuscitate, obtain CBC and type/crossmatch, assess for ectopic/hemoperitoneum, and obtain urgent OB involvement. Transfuse and activate hemorrhage protocols as clinically indicated. [42,46]

Significant bleeding or instability with retained intrauterine tissue generally requires urgent uterine evacuation. If septic, start broad-spectrum IV antibiotics and arrange source control. If location is unknown, uterine evacuation alone does not treat a ruptured ectopic. [42,46]

[Escalation checklist](#/info/ft-loss-stop)`,citation:[42,46],summary:"Hemorrhage or Infection: Urgent OB Management",recommendation:"Urgent OB assessment and monitored treatment. Stabilize hemorrhage or sepsis and determine the source before selecting the procedure.",confidence:"recommended",safetyLevel:"critical"},{id:"ft-loss-medication-type",type:"question",module:3,title:"Medication: Missed or Incomplete Loss?",body:`**Confirm the subtype and contraindications before prescribing.** Neither regimen treats ectopic pregnancy. Hemorrhage, sepsis or an unsafe outpatient setting requires a different plan. [42,46]

Mifepristone improves outcomes for retained missed/anembryonic loss. NICE does not recommend mifepristone for incomplete miscarriage, where misoprostol alone is effective. [46,48]

[Medication precautions](#/info/ft-loss-medication)`,citation:[42,46,48],summary:"Medication: Missed or Incomplete Loss?",options:[{label:"Missed / anembryonic loss",next:"ft-medical-miscarriage"},{label:"Incomplete miscarriage",next:"ft-medical-incomplete"},{label:"Medication unsafe or patient prefers procedure",next:"ft-surgical-miscarriage"}]},{id:"ft-medical-incomplete",type:"info",module:3,title:"Incomplete Loss: Misoprostol Alone",body:`Partial tissue passage with retained tissue is **incomplete miscarriage**. Stable patients may choose continued observation, medication or aspiration. [42,46]

NICE recommends [misoprostol](#/drug/misoprostol/incomplete miscarriage) alone and **does not recommend mifepristone** for this subtype. Use the dedicated incomplete-loss regimen rather than automatically applying the missed-loss combination. [46]

Active hemorrhage, infection, significant anemia or inability to follow up favors urgent specialist management. Endometrial thickness alone should not trigger evacuation in an otherwise well patient. [42]

[Medication course and escalation](#/info/ft-loss-medication)`,citation:[42,46],summary:"Incomplete Loss: Misoprostol Alone",next:"ft-loss-reassessment"},{id:"ft-loss-reassessment",type:"info",module:3,title:"Confirm Completion and Explain Recovery",body:`**Arrange a named follow-up plan before discharge.** Medication commonly requires TVUS at 7–14 days; serial hCG can be used when ultrasound is unavailable under an appropriate follow-up protocol. Expectant care needs review at 7–14 days if not clearly completed. [42,46]

A persistent sac or ongoing symptoms warrants discussion of further observation, another indicated medication dose or aspiration. **A thick endometrial stripe alone in an asymptomatic patient does not mandate D&C.** [42]

A urine pregnancy test at 3 weeks is part of NICE follow-up; a positive result or persistent bleeding/pain needs clinical review. Do not wait for that test if symptoms worsen. [46]

[Recovery timeline](#/info/ft-loss-recovery) · [Urgent return signs](#/info/ft-loss-stop)`,citation:[42,46],summary:"Confirm Completion and Explain Recovery",next:"ft-rh-rhogam"},{id:"ft-nvp-assess",type:"question",module:4,title:"NVP Severity Assessment",body:`**Nausea and vomiting of pregnancy (NVP)** affects 85% of pregnant women. **Hyperemesis gravidarum** (3%) is the most severe form.

NVP is a **diagnosis of exclusion** — rule out other causes first.

NVP is actually **protective** against pregnancy loss (nausea HR 0.44; nausea + vomiting HR 0.20). [21]

[NVP Stepwise Treatment Pathway](#/info/ft-nvp-pathway)

**Assess:** Can the patient tolerate oral medications?`,citation:[21,22],options:[{label:"Mild — tolerating oral intake",description:"Start with oral therapies",next:"ft-nvp-oral"},{label:"Moderate to severe — unable to tolerate PO",description:"Requires IV rehydration and parenteral antiemetics",next:"ft-nvp-iv",urgency:"urgent"}],summary:"NVP affects 85% — assess if tolerating PO. Hyperemesis gravidarum (3%) needs IV rehydration"},{id:"ft-nvp-oral",type:"question",module:4,title:"Oral NVP Therapy — Stepwise",body:`**First-line (ACOG Level A):** [22]
• [Pyridoxine (B6)](#/drug/pyridoxine/nvp) 10-25 mg PO TID
• OR [Pyridoxine](#/drug/pyridoxine/nvp) + [Doxylamine](#/drug/doxylamine/nvp) 12.5 mg PO TID

**Non-pharmacologic adjuncts:**
• **Ginger capsules** 250 mg PO QID
• **P6 acupressure** wristband (reduced nausea, vomiting, ketonuria in RCT) [23]
• Convert prenatal vitamin to **folic acid only** (reduces nausea trigger)

Pyridoxine + doxylamine is **superior** to pyridoxine alone. [22]

Did first-line therapy improve symptoms?`,citation:[22,23],options:[{label:"Symptoms improved",description:"Discharge with prescriptions",next:"ft-dispo-nvp"},{label:"Persistent symptoms",description:"Escalate to second-line oral agents",next:"ft-nvp-oral-step2"}],summary:"First-line: pyridoxine 10-25mg TID + doxylamine 12.5mg TID — superior to B6 alone"},{id:"ft-nvp-oral-step2",type:"question",module:4,title:"Second-Line Oral Antiemetics",body:`Add one of the following to [pyridoxine](#/drug/pyridoxine/NVP) ± [doxylamine](#/drug/doxylamine/NVP):

• [Dimenhydrinate](#/drug/dimenhydrinate/nvp) 50 mg PO QID (max 200 mg/day if also taking doxylamine)
• [Diphenhydramine](#/drug/diphenhydramine/nvp) 50 mg PO QID
• [Prochlorperazine](#/drug/prochlorperazine/nvp) 25 mg PR q12h
• [Promethazine](#/drug/promethazine/nvp) 12.5 mg PO or PR q6h

No high-quality evidence supports one specific agent over another. [24]

Did second-line therapy improve symptoms?`,citation:[22,24],options:[{label:"Symptoms improved",description:"Discharge with prescriptions",next:"ft-dispo-nvp"},{label:"Persistent symptoms — needs IV therapy",description:"Escalate to IV antiemetics and hydration",next:"ft-nvp-iv",urgency:"urgent"}],summary:"Add dimenhydrinate, diphenhydramine, prochlorperazine, or promethazine to first-line therapy",skippable:!0},{id:"ft-nvp-iv",type:"question",module:4,title:"IV Therapy for NVP / Hyperemesis",body:`**IV fluid resuscitation:**
• **D5NS** preferred over NS (slightly decreased nausea at 8-16h) [25]
• Consider adding [Thiamine](#/drug/thiamine/hyperemesis) 100 mg IV if protracted vomiting (prevents Wernicke encephalopathy before glucose administration) [22]. Never delay dextrose for hypoglycemia.

**Lab workup:** BMP (electrolytes, renal function), LFTs, urinalysis (ketonuria)

**IV antiemetics — choose one:**
• [Metoclopramide](#/drug/metoclopramide/nvp) 10 mg IV q8h — reasonable first choice, no fetal malformation risk
• [Ondansetron](#/drug/ondansetron/nvp) 8 mg IV over 15 min q12h — effective but possible small risk of fetal cardiac abnormalities [26]
• [Dimenhydrinate](#/drug/dimenhydrinate/nvp iv) 50 mg IV in 50 mL NS over 20 min q6h
• [Promethazine](#/drug/promethazine/nvp iv) 12.5 mg IV q6h

**Ondansetron:** Exhaust other options first given possible fetal cardiac risk. [26]

Did IV therapy improve symptoms?`,citation:[22,25,26],options:[{label:"Symptoms improved — tolerating PO",description:"Discharge with oral antiemetic prescriptions",next:"ft-dispo-nvp"},{label:"Refractory — hyperemesis gravidarum",description:"Admit for continued IV therapy",next:"ft-hg-admit",urgency:"urgent"}],summary:"IV fluids with dextrose (check thiamine first), ondansetron 4mg IV, metoclopramide if refractory",safetyLevel:"warning"},{id:"ft-hg-admit",type:"result",module:4,title:"Hyperemesis Gravidarum — Admit",body:`**Hyperemesis gravidarum** — loss of ≥5% prepregnancy body weight with persistent nausea, vomiting, and ketonuria.

**OB consultation and admission for:**
• Continued IV rehydration (D5NS at 125 mL/hr)
• Electrolyte monitoring and repletion
• [Thiamine](#/drug/thiamine/hyperemesis) 100 mg IV daily (prevent Wernicke encephalopathy)
• Parenteral antiemetic regimen
• Nutritional assessment

One quarter of women with severe NVP have considered pregnancy termination due to symptoms. [21]`,recommendation:"OB consult. Admit for IV rehydration, [thiamine](#/drug/thiamine/NVP], parenteral antiemetics, and electrolyte monitoring.",confidence:"recommended",citation:[21,22,25],treatment:{firstLine:{drug:"Thiamine + Metoclopramide + IV fluids",dose:"Thiamine 100 mg IV + Metoclopramide 10 mg IV + D5NS 125 mL/hr",route:"IV",frequency:"Thiamine daily, Metoclopramide q8h, Fluids continuous",duration:"Until tolerating PO and ketonuria resolved",notes:"Give thiamine BEFORE dextrose to prevent Wernicke encephalopathy. Never delay dextrose for hypoglycemia. D5NS preferred over NS."},alternative:{drug:"Ondansetron",dose:"8 mg IV",route:"IV (over 15 minutes)",frequency:"Every 12 hours",duration:"Until tolerating PO",notes:"Reserve for refractory cases due to possible small risk of fetal cardiac defects. Exhaust other antiemetics first."},monitoring:"Daily BMP for electrolytes. Replete K, Mg, Phos as needed. Daily weights. Strict I/Os. Urine ketones daily. Consider TPN consult if refractory >5-7 days."},summary:"Admit hyperemesis gravidarum: unable to tolerate PO, ketonuria, electrolyte derangement, >5% weight loss"},{id:"ft-nonob-branch",type:"question",module:5,title:"Nonobstetric Evaluation",body:`First trimester patients can present with **nonobstetric conditions** that require modified diagnostic and treatment approaches.

[Imaging Safety in Pregnancy](#/info/ft-imaging-safety)
[Antibiotic Safety in Pregnancy](#/info/ft-abx-safety)`,citation:[1],options:[{label:"UTI / Asymptomatic bacteriuria",description:"Dysuria, frequency, or incidental positive UA",next:"ft-uti-eval"},{label:"Pyelonephritis",description:"Flank pain, fever, costovertebral angle tenderness",next:"ft-pyelo",urgency:"urgent"},{label:"Suspected appendicitis",description:"RLQ pain ± fever",next:"ft-appendicitis"}],summary:"Evaluate non-bleeding complaint: NVP, UTI, appendicitis, or other with known IUP",skippable:!0},{id:"ft-uti-eval",type:"info",module:5,title:"UTI & Asymptomatic Bacteriuria",body:`**In pregnancy, asymptomatic bacteriuria MUST be treated** if discovered. Untreated asymptomatic bacteriuria has a 2.4% risk of progression to pyelonephritis (vs 0.6% with treatment). [27]

**Send urine culture** — negative urinalysis does not reliably exclude bacteriuria.

**First-line antibiotics (7-day course):**
• [Amoxicillin](#/drug/amoxicillin/uti pregnancy) 875 mg PO BID
• [Cephalexin](#/drug/cephalexin/uti pregnancy) 500 mg PO q6h
• [Nitrofurantoin](#/drug/nitrofurantoin/uti pregnancy) 100 mg PO BID — likely safe, but ACOG recommends use in first trimester only "when no other suitable alternatives are available" [28]

[Antibiotic Safety in Pregnancy](#/info/ft-abx-safety)

Local antibiotic resistance patterns should guide empiric therapy.`,citation:[27,28],next:"ft-dispo-general",treatment:{firstLine:{drug:"Cephalexin",dose:"500 mg",route:"PO",frequency:"Every 6 hours",duration:"7 days",notes:"Safe in all trimesters. Preferred first-line agent in pregnancy."},alternative:{drug:"Amoxicillin-clavulanate",dose:"875/125 mg",route:"PO",frequency:"Every 12 hours",duration:"7 days",notes:"Use if cephalexin allergy or resistant organism. Safe in pregnancy."},pcnAllergy:{drug:"Nitrofurantoin",dose:"100 mg",route:"PO",frequency:"Every 12 hours",duration:"7 days",notes:"Use only when no other suitable alternatives available in first trimester (ACOG). Safe in 2nd/3rd trimester. Avoid at term (risk of hemolysis in G6PD-deficient newborn)."},monitoring:"Repeat urine culture 1-2 weeks after treatment to confirm eradication. Monthly urine cultures for remainder of pregnancy."},summary:"Treat ALL asymptomatic bacteriuria in pregnancy — untreated leads to pyelo in 20-40%",safetyLevel:"warning"},{id:"ft-pyelo",type:"result",module:5,title:"Pyelonephritis in Pregnancy — Admit",body:`**Admit ALL pregnant patients with pyelonephritis** for initial IV antibiotics. Insufficient evidence for outpatient management. [29]

**Treatment:**
• [Ceftriaxone](#/drug/ceftriaxone/pyelonephritis pregnancy) 1 g IV daily
• Continue IV until afebrile 48 hours
• Transition to oral antibiotics (e.g., [Cephalexin](#/drug/cephalexin/uti pregnancy)) guided by culture sensitivities

Bilateral mild hydronephrosis is **normal** in pregnancy (from hormonal changes + uterine compression). Do not over-interpret this finding.

Pregnant patients with pyelonephritis have **increased rates of sepsis and septic shock** compared to nonpregnant patients. [1]`,recommendation:"Admit for IV [ceftriaxone](#/drug/ceftriaxone/UTI pregnancy). Continue until afebrile 48h, then oral step-down guided by cultures.",confidence:"definitive",citation:[1,29],treatment:{firstLine:{drug:"Ceftriaxone",dose:"1 g IV",route:"IV",frequency:"Every 24 hours",duration:"Until afebrile 48 hours, then transition to oral",notes:"Safe in all trimesters. Obtain urine and blood cultures before first dose."},alternative:{drug:"Cefepime",dose:"1 g IV",route:"IV",frequency:"Every 12 hours",duration:"Until afebrile 48 hours",notes:"Alternative if ceftriaxone unavailable or resistant organisms suspected."},pcnAllergy:{drug:"Aztreonam",dose:"1 g IV",route:"IV",frequency:"Every 8 hours",duration:"Until afebrile 48 hours",notes:"Safe in pregnancy. Use for severe PCN allergy (anaphylaxis). Adjust for renal function."},monitoring:"Vitals q4h. Daily BMP and CBC. Urine output monitoring. Transition to oral cephalexin 500 mg QID or per sensitivities when afebrile 48h."},summary:"Pyelonephritis in pregnancy: admit for IV antibiotics — high risk of preterm labor and sepsis",safetyLevel:"warning"},{id:"ft-appendicitis",type:"info",module:5,title:"Appendicitis in Pregnancy",body:`Most common surgical problem in pregnancy, though pregnant women are actually **less likely** to have appendicitis than age-matched nonpregnant women. [30]

**Despite traditional teaching, RLQ pain is the most common location** at all gestational ages. [31]

Peritonitis is more common in pregnant patients with appendicitis (OR 1.3). Peritonitis → 4× higher rate of preterm birth. [32]

**Imaging algorithm:**
1. **Ultrasound first** — but visualization rate as low as 7%, sensitivity only 18% [33]
2. **MRI without contrast** — 94% sensitivity, 97% specificity. First trimester MRI is safe (no fetal risk to age 4). [34, 35]
3. **CT abdomen/pelvis** — if US indeterminate and MRI unavailable. Single study does NOT exceed threshold for fetal harm. Discuss risks/benefits with patient. [36]

**AVOID gadolinium** — associated with stillbirth, neonatal death, and rheumatologic conditions. [35]

[Imaging Safety in Pregnancy](#/info/ft-imaging-safety)

**Treatment: surgical.** No data support antibiotics-only strategy in pregnancy. All patients need surgical consultation. [1]`,citation:[30,31,32,33,34,35,36],next:"ft-dispo-general",summary:"MRI preferred over CT for appendicitis in pregnancy — perforation rate higher due to delayed dx",safetyLevel:"warning"},{id:"ft-dispo-pul",type:"result",module:6,title:"Discharge: Pregnancy of Unknown Location",body:`Discharge only if clinically stable, symptoms controlled, no immediate concern for rupture, and **reliable 48-hour quantitative hCG follow-up with access to repeat TVUS and urgent review** is arranged. If this cannot be secured, obtain OB review and consider observation. [46]

Severe/unilateral worsening pain, shoulder pain, syncope, weakness or heavy bleeding requires immediate reassessment regardless of the most recent hCG. [46]

Continue until location is established or the pregnancy resolves under the follow-up protocol. A negative hCG may establish resolution of a PUL; it does not retrospectively prove an intrauterine miscarriage. [46]

[hCG interpretation](#/info/ft-loss-hcg)`,citation:[46,47],summary:"Discharge: Pregnancy of Unknown Location",recommendation:"Arrange 48-hour hCG, a scheduled imaging/review plan and written ectopic precautions. Do not label an unresolved PUL as completed miscarriage.",confidence:"recommended"},{id:"ft-dispo-miscarriage",type:"result",module:6,title:"Discharge: Confirmed Pregnancy Loss",body:`Document the confirmed diagnosis, chosen treatment, anticipated symptoms, analgesia/antiemetic plan and a named follow-up appointment. Provide compassionate support and offer grief resources. [37,42,46]

**Return urgently:** soaking 2 large pads per hour for 2 consecutive hours; earlier for syncope, dyspnea, marked weakness or concerning bleeding. Severe/worsening or unilateral pain, foul discharge, persistent fever or systemic illness requires immediate assessment. After misoprostol, fever persisting beyond 24 hours or starting later is not routine. [42,46,50]

[Recovery and follow-up](#/info/ft-loss-recovery) · [Miscarriage discharge instructions](#/info/ft-miscarriage-discharge) · [Stop signs](#/info/ft-loss-stop)`,citation:[37,42,46,50],summary:"Discharge: Confirmed Pregnancy Loss",recommendation:"Discharge only with a safe treatment and completion-assessment plan, emergency access and appropriate support.",confidence:"recommended"},{id:"ft-dispo-nvp",type:"result",module:6,title:"Discharge — NVP",body:`**Discharge criteria:**
• Tolerating oral intake
• Normal vital signs
• Electrolytes corrected (if checked)
• Able to keep down oral medications

**Prescriptions:**
• [Pyridoxine](#/drug/pyridoxine/nvp) 25 mg PO TID ± [Doxylamine](#/drug/doxylamine/nvp) 12.5 mg PO TID
• Consider generic pyridoxine + doxylamine instead of brand combination (significantly cheaper)
• Second-line agent if needed

**Counsel:**
• Small, frequent meals
• Avoid triggers (strong smells, fatty/spicy foods)
• Ginger (250 mg capsules QID) and P6 acupressure wristband as adjuncts
• OB follow-up within 1 week

**Return if:** unable to keep down fluids for >12 hours, persistent vomiting, lightheadedness, dark urine.`,recommendation:"Discharge with pyridoxine ± doxylamine. Generic prescriptions preferred for cost savings. OB follow-up in 1 week.",confidence:"recommended",citation:[22],summary:"Discharge with B6 + doxylamine prescription, small frequent meals, ginger, return if unable to keep fluids down"},{id:"ft-dispo-general",type:"result",module:6,title:"General Disposition Criteria",body:`**Admit if:**
• Hemodynamic instability
• Ruptured ectopic (OR)
• Pyelonephritis (IV antibiotics)
• Appendicitis (surgical)
• Hyperemesis gravidarum refractory to ED treatment
• Septic abortion

**Discharge if:**
• Hemodynamically stable
• Diagnosis established or safe plan for outpatient follow-up
• Able to tolerate oral intake and medications
• Reliable for follow-up (especially PUL patients — 48h recheck)
• Adequate pain control

**ALL patients:** OB follow-up arranged. Clear return precautions documented.`,recommendation:"Disposition based on diagnosis and clinical stability. Ensure OB follow-up for all pregnant patients.",confidence:"recommended",citation:[1],summary:"Disposition based on diagnosis and stability — ensure OB follow-up for all first trimester emergencies"}],c=["Initial Assessment","Ectopic Pregnancy","Miscarriage","NVP / Hyperemesis","Nonobstetric","Disposition"],d=[{num:1,text:"Pedigo R. First Trimester Pregnancy Emergencies: Recognition and Management. Emergency Medicine Practice. 2019;21(1):1-28."},{num:2,text:"Creanga AA, Syverson C, Seed K, et al. Pregnancy-related mortality in the United States, 2011-2013. Obstet Gynecol. 2017;130(2):366-373."},{num:3,text:"Dart RG, Kaplan B, Varaklis K. Predictive value of history and physical examination in patients with suspected ectopic pregnancy. Ann Emerg Med. 1999;33(3):283-290."},{num:4,text:"Kohn MA, Kerr K, Malkevich D, et al. Beta-human chorionic gonadotropin levels and the likelihood of ectopic pregnancy in emergency department patients with abdominal pain or vaginal bleeding. Acad Emerg Med. 2003;10(2):119-126."},{num:5,text:"Stein JC, Wang R, Adler N, et al. Emergency physician ultrasonography for evaluating patients at risk for ectopic pregnancy: a meta-analysis. Ann Emerg Med. 2010;56(6):674-683."},{num:6,text:"Handler A, Davis F, Ferre C, et al. The relationship of smoking and ectopic pregnancy. Am J Public Health. 1989;79(9):1239-1242."},{num:7,text:"Tal J, Haddad S, Gordon N, et al. Heterotopic pregnancy after ovulation induction and assisted reproductive technologies: a literature review from 1971 to 1993. Fertil Steril. 1996;66(1):1-12."},{num:8,text:"American College of Obstetricians and Gynecologists Practice Bulletin No. 193; Summary: Tubal Ectopic Pregnancy. Obstet Gynecol. 2018;131(3):613-615."},{num:9,text:"Barnhart KT, Sammel MD, Rinaudo PF, et al. Symptomatic patients with an early viable intrauterine pregnancy: hCG curves redefined. Obstet Gynecol. 2004;104(1):50-55."},{num:10,text:"Silva C, Sammel MD, Zhou L, et al. Human chorionic gonadotropin profile for women with ectopic pregnancy. Obstet Gynecol. 2006;107(3):605-610."},{num:11,text:"Menon S, Colins J, Barnhart KT. Establishing a human chorionic gonadotropin cutoff to guide methotrexate treatment of ectopic pregnancy: a systematic review. Fertil Steril. 2007;87(3):481-484."},{num:12,text:'Barnhart KT, Gosman G, Ashby R, et al. The medical management of ectopic pregnancy: a meta-analysis comparing "single dose" and "multidose" regimens. Obstet Gynecol. 2003;101(4):778-784.'},{num:13,text:"American College of Obstetricians and Gynecologists Practice Bulletin No. 193; Summary: Tubal Ectopic Pregnancy. Obstet Gynecol. 2018;131(3):613-615."},{num:14,text:"ACOG Practice Bulletin No. 150. Early Pregnancy Loss. Obstet Gynecol. 2015;125(5):1258-1267."},{num:15,text:"Hasan R, Baird DD, Herring AH, et al. Association between first-trimester vaginal bleeding and miscarriage. Obstet Gynecol. 2009;114(4):860-867."},{num:16,text:"Saraswat L, Bhattacharya S, Maheshwari A, et al. Maternal and perinatal outcome in women with threatened miscarriage in the first trimester: a systematic review. BJOG. 2010;117(3):245-257."},{num:17,text:"Nanda K, Lopez LM, Grimes DA, et al. Expectant care (waiting) versus surgical treatment for miscarriage. Cochrane Database Syst Rev. 2012;(3):CD003518."},{num:18,text:"Bique C, Usta M, Debora B, et al. Comparison of misoprostol and manual vacuum aspiration for the treatment of incomplete abortion. Int J Gynaecol Obstet. 2007;98(3):222-226."},{num:19,text:"Trinder J, Brocklehurst P, Porter R, et al. Management of miscarriage: expectant, medical, or surgical? Results of randomised controlled trial (MIST trial). BMJ. 2006;332(7552):1235-1240."},{num:20,text:"ACOG Practice Bulletin No. 181: Prevention of Rh D Alloimmunization. Obstet Gynecol. 2017;130(2):e57-e70."},{num:21,text:"Hinkle SN, Mumford SL, Grantz KL, et al. Association of nausea and vomiting during pregnancy with pregnancy loss: a secondary analysis of a randomized clinical trial. JAMA Intern Med. 2016;176(11):1621-1627."},{num:22,text:"ACOG Practice Bulletin No. 189: Nausea and Vomiting of Pregnancy. Obstet Gynecol. 2018;131(1):e15-e30."},{num:23,text:"Adlan AS, Chooi KY, Mat Adenan NA. Acupressure as adjuvant treatment for the inpatient management of nausea and vomiting in early pregnancy: a double-blind randomized controlled trial. J Obstet Gynaecol Res. 2017;43(4):662-668."},{num:24,text:"Matthews A, Haas DM, O'Mathuna DP, et al. Interventions for nausea and vomiting in early pregnancy. Cochrane Database Syst Rev. 2015;(9):CD007575."},{num:25,text:"Tan PC, Omar SZ. Contemporary approaches to hyperemesis during pregnancy. Curr Opin Obstet Gynecol. 2011;23(2):87-93."},{num:26,text:"Danielsson B, Noor AH, Hoog A, et al. Association of ondansetron use in early pregnancy with congenital malformations. JAMA. 2018;320(23):2429-2437."},{num:27,text:"Kazemier BM, Koningstein FN, Schneeberger C, et al. Maternal and neonatal consequences of treated and untreated asymptomatic bacteriuria in pregnancy: a prospective cohort study with an embedded randomised controlled trial. Lancet Infect Dis. 2015;15(11):1324-1333."},{num:28,text:"ACOG Committee Opinion No. 717: Sulfonamides, Nitrofurantoin, and Risk of Birth Defects. Obstet Gynecol. 2017;130(3):e150-e152."},{num:29,text:"Wing DA, Hendershott CM, Debuque L, Millar LK. Outpatient treatment of acute pyelonephritis in pregnancy after 24 weeks. Obstet Gynecol. 1999;94(5 Pt 1):683-688."},{num:30,text:"Andersson RE, Lambe M. Incidence of appendicitis during pregnancy. Int J Epidemiol. 2001;30(6):1281-1285."},{num:31,text:"Mourad J, Elliott JP, Erickson L, et al. Appendicitis in pregnancy: new information that contradicts long-held clinical beliefs. Am J Obstet Gynecol. 2000;182(5):1027-1029."},{num:32,text:"Abbasi N, Patenaude V, Abenhaim HA. Evaluation of obstetrical and fetal outcomes in pregnancies complicated by acute appendicitis. Arch Gynecol Obstet. 2014;290(4):661-667."},{num:33,text:"Konrad J, Grand D, Lourenco A. MRI: first-line imaging modality for pregnant patients with suspected appendicitis. Abdom Imaging. 2015;40(8):3359-3364."},{num:34,text:"Duke E, Kalb B, Arif-Tiwari H, et al. A systematic review and meta-analysis of diagnostic performance of MRI for evaluation of acute appendicitis. AJR Am J Roentgenol. 2016;206(3):508-517."},{num:35,text:"Ray JG, Vermeulen MJ, Bharatha A, et al. Association between MRI exposure during pregnancy and fetal and childhood outcomes. JAMA. 2016;316(9):952-961."},{num:36,text:"ACOG Committee Opinion No. 723: Guidelines for Diagnostic Imaging During Pregnancy and Lactation. Obstet Gynecol. 2017;130(4):e210-e216."},{num:37,text:"Catlin A. Interdisciplinary guidelines for care of women presenting to the emergency department with pregnancy loss. MCN Am J Matern Child Nurs. 2018;43(1):13-18."},{num:38,text:"Brown DL, Doubilet PM. Transvaginal sonography for diagnosing ectopic pregnancy: positivity criteria and performance characteristics. J Ultrasound Med. 1994;13(4):259-266."},{num:39,text:"Nyberg DA, Hughes MP, Mack LA, Wang KY. Extrauterine findings of ectopic pregnancy at transvaginal US: importance of echogenic fluid. Radiology. 1991;178(3):823-826."},{num:40,text:"Ackerman TE, Levi CS, Dashefsky SM, et al. Interstitial line: sonographic finding in interstitial (cornual) ectopic pregnancy. Radiology. 1993;189(1):83-87."},{num:41,text:"Mehta TS, Levine D, Beckwith B. Treatment of ectopic pregnancy: is a human chorionic gonadotropin level of 2,000 mIU/mL a reasonable threshold? Radiology. 1997;205(2):569-573."},{num:42,text:"American College of Obstetricians and Gynecologists. Practice Bulletin No. 200: Early Pregnancy Loss. Obstet Gynecol. 2018;132:e197-e207. https://www.acog.org/clinical/clinical-guidance/practice-bulletin/articles/2018/11/early-pregnancy-loss"},{num:43,text:"American College of Obstetricians and Gynecologists. Clinical Practice Update: Rh D Immune Globulin Administration After Abortion or Pregnancy Loss at Less Than 12 Weeks of Gestation. Obstet Gynecol. 2024;144:e140-e143. doi:10.1097/AOG.0000000000005733."},{num:44,text:"Society for Maternal-Fetal Medicine. RhD immune globulin after spontaneous or induced abortion at less than 12 weeks of gestation. Am J Obstet Gynecol. 2024;230(5):B2-B5."},{num:45,text:"Doubilet PM et al. SRU consensus: Diagnostic Criteria for Nonviable Pregnancy Early in the First Trimester. NEJM 2013. https://doi.org/10.1056/NEJMra1302417"},{num:46,text:"NICE NG126. Ectopic pregnancy and miscarriage: diagnosis and initial management. https://www.nice.org.uk/guidance/ng126"},{num:47,text:"Barnhart KT et al. Differences in Serum Human Chorionic Gonadotropin Rise in Early Pregnancy by Race and Value at Presentation. 2016. https://doi.org/10.1097/AOG.0000000000001568"},{num:48,text:"Schreiber CA et al. Mifepristone Pretreatment for the Medical Management of Early Pregnancy Loss. NEJM 2018. https://pmc.ncbi.nlm.nih.gov/articles/PMC6437668/"},{num:49,text:"RCOG. Recovering from surgical management of a miscarriage. https://www.rcog.org.uk/for-the-public/browse-our-patient-information/recovering-from-surgical-management-of-a-miscarriage/"},{num:51,text:"Luise C et al. Outcome of expectant management of spontaneous first trimester miscarriage: observational study. BMJ 2002;324:873–875, Table 2. https://doi.org/10.1136/bmj.324.7342.873"},{num:50,text:"FDA. Mifeprex prescribing information, 2023. Contraindications and safety counseling; early-loss use is off label. https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/020687s025lbl.pdf"},{num:52,text:"Tidy J, Seckl M, Hancock BW. Management of Gestational Trophoblastic Disease. RCOG Green-top Guideline No. 38. BJOG 2021;128:e1-e27. https://doi.org/10.1111/1471-0528.16266"}];export{b as FIRST_TRIMESTER_NODES,c as FIRST_TRIMESTER_MODULE_LABELS,a as FIRST_TRIMESTER_CRITICAL_ACTIONS,d as FIRST_TRIMESTER_CITATIONS};
